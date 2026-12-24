import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ELEVENLABS_VOICE_MODEL,
  VOICE_LANGUAGES,
  getVoiceLanguage,
  type VoiceLanguageCode,
} from "../config/voiceLanguages";

export type VoiceSessionStatus =
  | "idle"
  | "connecting"
  | "connected"
  | "listening"
  | "speaking"
  | "error";

export interface ElevenLabsVoiceAssistantProps {
  /** Deployed URL of Firebase Function `getElevenLabsSignedUrl` */
  signedUrlEndpoint?: string;
  /** Optional initial language (defaults to English `en`) */
  defaultLanguage?: VoiceLanguageCode;
  className?: string;
}

const DEFAULT_ENDPOINT =
  "https://us-central1-faisal-career-os.cloudfunctions.net/getElevenLabsSignedUrl";

const STATUS_LABELS: Record<VoiceSessionStatus, string> = {
  idle: "جاهز للبدء",
  connecting: "جاري الاتصال الآمن...",
  connected: "متصل",
  listening: "جاري الاستماع",
  speaking: "يتحدث",
  error: "حدث خطأ في الاتصال",
};

interface SignedUrlResponse {
  signedUrl?: string;
  lang?: VoiceLanguageCode;
  model?: string;
  error?: string;
}

interface ConvAiMessage {
  type?: string;
  audio_event?: { audio_base_64?: string };
  agent_response_event?: { agent_response?: string };
  user_transcription_event?: { user_transcript?: string };
  ping_event?: { event_id?: number };
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function float32ToPcm16(input: Float32Array): ArrayBuffer {
  const out = new Int16Array(input.length);
  for (let i = 0; i < input.length; i++) {
    const s = Math.max(-1, Math.min(1, input[i]));
    out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return out.buffer;
}

export const ElevenLabsVoiceAssistant: React.FC<ElevenLabsVoiceAssistantProps> = ({
  signedUrlEndpoint = DEFAULT_ENDPOINT,
  defaultLanguage = "en",
  className = "",
}) => {
  const [selectedLang, setSelectedLang] = useState<VoiceLanguageCode>(defaultLanguage);
  const [status, setStatus] = useState<VoiceSessionStatus>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastAgentLine, setLastAgentLine] = useState<string>("");
  const [lastUserLine, setLastUserLine] = useState<string>("");
  const [micMuted, setMicMuted] = useState<boolean>(false);

  const wsRef = useRef<WebSocket | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const mutedRef = useRef<boolean>(false);
  const speakingTimerRef = useRef<number | null>(null);

  mutedRef.current = micMuted;
  const currentConfig = getVoiceLanguage(selectedLang);

  const cleanupSession = useCallback(() => {
    if (speakingTimerRef.current !== null) {
      window.clearTimeout(speakingTimerRef.current);
      speakingTimerRef.current = null;
    }

    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }

    if (audioCtxRef.current) {
      void audioCtxRef.current.close().catch(() => undefined);
      audioCtxRef.current = null;
    }

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    if (wsRef.current) {
      const ws = wsRef.current;
      wsRef.current = null;
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close(1000, "User ended session");
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupSession();
    };
  }, [cleanupSession]);

  const stopSession = useCallback(() => {
    cleanupSession();
    setStatus("idle");
    setMicMuted(false);
  }, [cleanupSession]);

  const startSession = useCallback(async () => {
    setErrorMsg(null);
    setLastAgentLine("");
    setLastUserLine("");
    setStatus("connecting");

    try {
      // 1. Obtain temporary signed WebSocket URL from Firebase Functions v2
      const resp = await fetch(signedUrlEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang: selectedLang }),
      });

      const payload = (await resp.json()) as SignedUrlResponse;
      if (!resp.ok || !payload.signedUrl) {
        throw new Error(payload.error || "تعذّر الحصول على رابط الاتصال الآمن.");
      }

      // 2. Request microphone access
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      mediaStreamRef.current = stream;

      // 3. Open WebSocket to ElevenLabs Conversational AI
      const ws = new WebSocket(payload.signedUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        setStatus("connected");
        setLastAgentLine(currentConfig.welcomeMessage);

        // Configure language, welcome message, and eleven_flash_v2_5 model override
        ws.send(
          JSON.stringify({
            type: "conversation_initiation_client_data",
            conversation_config_override: {
              agent: {
                language: currentConfig.code,
                first_message: currentConfig.welcomeMessage,
                prompt: {
                  prompt: currentConfig.systemPrompt,
                },
              },
              tts: {
                model_id: ELEVENLABS_VOICE_MODEL,
              },
            },
          })
        );

        // 4. Stream PCM16 microphone audio to the agent
        const AudioCtx = window.AudioContext;
        const audioCtx = new AudioCtx({ sampleRate: 16000 });
        audioCtxRef.current = audioCtx;

        const source = audioCtx.createMediaStreamSource(stream);
        const processor = audioCtx.createScriptProcessor(4096, 1, 1);
        processorRef.current = processor;

        processor.onaudioprocess = (event: AudioProcessingEvent) => {
          if (mutedRef.current || ws.readyState !== WebSocket.OPEN) return;
          const channelData = event.inputBuffer.getChannelData(0);
          const pcmBuffer = float32ToPcm16(channelData);
          ws.send(
            JSON.stringify({
              user_audio_chunk: arrayBufferToBase64(pcmBuffer),
            })
          );
        };

        source.connect(processor);
        processor.connect(audioCtx.destination);
        setStatus("listening");
      };

