(function () {
  if (window.__UNI_ACADEMY_CORE_V1__) return;
  window.__UNI_ACADEMY_CORE_V1__ = true;

  var css = document.createElement("style");
  css.id = "uni-academy-core-css";
  css.textContent = [
    ".uni-shell { direction: rtl; text-align: right; max-width: 1020px; margin: 0 auto; }",
    ".uni-card { background: var(--surface, #fff); border: 1px solid var(--border, #e2e8f0); border-radius: 14px; padding: 18px 20px; margin-bottom: 14px; }",
    ".uni-hero { border-right: 4px solid var(--accent, #2563eb); }",
    ".uni-prog-track { height: 10px; border-radius: 999px; background: var(--border, #e2e8f0); overflow: hidden; margin: 10px 0 6px; }",
    ".uni-prog-bar { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #2563eb, #10b981); transition: width 0.25s; }",
    ".uni-q-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px; margin: 12px 0; }",
    ".uni-q-pill { border: 1px solid var(--border, #e2e8f0); border-radius: 12px; padding: 12px; background: var(--surface, #fff); cursor: pointer; text-align: right; transition: border-color 0.15s; }",
    ".uni-q-pill.active { border-color: var(--accent, #2563eb); box-shadow: 0 0 0 2px rgba(37,99,235,0.12); }",
    ".uni-lesson-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 14px; border: 1px solid var(--border, #e2e8f0); border-radius: 12px; margin-bottom: 8px; background: var(--surface, #fff); }",
    ".uni-lesson-row.locked { opacity: 0.62; background: var(--bg, #f8fafc); }",
    ".uni-lesson-row.done { border-right: 4px solid #10b981; }",
    ".uni-lesson-row.current { border-right: 4px solid var(--accent, #2563eb); }",
    ".uni-layer { border: 1px solid var(--border, #e2e8f0); border-radius: 14px; padding: 16px 18px; margin-bottom: 14px; background: var(--surface, #fff); }",
    ".uni-layer-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; font-weight: 800; font-size: 14.5px; }",
    ".uni-story { border-right: 4px solid #f59e0b; background: rgba(245,158,11,0.06); }",
    ".uni-cs-box { margin-top: 10px; padding: 10px 12px; border-radius: 10px; background: rgba(37,99,235,0.07); font-size: 13px; line-height: 1.75; }",
    ".uni-reg-box { border-right: 4px solid #059669; background: rgba(5,150,105,0.06); }",
    ".uni-svg-wrap { background: #0f172a; border-radius: 12px; padding: 14px; margin: 12px 0; overflow-x: auto; text-align: center; border: 1px solid #1e293b; }",
    ".uni-svg-wrap svg { max-width: 100%; height: auto; display: block; margin: 0 auto; }",
    ".uni-opt-btn { width: 100%; text-align: right; justify-content: flex-start; padding: 11px 14px; margin-bottom: 7px; border-radius: 10px; border: 1px solid var(--border, #cbd5e1); background: var(--surface, #fff); color: var(--text, #0f172a); cursor: pointer; font-size: 13.5px; line-height: 1.6; display: block; }",
    ".uni-opt-btn:hover { border-color: var(--accent, #2563eb); }",
    ".uni-opt-btn.picked { border-color: var(--accent, #2563eb); background: rgba(37,99,235,0.1); font-weight: 700; }",
    ".uni-opt-btn.correct { border-color: #059669; background: rgba(5,150,105,0.15); color: #065f46; font-weight: 700; }",
    ".uni-opt-btn.wrong { border-color: #dc2626; background: rgba(220,38,38,0.13); color: #991b1b; }",
    "[data-theme='dark'] .uni-opt-btn.correct { color: #6ee7b7; }",
    "[data-theme='dark'] .uni-opt-btn.wrong { color: #fca5a5; }",
    ".uni-textarea { width: 100%; box-sizing: border-box; min-height: 115px; border-radius: 10px; border: 1px solid var(--border, #cbd5e1); background: var(--bg, #f8fafc); color: var(--text, #0f172a); padding: 12px; font-family: inherit; font-size: 13.5px; line-height: 1.75; resize: vertical; }",
    ".uni-badge { display: inline-block; font-size: 11.5px; font-weight: 700; padding: 3px 9px; border-radius: 999px; border: 1px solid var(--border, #cbd5e1); background: var(--bg, #f8fafc); color: var(--muted, #475569); }",
    ".uni-badge-ok { background: rgba(16,185,129,0.14); color: #047857; border-color: rgba(16,185,129,0.35); }",
    ".uni-badge-warn { background: rgba(245,158,11,0.14); color: #b45309; border-color: rgba(245,158,11,0.35); }",
    ".uni-grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 12px; }",
    ".uni-mail { background: var(--bg, #f8fafc); border: 1px solid var(--border, #e2e8f0); border-radius: 10px; padding: 12px 14px; font-size: 13.5px; line-height: 1.8; margin: 10px 0; }"
  ].join("\n");
  document.head.appendChild(css);

  function esc(s) {
    return window.esc ? window.esc(s) : String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function todayKey() {
    return window.localDateKey ? window.localDateKey() : new Date().toLocaleDateString("en-CA");
  }

  // ===== 15 CRISP VISUAL SVG DIAGRAMS =====
  var DIAGRAMS = {
    cia: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#93c5fd" font-size="14" font-weight="700" text-anchor="middle">CIA Triad + Security Controls Matrix</text><rect x="28" y="42" width="190" height="62" rx="10" fill="#1e3a8a" stroke="#60a5fa"/><text x="123" y="68" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">Confidentiality</text><text x="123" y="88" fill="#bfdbfe" font-size="11" text-anchor="middle">AES-256 • RBAC • MFA</text><rect x="245" y="42" width="190" height="62" rx="10" fill="#065f46" stroke="#34d399"/><text x="340" y="68" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">Integrity</text><text x="340" y="88" fill="#a7f3d0" font-size="11" text-anchor="middle">SHA-256 • HMAC • Digital Sig</text><rect x="462" y="42" width="190" height="62" rx="10" fill="#7c2d12" stroke="#fb923c"/><text x="557" y="68" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">Availability</text><text x="557" y="88" fill="#fed7aa" font-size="11" text-anchor="middle">HA • RAID • DRP • DDoS</text><rect x="28" y="122" width="624" height="46" rx="8" fill="#1e293b" stroke="#475569"/><text x="340" y="150" fill="#e2e8f0" font-size="12" text-anchor="middle">Control Functions: Preventive (Firewall)  →  Detective (SIEM/IDS)  →  Corrective (Patch/Backup)  →  Compensating</text></svg>',
    zerotrust: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#93c5fd" font-size="14" font-weight="700" text-anchor="middle">Zero Trust Architecture (Never Trust, Always Verify)</text><rect x="24" y="52" width="120" height="90" rx="10" fill="#1e293b" stroke="#64748b"/><text x="84" y="86" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">User &amp; Device</text><text x="84" y="106" fill="#94a3b8" font-size="11" text-anchor="middle">Identity + Posture</text><line x1="144" y1="97" x2="196" y2="97" stroke="#38bdf8" stroke-width="2.5"/><rect x="196" y="44" width="230" height="106" rx="12" fill="#1e3a8a" stroke="#60a5fa"/><text x="311" y="68" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">Control Plane (PDP)</text><text x="311" y="92" fill="#bfdbfe" font-size="11" text-anchor="middle">Policy Engine + Policy Administrator</text><text x="311" y="114" fill="#93c5fd" font-size="11" text-anchor="middle">Continuous Risk &amp; Context Check</text><rect x="220" y="124" width="182" height="18" rx="4" fill="#0f172a"/><text x="311" y="137" fill="#34d399" font-size="10.5" text-anchor="middle">Policy Enforcement Point (PEP)</text><line x1="426" y1="97" x2="482" y2="97" stroke="#34d399" stroke-width="2.5"/><rect x="482" y="52" width="174" height="90" rx="10" fill="#064e3b" stroke="#34d399"/><text x="569" y="86" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Protected Resource</text><text x="569" y="106" fill="#a7f3d0" font-size="11" text-anchor="middle">Micro-Segmented App/DB</text></svg>',
    pki: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#93c5fd" font-size="14" font-weight="700" text-anchor="middle">PKI, Hashing &amp; Digital Signature Flow</text><rect x="24" y="48" width="145" height="96" rx="10" fill="#1e3a8a" stroke="#60a5fa"/><text x="96" y="76" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Root CA</text><text x="96" y="96" fill="#bfdbfe" font-size="10.5" text-anchor="middle">Signs X.509 Certs</text><text x="96" y="116" fill="#93c5fd" font-size="10.5" text-anchor="middle">CRL / OCSP Check</text><line x1="169" y1="96" x2="215" y2="96" stroke="#38bdf8" stroke-width="2"/><rect x="215" y="48" width="215" height="96" rx="10" fill="#1e293b" stroke="#94a3b8"/><text x="322" y="74" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Digital Signature (Sender)</text><text x="322" y="96" fill="#fcd34d" font-size="11" text-anchor="middle">1. Hash Message (SHA-256)</text><text x="322" y="116" fill="#34d399" font-size="11" text-anchor="middle">2. Encrypt Hash w/ Private Key</text><line x1="430" y1="96" x2="474" y2="96" stroke="#34d399" stroke-width="2"/><rect x="474" y="48" width="182" height="96" rx="10" fill="#065f46" stroke="#34d399"/><text x="565" y="74" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Receiver Verifies</text><text x="565" y="96" fill="#a7f3d0" font-size="11" text-anchor="middle">Decrypt w/ Sender Public Key</text><text x="565" y="116" fill="#fff" font-size="10.5" text-anchor="middle">Proves Integrity + Non-Repudiation</text></svg>',
    tls: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#93c5fd" font-size="14" font-weight="700" text-anchor="middle">TLS 1.3 Secure Session Establishment (Asymmetric → Symmetric)</text><rect x="40" y="46" width="110" height="114" rx="10" fill="#1e3a8a" stroke="#60a5fa"/><text x="95" y="106" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">Client</text><rect x="530" y="46" width="110" height="114" rx="10" fill="#065f46" stroke="#34d399"/><text x="585" y="106" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">Server</text><line x1="150" y1="68" x2="530" y2="68" stroke="#60a5fa" stroke-width="2"/><text x="340" y="61" fill="#e2e8f0" font-size="11.5" text-anchor="middle">1. ClientHello (Cipher Suites + ECDHE Key Share) →</text><line x1="530" y1="102" x2="150" y2="102" stroke="#34d399" stroke-width="2"/><text x="340" y="95" fill="#a7f3d0" font-size="11.5" text-anchor="middle">← 2. ServerHello + X.509 Certificate + Finished</text><line x1="150" y1="138" x2="530" y2="138" stroke="#fbbf24" stroke-width="2.5"/><text x="340" y="131" fill="#fde68a" font-size="11.5" font-weight="700" text-anchor="middle">3. Encrypted Tunnel (Fast Symmetric AES-GCM Session Key + PFS)</text></svg>',
    iam: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#93c5fd" font-size="14" font-weight="700" text-anchor="middle">AAA + Identity Lifecycle &amp; MFA Factors</text><rect x="25" y="46" width="145" height="60" rx="9" fill="#1e3a8a" stroke="#60a5fa"/><text x="97" y="72" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Identification</text><text x="97" y="90" fill="#bfdbfe" font-size="10.5" text-anchor="middle">Who you claim (UserID)</text><rect x="188" y="46" width="145" height="60" rx="9" fill="#065f46" stroke="#34d399"/><text x="260" y="72" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Authentication</text><text x="260" y="90" fill="#a7f3d0" font-size="10.5" text-anchor="middle">MFA: Know + Have + Are</text><rect x="351" y="46" width="145" height="60" rx="9" fill="#4c1d95" stroke="#a78bfa"/><text x="423" y="72" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Authorization</text><text x="423" y="90" fill="#ddd6fe" font-size="10.5" text-anchor="middle">RBAC / ABAC / Least Priv</text><rect x="514" y="46" width="145" height="60" rx="9" fill="#7c2d12" stroke="#fb923c"/><text x="586" y="72" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Accounting</text><text x="586" y="90" fill="#fed7aa" font-size="10.5" text-anchor="middle">Audit Logs + SIEM Trail</text><rect x="25" y="124" width="634" height="40" rx="8" fill="#1e293b" stroke="#475569"/><text x="340" y="149" fill="#e2e8f0" font-size="12" text-anchor="middle">Federation Protocols: SAML 2.0 (Enterprise SSO) • OAuth 2.0 (Delegated AuthZ) • OIDC (Identity over OAuth)</text></svg>',
    attack: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#fca5a5" font-size="14" font-weight="700" text-anchor="middle">Cyber Kill Chain &amp; Mitigation Breakpoints</text><rect x="20" y="48" width="115" height="62" rx="8" fill="#7f1d1d" stroke="#f87171"/><text x="77" y="74" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">1. Recon</text><text x="77" y="94" fill="#fecaca" font-size="10" text-anchor="middle">OSINT / Scan</text><rect x="150" y="48" width="115" height="62" rx="8" fill="#7f1d1d" stroke="#f87171"/><text x="207" y="74" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">2. Delivery</text><text x="207" y="94" fill="#fecaca" font-size="10" text-anchor="middle">Phishing / USB</text><rect x="280" y="48" width="115" height="62" rx="8" fill="#991b1b" stroke="#f87171"/><text x="337" y="74" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">3. Exploit</text><text x="337" y="94" fill="#fecaca" font-size="10" text-anchor="middle">SQLi / Zero-Day</text><rect x="410" y="48" width="115" height="62" rx="8" fill="#991b1b" stroke="#f87171"/><text x="467" y="74" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">4. Persistence</text><text x="467" y="94" fill="#fecaca" font-size="10" text-anchor="middle">RAT / Lateral</text><rect x="540" y="48" width="120" height="62" rx="8" fill="#b91c1c" stroke="#f87171"/><text x="600" y="74" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">5. Impact</text><text x="600" y="94" fill="#fecaca" font-size="10" text-anchor="middle">Ransom / Exfil</text><rect x="20" y="128" width="640" height="38" rx="8" fill="#064e3b" stroke="#34d399"/><text x="340" y="151" fill="#d1fae5" font-size="11.5" text-anchor="middle">Defense Breakpoints: SPF/DKIM/DMARC → Input Validation &amp; WAF → EDR &amp; Least Privilege → Segmentation &amp; DLP</text></svg>',
    webapp: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#93c5fd" font-size="14" font-weight="700" text-anchor="middle">Web App Attacks (SQLi / XSS / CSRF) &amp; Secure Coding</text><rect x="28" y="48" width="190" height="106" rx="10" fill="#7f1d1d" stroke="#f87171"/><text x="123" y="74" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">SQL Injection (SQLi)</text><text x="123" y="96" fill="#fecaca" font-size="10.5" text-anchor="middle">Manipulates DB Query</text><text x="123" y="124" fill="#34d399" font-size="11" font-weight="700" text-anchor="middle">Fix: Parameterized Queries</text><rect x="245" y="48" width="190" height="106" rx="10" fill="#78350f" stroke="#fbbf24"/><text x="340" y="74" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">Cross-Site Scripting (XSS)</text><text x="340" y="96" fill="#fde68a" font-size="10.5" text-anchor="middle">Runs JS in Victim Browser</text><text x="340" y="124" fill="#34d399" font-size="11" font-weight="700" text-anchor="middle">Fix: Output Encoding + CSP</text><rect x="462" y="48" width="190" height="106" rx="10" fill="#4c1d95" stroke="#a78bfa"/><text x="557" y="74" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">CSRF / SSRF</text><text x="557" y="96" fill="#ddd6fe" font-size="10.5" text-anchor="middle">Forged Session / Internal Call</text><text x="557" y="124" fill="#34d399" font-size="11" font-weight="700" text-anchor="middle">Fix: Anti-CSRF Token + Allowlist</text></svg>',
    dmz: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#93c5fd" font-size="14" font-weight="700" text-anchor="middle">Network Segmentation: Screened Subnet (DMZ) Architecture</text><rect x="20" y="54" width="105" height="90" rx="10" fill="#7f1d1d" stroke="#f87171"/><text x="72" y="96" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Internet</text><text x="72" y="114" fill="#fecaca" font-size="10" text-anchor="middle">Untrusted</text><rect x="148" y="64" width="76" height="70" rx="8" fill="#b45309" stroke="#fbbf24"/><text x="186" y="96" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Ext FW</text><text x="186" y="112" fill="#fde68a" font-size="9.5" text-anchor="middle">WAF / IPS</text><rect x="248" y="46" width="160" height="106" rx="10" fill="#1e3a8a" stroke="#60a5fa"/><text x="328" y="74" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">DMZ (Screened)</text><text x="328" y="98" fill="#bfdbfe" font-size="11" text-anchor="middle">Web / Mail / DNS</text><text x="328" y="118" fill="#93c5fd" font-size="10" text-anchor="middle">Public-Facing Only</text><rect x="432" y="64" width="76" height="70" rx="8" fill="#b45309" stroke="#fbbf24"/><text x="470" y="96" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Int FW</text><text x="470" y="112" fill="#fde68a" font-size="9.5" text-anchor="middle">Strict ACL</text><rect x="530" y="54" width="130" height="90" rx="10" fill="#065f46" stroke="#34d399"/><text x="595" y="90" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Internal LAN</text><text x="595" y="110" fill="#a7f3d0" font-size="10.5" text-anchor="middle">DB / AD / SAP</text></svg>',
    cloud: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#93c5fd" font-size="14" font-weight="700" text-anchor="middle">Cloud Shared Responsibility Model (IaaS / PaaS / SaaS)</text><rect x="35" y="44" width="185" height="122" rx="10" fill="#1e293b" stroke="#60a5fa"/><text x="127" y="68" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">IaaS (VMs)</text><rect x="50" y="80" width="155" height="44" rx="6" fill="#1d4ed8"/><text x="127" y="106" fill="#fff" font-size="11" text-anchor="middle">Customer: OS + App + Data</text><rect x="50" y="130" width="155" height="24" rx="6" fill="#059669"/><text x="127" y="146" fill="#fff" font-size="10.5" text-anchor="middle">Provider: HW + Hypervisor</text><rect x="247" y="44" width="185" height="122" rx="10" fill="#1e293b" stroke="#60a5fa"/><text x="339" y="68" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">PaaS (App Engine)</text><rect x="262" y="80" width="155" height="32" rx="6" fill="#1d4ed8"/><text x="339" y="100" fill="#fff" font-size="11" text-anchor="middle">Customer: App + IAM + Data</text><rect x="262" y="118" width="155" height="36" rx="6" fill="#059669"/><text x="339" y="140" fill="#fff" font-size="10.5" text-anchor="middle">Provider: OS + Runtime + HW</text><rect x="460" y="44" width="185" height="122" rx="10" fill="#1e293b" stroke="#60a5fa"/><text x="552" y="68" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">SaaS (M365 / C4C)</text><rect x="475" y="80" width="155" height="24" rx="6" fill="#1d4ed8"/><text x="552" y="96" fill="#fff" font-size="11" text-anchor="middle">Customer: Data + Access</text><rect x="475" y="110" width="155" height="44" rx="6" fill="#059669"/><text x="552" y="136" fill="#fff" font-size="10.5" text-anchor="middle">Provider: App + OS + HW</text></svg>',
    siem: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#93c5fd" font-size="14" font-weight="700" text-anchor="middle">SOC Pipeline: Log Sources → SIEM Correlation → SOAR Response</text><rect x="24" y="48" width="145" height="106" rx="10" fill="#1e293b" stroke="#94a3b8"/><text x="96" y="74" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Log Sources</text><text x="96" y="96" fill="#cbd5e1" font-size="10.5" text-anchor="middle">Firewall • EDR • AD</text><text x="96" y="116" fill="#cbd5e1" font-size="10.5" text-anchor="middle">SAP SM20 • Cloud</text><line x1="169" y1="101" x2="215" y2="101" stroke="#38bdf8" stroke-width="2.5"/><rect x="215" y="48" width="215" height="106" rx="10" fill="#1e3a8a" stroke="#60a5fa"/><text x="322" y="76" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">SIEM Engine</text><text x="322" y="98" fill="#bfdbfe" font-size="11" text-anchor="middle">Aggregation + Normalization</text><text x="322" y="118" fill="#fde68a" font-size="11" text-anchor="middle">Correlation Rules + UEBA</text><line x1="430" y1="101" x2="474" y2="101" stroke="#34d399" stroke-width="2.5"/><rect x="474" y="48" width="182" height="106" rx="10" fill="#065f46" stroke="#34d399"/><text x="565" y="76" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">SOAR &amp; SOC</text><text x="565" y="98" fill="#a7f3d0" font-size="11" text-anchor="middle">Playbook Automation</text><text x="565" y="118" fill="#fff" font-size="10.5" text-anchor="middle">Isolate Host / Revoke Token</text></svg>',
    ir: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#93c5fd" font-size="14" font-weight="700" text-anchor="middle">Incident Response Lifecycle (NIST 800-61 / PICERL)</text><rect x="16" y="54" width="98" height="86" rx="9" fill="#1e3a8a" stroke="#60a5fa"/><text x="65" y="88" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">1. Prepare</text><text x="65" y="108" fill="#bfdbfe" font-size="9.5" text-anchor="middle">Playbooks/Drills</text><rect x="126" y="54" width="98" height="86" rx="9" fill="#1d4ed8" stroke="#60a5fa"/><text x="175" y="88" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">2. Identify</text><text x="175" y="108" fill="#bfdbfe" font-size="9.5" text-anchor="middle">SIEM / Triage</text><rect x="236" y="54" width="98" height="86" rx="9" fill="#b45309" stroke="#fbbf24"/><text x="285" y="88" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">3. Contain</text><text x="285" y="108" fill="#fde68a" font-size="9.5" text-anchor="middle">Isolate VLAN</text><rect x="346" y="54" width="98" height="86" rx="9" fill="#991b1b" stroke="#f87171"/><text x="395" y="88" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">4. Eradicate</text><text x="395" y="108" fill="#fecaca" font-size="9.5" text-anchor="middle">Remove Root</text><rect x="456" y="54" width="98" height="86" rx="9" fill="#065f46" stroke="#34d399"/><text x="505" y="88" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">5. Recover</text><text x="505" y="108" fill="#a7f3d0" font-size="9.5" text-anchor="middle">Clean Restore</text><rect x="566" y="54" width="98" height="86" rx="9" fill="#4c1d95" stroke="#a78bfa"/><text x="615" y="88" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">6. Lessons</text><text x="615" y="108" fill="#ddd6fe" font-size="9.5" text-anchor="middle">Post-Mortem</text></svg>',
    risk: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#93c5fd" font-size="14" font-weight="700" text-anchor="middle">Quantitative Risk Analysis &amp; Treatment Options</text><rect x="30" y="48" width="290" height="106" rx="10" fill="#1e3a8a" stroke="#60a5fa"/><text x="175" y="76" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">Core Formulas</text><text x="175" y="102" fill="#fde68a" font-size="12" font-weight="700" text-anchor="middle">SLE = Asset Value (AV) × EF</text><text x="175" y="128" fill="#34d399" font-size="12" font-weight="700" text-anchor="middle">ALE = SLE × ARO</text><rect x="350" y="48" width="300" height="106" rx="10" fill="#1e293b" stroke="#94a3b8"/><text x="500" y="74" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">4 Risk Responses</text><text x="500" y="98" fill="#a7f3d0" font-size="11.5" text-anchor="middle">Mitigate (Apply Controls) • Transfer (Insurance)</text><text x="500" y="122" fill="#fca5a5" font-size="11.5" text-anchor="middle">Avoid (Stop Activity) • Accept (Document Sign-Off)</text></svg>',
    nca: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#6ee7b7" font-size="14" font-weight="700" text-anchor="middle">Saudi NCA Regulatory Ecosystem (ECC-2:2024 • OTCC • CCC • CSCC)</text><rect x="26" y="48" width="145" height="96" rx="10" fill="#065f46" stroke="#34d399"/><text x="98" y="76" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">1. Governance</text><text x="98" y="98" fill="#a7f3d0" font-size="10.5" text-anchor="middle">Strategy • Committee</text><text x="98" y="116" fill="#a7f3d0" font-size="10.5" text-anchor="middle">Risk &amp; Compliance</text><rect x="188" y="48" width="145" height="96" rx="10" fill="#1e3a8a" stroke="#60a5fa"/><text x="260" y="76" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">2. Defense</text><text x="260" y="98" fill="#bfdbfe" font-size="10.5" text-anchor="middle">IAM/MFA • Crypto</text><text x="260" y="116" fill="#bfdbfe" font-size="10.5" text-anchor="middle">SIEM • Patching</text><rect x="350" y="48" width="145" height="96" rx="10" fill="#4c1d95" stroke="#a78bfa"/><text x="422" y="76" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">3. Resilience</text><text x="422" y="98" fill="#ddd6fe" font-size="10.5" text-anchor="middle">BCM • DRP • Backup</text><text x="422" y="116" fill="#ddd6fe" font-size="10.5" text-anchor="middle">Crisis Drills</text><rect x="512" y="48" width="145" height="96" rx="10" fill="#7c2d12" stroke="#fb923c"/><text x="584" y="76" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">4. Third-Party</text><text x="584" y="98" fill="#fed7aa" font-size="10.5" text-anchor="middle">Vendors • Cloud</text><text x="584" y="116" fill="#fed7aa" font-size="10.5" text-anchor="middle">KSA Data Residency</text></svg>',
    pdpl: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#6ee7b7" font-size="14" font-weight="700" text-anchor="middle">SDAIA PDPL Compliance Lifecycle (Saudi Personal Data Protection Law)</text><rect x="24" y="52" width="120" height="94" rx="9" fill="#065f46" stroke="#34d399"/><text x="84" y="84" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">Lawful Basis</text><text x="84" y="106" fill="#a7f3d0" font-size="10" text-anchor="middle">Consent / Contract</text><rect x="158" y="52" width="120" height="94" rx="9" fill="#1e3a8a" stroke="#60a5fa"/><text x="218" y="84" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">Minimization</text><text x="218" y="106" fill="#bfdbfe" font-size="10" text-anchor="middle">RoPA &amp; Purpose</text><rect x="292" y="52" width="120" height="94" rx="9" fill="#4c1d95" stroke="#a78bfa"/><text x="352" y="84" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">Subject Rights</text><text x="352" y="106" fill="#ddd6fe" font-size="10" text-anchor="middle">Access/Correct/Del</text><rect x="426" y="52" width="110" height="94" rx="9" fill="#b45309" stroke="#fbbf24"/><text x="481" y="84" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">Cross-Border</text><text x="481" y="106" fill="#fde68a" font-size="10" text-anchor="middle">Adequacy / SCC</text><rect x="550" y="52" width="106" height="94" rx="9" fill="#991b1b" stroke="#f87171"/><text x="603" y="84" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">Breach 72h</text><text x="603" y="106" fill="#fecaca" font-size="10" text-anchor="middle">Notify SDAIA</text></svg>',
    sap: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg"><text x="340" y="24" fill="#93c5fd" font-size="14" font-weight="700" text-anchor="middle">SAP GRC Access Control &amp; Purdue Model (IT / OT Level 3.5 DMZ)</text><rect x="24" y="46" width="300" height="114" rx="10" fill="#1e3a8a" stroke="#60a5fa"/><text x="174" y="72" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">SAP Security &amp; GRC</text><text x="174" y="96" fill="#bfdbfe" font-size="11" text-anchor="middle">PFCG (Roles) • SU53 (Auth Trace) • SM20 (Audit Log)</text><text x="174" y="118" fill="#fde68a" font-size="11" text-anchor="middle">ARA (SoD Check) + EAM (Firefighter Controller)</text><text x="174" y="140" fill="#34d399" font-size="10.5" text-anchor="middle">Never assign SAP_ALL in Production</text><rect x="352" y="46" width="304" height="114" rx="10" fill="#064e3b" stroke="#34d399"/><text x="504" y="72" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">Purdue Model (Energy OT / SCADA)</text><text x="504" y="94" fill="#a7f3d0" font-size="10.5" text-anchor="middle">Level 4–5: Corporate IT (ERP / C4C / Email)</text><rect x="380" y="104" width="248" height="20" rx="4" fill="#b45309"/><text x="504" y="118" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">Level 3.5: Industrial DMZ (Data Diode / FW)</text><text x="504" y="144" fill="#fde68a" font-size="10.5" text-anchor="middle">Level 0–3: SCADA / HMI / PLC / Substations</text></svg>'
  };

  // ===== 30 DEEP 5-LAYER UNIVERSITY LESSONS (4 QUARTERS) =====
  var LESSONS = [
    // Q1: D1 (5 Lessons)
    {
      id: "L01", q: 1, dom: "D1", time: "35 د", diagram: "cia",
      title: "1. ثالوث CIA وأنواع الضوابط الأمنية (Security Controls)",
      story: "في شركة خدمات طاقة، تم تعديل جدول أسعار الفوترة ليلاً دون أثر في السجلات؛ البيانات لم تُسرق، لكن النزاهة ضاعت وتعطلت الفواتير لـ 12 ساعة.",
      deep: "كل قرار أمني في العالم يحمي 3 ركائز: <strong>السرية Confidentiality</strong> (منع الاطلاع غير المصرح)، <strong>النزاهة Integrity</strong> (منع التعديل غير المصرح)، و<strong>التوافر Availability</strong> (استمرار الخدمة). ولتحقيقها نستخدم 4 فئات للضوابط (Technical, Managerial, Operational, Physical) و6 وظائف (Preventive يمنع مثل الجدار الناري، Detective يكتشف مثل SIEM، Corrective يصلح مثل النسخ الاحتياطي، Deterrent يردع، Compensating بديل عند تعذر الأصلي، Directive يوجّه مثل السياسات).",
      cs: "ربط بعلوم الحاسب: في أنظمة التشغيل (CS351) صلاحيات الملفات chmod تطبّق Preventive Confidentiality، ودوال الـ Checksum/Hashing في الشبكات تطبّق Integrity.",
      regRef: "NCA ECC-2:2024 — المكوّن 1-1 و2-1",
      regText: "توجب ضوابط NCA تحديد وحماية الأصول المعلوماتية وفق تصنيفها (سري/مقيّد/عام) مع وجود ضوابط وقائية واكتشافية وتصحيحية موثّقة.",
      task: "فكّر سريعاً: إذا أوقفت جدار الحماية (Preventive) بسبب عطل تقني مؤقت وفعّلت مراقبة السجلات المكثفة + عزل الشبكة، ما نوع الضابط المؤقت؟ (الجواب: Compensating Control).",
      qs: [
        ["أي مما يلي يُعد ضابطاً تقنياً اكتشافياً (Technical Detective Control)؟", ["نظام SIEM لتحليل السجلات والتنبيهات", "سياسة الاستخدام المقبول", "سياج حديدي حول مركز البيانات", "قفل بيومتري على الباب"], 0, "SIEM تقني (Technical) ويكتشف الحوادث أثناء أو بعد حدوثها (Detective)."],
        ["تعرض ملف عقد رسمي لتعديل رقم واحد فيه دون علم الإدارة؛ أي ركيزة من CIA تم انتهاكها أساساً؟", ["Integrity (النزاهة)", "Availability (التوافر)", "Deterrence (الردع)", "Confidentiality فقط"], 0, "التعديل غير المصرح به على البيانات يضرب Integrity مباشرة."],
        ["عندما يتعذر تطبيق ضابط أصلي بسبب نظام قديم فتطبق الشركة ضابطاً بديلاً يخفض نفس المخاطرة، يسمى:", ["Compensating Control", "Deterrent Control", "Physical Control", "Directive Control"], 0, "الضابط التعويضي (Compensating) يحل محل الضابط الأساسي عند تعذر تطبيقه تقنياً."]
      ]
    },
    {
      id: "L02", q: 1, dom: "D1", time: "35 د", diagram: "zerotrust",
      title: "2. معمارية الثقة الصفرية (Zero Trust) ومبدأ عدم الإنكار",
      story: "دخل مهاجم بشبكة VPN بمجرد سرقة كلمة مرور متعاقد، واستطاع الوصول لـ 40 خادماً داخلياً لأن الشبكة تفترض أن «كل من بالداخل موثوق».",
      deep: "<strong>Zero Trust</strong> تلغي مفهوم «الشبكة الداخلية الآمنة» وتعتمد قاعدة <em>Never Trust, Always Verify</em>. تتكون من مستويين: <strong>Control Plane</strong> (يضم Policy Engine وPolicy Administrator لتقييم الهوية وحالة الجهاز والموقع في كل طلب) و<strong>Data Plane</strong> (يضم Policy Enforcement Point PEP الذي يسمح أو يمنع الاتصال فعلياً). كما يضمن <strong>Non-Repudiation (عدم الإنكار)</strong> عدم قدرة المستخدم على إنكار توقيعه أو تنفيذه لمعاملة.",
      cs: "ربط بعلوم الحاسب: تشبه Zero Trust فكرة الـ Microservices Auth حيث يتحقق كل API Gateway من JWT Token في كل Request بدلاً من الاعتماد على IP داخلي.",
      regRef: "NCA ECC 2-2 و2-5 (عزل الشبكات والوصول الآمن)",
      regText: "تشدد NCA على تطبيق مبدأ أقل صلاحية (Least Privilege) وتجزئة الشبكات (Segmentation) والتحقق المستمر للوصول عن بُعد.",
      task: "تطبيق عملي: اذكر 3 إشارات يفحصها Policy Engine قبل السماح لموظف بفتح SAP Fiori من خارج المكتب (الهوية MFA + صحة الجهاز MDM/EDR + الموقع الجغرافي).",
      qs: [
        ["في معمارية Zero Trust، ما المكون الموجود في Data Plane الذي يفتح أو يقطع الاتصال الفعلي بالمورد؟", ["Policy Enforcement Point (PEP)", "Policy Engine فقط", "Root CA", "DNS Resolver"], 0, "PEP يعمل في Data Plane وينفّذ قرار السماح أو المنع الصادر من Policy Administrator."],
        ["أي مفهوم يمنع موظفاً من إنكار قيامه باعتماد تحويل مالي إلكتروني؟", ["Non-Repudiation (عدم الإنكار)", "Availability", "Obfuscation", "Load Balancing"], 0, "عدم الإنكار يتحقق غالباً عبر التوقيع الرقمي (Digital Signature) وسجلات التدقيق الموثوقة."],
        ["ما المبدأ الأساسي الذي تستند عليه Zero Trust؟", ["التحقق المستمر من كل طلب بغض النظر عن موقع الشبكة", "الوثوق التام بكل جهاز متصل عبر VPN", "إلغاء التشفير داخل الشبكة المحلية", "منح صلاحيات موحدة لكل الموظفين"], 0, "Zero Trust تفترض وجود اختراق محتمل داخل الشبكة وتتحقق من كل جلسة وطلب."]
      ]
    },
    {
      id: "L03", q: 1, dom: "D1", time: "40 د", diagram: "pki",
      title: "3. التشفير، التجزئة (Hashing)، والبنية التحتية للمفاتيح (PKI)",
      story: "أرسل قسم الموارد البشرية كشف رواتب مشفراً بملف ZIP وأرسل كلمة المرور في نفس الإيميل — مما أفقد التشفير أي قيمة حقيقية.",
      deep: "ينقسم التشفير إلى: <strong>متماثل Symmetric</strong> (مفتاح واحد سريع لحجم البيانات الكبير مثل <code>AES-256</code>)، و<strong>غير متماثل Asymmetric</strong> (مفتاحان عام/خاص مثل <code>RSA</code> و<code>ECC</code> لتبادل المفاتيح والتوقيع). أما <strong>Hashing</strong> (<code>SHA-256</code>) فهي دالة باتجاه واحد للتحقق من النزاهة وتخزين كلمات المرور مع <strong>Salting</strong>. وتدير <strong>PKI</strong> شهادات <code>X.509</code> عبر <code>CA</code> مع فحص الإلغاء عبر <code>CRL</code> و<code>OCSP</code>.",
      cs: "ربط بعلوم الحاسب: في الخوارزميات (CS353) يعتمد RSA على صعوبة تحليل الأعداد الأولية الكبيرة بينما يعتمد ECC على المنحنيات الإهليلجية بمفاتيح أقصر وأسرع للجوال.",
      regRef: "NCA ECC 2-8 (معايير التشفير الوطنية)",
      regText: "تُلزم NCA باستخدام خوارزميات تشفير معتمدة وقوية (مثل AES-256 وSHA-256 فأعلى) وإدارة آمنة لدورة حياة المفاتيح داخل HSM للأنظمة الحساسة.",
      task: "قارن بذهنك: للتوقيع الرقمي نُشفّر الـ Hash بالمفتاح الخاص (Private Key) للمرسل؛ أما لتشفير رسالة سرية لشخص فنشفّرها بمفتاحه العام (Public Key).",
      qs: [
        ["لإثبات هوية مرسل رسالة وعدم تعديلها (Digital Signature)، بأي مفتاح يتم توقيع الـ Hash؟", ["المفتاح الخاص للمرسل (Sender Private Key)", "المفتاح العام للمرسل", "المفتاح الخاص للمستقبل", "مفتاح AES مشترك"], 0, "المفتاح الخاص لا يملكه إلا المرسل، فالتوقيع به يثبت الهوية وعدم الإنكار، ويتحقق منه الجميع بالمفتاح العام."],
        ["أي خوارزمية هي الأنسب لتشفير قاعدة بيانات بحجم 10 تيرابايت بسرعة وأمان عالٍ؟", ["AES-256 (Symmetric)", "RSA-4096", "SHA-256", "MD5"], 0, "التشفير المتماثل AES-256 هو المعيار لتشفير البيانات الساكنة الضخمة (Data at Rest)."],
        ["ما فائدة إضافة Salt عشوائي قبل عمل Hash لكلمات المرور في قاعدة البيانات؟", ["إحباط هجمات Rainbow Tables وضمان اختلاف الـ Hash لنفس الكلمة", "تسريع فك تشفير كلمة المرور", "تقليل حجم قاعدة البيانات", "إلغاء الحاجة لـ HTTPS"], 0, "الـ Salt يجعل كل كلمة مرور متطابقة تنتج Hash مختلفاً تماماً فيُبطل الجداول المحسوبة مسبقاً."]
      ]
    },
    {
      id: "L04", q: 1, dom: "D1", time: "35 د", diagram: "tls",
      title: "4. بروتوكولات الحماية (TLS 1.3 / IPsec / SSH) وتخزين المفاتيح (HSM/TPM)",
      story: "اكتشف فريق التدقيق أن خادم تقارير داخلياً ما زال يقبل TLS 1.0 وSSLv3، ما سمح باعتراض جلسات الموظفين على الشبكة.",
      deep: "يجمع <strong>TLS 1.3</strong> بين التشفير غير المتماثل (للمصادقة وتبادل مفتاح الجلسة عبر <code>ECDHE</code> لتحقيق <strong>Perfect Forward Secrecy</strong>) ثم التشفير المتماثل السريع لنقل البيانات. لحماية مفاتيح التشفير نستخدم <strong>TPM</strong> (شريحة على اللوحة الأم للابتوب مثل BitLocker) و<strong>HSM</strong> (جهاز مخصص عالي الأمان لمفاتيح البنوك والـ CA).",
      cs: "ربط بعلوم الحاسب: في شبكات الحاسب يعمل TLS فوق طبقة النقل TCP (المنفذ 443 لـ HTTPS) بينما يعمل IPsec في طبقة الشبكة (Layer 3) لبناء أنفاق VPN.",
      regRef: "NCA ECC 2-8-2 (حماية البيانات أثناء النقل)",
      regText: "يجب تشفير جميع البيانات الحساسة أثناء النقل عبر الشبكات العامة والداخلية باستخدام بروتوكولات حديثة (TLS 1.2/1.3) وتعطيل البروتوكولات الضعيفة.",
      task: "تحقق عملياً: ما الفرق بين TPM وHSM؟ الأول شريحة داخل جهاز واحد؛ الثاني خادم/عتاد مخصص لخدمة مئات الخوادم وإدارة مفاتيح المؤسسة.",
      qs: [
        ["ما الميزة التي تضمن أن تسريب المفتاح الخاص للخادم مستقبلاً لا يسمح بفك تشفير جلسات TLS مسجلة سابقاً؟", ["Perfect Forward Secrecy (PFS / ECDHE)", "ECB Mode", "Static Key Sharing", "Base64 Encoding"], 0, "PFS يولّد مفتاح جلسة مؤقتاً فريداً لكل اتصال ولا يُستنتج من المفتاح الخاص طويل الأمد."],
        ["أي جهاز مخصص يُستخدم في البنوك ومزودي الشهادات (CA) لتوليد وحفظ المفاتيح الخاصة بأعلى مستوى عزل عتادي؟", ["HSM (Hardware Security Module)", "Hub", "Proxy Cache", "SSID"], 0, "HSM هو الجهاز المعياري المعتمد لحماية المفاتيح الجذرية والمؤسسية."],
        ["أي بروتوكول يُعد الخيار الآمن البديل عن Telnet لإدارة الخوادم عن بُعد عبر سطر الأوامر؟", ["SSH (Port 22)", "FTP (Port 21)", "HTTP (Port 80)", "SNMPv1"], 0, "SSH يشفر الجلسة والمصادقة بالكامل عكس Telnet الذي يرسل البيانات كنص واضح."]
      ]
    },
    {
      id: "L05", q: 1, dom: "D1", time: "35 د", diagram: "cia",
      title: "5. إدارة التغيير (Change Management) والأمن المادي والخداع الدفاعي",
      story: "قام مهندس بتحديث قاعدة جدار الحماية دون موافقة لجنة التغيير (CAB)، فتوقفت بوابة العملاء ساعتين ولم توجد خطة رجوع (Backout Plan).",
      deep: "التغيير العشوائي هو أحد أكبر أسباب الانقطاعات والثغرات. تشمل <strong>Change Management</strong>: طلب التغيير، تحليل الأثر، موافقة <code>CAB</code>، الاختبار في بيئة <code>Staging</code>، خطة الرجوع <strong>Rollback/Backout Plan</strong>، وفترة صيانة معتمدة. كما تشمل الحماية المادية <strong>Access Control Vestibule (Mantrap)</strong> و<code>Bollards</code>، بينما يستخدم الخداع الدفاعي <strong>Honeypot / Honeynet / Honeyfile</strong> لاستدراج المهاجم واكتشافه مبكراً.",
      cs: "ربط بعلوم الحاسب: في هندسة البرمجيات (CI/CD) نطبّق إدارة التغيير عبر Pull Requests، ومراجعة الكود، والاختبارات الآلية قبل النشر للإنتاج.",
      regRef: "NCA ECC 2-11 (إدارة التغيير للأنظمة الحساسة)",
      regText: "يُمنع إجراء تعديلات مباشرة على بيئة الإنتاج بدون تقييم أثر أمني وموافقة رسمية واختبار مسبق وخطة استرجاع موثّقة.",
      task: "تطبيق سريع: وضع ملف وهمي باسم `Passwords_2026.xlsx` على خادم ملفات لمراقبة من يفتحه هو مثال على: Honeyfile.",
      qs: [
        ["ما العنصر الإلزامي الذي يجب إعداده قبل تنفيذ أي تغيير حرج على خادم إنتاج لضمان العودة السريعة عند الفشل؟", ["Backout / Rollback Plan", "Bollards", "Honeypot", "NDA"], 0, "خطة الرجوع (Backout Plan) تضمن استعادة النظام فوراً إذا سبب التحديث عطلاً."],
        ["غرفة ببابين لا يفتح الثاني إلا بعد إغلاق الأول لمنع التسلل خلف موظف (Tailgating) تسمى:", ["Access Control Vestibule (Mantrap)", "Faraday Cage", "Air Gap", "Demilitarized Zone"], 0, "Access Control Vestibule يمنع Tailgating/Piggybacking في مراكز البيانات."],
        ["ما الغرض الأساسي من نشر Honeypot داخل شبكة معزولة؟", ["اكتشاف المهاجمين ودراسة أساليبهم وتنبيه فريق SOC مبكراً", "تسريع سرعة الإنترنت", "استبدال الجدار الناري", "نسخ قواعد البيانات احتياطياً"], 0, "Honeypot أداة خداع واكتشاف مبكر (Deception & Detection)."]
      ]
    },

    // Q1-Q2: D2 (5 Lessons)
    {
      id: "L06", q: 1, dom: "D2", time: "35 د", diagram: "attack",
      title: "6. الجهات المهددة (Threat Actors) والهندسة الاجتماعية",
      story: "تلقى موظف مالية مكالمة صوتية متقنة (Vishing) تنتحل صوت المدير المالي وتطلب تحويلاً عاجلاً قبل نهاية الدوام بنصف ساعة.",
      deep: "تتفاوت الجهات المهددة في الموارد والدوافع: <strong>Nation-State / APT</strong> (دول ذات تمويل ضخم وأهداف تجسس وبنية تحتية)، <strong>Organized Crime</strong> (دافع مالي وفدية)، <strong>Insider Threat</strong> (موظف أو متعاقد يملك صلاحيات مسبقة وهو الأخطر)، <strong>Hacktivist</strong> (دافع أيديولوجي)، و<strong>Script Kiddie</strong>. وتستغل الهندسة الاجتماعية مبادئ نفسية: الاستعجال (Urgency)، السلطة (Authority)، والندرة عبر <code>Phishing</code>، <code>Spear Phishing</code>، <code>Whaling</code>، <code>Vishing</code>، و<code>Smishing</code>.",
      cs: "ربط بعلوم الحاسب: حتى أقوى خوارزميات التشفير لا تمنع اختراقاً إذا أعطى المستخدم مفتاحه لمهاجم عبر صفحة تصيّد مطابقة (Typosquatting).",
      regRef: "NCA ECC 1-10 (التوعية والتدريب بالأمن السيبراني)",
      regText: "تُلزم NCA بتنفيذ برامج توعية دورية ومحاكاة تصيّد إلكتروني للموظفين خصوصاً أصحاب الصلاحيات الحساسة والمالية.",
      task: "ميّز الفرق: استهداف الرئيس التنفيذي برسالة مخصصة يسمى Whaling؛ واستهداف موظف معيّن ببحث مسبق يسمى Spear Phishing.",
      qs: [
        ["هجوم تصيّد موجه خصيصاً نحو المدير التنفيذي أو عضو مجلس إدارة يُعرف باسم:", ["Whaling", "Smishing", "Watering Hole", "Tailgating"], 0, "Whaling هو Spear Phishing يستهدف كبار التنفيذيين (Big Fish)."],
        ["لماذا يُصنّف التهديد الداخلي (Insider Threat) غالباً كأحد أصعب التهديدات اكتشافاً؟", ["لأن الموظف يملك صلاحيات شرعية ومعرفة داخلية بالأنظمة", "لأنه يستخدم هجمات DDoS دائماً", "لأنه لا يترك أي أثر في SM20 أبداً", "لأنه يأتي فقط من خارج الدولة"], 0, "صاحب الصلاحية الشرعية يتجاوز الجدار الناري الخارجي بسهولة ويلزم كشفه عبر UEBA وSoD."],
        ["انتحال مهاجم صفة مدير تقنية المعلومات وإصدار أمر عاجل لموظف الدعم بتصفير كلمة مرور يستغل مبدأي:", ["Authority و Urgency", "Consensus و Scarcity", "Hashing و Salting", "Availability و Integrity"], 0, "الهندسة الاجتماعية تعتمد على السلطة (Authority) والاستعجال (Urgency) لتعطيل التفكير النقدي."]
      ]
    },
    {
      id: "L07", q: 1, dom: "D2", time: "40 د", diagram: "attack",
      title: "7. البرمجيات الخبيثة (Malware) وهجمات الفدية (Ransomware)",
      story: "فتح موظف مرفق فاتورة مزيفاً؛ خلال 18 دقيقة تشفرت 300 محطة عمل وامتد الهجوم عبر SMB لخادم النسخ الاحتياطي المتصل بالشبكة.",
      deep: "الأنواع الأساسية: <strong>Ransomware</strong> (تشفير + ابتزاز مزدوج بنشر البيانات)، <strong>Trojan / RAT</strong> (متنكر كبرنامج سليم ويفتح تحكماً عن بُعد)، <strong>Worm</strong> (ينتشر ذاتياً عبر الشبكة بدون تدخل المستخدم)، <strong>Rootkit</strong> (يختبئ في نواة النظام Kernel)، <strong>Fileless Malware</strong> (يعمل في الذاكرة RAM عبر PowerShell لتفادي مضادات الفيروسات التقليدية)، و<strong>Logic Bomb</strong> (ينفجر عند شرط أو تاريخ محدد).",
      cs: "ربط بعلوم الحاسب: الـ Rootkit يعمل في Ring 0 (Kernel Mode في أنظمة التشغيل CS351)، لذلك يسهل عليه إخفاء العمليات والملفات عن برامج User Mode.",
      regRef: "NCA ECC 2-12 و2-9 (حماية النسخ الاحتياطية غير القابلة للتعديل)",
      regText: "يجب الاحتفاظ بنسخ احتياطية معزولة (Offline/Immutable) ومختبرة دورياً لضمان التعافي من هجمات الفدية دون دفع فدية.",
      task: "تطبيق سريع: لماذا فشلت الشركة في القصة أعلاه في الاستعادة؟ لأن النسخ الاحتياطي كان متصلاً بنفس الشبكة بدون عزل (Air-gap / Immutability).",
      qs: [
        ["برمجية خبيثة تنفّذ أوامرها مباشرة في الذاكرة RAM باستخدام PowerShell دون كتابة ملف تنفيذي على القرص تسمى:", ["Fileless Malware", "Boot Sector Virus", "Keylogger عتادي", "Adware"], 0, "Fileless Malware تتجنب فحص التوقيعات على القرص وتُكتشف عبر EDR ومراقبة السلوك."],
        ["ما الفارق الجوهري بين الدودة (Worm) والفيروس (Virus)؟", ["الدودة تنتشر ذاتياً عبر الشبكة دون الحاجة لتشغيل ملف مضيف من المستخدم", "الفيروس لا يضر الملفات", "الدودة تعمل فقط على الهواتف", "لا يوجد فرق بينهما"], 0, "Worm تستغل ثغرات الشبكة للانتشار الذاتي التلقائي (Self-propagating)."],
        ["أقوى خط دفاع لضمان استعادة البيانات بعد هجوم Ransomware دون دفع فدية هو:", ["نسخ احتياطية معزولة وغير قابلة للتعديل (Immutable / Offline Backups)", "إيقاف الجدار الناري", "استخدام Wi-Fi عام", "تغيير شاشات الموظفين"], 0, "النسخ المعزولة (Immutable/Air-gapped) تحمي النسخ من التشفير أثناء الهجوم."]
      ]
    },
    {
      id: "L08", q: 1, dom: "D2", time: "40 د", diagram: "webapp",
      title: "8. ثغرات تطبيقات الويب (SQLi, XSS, CSRF, SSRF, Buffer Overflow)",
      story: "أدخل مهاجم الرمز `' OR 1=1 --` في مربع البحث ببوابة موردين قديمة، فظهر له جدول حسابات 4,000 مورد بالكامل.",
      deep: "في تطبيقات الويب: <strong>SQL Injection</strong> يحقن أوامر قواعد بيانات (الحل: <code>Parameterized Queries / Prepared Statements</code>). <strong>XSS</strong> يحقن JavaScript يُنفَّذ في متصفح الضحية لسرقة الجلسة (الحل: <code>Output Encoding / esc()</code> و<code>CSP</code>). <strong>CSRF</strong> يجبر متصفح المستخدم المسجل على إرسال طلب غير مقصود (الحل: <code>Anti-CSRF Token</code> و<code>SameSite Cookie</code>). <strong>Buffer Overflow</strong> يكتب بيانات تتجاوز الذاكرة المخصصة لتنفيذ كود عشوائي (الحل: <code>Bounds Checking</code> و<code>ASLR/DEP</code>).",
      cs: "ربط بعلوم الحاسب: تماماً مثل ما طبّقنا في منصتنا هذه بدالة esc() لحماية innerHTML من ثغرات XSS عند استيراد ملفات JSON!",
      regRef: "NCA ECC 2-15 (أمن تطبيقات الويب وفحص الشفرة)",
      regText: "تُلزم NCA بوضع جدار حماية لتطبيقات الويب (WAF) وإجراء فحص ثغرات واختبار اختراق قبل إطلاق التطبيقات الخارجية.",
      task: "تحقق سريع: ما الفرق بين SAST وDAST؟ SAST يفحص الكود المصدري قبل التشغيل (White-box)، وDAST يختبر التطبيق أثناء تشغيله (Black-box).",
      qs: [
        ["ما العلاج الجذري الأفضل برمجياً لمنع ثغرة SQL Injection؟", ["استخدام الاستعلامات المعلمية (Parameterized Queries / Prepared Statements)", "إخفاء رسائل الخطأ فقط", "استخدام HTTPS فقط", "تغيير اسم قاعدة البيانات"], 0, "Parameterized Queries تفصل تماماً بين بنية أمر SQL ومدخلات المستخدم."],
        ["ما أفضل دفاع في الكود ضد ثغرات Stored XSS عند عرض مدخلات المستخدمين داخل HTML؟", ["تنظيف وترميز المخرجات (Output Encoding / Escaping) مع سياسة CSP", "زيادة حجم الذاكرة العشوائية", "تعطيل DNS", "استخدام Telnet"], 0, "Output Encoding يحوّل الرموز مثل <script> لنص آمن لا ينفذه المتصفح."],
        ["هجوم يجبر الخادم الداخلي على إرسال طلبات إلى عناوين داخلية محجوبة مثل Metadata السحابة يُعرف باسم:", ["SSRF (Server-Side Request Forgery)", "ARP Poisoning", "Bluejacking", "Typosquatting"], 0, "SSRF يستغل الخادم كوسيط للوصول إلى موارد داخلية غير مكشوفة للإنترنت."]
      ]
    },
    {
      id: "L09", q: 1, dom: "D2", time: "35 د", diagram: "attack",
      title: "9. هجمات الشبكات واللاسلكي (DDoS, On-Path, DNS/ARP, Evil Twin)",
      story: "في مقهى قريب من مقر الشركة، بثّ مهاجم شبكة Wi-Fi بنفس اسم شبكة المقهى (Evil Twin) واعتراض بيانات موظف فتح بريده بدون VPN.",
      deep: "تشمل هجمات الشبكات: <strong>On-Path (MITM)</strong> لاعتراض الاتصال، <strong>ARP Poisoning</strong> لتوجيه حركة الشبكة المحلية عبر جهاز المهاجم (الدفاع: <code>DAI - Dynamic ARP Inspection</code>)، <strong>DNS Poisoning</strong> (الدفاع: <code>DNSSEC</code>)، <strong>DDoS / Amplification</strong> لإغراق الخدمة (الدفاع: <code>CDN / Scrubbing / Rate Limiting</code>)، وفي الشبكات اللاسلكية <strong>Evil Twin</strong> و<strong>Deauth</strong> (الدفاع: <code>WPA3-Enterprise 802.1X + VPN</code>).",
      cs: "ربط بعلوم الحاسب: يشتغل ARP في Layer 2 بدون مصادقة افتراضياً، لذلك يسهل انتحال عنوان MAC البوابة الافتراضية إن لم يُفعَّل DAI على السويتش.",
      regRef: "NCA ECC 2-5-3 (تأمين الشبكات اللاسلكية)",
      regText: "يجب تأمين الشبكات اللاسلكية المؤسسية ببروتوكول تشفير قوي ومصادقة مركزية (WPA3/802.1X) وعزل شبكة الضيوف تماماً عن الشبكة الداخلية.",
      task: "قارن سريعاً: هجوم MAC Flooding يملأ جدول CAM في السويتش ليحوله إلى Hub؛ والحل تفعيل Port Security.",
      qs: [
        ["أي ميزة على السويتش تمنع هجوم ARP Spoofing داخل الشبكة المحلية؟", ["Dynamic ARP Inspection (DAI)", "NAT", "Split Tunneling", "SSID Broadcast"], 0, "DAI يتحقق من مطابقة حزم ARP مع جدول DHCP Snooping الموثوق."],
        ["لماذا يحمي بروتوكول DNSSEC من هجمات تسميم ذاكرة الـ DNS؟", ["لأنه يوقّع سجلات DNS رقمياً للتحقق من صحتها وسلامتها", "لأنه يشفر القرص الصلب", "لأنه يمنع رسائل SMS", "لأنه يغلق المنفذ 443"], 0, "DNSSEC يضيف توقيعاً تشفيرياً لسجلات DNS لمنع تزوير العناوين."],
        ["نقطة وصول لاسلكية مزيفة تحمل نفس اسم شبكة شرعية لخداع المستخدمين واعتراض بياناتهم تسمى:", ["Evil Twin", "BGP Hijack", "Zero-Day", "Smurf Attack"], 0, "Evil Twin تنتحل نفس الـ SSID لاصطياد المستخدمين وسرقة بيانات الدخول."]
      ]
    },
    {
      id: "L10", q: 1, dom: "D2", time: "35 د", diagram: "attack",
      title: "10. الثغرات الصفرية، سلسلة الإمداد (Supply Chain)، وتقوية الأنظمة",
      story: "انكشف تحديث رسمي لبرنامج مراقبة شبكات عالمي (مثل SolarWinds) كان يحتوي على باب خلفي زرعه مهاجم داخل خادم البناء قبل التوزيع.",
      deep: "<strong>Zero-Day</strong> ثغرة غير معروفة للمصنّع ولم يصدر لها تصحيح بعد. <strong>Supply Chain Attack</strong> يخترق مورداً موثوقاً للوصول لمئات عملائه. وتتم معالجة الثغرات عبر دورة <strong>Vulnerability Management</strong>: الاكتشاف (<code>Credentialed Scan</code> أدق من غير المعتمد)، التقييم بـ <code>CVSS</code> والاعتماد على استغلالها الفعلي، ثم المعالجة: <strong>Patching</strong>، <strong>Virtual Patching (WAF/IPS)</strong>، <strong>Hardening</strong> (إغلاق المنافذ غير اللازمة وتغيير كلمات المرور الافتراضية)، و<strong>Segmentation</strong>.",
      cs: "ربط بعلوم الحاسب: استخدام SBOM (قائمة مكونات البرمجيات) يكشف لك فوراً إن كان مشروعك يعتمد على مكتبة مفتوحة المصدر مصابة مثل Log4j.",
      regRef: "NCA ECC 2-10 و4-1 (إدارة الثغرات وأمن الطرف الثالث)",
      regText: "تُلزم NCA بمسح الثغرات دورياً ومعالجة الثغرات الحرجة ضمن مدد زمنية محددة وتقييم مخاطر الموردين قبل الربط.",
      task: "حالة عملية: إذا ظهرت ثغرة CVSS 9.8 على نظام قديم لا يقبل تحديثاً هذا الأسبوع، ما الحل العاجل؟ Virtual Patching عبر WAF/IPS + عزل شبكي (Segmentation).",
      qs: [
        ["لماذا يعطي فحص الثغرات المعتمد (Credentialed Scan) نتائج أدق من الفحص غير المعتمد؟", ["لأنه يدخل بحساب قراءة ليفحص إصدارات البرامج والملفات والإعدادات الداخلية مباشرة", "لأنه يوقف الخادم أثناء الفحص", "لأنه لا يتطلب شبكة", "لأنه يخترق كلمة مرور المدير"], 0, "Credentialed Scan يرى البرامج المثبتة والتصحيحات الناقصة بعمق ويقلل النتائج الإيجابية الخاطئة."],
        ["عند وجود ثغرة خطيرة في تطبيق ويب يتعذر تعديل شفرته فوراً، ما الإجراء الوقائي المؤقت الأنسب؟", ["Virtual Patching عبر قواعد WAF/IPS", "إلغاء جميع كلمات المرور", "فتح جميع المنافذ", "حذف سجلات SIEM"], 0, "WAF/IPS يصد نمط الاستغلال على مستوى الشبكة لحين صدور التصحيح الدائم."],
        ["اختراق تحديث برمجي من شركة مزوّدة ليصيب جميع عملائها يُصنف كهجوم:", ["Supply Chain Attack", "Tailgating", "Shoulder Surfing", "Bluebugging"], 0, "استهداف المورّد للوصول إلى العملاء هو التعريف الدقيق لهجوم سلسلة الإمداد."]
      ]
    },

    // Q1-Q2: D3 (5 Lessons)
    {
      id: "L11", q: 1, dom: "D3", time: "40 د", diagram: "dmz",
      title: "11. هندسة الشبكات الآمنة، الجدران النارية، والـ DMZ",
      story: "وضعت شركة خادم الويب وخادم قاعدة بيانات العملاء في نفس الـ VLAN بدون عزل؛ عند اختراق نموذج الويب، سحب المهاجم قاعدة البيانات فوراً.",
      deep: "تُبنى الشبكة الآمنة بمبدأ <strong>Defense-in-Depth</strong>: عزل الخوادم المكشوفة للإنترنت داخل <strong>Screened Subnet (DMZ)</strong> بين جدارين ناريين، تقسيم الشبكة الداخلية عبر <strong>VLANs</strong> و<strong>NAC (802.1X)</strong>، استخدام <strong>NGFW</strong> للفحص العميق للتطبيقات، و<strong>IPS</strong> (يعمل Inline للمنع) مقابل <strong>IDS</strong> (مراقبة سلبية للتنبيه فقط)، مع <strong>Forward Proxy</strong> (لحماية الموظفين) و<strong>Reverse Proxy</strong> (لحماية الخوادم وتوزيع الحمل).",
      cs: "ربط بعلوم الحاسب: قاعدة Stateful Firewall تتتبع حالة اتصال TCP (SYN/ACK) في جدول الجلسات بينما Stateless ACL تفحص كل حزمة بمعزل عن سابقتها.",
      regRef: "NCA ECC 2-5-1 (عزل وتجزئة الشبكات)",
      regText: "يجب فصل شبكات الخوادم المكشوفة للإنترنت (DMZ) عن الشبكة الداخلية وقواعد البيانات، وفرض قواعد جدار حماية بمبدأ المنع الافتراضي (Implicit Deny).",
      task: "قارن سريعاً: Proxy يحمي المستخدمين عند خروجهم للإنترنت هو Forward Proxy؛ أما الذي يقف أمام خوادمك لاستقبال الزوار وتوزيع الحمل فهو Reverse Proxy.",
      qs: [
        ["ما الفارق التشغيلي الرئيسي بين IDS وIPS؟", ["IPS يعمل داخل مسار الشبكة (Inline) ويمنع الهجوم فوراً، بينما IDS يراقب وينبّه فقط", "IDS أغلى دائماً", "IPS لا يقرأ الحزم", "IDS يمنع الهجمات تلقائياً بدون تنبيه"], 0, "IPS استباقي (Inline/Active Prevention) بينما IDS استكشافي (Passive Detection)."],
        ["أين يجب وضع خادم بوابة عملاء عامة يتصل به المستخدمون من الإنترنت؟", ["داخل Screened Subnet (DMZ) معزولة عن الشبكة الداخلية", "على نفس VLAN خادم Active Directory", "على شبكة Wi-Fi الضيوف", "داخل شبكة OT مباشرة"], 0, "DMZ تعزل الخوادم العامة بحيث لا يؤدي اختراقها للوصول المباشر للشبكة الداخلية."],
        ["أي تقنية تفحص حالة الجهاز (تحديث النظام ومضاد الفيروسات) قبل السماح له بالاتصال بالشبكة عبر المنفذ؟", ["NAC (Network Access Control / 802.1X)", "NAT", "SMTP", "NTP"], 0, "NAC يفرض شروط السلامة والمصادقة قبل منح الجهاز صلاحية دخول الشبكة."]
      ]
    },
    {
      id: "L12", q: 1, dom: "D3", time: "40 د", diagram: "cloud",
      title: "12. أمن الحوسبة السحابية، الحاويات، وIaC (IaaS / PaaS / SaaS)",
      story: "أنشأ مطوّر حاوية تخزين سحابية (S3 Bucket) للاختبار وتركها مفتوحة للعموم (Public Read)، فتسرّبت ملفات هويات خلال ساعات.",
      deep: "في <strong>Shared Responsibility Model</strong>، يتحمّل العميل دائماً مسؤولية <strong>البيانات والهويات والإعدادات</strong> مهما كان النموذج (`IaaS`, `PaaS`, `SaaS`). لحماية السحابة نستخدم: <strong>CSPM</strong> (يكتشف أخطاء الإعداد مثل Public Bucket)، <strong>CASB</strong> (يراقب استخدام تطبيقات SaaS ويكشف Shadow IT)، <strong>CIEM</strong> (يقلّص صلاحيات IAM الزائدة)، و<strong>Infrastructure as Code (IaC)</strong> لأتمتة البناء الآمن القابل للتكرار مع الحاويات (Containers) والـ <code>Microservices</code>.",
      cs: "ربط بعلوم الحاسب: الحاويات (Docker) تتشارك نواة نظام التشغيل (Host Kernel) عكس الـ VMs التي يملك كل منها نظام تشغيل مستقلاً، لذا تتطلب الحاويات فحص الصور وتقليل الصلاحيات.",
      regRef: "NCA CCC (ضوابط الأمن السيبراني للحوسبة السحابية)",
      regText: "تُلزم NCA CCC بتوطين البيانات والنسخ الاحتياطية الحساسة داخل حدود المملكة العربية السعودية وتفعيل التشفير وإدارة المفاتيح والتحقق المستمر من الإعدادات.",
      task: "تطبيق عملي: موظفون يستخدمون موقع تحويل PDF مجاني غير معتمد لرفع عقود؛ ما الأداة السحابية التي تكتشف وتمنع هذا Shadow IT؟ (الجواب: CASB).",
      qs: [
        ["في جميع نماذج الحوسبة السحابية (IaaS وPaaS وSaaS)، ما المسؤولية التي تبقى دائماً على عاتق العميل؟", ["حماية بياناته وتصنيفها وإدارة صلاحيات الوصول (IAM)", "صيانة التكييف في مركز بيانات المزوّد", "تحديث الـ Hypervisor", "حراسة بوابات مركز البيانات"], 0, "البيانات والهويات وإدارة الصلاحيات مسؤولية العميل الدائمة في كل نماذج السحابة."],
        ["ما الأداة المخصصة لاكتشاف أخطاء الإعداد السحابي تلقائياً مثل فتح حاوية تخزين للعموم؟", ["CSPM (Cloud Security Posture Management)", "NTP", "BGP", "RAID"], 0, "CSPM يفحص إعدادات AWS/Azure/GCP باستمرار ضد معايير الأمان."],
        ["أي مبدأ يجعل استبدال خادم مخترق بنسخة نظيفة موحدة أسرع وأكثر أماناً من محاولة تنظيفه يدوياً؟", ["Immutable Infrastructure عبر IaC", "Patching اليدوي على الإنتاج", "مشاركة كلمة مرور root", "تعطيل السجلات"], 0, "البنية غير القابلة للتعديل (Immutable) تستبدل الخادم بصورة قياسية نظيفة تلقائياً."]
      ]
    },
    {
      id: "L13", q: 1, dom: "D3", time: "35 د", diagram: "dmz",
      title: "13. المرونة والتعافي من الكوارث (BCP, DRP, RTO, RPO, Backups)",
      story: "تعرض مركز بيانات لعطل كهربائي كامل؛ نجحت الشركة في استعادة الخوادم خلال ساعتين (RTO)، لكن آخر نسخة احتياطية كانت قبل 24 ساعة فضاع عمل يوم كامل (RPO).",
      deep: "فرق حرج جداً في الاختبار والعمل: <strong>RTO</strong> (أقصى وقت مسموح لتوقف الخدمة)، <strong>RPO</strong> (أقصى كمية بيانات مسموح بفقدانها زمنياً)، <strong>MTTR</strong> (متوسط وقت الإصلاح)، و<strong>MTBF</strong> (متوسط الوقت بين الأعطال). وللنسخ الاحتياطي: <strong>Full</strong> (كامل وبطيء)، <strong>Incremental</strong> (أسرع نسخ يومي لكنه أبطأ في الاستعادة)، و<strong>Differential</strong> (وسط). ولمواقع التعافي: <strong>Hot Site</strong> (جاهز خلال دقائق والأغلى)، <strong>Warm Site</strong>، و<strong>Cold Site</strong> (أرخص ويحتاج أياماً).",
      cs: "ربط بعلوم الحاسب: أنظمة RAID مثل RAID 1 (Mirroring) وRAID 5/6/10 تحمي من تعطل قرص صلب (Availability)، لكنها ليست بديلاً عن النسخ الاحتياطي ضد الحذف أو الفدية!",
      regRef: "NCA ECC 3-1 (صمود الأمن السيبراني واستمرارية الأعمال)",
      regText: "توجب NCA إجراء تحليل أثر الأعمال (BIA) واختبار خطط التعافي من الكوارث (Tabletop / Failover) سنوياً على الأقل.",
      task: "تمرين سريع: قاعدة 3-2-1 للنسخ الاحتياطي تعني: 3 نسخ من البيانات، على وسيطين مختلفين، ونسخة واحدة خارج الموقع (Offsite/Immutable).",
      qs: [
        ["إذا اشترطت الإدارة ألا يتجاوز فقدان المعاملات 15 دقيقة عند حدوث كارثة، فهذا يحدد قيمة:", ["RPO (Recovery Point Objective)", "RTO", "MTBF", "ALE"], 0, "RPO يقيس الحد الأقصى المقبول لفقدان البيانات زمنياً ويحدد وتيرة النسخ الاحتياطي."],
        ["أي نوع من مواقع التعافي من الكوارث يوفر أقل وقت توقف (RTO) ولكنه الأعلى تكلفة؟", ["Hot Site", "Cold Site", "Warm Site", "Mobile Trailer"], 0, "Hot Site يحتوي على أجهزة وبيانات محدثة لحظياً وجاهز للتشغيل الفوري."],
        ["لماذا لا يُعد نظام RAID 5 بديلاً عن النسخ الاحتياطي (Backup)؟", ["لأن RAID يحمي من تعطل القرص فقط ولا يحمي من الحذف أو تشفير Ransomware", "لأنه بطيء جداً", "لأنه لا يدعم Linux", "لأنه يحذف البيانات يومياً"], 0, "إذا حذف المستخدم ملفاً أو شفره فيروس فدية فسينعكس ذلك فوراً على كل أقراص RAID."]
      ]
    },
    {
      id: "L14", q: 1, dom: "D3", time: "35 د", diagram: "cia",
      title: "14. حماية البيانات، التصنيف، التعتيم (Masking)، وDLP",
      story: "احتاج فريق تطوير نسخ قاعدة بيانات العملاء لبيئة الاختبار، فنسخوها بأسماء وهويات حقيقية ثم تسربت من خادم التطوير غير المحمي.",
      deep: "تمر البيانات بـ 3 حالات: <strong>At Rest</strong> (التشفير الكامل للأقراص وقواعد البيانات)، <strong>In Transit</strong> (TLS/IPsec)، و<strong>In Use</strong> (حماية الذاكرة وConfidential Computing). ولحماية الخصوصية نستخدم: <strong>Data Masking</strong> (إخفاء أجزاء مثل آخر 4 أرقام)، <strong>Tokenization</strong> (استبدال الرقم برمز عشوائي في بيئة PCI-DSS)، و<strong>DLP</strong> (منع تسريب البيانات الحساسة عبر البريد أو USB أو المتصفح).",
      cs: "ربط بعلوم الحاسب: الفرق بين Encryption وTokenization أن التشفير قابل للفك رياضياً بالمفتاح، بينما الـ Token قيمة عشوائية لا معنى لها بدون جدول الربط (Token Vault).",
      regRef: "SDAIA PDPL وNCA ECC 2-7 (حماية البيانات وتصنيفها)",
      regText: "يُحظر استخدام بيانات شخصية حقيقية في بيئات الاختبار والتطوير دون إخفاء هويتها (Anonymization/Masking) وتصنيفها حسب مستوى الحساسية.",
      task: "تطبيق سريع: عندما تمنع المنظومة إرسال إيميل يحتوي على 10 أرقام هويات وطنية لخارج الشركة، فهذا دور: Network/Endpoint DLP.",
      qs: [
        ["ما أفضل إجراء أمني عند الحاجة لنسخ قاعدة بيانات عملاء حقيقية إلى بيئة الاختبار للمبرمجين؟", ["إخفاء وتعتيم البيانات الشخصية (Data Masking / Anonymization)", "نسخها كما هي مع تغيير كلمة مرور الخادم", "ضغطها بملف ZIP", "وضعها على Google Drive"], 0, "إخفاء الهوية أو Data Masking يمنع كشف بيانات العملاء الحقيقية في بيئات أقل حماية."],
        ["أي تقنية تستبدل رقم بطاقة الدفع برمز عشوائي لا يمكن استرجاع الأصل منه رياضياً بدون خزنة خاصة (Vault)؟", ["Tokenization", "Base64", "Hashing فقط", "Compression"], 0, "Tokenization تقلل نطاق الامتثال لـ PCI-DSS وتفصل الرمز عن البيانات الحساسة."],
        ["ما الأداة المخصصة لاكتشاف ومنع نسخ ملفات مصنفة «سري» إلى فلاش USB أو رفعها لخدمة سحابية عامة؟", ["DLP (Data Loss Prevention)", "DNS", "DHCP", "BGP"], 0, "Endpoint وNetwork DLP يراقبان حركة البيانات المصنفة ويمنعان تسريبها."]
      ]
    },
    {
      id: "L15", q: 1, dom: "D3", time: "35 د", diagram: "sap",
      title: "15. أمن الأنظمة المدمجة، إنترنت الأشياء (IoT)، وبيئات OT/SCADA",
      story: "استغل مهاجم كاميرا مراقبة ذكية بكلمة مرور مصنعية على الشبكة، وتسلل منها إلى شبكة التحكم الصناعي لغياب العزل.",
      deep: "في أنظمة <strong>OT / ICS / SCADA / PLC</strong> تنقلب الأولوية من <code>CIA</code> إلى <strong>Safety & Availability</strong> أولاً لأن التوقف قد يسبب خطراً بشرياً أو انقطاع كهرباء. ولأن أجهزة OT قديمة ولا تقبل مضادات فيروسات أو تحديثات متكررة، نعتمد على <strong>نموذج Purdue</strong> بفصل شبكة IT (المستوى 4–5) عن شبكة OT (المستوى 0–3) عبر <strong>المستوى 3.5 (Industrial DMZ)</strong> أو <strong>Data Diode</strong> (بوابة أحادية الاتجاه) مع مراقبة سلبية غير تدخلية (Passive OT IDS).",
      cs: "ربط بعلوم الحاسب: الأنظمة المدمجة (Embedded Systems / RTOS) تعمل بموارد محدودة وزمن استجابة لحظي (Real-Time)، لذا الفحص النشط (Active Scanning) قد يوقف PLC عن العمل!",
      regRef: "NCA OTCC-1:2022 (ضوابط الأمن السيبراني للتقنيات التشغيلية)",
      regText: "تمنع NCA OTCC الاتصال المباشر بين شبكات IT المكتبية أو الإنترنت وأنظمة التحكم الصناعي (Level 0–2) وتلزم بوجود DMZ صناعي.",
      task: "قاعدة ذهبية: لا تشغّل Active Vulnerability Scan أبداً على شبكة PLC حية؛ استخدم Passive Monitoring فقط!",
      qs: [
        ["لماذا يُمنع تشغيل فحص ثغرات نشط (Active Scan) مباشرة على أجهزة PLC في محطة كهرباء عاملة؟", ["لأن حزم الفحص قد تعطّل الأجهزة الحساسة وتوقف العمليات الفيزيائية", "لأنها لا تملك عناوين IP", "لأنها محصنة ضد كل الثغرات", "لأن الفحص النشط مجاني"], 0, "أنظمة OT الحساسة للزمن قد تتجمد من الفحص النشط، لذا نستخدم Passive OT Monitoring."],
        ["في نموذج Purdue، أين توضع طبقة العزل الفاصلة بين شبكة IT المكتبية وشبكة التحكم الصناعي OT؟", ["Level 3.5 (Industrial DMZ)", "Level 0", "Level 5", "على نفس السويتش بدون عزل"], 0, "Level 3.5 DMZ هي المنطقة العازلة التي تمنع المرور المباشر من IT إلى OT."],
        ["ما الجهاز الشبكي الذي يسمح بتصدير قراءات من شبكة OT إلى IT في اتجاه واحد فقط ويستحيل معه إرسال أوامر عكسية؟", ["Unidirectional Gateway (Data Diode)", "Hub", "Repeater", "DHCP Relay"], 0, "Data Diode يضمن فيزيائياً تدفق البيانات في اتجاه واحد فقط لحماية OT."]
      ]
    },

    // Q2: D4 (6 Lessons)
    {
      id: "L16", q: 2, dom: "D4", time: "40 د", diagram: "iam",
      title: "16. إدارة الهوية والوصول (IAM, MFA, SSO, SAML/OAuth, PAM)",
      story: "استقال مهندس نظم، وبعد 3 أسابيع استطاع الدخول لخوادم الشركة لأن حسابه لم يُعطّل تلقائياً فور إنهاء الخدمة.",
      deep: "دورة الهوية تبدأ بـ <strong>Provisioning</strong> وتنتهي بـ <strong>Deprovisioning</strong> الفوري عند الاستقالة، مع <strong>Access Reviews</strong> دورية. المصادقة متعددة العوامل (<strong>MFA</strong>) تجمع عاملين مختلفين على الأقل (شيء تعرفه: كلمة مرور + شيء تملكه: تطبيق/مفتاح FIDO2 + شيء تكونه: بصمة). ونماذج الصلاحيات: <strong>RBAC</strong> (حسب الدور الوظيفي)، <strong>ABAC</strong> (حسب خصائص مثل الوقت والموقع)، <strong>MAC</strong> (تصنيف عسكري/حكومي)، و<strong>PAM</strong> لإدارة الحسابات المتميزة بمبدأ <strong>Just-in-Time (JIT)</strong>.",
      cs: "ربط بعلوم الحاسب: تذكّر الفرق في تطبيقات الويب الحديثة: OAuth 2.0 للتفويض (Authorization)، وOIDC يضيف طبقة الهوية (Authentication) فوق OAuth، بينما SAML 2.0 معيار XML للـ Enterprise SSO.",
      regRef: "NCA ECC 2-2-3 (إدارة الهويات والصلاحيات والمصادقة متعددة العوامل)",
      regText: "تُلزم NCA بتطبيق MFA إلزامياً لكل الحسابات المتميزة (Privileged) والوصول عن بُعد، وإلغاء حسابات الموظفين فور إنهاء الخدمة.",
      task: "تحقق سريع: كلمة مرور + سؤال سري لا يُعدّان MFA؛ لأن كلاهما من نفس الفئة (Something You Know)!",
      qs: [
        ["أي مزيج مما يلي يمثل مصادقة متعددة العوامل (MFA) حقيقية؟", ["كلمة مرور + رمز مؤقت من تطبيق مصادقة على الجوال (TOTP)", "كلمة مرور + رمز PIN", "سؤال أمان + كلمة مرور", "اسم المستخدم + البريد الإلكتروني"], 0, "MFA تتطلب فئتين مختلفتين: Something You Know + Something You Have."],
        ["ما الممارسة التي تمنح مدير النظام صلاحية مرتفعة لمدة ساعة واحدة فقط لتنفيذ مهمة معتمدة ثم تسحبها تلقائياً؟", ["Just-in-Time (JIT) Privileged Access (PAM)", "Standing Admin Access", "Default Credentials", "Discretionary Access"], 0, "JIT عبر PAM يقضي على الحسابات الإدارية الدائمة (Standing Privileges) ويقلل سطح الهجوم."],
        ["أي بروتوكول يُستخدم أساساً لتفويض تطبيق بالوصول إلى بيانات مستخدم دون إعطائه كلمة مروره؟", ["OAuth 2.0", "ARP", "ICMP", "FTP"], 0, "OAuth 2.0 هو معيار التفويض (Delegated Authorization) باستخدام Access Tokens."]
      ]
    },
    {
      id: "L17", q: 2, dom: "D4", time: "40 د", diagram: "siem",
      title: "17. مراقبة الأمن، SIEM، تحليل السجلات، وSOAR",
      story: "اخترق مهاجم حساباً في الساعة 2 فجراً، لكن التنبيهات وصلت متفرقة بين الجدار الناري وActive Directory ولم يربطها أحد إلا بعد 11 يوماً.",
      deep: "يجمع <strong>SIEM</strong> السجلات من كل المصادر (<code>Aggregation</code>)، يوحّد صيغتها (<code>Normalization</code>)، ويربط الأحداث المتفرقة (<code>Correlation</code>) لكشف هجوم مركّب، مع <strong>UEBA</strong> لكشف السلوك الشاذ للمستخدمين. وعند تزايد التنبيهات يأتي <strong>SOAR</strong> لتشغيل <strong>Playbooks</strong> آلية (مثل عزل الجهاز وحظر IP تلقائياً). وتُعد مزامنة الوقت عبر <strong>NTP</strong> شرطاً أساسياً لصحة ترتيب الأدلة.",
      cs: "ربط بعلوم الحاسب: فكّر في SIEM كنظام Big Data Analytics يطبق قواعد Regex وTime-Window Correlation فوق تدفقات Syslog وWindows Event Logs.",
      regRef: "NCA ECC 2-13 (إدارة سجلات الأحداث ومراقبة الأمن السيبراني)",
      regText: "يجب جمع سجلات الأنظمة الحساسة مركزياً في SIEM وحفظها لمدة لا تقل عن 12 شهراً مع حمايتها من التعديل ومزامنة التوقيت.",
      task: "قاعدة عملية: تنبيه غير حقيقي (جهاز سليم ظهر كمخترق) = False Positive؛ هجوم حقيقي لم ينبّه عنه النظام = False Negative (الأخطر!).",
      qs: [
        ["لماذا تُعد مزامنة الوقت عبر بروتوكول NTP حرجة جداً لفعالية نظام SIEM؟", ["لتوحيد الطوابع الزمنية وبناء تسلسل دقيق للحادث عبر مختلف الخوادم", "لتشفير رسائل البريد", "لزيادة سرعة المعالج", "لمنع هجمات Phishing"], 0, "بدون تزامن NTP تتضارب أوقات السجلات ويستحيل ربط الأحداث أو قبولها كدليل جنائي."],
        ["ما الوظيفة الأساسية التي تميّز SOAR عن SIEM التقليدي؟", ["الأتمتة وتنفيذ خطوات الاستجابة الآلية عبر Playbooks", "تخزين الملفات النصية فقط", "استبدال جدار الحماية", "إلغاء الحاجة لمحللي SOC"], 0, "SOAR يأتمت إجراءات الاحتواء والتفاعل مع الأدوات الأمنية لتقليل زمن الاستجابة (MTTR)."],
        ["عدم إصدار النظام أي تنبيه رغم وقوع هجوم اختراق فعلي يُسمى:", ["False Negative", "False Positive", "True Positive", "True Negative"], 0, "False Negative هو أخطر حالة لأن الهجوم يمر بصمت دون اكتشاف."]
      ]
    },
    {
      id: "L18", q: 2, dom: "D4", time: "40 د", diagram: "ir",
      title: "18. الاستجابة للحوادث السيبرانية (Incident Response - PICERL)",
      story: "عند اكتشاف فيروس فدية على جهاز محاسب، سارع زميله بفصل الكهرباء عن الجهاز فوراً، فضاعت أدلة الذاكرة RAM الحرجة للتحقيق.",
      deep: "يمر الحادث بـ 6 مراحل قياسية (<strong>PICERL / NIST 800-61</strong>): <strong>1. Preparation</strong> (الخطط والأدوات والتدريب)، <strong>2. Identification</strong> (التحقق وتحديد النطاق)، <strong>3. Containment</strong> (الاحتواء بعزل الجهاز شبكياً لا إطفائه)، <strong>4. Eradication</strong> (إزالة السبب الجذري)، <strong>5. Recovery</strong> (الاستعادة الآمنة والمراقبة)، و<strong>6. Lessons Learned</strong> (اجتماع ما بعد الحادث لتحديث الضوابط).",
      cs: "ربط بعلوم الحاسب: في الأدلة الجنائية الرقمية نلتزم بترتيب التطاير (Order of Volatility): اجمع الذاكرة RAM وعمليات الشبكة قبل القرص الصلب، ووثّق Chain of Custody مع Hash للدليل.",
      regRef: "NCA ECC 2-14 وSDAIA PDPL (الإبلاغ عن الحوادث خلال 72 ساعة)",
      regText: "تُلزم الجهات التنظيمية في المملكة بالإبلاغ السريع عن الحوادث السيبرانية الجسيمة للـ NCA وعن خروقات البيانات الشخصية لسدايا خلال 72 ساعة.",
      task: "سؤال مقابلة شهير: في حادث اختراق فعلي، هل تُطفئ الجهاز فوراً أم تعزله عن الشبكة؟ الجواب: تعزله عن الشبكة (Network Isolation) للحفاظ على أدلة RAM.",
      qs: [
        ["في ترتيب تطاير الأدلة الرقمية (Order of Volatility)، أي دليل يجب جمعه أولاً قبل غيره؟", ["محتويات الذاكرة العشوائية RAM واتصالات الشبكة النشطة", "النسخ الاحتياطية على الأشرطة", "السجلات الورقية", "أرشيف العام الماضي"], 0, "البيانات المتطايرة في RAM تختفي فور انقطاع الكهرباء لذا تُجمع أولاً."],
        ["ما الهدف من توثيق سلسلة الحيازة (Chain of Custody) أثناء التحقيق الجنائي الرقمي؟", ["إثبات من جمع الدليل واحتفظ به ونقله لضمان عدم التلاعب به قانونياً", "تشفير الموقع الإلكتروني", "زيادة مساحة التخزين", "حذف السجلات القديمة"], 0, "Chain of Custody + Hashing يضمنان سلامة الدليل ومقبوليته أمام القضاء والجهات الرقابية."],
        ["في أي مرحلة من مراحل الاستجابة للحوادث يتم تحديث القواعد الأمنية وسد الثغرة التي سمحت بالاختراق منعاً لتكراره؟", ["Lessons Learned (بعد الاستعادة)", "Preparation فقط", "قبل الاكتشاف", "أثناء الإطفاء"], 0, "مرحلة الدروس المستفادة تراجع الحادث بالكامل وتحدّث السياسات والضوابط."]
      ]
    },
    {
      id: "L19", q: 2, dom: "D4", time: "35 د", diagram: "siem",
      title: "19. حماية نقاط النهاية (EDR/XDR)، البريد الإلكتروني (SPF/DKIM/DMARC)",
      story: "استقبل عملاء شركة رسائل مزورة تنتحل نطاق الشركة الرسمي تماماً تطلب تحديث بياناتهم البنكية، لأن النطاق لم يفعّل DMARC.",
      deep: "لحماية الأجهزة نعتمد على <strong>EDR / XDR</strong> (مراقبة سلوكية وعزل لحظي) و<strong>Application Allowlisting</strong> و<strong>MDM</strong> للجوالات (<code>Remote Wipe</code> و<code>Containerization</code> للـ BYOD). ولحماية البريد من الانتحال نطبّق الثلاثي الذهبي في DNS: <strong>SPF</strong> (قائمة الخوادم المخولة بالإرسال)، <strong>DKIM</strong> (توقيع رقمي للرسالة)، و<strong>DMARC</strong> (السياسة التي تخبر المستقبل ماذا يفعل عند الفشل: <code>none / quarantine / reject</code>).",
      cs: "ربط بعلوم الحاسب: يتم التحقق من SPF وDKIM وDMARC عبر سجلات TXT في نظام أسماء النطاقات DNS قبل وصول الرسالة لصندوق الوارد.",
      regRef: "NCA ECC 2-4 (أمن البريد الإلكتروني وحماية الأجهزة الطرفية)",
      regText: "توجب NCA تفعيل تقنيات SPF وDKIM وDMARC على نطاقات البريد المؤسسية وتطبيق EDR على الخوادم ومحطات العمل.",
      task: "تطبيق سريع: لإيقاف رسائل الانتحال تماماً ورفضها قبل وصولها للعميل، ما قيمة سياسة DMARC النهائية؟ (`p=reject`).",
      qs: [
        ["أي سجل DNS يحدد للخادم المستقبِل السياسة الواجب تطبيقها (حجر أو رفض) عند فشل فحص SPF وDKIM؟", ["DMARC", "MX", "PTR", "CNAME"], 0, "DMARC يربط SPF وDKIM ويحدد إجراء المعالجة (quarantine/reject) والتقارير."],
        ["ما الميزة الأساسية لـ EDR مقارنة بمضاد الفيروسات التقليدي (Signature-based AV)؟", ["يكتشف السلوكيات الشاذة والهجمات دون ملفات ويمكّن من عزل الجهاز فورياً", "لا يحتاج تحديثاً أبداً", "يعمل فقط بدون شبكة", "يمنع السرقة المادية للابتوب"], 0, "EDR يراقب العمليات وسلوك النظام باستمرار ويكشف Fileless Malware والتهديدات المتقدمة."],
        ["في سياسة إحضار الجهاز الشخصي (BYOD)، ما التقنية التي تفصل بيانات العمل وتسمح بمسحها فقط دون مسح صور الموظف الشخصية؟", ["Containerization + Selective Wipe (عبر MDM)", "Full Factory Reset دائماً", "تعطيل Wi-Fi", "إزالة البطارية"], 0, "Containerization يعزل تطبيقات وبيانات الشركة في حاوية مشفرة مستقلة."]
      ]
    },
    {
      id: "L20", q: 2, dom: "D4", time: "35 د", diagram: "siem",
      title: "20. استخبارات التهديدات (Threat Intelligence) والبحث الاستباقي (Threat Hunting)",
      story: "استلم فريق SOC مؤشرات اختراق (IoCs) لحملة تستهدف قطاع الطاقة في الشرق الأوسط، فبحثوا استباقياً في سجلات آخر 30 يوماً واكتشفوا جهازاً مخترقاً قبل تفعيل الفدية.",
      deep: "تُشارك معلومات التهديدات عبر منصات <strong>ISAC</strong> وبروتوكولات <strong>STIX</strong> (صيغة وصف التهديد) و<strong>TAXII</strong> (بروتوكول النقل)، مع <strong>MITRE ATT&CK</strong> لتصنيف تكتيكات وتقنيات المهاجمين (<strong>TTPs</strong>). والفرق بين <code>IoC</code> (أثر رقمي مثل IP أو Hash) و<code>TTPs</code> أن التكتيكات أصعب في التغيير على المهاجم. ويعتمد <strong>Threat Hunting</strong> على افتراض وجود اختراق غير مكتشف والبحث عنه استباقياً.",
      cs: "ربط بعلوم الحاسب: قواعد YARA وSigma تشبه التعبيرات النمطية (Regex) لكنها مصممة لمطابقة بصمات البرمجيات الخبيثة وسجلات SIEM عبر أنظمة متعددة.",
      regRef: "NCA ECC 2-16 (إدارة استخبارات التهديدات السيبرانية)",
      regText: "توصي NCA بالاشتراك في منصات مشاركة معلومات التهديدات الوطنية والقطاعية وتغذية أنظمة SIEM وFirewall بمؤشرات الاختراق تلقائياً.",
      task: "تذكّر الاختصارين: STIX = اللغة التي تصف التهديد؛ TAXII = الشاحنة (البروتوكول) التي تنقل STIX بين الأنظمة.",
      qs: [
        ["أي ثنائي قياسي يُستخدم لوصف ونقل معلومات استخبارات التهديدات آلياً بين المؤسسات؟", ["STIX و TAXII", "SMTP و POP3", "ARP و RARP", "HTML و CSS"], 0, "STIX يحدد هيكل البيانات، وTAXII يتولى نقلها عبر HTTPS."],
        ["في هرم الألم (Pyramid of Pain)، ما الأصعب على المهاجم تغييره والأكثر فاعلية للمدافعين؟", ["TTPs (التكتيكات والتقنيات والإجراءات)", "عنوان IP واحد", "قيمة Hash لملف واحد", "اسم نطاق مؤقت"], 0, "المهاجم يغير IP أو Hash في ثوانٍ، لكن تغيير منهجيته وأدواته (TTPs) مكلف جداً."],
        ["أي مصفوفة عالمية تصنّف سلوك المهاجمين من الدخول الأولي حتى تسريب البيانات لتوجيه الدفاع وThreat Hunting؟", ["MITRE ATT&CK Framework", "OSI Model", "RAID Matrix", "Color Wheel"], 0, "MITRE ATT&CK هو المرجع القياسي لتكتيكات وتقنيات المهاجمين."]
      ]
    },
    {
      id: "L21", q: 2, dom: "D4", time: "35 د", diagram: "attack",
      title: "21. اختبار الاختراق (Penetration Testing) والفرق الأمنية (Red / Blue / Purple)",
      story: "استعانت شركة بفريق اختبار اختراق دون تحديد نطاق واضح (Rules of Engagement)، ففحصوا خادم مورد خارجي عن طريق الخطأ مما سبب أزمة قانونية.",
      deep: "قبل أي اختبار اختراق يجب توقيع <strong>Rules of Engagement (RoE)</strong> (النطاق، التوقيت، الأنظمة المستثناة، جهات الطوارئ). المستويات: <strong>Known Environment (White-box)</strong>، <strong>Partially Known (Gray-box)</strong>، و<strong>Unknown (Black-box)</strong>. والفرق: <strong>Red Team</strong> (المهاجم المحاكي)، <strong>Blue Team</strong> (المدافع/SOC)، و<strong>Purple Team</strong> (تعاون مباشر بين الهجوم والدفاع لرفع كفاءة الكشف فوراً).",
      cs: "ربط بعلوم الحاسب: الفرق بين Vulnerability Assessment وPenetration Testing أن الأول يكتشف ويسرد الثغرات فقط، بينما الثاني يستغلها فعلياً لإثبات الأثر الحقيقي.",
      regRef: "NCA ECC 2-10-3 (اختبار الاختراق الدوري)",
      regText: "توجب NCA إجراء اختبار اختراق دوري للأنظمة الحساسة والخدمات المكشوفة للإنترنت عبر جهات مرخصة ومتابعة إغلاق الملاحظات.",
      task: "تطبيق سريع: أي فريق يجمع الهجوم والدفاع في نفس الغرفة لضبط قواعد SIEM فور تنفيذ كل محاكاة؟ الجواب: Purple Team.",
      qs: [
        ["ما الوثيقة التي يجب اعتمادها قبل بدء اختبار الاختراق لتحديد الأنظمة المصرح بفحصها وحدود الاختبار؟", ["Rules of Engagement (RoE)", "Acceptable Use Policy", "Disaster Recovery Plan", "BGP Table"], 0, "RoE تحدد الإذن القانوني والنطاق والقيود وتمنع المساءلة والأضرار غير المقصودة."],
        ["ما دور فريق Purple Team في تمارين المحاكاة الأمنية؟", ["دمج جهود Red وBlue Team معاً لتحسين قدرات الكشف والاستجابة بشكل فوري", "تنفيذ هجوم حقيقي دون إخبار أحد", "إدارة التكييف والطاقة", "تقييم الرواتب فقط"], 0, "Purple Team جسر تعاوني يعظّم الفائدة الدفاعية من كل اختبار هجومي."],
        ["اختبار اختراق يُمنح فيه المختبر رسومات الشبكة وصلاحيات مستخدم عادي مسبقاً يُعرف ببيئة:", ["Partially Known (Gray-box)", "Unknown (Black-box)", "Passive Only", "Air-gapped"], 0, "المعرفة الجزئية (Gray-box) تحاكي تهديداً داخلياً أو مهاجماً تجاوز المحيط الأول."]
      ]
    },

    // Q2-Q3: D5 (4 Lessons)
    {
      id: "L22", q: 2, dom: "D5", time: "35 د", diagram: "risk",
      title: "22. الحوكمة الأمنية، السياسات، المعايير، والإجراءات (Governance Hierarchy)",
      story: "كتبت شركة «سياسة أمنية» من 120 صفحة تخلط بين المبادئ العليا وخطوات النقر على أزرار Windows، فاضطرت لإعادة اعتمادها من مجلس الإدارة كل شهر.",
      deep: "هرم الحوكمة من الأعلى للأسفل: <strong>1. Policy (السياسة)</strong> إلزامية عالية المستوى تعتمدها الإدارة العليا ونادراً ما تتغير؛ <strong>2. Standard (المعيار)</strong> إلزامي ومحدد تقنياً (مثل: كلمة المرور ≥ 14 حرفاً وAES-256)؛ <strong>3. Procedure (الإجراء)</strong> خطوات تنفيذية متسلسلة؛ <strong>4. Guideline (الدليل الإرشادي)</strong> توصية اختيارية مرنة. وتُحدد الملكية بوضوح بين <strong>Data Owner</strong> (صاحب القرار والتصنيف)، <strong>Data Custodian</strong> (IT المنفذ للتشفير والنسخ)، و<strong>Data Controller / Processor</strong> في الخصوصية.",
      cs: "ربط بعلوم الحاسب: تشبه السياسة الـ Interface (العقد العام) بينما يشبه المعيار والإجراء الـ Implementation (التنفيذ التقني التفصيلي القابل للتحديث).",
      regRef: "NCA ECC 1-1 و1-3 (سياسات ومعايير الأمن السيبراني)",
      regText: "يجب أن تعتمد السياسات الأمنية من صاحب الصلاحية العليا وتُراجع دورياً وتُفصل عن الإجراءات الفنية المتغيرة.",
      task: "ميّز بسرعة: «يجب تشفير كافة الأجهزة المحمولة» = Policy؛ «استخدام BitLocker بـ AES-256» = Standard؛ «خطوات تفعيل BitLocker بالصور» = Procedure.",
      qs: [
        ["أي وثيقة في هرم الحوكمة تُعد توصية استرشادية غير إلزامية تساعد الموظفين على أفضل الممارسات؟", ["Guideline (الدليل الإرشادي)", "Policy (السياسة)", "Standard (المعيار)", "Regulation (النظام)"], 0, "Guidelines اختيارية وتوجيهية عكس Policies وStandards الإلزامية."],
        ["من المسؤول عن تحديد مستوى تصنيف البيانات واعتماد صلاحيات الوصول إليها؟", ["Data Owner (مالك البيانات)", "Data Custodian (أمين البيانات)", "حارس الأمن", "مزود الكهرباء"], 0, "Data Owner مسؤول عن التصنيف والاعتماد، بينما IT كـ Custodian ينفّذ الحماية تقنياً."],
        ["وثيقة «تحدد بالخطوات المرقّمة كيفية إعداد حساب مستخدم جديد في Active Directory» تصنّف كـ:", ["Procedure (إجراء تشغيلي)", "Policy", "Law", "SLA"], 0, "الخطوات التفصيلية المرقمة هي Standard Operating Procedure (SOP)."]
      ]
    },
    {
      id: "L23", q: 2, dom: "D5", time: "40 د", diagram: "risk",
      title: "23. إدارة المخاطر الكمية والنوعية (SLE, ALE, Risk Register)",
      story: "رفض المدير المالي شراء نظام حماية بقيمة 250 ألف ريال حتى أثبت له أخصائي GRC بالأرقام أن الخسارة السنوية المتوقعة (ALE) بدون النظام تتجاوز 900 ألف ريال.",
      deep: "تقييم المخاطر نوعان: <strong>النوعي Qualitative</strong> (مصفوفة الاحتمالية × الأثر: منخفض/متوسط/عالٍ)، و<strong>الكمي Quantitative</strong> بالأرقام المالية: <code>SLE = AV × EF</code> (خسارة الحادث الواحد = قيمة الأصل × نسبة التعرض)، و<code>ALE = SLE × ARO</code> (الخسارة السنوية المتوقعة = SLE × معدل التكرار السنوي). ونعالج المخاطرة بـ 4 خيارات: <strong>Mitigate</strong> (تخفيض بضوابط)، <strong>Transfer</strong> (نقل بتأمين سيبراني)، <strong>Avoid</strong> (إيقاف النشاط)، و<strong>Accept</strong> (قبول موثّق إذا كانت التكلفة أعلى من الأثر).",
      cs: "ربط بعلوم الحاسب: القاعدة الاقتصادية للـ GRC هي أن تكلفة الضابط الأمني يجب ألا تتجاوز قيمة الأصل المراد حمايته (Cost-Benefit Analysis).",
      regRef: "NCA ECC 1-5 (منهجية إدارة مخاطر الأمن السيبراني)",
      regText: "توجب NCA إنشاء سجل مخاطر حي (Risk Register) وتقييم المخاطر قبل إطلاق أي مشروع تقني وتوثيق قبول المخاطر المتبقية من مالك المخاطرة.",
      task: "احسب بيدك الآن: خادم قيمته 200,000 ريال (AV)، نسبة التلف عند الحادث 50% (EF)، يتكرر مرة كل سنتين (ARO = 0.5). كم ALE؟ (SLE = 100,000 ← ALE = 50,000 ريال).",
      qs: [
        ["نظام قيمته 400,000 ريال، نسبة التعرض للحادث 25%، ومعدل التكرار السنوي (ARO) يساوي 2؛ ما قيمة الخسارة السنوية المتوقعة (ALE)؟", ["200,000 ريال", "100,000 ريال", "400,000 ريال", "50,000 ريال"], 0, "SLE = 400,000 × 0.25 = 100,000؛ ثم ALE = 100,000 × 2 = 200,000 ريال."],
        ["شراء وثيقة تأمين سيبراني لتغطية الخسائر المالية لحوادث الفدية يُصنف كاستجابة مخاطر من نوع:", ["Risk Transference (نقل المخاطرة)", "Risk Avoidance", "Risk Acceptance", "Risk Ignoring"], 0, "التأمين السيبراني ينقل الأثر المالي لطرف ثالث لكنه لا يلغي المسؤولية التنظيمية."],
        ["ما اسم المخاطرة التي تبقى قائمة بعد تطبيق جميع الضوابط الأمنية المتاحة؟", ["Residual Risk (المخاطرة المتبقية)", "Inherent Risk", "Zero Risk", "External Risk"], 0, "Inherent Risk قبل الضوابط، وResidual Risk هي المتبقية بعد الضوابط وتحتاج موافقة مالك المخاطرة."]
      ]
    },
    {
      id: "L24", q: 2, dom: "D5", time: "35 د", diagram: "risk",
      title: "24. مخاطر الطرف الثالث (TPRM) والاتفاقيات (SLA, NDA, BAA, MSA)",
      story: "أوكلت شركة خدمة الدعم لشركة مشغّلة دون بند أمني يلزمها بالإبلاغ عن الاختراقات، فحدث تسريب لدى المورّد ولم تعلم الشركة عنه إلا من الإعلام.",
      deep: "تُضبط علاقة الموردين قبل التعاقد بـ <strong>Due Diligence</strong> وتقارير استقلالية مثل <strong>SOC 2 Type II</strong> (يثبت فاعلية الضوابط لفترة زمنية، أقوى من Type I الذي يثبت التصميم لحظياً) وشهادة <strong>ISO 27001</strong>. وأهم الاتفاقيات: <strong>NDA</strong> (عدم إفشاء الأسرار)، <strong>SLA</strong> (مستوى الخدمة ووقت الاستجابة)، <strong>MSA</strong> (الاتفاقية الإطارية العامة)، <strong>SOW</strong> (نطاق العمل التفصيلي)، و<strong>DPA / BAA</strong> (اتفاقية معالجة البيانات الشخصية/الصحية).",
      cs: "ربط بعلوم الحاسب: في مشاريع الـ Cloud/SaaS، الـ SLA يحدد نسبة التوافر (مثل 99.9% = أقل من 9 ساعات توقف سنوياً) والعقوبات عند الإخلال.",
      regRef: "NCA ECC 4-1 (الأمن السيبراني المتعلق بالأطراف الخارجية)",
      regText: "تُلزم NCA بإدراج متطلبات الأمن السيبراني والإبلاغ الفوري عن الحوادث وحق التدقيق في جميع عقود الموردين والمتعاقدين.",
      task: "تذكر الفرق: SOC 2 Type I يفحص تصميم الضابط في يوم واحد؛ SOC 2 Type II يفحص عمل الضابط فعلياً على مدى 6–12 شهراً (وهو ما يطلبه المدققون).",
      qs: [
        ["أي تقرير تدقيق خارجي يثبت أن ضوابط المورّد السحابي تعمل بفاعلية مستمرة على مدى 6 إلى 12 شهراً وليس مجرد تصميم نظري؟", ["SOC 2 Type II", "SOC 2 Type I", "NDA", "MOU"], 0, "Type II يقيس الفاعلية التشغيلية عبر فترة زمنية، بينما Type I لقطة تصميم في نقطة زمنية."],
        ["أي اتفاقية تحدد بدقة نسبة توافر النظام (99.9%) والزمن الأقصى للاستجابة للأعطال؟", ["SLA (Service Level Agreement)", "NDA", "BIA", "AUP"], 0, "SLA يوثق مؤشرات الأداء والتوافر المتفق عليها بين الطرفين."],
        ["أي وثيقة تُلزم المورّد قانونياً بحماية البيانات الشخصية للعملاء وعدم استخدامها خارج الغرض المتفق عليه؟", ["DPA (Data Processing Agreement)", "MOU غير الملزمة", "RFP", "Changelog"], 0, "DPA أساسية للامتثال لـ SDAIA PDPL وGDPR عند مشاركة البيانات مع معالج بيانات."]
      ]
    },
    {
      id: "L25", q: 2, dom: "D5", time: "35 د", diagram: "nca",
      title: "25. التدقيق الأمني، ISO 27001:2022، وNIST CSF 2.0",
      story: "دخلت شركة تدقيق ISO 27001 وهي متأكدة من نجاحها، لكنها حصلت على عدم مطابقة رئيسي (Major Non-Conformity) لأنها لم تُجرِ تدقيقاً داخلياً أو مراجعة إدارة عليا.",
      deep: "يعتمد <strong>ISO/IEC 27001:2022</strong> على <strong>93 ضابطاً في 4 محاور</strong> (Organizational, People, Physical, Technological) مع وثيقة مركزية هي <strong>SoA (Statement of Applicability)</strong> تبرر شمول أو استبعاد كل ضابط. ويمر الاعتماد بـ <strong>Stage 1</strong> (مراجعة الوثائق والجاهزية) ثم <strong>Stage 2</strong> (فحص الأدلة التشغيلية الفعلية). وأضاف <strong>NIST CSF 2.0</strong> وظيفة سادسة محورية هي <strong>GOVERN (GV)</strong> إلى جانب Identify, Protect, Detect, Respond, Recover.",
      cs: "ربط بعلوم الحاسب: منهجية التدقيق الاحترافية لكتابة أي ملاحظة (Audit Finding) تعتمد قاعدة 5Cs: Criteria (المعيار)، Condition (الوضع المرصود)، Cause (السبب الجذري)، Consequence (الأثر)، وCorrective Action Plan (خطة المعالجة).",
      regRef: "ISO/IEC 27001:2022 (Clause 6.1.3 & Clause 9) + NIST CSF 2.0",
      regText: "التكامل بين ISO 27001 وNCA ECC يمكّن المنشأة من توحيد الأدلة (Test Once, Comply Many) لتقليل عبء التدقيق.",
      task: "احفظها لمقابلات الـ Big 4: أي ملاحظة تدقيق تكتبها يجب أن تغطي الـ 5Cs وتُحدد لها مالك معالجة (Owner) وتاريخ إغلاق (Target Date).",
      qs: [
        ["ما الوثيقة الإلزامية في ISO 27001:2022 التي تسرد الضوابط الـ 93 وتبرر سبب تضمين أو استبعاد كل ضابط؟", ["Statement of Applicability (SoA)", "Acceptable Use Policy", "Network Map", "Playbook"], 0, "SoA هي حجر الأساس الذي يراجعه المدقق الخارجي في كل تدقيق ISO 27001."],
        ["ما الوظيفة الأساسية السادسة الجديدة التي أضافها إطار NIST CSF 2.0 في قلب الإطار؟", ["GOVERN (GV)", "HACK", "SELL", "ENCRYPT"], 0, "NIST CSF 2.0 رفع الحوكمة (GOVERN) كوظيفة سادسة تقود الإستراتيجية والمخاطر."],
        ["ما العنصران الإلزاميان في البند 9 من ISO 27001 قبل دخول تدقيق الشهادة الخارجي؟", ["التدقيق الداخلي (Internal Audit) ومراجعة الإدارة العليا (Management Review)", "شراء تأمين سيبراني فقط", "تركيب Honeypot", "تغيير اسم الشركة"], 0, "غياب التدقيق الداخلي أو مراجعة الإدارة يؤدي لعدم مطابقة رئيسي يوقف الشهادة."]
      ]
    },

    // Q3: Saudi GRC, NCA, PDPL, SAP & OT Energy Track (5 Lessons)
    {
      id: "L26", q: 3, dom: "GRC", time: "40 د", diagram: "nca",
      title: "26. التخصص السعودي: ضوابط NCA ECC-2:2024 عملياً",
      story: "خضعت جهة سعودية لتقييم الامتثال السنوي من الهيئة الوطنية للأمن السيبراني، واكتشفت أن وجود السياسة على الورق بدون أدلة تشغيلية يُسجل كـ «غير مطبّق جزئياً».",
      deep: "ضوابط <strong>NCA ECC-2:2024</strong> هي الحد الأدنى الإلزامي للجهات الحكومية والخاصة المالكة للبنية التحتية الحساسة في المملكة، وتنتظم في <strong>4 مكوّنات رئيسية</strong> (الحوكمة، تعزيز الأمن السيبراني/الدفاع، صمود الأمن السيبراني، وأمن الأطراف الخارجية والحوسبة السحابية). في التقييم الفعلي، كل ضابط يُقاس بمستوى تطبيقه (مطبّق كلياً / جزئياً / غير مطبّق / لا ينطبق) ويجب دعمه بـ <strong>دليل موضوعي (Evidence Artifact)</strong> كـ لقطة إعدادات أو تقرير SIEM أو محضر لجنة موقع.",
      cs: "ربط بعلوم الحاسب: مهارة «تحويل نص ضابط NCA إلى إعداد تقني ملموس + دليل» هي بالضبط ما يفرق بين خريج عادي وأخصائي GRC جاهز للعمل من اليوم الأول.",
      regRef: "الهيئة الوطنية للأمن السيبراني — NCA ECC-2:2024",
      regText: "الالتزام بضوابط ECC ليس تمريناً ورقياً لمرة واحدة، بل برنامج مستمر يتطلب تقييماً دورياً وخطة معالجة معتمدة لسد الفجوات.",
      task: "افتح بعدها أداة مساحة عمل NCA في المنصة وجرّب تحديث حالة 3 ضوابط لترى كيف يتغير مؤشر الامتثال.",
      qs: [
        ["في تقييم امتثال NCA ECC، ما الذي يثبت للمدقق أن ضابط تفعيل MFA مطبّق فعلياً وليس مجرد سياسة مكتوبة؟", ["دليل تشغيلي (Evidence) مثل لقطة سياسة Conditional Access وتقرير الحسابات المفعّلة", "وجود جملة في سياسة الشركة فقط", "وعد شفهي من مدير التقنية", "إرسال بريد ترحيبي"], 0, "التدقيق يعتمد على الأدلة التشغيلية الملموسة (Operational Evidence) بجانب التوثيق."],
        ["إلى كم مكوّن رئيسي أُعيد تنظيم ضوابط NCA ECC-2:2024 الحديثة؟", ["4 مكوّنات رئيسية (الحوكمة، التعزيز، الصمود، الأطراف الخارجية والسحابة)", "مكوّن واحد فقط", "15 مكوّناً", "لا يوجد تقسيم"], 0, "تم توحيد ECC-2:2024 في 4 مكوّنات مترابطة بعد دمج أنظمة التحكم الصناعي في OTCC المستقلة."],
        ["عند وجود ضابط غير مطبّق في تقييم NCA، ما المخرج المهني المطلوب فوراً؟", ["توثيق الفجوة ورفع خطة معالجة (Remediation/CAP) بمالك وموعد إغلاق", "حذف الضابط من الجدول", "وضع علامة مطبّق لتجميل التقرير", "تجاهله حتى العام القادم"], 0, "الشفافية مع خطة معالجة مجدولة (CAP) هي المعيار الاحترافي في GRC."]
      ]
    },
    {
      id: "L27", q: 3, dom: "GRC", time: "40 د", diagram: "pdpl",
      title: "27. نظام حماية البيانات الشخصية السعودي (SDAIA PDPL) وسجل RoPA",
      story: "قام موظف خدمة عملاء بلصق ملف Excel يحتوي على أرقام هويات وجوالات مشتركين داخل أداة ذكاء اصطناعي عامة لتلخيص الشكاوى — ما شكّل مخالفة مزدوجة لـ PDPL.",
      deep: "يحمي نظام <strong>SDAIA PDPL</strong> البيانات الشخصية لأي فرد داخل المملكة. أهم التزاماته: وجود <strong>مسوّغ نظامي</strong> (الموافقة أو العقد أو الالتزام النظامي)، <strong>تقليل البيانات</strong> للحد الأدنى، صيانة <strong>سجل أنشطة المعالجة (RoPA)</strong>، احترام <strong>حقوق صاحب البيانات</strong> (العلم، الوصول، التصحيح، الإتلاف)، تقييد <strong>نقل البيانات خارج المملكة</strong> (إلا بضوابط الكفاية أو الضمانات المعتمدة)، و<strong>الإبلاغ عن تسريب البيانات لسدايا خلال 72 ساعة</strong> عند احتمال إلحاق ضرر بصاحب البيانات.",
      cs: "ربط بعلوم الحاسب: في قواعد البيانات (SQL) يعني Privacy by Design تطبيق Retention Policies لحذف البيانات تلقائياً عند انتهاء الغرض وعدم تخزين حقول شخصية لا حاجة لها.",
      regRef: "سدايا SDAIA — نظام حماية البيانات الشخصية ولائحته التنفيذية",
      regText: "تصل العقوبات في نظام PDPL إلى ملايين الريالات عند الإفصاح المتعمد أو الإهمال الجسيم أو النقل غير النظامي للبيانات الحساسة خارج المملكة.",
      task: "طبّق الفكرة في ملف أعمالك: أضف نشاط معالجة واحد في قالب RoPA يوثق الغرض والمسوغ النظامي ومكان التخزين داخل المملكة.",
      qs: [
        ["ما المدة النظامية القصوى للإبلاغ عن تسريب بيانات شخصية قد يلحق ضرراً بأصحابها إلى سدايا (SDAIA) وفق PDPL؟", ["خلال 72 ساعة من العلم بالواقعة", "خلال 6 أشهر", "في نهاية السنة المالية", "لا يوجد إلزام بالإبلاغ"], 0, "اللائحة التنفيذية لـ PDPL تحدد 72 ساعة كحد أقصى لإشعار الجهة المختصة."],
        ["ما المخالفة الأساسية عند لصق أرقام هويات العملاء داخل أداة ذكاء اصطناعي عامة مستضافة خارج المملكة؟", ["إفصاح غير مصرح به ونقل بيانات شخصية خارج المملكة بالمخالفة لـ PDPL", "ارتفاع حرارة المعالج", "بطء الإنترنت", "مخالفة DHCP"], 0, "Shadow AI يسبب إفصاحاً غير قانوني ونقلاً عبر الحدود دون مسوغ أو ضمانات."],
        ["ما اسم السجل التنظيمي الذي يوثق كل عملية جمع وتخزين ومشاركة للبيانات الشخصية داخل الجهة؟", ["RoPA (Record of Processing Activities)", "ACL", "ARP Table", "BGP Route"], 0, "RoPA هو السجل الأساسي لإثبات الامتثال والمساءلة في PDPL."]
      ]
    },
    {
      id: "L28", q: 3, dom: "GRC", time: "40 د", diagram: "sap",
      title: "28. أمن أنظمة SAP المؤسسية (PFCG, SU53, SM20, SoD & Firefighter)",
      story: "اكتشف مدقق خارجي أن موظفاً واحداً يملك صلاحية إنشاء مورّد جديد (`XK01`) وصلاحية صرف دفعة مالية له (`F110`) — وهو تضارب مهام (SoD) خطير يفتح باب الاختلاس.",
      deep: "في كبرى الشركات السعودية (الطاقة، أرامكو، سابك، البنوك) تعمل العمليات على <strong>SAP S/4HANA وFiori وC4C</strong>. أهم أدوات أخصائي أمن SAP: <strong>PFCG</strong> (بناء الأدوار وتوليد الصلاحيات)، <strong>SU01</strong> (إدارة المستخدمين)، <strong>SU53</strong> (تشخيص سبب فشل الصلاحية لمستخدم)، و<strong>SM20 / RSAU_READ_LOG</strong> (قراءة سجل التدقيق الأمني). وفي <strong>SAP GRC Access Control</strong>: وحدة <strong>ARA</strong> تكشف تضارب المهام (<strong>SoD</strong>)، ووحدة <strong>EAM (Firefighter)</strong> تمنح صلاحية طارئة مؤقتة يراجع سجلها <strong>Firefighter Controller</strong> مستقل بعد انتهاء الجلسة. ويُمنع تماماً إسناد <code>SAP_ALL</code> في بيئة الإنتاج.",
      cs: "ربط بعلوم الحاسب: صلاحيات SAP تعمل بنظام Authorization Objects الدقيقة (على مستوى الحقل والنشاط 01 إنشاء / 02 تعديل / 03 عرض) وهو تطبيق متقدم لـ Fine-Grained RBAC.",
      regRef: "SAP GRC Best Practice + NCA ECC 2-2 (فصل المهام ومراجعة الصلاحيات)",
      regText: "عند تعذر إزالة تضارب SoD في فرع صغير بموظفين فقط، نطبّق ضابطاً مخفّفاً موثّقاً (Mitigating Control) مثل مراجعة شهرية مستقلة معتمدة من مالك المخاطرة.",
      task: "احفظ هذه الـ 4 T-Codes لأنها تتكرر في كل مقابلة SAP Security/GRC بالرياض: PFCG، SU01، SU53، SM20.",
      qs: [
        ["مستخدم في SAP ظهرت له رسالة نقص صلاحية؛ ما الـ T-Code الذي يطلب منه فريق الدعم تشغيله لمعرفة الـ Authorization Object المفقود؟", ["SU53", "F110", "XK01", "MIGO"], 0, "SU53 يعرض آخر فحص صلاحية فاشل للمستخدم بدقة لتشخيص المشكلة دون منحه صلاحيات زائدة."],
        ["ما دور وحدة EAM (Emergency Access Management / Firefighter) في SAP GRC؟", ["منح صلاحية طارئة مؤقتة ومراقبة يراجع سجلاتها Controller مستقل بعد الجلسة", "إلغاء جميع كلمات المرور", "منح SAP_ALL بشكل دائم", "تصميم واجهات الويب"], 0, "Firefighter يضمن الاستجابة للطوارئ مع رقابة مستقلة تمنع إساءة الاستخدام."],
        ["أي سجل في SAP يتيح للمدقق مراجعة محاولات الدخول الفاشلة وتعديلات الصلاحيات الحرجة؟", ["SM20 / RSAU_READ_LOG (Security Audit Log)", "XK01", "ME21N", "SE11 فقط"], 0, "SM20 / RSAU_READ_LOG هو مصدر الأدلة الرئيسي لربط SAP بـ SIEM وعمليات التدقيق."]
      ]
    },
    {
      id: "L29", q: 3, dom: "GRC", time: "35 د", diagram: "sap",
      title: "29. أمن قطاع الطاقة والبنية الحساسة (NCA OTCC & CSCC) وC4C/FFMS",
      story: "أُرسلت تذكرة طارئة في نظام الفرق الميدانية (`FFMS`) بسبب محاولة اتصال من جهاز صيانة لابتوب مقاول مباشرة إلى شبكة المحطة بدون فحص.",
      deep: "في قطاع الطاقة والمرافق تتكامل أنظمة خدمة المشتركين والعمليات (<code>C4C</code>، <code>Fiori</code>، <code>FFMS</code>، <code>UDS</code>) مع الشبكة التشغيلية للعدادات والمحطات (<code>SCADA/OT</code>). تحكمها ضوابط <strong>NCA CSCC</strong> (للأنظمة الحساسة) و<strong>NCA OTCC</strong> (للتقنيات التشغيلية): منع وسائط التخزين <code>USB</code> إلا عبر محطة فحص وتعقيم (<strong>Kiosk / Sanitizing Station</strong>)، عزل كامل عبر <code>Level 3.5 DMZ</code>، حظر التصدير الجماعي لبيانات المشتركين، وتفعيل <strong>Jump Host</strong> محصّن بـ MFA لأي صيانة عن بُعد.",
      cs: "ربط بعلوم الحاسب: فهمك لمسار البيانات من نظام التذاكر (C4C/FFMS) حتى قاعدة البيانات والشبكة الميدانية يعطيك ميزة نادرة لأنك تجمع بين «العمل التشغيلي الفعلي» و«الأمن السيبراني».",
      regRef: "NCA CSCC-1:2019 وNCA OTCC-1:2022",
      regText: "تُفرض ضوابط مشددة على الأنظمة الحساسة والمحطات تشمل فحص أجهزة المقاولين قبل الربط، وتسجيل الجلسات المتميزة بالفيديو، ومراجعة الوصول ربع سنوياً.",
      task: "اربطها بمقابلتك: عند سؤالك عن خبرتك العملية، اشرح كيف تحمي بيانات المشتركين في C4C وفق PDPL وتمنع الوصول غير المصرح في أنظمة العمليات.",
      qs: [
        ["ما الإجراء الآمن الإلزامي قبل إدخال ملف تحديث برمجي عبر USB إلى شبكة OT محطة طاقة؟", ["فحصه وتعقيمه عبر محطة Kiosk معزولة بمضادات فيروسات متعددة وتوثيق الاعتماد", "توصيله مباشرة بالـ PLC", "إرساله عبر WhatsApp", "تعطيل الجدار الناري"], 0, "محطة الفحص والتعقيم (Media Sanitization Kiosk) معيار أساسي في NCA OTCC."],
        ["عند حاجة مقاول صيانة لدخول نظام حساس عن بُعد، ما المعمارية الآمنة لتمرير جلسته؟", ["عبر Jump Host / Bastion محصّن بـ MFA وتسجيل جلسة PAM", "فتح المنفذ RDP 3389 للإنترنت مباشرة", "إعطاؤه حساب المدير العام", "إيقاف التشفير"], 0, "Bastion/Jump Host مع PAM يعزل النظام الحساس ويسجل كل ضغطة زر."],
        ["تصدير موظف لقائمة 2,000 مشترك من نظام C4C في الثالثة فجراً يجمع بين مخالفتي:", ["Insider Threat (UEBA) ومخالفة نظام SDAIA PDPL", "خطأ DNS فقط", "هجوم DDoS", "عطل كهربائي"], 0, "التصدير الجماعي الشاذ مؤشر تهديد داخلي وخرق مباشر لحماية البيانات الشخصية."]
      ]
    },
    {
      id: "L30", q: 4, dom: "GRC", time: "45 د", diagram: "nca",
      title: "30. مشروع التخرج (Capstone) ومعسكر مقابلات الـ Big 4 والجهات الكبرى",
      story: "دخل مرشحان نفس المقابلة لوظيفة GRC Analyst في الرياض: الأول حفظ التعريفات فقط، والثاني عرض ملف أعمال (Portfolio) فيه سجل مخاطر NCA وتقرير تدقيق 5Cs وحل تذكرة PDPL — فحصل الثاني على العرض الوظيفي.",
      deep: "في الربع الرابع والأخير تُحوّل كل ما تعلمته إلى <strong>قيمة توظيفية واضحة</strong>: <strong>1. إثبات الجاهزية التقنية</strong> باجتياز محاكيات Security+ (90 سؤالاً) بنسبة <strong>≥ 85%</strong>؛ <strong>2. ملف أعمال عملي (Portfolio)</strong> يضم 5 مخرجات حقيقية بنيتها بيدك؛ <strong>3. طريقة الإجابة في المقابلات (STAR + GRC)</strong>: اشرح الموقف ← المخاطرة ← الضابط السعودي (`NCA/PDPL`) ← الحل التقني ← الأثر القابل للقياس. وتذكّر: لا تقل «درست عن بُعد وما عندي خبرة» — بل قدّم نفسك كخريج علوم حاسب + 3 سنوات خبرة عملية في قطاع الطاقة وأنظمة Enterprise (`SAP/C4C/Fiori`) + جاهزية `Security+ & NCA GRC`.",
      cs: "ربط بعلوم الحاسب: إتقانك للغة التقنية (Networks, OS, SQL, Scripting) فوق فهمك للوائح (NCA, PDPL, ISO) يضعك في فئة Technical GRC — وهي الأعلى طلباً وراتباً في السوق.",
      regRef: "جاهزية سوق الرياض (Big 4 • SITE • قطاع الطاقة • البنوك)",
      regText: "المرشح القوي يجيب بالإنجليزية الواضحة على أسئلة: CIA، Risk vs Threat، SOC 2 Type II، NCA ECC، PDPL 72h، وSAP SoD بمثال عملي من واقع عمله.",
      task: "الخطوة الختامية: افتح قسم «معمل التذاكر» وحلّ 5 تذاكر على الأقل، ثم افتح «ملف أعمالي» وصدّر وثيقة ملف أعمالك الكاملة!",
      qs: [
        ["عند كتابة ملاحظة تدقيق (Audit Finding) لعرضها في ملف أعمالك أو مقابلة Big 4، ما العناصر الخمسة (5Cs) الواجب تضمينها؟", ["Criteria, Condition, Cause, Consequence, Corrective Action Plan", "Color, Cost, Cloud, Code, CPU", "CIA, AAA, DNS, TCP, UDP", "Only Title and Date"], 0, "منهجية 5Cs هي اللغة المهنية القياسية لكتابة تقارير التدقيق في كبرى الشركات الاستشارية."],
        ["ما الإستراتيجية الأقوى لتقديم نفسك في مقابلة GRC كطالب علوم حاسب يعمل في قطاع الطاقة؟", ["ربط خبرتك الميدانية بأنظمة Enterprise (C4C/SAP) بدراستك التقنية وشهادة Security+ وضوابط NCA/PDPL مع عرض Portfolio عملي", "الاعتذار عن قلة الخبرة والاكتفاء بقراءة التعريفات", "التركيز على حفظ أرقام المنافذ فقط", "تجنب الحديث عن الأنظمة التي عملت عليها"], 0, "دمج الخبرة التشغيلية الفعلية مع المهارات التقنية وملف الأعمال يميزك فوراً عن الخريجين الجدد."],
        ["ما المؤشر العملي الأوثق لجاهزيتك لحجز الاختبار الفعلي CompTIA Security+ SY0-701؟", ["تحقيق 85% فأعلى في محاكاتين إلى ثلاث محاكيات كاملة (90 سؤالاً) وتصفير بنك الأخطاء", "قراءة أول درسين فقط", "حفظ 20 اختصاراً فقط", "إغلاق جميع النوافذ"], 0, "الثبات فوق 85% في محاكيات 90 سؤالاً يعطي هامش أمان ممتازاً لتجاوز درجة النجاح 750/900."]
      ]
    }
  ];

  // ===== 10 REALISTIC WORKPLACE GRC / SEC+ TICKETS =====
  var WORK_TICKETS = [
    {
      id: "T01", level: "متوسط", cat: "IAM & NCA ECC",
      from: "مدير إدارة المبيعات",
      subject: "طلب استثناء دائم من المصادقة متعددة العوامل (MFA)",
      body: "السلام عليكم، تطبيق المصادقة على الجوال يعطلني أثناء السفر. أرجو تعطيل MFA على حسابي وحساب نائبي بشكل دائم فوراً.",
      keywords: ["رفض|لا يمكن|إلزامي|nca|ecc", "استثناء|مخاطر|risk|مالك", "بديل|fido|مفتاح|compensating|مؤقت"],
      rubric: ["رفض التعطيل الدائم مع الإشارة لإلزامية MFA وفق NCA ECC 2-2-3.", "توضيح أن أي استثناء يتطلب تقييم مخاطر وتوقيع مالك المخاطرة وبمدة مؤقتة.", "اقتراح بديل عملي سهل للسفر مثل مفتاح عتادي (FIDO2/YubiKey) أو تطبيق بدون شبكة (TOTP)."],
      model: "وعليكم السلام، نقدر حرصكم على سرعة إنجاز العمل أثناء السفر؛ إلا أن تعطيل MFA بشكل دائم يتعارض مع ضوابط NCA ECC 2-2-3 ويرفع مخاطر اختراق الحسابات التنفيذية. كحل عملي مريح للسفر، يمكننا تزويدكم بمفتاح أمان عتادي (FIDO2) أو تفعيل رمز TOTP يعمل بدون إنترنت. وفي حال الحاجة الاستثنائية القصوى، يلزم رفع طلب استثناء مؤقت وموثق عبر مسار إدارة المخاطر بموافقة مالك المخاطرة وضوابط تعويضية."
    },
    {
      id: "T02", level: "حرج", cat: "SDAIA PDPL & Shadow AI",
      from: "فريق خدمة المشتركين",
      subject: "استخدام ChatGPT العام لتلخيص ملف شكاوى العملاء",
      body: "لدينا ملف Excel فيه 3,500 شكوى تحتوي على الاسم ورقم الهوية ورقم الجوال والعداد. هل نقدر نرفعه في ChatGPT المجاني عشان يصنّفها لنا بسرعة؟",
      keywords: ["يمنع|ممنوع|لا يجوز|حظر", "pdpl|سدايا|شخصية|خارج|حدود", "إخفاء|mask|anonym|معتمد|داخلي"],
      rubric: ["المنع الفوري لرفع بيانات شخصية لأداة AI عامة.", "توضيح المخالفة المزدوجة لـ SDAIA PDPL (إفصاح غير مصرح + نقل عبر الحدود).", "تقديم بديل آمن: إخفاء الهوية (Anonymization/Masking) تماماً أو استخدام أداة ذكاء اصطناعي مؤسسية معتمدة ومستضافة داخل المملكة."],
      model: "يُمنع رفع هذا الملف إلى أي أداة ذكاء اصطناعي عامة لاحتوائه على بيانات شخصية (أسماء وهويات وأرقام جوالات)، حيث يُعد ذلك إفصاحاً غير مصرح به ونقلاً للبيانات خارج المملكة بالمخالفة لنظام حماية البيانات الشخصية (SDAIA PDPL). البديل الآمن: حذف أو تعمية (Anonymization/Masking) جميع الأعمدة التعريفية والاحتفاظ بنص الشكوى العام فقط، أو استخدام منصة AI المؤسسية المعتمدة والمستضافة محلياً."
    },
    {
      id: "T03", level: "حرج", cat: "SAP Security & SoD",
      from: "محلل مالي في فرع جديد",
      subject: "طلب عاجل لمنح صلاحية SAP_ALL لإقفال الربع",
      body: "عندي أخطاء صلاحيات في SAP أثناء إقفال الربع المالي، أرجو إعطائي SAP_ALL لمدة أسبوع حتى أخلص شغلي بسرعة.",
      keywords: ["ممنوع|رفض|لا يمكن|sap_all", "su53|أقل صلاحية|least privilege|sod", "firefighter|eam|مراقب|تذكرة"],
      rubric: ["رفض منح SAP_ALL في بيئة الإنتاج تماماً.", "توجيهه لتشغيل T-Code SU53 لتحديد الـ Authorization Object المفقود فقط (Least Privilege).", "في حالات الطوارئ الحقيقية المعتمدة: استخدام SAP GRC EAM (Firefighter) بمراجعة Controller مستقل."],
      model: "لا يمكن منح صلاحية SAP_ALL في بيئة الإنتاج لتعارضها الصريح مع مبدأ أقل صلاحية (Least Privilege) وفصل المهام (SoD) وضوابط NCA ECC. يرجى تشغيل الأمر SU53 وإرسال لقطة الشاشة لنمنحك الصلاحية الدقيقة الناقصة فقط بعد موافقة مديرك. وفي حال وجود طارئ إنتاجي معتمد، يتم التقديم عبر مسار SAP GRC Firefighter (EAM) لمدة محددة وبمراجعة مستقلة للسجلات."
    },
    {
      id: "T04", level: "حرج", cat: "NCA CCC & Cloud",
      from: "مهندس البنية السحابية",
      subject: "تخفيض تكلفة النسخ الاحتياطي بنقله لمنطقة أوروبية",
      body: "وجدنا أن تخزين النسخ الاحتياطية لقاعدة بيانات العملاء في منطقة eu-central-1 أرخص بنسبة 35% من منطقة الرياض. هل نعتمد النقل اليوم؟",
      keywords: ["رفض|ممنوع|لا يجوز|مخالفة", "توطين|المملكة|ksa|ccc|nca|pdpl", "النسخ الاحتياطية|backup|منطقة|الرياض"],
      rubric: ["رفض نقل النسخ الاحتياطية خارج حدود المملكة.", "توضيح أن ضوابط NCA CCC وPDPL تشمل بيانات الإنتاج والنسخ الاحتياطية على حد سواء.", "الإبقاء على التخزين داخل منطقة سحابية معتمدة في المملكة مع استخدام Tier تخزين بارد (Cold/Archive) محلياً لتقليل التكلفة."],
      model: "نعتذر عن الموافقة؛ ضوابط الحوسبة السحابية (NCA CCC) ونظام PDPL تُلزم بتوطين البيانات الحساسة والشخصية داخل حدود المملكة العربية السعودية، ويشمل ذلك كلاً من بيئة الإنتاج والنسخ الاحتياطية (Backups/Replicas). لتقليل التكلفة بشكل نظامي، يمكن نقل النسخ القديمة إلى طبقة تخزين أرشيفي (Archive/Cold Tier) داخل نفس المنطقة المعتمدة في المملكة."
    },
    {
      id: "T05", level: "حرج", cat: "NCA OTCC & SCADA",
      from: "مقاول صيانة محطات",
      subject: "توصيل لابتوب شخصي مباشرة بشبكة PLC لتحديث البرنامج",
      body: "نحتاج نربط لابتوب المهندس مباشرة بشبكة التحكم في المحطة الفرعية ونستخدم فلاش USB فيه التحديث الجديد لتوفير الوقت.",
      keywords: ["ممنوع|لا يجوز|رفض|عزل", "kiosk|فحص|تعقيم|usb|otcc", "dmz|purdue|تغيير|cab|موافقة"],
      rubric: ["منع الربط المباشر أو إدخال USB غير مفحوص لشبكة OT.", "إلزام فحص وتعقيم الوسائط عبر محطة Kiosk معزولة والتحقق من Hash التحديث.", "اتباع طلب تغيير معتمد (Change Management) والعمل عبر بيئة معزولة وفق NCA OTCC."],
      model: "يُمنع منعاً باتاً ربط أجهزة شخصية أو وسائط USB مباشرة بشبكة التحكم الصناعي (OT/PLC) وفق ضوابط NCA OTCC. الإجراء المعتمد: رفع طلب تغيير رسمي مع خطة رجوع (Rollback)، فحص وتعقيم ملفات التحديث عبر محطة Media Sanitization Kiosk مع التحقق من التوقيع/الـ Hash، ثم تنفيذ التحديث عبر جهاز صيانة مؤسسي مخصص ومفحوص."
    },
    {
      id: "T06", level: "عالي", cat: "Incident Response & PDPL",
      from: "موظف عمليات ميدانية",
      subject: "فقدان جهاز لابتوب عمل في المطار",
      body: "فقدت جهاز العمل قبل ساعة في صالة المطار، وعليه ملفات تقارير عملاء محلية. ماذا أفعل الآن؟",
      keywords: ["إلغاء|سحب|تغيير|كلمة مرور|جلسة", "تشفير|bitlocker|wipe|مسح|mdm", "حادث|بلاغ|72|pdpl|سدايا|soc"],
      rubric: ["فتح تذكرة حادث أمني فوراً وإلغاء الجلسات النشطة وتغيير كلمة المرور.", "التحقق من تفعيل تشفير القرص (BitLocker/FileVault) وإرسال أمر مسح عن بُعد عبر MDM.", "تقييم ما إذا كانت البيانات غير مشفرة لتحديد إلزامية إبلاغ سدايا خلال 72 ساعة."],
      model: "تم تسجيل الحادث فوراً: 1) سنقوم الآن بإلغاء جميع جلسات الحساب وتغيير كلمة المرور وسحب شهادات VPN. 2) التحقق عبر MDM من حالة تشفير القرص (BitLocker/FileVault) وإصدار أمر Remote Wipe فور اتصال الجهاز. 3) تقييم نوع البيانات المحفوظة محلياً؛ فإذا كان القرص غير مشفر وتأثرت بيانات شخصية، سنفعل مسار الإبلاغ لسدايا خلال 72 ساعة وفق PDPL."
    },
    {
      id: "T07", level: "متوسط", cat: "Third-Party Risk (TPRM)",
      from: "إدارة المشتريات",
      subject: "مورّد سحابي يرفض توقيع اتفاقية حماية البيانات (DPA)",
      body: "المورّد أرخص عرض بالسوق لكنه يقول إنه لا يملك SOC 2 Type II ولا يوقع DPA لأنه شركة ناشئة. هل نوقع العقد؟",
      keywords: ["عدم التوقيع|توقف|رفض|مخاطرة", "dpa|soc 2|iso|تدقيق|ecc", "بديل|استبيان|تقييم|pdpl"],
      rubric: ["التوصية بعدم التوقيع قبل استيفاء متطلبات الأمن والخصوصية الأساسية.", "توضيح أن DPA إلزامية قانونياً بموجب PDPL وNCA ECC 4-1 عند معالجة بيانات شخصية.", "في حال عدم وجود SOC 2 Type II، يلزم تقييم أمني شامل + اختبار اختراق مستقل + التزام تعاقدي واضح وإلا الانتقال لمورد ممتثل."],
      model: "نوصي بعدم توقيع العقد بصيغته الحالية؛ لأن توقيع اتفاقية معالجة البيانات (DPA) وتضمين بنود الأمن السيبراني وحق التدقيق والإبلاغ عن الحوادث متطلب إلزامي بموجب NCA ECC 4-1 وSDAIA PDPL. كما أن غياب SOC 2 Type II أو ISO 27001 يرفع مخاطر الطرف الثالث؛ إما أن يلتزم المورّد بتوقيع DPA والخضوع لتقييم أمني واختبار اختراق مستقل قبل الربط، أو يُستبعد لصالح مورد ممتثل."
    },
    {
      id: "T08", level: "عالي", cat: "Vulnerability & Patching",
      from: "فريق البنية التحتية",
      subject: "ثغرة حرجة CVSS 9.8 على خادم بوابة عملاء — التحديث بعد 10 أيام",
      body: "صدرت ثغرة خطيرة تُستغل نشطاً على بوابة الويب، لكن المورّد لن يصدر التصحيح إلا بعد 10 أيام. ما خطة العمل؟",
      keywords: ["waf|ips|virtual patch|حظر", "عزل|تقييد|مراقبة|siem", "تغيير|اختبار|تحديث"],
      rubric: ["تطبيق Virtual Patching فوراً عبر WAF/IPS لصد نمط الاستغلال.", "رفع مستوى المراقبة في SIEM وتقليص سطح الهجوم (تقييد الوصول أو تعطيل الميزة المصابة إن أمكن).", "جدولة اختبار وتطبيق التصحيح الرسمي فور صدوره ضمن مسار Change Management الطارئ."],
      model: "بما أن الثغرة حرجة (CVSS 9.8) وتُستغل نشطاً، نُفعّل فوراً ضوابط تعويضية: 1) تطبيق Virtual Patching عبر قواعد WAF وIPS لمنع نمط الاستغلال. 2) تعطيل المكون المصاب مؤقتاً أو تقييد الوصول له إن أمكن مع تكثيف قواعد تنبيه SIEM ومراجعة السجلات للتحقق من عدم حدوث اختراق مسبق. 3) تجهيز مسار Emergency Change لتجربة وتطبيق التصحيح فور صدوره من المورّد."
    },
    {
      id: "T09", level: "متوسط", cat: "SOC & Phishing",
      from: "موظفة في الموارد البشرية",
      subject: "ضغطت على رابط مشبوه وأدخلت كلمة مرور البريد!",
      body: "وصلني إيميل تحديث راتب وضغطت عليه وأدخلت إيميلي وكلمة مروري، ثم اختفت الصفحة! هل أتجاهل الموضوع؟",
      keywords: ["تغيير|كلمة مرور|جلسة|revoke", "mfa|فحص|edr|بريد|قواعد", "حظر|نطاق|تنبيه|soc|توعية"],
      rubric: ["إعادة تعيين كلمة المرور وإلغاء كافة الجلسات النشطة (Revoke Tokens) فوراً.", "فحص صندوق البريد لاكتشاف أي قواعد تحويل مخفية (Inbox Forwarding Rules) وفحص الجهاز بـ EDR.", "حظر الرابط والنطاق المرسل على بوابة البريد وفحص إن كان موظفون آخرون قد استلموا نفس الرسالة."],
      model: "شكراً لإبلاغك السريع — التصرف الصحيح هو الاحتواء الفوري: 1) تم تصفير كلمة المرور وإلغاء جميع الجلسات النشطة والتحقق من MFA. 2) سنفحص صندوق بريدك للتأكد من عدم إضافة قواعد تحويل تلقائية (Forwarding Rules) أو إرسال رسائل داخلية باسمك، وفحص جهازك عبر EDR. 3) سيقوم فريق SOC بحظر النطاق الخبيث وسحب الرسالة من صناديق بقية الموظفين."
    },
    {
      id: "T10", level: "متوسط", cat: "Audit Finding (5Cs & CAP)",
      from: "لجنة التدقيق الداخلي",
      subject: "مطلوب صياغة ملاحظة تدقيق لوجود 12 حساباً لموظفين مستقيلين ما زالت نشطة",
      body: "اكتشفنا 12 حساب Active Directory لموظفين تركوا العمل قبل 4 أشهر وما زالت فعالة. اكتب ملخص الملاحظة وخطة المعالجة باحترافية.",
      keywords: ["معيار|criteria|ecc|2-2", "سبب|cause|تكامل|hr|موارد", "معالجة|cap|تعطيل|أتمتة|مراجعة"],
      rubric: ["الاستناد للمعيار (NCA ECC 2-2 إلغاء الصلاحيات فور إنهاء الخدمة).", "تحديد السبب الجذري (غياب التكامل الآلي بين نظام الموارد البشرية وActive Directory).", "خطة معالجة من جزأين: تعطيل الحسابات الـ 12 خلال 24 ساعة + ربط آلي بين HR وIAM مع مراجعة ربع سنوية."],
      model: "المعيار (Criteria): يوجب ضابط NCA ECC 2-2-3 تعطيل حسابات المستخدمين فور انتهاء العلاقة التعاقدية. الحالة (Condition): رُصد وجود 12 حساباً نشطاً لموظفين مستقيلين منذ 4 أشهر. السبب الجذري (Cause): اعتماد الإبلاغ اليدوي وغياب التكامل الآلي بين نظام الموارد البشرية وActive Directory. الأثر (Consequence): خطر الوصول غير المصرح به وتسريب البيانات. خطة المعالجة (CAP): 1) تعطيل الـ 12 حساباً ومراجعة سجلات دخولها خلال 24 ساعة. 2) أتمتة إغلاق الحسابات فور إنهاء الخدمة في HR خلال 30 يوماً، وتنفيذ مراجعة ربع سنوية للصلاحيات."
    }
  ];

  // ===== PERSISTENCE HELPERS =====
  var STORE_KEY = "secplus_uni_academy_v1";
  function loadUni() {
    var def = {
      passed: {},
      gateScores: {},
      freePreview: false,
      warmupDate: "",
      tickets: {},
      customRopa: [
        { act: "إدارة شكاوى وفوترة المشتركين (C4C)", basis: "تنفيذ عقد / التزام نظامي", loc: "الرياض — المملكة العربية السعودية", ret: "5 سنوات" }
      ],
      customCaps: []
    };
    try {
      var raw = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return Object.assign(def, raw);
    } catch (e) {
      return def;
    }
  }
  function saveUni(st) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (e) {}
    try {
      if (window.App && App.state) {
        App.state.uniAcademy = st;
        if (typeof App.save === "function") App.save();
      }
    } catch (e) {}
  }

  function addUniXP(pts, mins) {
    try {
      if (window.App && App.state) {
        if (typeof App.addXP === "function") App.addXP(pts);
        if (mins) {
          App.state.weeklyMinutes = (App.state.weeklyMinutes || 0) + mins;
          if (!App.state.studyLog || typeof App.state.studyLog !== "object") App.state.studyLog = {};
          var k = todayKey();
          App.state.studyLog[k] = (App.state.studyLog[k] || 0) + mins;
        }
        if (typeof App.save === "function") App.save();
      }
    } catch (e) {}
  }

  // ===== COURSE ENGINE (30 LESSONS + GATES + 5-Q SPACED WARMUP) =====
  var UniAcademy = {
    state: loadUni(),
    activeQuarter: 0,
    activeLessonId: null,
    gateQs: [],
    gatePicks: {},
    gateSubmitted: false,
    warmupQs: [],
    warmupPicks: {},
    warmupDone: false,
    activeTicketId: "T01",

    isUnlocked: function (idx) {
      if (this.state.freePreview || idx === 0) return true;
      var prev = LESSONS[idx - 1];
      return !!(prev && this.state.passed[prev.id]);
    },

    getNextLessonIndex: function () {
      for (var i = 0; i < LESSONS.length; i++) {
        if (!this.state.passed[LESSONS[i].id]) return i;
      }
      return LESSONS.length - 1;
    },

    buildWarmupQuestions: function () {
      var bank = (typeof EXAM_BANK !== "undefined" && Array.isArray(EXAM_BANK)) ? EXAM_BANK : [];
      var mistakes = (window.App && App.state && Array.isArray(App.state.mistakes)) ? App.state.mistakes : [];
      var picked = [];
      var used = {};

      mistakes.forEach(function (mid) {
        if (picked.length >= 3) return;
        var found = bank.find(function (q) { return q.id === mid; });
        if (found && !used[found.id]) { used[found.id] = true; picked.push(found); }
      });

      var pool = bank.slice();
      for (var i = pool.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = pool[i]; pool[i] = pool[j]; pool[j] = t;
      }
      for (var k = 0; k < pool.length && picked.length < 5; k++) {
        if (!used[pool[k].id]) { used[pool[k].id] = true; picked.push(pool[k]); }
      }
      return picked.map(function (q) {
        var cp = { q: q.q, opts: (q.opts || []).slice(), ans: q.ans, exp: q.exp || "" };
        return window.shuffleQuestionOptions ? window.shuffleQuestionOptions(cp) : cp;
      });
    },

    startWarmup: function () {
      this.warmupQs = this.buildWarmupQuestions();
      this.warmupPicks = {};
      this.warmupDone = false;
      this.renderWarmup();
    },

    pickWarmup: function (qi, oi) {
      if (this.warmupDone) return;
      this.warmupPicks[qi] = oi;
      this.renderWarmup();
    },

    submitWarmup: function () {
      this.warmupDone = true;
      var score = 0;
      this.warmupQs.forEach(function (q, i) {
        if (UniAcademy.warmupPicks[i] === q.ans) score++;
      });
      this.state.warmupDate = todayKey();
      saveUni(this.state);
      addUniXP(15, 5);
      if (window.App && App.toast) App.toast("🧠 اكتملت مراجعة الذاكرة (" + score + "/5) • +15 XP");
      this.renderWarmup();
    },

    renderWarmup: function () {
      var box = document.getElementById("content");
      if (!box) return;
      var score = 0;
      if (this.warmupDone) {
        this.warmupQs.forEach(function (q, i) { if (UniAcademy.warmupPicks[i] === q.ans) score++; });
      }
      box.innerHTML =
        '<div class="uni-shell">' +
          '<div class="uni-card uni-hero">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">' +
              '<div><h2 style="margin:0 0 4px">🧠 مراجعة الذاكرة السريعة (5 دقائق قبل الدرس الجديد)</h2><p style="margin:0;font-size:13px;color:var(--muted)">تثبيت الذاكرة طويلة المدى: 5 أسئلة من أخطائك وبنك المقرر قبل فتح درس اليوم.</p></div>' +
              '<button class="btn btn-sm" onclick="window.UniAcademy.renderCourse()">← العودة للمقرر</button>' +
            '</div>' +
          '</div>' +
          this.warmupQs.map(function (q, qi) {
            var p = UniAcademy.warmupPicks[qi];
            return '<div class="uni-card">' +
              '<div style="font-weight:700;font-size:14px;margin-bottom:10px" dir="auto">' + (qi + 1) + '. ' + esc(q.q) + '</div>' +
              (q.opts || []).map(function (op, oi) {
                var cls = "uni-opt-btn";
                if (UniAcademy.warmupDone) {
                  if (oi === q.ans) cls += " correct";
                  else if (p === oi) cls += " wrong";
                } else if (p === oi) cls += " picked";
                return '<button type="button" class="' + cls + '" dir="auto" onclick="window.UniAcademy.pickWarmup(' + qi + ',' + oi + ')"><strong>' + String.fromCharCode(65 + oi) + '.</strong> ' + esc(op) + '</button>';
              }).join("") +
              (UniAcademy.warmupDone ? '<div style="margin-top:8px;padding:9px 12px;border-radius:8px;background:rgba(37,99,235,0.08);font-size:13px" dir="auto"><strong>💡 التحليل:</strong> ' + esc(q.exp) + '</div>' : '') +
            '</div>';
          }).join("") +
          '<div class="uni-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">' +
            (this.warmupDone
              ? '<strong>نتيجتك: ' + score + ' / ' + this.warmupQs.length + ' — ذاكرتك جاهزة الآن!</strong><button class="btn btn-primary" onclick="window.UniAcademy.openLesson(\'' + LESSONS[this.getNextLessonIndex()].id + '\')">افتح درسك التالي الآن ←</button>'
              : '<span style="font-size:13px;color:var(--muted)">أجب عن الأسئلة الخمسة ثم اعتمد المراجعة</span><button class="btn btn-primary" onclick="window.UniAcademy.submitWarmup()">اعتماد المراجعة ✅</button>') +
          '</div>' +
        '</div>';
    },

    buildGateQuestions: function (lesson) {
      var list = lesson.qs.map(function (arr) {
        var obj = { q: arr[0], opts: arr[1].slice(), ans: arr[2], exp: arr[3] };
        return window.shuffleQuestionOptions ? window.shuffleQuestionOptions(obj) : obj;
      });
      // Add 2 dynamic domain-matched questions from verified 565 EXAM_BANK so every gate has 5 scenario questions
      var bank = (typeof EXAM_BANK !== "undefined" && Array.isArray(EXAM_BANK)) ? EXAM_BANK : [];
      var domKey = lesson.dom.toUpperCase();
      var matched = bank.filter(function (q) {
        var d = String(q.domain || q.d || "").toUpperCase();
        return d.indexOf(domKey) !== -1 || (domKey === "GRC" && (d.indexOf("5") !== -1 || d.indexOf("GRC") !== -1 || /NCA|PDPL|SAP/i.test(String(q.q || ""))));
      });
      if (matched.length < 2) matched = bank.slice();
      for (var i = matched.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = matched[i]; matched[i] = matched[j]; matched[j] = t;
      }
      for (var m = 0; m < matched.length && list.length < 5; m++) {
        var bq = matched[m];
        var cp = { q: bq.q, opts: (bq.opts || []).slice(), ans: bq.ans, exp: bq.exp || "" };
        list.push(window.shuffleQuestionOptions ? window.shuffleQuestionOptions(cp) : cp);
      }
      return list;
    },

    openLesson: function (lessonId) {
      var idx = LESSONS.findIndex(function (l) { return l.id === lessonId; });
      if (idx === -1) return;
      if (!this.isUnlocked(idx)) {
        if (window.App && App.toast) App.toast("🔒 اجتز بوابة الدرس السابق بنسبة 80% أولاً لفتح هذا الدرس.");
        return;
      }
      this.activeLessonId = lessonId;
      this.gateQs = this.buildGateQuestions(LESSONS[idx]);
      this.gatePicks = {};
      this.gateSubmitted = false;
      this.renderLesson(LESSONS[idx], idx);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    pickGate: function (qi, oi) {
      if (this.gateSubmitted) return;
      this.gatePicks[qi] = oi;
      var idx = LESSONS.findIndex(function (l) { return l.id === UniAcademy.activeLessonId; });
      if (idx !== -1) this.renderLesson(LESSONS[idx], idx);
    },

    submitGate: function () {
      var idx = LESSONS.findIndex(function (l) { return l.id === this.activeLessonId; });
      if (idx === -1) return;
      var lesson = LESSONS[idx];
      var correct = 0;
      this.gateQs.forEach(function (q, i) {
        if (UniAcademy.gatePicks[i] === q.ans) correct++;
      });
      var pct = Math.round((correct / this.gateQs.length) * 100);
      this.gateSubmitted = true;
      this.state.gateScores[lesson.id] = Math.max(pct, this.state.gateScores[lesson.id] || 0);

      if (pct >= 80) {
        var firstPass = !this.state.passed[lesson.id];
        this.state.passed[lesson.id] = true;
        saveUni(this.state);
        if (firstPass) addUniXP(30, 35);
        if (window.App && App.toast) App.toast("🏆 اجتزت بوابة الدرس بنسبة " + pct + "%! تم فتح الدرس التالي.");
      } else {
        saveUni(this.state);
        if (window.App && App.toast) App.toast("⚠️ حققت " + pct + "% — راجع الشرح بالأسفل وأعد البوابة لتحقيق 80% فأعلى.");
      }
      this.renderLesson(lesson, idx);
    },

    toggleFreePreview: function () {
      this.state.freePreview = !this.state.freePreview;
      saveUni(this.state);
      this.renderCourse();
    },

    renderLesson: function (lesson, idx) {
      var box = document.getElementById("content");
      if (!box) return;
      var score = 0;
      if (this.gateSubmitted) {
        this.gateQs.forEach(function (q, i) { if (UniAcademy.gatePicks[i] === q.ans) score++; });
      }
      var pct = this.gateQs.length ? Math.round((score / this.gateQs.length) * 100) : 0;
      var passedNow = this.gateSubmitted && pct >= 80;
      var nextLesson = LESSONS[idx + 1];

      box.innerHTML =
        '<div class="uni-shell">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px">' +
            '<button class="btn btn-sm" onclick="window.UniAcademy.renderCourse()">→ العودة لقائمة الدروس الـ 30</button>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
              '<span class="uni-badge">الربع ' + lesson.q + '</span>' +
              '<span class="uni-badge">' + esc(lesson.dom) + '</span>' +
              '<span class="uni-badge">⏱️ ' + esc(lesson.time) + '</span>' +
              (this.state.passed[lesson.id] ? '<span class="uni-badge uni-badge-ok">✅ مجتاز (' + (this.state.gateScores[lesson.id] || 80) + '%)</span>' : '<span class="uni-badge uni-badge-warn">🎯 بوابة العبور: ≥ 80%</span>') +
            '</div>' +
          '</div>' +

          '<h1 style="margin:0 0 14px;font-size:21px">' + esc(lesson.title) + '</h1>' +

          '<div class="uni-layer uni-story">' +
            '<div class="uni-layer-head"><span>1️⃣ المشكلة الواقعية (لماذا ندرس هذا؟)</span><span class="uni-badge">3 دقائق</span></div>' +
            '<div style="font-size:14px;line-height:1.85">' + esc(lesson.story) + '</div>' +
          '</div>' +

          '<div class="uni-layer">' +
            '<div class="uni-layer-head"><span>2️⃣ الشرح العميق والمخطط البصري (ربط بعلوم الحاسب)</span><span class="uni-badge">15 دقيقة</span></div>' +
            '<div style="font-size:14.2px;line-height:1.9">' + lesson.deep + '</div>' +
            '<div class="uni-svg-wrap">' + (DIAGRAMS[lesson.diagram] || DIAGRAMS.cia) + '</div>' +
            '<div class="uni-cs-box"><strong>💻 ربطك بعلوم الحاسب:</strong> ' + esc(lesson.cs) + '</div>' +
          '</div>' +

          '<div class="uni-layer uni-reg-box">' +
            '<div class="uni-layer-head"><span>3️⃣ الواقع السعودي والنص النظامي الدقيق</span><span class="uni-badge uni-badge-ok">' + esc(lesson.regRef) + '</span></div>' +
            '<div style="font-size:14px;line-height:1.85">' + esc(lesson.regText) + '</div>' +
            '<div style="margin-top:8px"><button class="btn btn-sm" onclick="window.UniAcademy.openLibrary()">📖 افتح الوثيقة الأصلية في المكتبة (اختياري)</button></div>' +
          '</div>' +

          '<div class="uni-layer">' +
            '<div class="uni-layer-head"><span>4️⃣ المهمة التطبيقية المصغّرة</span><span class="uni-badge">10 دقائق</span></div>' +
            '<div style="font-size:14px;line-height:1.85">' + esc(lesson.task) + '</div>' +
          '</div>' +

          '<div class="uni-layer" style="border-right:4px solid var(--accent)">' +
            '<div class="uni-layer-head"><span>5️⃣ بوابة العبور الإجبارية (5 أسئلة سيناريو — النجاح ≥ 80%)</span><span class="uni-badge">4/5 للعبور</span></div>' +
            this.gateQs.map(function (q, qi) {
              var p = UniAcademy.gatePicks[qi];
              return '<div style="padding:12px 0;border-bottom:1px solid var(--border)">' +
                '<div style="font-weight:700;font-size:14px;margin-bottom:8px" dir="auto">' + (qi + 1) + '. ' + esc(q.q) + '</div>' +
                (q.opts || []).map(function (op, oi) {
                  var cls = "uni-opt-btn";
                  if (UniAcademy.gateSubmitted) {
                    if (oi === q.ans) cls += " correct";
                    else if (p === oi) cls += " wrong";
                  } else if (p === oi) cls += " picked";
                  return '<button type="button" class="' + cls + '" dir="auto" onclick="window.UniAcademy.pickGate(' + qi + ',' + oi + ')"><strong>' + String.fromCharCode(65 + oi) + '.</strong> ' + esc(op) + '</button>';
                }).join("") +
                (UniAcademy.gateSubmitted ? '<div style="margin-top:6px;padding:9px 12px;border-radius:8px;background:rgba(37,99,235,0.08);font-size:13px" dir="auto"><strong>💡 لماذا؟</strong> ' + esc(q.exp) + '</div>' : '') +
              '</div>';
            }).join("") +

            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:14px">' +
              (!this.gateSubmitted
                ? '<span style="font-size:13px;color:var(--muted)">أجب على الأسئلة الخمسة لفتح الدرس التالي تلقائياً</span><button class="btn btn-primary" onclick="window.UniAcademy.submitGate()">تصحيح بوابة العبور ✅</button>'
                : (passedNow
                    ? '<strong style="color:#059669">🏆 ممتاز! اجتزت البوابة بنسبة ' + pct + '% (' + score + '/5)</strong>' +
                      (nextLesson
                        ? '<button class="btn btn-primary" onclick="window.UniAcademy.openLesson(\'' + nextLesson.id + '\')">الانتقال للدرس التالي: ' + esc(nextLesson.title.slice(0, 38)) + '... ←</button>'
                        : '<button class="btn btn-primary" onclick="App.navigate(\'my-portfolio\')">💼 افتح ملف أعمالك الآن ←</button>')
                    : '<strong style="color:#dc2626">حققت ' + pct + '% (' + score + '/5) — المطلوب 80% (4/5) للعبور</strong>' +
                      '<button class="btn btn-primary" onclick="window.UniAcademy.openLesson(\'' + lesson.id + '\')">🔄 إعادة محاولة البوابة بأسئلة متجددة</button>'
                  )) +
            '</div>' +
          '</div>' +
        '</div>';
    },

    openLibrary: function () {
      var btn = Array.prototype.slice.call(document.querySelectorAll(".nav-item")).find(function (b) {
        return /library|book|مكتب|كتب/i.test((b.dataset.view || "") + " " + (b.dataset.origLabel || b.textContent || ""));
      });
      if (btn) btn.click();
    },

    setQuarter: function (q) {
      this.activeQuarter = q;
      this.renderCourse();
    },

    renderCourse: function () {
      this.activeLessonId = null;
      var box = document.getElementById("content");
      if (!box) return;

      var passedCount = LESSONS.filter(function (l) { return !!UniAcademy.state.passed[l.id]; }).length;
      var pct = Math.round((passedCount / LESSONS.length) * 100);
      var nextIdx = this.getNextLessonIndex();
      var nextL = LESSONS[nextIdx];
      var didWarmupToday = this.state.warmupDate === todayKey();

      var quarters = [
        { id: 0, t: "الكل (30 درساً)", sub: "المقرر السنوي الكامل" },
        { id: 1, t: "الربع 1: التأسيس (1–15)", sub: "Security+ D1 • D2 • D3" },
        { id: 2, t: "الربع 2: العمليات والحوكمة (16–25)", sub: "Security+ D4 • D5" },
        { id: 3, t: "الربع 3: GRC السعودي (26–29)", sub: "NCA • PDPL • SAP • OT" },
        { id: 4, t: "الربع 4: التوظيف (30)", sub: "Capstone & المقابلات" }
      ];

      var filtered = LESSONS.map(function (l, i) { return { l: l, i: i }; }).filter(function (x) {
        return UniAcademy.activeQuarter === 0 || x.l.q === UniAcademy.activeQuarter;
      });

      box.innerHTML =
        '<div class="uni-shell">' +
          '<div class="uni-card uni-hero">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">' +
              '<div>' +
                '<h1 style="margin:0 0 4px;font-size:21px">🎓 المقرر الجامعي المتكامل (30 درساً — 5 طبقات)</h1>' +
                '<p style="margin:0;font-size:13px;color:var(--muted)">منهج تأسيسي متسلسل من الصفر حتى Security+ SY0-701 والـ GRC السعودي — يُفتح كل درس باجتياز بوابة ≥ 80%.</p>' +
              '</div>' +
              '<div style="text-align:left"><div style="font-size:24px;font-weight:800;color:var(--accent)">' + pct + '%</div><div style="font-size:12px;color:var(--muted)">' + passedCount + ' / ' + LESSONS.length + ' درس مجتاز</div></div>' +
            '</div>' +
            '<div class="uni-prog-track"><div class="uni-prog-bar" style="width:' + pct + '%"></div></div>' +
            '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-top:12px;padding-top:12px;border-top:1px dashed var(--border)">' +
              '<div>' +
                '<div style="font-size:11.5px;color:var(--accent);font-weight:700">' + (didWarmupToday ? '✅ أتممت مراجعة الذاكرة اليوم • درسك الآن:' : '🧠 يُنصح ببدء مراجعة الذاكرة (5 أسئلة) ثم درس اليوم:') + '</div>' +
                '<div style="font-size:14.5px;font-weight:700;margin-top:2px">' + esc(nextL.title) + '</div>' +
              '</div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
                '<button class="btn btn-sm ' + (didWarmupToday ? "" : "btn-primary") + '" onclick="window.UniAcademy.startWarmup()">🧠 مراجعة 5 أسئلة ' + (didWarmupToday ? '(مكتملة ✓)' : '(ابدأ بها)') + '</button>' +
                '<button class="btn btn-sm ' + (didWarmupToday ? "btn-primary" : "") + '" onclick="window.UniAcademy.openLesson(\'' + nextL.id + '\')">افتح درسك الآن ←</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="uni-q-grid">' +
            quarters.map(function (q) {
              return '<button type="button" class="uni-q-pill ' + (UniAcademy.activeQuarter === q.id ? "active" : "") + '" onclick="window.UniAcademy.setQuarter(' + q.id + ')">' +
                '<div style="font-weight:700;font-size:13.5px">' + q.t + '</div>' +
                '<div style="font-size:11.5px;color:var(--muted);margin-top:2px">' + q.sub + '</div>' +
              '</button>';
            }).join("") +
          '</div>' +

          filtered.map(function (item) {
            var l = item.l, idx = item.i;
            var done = !!UniAcademy.state.passed[l.id];
            var unlocked = UniAcademy.isUnlocked(idx);
            var isCur = idx === nextIdx && !done;
            var cls = "uni-lesson-row " + (done ? "done" : (isCur ? "current" : (unlocked ? "" : "locked")));
            return '<div class="' + cls + '">' +
              '<div style="flex:1;min-width:250px">' +
                '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px">' +
                  '<span class="uni-badge">' + esc(l.dom) + '</span>' +
                  '<span class="uni-badge">⏱️ ' + esc(l.time) + '</span>' +
                  '<span class="uni-badge">' + esc(l.regRef) + '</span>' +
                '</div>' +
                '<div style="font-weight:700;font-size:14.5px">' + (done ? "✅ " : (unlocked ? "📘 " : "🔒 ")) + esc(l.title) + '</div>' +
              '</div>' +
              '<div style="display:flex;align-items:center;gap:8px">' +
                (done ? '<span class="uni-badge uni-badge-ok">' + (UniAcademy.state.gateScores[l.id] || 80) + '%</span>' : '') +
                '<button class="btn btn-sm ' + (isCur ? "btn-primary" : "") + '" ' + (unlocked ? "" : "disabled") + ' onclick="window.UniAcademy.openLesson(\'' + l.id + '\')">' + (done ? "مراجعة الدرس" : (unlocked ? "ابدأ الدرس ←" : "مقفل (80%)")) + '</button>' +
              '</div>' +
            '</div>';
          }).join("") +

          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:14px;opacity:0.8">' +
            '<span style="font-size:12px;color:var(--muted)">النظام الجامعي يفتح الدروس بالتتابع عند اجتياز 80% لمنع التشتت.</span>' +
            '<button class="btn btn-sm" onclick="window.UniAcademy.toggleFreePreview()">' + (this.state.freePreview ? "🔒 العودة لوضع البوابات الصارم" : "🔓 فتح معاينة حرة لكل الدروس") + '</button>' +
          '</div>' +
        '</div>';
    },

    // ===== WORKPLACE TICKETS LAB (10 REAL TICKETS) =====
    selectTicket: function (tid) {
      this.activeTicketId = tid;
      this.renderTickets();
    },

    evaluateTicket: function (tid) {
      var tk = WORK_TICKETS.find(function (t) { return t.id === tid; });
      var inp = document.getElementById("uni-ticket-reply");
      if (!tk || !inp) return;
      var reply = (inp.value || "").trim();
      if (reply.length < 25) {
        if (window.App && App.toast) App.toast("⚠️ اكتب رداً مهنياً واضحاً (سطرين على الأقل) ليتم تقييمه وحفظه في ملف أعمالك.");
        return;
      }
      var hits = 0;
      tk.keywords.forEach(function (kw) {
        if (new RegExp(kw, "i").test(reply)) hits++;
      });
      var score = Math.min(100, Math.round((hits / tk.keywords.length) * 85) + (reply.length >= 90 ? 15 : 8));
      var firstSave = !this.state.tickets[tid];
      this.state.tickets[tid] = {
        reply: window.stripUnsafeTags ? window.stripUnsafeTags(reply) : reply,
        score: score,
        date: todayKey()
      };
      saveUni(this.state);
      if (firstSave) addUniXP(25, 15);
      if (window.App && App.toast) App.toast("💼 تم تقييم التذكرة (" + score + "%) وحفظها تلقائياً في ملف أعمالك!");
      this.renderTickets();
    },

    renderTickets: function () {
      var box = document.getElementById("content");
      if (!box) return;
      var tk = WORK_TICKETS.find(function (t) { return t.id === UniAcademy.activeTicketId; }) || WORK_TICKETS[0];
      var saved = this.state.tickets[tk.id];
      var solvedCount = Object.keys(this.state.tickets).length;

      box.innerHTML =
        '<div class="uni-shell">' +
          '<div class="uni-card uni-hero">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">' +
              '<div><h1 style="margin:0 0 4px;font-size:20px">🧪 المعمل العملي: محاكاة تذاكر العمل اليومية (10 تذاكر)</h1><p style="margin:0;font-size:13px;color:var(--muted)">تخيّل أنك في أول أسبوع كأخصائي GRC &amp; Security+ — اكتب ردّك المهني وتقيّمك المنصة وتحفظه تلقائياً في «ملف أعمالك».</p></div>' +
              '<div style="display:flex;gap:8px;align-items:center"><span class="uni-badge uni-badge-ok">المنجز: ' + solvedCount + ' / ' + WORK_TICKETS.length + '</span><button class="btn btn-sm" onclick="App.navigate(\'my-portfolio\')">💼 عرض ملف أعمالي</button></div>' +
            '</div>' +
          '</div>' +

          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">' +
            WORK_TICKETS.map(function (t) {
              var done = !!UniAcademy.state.tickets[t.id];
              var act = t.id === tk.id;
              return '<button class="btn btn-sm ' + (act ? "btn-primary" : "") + '" onclick="window.UniAcademy.selectTicket(\'' + t.id + '\')">' + (done ? "✅ " : "") + t.id + ': ' + esc(t.cat) + '</button>';
            }).join("") +
          '</div>' +

          '<div class="uni-card">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">' +
              '<strong style="font-size:16px">' + esc(tk.id + ' — ' + tk.subject) + '</strong>' +
              '<div><span class="uni-badge">' + esc(tk.cat) + '</span> <span class="uni-badge uni-badge-warn">الأولوية: ' + esc(tk.level) + '</span></div>' +
            '</div>' +
            '<div class="uni-mail">' +
              '<div style="font-size:12px;color:var(--muted);margin-bottom:6px"><strong>من:</strong> ' + esc(tk.from) + '</div>' +
              '<div>«' + esc(tk.body) + '»</div>' +
            '</div>' +
            '<label style="display:block;font-weight:700;font-size:13.5px;margin-bottom:6px">✍️ ردّك المهني كأخصائي GRC / Security+ (بالعربية أو الإنجليزية):</label>' +
            '<textarea id="uni-ticket-reply" class="uni-textarea" placeholder="اذكر: قرارك الواضح + المرجع النظامي (NCA / PDPL / SAP) + البديل الآمن أو خطة المعالجة...">' + esc(saved ? saved.reply : "") + '</textarea>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:10px">' +
              '<span style="font-size:12px;color:var(--muted)">يُحفظ ردّك المعتمد تلقائياً كعينة عمل داخل «ملف أعمالي».</span>' +
              '<button class="btn btn-primary" onclick="window.UniAcademy.evaluateTicket(\'' + tk.id + '\')">تقييم وحفظ في ملف أعمالي ✅</button>' +
            '</div>' +

            (saved
              ? '<div style="margin-top:14px;padding:14px;border-radius:12px;border:1px solid #10b981;background:rgba(16,185,129,0.07)">' +
                  '<div style="font-weight:800;color:#047857;margin-bottom:8px">📊 نتيجة التقييم: ' + saved.score + '% — محفوظة في ملف أعمالك ✓</div>' +
                  '<div style="font-size:13px;margin-bottom:8px"><strong>معايير الرد الاحترافي (Checklist):</strong><ul style="margin:6px 0;padding-right:18px;line-height:1.8">' +
                    tk.rubric.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join("") +
                  '</ul></div>' +
                  '<div style="font-size:13px;padding:10px 12px;border-radius:8px;background:var(--surface,#fff);border:1px solid var(--border);line-height:1.8"><strong>🌟 الرد النموذجي المرجعي:</strong><br/>' + esc(tk.model) + '</div>' +
                '</div>'
              : '') +
          '</div>' +
        '</div>';
    },

    // ===== MY PORTFOLIO (5 REAL DELIVERABLES + ONE-CLICK EXPORT) =====
    addRopaItem: function () {
      var a = (document.getElementById("pf-ropa-act").value || "").trim();
      var b = (document.getElementById("pf-ropa-basis").value || "").trim();
      var l = (document.getElementById("pf-ropa-loc").value || "").trim();
      if (!a) return;
      this.state.customRopa.push({
        act: window.stripUnsafeTags ? window.stripUnsafeTags(a) : a,
        basis: window.stripUnsafeTags ? window.stripUnsafeTags(b || "موافقة / عقد") : (b || "موافقة / عقد"),
        loc: window.stripUnsafeTags ? window.stripUnsafeTags(l || "داخل المملكة العربية السعودية") : (l || "داخل المملكة العربية السعودية"),
        ret: "حسب السياسة"
      });
      saveUni(this.state);
      if (window.App && App.toast) App.toast("✅ أُضيف نشاط المعالجة إلى سجل RoPA في ملف أعمالك.");
      this.renderPortfolio();
    },

    exportPortfolioDoc: function () {
      var st = (window.App && App.state) || {};
      var name = (st.studentName || "متدرب الأكاديمية").trim();
      var risks = Array.isArray(st.riskRegister) ? st.riskRegister : [];
      var passedL = LESSONS.filter(function (l) { return !!UniAcademy.state.passed[l.id]; }).length;
      var ticketRows = Object.keys(this.state.tickets).map(function (tid) {
        var tk = WORK_TICKETS.find(function (x) { return x.id === tid; });
        var sv = UniAcademy.state.tickets[tid];
        return '<tr><td><strong>' + esc(tid) + '</strong><br/>' + esc(tk ? tk.subject : "") + '</td><td>' + esc(sv.reply) + '</td><td>' + sv.score + '%</td></tr>';
      }).join("") || '<tr><td colspan="3">لم يتم حل تذاكر عمل بعد — أكمل تذاكر المعمل لتظهر هنا.</td></tr>';

      var riskRows = risks.map(function (r, idx) {
        return '<tr><td>RSK-0' + (idx + 1) + '</td><td>' + esc(r.asset || r.title || "") + '</td><td>' + esc(r.threat || "") + '</td><td>' + esc(r.owner || "GRC") + '</td></tr>';
      }).join("") || '<tr><td colspan="4">سجل المخاطر جاهز للتعبئة من مساحة عمل GRC.</td></tr>';

      var ropaRows = (this.state.customRopa || []).map(function (rp, idx) {
        return '<tr><td>ROPA-0' + (idx + 1) + '</td><td>' + esc(rp.act) + '</td><td>' + esc(rp.basis) + '</td><td>' + esc(rp.loc) + '</td></tr>';
      }).join("");

      var html = '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>GRC & Sec+ Portfolio - ' + esc(name) + '</title>' +
        '<style>body{font-family:Arial,sans-serif;max-width:900px;margin:24px auto;padding:24px;color:#0f172a;line-height:1.8}h1,h2{color:#1e3a8a}table{width:100%;border-collapse:collapse;margin:12px 0 22px}th,td{border:1px solid #cbd5e1;padding:9px;text-align:right;font-size:13px}th{background:#1e3a8a;color:#fff}.kpi{display:inline-block;padding:8px 14px;border:1px solid #cbd5e1;border-radius:8px;margin-left:8px;font-weight:700}</style></head><body>' +
        '<h1>💼 ملف الأعمال المهني — Security+ (SY0-701) &amp; Saudi GRC</h1>' +
        '<p><strong>الاسم:</strong> ' + esc(name) + ' | <strong>تاريخ التصدير:</strong> ' + todayKey() + '</p>' +
        '<div><span class="kpi">الدروس المجتازة (≥80%): ' + passedL + ' / 30</span><span class="kpi">تذاكر العمل المعتمدة: ' + Object.keys(this.state.tickets).length + ' / 10</span><span class="kpi">المخاطر المسجلة: ' + risks.length + '</span></div>' +
        '<h2>1. تذاكر العمل العملية والردود الاستشارية (GRC &amp; Sec+ Casework)</h2><table><tr><th>التذكرة</th><th>الرد المهني المعتمد</th><th>التقييم</th></tr>' + ticketRows + '</table>' +
        '<h2>2. سجل المخاطر المؤسسي (Risk Register)</h2><table><tr><th>الرمز</th><th>الأصل</th><th>التهديد</th><th>المالك</th></tr>' + riskRows + '</table>' +
        '<h2>3. سجل أنشطة معالجة البيانات الشخصية (SDAIA PDPL RoPA)</h2><table><tr><th>الرمز</th><th>نشاط المعالجة</th><th>المسوّغ النظامي</th><th>موقع التخزين</th></tr>' + ropaRows + '</table>' +
        '</body></html>';

      var blob = new Blob(["\uFEFF" + html], { type: "application/msword;charset=utf-8;" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "GRC_SecPlus_Portfolio_" + todayKey() + ".doc";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
      if (window.App && App.toast) App.toast("📥 تم تصدير ملف أعمالك الاحترافي (.doc) بنجاح!");
    },

    renderPortfolio: function () {
      var box = document.getElementById("content");
      if (!box) return;
      var st = (window.App && App.state) || {};
      var name = (st.studentName || "متدرب الأكاديمية").trim();
      var risks = Array.isArray(st.riskRegister) ? st.riskRegister : [];
      var passedL = LESSONS.filter(function (l) { return !!UniAcademy.state.passed[l.id]; }).length;
      var ticketIds = Object.keys(this.state.tickets);

      box.innerHTML =
        '<div class="uni-shell">' +
          '<div class="uni-card uni-hero">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">' +
              '<div>' +
                '<h1 style="margin:0 0 4px;font-size:21px">💼 ملف أعمالي (My GRC &amp; Security+ Portfolio)</h1>' +
                '<p style="margin:0;font-size:13px;color:var(--muted)">كل تمرين وتذكرة ومخاطرة تنجزها تُجمع هنا تلقائياً باسم <strong>' + esc(name) + '</strong> لتصديرها وعرضها في المقابلات.</p>' +
              '</div>' +
              '<button class="btn btn-primary" onclick="window.UniAcademy.exportPortfolioDoc()">📥 تصدير ملف الأعمال الكامل (Word)</button>' +
            '</div>' +
          '</div>' +

          '<div class="uni-grid-2">' +
            '<div class="uni-card">' +
              '<h3 style="margin-top:0">1. شهادة إنجاز المقرر الجامعي</h3>' +
              '<p style="font-size:13.5px">الدروس المجتازة ببوابة ≥ 80%: <strong>' + passedL + ' / 30</strong></p>' +
              '<div class="uni-prog-track"><div class="uni-prog-bar" style="width:' + Math.round((passedL / 30) * 100) + '%"></div></div>' +
              '<button class="btn btn-sm" style="margin-top:8px" onclick="App.navigate(\'uni-course\')">متابعة الدروس ←</button>' +
            '</div>' +
            '<div class="uni-card">' +
              '<h3 style="margin-top:0">2. تذاكر العمل المعتمدة (Casework)</h3>' +
              '<p style="font-size:13.5px">التذاكر المقيمة والمحفوظة: <strong>' + ticketIds.length + ' / 10</strong></p>' +
              (ticketIds.length
                ? '<ul style="font-size:12.5px;padding-right:18px;margin:6px 0">' + ticketIds.slice(0, 4).map(function (id) {
                    var tk = WORK_TICKETS.find(function (x) { return x.id === id; });
                    return '<li><strong>' + id + '</strong> (' + UniAcademy.state.tickets[id].score + '%): ' + esc(tk ? tk.subject : "") + '</li>';
                  }).join("") + '</ul>'
                : '<p style="font-size:12.5px;color:var(--muted)">ابدأ بحل أول تذكرة عمل لتظهر كدليل عملي هنا.</p>') +
              '<button class="btn btn-sm" onclick="App.navigate(\'work-tickets\')">فتح معمل التذاكر ←</button>' +
            '</div>' +
            '<div class="uni-card">' +
              '<h3 style="margin-top:0">3. سجل المخاطر وامتثال NCA</h3>' +
              '<p style="font-size:13.5px">المخاطر الموثّقة في سجلك: <strong>' + risks.length + '</strong> مخاطرة</p>' +
              '<p style="font-size:12.5px;color:var(--muted)">تُدمج تلقائياً مع ملف الأعمال عند التصدير من أداة مصفوفة المخاطر ومساحة عمل NCA.</p>' +
            '</div>' +
            '<div class="uni-card">' +
              '<h3 style="margin-top:0">4. سجل أنشطة المعالجة (SDAIA PDPL RoPA)</h3>' +
              '<ul style="font-size:12.5px;padding-right:18px;margin:6px 0 10px">' +
                (this.state.customRopa || []).map(function (r) {
                  return '<li><strong>' + esc(r.act) + '</strong> — ' + esc(r.basis) + ' (' + esc(r.loc) + ')</li>';
                }).join("") +
              '</ul>' +
              '<div style="display:grid;gap:6px">' +
                '<input id="pf-ropa-act" class="ai-input" placeholder="نشاط معالجة جديد (مثال: بوابة التوظيف)..." />' +
                '<div style="display:flex;gap:6px">' +
                  '<input id="pf-ropa-basis" class="ai-input" style="flex:1" placeholder="المسوّغ (موافقة/عقد)" />' +
                  '<input id="pf-ropa-loc" class="ai-input" style="flex:1" placeholder="الموقع (الرياض)" />' +
                '</div>' +
                '<button class="btn btn-sm btn-primary" onclick="window.UniAcademy.addRopaItem()">+ إضافة إلى سجل RoPA</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }
  };

  window.UniAcademy = UniAcademy;
  window.UNI_LESSONS = LESSONS;
})();
