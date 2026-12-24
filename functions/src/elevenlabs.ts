import { onRequest } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/v2/params";
import * as logger from "firebase-functions/logger";

const ELEVENLABS_API_KEY = defineSecret("ELEVENLABS_API_KEY");
const ELEVENLABS_AGENT_ID = defineSecret("ELEVENLABS_AGENT_ID");

/**
 * Strictly allowed 7 training languages ONLY (all LTR).
 */
export const ALLOWED_VOICE_LANGS = ["en", "zh", "de", "es", "fr", "ru", "it"] as const;
export type VoiceLangCode = (typeof ALLOWED_VOICE_LANGS)[number];

const ELEVENLABS_MODEL_ID = "eleven_flash_v2_5";

const ALLOWED_ORIGINS = new Set<string>([
  "https://1rqfaisal.github.io",
  "https://faisal-career-os.web.app",
  "https://faisal-career-os.firebaseapp.com",
  "http://localhost:3000",
  "http://localhost:5173",
  "http://localhost:8766",
  "http://localhost:8767",
  "http://127.0.0.1:3000",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:8766",
  "http://127.0.0.1:8767",
]);

function isAllowedOrigin(origin: string | undefined): origin is string {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

function isValidLang(value: unknown): value is VoiceLangCode {
  return (
    typeof value === "string" &&
    (ALLOWED_VOICE_LANGS as readonly string[]).includes(value)
  );
}

/**
 * Secure Firebase Functions v2 HTTP endpoint that returns a temporary
 * ElevenLabs Conversational AI signed WebSocket URL without ever exposing
 * ELEVENLABS_API_KEY to the browser.
 *
 * Accepts `lang` via query string (`?lang=en`) or JSON POST body (`{ "lang": "en" }`).
 */
export const getElevenLabsSignedUrl = onRequest(
  {
    region: "us-central1",
    secrets: [ELEVENLABS_API_KEY, ELEVENLABS_AGENT_ID],
    maxInstances: 10,
    timeoutSeconds: 15,
  },
  async (req, res) => {
    const origin = req.headers.origin;
    if (isAllowedOrigin(origin)) {
      res.set("Access-Control-Allow-Origin", origin);
      res.set("Vary", "Origin");
    }
    res.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");

    if (req.method === "OPTIONS") {
      res.status(204).send("");
      return;
    }

    if (req.method !== "GET" && req.method !== "POST") {
      res.status(405).json({ error: "Method not allowed. Use GET or POST." });
      return;
    }

    const rawLang =
      req.method === "POST"
        ? (req.body as { lang?: unknown } | undefined)?.lang ?? req.query.lang
        : req.query.lang;

    const langParam = rawLang ?? "en";
    if (!isValidLang(langParam)) {
      res.status(400).json({
        error: "Unsupported language code. Allowed codes exclusively: en, zh, de, es, fr, ru, it.",
        allowedLanguages: ALLOWED_VOICE_LANGS,
      });
      return;
    }

    const apiKey = ELEVENLABS_API_KEY.value();
    const agentId = ELEVENLABS_AGENT_ID.value();

    if (!apiKey || !agentId) {
      logger.error("Missing ElevenLabs secrets configuration.");
      res.status(500).json({ error: "Voice service is not configured on the server." });
      return;
    }

    try {
      const endpoint = new URL(
        "https://api.elevenlabs.io/v1/convai/conversation/get_signed_url"
      );
      endpoint.searchParams.set("agent_id", agentId);

      // Uses built-in Node.js 20+ fetch API
      const upstream = await fetch(endpoint.toString(), {
        method: "GET",
        headers: {
          "xi-api-key": apiKey,
          Accept: "application/json",
        },
      });

      if (!upstream.ok) {
        const errText = await upstream.text();
        logger.error("ElevenLabs signed URL request failed", {
          status: upstream.status,
          body: errText.slice(0, 300),
        });
        res.status(502).json({
          error: "Failed to obtain signed URL from ElevenLabs.",
          status: upstream.status,
        });
        return;
      }

      const data = (await upstream.json()) as { signed_url?: string };
      if (!data.signed_url) {
        res.status(502).json({ error: "ElevenLabs returned an empty signed URL." });
        return;
      }

      res.status(200).json({
        signedUrl: data.signed_url,
        lang: langParam,
        model: ELEVENLABS_MODEL_ID,
        dir: "ltr",
      });
    } catch (err) {
      logger.error("Unexpected error generating ElevenLabs signed URL", err);
      res.status(500).json({ error: "Internal server error while creating voice session." });
    }
  }
);
