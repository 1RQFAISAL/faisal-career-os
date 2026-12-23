/**
 * Faisal Career OS — Automatic Background Google Sign-In + Firestore Sync
 * -----------------------------------------------------------------------
 * - Keeps localStorage as the instant, zero-latency offline cache.
 * - Automatically syncs all Career OS progress across Hub, Academy,
 *   StudyHub, and Lab on the same origin via Firestore.
 * - NO manual Export/Import JSON buttons required.
 */

const SDK_VERSION = "10.14.1";
const SYNC_META_KEY = "faisal_career_os_sync_meta_v1";
const EXCLUDED_KEYS = new Set([SYNC_META_KEY]);
const EXCLUDED_PREFIXES = ["firebase:", "faisal_sync_"];

const cfg = window.FAISAL_FIREBASE_CONFIG || {};
const isConfigured = Boolean(
  cfg.apiKey &&
  cfg.authDomain &&
  cfg.projectId &&
  !String(cfg.apiKey).startsWith("YOUR_")
);

// Public bridge so Settings modals or Hub cards can trigger Sign-In / Sign-Out / status reads
const listeners = new Set();
const state = {
  configured: isConfigured,
  status: isConfigured ? "initializing" : "offline_unconfigured",
  user: null,
  lastSyncedAt: null,
  error: null,
};

function notify() {
  renderBadge();
  listeners.forEach((fn) => {
    try { fn({ ...state }); } catch {}
  });
}

function getSyncMeta() {
  try {
    return JSON.parse(localStorage.getItem(SYNC_META_KEY) || '{"updatedAt":0}');
  } catch {
    return { updatedAt: 0 };
  }
}

function setSyncMeta(patch) {
  try {
    const next = { ...getSyncMeta(), ...patch };
    rawSetItem(SYNC_META_KEY, JSON.stringify(next));
    return next;
  } catch {
    return patch;
  }
}

function shouldSyncKey(key) {
  if (!key || EXCLUDED_KEYS.has(key)) return false;
  for (const prefix of EXCLUDED_PREFIXES) {
    if (key.startsWith(prefix)) return false;
  }
  return true;
}

function readAllSyncableStorage() {
  const data = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (shouldSyncKey(k)) {
      const v = localStorage.getItem(k);
      if (typeof v === "string" && v.length < 450000) {
        data[k] = v;
      }
    }
  }
  return data;
}

// Keep raw methods to prevent feedback loops when applying remote snapshots
const rawSetItem = Storage.prototype.setItem.bind(localStorage);
const rawRemoveItem = Storage.prototype.removeItem.bind(localStorage);
let applyingRemote = false;
let pushTimer = null;
let firestoreApi = null;
let authApi = null;
let docRef = null;
let unsubscribeSnapshot = null;

function schedulePush() {
  if (applyingRemote || !state.user || !docRef || !firestoreApi) return;
  const now = Date.now();
  setSyncMeta({ updatedAt: now });
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => pushToCloud(now), 900);
}

async function pushToCloud(ts = Date.now()) {
  if (!state.user || !docRef || !firestoreApi) return;
  if (!navigator.onLine) {
    state.status = "offline_cached";
    notify();
    return;
  }
  try {
    state.status = "syncing";
    state.error = null;
    notify();
    const payload = {
      updatedAt: ts,
      updatedFrom: location.pathname || "/",
      email: state.user.email || "",
      storage: readAllSyncableStorage(),
    };
    await firestoreApi.setDoc(docRef, payload, { merge: true });
    state.status = "synced";
    state.lastSyncedAt = ts;
    setSyncMeta({ updatedAt: ts, lastSyncedAt: ts });
    notify();
  } catch (err) {
    state.status = navigator.onLine ? "error" : "offline_cached";
    state.error = err?.message || "Sync failed";
    notify();
  }
}

