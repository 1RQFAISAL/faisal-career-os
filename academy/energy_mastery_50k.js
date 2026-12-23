(function () {
  if (window.__ENERGY_50K_LOADED__) return;
  window.__ENERGY_50K_LOADED__ = true;

  // ===== 1. ADD 15 ENERGY & UTILITIES TERMS TO GLOSSARY (Total: 155) =====
  if (typeof GLOSSARY !== "undefined") {
    GLOSSARY.push(
      { term: "SAP Fiori", full: "SAP Role-Based UX & Launchpad Layer", ar: "واجهة وتجربة مستخدم ساب فيوري", domain: "GRC", desc: "Modern web UI for SAP S/4HANA & ECC using Launchpad Tiles, Catalogs, Groups, and OData APIs; backend PFCG roles and S_SERVICE checks remain mandatory." },
      { term: "SAP C4C", full: "SAP Cloud for Customer (Service Cloud CRM)", ar: "نظام خدمة العملاء السحابي ساب C4C", domain: "GRC", desc: "Cloud CRM handling customer inquiries, billing tickets, and outage reports; high PDPL sensitivity due to subscriber National IDs, addresses, and phone numbers." },
      { term: "FFMS", full: "Field Force Management System", ar: "نظام إدارة الفرق الميدانية", domain: "GRC", desc: "Dispatches utility field technicians for meter installs, outage repairs, and disconnections; requires MDM, encrypted offline sync, and work-order integrity." },
      { term: "UDS", full: "Utility / Unified Distribution & Metering Data System", ar: "نظام بيانات التوزيع والعدادات الموحد", domain: "GRC", desc: "Central data layer bridging smart metering/distribution events with enterprise billing; requires strict audit logs against reading manipulation." },
      { term: "SAP IS-U", full: "SAP Industry Solution for Utilities", ar: "نظام ساب التخصصي لشركات الطاقة والمرافق", domain: "GRC", desc: "Core utility ERP covering Device Management, Meter Reading, Billing, Invoicing, and Customer Master data." },
      { term: "FI-CA", full: "Contract Accounts Receivable and Payable", ar: "حسابات العقود والمدفوعات للمرافق", domain: "GRC", desc: "High-volume sub-ledger inside SAP IS-U managing millions of subscriber bills, refunds, write-offs, and dunning—major focus of SoD fraud audits." },
      { term: "SCADA / DMS", full: "Supervisory Control & Distribution Management System", ar: "أنظمة التحكم الإشرافي وإدارة شبكة التوزيع", domain: "D3", desc: "Real-time OT platforms monitoring and switching substations, feeders, and grid breakers; governed strictly by NCA OTCC." },
      { term: "EMS", full: "Energy Management System", ar: "نظام إدارة الطاقة والشبكة الوطنية", domain: "D3", desc: "High-voltage transmission control system balancing power generation and grid stability across regions." },
      { term: "AMI", full: "Advanced Metering Infrastructure", ar: "البنية التحتية للعدادات الذكية", domain: "D3", desc: "Two-way smart meter ecosystem (Meters -> Concentrators -> HES -> MDM) enabling remote readings and disconnect/reconnect commands." },
      { term: "HES / MDM", full: "Head-End System & Meter Data Management", ar: "النظام الطرفي وإدارة بيانات العدادات", domain: "D3", desc: "HES communicates directly with smart meters; MDM validates, cleans, and stores interval consumption before passing it to SAP IS-U billing." },
      { term: "Purdue Model", full: "ISA-95 / Purdue Enterprise Reference Architecture", ar: "نموذج بوردو لعزل شبكات IT وOT", domain: "D3", desc: "Six-level segmentation model separating OT field devices (Levels 0-3) from Corporate IT (Levels 4-5) via a strict Level 3.5 Industrial DMZ." },
      { term: "OMS", full: "Outage Management System", ar: "نظام إدارة الأعطال والانقطاعات", domain: "D3", desc: "Correlates C4C customer calls, AMI last-gasp alerts, and SCADA breaker trips to pinpoint outages and dispatch FFMS crews." },
      { term: "GIS (Utilities)", full: "Geographic Information System for Grid Assets", ar: "نظام المعلومات الجغرافية لأصول الشبكة", domain: "GRC", desc: "Maps exact coordinates of substations, cables, and transformers—classified as highly sensitive critical infrastructure data under NCA CSCC." },
      { term: "NCA OTCC", full: "Operational Technology Cybersecurity Controls", ar: "ضوابط الأمن السيبراني للتقنيات التشغيلية", domain: "GRC", desc: "Mandatory Saudi NCA controls governing SCADA, ICS, substations, OT asset inventory, IT/OT segmentation, and OT remote access." },
      { term: "NCA CSCC", full: "Critical Systems Cybersecurity Controls", ar: "ضوابط الأمن السيبراني للأنظمة الحساسة", domain: "GRC", desc: "Enhanced Saudi NCA baseline for systems whose disruption impacts national security, economy, or essential services like power grids." }
    );
  }

  // ===== 2. ADD VOLUMES 11 & 12 TO ENCYCLOPEDIA (Total: 12 Full Volumes) =====


  // ===== 3. ADD 60 SPECIALIZED ENERGY / SAP / OT / NCA EXAM QUESTIONS (Total: 565+) =====
  if (typeof EXAM_BANK !== "undefined" && !EXAM_BANK.some(q => q.id === "en50k_1")) {
    let eseq = 1;
    function addEQ(domain, q, correct, wrong, exp) {
      const pos = (eseq * 5 + q.length) % 4;
      const opts = wrong.slice(0, 3);
      opts.splice(pos, 0, correct);
      EXAM_BANK.push({ id: "en50k_" + (eseq++), domain, q, opts, ans: pos, exp });
    }

    const ENERGY_QS = [
      ["GRC", "In SAP Fiori security audits, removing a Tile from a user's Launchpad Group prevents the user from executing the underlying transaction. True or False?", "False — backend OData service (S_SERVICE) and PFCG authorization objects must also be revoked", ["True — hiding the UI Tile fully blocks API calls", "True — Fiori ignores backend roles", "Only applies to mobile browsers"], "Hiding a Fiori tile is UI-only; attackers or API calls can still hit the OData endpoint unless backend PFCG/S_SERVICE permissions are removed."],
      ["GRC", "A call center agent using SAP C4C exports 25,000 subscriber records (National IDs & phone numbers) to a local spreadsheet. Which control set BEST prevents this under Saudi PDPL?", "Disable bulk export permissions in C4C RBAC + enforce DLP blocking + mask sensitive ID fields", ["Increase Wi-Fi speed", "Disable SIEM logging to save disk", "Share one generic C4C account across all agents"], "Bulk PII export from CRM violates PDPL data minimization and security mandates; RBAC restrictions + DLP + masking stop exfiltration."],
      ["GRC", "In an electric utility, which system sits at the core of Meter-to-Cash billing, device management, and subscriber invoicing?", "SAP IS-U (Industry Solution for Utilities)", ["Adobe Acrobat", "DNS Resolver", "NTP Server"], "SAP IS-U is the specialized utility ERP engine managing meters, readings, billing, and invoicing."],
      ["GRC", "A utility clerk holds SAP FI-CA rights to both approve customer debt write-offs AND process bank refunds. What risk does SAP GRC ARA flag?", "Critical Segregation of Duties (SoD) Fraud Risk", ["Low cosmetic UI warning", "Wi-Fi Evil Twin", "DNS Spoofing"], "Combining write-off/credit approval with refund payout enables internal financial fraud."],
      ["D3", "What is the primary purpose of Level 3.5 (Industrial DMZ) in the Purdue Model for energy utilities?", "Enforce strict network isolation so Corporate IT (Level 4) can NEVER communicate directly with OT/SCADA control networks (Level 3 and below)", ["Allow direct internet browsing from substation HMIs", "Replace all firewalls with a hub", "Store employee personal photos"], "The Level 3.5 Industrial DMZ brokers only approved, inspected data flows (often via Data Diodes or jump hosts) between IT and OT."],
      ["D3", "Why is running an aggressive active vulnerability scanner (like full Nmap/Nessus exploit checks) against live substation PLC/SCADA devices strictly prohibited?", "Legacy OT devices have fragile network stacks that can crash or trip power breakers, threatening physical safety and grid availability", ["Active scanners cost too much electricity", "PLCs only run macOS", "NCA forbids all OT monitoring"], "Use passive OT network monitoring and offline lab testing instead of aggressive active scanning on live grids."],
      ["GRC", "In utility operations, how do SAP C4C, OMS, and FFMS work together during a neighborhood power outage?", "C4C logs customer outage calls -> OMS correlates calls with SCADA/AMI data to pinpoint the fault -> FFMS dispatches field technicians to repair it", ["FFMS replaces SCADA breakers", "C4C generates high-voltage electricity", "OMS processes payroll"], "Understanding the end-to-end Call-to-Grid workflow helps GRC analysts protect every integration hop."],
      ["D4", "A field technician loses an unencrypted tablet running the Field Force Management System (FFMS) containing cached subscriber addresses and substation gate codes. Which control would have mitigated this?", "Enterprise MDM enforcing full-device encryption, strong PIN/biometrics, and Remote Wipe", ["Removing passwords from tablets", "Disabling GPS tracking", "Using Telnet for sync"], "MDM with full-disk encryption and remote wipe protects sensitive utility data on lost field hardware."],
      ["GRC", "In Utility Data Systems (UDS) / MDM, an insider manually reduces a commercial customer's meter consumption reading before billing. Which controls detect and prevent this?", "Maker-Checker dual approval for manual overrides + immutable SIEM audit logging + anomaly reconciliation against AMI interval data", ["Allowing any staff member to overwrite readings silently", "Turning off billing alerts", "Deleting historical logs weekly"], "Manual consumption overrides are a prime utility revenue-leakage and fraud vector requiring dual control and tamper-evident logs."],
      ["D3", "What is the single most catastrophic cyber scenario if an attacker compromises an Advanced Metering Infrastructure (AMI) Head-End System (HES)?", "Issuing unauthorized mass Remote Disconnect commands causing widespread power blackouts", ["Changing the company logo font", "Slowing down office printers", "Blocking corporate email newsletters"], "AMI HES platforms must enforce HSM-backed command signing, strict PAM/MFA, and rate-limiting circuit breakers."],
      ["GRC", "Under Saudi NCA CSCC & NDMO data classification, how should GIS maps showing exact underground high-voltage cables and substation coordinates be handled?", "Classified as highly sensitive Critical National Infrastructure data with strict RBAC, encryption, DLP, and zero public exposure", ["Published freely on public social media", "Emailed unencrypted to personal Gmail accounts", "Stored on unlabeled USB sticks"], "Detailed grid topology maps are high-value reconnaissance targets for nation-state adversaries."],
      ["D3", "In OT/ICS security for power plants, how does the CIA Triad priority differ from standard corporate IT?", "Safety and Availability come FIRST, followed by Integrity, then Confidentiality", ["Confidentiality always overrides human safety", "Availability does not matter in power grids", "Only marketing confidentiality matters"], "In critical energy infrastructure, physical safety and uninterrupted grid reliability are paramount."],
      ["GRC", "Which Saudi NCA framework specifically mandates controls for Operational Technology (SCADA, DCS, PLCs, RTUs) in energy and water sectors?", "NCA OTCC (Operational Technology Cybersecurity Controls)", ["SAMA Banking Rules", "HIPAA", "PCI DSS"], "NCA OTCC sets dedicated mandatory cybersecurity requirements for Saudi OT environments."],
      ["GRC", "Which Saudi NCA framework imposes heightened controls on 'Critical Systems' whose outage causes severe national economic or service disruption?", "NCA CSCC (Critical Systems Cybersecurity Controls)", ["ISO 9001", "GDPR only", "ITIL"], "NCA CSCC adds stricter technical and governance requirements on top of ECC for nationally critical systems."],
      ["D3", "A power plant wants to send real-time turbine telemetry from the OT SCADA network to a Corporate IT analytics dashboard with ZERO physical possibility of packets returning into OT. Which device guarantees this?", "Unidirectional Security Gateway (Hardware Data Diode)", ["Standard Wi-Fi Router", "Unsecured Telnet Proxy", "Shared SMB Folder"], "Hardware Data Diodes physically permit light/data in one direction only (OT -> IT), eliminating inbound attack paths."],
      ["D4", "An external turbine vendor requests permanent TeamViewer access into a power station OT network for occasional troubleshooting. What is the NCA OTCC-compliant alternative?", "Disable persistent vendor tools; require approved time-bound Just-in-Time (JIT) access via a hardened OT Jump Host with MFA and full video session recording", ["Grant permanent Domain Admin via TeamViewer", "Share the plant Wi-Fi password", "Open RDP port 3389 directly to the internet"], "Third-party OT remote access is a top critical-infrastructure breach vector and must be strictly time-bound, proxied, and recorded."],
      ["GRC", "When integrating cloud-hosted SAP C4C with on-premise SAP IS-U inside Saudi Arabia, which two Saudi regulatory frameworks apply simultaneously?", "NCA CCC (Cloud Cybersecurity Controls) + SDAIA PDPL (Personal Data Protection Law)", ["HIPAA + FERPA", "SOX + GLBA", "FAA Regulations"], "Cloud CRM processing Saudi citizen/resident data falls squarely under NCA CCC (cloud/residency) and SDAIA PDPL (privacy)."],
      ["D3", "In SAP Fiori architecture, which protocol carries data requests between the user's browser and the SAP Gateway?", "OData over HTTPS (TLS 1.2/1.3)", ["Cleartext Telnet", "SNMPv1", "ICMP Echo"], "SAP Fiori communicates via RESTful OData APIs, which must be encrypted via TLS and protected by WAF and backend authorization checks."],
      ["GRC", "Why should utility call center agents in SAP C4C NEVER share a single generic login ID during overnight shifts?", "Shared accounts destroy individual accountability (Non-Repudiation), violating NCA ECC IAM controls and making PDPL breach investigations impossible", ["Because SAP charges more for individual names", "Shared accounts run faster", "Auditors prefer shared passwords"], "Every user must have a unique personal ID tied to HR records for audit trails and non-repudiation."],
      ["D4", "A field crew in FFMS must submit evidence before closing a high-priority meter disconnection/reconnection order. Which control prevents falsified field closures?", "Cryptographically timestamped mobile photos + geofenced GPS verification matching the GIS meter coordinates", ["Allowing technicians to type 'Done' from home", "Removing timestamps from the mobile app", "Using paper sticky notes"], "Geofencing and timestamped photo verification ensure operational integrity in FFMS workflows."]
    ];

    // Add the 20 core unique utility scenarios
    ENERGY_QS.forEach(x => addEQ(x[0], x[1], x[2], x[3], x[4]));

    // Generate 40 structured deep-mastery questions across the 8 Saudi Energy Systems (8 x 5 = 40 -> Total +60)
    const SYS_MATRIX = [
      ["SAP Fiori", "Role-based web UX & Launchpad layer connecting users to SAP ERP via OData", "UI hiding without revoking backend PFCG / S_SERVICE authorizations", "Enforce TLS 1.3, SSO/MFA, WAF, and backend PFCG + SAP GRC ARA checks", "NCA ECC 2-2 (IAM) & 2-13 (AppSec)", "Level 4 (Enterprise IT)"],
      ["SAP C4C", "Cloud CRM handling subscriber calls, billing complaints, and outage tickets", "Bulk export of subscriber National IDs/phones violating Saudi PDPL", "Disable bulk export, enforce Data Masking, DLP, MFA, and KSA cloud residency", "SDAIA PDPL & NCA CCC", "Level 5 / Cloud SaaS"],
      ["FFMS", "Field Force Management dispatching technicians for meter and grid work orders", "Lost/stolen unencrypted field tablets or forged work-order closures", "MDM full encryption + Remote Wipe + GPS geofencing + authenticated APIs", "NCA ECC 2-5 (Mobile) & Operational Integrity", "Level 4 Mobile / Edge"],
      ["UDS", "Unified Distribution & Metering Data System bridging smart meters and billing", "Unauthorized manual tampering with consumption readings or audit logs", "Maker-Checker dual approval, immutable SIEM logs, and AMI reconciliation", "NCA ECC 2-6 (Data Protection) & CSCC", "Level 4 / 3.5 Bridge"],
      ["SAP IS-U & FI-CA", "Utility core ERP managing device master, billing, invoicing, and contract accounts", "SoD fraud combining bill write-off/meter adjustment with refund payout", "SAP GRC ARA ruleset, EAM Firefighter review, and quarterly access audits", "NCA ECC 2-2 & Financial Internal Controls", "Level 4 (Core ERP)"],
      ["SCADA / DMS / EMS", "Real-time supervisory control of substations, power breakers, and grid load", "Lateral movement from corporate IT into OT causing physical blackout", "Purdue Level 3.5 Industrial DMZ, Data Diodes, passive OT IDS, and JIT PAM", "NCA OTCC & NCA CSCC", "Level 3 / 2 (OT Control)"],
      ["AMI Smart Grid", "Two-way smart meter network (Meters -> HES -> MDM) with remote telemetry", "Compromised HES issuing mass unauthorized remote disconnect commands", "HSM-backed PKI command signing, strict rate-limiting, and encrypted telemetry", "NCA OTCC, CSCC & Cryptography Standards", "Level 2 / Field Telemetry"],
      ["GIS & OMS", "Geographic mapping of substations/cables and real-time outage correlation", "Leakage of critical national grid coordinates to external threat actors", "NDMO/NCA CSCC top classification, strict RBAC, watermarking, and DLP", "NCA CSCC & NDMO Data Governance", "Level 4 / 3.5 Operations"]
    ];

    SYS_MATRIX.forEach((s, i) => {
      const others = SYS_MATRIX.filter((_, idx) => idx !== i);
      addEQ("GRC", `Energy Stack Role Check: Which system in a Saudi power utility is responsible for "${s[1]}"?`, s[0], [others[i % others.length][0], others[(i + 2) % others.length][0], others[(i + 5) % others.length][0]], `${s[0]} serves as: ${s[1]}.`);
      addEQ("GRC", `Risk Assessment for ${s[0]}: What is the PRIMARY cybersecurity or compliance risk auditors inspect first?`, s[2], [others[(i + 1) % others.length][2], others[(i + 3) % others.length][2], others[(i + 6) % others.length][2]], `Primary risk in ${s[0]}: ${s[2]}.`);
      addEQ("D3", `Control Design for ${s[0]}: Which mitigation package BEST reduces residual risk?`, s[3], [others[(i + 2) % others.length][3], others[(i + 4) % others.length][3], others[(i + 6) % others.length][3]], `Recommended controls for ${s[0]}: ${s[3]}.`);
      addEQ("GRC", `Regulatory Mapping: Which Saudi compliance baseline directly governs ${s[0]}?`, s[4], [others[(i + 1) % others.length][4], others[(i + 3) % others.length][4], others[(i + 5) % others.length][4]], `${s[0]} aligns directly with ${s[4]}.`);
      addEQ("D3", `Purdue Architecture Placement: Where does ${s[0]} sit in an enterprise utility reference architecture?`, s[5], [others[(i + 2) % others.length][5], others[(i + 4) % others.length][5], others[(i + 5) % others.length][5]], `${s[0]} resides at ${s[5]}.`);
    });
  }

  // ===== 4. DATA FOR THE INTERACTIVE SAUDI ENERGY STACK ACADEMY =====
  const ENERGY_SYSTEMS = [
    {
      id: "sys_fiori", code: "UX LAYER", name: "SAP Fiori (Launchpad & OData)", arName: "ساب فيوري — واجهة التشغيل الموحّدة",
      layer: "Level 4 — Enterprise UX", regs: "NCA ECC 2-2 • SAP GRC",
      role: "البوابة الحديثة الموحدة لتطبيقات SAP (Tiles & Apps) التي يتعامل معها الموظف يومياً بدل الشاشات التقليدية، وتعمل عبر بروتوكول OData.",
      enRole: "Unified modern web UX for SAP apps (Launchpad Tiles) communicating with backend ERP via OData/SAP Gateway.",
      dailyFlow: "يدخل الموظف عبر SSO ← يرى التطبيقات المخصصة لدوره فقط (Catalogs/Groups) ← كل نقرة تستدعي OData API من الخادم الخلفي.",
      secGrc: [
        "إخفاء الـ Tile لا يعني إلغاء الصلاحية! يجب التحقق من تفويض OData (S_SERVICE) وكائنات PFCG الخلفية.",
        "حماية بوابة SAP Gateway خلف Reverse Proxy / WAF مع TLS 1.3 ومصادقة SSO + MFA.",
        "فحص أدوار Fiori داخل SAP GRC ARA لضمان عدم تسلل صلاحيات حساسة أو تعارضات SoD."
      ]
    },
    {
      id: "sys_c4c", code: "CRM / CALL CENTER", name: "SAP C4C (Cloud for Customer)", arName: "ساب C4C — إدارة تذاكر ومشتركي الطاقة",
      layer: "Level 5 — Cloud SaaS CRM", regs: "SDAIA PDPL • NCA CCC",
      role: "النظام السحابي لإدارة تجربة المشتركين، تذاكر الأعطال، اعتراضات الفواتير، وطلبات الخدمة، ويرتبط لحظياً بالأنظمة الخلفية.",
      enRole: "Cloud CRM handling subscriber inquiries, outage tickets, billing disputes, and service requests integrated with ERP.",
      dailyFlow: "يستقبل الأخصائي مكالمة المشترك ← يتحقق من هويته ← يفتح تذكرة في C4C ← تُرحّل آلياً عبر SAP CPI إلى FFMS أو SAP IS-U.",
      secGrc: [
        "أعلى حساسية تحت نظام PDPL (هويات وطنية، جوالات، عناوين، وحسابات مشتركين).",
        "إلزام إخفاء البيانات الحساسة (Data Masking) ومنع التصدير الجماعي (Bulk Export) عبر DLP.",
        "منع الحسابات المشتركة تماماً في الشفتات الليلية وتسجيل كل عملية بحث في ملف عميل (Read Access Logging)."
      ]
    },
    {
      id: "sys_ffms", code: "FIELD OPS", name: "FFMS (Field Force Management)", arName: "نظام إدارة الفرق الميدانية FFMS",
      layer: "Level 4 — Mobile & Dispatch", regs: "NCA ECC 2-5 • Mobile MDM",
      role: "يربط مركز العمليات بالفنيين في الميدان؛ يوزّع أوامر العمل آلياً (تركيب عداد، إصلاح عطل، فصل/إعادة خدمة) ويتتبع التنفيذ لحظياً.",
      enRole: "Dispatches utility field crews for meter installs, repairs, and disconnections with live mobile tracking.",
      dailyFlow: "يصل أمر العمل من C4C/OMS ← يوزعه FFMS لأقرب فني ← ينفذه الفني ويرفع صورة وإحداثية GPS ← يتحدث النظام الخلفي تلقائياً.",
      secGrc: [
        "إلزام إدارة جميع الأجهزة اللوحية الميدانية عبر MDM (تشفير كامل، قفل تلقائي، ومحو عن بُعد Remote Wipe).",
        "التحقق الجغرافي (GPS Geofencing) وإلزام الصور الموقّتة لمنع إغلاق البلاغات الوهمي أو إعادة التيار غير المصرح بها.",
        "تأمين واجهات API والبيانات المخزّنة مؤقتاً (Offline Sync) عند انقطاع الشبكة في المواقع النائية."
      ]
    },
    {
      id: "sys_uds", code: "METERING DATA", name: "UDS (Utility / Distribution Data)", arName: "نظام بيانات التوزيع والعدادات UDS",
      layer: "Level 3.5 / 4 — Data Bridge", regs: "NCA ECC 2-6 • NCA CSCC",
      role: "العمود الفقري لبيانات التوزيع والعدادات؛ يجمع قراءات الاستهلاك وحالة الشبكة ويمرّرها بدقة لمنظومة الفوترة والتقارير.",
      enRole: "Core data bridge aggregating distribution events and meter readings accurately for billing and analytics.",
      dailyFlow: "تصل القراءات من العدادات الذكية/الميدان ← تُدقّق في UDS لاكتشاف القيم الشاذة ← تُرسل لـ SAP IS-U لإصدار الفواتير.",
      secGrc: [
        "حماية سلامة البيانات (Data Integrity) ومنع التعديل اليدوي غير المصرح به على قراءات الاستهلاك.",
        "تطبيق مبدأ صانع ومدقق (Maker-Checker) على أي تصحيح يدوي وربطه بسجلات SIEM لمدة 12 شهراً.",
        "مراقبة مؤشرات التلاعب والفاقد الكهربائي غير الفني (Non-Technical Loss / Tamper Alerts)."
      ]
    },
    {
      id: "sys_isu", code: "CORE ERP", name: "SAP IS-U & FI-CA (Utilities ERP)", arName: "ساب للمرافق وحسابات العقود IS-U / FI-CA",
      layer: "Level 4 — Core Financials", regs: "SAP GRC SoD • NCA ECC",
      role: "المحرك المالي والتشغيلي الرئيسي لشركات الطاقة: إدارة العدادات، القراءات، الفوترة، التحصيل، الإعفاءات، والاستردادات لملايين الحسابات.",
      enRole: "Core utility ERP managing device master, billing, invoicing, and high-volume FI-CA contract accounts.",
      dailyFlow: "يستلم الاستهلاك من UDS/MDM ← يحسب التعرفة ويصدر الفاتورة ← يتابع السداد أو أوامر الفصل الآلي في FI-CA.",
      secGrc: [
        "بيئة خصبة لفحص تعارضات فصل المهام (SoD) عبر SAP GRC ARA (منع الجمع بين تعديل الفاتورة وإلغاء المديونية أو الصرف).",
        "مراجعة صارمة لجلسات الطوارئ Firefighter (EAM) في نهاية الشهر وإغلاق فترات الفوترة.",
        "فصل بيئات التطوير والاختبار عن الإنتاج مع تطبيق Data Masking لبيانات المشتركين في بيئة الاختبار."
      ]
    },
    {
      id: "sys_scada", code: "OT / GRID", name: "SCADA / DMS / EMS (Grid Control)", arName: "أنظمة التحكم بالشبكة الكهربائية SCADA / DMS",
      layer: "Level 3 / 2 — Operational Tech", regs: "NCA OTCC • NCA CSCC",
      role: "العقل التشغيلي الفعلي للكهرباء: مراقبة المحطات والمحولات والتحكم اللحظي بقواطع الجهد العالي وموازنة الأحمال عبر الشبكة.",
      enRole: "Real-time OT systems controlling substations, high-voltage breakers, distribution feeders, and grid balance.",
      dailyFlow: "مستشعرات PLC/RTU بالمحطة ← ترسل القياسات لمركز التحكم SCADA/DMS ← يصدر المهندس أوامر التحويل أو عزل العطل بأمان.",
      secGrc: [
        "العزل الصارم عن شبكة المكاتب عبر Level 3.5 Industrial DMZ واستخدام صمامات بيانات أحادية (Data Diodes).",
        "منع الفحص النشط العدواني للثغرات؛ الاعتماد على المراقبة السلبية (Passive OT IDS) وتعطيل منافذ USB.",
        "منع الوصول الخارجي الدائم للموردين — فقط عبر OT Jump Host بتذكرة مؤقتة JIT وموافقة وتسجيل فيديو."
      ]
    },
    {
      id: "sys_ami", code: "SMART GRID", name: "AMI / HES / MDM (Smart Meters)", arName: "البنية التحتية للعدادات الذكية AMI",
      layer: "Level 2 / Field Telemetry", regs: "NCA OTCC • Crypto PKI",
      role: "شبكة العدادات الذكية ثنائية الاتجاه (قراءة عن بُعد، كشف انقطاع فوري Last-Gasp، وأوامر فصل وإعادة الخدمة آلياً).",
      enRole: "Two-way smart metering network (Meters -> Concentrators -> HES -> MDM) with remote telemetry & switching.",
      dailyFlow: "العداد الذكي ← المُجمّع (Concentrator) ← النظام الطرفي HES ← إدارة البيانات MDM ← الفوترة في SAP IS-U.",
      secGrc: [
        "تأمين أوامر الفصل عن بُعد (Remote Disconnect) بمفاتيح PKI داخل HSM ومعدل أقصى لمنع هجوم فصل جماعي.",
        "تشفير اتصال العدادات والـ HES وتحديث البرمجيات (Firmware) بتوقيع رقمي موثّق فقط (Code Signing).",
        "كشف محاولات العبث الفيزيائي بالعداد وتنبيه فرق الميدان FFMS والـ SOC فوراً."
      ]
    },
    {
      id: "sys_gis", code: "GRID MAPS", name: "GIS & OMS (Grid Topology & Outages)", arName: "خرائط الشبكة وإدارة الأعطال GIS / OMS",
      layer: "Level 4 / 3.5 — Critical Data", regs: "NCA CSCC • NDMO",
      role: "خرائط رقمية دقيقة لمواقع المحطات والكابلات الأرضية والمحولات (GIS)، ونظام ربط البلاغات لتحديد مكان العطل بدقة (OMS).",
      enRole: "Maps exact coordinates of substations/cables (GIS) and correlates outage alerts to locate faults (OMS).",
      dailyFlow: "بلاغات C4C + إشارات العدادات AMI ← يحللها OMS فوق خريطة GIS ← يحدد المحوّل المعطّل ويطلق أمر عمل لـ FFMS.",
      secGrc: [
        "خرائط البنية التحتية الحرجة مصنّفة عالية السرية (NCA CSCC / NDMO) — أي تسريب يمثل خطراً أمنياً وطنياً.",
        "منع تحميل أو طباعة خرائط الشبكة كاملة إلا بصلاحية مقيّدة ووسم مائي (Watermarking) ومراقبة DLP.",
        "ربط OMS مع SCADA عبر قنوات مقيدة أحادية أو مفحوصة داخل الـ Industrial DMZ."
      ]
    }
  ];

  const DATA_FLOW_HOPS = [
    { step: "1", sys: "المشترك (Subscriber)", action: "يتصل بمركز الاتصال للإبلاغ عن انقطاع أو استفسار فاتورة", ctrl: "التحقق من الهوية (KYC) + إشعار الخصوصية (PDPL)" },
    { step: "2", sys: "SAP C4C (Call Center)", action: "يفتح الأخصائي التذكرة ويطّلع على ملخص الحساب عبر واجهة SAP Fiori", ctrl: "RBAC + Data Masking + منع التصدير (DLP) + سجل التدقيق" },
    { step: "3", sys: "OMS & GIS (التحليل والموقع)", action: "يربط البلاغ بإشارات العدادات الذكية ويحدد المحوّل المعطل على الخريطة", ctrl: "تصنيف بيانات البنية الحرجة (NCA CSCC / NDMO)" },
    { step: "4", sys: "FFMS (الفرق الميدانية)", action: "يرسل أمر العمل لجهاز الفني اللوحي مع الإحداثيات وخطوات السلامة", ctrl: "MDM + تشفير الجهاز + توثيق GPS وصورة قبل الإغلاق" },
    { step: "5", sys: "AMI / UDS (العدادات والبيانات)", action: "يؤكد عودة الخدمة ويجمع قراءات الاستهلاك الدقيقة من العداد الذكي", ctrl: "سلامة البيانات (Integrity) + Maker-Checker + HSM PKI" },
    { step: "6", sys: "SAP IS-U & FI-CA (الفوترة)", action: "يصدر الفاتورة ويحدّث الرصيد المالي والمدفوعات آلياً", ctrl: "فحص تعارضات SoD (SAP GRC ARA) + مراقبة EAM" },
    { step: "7", sys: "SCADA / DMS (الشبكة الحرجة)", action: "يراقب المحطات والقواطع عالية الجهد لحظياً خلف عزل كامل", ctrl: "Purdue Level 3.5 DMZ + Data Diode + NCA OTCC" }
  ];

  const ENERGY_CASES = [
    { id: "ec1", sys: "SAP C4C", q: "أخصائي كول سنتر يطلب صلاحية تصدير جدول كامل لـ 50,000 مشترك بالرياض إلى Excel بحجة «تسهيل المتابعة».", opts: ["رفض الطلب فوراً (مخالفة PDPL وتقليل البيانات) وتفعيل تقارير لوحة C4C المقيّدة مع DLP", "الموافقة بشرط إرساله على واتساب الفريق", "تعطيل تسجيل الدخول الموحد لتسريع التصدير"], ans: 0, exp: "تصدير قواعد بيانات المشتركين لملفات محلية أخطر ثغرة تسريب تحت PDPL؛ الحل تقارير داخل النظام بلا تصدير." },
    { id: "ec2", sys: "SAP Fiori", q: "فريق تقنية المعلومات أخفى أيقونة (Tile) «إلغاء الفواتير» من شاشة Fiori لموظف، فهل هذا كافٍ لإغلاق ملاحظة تدقيق SoD؟", opts: ["لا — يجب إزالة صلاحية الـ OData وكائنات PFCG من الخادم الخلفي وإعادة فحص SAP GRC ARA", "نعم — إخفاء الأيقونة يمنع الموظف تماماً", "نعم — مدقق NCA لا يفحص الخادم الخلفي"], ans: 0, exp: "إخفاء الـ Tile تجميلي فقط؛ تبقى الصلاحية مفعّلة في الخادم ويمكن استدعاؤها مباشرة." },
    { id: "ec3", sys: "FFMS", q: "فني ميداني استخدم جواله الشخصي لتشغيل تطبيق FFMS والتقط صور مواقع محطات كهرباء وحفظها في ألبوم الصور الشخصي (iCloud).", opts: ["مخالفة خطيرة لـ NCA ECC/CSCC — يلزم حصر FFMS في أجهزة شركة مُدارة بـ MDM مع Containerization ومنع الحفظ للألبوم", "مقبول طالما الجوال عليه رمز قفل", "غير مهم لأن الصور عادية"], ans: 0, exp: "صور المحطات وبيانات المشتركين يجب ألا تختلط بالتخزين السحابي الشخصي؛ إلزام MDM وعزل التطبيق ضروري." },
    { id: "ec4", sys: "UDS", q: "اكتشف التدقيق أن موظفاً في UDS عدّل قراءة عداد مجمع تجاري كبير يدوياً بدون أي موافقة مدير ولا سجل يوضح القيمة السابقة.", opts: ["فجوة سلامة بيانات واحتيال (High Risk) — إلزام Maker-Checker وتفعيل Audit Log غير قابل للتعديل مربوط بـ SIEM", "ملاحظة منخفضة لا تحتاج إجراء", "حذف السجلات القديمة حتى لا يظهر الفرق"], ans: 0, exp: "أي تعديل يدوي على الاستهلاك في UDS يمس الإيرادات مباشرة ويستوجب موافقة ثنائية وتتبعاً كاملاً." },
    { id: "ec5", sys: "SAP IS-U / FI-CA", q: "موظف تحصيل يمتلك صلاحية «إعفاء مديونية Write-Off» وصلاحية «صرف استرداد مالي» على نفس حسابه في FI-CA.", opts: ["تعارض SoD مالي حرج — إزالة إحدى الصلاحيتين (Remediation) عبر PFCG والتحقق بـ SAP GRC ARA", "طبيعي لتسريع خدمة العميل", "يكفي أخذ تعهد شفهي منه"], ans: 0, exp: "هذا تعارض فصل مهام كلاسيكي يتيح الاحتيال المالي المباشر ويجب فصله فوراً." },
    { id: "ec6", sys: "SCADA / OT", q: "مهندس شبكة يرغب بفتح منفذ مباشر من شبكة المكاتب (Level 4) إلى خادم SCADA بالمحطة (Level 2) لمتابعة الأعطال من مكتبه.", opts: ["رفض قاطع (مخالفة NCA OTCC ونموذج Purdue) — يُسمح فقط بنقل قراءة أحادية عبر Level 3.5 DMZ / Data Diode", "فتح المنفذ مؤقتاً لمدة سنة", "توصيل كابل شبكة مباشر بين المكتب والمحطة"], ans: 0, exp: "كسر حاجز Level 3.5 يعرّض المحطة الكهربائية لهجمات الفدية المنتشرة في شبكة المكاتب." },
    { id: "ec7", sys: "AMI Smart Grid", q: "أثناء مراجعة مشروع العدادات الذكية، وجدت أن نظام HES يسمح لأي مشغّل بإرسال أمر فصل لـ 100,000 عداد بدفعة واحدة بدون موافقة ثنائية.", opts: ["خطر وطني حرج — فرض حد أقصى للأوامر (Rate Limiting) وموافقة مزدوجة وتوقيع رقمي HSM للأوامر الجماعية", "ميزة ممتازة للسرعة ولا تحتاج ضابطاً", "الاكتفاء بكلمة مرور من 6 أرقام"], ans: 0, exp: "حماية أوامر الفصل الجماعي في AMI أساسية لمنع هجمات الإظلام الكهربائي." },
    { id: "ec8", sys: "GIS / OMS", q: "مقاول حفر خارجي طلب إرسال ملف خريطة GIS الكاملة لجميع كابلات ومحطات مدينة الرياض على بريده الشخصي.", opts: ["رفض — مشاركة جزء النطاق المحدد فقط بعد توقيع NDA وعبر بوابة آمنة بوسم سري وفق NCA CSCC وNDMO", "إرسال الخريطة كاملة بملف ZIP", "رفعها على رابط عام في Google Drive"], ans: 0, exp: "مبدأ الحاجة للمعرفة (Need-to-Know) وتصنيف البنية الحرجة يمنعان تسليم خرائط الشبكة كاملة لأطراف خارجية." },
    { id: "ec9", sys: "Vendor OT Access", q: "مورد صيانة محولات يطلب إبقاء حساب VPN مفتوحاً 24/7 طوال السنة لدخول شبكة OT متى احتاج.", opts: ["رفض — تفعيل وصول Just-in-Time (JIT) يُفتح بتذكرة معتمدة لساعات الصيانة فقط عبر OT Jump Host مسجّل", "الموافقة لتقليل التذاكر", "منحه كلمة مرور Root المشتركة"], ans: 0, exp: "الحسابات الدائمة للموردين داخل OT من أشهر أسباب اختراق محطات الطاقة عالمياً." },
    { id: "ec10", sys: "NCA OTCC Patching", q: "صدر تحديث أمان حرج لنظام ويندوز على محطة تحكم SCADA، وفريق IT يريد تطبيقه آلياً الليلة على كل المحطات فوراً.", opts: ["إيقاف التحديث الآلي — اختباره أولاً في بيئة معملية مطابقة (OT Staging) وتطبيقه عبر CAB في نافذة صيانة مخططة", "تثبيته فوراً بدون اختبار", "عدم تحديث أي نظام للأبد بدون ضوابط تعويضية"], ans: 0, exp: "في OT، التحديث غير المختبر قد يعطّل المحطة؛ الاختبار المعملي أو الضوابط التعويضية (عزل/IPS) هو النهج الصحيح." },
    { id: "ec11", sys: "SAP C4C + IS-U", q: "مطور يريد نسخ قاعدة بيانات المشتركين الحقيقية من SAP IS-U إلى بيئة الاختبار (QA) لتجربة ربط جديد مع C4C.", opts: ["رفض النسخ المكشوف — إلزام تعمية وإخفاء البيانات (Data Masking / Anonymization) قبل استخدامها في QA", "نسخها كما هي لأنها داخل الشركة", "إرسالها لمطور خارجي عبر البريد"], ans: 0, exp: "استخدام بيانات شخصية حقيقية في بيئات الاختبار يخالف PDPL وضوابط NCA ECC لفصل البيئات." },
    { id: "ec12", sys: "SIEM & Energy SOC", q: "ظهرت تنبيهات SIEM لمحاولة دخول لحساب مدير UDS الساعة 3 فجراً من دولة أجنبية بالتزامن مع محاولة فحص منفذ 502 (Modbus OT).", opts: ["حادث حرج (Impossible Travel + OT Recon) — عزل فوري للحساب والجهاز وتفعيل خطة PICERL وإبلاغ NCA وفق متطلبات الحوادث", "تجاهل التنبيه حتى الصباح", "إطفاء خادم SIEM لتقليل الإنذارات"], ans: 0, exp: "منفذ 502 هو بروتوكول التحكم الصناعي Modbus؛ ارتباطه بـ Impossible Travel يستدعي استجابة طوارئ فورية." }
  ];

  const ENERGY_TEMPLATES = [
    {
      id: "etpl_otcc",
      name: "قائمة تدقيق قطاع الطاقة (NCA OTCC & CSCC Audit Checklist)",
      badge: "الطاقة والبنية الحرجة",
      desc: "ملف Excel جاهز لتدقيق المحطات والأنظمة الحساسة: عزل IT/OT، نموذج Purdue، وصول الموردين، والمراقبة السلبية.",
      file: "Saudi_Energy_NCA_OTCC_CSCC_Audit_Checklist.csv",
      rows: [
        ["Control Ref", "Framework", "Energy Domain", "Requirement", "Target System", "Status", "Evidence Artifact", "Owner"],
        ["OTCC-1-1", "NCA OTCC", "OT Governance", "Independent OT Cybersecurity Roles & Asset Inventory", "SCADA / Substations", "Partially Implemented", "OT-CMDB-2026.xlsx", "OT Sec Lead"],
        ["OTCC-2-1", "NCA OTCC", "IT/OT Segmentation", "Purdue Level 3.5 Industrial DMZ & Data Diodes enforced", "SCADA / DMS / EMS", "Implemented", "DMZ-ARCH-DIAG.pdf", "OT Network"],
        ["OTCC-2-4", "NCA OTCC", "OT Remote Access", "No persistent vendor VPN; JIT PAM Jump Host with session recording", "Substations / RTU", "Not Implemented", "Pending PAM", "OT Ops & IAM"],
        ["OTCC-2-7", "NCA OTCC", "Passive Monitoring", "Passive OT IDS deployed (no aggressive active scanning on PLCs)", "Substation LAN", "Partially Implemented", "NOZOMI-RPT.pdf", "OT SOC"],
        ["CSCC-1-2", "NCA CSCC", "Critical Data", "GIS grid topology & AMI master keys classified & HSM-protected", "GIS / AMI HES", "Implemented", "HSM-AUDIT-01.pdf", "Crypto & GIS"],
        ["CSCC-2-5", "NCA CSCC", "Resilience", "Tested black-start / manual fallback & immutable OT backups", "EMS / DMS", "Implemented", "DR-GRID-DRILL.pdf", "Grid Ops"]
      ]
    },
    {
      id: "etpl_sod",
      name: "مصفوفة تعارضات الصلاحيات لقطاع الطاقة (SAP IS-U / Fiori / C4C / FFMS SoD)",
      badge: "SAP Utilities GRC",
      desc: "مصفوفة SoD متخصصة لشركات الكهرباء والمرافق تربط C4C وFFMS وUDS وSAP IS-U/FI-CA مع الضوابط التخفيفية.",
      file: "Utilities_SAP_ISU_C4C_FFMS_SoD_Matrix.csv",
      rows: [
        ["Rule ID", "Systems Involved", "Conflicting Function A", "Conflicting Function B", "Fraud / Compliance Risk", "Severity", "Recommended Mitigation"],
        ["UTL-01", "SAP IS-U / UDS", "Modify Meter Reading Manually", "Approve & Release Billing Invoice", "Unauthorized bill reduction / revenue loss", "Critical", "Separate Metering & Billing roles + Maker-Checker"],
        ["UTL-02", "SAP FI-CA", "Approve Debt Write-Off / Credit", "Execute Customer Refund Payout", "Fictitious refund embezzlement", "Critical", "Enforce SAP GRC ARA block + Treasury dual sign-off"],
        ["UTL-03", "SAP C4C + FFMS", "Create Service Reconnection Ticket", "Close Field Reconnection Without Payment", "Bypassing revenue collection controls", "High", "System-enforced payment validation API check"],
        ["UTL-04", "SAP Fiori + ERP", "Maintain Fiori Catalogs & Roles", "Approve Own Privileged Access Requests", "Self-assigned unauthorized OData privileges", "High", "Enforce ARM independent manager approval"],
        ["UTL-05", "SAP C4C", "View Subscriber PII (National ID)", "Bulk Export Unmasked Reports", "Mass PDPL data breach exposure", "Critical", "Disable bulk export + DLP + Data Masking"]
      ]
    },
    {
      id: "etpl_purdue",
      name: "سجل أصول وتقسيم نموذج Purdue للأنظمة (IT/OT Asset Matrix)",
      badge: "Purdue Architecture",
      desc: "قالب معماري يصنّف كل أنظمة شركة الطاقة (C4C، Fiori، FFMS، UDS، IS-U، AMI، SCADA) حسب مستويات Purdue وضوابطها.",
      file: "Saudi_Energy_Purdue_IT_OT_Asset_Inventory.csv",
      rows: [
        ["System Name", "Purdue Level", "Zone", "Primary Function", "Data Classification", "Governing Frameworks", "Key Security Controls"],
        ["SAP C4C", "Level 5 (Cloud)", "SaaS DMZ", "Call Center CRM & Subscriber Tickets", "Confidential / PII", "SDAIA PDPL, NCA CCC", "SSO/MFA, Masking, DLP, KSA Residency"],
        ["SAP Fiori", "Level 4 (IT)", "Corporate UX", "Unified SAP Web Launchpad & OData", "Confidential", "NCA ECC, SAP GRC", "WAF, TLS 1.3, Backend PFCG & S_SERVICE"],
        ["FFMS", "Level 4 (Mobile)", "Field Edge", "Field Crew Work Order Dispatch", "Confidential", "NCA ECC 2-5", "MDM Encryption, Remote Wipe, GPS Geofence"],
        ["UDS", "Level 4 / 3.5", "Utility Data", "Metering & Distribution Data Hub", "Restricted", "NCA ECC, CSCC", "Maker-Checker, Immutable SIEM Logs"],
        ["SAP IS-U / FI-CA", "Level 4 (Core)", "ERP Tier", "Utility Billing, Devices & Receivables", "Restricted", "NCA ECC, SAP GRC", "ARA SoD, EAM Firefighter, QA Masking"],
        ["GIS & OMS", "Level 4 / 3.5", "Operations", "Grid Asset Maps & Outage Pinpointing", "Secret / CNI", "NCA CSCC, NDMO", "Strict RBAC, Watermarking, DLP"],
        ["AMI / HES", "Level 2 / Field", "Smart Grid", "Smart Meter Telemetry & Remote Switch", "Critical OT", "NCA OTCC, CSCC", "HSM PKI Signing, Rate Limiting, Encryption"],
        ["SCADA / DMS / EMS", "Level 3 / 2 (OT)", "Control Center", "Real-Time Substation & Grid Control", "Top Critical OT", "NCA OTCC, CSCC", "Level 3.5 DMZ, Data Diode, Passive OT IDS, JIT PAM"]
      ]
    }
  ];

  function isEn() {
    if (document.documentElement.dir === "ltr") return true;
    if ((document.documentElement.lang || "").toLowerCase().indexOf("en") === 0) return true;
    return false;
  }

  const EnergyAcademy = {
    tab: "systems",
    activeSys: "all",
    answers: {},

    ensureState() {
      if (!window.App || !App.state) return;
      if (!App.state.energyCaseAns) App.state.energyCaseAns = {};
      this.answers = App.state.energyCaseAns;
    },

    downloadCSV(filename, rows) {
      const csv = "\uFEFF" + rows.map(r => r.map(v => '"' + String(v ?? "").replace(/"/g, '""') + '"').join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      if (window.App) App.toast("⬇️ تم تحميل قالب قطاع الطاقة: " + filename);
    },

    render() {
      this.ensureState();
      const en = isEn();
      const solved = ENERGY_CASES.filter(c => this.answers[c.id] === c.ans).length;
      const tabs = [
        ["systems", en ? "🏢 8 Core Energy Systems (Fiori/C4C/FFMS/UDS/SCADA)" : "🏢 الـ 8 أنظمة الأساسية (Fiori / C4C / FFMS / UDS / SCADA)"],
        ["flow", en ? "🔗 Call-to-Grid & Meter-to-Cash Flow" : "🔗 خريطة التكامل (من المكالمة إلى الشبكة)"],
        ["cases", (en ? "🧪 Energy Audit & GRC Lab" : "🧪 مختبر تدقيق أنظمة الطاقة") + ` (${solved}/${ENERGY_CASES.length})`],
        ["templates", en ? "📥 Energy Sector Templates (OTCC/SoD/Purdue)" : "📥 قوالب قطاع الطاقة (OTCC / SoD / Purdue)"]
      ];

      document.getElementById("content").innerHTML = `
        <div class="page-head no-i18n" dir="rtl" style="direction:rtl;text-align:right">
          <div>
            <h1>${en ? "⚡ Saudi Energy Systems & Critical Infrastructure Mastery" : "⚡ أكاديمية أنظمة الطاقة السعودية والبنية التحتية الحرجة"}</h1>
            <p>${en ? "Master the full Saudi Energy stack (SAP Fiori, C4C, FFMS, UDS, SAP IS-U, SCADA/DMS, AMI, GIS) from operations to NCA OTCC/CSCC & GRC auditing." : "إلمام كامل ببرامج وأنظمة قطاع الطاقة السعودي (Fiori، C4C، FFMS، UDS، SAP IS-U، SCADA، AMI، GIS) من التشغيل اليومي حتى التدقيق والأمن السيبراني."}</p>
          </div>
          <span class="badge badge-green">${en ? "Total Platform Value: 52,500+ SAR" : "القيمة الإجمالية للمنصة: 52,500+ ر.س"}</span>
        </div>
        <div class="tabs no-i18n" dir="rtl" style="direction:rtl;text-align:right">
          ${tabs.map(([k, lbl]) => `<button class="tab-btn ${this.tab===k?"active":""}" onclick="window.EnergyAcademy.tab='${k}';window.EnergyAcademy.render()">${lbl}</button>`).join("")}
        </div>
        <div id="energy-stage" class="no-i18n" dir="rtl" style="direction:rtl;text-align:right"></div>
      `;
      this.renderStage();
    },

    renderStage() {
      const stage = document.getElementById("energy-stage");
      if (!stage) return;
      if (this.tab === "systems") this.renderSystems(stage);
      else if (this.tab === "flow") this.renderFlow(stage);
      else if (this.tab === "cases") this.renderCases(stage);
      else this.renderTemplates(stage);
    },

    renderSystems(stage) {
      const en = isEn();
      stage.innerHTML = `
        <div class="card vault-hero" style="margin-bottom:14px">
          <div class="vault-stats">
            <div class="vstat"><span class="vstat-num">8 أنظمة</span><span class="vstat-lbl">${en ? "Core Utility IT & OT Stack" : "المنظومة الكاملة (IT & OT)"}</span></div>
            <div class="vstat"><span class="vstat-num">12 مجلداً</span><span class="vstat-lbl">${en ? "Full Encyclopedia Volumes" : "موسوعة المذاكرة الكاملة"}</span></div>
            <div class="vstat"><span class="vstat-num">${typeof EXAM_BANK !== "undefined" ? EXAM_BANK.length : 565}+</span><span class="vstat-lbl">${en ? "Scenario Exam Questions" : "سؤال سيناريو وتطبيق"}</span></div>
            <div class="vstat"><span class="vstat-num">52,500+ ر.س</span><span class="vstat-lbl">${en ? "Enterprise Academy Valuation" : "القيمة الإجمالية للمنصة"}</span></div>
          </div>
        </div>

        <div class="books-grid">
          ${ENERGY_SYSTEMS.map(s => `
            <div class="card book-card" style="border-top-color:var(--accent)">
              <div class="bk-top">
                <span class="bk-num">${s.code}</span>
                <span class="badge badge-green" dir="ltr">${s.regs}</span>
              </div>
              <h3 class="bk-title" dir="ltr" style="margin-top:4px">${s.name}</h3>
              <div class="bk-role">${s.arName} • <span dir="ltr">${s.layer}</span></div>
              <p class="bk-why">${en ? s.enRole : s.role}</p>
              <div class="ben-box" style="font-size:12.5px;margin-bottom:6px">
                <strong>🔄 دورة العمل اليومية:</strong> ${s.dailyFlow}
              </div>
              <details class="bk-details" open>
                <summary>🛡️ زاوية الأمن السيبراني وتدقيق الـ GRC</summary>
                <ul class="bk-ch-list">
                  ${s.secGrc.map(pt => `<li>${pt}</li>`).join("")}
                </ul>
              </details>
            </div>
          `).join("")}
        </div>
      `;
    },

    renderFlow(stage) {
      stage.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0">🔗 كيف تترابط أنظمة السعودية للطاقة من مكالمة العميل حتى محطة الكهرباء؟</h3>
          <p style="font-size:13px;color:var(--muted);margin-top:0">إتقانك لهذا المسار المتكامل يجعلك تتكلم في المقابلات كـ <strong>أخصائي أمن وGRC فاهم لعمليات الطاقة الفعلية</strong> وليس حافظاً نظرياً:</p>
          <div style="display:grid;gap:10px;margin-top:12px">
            ${DATA_FLOW_HOPS.map(h => `
              <div class="ben-box" style="border-right:4px solid var(--accent);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
                <div style="flex:1;min-width:240px">
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
                    <span class="bk-num">المرحلة ${h.step}</span>
                    <strong>${h.sys}</strong>
                  </div>
                  <div style="font-size:13px">${h.action}</div>
                </div>
                <div style="flex:1;min-width:240px;background:var(--surface);padding:8px 10px;border-radius:8px;border:1px solid var(--border);font-size:12.5px">
                  <strong style="color:#059669">🛡️ ضابط الأمن والـ GRC في هذه النقطة:</strong><br>${h.ctrl}
                </div>
              </div>
            `).join("")}
          </div>
          <div class="callout" style="margin-top:14px;margin-bottom:0">
            <strong>💡 افتح المجلد 11 والمجلد 12</strong> داخل «مكتبة الـ 25 كتاباً والـ PDF ← الموسوعة المدمجة» لقراءة الشرح الكامل مع نموذج Purdue وجدول تعارضات الـ SoD وطباعتهما كـ PDF.
          </div>
        </div>
      `;
    },

    renderCases(stage) {
      const solved = ENERGY_CASES.filter(c => this.answers[c.id] === c.ans).length;
      stage.innerHTML = `
        <div class="card" style="margin-bottom:12px">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
            <strong>🧪 12 سيناريو تدقيق وأمن سيبراني واقعي على أنظمة الطاقة السعودية</strong>
            <span class="badge badge-green">درجتك: ${solved} / ${ENERGY_CASES.length}</span>
          </div>
        </div>
        <div style="display:grid;gap:12px">
          ${ENERGY_CASES.map((c, idx) => {
            const picked = this.answers[c.id];
            const hasAns = picked !== undefined;
            const isOk = hasAns && picked === c.ans;
            return `
              <div class="card" style="border-right:4px solid ${!hasAns ? "var(--border)" : (isOk ? "#059669" : "#dc2626")}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
                  <strong style="color:var(--accent)">حالة #${idx + 1} • ${c.sys}</strong>
                  ${hasAns ? `<span class="badge ${isOk ? "badge-green" : ""}">${isOk ? "✅ قرار احترافي صحيح" : "❌ راجع التحليل"}</span>` : `<span class="badge">بانتظار قرارك</span>`}
                </div>
                <p style="margin:4px 0 10px;font-size:13.5px;line-height:1.7">${c.q}</p>
                <div style="display:grid;gap:6px">
                  ${c.opts.map((op, oi) => `
                    <button class="btn btn-sm ${picked===oi ? "btn-primary" : ""}" style="text-align:right;justify-content:flex-start" onclick="window.EnergyAcademy.answerCase('${c.id}', ${oi}, ${c.ans})">${op}</button>
                  `).join("")}
                </div>
                ${hasAns ? `<div class="iv-ans" style="margin-top:10px"><strong>💡 التوجيه التنفيذي:</strong> ${c.exp}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      `;
    },

    answerCase(id, oi, correct) {
      this.ensureState();
      const prevOk = this.answers[id] === correct;
      this.answers[id] = oi;
      App.state.energyCaseAns = this.answers;
      if (oi === correct && !prevOk && window.App) {
        App.addXP(15);
        App.toast("⚡ قرار أمني ممتاز لقطاع الطاقة (+15 XP)");
      }
      if (window.App) App.save();
      this.render();
    },

    renderTemplates(stage) {
      stage.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0">📥 قوالب قطاع الطاقة والبنية التحتية الحرجة (Excel CSV جاهزة للعمل والبورتفوليو)</h3>
          <div class="resource-card-list">
            ${ENERGY_TEMPLATES.map(t => `
              <div class="resource-row">
                <div style="flex:1;min-width:240px">
                  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                    <strong>${t.name}</strong>
                    <span class="badge badge-green">${t.badge}</span>
                  </div>
                  <div style="font-size:12.5px;color:var(--muted);margin-top:4px">${t.desc}</div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="window.EnergyAcademy.downloadEnergyTpl('${t.id}')">⬇️ تحميل القالب</button>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    },

    downloadEnergyTpl(id) {
      const t = ENERGY_TEMPLATES.find(x => x.id === id);
      if (t) this.downloadCSV(t.file, t.rows);
    },

    syncNavLabel() {
      const btn = document.querySelector('.nav-item[data-view="energy-stack"]');
      if (!btn) return;
      btn.innerHTML = isEn()
        ? "<span>&#9889;</span> Saudi Energy Stack (SEC Pro)"
        : "<span>&#9889;</span> أنظمة الطاقة السعودية (SEC)";
    },

    mountNav() {
      const navMenu = document.querySelector(".nav-menu");
      const target = navMenu && (navMenu.querySelector('[data-view="bootcamp"]') || navMenu.querySelector('[data-view="grc-workspace"]'));
      if (navMenu && target && !navMenu.querySelector('[data-view="energy-stack"]')) {
        const btn = document.createElement("button");
        btn.className = "nav-item no-i18n";
        btn.dataset.view = "energy-stack";
        btn.addEventListener("click", () => App.navigate("energy-stack"));
        target.insertAdjacentElement("afterend", btn);
      }
      this.syncNavLabel();
    }
  };

  window.EnergyAcademy = EnergyAcademy;

  // ===== 5. UPGRADE VALUATION ENGINE TO 52,500+ SAR =====
  if (window.StudyLibrary && StudyLibrary.calcBookStats) {
    const prevCalc = StudyLibrary.calcBookStats.bind(StudyLibrary);
    StudyLibrary.calcBookStats = function () {
      const s = prevCalc();
      const energyItems = [
        { label: "أكاديمية أنظمة الطاقة السعودية (Fiori, C4C, FFMS, UDS, IS-U, SCADA, AMI, GIS)", sar: 9500 },
        { label: "مسار حماية البنية الحرجة (المجلد 11 & 12 + نموذج Purdue + NCA OTCC/CSCC)", sar: 7500 },
        { label: "مختبر تدقيق قطاع الطاقة (12 سيناريو) + 60 سؤال اختبار تخصصي (565+ إجمالاً)", sar: 5500 },
        { label: "قوالب الطاقة التنفيذية (OTCC/CSCC + Utilities SAP SoD + Purdue CMDB)", sar: 4500 }
      ];
      s.breakdown = s.breakdown.concat(energyItems);
      s.grandTotalSar = s.breakdown.reduce((sum, x) => sum + x.sar, 0);
      return s;
    };
  }

  if (window.ExecBootcamp && ExecBootcamp.render) {
    const prevBc = ExecBootcamp.render.bind(ExecBootcamp);
    ExecBootcamp.render = function () {
      prevBc();
      const badge = document.querySelector("#content .page-head .badge-green");
      if (badge) badge.textContent = isEn() ? "Total Platform Value: 52,500+ SAR" : "القيمة الإجمالية للمنصة: 52,500+ ر.س";
    };
  }

  // ===== 6. HOOK INTO APP NAVIGATION & LANGUAGE OBSERVER =====
  if (window.App) {
    const origInit = App.init.bind(App);
    App.init = function () {
      origInit();
      EnergyAcademy.mountNav();
    };
    const origNav = App.navigate.bind(App);
    App.navigate = function (view) {
      if (view === "energy-stack") {
        document.body.classList.remove("mobile-nav-open");
        this.view = "energy-stack";
        this.activeLessonId = null;
        clearInterval(this.drillTimer);
        document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === "energy-stack"));
        EnergyAcademy.render();
        return;
      }
      origNav(view);
      EnergyAcademy.mountNav();
    };
  }

  const obs = new MutationObserver(() => {
    EnergyAcademy.mountNav();
    if (window.App && App.view === "energy-stack") EnergyAcademy.render();
  });
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["dir", "lang"] });
  setTimeout(() => EnergyAcademy.mountNav(), 200);
})();
