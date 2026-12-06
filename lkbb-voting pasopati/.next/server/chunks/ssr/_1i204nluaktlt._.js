module.exports=[3591,a=>{"use strict";var b=a.i(87924);a.s(["f",0,function({children:a}){return(0,b.jsx)("span",{className:"rounded-lg border border-[rgba(212,175,55,0.45)] bg-[var(--bg-obsidian)] px-2.5 py-1 text-[10px] font-bold text-[var(--gold-bright)]",children:a})}])},45607,a=>{a.v({label:"fC8NjG_label",orbit:"fC8NjG_orbit"})},12278,a=>{"use strict";var b=a.i(87924),c=a.i(38246),d=a.i(45607);a.s(["f",0,function({children:a,href:e,className:f="",variant:g="default",disabled:h,...i}){let j=`
    ${"orbit"===g?d.default.orbit:"gold-button gold-action-btn"}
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
    ${f}
  `,k="orbit"===g?(0,b.jsx)("span",{className:d.default.label,children:a}):a;return e&&h?(0,b.jsx)("span",{className:j,role:"link","aria-disabled":"true",children:k}):e?(0,b.jsx)(c.default,{className:j,href:e,children:k}):(0,b.jsx)("button",{className:j,disabled:h,...i,children:k})}])},7570,a=>{a.v({content:"syA00G_content",gold:"syA00G_gold","gold-card-spin":"syA00G_gold-card-spin",panel:"syA00G_panel",podium:"syA00G_podium"})},31791,a=>{"use strict";let b;var c=a.i(87924),d=a.i(72131),e=a.i(7570);let f=new Map;function g(){let a="hidden"!==document.visibilityState;f.forEach((b,c)=>{let d=String(a&&b);c.dataset.orbitActive!==d&&(c.dataset.orbitActive=d)})}a.s(["f",0,function({children:a,className:h="",tone:i="dark",shape:j="card"}){let k=(0,d.useRef)(null);(0,d.useEffect)(()=>{let a=k.current;if(!a)return;let c=0;function d(){if(!a)return;let{width:b,height:d}=a.getBoundingClientRect();if(b<=0||d<=0)return;let e=Math.ceil(Math.hypot(b,d))+16;e!==c&&(c=e,a.style.setProperty("--lkbb-card-ring-size",`${e}px`))}d();let e=(0===f.size&&document.addEventListener("visibilitychange",g),f.set(a,!1),"u"<typeof IntersectionObserver?(f.set(a,!0),g()):(b||(b=new IntersectionObserver(a=>{a.forEach(a=>{let b=a.target;f.has(b)&&f.set(b,a.isIntersecting)}),g()},{rootMargin:"80px 0px",threshold:0})),b.observe(a)),()=>{b?.unobserve(a),f.delete(a),delete a.dataset.orbitActive,0===f.size&&(b?.disconnect(),b=void 0,document.removeEventListener("visibilitychange",g))});if("u"<typeof ResizeObserver)return window.addEventListener("resize",d),()=>{window.removeEventListener("resize",d),e()};let h=new ResizeObserver(d);return h.observe(a),()=>{h.disconnect(),e()}},[]);let l=["gold-panel",e.default.panel,"gold"===i?e.default.gold:"","podium"===j?e.default.podium:"",h].filter(Boolean).join(" ");return(0,c.jsx)("div",{ref:k,className:l,children:(0,c.jsx)("div",{className:e.default.content,children:a})})}])},53039,a=>{"use strict";var b=a.i(87924);a.s(["f",0,function({children:a,className:c=""}){return(0,b.jsx)("div",{className:`gold-panel ${c}`,children:a})}])},64600,a=>{"use strict";let b=Number(process.env.NEXT_PUBLIC_VOTE_PRICE??process.env.VOTE_PRICE),c=Number.isFinite(b)&&b>0?b:1;a.s(["Q",0,c,"d",0,a=>new Intl.NumberFormat("id-ID").format(a),"z",0,a=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(a)])},33354,(a,b,c)=>{"use strict";c._=function(a){return a&&a.__esModule?a:{default:a}}}];

//# sourceMappingURL=_1i204nluaktlt._.js.map