// Encode only at an HTML boundary so notes and backups retain their original text.
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
}

function localDateKey(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

function localWeekKey(date = new Date()) {
  const start = new Date(date);
  start.setDate(start.getDate() - start.getDay());
  return localDateKey(start);
}

const academyStorage = {
  pending: new Map(),
  getItem(key) {
    if (this.pending.has(key)) return this.pending.get(key);
    try { return localStorage.getItem(key); } catch { return null; }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value);
      this.pending.delete(key);
    } catch {
      this.pending.set(key, value);
      window.App?.toast("تعذر الحفظ الدائم. بيانات هذه الجلسة متاحة للتصدير من الإعدادات.");
    }
  },
  removeItem(key) {
    try { localStorage.removeItem(key); this.pending.delete(key); }
    catch { this.pending.set(key, null); }
  }
};

// Record fields form an allowlist. Dynamic maps validate every value and key.
function restoreAcademyState(raw) {
  const record = x => x !== null && typeof x === "object" && !Array.isArray(x);
  function requireValue(condition) {
    if (!condition) throw new TypeError("Invalid academy backup");
  }
  function mapOf(valueType) { return {map: valueType}; }
  function listOf(valueType) { return [valueType]; }
  const score = {ok: "number", tot: "number"};
  const history = {date: "string", domain: "string", correct: "number", total: "number", pct: "number",
    fullSecurityMock: "boolean?", domStats: {map: score, optional: true}};
  const day = {date: "string", done: mapOf("boolean")};
  const schema = {
    schemaVersion: "number", studentName: "string", theme: "string", lang: "string",
    fontScale: "number", arPeek: "boolean", passThreshold: "number", freeMode: "boolean",
    ttsRate: "number", xp: "number", streak: "number", weeklyMinutes: "number",
    lastActiveDate: "string", weekKey: "string", completedLessons: mapOf("number"),
    lastStudy: {kind: "string", key: "string", page: "number"},
    risks: listOf({id: "number", asset: "string", threat: "string", owner: "string", treatment: "string", l: "number", i: "number"}),
    ropa: listOf({id: "number", activity: "string", data: "string", basis: "string", retention: "string", transfer: "string"}),
    customCards: listOf({front: "string", back: "string", ar: "string", desc: "string?"}),
    cardProgress: mapOf({box: "number", next: "number"}),
    examHistory: listOf(history), dailyHabits: day, priorityDaily: day
  };
  for (const k of ["bookmarks","mistakes","seenExamQuestions","masteredAcronyms","roadmapDone","readChapters","doneCourses","practicedInterviews","completedTools"]) schema[k] = listOf("string");
  for (const k of ["bookNotes","bookStatus","notes","ncaStatus","lessonVideos","caseAnswers","storylineDone"]) schema[k] = mapOf("string");
  for (const k of ["pdplStatus","marketChecks"]) schema[k] = mapOf("boolean");
  for (const k of ["energyCaseAns","mlLabAns"]) schema[k] = mapOf("number");
  function read(value, type) {
    if (typeof type === "string") {
      requireValue(typeof value === type.replace("?", "") && (typeof value !== "number" || Number.isFinite(value)));
      return value;
    }
    if (Array.isArray(type)) {
      requireValue(Array.isArray(value));
      return value.map(v => read(v, type[0]));
    }
    requireValue(record(value));
    const out = Object.create(null);
    if (type.map) {
      for (const [k,v] of Object.entries(value)) {
        requireValue(!["constructor","prototype","__proto__"].includes(k));
        out[k] = read(v,type.map);
      }
    } else {
      for (const [k,t] of Object.entries(type)) {
        if (!(k in value) && (t === "boolean?" || t === "string?" || t.optional)) continue;
        requireValue(Object.hasOwn(value,k));
        out[k] = read(value[k],t);
      }
    }
    return out;
  }
  requireValue(record(raw) && Object.keys(raw).some(k => Object.hasOwn(DEFAULT_STATE,k)));
  requireValue(raw.schemaVersion === undefined || [1,2,3].includes(raw.schemaVersion));
  const result = JSON.parse(JSON.stringify(DEFAULT_STATE));
  for (const [k,v] of Object.entries(raw)) {
    if (!Object.hasOwn(schema,k)) continue;
    const validated = read(v,schema[k]);
    result[k] = record(result[k]) ? Object.assign(Object.create(null),result[k],validated) : validated;
  }
  for (const h of result.examHistory) {
    requireValue(h.total > 0 && h.correct >= 0 && h.correct <= h.total);
    if (h.fullSecurityMock) requireValue(SECURITY_DOMAINS.every(d => h.domStats?.[d]?.tot > 0));
  }
  if (raw.weekKey !== localWeekKey()) result.weeklyMinutes = 0;
  result.weekKey = localWeekKey();
  result.schemaVersion = 3;
  return result;
}

if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

document.addEventListener("keydown", event => {
  if (event.key !== "Tab") return;
  const modal = document.querySelector('[aria-modal="true"]:not(.hidden)');
  if (!modal) return;
  const controls = modal.querySelectorAll("button:not(:disabled), input:not(:disabled), a[href], [tabindex='0']");
  const first = controls[0], last = controls[controls.length - 1];
  if (first && event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (last && !event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});
