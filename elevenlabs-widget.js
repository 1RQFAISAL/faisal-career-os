/**
 * Faisal Career OS — Floating ElevenLabs Conversational AI Widget
 * Strictly supports 7 LTR languages ONLY: en, zh, de, es, fr, ru, it
 * Uses model `eleven_flash_v2_5` and secure Firebase Functions v2 signed URL endpoint.
 * Zero API keys are ever stored in client code.
 */
(function () {
  'use strict';
  if (window.__EL_WIDGET_MOUNTED__) return;
  window.__EL_WIDGET_MOUNTED__ = true;

  const ENDPOINT = 'https://us-central1-faisal-career-os.cloudfunctions.net/getElevenLabsSignedUrl';
  const MODEL_ID = 'eleven_flash_v2_5';
  const LANGS = [
    {
      code: 'en', nameAr: 'الإنجليزية', nativeName: 'English', dir: 'ltr',
      welcome: "Welcome back, Faisal! Let's practice B2+ to C1 English together. What topic would you like to discuss?",
      prompt: 'You are a supportive English tutor helping Faisal move from B1 (EF SET 50/100: L56, S53, R44, W45) to B2+/C1. Reply concisely and refine grammar and academic vocabulary.'
    },
    {
      code: 'zh', nameAr: 'الصينية', nativeName: '中文', dir: 'ltr',
      welcome: '你好！欢迎练习基础汉语。今天你想练习什么对话？',
      prompt: 'You are a beginner Mandarin Chinese tutor (strictly HSK 1 / A0-A1). Speak slowly using simple phrases with Pinyin guidance.'
    },
    {
      code: 'de', nameAr: 'الألمانية', nativeName: 'Deutsch', dir: 'ltr',
      welcome: 'Hallo! Willkommen zum Deutschtraining A1. Wie geht es dir heute?',
      prompt: 'You are a beginner German tutor (strictly CEFR A0-A1, Goethe Start Deutsch 1 — no B1 grammar). Include der/die/das for nouns and speak slowly.'
    },
    {
      code: 'es', nameAr: 'الإسبانية', nativeName: 'Español', dir: 'ltr',
      welcome: '¡Hola! Bienvenido a tu práctica de español A1. ¿Cómo estás hoy?',
      prompt: 'You are a beginner Spanish tutor (strictly CEFR A0-A1, DELE A1). Use simple everyday phrases, ser/estar, and present tense.'
    },
    {
      code: 'fr', nameAr: 'الفرنسية', nativeName: 'Français', dir: 'ltr',
      welcome: "Bonjour ! Bienvenue dans ta séance de français A1. Comment vas-tu aujourd'hui ?",
      prompt: 'You are a beginner French tutor (strictly CEFR A0-A1, DELF A1). Keep replies simple, polite, and clear.'
    },
    {
      code: 'ru', nameAr: 'الروسية', nativeName: 'Русский', dir: 'ltr',
      welcome: 'Привет! Добро пожаловать на тренировку русского языка A1. Как дела?',
      prompt: 'You are a beginner Russian tutor (strictly CEFR A0-A1, TRKI-Elementary). Speak slowly with simple present-tense phrases.'
    },
    {
      code: 'it', nameAr: 'الإيطالية', nativeName: 'Italiano', dir: 'ltr',
      welcome: 'Ciao! Benvenuto alla tua sessione di italiano A1. Come stai oggi?',
      prompt: 'You are a beginner Italian tutor (strictly CEFR A0-A1, CILS A1). Use simple greetings and everyday expressions.'
    }
  ];

  const STATUS_TEXT = {
    idle: 'جاهز للبدء',
    connecting: 'جاري الاتصال الآمن...',
    connected: 'متصل',
    listening: 'جاري الاستماع',
    speaking: 'يتحدث',
    error: 'غير متصل (تأكد من نشر الدالة)'
  };

  let langCode = 'en';
  let status = 'idle';
  let micMuted = false;
  let open = false;
  let errText = '';
  let userLine = '';
  let agentLine = '';
  let ws = null, stream = null, audioCtx = null, processor = null, speakTimer = null;

  const current = () => LANGS.find(l => l.code === langCode) || LANGS[0];
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function bufToB64(buf) {
    const bytes = new Uint8Array(buf);
    let bin = '';
    for (let i = 0; i < bytes.byteLength; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function f32ToPcm16(arr) {
    const out = new Int16Array(arr.length);
    for (let i = 0; i < arr.length; i++) {
      const s = Math.max(-1, Math.min(1, arr[i]));
      out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
    return out.buffer;
  }

  function cleanup() {
    if (speakTimer) { clearTimeout(speakTimer); speakTimer = null; }
    if (processor) { try { processor.disconnect(); } catch {} processor = null; }
    if (audioCtx) { try { audioCtx.close(); } catch {} audioCtx = null; }
    if (stream) { try { stream.getTracks().forEach(t => t.stop()); } catch {} stream = null; }
    if (ws) {
      const ref = ws; ws = null;
      if (ref.readyState === 0 || ref.readyState === 1) { try { ref.close(1000, 'Ended'); } catch {} }
    }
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
      .elw-err { margin-top: 8px; padding: 8px 10px; border-radius: 9px; background: rgba(239,68,68,.16); color: #fca5a5; font-size: 11.5px; line-height: 1.45; }
      .elw-tr { margin-top: 8px; padding: 8px 10px; border-radius: 9px; background: rgba(255,255,255,.04); font-size: 11.5px; line-height: 1.5; }
      .elw-tr p { margin: 0 0 4px; }
      .elw-meta { margin-top: 9px; font-size: 10px; color: #94a3b8; display: flex; justify-content: space-between; align-items: center; }
      .elw-meta a { color: #a78bfa; text-decoration: none; font-weight: 700; }
      @media print { .elw-fab, .elw-panel { display: none !important; } }
    `;
    document.head.appendChild(s);
  }

  let fab, panel;

  async function startSession() {
    errText = ''; userLine = ''; agentLine = ''; status = 'connecting'; render();
    const cfg = current();
    try {
      const resp = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang: cfg.code })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.signedUrl) throw new Error(data.error || 'الدالة السحابية غير منشورة بعد — نفّذ firebase deploy.');

      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      ws = new WebSocket(data.signedUrl);
      ws.onopen = () => {
        status = 'connected'; agentLine = cfg.welcome;
        ws.send(JSON.stringify({
          type: 'conversation_initiation_client_data',
          conversation_config_override: {
            agent: { language: cfg.code, first_message: cfg.welcome, prompt: { prompt: cfg.prompt } },
            tts: { model_id: MODEL_ID }
          }
        }));
        audioCtx = new window.AudioContext({ sampleRate: 16000 });
        const src = audioCtx.createMediaStreamSource(stream);
        processor = audioCtx.createScriptProcessor(4096, 1, 1);
        processor.onaudioprocess = ev => {
          if (micMuted || !ws || ws.readyState !== 1) return;
          ws.send(JSON.stringify({ user_audio_chunk: bufToB64(f32ToPcm16(ev.inputBuffer.getChannelData(0))) }));
        };
        src.connect(processor);
        processor.connect(audioCtx.destination);
        status = 'listening'; render();
      };
      ws.onmessage = ev => {
        try {
          const m = JSON.parse(ev.data);
          if (m.type === 'ping' && m.ping_event) { ws.send(JSON.stringify({ type: 'pong', event_id: m.ping_event.event_id })); return; }
          if (m.type === 'user_transcript' && m.user_transcription_event?.user_transcript) { userLine = m.user_transcription_event.user_transcript; status = 'listening'; render(); }
          if (m.type === 'agent_response' && m.agent_response_event?.agent_response) { agentLine = m.agent_response_event.agent_response; render(); }
          if (m.type === 'audio') {
            status = 'speaking'; render();
            clearTimeout(speakTimer);
            speakTimer = setTimeout(() => { if (ws && ws.readyState === 1) { status = 'listening'; render(); } }, 1300);
          }
        } catch {}
      };
      ws.onerror = () => { errText = 'تعذّر الاتصال بخادم ElevenLabs. تحقق من صلاحية الميكروفون ونشر الدالة.'; status = 'error'; cleanup(); render(); };
      ws.onclose = () => { cleanup(); if (status !== 'error') status = 'idle'; render(); };
    } catch (e) {
      cleanup();
      errText = (e && e.message) ? e.message : 'تعذّر بدء الجلسة الصوتية.';
      status = 'error'; render();
    }
  }

  function stopSession() {
    cleanup(); status = 'idle'; micMuted = false; render();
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
        <span dir="ltr">${MODEL_ID}</span>
        <a href="https://gemini.google.com/app" target="_blank" rel="noopener noreferrer">Gemini Live ↗</a>
      </div>
    `;
    panel.querySelector('#elwClose').onclick = () => { open = false; render(); };
    panel.querySelectorAll('[data-el-lang]').forEach(b => b.onclick = () => { langCode = b.dataset.elLang; render(); });
    panel.querySelector('#elwStart')?.addEventListener('click', startSession);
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
