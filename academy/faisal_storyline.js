(function () {
  if (window.__FAISAL_STORYLINE_V3__) return;
  window.__FAISAL_STORYLINE_V3__ = true;

  var oldCss = document.getElementById("faisal-storyline-css");
  if (oldCss) oldCss.remove();
  var st = document.createElement("style");
  st.id = "faisal-storyline-css";
  st.textContent = [
    ".sl-rtl-root { direction: rtl !important; text-align: right !important; }",
    ".sl-rtl-root .page-head { direction: rtl !important; text-align: right !important; }",
    ".sl-tabs-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; direction: rtl !important; }",
    ".sl-tabs-bar .tab-btn { margin: 0; font-size: 13px; padding: 8px 14px; }",
    ".sl-priority-card { border: 1px solid var(--border); border-right: 5px solid #059669 !important; background: var(--surface); border-radius: 12px; padding: 14px 16px; margin-bottom: 14px; direction: rtl !important; text-align: right !important; }",
    ".sl-prio-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 10px; margin-top: 10px; }",
    ".sl-prio-box { border: 1px solid var(--border); border-radius: 10px; padding: 11px 13px; font-size: 12.8px; line-height: 1.75; }",
    ".sl-prio-main { border-color: #2563eb; background: rgba(37,99,235,0.06); }",
    ".sl-prio-side { border-color: #059669; background: rgba(5,150,105,0.06); }",
    ".sl-daily-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; padding-top: 10px; border-top: 1px dashed var(--border); }",
    ".sl-check-pill { display: inline-flex; align-items: center; gap: 6px; padding: 6px 11px; border-radius: 999px; border: 1px solid var(--border); background: var(--bg, transparent); cursor: pointer; font-size: 12.2px; font-weight: 600; color: var(--text); }",
    ".sl-check-pill.checked { border-color: #059669; background: rgba(5,150,105,0.13); color: #059669; }",
    ".sl-act-card { border-right: 4px solid var(--accent) !important; border-left: 1px solid var(--border) !important; margin-bottom: 14px; direction: rtl !important; text-align: right !important; }",
    ".sl-mission { border: 1px solid var(--border); border-radius: 10px; padding: 14px; margin-top: 10px; background: var(--surface); direction: rtl !important; text-align: right !important; }",
    ".sl-mission.done { border-color: #059669; background: rgba(5,150,105,0.06); }",
    ".sl-m-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }",
    ".sl-deep { margin-top: 10px; font-size: 13.5px; line-height: 1.85; direction: rtl !important; text-align: right !important; }",
    ".sl-deep ul, .sl-deep ol { padding: 0 22px 0 0 !important; margin: 8px 0 12px !important; text-align: right !important; }",
    ".sl-deep li { margin-bottom: 7px; }",
    ".sl-deep code, .sl-rtl-root code { direction: ltr; unicode-bidi: isolate; display: inline-block; background: rgba(15,23,42,0.08); padding: 1px 6px; border-radius: 5px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; color: var(--accent); }",
    "[data-theme='dark'] .sl-deep code, [data-theme='dark'] .sl-rtl-root code { background: rgba(148,163,184,0.16); }",
    ".sl-en { direction: ltr; unicode-bidi: isolate; display: inline; font-weight: 600; }",
    ".sl-code { background: #0f172a; color: #e2e8f0; padding: 12px 14px; border-radius: 8px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; line-height: 1.65; overflow-x: auto; direction: ltr !important; text-align: left !important; margin: 10px 0; white-space: pre; unicode-bidi: embed; }",
    ".sl-grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 12px; }",
    ".sl-table-wrap { overflow-x: auto; direction: rtl; }",
    ".sl-table { width: 100%; border-collapse: collapse; font-size: 12.5px; text-align: right; }",
    ".sl-table th, .sl-table td { border: 1px solid var(--border); padding: 9px 11px; vertical-align: top; line-height: 1.65; }",
    ".sl-table th { background: rgba(37,99,235,0.08); font-weight: 700; }",
    ".sl-tag { display: inline-block; padding: 2px 9px; border-radius: 999px; font-size: 11px; font-weight: 700; background: rgba(37,99,235,0.12); color: var(--accent); margin-left: 4px; }",
    ".sl-tag-ar { background: rgba(5,150,105,0.14); color: #059669; }",
    ".sl-compare { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 12px; margin-top: 10px; }",
    ".sl-before { border: 1px solid #ef4444; background: rgba(239,68,68,0.05); border-radius: 10px; padding: 14px; }",
    ".sl-after { border: 1px solid #059669; background: rgba(5,150,105,0.06); border-radius: 10px; padding: 14px; }",
    ".sl-video-player { width: 100%; aspect-ratio: 16 / 9; border-radius: 10px; border: 1px solid var(--border); background: #020617; }",
    ".sl-vid-item { border: 1px solid var(--border); border-radius: 10px; padding: 11px 13px; cursor: pointer; background: var(--surface); transition: border-color 0.15s; }",
    ".sl-vid-item.active { border: 2px solid var(--accent); background: rgba(37,99,235,0.07); }"
  ].join("\n");
  document.head.appendChild(st);

  // ===== 15 VERIFIED VIDEOS (9 ARABIC + 6 ENGLISH SAP DEEP COURSES) =====
  var VIDEO_LIBRARY = [
    // --- ARABIC (9) ---
    {
      id: "CDoYoC6IU7g",
      lang: "ar",
      track: "Cisco CCNA",
      duration: "28 ساعة و39 دقيقة",
      level: "🇸🇦 عربي • دورة كاملة",
      channel: "Information Technology (م. وليد سعد الدين)",
      title: "CCNA 200-301 شرح كامل بالعربي من الصفر",
      why: "مرجع عربي شامل لبناء أساس شبكات سيسكو (Routing, Switching, VLANs, ACLs, Security) بفهم عميق قبل التطبيق بالإنجليزي."
    },
    {
      id: "6StyT3KLlmo",
      lang: "ar",
      track: "Cisco CCNA",
      duration: "7 ساعات و10 دقائق",
      level: "🇸🇦 عربي • مكثف + Packet Tracer",
      channel: "CodeZill Ali",
      title: "تعلم الشبكات ودورة CCNA 200-301 في فيديو واحد مع Packet Tracer",
      why: "مثالي للمراجعة السريعة والتطبيق العملي المباشر على برنامج Cisco Packet Tracer بالشرح العربي."
    },
    {
      id: "tHvoQz0qi78",
      lang: "ar",
      track: "Security+ SY0-701",
      duration: "8 دقائق (بداية السلسلة)",
      level: "🇸🇦 عربي • SY0-701",
      channel: "Ingenieur Abdulhaq",
      title: "1- CompTIA Security+ SY0-701: Security Controls (عربي)",
      why: "بداية سلسلة عربية منظمة ومحدثة لمنهج SY0-701 مع اختبارات قصيرة (Quizzes) بعد كل مفهوم."
    },
    {
      id: "8nHS9Ce67bA",
      lang: "ar",
      track: "Security+ SY0-701",
      duration: "28 دقيقة",
      level: "🇸🇦 عربي • محاضرة تأسيسية",
      channel: "Abdullah CYS",
      title: "شرح أساسيات الأمن السيبراني بالعربي — شهادة Security+ SY0-701 (المحاضرة 1)",
      why: "تشرح خريطة النطاقات الخمسة لاختبار SY0-701 ونسبة كل نطاق وكيفية التحضير للاختبار."
    },
    {
      id: "OmH0tLN8Enk",
      lang: "ar",
      track: "Security+ SY0-701",
      duration: "10 دقائق",
      level: "🇸🇦 عربي • مثلث CIA",
      channel: "IT Learning and Troubleshooting",
      title: "مقدمة شهادة CompTIA Security+ (SY0-701) ومثلث CIA والمخاطر",
      why: "شرح سلس للفرق بين Threat وVulnerability وRisk وAttack Vector بالعربي."
    },
    {
      id: "MB-T4gI1eLg",
      lang: "ar",
      track: "GRC & NCA",
      duration: "ساعتان و51 دقيقة",
      level: "🇸🇦 عربي • مرجع GRC",
      channel: "د. وائل بكر (Dr-Wael Bakr)",
      title: "دليل شرح الحوكمة والمخاطر والامتثال (GRC / OCEG Red Book) بالعربي",
      why: "يمنحك فهماً متكاملاً لمنظومة الـ GRC وإطار الحوكمة وإدارة المخاطر والتدقيق بالعربي."
    },
    {
      id: "EtChz1k8aw4",
      lang: "ar",
      track: "GRC & NCA",
      duration: "42 دقيقة",
      level: "🇸🇦 عربي • NCA ECC V2",
      channel: "iExperts",
      title: "دليل عملي لفهم وتطبيق ضوابط NCA ECC V2 ومواءمتها مع ISO 27001",
      why: "ويبينار عملي يشرح تحويل متطلبات الضوابط الأساسية السعودية إلى خطوات وأدلة امتثال فعلية."
    },
    {
      id: "chTyg9ExtOA",
      lang: "ar",
      track: "GRC & NCA",
      duration: "10 دقائق",
      level: "🇸🇦 عربي • ECC 2-2024",
      channel: "Ahmed Elhefny",
      title: "افهم ضوابط NCA ECC 2-2024 من السياسة إلى الدليل والتنفيذ",
      why: "يربط بين السياسة والإجراء والدليل مع مثال عملي لإغلاق حسابات الموظفين وتقييم الفجوات."
    },
    {
      id: "RYH0ce6-noA",
      lang: "ar",
      track: "SAP Intro",
      duration: "3 دقائق",
      level: "🇸🇦 عربي • مدخل SAP",
      channel: "SAP Finance Lab",
      title: "شرح SAP بالعربي — النظام اللي يشغّل كبرى الشركات",
      why: "مدخل عربي سريع لفكرة أنظمة ERP وSAP قبل الانتقال لكورسات SAP Security & GRC التطبيقية."
    },
    // --- ENGLISH SAP DEEP COURSES (6) ---
    {
      id: "YDWInqQ3cqU",
      lang: "en",
      track: "SAP GRC & Security",
      duration: "5 ساعات و24 دقيقة",
      level: "🇬🇧 SAP GRC الشامل (2025)",
      channel: "ZaranTech DotCom",
      title: "SAP GRC Access Control & Security Full Course (SU01, SU10, PFCG, SU24, SU25, ARA/ARM/EAM, ChaRM)",
      why: "أقوى كورس مجاني متكامل لمسارك؛ يشرح من داخل شاشة ساب الفعلية المستخدمين والأدوار، تعارضات SoD، Firefighter، وتعمية بيانات الاختبار (فعّل الترجمة CC للعربي)."
    },
    {
      id: "KghrS3wWYts",
      lang: "en",
      track: "SAP Fiori Security",
      duration: "ساعة و2 دقيقة",
      level: "🇬🇧 تخصص SAP Fiori",
      channel: "Xiting (شركة أمن ساب سويسرية)",
      title: "SAP Fiori Authorizations — What You Need To Know (Catalogs, Spaces/Pages, OData IWSG/IWSV)",
      why: "يشرح بدقة كيف تعمل صلاحيات شاشات Fiori والفرق بين صلاحية الواجهة (IWSG) وصلاحية البيانات بالخلفية (IWSV & PFCG)."
    },
    {
      id: "U24_Fx_VLyI",
      lang: "en",
      track: "SAP Security Hands-On",
      duration: "40 دقيقة",
      level: "🇬🇧 تطبيق عملي مباشر",
      channel: "SAP BASIS",
      title: "SAP User Management Hands-On (SU01, SU10, PFCG, SU53, SU22)",
      why: "تطبيق عملي مركّز يريك إدارة المستخدمين جماعياً وضبط الصلاحيات وتتبع الأخطاء عبر SU53."
    },
    {
      id: "cpnSFsVXf20",
      lang: "en",
      track: "SAP Security Hands-On",
      duration: "13 دقيقة",
      level: "🇬🇧 تطبيق بناء دور",
      channel: "All About SAP",
      title: "How to Create a Role in SAP | Roles and Authorizations (PFCG & SU53)",
      why: "أسرع مثال مرئي واضح لإنشاء دور جديد من الصفر في PFCG وتجربة منعه وتصحيحه عبر SU53."
    },
    {
      id: "Zh_ou_yUE3g",
      lang: "en",
      track: "SAP Utilities (IS-U)",
      duration: "5 دقائق",
      level: "🇬🇧 مدخل قطاع الطاقة",
      channel: "5 minutes everyday",
      title: "SAP IS-U Explained | From Meter to Money in Utilities (2025)",
      why: "مقدمة بصرية سريعة تربط العدادات والقراءات والفوترة وFI-CA في شركات الكهرباء والمياه."
    },
    {
      id: "Y7GgdNVVABI",
      lang: "en",
      track: "SAP Utilities (IS-U)",
      duration: "28 دقيقة",
      level: "🇬🇧 عمق قطاع الطاقة (2025)",
      channel: "GREENBYTE Technologies",
      title: "SAP IS-U Billing & Invoicing Full Course Overview | SAP Utilities",
      why: "يدخل في تفاصيل نظام الفوترة المخصص لشركات الطاقة والمرافق (Master Data, Metering, Billing Schema & FI-CA)."
    }
  ];

  // ===== 6 ACTS — 18 DEEP MISSIONS =====
  var STORY_ACTS = [
    {
      id: "act1",
      num: "ACT 01",
      title: "الأساس الشبكي الصلب — Cisco CCNA Security + Security+ Foundations",
      enTitle: "Network Defense Core — Cisco IOS, Segmentation & Security+ Domains 1-2",
      weeks: "الأسابيع 1–3",
      outcome: "تبني شبكة شركة طاقة معزولة عملياً بأوامر Cisco وتفهم ثغرات الشبكات والتشفير.",
      missions: [
        {
          id: "m1_1",
          title: "1.1 تشريح دفاعات Cisco IOS الحقيقية (VLANs, Port Security, ACLs, AAA)",
          time: "4 جلسات × 45 د",
          xp: 25,
          deepHtml: [
            "<p><strong>ليش تبدأ بسيسكو قبل ما تتعمق بالـ <span class='sl-en'>GRC</span>؟</strong> لأن مدقق الأمن أو محلل المخاطر اللي ما يفهم كيف يشتغل السويتش والراوتر وجدار الحماية يسهل خداعه وقت التدقيق. ركّز على هذه المفاهيم العملية:</p>",
            "<ul>",
            "<li><strong>عزل الشبكات (<span class='sl-en'>VLAN Segmentation &amp; 802.1Q</span>):</strong> فصل شبكة مركز الاتصال (<code>C4C Agents VLAN</code>) عن شبكة الخوادم (<code>SAP VLAN</code>) وعن شبكة الإدارة (<code>Management VLAN</code>) لمنع الحركة الجانبية.</li>",
            "<li><strong>تحصين الطبقة الثانية (<span class='sl-en'>Layer 2 Hardening</span>):</strong> تفعيل <code>Port Security</code> لمنع توصيل أجهزة غريبة بمنافذ المكتب، مع <code>DHCP Snooping</code> و<code>Dynamic ARP Inspection (DAI)</code> لمنع التنصت داخل الشبكة (<span class='sl-en'>MITM</span>).</li>",
            "<li><strong>الإدارة المركزية (<span class='sl-en'>AAA: TACACS+ vs RADIUS</span>):</strong> في بيئة سيسكو يُعد <code>TACACS+ (TCP 49)</code> المعيار الذهبي لإدارة الأجهزة لأنه يشفر الحزمة كاملة ويسجّل كل أمر كتبه المهندس (<code>Command Accounting</code>)، وهو دليل تدقيق أساسي في <code>NCA ECC 2-2</code>.</li>",
            "</ul>",
            "<div class='sl-code'>! Cisco Switch Port-Security Hardening (Call Center / Operations VLAN)\ninterface GigabitEthernet0/1\n switchport mode access\n switchport access vlan 20\n switchport port-security\n switchport port-security maximum 1\n switchport port-security mac-address sticky\n switchport port-security violation restrict\n spanning-tree portfast\n spanning-tree bpduguard enable</div>",
            "<p><strong>📌 الربط بـ Security+ وNCA:</strong> يغطي عملياً <code>SY0-701 Domain 3.2</code> (عزل الشبكات) وضابط <code>NCA ECC 2-5</code> (إدارة أمن الشبكات).</p>"
          ].join(""),
          studyStep: "افتح تبويب «🎥 قاعة الفيديوهات» وشاهد شرح CCNA وSecurity+ بالعربي + أنهِ أول درسين في «المنهج الدراسي (Domain 1)»."
        },
        {
          id: "m1_2",
          title: "1.2 مختبر Cisco Packet Tracer العملي: شبكة شركة طاقة مصغّرة",
          time: "3 جلسات × 45 د",
          xp: 25,
          deepHtml: [
            "<p><strong>تطبيق حقيقي على جهازك الماك (مجاني 100%):</strong> حمّل <code>Cisco Packet Tracer</code> من بوابة <code>Cisco Skills for All</code> وابنِ هذا السيناريو واحفظ ملفه (<code>.pkt</code>) في ملف أعمالك:</p>",
            "<ol>",
            "<li>أنشئ 3 شبكات معزولة: <code>VLAN 10 (Call Center / C4C)</code>، <code>VLAN 20 (SAP ERP)</code>، و<code>VLAN 99 (IT Management)</code>.</li>",
            "<li>طبّق قائمة تحكم <code>Extended ACL</code> تسمح لـ VLAN 10 بالوصول لخادم الويب على منفذ <code>HTTPS 443</code> فقط، وتمنع تماماً وصوله لمنفذ <code>SSH 22</code> أو <code>RDP 3389</code>.</li>",
            "<li>فعّل <code>SSHv2</code> فقط على الراوتر والسويتش وعطّل <code>Telnet</code> نهائياً (<code>transport input ssh</code>)، ووجّه السجلات لخادم <code>Syslog</code>.</li>",
            "</ol>",
            "<div class='sl-code'>! Extended ACL: Restrict Call Center VLAN to SAP HTTPS Only\nip access-list extended CALLCENTER-TO-SAP\n permit tcp 10.10.10.0 0.0.0.255 host 10.10.20.50 eq 443\n deny   tcp 10.10.10.0 0.0.0.255 10.10.20.0 0.0.0.255 eq 22\n deny   tcp 10.10.10.0 0.0.0.255 10.10.20.0 0.0.0.255 eq 3389\n deny   ip any 10.10.99.0 0.0.0.255 log\n permit ip any any</div>"
          ].join(""),
          studyStep: "نفّذ المختبر في Packet Tracer، التقط صوراً للأوامر، ثم طبّق مختبرات «PBQ Practical Labs» داخل المنصة."
        },
        {
          id: "m1_3",
          title: "1.3 إغلاق التهديدات والتشفير (Security+ Domain 2 + TLS/IPsec/PKI)",
          time: "4 جلسات × 45 د",
          xp: 25,
          deepHtml: [
            "<p>هنا تربط بين الهجمات الفعلية (<code>SQLi, XSS, CSRF, Kerberoasting, Ransomware</code>) وأدوات إيقافها (<code>WAF, EDR, TLS 1.3, IPsec VPN</code>).</p>",
            "<p><strong>💡 إجابة مقابلات قوية:</strong> لو سُئلت كيف تؤمّن الربط بين <code>SAP C4C</code> السحابي و<code>SAP IS-U</code> داخل الشركة؟ الجواب: عبر نفق <code>TLS 1.3</code> أو <code>IPsec</code> مع مصادقة متبادلة بالشهادات (<code>mTLS</code>) عبر <code>SAP Cloud Connector</code> و<code>WAF</code> وحصر عناوين <code>IP Allowlisting</code>.</p>"
          ].join(""),
          studyStep: "أنهِ دروس Domain 2 في «المنهج الدراسي» + حل 40 سؤالاً في «محاكي الاختبارات» وصفّر «بنك الأخطاء»."
        }
      ]
    },
    {
      id: "act2",
      num: "ACT 02",
      title: "الغوص العميق في SAP Security & Utilities GRC (ميزتك الأندر بالسوق)",
      enTitle: "Deep SAP Security, Fiori OData, C4C PDPL, IS-U/FI-CA & SAP GRC 12.0",
      weeks: "الأسابيع 4–7",
      outcome: "تنتقل من مستخدم شاشات إلى فاهم عميق لصلاحيات SAP ومعاملاتها وكيف تُدقّق وتُحمى.",
      missions: [
        {
          id: "m2_1",
          title: "2.1 تشريح محرك الصلاحيات في SAP (PFCG, SU01, SU24, SU25 & Audit Logs)",
          time: "4 جلسات × 45 د",
          xp: 25,
          deepHtml: [
            "<p><strong>كيف تعمل الصلاحية داخل SAP فعلياً:</strong></p>",
            "<ul>",
            "<li><strong>تسلسل الصلاحية:</strong> المستخدم في <code>SU01</code> يُربط بدور في <code>PFCG</code>، والدور يحتوي معاملات <code>S_TCODE</code> وكائنات تفويض (<code>Authorization Objects</code>) وقيم نشاط (<code>ACTVT</code>: 01 إنشاء، 02 تعديل، 03 عرض فقط).</li>",
            "<li><strong>تتبع الأخطاء:</strong> نستخدم <code>SU53</code> لعرض آخر فشل صلاحية و<code>STAUTHTRACE</code> لتتبع كل فحص صلاحية بالخلفية وتطبيق مبدأ أقل صلاحية (<code>Least Privilege</code>).</li>",
            "<li><strong>علامات الخطر للمدقق (Red Flags):</strong> منح <code>SAP_ALL</code> أو <code>SAP_NEW</code> أو <code>SE16N</code> تعديل أو <code>S_DEVELOP</code> لمستخدم في بيئة الإنتاج (<code>Production</code>).</li>",
            "<li><strong>أدلة التدقيق الخام:</strong> جداول <code>USR02</code> و<code>AGR_USERS</code> وسجل التدقيق الأمني <code>SM19 / SM20</code> وسجل تغييرات الجداول <code>SCU3</code>.</li>",
            "</ul>"
          ].join(""),
          studyStep: "شاهد أول ساعتين من كورس ZaranTech الكامل في تبويب «🎥 قاعة الفيديوهات» مع الترجمة CC + راجع جدول T-Codes."
        },
        {
          id: "m2_2",
          title: "2.2 تشريح أمان SAP Fiori وSAP C4C وFFMS في بيئة الطاقة",
          time: "4 جلسات × 45 د",
          xp: 25,
          deepHtml: [
            "<p>هذا عالمك اليومي لكن من <strong>زاوية المهندس والمدقق</strong>:</p>",
            "<ul>",
            "<li><strong>أمان <span class='sl-en'>SAP Fiori</span>:</strong> إخفاء الـ Tile لا يمنع الوصول! التحقق الفعلي يتم على 3 طبقات: <code>Catalogs / Spaces</code> + خدمة <code>OData (IWSG)</code> بالواجهة + خدمة <code>IWSV</code> وكائنات <code>PFCG</code> بالخادم الخلفي.</li>",
            "<li><strong>أمان <span class='sl-en'>SAP C4C</span> تحت <span class='sl-en'>PDPL</span>:</strong> تفعيل <code>Read Access Logging (SRALMANAGER)</code> لتسجيل من استعرض بيانات المشترك، ومنع <code>Export to Excel</code> في الأدوار، وتطبيق <code>Data Masking</code> و<code>DLP</code>.</li>",
            "<li><strong>أمان <span class='sl-en'>FFMS</span> للميدان:</strong> حصر التطبيق على أجهزة شركة مُدارة بـ <code>MDM</code> مع تشفير التخزين المؤقت <code>Offline Cache</code> والتحقق الجغرافي <code>GPS Geofencing</code>.</li>",
            "</ul>"
          ].join(""),
          studyStep: "شاهد محاضرة Xiting كاملة (ساعة) عن SAP Fiori داخل «🎥 قاعة الفيديوهات» + اقرأ المجلد 11 في المكتبة."
        },
        {
          id: "m2_3",
          title: "2.3 SAP IS-U / FI-CA + UDS ومنظومة SAP GRC 12.0 (ARA, ARM, EAM, BRM)",
          time: "4 جلسات × 45 د",
          xp: 25,
          deepHtml: [
            "<p><strong>فهم الفوترة والاحتيال في شركات الكهرباء (<span class='sl-en'>Meter-to-Cash</span>):</strong></p>",
            "<ul>",
            "<li><strong>معاملات وجداول الطاقة:</strong> إدخال قراءة العداد <code>EL28</code> (جدول <code>EABL</code>)، تشغيل الفوترة <code>EASIBI / EA00</code>، وترحيل حسابات العقود في <code>FI-CA</code> عبر <code>FPE1 / FP05</code> (جدول <code>DFKKOP</code>).</li>",
            "<li><strong>وحدات <span class='sl-en'>SAP GRC 12.0</span> الأربعة:</strong> <code>ARA</code> لكشف تعارضات <code>SoD</code> (مثل تعديل القراءة + اعتماد الفاتورة)، و<code>ARM</code> لأتمتة طلبات الصلاحيات بموافقات، و<code>EAM (Firefighter)</code> لصلاحيات الطوارئ المؤقتة والمسجّلة، و<code>BRM</code> لحوكمة الأدوار.</li>",
            "</ul>"
          ].join(""),
          studyStep: "شاهد فيديوهات SAP IS-U داخل «🎥 قاعة الفيديوهات» + حمّل مصفوفة Utilities SoD من قسم الطاقة."
        }
      ]
    },
    {
      id: "act3",
      num: "ACT 03",
      title: "حماية الشبكات الكهربائية والبنية الحرجة (Cisco OT + Purdue + SCADA/AMI)",
      enTitle: "Critical Grid Security — Cisco Industrial DMZ, OT Protocols & NCA OTCC/CSCC",
      weeks: "الأسابيع 8–10",
      outcome: "تفهم لغة مهندسي شبكات الطاقة والمحطات وتؤمّن OT وفق NIST 800-82 وNCA OTCC.",
      missions: [
        {
          id: "m3_1",
          title: "3.1 بناء حاجز Purdue Level 3.5 بمعدات Cisco OT & Industrial DMZ",
          time: "3 جلسات × 45 د",
          xp: 25,
          deepHtml: [
            "<ul>",
            "<li>عزل شبكة المكاتب (<code>Level 4 IT</code>) عن محطات الكهرباء (<code>Level 3/2 OT</code>) عبر منطقة عازلة <code>Level 3.5 Industrial DMZ</code> بجدران حماية مزدوجة (مثل <code>Cisco Firepower FTD</code>) أو صمام بيانات أحادي <code>Data Diode</code>.</li>",
            "<li>استخدام سويتشات صناعية مثل <code>Cisco IE-3300/3400</code> مع مراقبة سلبية <code>Cisco Cyber Vision</code> لاكتشاف أصول <code>PLC/RTU</code> بدون التأثير على القواطع.</li>",
            "</ul>"
          ].join(""),
          studyStep: "اقرأ «المجلد 12» في مكتبة المنصة + تصفّح الدليل الرسمي المجاني NIST SP 800-82 Rev.3."
        },
        {
          id: "m3_2",
          title: "3.2 تشريح بروتوكولات التحكم الصناعي (Modbus, DNP3, IEC 61850, IEC-104)",
          time: "3 جلسات × 45 د",
          xp: 25,
          deepHtml: [
            "<ul>",
            "<li><code>Modbus TCP (Port 502)</code>: يعمل بنص واضح بدون مصادقة — خطير جداً لو انكشف لشبكة المكاتب.</li>",
            "<li><code>DNP3 (Port 20000)</code> و<code>IEC-104 (Port 2404)</code>: ربط مراكز التحكم <code>SCADA</code> بالمحطات الفرعية.</li>",
            "<li><code>IEC 61850 (MMS 102 / GOOSE L2)</code>: أوامر حماية رقمية فائقة السرعة (أقل من 4 مللي ثانية) تتطلب ضوابط تعويضية صارمة وعزلاً فيزيائياً بدلاً من الفحص العدواني.</li>",
            "</ul>"
          ].join(""),
          studyStep: "أكمل دورتي CISA ICS المجانيتين (100W و210W) من تبويب المصادر + حل الحالات 6–12 في مختبر تدقيق الطاقة."
        },
        {
          id: "m3_3",
          title: "3.3 أمن العدادات الذكية (AMI/HES/MDM) وخرائط GIS/OMS تحت NCA CSCC",
          time: "3 جلسات × 45 د",
          xp: 25,
          deepHtml: [
            "<ul>",
            "<li>حماية أوامر الفصل عن بُعد (<code>Remote Disconnect</code>) في <code>AMI HES</code> عبر مفاتيح <code>PKI</code> داخل <code>HSM</code> مع موافقة ثنائية ومعدل أقصى <code>Rate Limiting</code> لمنع الإظلام الجماعي.</li>",
            "<li>حماية خرائط الشبكة <code>GIS/OMS</code> المصنّفة عالية السرية تحت <code>NCA CSCC &amp; NDMO</code> بـ <code>DLP</code> و<code>Watermarking</code>.</li>",
            "</ul>"
          ].join(""),
          studyStep: "حمّل قالب «Purdue IT/OT Asset Inventory» من قسم الطاقة وارسم المعمارية الكاملة من ذاكرتك."
        }
      ]
    },
    {
      id: "act4",
      num: "ACT 04",
      title: "التدقيق السعودي الفعلي — NCA (ECC / OTCC / CSCC / CCC) + SDAIA PDPL",
      enTitle: "Hands-On Saudi Auditing — Evidence Collection, Gap Analysis & PDPL Compliance",
      weeks: "الأسابيع 11–13",
      outcome: "تتقن عمل أخصائي الـ GRC اليومي: جمع الأدلة، كتابة تقارير الفجوات، وإدارة المخاطر.",
      missions: [
        {
          id: "m4_1",
          title: "4.1 فن استخراج أدلة التدقيق (Audit Evidence) من فرق سيسكو وساب",
          time: "4 جلسات × 45 د",
          xp: 25,
          deepHtml: [
            "<ul>",
            "<li>لضابط <code>NCA ECC 2-2</code>: اطلب استخراج <code>USR02</code> و<code>AGR_USERS</code> من SAP وطابقها مع قائمة المستقيلين من الموارد البشرية.</li>",
            "<li>لضابط <code>NCA ECC 2-5</code>: اطلب مخرجات <code>show running-config</code> للـ ACLs وAAA وSSHv2 من سيسكو.</li>",
            "<li>لضابط <code>NCA OTCC</code>: اطلب تذاكر الوصول المؤقت <code>JIT</code> وتسجيلات <code>PAM</code> لجلسات الموردين.</li>",
            "</ul>"
          ].join(""),
          studyStep: "شاهد فيديوهات NCA ECC وGRC بالعربي في «🎥 قاعة الفيديوهات» + طبّق فحص الأدلة في «المعسكر التنفيذي»."
        },
        {
          id: "m4_2",
          title: "4.2 تطبيق SDAIA PDPL عملياً على بيئة المشتركين وSAP C4C",
          time: "3 جلسات × 45 د",
          xp: 25,
          deepHtml: "<p>طبّق الركائز الأربع لنظام حماية البيانات الشخصية: بناء سجل المعالجة <code>RoPA</code>، تقييم الأثر <code>DPIA</code>، حقوق أصحاب البيانات، والإبلاغ لـ <code>SDAIA</code> خلال 72 ساعة عند تسريب جسيم.</p>",
          studyStep: "أنهِ دروس Domain 5 في «المنهج الدراسي» + استخدم «مولّد السياسات» لبناء سياسة PDPL وIAM."
        },
        {
          id: "m4_3",
          title: "4.3 إنهاء Domain 4 (SIEM/SOC) + كتابة ملاحظة تدقيق تنفيذية بمعيار Big 4",
          time: "4 جلسات × 45 د",
          xp: 25,
          deepHtml: [
            "<p>صيغة ملاحظة التدقيق العالمية المعتمدة في مكاتب الاستشارات وتقارير <code>NCA</code>:</p>",
            "<div class='sl-code'>1. Criteria   : NCA ECC 2-2-3 / SDAIA PDPL Art. 19\n2. Condition  : 14 call-center C4C accounts retain bulk CSV export rights without DLP.\n3. Cause      : Missing quarterly User Access Review (UAR) and overly broad role template.\n4. Consequence: High risk of subscriber PII exfiltration and regulatory penalties.\n5. Action Plan: Revoke bulk export in C4C RBAC within 15 days + enforce DLP + quarterly UAR.</div>"
          ].join(""),
          studyStep: "أنهِ دروس Domain 4 لتصل إلى 13/13 درساً (100%) + حمّل قالب «NCA OTCC & CSCC Audit Checklist»."
        }
      ]
    },
    {
      id: "act5",
      num: "ACT 05",
      title: "عكس الخبرة إيجابياً وبناء ملف أعمال يخطف المقابلات (Portfolio & Positioning)",
      enTitle: "Career Engineering — Turning 3 Years of Energy Ops into a GRC/Security Powerhouse",
      weeks: "الأسابيع 14–15",
      outcome: "تحوّل سيرتك ولينكدإن وملف أعمالك إلى مرشح GRC وأمن أنظمة طاقة نادر.",
      missions: [
        {
          id: "m5_1",
          title: "5.1 إعادة صياغة خبرتك الـ 3 سنوات بذكاء وصدق مهني 100%",
          time: "2 جلسة × 45 د",
          xp: 25,
          deepHtml: "<p>اعرض خبرتك بعدسة العمليات المؤسسية وحماية البيانات: 3 سنوات تعامل يومي مع <code>SAP Fiori</code> و<code>SAP C4C</code> و<code>FFMS</code> و<code>UDS</code> في بيئة قطاع طاقة حساس مع التحقق من الهويات وسرية البيانات. انسخ الصياغات الجاهزة من تبويب <strong>«🎯 عكس الخبرة وسيرتك»</strong>.</p>",
          studyStep: "حدّث سيرتك (ATS) وملف LinkedIn بالصياغات الجاهزة هنا."
        },
        {
          id: "m5_2",
          title: "5.2 بناء 3 مشاريع عملية على GitHub (ببيانات افتراضية تعليمية 100%)",
          time: "4 جلسات × 45 د",
          xp: 25,
          deepHtml: [
            "<ol>",
            "<li><strong>مشروع 1:</strong> مختبر <code>Cisco Packet Tracer</code> لشبكة شركة طاقة معزولة مع أوامر <code>ACL/AAA/Purdue DMZ</code>.</li>",
            "<li><strong>مشروع 2:</strong> حزمة تدقيق <code>SAP GRC SoD &amp; PDPL</code> لقطاع الطاقة (مصفوفة تعارضات + سجل <code>RoPA</code>).</li>",
            "<li><strong>مشروع 3:</strong> تقرير فجوات <code>NCA ECC &amp; OTCC</code> مع خطة معالجة <code>CAP</code>.</li>",
            "</ol>",
            "<div class='trap-box'><strong>⚠️ تنبيه نظامي حاسم:</strong> استخدم بيانات افتراضية تعليمية 100% (مثل شركة خيالية <code>Apex Power</code>) ويُمنع رفع أي لقطة أو ملف داخلي من عملك الفعلي.</div>"
          ].join(""),
          studyStep: "ارفع المشاريع الـ 3 على حسابك في GitHub وضع روابطها في سيرتك."
        },
        {
          id: "m5_3",
          title: "5.3 إتقان المقابلات التقنية بالإنجليزي المهني (منهجية STAR)",
          time: "3 جلسات × 45 د",
          xp: 25,
          deepHtml: "<p>تدرّب بصوت عالٍ على الإجابة بمنهجية <code>STAR</code> واربط إجاباتك بأمثلة عملية من <code>Cisco</code> و<code>SAP</code> و<code>NCA</code> و<code>PDPL</code>.</p>",
          studyStep: "تدرّب على 5 أسئلة يومياً من قسم «مقابلات GRC السعودية (35 سؤال)»."
        }
      ]
    },
    {
      id: "act6",
      num: "ACT 06",
      title: "المعركة الأخيرة — اجتياز Security+ SY0-701 والانطلاق لوظيفة GRC",
      enTitle: "Boss Fight — Pass SY0-701, Claim HADAF Support & Land Your Target Role",
      weeks: "الأسابيع 16–18",
      outcome: "شهادة CompTIA Security+ بيدك، بورتفوليو SAP/Cisco/NCA جاهز، وتقديم واثق.",
      missions: [
        {
          id: "m6_1",
          title: "6.1 اختبارات المحاكاة الحاسمة (3 مرات متتالية فوق 85%)",
          time: "6 جلسات × 60 د",
          xp: 25,
          deepHtml: "<p>احجز الاختبار الرسمي فقط بعد تحقيق <strong>85%+ في 3 اختبارات كاملة متتالية</strong> (90 سؤالاً خلال 90 دقيقة) وتصفير بنك الأخطاء.</p>",
          studyStep: "شغّل محاكي الاختبارات بوضع الاختبار الكامل وراجع جميع المصطلحات الـ 155."
        },
        {
          id: "m6_2",
          title: "6.2 اجتياز الاختبار الرسمي وطلب استرداد الرسوم عبر برنامج دعم الشهادات (هدف)",
          time: "أسبوع الاختبار",
          xp: 25,
          deepHtml: "<p>احجز عبر <code>Pearson VUE</code> وبعد النجاح ارفع الشهادة والفاتورة عبر منصة <strong>هدف (دعم الشهادات المهنية)</strong> بعد التحقق من تحديث شروط الدعم وقت التقديم.</p>",
          studyStep: "طابق اسمك الإنجليزي في حساب CompTIA مع الهوية وجواز السفر."
        },
        {
          id: "m6_3",
          title: "6.3 حملة التقديم الذكية المستهدفة في الرياض",
          time: "مستمر",
          xp: 25,
          deepHtml: "<p>استهدف: <strong>Big 4</strong> (PwC, EY, Deloitte, KPMG) في فرق <code>Cyber Risk &amp; SAP GRC</code>، وشركات الأمن الوطنية (<strong>SITE، سرار، علم، تحكم، سايبراني</strong>)، وقطاع الطاقة والمياه والبنوك — ووقتها تبدأ الألمانية تبرز معك تدريجياً كورقة جوكر إضافية مع الشركات الألمانية في الطاقة وSAP.</p>",
          studyStep: "أضف الشهادة والمشاريع الـ 3 على LinkedIn وتواصل مباشرة مع مدراء الـ GRC."
        }
      ]
    }
  ];

  var SAP_DEEP_ROWS = [
    ["PFCG", "Role Maintenance", "إنشاء وتعديل الأدوار وربط المعاملات بكائنات التفويض", "فحص عدم وجود قيم Wildcard (*) خطرة في الإنتاج وفصل أدوار العرض عن التعديل."],
    ["SU01 / SU10", "User Maintenance (Single & Mass)", "إدارة حسابات المستخدمين، القفل، وتعيين الأدوار ونوع الحساب (Dialog/System)", "تعطيل حسابات المستقيلين فوراً (NCA ECC 2-2) ومنع استخدام Service/Dialog لحسابات RFC."],
    ["SU53 / STAUTHTRACE", "Auth Check & Trace", "تحليل سبب فشل الصلاحية وتتبع كل كائن تفويض يُفحص بالخلفية", "أداة ذهبية لتطبيق مبدأ أقل صلاحية (Least Privilege) بدل منح صلاحيات واسعة."],
    ["SU24 / SU25", "Auth Proposals & Upgrade Sync", "ربط المعاملات بكائنات التفويض المقترحة ومزامنة التحديثات عند الترقية لـ S/4HANA", "يضمن نظافة الأدوار ودقة فحص تعارضات SoD عند أي ترقية."],
    ["SM19 / SM20 / RSAU_CONFIG", "Security Audit Log", "تفعيل وقراءة سجل التدقيق الأمني في SAP (تسجيل دخول، فشل، تغييرات)", "إلزام تفعيله وربطه لحظياً بـ SIEM والاحتفاظ به 12 شهراً حسب NCA ECC."],
    ["SCU3", "Table Change Logs", "تتبع كل تعديل تم على الجداول الحساسة (من عدّل، متى، والقيمة القديمة)", "كشف أي تلاعب غير مصرح به في إعدادات الفوترة أو التعرفة أو الحسابات."],
    ["SE16N / SM30", "Table Display / Maintain", "عرض أو تعديل جداول قاعدة بيانات SAP مباشرة", "خطر حرج في الإنتاج! يُمنع منح صلاحية تعديل SE16N (&SAP_EDIT) لأي مستخدم عادي."],
    ["SM59 / STMS", "RFC Destinations & Transports", "إدارة الاتصالات بين خوادم SAP ونقل التغييرات عبر Dev -> QA -> Prod", "التحقق من استخدام System Users للـ RFC ومنع التعديل المباشر في الإنتاج (ChaRM)."],
    ["/IWFND/MAINT_SERVICE", "SAP Gateway / Fiori OData", "تفعيل وإدارة خدمات OData (IWSG/IWSV) التي تشغّل تطبيقات SAP Fiori", "التأكد من إيقاف الخدمات غير المستخدمة وفحص كائن S_SERVICE بجانب PFCG."],
    ["SRALMANAGER", "Read Access Logging (RAL)", "تسجيل من قام «بمجرد استعراض» بيانات شخصية حساسة (هوية/جوال)", "مطلب جوهري لإثبات الامتثال لنظام SDAIA PDPL ومراقبة تطفل الموظفين."],
    ["GRAC_EAM / NWBC", "SAP GRC Firefighter (EAM)", "إدارة صلاحيات الطوارئ المؤقتة ومراجعة سجلاتها عبر GRC 12.0", "إثبات وجود موافقة مسبقة ومراجعة مستقلة من Controller لكل جلسة طوارئ."],
    ["EL28 / Table EABL", "SAP IS-U Meter Reading", "إدخال وتعديل قراءات العدادات وتخزينها في جدول EABL", "تعارض SoD حرج إذا جُمعت مع صلاحية إصدار/اعتماد الفاتورة (EASIBI)."],
    ["EASIBI / EA00", "SAP IS-U Billing & Invoicing", "تشغيل محرك الفوترة وإصدار فواتير المشتركين", "فحص فصل المهام ومقارنة القيم الشاذة قبل الترحيل المالي."],
    ["FPE1 / FP05 / Table DFKKOP", "SAP FI-CA Postings & Payments", "الترحيل المالي والدفعات والاسترداد وإلغاء المديونية (Write-off)", "أعلى نقطة خطر احتيال مالي؛ يجب منع الجمع بين Write-Off وصرف الاسترداد."],
    ["USR02 / AGR_USERS / AGR_1251", "Core Security Audit Tables", "جداول المستخدمين، تعيين الأدوار، وتفاصيل كائنات التفويض", "الأدلة الخام التي يطلبها مدقق الـ Big 4 والـ NCA عند تدقيق SAP."]
  ];

  var CISCO_OT_ROWS = [
    ["switchport port-security", "Cisco L2 Switch", "تقييد عدد عناوين MAC على المنفذ ومنع توصيل أجهزة غريبة", "Security+ D3.2 • NCA ECC 2-5"],
    ["ip dhcp snooping / ip arp inspection", "Cisco L2 Switch", "منع سيرفرات DHCP الوهمية وهجمات ARP Spoofing داخل LAN", "Security+ D2.4 & D3.2"],
    ["ip access-list extended", "Cisco Router / L3", "فلترة دقيقة للترافيك حسب IP المصدر والوجهة ورقم المنفذ (مثل 443 فقط)", "Security+ D3.2 • Segmentation"],
    ["aaa new-model + tacacs server", "Cisco IOS / ISE", "مصادقة وتفويض وتسجيل كل أمر يكتبه مهندس الشبكة مركزياً (TCP 49)", "Security+ D4.6 • NCA ECC 2-2"],
    ["ip ssh version 2 + transport input ssh", "Cisco VTY Lines", "إغلاق Telnet غير المشفر وإجبار الإدارة المشفرة عبر SSHv2 فقط", "Security+ D4.1 • Hardening"],
    ["logging host <SIEM-IP> + snmp-server v3 priv", "Cisco Monitoring", "إرسال السجلات لـ SIEM وتأمين مراقبة SNMPv3 بالتشفير AES والمصادقة", "Security+ D4.4 • NCA ECC 2-10"],
    ["crypto ikev2 / ipsec profile", "Cisco ASA / FTD", "بناء أنفاق VPN مشفرة (Site-to-Site) بين الفروع والمقر الرئيسي أو السحابة", "Security+ D1.4 & D3.2"],
    ["Cisco ISE (802.1X / MAB)", "NAC Platform", "التحقق من هوية وسلامة كل جهاز قبل منحه دخول الشبكة (Zero Trust)", "Security+ D1.2 & D3.2"],
    ["Cisco Firepower (FTD) + Level 3.5 DMZ", "Perimeter / IT-OT", "عزل شبكة المكاتب (IT) عن شبكة المحطات (OT) وفحص الحزم IPS", "NCA OTCC 2-1 • Purdue Model"],
    ["Cisco IE-3x00 + Cyber Vision", "Industrial OT", "سويتشات صناعية مع مراقبة سلبية لاكتشاف أجهزة PLC/RTU والتهديدات", "NCA OTCC 2-7 • Passive OT IDS"],
    ["Modbus TCP (Port 502)", "OT Grid Protocol", "بروتوكول تحكم صناعي بلا تشفير أو مصادقة — خطير جداً إذا انكشف للـ IT", "NCA OTCC • Deep Packet Inspection"],
    ["DNP3 (20000) / IEC-104 (2404)", "SCADA Telemetry", "الربط بين مراكز التحكم والمحطات الفرعية (RTUs) لنقل القياسات والأوامر", "NCA OTCC & CSCC • Encrypted Tunnel"],
    ["IEC 61850 (MMS 102 / GOOSE L2)", "Digital Substation", "أتمتة المحطات الحديثة بأوامر حماية فائقة السرعة (<4ms) تتطلب عزلاً صارماً", "NIST SP 800-82 • Safety First"]
  ];

  var DEEP_RESOURCES = [
    {
      cat: "SAP Security, GRC & Utilities (البوابة الرسمية والكتب المرجعية)",
      items: [
        { type: "بوابة رسمية مجانية", title: "SAP Learning — Security, Authorizations, Fiori & S/4HANA", by: "SAP Official", url: "https://learning.sap.com", why: "مسارات رسمية مجانية من شركة SAP نفسها مع اختبارات فهم ومفاهيم معمارية دقيقة لـ Fiori وBTP وSecurity." },
        { type: "كتاب مرجعي دسم", title: "Authorizations in SAP S/4HANA and SAP Fiori", by: "SAP PRESS", url: "https://www.sap-press.com", why: "المرجع رقم 1 عالمياً لفهم PFCG وOData وFiori Catalogs/Spaces وكائنات التفويض بعمق عملي." },
        { type: "كتاب مرجعي دسم", title: "SAP GRC Access Control (ARA, ARM, EAM, BRM)", by: "SAP PRESS", url: "https://www.sap-press.com", why: "يشرح بناء قواعد تعارض الصلاحيات (SoD) وتشغيل Firefighter ومراجعة التدقيق." }
      ]
    },
    {
      cat: "Cisco Networking, CCNA & Industrial OT (تعلم سيسكو عملياً)",
      items: [
        { type: "مختبرات رسمية مجانية", title: "Cisco Skills for All (Networking Basics + Network Defense + Packet Tracer)", by: "Cisco Networking Academy", url: "https://skillsforall.com", why: "دورات رسمية مجانية من سيسكو بشهادات إتمام رقمية + تحميل مجاني لبرنامج Cisco Packet Tracer للمختبرات." },
        { type: "أفضل سلسلة يوتيوب", title: "Jeremy's IT Lab — Complete Free CCNA 200-301 Course + Labs", by: "Jeremy's IT Lab (YouTube)", url: "https://www.youtube.com/@JeremysITLab", why: "أشهر وأدسم سلسلة مجانية لتعلم سيسكو من الصفر إلى الاحتراف مع مختبرات Packet Tracer." },
        { type: "كتاب مرجعي دسم", title: "CCNA 200-301 Official Cert Guide (Vol 1 & 2)", by: "Wendell Odom (Cisco Press)", url: "https://www.ciscopress.com", why: "الكتاب المعتمد عالمياً لفهم الشبكات وأمنها بعمق حقيقي يدعم Security+ وOT." }
      ]
    },
    {
      cat: "الطاقة والبنية التحتية الحرجة (SCADA / OT / Smart Grid) وSecurity+",
      items: [
        { type: "دليل رسمي مجاني (PDF)", title: "NIST SP 800-82 Rev. 3 — Guide to Operational Technology (OT) Security", by: "NIST Official", url: "https://csrc.nist.gov/pubs/sp/800/82/r3/final", why: "المرجع العالمي المجاني الأشمل لأمن المحطات والشبكات الكهربائية ونموذج Purdue وتأمين SCADA." },
        { type: "دورات حكومية مجانية", title: "CISA ICS Cybersecurity Training (Courses 100W & 210W)", by: "CISA Official", url: "https://www.cisa.gov/resources-tools/programs/ics-training-available-through-cisa", why: "دورات مجانية تماماً ومعتمدة دولياً متخصصة في أمن الأنظمة الصناعية وقطاع الطاقة." },
        { type: "دورة يوتيوب كاملة مجانية", title: "Professor Messer — CompTIA Security+ SY0-701 Full Course", by: "Professor Messer", url: "https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/", why: "تغطية كاملة ومجانية لكل أهداف اختبار SY0-701 بدقة ووضوح إنجليزي ممتاز." },
        { type: "أدلة سعودية رسمية", title: "الهيئة الوطنية للأمن السيبراني (NCA) وسدايا (SDAIA PDPL)", by: "NCA & SDAIA", url: "https://nca.gov.sa/", why: "تحميل وثائق ECC وOTCC وCSCC وCCC وPDPL الأصلية بالعربي والإنجليزي." }
      ]
    }
  ];

  var DAILY_FOCUS_ITEMS = [
    ["en_tech", "10 د إنجليزي تقني ومصطلحات (Flashcards / ترجمة فيديو)"],
    ["core_sec", "35 د أساسي: Security+ / SAP / Cisco / NCA"],
    ["de_side", "10 د ألمانية خفيفة (استثمار جانبي بعد إنجاز الأساس)"]
  ];

  var FaisalStoryline = {
    tab: "story",
    activeAct: "all",
    cheatFilter: "",
    vidFilter: "all",
    activeVid: VIDEO_LIBRARY[0].id,

    todayKey: function () {
      return (window.localDateKey ? window.localDateKey() : new Date().toLocaleDateString("en-CA"));
    },

    ensureState: function () {
      if (!window.App || !App.state) return;
      if (!App.state.storylineDone) App.state.storylineDone = {};
      if (!App.state.priorityDaily || App.state.priorityDaily.date !== this.todayKey()) {
        App.state.priorityDaily = { date: this.todayKey(), done: {} };
      }
    },

    toggleDailyFocus: function (key) {
      this.ensureState();
      var d = App.state.priorityDaily.done;
      if (d[key]) {
        delete d[key];
      } else {
        d[key] = true;
        if (window.App) {
          App.addXP(10);
          App.toast("🧭 ممتاز! ثبّت أولوية اليوم (+10 XP)");
        }
      }
      if (window.App) App.save();
      if (window.App && App.view === "faisal-storyline") this.render();
    },

    buildCompassHtml: function (compact) {
      this.ensureState();
      var doneMap = (window.App && App.state && App.state.priorityDaily && App.state.priorityDaily.done) || {};
      var doneCount = DAILY_FOCUS_ITEMS.filter(function (x) { return !!doneMap[x[0]]; }).length;

      var dailyPills = DAILY_FOCUS_ITEMS.map(function (it) {
        var on = !!doneMap[it[0]];
        return '<button type="button" class="sl-check-pill ' + (on ? "checked" : "") + '" onclick="window.FaisalStoryline.toggleDailyFocus(\'' + it[0] + '\')">' +
          (on ? "✅" : "⬜") + " " + it[1] + '</button>';
      }).join("");

      if (compact) {
        return '<div id="faisal-priority-strip" class="sl-priority-card no-i18n" dir="rtl">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">' +
            '<strong>🧭 بوصلة الأولويات لسوق الرياض (إنجليزي تقني + Security+ + SAP/Cisco/NCA أولاً • الألمانية استثمار جانبي)</strong>' +
            '<div style="display:flex;gap:6px;align-items:center">' +
              '<span class="badge badge-green">تركيز اليوم: ' + doneCount + '/3</span>' +
              '<button class="btn btn-primary btn-sm" onclick="App.navigate(\'faisal-storyline\')">🎬 افتح FAISAL STORYLINE</button>' +
            '</div>' +
          '</div>' +
          '<div class="sl-daily-row">' + dailyPills + '</div>' +
        '</div>';
      }

      return '<div class="sl-priority-card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">' +
          '<div>' +
            '<strong style="font-size:15px">🧭 بوصلة الأولويات الصريحة — أسرع عائد مهني ومادي في سوق الرياض</strong>' +
            '<div style="font-size:12.5px;color:var(--muted);margin-top:2px">السعودية للطاقة • Big 4 • SITE • سرار • البنوك: <strong>الألمانية لا تُعوّض ضعف الإنجليزي التقني أو غياب الشهادة المهنية</strong>.</div>' +
          '</div>' +
          '<span class="badge badge-green">إنجاز اليوم: ' + doneCount + ' / 3</span>' +
        '</div>' +
        '<div class="sl-prio-grid">' +
          '<div class="sl-prio-box sl-prio-main">' +
            '<div style="font-weight:700;color:#2563eb;margin-bottom:4px">1️⃣ الأولوية القصوى الآن (85% من جهدك)</div>' +
            'رفع <strong>الإنجليزي التقني</strong> + إنهاء <strong>CompTIA Security+ (SY0-701)</strong> + إتقان <strong>SAP / Cisco / NCA</strong>؛ لأن الاختبار والأنظمة والمقابلات في الرياض كلها بالإنجليزي، وهذه التذكرة الفعلية للوظيفة.' +
          '</div>' +
          '<div class="sl-prio-box sl-prio-side">' +
            '<div style="font-weight:700;color:#059669;margin-bottom:4px">2️⃣ الاستثمار الجانبي — ورقة الجوكر (15% بدون ضغط)</div>' +
            'استمر في <strong>اللغة الألمانية للمبتدئين</strong> بوتيرة خفيفة وممتعة بلا استعجال للمستويات المتقدمة؛ لتكبر معك بالتوازي وتصير ميزة نادرة لاحقاً مع الشركات الألمانية في الطاقة وSAP (مثل <strong>SAP وSiemens Energy وTÜV</strong>).' +
          '</div>' +
        '</div>' +
        '<div class="sl-daily-row">' + dailyPills + '</div>' +
      '</div>';
    },

    getStats: function () {
      this.ensureState();
      var doneMap = (window.App && App.state && App.state.storylineDone) || {};
      var total = 0, completed = 0;
      STORY_ACTS.forEach(function (a) {
        a.missions.forEach(function (m) {
          total++;
          if (doneMap[m.id]) completed++;
        });
      });
      var pct = total ? Math.round((completed / total) * 100) : 0;
      var rank = "Act 1 — Network Cadet";
      if (pct >= 100) rank = "Saudi Energy GRC & Sec+ Pro";
      else if (pct >= 75) rank = "Act 5 — Interview Ready";
      else if (pct >= 55) rank = "Act 4 — NCA & PDPL Auditor";
      else if (pct >= 35) rank = "Act 3 — IT/OT Grid Defender";
      else if (pct >= 15) rank = "Act 2 — SAP Security Explorer";
      return { total: total, completed: completed, pct: pct, rank: rank };
    },

    toggleMission: function (mid, xp) {
      this.ensureState();
      var map = App.state.storylineDone;
      if (map[mid]) {
        delete map[mid];
        App.toast("تم إلغاء تحديد المهمة.");
      } else {
        map[mid] = this.todayKey();
        App.addXP(xp || 25);
        App.toast("🎬 بطل يا فيصل! أنجزت مهمة في FAISAL STORYLINE (+" + (xp || 25) + " XP)");
      }
      App.save();
      this.render();
    },

    copyText: function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      navigator.clipboard.writeText(el.innerText).then(function () {
        if (window.App) App.toast("✅ تم نسخ النص الجاهز للسيرة/المقابلة!");
      });
    },

    render: function () {
      this.ensureState();
      var st = this.getStats();
      var tabs = [
        ["story", "🗺️ القصة (" + st.completed + "/" + st.total + ")"],
        ["videos", "🎥 قاعة الفيديوهات: عربي + SAP (" + VIDEO_LIBRARY.length + ")"],
        ["cheat", "💻 مرجع SAP & Cisco"],
        ["resources", "📚 الكتب والمختبرات"],
        ["career", "🎯 عكس الخبرة (CV)"]
      ];

      document.getElementById("content").innerHTML =
        '<div class="sl-rtl-root no-i18n" dir="rtl">' +
          '<div class="page-head">' +
            '<div>' +
              '<h1>🎬 FAISAL STORYLINE — النسخة الكاملة من الصفر للتوظيف</h1>' +
              '<p>مسار عميق يربط خبرتك الـ 3 سنوات في أنظمة الطاقة السعودية بعمق <span class="sl-en">SAP Security/GRC</span> + <span class="sl-en">Cisco Networking/OT</span> + <span class="sl-en">Security+ SY0-701</span> + <span class="sl-en">NCA &amp; PDPL</span>.</p>' +
            '</div>' +
            '<span class="badge badge-green" dir="ltr">' + st.rank + ' • ' + st.pct + '%</span>' +
          '</div>' +
          this.buildCompassHtml(false) +
          '<div class="card" style="margin-bottom:14px">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px">' +
              '<strong>📈 تقدمك في FAISAL STORYLINE: ' + st.completed + ' من ' + st.total + ' مهمة (' + st.pct + '%)</strong>' +
              '<span class="badge">النظام: 45 دقيقة يومياً = إتقان حقيقي بدون تشتت</span>' +
            '</div>' +
            '<div class="progress-bar" style="height:10px"><div class="progress-fill" style="width:' + st.pct + '%"></div></div>' +
          '</div>' +
          '<div class="sl-tabs-bar">' +
            tabs.map(function (t) {
              return '<button class="tab-btn ' + (FaisalStoryline.tab === t[0] ? "active" : "") + '" onclick="window.FaisalStoryline.tab=\'' + t[0] + '\';window.FaisalStoryline.render()">' + t[1] + '</button>';
            }).join("") +
          '</div>' +
          '<div id="storyline-stage"></div>' +
        '</div>';

      this.renderStage();
    },

    renderStage: function () {
      var stage = document.getElementById("storyline-stage");
      if (!stage) return;
      if (this.tab === "story") this.renderStory(stage);
      else if (this.tab === "videos") this.renderVideos(stage);
      else if (this.tab === "cheat") this.renderCheat(stage);
      else if (this.tab === "resources") this.renderResources(stage);
      else this.renderCareer(stage);
    },

    renderVideos: function (stage) {
      var filtered = VIDEO_LIBRARY.filter(function (v) {
        if (FaisalStoryline.vidFilter === "ar") return v.lang === "ar";
        if (FaisalStoryline.vidFilter === "en") return v.lang === "en";
        return true;
      });
      var cur = filtered.find(function (v) { return v.id === FaisalStoryline.activeVid; }) || filtered[0] || VIDEO_LIBRARY[0];
      FaisalStoryline.activeVid = cur.id;

      var arCount = VIDEO_LIBRARY.filter(function (v) { return v.lang === "ar"; }).length;
      var enCount = VIDEO_LIBRARY.filter(function (v) { return v.lang === "en"; }).length;

      stage.innerHTML =
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">' +
          '<button class="btn btn-sm ' + (this.vidFilter === "all" ? "btn-primary" : "") + '" onclick="window.FaisalStoryline.vidFilter=\'all\';window.FaisalStoryline.renderStage()">الكل (' + VIDEO_LIBRARY.length + ')</button>' +
          '<button class="btn btn-sm ' + (this.vidFilter === "ar" ? "btn-primary" : "") + '" onclick="window.FaisalStoryline.vidFilter=\'ar\';window.FaisalStoryline.renderStage()">🇸🇦 شروحات عربية: CCNA / Sec+ / NCA / GRC (' + arCount + ')</button>' +
          '<button class="btn btn-sm ' + (this.vidFilter === "en" ? "btn-primary" : "") + '" onclick="window.FaisalStoryline.vidFilter=\'en\';window.FaisalStoryline.renderStage()">🇬🇧 كورسات SAP التخصصية: GRC / Fiori / IS-U (' + enCount + ')</button>' +
        '</div>' +
        '<div class="card" style="margin-bottom:14px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">' +
            '<div>' +
              '<span class="badge badge-green">' + cur.level + ' • ' + cur.track + ' • ⏱️ ' + cur.duration + '</span>' +
              '<h3 style="margin:6px 0 2px" dir="' + (cur.lang === "en" ? "ltr" : "rtl") + '">' + cur.title + '</h3>' +
              '<div style="font-size:12.5px;color:var(--muted)">القناة: ' + cur.channel + '</div>' +
            '</div>' +
            '<a class="btn btn-sm" href="https://www.youtube.com/watch?v=' + cur.id + '" target="_blank" rel="noopener noreferrer">↗️ فتح في YouTube</a>' +
          '</div>' +
          '<iframe class="sl-video-player" src="https://www.youtube-nocookie.com/embed/' + cur.id + '?rel=0" title="' + cur.title.replace(/"/g, "&quot;") + '" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
          '<div class="ben-box" style="margin-top:10px;font-size:13px">' +
            '<strong>🎯 الفائدة المباشرة لمسارك:</strong> ' + cur.why +
            (cur.lang === "en" ? '<br><span style="color:var(--muted);font-size:12px">💡 نصيحة الإنجليزي التقني: فعّل زر <strong>CC</strong> داخل المشغّل لترجمة عربية/إنجليزية متزامنة؛ هذا يرفع مستواك في مصطلحات المقابلات بسرعة.</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="card">' +
          '<h3 style="margin-top:0">📋 اختر الفيديو للتشغيل المباشر (' + filtered.length + ' فيديو)</h3>' +
          '<div class="sl-grid-2">' +
            filtered.map(function (v, idx) {
              var isAct = v.id === cur.id;
              return '<div class="sl-vid-item ' + (isAct ? "active" : "") + '" onclick="window.FaisalStoryline.activeVid=\'' + v.id + '\';window.FaisalStoryline.renderStage()">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;flex-wrap:wrap">' +
                  '<span class="sl-tag ' + (v.lang === "ar" ? "sl-tag-ar" : "") + '">#' + (idx + 1) + ' • ' + v.level + '</span>' +
                  '<span class="badge">⏱️ ' + v.duration + '</span>' +
                '</div>' +
                '<div style="font-weight:700;font-size:13.5px;margin-bottom:4px" dir="' + (v.lang === "en" ? "ltr" : "rtl") + '">' + v.title + '</div>' +
                '<div style="font-size:12px;color:var(--muted);line-height:1.6">' + v.why + '</div>' +
              '</div>';
            }).join("") +
          '</div>' +
        '</div>';
    },

    renderStory: function (stage) {
      var doneMap = (window.App && App.state && App.state.storylineDone) || {};
      var filterBar =
        '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">' +
          '<button class="btn btn-sm ' + (this.activeAct === "all" ? "btn-primary" : "") + '" onclick="window.FaisalStoryline.activeAct=\'all\';window.FaisalStoryline.renderStage()">كل الفصول (6)</button>' +
          STORY_ACTS.map(function (a) {
            return '<button class="btn btn-sm ' + (FaisalStoryline.activeAct === a.id ? "btn-primary" : "") + '" onclick="window.FaisalStoryline.activeAct=\'' + a.id + '\';window.FaisalStoryline.renderStage()">' + a.num + '</button>';
          }).join("") +
        '</div>';

      var list = this.activeAct === "all" ? STORY_ACTS : STORY_ACTS.filter(function (a) { return a.id === FaisalStoryline.activeAct; });

      stage.innerHTML = filterBar + list.map(function (act) {
        var actDone = act.missions.filter(function (m) { return doneMap[m.id]; }).length;
        return '<div class="card sl-act-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">' +
            '<div>' +
              '<span class="bk-num">' + act.num + ' • ' + act.weeks + '</span>' +
              '<h2 style="margin:6px 0 3px;font-size:18px">' + act.title + '</h2>' +
              '<div style="font-size:12.5px;color:var(--muted)" dir="ltr">' + act.enTitle + '</div>' +
              '<p style="margin:6px 0 0;font-size:13px"><strong>🎯 المخرج العملي للفصل:</strong> ' + act.outcome + '</p>' +
            '</div>' +
            '<span class="badge ' + (actDone === act.missions.length ? "badge-green" : "") + '">' + actDone + ' / ' + act.missions.length + ' مكتمل</span>' +
          '</div>' +
          act.missions.map(function (m) {
            var isDone = !!doneMap[m.id];
            return '<div class="sl-mission ' + (isDone ? "done" : "") + '">' +
              '<div class="sl-m-head">' +
                '<div>' +
                  '<strong style="font-size:14.5px">' + (isDone ? "✅ " : "⬜ ") + m.title + '</strong>' +
                  '<div style="font-size:12px;color:var(--muted);margin-top:3px">⏱️ ' + m.time + ' • 🏆 +' + m.xp + ' XP</div>' +
                '</div>' +
                '<button class="btn btn-sm ' + (isDone ? "" : "btn-primary") + '" onclick="window.FaisalStoryline.toggleMission(\'' + m.id + '\', ' + m.xp + ')">' +
                  (isDone ? "تم الإنجاز (" + doneMap[m.id] + ")" : "إتمام المهمة (+" + m.xp + " XP)") +
                '</button>' +
              '</div>' +
              '<details style="margin-top:9px" ' + (!isDone && act.id === "act1" && m.id === "m1_1" ? "open" : "") + '>' +
                '<summary style="cursor:pointer;font-weight:700;color:var(--accent);font-size:13px">📖 افتح المادة الدسمة والتفاصيل العملية</summary>' +
                '<div class="sl-deep">' + m.deepHtml + '</div>' +
                '<div class="ben-box" style="margin-top:8px;font-size:12.5px"><strong>🚀 خطوتك التطبيقية الآن:</strong> ' + m.studyStep + '</div>' +
              '</details>' +
            '</div>';
          }).join("") +
        '</div>';
      }).join("");
    },

    renderCheat: function (stage) {
      var q = (this.cheatFilter || "").toLowerCase();
      var sapRows = SAP_DEEP_ROWS.filter(function (r) { return !q || r.join(" ").toLowerCase().indexOf(q) !== -1; });
      var ciscoRows = CISCO_OT_ROWS.filter(function (r) { return !q || r.join(" ").toLowerCase().indexOf(q) !== -1; });

      stage.innerHTML =
        '<div class="card" style="margin-bottom:14px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
            '<strong>🔍 ابحث داخل أوامر SAP T-Codes وCisco CLI وبروتوكولات OT:</strong>' +
            '<input type="text" value="' + this.cheatFilter.replace(/"/g, "&quot;") + '" placeholder="مثال: PFCG أو Fiori أو 502 أو TACACS أو PDPL..." style="padding:8px 12px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--text);min-width:260px" oninput="window.FaisalStoryline.cheatFilter=this.value;window.FaisalStoryline.renderCheat(document.getElementById(\'storyline-stage\'))" />' +
          '</div>' +
        '</div>' +
        '<div class="card" style="margin-bottom:14px">' +
          '<h3 style="margin-top:0">🏢 1. مرجع SAP Security, GRC &amp; Utilities (المعاملات والجداول الحقيقية)</h3>' +
          '<div class="sl-table-wrap"><table class="sl-table"><thead><tr><th>T-Code / Table</th><th>الاسم التقني</th><th>الوظيفة الحقيقية داخل النظام</th><th>زاوية الأمن والـ GRC والتدقيق</th></tr></thead><tbody>' +
            sapRows.map(function (r) { return '<tr><td dir="ltr"><strong><code>' + r[0] + '</code></strong></td><td dir="ltr">' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>'; }).join("") +
          '</tbody></table></div>' +
        '</div>' +
        '<div class="card">' +
          '<h3 style="margin-top:0">🌐 2. مرجع Cisco IOS &amp; Energy OT Protocols (أوامر ومنافذ حقيقية)</h3>' +
          '<div class="sl-table-wrap"><table class="sl-table"><thead><tr><th>الأمر / البروتوكول</th><th>البيئة</th><th>الدور الدفاعي أو التشغيلي</th><th>الربط بـ Security+ &amp; NCA</th></tr></thead><tbody>' +
            ciscoRows.map(function (r) { return '<tr><td dir="ltr"><strong><code>' + r[0] + '</code></strong></td><td dir="ltr">' + r[1] + '</td><td>' + r[2] + '</td><td dir="ltr"><span class="badge">' + r[3] + '</span></td></tr>'; }).join("") +
          '</tbody></table></div>' +
        '</div>';
    },

    renderResources: function (stage) {
      stage.innerHTML = DEEP_RESOURCES.map(function (group) {
        return '<div class="card" style="margin-bottom:14px">' +
          '<h3 style="margin-top:0">📚 ' + group.cat + '</h3>' +
          '<div class="sl-grid-2">' +
            group.items.map(function (it) {
              return '<div class="sl-mission" style="margin-top:0;display:flex;flex-direction:column;justify-content:space-between;gap:8px">' +
                '<div>' +
                  '<span class="sl-tag">' + it.type + '</span>' +
                  '<h4 style="margin:6px 0 4px;font-size:14.5px" dir="ltr">' + it.title + '</h4>' +
                  '<div style="font-size:12px;color:var(--muted)">المصدر: ' + it.by + '</div>' +
                  '<p style="font-size:12.5px;margin:6px 0 0;line-height:1.7">' + it.why + '</p>' +
                '</div>' +
                '<div><a class="btn btn-primary btn-sm" href="' + it.url + '" target="_blank" rel="noopener noreferrer">🔗 فتح المصدر الرسمي</a></div>' +
              '</div>';
            }).join("") +
          '</div>' +
        '</div>';
      }).join("");
    },

    renderCareer: function (stage) {
      stage.innerHTML =
        '<div class="card" style="margin-bottom:14px">' +
          '<h3 style="margin-top:0">🔄 كيف تعكس خبرتك الـ 3 سنوات في السعودية للطاقة إيجابياً</h3>' +
          '<div class="sl-compare">' +
            '<div class="sl-before">' +
              '<strong style="color:#dc2626">❌ الصياغة التقليدية الضعيفة (تحصرك بالكول سنتر):</strong>' +
              '<ul dir="ltr" style="font-size:12.5px;line-height:1.75;margin:8px 0 0;text-align:left">' +
                '<li>Answered customer calls in Arabic and English during night shifts.</li>' +
                '<li>Used SAP C4C and Fiori to open tickets and check electricity bills.</li>' +
                '<li>Transferred outage reports to field technicians.</li>' +
              '</ul>' +
            '</div>' +
            '<div class="sl-after">' +
              '<strong style="color:#059669">✅ الصياغة الذكية الصادقة (تفتح أبواب GRC &amp; SAP Security):</strong>' +
              '<div id="faisal-cv-bullets" dir="ltr" style="font-size:12.5px;line-height:1.75;margin:8px 0 0;text-align:left">' +
                '• Enterprise Systems Operations (3+ Years — Energy Sector): Executed high-volume bilingual customer &amp; incident workflows across SAP C4C, SAP Fiori, FFMS, and UDS in a critical national utility environment.<br>' +
                '• Data Privacy &amp; Identity Compliance: Enforced strict subscriber identity verification (KYC) and confidential PII handling aligned with Saudi SDAIA PDPL and internal access governance standards.<br>' +
                '• Cross-System Incident Escalation: Coordinated end-to-end outage &amp; metering escalations across CRM (C4C), distribution data (UDS), and field dispatch (FFMS), maintaining audit-ready ticket documentation and SLA adherence.<br>' +
                '• Technical Security &amp; GRC Portfolio: Built hands-on labs covering CompTIA Security+ (SY0-701), Cisco network segmentation (ACLs, VLANs, AAA, Purdue Level 3.5 DMZ), SAP GRC SoD analysis (IS-U/FI-CA), and NCA ECC/OTCC compliance audits.' +
              '</div>' +
              '<button class="btn btn-primary btn-sm" style="margin-top:10px" onclick="window.FaisalStoryline.copyText(\'faisal-cv-bullets\')">📋 نسخ النقاط الجاهزة للسيرة (ATS)</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="card" style="margin-bottom:14px">' +
          '<h3 style="margin-top:0">🎤 نص التعريف الذكي في المقابلة (30-Second Elevator Pitch)</h3>' +
          '<div id="faisal-pitch" dir="ltr" class="ben-box" style="text-align:left;font-size:13px;line-height:1.75">' +
            '"I am a Computer Science undergraduate with 3+ years of operational experience inside the Saudi energy sector working daily across SAP C4C, SAP Fiori, FFMS, and UDS. Seeing firsthand how critical subscriber data and utility operations flow across enterprise systems sparked my transition into Cybersecurity and GRC. I combined that operational familiarity with CompTIA Security+ preparation, Cisco network segmentation labs, SAP GRC/SoD auditing principles, and Saudi NCA (ECC/OTCC) &amp; SDAIA PDPL frameworks—so I can bridge business operations with technical compliance from day one."' +
          '</div>' +
          '<button class="btn btn-sm" style="margin-top:8px" onclick="window.FaisalStoryline.copyText(\'faisal-pitch\')">📋 نسخ نص المقابلة الإنجليزي</button>' +
        '</div>' +
        '<div class="card">' +
          '<h3 style="margin-top:0">🎯 المسميات الوظيفية المستهدفة ودور اللغات في سوق الرياض</h3>' +
          '<div class="sl-table-wrap"><table class="sl-table"><thead><tr><th>المسمى الوظيفي المستهدف</th><th>أولويات القبول الفورية (الرياض)</th><th>ميزة الألمانية مستقبلاً (ورقة الجوكر)</th></tr></thead><tbody>' +
            '<tr><td><strong>Junior Cybersecurity GRC Analyst</strong></td><td>إنجليزي تقني قوي + Security+ + NCA ECC/OTCC وPDPL.</td><td>ميزة إضافية مع شركات الاستشارات والتدقيق الأوروبية (مثل TÜV).</td></tr>' +
            '<tr><td><strong>SAP Security &amp; GRC Analyst</strong></td><td>3 سنوات C4C/Fiori + فهم PFCG وSoD وSAP GRC 12.0 بالإنجليزي.</td><td>شركة SAP ألمانية؛ الألمانية تفتح لاحقاً فرصاً عالية في سوق DACH والعمل عن بُعد.</td></tr>' +
            '<tr><td><strong>IT/OT Compliance Specialist</strong></td><td>فهم نموذج Purdue وNCA OTCC/CSCC + حماية بيانات المشتركين.</td><td>قوة إضافية مع مشاريع Siemens Energy والموردين الألمان لقطاع الطاقة بالمملكة.</td></tr>' +
          '</tbody></table></div>' +
        '</div>';
    },

    syncNavLabel: function () {
      var btn = document.querySelector('.nav-item[data-view="faisal-storyline"]');
      if (btn) btn.innerHTML = "<span>&#127916;</span> FAISAL STORYLINE";
    },

    mountNav: function () {
      var navMenu = document.querySelector(".nav-menu");
      var dash = navMenu && navMenu.querySelector('[data-view="dashboard"]');
      if (navMenu && dash && !navMenu.querySelector('[data-view="faisal-storyline"]')) {
        var btn = document.createElement("button");
        btn.className = "nav-item no-i18n";
        btn.dataset.view = "faisal-storyline";
        btn.style.fontWeight = "700";
        btn.addEventListener("click", function () { App.navigate("faisal-storyline"); });
        dash.insertAdjacentElement("afterend", btn);
      }
      this.syncNavLabel();
    }
  };

  window.FaisalStoryline = FaisalStoryline;

  if (window.App) {
    var prevInit = App.init.bind(App);
    App.init = function () {
      prevInit();
      FaisalStoryline.mountNav();
    };
    var prevNav = App.navigate.bind(App);
    App.navigate = function (view) {
      if (view === "faisal-storyline") {
        document.body.classList.remove("mobile-nav-open");
        this.view = "faisal-storyline";
        this.activeLessonId = null;
        clearInterval(this.drillTimer);
        document.querySelectorAll(".nav-item").forEach(function (b) {
          b.classList.toggle("active", b.dataset.view === "faisal-storyline");
        });
        FaisalStoryline.render();
        return;
      }
      prevNav(view);
      FaisalStoryline.mountNav();
    };
  }

  var obs = new MutationObserver(function () {
    FaisalStoryline.mountNav();
    if (window.App && App.view === "faisal-storyline") FaisalStoryline.render();
  });
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["dir", "lang"] });
  setTimeout(function () {
    FaisalStoryline.mountNav();
  }, 220);
})();