      ws.onmessage = (event: MessageEvent<string>) => {
        try {
          const msg = JSON.parse(event.data) as ConvAiMessage;

          if (msg.type === "ping" && msg.ping_event?.event_id !== undefined) {
            ws.send(
              JSON.stringify({
                type: "pong",
                event_id: msg.ping_event.event_id,
              })
            );
            return;
          }

          if (msg.type === "user_transcript" && msg.user_transcription_event?.user_transcript) {
            setLastUserLine(msg.user_transcription_event.user_transcript);
            setStatus("listening");
          }

          if (msg.type === "agent_response" && msg.agent_response_event?.agent_response) {
            setLastAgentLine(msg.agent_response_event.agent_response);
          }

          if (msg.type === "audio" && msg.audio_event?.audio_base_64) {
            setStatus("speaking");
            if (speakingTimerRef.current !== null) {
              window.clearTimeout(speakingTimerRef.current);
            }
            speakingTimerRef.current = window.setTimeout(() => {
              if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
                setStatus("listening");
              }
            }, 1400);
          }
        } catch {
          // Ignore malformed keepalive frames
        }
      };

      ws.onerror = () => {
        setErrorMsg("انقطع الاتصال بالمساعد الصوتي. تأكد من صلاحية الميكروفون وإعدادات الخادم.");
        setStatus("error");
        cleanupSession();
      };

      ws.onclose = () => {
        if (wsRef.current === ws) {
          cleanupSession();
          setStatus((prev) => (prev === "error" ? "error" : "idle"));
        }
      };
    } catch (err) {
      cleanupSession();
      const message = err instanceof Error ? err.message : "تعذّر بدء الجلسة الصوتية.";
      setErrorMsg(message);
      setStatus("error");
    }
  }, [cleanupSession, currentConfig, selectedLang, signedUrlEndpoint]);

  const isActive =
    status === "connecting" ||
    status === "connected" ||
    status === "listening" ||
    status === "speaking";

  return (
    <section
      className={`el-voice-assistant ${className}`.trim()}
      dir="rtl"
      aria-label="المساعد الصوتي للتدريب على اللغات السبع"
    >
      <header className="el-va-head">
        <div>
          <h3>المساعد الصوتي · ElevenLabs Conversational AI</h3>
          <p>
            نموذج <code dir="ltr">{ELEVENLABS_VOICE_MODEL}</code> · يدعم حصراً اللغات السبع (LTR)
          </p>
        </div>
        <span className={`el-va-status el-va-status--${status}`} role="status">
          {STATUS_LABELS[status]}
        </span>
      </header>

      <div className="el-va-langs" role="radiogroup" aria-label="اختر لغة التدريب">
        {VOICE_LANGUAGES.map((lang) => (
          <button
            key={lang.code}
            type="button"
            disabled={isActive}
            aria-pressed={selectedLang === lang.code}
            className={`el-va-lang-btn ${selectedLang === lang.code ? "is-active" : ""}`}
            onClick={() => setSelectedLang(lang.code)}
          >
            <span dir="ltr">{lang.code.toUpperCase()}</span>
            <strong>{lang.nameAr}</strong>
            <small dir="ltr">{lang.nativeName}</small>
          </button>
        ))}
      </div>

      <div className="el-va-welcome" dir={currentConfig.dir}>
        {currentConfig.welcomeMessage}
      </div>

      <div className="el-va-controls">
        {!isActive ? (
          <button type="button" className="el-va-btn el-va-btn--start" onClick={() => void startSession()}>
            بدء المحادثة الصوتية ({currentConfig.nameAr})
          </button>
        ) : (
          <>
            <button
              type="button"
              className={`el-va-btn ${micMuted ? "is-muted" : ""}`}
              onClick={() => setMicMuted((m) => !m)}
            >
              {micMuted ? "إلغاء كتم الميكروفون" : "كتم الميكروفون"}
            </button>
            <button type="button" className="el-va-btn el-va-btn--stop" onClick={stopSession}>
              إيقاف الجلسة
            </button>
          </>
        )}
      </div>

      {errorMsg && (
        <div className="el-va-error" role="alert">
          {errorMsg}
        </div>
      )}

      {(lastUserLine || lastAgentLine) && (
        <div className="el-va-transcript" dir={currentConfig.dir}>
          {lastUserLine && (
            <p>
              <strong>You:</strong> {lastUserLine}
            </p>
          )}
          {lastAgentLine && (
            <p>
              <strong>Coach:</strong> {lastAgentLine}
            </p>
          )}
        </div>
      )}
    </section>
  );
};

export default ElevenLabsVoiceAssistant;
