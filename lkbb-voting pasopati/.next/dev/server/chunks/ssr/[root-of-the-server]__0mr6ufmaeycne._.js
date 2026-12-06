module.exports = [
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:diagnostics_channel [external] (node:diagnostics_channel, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:diagnostics_channel", () => require("node:diagnostics_channel"));

module.exports = mod;
}),
"[externals]/process [external] (process, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("process", () => require("process"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/string_decoder [external] (string_decoder, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("string_decoder", () => require("string_decoder"));

module.exports = mod;
}),
"[externals]/timers [external] (timers, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("timers", () => require("timers"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[project]/app/dukung/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Page,
    "dynamic",
    ()=>dynamic,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$teams$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/teams.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$screens$2f$SupportScreen$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/screens/SupportScreen.tsx [app-rsc] (ecmascript)");
;
;
;
const dynamic = "force-dynamic";
const metadata = {
    title: "Dukung",
    description: "Pilih dan dukung pasukan favoritmu."
};
async function Page() {
    let initialTeams = [];
    let initialError = "";
    try {
        initialTeams = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$teams$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getTeams"])();
    } catch (error) {
        console.error("GET SUPPORT PAGE TEAMS ERROR:", error);
        initialError = "Data peserta gagal dimuat. Silakan coba lagi.";
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$screens$2f$SupportScreen$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        initialTeams: initialTeams,
        initialError: initialError
    }, void 0, false, {
        fileName: "[project]/app/dukung/page.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/dukung/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/dukung/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/components/screens/SupportScreen.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/screens/SupportScreen.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/screens/SupportScreen.tsx", "default");
}),
"[project]/components/screens/SupportScreen.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$screens$2f$SupportScreen$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/screens/SupportScreen.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$screens$2f$SupportScreen$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/lib/db.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$mysql2$2f$promise$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/mysql2/promise.js [app-rsc] (ecmascript)");
;
/*
 * Database production (TiDB Cloud, Aiven, dsb.) umumnya mewajibkan
 * koneksi TLS. Aktifkan dengan DB_SSL=true di environment Vercel.
 */ const useSsl = process.env.DB_SSL === "true";
const pool = globalThis.lkbbMysqlPool ?? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$mysql2$2f$promise$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].createPool({
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD ?? "",
    database: process.env.DB_NAME ?? "lkbb_voting_pasopati",
    waitForConnections: true,
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT ?? 10),
    queueLimit: 0,
    ...useSsl ? {
        ssl: {
            minVersion: "TLSv1.2"
        }
    } : {}
});
if ("TURBOPACK compile-time truthy", 1) {
    globalThis.lkbbMysqlPool = pool;
}
const __TURBOPACK__default__export__ = pool;
}),
"[project]/lib/teams.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getTeams",
    ()=>getTeams,
    "getTrendingTeams",
    ()=>getTrendingTeams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db.ts [app-rsc] (ecmascript)");
;
async function getTeams() {
    const [rows] = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].query(`
      SELECT
        t.id,
        t.nama_pasukan,
        t.sekolah,
        t.tingkatan,
        t.foto,
        COALESCE(
          SUM(
            CASE
              WHEN tr.status = 'PAID' THEN tr.jumlah_vote
              ELSE 0
            END
          ),
          0
        ) AS total_vote
      FROM teams t
      LEFT JOIN transactions tr
        ON tr.team_id = t.id
      WHERE t.tingkatan IN ('SD', 'SMP', 'SMA')
      GROUP BY
        t.id,
        t.nama_pasukan,
        t.sekolah,
        t.tingkatan,
        t.foto
      ORDER BY t.id ASC
    `);
    const grandTotal = rows.reduce((total, team)=>total + Number(team.total_vote ?? 0), 0);
    return rows.map((team)=>{
        const totalVotes = Number(team.total_vote ?? 0);
        return {
            id: String(team.id),
            name: team.nama_pasukan,
            school: team.sekolah,
            category: team.tingkatan,
            location: "",
            image: team.foto ?? "",
            totalVotes,
            percentage: grandTotal > 0 ? totalVotes / grandTotal * 100 : 0,
            status: "ACTIVE"
        };
    });
}
async function getTrendingTeams() {
    const [rows] = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].query(`
      WITH team_votes AS (
        SELECT
          t.id,
          t.nama_pasukan,
          t.sekolah,
          t.tingkatan,
          t.foto,
          COALESCE(SUM(tr.jumlah_vote), 0) AS total_vote
        FROM teams t
        LEFT JOIN transactions tr
          ON tr.team_id = t.id
          AND tr.status = 'PAID'
        WHERE t.tingkatan IN ('SD', 'SMP', 'SMA')
        GROUP BY
          t.id,
          t.nama_pasukan,
          t.sekolah,
          t.tingkatan,
          t.foto
      ),
      ranked_teams AS (
        SELECT
          id,
          nama_pasukan,
          sekolah,
          tingkatan,
          foto,
          total_vote,
          SUM(total_vote) OVER () AS grand_total,
          ROW_NUMBER() OVER (
            PARTITION BY tingkatan
            ORDER BY total_vote DESC, id ASC
          ) AS team_rank
        FROM team_votes
      )
      SELECT
        id,
        nama_pasukan,
        sekolah,
        tingkatan,
        foto,
        total_vote,
        grand_total
      FROM ranked_teams
      WHERE team_rank = 1
      ORDER BY FIELD(tingkatan, 'SD', 'SMP', 'SMA')
    `);
    return rows.map((team)=>{
        const totalVotes = Number(team.total_vote ?? 0);
        const grandTotal = Number(team.grand_total ?? 0);
        return {
            rank: 1,
            id: String(team.id),
            name: team.nama_pasukan,
            school: team.sekolah,
            category: team.tingkatan,
            location: "",
            image: team.foto ?? "",
            totalVotes,
            percentage: grandTotal > 0 ? totalVotes / grandTotal * 100 : 0,
            status: "ACTIVE"
        };
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0mr6ufmaeycne._.js.map