function applyRemoteSnapshot(remote) {
  if (!remote || typeof remote !== "object") return;
  const localMeta = getSyncMeta();
  const remoteTs = Number(remote.updatedAt || 0);
  const localTs = Number(localMeta.updatedAt || 0);

  if (remoteTs > localTs && remote.storage && typeof remote.storage === "object") {
    applyingRemote = true;
    try {
      for (const [k, v] of Object.entries(remote.storage)) {
        if (shouldSyncKey(k) && typeof v === "string") {
          rawSetItem(k, v);
        }
      }
      setSyncMeta({ updatedAt: remoteTs, lastSyncedAt: remoteTs });
      state.lastSyncedAt = remoteTs;
      window.dispatchEvent(new CustomEvent("faisal-cloud-sync-applied", { detail: { updatedAt: remoteTs } }));
    } finally {
      applyingRemote = false;
    }
  } else if (localTs > remoteTs) {
    pushToCloud(localTs);
  }
}

// Intercept localStorage writes on same origin for automatic background sync
Storage.prototype.setItem = function (key, value) {
  rawSetItem(key, value);
  if (this === localStorage && !applyingRemote && shouldSyncKey(key)) {
    schedulePush();
  }
};

Storage.prototype.removeItem = function (key) {
  rawRemoveItem(key);
  if (this === localStorage && !applyingRemote && shouldSyncKey(key)) {
    schedulePush();
  }
};

// Minimal floating Cloud Sync pill (bottom-left so it never overlaps sticky nav/bottom bars)
function ensureBadgeEl() {
  let el = document.getElementById("faisal-sync-pill");
  if (el) return el;
  el = document.createElement("div");
  el.id = "faisal-sync-pill";
  el.setAttribute("dir", "ltr");
  el.style.cssText = [
    "position:fixed",
    "bottom:14px",
    "left:14px",
    "z-index:9990",
    "display:inline-flex",
    "align-items:center",
    "gap:8px",
    "padding:7px 12px",
    "border-radius:999px",
    "font-family:Inter,system-ui,-apple-system,sans-serif",
    "font-size:11.5px",
    "font-weight:600",
    "background:rgba(15,23,42,0.88)",
    "color:#e2e8f0",
    "border:1px solid rgba(148,163,184,0.28)",
    "backdrop-filter:blur(10px)",
    "-webkit-backdrop-filter:blur(10px)",
    "box-shadow:0 8px 24px -8px rgba(0,0,0,0.55)",
    "cursor:pointer",
    "transition:all 0.2s ease",
  ].join(";");
  el.addEventListener("click", handlePillClick);
  document.body.appendChild(el);
  return el;
}

