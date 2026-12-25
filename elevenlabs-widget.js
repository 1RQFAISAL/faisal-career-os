/**
 * Faisal Career OS — Official ElevenLabs Conversational AI Embed Loader (v4)
 * Agent: MADAR Language Tutor (agent_0301mamfmktkfkrry828tm1927g2)
 * Uses the official `@elevenlabs/convai-widget-embed` package with zero API keys in client code.
 */
(function () {
  'use strict';
  if (window.__EL_OFFICIAL_MOUNTED__) return;
  window.__EL_OFFICIAL_MOUNTED__ = true;

  const AGENT_ID = 'agent_0301mamfmktkfkrry828tm1927g2';
  const SCRIPT_URL = 'https://unpkg.com/@elevenlabs/convai-widget-embed';

  function injectPrintStyle() {
    if (document.getElementById('elOfficialStyle')) return;
    const s = document.createElement('style');
    s.id = 'elOfficialStyle';
    s.textContent = '@media print { elevenlabs-convai { display: none !important; } }';
    document.head.appendChild(s);
  }

  function mount() {
    injectPrintStyle();
    if (!document.querySelector('elevenlabs-convai')) {
      const el = document.createElement('elevenlabs-convai');
      el.setAttribute('agent-id', AGENT_ID);
      document.body.appendChild(el);
    }
    if (!document.querySelector('script[src="' + SCRIPT_URL + '"]')) {
      const script = document.createElement('script');
      script.src = SCRIPT_URL;
      script.async = true;
      script.type = 'text/javascript';
      document.head.appendChild(script);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
