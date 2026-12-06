/**
 * Generate the Next.js presentation layer from the original portal.html.
 *
 * The original HTML/CSS/JS is kept byte-for-byte wherever the visual design is
 * involved. Only the bootstrap/storage part of the script is extended with a
 * small Laravel API bridge (see PATCHES below).
 *
 * Usage:  node scripts/build-from-html.mjs
 *         PORTAL_SOURCE_HTML="path\\ke\\portal.html" node scripts/build-from-html.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_HTML = process.env.PORTAL_SOURCE_HTML
  ? resolve(process.env.PORTAL_SOURCE_HTML)
  : join(ROOT, "portal.html");
const FRONTEND = join(ROOT, "frontend");
const HOST_PUBLIC = process.env.PORTAL_HOST_PUBLIC_DIR
  ? resolve(process.env.PORTAL_HOST_PUBLIC_DIR)
  : join(ROOT, "..", "lkbb-voting pasopati", "public");

const lines = readFileSync(SOURCE_HTML, "utf8").split(/\r?\n/);

function block(fromLine, toLine) {
  const start = lines.findIndex((line) => line.trim() === fromLine);
  if (start < 0) throw new Error(`Marker tidak ditemukan: ${fromLine}`);
  const end = lines.findIndex((line, index) => index > start && line.trim() === toLine);
  if (end < 0) throw new Error(`Marker penutup tidak ditemukan: ${toLine}`);
  return { start: start + 1, end, body: lines.slice(start + 1, end).join("\n") };
}

const style = block("<style>", "</style>");
const script = block("<script>", "</script>");
const bodyStart = lines.findIndex((line) => line.trim() === "<body>");
if (bodyStart < 0) throw new Error("Tag <body> tidak ditemukan");
const bodyMarkup = lines.slice(bodyStart + 1, script.start - 1).join("\n");

// ---------------------------------------------------------------------------
// 1. CSS persis sama dengan file aslinya.
// ---------------------------------------------------------------------------
mkdirSync(join(FRONTEND, "app"), { recursive: true });
writeFileSync(join(FRONTEND, "app", "globals.css"), style.body + "\n", "utf8");

// ---------------------------------------------------------------------------
// 2. Markup body dipakai apa adanya agar design/layout/ornamen tidak berubah.
//    JSON.stringify menghasilkan string literal TS yang aman untuk semua
//    karakter khusus (quote, backslash, newline, dsb).
// ---------------------------------------------------------------------------
mkdirSync(join(FRONTEND, "lib"), { recursive: true });
writeFileSync(
  join(FRONTEND, "lib", "portal-markup.ts"),
  "/** Generated oleh scripts/build-from-html.mjs - jangan edit manual. Sumber: ../portal.html */\n" +
    "export const PORTAL_BODY_HTML: string = " +
    JSON.stringify(bodyMarkup) +
    ";\n",
  "utf8",
);

// ---------------------------------------------------------------------------
// 3. Script asli + bridge Laravel API.
// ---------------------------------------------------------------------------
let js = script.body;

