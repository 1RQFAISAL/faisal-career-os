/**
 * Central voice language configuration for ElevenLabs Conversational AI.
 * Strictly supports ONLY these 7 languages (all LTR) with model `eleven_flash_v2_5`.
 * Do NOT add any other language code to this file.
 */

export const ELEVENLABS_VOICE_MODEL = "eleven_flash_v2_5" as const;

export const VOICE_LANGUAGE_CODES = [
  "en",
  "zh",
  "de",
  "es",
  "fr",
  "ru",
  "it",
] as const;

export type VoiceLanguageCode = (typeof VOICE_LANGUAGE_CODES)[number];

export interface VoiceLanguageConfig {
  readonly code: VoiceLanguageCode;
  readonly nameAr: string;
  readonly nativeName: string;
  readonly labelEn: string;
  readonly dir: "ltr";
  readonly model: typeof ELEVENLABS_VOICE_MODEL;
  readonly welcomeMessage: string;
  readonly systemPrompt: string;
}

export const VOICE_LANGUAGES: readonly VoiceLanguageConfig[] = [
  {
    code: "en",
    nameAr: "الإنجليزية",
    nativeName: "English",
    labelEn: "English",
    dir: "ltr",
    model: ELEVENLABS_VOICE_MODEL,
    welcomeMessage:
      "Welcome back, Faisal! Let's practice clear B2+ to C1 English together. What topic would you like to discuss today?",
    systemPrompt:
      "You are a supportive English tutor helping Faisal move from B1 (EF SET 50/100: L56, S53, R44, W45) to B2+/C1. Reply concisely in natural English and gently refine grammar and academic vocabulary.",
  },
  {
    code: "zh",
    nameAr: "الصينية",
    nativeName: "中文",
    labelEn: "Chinese",
    dir: "ltr",
    model: ELEVENLABS_VOICE_MODEL,
    welcomeMessage: "你好！欢迎练习基础汉语。今天你想练习什么对话？",
    systemPrompt:
      "You are a beginner Mandarin Chinese tutor (strictly HSK 1 / A0-A1). Speak slowly using simple Chinese sentences and offer clear Pinyin guidance when helpful.",
  },
  {
    code: "de",
    nameAr: "الألمانية",
    nativeName: "Deutsch",
    labelEn: "German",
    dir: "ltr",
    model: ELEVENLABS_VOICE_MODEL,
    welcomeMessage: "Hallo! Willkommen zum Deutschtraining A1. Wie geht es dir heute?",
    systemPrompt:
      "You are a beginner German tutor (strictly CEFR A0-A1, Goethe Start Deutsch 1 — no B1/A2 grammar). Keep replies short, include der/die/das for nouns, and speak slowly.",
  },
  {
    code: "es",
    nameAr: "الإسبانية",
    nativeName: "Español",
    labelEn: "Spanish",
    dir: "ltr",
    model: ELEVENLABS_VOICE_MODEL,
    welcomeMessage: "¡Hola! Bienvenido a tu práctica de español A1. ¿Cómo estás hoy?",
    systemPrompt:
      "You are a beginner Spanish tutor (strictly CEFR A0-A1, DELE A1). Speak clearly and slowly using basic everyday vocabulary, ser/estar, and present tense.",
  },
  {
    code: "fr",
    nameAr: "الفرنسية",
    nativeName: "Français",
    labelEn: "French",
    dir: "ltr",
    model: ELEVENLABS_VOICE_MODEL,
    welcomeMessage: "Bonjour ! Bienvenue dans ta séance de français A1. Comment vas-tu aujourd'hui ?",
    systemPrompt:
      "You are a beginner French tutor (strictly CEFR A0-A1, DELF A1). Keep replies simple, polite, and clear for everyday communication.",
  },
  {
    code: "ru",
    nameAr: "الروسية",
    nativeName: "Русский",
    labelEn: "Russian",
    dir: "ltr",
    model: ELEVENLABS_VOICE_MODEL,
    welcomeMessage: "Привет! Добро пожаловать на тренировку русского языка A1. Как дела?",
    systemPrompt:
      "You are a beginner Russian tutor (strictly CEFR A0-A1, TRKI-Elementary). Speak slowly using simple present-tense phrases and basic everyday vocabulary.",
  },
  {
    code: "it",
    nameAr: "الإيطالية",
    nativeName: "Italiano",
    labelEn: "Italian",
    dir: "ltr",
    model: ELEVENLABS_VOICE_MODEL,
    welcomeMessage: "Ciao! Benvenuto alla tua sessione di italiano A1. Come stai oggi?",
    systemPrompt:
      "You are a beginner Italian tutor (strictly CEFR A0-A1, CILS A1). Speak slowly using simple greetings, polite phrases (vorrei), and everyday expressions.",
  },
] as const;

export const VOICE_LANGUAGE_MAP: Record<VoiceLanguageCode, VoiceLanguageConfig> = {
  en: VOICE_LANGUAGES[0],
  zh: VOICE_LANGUAGES[1],
  de: VOICE_LANGUAGES[2],
  es: VOICE_LANGUAGES[3],
  fr: VOICE_LANGUAGES[4],
  ru: VOICE_LANGUAGES[5],
  it: VOICE_LANGUAGES[6],
};

export function getVoiceLanguage(code: VoiceLanguageCode): VoiceLanguageConfig {
  return VOICE_LANGUAGE_MAP[code];
}

export function isSupportedVoiceLanguage(code: string): code is VoiceLanguageCode {
  return (VOICE_LANGUAGE_CODES as readonly string[]).includes(code);
}
