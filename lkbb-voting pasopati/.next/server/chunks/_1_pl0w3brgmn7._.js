module.exports=[68147,e=>{"use strict";var t=e.i(89171),a=e.i(62294);async function r(){try{let[e]=await a.f.query(`
      WITH voter_totals AS (
        SELECT
          voter_name,
          SUM(jumlah_vote) AS total_votes
        FROM transactions
        WHERE status = 'PAID'
        GROUP BY voter_name
      ),

      voter_team_totals AS (
        SELECT
          voter_name,
          team_id,
          SUM(jumlah_vote) AS team_votes
        FROM transactions
        WHERE status = 'PAID'
        GROUP BY voter_name, team_id
      ),

      preferred_team AS (
        SELECT
          voter_name,
          team_id,
          ROW_NUMBER() OVER (
            PARTITION BY voter_name
            ORDER BY team_votes DESC, team_id ASC
          ) AS team_rank
        FROM voter_team_totals
      )

      SELECT
        vt.voter_name,
        vt.total_votes,
        t.id AS team_id,
        t.nama_pasukan AS team_name,
        t.sekolah AS school,
        t.tingkatan AS category,
        t.foto AS image
      FROM voter_totals vt
      INNER JOIN preferred_team pt
        ON pt.voter_name = vt.voter_name
       AND pt.team_rank = 1
      INNER JOIN teams t
        ON t.id = pt.team_id
      ORDER BY
        vt.total_votes DESC,
        vt.voter_name ASC
      LIMIT 50
      `),r=e.map((e,t)=>({rank:t+1,name:e.voter_name,totalVotes:Number(e.total_votes),supportedTeam:{id:String(e.team_id),name:e.team_name,school:e.school,category:e.category,location:"",image:e.image??"",totalVotes:0,percentage:0,status:"ACTIVE"}}));return t.NextResponse.json({success:!0,total:r.length,voters:r},{headers:{"Cache-Control":"no-store"}})}catch(e){return console.error("GET TOP VOTERS ERROR:",e),t.NextResponse.json({success:!1,message:"Gagal mengambil data top voter.",error:void 0},{status:500,headers:{"Cache-Control":"no-store"}})}}e.s(["GET",0,r,"dynamic",0,"force-dynamic","runtime",0,"nodejs"])},85541,e=>{"use strict";var t=e.i(47909),a=e.i(74017),r=e.i(96250),n=e.i(59756),o=e.i(61916),i=e.i(74677),s=e.i(69741),l=e.i(16795),u=e.i(87718),c=e.i(95169),d=e.i(47587),p=e.i(66012),m=e.i(70101),h=e.i(26937),v=e.i(10372),R=e.i(93695),f=e.i(9580);e.i(52474);var E=e.i(220);let _=new t.AppRouteRouteModule({definition:{kind:a.f.APP_ROUTE,page:"/api/top-voters/route",pathname:"/api/top-voters",filename:"route",bundlePath:""},distDir:".next",relativeProjectDir:"",resolvedPagePath:"[project]/app/api/top-voters/route.ts",nextConfigOutput:"",userland:()=>e.r(68147),...{}}),{workAsyncStorage:w,workUnitAsyncStorage:g,serverHooks:A}=_;async function C(e,t,a){a.requestMeta&&(0,n.R)(e,a.requestMeta),_.isDev&&(0,n.i)(e,"devRequestTimingInternalsEnd",process.hrtime.bigint());let r="/api/top-voters/route";r=r.replace(/\/index$/,"")||"/";let{instrumentation:i}=await _.ensureInstrumentation(e,{deferSpans:!0});return _.traceRequest(e,{tracer:(0,o.v)(),spanName:`${e.method||"GET"} ${r}`,httpTarget:e.url,instrumentation:i},(n,o)=>S(e,t,a,r,!1,n,o))}async function S(e,t,r,w,g,A,C){let S=await _.prepare(e,t,{srcPage:w,multiZoneDraftMode:g});if(!S)return t.statusCode=400,t.end("Bad Request"),null==r.waitUntil||r.waitUntil.call(r,Promise.resolve()),null;let{buildId:T,deploymentId:x,params:y,nextConfig:O,parsedUrl:P,isDraftMode:b,prerenderManifest:I,routerServerContext:N,isOnDemandRevalidate:U,revalidateOnlyGenerated:k,resolvedPathname:M,clientReferenceManifest:D,serverActionsManifest:q,previewProps:G}=S,L=(0,s.f)(w),j=!!I.routes[M]&&(_.isDev||(0,f.f)(M,_.cacheOwner,I.routes[M])),H=!!(I.dynamicRoutes[L]||j),B=async()=>((null==N?void 0:N.render404)?await N.render404(e,t,P,!1):t.end("This page could not be found"),null);if(H&&!b){let e=I.dynamicRoutes[L];if(e&&!1===e.fallback&&!j){if(O.adapterPath)return await B();throw new R.NoFallbackError}}let F=null;!H||_.isDev||b||(F="/index"===(F=M)?"/":F),q&&D&&(0,i.f)({page:w,clientReferenceManifest:D,serverActionsManifest:q});let V=e.method||"GET",$=(0,o.v)(),W=!!(null==N?void 0:N.isWrappedByNextServer),Y=!!(0,n.w)(e,"minimalMode"),J=(0,n.w)(e,"incrementalCache")||await _.getIncrementalCache(e,O,G,I,Y);null==J||J.resetRequestCache(),globalThis.__incrementalCache=J;let K={params:y,previewProps:G,renderOpts:{experimental:{authInterrupts:!!O.experimental.authInterrupts,useCacheTimeout:O.experimental.useCacheTimeout,durableUseCacheEntries:!!O.experimental.durableUseCacheEntries},cacheComponents:!!O.cacheComponents,validationLevel:O.experimental.instantInsights.validationLevel,isDraftMode:b,incrementalCache:J,hmrRefreshHash:(0,n.w)(e,"hmrRefreshHash"),cacheLifeProfiles:O.cacheLife,staticPageGenerationTimeout:O.staticPageGenerationTimeout,waitUntil:r.waitUntil,onClose:e=>{t.on("close",e)},onAfterTaskError:void 0},sharedContext:{buildId:T,deploymentId:x}},Q=new l.x(e),z=new l.e(t),X=u.k.fromNodeNextRequest(Q,(0,u.t)(t)),Z=async({previousCacheEntry:a})=>{try{if(!Y&&U&&k&&!a)return t.statusCode=404,t.setHeader("x-nextjs-cache","REVALIDATED"),t.end("This page could not be found"),null;let n=null===F?await _.handle(X,K):await _.prerender(X,K);e.fetchMetrics=K.renderOpts.fetchMetrics;let o=K.renderOpts.pendingWaitUntil;o&&r.waitUntil&&(r.waitUntil(o),o=void 0);let i=K.renderOpts.collectedTags;if(!H)return await (0,p.f)(Q,z,n,o),null;{let e=await n.blob(),t=(0,m.S)(n.headers);i&&(t[v.M]=i),!t["content-type"]&&e.type&&(t["content-type"]=e.type);let a=void 0!==K.renderOpts.collectedRevalidate&&!(K.renderOpts.collectedRevalidate>=v.Q)&&K.renderOpts.collectedRevalidate,r=void 0===K.renderOpts.collectedExpire||K.renderOpts.collectedExpire>=v.Q?!1!==a&&a>0?O.expireTime:void 0:K.renderOpts.collectedExpire;return{value:{kind:E.x.APP_ROUTE,status:n.status,body:Buffer.from(await e.arrayBuffer()),headers:t},cacheControl:{revalidate:a,expire:r}}}}catch(t){throw(null==a?void 0:a.isStale)&&await _.onRequestError(e,t,{routerKind:"App Router",routePath:w,routeType:"route",revalidateReason:(0,d.f)({isStaticGeneration:null!==F,isOnDemandRevalidate:U})},!1,N),t}},ee=async n=>{try{var i,s;let n=await _.handleResponse({req:e,nextConfig:O,cacheKey:F,routeKind:a.f.APP_ROUTE,isFallback:!1,previewProps:G,prerenderManifest:I,isRoutePPREnabled:!1,isOnDemandRevalidate:U,revalidateOnlyGenerated:k,responseGenerator:Z,waitUntil:r.waitUntil,isMinimalMode:Y});if(null!==n&&"error"in n)throw n.error;if(!H)return;if((null==n||null==(i=n.value)?void 0:i.kind)!==E.x.APP_ROUTE)throw Error(`Invariant: app-route received invalid cache entry ${null==n||null==(s=n.value)?void 0:s.kind}`);Y||t.setHeader("x-nextjs-cache",U?"REVALIDATED":n.isMiss?"MISS":n.isStale?"STALE":"HIT"),b&&t.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let o=(0,m.G)(n.value.headers);Y&&H||o.delete(v.M),!n.cacheControl||t.getHeader("Cache-Control")||o.get("Cache-Control")||o.set("Cache-Control",(0,h.f)(n.cacheControl)),await (0,p.f)(Q,z,new Response(n.value.body,{headers:o,status:n.value.status||200}));return}catch(a){if(a instanceof R.NoFallbackError||await _.onRequestError(e,a,{routerKind:"App Router",routePath:L,routeType:"route",revalidateReason:(0,d.f)({isStaticGeneration:null!==F,isOnDemandRevalidate:U})},!1,N),H)throw a;if(t.headersSent){if(n){let e=a instanceof Error?a:Error("Unknown app route error");n.recordException(e),n.setStatus({code:o.J.ERROR,message:e.message}),n.setAttribute("error.type",e.name)}t.writableEnded||t.destroyed||t.end()}else await (0,p.f)(Q,z,new Response(null,{status:500}));return}finally{(()=>{if(!n)return;let e=t.statusCode;n.setAttributes({"http.status_code":e,"next.rsc":!1}),e&&e>=500&&(n.setStatus({code:o.J.ERROR}),n.setAttribute("error.type",e.toString()));let a=$.getRootSpanAttributes();if(!a)return;if(a.get("next.span_type")!==c.q.handleRequest)return console.warn(`Unexpected root span type '${a.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let r=a.get("next.route")||L,i=`${V} ${r}`;n.setAttributes({"next.route":r,"http.route":r,"next.span_name":i}),n.updateName(i),C&&C!==n&&(C.setAttribute("http.route",r),C.updateName(i))})()}};W||void 0===e.url||null==A||A.setAttribute("http.target",e.url),await ee(A)}e.s(["handler",0,C,"patchFetch",0,function(){return(0,r.f)({workAsyncStorage:w,workUnitAsyncStorage:g})},"routeModule",0,_,"serverHooks",0,A,"workAsyncStorage",0,w,"workUnitAsyncStorage",0,g])}];

//# sourceMappingURL=_1_pl0w3brgmn7._.js.map