const API_BRIDGE = `
            /* =========================================================
               11A. JEMBATAN LARAVEL API (ditambahkan saat konversi)
               Semua state tetap identik dengan HTML asli; Laravel hanya
               menjadi penyimpanan pusat (single source of truth).
               ========================================================= */
            const PORTAL_API_BASE = window.__PORTAL_API_BASE__ || "/api";
            let portalApiReady = false;
            let portalApiSyncTimer = null;

            function portalStateSnapshot() {
                return {
                    schools: schoolsData,
                    matrix: scoreMatrix,
                    rekap: juriRecords,
                    temp: juriTempStore,
                    admin_pin: adminPin,
                    juri1_pin: juri1Pin,
                    juri2_pin: juri2Pin,
                    live_visible: isLiveScorePublic
                };
            }

            function queueApiStateSync() {
                if (!portalApiReady) return;
                window.clearTimeout(portalApiSyncTimer);
                portalApiSyncTimer = window.setTimeout(syncStateToApi, 180);
            }

            async function syncStateToApi() {
                try {
                    await fetch(PORTAL_API_BASE + "/state", {
                        method: "POST",
                        headers: { "Content-Type": "application/json", Accept: "application/json" },
                        body: JSON.stringify({ state: portalStateSnapshot() })
                    });
                } catch (error) {
                    console.warn("[Portal] Gagal menyinkronkan state ke Laravel API.", error);
                }
            }

            function applyApiStateToStorage(state) {
                if (!state || typeof state !== "object") return;
                if (Array.isArray(state.schools) && state.schools.length) {
                    safeStore.set(STORAGE_KEYS.SCHOOLS, JSON.stringify(state.schools));
                }
                if (state.matrix && typeof state.matrix === "object") {
                    safeStore.set(STORAGE_KEYS.MATRIX, JSON.stringify(state.matrix));
                }
                if (Array.isArray(state.rekap)) {
                    safeStore.set(STORAGE_KEYS.REKAP, JSON.stringify(state.rekap));
                }
                if (state.temp && typeof state.temp === "object") {
                    safeStore.set(STORAGE_KEYS.TEMP, JSON.stringify(state.temp));
                }
                if (state.admin_pin) safeStore.set(STORAGE_KEYS.PIN, String(state.admin_pin));
                if (state.juri1_pin) safeStore.set(STORAGE_KEYS.JURI1_PIN, String(state.juri1_pin));
                if (state.juri2_pin) safeStore.set(STORAGE_KEYS.JURI2_PIN, String(state.juri2_pin));
                if (typeof state.live_visible === "boolean") {
                    safeStore.set(STORAGE_KEYS.LIVE_VISIBLE, state.live_visible ? "1" : "0");
                }
            }

            function refreshVisibleViewsAfterStateLoad() {
                const active = document.querySelector(".page-view.active");
                if (!active) return;
                if (active.id === "page-livescore") window.renderLiveScoreList();
                if (active.id === "page-judge") renderJudgeWorkspace();
                if (active.id === "page-rapor" && activeReportSchoolId) renderSingleSchoolReport();
            }

            async function bootstrapFromApi() {
                try {
                    const response = await fetch(PORTAL_API_BASE + "/state", {
                        headers: { Accept: "application/json" }
                    });
                    if (!response.ok) throw new Error("HTTP " + response.status);
                    const payload = await response.json();
                    const remoteState = payload && payload.state;
                    if (remoteState && Array.isArray(remoteState.schools) && remoteState.schools.length) {
                        applyApiStateToStorage(remoteState);
                        loadAllState();
                        updateLiveScoreGateUI();
                        updateLiveScoreToggleButton();
                    } else {
                        // State pertama kali: seed Laravel dari data bawaan HTML.
                        await syncStateToApi();
                    }
                } catch (error) {
                    console.warn("[Portal] Laravel API belum aktif; memakai localStorage.", error);
                }
                portalApiReady = true;
                refreshVisibleViewsAfterStateLoad();
            }
`;

function replaceOnce(source, from, to, label) {
  const count = source.split(from).length - 1;
  if (count !== 1) throw new Error(`Patch ${label}: ditemukan ${count} kecocokan (harus 1)`);
  return source.replace(from, to);
}

