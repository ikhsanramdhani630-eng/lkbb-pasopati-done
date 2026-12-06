(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/common/Countdown.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Countdown
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$voting$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/voting.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function getRemainingTime(targetTime) {
    const difference = targetTime - Date.now();
    if (difference <= 0) {
        return {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0
        };
    }
    const totalSeconds = Math.floor(difference / 1000);
    return {
        days: Math.floor(totalSeconds / (24 * 60 * 60)),
        hours: Math.floor(totalSeconds % (24 * 60 * 60) / (60 * 60)),
        minutes: Math.floor(totalSeconds % (60 * 60) / 60),
        seconds: totalSeconds % 60
    };
}
function padNumber(value) {
    return String(value).padStart(2, "0");
}
function Countdown({ compact = false }) {
    _s();
    const [time, setTime] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });
    const targetTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$voting$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getVotingCloseAt"])().getTime();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Countdown.useEffect": ()=>{
            const updateCountdown = {
                "Countdown.useEffect.updateCountdown": ()=>{
                    setTime(getRemainingTime(targetTime));
                }
            }["Countdown.useEffect.updateCountdown"];
            updateCountdown();
            const interval = window.setInterval(updateCountdown, 1000);
            return ({
                "Countdown.useEffect": ()=>{
                    window.clearInterval(interval);
                }
            })["Countdown.useEffect"];
        }
    }["Countdown.useEffect"], [
        targetTime
    ]);
    const units = [
        [
            "HARI",
            padNumber(time.days)
        ],
        [
            "JAM",
            padNumber(time.hours)
        ],
        [
            "MENIT",
            padNumber(time.minutes)
        ],
        [
            "DETIK",
            padNumber(time.seconds)
        ]
    ];
    const isExpired = targetTime <= Date.now();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `grid grid-cols-2 gap-2 ${compact ? "max-w-56" : "max-w-72"} mx-auto`,
        children: [
            units.map(([label, value])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rounded-xl border border-[rgba(212,175,55,0.38)] bg-[var(--bg-obsidian)]/80 py-2 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-[8px] font-bold text-[#FCE38A]",
                            children: label
                        }, void 0, false, {
                            fileName: "[project]/components/common/Countdown.tsx",
                            lineNumber: 101,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `${compact ? "text-lg" : "text-2xl"} font-bold text-[#FFF7D6]`,
                            children: value
                        }, void 0, false, {
                            fileName: "[project]/components/common/Countdown.tsx",
                            lineNumber: 105,
                            columnNumber: 11
                        }, this)
                    ]
                }, label, true, {
                    fileName: "[project]/components/common/Countdown.tsx",
                    lineNumber: 97,
                    columnNumber: 9
                }, this)),
            isExpired && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "col-span-2 pt-1 text-center text-[9px] font-bold uppercase tracking-wide text-[#FCE38A]",
                children: "Voting telah berakhir"
            }, void 0, false, {
                fileName: "[project]/components/common/Countdown.tsx",
                lineNumber: 116,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/common/Countdown.tsx",
        lineNumber: 91,
        columnNumber: 5
    }, this);
}
_s(Countdown, "dNYu9mak0NgNy6MIREqYYhMxciQ=");
_c = Countdown;
var _c;
__turbopack_context__.k.register(_c, "Countdown");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/common/EmptyState.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>EmptyState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/common/GoldPanel.tsx [app-client] (ecmascript)");
;
;
function EmptyState({ title, description }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        className: "p-8 text-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "display text-lg text-[#FCE38A]",
                children: title
            }, void 0, false, {
                fileName: "[project]/components/common/EmptyState.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-2 text-sm text-[rgba(252,227,138,0.78)]",
                children: description
            }, void 0, false, {
                fileName: "[project]/components/common/EmptyState.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/common/EmptyState.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = EmptyState;
var _c;
__turbopack_context__.k.register(_c, "EmptyState");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/common/GoldOrbitPanel.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "content": "GoldOrbitPanel-module__syA00G__content",
  "gold": "GoldOrbitPanel-module__syA00G__gold",
  "gold-card-spin": "GoldOrbitPanel-module__syA00G__gold-card-spin",
  "panel": "GoldOrbitPanel-module__syA00G__panel",
  "podium": "GoldOrbitPanel-module__syA00G__podium",
});
}),
"[project]/components/common/GoldOrbitPanel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GoldOrbitPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldOrbitPanel$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/common/GoldOrbitPanel.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const panels = new Map();
let viewportObserver;
function updateMotion() {
    const pageVisible = document.visibilityState !== "hidden";
    panels.forEach((nearViewport, panel)=>{
        const active = String(pageVisible && nearViewport);
        if (panel.dataset.orbitActive !== active) {
            panel.dataset.orbitActive = active;
        }
    });
}
function observeMotion(panel) {
    if (panels.size === 0) {
        document.addEventListener("visibilitychange", updateMotion);
    }
    panels.set(panel, false);
    if (typeof IntersectionObserver === "undefined") {
        panels.set(panel, true);
        updateMotion();
    } else {
        if (!viewportObserver) {
            viewportObserver = new IntersectionObserver((entries)=>{
                entries.forEach((entry)=>{
                    const target = entry.target;
                    if (!panels.has(target)) return;
                    panels.set(target, entry.isIntersecting);
                });
                updateMotion();
            }, {
                rootMargin: "80px 0px",
                threshold: 0
            });
        }
        viewportObserver.observe(panel);
    }
    return ()=>{
        viewportObserver?.unobserve(panel);
        panels.delete(panel);
        delete panel.dataset.orbitActive;
        if (panels.size === 0) {
            viewportObserver?.disconnect();
            viewportObserver = undefined;
            document.removeEventListener("visibilitychange", updateMotion);
        }
    };
}
function GoldOrbitPanel({ children, className = "", tone = "dark", shape = "card" }) {
    _s();
    const panelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoldOrbitPanel.useEffect": ()=>{
            const panel = panelRef.current;
            if (!panel) return;
            let previousSize = 0;
            function updateSize() {
                if (!panel) return;
                const { width, height } = panel.getBoundingClientRect();
                if (width <= 0 || height <= 0) return;
                const size = Math.ceil(Math.hypot(width, height)) + 16;
                if (size === previousSize) return;
                previousSize = size;
                panel.style.setProperty("--lkbb-card-ring-size", `${size}px`);
            }
            updateSize();
            const stopMotion = observeMotion(panel);
            if (typeof ResizeObserver === "undefined") {
                window.addEventListener("resize", updateSize);
                return ({
                    "GoldOrbitPanel.useEffect": ()=>{
                        window.removeEventListener("resize", updateSize);
                        stopMotion();
                    }
                })["GoldOrbitPanel.useEffect"];
            }
            const observer = new ResizeObserver(updateSize);
            observer.observe(panel);
            return ({
                "GoldOrbitPanel.useEffect": ()=>{
                    observer.disconnect();
                    stopMotion();
                }
            })["GoldOrbitPanel.useEffect"];
        }
    }["GoldOrbitPanel.useEffect"], []);
    const classes = [
        "gold-panel",
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldOrbitPanel$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].panel,
        tone === "gold" ? __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldOrbitPanel$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].gold : "",
        shape === "podium" ? __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldOrbitPanel$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].podium : "",
        className
    ].filter(Boolean).join(" ");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: panelRef,
        className: classes,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldOrbitPanel$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].content,
            children: children
        }, void 0, false, {
            fileName: "[project]/components/common/GoldOrbitPanel.tsx",
            lineNumber: 153,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/common/GoldOrbitPanel.tsx",
        lineNumber: 152,
        columnNumber: 5
    }, this);
}
_s(GoldOrbitPanel, "2Tru+9IeUxoEksoM8eA1LGy5uk8=");
_c = GoldOrbitPanel;
var _c;
__turbopack_context__.k.register(_c, "GoldOrbitPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/common/GoldPanel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GoldPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function GoldPanel({ children, className = "" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `gold-panel ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/common/GoldPanel.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = GoldPanel;
var _c;
__turbopack_context__.k.register(_c, "GoldPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/common/SectionTitle.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SectionTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function SectionTitle({ title, subtitle }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mb-7 text-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "display gold-text text-2xl uppercase tracking-wide md:text-3xl",
                children: title
            }, void 0, false, {
                fileName: "[project]/components/common/SectionTitle.tsx",
                lineNumber: 10,
                columnNumber: 7
            }, this),
            subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-2 text-xs text-[rgba(252,227,138,0.78)]",
                children: subtitle
            }, void 0, false, {
                fileName: "[project]/components/common/SectionTitle.tsx",
                lineNumber: 13,
                columnNumber: 20
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto mt-3 h-px w-28 bg-gradient-to-r from-transparent via-[#FCE38A] to-transparent"
            }, void 0, false, {
                fileName: "[project]/components/common/SectionTitle.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/common/SectionTitle.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = SectionTitle;
var _c;
__turbopack_context__.k.register(_c, "SectionTitle");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/leaderboard/LeaderboardCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LeaderboardCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$teams$2f$TeamArtwork$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/teams/TeamArtwork.tsx [app-client] (ecmascript)");
;
;
;
function LeaderboardCard({ team, rank }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "gold-panel flex items-center gap-3 p-2.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "badge-number shrink-0",
                children: [
                    "#",
                    rank
                ]
            }, void 0, true, {
                fileName: "[project]/components/leaderboard/LeaderboardCard.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$teams$2f$TeamArtwork$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                className: "size-14 shrink-0",
                team: team
            }, void 0, false, {
                fileName: "[project]/components/leaderboard/LeaderboardCard.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "truncate text-sm font-bold uppercase leading-tight text-[#FBF6EA]",
                        children: team.school
                    }, void 0, false, {
                        fileName: "[project]/components/leaderboard/LeaderboardCard.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--bg-espresso)]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-full bg-[#FCE38A]",
                            style: {
                                width: `${Math.max(team.percentage, 2)}%`
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/leaderboard/LeaderboardCard.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/leaderboard/LeaderboardCard.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/leaderboard/LeaderboardCard.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "shrink-0 text-[12px] font-extrabold text-[#FCE38A]",
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatNumber"])(team.totalVotes),
                    " VOTE"
                ]
            }, void 0, true, {
                fileName: "[project]/components/leaderboard/LeaderboardCard.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/leaderboard/LeaderboardCard.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_c = LeaderboardCard;
var _c;
__turbopack_context__.k.register(_c, "LeaderboardCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/leaderboard/LeaderboardList.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LeaderboardList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$EmptyState$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/common/EmptyState.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$leaderboard$2f$LeaderboardCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/leaderboard/LeaderboardCard.tsx [app-client] (ecmascript)");
;
;
;
function LeaderboardList({ teams, startAt = 4 }) {
    if (!teams.length) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$EmptyState$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        description: "Data peringkat akan muncul setelah voting dimulai.",
        title: "BELUM ADA PERINGKAT"
    }, void 0, false, {
        fileName: "[project]/components/leaderboard/LeaderboardList.tsx",
        lineNumber: 14,
        columnNumber: 7
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mt-5 space-y-2.5",
        children: teams.map((team, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$leaderboard$2f$LeaderboardCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                rank: startAt + index,
                team: team
            }, team.id, false, {
                fileName: "[project]/components/leaderboard/LeaderboardList.tsx",
                lineNumber: 22,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/leaderboard/LeaderboardList.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_c = LeaderboardList;
var _c;
__turbopack_context__.k.register(_c, "LeaderboardList");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/leaderboard/Podium.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Podium
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldOrbitPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/common/GoldOrbitPanel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$teams$2f$TeamArtwork$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/teams/TeamArtwork.tsx [app-client] (ecmascript)");
;
;
;
;
function Podium({ teams }) {
    const order = [
        teams[1],
        teams[0],
        teams[2]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mt-8 grid grid-cols-3 items-end gap-1 sm:gap-3",
        children: order.map((team, index)=>{
            if (!team) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {}, index, false, {
                    fileName: "[project]/components/leaderboard/Podium.tsx",
                    lineNumber: 17,
                    columnNumber: 18
                }, this);
            }
            const rank = index === 0 ? 2 : index === 1 ? 1 : 3;
            const content = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$teams$2f$TeamArtwork$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        framed: true,
                        className: "h-24",
                        team: team
                    }, void 0, false, {
                        fileName: "[project]/components/leaderboard/Podium.tsx",
                        lineNumber: 25,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: `mt-3 break-words text-[11px] font-extrabold uppercase leading-tight ${rank === 1 ? "text-black" : "text-[#FBF6EA]"}`,
                        children: team.school
                    }, void 0, false, {
                        fileName: "[project]/components/leaderboard/Podium.tsx",
                        lineNumber: 31,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: `mt-4 text-[12px] font-extrabold ${rank === 1 ? "text-black" : "text-[#FCE38A]"}`,
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatNumber"])(team.totalVotes),
                            " VOTE"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/leaderboard/Podium.tsx",
                        lineNumber: 41,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/leaderboard/Podium.tsx",
                lineNumber: 24,
                columnNumber: 11
            }, this);
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        "aria-hidden": "true",
                        focusable: "false",
                        className: `mx-auto mb-1 ${rank === 1 ? "size-7 text-[#FCE38A]" : "size-5 text-[#FBF6EA]"}`,
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "1.5",
                        viewBox: "0 0 24 24",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "m3 7 4 4 5-7 5 7 4-4-2 13H5L3 7Z"
                        }, void 0, false, {
                            fileName: "[project]/components/leaderboard/Podium.tsx",
                            lineNumber: 71,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/leaderboard/Podium.tsx",
                        lineNumber: 58,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `display mb-2 text-xl ${rank === 1 ? "text-[#FCE38A]" : rank === 3 ? "text-[#D4AF37]" : "text-[#FBF6EA]"}`,
                        children: [
                            "#",
                            rank
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/leaderboard/Podium.tsx",
                        lineNumber: 74,
                        columnNumber: 13
                    }, this),
                    rank === 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldOrbitPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        tone: "gold",
                        shape: "podium",
                        className: "h-72 p-2 text-black",
                        children: content
                    }, void 0, false, {
                        fileName: "[project]/components/leaderboard/Podium.tsx",
                        lineNumber: 87,
                        columnNumber: 15
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `rounded-t-[18px] border border-[rgba(212,175,55,0.38)] bg-[#0F0A06] p-2 ${rank === 2 ? "h-60" : "h-52"}`,
                        children: content
                    }, void 0, false, {
                        fileName: "[project]/components/leaderboard/Podium.tsx",
                        lineNumber: 95,
                        columnNumber: 15
                    }, this)
                ]
            }, team.id, true, {
                fileName: "[project]/components/leaderboard/Podium.tsx",
                lineNumber: 54,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/components/leaderboard/Podium.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
_c = Podium;
var _c;
__turbopack_context__.k.register(_c, "Podium");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/screens/LeaderboardScreen.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LeaderboardScreen
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$Countdown$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/common/Countdown.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/common/GoldPanel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$SectionTitle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/common/SectionTitle.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$teams$2f$TeamFilter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/teams/TeamFilter.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$leaderboard$2f$LeaderboardList$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/leaderboard/LeaderboardList.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$leaderboard$2f$Podium$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/leaderboard/Podium.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$useVoteGiftTrigger$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hooks/useVoteGiftTrigger.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function LeaderboardScreen() {
    _s();
    const [teams, setTeams] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [category, setCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("SD");
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$useVoteGiftTrigger$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useVoteGiftTrigger"])({
        teams,
        threshold: 10
    });
    const loadTeams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LeaderboardScreen.useCallback[loadTeams]": async ()=>{
            try {
                const response = await fetch("/api/teams", {
                    cache: "no-store"
                });
                const data = await response.json();
                if (!response.ok || !data.success) {
                    throw new Error(data.message || "Gagal mengambil data peserta.");
                }
                setTeams(Array.isArray(data.teams) ? data.teams : []);
                setError("");
            } catch (err) {
                console.error("LEADERBOARD ERROR:", err);
                setError(err instanceof Error ? err.message : "Gagal mengambil data peringkat.");
            } finally{
                setLoading(false);
            }
        }
    }["LeaderboardScreen.useCallback[loadTeams]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LeaderboardScreen.useEffect": ()=>{
            loadTeams();
            // Refresh ranking otomatis setiap 5 detik
            const interval = setInterval({
                "LeaderboardScreen.useEffect.interval": ()=>{
                    loadTeams();
                }
            }["LeaderboardScreen.useEffect.interval"], 5000);
            return ({
                "LeaderboardScreen.useEffect": ()=>clearInterval(interval)
            })["LeaderboardScreen.useEffect"];
        }
    }["LeaderboardScreen.useEffect"], [
        loadTeams
    ]);
    const ranked = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LeaderboardScreen.useMemo[ranked]": ()=>{
            return teams.filter({
                "LeaderboardScreen.useMemo[ranked]": (team)=>team.category === category
            }["LeaderboardScreen.useMemo[ranked]"]).sort({
                "LeaderboardScreen.useMemo[ranked]": (a, b)=>{
                    const voteDifference = b.totalVotes - a.totalVotes;
                    if (voteDifference !== 0) {
                        return voteDifference;
                    }
                    return Number(a.id) - Number(b.id);
                }
            }["LeaderboardScreen.useMemo[ranked]"]);
        }
    }["LeaderboardScreen.useMemo[ranked]"], [
        teams,
        category
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto max-w-4xl px-4 py-10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                className: "mx-auto max-w-md p-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$SectionTitle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        title: "Peringkat Pasukan"
                    }, void 0, false, {
                        fileName: "[project]/components/screens/LeaderboardScreen.tsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$teams$2f$TeamFilter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        value: category,
                        onChange: (value)=>{
                            if (value !== "SEMUA") {
                                setCategory(value);
                            }
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/screens/LeaderboardScreen.tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-5",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$Countdown$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            compact: true
                        }, void 0, false, {
                            fileName: "[project]/components/screens/LeaderboardScreen.tsx",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/screens/LeaderboardScreen.tsx",
                        lineNumber: 94,
                        columnNumber: 9
                    }, this),
                    loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-4 text-center text-xs text-[#D4AF37]",
                        children: "Memuat data peringkat..."
                    }, void 0, false, {
                        fileName: "[project]/components/screens/LeaderboardScreen.tsx",
                        lineNumber: 99,
                        columnNumber: 11
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-4 rounded-xl border border-[rgba(212,175,55,0.42)] bg-[var(--bg-obsidian)]/85 p-3 text-center text-xs text-[#F7F2E9]",
                        role: "alert",
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/components/screens/LeaderboardScreen.tsx",
                        lineNumber: 105,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/screens/LeaderboardScreen.tsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$leaderboard$2f$Podium$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                teams: ranked.slice(0, 3)
            }, void 0, false, {
                fileName: "[project]/components/screens/LeaderboardScreen.tsx",
                lineNumber: 114,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$leaderboard$2f$LeaderboardList$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                teams: ranked.slice(3)
            }, void 0, false, {
                fileName: "[project]/components/screens/LeaderboardScreen.tsx",
                lineNumber: 116,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/screens/LeaderboardScreen.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
_s(LeaderboardScreen, "BMlEzFw2n3TVuyjedWMvdJKMdiE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$useVoteGiftTrigger$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useVoteGiftTrigger"]
    ];
});
_c = LeaderboardScreen;
var _c;
__turbopack_context__.k.register(_c, "LeaderboardScreen");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/teams/TeamArtwork.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TeamArtwork
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
"use client";
;
;
function TeamArtwork({ team, className = "", framed = false }) {
    const teamId = String(team.id);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `
        relative
        overflow-hidden
        rounded-xl
        bg-[var(--bg-obsidian)]
        ${framed ? "team-photo-frame" : ""}
        ${className}
      `,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "team-artwork__photo relative h-full w-full overflow-hidden rounded-[inherit]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        src: `/assets/teams/${teamId}.jpg`,
                        alt: team.name,
                        fill: true,
                        priority: Number(teamId) <= 10,
                        className: "object-cover",
                        sizes: "(max-width: 768px) 100vw, 400px"
                    }, void 0, false, {
                        fileName: "[project]/components/teams/TeamArtwork.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                    }, void 0, false, {
                        fileName: "[project]/components/teams/TeamArtwork.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/teams/TeamArtwork.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            framed && [
                "top-left",
                "top-right",
                "bottom-right",
                "bottom-left"
            ].map((corner)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    className: `team-photo-frame__corner team-photo-frame__corner--${corner}`,
                    viewBox: "0 0 32 32",
                    fill: "none",
                    "aria-hidden": "true",
                    focusable: "false",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M2 29V12A10 10 0 0 1 12 2h17L24 7H13a6 6 0 0 0-6 6v11Z",
                            fill: "#140D04",
                            stroke: "#FFF7D6",
                            strokeWidth: "1.2",
                            strokeLinejoin: "round"
                        }, void 0, false, {
                            fileName: "[project]/components/teams/TeamArtwork.tsx",
                            lineNumber: 54,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M5 20c0-7 11-5 11-11a3 3 0 0 0-6 0c0 4 8 2 10-4",
                            stroke: "#D4AF37",
                            strokeWidth: "1.2",
                            strokeLinecap: "round"
                        }, void 0, false, {
                            fileName: "[project]/components/teams/TeamArtwork.tsx",
                            lineNumber: 62,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "m6 6 3-2 3 2-3 3Z",
                            fill: "#FFF7D6"
                        }, void 0, false, {
                            fileName: "[project]/components/teams/TeamArtwork.tsx",
                            lineNumber: 69,
                            columnNumber: 15
                        }, this)
                    ]
                }, corner, true, {
                    fileName: "[project]/components/teams/TeamArtwork.tsx",
                    lineNumber: 46,
                    columnNumber: 13
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/components/teams/TeamArtwork.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_c = TeamArtwork;
var _c;
__turbopack_context__.k.register(_c, "TeamArtwork");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/teams/TeamFilter.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TeamFilter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
"use client";
;
function TeamFilter({ value, onChange, all = false }) {
    const options = all ? [
        "SEMUA",
        "SD",
        "SMP",
        "SMA"
    ] : [
        "SD",
        "SMP",
        "SMA"
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative z-50 flex flex-wrap justify-center gap-2",
        role: "group",
        "aria-label": "Filter kategori",
        children: options.map((category)=>{
            const label = category === "SD" ? "SD/MI" : category === "SMP" ? "SMP/MTs" : category === "SMA" ? "SMA/SMK/MA" : category;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: `filter-tab-btn relative z-50 min-w-16 px-4 py-2 text-[11px] ${value === category ? "active" : ""}`,
                "aria-pressed": value === category,
                onPointerUp: ()=>onChange(category),
                onClick: ()=>onChange(category),
                children: label
            }, category, false, {
                fileName: "[project]/components/teams/TeamFilter.tsx",
                lineNumber: 35,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/components/teams/TeamFilter.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_c = TeamFilter;
var _c;
__turbopack_context__.k.register(_c, "TeamFilter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hooks/useVoteGiftTrigger.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useVoteGiftTrigger",
    ()=>useVoteGiftTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$VoteGiftContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/contexts/VoteGiftContext.tsx [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function useVoteGiftTrigger({ teams, threshold = 10, enabled = true }) {
    _s();
    const { triggerGift } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$VoteGiftContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useVoteGift"])();
    const previousVotesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({});
    const isFirstLoadRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useVoteGiftTrigger.useEffect": ()=>{
            if (!enabled || teams.length === 0) return;
            const currentVotes = {};
            for (const team of teams){
                currentVotes[team.id] = team.totalVotes || 0;
            }
            if (isFirstLoadRef.current) {
                previousVotesRef.current = currentVotes;
                isFirstLoadRef.current = false;
                return;
            }
            for (const team of teams){
                const prev = previousVotesRef.current[team.id] ?? team.totalVotes ?? 0;
                const curr = team.totalVotes ?? 0;
                const diff = curr - prev;
                if (diff >= threshold) {
                    triggerGift({
                        teamId: team.id,
                        teamName: team.name || team.school || team.id,
                        amount: diff
                    });
                }
            }
            previousVotesRef.current = currentVotes;
        }
    }["useVoteGiftTrigger.useEffect"], [
        teams,
        threshold,
        enabled,
        triggerGift
    ]);
}
_s(useVoteGiftTrigger, "wq4dCrmGklTlHbEq6cYIRCIlDRU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$VoteGiftContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useVoteGift"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/constants.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VOTE_PRICE",
    ()=>VOTE_PRICE,
    "formatNumber",
    ()=>formatNumber,
    "formatRupiah",
    ()=>formatRupiah
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const envVotePrice = Number(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_VOTE_PRICE ?? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.VOTE_PRICE);
const VOTE_PRICE = Number.isFinite(envVotePrice) && envVotePrice > 0 ? envVotePrice : 1;
const formatNumber = (value)=>new Intl.NumberFormat("id-ID").format(value);
const formatRupiah = (value)=>new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(value);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/voting.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getVotingCloseAt",
    ()=>getVotingCloseAt,
    "hasVotingEnded",
    ()=>hasVotingEnded
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const DEFAULT_VOTING_CLOSE_AT = "2026-12-31T12:00:00+07:00";
function getVotingCloseAt() {
    const raw = ("TURBOPACK compile-time value", "2026-12-31T12:00:00+07:00")?.trim() || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.VOTING_CLOSE_AT?.trim() || DEFAULT_VOTING_CLOSE_AT;
    const closeAt = new Date(raw);
    if (Number.isNaN(closeAt.getTime())) {
        return new Date(DEFAULT_VOTING_CLOSE_AT);
    }
    return closeAt;
}
function hasVotingEnded() {
    return Date.now() >= getVotingCloseAt().getTime();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_1kpzhcx572pw0._.js.map