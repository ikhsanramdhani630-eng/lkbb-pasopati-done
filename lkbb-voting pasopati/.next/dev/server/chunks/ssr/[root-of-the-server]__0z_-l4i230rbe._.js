module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[project]/components/animations/VoteGiftOverlay.module.css [app-ssr] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "canvas": "VoteGiftOverlay-module__lXCeEa__canvas",
  "card": "VoteGiftOverlay-module__lXCeEa__card",
  "copy": "VoteGiftOverlay-module__lXCeEa__copy",
  "count": "VoteGiftOverlay-module__lXCeEa__count",
  "icon": "VoteGiftOverlay-module__lXCeEa__icon",
  "name": "VoteGiftOverlay-module__lXCeEa__name",
  "scene": "VoteGiftOverlay-module__lXCeEa__scene",
  "slot": "VoteGiftOverlay-module__lXCeEa__slot",
  "team": "VoteGiftOverlay-module__lXCeEa__team",
});
}),
"[project]/components/animations/VoteGiftOverlay.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VoteGiftIcon",
    ()=>VoteGiftIcon,
    "default",
    ()=>VoteGiftOverlay
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$VoteGiftContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/contexts/VoteGiftContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vote$2d$gift$2d$tiers$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vote-gift-tiers.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$animations$2f$VoteGiftOverlay$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/animations/VoteGiftOverlay.module.css [app-ssr] (css module)");
"use client";
;
;
;
;
;
const DURATIONS = [
    2100,
    2600,
    3100,
    3600,
    4100,
    4600
];
const GOLD = [
    "#FCE38A",
    "#FFF7D6",
    "#D4AF37",
    "#FCE38A",
    "#FFF7D6"
];
const formatter = new Intl.NumberFormat("id-ID");
const clamp = (value, min = 0, max = 1)=>Math.max(min, Math.min(max, value));
function VoteGiftIcon({ tier, className }) {
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])().replace(/[^A-Za-z0-9_-]/g, "");
    const gold = `url(#gold-${id})`;
    const light = `url(#light-${id})`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 0 100 100",
        "aria-hidden": "true",
        focusable: "false",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                        id: `gold-${id}`,
                        x1: "0",
                        y1: "0",
                        x2: "0.8",
                        y2: "1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                stopColor: "#FFF7D6"
                            }, void 0, false, {
                                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                offset: "0.35",
                                stopColor: "#D4AF37"
                            }, void 0, false, {
                                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                                lineNumber: 73,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                offset: "0.65",
                                stopColor: "#9E6E16"
                            }, void 0, false, {
                                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                offset: "1",
                                stopColor: "#ffe69d"
                            }, void 0, false, {
                                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                                lineNumber: 81,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                        id: `light-${id}`,
                        x1: "0",
                        y1: "0",
                        x2: "0",
                        y2: "1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                stopColor: "#FFF7D6"
                            }, void 0, false, {
                                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                                lineNumber: 94,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                offset: "1",
                                stopColor: "#D4AF37"
                            }, void 0, false, {
                                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                                lineNumber: 95,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            tier === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M50 8 60 38 91 50 60 60 50 92 40 60 9 50 40 38Z",
                        fill: gold,
                        stroke: "#FFF7D6",
                        strokeWidth: "1.5"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 104,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m80 8 3 10 10 3-10 4-3 10-3-10-10-4 10-3Z",
                        fill: "#FFF7D6"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 110,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                lineNumber: 103,
                columnNumber: 9
            }, this),
            tier === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m27 66-8 23 24-11Z",
                        fill: "#D4AF37"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 119,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m28 70-4 11 12-5Z",
                        fill: "#FFF7D6"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 123,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m32 41-16 8-2 22 24-12M56 65l-8 20 21-4 8-19",
                        fill: gold,
                        stroke: "#f5d281",
                        strokeWidth: "1.4",
                        strokeLinejoin: "round"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 127,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M29 63C26 41 50 14 83 12c0 31-21 56-43 59Z",
                        fill: light,
                        stroke: "#FFF7D6",
                        strokeWidth: "2"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 134,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M67 16c8-3 12-3 16-4 0 7-2 14-4 18Z",
                        fill: "#9E6E16"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 140,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "59",
                        cy: "37",
                        r: "9",
                        fill: "#111a29",
                        stroke: "#D4AF37",
                        strokeWidth: "3"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 144,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m55 33 3-2",
                        stroke: "#FFF7D6",
                        strokeWidth: "2",
                        strokeLinecap: "round"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 152,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m31 62 9 9-9 6-6-6Z",
                        fill: "#9E6E16",
                        stroke: "#FCE38A"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 158,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M7 61 21 47M4 78l12-12M28 93l13-13",
                        stroke: "#FFF7D6",
                        strokeWidth: "2",
                        strokeLinecap: "round"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 163,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                lineNumber: 118,
                columnNumber: 9
            }, this),
            tier === 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m50 4 6 27 17-15-8 24 29 10-29 8 8 26-17-15-6 27-7-27-18 15 9-26L5 50l29-10-9-24 18 15Z",
                        fill: gold,
                        stroke: "#FFF7D6"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 174,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "50",
                        cy: "50",
                        r: "13",
                        fill: "#FFF7D6"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 179,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                lineNumber: 173,
                columnNumber: 9
            }, this),
            tier === 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m13 30 21 19 16-29 17 29 21-19-9 47H23Z",
                        fill: gold,
                        stroke: "#FFF7D6",
                        strokeWidth: "2",
                        strokeLinejoin: "round"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 190,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M25 73h53v12H25Z",
                        fill: light,
                        stroke: "#FFF7D6",
                        strokeWidth: "2"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 197,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m49 43 8 11-8 11-8-11Z",
                        fill: "#FFF7D6",
                        stroke: "#b77b26"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 203,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        fill: light,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "13",
                                cy: "27",
                                r: "5"
                            }, void 0, false, {
                                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                                lineNumber: 209,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "50",
                                cy: "16",
                                r: "5"
                            }, void 0, false, {
                                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                                lineNumber: 210,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "89",
                                cy: "27",
                                r: "5"
                            }, void 0, false, {
                                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                                lineNumber: 211,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 208,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                lineNumber: 189,
                columnNumber: 9
            }, this),
            tier >= 4 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M26 22H13v15c0 13 13 20 25 20M74 22h13v15c0 13-13 20-25 20",
                        fill: "none",
                        stroke: "#D4AF37",
                        strokeWidth: "7"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 218,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M27 15h46v27c0 17-12 27-23 27S27 59 27 42Z",
                        fill: gold,
                        stroke: "#FFF7D6",
                        strokeWidth: "2"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 224,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M44 68h12v14H44Z",
                        fill: gold
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 230,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M31 83h38v9H31Z",
                        fill: light,
                        stroke: "#D4AF37"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 234,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m50 28 4 9 10 1-8 7 3 10-9-5-9 5 3-10-8-7 10-1Z",
                        fill: "#FFF7D6",
                        stroke: "#9E6E16"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 239,
                        columnNumber: 11
                    }, this),
                    tier === 5 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "m15 61-7 8 4 8-5 5 11 4M85 61l7 8-4 8 5 5-11 4",
                                fill: "none",
                                stroke: "#D4AF37",
                                strokeWidth: "3",
                                strokeLinecap: "round"
                            }, void 0, false, {
                                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                                lineNumber: 247,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "m50 0 2 6 7 2-7 2-2 6-2-6-7-2 7-2Z",
                                fill: "#FFF7D6"
                            }, void 0, false, {
                                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                                lineNumber: 254,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 246,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                lineNumber: 217,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
function GiftAnimation({ gift, onDone }) {
    const tier = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vote$2d$gift$2d$tiers$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getVoteGiftTier"])(gift.amount).tier;
    const cardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const sceneRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const iconRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const card = cardRef.current;
        const scene = sceneRef.current;
        const canvas = canvasRef.current;
        const icon = iconRef.current;
        if (!card || !scene || !canvas || !icon) {
            return;
        }
        const ctx = canvas.getContext("2d");
        const duration = DURATIONS[tier];
        if (!ctx) {
            card.style.opacity = "1";
            const fallback = window.setTimeout(()=>onDone(gift.id), duration);
            return ()=>{
                window.clearTimeout(fallback);
            };
        }
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        let reduced = media.matches;
        let width = 104;
        let height = 104;
        let seed = 497;
        let raf = 0;
        let stopped = false;
        let particles = [];
        const started = performance.now();
        const random = ()=>{
            seed = seed * 16807 % 2147483647;
            return (seed - 1) / 2147483646;
        };
        const burst = (x, y, count, born, speed)=>{
            for(let i = 0; i < count; i++){
                const angle = Math.PI * 2 * i / count + random() * 0.15;
                particles.push({
                    kind: "star",
                    x,
                    y,
                    vx: Math.cos(angle) * speed * (0.5 + random() * 0.5),
                    vy: Math.sin(angle) * speed * (0.5 + random() * 0.5),
                    born,
                    life: 1.2 + random() * 0.8,
                    size: 1 + random() * 1.5,
                    color: GOLD[i % 5]
                });
            }
        };
        const fit = ()=>{
            const rect = scene.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            seed = 497 + gift.amount % 1000000 + tier * 17;
            particles = [];
            if (tier <= 1) {
                const count = tier === 0 ? 12 : 16;
                for(let i = 0; i < count; i++){
                    particles.push({
                        kind: "spark",
                        x: width * (0.15 + random() * 0.55),
                        y: height * (0.35 + random() * 0.45),
                        vx: tier === 0 ? (random() - 0.5) * 8 : -7 - random() * 7,
                        vy: tier === 0 ? -6 - random() * 12 : 9 + random() * 9,
                        born: random() * (tier === 0 ? 0.3 : 1.7),
                        life: tier === 0 ? 1.2 + random() * 0.6 : 0.65 + random() * 0.4,
                        size: tier === 0 ? 2 + random() * 3 : 0.8 + random() * 0.8,
                        color: GOLD[i % 5]
                    });
                }
            }
            if (tier === 2) {
                burst(width * 0.5, height * 0.45, 34, 0.1, width * 0.65);
                burst(width * 0.5, height * 0.45, 16, 0.65, width * 0.4);
            }
            if (tier >= 3) {
                const count = tier === 3 ? 34 : 48;
                for(let i = 0; i < count; i++){
                    particles.push({
                        kind: "confetti",
                        x: random() * width,
                        y: -30 - random() * height * 0.25,
                        vx: (random() - 0.5) * 35,
                        vy: height * (0.18 + random() * 0.22),
                        born: random() * 0.9,
                        life: 4,
                        size: 3 + random() * 3,
                        color: GOLD[i % 5],
                        spin: random() * 6
                    });
                }
            }
            if (tier === 5) {
                burst(width * 0.22, height * 0.25, 32, 0.2, width * 0.4);
                burst(width * 0.8, height * 0.3, 32, 0.85, width * 0.4);
                burst(width * 0.5, height * 0.15, 38, 1.55, width * 0.46);
                burst(width * 0.27, height * 0.43, 26, 2.3, width * 0.3);
                burst(width * 0.76, height * 0.43, 26, 2.8, width * 0.3);
            }
        };
        const drawParticle = (particle, elapsed)=>{
            const t = elapsed - particle.born;
            if (t < 0 || t > particle.life) {
                return;
            }
            const x = particle.x + particle.vx * t + (particle.kind === "confetti" ? Math.sin(t * 3 + (particle.spin || 0)) * 12 : 0);
            const y = particle.y + particle.vy * t + (particle.kind === "star" ? height * 0.0175 * t * t : 0);
            const alpha = Math.min(1, t * 9) * Math.pow(1 - t / particle.life, 0.6);
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.translate(x, y);
            if (particle.kind === "confetti") {
                ctx.rotate(t * 3 + (particle.spin || 0));
                ctx.scale(Math.cos(t * 5 + (particle.spin || 0)), 1);
                ctx.fillStyle = particle.color;
                ctx.fillRect(-particle.size * 0.5, -particle.size, particle.size, particle.size * 2);
            } else {
                if (particle.kind === "star") {
                    ctx.globalAlpha = alpha * 0.3;
                    ctx.strokeStyle = particle.color;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(-particle.vx * 0.05, -particle.vy * 0.05);
                    ctx.lineTo(0, 0);
                    ctx.stroke();
                    ctx.globalAlpha = alpha;
                }
                const size = particle.size;
                ctx.fillStyle = particle.color;
                ctx.shadowColor = particle.color;
                ctx.shadowBlur = particle.kind === "spark" ? 7 : 4;
                ctx.beginPath();
                ctx.moveTo(0, -size * 1.5);
                ctx.lineTo(size * 0.4, -size * 0.4);
                ctx.lineTo(size * 1.5, 0);
                ctx.lineTo(size * 0.4, size * 0.4);
                ctx.lineTo(0, size * 1.5);
                ctx.lineTo(-size * 0.4, size * 0.4);
                ctx.lineTo(-size * 1.5, 0);
                ctx.lineTo(-size * 0.4, -size * 0.4);
                ctx.closePath();
                ctx.fill();
            }
            ctx.restore();
        };
        const frame = (now)=>{
            if (stopped) {
                return;
            }
            const t = Math.min(now - started, duration);
            const opacity = Math.min(clamp(t / 300), clamp((duration - t) / 450));
            ctx.clearRect(0, 0, width, height);
            card.style.opacity = String(opacity);
            card.style.transform = reduced ? "none" : `translateX(${Math.pow(1 - clamp(t / 300), 3) * 16}px)`;
            icon.style.transform = "none";
            if (t >= duration) {
                stopped = true;
                onDone(gift.id);
                return;
            }
            if (!reduced) {
                if (tier === 1) {
                    const progress = t / duration;
                    icon.style.transform = `
            translate(
              ${(progress - 0.5) * 26}px,
              ${12 - progress * 26}px
            )
            rotate(${-4 + Math.sin(t / 180) * 2}deg)
          `;
                    ctx.save();
                    ctx.lineCap = "round";
                    for(let i = 0; i < 4; i++){
                        const shift = (t / 650 + i * 0.27) % 1;
                        ctx.globalAlpha = (1 - shift) * 0.55 * opacity;
                        ctx.strokeStyle = i % 2 ? "#FFF7D6" : "#D4AF37";
                        ctx.lineWidth = 1.2;
                        ctx.beginPath();
                        ctx.moveTo(width * (0.53 - shift * 0.1), height * (0.48 + shift * 0.1 + i * 0.08));
                        ctx.quadraticCurveTo(width * (0.25 - shift * 0.1), height * (0.7 + shift * 0.14 + i * 0.05), width * 0.06, height * (0.75 + shift * 0.15 + i * 0.06));
                        ctx.stroke();
                    }
                    ctx.restore();
                }
                if (tier >= 4) {
                    ctx.save();
                    ctx.translate(width * 0.5, height * 0.4);
                    ctx.rotate(t / 8500);
                    ctx.globalAlpha = opacity * 0.16;
                    for(let i = 0; i < 10; i++){
                        ctx.rotate(Math.PI / 5);
                        const gradient = ctx.createLinearGradient(0, 0, 0, -height * 0.7);
                        gradient.addColorStop(0, "#FFF7D6");
                        gradient.addColorStop(1, "#FFF7D600");
                        ctx.fillStyle = gradient;
                        ctx.beginPath();
                        ctx.moveTo(0, 0);
                        ctx.lineTo(-width * 0.1, -height * 0.7);
                        ctx.lineTo(width * 0.1, -height * 0.7);
                        ctx.closePath();
                        ctx.fill();
                    }
                    ctx.restore();
                }
                if (tier === 2) {
                    const progress = clamp(t / 1800);
                    ctx.save();
                    ctx.globalAlpha = opacity * (1 - progress) * 0.5;
                    ctx.strokeStyle = "#FFF7D6";
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(width * 0.5, height * 0.45, 4 + progress * width * 0.45, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.restore();
                }
                particles.forEach((particle)=>{
                    drawParticle(particle, t / 1000);
                });
            }
            raf = window.requestAnimationFrame(frame);
        };
        const updateMotion = ()=>{
            reduced = media.matches;
        };
        const observer = new ResizeObserver(fit);
        observer.observe(scene);
        media.addEventListener("change", updateMotion);
        fit();
        raf = window.requestAnimationFrame(frame);
        return ()=>{
            stopped = true;
            window.cancelAnimationFrame(raf);
            observer.disconnect();
            media.removeEventListener("change", updateMotion);
            ctx.clearRect(0, 0, width, height);
        };
    }, [
        gift.id,
        gift.amount,
        onDone,
        tier
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        ref: cardRef,
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$animations$2f$VoteGiftOverlay$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].card,
        "data-tier": tier,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: sceneRef,
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$animations$2f$VoteGiftOverlay$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].scene,
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                        ref: canvasRef,
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$animations$2f$VoteGiftOverlay$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].canvas
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 838,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: iconRef,
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$animations$2f$VoteGiftOverlay$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].icon,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(VoteGiftIcon, {
                            tier: tier
                        }, void 0, false, {
                            fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                            lineNumber: 847,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 843,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                lineNumber: 833,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$animations$2f$VoteGiftOverlay$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].copy,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$animations$2f$VoteGiftOverlay$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].name,
                        children: gift.voterName || "Pendukung"
                    }, void 0, false, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 852,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$animations$2f$VoteGiftOverlay$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].count,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: [
                                    "+",
                                    formatter.format(gift.amount)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                                lineNumber: 857,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "VOTE"
                            }, void 0, false, {
                                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                                lineNumber: 860,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 856,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$animations$2f$VoteGiftOverlay$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].team,
                        children: [
                            "untuk ",
                            gift.teamName
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                        lineNumber: 863,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
                lineNumber: 851,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
        lineNumber: 828,
        columnNumber: 5
    }, this);
}
function VoteGiftOverlay() {
    const { currentGift, finishGift } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$VoteGiftContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVoteGift"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$animations$2f$VoteGiftOverlay$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].slot,
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: currentGift && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(GiftAnimation, {
            gift: currentGift,
            onDone: finishGift
        }, currentGift.id, false, {
            fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
            lineNumber: 885,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/animations/VoteGiftOverlay.tsx",
        lineNumber: 878,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/layout/DecorativeBackdrop.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DecorativeBackdrop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function DecorativeBackdrop() {
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const goldRgb = getComputedStyle(document.documentElement).getPropertyValue("--gold-rgb").trim();
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const particles = [];
        let frame = 0;
        let width = 0;
        let height = 0;
        const resize = ()=>{
            const ratio = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.round(width * ratio);
            canvas.height = Math.round(height * ratio);
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        };
        resize();
        window.addEventListener("resize", resize);
        for(let i = 0; i < 42; i += 1){
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: 0.7 + Math.random() * 1.6,
                vx: (Math.random() - 0.5) * 0.18,
                vy: -0.14 - Math.random() * 0.25,
                a: 0.2 + Math.random() * 0.55
            });
        }
        const draw = ()=>{
            ctx.clearRect(0, 0, width, height);
            for (const p of particles){
                if (!reducedMotion) {
                    p.x += p.vx;
                    p.y += p.vy;
                    if (p.y < -8) {
                        p.y = height + 8;
                        p.x = Math.random() * width;
                    }
                    if (p.x < -8) p.x = width + 8;
                    if (p.x > width + 8) p.x = -8;
                }
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${goldRgb}, ${p.a})`;
                ctx.fill();
            }
            if (!reducedMotion) frame = window.requestAnimationFrame(draw);
        };
        draw();
        return ()=>{
            window.removeEventListener("resize", resize);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pasopati-ambient",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/layout/DecorativeBackdrop.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pasopati-column pasopati-column-left",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/layout/DecorativeBackdrop.tsx",
                lineNumber: 95,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pasopati-column pasopati-column-right",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/layout/DecorativeBackdrop.tsx",
                lineNumber: 99,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                id: "pasopatiParticleCanvas",
                className: "bg-particle-canvas",
                ref: canvasRef,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/layout/DecorativeBackdrop.tsx",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "event-ornament-layer",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "event-ornament event-curtain event-curtain-left",
                        src: "/assets/event-ornaments/curtain-left.webp",
                        alt: "",
                        loading: "lazy",
                        decoding: "async"
                    }, void 0, false, {
                        fileName: "[project]/components/layout/DecorativeBackdrop.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "event-ornament event-curtain event-curtain-right",
                        src: "/assets/event-ornaments/curtain-right.webp",
                        alt: "",
                        loading: "lazy",
                        decoding: "async"
                    }, void 0, false, {
                        fileName: "[project]/components/layout/DecorativeBackdrop.tsx",
                        lineNumber: 117,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "event-ornament event-statue event-statue-left",
                        src: "/assets/event-ornaments/trident-king-left.webp",
                        alt: "",
                        loading: "lazy",
                        decoding: "async"
                    }, void 0, false, {
                        fileName: "[project]/components/layout/DecorativeBackdrop.tsx",
                        lineNumber: 124,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "event-ornament event-statue event-statue-right",
                        src: "/assets/event-ornaments/muse-right.webp",
                        alt: "",
                        loading: "lazy",
                        decoding: "async"
                    }, void 0, false, {
                        fileName: "[project]/components/layout/DecorativeBackdrop.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "event-ornament event-vase event-vase-left",
                        src: "/assets/event-ornaments/vase-gold-left.webp",
                        alt: "",
                        loading: "lazy",
                        decoding: "async"
                    }, void 0, false, {
                        fileName: "[project]/components/layout/DecorativeBackdrop.tsx",
                        lineNumber: 138,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "event-ornament event-vase event-vase-right",
                        src: "/assets/event-ornaments/vase-gold-right.webp",
                        alt: "",
                        loading: "lazy",
                        decoding: "async"
                    }, void 0, false, {
                        fileName: "[project]/components/layout/DecorativeBackdrop.tsx",
                        lineNumber: 145,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "event-ornament event-emblem",
                        src: "/assets/event-ornaments/laurel-emblem.webp",
                        alt: "",
                        loading: "lazy",
                        decoding: "async"
                    }, void 0, false, {
                        fileName: "[project]/components/layout/DecorativeBackdrop.tsx",
                        lineNumber: 152,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "event-ornament event-flourish",
                        src: "/assets/event-ornaments/fleur-de-lis.webp",
                        alt: "",
                        loading: "lazy",
                        decoding: "async"
                    }, void 0, false, {
                        fileName: "[project]/components/layout/DecorativeBackdrop.tsx",
                        lineNumber: 159,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/layout/DecorativeBackdrop.tsx",
                lineNumber: 109,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/layout/DecorativeBackdrop.tsx",
        lineNumber: 93,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/layout/NavIcon.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>NavIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function NavIcon({ type }) {
    const icons = {
        home: {
            src: "/assets/98e8e.svg",
            width: 11.4142,
            height: 11.4142
        },
        support: {
            src: "/assets/fa032.svg",
            width: 10.0154,
            height: 11.0798
        },
        rank: {
            src: "/assets/3fbb1.svg",
            width: 12.9142,
            height: 12.9142
        },
        voter: {
            src: "/assets/98fd1.svg",
            width: 12.9142,
            height: 12.9142
        }
    };
    const icon = icons[type];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        alt: "",
        className: "mb-1 block",
        height: icon.height,
        src: icon.src,
        width: icon.width
    }, void 0, false, {
        fileName: "[project]/components/layout/NavIcon.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/layout/NavigationBar.module.css [app-ssr] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "floatingTrack": "NavigationBar-module__LMP4Eq__floatingTrack",
  "iconWrap": "NavigationBar-module__LMP4Eq__iconWrap",
  "label": "NavigationBar-module__LMP4Eq__label",
  "link": "NavigationBar-module__LMP4Eq__link",
  "navigation": "NavigationBar-module__LMP4Eq__navigation",
});
}),
"[project]/components/layout/NavigationBar.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>NavigationBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$NavIcon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/NavIcon.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$NavigationBar$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/layout/NavigationBar.module.css [app-ssr] (css module)");
"use client";
;
;
;
;
;
const links = [
    [
        "/",
        "BERANDA",
        "home"
    ],
    [
        "/dukung",
        "DUKUNG",
        "support"
    ],
    [
        "/peringkat",
        "PERINGKAT",
        "rank"
    ],
    [
        "/top-voter",
        "TOP VOTER",
        "voter"
    ]
];
function NavigationBar({ variant, className = "" }) {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const activeIndex = links.findIndex(([href])=>pathname === href || href !== "/" && pathname.startsWith(`${href}/`) || href === "/dukung" && pathname.startsWith("/vote/"));
    const variantClass = variant === "mobile" ? __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$NavigationBar$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].mobile : variant === "desktop" ? __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$NavigationBar$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].desktop : "";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        "aria-label": "Navigasi utama",
        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$NavigationBar$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].navigation} ${variantClass} ${className}`.trim(),
        style: {
            "--index": Math.max(activeIndex, 0)
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$NavigationBar$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].floatingTrack,
                "aria-hidden": "true",
                "data-visible": activeIndex >= 0
            }, void 0, false, {
                fileName: "[project]/components/layout/NavigationBar.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            links.map(([href, label, icon], index)=>{
                const active = activeIndex === index;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    href: href,
                    "aria-current": active ? "page" : undefined,
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$NavigationBar$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].link,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$NavigationBar$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].iconWrap,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$NavIcon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                type: icon
                            }, void 0, false, {
                                fileName: "[project]/components/layout/NavigationBar.tsx",
                                lineNumber: 64,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/layout/NavigationBar.tsx",
                            lineNumber: 63,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$NavigationBar$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].label,
                            children: label
                        }, void 0, false, {
                            fileName: "[project]/components/layout/NavigationBar.tsx",
                            lineNumber: 67,
                            columnNumber: 13
                        }, this)
                    ]
                }, href, true, {
                    fileName: "[project]/components/layout/NavigationBar.tsx",
                    lineNumber: 57,
                    columnNumber: 11
                }, this);
            })
        ]
    }, void 0, true, {
        fileName: "[project]/components/layout/NavigationBar.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/providers/VotingProvider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>VotingProvider,
    "useVoting",
    ()=>useVoting
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const TEAM_REQUEST_TIMEOUT = 10000;
const VotingContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(null);
function VotingProvider({ children }) {
    const [teams, setTeams] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [transactions, setTransactions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    /*
   * ============================================================
   * REFRESH DATA PESERTA
   * ============================================================
   */ const refreshTeams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        const controller = new AbortController();
        const timeout = setTimeout(()=>controller.abort(), TEAM_REQUEST_TIMEOUT);
        try {
            const response = await fetch("/api/teams", {
                cache: "no-store",
                signal: controller.signal
            });
            const data = await response.json();
            if (!response.ok || !data.success) {
                throw new Error(data.message ?? "Gagal mengambil data peserta.");
            }
            if (!Array.isArray(data.teams)) {
                throw new Error("Format data peserta dari server tidak valid.");
            }
            setTeams(data.teams);
            setError("");
        } catch (err) {
            const error = err instanceof DOMException && err.name === "AbortError" ? new Error("Waktu tunggu habis saat memuat data peserta.") : err instanceof Error ? err : new Error("Gagal mengambil data peserta.");
            setError(error.message);
            throw error;
        } finally{
            clearTimeout(timeout);
        }
    }, []);
    /*
   * ============================================================
   * LOAD AWAL DATA PESERTA
   * ============================================================
   */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let active = true;
        const loadTeams = async ()=>{
            try {
                setLoading(true);
                setError("");
                await refreshTeams();
            } catch (err) {
                if (!active) return;
                setError(err instanceof Error ? err.message : "Gagal memuat data peserta.");
            } finally{
                if (active) {
                    setLoading(false);
                }
            }
        };
        loadTeams();
        return ()=>{
            active = false;
        };
    }, [
        refreshTeams
    ]);
    /*
   * ============================================================
   * BUAT TRANSAKSI MIDTRANS
   * ============================================================
   */ const createTransaction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ({ teamId, voterName, voteQuantity })=>{
        const response = await fetch("/api/transactions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                teamId,
                voterName,
                voteQuantity
            })
        });
        const data = await response.json();
        if (!response.ok || !data.success) {
            throw new Error(data.message ?? "Gagal membuat transaksi.");
        }
        if (!data.transaction || typeof data.snapToken !== "string" || !data.snapToken.trim()) {
            throw new Error("Transaksi berhasil dibuat tetapi Snap Token Midtrans tidak tersedia.");
        }
        const transaction = data.transaction;
        const snapToken = data.snapToken.trim();
        /*
         * Simpan transaksi ke state lokal.
         *
         * Jika order yang sama sudah ada,
         * jangan membuat duplikat.
         */ setTransactions((current)=>{
            const exists = current.some((item)=>item.orderId === transaction.orderId);
            if (exists) {
                return current.map((item)=>item.orderId === transaction.orderId ? transaction : item);
            }
            return [
                ...current,
                transaction
            ];
        });
        return {
            transaction,
            snapToken
        };
    }, []);
    /*
   * ============================================================
   * CEK STATUS PEMBAYARAN
   * ============================================================
   *
   * Frontend tidak menentukan sendiri bahwa pembayaran berhasil.
   *
   * Endpoint server:
   *
   * /api/transactions/[orderId]
   *
   * akan mengecek status transaksi ke Midtrans.
   *
   * Jika Midtrans mengembalikan settlement,
   * server mengubah PENDING -> PAID.
   */ const checkTransactionStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (orderId)=>{
        const normalizedOrderId = orderId.trim();
        if (!normalizedOrderId) {
            throw new Error("Order ID tidak valid.");
        }
        const response = await fetch(`/api/transactions/${encodeURIComponent(normalizedOrderId)}`, {
            method: "PATCH",
            cache: "no-store"
        });
        const data = await response.json();
        /*
         * Status 409 dari endpoint kita dapat berarti
         * pembayaran belum selesai.
         *
         * Dalam kondisi ini, jika server masih mengirim
         * data transaksi, kita simpan status tersebut
         * tanpa membuat error pada UI.
         */ if (response.status === 409 && data.transaction) {
            const transaction = data.transaction;
            setTransactions((current)=>{
                const exists = current.some((item)=>item.orderId === transaction.orderId);
                if (!exists) {
                    return [
                        ...current,
                        transaction
                    ];
                }
                return current.map((item)=>item.orderId === transaction.orderId ? transaction : item);
            });
            return {
                transaction,
                midtransStatus: typeof data.midtransStatus === "string" ? data.midtransStatus : null,
                paymentType: typeof data.paymentType === "string" ? data.paymentType : null,
                transactionId: typeof data.transactionId === "string" ? data.transactionId : null
            };
        }
        /*
         * Error selain status 409.
         */ if (!response.ok || !data.success) {
            throw new Error(data.message ?? "Gagal memeriksa status pembayaran.");
        }
        if (!data.transaction) {
            throw new Error("Status berhasil diperiksa tetapi data transaksi tidak tersedia.");
        }
        const transaction = data.transaction;
        /*
         * Update transaksi lokal.
         */ setTransactions((current)=>{
            const exists = current.some((item)=>item.orderId === transaction.orderId);
            if (!exists) {
                return [
                    ...current,
                    transaction
                ];
            }
            return current.map((item)=>item.orderId === transaction.orderId ? transaction : item);
        });
        /*
         * Hanya refresh ranking ketika
         * transaksi benar-benar PAID.
         */ if (transaction.status === "PAID") {
            try {
                await refreshTeams();
            } catch (refreshError) {
                console.error("REFRESH TEAMS AFTER PAYMENT ERROR:", refreshError);
            }
        }
        return {
            transaction,
            midtransStatus: typeof data.midtransStatus === "string" ? data.midtransStatus : null,
            paymentType: typeof data.paymentType === "string" ? data.paymentType : null,
            transactionId: typeof data.transactionId === "string" ? data.transactionId : null
        };
    }, [
        refreshTeams
    ]);
    /*
   * ============================================================
   * BACKWARD COMPATIBILITY
   * ============================================================
   *
   * VoteScreen versi sebelumnya masih memanggil:
   *
   * markTransactionPaid(orderId)
   *
   * Kita arahkan fungsi tersebut ke pengecekan
   * status Midtrans yang baru.
   *
   * Jadi tidak ada lagi logika:
   *
   * "browser bilang sudah bayar -> langsung PAID"
   *
   * Server tetap menjadi pihak yang memverifikasi.
   */ const markTransactionPaid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (orderId)=>{
        const result = await checkTransactionStatus(orderId);
        return result.transaction;
    }, [
        checkTransactionStatus
    ]);
    /*
   * ============================================================
   * CONTEXT VALUE
   * ============================================================
   */ const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            transactions,
            teams,
            loading,
            error,
            refreshTeams,
            createTransaction,
            checkTransactionStatus,
            markTransactionPaid
        }), [
        transactions,
        teams,
        loading,
        error,
        refreshTeams,
        createTransaction,
        checkTransactionStatus,
        markTransactionPaid
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(VotingContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/providers/VotingProvider.tsx",
        lineNumber: 547,
        columnNumber: 5
    }, this);
}
function useVoting() {
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(VotingContext);
    if (!value) {
        throw new Error("useVoting must be used inside VotingProvider");
    }
    return value;
}
}),
"[project]/contexts/VoteGiftContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>VoteGiftProvider,
    "useVoteGift",
    ()=>useVoteGift
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const VoteGiftContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const POLL_INTERVAL = 5000;
const REQUEST_TIMEOUT = 8000;
const MAX_QUEUE = 12;
const MAX_SEEN = 4000;
function isVoteGift(value) {
    if (!value || typeof value !== "object") {
        return false;
    }
    const gift = value;
    return typeof gift.id === "string" && gift.id.length > 0 && typeof gift.teamId === "string" && typeof gift.teamName === "string" && typeof gift.amount === "number" && Number.isSafeInteger(gift.amount) && gift.amount > 0 && typeof gift.timestamp === "number" && Number.isFinite(gift.timestamp) && (gift.voterName === undefined || typeof gift.voterName === "string");
}
function useVoteGift() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(VoteGiftContext);
    if (!context) {
        throw new Error("useVoteGift must be used within VoteGiftProvider");
    }
    return context;
}
function VoteGiftProvider({ children }) {
    const [queue, setQueue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const refreshRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(()=>{});
    /*
   * Pemanggil triggerGift yang lama tetap didukung.
   * Gift selalu dibaca dan diverifikasi dari server.
   */ const triggerGift = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((_gift)=>{
        refreshRef.current();
    }, []);
    const finishGift = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        setQueue((previous)=>previous[0]?.id === id ? previous.slice(1) : previous);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let active = true;
        let initialized = false;
        let inFlight = false;
        let timer;
        let controller;
        const seen = new Set();
        async function poll() {
            if (!active || document.hidden || inFlight) {
                return;
            }
            inFlight = true;
            clearTimeout(timer);
            const request = new AbortController();
            controller = request;
            const timeout = setTimeout(()=>request.abort(), REQUEST_TIMEOUT);
            try {
                const response = await fetch("/api/vote-gifts", {
                    cache: "no-store",
                    headers: {
                        Accept: "application/json"
                    },
                    signal: request.signal
                });
                if (!response.ok) {
                    return;
                }
                const data = await response.json();
                if (!active || request.signal.aborted || document.hidden) {
                    return;
                }
                if (!data || typeof data !== "object") {
                    return;
                }
                const payload = data;
                if (payload.success !== true || !Array.isArray(payload.gifts)) {
                    return;
                }
                const gifts = payload.gifts.filter(isVoteGift);
                const unseen = gifts.filter((gift)=>!seen.has(gift.id));
                gifts.forEach((gift)=>{
                    seen.add(gift.id);
                });
                while(seen.size > MAX_SEEN){
                    const oldest = seen.values().next().value;
                    if (oldest === undefined) {
                        break;
                    }
                    seen.delete(oldest);
                }
                /*
         * Snapshot pertama menjadi baseline.
         * Vote lama tidak diputar ulang saat halaman dibuka.
         */ if (!initialized) {
                    initialized = true;
                    return;
                }
                if (unseen.length > 0) {
                    setQueue((previous)=>{
                        const next = [
                            ...previous,
                            ...unseen
                        ];
                        if (next.length <= MAX_QUEUE) {
                            return next;
                        }
                        /*
             * Saat ramai, pertahankan gift aktif
             * dan dukungan terbaru.
             */ return [
                            next[0],
                            ...next.slice(-(MAX_QUEUE - 1))
                        ];
                    });
                }
            } catch  {
            /*
         * Kegagalan notifikasi tidak menghalangi
         * pengisian atau pembayaran vote.
         */ } finally{
                clearTimeout(timeout);
                inFlight = false;
                if (controller === request) {
                    controller = undefined;
                }
                if (active && !document.hidden) {
                    timer = setTimeout(()=>void poll(), POLL_INTERVAL);
                }
            }
        }
        function refresh() {
            clearTimeout(timer);
            void poll();
        }
        function onVisibilityChange() {
            if (document.hidden) {
                clearTimeout(timer);
                controller?.abort();
                initialized = false;
                setQueue([]);
            } else {
                refresh();
            }
        }
        refreshRef.current = refresh;
        document.addEventListener("visibilitychange", onVisibilityChange);
        void poll();
        return ()=>{
            active = false;
            clearTimeout(timer);
            controller?.abort();
            refreshRef.current = ()=>{};
            document.removeEventListener("visibilitychange", onVisibilityChange);
        };
    }, []);
    const currentGift = queue[0] ?? null;
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            triggerGift,
            currentGift,
            finishGift
        }), [
        triggerGift,
        currentGift,
        finishGift
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(VoteGiftContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/contexts/VoteGiftContext.tsx",
        lineNumber: 303,
        columnNumber: 5
    }, this);
}
}),
"[project]/lib/vote-gift-tiers.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VOTE_GIFT_TIERS",
    ()=>VOTE_GIFT_TIERS,
    "getVoteGiftTier",
    ()=>getVoteGiftTier
]);
const VOTE_GIFT_TIERS = [
    {
        tier: 0,
        minVotes: 10,
        label: "SPARK"
    },
    {
        tier: 1,
        minVotes: 25,
        label: "ROCKET"
    },
    {
        tier: 2,
        minVotes: 50,
        label: "STAR BURST"
    },
    {
        tier: 3,
        minVotes: 100,
        label: "CROWN"
    },
    {
        tier: 4,
        minVotes: 500,
        label: "TROPHY"
    },
    {
        tier: 5,
        minVotes: 1000,
        label: "FIREWORKS"
    }
];
function getVoteGiftTier(amount) {
    for(let index = VOTE_GIFT_TIERS.length - 1; index >= 0; index -= 1){
        const tier = VOTE_GIFT_TIERS[index];
        if (amount >= tier.minVotes) {
            return tier;
        }
    }
    return VOTE_GIFT_TIERS[0];
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0z_-l4i230rbe._.js.map