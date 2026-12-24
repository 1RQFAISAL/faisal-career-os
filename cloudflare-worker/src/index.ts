export interface Env {
  ELEVENLABS_API_KEY: string;
  ELEVENLABS_AGENT_ID: string;
}

const ALLOWED_LANGS = ["en", "zh", "de", "es", "fr", "ru", "it"] as const;
type VoiceLang = (typeof ALLOWED_LANGS)[number];

const MODEL_ID = "eleven_flash_v2_5";

const ALLOWED_ORIGINS = new Set<string>([
  "https://1rqfaisal.github.io",
  "https://faisal-career-os.web.app",
  "https://faisal-career-os.firebaseapp.com",
  "null", // Allows local file:/// opening for personal study
]);

function corsHeaders(origin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Content-Type": "application/json; charset=utf-8",
  };
  if (
    origin &&
    (ALLOWED_ORIGINS.has(origin) ||
      /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))
  ) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Vary"] = "Origin";
  }
  return headers;
}

function isValidLang(value: unknown): value is VoiceLang {
  return (
    typeof value === "string" &&
    (ALLOWED_LANGS as readonly string[]).includes(value)
  );
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin");
    const headers = corsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== "GET" && request.method !== "POST") {
      return new Response(
        JSON.stringify({ error: "Method not allowed. Use GET or POST." }),
        { status: 405, headers }
      );
    }

    const url = new URL(request.url);
    let rawLang: unknown = url.searchParams.get("lang");
    if (request.method === "POST") {
      try {
        const body = (await request.json()) as { lang?: unknown };
        if (body && body.lang !== undefined) rawLang = body.lang;
      } catch {
        // Fallback to query param or default
      }
    }

    const lang = rawLang ?? "en";
    if (!isValidLang(lang)) {
      return new Response(
        JSON.stringify({
          error:
            "Unsupported language code. Allowed exclusively: en, zh, de, es, fr, ru, it.",
          allowedLanguages: ALLOWED_LANGS,
        }),
        { status: 400, headers }
      );
    }

    if (!env.ELEVENLABS_API_KEY || !env.ELEVENLABS_AGENT_ID) {
      return new Response(
        JSON.stringify({
          error:
            "Server secrets missing. Run: npx wrangler secret put ELEVENLABS_API_KEY and ELEVENLABS_AGENT_ID.",
        }),
        { status: 500, headers }
      );
    }

    try {
      const elUrl = new URL(
        "https://api.elevenlabs.io/v1/convai/conversation/get_signed_url"
      );
      elUrl.searchParams.set("agent_id", env.ELEVENLABS_AGENT_ID);

      const upstream = await fetch(elUrl.toString(), {
        method: "GET",
        headers: {
          "xi-api-key": env.ELEVENLABS_API_KEY,
          Accept: "application/json",
        },
      });

      if (!upstream.ok) {
        return new Response(
          JSON.stringify({
            error: "Failed to get signed URL from ElevenLabs.",
            status: upstream.status,
          }),
          { status: 502, headers }
        );
      }

      const data = (await upstream.json()) as { signed_url?: string };
      if (!data.signed_url) {
        return new Response(
          JSON.stringify({ error: "ElevenLabs returned an empty signed URL." }),
          { status: 502, headers }
        );
      }

      return new Response(
        JSON.stringify({
          signedUrl: data.signed_url,
          lang,
          model: MODEL_ID,
          dir: "ltr",
        }),
        { status: 200, headers }
      );
    } catch {
      return new Response(
        JSON.stringify({ error: "Internal error generating signed URL." }),
        { status: 500, headers }
      );
    }
  },
};