function formatAgo(ts) {
  if (!ts) return "";
  const sec = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (sec < 10) return "just now";
  if (sec < 60) return `${sec}s ago`;
  const min = Math.round(sec / 60);
  if (min < 60) return `${min}m ago`;
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function renderBadge() {
  if (!document.body) return;
  const el = ensureBadgeEl();
  let dot = "#94a3b8";
  let label = "Offline Cache";

  if (!state.configured) {
    dot = "#f59e0b";
    label = "Offline Cache · Paste Firebase keys to sync";
    el.title = "Edit firebase-config.js in the repo root to enable Google Sign-In & Firestore auto-sync.";
  } else if (state.status === "initializing") {
    dot = "#38bdf8";
    label = "Connecting Cloud Sync…";
  } else if (state.status === "signed_out") {
    dot = "#38bdf8";
    label = "Sign in with Google · Auto-Sync";
    el.title = "Click to sign in with Google and sync progress across all devices.";
  } else if (state.status === "syncing") {
    dot = "#f59e0b";
    label = "Syncing to Firestore…";
  } else if (state.status === "synced") {
    dot = "#10b981";
    const name = state.user?.displayName?.split(" ")[0] || state.user?.email || "Synced";
    label = `Synced · ${name}${state.lastSyncedAt ? ` (${formatAgo(state.lastSyncedAt)})` : ""}`;
    el.title = `Signed in as ${state.user?.email || ""}. Click to sync now (or shift+click to sign out).`;
  } else if (state.status === "offline_cached") {
    dot = "#f59e0b";
    label = "Offline Cache · Will sync online";
  } else if (state.status === "error") {
    dot = "#ef4444";
    label = "Sync paused · Using Offline Cache";
    el.title = state.error || "Check Firebase Authorized Domains / Firestore rules.";
  }

  el.innerHTML = `<span style="width:8px;height:8px;border-radius:999px;background:${dot};box-shadow:0 0 8px ${dot};display:inline-block;flex-shrink:0;"></span><span>${label}</span>`;
}

async function handlePillClick(e) {
  if (!state.configured) {
    alert(
      "Firebase Cloud Sync is currently in Offline Cache mode.\n\n" +
      "To enable automatic Google Sign-In & Firestore sync across all devices, " +
      "paste your Firebase Web App keys into firebase-config.js and re-push."
    );
    return;
  }
  if (!authApi) return;
  if (!state.user) {
    await signInWithGoogle();
  } else if (e.shiftKey) {
    await signOutUser();
  } else {
    await pushToCloud(Date.now());
  }
}

async function signInWithGoogle() {
  if (!authApi) return;
  try {
    state.status = "syncing";
    notify();
    const provider = new authApi.GoogleAuthProvider();
    await authApi.signInWithPopup(authApi.auth, provider);
  } catch (err) {
    // Fallback to redirect if popup blocked on mobile/Safari
    if (err?.code === "auth/popup-blocked") {
      const provider = new authApi.GoogleAuthProvider();
      await authApi.signInWithRedirect(authApi.auth, provider);
      return;
    }
    state.status = "error";
    state.error = err?.message || "Google Sign-In failed";
    notify();
  }
}

async function signOutUser() {
  if (!authApi) return;
  if (unsubscribeSnapshot) {
    unsubscribeSnapshot();
    unsubscribeSnapshot = null;
  }
  await authApi.signOut(authApi.auth);
}

window.FaisalCloudSync = {
  getState: () => ({ ...state }),
  subscribe: (fn) => {
    listeners.add(fn);
    fn({ ...state });
    return () => listeners.delete(fn);
  },
  signIn: signInWithGoogle,
  signOut: signOutUser,
  syncNow: () => pushToCloud(Date.now()),
};

async function init() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderBadge, { once: true });
  } else {
    renderBadge();
  }

  if (!isConfigured) {
    return;
  }

  try {
    const [appMod, authMod, fsMod] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${SDK_VERSION}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${SDK_VERSION}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${SDK_VERSION}/firebase-firestore.js`),
    ]);

    const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(cfg);
    const auth = authMod.getAuth(app);
    const db = fsMod.getFirestore(app);

    try {
      await fsMod.enableIndexedDbPersistence(db);
    } catch {}

    authApi = { ...authMod, auth };
    firestoreApi = { ...fsMod, db };

    authMod.onAuthStateChanged(auth, async (user) => {
      if (unsubscribeSnapshot) {
        unsubscribeSnapshot();
        unsubscribeSnapshot = null;
      }

      if (!user) {
        state.user = null;
        docRef = null;
        state.status = "signed_out";
        notify();
        return;
      }

      state.user = user;
      state.status = "syncing";
      notify();

      docRef = fsMod.doc(db, "users", user.uid, "careerOS", "state");

      try {
        const snap = await fsMod.getDoc(docRef);
        if (snap.exists()) {
          applyRemoteSnapshot(snap.data());
        } else {
          await pushToCloud(getSyncMeta().updatedAt || Date.now());
        }
      } catch (err) {
        state.status = navigator.onLine ? "error" : "offline_cached";
        state.error = err?.message || "Initial sync failed";
        notify();
      }

      unsubscribeSnapshot = fsMod.onSnapshot(docRef, (snap) => {
        if (snap.exists() && !snap.metadata.hasPendingWrites) {
          applyRemoteSnapshot(snap.data());
          state.status = "synced";
          notify();
        }
      });
    });

    window.addEventListener("online", () => {
      if (state.user) pushToCloud(getSyncMeta().updatedAt || Date.now());
    });
    window.addEventListener("offline", () => {
      state.status = "offline_cached";
      notify();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden" && state.user && docRef) {
        pushToCloud(getSyncMeta().updatedAt || Date.now());
      }
    });
  } catch (err) {
    state.status = "error";
    state.error = err?.message || "Failed to load Firebase SDK";
    notify();
  }
}

init();
