module.exports=[54799,(t,e,a)=>{e.exports=t.x("crypto",()=>require("crypto"))},70406,(t,e,a)=>{e.exports=t.x("next/dist/compiled/@opentelemetry/api",()=>require("next/dist/compiled/@opentelemetry/api"))},18622,(t,e,a)=>{e.exports=t.x("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js",()=>require("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js"))},20635,(t,e,a)=>{e.exports=t.x("next/dist/server/app-render/action-async-storage.external.js",()=>require("next/dist/server/app-render/action-async-storage.external.js"))},24725,(t,e,a)=>{e.exports=t.x("next/dist/server/app-render/after-task-async-storage.external.js",()=>require("next/dist/server/app-render/after-task-async-storage.external.js"))},56704,(t,e,a)=>{e.exports=t.x("next/dist/server/app-render/work-async-storage.external.js",()=>require("next/dist/server/app-render/work-async-storage.external.js"))},32319,(t,e,a)=>{e.exports=t.x("next/dist/server/app-render/work-unit-async-storage.external.js",()=>require("next/dist/server/app-render/work-unit-async-storage.external.js"))},59043,(t,e,a)=>{e.exports=t.x("next/dist/server/runtime-reacts.external.js",()=>require("next/dist/server/runtime-reacts.external.js"))},93695,(t,e,a)=>{e.exports=t.x("next/dist/shared/lib/no-fallback-error.external.js",()=>require("next/dist/shared/lib/no-fallback-error.external.js"))},81111,(t,e,a)=>{e.exports=t.x("node:stream",()=>require("node:stream"))},14747,(t,e,a)=>{e.exports=t.x("path",()=>require("path"))},24361,(t,e,a)=>{e.exports=t.x("util",()=>require("util"))},79158,t=>{"use strict";var e=t.i(62294);async function a(){let[t]=await e.f.query(`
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
    `),a=t.reduce((t,e)=>t+Number(e.total_vote??0),0);return t.map(t=>{let e=Number(t.total_vote??0);return{id:String(t.id),name:t.nama_pasukan,school:t.sekolah,category:t.tingkatan,location:"",image:t.foto??"",totalVotes:e,percentage:a>0?e/a*100:0,status:"ACTIVE"}})}async function r(){let[t]=await e.f.query(`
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
    `);return t.map(t=>{let e=Number(t.total_vote??0),a=Number(t.grand_total??0);return{rank:1,id:String(t.id),name:t.nama_pasukan,school:t.sekolah,category:t.tingkatan,location:"",image:t.foto??"",totalVotes:e,percentage:a>0?e/a*100:0,status:"ACTIVE"}})}t.s(["O",0,a,"R",0,r])}];

//# sourceMappingURL=%5Broot-of-the-server%5D__0vwgd6vvqr5vz._.js.map