const PATCHES = [
  {
    label: "persist functions",
    from: `            function persistSchools() {
                safeStore.set(STORAGE_KEYS.SCHOOLS, JSON.stringify(schoolsData));
            }
            function persistMatrix() {
                safeStore.set(STORAGE_KEYS.MATRIX, JSON.stringify(scoreMatrix));
            }
            function persistRekap() {
                safeStore.set(STORAGE_KEYS.REKAP, JSON.stringify(juriRecords));
            }
            function persistTemp() {
                safeStore.set(STORAGE_KEYS.TEMP, JSON.stringify(juriTempStore));
            }`,
    to: `            function persistSchools() {
                safeStore.set(STORAGE_KEYS.SCHOOLS, JSON.stringify(schoolsData));
                queueApiStateSync();
            }
            function persistMatrix() {
                safeStore.set(STORAGE_KEYS.MATRIX, JSON.stringify(scoreMatrix));
                queueApiStateSync();
            }
            function persistRekap() {
                safeStore.set(STORAGE_KEYS.REKAP, JSON.stringify(juriRecords));
                queueApiStateSync();
            }
            function persistTemp() {
                safeStore.set(STORAGE_KEYS.TEMP, JSON.stringify(juriTempStore));
                queueApiStateSync();
            }`,
  },
  {
    label: "live score toggle",
    from: `                safeStore.set(STORAGE_KEYS.LIVE_VISIBLE, isLiveScorePublic ? "1" : "0");
                updateLiveScoreToggleButton();`,
    to: `                safeStore.set(STORAGE_KEYS.LIVE_VISIBLE, isLiveScorePublic ? "1" : "0");
                queueApiStateSync();
                updateLiveScoreToggleButton();`,
  },
  {
    label: "save pins",
    from: `                safeStore.set(STORAGE_KEYS.JURI2_PIN, juri2Pin);
                safeStore.set(STORAGE_KEYS.PIN, adminPin);
                showToast("PIN Juri 1, Juri 2 & PIN Admin berhasil diperbarui!", "success");`,
    to: `                safeStore.set(STORAGE_KEYS.JURI2_PIN, juri2Pin);
                safeStore.set(STORAGE_KEYS.PIN, adminPin);
                queueApiStateSync();
                showToast("PIN Juri 1, Juri 2 & PIN Admin berhasil diperbarui!", "success");`,
  },
  {
    label: "bootstrap",
    from: `            loadAllState();
            updateLiveScoreGateUI();
            updateLiveScoreToggleButton();
            showOnlyPage("page-portal");
            initGoldParticles();`,
    to: `            loadAllState();
            updateLiveScoreGateUI();
            updateLiveScoreToggleButton();
            showOnlyPage("page-portal");
            initGoldParticles();
            bootstrapFromApi();`,
  },
];

for (const patch of PATCHES) {
  js = replaceOnce(js, patch.from, patch.to, patch.label);
}

js = replaceOnce(
  js,
  `            /* =========================================================\n               11. BOOTSTRAP AWAL APLIKASI`,
  API_BRIDGE +
    `\n            /* =========================================================\n               11. BOOTSTRAP AWAL APLIKASI`,
  "api bridge insertion",
);

mkdirSync(join(FRONTEND, "public"), { recursive: true });
const generatedScript = js + "\n";
writeFileSync(join(FRONTEND, "public", "portal-legacy.js"), generatedScript, "utf8");
mkdirSync(HOST_PUBLIC, { recursive: true });
writeFileSync(join(HOST_PUBLIC, "portal-legacy.js"), generatedScript, "utf8");

// ---------------------------------------------------------------------------
// 4. Salin aset visual yang direferensikan portal.html.
// ---------------------------------------------------------------------------
const ASSET_SOURCE =
  process.env.PORTAL_ASSETS_SOURCE ||
  "E:\\laragon\\www\\lkbb-voting pasopati\\lkbb-voting pasopati\\public\\assets";
const assets = [
  "event-ornaments/curtain-left.webp",
  "event-ornaments/curtain-right.webp",
  "event-ornaments/fleur-de-lis.webp",
  "event-ornaments/laurel-emblem.webp",
  "event-ornaments/muse-right.webp",
  "event-ornaments/trident-king-left.webp",
  "event-ornaments/vase-gold-left.webp",
  "event-ornaments/vase-gold-right.webp",
  "pratama-eagle-pentagon-badge.png",
];
let copied = 0;
for (const asset of assets) {
  const from = join(ASSET_SOURCE, asset);
  const to = join(FRONTEND, "public", "assets", asset);
  if (!existsSync(from)) {
    console.warn(`[assets] Tidak ditemukan: ${from}`);
    continue;
  }
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  copied++;
}
console.log(`Selesai. Source=${SOURCE_HTML}, CSS=${style.body.length} char, body=${bodyMarkup.length} char, JS=${js.length} char, assets=${copied}/${assets.length}.`);
