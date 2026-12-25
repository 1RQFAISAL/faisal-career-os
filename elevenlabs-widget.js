/**
 * Faisal Career OS — Floating ElevenLabs Conversational AI Widget (v3)
 * Strictly supports 7 LTR languages ONLY: en, zh, de, es, fr, ru, it
 * Model configured on the ElevenLabs Agent (`MADAR Calm Voice`).
 * Includes full PCM 16kHz microphone streaming + seamless audio playback + interruption handling.
 * Zero API keys are ever stored in client code.
 */
(function () {
  'use strict';
  if (window.__EL_WIDGET_MOUNTED__) return;
  window.__EL_WIDGET_MOUNTED__ = true;

  const ENDPOINT = 'https://faisal-elevenlabs-auth.vercel.app/api/elevenlabs-signed-url';
  const MODEL_ID = 'eleven_flash_v2_5';
  const SAMPLE_RATE = 16000;
  const LANGS = [
    {
      code: 'en', nameAr: 'الإنجليزية', nativeName: 'English', dir: 'ltr',
      welcome: "Welcome back, Faisal! Let's practice B2+ to C1 English together. What topic would you like to discuss?"
    },
    {
      code: 'zh', nameAr: 'الصينية', nativeName: '中文', dir: 'ltr',
      welcome: '你好！欢迎练习基础汉语。今天你想练习什么对话？'
    },
    {
      code: 'de', nameAr: 'الألمانية', nativeName: 'Deutsch', dir: 'ltr',
      welcome: 'Hallo! Willkommen zum Deutschtraining A1. Wie geht es dir heute?'
    },
    {
      code: 'es', nameAr: 'الإسبانية', nativeName: 'Español', dir: 'ltr',
      welcome: '¡Hola! Bienvenido a tu práctica de español A1. ¿Cómo estás hoy?'
    },
    {
      code: 'fr', nameAr: 'الفرنسية', nativeName: 'Français', dir: 'ltr',
      welcome: "Bonjour ! Bienvenue dans ta séance de français A1. Comment vas-tu aujourd'hui ?"
    },
    {
      code: 'ru', nameAr: 'الروسية', nativeName: 'Русский', dir: 'ltr',
      welcome: 'Привет! Добро пожаловать на тренировку русского языка A1. Как дела?'
    },
    {
      code: 'it', nameAr: 'الإيطالية', nativeName: 'Italiano', dir: 'ltr',
      welcome: 'Ciao! Benvenuto alla tua sessione di italiano A1. Come stai oggi?'
    }
  ];

  const STATUS_TEXT = {
    idle: 'جاهز للبدء',
    connecting: 'جاري الاتصال الآمن...',
    connected: 'متصل',
    listening: 'جاري الاستماع — تحدّث الآن',
    speaking: 'يتحدث الآن',
    error: 'تعذّر الاتصال'
  };

  let langCode = 'en';
  let status = 'idle';
  let micMuted = false;
  let open = false;
  let errText = '';
  let userLine = '';
  let agentLine = '';
  let ws = null;
  let stream = null;
  let audioCtx = null;
  let processor = null;
  let speakTimer = null;
  let nextPlayTime = 0;
  let activeSources = [];
  let retryWithoutOverride = false;

  const current = () => LANGS.find(l => l.code === langCode) || LANGS[0];
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function bufToB64(buf) {
    const bytes = new Uint8Array(buf);
    let bin = '';
    for (let i = 0; i < bytes.byteLength; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function b64ToPcm16Float32(b64) {
    const bin = atob(b64);
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    const int16 = new Int16Array(bytes.buffer, 0, Math.floor(bytes.byteLength / 2));
    const float32 = new Float32Array(int16.length);
    for (let i = 0; i < int16.length; i++) float32[i] = int16[i] / 0x8000;
    return float32;
  }

  function f32ToPcm16(arr) {
    const out = new Int16Array(arr.length);
    for (let i = 0; i < arr.length; i++) {
      const s = Math.max(-1, Math.min(1, arr[i]));
      out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
    return out.buffer;
  }

  function stopPlayback() {
    while (activeSources.length) {
      const node = activeSources.pop();
      try { node.stop(); node.disconnect(); } catch {}
    }
    if (audioCtx) nextPlayTime = audioCtx.currentTime;
  }

  function playAudioChunk(b64, sampleRate) {
    if (!audioCtx || !b64) return;
    if (audioCtx.state === 'suspended') { audioCtx.resume().catch(() => {}); }
    const pcm = b64ToPcm16Float32(b64);
    if (!pcm.length) return;
    const sr = sampleRate || SAMPLE_RATE;
    const buffer = audioCtx.createBuffer(1, pcm.length, sr);
    buffer.copyToChannel(pcm, 0);
    const src = audioCtx.createBufferSource();
    src.buffer = buffer;
    src.connect(audioCtx.destination);

    const now = audioCtx.currentTime;
    if (nextPlayTime < now) nextPlayTime = now + 0.04;
    src.start(nextPlayTime);
    nextPlayTime += buffer.duration;
    activeSources.push(src);
    src.onended = () => {
      const idx = activeSources.indexOf(src);
      if (idx !== -1) activeSources.splice(idx, 1);
      if (!activeSources.length && ws && ws.readyState === 1 && status === 'speaking') {
        status = 'listening';
        render();
      }
    };
  }

  function cleanup() {
    if (speakTimer) { clearTimeout(speakTimer); speakTimer = null; }
    stopPlayback();
    if (processor) { try { processor.disconnect(); } catch {} processor = null; }
    if (audioCtx) { try { audioCtx.close(); } catch {} audioCtx = null; }
    if (stream) { try { stream.getTracks().forEach(t => t.stop()); } catch {} stream = null; }
    if (ws) {
      const ref = ws; ws = null;
      ref.onclose = null;
      ref.onerror = null;
      if (ref.readyState === 0 || ref.readyState === 1) { try { ref.close(1000, 'Ended'); } catch {} }
    }
    nextPlayTime = 0;
  }

  function injectCss() {
    if (document.getElementById('elwStyles')) return;
    const s = document.createElement('style');
    s.id = 'elwStyles';
    s.textContent = `
      .elw-fab {
        position: fixed; bottom: 72px; left: 18px; z-index: 9998;
        display: inline-flex; align-items: center; gap: 8px;
        padding: 10px 15px; border-radius: 99px; border: 1px solid rgba(167,139,250,0.45);
        background: linear-gradient(135deg, #4f46e5, #7c3aed);
        color: #fff; font: 700 13px/1 system-ui, 'IBM Plex Sans Arabic', sans-serif;
        cursor: pointer; box-shadow: 0 10px 28px rgba(79,70,229,0.42);
        transition: transform .18s ease, box-shadow .18s ease;
      }
      .elw-fab:hover { transform: translateY(-2px); box-shadow: 0 14px 34px rgba(124,58,237,0.52); }
      .elw-dot { width: 8px; height: 8px; border-radius: 99px; background: #34d399; box-shadow: 0 0 0 3px rgba(52,211,153,.28); }
      .elw-panel {
        position: fixed; bottom: 124px; left: 18px; z-index: 9999;
        width: min(360px, calc(100vw - 28px)); max-height: 76vh; overflow-y: auto;
        border-radius: 18px; border: 1px solid rgba(255,255,255,0.14);
        background: rgba(17, 20, 29, 0.96); backdrop-filter: blur(18px);
        color: #f1f5f9; font-family: system-ui, 'IBM Plex Sans Arabic', sans-serif;
        box-shadow: 0 24px 64px rgba(0,0,0,0.62); padding: 14px; display: none;
      }
      .elw-panel.is-open { display: block; }
      .elw-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px; }
      .elw-head strong { font-size: 14px; }
      .elw-close { border: 1px solid rgba(255,255,255,.15); background: transparent; color: #cbd5e1; width: 28px; height: 28px; border-radius: 8px; cursor: pointer; }
      .elw-status { display: inline-block; font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 99px; background: rgba(148,163,184,.18); color: #e2e8f0; margin-bottom: 10px; }
      .elw-status.is-listening, .elw-status.is-connected { background: rgba(52,211,153,.18); color: #34d399; }
      .elw-status.is-speaking { background: rgba(96,165,250,.22); color: #60a5fa; }
      .elw-status.is-error { background: rgba(248,113,113,.2); color: #fca5a5; }
      .elw-langs { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 5px; margin-bottom: 10px; }
      .elw-lang {
        border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.04);
        color: #cbd5e1; border-radius: 9px; padding: 6px 4px; cursor: pointer;
        font: 600 11px/1.25 system-ui, 'IBM Plex Sans Arabic', sans-serif; text-align: center;
      }
      .elw-lang b { display: block; font-size: 11px; }
      .elw-lang small { font-size: 10px; opacity: .75; }
      .elw-lang.is-active { border-color: #a78bfa; background: rgba(167,139,250,.2); color: #fff; }
      .elw-welcome { font-size: 12px; line-height: 1.5; padding: 9px 10px; border-radius: 10px; background: rgba(255,255,255,.05); color: #e2e8f0; margin-bottom: 10px; }
      .elw-actions { display: flex; gap: 6px; flex-wrap: wrap; }
      .elw-btn {
        flex: 1; min-width: 110px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.06);
        color: #fff; border-radius: 10px; padding: 9px 10px; font: 700 12px/1 system-ui, 'IBM Plex Sans Arabic', sans-serif;
        cursor: pointer; text-decoration: none; text-align: center;
      }
      .elw-btn-start { background: linear-gradient(135deg, #4f46e5, #7c3aed); border-color: transparent; }
      .elw-btn-stop { background: rgba(239,68,68,.22); border-color: rgba(239,68,68,.45); color: #fca5a5; }
      .elw-err { margin-top: 8px; padding: 8px 10px; border-radius: 9px; background: rgba(239,68,68,.16); color: #fca5a5; font-size: 11.5px; line-height: 1.45; direction: rtl; }
      .elw-tr { margin-top: 8px; padding: 8px 10px; border-radius: 9px; background: rgba(255,255,255,.04); font-size: 11.5px; line-height: 1.5; }
      .elw-tr p { margin: 0 0 4px; }
      .elw-meta { margin-top: 9px; font-size: 10px; color: #94a3b8; display: flex; justify-content: space-between; align-items: center; }
      .elw-meta a { color: #a78bfa; text-decoration: none; font-weight: 700; }
      @media print { .elw-fab, .elw-panel { display: none !important; } }
    `;
    document.head.appendChild(s);
  }

  let fab, panel;

  async function openVoiceSession(signedUrl, useOverride) {
    const cfg = current();
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error('المتصفح لا يدعم Web Audio API.');

    audioCtx = new AudioCtx({ sampleRate: SAMPLE_RATE });
    if (audioCtx.state === 'suspended') { try { await audioCtx.resume(); } catch {} }
    nextPlayTime = audioCtx.currentTime;

    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
    });

    const socket = new WebSocket(signedUrl);
    ws = socket;

    socket.onopen = () => {
      if (ws !== socket) return;
      status = 'connected';
      render();

      const initPayload = { type: 'conversation_initiation_client_data' };
      if (useOverride) {
        initPayload.conversation_config_override = {
          agent: { language: cfg.code }
        };
      }
      socket.send(JSON.stringify(initPayload));

      const src = audioCtx.createMediaStreamSource(stream);
      processor = audioCtx.createScriptProcessor(4096, 1, 1);
      processor.onaudioprocess = ev => {
        if (micMuted || !ws || ws.readyState !== 1) return;
        const input = ev.inputBuffer.getChannelData(0);
        ws.send(JSON.stringify({ user_audio_chunk: bufToB64(f32ToPcm16(input)) }));
      };
      src.connect(processor);
      const silentGain = audioCtx.createGain();
      silentGain.gain.value = 0;
      processor.connect(silentGain);
      silentGain.connect(audioCtx.destination);

      status = 'listening';
      render();
    };

    socket.onmessage = ev => {
      if (ws !== socket) return;
      try {
        const m = JSON.parse(ev.data);
        if (m.type === 'ping' && m.ping_event) {
          socket.send(JSON.stringify({ type: 'pong', event_id: m.ping_event.event_id }));
          return;
        }
        if (m.type === 'conversation_initiation_metadata') {
          const outFmt = m.conversation_initiation_metadata_event?.agent_output_audio_format || '';
          const match = String(outFmt).match(/(\d{4,5})/);
          if (match) socket.__outSampleRate = parseInt(match[1], 10);
          return;
        }
        if (m.type === 'interruption') {
          stopPlayback();
          status = 'listening';
          render();
          return;
        }
        if (m.type === 'user_transcript' && m.user_transcription_event?.user_transcript) {
          userLine = m.user_transcription_event.user_transcript;
          status = 'listening';
          render();
          return;
        }
        if (m.type === 'agent_response' && m.agent_response_event?.agent_response) {
          agentLine = m.agent_response_event.agent_response;
          render();
          return;
        }
        if (m.type === 'audio' && m.audio_event?.audio_base_64) {
          status = 'speaking';
          render();
          playAudioChunk(m.audio_event.audio_base_64, socket.__outSampleRate || SAMPLE_RATE);
          clearTimeout(speakTimer);
          speakTimer = setTimeout(() => {
            if (!activeSources.length && ws === socket && socket.readyState === 1) {
              status = 'listening';
              render();
            }
          }, 1500);
        }
      } catch {}
    };

    socket.onerror = () => {
      if (ws !== socket) return;
      errText = 'تعذّر الاتصال بخادم ElevenLabs WebSocket. تأكد من صلاحية الميكروفون.';
      status = 'error';
      cleanup();
      render();
    };

    socket.onclose = ev => {
      if (ws !== socket) return;
      const code = ev?.code || 0;
      const reason = ev?.reason || '';
      // If ElevenLabs rejects config override (common default security setting), retry once cleanly without override!
      if (useOverride && !retryWithoutOverride && (code === 1008 || /override|not allowed|forbidden/i.test(reason))) {
        retryWithoutOverride = true;
        cleanup();
        startSession(false);
        return;
      }
      cleanup();
      if (code && code !== 1000 && status !== 'error') {
        errText = `انقطع الاتصال (${code})${reason ? ': ' + reason : ''}`;
        status = 'error';
      } else if (status !== 'error') {
        status = 'idle';
      }
      render();
    };
  }

  async function startSession(allowOverride) {
    const useOverride = allowOverride !== false;
    if (useOverride) retryWithoutOverride = false;
    errText = '';
    userLine = '';
    agentLine = '';
    status = 'connecting';
    render();
    const cfg = current();
    try {
      const resp = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang: cfg.code })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.signedUrl) {
        throw new Error(data.error || 'تعذّر الحصول على رابط الاتصال الآمن من الخادم.');
      }
      await openVoiceSession(data.signedUrl, useOverride);
    } catch (e) {
      cleanup();
      const msg = (e && e.message) ? e.message : 'تعذّر بدء الجلسة الصوتية.';
      errText = /Permission denied|NotAllowedError/i.test(msg)
        ? 'تم رفض صلاحية الميكروفون — اسمح للموقع باستخدام الميكروفون من أيقونة القفل في المتصفح ثم أعد المحاولة.'
        : msg;
      status = 'error';
      render();
    }
  }

  function stopSession() {
    cleanup();
    status = 'idle';
    micMuted = false;
    render();
  }

  function render() {
    const cfg = current();
    const active = status === 'connecting' || status === 'connected' || status === 'listening' || status === 'speaking';
    panel.classList.toggle('is-open', open);
    panel.innerHTML = `
      <div class="elw-head">
        <strong>🎙️ مدربك الصوتي · 7 لغات</strong>
        <button type="button" class="elw-close" id="elwClose" aria-label="إغلاق">✕</button>
      </div>
      <span class="elw-status is-${status}">${STATUS_TEXT[status]}</span>
      <div class="elw-langs">
        ${LANGS.map(l => `
          <button type="button" class="elw-lang ${l.code === langCode ? 'is-active' : ''}" data-el-lang="${l.code}" ${active ? 'disabled' : ''}>
            <b dir="ltr">${l.code.toUpperCase()}</b><small>${l.nameAr}</small>
          </button>
        `).join('')}
      </div>
      <div class="elw-welcome" dir="${cfg.dir}">${esc(cfg.welcome)}</div>
      <div class="elw-actions">
        ${!active
          ? `<button type="button" class="elw-btn elw-btn-start" id="elwStart">بدء المحادثة (${cfg.nameAr})</button>`
          : `<button type="button" class="elw-btn" id="elwMute">${micMuted ? 'إلغاء الكتم' : 'كتم الميكروفون'}</button>
             <button type="button" class="elw-btn elw-btn-stop" id="elwStop">إيقاف</button>`}
      </div>
      ${errText ? `<div class="elw-err">${esc(errText)}</div>` : ''}
      ${(userLine || agentLine) ? `<div class="elw-tr" dir="${cfg.dir}">${userLine ? `<p><b>You:</b> ${esc(userLine)}</p>` : ''}${agentLine ? `<p><b>Coach:</b> ${esc(agentLine)}</p>` : ''}</div>` : ''}
      <div class="elw-meta">
        <span dir="ltr">MADAR Calm Voice</span>
        <a href="https://gemini.google.com/app" target="_blank" rel="noopener noreferrer">Gemini Live ↗</a>
      </div>
    `;
    panel.querySelector('#elwClose').onclick = () => { open = false; render(); };
    panel.querySelectorAll('[data-el-lang]').forEach(b => b.onclick = () => { langCode = b.dataset.elLang; render(); });
    panel.querySelector('#elwStart')?.addEventListener('click', () => startSession(false));
    panel.querySelector('#elwMute')?.addEventListener('click', () => { micMuted = !micMuted; render(); });
    panel.querySelector('#elwStop')?.addEventListener('click', stopSession);
  }

  function mount() {
    injectCss();
    fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'elw-fab';
    fab.dir = 'rtl';
    fab.innerHTML = '<span class="elw-dot" aria-hidden="true"></span><span>المدرب الصوتي</span>';
    fab.onclick = () => { open = !open; render(); };

    panel = document.createElement('aside');
    panel.className = 'elw-panel';
    panel.dir = 'rtl';
    panel.setAttribute('aria-label', 'المساعد الصوتي ElevenLabs');

    document.body.appendChild(fab);
    document.body.appendChild(panel);
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
