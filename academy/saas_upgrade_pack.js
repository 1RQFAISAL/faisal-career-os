(function () {
  if (window.__MINIMAL_UNI_V5__) return;
  window.__MINIMAL_UNI_V5__ = true;

  ["saas-upgrade-pack-css", "minimal-clean-ui-css"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.remove();
  });

  var css = document.createElement("style");
  css.id = "minimal-clean-ui-css";
  css.textContent = [
    "code, .ltr-iso { unicode-bidi: isolate; direction: ltr; display: inline-block; }",
    ".min-hidden { display: none !important; }",
    ".min-docked { position: static !important; bottom: auto !important; left: auto !important; right: auto !important; transform: none !important; margin: 28px auto 14px !important; width: fit-content !important; z-index: 1 !important; opacity: 0.65; }",
    ".nav-menu { display: flex; flex-direction: column; gap: 4px; }",
    ".nav-item { padding: 10px 12px !important; border-radius: 10px !important; font-size: 13.5px !important; }",
    ".min-more-wrap { margin-top: 10px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 8px; }",
    ".min-more-wrap > summary { list-style: none; cursor: pointer; font-size: 12.5px; font-weight: 600; color: rgba(255,255,255,0.68); padding: 9px 12px; border-radius: 9px; display: flex; align-items: center; justify-content: space-between; user-select: none; }",
    ".min-more-wrap > summary::-webkit-details-marker { display: none; }",
    ".min-more-wrap > summary:hover { background: rgba(255,255,255,0.07); color: #fff; }",
    ".min-more-wrap > summary::after { content: '◂'; font-size: 11px; transition: transform 0.15s; }",
    ".min-more-wrap[open] > summary::after { transform: rotate(-90deg); }",
    ".min-more-body { display: flex; flex-direction: column; gap: 2px; padding-top: 4px; }",
    ".min-more-body .nav-item { font-size: 12.5px !important; padding: 7px 12px !important; opacity: 0.88; }",
    "#content { max-width: 1080px; margin: 0 auto; }",
    ".min-pulse-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 16px; margin: 12px 0 14px; border-radius: 14px; border: 1px solid var(--border, #e2e8f0); border-right: 4px solid #10b981; background: var(--surface, #fff); }",
    ".min-pulse-text { font-size: 13.5px; font-weight: 600; line-height: 1.7; color: var(--text, #0f172a); }",
    ".card, .kpi-card, .stat-card { border-radius: 14px !important; box-shadow: 0 1px 3px rgba(15,23,42,0.05) !important; }",
    ".book-badges .badge:nth-of-type(n+3), .card-badges .badge:nth-of-type(n+3) { display: none !important; }"
  ].join("\n");
  document.head.appendChild(css);

  var QUOTES = [
    "35 دقيقة تركيز يومياً تصنع فارقاً مهنياً كبيراً خلال 90 يوماً — الاستمرارية تغلب الحماس المؤقت.",
    "كل درس تجتاز بوابته بنسبة 80% وكل تذكرة عمل تحفظها في ملف أعمالك تقرّبك خطوة حقيقية من الوظيفة القوية.",
    "خبرتك العملية الميدانية + علوم الحاسب + شهادة Security+ + فهم NCA/PDPL مزيج نادر يطلبه سوق الرياض.",
    "لا تنتظر الكمال لتبدأ؛ أنجز مراجعة 5 أسئلة ودرساً واحداً اليوم والباقي يتدحرج معك تلقائياً.",
    "الخطأ في المحاكي اليوم يعني إجابة صحيحة ومضمونة في يوم الاختبار والمقابلة."
  ];
  var quoteIdx = Math.floor(Math.random() * QUOTES.length);

  var CUSTOM_TABS = [
    { view: "uni-course", label: "🎓 المقرر الجامعي (30 درساً)" },
    { view: "work-tickets", label: "🧪 معمل تذاكر العمل" },
    { view: "my-portfolio", label: "💼 ملف أعمالي" }
  ];

  var CORE_SLOTS = [
    { label: "🏠 الرئيسية", rx: /dashboard|home|رئيسية|لوحة التحكم/i },
    { label: "🎓 المقرر الجامعي (30 درساً)", rx: /^uni-course$/i },
    { label: "🧪 معمل تذاكر العمل", rx: /^work-tickets$/i },
    { label: "⏱️ الاختبارات", rx: /exam|quiz|sim|mock|test|practice|اختبار|محاكي/i },
    { label: "💼 ملف أعمالي", rx: /^my-portfolio$/i },
    { label: "🤖 المدرب الذكي", rx: /ai|coach|ml|مدرب/i }
  ];

  var isUpdating = false;

  function ensureCustomTabs(menu) {
    CUSTOM_TABS.forEach(function (t) {
      if (menu.querySelector('[data-view="' + t.view + '"]')) return;
      var btn = document.createElement("button");
      btn.className = "nav-item no-i18n";
      btn.dataset.view = t.view;
      btn.dataset.origLabel = t.label;
      btn.innerHTML = t.label;
      btn.addEventListener("click", function () {
        if (window.App && typeof App.navigate === "function") App.navigate(t.view);
      });
      menu.appendChild(btn);
    });
  }

  function simplifySidebar() {
    var menu = document.querySelector(".nav-menu") || document.querySelector("aside nav");
    if (!menu || isUpdating) return;
    isUpdating = true;

    try {
      ensureCustomTabs(menu);

      var moreWrap = menu.querySelector("#min-more-wrap");
      if (!moreWrap) {
        moreWrap = document.createElement("details");
        moreWrap.id = "min-more-wrap";
        moreWrap.className = "min-more-wrap";
        moreWrap.innerHTML = "<summary>📂 أدوات ومراجع إضافية</summary><div class=\"min-more-body\"></div>";
        menu.appendChild(moreWrap);
      }
      var moreBody = moreWrap.querySelector(".min-more-body");

      var allBtns = Array.prototype.slice.call(menu.querySelectorAll("button.nav-item, a.nav-item, [data-view]"))
        .filter(function (el) { return el.tagName === "BUTTON" || el.tagName === "A"; });

      var corePicked = new Array(CORE_SLOTS.length);
      var used = [];
      var extras = [];

      allBtns.forEach(function (btn) {
        if (used.indexOf(btn) !== -1) return;
        used.push(btn);
        var v = String(btn.dataset.view || "");
        if (v === "uni-syllabus") { btn.remove(); return; }
        var t = String(btn.dataset.origLabel || btn.textContent || "").trim();
        if (!btn.dataset.origLabel) btn.dataset.origLabel = t;
        var hay = v + " " + t;

        var matchedSlot = -1;
        for (var i = 0; i < CORE_SLOTS.length; i++) {
          if (!corePicked[i] && (CORE_SLOTS[i].rx.test(v) || CORE_SLOTS[i].rx.test(hay))) {
            matchedSlot = i;
            break;
          }
        }

        if (matchedSlot !== -1) {
          corePicked[matchedSlot] = btn;
          if (btn.textContent.trim() !== CORE_SLOTS[matchedSlot].label) {
            btn.innerHTML = CORE_SLOTS[matchedSlot].label;
          }
        } else {
          if (/أنظمة الطاقة السعودية\s*\(SEC\)/i.test(t)) btn.innerHTML = "<span>⚡</span> أمن الطاقة والمرافق";
          else if (/FAISAL\s+STORYLINE/i.test(t)) btn.innerHTML = "<span>🎬</span> المسار التنفيذي";
          extras.push(btn);
        }
      });

      corePicked.filter(Boolean).forEach(function (btn) {
        menu.insertBefore(btn, moreWrap);
      });
      extras.forEach(function (btn) {
        if (btn.parentNode !== moreBody) moreBody.appendChild(btn);
      });
      moreWrap.style.display = extras.length > 0 ? "" : "none";
    } finally {
      isUpdating = false;
    }
  }

  function cleanTopAndFooter() {
    document.querySelectorAll("div, footer, aside, section, span").forEach(function (el) {
      if (el.dataset && el.dataset.minDocked) return;
      var txt = (el.textContent || "").trim();
      if (txt.length > 0 && txt.length < 120 && /VERIFIED/i.test(txt) && /created\s+by/i.test(txt)) {
        var cs = window.getComputedStyle(el);
        if (cs.position === "fixed" || cs.position === "sticky") {
          el.classList.add("min-docked");
          el.dataset.minDocked = "1";
          var main = document.querySelector("main") || document.getElementById("content");
          if (main && main.parentNode) main.parentNode.appendChild(el);
        }
      }
    });

    var topBtns = Array.prototype.slice.call(document.querySelectorAll("button")).filter(function (b) {
      return !b.closest("#content") && !b.closest(".nav-menu") && !b.closest("aside");
    });
    var arBtn = topBtns.find(function (b) { return /^ع(\s*✓)?$/.test((b.textContent || "").trim()); });
    var enBtn = topBtns.find(function (b) { return /^(EN|AR)$/i.test((b.textContent || "").trim()); });
    if (arBtn && enBtn && arBtn !== enBtn) arBtn.classList.add("min-hidden");
  }

  window.__nextMinQuote = function () {
    quoteIdx = (quoteIdx + 1) % QUOTES.length;
    var el = document.getElementById("min-pulse-qtext");
    if (el) el.textContent = "«" + QUOTES[quoteIdx] + "»";
  };

  function simplifyDashboard() {
    var content = document.getElementById("content");
    if (!content) return;
    if (window.App && App.view && App.view !== "dashboard") return;

    var container = (content.children.length === 1 && content.firstElementChild.children.length > 1)
      ? content.firstElementChild
      : content;

    var hasNativePulse = false;
    Array.prototype.slice.call(container.children).forEach(function (el) {
      var tx = el.textContent || "";
      if (/نبض اليوم/.test(tx) && el.id !== "min-pulse-bar") {
        hasNativePulse = true;
        el.classList.remove("min-hidden");
        el.querySelectorAll("button").forEach(function (b) {
          if (/السوق والرواتب/.test(b.textContent || "")) b.classList.add("min-hidden");
        });
      } else if (/بوصلة الأولويات/.test(tx) && !/نبض اليوم/.test(tx) && !/إتقان المنهج/.test(tx)) {
        el.classList.add("min-hidden");
      }
    });

    if (!hasNativePulse && !document.getElementById("min-pulse-bar") && container.firstElementChild) {
      var bar = document.createElement("div");
      bar.id = "min-pulse-bar";
      bar.className = "min-pulse-bar";
      bar.innerHTML =
        '<div>' +
          '<div style="font-size:11.5px;font-weight:700;color:#059669;margin-bottom:2px">☀️ نبض اليوم</div>' +
          '<div id="min-pulse-qtext" class="min-pulse-text">«' + QUOTES[quoteIdx] + '»</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button type="button" class="btn btn-primary btn-sm" onclick="App.navigate(\'uni-course\')">🎓 ابدأ المقرر (30 درساً)</button>' +
          '<button type="button" class="btn btn-sm" onclick="window.__nextMinQuote()">🔄 جرعة أخرى</button>' +
        '</div>';
      container.firstElementChild.insertAdjacentElement("afterend", bar);
    }
  }

  function hookAppNav() {
    if (!window.App || typeof App.navigate !== "function" || App.__uniV5Hooked) return;
    App.__uniV5Hooked = true;
    var origNav = App.navigate.bind(App);
    App.navigate = function (view) {
      if (view === "uni-course" || view === "work-tickets" || view === "my-portfolio") {
        document.body.classList.remove("mobile-nav-open");
        this.view = view;
        this.activeLessonId = null;
        clearInterval(this.drillTimer);
        document.querySelectorAll(".nav-item").forEach(function (b) {
          b.classList.toggle("active", b.dataset.view === view);
        });
        if (window.UniAcademy) {
          if (view === "uni-course") window.UniAcademy.renderCourse();
          else if (view === "work-tickets") window.UniAcademy.renderTickets();
          else if (view === "my-portfolio") window.UniAcademy.renderPortfolio();
        }
        return;
      }
      origNav(view);
      setTimeout(runAll, 60);
    };
  }

  function runAll() {
    hookAppNav();
    simplifySidebar();
    cleanTopAndFooter();
    simplifyDashboard();
  }

  var tmr = null;
  var mo = new MutationObserver(function () {
    if (isUpdating) return;
    clearTimeout(tmr);
    tmr = setTimeout(runAll, 120);
  });

  function boot() {
    runAll();
    var c = document.getElementById("content");
    if (c) mo.observe(c, { childList: true });
    setTimeout(runAll, 350);
    setTimeout(runAll, 900);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else setTimeout(boot, 160);
})();
