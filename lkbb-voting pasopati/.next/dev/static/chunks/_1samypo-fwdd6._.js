(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/common/Badge.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Badge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function Badge({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "rounded-lg border border-[rgba(212,175,55,0.45)] bg-[var(--bg-obsidian)] px-2.5 py-1 text-[10px] font-bold text-[var(--gold-bright)]",
        children: children
    }, void 0, false, {
        fileName: "[project]/components/common/Badge.tsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
_c = Badge;
var _c;
__turbopack_context__.k.register(_c, "Badge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/common/GoldButton.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "label": "GoldButton-module__fC8NjG__label",
  "orbit": "GoldButton-module__fC8NjG__orbit",
});
}),
"[project]/components/common/GoldButton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GoldButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldButton$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/common/GoldButton.module.css [app-client] (css module)");
;
;
;
function GoldButton({ children, href, className = "", variant = "default", disabled, ...props }) {
    const classes = `
    ${variant === "orbit" ? __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldButton$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].orbit : "gold-button gold-action-btn"}
    display
    inline-flex
    min-h-11
    items-center
    justify-center
    rounded-xl
    px-6
    text-center
    text-sm
    uppercase
    transition
    cursor-pointer
    touch-manipulation
    select-none
    ${className}
  `;
    const content = variant === "orbit" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldButton$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].label,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/common/GoldButton.tsx",
        lineNumber: 41,
        columnNumber: 7
    }, this) : children;
    if (href && disabled) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: classes,
            role: "link",
            "aria-disabled": "true",
            children: content
        }, void 0, false, {
            fileName: "[project]/components/common/GoldButton.tsx",
            lineNumber: 48,
            columnNumber: 7
        }, this);
    }
    if (href) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: classes,
            href: href,
            children: content
        }, void 0, false, {
            fileName: "[project]/components/common/GoldButton.tsx",
            lineNumber: 60,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        className: classes,
        disabled: disabled,
        ...props,
        children: content
    }, void 0, false, {
        fileName: "[project]/components/common/GoldButton.tsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
_c = GoldButton;
var _c;
__turbopack_context__.k.register(_c, "GoldButton");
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
"[project]/components/screens/VoteScreen.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>VoteScreen
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/script.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/common/Badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/common/GoldButton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/common/GoldPanel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldOrbitPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/common/GoldOrbitPanel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$providers$2f$VotingProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/providers/VotingProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$teams$2f$TeamArtwork$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/teams/TeamArtwork.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$voting$2f$OrderSummary$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/voting/OrderSummary.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$voting$2f$VoteAnimationSelector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/voting/VoteAnimationSelector.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$voting$2f$VoteButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/voting/VoteButton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$voting$2f$VoteSummary$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/voting/VoteSummary.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$voting$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/voting.ts [app-client] (ecmascript)");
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
;
;
;
;
;
;
;
function formatSnapValue(value) {
    if (value === null || value === undefined) {
        return "";
    }
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
        return String(value);
    }
    if (Array.isArray(value)) {
        return value.map((item)=>formatSnapValue(item)).filter(Boolean).join(", ");
    }
    try {
        const serialized = JSON.stringify(value);
        return serialized ?? "";
    } catch  {
        return String(value);
    }
}
function getSnapResultDetail(result) {
    const fields = [
        [
            "Kode",
            result.status_code
        ],
        [
            "Pesan",
            result.status_message
        ],
        [
            "Status",
            result.transaction_status
        ],
        [
            "Metode",
            result.payment_type
        ],
        [
            "Order ID",
            result.order_id
        ]
    ];
    return fields.map(([label, value])=>{
        const formatted = formatSnapValue(value);
        return formatted ? `${label}: ${formatted}` : "";
    }).filter(Boolean).join(" • ");
}
const MIDTRANS_CLIENT_KEY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY;
const MIDTRANS_IS_PRODUCTION = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_MIDTRANS_IS_PRODUCTION === "true";
const MIDTRANS_SNAP_URL = MIDTRANS_IS_PRODUCTION ? "https://app.midtrans.com/snap/snap.js" : "https://app.sandbox.midtrans.com/snap/snap.js";
function hasVotingEnded() {
    return Date.now() >= (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$voting$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getVotingCloseAt"])().getTime();
}
function VoteQuantityInput({ quantity, onChange }) {
    const decrease = ()=>{
        if (quantity === "") {
            return;
        }
        onChange(Math.max(1, quantity - 1));
    };
    const increase = ()=>{
        if (quantity === "") {
            onChange(1);
            return;
        }
        onChange(quantity + 1);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-3 flex items-center justify-center border-y border-[rgba(212,175,55,0.42)] py-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "display text-xs font-bold uppercase tracking-[0.08em] text-[#FCE38A]",
                    children: "JUMLAH VOTE"
                }, void 0, false, {
                    fileName: "[project]/components/screens/VoteScreen.tsx",
                    lineNumber: 145,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/screens/VoteScreen.tsx",
                lineNumber: 144,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-xl border border-[rgba(212,175,55,0.42)] bg-[var(--bg-obsidian)] p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "filter-tab-btn flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg disabled:cursor-not-allowed disabled:opacity-40",
                            disabled: quantity === "" || quantity <= 1,
                            onClick: decrease,
                            type: "button",
                            "aria-label": "Kurangi jumlah vote",
                            children: "−"
                        }, void 0, false, {
                            fileName: "[project]/components/screens/VoteScreen.tsx",
                            lineNumber: 152,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            className: "form-input min-w-0 flex-1 border-transparent bg-transparent text-center text-base font-bold text-[#FFF7D6] placeholder:text-[rgba(252,227,138,0.5)]",
                            inputMode: "numeric",
                            min: 1,
                            onChange: (event)=>{
                                const rawValue = event.target.value;
                                if (rawValue === "") {
                                    onChange("");
                                    return;
                                }
                                if (!/^\d+$/.test(rawValue)) {
                                    return;
                                }
                                const nextValue = Number(rawValue);
                                if (Number.isSafeInteger(nextValue) && nextValue >= 1) {
                                    onChange(nextValue);
                                }
                            },
                            placeholder: "Masukkan jumlah vote",
                            type: "number",
                            value: quantity,
                            "aria-label": "Jumlah vote"
                        }, void 0, false, {
                            fileName: "[project]/components/screens/VoteScreen.tsx",
                            lineNumber: 162,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "filter-tab-btn flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg",
                            onClick: increase,
                            type: "button",
                            "aria-label": "Tambah jumlah vote",
                            children: "+"
                        }, void 0, false, {
                            fileName: "[project]/components/screens/VoteScreen.tsx",
                            lineNumber: 193,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/screens/VoteScreen.tsx",
                    lineNumber: 151,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/screens/VoteScreen.tsx",
                lineNumber: 150,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/screens/VoteScreen.tsx",
        lineNumber: 143,
        columnNumber: 5
    }, this);
}
_c = VoteQuantityInput;
function VoteScreen({ teamId }) {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { teams, loading, error: teamsError, createTransaction, refreshTeams } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$providers$2f$VotingProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useVoting"])();
    const team = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "VoteScreen.useMemo[team]": ()=>teams.find({
                "VoteScreen.useMemo[team]": (item)=>item.id === teamId
            }["VoteScreen.useMemo[team]"])
    }["VoteScreen.useMemo[team]"], [
        teamId,
        teams
    ]);
    const [quantity, setQuantity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [voterName, setVoterName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [order, setOrder] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [snapToken, setSnapToken] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [snapReady, setSnapReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [message, setMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [submitting, setSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [paying, setPaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [checkingStatus, setCheckingStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [votingClosed, setVotingClosed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const submittingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const checkingStatusRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const openingSnapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "VoteScreen.useEffect": ()=>{
            const updateVotingStatus = {
                "VoteScreen.useEffect.updateVotingStatus": ()=>{
                    setVotingClosed(hasVotingEnded());
                }
            }["VoteScreen.useEffect.updateVotingStatus"];
            updateVotingStatus();
            const timer = window.setInterval(updateVotingStatus, 1000);
            return ({
                "VoteScreen.useEffect": ()=>{
                    window.clearInterval(timer);
                }
            })["VoteScreen.useEffect"];
        }
    }["VoteScreen.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "VoteScreen.useEffect": ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            if (window.snap) {
                setSnapReady(true);
                return;
            }
            let attempts = 0;
            const maxAttempts = 50;
            const timer = window.setInterval({
                "VoteScreen.useEffect.timer": ()=>{
                    attempts += 1;
                    if (window.snap) {
                        setSnapReady(true);
                        window.clearInterval(timer);
                        return;
                    }
                    if (attempts >= maxAttempts) {
                        window.clearInterval(timer);
                    }
                }
            }["VoteScreen.useEffect.timer"], 200);
            return ({
                "VoteScreen.useEffect": ()=>{
                    window.clearInterval(timer);
                }
            })["VoteScreen.useEffect"];
        }
    }["VoteScreen.useEffect"], []);
    const handleSnapLoad = ()=>{
        setSnapReady(Boolean(window.snap));
    };
    const handleSnapError = ()=>{
        setSnapReady(false);
        setError("Gagal memuat sistem pembayaran Midtrans. Silakan refresh halaman lalu coba lagi.");
    };
    const resetOrder = ()=>{
        if (submittingRef.current || checkingStatusRef.current || openingSnapRef.current) {
            return;
        }
        setOrder(null);
        setSnapToken("");
        setMessage("");
        setError("");
    };
    const checkPaymentStatus = async (orderId, showLoadingMessage = true)=>{
        if (!orderId || checkingStatusRef.current) {
            return;
        }
        checkingStatusRef.current = true;
        setCheckingStatus(true);
        if (showLoadingMessage) {
            setError("");
            setMessage("Memeriksa status pembayaran dengan server...");
        }
        try {
            const maxAttempts = 15;
            const intervalMs = 2000;
            for(let attempt = 1; attempt <= maxAttempts; attempt += 1){
                try {
                    const response = await fetch(`/api/transactions/${encodeURIComponent(orderId)}`, {
                        method: "PATCH",
                        cache: "no-store"
                    });
                    const data = await response.json();
                    if (response.ok && data.success && data.transaction) {
                        const transaction = data.transaction;
                        if (transaction.orderId !== orderId) {
                            throw new Error("Server mengembalikan Order ID yang tidak sesuai.");
                        }
                        setOrder(transaction);
                        if (transaction.status === "PAID") {
                            setSnapToken("");
                            setError("");
                            setMessage("Pembayaran berhasil dikonfirmasi oleh server. Vote sudah masuk ke sistem.");
                            try {
                                await refreshTeams();
                            } catch (refreshError) {
                                console.error("REFRESH TEAMS AFTER PAYMENT CONFIRMATION ERROR:", refreshError);
                            }
                            return;
                        }
                        if (transaction.status !== "PENDING") {
                            setSnapToken("");
                            setError("");
                            setMessage(`Status pembayaran saat ini: ${transaction.status}.`);
                            return;
                        }
                    }
                } catch (statusError) {
                    console.error("CHECK PAYMENT STATUS ERROR:", statusError);
                }
                if (attempt < maxAttempts) {
                    await new Promise((resolve)=>setTimeout(resolve, intervalMs));
                }
            }
            setError("");
            setMessage("Status pembayaran belum berubah di server. Jika Anda sudah membayar QRIS, tunggu beberapa saat lalu tekan CEK STATUS PEMBAYARAN lagi.");
        } finally{
            checkingStatusRef.current = false;
            setCheckingStatus(false);
            setPaying(false);
        }
    };
    const openSnapPayment = (token, orderId)=>{
        if (hasVotingEnded()) {
            setVotingClosed(true);
            setError("Voting telah berakhir. Pembayaran baru tidak dapat dibuka lagi.");
            setMessage("");
            setPaying(false);
            return;
        }
        if (openingSnapRef.current) {
            return;
        }
        if (!token) {
            setError("Snap Token Midtrans tidak tersedia.");
            setPaying(false);
            return;
        }
        if (!orderId) {
            setError("Order ID transaksi tidak tersedia.");
            setPaying(false);
            return;
        }
        if (!window.snap) {
            setSnapReady(false);
            setError("Sistem pembayaran Midtrans belum siap. Silakan tunggu sebentar lalu coba lagi.");
            setPaying(false);
            return;
        }
        openingSnapRef.current = true;
        setError("");
        setMessage("Membuka pembayaran QRIS...");
        setPaying(true);
        try {
            window.snap.pay(token, {
                enabledPayments: [
                    "other_qris"
                ],
                language: "id",
                onSuccess: ()=>{
                    openingSnapRef.current = false;
                    setError("");
                    setMessage("Pembayaran berhasil di halaman Midtrans. Sedang menunggu konfirmasi server...");
                    setPaying(false);
                    void checkPaymentStatus(orderId);
                },
                onPending: ()=>{
                    openingSnapRef.current = false;
                    setError("");
                    setMessage("QRIS siap dibayar. Setelah pembayaran selesai, status akan dikonfirmasi oleh server.");
                    setPaying(false);
                },
                onError: (result)=>{
                    openingSnapRef.current = false;
                    console.error("MIDTRANS SNAP ON_ERROR RESULT:", result);
                    const detail = getSnapResultDetail(result);
                    setError(detail ? `Pembayaran QRIS gagal. ${detail}` : "Pembayaran QRIS gagal. Midtrans tidak memberikan detail error yang dapat ditampilkan.");
                    setMessage("Detail error dari Midtrans ditampilkan di atas. Jika perlu, buka Console browser untuk melihat respons lengkap.");
                    setPaying(false);
                },
                onClose: ()=>{
                    openingSnapRef.current = false;
                    setError("");
                    setMessage("Halaman pembayaran ditutup. Jika Anda sudah membayar, tekan CEK STATUS PEMBAYARAN.");
                    setPaying(false);
                }
            });
        } catch (err) {
            openingSnapRef.current = false;
            console.error("MIDTRANS SNAP ERROR:", err);
            setError(err instanceof Error ? err.message : "Gagal membuka pembayaran Midtrans.");
            setMessage("");
            setPaying(false);
        }
    };
    const continuePayment = async ()=>{
        if (submittingRef.current || checkingStatusRef.current || openingSnapRef.current) {
            return;
        }
        if (submitting || paying || checkingStatus) {
            return;
        }
        if (hasVotingEnded()) {
            setVotingClosed(true);
            setError("Voting telah berakhir. Transaksi baru tidak dapat dibuat.");
            setMessage("");
            return;
        }
        setError("");
        setMessage("");
        if (quantity === "" || !Number.isSafeInteger(quantity) || quantity < 1) {
            setError("Jumlah vote minimal 1 dan harus berupa bilangan bulat.");
            return;
        }
        const cleanVoterName = voterName.trim();
        if (!cleanVoterName) {
            setError("Masukkan nama voter terlebih dahulu.");
            return;
        }
        if (cleanVoterName.length > 255) {
            setError("Nama voter terlalu panjang. Maksimal 255 karakter.");
            return;
        }
        if (!MIDTRANS_CLIENT_KEY) {
            setError("Client Key Midtrans belum dikonfigurasi.");
            return;
        }
        if (!snapReady || !window.snap) {
            setError("Sistem pembayaran sedang dimuat. Silakan tunggu sebentar lalu coba lagi.");
            return;
        }
        submittingRef.current = true;
        setSubmitting(true);
        try {
            if (hasVotingEnded()) {
                setVotingClosed(true);
                setError("Voting telah berakhir. Transaksi baru tidak dapat dibuat.");
                return;
            }
            const result = await createTransaction({
                teamId,
                voterName: cleanVoterName,
                voteQuantity: quantity
            });
            if (!result || !result.transaction || !result.snapToken) {
                throw new Error("Server tidak mengembalikan data transaksi yang lengkap.");
            }
            const createdTransaction = result.transaction;
            if (String(createdTransaction.teamId) !== String(teamId)) {
                throw new Error("Data pasukan dari server tidak sesuai dengan permintaan.");
            }
            if (createdTransaction.voteQuantity !== quantity) {
                throw new Error("Jumlah vote dari server tidak sesuai dengan permintaan.");
            }
            const expectedAmount = quantity * __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VOTE_PRICE"];
            if (createdTransaction.amount !== expectedAmount) {
                throw new Error("Nominal transaksi dari server tidak sesuai dengan jumlah vote.");
            }
            if (createdTransaction.status !== "PENDING") {
                throw new Error("Status awal transaksi dari server tidak valid.");
            }
            if (!createdTransaction.orderId || typeof createdTransaction.orderId !== "string") {
                throw new Error("Order ID dari server tidak valid.");
            }
            if (typeof result.snapToken !== "string" || !result.snapToken.trim()) {
                throw new Error("Snap Token dari server tidak valid.");
            }
            setOrder(createdTransaction);
            setSnapToken(result.snapToken.trim());
            openSnapPayment(result.snapToken.trim(), createdTransaction.orderId);
        } catch (err) {
            console.error("CREATE PAYMENT ERROR:", err);
            setError(err instanceof Error ? err.message : "Gagal membuat transaksi pembayaran.");
            setMessage("");
        } finally{
            submittingRef.current = false;
            setSubmitting(false);
        }
    };
    const midtransScript = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        id: "midtrans-snap-script",
        src: MIDTRANS_SNAP_URL,
        "data-client-key": MIDTRANS_CLIENT_KEY ?? "",
        strategy: "afterInteractive",
        onLoad: handleSnapLoad,
        onError: handleSnapError
    }, void 0, false, {
        fileName: "[project]/components/screens/VoteScreen.tsx",
        lineNumber: 799,
        columnNumber: 5
    }, this);
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                midtransScript,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-md px-5 py-24 text-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        className: "p-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "display text-xl text-[#FCE38A]",
                                children: "Memuat data peserta..."
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 818,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 text-xs text-[#FBF6EA]",
                                children: "Mohon tunggu sebentar."
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 822,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/screens/VoteScreen.tsx",
                        lineNumber: 817,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/screens/VoteScreen.tsx",
                    lineNumber: 816,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/screens/VoteScreen.tsx",
            lineNumber: 813,
            columnNumber: 7
        }, this);
    }
    if (teamsError) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                midtransScript,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-md px-5 py-24 text-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        className: "p-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "display text-xl text-[#FCE38A]",
                                children: "Gagal memuat data peserta."
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 838,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 text-xs text-[#FBF6EA]",
                                children: teamsError
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 842,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/dukung",
                                className: "mt-5",
                                children: "Kembali ke Pilih Pasukan"
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 846,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/screens/VoteScreen.tsx",
                        lineNumber: 837,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/screens/VoteScreen.tsx",
                    lineNumber: 836,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/screens/VoteScreen.tsx",
            lineNumber: 833,
            columnNumber: 7
        }, this);
    }
    if (!team) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                midtransScript,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-md px-5 py-24 text-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        className: "p-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "display text-xl text-[#FCE38A]",
                                children: "Pasukan tidak ditemukan."
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 865,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/dukung",
                                className: "mt-5",
                                children: "Kembali ke Pilih Pasukan"
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 869,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/screens/VoteScreen.tsx",
                        lineNumber: 864,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/screens/VoteScreen.tsx",
                    lineNumber: 863,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/screens/VoteScreen.tsx",
            lineNumber: 860,
            columnNumber: 7
        }, this);
    }
    const terminalOrder = order?.status === "EXPIRED" || order?.status === "CANCELLED";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            midtransScript,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-xl px-4 py-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldOrbitPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        className: "p-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-end p-2",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    children: team.category
                                }, void 0, false, {
                                    fileName: "[project]/components/screens/VoteScreen.tsx",
                                    lineNumber: 892,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 891,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$teams$2f$TeamArtwork$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                framed: true,
                                className: "h-48 sm:h-64",
                                team: team
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 897,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-4 text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "display text-xs font-semibold uppercase tracking-[0.12em] text-[#FCE38A] sm:text-sm",
                                        children: "Pasopati Championship III"
                                    }, void 0, false, {
                                        fileName: "[project]/components/screens/VoteScreen.tsx",
                                        lineNumber: 904,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "display gold-text mt-3 text-2xl uppercase sm:text-3xl",
                                        children: team.school
                                    }, void 0, false, {
                                        fileName: "[project]/components/screens/VoteScreen.tsx",
                                        lineNumber: 908,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-3 text-sm font-bold text-[#FBF6EA] sm:text-base",
                                        children: [
                                            team.totalVotes.toLocaleString("id-ID"),
                                            " ",
                                            "vote ·",
                                            " ",
                                            team.percentage.toFixed(1),
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/screens/VoteScreen.tsx",
                                        lineNumber: 912,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 903,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/screens/VoteScreen.tsx",
                        lineNumber: 890,
                        columnNumber: 9
                    }, this),
                    votingClosed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-5 rounded-xl border border-[rgba(212,175,55,0.42)] bg-[var(--bg-obsidian)]/85 p-4 text-center",
                        role: "status",
                        "aria-live": "polite",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-extrabold uppercase text-[#FCE38A]",
                                children: "VOTING TELAH BERAKHIR"
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 931,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-2 text-[10px] leading-relaxed text-[#FBF6EA]",
                                children: [
                                    "Voting ditutup pada",
                                    " ",
                                    "11 November 2026",
                                    " ",
                                    "pukul 12:00 WIB."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 935,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/screens/VoteScreen.tsx",
                        lineNumber: 926,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "mt-5 block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sr-only",
                                children: "Nama voter"
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 944,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                className: `form-input voter-name-input text-xs uppercase disabled:cursor-not-allowed disabled:opacity-60 ${error ? "border-[#B4644F]" : ""}`,
                                onChange: (event)=>{
                                    setVoterName(event.target.value);
                                    setError("");
                                },
                                placeholder: "MASUKAN NAMA...",
                                value: voterName,
                                maxLength: 255,
                                autoComplete: "name",
                                disabled: submitting || paying || checkingStatus || Boolean(order) || votingClosed
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 948,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/screens/VoteScreen.tsx",
                        lineNumber: 943,
                        columnNumber: 9
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 rounded-lg border border-[#B4644F] bg-[#3A1A15] px-3 py-2 text-center text-[10px] font-semibold text-[#FBF6EA]",
                        role: "alert",
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/components/screens/VoteScreen.tsx",
                        lineNumber: 973,
                        columnNumber: 11
                    }, this),
                    !order && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(VoteQuantityInput, {
                                quantity: quantity,
                                onChange: setQuantity
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 983,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$voting$2f$VoteAnimationSelector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                quantity: quantity,
                                onSelect: setQuantity
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 988,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$voting$2f$VoteSummary$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                quantity: quantity === "" ? 0 : quantity
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 993,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/screens/VoteScreen.tsx",
                        lineNumber: 982,
                        columnNumber: 11
                    }, this),
                    !order ? votingClosed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-5 rounded-xl border border-[rgba(212,175,55,0.42)] bg-[var(--bg-obsidian)] p-4 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-extrabold uppercase text-[#FCE38A]",
                                children: "VOTING TELAH BERAKHIR"
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 1006,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-2 text-[10px] text-[#FBF6EA]",
                                children: "Transaksi baru sudah tidak dapat dibuat."
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 1010,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/screens/VoteScreen.tsx",
                        lineNumber: 1005,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: quantity === "" || submitting || paying || checkingStatus || !snapReady ? "pointer-events-none opacity-40" : "",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$voting$2f$VoteButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            onClick: continuePayment,
                            children: submitting ? "MEMPROSES..." : !snapReady ? "MEMUAT PEMBAYARAN..." : "LANJUT KE PEMBAYARAN"
                        }, void 0, false, {
                            fileName: "[project]/components/screens/VoteScreen.tsx",
                            lineNumber: 1026,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/screens/VoteScreen.tsx",
                        lineNumber: 1015,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$voting$2f$OrderSummary$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                transaction: order
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 1039,
                                columnNumber: 13
                            }, this),
                            snapToken && order.status === "PENDING" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    votingClosed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-4 rounded-xl border border-[rgba(212,175,55,0.42)] bg-[var(--bg-obsidian)] p-4 text-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs font-bold uppercase text-[#FCE38A]",
                                                children: "VOTING TELAH BERAKHIR"
                                            }, void 0, false, {
                                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                                lineNumber: 1048,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 text-[10px] leading-relaxed text-[#FBF6EA]",
                                                children: "Pembayaran tidak dapat dibuka kembali setelah batas voting. Jika pembayaran sudah dilakukan, gunakan tombol cek status."
                                            }, void 0, false, {
                                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                                lineNumber: 1052,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/screens/VoteScreen.tsx",
                                        lineNumber: 1047,
                                        columnNumber: 21
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$voting$2f$VoteButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        onClick: ()=>openSnapPayment(snapToken, order.orderId),
                                        children: paying ? "MEMBUKA PEMBAYARAN..." : "BAYAR DENGAN QRIS"
                                    }, void 0, false, {
                                        fileName: "[project]/components/screens/VoteScreen.tsx",
                                        lineNumber: 1060,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "btn-back-gold mt-3 w-full py-3 text-xs disabled:cursor-not-allowed disabled:opacity-60",
                                        disabled: checkingStatus || paying,
                                        onClick: ()=>void checkPaymentStatus(order.orderId),
                                        type: "button",
                                        children: checkingStatus ? "MEMERIKSA STATUS..." : "CEK STATUS PEMBAYARAN"
                                    }, void 0, false, {
                                        fileName: "[project]/components/screens/VoteScreen.tsx",
                                        lineNumber: 1074,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 1045,
                                columnNumber: 17
                            }, this),
                            terminalOrder && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn-back-gold mt-3 w-full py-3 text-xs",
                                onClick: resetOrder,
                                type: "button",
                                children: "BUAT TRANSAKSI BARU"
                            }, void 0, false, {
                                fileName: "[project]/components/screens/VoteScreen.tsx",
                                lineNumber: 1095,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/screens/VoteScreen.tsx",
                        lineNumber: 1038,
                        columnNumber: 11
                    }, this),
                    message && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-4 rounded-xl border border-[rgba(212,175,55,0.42)] bg-[var(--bg-obsidian)]/85 p-4 text-center text-xs text-[#F7F2E9]",
                        role: "status",
                        "aria-live": "polite",
                        children: message
                    }, void 0, false, {
                        fileName: "[project]/components/screens/VoteScreen.tsx",
                        lineNumber: 1107,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn-back-gold mt-5 w-full py-4 text-xs",
                        onClick: ()=>router.push("/dukung"),
                        type: "button",
                        children: "← KEMBALI PILIH PASUKAN"
                    }, void 0, false, {
                        fileName: "[project]/components/screens/VoteScreen.tsx",
                        lineNumber: 1116,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/screens/VoteScreen.tsx",
                lineNumber: 889,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/screens/VoteScreen.tsx",
        lineNumber: 886,
        columnNumber: 5
    }, this);
}
_s(VoteScreen, "bzIVOwsfL7FGV2m6PTE1IDYnfwA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$providers$2f$VotingProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useVoting"]
    ];
});
_c1 = VoteScreen;
var _c, _c1;
__turbopack_context__.k.register(_c, "VoteQuantityInput");
__turbopack_context__.k.register(_c1, "VoteScreen");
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
"[project]/components/voting/OrderSummary.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>OrderSummary
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/common/GoldPanel.tsx [app-client] (ecmascript)");
;
;
;
function OrderSummary({ transaction }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$common$2f$GoldPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        className: "mt-4 p-4 text-xs",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[rgba(252,227,138,0.78)]",
                children: "Order ID"
            }, void 0, false, {
                fileName: "[project]/components/voting/OrderSummary.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-1 break-all font-bold text-[#FCE38A]",
                children: transaction.orderId
            }, void 0, false, {
                fileName: "[project]/components/voting/OrderSummary.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-3 flex justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            transaction.voteQuantity,
                            " vote"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/voting/OrderSummary.tsx",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatRupiah"])(transaction.amount)
                    }, void 0, false, {
                        fileName: "[project]/components/voting/OrderSummary.tsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/voting/OrderSummary.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 text-[10px] uppercase text-[#FCE38A]",
                children: [
                    "Status: ",
                    transaction.status
                ]
            }, void 0, true, {
                fileName: "[project]/components/voting/OrderSummary.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/voting/OrderSummary.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = OrderSummary;
var _c;
__turbopack_context__.k.register(_c, "OrderSummary");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/voting/VoteAnimationSelector.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>VoteAnimationSelector
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$animations$2f$VoteGiftOverlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/animations/VoteGiftOverlay.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vote$2d$gift$2d$tiers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vote-gift-tiers.ts [app-client] (ecmascript)");
"use client";
;
;
;
function VoteAnimationSelector({ quantity, onSelect }) {
    const selectedTier = quantity === "" ? null : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vote$2d$gift$2d$tiers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getVoteGiftTier"])(quantity).tier;
    const renderTier = (tier)=>{
        const selected = selectedTier === tier.tier;
        const premium = tier.tier >= 4;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            "aria-label": `Pilih efek ${tier.label}, ${tier.minVotes.toLocaleString("id-ID")} vote`,
            "aria-pressed": selected,
            onClick: ()=>onSelect(tier.minVotes),
            className: `relative flex aspect-square min-w-0 flex-col items-center justify-center gap-1 rounded-lg border p-2 text-center transition-colors ${selected ? "border-[#FCE38A] bg-gradient-to-br from-[#FFF7D6] to-[#E9C45C] text-[#172234] shadow-[0_0_16px_rgba(252,227,138,0.2)]" : "border-[rgba(212,175,55,0.45)] bg-[#101927]/85 text-[#FBF6EA] hover:border-[#FCE38A]"}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "flex items-center justify-center gap-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: `flex size-6 shrink-0 items-center justify-center rounded-md border ${selected ? "border-[rgba(23,34,52,0.18)] bg-white/40" : "border-[rgba(212,175,55,0.25)] bg-[#0A1220]"}`,
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$animations$2f$VoteGiftOverlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VoteGiftIcon"], {
                                tier: tier.tier,
                                className: "h-5 w-5"
                            }, void 0, false, {
                                fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                                lineNumber: 54,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                            lineNumber: 46,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: `text-[7px] font-bold uppercase tracking-[0.08em] ${selected ? "text-[#66501B]" : "text-[#D4AF37]"}`,
                            children: premium ? "PREMIUM" : `LEVEL ${String(tier.tier + 1).padStart(2, "0")}`
                        }, void 0, false, {
                            fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                            lineNumber: 59,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                    lineNumber: 45,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "flex w-full flex-col items-center gap-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: `flex items-baseline gap-1 font-black leading-none ${selected ? "text-[#172234]" : "text-[#FFF7D6]"}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[13px] sm:text-sm",
                                    children: tier.minVotes.toLocaleString("id-ID")
                                }, void 0, false, {
                                    fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                                    lineNumber: 78,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[7px] font-bold uppercase tracking-wide",
                                    children: "vote"
                                }, void 0, false, {
                                    fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                                    lineNumber: 81,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                            lineNumber: 73,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: `max-w-full text-[10px] font-black leading-tight sm:text-[11px] ${selected ? "text-[#24344C]" : "text-[#FCE38A]"}`,
                            children: tier.label
                        }, void 0, false, {
                            fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                            lineNumber: 85,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                    lineNumber: 72,
                    columnNumber: 9
                }, this),
                selected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "display absolute right-1.5 top-1 text-xs font-black text-[#172234]",
                    "aria-hidden": "true",
                    children: "✓"
                }, void 0, false, {
                    fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                    lineNumber: 95,
                    columnNumber: 11
                }, this)
            ]
        }, tier.tier, true, {
            fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
            lineNumber: 33,
            columnNumber: 7
        }, this);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "mt-4",
        "aria-labelledby": "vote-animation-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-2 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "vote-animation-title",
                        className: "display mx-auto max-w-[300px] text-[10px] font-extrabold leading-relaxed tracking-[0.08em] text-[#FCE38A] sm:text-xs",
                        children: "PILIH JUMLAH VOTE UNTUK MENAMBAHKAN EFEK ANIMASI"
                    }, void 0, false, {
                        fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-[10px] leading-relaxed text-[#FBF6EA]/80",
                        children: "Pilih level efek; jumlah vote minimum akan terisi otomatis."
                    }, void 0, false, {
                        fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                        lineNumber: 118,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto grid w-full max-w-[348px] grid-cols-3 gap-1.5",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vote$2d$gift$2d$tiers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VOTE_GIFT_TIERS"].map((tier)=>renderTier(tier))
            }, void 0, false, {
                fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                lineNumber: 123,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-2 text-center text-[8px] leading-relaxed text-[#FCE38A]/80",
                children: "Jumlah masih bisa disesuaikan manual. Efek tampil setelah pembayaran berhasil."
            }, void 0, false, {
                fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/voting/VoteAnimationSelector.tsx",
        lineNumber: 107,
        columnNumber: 5
    }, this);
}
_c = VoteAnimationSelector;
var _c;
__turbopack_context__.k.register(_c, "VoteAnimationSelector");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/voting/VoteButton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>VoteButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
"use client";
;
function VoteButton({ children = "LANJUT KE PEMBAYARAN", disabled = false, className = "", ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        disabled: disabled,
        className: `
        gold-action-btn
        mt-5
        flex
        min-h-12
        w-full
        rounded-xl
        px-6
        text-sm
        touch-manipulation
        select-none
        ${disabled ? "cursor-not-allowed" : "cursor-pointer"}
        ${className}
      `,
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/voting/VoteButton.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_c = VoteButton;
var _c;
__turbopack_context__.k.register(_c, "VoteButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/voting/VoteSummary.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>VoteSummary
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/constants.ts [app-client] (ecmascript)");
;
;
function VoteSummary({ quantity }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "gold-panel mt-4 p-5 text-xs",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between border-b border-[rgba(212,175,55,0.28)] pb-3 text-[rgba(252,227,138,0.78)]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Harga per Vote"
                    }, void 0, false, {
                        fileName: "[project]/components/voting/VoteSummary.tsx",
                        lineNumber: 7,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        className: "text-[#FCE38A]",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatRupiah"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VOTE_PRICE"])
                    }, void 0, false, {
                        fileName: "[project]/components/voting/VoteSummary.tsx",
                        lineNumber: 8,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/voting/VoteSummary.tsx",
                lineNumber: 6,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between border-b border-[rgba(212,175,55,0.28)] py-3 text-[rgba(252,227,138,0.78)]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Jumlah Vote"
                    }, void 0, false, {
                        fileName: "[project]/components/voting/VoteSummary.tsx",
                        lineNumber: 11,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        className: "text-[#FCE38A]",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatNumber"])(quantity)
                    }, void 0, false, {
                        fileName: "[project]/components/voting/VoteSummary.tsx",
                        lineNumber: 12,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/voting/VoteSummary.tsx",
                lineNumber: 10,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-end justify-between pt-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[rgba(252,227,138,0.78)]",
                        children: "Total Pembayaran"
                    }, void 0, false, {
                        fileName: "[project]/components/voting/VoteSummary.tsx",
                        lineNumber: 15,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        className: "text-xl text-[#FCE38A]",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatRupiah"])(quantity * __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VOTE_PRICE"])
                    }, void 0, false, {
                        fileName: "[project]/components/voting/VoteSummary.tsx",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/voting/VoteSummary.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/voting/VoteSummary.tsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
_c = VoteSummary;
var _c;
__turbopack_context__.k.register(_c, "VoteSummary");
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

//# sourceMappingURL=_1samypo-fwdd6._.js.map