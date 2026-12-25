/* AUTO-GENERATED — do NOT edit. Source: the <script> list in templates/admin.html
 * Regenerate: npm run build:admin-js  (see scripts/build-admin-bundle.mjs) */
(()=>{var kn=Object.create;var nt=Object.defineProperty;var In=Object.getOwnPropertyDescriptor;var _n=Object.getOwnPropertyNames;var Tn=Object.getPrototypeOf,En=Object.prototype.hasOwnProperty;var Se=(c,f)=>()=>{try{return f||c((f={exports:{}}).exports,f),f.exports}catch(o){throw f=0,o}};var $n=(c,f,o,b)=>{if(f&&typeof f=="object"||typeof f=="function")for(let M of _n(f))!En.call(c,M)&&M!==o&&nt(c,M,{get:()=>f[M],enumerable:!(b=In(f,M))||b.enumerable});return c};var ke=(c,f,o)=>(o=c!=null?kn(Tn(c)):{},$n(f||!c||!c.__esModule?nt(o,"default",{value:c,enumerable:!0}):o,c));var at=Se(()=>{(function(){"use strict";var c=4,f=2500,o=3e3,b=Object.create(null);function M(){return Date.now()}function T(I,C){return(C?"ok:":"err:")+I}function B(I,C){return"var("+I+", "+C+")"}function x(I){return I?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>'}function j(I){for(var C=Array.prototype.slice.call(I.children);C.length>c;){var $=C.shift();$&&$.parentNode&&$.parentNode.removeChild($)}}function E(I,C){I.remaining=C,I.startedAt=M(),I.timer=setTimeout(function(){g(I)},C)}function _(I){I.timer&&(clearTimeout(I.timer),I.timer=null,I.remaining=Math.max(600,I.remaining-(M()-I.startedAt)))}function w(I){I.timer||!I.el.parentNode||E(I,I.remaining)}function g(I){clearTimeout(I.timer),I.timer=null,I.key&&b[I.key]===I&&delete b[I.key];var C=I.el;!C||!C.parentNode||(C.style.opacity="0",C.style.transform="translateX(8px)",setTimeout(function(){C.parentNode&&C.parentNode.removeChild(C)},180))}function R(I,C){var $=document.getElementById("toast-container");if($){C=C!==!1;var P=T(String(I),C),L=b[P];if(L&&L.el.parentNode&&M()-L.startedAt<f){L.count+=1,L.countEl&&(L.countEl.textContent="\xD7"+L.count,L.countEl.hidden=!1),_(L),w(L);return}var k=C?B("--color-ink-success","#639922"):B("--color-ink-error","#e24b4a"),m=B("--color-surface","#ffffff"),y=B("--color-text-primary","#1a1a1a"),u=B("--color-border-soft","rgba(0,0,0,.12)"),s=document.createElement("div");s.style.cssText=["display:flex","align-items:center","gap:10px","min-width:220px","max-width:340px","padding:10px 12px","background:"+m,"color:"+y,"border:1px solid "+u,"border-left:3px solid "+k,"border-radius:10px","box-shadow:0 8px 24px rgba(0,0,0,.18)","font-size:13px","line-height:1.45","opacity:0","transform:translateX(8px)","transition:opacity 180ms ease-out, transform 180ms ease-out","pointer-events:auto"].join(";");var a=document.createElement("span");a.style.cssText="display:inline-flex;color:"+k+";flex:0 0 auto",a.innerHTML=x(C);var t=document.createElement("span");t.style.cssText="flex:1 1 auto;min-width:0;overflow-wrap:anywhere",t.textContent=I;var n=document.createElement("span");n.hidden=!0,n.style.cssText="flex:0 0 auto;font-variant-numeric:tabular-nums;font-size:12px;opacity:.65",s.appendChild(a),s.appendChild(t),s.appendChild(n),$.appendChild(s),j($),requestAnimationFrame(function(){s.style.opacity="1",s.style.transform="translateX(0)"});var d={key:P,el:s,countEl:n,count:1,timer:null,remaining:o,startedAt:M()};b[P]=d,E(d,o),s.addEventListener("mouseenter",function(){_(d)}),s.addEventListener("mouseleave",function(){w(d)}),s.addEventListener("focusin",function(){_(d)}),s.addEventListener("focusout",function(){w(d)})}}window.showToast=R})()});var it=Se(()=>{(function(){"use strict";var c="admin-details-open-state";function f(){try{return JSON.parse(localStorage.getItem(c))||{}}catch{return{}}}function o(a){try{localStorage.setItem(c,JSON.stringify(a))}catch{}}var b={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function M(a){return a==null?"":String(a).replace(/[&<>"']/g,function(t){return b[t]})}function T(){var a=document.querySelector("script[nonce]");return a&&a.nonce||""}function B(a,t){var n=T();return"<style"+(a?' id="'+M(a)+'"':"")+(n?' nonce="'+M(n)+'"':"")+">"+(t||"")+"</style>"}var x='<svg class="admin-icon-close" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:middle" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',j=[],E=null;function _(a){if(!a)return!1;for(var t=a,n=null;t&&t!==document.documentElement;n=t,t=t.parentElement)if(t.style&&t.style.display==="none"||t.tagName==="DETAILS"&&!t.open&&!(n&&n.tagName==="SUMMARY"))return!1;return!!(a.offsetParent||a.getClientRects().length)}function w(){var a=document.hidden;j.forEach(function(t){var n=typeof t.el=="function"?t.el():t.el,d=!a&&_(n);if(d&&!t.timer){if(t.immediate!==!1)try{t.tick()}catch{}t.timer=setInterval(t.tick,t.intervalMs)}else!d&&t.timer&&(clearInterval(t.timer),t.timer=0)})}function g(a){var t={el:a.el,intervalMs:a.intervalMs,tick:a.tick,immediate:a.immediate,timer:0};return j.push(t),E||(E=new MutationObserver(function(){w()}),E.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style","class","hidden","open"]}),window.addEventListener("hashchange",w),document.addEventListener("visibilitychange",w),document.addEventListener("admin-panel-rendered",w)),w(),function(){t.timer&&clearInterval(t.timer);var d=j.indexOf(t);d!==-1&&j.splice(d,1)}}function R(a){let t=document.createElement("textarea");t.value=a,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();let n=!1;try{n=!!document.execCommand("copy")}catch{n=!1}return document.body.removeChild(t),n}function I(a,t){let n=p=>window.ServerI18n?window.ServerI18n.t(p):p,d=p=>(window.showToast&&window.showToast(p?t||n("sohCopied"):n("sohCopyFailed"),p),p);if(!a)return Promise.resolve(d(!1));let l=navigator.clipboard;return l&&typeof l.writeText=="function"?l.writeText(a).then(()=>d(!0),()=>d(R(a))):Promise.resolve(d(R(a)))}let C=/^[=+\-@\t\r\n]/;function $(a){let t=a==null?"":String(a);return typeof a=="string"&&C.test(t)?"'"+t:t}function P(a){let t=$(a);return/[",\r\n]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t}function L(a){let t=new Blob([JSON.stringify(a,null,2)],{type:"application/json;charset=utf-8"}),n=URL.createObjectURL(t),d=document.createElement("a");d.href=n,d.download="audit-"+new Date().toISOString().replace(/[:.]/g,"-")+".json",document.body.appendChild(d),d.click(),d.remove(),setTimeout(function(){URL.revokeObjectURL(n)},1e3)}function k(a,t){let n=window.ServerI18n?window.ServerI18n.t(a):a;return n&&n!==a?n:t}function m(a){let t=String(a&&a.source||"system"),n=String(a&&(a.action||a.kind)||"").replace(/^rejectd(?=$|_)/,"rejected");return n?k("auditEvent_"+t+"_"+n,t+"."+n):y(t)}function y(a){let t=String(a||"system");return k("auditSrc_"+t,t)}function u(a){let t=window.ServerI18n?window.ServerI18n.t("uiListSep"):", ";return a.filter(function(n){return n!=null&&n!==""}).join(t)}function s(a,t){if(t==null||t==="")return a;let n=window.ServerI18n?window.ServerI18n.t("uiNoteFormat"):"";return(n&&n!=="uiNoteFormat"?n:"{label} ({note})").replace("{label}",function(){return a}).replace("{note}",function(){return t})}window.AdminUtils={downloadAuditJson:L,joinList:u,withNote:s,auditEventLabel:m,auditSourceLabel:y,csvCell:P,csvSafeText:$,copyText:I,DETAILS_STATE_KEY:c,loadDetailsState:f,saveDetailsState:o,escapeHtml:M,cspNonce:T,styleTag:B,closeIcon:x,pollWhileVisible:g}})()});var st=Se(()=>{(function(c){"use strict";let f={moderation:{defaultTab:"blacklist",tabs:[{slug:"queue",labelKey:"tabModQueue",en:"QUEUE",section:"sec-modqueue"},{slug:"blacklist",labelKey:"tabModBlockedWords",en:"WORDS",section:"sec-blacklist"},{slug:"bans",labelKey:"tabModBlockedViewers",en:"VIEWERS",sections:["sec-modbans-overview","sec-fingerprints"]},{slug:"ratelimit",labelKey:"tabModSendLimits",en:"LIMITS",section:"sec-ratelimit"}]},assets:{defaultTab:"emojis",tabs:[{slug:"emojis",labelKey:"tabAssetsEmojis",en:"EMOJIS",section:"sec-emojis"},{slug:"stickers",labelKey:"tabAssetsStickers",en:"STICKERS",section:"sec-stickers"},{slug:"fonts",labelKey:"tabAssetsFonts",en:"FONTS",section:"sec-fonts"},{slug:"sounds",labelKey:"tabAssetsSounds",en:"SOUNDS",section:"sec-sounds"}]},system:{defaultTab:"overview",tabs:[{slug:"overview",labelKey:"tabSystemOverview",en:"OVERVIEW",section:"sec-system-overview"},{slug:"security",labelKey:"tabSystemSecurity",en:"SECURITY",section:"admin-security-v2-page"},{slug:"backup",labelKey:"adminNavBackup",section:"admin-backup-v2-page"},{slug:"integrations",labelKey:"adminNavIntegrations",sections:["sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler"],folds:{webhooks:"sec-webhooks",plugins:"sec-plugins","api-tokens":"sec-api-tokens-overview",scheduler:"sec-scheduler"}},{slug:"firetoken",label:"Fire Token",en:"FIRETOKEN",section:"sec-firetoken-overview"},{slug:"wcag",labelKey:"tabSystemWcag",en:"WCAG",section:"sec-wcag-overview"},{slug:"about",labelKey:"tabSystemAbout",en:"ABOUT",section:"sec-about-overview"}]},history:{defaultTab:"sessions",tabs:[{slug:"sessions",labelKey:"tabHistorySessions",en:"SESSIONS",section:"sec-sessions-overview"},{slug:"audience",labelKey:"tabHistoryAudience",en:"AUDIENCE",section:"sec-audience-overview"},{slug:"search",labelKey:"tabHistorySearch",en:"SEARCH",section:"sec-search-overview"},{slug:"audit",labelKey:"tabHistoryAudit",en:"AUDIT",section:"sec-audit-overview"}]}};function o(R){return Array.isArray(R.sections)?R.sections:R.section?[R.section]:[]}function b(R){return!!f[R]}function M(R){return f[R]||null}let T={moderation:{filters:"blacklist",fingerprints:"bans"}},B={viewer:{themes:"sec-themes",defaults:"sec-viewer-config-defaults",fields:"sec-viewer-config-defaults",page:"sec-viewer-theme",limits:"sec-viewer-config-limits"}};function x(R,I){if(!I)return null;let C=B[R]&&B[R][I];if(C)return{tab:null,section:C};let $=f[R];if(!$)return null;let P=$.tabs.find(L=>L.folds&&L.folds[I]);return P?{tab:P.slug,section:P.folds[I]}:null}function j(R,I){let C=f[R];if(!C)return null;let $=m=>C.tabs.some(y=>y.slug===m),P=x(R,I);if(P)return P.tab;let L=T[R]?.[I];if(L&&$(L))return L;if(I&&$(I))return I;let k=c.AdminRouter?.tabMemory?.get?.(R);return k&&$(k)?k:C.defaultTab}function E(R,I,C){let $=f[R];if(!$)return null;let P=document.createElement("div");return P.className="admin-tabs-strip",P.dataset.nav=R,P.setAttribute("role","tablist"),P.setAttribute("aria-label",ServerI18n.t("ariaTabsOf",{name:ServerI18n.t("adminRouteTitle_"+R)})),$.tabs.forEach(L=>{let k=document.createElement("button");k.type="button",k.className="admin-tabs-btn"+(L.slug===I?" is-active":""),k.dataset.nav=R,k.dataset.tab=L.slug,k.tabIndex=L.slug===I?0:-1,k.setAttribute("role","tab"),k.setAttribute("aria-selected",L.slug===I?"true":"false");let m=document.createElement("span");m.className="admin-tabs-btn-label",m.textContent=L.labelKey?ServerI18n.t(L.labelKey):L.label,k.appendChild(m);let y=document.createElement("span");y.className="admin-tabs-btn-count",y.dataset.tabCount=L.slug,y.textContent=_[R]&&_[R][L.slug]?_[R][L.slug]:"",k.appendChild(y),k.addEventListener("click",()=>{typeof C?.onSelect=="function"&&C.onSelect(L.slug)}),P.appendChild(k)}),P.addEventListener("keydown",L=>{let k=Array.from(P.querySelectorAll('[role="tab"]')),m=k.indexOf(L.target);if(m<0)return;let y={ArrowLeft:(m+k.length-1)%k.length,ArrowRight:(m+1)%k.length,Home:0,End:k.length-1}[L.key];Number.isInteger(y)&&(L.preventDefault(),k[y].click())}),P}let _={};function w(R,I,C){if(!f[R])return;_[R]=_[R]||{},_[R][I]=C==null?"":String(C);let $=document.querySelector('.admin-tabs-strip[data-nav="'+R+'"] [data-tab-count="'+I+'"]');$&&($.textContent=_[R][I])}function g(R,I,C){let $=f[R];!$||!C||$.tabs.forEach(P=>{let L=P.slug===I,k=new Map;o(P).forEach(m=>{let y=C.querySelector("#"+m);if(!y)return;y.style.display=L?"":"none";let u=k.get(y.parentElement);L&&P.folds&&u&&u.nextElementSibling!==y&&u.after(y),k.set(y.parentElement,y)})})}c.AdminTabs={hasTabsFor:b,getConfig:M,foldFor:x,resolveActiveTab:j,renderTabStrip:E,applyTabSectionVisibility:g,setTabCount:w}})(window)});var ot=Se(()=>{(function(){"use strict";let c={live:{title:"\u63A7\u5236\u53F0",sections:["sec-live-feed"],showKpi:!0},viewer:{title:"\u5F48\u5E55\u6A23\u5F0F",sections:["sec-themes","sec-viewer-config-defaults","sec-viewer-theme","sec-viewer-config-limits"]},history:{title:"\u7D00\u9304",sections:["sec-sessions-overview","sec-search-overview","sec-audit-overview","sec-audience-overview"]},polls:{title:"\u6295\u7968",sections:["sec-polls"]},widgets:{title:"\u5C0F\u5DE5\u5177",sections:["sec-widgets"]},assets:{title:"\u7D20\u6750",sections:["sec-emojis","sec-stickers","sec-sounds","sec-fonts"]},moderation:{title:"\u5BE9\u6838",sections:["sec-modqueue","sec-modbans-overview","sec-blacklist","sec-ratelimit","sec-fingerprints"]},effects:{title:"\u52D5\u756B\u6548\u679C",sections:["sec-effects","sec-effects-mgmt"]},system:{title:"\u7CFB\u7D71",sections:["sec-system-overview","admin-security-v2-page","admin-backup-v2-page","sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler","sec-firetoken-overview","sec-wcag-overview","sec-about-overview"]},notifications:{title:"\u901A\u77E5",sections:[]},events:{title:"\u7CFB\u7D71\u4E8B\u4EF6",sections:["sec-events"]},setup:{title:"\u8A2D\u5B9A\u7CBE\u9748",sections:[]},"poll-deepdive":{title:"\u6295\u7968\u6DF1\u5EA6\u5206\u6790",sections:["sec-poll-deepdive-overview"]},overlay:{title:"\u986F\u793A\u5C64",sections:["admin-broadcast-v2-page","sec-overlay-layout"]},"session-detail":{title:"\u5834\u6B21\u8A73\u60C5",sections:["sec-session-detail-overview"]},"onboarding-tour":{title:"\u65B0\u624B\u5C0E\u89BD",sections:[]}};window.ADMIN_ROUTES=c;let f={_key:T=>"admin:tab:"+T,get(T){try{return sessionStorage.getItem(this._key(T))||null}catch{return null}},set(T,B){try{B?sessionStorage.setItem(this._key(T),B):sessionStorage.removeItem(this._key(T))}catch{}}};function o(T){let B=(T||"").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);return B?{nav:B[1],tab:B[2]||null}:null}function b(T,B){return B?"#/"+T+"/"+B:"#/"+T}function M(T,B){let x=c[T]?T:"live";x!==T&&(B=null);let j=window.AdminTabs,E=j?.hasTabsFor?.(x)?j.resolveActiveTab(x,B):null,_=j?.foldFor?j.foldFor(x,B):null;return{route:x,tab:E,fold:_?B:null,foldSection:_?_.section:null}}window.AdminRouter=window.AdminRouter||{},Object.assign(window.AdminRouter,{tabMemory:f,parseHash:o,buildHash:b,resolveRoute:M,resolve(T){let B=o(T);return B?M(B.nav,B.tab):null}})})()});var rt=Se(()=>{(function(){"use strict";let c=window.ADMIN_ROUTES,f=window.AdminRouter.parseHash,o=window.AdminRouter.buildHash,b=window.AdminRouter.resolveRoute,M=null,T=null,B={moderation:{containerId:"moderation-grid",orderedIds:["sec-live-feed","sec-modqueue","sec-modbans-overview","sec-blacklist","sec-polls","sec-security","sec-ws-auth"]},assets:{containerId:"assets-grid",orderedIds:["sec-emojis","sec-stickers","sec-sounds","sec-widgets"]}};function x(){Object.values(B).forEach(E=>{let _=document.getElementById(E.containerId);_&&E.orderedIds.forEach(w=>{let g=document.getElementById(w);g&&g.parentElement!==_&&_.appendChild(g)})})}function j(){let E=document.querySelector(".admin-dash-grid");if(!E)return;let _="live",w=null;function g(l){return B.moderation.orderedIds.indexOf(l)!==-1?"moderation-grid":B.assets.orderedIds.indexOf(l)!==-1?"assets-grid":"settings-grid"}function R(){let l=E.querySelector("[data-route-title]")?.textContent?.trim().replace(/\s+/g," "),p=E.querySelector("[data-route-note]"),e=E.querySelector("[data-route-action]"),i=e?Array.prototype.slice.call(e.children):[],r=z=>z.querySelector(".admin-ui-page-actions")||i.find(q=>q._adminHomeHead===z)||null,v=(z,q)=>{e&&(i.forEach(h=>{h!==z&&(h._adminHomeHead?h._adminHomeHead.appendChild(h):h.remove())}),z&&z.parentNode!==e&&(z._adminHomeHead=q,e.appendChild(z)))};if(!l){v(null,null);return}let D=!!(window.AdminTabs&&window.AdminTabs.hasTabsFor&&window.AdminTabs.hasTabsFor(_)),A=Array.prototype.slice.call(E.querySelectorAll(".admin-ui-page-head"));A.forEach(z=>z.classList.remove("is-merged-into-topbar"));let N=(c[_]?.title||"").trim().replace(/\s+/g," "),K=null,Q=null,se=null;if(A.forEach(z=>{let q=z.querySelector(".admin-ui-page-title"),h=q&&q.textContent.trim().replace(/\s+/g," ");if(h&&(D||h===l||h===N)){if(z.offsetParent!==null){K===null&&(K=z.querySelector(".admin-ui-page-note")?.innerHTML||"");let U=r(z);U&&!Q&&(Q=U,se=z)}z.classList.add("is-merged-into-topbar")}}),v(Q,se),p){let z=K||"";p.innerHTML!==z&&(p.innerHTML=z),p.toggleAttribute("hidden",!K)}}function I(){let l=c[_],p=new Set((l.sections||[]).map(g)),e=i=>Array.from(i.children).some(r=>getComputedStyle(r).display!=="none");E.querySelectorAll(".admin-route-sections").forEach(i=>{if(!p.has(i.id)){i.style.display="none";return}i.style.display="",i.style.display=e(i)?"":"none"})}let C=()=>{let l=c[_],p=new Set(l.sections);E.querySelectorAll('[id^="sec-"]').forEach(e=>{e.id&&(e.style.display=p.has(e.id)?"":"none")}),w&&window.AdminTabs?.hasTabsFor?.(_)&&window.AdminTabs.applyTabSectionVisibility(_,w,E),I(),R()},$=null,P=null;function L(){let l=P&&document.getElementById(P);!l||!l.getClientRects().length||(P=null,l.tagName==="DETAILS"&&(l.open=!0),l.scrollIntoView({block:"start"}))}function k(l){let p=window.location.hash||"",e=p.indexOf("?");if(e===-1)return"";let i=f(p);if(!i)return"";let r=b(i.nav,i.tab);return r.route===l.route&&(r.tab||null)===(l.tab||null)&&(r.fold||null)===(l.fold||null)?p.slice(e):""}let m=(l,p)=>{let e=b(l,p);_=e.route,E.dataset.activeRoute=_;let i=e.tab,r=(e.fold?o(_,e.fold):o(_,i))+k(e);if(window.location.hash!==r){try{history.replaceState(null,"",r)}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}let v=c[_];Array.from(E.querySelectorAll(".admin-dash-nav-row[data-route]")).forEach(z=>{let q=z.dataset.route===_;z.classList.toggle("is-active",q),z.setAttribute("aria-selected",q?"true":"false")});let A=E.querySelector("[data-route-title]");var N=window.ServerI18n?window.ServerI18n.t.bind(window.ServerI18n):function(z){return z},K="adminRouteTitle_"+_,Q=N(K);A&&(A.textContent=Q!==K?Q:v.title);let se=_==="live";E.querySelectorAll('[data-route-view="dashboard"]').forEach(z=>{z.style.display=se?"":"none"}),w=i,i&&window.AdminRouter?.tabMemory?.set?.(_,i),E.dataset.activeLeaf=i||_,document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:_,leaf:i}})),C(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:_,leaf:i}})),I(),R(),y(_,i),e.fold!==$&&($=e.fold,P=e.foldSection),L();try{history.replaceState(null,"",r)}catch{}};function y(l,p){let e=E.querySelector("[data-admin-tabs-host]");if(!e){let r=E.querySelector(".admin-dash-topbar");if(!r)return;e=document.createElement("div"),e.dataset.adminTabsHost="",r.insertAdjacentElement("afterend",e)}let i=e.contains(document.activeElement);if(e.innerHTML="",window.AdminTabs?.hasTabsFor?.(l)&&p){e.hidden=!1;let r=window.AdminTabs.renderTabStrip(l,p,{onSelect:v=>m(l,v)});if(r){e.appendChild(r);let v=r.querySelector('[aria-selected="true"]');if(v){i&&v.focus({preventScroll:!0});let D=v.getBoundingClientRect(),A=r.getBoundingClientRect();(D.right>A.right||D.left<A.left)&&(r.scrollLeft+=D.left-A.left-(A.width-D.width)/2)}}e.classList.remove("admin-tabs-host--accordion");return}e.classList.remove("admin-tabs-host--accordion"),e.hidden=!0}T&&window.removeEventListener("hashchange",T),T=()=>{if(!E.isConnected)return;let l=f(window.location.hash);l&&m(l.nav,l.tab)},window.addEventListener("hashchange",T),E.querySelectorAll("[data-route]").forEach(l=>{l.addEventListener("click",p=>{p.preventDefault(),m(l.dataset.route)})});let u=f(window.location.hash);m(u?.nav||"live",u?.tab||null),window._adminNavigateTo=()=>m(_,$||w);let s=!1,a=0,t=0;function n(){if(s)return;s=!0;let l=()=>{s&&(s=!1,a&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(a),clearTimeout(t),a=0,t=0,E.isConnected&&(C(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:_,leaf:w}})),L()))};typeof requestAnimationFrame=="function"&&document.visibilityState!=="hidden"?(a=requestAnimationFrame(l),t=setTimeout(l,100)):t=setTimeout(l,0)}let d=E.querySelector(".admin-dash-main");d&&typeof MutationObserver=="function"&&(M?.disconnect(),M=new MutationObserver(l=>{let p=l.some(({target:e})=>e.matches(".admin-route-sections"));p&&x(),(p||l.some(({target:e})=>e.closest(".admin-ui-page-head")||e.parentElement?.matches(".admin-route-sections")))&&n()}),M.observe(d,{childList:!0,subtree:!0}),n())}window.addEventListener("beforeunload",()=>{M&&(M.disconnect(),M=null)}),Object.assign(window.AdminRouter,{init:j,syncSectionLayout:x})})()});var lt=Se(()=>{(function(c,f){"use strict";let o="data-quick-action-host",b="admin-quick-action-bar";function M(E){if(E?.host instanceof HTMLElement)return E.host;let _=f.querySelector(".admin-dash-main");if(!_)return f.body;let w=_.querySelector(`[${o}]`);if(!w){w=f.createElement("div"),w.setAttribute(o,"");let g=_.querySelector(".admin-dash-topbar"),I=_.querySelector("[data-admin-tabs-host]")||g;I&&I.parentNode?I.insertAdjacentElement("afterend",w):_.prepend(w)}return w}function T(E,_){typeof c.showToast=="function"&&c.showToast(E,_!==!1)}function B({label:E,undoLabel:_,onUndo:w,windowMs:g}){let R=M(),I=R.querySelector("."+b);I&&I.remove();let C=f.createElement("div");C.className=b,C.setAttribute("role","status"),C.setAttribute("aria-live","polite");let $=f.createElement("span");$.className=b+"-text",$.textContent="\u2713 "+E,C.appendChild($);let P=f.createElement("button");P.type="button",P.className=b+"-undo",P.textContent="\u21B6 "+(_||ServerI18n.t("qaUndoLabel")),C.appendChild(P);let L=()=>{C.classList.add("is-leaving"),setTimeout(()=>C.remove(),200)},k=setTimeout(L,g||5e3);return P.addEventListener("click",async()=>{clearTimeout(k),P.disabled=!0,P.textContent=ServerI18n.t("qaUndoing");try{await w(),T(ServerI18n.t("qaUndone"),!0)}catch(m){T(ServerI18n.t("qaUndoFailed",{msg:m?.message||String(m)}),!1)}finally{L()}}),R.appendChild(C),requestAnimationFrame(()=>C.classList.add("is-entering")),C}function x(E){if(!E||typeof E!="object")return;let _=E.label||ServerI18n.t("qaDone");E.toast!==!1&&T(_,!0),E.undo&&typeof E.undo.run=="function"&&B({label:_,undoLabel:E.undo.label,onUndo:E.undo.run,windowMs:E.undo.window})}function j(){f.querySelectorAll("."+b).forEach(E=>E.remove())}c.AdminQuickAction={fire:x,dismissAll:j}})(window,document)});var dt=Se(()=>{(function(){"use strict";let c="admin-hud-modal-root",f=null,o=null,b='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function M(){let j=document.getElementById(c);return j?Array.prototype.slice.call(j.querySelectorAll(b)).filter(E=>E.offsetParent!==null||E===document.activeElement):[]}function T(j){let E=document.getElementById(c);if(E&&E.remove(),f&&(f(j),f=null),document.removeEventListener("keydown",B),o&&typeof o.focus=="function")try{o.focus()}catch{}o=null}function B(j){if(j.key==="Escape"){j.preventDefault(),T(!1);return}if(j.key==="Tab"){let E=M();if(!E.length){j.preventDefault();return}let _=E[0],w=E[E.length-1],g=document.activeElement;j.shiftKey?(g===_||!E.includes(g))&&(j.preventDefault(),w.focus()):(g===w||!E.includes(g))&&(j.preventDefault(),_.focus())}}function x(j){return new Promise(E=>{f&&T(!1),f=E,o=document.activeElement;let{icon:_="\u26A0",title:w=ServerI18n.t("hudConfirmTitle"),subtitle:g="",severity:R="warn",body:I="",titleText:C,bodyText:$,confirmLabel:P=ServerI18n.t("hudConfirmLabel"),cancelLabel:L=ServerI18n.t("cancel"),width:k=480,defaultFocus:m}=j||{},y=document.createElement("div");y.id=c,y.className=`admin-hud-modal admin-hud-modal--${R}`,y.setAttribute("role","dialog"),y.setAttribute("aria-modal","true"),y.setAttribute("aria-labelledby","admin-hud-modal-title");let u=g?`<div class="admin-hud-modal__subtitle">${g}</div>`:"",s=typeof I=="string"?I:"",a=typeof I!="string"&&I&&I.nodeType;if(y.innerHTML=`
        <div class="admin-hud-modal__backdrop" data-modal-action="cancel"></div>
        <div class="admin-hud-modal__panel" style="width:${k}px;max-width:calc(100% - 32px)">
          <div class="admin-hud-modal__head">
            <span class="admin-hud-modal__icon">${_}</span>
            <div>
              <div class="admin-hud-modal__title" id="admin-hud-modal-title">${w}</div>
              ${u}
            </div>
          </div>
          <div class="admin-hud-modal__body" data-modal-body>${s}</div>
          <div class="admin-hud-modal__foot">
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--cancel" data-modal-action="cancel">${L}</button>
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--confirm" data-modal-action="confirm">${P}</button>
          </div>
        </div>`,C!=null){let n=y.querySelector(".admin-hud-modal__title");n&&(n.textContent=String(C))}if($!=null){let n=y.querySelector("[data-modal-body]");n&&(n.textContent=String($))}if(a){let n=y.querySelector("[data-modal-body]");n.innerHTML="",n.appendChild(I)}y.addEventListener("click",function(n){let d=n.target.closest("[data-modal-action]");d&&(n.stopPropagation(),T(d.dataset.modalAction==="confirm"))}),document.body.appendChild(y),document.addEventListener("keydown",B);let t=m==="cancel"||m==="confirm"?m:R==="danger"?"cancel":"confirm";requestAnimationFrame(()=>{y.querySelector(`.admin-hud-modal__btn--${t}`)?.focus({focusVisible:!0})})})}window.HudConfirm={open:x}})()});var ct=Se(()=>{(function(){"use strict";var c=8,f=30;function o($,P){return window.ServerI18n?window.ServerI18n.t($,P):$}function b($,P){return $?$.length>P?$.slice(0,P)+"\u2026":$:""}function M($){return o($==="keyword"?"blockLabelKeyword":"blockLabelFingerprint")}function T($,P){return $==="keyword"?b(P,f):P.slice(0,c)}async function B($,P,L){if(!P)return{ok:!1,error:"empty-value"};try{var k={type:$==="keyword"?"keyword":"fingerprint",value:P};L&&(k.reason=L);var m=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(k)});return m.ok?{ok:!0}:{ok:!1,error:"HTTP "+m.status}}catch(y){return{ok:!1,error:y&&y.message||"network"}}}async function x($,P,L){if(!$)return{ok:!1,error:"empty-fingerprint"};var k=parseInt(P||0,10)||0;try{var m=await window.csrfFetch("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:$,duration_s:k,reason:L||"",kind:"ban"})});return m.ok?{ok:!0}:{ok:!1,error:"HTTP "+m.status}}catch(y){return{ok:!1,error:y&&y.message||"network"}}}async function j($){if(!$)return{ok:!1,error:"empty-message-id"};try{var P=await window.csrfFetch("/admin/overlay/recall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:$})});return P.ok?{ok:!0}:{ok:!1,error:"HTTP "+P.status}}catch(L){return{ok:!1,error:L&&L.message||"network"}}}function E($,P){return window.HudConfirm?window.HudConfirm.open({icon:"\u2298",title:o("lfBlockTitle"),subtitle:o("cfmSubBlockFuture"),severity:"danger",bodyText:o("blockConfirm").replace("{label}",M($)).replace("{display}",T($,P)),confirmLabel:o("lfBlockTitle")}):(window.showToast&&window.showToast(o("blockFailed"),!1),Promise.resolve(!1))}function _($,P,L){window.showToast&&window.showToast($?o(P,L||{}):o("blockFailed"),!!$)}async function w($,P){if(!$||(P=P||{},!P.skipConfirm&&!await E("keyword",$)))return!1;var L=await B("keyword",$);return _(L.ok,"blockFallback",{label:M("keyword"),display:T("keyword",$)}),L.ok}async function g($,P){if(!$||(P=P||{},!P.skipConfirm&&!await E("fingerprint",$)))return!1;var L=await B("fingerprint",$,P.reason);return _(L.ok,"blockFallback",{label:M("fingerprint"),display:T("fingerprint",$)}),L.ok}function R($){var P=window.AdminUtils&&window.AdminUtils.escapeHtml;return P?P($):String($??"").replace(/[&<>"']/g,function(L){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[L]})}async function I($){$=$||{};var P=$.fp;if(!P||P==="\u2014")return null;if(!window.HudConfirm)return window.showToast&&window.showToast(o("blockFailed"),!1),null;for(var L=$.nick||o("msgDrawerAnonymous"),k=0,m=0;m<P.length;m++)k=k*31+P.charCodeAt(m)&65535;k=k%360;var y=document.createElement("div");y.innerHTML='<div class="admin-bancfm-target"><span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 '+k+')">'+R(L.slice(0,2).toUpperCase())+'</span><div class="admin-bancfm-meta"><div class="nick">@'+R(L)+'</div><div class="fp">fp:'+R(P.slice(0,12))+"</div>"+($.meta?'<div class="ip">'+R($.meta)+"</div>":"")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+R(o("msgDrawerBanDurationLabel"))+'</div><div class="admin-bancfm-duration" role="radiogroup" aria-label="'+R(o("msgDrawerBanDurationLabel"))+'">'+[["3600","msgDrawerDurationHour1"],["86400","msgDrawerDurationHour24"],["604800","msgDrawerDurationDay7"],["0","msgDrawerPermanent"]].filter(function(t){return!$.permanentOnly||t[0]==="0"}).map(function(t){var n=t[0]==="0";return'<span class="admin-bancfm-dchip'+(n?" is-active":"")+'" role="radio" aria-checked="'+n+'" tabindex="0" data-ban-duration="'+t[0]+'">'+R(o(t[1]))+"</span>"}).join("")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+R(o("msgDrawerReasonLabel"))+'</div><input type="text" class="admin-bancfm-reason" data-ban-reason placeholder="'+R(o("msgDrawerReasonPlaceholder"))+'" maxlength="200" /></div><div class="admin-bancfm-warn">'+R(o("msgDrawerBanWarn"))+"</div>";function u(t){y.querySelectorAll(".admin-bancfm-dchip").forEach(function(n){n.classList.remove("is-active"),n.setAttribute("aria-checked","false")}),t.classList.add("is-active"),t.setAttribute("aria-checked","true")}y.addEventListener("click",function(t){var n=t.target.closest("[data-ban-duration]");n&&u(n)}),y.addEventListener("keydown",function(t){if(!(t.key!=="Enter"&&t.key!==" ")){var n=t.target.closest("[data-ban-duration]");n&&(t.preventDefault(),u(n))}});var s=await window.HudConfirm.open({icon:"\u2298",title:o("msgDrawerBanConfirmTitle"),subtitle:o("cfmSubBanConfirm"),severity:"danger",body:y,confirmLabel:o("msgDrawerConfirmBan"),cancelLabel:o("cancel"),width:480});if(!s)return null;var a=y.querySelector(".admin-bancfm-dchip.is-active");return{seconds:a&&parseInt(a.dataset.banDuration||"0",10)||0,label:a?a.textContent.trim():o("msgDrawerPermanent"),reason:((y.querySelector("[data-ban-reason]")||{}).value||"").trim()}}function C($,P){return P.seconds>0?x($,P.seconds,P.reason):B("fingerprint",$,P.reason)}window.AdminModeration={chooseFingerprintBan:I,applyFingerprintBan:C,callBlock:B,banFingerprint:x,recall:j,blockKeyword:w,blockFingerprint:g}})()});var ut=Se(()=>{(function(){"use strict";function f(x){let j=document.createElement("div");return j.className="admin-skel-slow",j.hidden=!0,j.textContent=window.ServerI18n&&ServerI18n.t("skeletonSlowHint")||"\u9023\u7DDA\u8F03\u6162\u2026",x.appendChild(j),setTimeout(function(){j.isConnected&&(j.hidden=!1)},3e3),x}function o(x,j){let E=document.createElement("div");if(E.className="admin-skel "+(x||""),j)for(let _ in j)E.style[_]=j[_];return E}function b({rows:x=8}={}){let j=document.createElement("div");j.className="admin-skel-card admin-skel-list";let E=document.createElement("div");E.className="admin-skel-list__head",[60,80,140,200,80].forEach(_=>{E.appendChild(o("admin-skel-bar",{width:_+"px",height:"10px"}))}),j.appendChild(E);for(let _=0;_<x;_++){let w=document.createElement("div");w.className="admin-skel-list__row",w.appendChild(o("admin-skel-circle",{width:"24px",height:"24px"}));let g=document.createElement("div");g.className="admin-skel-list__col",g.appendChild(o("admin-skel-bar",{width:50+_*13%40+"%",height:"10px"})),g.appendChild(o("admin-skel-bar",{width:30+_*7%30+"%",height:"8px"})),w.appendChild(g),w.appendChild(o("admin-skel-bar",{width:"60px",height:"10px"})),j.appendChild(w)}return f(j)}function M({cols:x=4}={}){let j=document.createElement("div");j.className="admin-skel-stats",j.style.gridTemplateColumns=`repeat(${x}, 1fr)`;for(let E=0;E<x;E++){let _=document.createElement("div");_.className="admin-skel-card admin-skel-tile",_.appendChild(o("admin-skel-bar",{width:"60px",height:"8px"})),_.appendChild(o("admin-skel-bar",{width:"80px",height:"28px"})),_.appendChild(o("admin-skel-bar",{width:"100%",height:"18px"})),_.appendChild(o("admin-skel-bar",{width:"90px",height:"8px"})),j.appendChild(_)}return f(j)}function T(){let x=document.createElement("div");x.className="admin-skel-card admin-skel-chart";let j=document.createElement("div");j.className="admin-skel-chart__head",j.appendChild(o("admin-skel-bar",{width:"120px",height:"10px"}));let E=document.createElement("span");E.style.flex="1",j.appendChild(E),j.appendChild(o("admin-skel-bar",{width:"80px",height:"10px"})),x.appendChild(j);let _=document.createElement("div");_.className="admin-skel-chart__body";let w=document.createElement("div");w.className="admin-skel-chart__y",[100,75,50,25,0].forEach(()=>w.appendChild(o("admin-skel-bar",{width:"24px",height:"6px"}))),_.appendChild(w);let g=document.createElement("div");return g.className="admin-skel-chart__bars",[38,55,22,70,48,33,62,45,78,28,52,41,67,31,58,49,73,36,51,64,29,47,56,39].forEach(I=>g.appendChild(o("admin-skel-bar admin-skel-chart__bar",{height:I+"%"}))),_.appendChild(g),x.appendChild(_),f(x)}function B(x,j){let E={listRows:b,statsTiles:M,chart:T}[x];return E?E(j||{}).outerHTML:""}window.AdminSkeletons={listRows:b,statsTiles:M,chart:T,html:B}})()});var mt=Se(()=>{(function(){"use strict";let c={cyan:"var(--color-ink-accent)",amber:"var(--color-ink-warning)",lime:"var(--color-ink-success)",crimson:"var(--color-ink-error)",textDim:"var(--color-text-muted)"},f={sessions:{icon:"\u25F7",titleKey:"emptySessionsTitle",descKey:"emptySessionsDesc",actionLabelKey:"emptySessionsAction",action:()=>{location.hash="#/overlay"},accent:c.cyan},polls:{icon:"\u22B7",titleKey:"emptyPollsTitle",descKey:"emptyPollsDesc",actionLabelKey:"emptyPollsAction",action:()=>{location.hash="#/polls"},accent:c.amber},audience:{icon:"\u25C9",titleKey:"emptyAudienceTitle",descKey:"emptyAudienceDesc",accent:c.lime},events:{icon:"\u2299",titleKey:"emptyEventsTitle",descKey:"emptyEventsDesc",accent:c.lime},messages:{icon:"\u2261",titleKey:"emptyMessagesTitle",descKey:"emptyMessagesDesc",accent:c.cyan},blacklist:{icon:"\u2298",titleKey:"emptyBlacklistTitle",descKey:"emptyBlacklistDesc",actionLabelKey:"emptyBlacklistAction",action:()=>{location.hash="#/moderation/blacklist"},accent:c.crimson},filters:{icon:"\u26A1",titleKey:"emptyFiltersTitle",descKey:"emptyFiltersDesc",actionLabelKey:"emptyFiltersAction",action:()=>{location.hash="#/moderation"},accent:c.amber},scheduler:{icon:"\u25F7",titleKey:"emptySchedulerTitle",descKey:"emptySchedulerDesc",actionLabelKey:"emptySchedulerAction",action:()=>{location.hash="#/system/scheduler"},accent:c.cyan}};function o(M){let{icon:T="",title:B="",desc:x="",accent:j=c.cyan,ctaAccent:E,actionLabel:_,action:w,extra:g}=M||{},R=document.createElement("div");if(R.className="admin-empty",R.dataset.empty="1",R.style.setProperty("--admin-empty-accent",j),E&&R.style.setProperty("--admin-empty-cta",E),T){let I=document.createElement("div");I.className="admin-empty__icon",I.textContent=T,R.appendChild(I)}if(B){let I=document.createElement("div");I.className="admin-empty__title",I.textContent=B,R.appendChild(I)}if(x){let I=document.createElement("div");I.className="admin-empty__desc",I.textContent=x,R.appendChild(I)}if(_){let I=document.createElement("button");I.type="button",I.className="admin-empty__btn",I.textContent=_,typeof w=="function"&&I.addEventListener("click",w),R.appendChild(I)}if(g){let I=document.createElement("div");I.className="admin-empty__extra",typeof g=="string"?I.innerHTML=g:I.appendChild(g),R.appendChild(I)}return R}function b(M){let T=f[M];if(!T)return o({title:ServerI18n.t("emptyNoData"),desc:""});let B=Object.assign({},T,{title:T.titleKey?ServerI18n.t(T.titleKey):T.title,desc:T.descKey?ServerI18n.t(T.descKey):T.desc,actionLabel:T.actionLabelKey?ServerI18n.t(T.actionLabelKey):T.actionLabel});return o(B)}window.AdminEmpty={render:b,renderCustom:o,PRESETS:f}})()});var pt=Se(()=>{(function(){"use strict";var c=8;function f(B){return B?String(B).slice(0,c):""}function o(B){if(!B||typeof B!="object")return{nickname:"",fp:"",ip:""};var x=B.fingerprint||B.fp||B.hash||"",j=B.clientIp||B.client_ip||B.ip||"",E=B.nickname||B.nick||"";return{nickname:String(E||""),fp:String(x||""),ip:String(j||"")}}function b(B){if(!B||!window.crypto||!window.crypto.subtle||!window.TextEncoder)return Promise.resolve(null);try{var x=new TextEncoder().encode(String(B));return window.crypto.subtle.digest("SHA-256",x).then(function(j){var E=Array.from(new Uint8Array(j));return E.map(function(_){return _.toString(16).padStart(2,"0")}).join("").slice(0,12)}).catch(function(){return null})}catch{return Promise.resolve(null)}}function M(B){if(location.hash!=="#/system")try{location.hash="#/system"}catch{}var x=document.getElementById("sec-fingerprints");if(x&&!x.open&&(x.open=!0),x)try{x.scrollIntoView({behavior:"smooth",block:"start"})}catch{}b(B).then(function(j){if(j)var E=0,_=setInterval(function(){E+=1;var w=document.querySelector('[data-fp-hash="'+j+'"]');if(w){clearInterval(_),w.classList.add("admin-identity-flash"),setTimeout(function(){w.classList.remove("admin-identity-flash")},2e3);try{w.scrollIntoView({behavior:"smooth",block:"center"})}catch{}}else E>12&&clearInterval(_)},250)})}function T(B){B=B||{};var x=B.nickname||"",j=B.fp||"",E=B.ip||"",_=!!B.compact,w=typeof B.onNicknameClick=="function"?B.onNicknameClick:null,g=typeof B.onFpClick=="function"?B.onFpClick:M,R=document.createElement("span");R.className="admin-identity-row";var I;if(w?(I=document.createElement("button"),I.type="button",I.className="admin-identity-nick is-clickable",I.addEventListener("click",function(m){m.stopPropagation(),w(x)})):(I=document.createElement("span"),I.className="admin-identity-nick"),x)I.textContent="@"+x;else{var C="guest";try{if(typeof ServerI18n<"u"&&ServerI18n.t){var $=ServerI18n.t("anonymousPlaceholder");$&&$!=="anonymousPlaceholder"&&(C=$)}}catch{}I.textContent="@"+C,I.classList.add("is-guest")}if(x&&(I.title=x),R.appendChild(I),j){var P;if(g?(P=document.createElement("button"),P.type="button",P.className="admin-identity-fp is-clickable",P.addEventListener("click",function(m){m.stopPropagation(),g(j)})):(P=document.createElement("span"),P.className="admin-identity-fp"),j==="new"){var L=document.createElement("span");L.className="admin-identity-dot",P.appendChild(L),P.appendChild(document.createTextNode("fp:new"))}else P.textContent="fp:"+f(j);P.title=j,R.appendChild(P)}if(E&&!_){var k=document.createElement("span");k.className="admin-identity-ip",k.textContent=E,k.title=E,R.appendChild(k)}return R}window.AdminIdentity={render:T,parse:o,focusFingerprint:M,hashFp:b,FP_DISPLAY_LEN:c}})()});var ft=Se(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function f(r,v){return window.csrfFetch(r,v)}function o(r,v){return window.showToast(r,v)}let b="default",M=[],T={},B=null,x=!1,j="sec-themes";function E(){let r=v=>c(ServerI18n.t(v));return`
      <div id="${j}" class="admin-style-themes lg:col-span-2">
        <div class="admin-style-themes-head">
          <span class="admin-ui-group-label" data-i18n="styleThemePacks">${r("styleThemePacks")}</span>
          <span class="admin-style-themes-actions">
            <button type="button" class="admin-ui-action" id="themeNewBtn">${r("themesNewBtn")}</button>
            <button type="button" id="themeReloadBtn" class="admin-ui-action admin-theme-reload-action">${r("themesReloadBtn")}</button>
          </span>
        </div>
        <div id="themesList">
          <span class="theme-pack-muted" style="padding:14px">${r("themesLoading")}</span>
        </div>
        <!-- \u300C<\u4E3B\u984C> \xB7 \u7D30\u90E8\u8A2D\u5B9A\u300D\uFF08\u8A2D\u8A08\u7A3F 08 \xB7 T1\uFF09\u3002\u4E3B\u984C\u6A94\u672C\u8EAB\u662F repo \u88E1\u7684
             YAML\uFF0C\u6539\u5B83\u7B49\u65BC\u6539\u7A0B\u5F0F\u78BC\uFF1B\u9019\u88E1\u8ABF\u7684\u503C\u5B58\u6210\u4E00\u5C64\u8986\u5BEB\uFF0C\u758A\u5728 YAML \u4E4B\u4E0A\u3002
             \u63CF\u908A\u8207\u9670\u5F71\u662F\u6A23\u5F0F\u8868\u7684\u5169\u5217\uFF0C\u9019\u88E1\u5269\u4E0B\u5C11\u7528\u7684\u5B57\u578B\u8207\u9810\u8A2D\u984F\u8272\u3002 -->
        <details class="admin-dsp2-fold admin-style-themes-detail" data-theme-detail-fold>
          <summary id="themeDetailLabel">\u2014</summary>
          <div class="admin-ui-group" id="themeDetail" data-theme-detail>
            <div class="admin-ui-group-row is-tall">
              <label class="lbl" for="themeOvFont">${r("themeDetailFont")}</label>
              <span class="val">
                <select class="admin-ui-input" data-theme-ov="font_family" id="themeOvFont"></select>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <label class="lbl" for="themeOvColor">${r("themeDetailColor")}
                <span class="sub">${r("themeDetailColorHint")}</span>
              </label>
              <span class="val">
                <input type="color" class="admin-ui-input" data-theme-ov="color" id="themeOvColor" />
                <button type="button" class="admin-ui-action" data-theme-ov-clear="color" hidden>${r("themeDetailFontInherit")}</button>
              </span>
            </div>
          </div>
          <div class="theme-pack-sample" id="themeDetailPreview">
            <span class="theme-pack-sample-label">${r("themesSampleLabel")}</span>
            <span class="theme-pack-sample-line" data-theme-preview-line>
              <span class="theme-pack-sample-nick">${c(C)}</span>${c(ServerI18n.t("viewerPreviewSample"))}
            </span>
          </div>
        </details>
      </div>`}function _(){if(document.getElementById(j))return!1;let r=document.getElementById("settings-grid");return r?(r.insertAdjacentHTML("beforeend",E()),!0):!1}function w(){document.dispatchEvent(new CustomEvent("admin-themes-changed",{detail:{active:b}}))}function g(){let r=document.getElementById("themesList");r&&window.AdminSkeletons&&(r.innerHTML="",r.appendChild(window.AdminSkeletons.listRows({rows:4})))}async function R(r){r&&x||g();try{let v=await f("/admin/themes");if(!v.ok)return!1;let D=await v.json();return b=D.active||"default",M=D.themes||[],T=D.overrides||{},B=D.style_defaults||null,x=!0,y(M,b),a(),w(),!0}catch(v){return console.warn("[Themes] Failed to fetch themes:",v),!1}}async function I(r){let v;try{v=await f("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:r})})}catch{return{ok:!1,error:""}}return v.ok?(b=r,await R(!0)||(B=null,y(M,r),a(),w()),{ok:!0,error:""}):{ok:!1,error:(await v.json().catch(()=>({}))).error||""}}var C="guest";function $(r,v){var D=String(r||"").trim();return/^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\))$/.test(D)?D:v}function P(r){var v=String(r||"").trim(),D=v.match(/^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/);return D&&(v="#"+D[1]+D[1]+D[2]+D[2]+D[3]+D[3]),/^[0-9a-fA-F]{6}$/.test(v)&&(v="#"+v),/^#[0-9a-fA-F]{6}$/.test(v)?v.toLowerCase():null}function L(r){var v=T[r.name]||{},D=B&&B.Color&&B.Color.global;return P(v.color)||P(D)||"#ffffff"}function k(r){var v=r.styles||{},D=L(r),A=["color:"+D];if(v.textStroke){var N=Math.max(0,Math.min(6,Number(v.strokeWidth)||0));A.push("-webkit-text-stroke:"+N+"px "+$(v.strokeColor,"#000000")),A.push("paint-order:stroke fill")}if(v.textShadow){var K=Math.max(0,Math.min(40,Number(v.shadowBlur)||0));A.push("text-shadow:0 0 "+K+"px "+D)}var Q=(T[r.name]||{}).font_family||B&&B.FontFamily&&B.FontFamily.global;return Q&&/^[\w\s-]{1,40}$/.test(Q)&&A.push("font-family:'"+Q+"', var(--font-sans)"),r.font&&Number(r.font.weight)&&A.push("font-weight:"+Math.max(100,Math.min(900,Number(r.font.weight)))),A.join(";")}function m(r){var v=r.bg&&r.bg.gradient;return v&&/^linear-gradient\([^;"'<>]{1,200}\)$/.test(String(v).trim())?"background:"+String(v).trim():""}function y(r,v){let D=document.getElementById("themesList");if(D){if(D.innerHTML="",r.length===0){D.innerHTML='<span class="theme-pack-muted" style="padding:14px">'+ServerI18n.t("noThemesFound")+"</span>";return}r.forEach(A=>{let N=A.name===v,K=c(ServerI18n.t("theme_"+A.name)!=="theme_"+A.name?ServerI18n.t("theme_"+A.name):A.label||A.name),Q=document.createElement("div");Q.className=`theme-pack-card${N?" is-active":""}`,Q.innerHTML=`
        <div class="theme-pack-name">${K}</div>
        <div class="theme-pack-sample" style="${c(m(A))}">
          <span class="theme-pack-sample-label">${ServerI18n.t("themesSampleLabel")}</span>
          <span class="theme-pack-sample-line" style="${c(k(A))}">
            <span class="theme-pack-sample-nick">${c(C)}</span>
            ${c(ServerI18n.t("viewerPreviewSample"))}
          </span>
        </div>
        <div class="theme-pack-actions">
          ${A.custom?`<button class="admin-ui-action theme-delete-btn" data-theme="${c(A.name)}">${ServerI18n.t("themesDeleteBtn")}</button>`:""}
          ${N?'<span class="admin-ui-chip admin-theme-pack-status is-active">'+ServerI18n.t("themesActiveChip")+"</span>":`<button class="admin-ui-action is-primary admin-theme-pack-action theme-activate-btn" data-theme="${c(A.name)}">${ServerI18n.t("themesActivateBtn")}</button>`}
        </div>
      `,D.appendChild(Q)}),D.querySelectorAll(".theme-delete-btn").forEach(A=>{A.addEventListener("click",async()=>{let N=A.dataset.theme;if(await window.HudConfirm.open({title:ServerI18n.t("themesDeleteBtn"),severity:"danger",body:ServerI18n.t("themesDeleteConfirm"),confirmLabel:ServerI18n.t("themesDeleteBtn"),cancelLabel:ServerI18n.t("cancel")}))try{let Q=await f("/admin/themes/"+encodeURIComponent(N),{method:"DELETE"});if(!Q.ok)throw new Error("HTTP "+Q.status);o(ServerI18n.t("themeDeleted"),!0),R()}catch{o(ServerI18n.t("themesDeleteFailed"),!1)}})}),D.querySelectorAll(".theme-activate-btn").forEach(A=>{A.addEventListener("click",async()=>{let N=await I(A.dataset.theme);N.ok?o(ServerI18n.t("themeActivated"),!0):o(N.error||ServerI18n.t("setThemeFailed"),!1)})})}}function u(){return M.find(r=>r.name===b)||null}function s(r,v){let D=T[b]||{};if(D[r])return D[r];let A=v&&v.styles||{};return r==="stroke"?A.textStroke?Number(A.strokeWidth)>=3?"thick":"thin":"none":A.textShadow?Number(A.shadowBlur)>=10?"strong":"soft":"none"}function a(){let r=document.getElementById("themeDetail"),v=document.getElementById("themeDetailLabel");if(!r||!v)return;let D=u();if(!D)return;let A=ServerI18n.t("theme_"+D.name)!=="theme_"+D.name?ServerI18n.t("theme_"+D.name):D.label||D.name;v.textContent=ServerI18n.t("themeDetailGroup",{name:A});let N=T[b]||{},K=r.querySelector('[data-theme-ov="color"]');K&&(K.value=P(N.color)||L(D));let Q=r.querySelector('[data-theme-ov-clear="color"]');Q&&(Q.hidden=!N.color),n(),d(D)}var t=[];function n(){let r=document.getElementById("themeOvFont");if(!r)return;let D=(T[b]||{}).font_family||"";r.innerHTML=`<option value="">${c(ServerI18n.t("themeDetailFontInherit"))}</option>`+t.map(A=>{let N=String(A.name||A);return`<option value="${c(N)}"${N===D?" selected":""}>${c(N)}</option>`}).join("")}function d(r){let v=document.querySelector("[data-theme-preview-line]");v&&v.setAttribute("style",k(r))}async function l(r){try{let v=await f("/admin/themes/"+encodeURIComponent(b)+"/overrides",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)});if(!v.ok)throw new Error("HTTP "+v.status);o(ServerI18n.t("themeDetailSaved"),!0),await R(!0)}catch{o(ServerI18n.t("themeDetailSaveFailed"),!1)}}function p(){let r=document.getElementById("themeDetail");r&&(r.addEventListener("change",v=>{let D=v.target.closest("[data-theme-ov]");D&&l({[D.getAttribute("data-theme-ov")]:D.value})}),r.addEventListener("click",v=>{let D=v.target.closest("[data-theme-ov-clear]");D&&l({[D.getAttribute("data-theme-ov-clear")]:""})}))}function e(){let r=document.getElementById("themeNewBtn");r&&r.addEventListener("click",async()=>{let v=window.prompt(ServerI18n.t("themesNewPrompt"),"");if(!(!v||!v.trim()))try{let D=await f("/admin/themes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:v.trim(),base:b})});if(!D.ok)throw new Error("HTTP "+D.status);o(ServerI18n.t("themeCreated"),!0),R()}catch{o(ServerI18n.t("themesNewFailed"),!1)}})}function i(){let r=_();if(R(),!r)return;p(),e();let v=document.getElementById("themeReloadBtn");v&&v.addEventListener("click",async()=>{try{(await f("/admin/themes/reload",{method:"POST",headers:{"Content-Type":"application/json"}})).ok?(o(ServerI18n.t("themesReloaded")),R()):o(ServerI18n.t("themesReloadFailed"),!1)}catch{o(ServerI18n.t("themesReloadFailed"),!1)}})}window.AdminThemes={init:i,setFontOptions(r){t=r,n()},segOf(r){let v=u();return x&&v?s(r,v):null},activeStyles(){let r=u();return r&&r.styles||{}},styleDefaults(){return B},activate:I,refresh(){return R(!0)},setSeg(r,v){return r!=="stroke"&&r!=="shadow"?Promise.resolve():l({[r]:v})}}})()});var vt=Se(()=>{(function(){"use strict";function c(h,S){return window.csrfFetch(h,S)}function f(h,S){return window.showToast(h,S)}var o=window.ServerI18n;function b(h,S){return window.AdminUtils.styleTag(h,S)}let M=null;function T(){let h=document.getElementById("effectEditModal");return h?Array.from(h.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(S=>!S.hasAttribute("disabled")&&S.getAttribute("aria-hidden")!=="true"):[]}function B(h){let S=document.getElementById("effectEditModal");if(!S||S.classList.contains("hidden"))return;if(h.key==="Escape"){h.preventDefault(),x();return}if(h.key!=="Tab")return;let U=T();if(U.length===0){h.preventDefault();return}let O=U[0],W=U[U.length-1],Z=document.activeElement;h.shiftKey&&Z===O?(h.preventDefault(),W.focus()):!h.shiftKey&&Z===W&&(h.preventDefault(),O.focus())}function x(){let h=document.getElementById("effectEditModal");h&&(h.classList.add("hidden"),h.classList.remove("flex"),h.removeEventListener("keydown",B),M&&(M.focus(),M=null))}let j={blink:"dme-blink 0.6s step-start infinite",bounce:"dme-bounce 0.6s ease-in-out infinite",glow:"dme-glow-medium 1.2s ease-in-out infinite",rainbow:"dme-rainbow 2s linear infinite",shake:"dme-shake 0.25s ease-in-out infinite",spin:"dme-spin 1.5s linear infinite normal",wave:"dme-wave 0.5s ease-in-out infinite",zoom:"dme-zoom 0.8s ease-in-out infinite"};window.AdminEffectsMeta={isBuiltin:function(h){return!!j[h]}};let E=new Map,_=new Map;function w(h){if(!h||!h.styleId||!h.keyframes)return;let S="dme-user-"+h.styleId;if(document.getElementById(S))return;let U=document.createElement("style");U.id=S,U.textContent=h.keyframes,document.head.appendChild(U)}async function g(h){if(E.has(h))return E.get(h);if(_.has(h))return _.get(h);let S=(async()=>{try{let U=await c(`/admin/effects/${encodeURIComponent(h)}/content`);if(!U.ok)throw new Error("content fetch failed");let O=await U.json(),W=O&&O.content||"";if(!W)throw new Error("empty content");let Z=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:W,params:{}})});if(!Z.ok)throw new Error("preview failed");let ae=await Z.json();if(!ae||!ae.animation)throw new Error("no animation");return w(ae),E.set(h,ae),ae}catch{return E.set(h,"failed"),null}finally{_.delete(h)}})();return _.set(h,S),S}function R(h,S){let U=h.querySelector(".effect-demo-text");if(!U)return;U.style.animation=S.animation||"",S.animationComposition&&(U.style.animationComposition=S.animationComposition),U.style.animationPlayState="paused";let O=C();O&&O.observe(h)}let I=null;function C(){return I||(typeof IntersectionObserver>"u"?null:(I=new IntersectionObserver(h=>{h.forEach(S=>{let U=S.target.querySelector(".effect-demo-text");U&&(U.style.animationPlayState=S.intersectionRatio>=.5?"running":"paused")})},{threshold:[0,.5,1]}),I))}let $=null;function P(h){let S=document.getElementById("effectPreviewParams");if(!S)return{};let U;try{let W=h.split(`
`),Z=!1,ae=0,re=null,me=0,he={};for(let xe of W){let $e=xe.trimStart(),De=xe.length-$e.length;if($e.startsWith("params:")){Z=!0,ae=De;continue}if(!Z||$e===""||$e.startsWith("#"))continue;if(De<=ae&&!$e.startsWith("params:")){Z=!1;continue}let X=$e.match(/^([a-zA-Z0-9_]+):\s*$/);if(X&&De===ae+2){re=X[1],me=De,he[re]={};continue}if(re&&De>me){let ie=$e.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);if(ie){let ce=ie[1],le=ie[2].trim();if((le.startsWith('"')&&le.endsWith('"')||le.startsWith("'")&&le.endsWith("'"))&&(le=le.slice(1,-1)),ce!=="options"){let ve=Number(le);he[re][ce]=isNaN(ve)?le:ve}}if($e.startsWith("- value:")){he[re].options||(he[re].options=[]);let ce=$e.match(/^- value:\s*(.+)$/);if(ce){let le=ce[1].trim();(le.startsWith('"')&&le.endsWith('"')||le.startsWith("'")&&le.endsWith("'"))&&(le=le.slice(1,-1)),he[re].options.push({value:le,label:le})}}if($e.startsWith("label:")&&he[re].options&&he[re].options.length>0){let ce=$e.match(/^label:\s*(.+)$/);if(ce){let le=ce[1].trim();(le.startsWith('"')&&le.endsWith('"')||le.startsWith("'")&&le.endsWith("'"))&&(le=le.slice(1,-1)),he[re].options[he[re].options.length-1].label=le}}}}U=he}catch{U={}}S.innerHTML="";let O={};for(let[W,Z]of Object.entries(U||{})){let ae=Z.type||"float",re=document.createElement("div");re.className="flex flex-col gap-0.5";let me=document.createElement("label");if(me.className="font-mono",me.style.cssText="font-size:0.65rem;color:var(--color-text-muted)",me.textContent=`${W} (${ae})`,re.appendChild(me),ae==="select"&&Array.isArray(Z.options)){let he=document.createElement("select");he.className="admin-ui-select",he.style.cssText="font-size:13px;padding:4px 8px",he.dataset.paramKey=W;for(let xe of Z.options){let $e=document.createElement("option");$e.value=xe.value,$e.textContent=xe.label||xe.value,xe.value===String(Z.default)&&($e.selected=!0),he.appendChild($e)}O[W]=String(Z.default||Z.options[0]&&Z.options[0].value||""),he.addEventListener("change",()=>{m()}),re.appendChild(he)}else{let he=Z.min!=null?Z.min:0,xe=Z.max!=null?Z.max:10,$e=Z.step!=null?Z.step:ae==="int"?1:.1,De=Z.default!=null?Z.default:he,X=document.createElement("div");X.className="flex items-center gap-2";let ie=document.createElement("input");ie.type="range",ie.min=he,ie.max=xe,ie.step=$e,ie.value=De,ie.dataset.paramKey=W,ie.className="flex-1",ie.style.accentColor="var(--color-primary)";let ce=document.createElement("span");ce.className="font-mono",ce.style.cssText="font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right",ce.textContent=String(De),ie.addEventListener("input",()=>{ce.textContent=ie.value,m()}),X.appendChild(ie),X.appendChild(ce),re.appendChild(X),O[W]=De}S.appendChild(re)}return O}function L(){let h=document.getElementById("effectPreviewParams");if(!h)return{};let S={};return h.querySelectorAll("[data-param-key]").forEach(U=>{S[U.dataset.paramKey]=U.type==="range"?Number(U.value):U.value}),S}async function k(){let h=document.getElementById("effectEditModalTextarea"),S=document.getElementById("effectPreviewText"),U=document.getElementById("effectPreviewStyle"),O=document.getElementById("effectPreviewError");if(!h||!S||!U)return;let W=h.value;if(!W||W===o.t("effectLoadContent")||W===o.t("effectsNetworkError"))return;let Z=L();O?.classList.add("hidden");try{let ae=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:W,params:Z})}),re=await ae.json().catch(()=>({}));ae.ok?(U.textContent=re.keyframes||"",S.style.animation=re.animation||"none",S.style.animationComposition=re.animationComposition||""):(S.style.animation="none",U.textContent="",O&&(O.textContent=re.error||o.t("previewFailed"),O.classList.remove("hidden")))}catch{S.style.animation="none",U.textContent="",O&&(O.textContent=o.t("effectsNetworkError"),O.classList.remove("hidden"))}}function m(){clearTimeout($),$=setTimeout(()=>k(),500)}async function y(){document.getElementById("effectEditModal")||(document.body.insertAdjacentHTML("beforeend",`
        <div id="effectEditModal" role="dialog" aria-modal="true" aria-labelledby="effectEditModalTitle" aria-describedby="effectEditModalFile" class="hidden fixed inset-0 z-[9999] items-center justify-content-center" style="background:rgba(0,0,0,0.72);">
          <div class="rounded-2xl w-full max-w-[1100px] mx-4 shadow-2xl flex flex-col max-h-[88vh] overflow-hidden" style="background:var(--color-bg-deep);border:1px solid var(--admin-line)">
            <div class="flex items-center justify-between px-5 py-4 shrink-0" style="border-bottom:1px solid var(--admin-line)">
              <div>
                <p id="effectEditModalTitle" class="font-bold text-sm m-0" style="color:var(--color-text-strong)"></p>
                <p id="effectEditModalFile" class="font-mono mt-0.5 m-0" style="font-size:0.7rem;color:var(--color-text-muted)"></p>
              </div>
              <button id="effectEditModalClose" title="Close" aria-label="Close" class="bg-transparent border-none cursor-pointer p-1 rounded flex items-center leading-none transition-colors" style="color:var(--color-text-muted)">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div class="flex-1 overflow-hidden flex min-h-0">
              <div class="flex-1 overflow-hidden px-5 py-4 min-h-0 flex flex-col">
                <textarea id="effectEditModalTextarea"
                  class="w-full flex-1 min-h-[300px] text-xs font-mono rounded-lg p-3 resize-none outline-none block"
                  style="background:var(--color-bg-elevated);color:var(--color-text-secondary);border:1px solid var(--admin-line)"
                  spellcheck="false"></textarea>
              </div>
              <div id="effectPreviewPane" class="w-[360px] shrink-0 px-4 py-4 flex flex-col gap-3 overflow-y-auto" style="border-left:1px solid var(--admin-line)">
                <div class="flex items-center justify-between">
                  <p class="text-xs font-semibold m-0" style="color:var(--color-text-muted)">${o.t("livePreviewLabel")}</p>
                  <button id="effectPreviewRefreshBtn" class="admin-ui-action admin-fx-preview-refresh">${o.t("refresh")}</button>
                </div>
                <div id="effectPreviewBox" style="background:var(--color-bg-elevated);padding:20px;border-radius:8px;display:flex;align-items:center;justify-content:center;min-height:80px;">
                  <span id="effectPreviewText" style="font-size:34px;color:var(--color-text-strong);display:inline-block;">${o.t("previewText")}</span>
                </div>
                ${b("effectPreviewStyle","")}
                <div id="effectPreviewParams" class="flex flex-col gap-2"></div>
                <p id="effectPreviewError" class="text-xs m-0 hidden" style="color: var(--color-ink-error)"></p>
              </div>
            </div>
            <div class="flex justify-end gap-2 px-5 py-3 shrink-0" style="border-top:1px solid var(--admin-line)">
              <button id="effectEditModalCancel" class="admin-ui-action admin-fx-modal-action">${o.t("cancel")}</button>
              <button id="effectEditModalSave" class="admin-ui-action is-primary admin-fx-modal-action">${o.t("saveChanges")}</button>
            </div>
          </div>
        </div>
      `),document.getElementById("effectEditModalClose").addEventListener("click",x),document.getElementById("effectEditModalCancel").addEventListener("click",x),document.getElementById("effectEditModal").addEventListener("click",W=>{W.target===W.currentTarget&&x()}),document.getElementById("effectEditModalTextarea").addEventListener("input",()=>{let W=document.getElementById("effectEditModalTextarea");W&&(P(W.value),m())}),document.getElementById("effectPreviewRefreshBtn").addEventListener("click",()=>{k()}),document.getElementById("effectEditModalSave").addEventListener("click",async()=>{let W=document.getElementById("effectEditModal"),Z=document.getElementById("effectEditModalTextarea"),ae=document.getElementById("effectEditModalSave"),re=W?.dataset.effectName;if(!(!re||!Z)){ae.disabled=!0;try{let me=await c("/admin/effects/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:re,content:Z.value})}),he=await me.json().catch(()=>({}));me.ok?(f(he.message||o.t("effectSaveFallback"),!0),x(),await a()):f(he.error||o.t("saveFailed"),!1)}catch{f(o.t("effectsNetworkError"),!1)}finally{ae.disabled=!1}}})),await a(),document.getElementById("effectReloadBtn")?.addEventListener("click",async()=>{let W=document.getElementById("effectReloadBtn");W&&(W.disabled=!0);try{let Z=await c("/admin/effects/reload",{method:"POST"}),ae=await Z.json().catch(()=>({}));Z.ok?(f(ae.message||o.t("effectsReloadFallback")),await a()):f(ae.error||o.t("reloadFailed"),!1)}catch{f(o.t("effectsNetworkError"),!1)}finally{W&&(W.disabled=!1)}});async function h(W){if(!W)return;let Z=new FormData;Z.append("effectfile",W);try{let ae=await c("/admin/effects/upload",{method:"POST",body:Z}),re=await ae.json().catch(()=>({}));ae.ok?(f(re.message||o.t("effectUploadFallback")),await a()):f(re.error||o.t("uploadFailed"),!1)}catch{f(o.t("effectsNetworkError"),!1)}}let S=document.getElementById("effectUploadInput"),U=S&&!S.dataset.uploadWired;U&&(S.dataset.uploadWired="1"),(U?S:null)?.addEventListener("change",async W=>{await h(W.target.files?.[0]),W.target.value=""});let O=document.getElementById("sec-effects-mgmt");if(O){let W=0,Z=he=>{he.preventDefault(),W++,O.classList.add("is-drag")},ae=he=>{he.preventDefault()},re=he=>{he.preventDefault(),W=Math.max(0,W-1),W===0&&O.classList.remove("is-drag")},me=async he=>{he.preventDefault(),W=0,O.classList.remove("is-drag");let xe=he.dataTransfer?.files?.[0];if(xe){if(!/\.dme$/i.test(xe.name)){f(o.t("fxToastBadExt"),!1);return}await h(xe)}};O.addEventListener("dragenter",Z),O.addEventListener("dragover",ae),O.addEventListener("dragleave",re),O.addEventListener("drop",me)}}function u(h){let S=(h||"").toLowerCase();return S.startsWith("glow")||S.includes("neon")?"GLOW":S.startsWith("shake")?"SHAKE":S.startsWith("wave")||S.startsWith("spin")||S.startsWith("bounce")||S.startsWith("zoom")||S.startsWith("fire")||S.includes("motion")?"MOTION":S.startsWith("rainbow")||S.startsWith("blink")||S.includes("color")?"COLOR":S.startsWith("type")||S.includes("text")?"TEXT":"MISC"}let s={all:[],filter:"ALL",selected:null};async function a(){let h=document.getElementById("effectsList");if(h)try{let S=await c("/admin/effects");if(!S.ok){h.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+o.t("effectsLoadFailed")+"</span>";return}let U=await S.json();s.all=U.effects||[],t(),d()}catch{h.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+o.t("effectsNetworkError")+"</span>"}}function t(){let h=document.getElementById("effectsFilterRow");if(!h)return;let S={GLOW:0,MOTION:0,COLOR:0,SHAKE:0,TEXT:0,MISC:0};s.all.forEach(ae=>{S[u(ae.name)]+=1});let U=s.all.length,O=[["ALL",o.t("fxChipAll"),U],["GLOW",o.t("fxCatGlow"),S.GLOW],["MOTION",o.t("fxCatMotion"),S.MOTION],["COLOR",o.t("fxCatColor"),S.COLOR],["SHAKE",o.t("fxCatShake"),S.SHAKE],["TEXT",o.t("fxCatText"),S.TEXT]];S.MISC>0&&O.push(["MISC",o.t("fxCatMisc"),S.MISC]);let W=O.map(([ae,re,me])=>`<span class="hud-filter-chip ${s.filter===ae?"is-active":""}" data-effect-filter="${ae}">${re} ${me}</span>`).join(""),Z=h.querySelector("[data-toolbar-spacer]");Z?(h.querySelectorAll("[data-effect-filter]").forEach(ae=>ae.remove()),Z.insertAdjacentHTML("beforebegin",W)):h.innerHTML=W,h.querySelectorAll("[data-effect-filter]").forEach(ae=>{ae.addEventListener("click",()=>{s.filter=ae.dataset.effectFilter,t(),d()})})}function n(h){let S=(ae,re)=>{let me=document.querySelector(ae);me&&(me.textContent=re==null?"\u2014":String(re))},U=h.length,O=h.filter(ae=>ae.enabled!==!1).length,W=new Set(h.map(ae=>u(ae.name))),Z=h.filter(ae=>!j[ae.name]).length;S("[data-eflib-total]",U),S("[data-eflib-active]",O),S("[data-eflib-cats]",W.size),S("[data-eflib-user]",Z)}function d(){let h=document.getElementById("effectsList");if(!h)return;let S=s.all;n(S);let U=s.filter==="ALL"?S:S.filter(O=>u(O.name)===s.filter);if(!U.length){h.innerHTML='<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">'+(S.length?o.t("fxNoFilterMatch"):o.t("noEffectsLoaded"))+"</span>";return}I&&I.disconnect(),h.innerHTML="",U.forEach(O=>{let W=u(O.name),Z=W==="GLOW"?"is-glow":W==="COLOR"?"is-color":W==="TEXT"?"is-text":"",ae=j[O.name]||"",re=!!ae,me=document.createElement("div");me.className="hud-effect-card"+(s.selected===O.name?" is-selected":""),me.dataset.effectName=O.name,me.title=[O.description,o.t("fxFileTitle",{name:O.filename})].filter(Boolean).join(`
`);var he="effect_"+O.name;let xe=o.t(he)!==he?o.t(he):O.label||O.name,$e=o.t(re?"fxAuthorBuiltin":"fxAuthorUser"),De=ae?`animation:${ae};animation-play-state:paused;`:"";if(me.innerHTML=`
        <div class="hud-effect-card-preview effect-card-preview ${Z}"><span class="effect-demo-text" style="${De}">ABC</span></div>
        <div>
          <div class="hud-effect-card-name">${l(xe)}</div>
          <div class="hud-effect-card-meta">${l(o.t("fxCardMeta",{cat:o.t("fxCat"+W.charAt(0)+W.slice(1).toLowerCase())||W,author:$e}))}</div>
        </div>
        <div class="hud-effect-card-actions">
          <span class="hud-effect-chip is-on" data-role="on">${o.t("enabled")}</span>
          <button type="button" class="admin-ui-action" data-role="fire">${o.t("effectBroadcastNow")}</button>
          <button type="button" class="admin-ui-action" data-role="edit">${o.t("lbEdit")}</button>
          <button type="button" class="admin-ui-action is-danger" data-role="delete" style="margin-left:auto">${o.t("lbDelete")}</button>
        </div>
      `,h.appendChild(me),ae){let le=C();le&&le.observe(me)}else{let le=E.get(O.name);le&&le!=="failed"?(w(le),R(me,le)):le!=="failed"&&g(O.name).then(ve=>{if(!ve)return;let pe=h.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(O.name)}"]`);pe&&R(pe,ve)})}me.addEventListener("click",le=>{le.target.closest("[data-role]")||D(O)});let X=me.querySelector('[data-role="fire"]');X.addEventListener("click",async()=>{if(!X.disabled){X.disabled=!0;try{let le=await c("/admin/effects/"+encodeURIComponent(O.name)+"/fire",{method:"POST"}),ve=await le.json();if(!le.ok||!ve.fired)throw new Error(ve.error||o.t("updateFailed"));f(o.t("effectBroadcastSent"),!0)}catch(le){f(le.message||o.t("effectsNetworkError"),!1)}finally{X.disabled=!1}}});let ie=me.querySelector('[data-role="edit"]'),ce=me.querySelector('[data-role="delete"]');ie.addEventListener("click",async()=>{let le=document.getElementById("effectEditModal"),ve=document.getElementById("effectEditModalTitle"),pe=document.getElementById("effectEditModalFile"),be=document.getElementById("effectEditModalTextarea"),Ae=document.getElementById("effectEditModalSave");if(!le)return;M=document.activeElement instanceof HTMLElement?document.activeElement:null,ve.textContent=O.label||O.name,pe.textContent=O.filename,be.value=o.t("effectLoadContent"),be.disabled=!0,Ae.disabled=!0,le.dataset.effectName=O.name,le.classList.remove("hidden"),le.classList.add("flex"),le.addEventListener("keydown",B),be.focus();let Ce=document.getElementById("effectPreviewText"),Ne=document.getElementById("effectPreviewStyle"),ee=document.getElementById("effectPreviewError"),te=document.getElementById("effectPreviewParams");Ce&&(Ce.style.animation="none"),Ne&&(Ne.textContent=""),ee&&ee.classList.add("hidden"),te&&(te.innerHTML="");try{let de=await c(`/admin/effects/${encodeURIComponent(O.name)}/content`),ue=await de.json().catch(()=>({}));de.ok?(be.value=ue.content||"",be.disabled=!1,Ae.disabled=!1,be.focus(),P(be.value),k()):(be.value=ue.error||o.t("effectLoadContentFailed"),f(ue.error||o.t("effectLoadContentFailed"),!1))}catch{be.value=o.t("effectsNetworkError"),f(o.t("effectsNetworkError"),!1)}}),ce.addEventListener("click",async()=>{let le=O.label||O.name;if(await window.HudConfirm?.open({icon:"\u2297",title:o.t("fxDeleteTitle"),subtitle:o.t("cfmSubDeleteUndone"),severity:"danger",body:`
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${o.t("fxDeleteBody",{name:`<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${le}.dme</span>`})}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${o.t("fxDeleteWarn")}
                </div>`,confirmLabel:o.t("fxDeleteConfirm"),cancelLabel:o.t("cancel"),width:400}))try{let pe=await c("/admin/effects/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:O.name})}),be=await pe.json().catch(()=>({}));pe.ok?(f(be.message||o.t("effectDeleteFallback"),!0),await a()):f(be.error||o.t("deleteFailed"),!1)}catch{f(o.t("effectsNetworkError"),!1)}})})}function l(h){return String(h??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function p(h){let S={name:"",label:"",description:"",params:[]};if(!h)return S;let U=h.split(`
`),O="top",W=null;for(let Z of U){let ae=Z.replace(/\r$/,""),re=ae.trimStart();if(!re||re.startsWith("#"))continue;let me=ae.length-re.length;if(me===0){if(O="top",W&&(S.params.push(W),W=null),re==="params:"){O="params";continue}let he=re.match(/^([a-z_]+):\s*(.+)$/);he&&(he[1]==="name"?S.name=he[2].trim():he[1]==="label"?S.label=he[2].trim():he[1]==="description"&&(S.description=he[2].trim()));continue}if(!(O!=="params"&&O!=="param-fields"&&O!=="options")){if(me===2&&(O==="params"||O==="param-fields"||O==="options")){W&&(S.params.push(W),W=null);let he=re.match(/^(\w+):$/);he&&(W={key:he[1]},O="param-fields");continue}if(me===4&&O==="param-fields"&&W){let he=re.match(/^(\w+):\s*(.*)$/);if(he){let xe=he[1],$e=he[2].trim();xe==="label"?W.label=$e:xe==="type"?W.type=$e:xe==="default"?W.default=$e:xe==="min"?W.min=parseFloat($e):xe==="max"?W.max=parseFloat($e):xe==="step"?W.step=parseFloat($e):xe==="options"&&(W.options=[],O="options")}continue}if(O==="options"&&W&&me>=6){let he=re.match(/^-\s*value:\s*(.+)$/);he&&(W.options||(W.options=[]),W.options.push({value:he[1].trim(),label:he[1].trim()}));let xe=re.match(/^label:\s*(.+)$/);xe&&W.options&&W.options.length>0&&(W.options[W.options.length-1].label=xe[1].trim())}}}return W&&S.params.push(W),S}function e(h,S){let U=h.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms),O=U?U[1]:"",W=h.match(/^animation:\s*["']?(.+?)["']?\s*$/m),Z=W?W[1].trim():"";for(let ae of S.params){let re=ae.default!==void 0?ae.default:"",me=new RegExp(`\\{${ae.key}\\}`,"g");O=O.replace(me,re),Z=Z.replace(me,re)}return{keyframes:O,animation:Z}}function i(h,S){if(h==="COLOR"){let U=S.find(O=>O.key==="duration");if(U&&U.default){let O=parseFloat(U.default);if(O<.25)return"crimson";if(O<.33)return"amber"}}if(h==="MOTION"){let U=S.find(O=>O.key==="height");if(U&&U.default){let O=parseFloat(U.default);if(O>30)return"crimson";if(O>24)return"amber"}}return"lime"}function r(h,S){return h==="COLOR"?S==="crimson"?o.t("fxHintFlashBlock"):S==="amber"?o.t("fxHintFlashWarn"):o.t("fxHintFlashOk"):S==="crimson"?o.t("fxHintAmpBlock"):S==="amber"?o.t("fxHintAmpWarn"):o.t("fxHintAmpOk")}function v(h,S){let U=p(S),{keyframes:O,animation:W}=e(S,U),Z=u(h.name),ae=U.params.filter(pe=>pe.type!=="select"),re=U.params.filter(pe=>pe.type==="select"),me=i(Z,U.params),he=me==="crimson"?"BLOCK":me==="amber"?"WARN":"OK",xe=r(Z,me),$e="fx-anim-"+h.name.replace(/[^a-z0-9]/gi,"-"),De=O&&W?b($e,O):"",X=W?`animation:${W};animation-play-state:running;`:"",ie=ae.map(pe=>{let be=parseFloat(pe.default)||0,Ae=pe.min??0,Ce=pe.max??100,Ne=Math.max(0,Math.min(100,(be-Ae)/(Ce-Ae)*100)),ee=(pe.label||"").match(/\(([^)]+)\)$/),te=ee?ee[1]:"",de=pe.label||pe.key;return`<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${l(de)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${be}<span style="color:var(--color-text-muted);margin-left:2px">${l(te)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${Ne}%"></div>
          <div class="fx-slider-knob" style="left:${Ne}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${Ae}${l(te)}</span><span>${Ce}${l(te)}</span>
        </div>
      </div>`}).join("")||`<span style="font-size:11px;color:var(--color-text-muted)">${o.t("fxNoNumericParams")}</span>`,ce=re.map(pe=>{let be=pe.options||[],Ae=String(pe.default||""),Ce=be.map(Ne=>`<span class="fx-radio-btn${Ne.value===Ae||Ne.label===Ae?" is-active":""}">${l(Ne.label)}</span>`).join("");return`<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${l(pe.label||pe.key)}</div>
        <div class="fx-radio-group">${Ce||"<span>\u2014</span>"}</div>
      </div>`}).join(""),le=["dark","light","photo"].map(pe=>{let be=pe==="light"?"#0F172A":"#ffffff";return`<div class="fx-preview-cell is-${pe}">
        <span class="fx-preview-bg-label">${pe.toUpperCase()}</span>
        <span class="fx-preview-text" style="${X}color:${be}">ABC</span>
      </div>`}).join(""),ve=`${De}<div class="fx-param-body">
      <div>
        <div class="fx-section-head">${o.t("fxSectionParams")}</div>
        <div style="display:flex;flex-direction:column;gap:14px">${ie}</div>
      </div>`;return ce&&(ve+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${o.t("fxSectionControls")}</div>
        <div style="display:flex;flex-direction:column;gap:12px">${ce}</div>
      </div>`),ve+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${o.t("uiLivePreview")}</div>
        <div class="fx-preview-3">${le}</div>
      </div>
      <div class="fx-warn-box${me!=="lime"?" is-"+me:""}">
        <span class="fx-warn-chip${me!=="lime"?" is-"+me:""}">${he}</span>
        <span class="fx-warn-text">${l(xe)}</span>
      </div>
    </div>`,ve}async function D(h){s.selected=h.name;let S=document.getElementById("effectsInspector"),U=document.getElementById("effectsInspectorTitle"),O=document.getElementById("effectsInspectorKicker"),W=document.getElementById("effectsInspectorBody");if(S){document.getElementById("effectsInspectorReload")?.removeAttribute("disabled"),document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled"),U&&(U.textContent=h.label||h.name),O&&(O.textContent="LOADING"),W&&(W.className="hud-inspector-body",W.textContent="# "+o.t("fxYamlLoading")),document.querySelectorAll(".hud-effect-card").forEach(Z=>{Z.classList.toggle("is-selected",Z.dataset.effectName===h.name)});try{let Z=await c(`/admin/effects/${encodeURIComponent(h.name)}/content`),ae=await Z.json().catch(()=>({}));if(Z.ok){let re=ae.content||"";W&&(W.className="hud-inspector-body has-param-panel",W.innerHTML=v(h,re)),O&&(O.textContent=u(h.name))}else W&&(W.className="hud-inspector-body",W.textContent="# "+(ae.error||o.t("effectLoadContentFailed"))),O&&(O.textContent="ERROR")}catch{W&&(W.className="hud-inspector-body",W.textContent="# "+o.t("effectsNetworkError")),O&&(O.textContent="NETWORK")}}}function A(){let h=document.getElementById("effectsInspectorReload"),S=document.getElementById("effectsInspectorEdit");h?.addEventListener("click",async()=>{if(!s.selected){f(o.t("fxSelectFirst"),!1);return}let U=s.all.find(O=>O.name===s.selected);U&&await D(U)}),S?.addEventListener("click",()=>{if(!s.selected){f(o.t("fxSelectFirst"),!1);return}document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(s.selected)}"]`)?.querySelector('[data-role="edit"]')?.click()})}new MutationObserver(()=>{document.getElementById("effectsInspector")&&!document.getElementById("effectsInspector").dataset.wired&&(document.getElementById("effectsInspector").dataset.wired="1",A())}).observe(document.body,{childList:!0,subtree:!0});function K(h){let S=U=>o.t(U);return`
      <div id="sec-effects" class="admin-ui-group admin-master-toggle admin-master-toggle--slim lg:col-span-2">
        <div class="admin-ui-group-row is-tall admin-master-toggle__row">
          <span class="lbl">${S("effectsSetting")}
            <span class="sub admin-master-toggle__state" data-on="${h}">${S(h?"effectsEnabledMsg":"effectsDisabledMsg")}</span>
          </span>
          <span class="admin-master-toggle__spacer"></span>
          <div class="relative inline-block w-12 align-middle select-none transition duration-200 ease-in flex-shrink-0">
            <input type="checkbox" name="Effects" id="toggle-Effects" role="switch" aria-checked="${h}" aria-label="${S("effectsSetting")}" class="toggle-checkbox absolute block w-7 h-7 rounded-full bg-white border-4 appearance-none cursor-pointer" ${h?"checked":""} />
            <label for="toggle-Effects" class="toggle-label block overflow-hidden h-7 rounded-full cursor-pointer" style="background:var(--color-bg-elevated)"></label>
          </div>
        </div>
      </div>`}function Q(){let h=S=>o.t(S);return`
      <div id="sec-effects-mgmt" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${h("adminRouteTitle_effects")}</h2>
          <p class="admin-ui-page-note">${h("fxPageNote")}</p>
          <div class="admin-ui-page-actions">
            <span class="admin-ui-summary"><span data-eflib-active>\u2014</span> / <span data-eflib-total>\u2014</span> ${h("fxOpenToAudience")}</span>
            <span hidden data-eflib-cats>\u2014</span><span hidden data-eflib-user>\u2014</span>
          </div>
        </div>
        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:16px">
            <div class="hud-filter-row admin-effects-toolbar" id="effectsFilterRow">
              <span class="hud-filter-chip is-active" data-effect-filter="ALL">${h("fxChipAll")} \u2014</span>
              <span class="admin-effects-toolbar__spacer" data-toolbar-spacer></span>
              <label for="effectUploadInput" class="admin-ui-action is-primary admin-effects-action admin-effects-upload-btn" title="${h("fxUploadTitle")}">${h("fxUploadBtn")}</label>
              <input type="file" id="effectUploadInput" accept=".dme" class="hidden">
              <button id="effectReloadBtn" class="admin-ui-action admin-effects-action" type="button">${h("reload")}</button>
            </div>
            <div id="effectsList" class="hud-effects-grid">
              <span class="text-xs" style="color:var(--admin-text-dim);grid-column:1 / -1">${h("loadingEffectsAdmin")}</span>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:14px;position:sticky;top:0">
            <div class="hud-inspector" id="effectsInspector">
              <div class="hud-inspector-head">
                <span id="effectsInspectorTitle" style="font-size:13px;font-weight:600;color:var(--color-text-strong)">\u2014</span>
              </div>
              <pre class="hud-inspector-body" id="effectsInspectorBody"># ${h("fxYamlIdle")}</pre>
              <div class="hud-inspector-foot">
                <button type="button" class="admin-ui-action admin-effects-inspector-action" id="effectsInspectorReload" style="flex:1" disabled>${h("uiReload")}</button>
                <button type="button" class="admin-ui-action is-primary admin-effects-inspector-action" id="effectsInspectorEdit" style="flex:1" disabled>${h("lbEdit")}</button>
              </div>
            </div>

            <div class="admin-ui-group admin-eflib-card">
              <div class="admin-eflib-label">${h("fxStackingRulesLabel")}</div>
              <ul class="admin-eflib-rules">
                <li>${h("fxStackSameType")}</li>
                <li>${h("fxStackCrossType")}</li>
                <li>${h("fxStackViewerPick")}</li>
                <li>${h("fxStackPriority")}</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>`}function se(h,S){h.checked=S,h.setAttribute("aria-checked",String(S));let U=document.querySelector("#sec-effects .admin-master-toggle__state");U&&(U.dataset.on=String(S),U.textContent=o.t(S?"effectsEnabledMsg":"effectsDisabledMsg"))}document.addEventListener("admin-undo-applied",async({detail:h})=>{let S=document.getElementById("toggle-Effects");if(!(!S||!h||h.area!=="style"))try{let U=await(await fetch("/get_settings",{credentials:"same-origin"})).json();Array.isArray(U.Effects)&&se(S,U.Effects[0]!==!1)}catch{}});function z(h){let S=document.getElementById("toggle-Effects");S&&S.addEventListener("change",async()=>{let U=S.checked,O=o.t("settingsUpdated");try{let W=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:"Effects",enabled:U})}),Z=await W.json().catch(()=>({}));if(!W.ok){se(S,!U),window.showToast(Z.error||o.t("updateFailed"),!1);return}h&&(Array.isArray(h.Effects)||(h.Effects=[!1,"","",""]),h.Effects[0]=U),se(S,U),window.showToast(O,!0)}catch(W){console.error("Effects toggle failed:",W),se(S,!U),window.showToast(o.t("updateFailed"),!1)}})}function q(h,S){if(!h)return;let U=S&&S.Effects?S.Effects[0]!==!1:!0;h.insertAdjacentHTML("beforeend",K(U)),h.insertAdjacentHTML("beforeend",Q()),z(S)}window.AdminEffects={init:y,renderPage:q}})()});var ht=Se(()=>{(function(){"use strict";var c={};window.DanmuEvents={on:function(f,o){c[f]||(c[f]=[]),c[f].push(o)},off:function(f,o){c[f]=(c[f]||[]).filter(function(b){return b!==o})},emit:function(f,o){(c[f]||[]).forEach(function(b){b(o)})}}})()});var gt=Se(()=>{(function(){"use strict";let c="sec-events",f="/admin/audit?limit=200",b=window.AdminUtils&&window.AdminUtils.escapeHtml||function(L){return String(L).replace(/[&<>"']/g,function(k){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[k]})},M={events:[],filterSev:"all",filterCat:"all",timer:0};function T(L){let k=(L.source||L.kind||"").toLowerCase(),m=(L.action||"").toLowerCase();return k.includes("plugin")||m.includes("plugin")?"plugin":k.includes("webhook")||m.includes("webhook")?"webhook":k.includes("rate")||m.includes("rate")||m.includes("limit")?"rate":k.includes("filter")||m.includes("filter")?"filter":k.includes("overlay")||m.includes("overlay")||k==="broadcast"?"overlay":k.includes("backup")||m.includes("backup")?"backup":k.includes("msg")||k==="messaging"?"msg":k.includes("ws")||k==="websocket"?"ws":"system"}let B=/(fail|error|revoke|ban|kill|denied|reject|oom)/i,x=/(warn|timeout|degraded|retry|slow|throttle|standby)/i;function j(L){let k=(L.action||L.kind||"").toLowerCase();return L.severity?L.severity:B.test(k)?"error":x.test(k)?"warn":"info"}function E(L){return window.AdminUtils.auditEventLabel(L)}function _(L){if(!L)return"\u2014";let k=new Date(L*1e3),m=y=>String(y).padStart(2,"0");return`${m(k.getHours())}:${m(k.getMinutes())}:${m(k.getSeconds())}`}function w(L){if(L.message)return L.message;let k=L.meta||{},m=[];if(k.from&&k.to)m.push(`${k.from} \u2192 ${k.to}`);else if(k.text_preview)m.push(`"${k.text_preview.slice(0,60)}"`);else if(Object.keys(k).length){let y=Object.keys(k).slice(0,3);for(let u of y)m.push(`${u}=${JSON.stringify(k[u]).slice(0,30)}`)}return m.length?window.AdminUtils.joinList(m):window.AdminUtils.auditSourceLabel(L.source)}function g(){return`
      <div id="${c}" class="admin-ev-v4 hud-page-stack lg:col-span-2" style="display:none">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("evPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("evPageNote")}</p>
        </div>

        <!-- vs audit explainer -->
        <div class="admin-ev-v4__explain">
          ${ServerI18n.t("evInfoLine",{link:`<a href="#/history/audit">${ServerI18n.t("evAuditLinkText")}</a>`})}
        </div>

        <!-- v5 Batch 12-4 (2026-05-19): added category chip row + LIVE
             pulse indicator per batch12-system.jsx SystemEventsPage. -->
        <div class="admin-ui-toolbar admin-ev-v4__filterbar">
          <div class="admin-ui-chip-group admin-ev-v4__sev-chips" role="tablist">
            <button type="button" class="admin-ui-chip admin-ev-v4__sev-chip is-active" data-ev-sev="all">${ServerI18n.t("evChipAll")} <span class="admin-ev-v4__sev-count" data-ev-cnt="all">0</span></button>
            <button type="button" class="admin-ui-chip admin-ev-v4__sev-chip" data-ev-sev="info">${ServerI18n.t("uiLevelInfo")} <span class="admin-ev-v4__sev-count" data-ev-cnt="info">0</span></button>
            <button type="button" class="admin-ui-chip admin-ev-v4__sev-chip" data-severity="warn" data-ev-sev="warn">${ServerI18n.t("uiLevelWarn")} <span class="admin-ev-v4__sev-count" data-ev-cnt="warn">0</span></button>
            <button type="button" class="admin-ui-chip admin-ev-v4__sev-chip" data-severity="danger" data-ev-sev="error">${ServerI18n.t("uiLevelError")} <span class="admin-ev-v4__sev-count" data-ev-cnt="error">0</span></button>
          </div>
          <div class="admin-ui-chip-group admin-ev-v4__cat-chips" role="tablist" aria-label="${ServerI18n.t("evCatFilterAria")}">
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip is-active" data-ev-cat="all">${ServerI18n.t("evChipAll")}</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="ws">${ServerI18n.t("evCat_ws")}</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="msg">${ServerI18n.t("evCat_msg")}</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="plugin">${ServerI18n.t("evCat_plugin")}</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="webhook">${ServerI18n.t("evCat_webhook")}</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="rate">${ServerI18n.t("evCat_rate")}</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="system">${ServerI18n.t("evCat_system")}</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="filter">${ServerI18n.t("evCat_filter")}</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="overlay">${ServerI18n.t("evCat_overlay")}</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="backup">${ServerI18n.t("evCat_backup")}</button>
          </div>
          <span class="admin-ui-spacer admin-ev-v4__spacer"></span>
          <span class="admin-ui-dot is-success admin-ev-v4__live-dot"></span>
          <span class="admin-ui-summary admin-ev-v4__live-label">${ServerI18n.t("uiLive")}</span>
          <span class="admin-ui-summary admin-ev-v4__count" data-ev-total>0</span>
          <button type="button" class="admin-ui-action admin-ev-v4__refresh" data-ev-action="refresh">${ServerI18n.t("evRefreshBtn")}</button>
        </div>

        <!-- Events table -->
        <div class="admin-ev-v4__card">
          <div class="admin-ev-v4__row admin-ev-v4__row--head">
            <span>${ServerI18n.t("uiColTime")}</span>
            <span>${ServerI18n.t("uiColSeverity")}</span>
            <span>${ServerI18n.t("ulType")}</span>
            <span>${ServerI18n.t("uiColActor")}</span>
            <span>${ServerI18n.t("uiColMessage")}</span>
            <span></span>
          </div>
          <div class="admin-ev-v4__rows" data-ev-rows>
            <div class="admin-ev-v4__empty">${ServerI18n.t("evLoading")}</div>
          </div>
        </div>
      </div>`}function R(){let L=document.querySelector("[data-ev-rows]");if(!L)return;let k=M.events,m=k.filter(s=>!(M.filterSev!=="all"&&j(s)!==M.filterSev||M.filterCat!=="all"&&T(s)!==M.filterCat));m.length===0?(L.innerHTML="",window.AdminEmpty?L.appendChild(window.AdminEmpty.render("events")):L.innerHTML='<div class="admin-ev-v4__empty">'+ServerI18n.t("evNoEvents")+"</div>"):L.innerHTML=m.map(s=>{let a=j(s);return`
          <div class="admin-ev-v4__row" data-sev="${a}">
            <span class="admin-ev-v4__cell admin-ev-v4__time">${b(_(s.ts))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__sev">
              <span class="admin-ev-v4__sev-dot" data-sev="${a}"></span>
            </span>
            <span class="admin-ev-v4__cell admin-ev-v4__type" data-sev="${a}">${b(E(s))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__actor">${b(s.actor||"system")}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__msg">${b(w(s))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__link"></span>
          </div>`}).join("");let y={all:k.length,info:0,warn:0,error:0};for(let s of k)y[j(s)]+=1;Object.keys(y).forEach(s=>{let a=document.querySelector(`[data-ev-cnt="${s}"]`);a&&(a.textContent=String(y[s]))});let u=document.querySelector("[data-ev-total]");u&&(u.textContent=`${m.length} / ${k.length}`)}async function I(){try{let L=await fetch(f,{credentials:"same-origin"});if(!L.ok)return;let k=await L.json();M.events=Array.isArray(k.events)?k.events:[],R()}catch{}}function C(){let L=document.getElementById(c);L&&L.addEventListener("click",k=>{let m=k.target.closest("[data-ev-sev]");if(m){L.querySelectorAll("[data-ev-sev]").forEach(s=>s.classList.toggle("is-active",s===m)),M.filterSev=m.dataset.evSev,R();return}let y=k.target.closest("[data-ev-cat]");if(y){L.querySelectorAll("[data-ev-cat]").forEach(s=>s.classList.toggle("is-active",s===y)),M.filterCat=y.dataset.evCat,R();return}let u=k.target.closest("[data-ev-action]");u&&u.dataset.evAction==="refresh"&&I()})}function $(){let L=document.querySelector(".admin-dash-grid"),k=document.getElementById(c);if(!k)return;let y=(L?.dataset.activeLeaf||(location.hash||"").replace("#/","")||"")==="events";k.style.display=y?"":"none",y?(I(),M.timer||(M.timer=setInterval(()=>document.hidden?void 0:I(),15e3))):M.timer&&(clearInterval(M.timer),M.timer=0)}function P(){let L=document.getElementById("settings-grid");!L||document.getElementById(c)||(L.insertAdjacentHTML("beforeend",g()),C(),$())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&P(),$()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",$),document.addEventListener("admin-panel-rendered",()=>{P(),$()}),P()})})()});var wt=Se(()=>{(function(){"use strict";let c="sec-modqueue",f="/admin/modqueue/list",M=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},T=new Set,B={pending:[],approved:[],rejected:[],stats:{throughput:0,avg_review_sec:0,auto_reject_pct:0},timer:0,countdownTimer:0,lastUpdated:null,readFailed:!1,autoRejectSec:30},x={high:"var(--color-danger, #ff4d4f)",medium:"var(--color-warning, #fbbf24)",low:"var(--color-text-muted, #94a3b8)"},j={high:"modqueueSevHigh",medium:"modqueueSevMedium",low:"modqueueSevLow"};function E(a){let t=0,n=String(a||"");for(let d=0;d<n.length;d++)t=t*31+n.charCodeAt(d)&65535;return t%360}function _(a){let t=a.created_at_ms??a.created_at*1e3;if(!Number.isFinite(t))return null;let n=(Date.now()-t)/1e3,d=Math.max(0,B.autoRejectSec-n);return Math.ceil(d)}function w(a,t){let n=(a.severity||"low").toLowerCase(),d=x[n]||x.low,l=E(a.fp),p=String(a.fp||"\u2014").slice(0,8),e=a.nick||a.nickname||ServerI18n.t("audienceAnonymous"),i=(e||"?").slice(0,2).toUpperCase(),r=t==="pending"?_(a):null,v=t==="pending"?`
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${M(a.id||"")}">${M(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${M(a.id||"")}">${M(ServerI18n.t("modqueueRejectBtn"))}</button>

      </div>`:"",D=t==="approved"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${M(window.AdminUtils.joinList([ServerI18n.t("modqueueStampApproved"),a.resolved_by||"admin",a.resolved_ago]))}
        </div>`:t==="rejected"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${a.auto_rejected?M(window.AdminUtils.joinList([ServerI18n.t("modqueueStampAutoRejected"),ServerI18n.t("modqueueAutoRejectTimeout",{n:B.autoRejectSec})])):M(window.AdminUtils.joinList([ServerI18n.t("modqueueStampRejected"),a.resolved_by||"admin",a.resolved_ago]))}
        </div>`:"",A=t==="pending"&&r!=null?`
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span><span data-mq-seconds>${r}s</span>
      </span>`:"";return`
      <div class="admin-mq-card" data-mq-id="${M(a.id||"")}" data-mq-sev="${M(n)}" style="--mq-sev:${d}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${l})">${M(i)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${M(e)}</div>
            ${a.fp?`<div class="admin-mq-card__fp">fp:${M(p)}</div>`:""}
          </div>
          <div class="admin-mq-card__time">${M(a.time||"")}</div>
        </div>
        <div class="admin-mq-card__body">${M(a.content||a.text||"")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${d}">${M(ServerI18n.t(j[n]||j.low))}</span>
          <span class="admin-mq-card__rule">${M(ServerI18n.t("modqueueRuleLabel"))}: ${M(a.rule||a.matched_rule||"?")}</span>
          ${A}
        </div>
        ${v}
        ${D}
      </div>`}function g(a,t,n){if(!a)return;let d=JSON.stringify([document.documentElement.lang,B.autoRejectSec,t]);a._snapshot!==d&&(a._snapshot=d,a.innerHTML=t.map(l=>w(l,n)).join(""))}function R(){let a=document.querySelector("[data-mq-col-pending]");a&&B.pending.forEach((t,n)=>{let d=a.children[n]?.querySelector("[data-mq-seconds]");if(d){let l=_(t)+"s";d.textContent!==l&&(d.textContent=l)}})}function I(){let a=document.getElementById(c);if(!a)return;a.querySelectorAll("[data-mq-bulk]").forEach(n=>{n.disabled=!0}),a.querySelector(".admin-mq__body").hidden=!0;let t=a.querySelector("[data-mq-empty]");t&&window.AdminEmpty&&(t.hidden||!t.childElementCount)&&(t.hidden=!1,t.innerHTML="",t.appendChild(window.AdminEmpty.renderCustom({icon:"\u2713",title:ServerI18n.t("modqueueEmptyTitle"),desc:ServerI18n.t("modqueueEmptyDesc"),accent:"var(--color-ink-success)",actionLabel:ServerI18n.t("modqueueEmptyAction"),action:function(){location.hash="#/live"},extra:'<a href="#/history/audit" style="color: var(--color-ink-accent); text-decoration:underline">'+ServerI18n.t("modqueueEmptyAuditLink")+"</a>"})))}function C(){let a=document.getElementById(c);if(!a)return;let t=B.pending.length+B.approved.length+B.rejected.length,n=a.querySelector("[data-mq-status]"),d=B.readFailed?B.lastUpdated?ServerI18n.t("mqReadStale",{time:B.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.())}):ServerI18n.t("mqReadFailed"):ServerI18n.t(B.lastUpdated?"mqQueueHealthy":"loading");if(n.textContent!==d&&(n.textContent=d),n.classList.toggle("is-stale",B.readFailed),t===0&&(B.readFailed||!B.lastUpdated)){B.lastUpdated||a.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(i=>{i.textContent!=="\u2014"&&(i.textContent="\u2014")}),a.querySelector("[data-mq-empty]").hidden=!0,a.querySelector(".admin-mq__body").hidden=!0,a.querySelectorAll("[data-mq-bulk]").forEach(i=>{i.disabled=!0});return}a.querySelector(".admin-mq__body").hidden=!1;let l=a.querySelector("[data-mq-empty]");l&&t&&(l.hidden=!0),g(a.querySelector("[data-mq-col-pending]"),B.pending,"pending"),g(a.querySelector("[data-mq-col-approved]"),B.approved,"approved"),g(a.querySelector("[data-mq-col-rejected]"),B.rejected,"rejected");let p=(i,r)=>{a.querySelectorAll(i).forEach(v=>{v.textContent=String(r)})};p("[data-mq-cnt-pending]",B.pending.length),p("[data-mq-cnt-approved]",B.approved.length),p("[data-mq-cnt-rejected]",B.rejected.length);let e=B.readFailed||B.pending.length===0;p("[data-mq-autoreject]",B.autoRejectSec+"s"),a.querySelectorAll("[data-mq-action]").forEach(i=>{i.disabled=B.readFailed||T.has(i.dataset.mqId)}),a.querySelectorAll("[data-mq-bulk]").forEach(i=>{i.disabled=e}),p("[data-mq-throughput]",B.stats.throughput.toFixed?B.stats.throughput.toFixed(1):B.stats.throughput),p("[data-mq-avg-review]",B.stats.avg_review_sec.toFixed?B.stats.avg_review_sec.toFixed(1):B.stats.avg_review_sec),p("[data-mq-auto-rate]",Math.round(B.stats.auto_reject_pct||0)+"%"),t===0&&I()}let $=0,P=0;async function L(){let a=++$;try{let t=await fetch(f,{credentials:"same-origin"});if(!t.ok)throw new Error("HTTP "+t.status);let n=await t.json();if(![n.pending,n.approved,n.rejected].every(Array.isArray))throw new Error("Invalid queue");if(a<P)return;B.version=n.control_version,B.pending=n.pending,B.approved=n.approved,B.rejected=n.rejected,B.lastUpdated=new Date,B.readFailed=!1,Object.assign(B.stats,n.stats),typeof n.auto_reject_sec=="number"&&(B.autoRejectSec=n.auto_reject_sec)}catch{if(a<P)return;B.readFailed=!0}P=a,!B.readFailed&&B.timer&&window.AdminLiveFeed?.updatePending?.(B.pending.length),C()}async function k(a,t,n){if(window.csrfFetch)try{let d=await window.csrfFetch("/admin/modqueue/"+t,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:a,...n||{}})});if(d.ok){let l=(n?.action||t)==="approve",p=t==="bulk"?ServerI18n.t(l?"mqBulkApproved":"mqBulkRejected",{n:(await d.json()).applied}):ServerI18n.t(l?"modqueueToastApproved":"modqueueToastRejected");return window.showToast?.(p,!0),L()}else{if(d.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),L();let l=await d.json().catch(()=>({}));window.showToast&&window.showToast(ServerI18n.t("modqueueToastActionFailed",{msg:l.error||""}),!1)}}catch{window.showToast&&window.showToast(ServerI18n.t("modqueueToastNetworkError"),!1)}}function m(){return`
      <div id="${c}" class="admin-mq hud-page-stack lg:col-span-2" data-tpl="B" style="display:none">
        <!-- Toolbar: stats chips + bulk + auto-reject config -->
        <div class="admin-mq__toolbar">
          <span class="admin-mq__chip admin-mq__chip--pending">
            <span class="admin-mq__dot admin-mq__dot--amber"></span>
            ${M(ServerI18n.t("mqStatePending"))} <span data-mq-cnt-pending>0</span>
          </span>
          <span class="admin-mq__counter admin-mq__counter--ok">
            <span data-mq-cnt-approved>0</span> ${M(ServerI18n.t("mqStateApproved"))}
          </span>
          <span class="admin-mq__counter admin-mq__counter--rej">
            <span data-mq-cnt-rejected>0</span> ${M(ServerI18n.t("mqStateRejected"))}
          </span>
          <span class="admin-mq__spacer"></span>
          <button type="button" class="admin-mq__bulk admin-mq__bulk--ok" data-mq-bulk="approve-low">${M(ServerI18n.t("modqueueBulkApproveConfirm"))}</button>
          <button type="button" class="admin-mq__bulk admin-mq__bulk--rej" data-mq-bulk="reject-high">${M(ServerI18n.t("modqueueBulkRejectConfirm"))}</button>
          <div class="admin-mq__autoreject">
            <span class="admin-mq__autoreject-label">${ServerI18n.t("mqStateAutoReject")}</span>
            <span class="admin-mq__autoreject-val" data-mq-autoreject>30s</span>
          </div>
        </div>

        <!-- Swimlane body -->
        <div class="admin-mq__body">
          <div class="admin-mq__col">
            <div class="admin-mq__col-head admin-mq__col-head--pending">
              <span class="admin-mq__col-dot" style="background:var(--color-warning, #fbbf24)"></span>
              <span class="admin-mq__col-title">${ServerI18n.t("mqStatePending")}</span>
              <span class="admin-mq__col-count" data-mq-cnt-pending>0</span>

            </div>
            <div class="admin-mq__col-cards" data-mq-col-pending></div>
          </div>
          <div class="admin-mq__col">
            <div class="admin-mq__col-head admin-mq__col-head--approved">
              <span class="admin-mq__col-dot" style="background:var(--color-success, #86efac)"></span>
              <span class="admin-mq__col-title">${ServerI18n.t("mqStateApproved")}</span>
              <span class="admin-mq__col-count" data-mq-cnt-approved>0</span>
            </div>
            <div class="admin-mq__col-cards" data-mq-col-approved></div>
          </div>
          <div class="admin-mq__col">
            <div class="admin-mq__col-head admin-mq__col-head--rejected">
              <span class="admin-mq__col-dot" style="background:var(--color-danger, #ff4d4f)"></span>
              <span class="admin-mq__col-title">${ServerI18n.t("mqStateRejected")}</span>
              <span class="admin-mq__col-count" data-mq-cnt-rejected>0</span>
            </div>
            <div class="admin-mq__col-cards" data-mq-col-rejected></div>
          </div>
        </div>

        <!-- Empty state mount (toggled when total === 0) -->
        <div class="admin-mq__empty" data-mq-empty hidden></div>

        <!-- Footer: throughput stats -->
        <div class="admin-mq__footer">
          <span>${ServerI18n.t("mqStatThroughput")} <span data-mq-throughput>0</span> ${ServerI18n.t("mqPerMinute")}</span>
          <span>${ServerI18n.t("mqStatAvgReview")} <span data-mq-avg-review>0</span>s</span>
          <span>${ServerI18n.t("mqStatAutoRejectRate")} <span data-mq-auto-rate>0%</span></span>
          <span class="admin-mq__spacer"></span>
          <span class="admin-mq__health" role="status" data-mq-status></span>
        </div>
      </div>`}function y(){let a=document.getElementById(c);a&&a.addEventListener("click",async t=>{let n=t.target.closest("[data-mq-action]");if(n){let l=n.dataset.mqId,p=n.dataset.mqAction;if(B.readFailed||T.has(l))return;T.add(l),n.parentNode.querySelectorAll("button").forEach(e=>{e.disabled=!0});try{await k(l,p)}finally{T.delete(l),a.querySelectorAll("[data-mq-action]").forEach(e=>{e.dataset.mqId===l&&(e.disabled=B.readFailed)})}return}let d=t.target.closest("[data-mq-bulk]");if(d){let l=B.version??null,p=d.dataset.mqBulk,e=p==="approve-low";if(!await window.HudConfirm?.open({icon:e?"\u2713":"\u2298",title:e?ServerI18n.t("modqueueBulkApproveTitle"):ServerI18n.t("modqueueBulkRejectTitle"),subtitle:ServerI18n.t("cfmSubBulkModeration"),severity:e?"warn":"danger",body:e?ServerI18n.t("modqueueBulkApproveBody"):ServerI18n.t("modqueueBulkRejectBody"),confirmLabel:e?ServerI18n.t("modqueueBulkApproveConfirm"):ServerI18n.t("modqueueBulkRejectConfirm")})||B.readFailed)return;let r=p.startsWith("approve")?"approve":"reject",v=p.endsWith("low")?"low":"high";k(null,"bulk",{action:r,severity:v,expected_version:l})}})}function u(){let a=document.querySelector(".admin-dash-grid"),t=document.getElementById(c);if(!t)return;let n=(location.hash||"").replace("#/","").split("/"),d=a?.dataset.activeRoute||n[0]||"",l=a?.dataset.activeLeaf||n[1]||"",p=d==="modqueue"||d==="moderation"&&(l==="queue"||l===""||l==="moderation");t.style.display=p?"":"none",p&&!document.hidden?(B.timer||(L(),B.timer=setInterval(()=>document.hidden?void 0:L(),4e3)),B.countdownTimer||(B.countdownTimer=setInterval(R,1e3))):(B.timer&&(clearInterval(B.timer),B.timer=0),B.countdownTimer&&(clearInterval(B.countdownTimer),B.countdownTimer=0))}function s(){let a=document.getElementById("moderation-grid")||document.getElementById("settings-grid");!a||document.getElementById(c)||(a.insertAdjacentHTML("beforeend",m()),y(),C(),u())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){(document.getElementById("moderation-grid")||document.getElementById("settings-grid"))&&!document.getElementById(c)&&s(),u()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",u),document.addEventListener("visibilitychange",u),document.addEventListener("admin-panel-rendered",()=>{s(),u()}),s()})})()});var yt=Se(()=>{(function(){"use strict";let c="sec-modbans-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(C){return String(C).replace(/[&<>"']/g,function($){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[$]})},o=[{label:"1h",val:3600},{label:"6h",val:21600},{label:"24h",val:86400,defaultPick:!0},{label:"7d",val:604800},{labelKey:"modbansPermanent",val:0,permanent:!0}],b={fingerprint:"\u25C9",ip:"\u2299",nick:"@"},M={fingerprint:"FP",ip:"IP",nick:"NICK"};async function T(){try{let C=await fetch("/admin/mod/bans/list",{credentials:"same-origin"});if(!C.ok)return;let $=await C.json();j(Array.isArray($.bans)?$.bans:[])}catch{}}function B(C){if(!C||C<=0)return"\u2014";let $=Math.floor(C/86400),P=Math.floor(C%86400/3600),L=Math.floor(C%3600/60);return $>0?`${$}d ${P}h`:P>0?`${P}h ${L}m`:`${L}m`}function x(C){let $=C.target_kind;return $==="fingerprint"?`fp:${(C.target||"").slice(0,8)}`:$==="nick"?`@${C.target}`:C.target||"\u2014"}function j(C){let $=document.querySelector("[data-modbans-list]");if(!$)return;let P=document.querySelector("[data-modbans-count]");if(P&&(P.textContent=String(C.length)),C.length===0){$.innerHTML="";let L=window.AdminEmpty.render("blacklist");L.dataset.emptyKind="modbans",$.appendChild(L);return}$.innerHTML=C.map(function(L){let k=L.status==="expired",m=L.status==="permanent",y="admin-modbans-chip is-"+L.status,u=m?ServerI18n.t("modbansPermanent"):k?ServerI18n.t("modbansExpiredAuto"):ServerI18n.t("modbansRemaining",{time:B(L.remaining_s)}),s=encodeURIComponent(L.target_kind)+"|"+encodeURIComponent(L.target);return`
        <div class="admin-modbans-row ${k?"is-expired":""}">
          <span class="admin-modbans-target">${f(x(L))}</span>
          <span class="admin-modbans-kind">${f(M[L.target_kind]||L.target_kind)}</span>
          <span class="admin-modbans-reason">${f(L.reason||"\u2014")}</span>
          <span class="${y}">
            ${L.status==="active"?'<span class="admin-modbans-chip-pulse"></span>':""}
            ${f(u)}
          </span>
          <button type="button" class="admin-modbans-unban" data-modbans-unban="${s}"
            ${k?"disabled":""}
            title="${k?ServerI18n.t("modbansAutoUnbanned"):ServerI18n.t("modbansUnbanTitle")}">
            ${k?"\u2014":ServerI18n.t("modbansUnban")}
          </button>
        </div>`}).join("")}function E(C){let $=C||{},P=$.kind||"ban",L=window.HudConfirm,k=!$.target,m=$.target_kind||"fingerprint",y=$.target||"";return new Promise(function(u){if(!L){u(!1);return}let s=86400,a=!1,t=12,n="hour",d=document.createElement("div");d.className="admin-modbans-modal-body",d.innerHTML=`
        <div class="admin-modbans-modal-target">
          <span class="admin-modbans-modal-target-icon" data-modbans-target-icon>${f(b[m]||"?")}</span>
          <div>
            <div class="admin-ui-monolabel" data-modbans-target-label>${f(M[m]||"?")} ${f((P||"ban").toUpperCase())}</div>
            <div class="admin-modbans-modal-target-val" data-modbans-target-val>${f(y?x({target_kind:m,target:y}):"\u2014")}</div>
          </div>
        </div>
        ${k?`
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansTargetLabel")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-kinds>
            ${["fingerprint","ip","nick"].map(function(O){return`<button type="button" class="admin-modbans-modal-preset${O===m?" is-active":""}"
                data-modbans-target-kind="${O}">${f(b[O])} ${f(M[O])}</button>`}).join("")}
          </div>
          <input type="text" class="admin-modbans-modal-target-input" data-modbans-target
            placeholder="${ServerI18n.t("modbansTargetPlaceholder")}" maxlength="120" autocomplete="off" />
        </div>`:""}
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("mlBanDuration")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-presets>
            ${o.map(function(O){return`<button type="button" class="${"admin-modbans-modal-preset"+(O.defaultPick?" is-active":"")+(O.permanent?" is-permanent":"")}" data-modbans-duration="${O.val}">${O.labelKey?ServerI18n.t(O.labelKey):O.label}</button>`}).join("")}
            <button type="button" class="admin-modbans-modal-preset is-custom" data-modbans-custom>${ServerI18n.t("modbansCustom")}</button>
          </div>
          <!-- Custom duration input row \u2014 brief 0518-v2 #2 decision B.
               Hidden until \u81EA\u8A02 chip is selected. -->
          <div class="admin-modbans-modal-custom-row" data-modbans-custom-row hidden>
            <span class="admin-modbans-modal-custom-label">${ServerI18n.t("modbansCustom")}</span>
            <input type="number" min="1" max="999" class="admin-modbans-modal-custom-input"
              data-modbans-custom-input value="12" />
            <div class="admin-modbans-modal-custom-units" data-modbans-custom-units>
              <button type="button" class="admin-modbans-modal-custom-unit is-active" data-modbans-custom-unit="hour">${ServerI18n.t("modbansHour")}</button>
              <button type="button" class="admin-modbans-modal-custom-unit" data-modbans-custom-unit="day">${ServerI18n.t("modbansDay")}</button>
            </div>
            <span class="admin-modbans-modal-custom-spacer"></span>
            <span class="admin-modbans-modal-custom-seconds" data-modbans-custom-seconds>= 43,200s</span>
          </div>
          <div class="admin-modbans-modal-when" data-modbans-when></div>
        </div>
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansReasonLabel")}</div>
          <input type="text" class="admin-modbans-modal-reason" data-modbans-reason
            placeholder="${ServerI18n.t("modbansReasonPlaceholder")}" maxlength="200" />
        </div>
        <div class="admin-modbans-modal-hint">${ServerI18n.t("modbansHint")}</div>`;let l=d.querySelector("[data-modbans-custom-row]"),p=d.querySelector("[data-modbans-custom-input]"),e=d.querySelector("[data-modbans-custom-seconds]"),i=d.querySelector("[data-modbans-when]"),r=d.querySelector("[data-modbans-custom]"),v=d.querySelector("[data-modbans-target]"),D=d.querySelector("[data-modbans-target-icon]"),A=d.querySelector("[data-modbans-target-label]"),N=d.querySelector("[data-modbans-target-val]"),K=function(){D.textContent=b[m]||"?",A.textContent=`${M[m]||"?"} ${(P||"ban").toUpperCase()}`,N.textContent=y?x({target_kind:m,target:y}):"\u2014"},Q=function(){return Math.max(1,parseInt(p.value,10)||1)*(n==="day"?86400:3600)},se=function(){if(s===0){i.textContent=ServerI18n.t("modbansWhenPermanent"),i.classList.remove("is-custom");return}let O=new Date(Date.now()+s*1e3),W=ae=>String(ae).padStart(2,"0"),Z=`${O.getFullYear()}-${W(O.getMonth()+1)}-${W(O.getDate())} ${W(O.getHours())}:${W(O.getMinutes())}`;a?(i.textContent=ServerI18n.t("modbansWhenCustom",{n:t,unit:ServerI18n.t(n==="day"?"modbansDay":"modbansHour"),stamp:Z}),i.classList.add("is-custom")):(i.textContent=ServerI18n.t("modbansWhenPreset",{dur:B(s),stamp:Z}),i.classList.remove("is-custom"))},z=function(){let O=Q();e.textContent=`= ${O.toLocaleString()}s`,a&&(t=Math.max(1,parseInt(p.value,10)||1),s=O,se())},q=d.querySelector("[data-modbans-presets]"),h=function(){a=!0,l.hidden=!1,q.querySelectorAll(".admin-modbans-modal-preset").forEach(function(O){O.classList.toggle("is-active",O===r)}),z()},S=function(O){a=!1,l.hidden=!0,q.querySelectorAll(".admin-modbans-modal-preset").forEach(function(W){W.classList.toggle("is-active",W===O)})};K(),se(),z(),d.addEventListener("click",function(O){let W=O.target.closest("[data-modbans-target-kind]");if(W){m=W.dataset.modbansTargetKind,W.parentElement.querySelectorAll("[data-modbans-target-kind]").forEach(function(re){re.classList.toggle("is-active",re===W)}),K();return}if(O.target.closest("[data-modbans-custom]")){h();return}let Z=O.target.closest("[data-modbans-custom-unit]");if(Z){n=Z.dataset.modbansCustomUnit||"hour",d.querySelectorAll("[data-modbans-custom-unit]").forEach(function(re){re.classList.toggle("is-active",re===Z)}),z();return}let ae=O.target.closest("[data-modbans-duration]");ae&&(s=parseInt(ae.dataset.modbansDuration,10)||0,S(ae),se())}),p.addEventListener("input",z),v&&v.addEventListener("input",function(){y=v.value.trim(),K()});let U=d.querySelector("[data-modbans-reason]");L.open({icon:"\u2298",title:ServerI18n.t("modbansModalTitle"),subtitle:ServerI18n.t("cfmSubBanTimed"),severity:"danger",confirmLabel:ServerI18n.t("modbansConfirmBan"),cancelLabel:ServerI18n.t("cancel"),body:d,width:480}).then(function(O){if(!O){u(!1);return}if(!y){window.showToast&&window.showToast(ServerI18n.t("modbansToastNeedTarget"),!1),u(!1);return}s===0?L.open({icon:"\u26A0",title:ServerI18n.t("modbansConfirmPermTitle"),subtitle:ServerI18n.t("cfmSubBanPermanent"),severity:"warn",confirmLabel:ServerI18n.t("modbansConfirmPermLabel"),cancelLabel:ServerI18n.t("modbansBack"),body:ServerI18n.t("modbansConfirmPermBody",{target:`<b>${f(x({target_kind:m,target:y}))}</b>`})}).then(function(W){if(!W){u(!1);return}_(m,y,s,U.value.trim(),P).then(u)}):_(m,y,s,U.value.trim(),P).then(u)})})}async function _(C,$,P,L,k){try{let m=await(window.csrfFetch||fetch)("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:C,target:$,duration_s:P,reason:L||"",kind:k||"ban"})});if(!m.ok)throw new Error(`HTTP ${m.status}`);return window.showToast&&window.showToast(P===0?ServerI18n.t("modbansToastPermBanned"):ServerI18n.t("modbansToastBanned",{dur:B(P)}),!0),T(),!0}catch(m){return window.showToast&&window.showToast(ServerI18n.t("modbansToastBanFailed",{msg:m.message||ServerI18n.t("modbansUnknownError")}),!1),!1}}async function w(C){let $=(C||"").split("|");if($.length!==2)return;let P=decodeURIComponent($[0]),L=decodeURIComponent($[1]);try{let k=await(window.csrfFetch||fetch)("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:P,target:L})});if(!k.ok)throw new Error(`HTTP ${k.status}`);window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanned"),!0),T()}catch(k){window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanFailed",{msg:k.message||ServerI18n.t("modbansUnknownError")}),!1)}}function g(){return`
      <div id="${c}" style="display:none" class="admin-modbans-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("modbansPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("modbansPageNote")}</p>
        </div>
        <div class="admin-ui-toolbar">
          <span class="admin-ui-monolabel">${ServerI18n.t("modbansCountLabel",{n:"<span data-modbans-count>0</span>"})}</span>
          <span class="admin-ui-spacer"></span>
          <button type="button" class="admin-ui-action is-primary" data-modbans-add>${ServerI18n.t("modbansAdd")}</button>
        </div>
        <div class="admin-ui-card admin-modbans-card">
          <div class="admin-modbans-header">
            <span class="admin-ui-monolabel">${ServerI18n.t("mlTarget")}</span>
            <span class="admin-ui-monolabel">${ServerI18n.t("mlKind")}</span>
            <span class="admin-ui-monolabel">${ServerI18n.t("mlReason")}</span>
            <span class="admin-ui-monolabel">${ServerI18n.t("mlStatus")}</span>
            <span></span>
          </div>
          <div class="admin-modbans-list" data-modbans-list>
            <!-- skeleton injected by _bind() on first paint; see polestar
                 polish pass (2026-05-18) \u2014 replaces the "\u8F09\u5165\u4E2D\u2026" flash
                 with a structural preview matching the row layout. -->
          </div>
        </div>
      </div>`}function R(){let C=document.getElementById(c);if(!C||C.dataset.modbansBound==="1")return;C.dataset.modbansBound="1",C.addEventListener("click",function(P){if(P.target.closest("[data-modbans-add]")){E({kind:"ban"});return}let L=P.target.closest("[data-modbans-unban]");L&&!L.disabled&&w(L.dataset.modbansUnban)});let $=C.querySelector("[data-modbans-list]");$&&window.AdminSkeletons&&!$.children.length&&$.appendChild(window.AdminSkeletons.listRows({rows:4}))}function I(){let C=document.getElementById("settings-grid");!C||document.getElementById(c)||(C.insertAdjacentHTML("beforeend",g()),R())}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",I),I(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:T}))}),window.ModBans={openPicker:E,refreshList:T,formatTarget:x,formatRemaining:B}})()});var bt=Se(()=>{(function(){"use strict";let c="admin-mobile-nav-root",f=[{id:"live",route:"live",icon:"\u25B6",labelKey:"adminNavLive"},{id:"moderation",route:"moderation",icon:"\u2298",labelKey:"adminNavModeration",badgeKey:"pending"},{id:"polls",route:"polls",icon:"\u22B7",labelKey:"adminNavPolls"},{id:"assets",route:"assets",icon:"\u229E",labelKey:"adminNavAssets"},{id:"more",route:null,icon:"\u22EF",labelKey:"mnavMore"}],o=[{route:"overlay",icon:"\u25A3",labelKey:"adminNavOverlay",descKey:"mnavDescOverlay"},{route:"viewer",icon:"\u25D0",labelKey:"adminNavViewer",descKey:"mnavDescViewer"},{route:"effects",icon:"\u2726",labelKey:"adminNavEffects",descKey:"mnavDescEffects"},{route:"widgets",icon:"\u25A5",labelKey:"adminNavWidgets"},{route:"history",icon:"\u25F7",labelKey:"adminNavHistory",descKey:"mnavDescHistory"},{route:"system",icon:"\u25EB",labelKey:"adminNavSystem",descKey:"mnavDescSystem"}],b=!1;function M(){return`
      <nav id="${c}" class="admin-mobile-nav" data-overflow="closed" aria-label="Mobile navigation">
        <div class="admin-mobile-nav__backdrop" data-mn-backdrop hidden></div>
        <div class="admin-mobile-nav__overflow" data-mn-overflow id="admin-mobile-more-menu" hidden>
          ${o.map(w=>`
            <button type="button" class="admin-mobile-nav__o-row" data-mn-route="${w.route}">
              <span class="admin-mobile-nav__o-icon">${w.icon}</span>
              <span class="admin-mobile-nav__o-txt">
                <span class="admin-mobile-nav__o-label" data-i18n="${w.labelKey}">${ServerI18n.t(w.labelKey)}</span>
                <span class="admin-mobile-nav__o-desc" ${w.descKey?`data-i18n="${w.descKey}"`:""}>${w.descKey?ServerI18n.t(w.descKey):""}</span>
              </span>
              <span class="admin-mobile-nav__o-chev">\u203A</span>
            </button>`).join("")}
          <!-- 2026-08-19\uFF1A\u767B\u51FA\u4F9D\u8A2D\u8A08\u7A3F 03 \u79FB\u5230\u5074\u6B04\u5DE6\u4E0B\u5E33\u865F\u5217\uFF0C\u4F46\u624B\u6A5F\u7684\u5074\u6B04
               \u6574\u500B display:none\uFF08\u6539\u7528\u5E95\u90E8\u5C0E\u89BD\uFF09\uFF0C\u767B\u51FA\u56E0\u6B64\u8B8A\u6210\u6478\u4E0D\u5230\u3002
               \u6536\u5728\u300C\u66F4\u591A\u300D\u62BD\u5C5C\u6700\u5E95\u2014\u2014\u4F4E\u983B\u52D5\u4F5C\u672C\u4F86\u5C31\u8A72\u5728\u9019\u4E00\u5C64\u3002 -->
          <button type="button" class="admin-mobile-nav__o-row admin-mobile-nav__o-logout" data-mn-logout>
            <span class="admin-mobile-nav__o-icon">\u23FB</span>
            <span class="admin-mobile-nav__o-txt">
              <span class="admin-mobile-nav__o-label" data-i18n="logout">${ServerI18n.t("logout")}</span>
            </span>
          </button>
        </div>
        <div class="admin-mobile-nav__bar">
          ${f.map(w=>`
            <button type="button" class="admin-mobile-nav__tab" data-mn-tab="${w.id}" data-mn-route="${w.route||""}" ${w.id==="more"?'aria-expanded="false" aria-controls="admin-mobile-more-menu"':'aria-current="false"'}>
              <span class="admin-mobile-nav__icon">${w.icon}</span>
              <span class="admin-mobile-nav__label" ${w.labelKey?`data-i18n="${w.labelKey}"`:""}>${w.labelKey?ServerI18n.t(w.labelKey):w.label}</span>
              ${w.badgeKey?`<span class="admin-mobile-nav__badge" data-mn-badge="${w.badgeKey}" hidden>0</span>`:""}
              <span class="admin-mobile-nav__active-line"></span>
            </button>`).join("")}
        </div>
      </nav>`}function T(){let w=(location.hash||"").replace(/^#\//,"").split(/[/?]/)[0]||"";return f.some(g=>g.id===w)?w:o.some(g=>g.route===w)?"more":""}function B(){let w=document.getElementById(c);if(!w)return;let g=T();w.querySelectorAll("[data-mn-tab]").forEach(R=>{R.classList.toggle("is-active",R.dataset.mnTab===g),R.dataset.mnTab!=="more"&&R.setAttribute("aria-current",R.dataset.mnTab===g?"page":"false")})}function x(w){let g=document.getElementById(c);if(!g)return;b=w,g.dataset.overflow=w?"open":"closed",g.querySelector("[data-mn-overflow]").hidden=!w,g.querySelector("[data-mn-backdrop]").hidden=!w;let R=g.querySelector("[data-mn-tab='more']");R?.classList.toggle("is-active",w),R?.setAttribute("aria-expanded",w?"true":"false")}function j(w){if(w.target.closest("[data-mn-backdrop]")){x(!1);return}if(w.target.closest("[data-mn-logout]")){x(!1);let I=document.getElementById("logoutButton");I&&I.click();return}let g=w.target.closest("[data-mn-tab]");if(g){if(g.dataset.mnTab==="more"){x(!b);return}if(x(!1),g.dataset.mnRoute){let C=g.querySelector('[data-mn-badge="pending"]:not([hidden])');location.hash="#/"+(C?"moderation/queue":g.dataset.mnRoute)}return}let R=w.target.closest("[data-mn-route]");R&&R.classList.contains("admin-mobile-nav__o-row")&&(x(!1),location.hash="#/"+R.dataset.mnRoute)}function E(){let w=0;function g(){let R=document.activeElement,I=R&&!R.readOnly&&(R.isContentEditable||R.tagName==="TEXTAREA"||R.tagName==="INPUT"&&/^(text|search|tel|email|url|password|number)$/.test(R.type));document.body.classList.toggle("admin-mobile-nav--hidden",!!I)}document.addEventListener("focusin",()=>{cancelAnimationFrame(w),w=requestAnimationFrame(g)}),document.addEventListener("focusout",()=>{cancelAnimationFrame(w),w=requestAnimationFrame(()=>setTimeout(g,50))})}function _(){document.getElementById(c)||window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&(document.body.insertAdjacentHTML("beforeend",M()),document.addEventListener("click",j),window.addEventListener("hashchange",()=>{x(!1),B()}),B(),E())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",_):_()})()});var St=Se(()=>{(function(){"use strict";var c="admin-session-expired-root",f=!1,o=null;function b(j,E){try{var _=window.ServerI18n&&ServerI18n.t(j);return _&&_!==j?_:E}catch{return E}}function M(){var j=document.getElementById(c);if(j&&j.remove(),document.body.classList.remove("is-session-expired"),f=!1,o&&o.focus)try{o.focus()}catch{}o=null}function T(j){if(j.key==="Tab"){var E=document.getElementById(c);if(E){var _=E.querySelectorAll("input, button");if(_.length){var w=_[0],g=_[_.length-1];j.shiftKey&&document.activeElement===w?(j.preventDefault(),g.focus()):!j.shiftKey&&document.activeElement===g&&(j.preventDefault(),w.focus())}}}}function B(){if(!(f||document.getElementById(c))){f=!0,o=document.activeElement,document.body.classList.add("is-session-expired");var j=document.createElement("div");j.id=c,j.className="admin-sx",j.setAttribute("role","alertdialog"),j.setAttribute("aria-modal","true"),j.setAttribute("aria-labelledby","admin-sx-title"),j.setAttribute("aria-describedby","admin-sx-body"),j.innerHTML='<div class="admin-sx__backdrop"></div><div class="admin-sx__panel"><h2 class="admin-sx__title" id="admin-sx-title" data-i18n="sxTitle">'+b("sxTitle","\u767B\u5165\u5DF2\u904E\u671F")+'</h2><p class="admin-sx__body" id="admin-sx-body" data-i18n="sxBody">'+b("sxBody","\u8ACB\u91CD\u65B0\u767B\u5165\u3002\u5927\u87A2\u5E55\u8207\u89C0\u773E\u4E0D\u53D7\u5F71\u97FF\uFF0C\u91CD\u65B0\u8F38\u5165\u5BC6\u78BC\u5373\u53EF\u56DE\u5230\u525B\u624D\u7684\u9801\u9762\u3002")+'</p><form class="admin-sx__form" data-sx-form><label class="admin-sx__label" for="admin-sx-password" data-i18n="sxPasswordLabel">'+b("sxPasswordLabel","\u7BA1\u7406\u5BC6\u78BC")+'</label><input class="admin-sx__input" type="password" id="admin-sx-password" name="password" autocomplete="current-password" required /><label class="admin-login-remember" for="admin-sx-remember"><input type="checkbox" id="admin-sx-remember" name="remember" value="1" /><span data-i18n="adminLoginRemember">'+b("adminLoginRemember","\u5728\u9019\u53F0\u88DD\u7F6E\u4FDD\u6301\u767B\u5165 30 \u5929")+'</span></label><p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">'+b("adminLoginRememberNote","\u53EA\u5728\u81EA\u5DF1\u7684\u88DD\u7F6E\u52FE\u9078\uFF1B\u5171\u7528\u88DD\u7F6E\u8ACB\u4FDD\u6301\u672A\u52FE\u9078\u3002")+'</p><p class="admin-sx__error" data-sx-error role="alert" hidden></p><button type="submit" class="admin-sx__submit" data-i18n="sxSubmit">'+b("sxSubmit","\u91CD\u65B0\u767B\u5165")+"</button></form></div>",document.body.appendChild(j),document.addEventListener("keydown",T,!0);var E=j.querySelector("#admin-sx-password");setTimeout(function(){try{E.focus()}catch{}},30),j.querySelector("[data-sx-form]").addEventListener("submit",function(_){_.preventDefault(),x(j,E)})}}function x(j,E){var _=j.querySelector("[data-sx-error]"),w=j.querySelector(".admin-sx__submit");_.hidden=!0,w.disabled=!0;var g=new URLSearchParams;g.set("password",E.value),j.querySelector("#admin-sx-remember").checked&&g.set("remember","1");var R=window.__adminRawFetch||window.fetch;R.call(window,"/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"fetch",Accept:"application/json"},body:g.toString()}).then(function(I){return I.json().then(function(C){return{status:I.status,data:C}},function(){return{status:I.status,data:{}}})}).then(function(I){if(w.disabled=!1,I.status===200&&I.data&&I.data.ok){var C=document.querySelector('meta[name="csrf-token"]');C&&I.data.csrf_token&&(C.content=I.data.csrf_token),document.removeEventListener("keydown",T,!0),M(),document.dispatchEvent(new CustomEvent("admin:session-restored")),window.showToast&&window.showToast(b("sxToastBack","\u5DF2\u91CD\u65B0\u767B\u5165"),!0);return}I.status===429?_.textContent=b("sxLockedOut","\u5617\u8A66\u592A\u591A\u6B21\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u518D\u8A66\u3002"):_.textContent=b("sxWrongPassword","\u5BC6\u78BC\u4E0D\u6B63\u78BA\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),_.hidden=!1,E.select()}).catch(function(){w.disabled=!1,_.textContent=b("sxNetworkError","\u9023\u4E0D\u4E0A\u4F3A\u670D\u5668\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002"),_.hidden=!1})}window.AdminSessionExpired={open:B,close:M,isOpen:function(){return f}}})()});var kt=Se(()=>{(function(){"use strict";let c="admin-reconnect-banner",M=0,T=0,B="ok",x=0,j=5e3,E=!1,_=0;function w(u){if(B!==u){if(B=u,u==="ok"||u==="dismissed"){R(),u==="ok"&&(M=0,T=0,j=5e3);return}g()}}function g(){let u=document.getElementById(c);u||(u=document.createElement("div"),u.id=c,u.className="admin-rcb",u.setAttribute("role","status"),u.setAttribute("aria-live","polite"),document.body.insertBefore(u,document.body.firstChild)),u.dataset.state=B;let s=B==="exhausted",a=s?"admin-rcb--crimson":"admin-rcb--amber";u.className=`admin-rcb ${a}`,u.innerHTML=s?C():I(),u.querySelector("[data-rcb-action='retry']")?.addEventListener("click",P),u.querySelector("[data-rcb-action='dismiss']")?.addEventListener("click",()=>w("dismissed")),document.body.classList.toggle("admin-rcb-active",!0),document.body.classList.toggle("admin-rcb-exhausted",s),_||(_=setInterval($,250))}function R(){let u=document.getElementById(c);u&&u.remove(),document.body.classList.remove("admin-rcb-active","admin-rcb-exhausted"),_&&(clearInterval(_),_=0)}function I(){let u=Math.max(0,(x-Date.now())/1e3),s=j/1e3,a=Math.min(100,(s-u)/s*100);return`
      <span class="admin-rcb__dot"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbReconnectingTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbReconnectingBody",{n:T})}</span>
      <div class="admin-rcb__progress"><div class="admin-rcb__progress-fill" style="width:${a}%"></div></div>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function C(){return`
      <span class="admin-rcb__dot admin-rcb__dot--static"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbLostTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbLostBody")}</span>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function $(){if(B!=="reconnecting")return;let u=document.getElementById(c);if(!u)return;let s=Math.max(0,(x-Date.now())/1e3),a=j/1e3,t=Math.min(100,(a-s)/a*100),n=u.querySelector(".admin-rcb__progress-fill");n&&(n.style.width=t+"%")}function P(){T=0,M=0,j=5e3,w("reconnecting"),L()}async function L(){try{let u=await fetch("/admin/bootstrap",{credentials:"same-origin"});u.ok?k():u.status===401||u.status===403?w("ok"):m()}catch{m()}}function k(){w("ok")}function m(){if(M+=1,T+=1,T>=10){w("exhausted");return}M>=3&&(j=Math.min(3e4,5e3*Math.pow(1.5,Math.max(0,T-1))),x=Date.now()+j,w("reconnecting"),setTimeout(L,j))}function y(){if(!window.DANMU_CONFIG?.session?.logged_in||!document.body.classList.contains("admin-body"))return;let u=window.csrfFetch,s=window.fetch;window.__adminRawFetch=s,document.addEventListener("admin:session-restored",()=>{E=!1,k()});async function a(t){try{let n=await t;return n&&n.ok?B!=="ok"&&B!=="dismissed"&&k():n&&n.status===401&&!E?(E=!0,window.AdminSessionExpired?window.AdminSessionExpired.open():location.reload()):n&&n.status>=500&&m(),n}catch(n){throw m(),n}}typeof u=="function"&&(window.csrfFetch=function(){return a(u.apply(this,arguments))}),window.fetch=function(t,n){let d=typeof t=="string"?t:t&&t.url||"",l=s.call(this,t,n);return d.startsWith("/admin/")||d.indexOf("//")===-1&&d.startsWith("admin/")?a(l):l}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",y):y()})()});var It=Se(()=>{(function(){"use strict";let c="admin-help-drawer-root",f={_default:{title:"Danmu Fire",tipKeys:["helpDrawerDefaultTip1","helpDrawerDefaultTip2","helpDrawerDefaultTip3"]},live:{titleKey:"helpDrawerLiveTitle",tipKeys:["helpDrawerLiveTip1","helpDrawerLiveTip2","helpDrawerLiveTip3"]},polls:{titleKey:"helpDrawerPollsTitle",tipKeys:["helpDrawerPollsTip1","helpDrawerPollsTip2","helpDrawerPollsTip3","helpDrawerPollsTip4"]},widgets:{titleKey:"adminNavWidgets",tipKeys:["helpDrawerWidgetsTip1","helpDrawerWidgetsTip2","helpDrawerWidgetsTip3"]},moderation:{titleKey:"helpDrawerModerationTitle",fieldTipKey:"helpDrawerModerationFieldTip",tipKeys:["helpDrawerModerationTip1","helpDrawerModerationTip2","helpDrawerModerationTip3"]},webhooks:{title:"Webhooks",tipKeys:["helpDrawerWebhooksTip1","helpDrawerWebhooksTip2","helpDrawerWebhooksTip3"]},"api-tokens":{title:"API Tokens",tipKeys:["helpDrawerApiTokensTip1","helpDrawerApiTokensTip2","helpDrawerApiTokensTip3"]},plugins:{titleKey:"helpDrawerPluginsTitle",tipKeys:["helpDrawerPluginsTip1","helpDrawerPluginsTip2","helpDrawerPluginsTip3"]},overlay:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},broadcast:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},viewer:{titleKey:"helpDrawerViewerTitle",tipKeys:["helpDrawerViewerTip1","helpDrawerViewerTip2","helpDrawerViewerTip3"]},modqueue:{titleKey:"helpDrawerModqueueTitle",tipKeys:["helpDrawerModqueueTip1","helpDrawerModqueueTip2","helpDrawerModqueueTip3","helpDrawerModqueueTip4"]},sessions:{titleKey:"helpDrawerSessionsTitle",tipKeys:["helpDrawerSessionsTip1","helpDrawerSessionsTip2","helpDrawerSessionsTip3"]},system:{titleKey:"helpDrawerSystemTitle",tipKeys:["helpDrawerSystemTip1","helpDrawerSystemTip2","helpDrawerSystemTip3","helpDrawerSystemTip4"]}},o=[{termKey:"helpDrawerGlossaryDesktopTerm",defKey:"helpDrawerGlossaryDesktopDef"},{termKey:"helpDrawerGlossarySessionTerm",defKey:"helpDrawerGlossarySessionDef"},{term:"Fire Token",defKey:"helpDrawerGlossaryFireTokenDef"},{termKey:"helpDrawerGlossaryFingerprintTerm",defKey:"helpDrawerGlossaryFingerprintDef"},{term:".dme",defKey:"helpDrawerGlossaryDmeDef"}],b=[{labelKey:"helpDrawerResRepo",url:"https://github.com/guan4tou2/danmu-desktop"},{labelKey:"helpDrawerResIssues",url:"https://github.com/guan4tou2/danmu-desktop/issues"},{labelKey:"helpDrawerResChangelog",url:"https://github.com/guan4tou2/danmu-desktop/blob/main/CHANGELOG.md"},{labelKey:"helpDrawerResPluginSdk",url:"https://github.com/guan4tou2/danmu-desktop/tree/main/server/plugins"}];function M(I){return I==null?"":String(I).replace(/[&<>"']/g,function(C){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[C]})}function T(){let I=(location.hash||"").replace("#/","").split(/[/?]/);return I[1]&&f[I[1]]?I[1]:f[I[0]]?I[0]:"_default"}function B(){return`
      <div id="${c}" class="admin-help" role="complementary" aria-labelledby="admin-help-title">
        <aside class="admin-help__drawer" data-help-body></aside>
      </div>`}function x(){let I=f[T()],C=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",$=I.titleKey?ServerI18n.t(I.titleKey):I.title,P=I.tipKeys.map(y=>`
      <div class="admin-help__tip">
        <span>${M(typeof y=="string"?ServerI18n.t(y):y.literal)}</span>
      </div>`).join(""),L=I.fieldTipKey?`
      <div class="admin-help__fieldtip">
        <span class="admin-help__fieldtip-label">${ServerI18n.t("helpDrawerFieldTipLabel")}</span>
        <span>${M(ServerI18n.t(I.fieldTipKey))}</span>
      </div>`:"",k=o.map(y=>`
      <div class="admin-help__glossary-row">
        <div class="admin-help__glossary-term">${M(y.termKey?ServerI18n.t(y.termKey):y.term)}</div>
        <div class="admin-help__glossary-def">${M(ServerI18n.t(y.defKey))}</div>
      </div>`).join(""),m=b.map(y=>`
      <a class="admin-help__resource" href="${M(y.url)}" target="_blank" rel="noopener noreferrer">
        <span class="admin-help__resource-label">${M(y.labelKey?ServerI18n.t(y.labelKey):y.label)}</span>
        <span class="admin-help__resource-url">${M(y.url.replace(/^https?:\/\//,""))}</span>
      </a>`).join("");return`
      <header class="admin-help__head">
        <span class="admin-help__title" id="admin-help-title">${ServerI18n.t("helpDrawerTitle")}</span>
        <kbd class="admin-help__kbd admin-help__head-kbd">F1</kbd>
        <span class="admin-help__spacer"></span>
        <button type="button" class="admin-help__close" data-help-close aria-label="Close">${window.AdminUtils.closeIcon}</button>
      </header>
      <div class="admin-help__body">

        <section class="admin-help__section">
          <div class="admin-help__route-head">
            <span class="admin-help__route-dot"></span>
            <span class="admin-help__route-title">${M($)}</span>
            <span class="admin-help__route-tag">${ServerI18n.t("helpDrawerCurrentPageTag")}</span>
          </div>
          <div class="admin-help__tips">${P}</div>
          ${L}
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerShortcutsLabel")}</div>
          <button type="button" class="admin-help__shortcut" data-help-shortcuts>
            <div class="admin-help__keys"><kbd class="admin-help__kbd">?</kbd></div>
            <span class="admin-help__shortcut-desc">${M(ServerI18n.t("ksTitle"))}</span>
          </button>
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerGlossaryLabel")}</div>
          <div class="admin-help__glossary">${k}</div>
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerResourcesLabel")}</div>
          <div class="admin-help__resources">${m}</div>
        </section>

      </div>
      <footer class="admin-help__foot">
        <span>Danmu Fire${C?" v"+M(C):""}</span>
        <span>${M(ServerI18n.t("helpDrawerFooterHint"))}</span>
      </footer>`}function j(){let I=document.getElementById(c);I||(document.body.insertAdjacentHTML("beforeend",B()),I=document.getElementById(c),I.addEventListener("click",C=>{if(C.target.closest("[data-help-close]")){E();return}C.target.closest("[data-help-shortcuts]")&&(E(),window.AdminShortcuts&&window.AdminShortcuts.open())})),I.querySelector("[data-help-body]").innerHTML=x(),document.body.classList.add("is-help-open"),document.addEventListener("keydown",w)}function E(){let I=document.getElementById(c);I&&I.remove(),document.body.classList.remove("is-help-open"),document.removeEventListener("keydown",w)}function _(){document.getElementById(c)?E():j()}function w(I){I.key==="Escape"&&(I.preventDefault(),E())}function g(I){let C=I.target;C&&(C.tagName==="INPUT"||C.tagName==="TEXTAREA"||C.isContentEditable)||I.key==="F1"&&(I.preventDefault(),_())}function R(){window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&document.addEventListener("keydown",g)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",R):R(),window.AdminHelp={open:j,close:E,toggle:_}})()});var _t=Se(()=>{(function(){"use strict";var c="admin-shortcuts-root",f=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||"");function o(m,y){try{var u=window.ServerI18n&&ServerI18n.t(m);return u&&u!==m?u:y}catch{return y}}function b(m,y){window.showToast&&window.showToast(m,y!==!1)}function M(m,y){return(window.csrfFetch||window.fetch)(m,y||{})}function T(){window.AdminCommandPalette&&window.AdminCommandPalette.toggle()}function B(){window.AdminOverlayControl&&window.AdminOverlayControl.toggleDisplay()}function x(){window.AdminOverlayControl&&window.AdminOverlayControl.clearScreen()}async function j(){var m="idle";try{var y=await fetch("/admin/poll/status",{credentials:"same-origin"});y.ok&&(m=(await y.json()).state||"idle")}catch{}if(m==="idle"){location.hash="#/polls",b(o("ksToastNoPoll","\u9084\u6C92\u6709\u6295\u7968\uFF0C\u5148\u5EFA\u7ACB\u4E00\u500B"),!1);return}var u=m==="active";try{var s=await M(u?"/admin/poll/end":"/admin/poll/start",{method:"POST"});if(!s.ok)throw new Error("HTTP "+s.status);b(o(u?"ksToastPollEnded":"ksToastPollStarted",u?"\u5DF2\u7D50\u675F":"\u5DF2\u958B\u59CB"))}catch{b(o("ksToastPollFailed","\u6295\u7968\u64CD\u4F5C\u5931\u6557"),!1)}}function E(m){return f?m.metaKey:m.ctrlKey}var _=f?"\u2318":"Ctrl",w=[{group:"global",keys:[_,"K"],labelKey:"ksOpenPalette",fallback:"\u958B\u555F\u547D\u4EE4\u9762\u677F",match:function(m){return E(m)&&(m.key==="k"||m.key==="K")},run:T},{group:"global",keys:["?"],labelKey:"ksThisSheet",fallback:"\u9019\u4EFD\u5FEB\u901F\u9375",match:function(m){return m.key==="?"&&!E(m)&&!m.altKey||m.key==="/"&&E(m)},run:function(){P()}},{group:"global",keys:[_,"\u21E7","D"],labelKey:"ksToggleDisplay",fallback:"\u66AB\u505C\u986F\u793A\uFF0F\u7E7C\u7E8C\u986F\u793A",match:function(m){return E(m)&&m.shiftKey&&(m.key==="d"||m.key==="D")},run:B},{group:"global",keys:[_,"\u21E7","\u232B"],labelKey:"ksClearScreen",fallback:"\u6E05\u7A7A\u756B\u9762",match:function(m){return E(m)&&m.shiftKey&&m.key==="Backspace"},run:x},{group:"feed",keys:["J","/","K"],labelKey:"ksFeedMove",fallback:"\u4E0A\uFF0F\u4E0B\u4E00\u5247",match:function(m){return!E(m)&&"jkJK".indexOf(m.key)>=0},run:function(m){window.AdminLiveFeed.moveFocus(m.key==="j"||m.key==="J"?1:-1)}},{group:"feed",keys:["B","/","\u21E7B"],labelKey:"ksFeedBlock",fallback:"\u5C01\u9396\u9019\u5247\u7684\u5B57\uFF0F\u4EBA",match:function(m){return!E(m)&&(m.key==="b"||m.key==="B")},run:function(m){window.AdminLiveFeed.blockFocused(m.shiftKey?"fingerprint":"keyword")}},{group:"feed",keys:["Space"],labelKey:"ksFeedPause",fallback:"\u66AB\u505C\uFF0F\u7E7C\u7E8C\u6372\u52D5",match:function(m){return!E(m)&&m.key===" "},run:function(){window.AdminLiveFeed.togglePause()}},{group:"feed",keys:["P"],labelKey:"ksFeedPoll",fallback:"\u958B\u59CB\uFF0F\u7D50\u675F\u6295\u7968",match:function(m){return!E(m)&&(m.key==="p"||m.key==="P")},run:j}];function g(m){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(m):m==null?"":String(m).replace(/[&<>"']/g,function(y){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[y]})}function R(m){return w.filter(function(y){return y.group===m}).map(function(y){var u=y.keys.map(function(s){return s==="/"?'<span class="admin-ks__sep">/</span>':'<kbd class="admin-ks__key">'+g(s)+"</kbd>"}).join("");return'<div class="admin-ks__row"><span class="admin-ks__desc">'+g(o(y.labelKey,y.fallback))+'</span><span class="admin-ks__keys">'+u+"</span></div>"}).join("")}function I(){var m=document.getElementById(c);m&&m.remove(),document.removeEventListener("keydown",C,!0)}function C(m){(m.key==="Escape"||m.key==="?")&&(m.preventDefault(),I())}function $(){if(!document.getElementById(c)){var m=document.createElement("div");m.id=c,m.className="admin-ks",m.setAttribute("role","dialog"),m.setAttribute("aria-modal","true"),m.setAttribute("aria-labelledby","admin-ks-title"),m.innerHTML='<div class="admin-ks__backdrop" data-ks-close></div><div class="admin-ks__panel"><h2 class="admin-ks__title" id="admin-ks-title">'+g(o("ksTitle","\u9375\u76E4\u5FEB\u901F\u9375"))+'</h2><div class="admin-ks__group-label">'+g(o("ksGroupGlobal","\u5168\u57DF"))+'</div><div class="admin-ks__group">'+R("global")+'</div><div class="admin-ks__group-label">'+g(o("ksGroupFeed","\u63A7\u5236\u53F0\u8A0A\u606F\u6D41"))+'</div><div class="admin-ks__group">'+R("feed")+'</div><p class="admin-ks__note">'+g(o("ksNote","Windows \u4EE5 Ctrl \u53D6\u4EE3 \u2318\u3002"))+'</p><button type="button" class="admin-ks__close" data-ks-close>'+g(o("closeBtn","\u95DC\u9589"))+"</button></div>",document.body.appendChild(m),m.addEventListener("click",function(u){u.target.closest("[data-ks-close]")&&I()}),document.addEventListener("keydown",C,!0);var y=m.querySelector(".admin-ks__close");y&&setTimeout(function(){try{y.focus()}catch{}},30)}}function P(){document.getElementById(c)?I():$()}function L(m){if(!m)return!1;if(m.isContentEditable)return!0;var y=(m.tagName||"").toLowerCase();return y==="input"||y==="textarea"||y==="select"}function k(){return!(!(window.AdminLiveFeed&&window.AdminLiveFeed.isVisible&&window.AdminLiveFeed.isVisible())||document.body.dataset.messageDrawerOpen==="1"||document.getElementById("admin-hud-modal-root"))}document.addEventListener("keydown",function(m){if(document.body.classList.contains("admin-body")&&window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&!document.getElementById("admin-session-expired-root"))for(var y=L(document.activeElement),u=0;u<w.length;u++){var s=w[u];if(s.group==="feed"){if(y||!k())continue}else if(y&&!E(m))continue;if(s.match(m)){m.preventDefault(),s.run(m);return}}}),window.AdminShortcuts={open:$,close:I,toggle:P,list:function(){return w.slice()}}})()});var Tt=Se(()=>{(function(){"use strict";let c="theme-mode",f="admin-theme-mode",o="admin-theme-toggle";(function(){try{if(localStorage.getItem(c)!=null)return;let g=localStorage.getItem(f);(g==="light"||g==="dark"||g==="auto")&&(localStorage.setItem(c,g),localStorage.removeItem(f))}catch{}})();function M(){try{let w=localStorage.getItem(c);if(w==="light"||w==="dark"||w==="auto")return w}catch{}return"auto"}function T(w){try{localStorage.setItem(c,w)}catch{}}function B(w){let g=document.documentElement;w==="auto"?g.removeAttribute("data-theme"):g.setAttribute("data-theme",w),j(w)}function x(w){return w==="light"||w==="dark"?w:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function j(w){let g=document.getElementById(o);if(!g)return;let R=x(w);g.dataset.mode=w,g.dataset.effective=R,g.textContent=w==="auto"?"\u25D0":R==="light"?"\u2600":"\u263E",g.title=w==="auto"?ServerI18n.t("themeModeFollowSystem",{mode:R==="light"?ServerI18n.t("themeModeLightShort"):ServerI18n.t("themeModeDarkShort")}):w==="light"?ServerI18n.t("themeModeLight"):ServerI18n.t("themeModeDark")}function E(){let w=M(),g=w==="auto"?"light":w==="light"?"dark":"auto";T(g),B(g)}function _(){if(!document.body.classList.contains("admin-body")||!window.DANMU_CONFIG?.session?.logged_in)return;let w=document.querySelector(".admin-dash-broadcast")||document.querySelector("#logoutButton")||null,g=document.getElementById(o);if(g){w&&g.classList.contains("admin-theme-toggle--floating")&&w.parentNode&&!w.parentNode.contains(g)&&(g.classList.remove("admin-theme-toggle--floating"),w.parentNode.insertBefore(g,w));return}let R=document.createElement("button");R.id=o,R.type="button",R.className="admin-theme-toggle",R.addEventListener("click",E),w&&w.parentNode?w.parentNode.insertBefore(R,w):(R.classList.add("admin-theme-toggle--floating"),document.body.appendChild(R)),j(M())}if(B(M()),window.matchMedia)try{window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{M()==="auto"&&j("auto")})}catch{}window.addEventListener("storage",w=>{w.key===c&&B(M())}),window.AdminThemeSwitcher={getMode:M,setMode:function(w){w!=="auto"&&w!=="light"&&w!=="dark"||(T(w),B(w),j(w),document.dispatchEvent(new CustomEvent("admin:theme-mode",{detail:{mode:w}})))}},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{_(),new MutationObserver(_).observe(document.body,{childList:!0,subtree:!0})}):(_(),new MutationObserver(_).observe(document.body,{childList:!0,subtree:!0}))})()});var Et=Se(()=>{(function(){"use strict";var c={csrfToken:null,settings:{},session:{logged_in:!1},fontCache:[],wsConnected:!1},f=[];window.DanmuStore={get:function(o){return c[o]},set:function(o,b){c[o]=b,f.forEach(function(M){M(o,b)}),window.DanmuEvents&&window.DanmuEvents.emit("store:"+o,b)},subscribe:function(o){f.push(o)},getAll:function(){return Object.assign({},c)}}})()});var $t=Se(()=>{(function(){"use strict";let c=window.DANMU_CONFIG||{},f=Number(c.loginLimit)>0?Number(c.loginLimit):5,o=Number(c.loginWindow)>0?Number(c.loginWindow):300,b=0;function M(){return window.__adminCtx||{}}function T(){let j=M();return typeof j.getSettings=="function"?j.getSettings()||{}:{}}function B(){let j=M().appContainer||document.getElementById("app-container");if(!j)return;let E=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"";j.innerHTML=`
      <div class="admin-login-shell">
        <div class="admin-login-card" id="adminLoginCard">
          <img class="admin-login-icon" src="/static/icon.png" alt="" width="64" height="64" />
          <div class="admin-login-hero">
            <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
                 alt="Danmu Fire" width="540" height="96" />
            <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
                 alt="" aria-hidden="true" width="540" height="96" />
            <p class="admin-login-subtitle" data-i18n="adminLoginSubtitle">${ServerI18n.t("adminLoginSubtitle")}</p>
          </div>
          <form id="loginForm" class="admin-login-form" action="/login" method="post" autocomplete="off">
            <div class="admin-login-field">
              <label class="admin-login-label" for="password" data-i18n="adminLoginPasswordLabel">${ServerI18n.t("adminLoginPasswordLabel")}</label>
              <div class="admin-login-inputwrap">
                <input class="admin-login-input" type="password" id="password" name="password" autocomplete="current-password" required />
                <button type="button" class="admin-login-reveal" data-login-reveal
                        data-i18n="adminLoginReveal">${ServerI18n.t("adminLoginReveal")}</button>
              </div>
            </div>
            <label class="admin-login-remember" for="admin-login-remember">
              <input type="checkbox" id="admin-login-remember" name="remember" value="1" />
              <span data-i18n="adminLoginRemember">${ServerI18n.t("adminLoginRemember")}</span>
            </label>
            <p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">${ServerI18n.t("adminLoginRememberNote")}</p>
            <div class="admin-login-attempts" id="loginAttemptsHint" hidden></div>
            <button class="admin-login-submit" type="submit" data-i18n="adminLoginSignIn">${ServerI18n.t("adminLoginSignIn")}</button>
          </form>
          <div class="admin-login-chiprow">
            <!-- \u8A2D\u8A08\u7A3F 03\u300C\u539F\u5247 4\u300D\uFF1A\u72C0\u614B\uFF1D\u8272\u9EDE\uFF0B\u6587\u5B57\u3002\u9EDE\u7531 .ui-status::before
                 \u756B\uFF0C\u4E0D\u518D\u81EA\u5DF1\u585E\u4E00\u9846 aria-hidden \u7684 span\u3002 -->
            <span class="ui-status is-success">
              <span data-i18n="adminLoginServerOnline">${ServerI18n.t("adminLoginServerOnline")}</span>${E?"<span>v"+E+"</span>":""}
            </span>
          </div>
        </div>
      </div>
    `;let _=j.querySelector("[data-login-reveal]");_&&_.addEventListener("click",()=>{let I=document.getElementById("password");if(!I)return;let C=I.type==="text";I.type=C?"password":"text",_.textContent=ServerI18n.t(C?"adminLoginReveal":"adminLoginHide");try{I.focus()}catch{}});let w=document.getElementById("loginForm"),g=document.getElementById("password"),R=document.getElementById("loginAttemptsHint");if(w){try{let I=parseInt(sessionStorage.getItem("admin_login_attempts")||"0",10);if(Number.isFinite(I)&&I>0){b=I;let C=Math.max(0,f-b);if(R&&b>0&&C>0){R.hidden=!1;let $=document.getElementById("password");$&&$.classList.add("is-error"),R.textContent=ServerI18n.t("loginAttemptsRemaining",{n:C,min:Math.max(1,Math.ceil(o/60))})}}}catch{}w.addEventListener("submit",async I=>{if(I.preventDefault(),!g)return;let C=new URLSearchParams;C.set("password",g.value),document.getElementById("admin-login-remember")?.checked&&C.set("remember","1");try{let $=await fetch("/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:C.toString(),redirect:"manual"});if($.status===429){let P=$.headers.get("Retry-After"),L=parseInt(P,10),k=Number.isFinite(L)&&L>0?L:o;x(k);return}b+=1;try{sessionStorage.setItem("admin_login_attempts",String(b))}catch{}window.location.reload()}catch($){console.error("Login submit failed:",$),R&&(R.hidden=!1,R.textContent=ServerI18n.t("networkError"))}})}}function x(j){let E=document.getElementById("adminLoginCard");if(!E)return;E.classList.add("admin-lockout-card"),E.innerHTML=`
      <div class="admin-login-hero">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <p class="admin-lockout-title">${ServerI18n.t("lockoutTitle")}</p>
      </div>
      <div class="admin-lockout-body" role="alert" aria-live="assertive">
        <div class="admin-lockout-countdown" aria-live="polite">
          <span class="admin-lockout-countdown-value" id="lockoutCountdown">--:--</span>
          <span class="admin-lockout-countdown-unit">${ServerI18n.t("lockoutRemaining")}</span>
        </div>
        <div class="admin-lockout-meta">${ServerI18n.t("lockoutReason")}</div>
      </div>
    `;let _=document.getElementById("lockoutCountdown"),w=j,g=I=>{let C=Math.floor(I/60),$=I%60;return`${String(C).padStart(2,"0")}:${String($).padStart(2,"0")}`};_&&(_.textContent=g(w));let R=setInterval(()=>{w-=1,_&&(_.textContent=g(Math.max(0,w))),w<=0&&(clearInterval(R),b=0,B(),ServerI18n.updateUI())},1e3)}window.AdminLogin={render:B,renderLockout:x}})()});var xt=Se(()=>{(function(){"use strict";function c(){return window.__danmuAdminBootstrap||{prime:()=>Promise.resolve(null),get:()=>null}}function f(N){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(N):String(N??"").replace(/[&<>"']/g,K=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[K])}async function o(){let N=document.querySelector('[data-kpi="peak"]');if(!(!N||N.dataset.loaded)){N.dataset.loaded="1";try{let K=c();await K.prime();let Q=K.get("history_stats"),[se,z]=await Promise.all([Q?null:fetch("/admin/history?hours=24&limit=200",{credentials:"same-origin"}),fetch("/admin/stats/hourly?hours=24",{credentials:"same-origin"})]);if(!z.ok){delete N.dataset.loaded;return}let q=Q||(se&&se.ok?await se.json():null);if(!q){delete N.dataset.loaded;return}let S=((await z.json()).distribution||[]).reduce((W,Z)=>Z.count>(W?.count||-1)?Z:W,null),U=S?S.count:0;N.querySelector("[data-kpi-value]").textContent=U.toLocaleString();let O=document.querySelector('[data-kpi="unique-fp"]');if(O){let W=new Set;(q.records||[]).forEach(Z=>{let ae=Z.fingerprint||Z.fp||Z.user_fingerprint;ae&&W.add(ae)}),O.querySelector("[data-kpi-value]").textContent=W.size.toLocaleString()}}catch{delete N.dataset.loaded}}}let b=null,M=null,T=0;function B(){return++T}function x(N){return N===T}function j(){let N=b?I(b):"\u2014";for(let K of document.querySelectorAll('[data-kpi="session"] [data-kpi-value], [data-sess-timer]'))K.textContent!==N&&(K.textContent=N)}function E(N){let K=!!(N&&N.status==="live"&&N.started_at),Q=document.querySelector('[data-kpi="messages"] [data-kpi-value]');if(Q){let se=K&&typeof N.message_count=="number"?N.message_count.toLocaleString():"\u2014";Q.textContent!==se&&(Q.textContent=se)}b=K?N.started_at:null,j(),K&&!document.hidden&&!M?M=setInterval(j,1e3):!K&&M&&(clearInterval(M),M=null)}function _(N,K){let Q=document.querySelector(N);if(Q){if(typeof K!="number"||K<=0){Q.hidden=!0;return}Q.hidden=!1,Q.textContent=K>999?"999+":String(K)}}async function w(){try{let N=c();await N.prime();let K=N.get("blacklist"),Q=N.get("history_stats"),se=N.get("effects");_("[data-count-blacklist]",Array.isArray(K)?K.length:0),_("[data-count-messages]",Q?.stats?.last_24h||0),_("[data-count-effects]",Array.isArray(se?.effects)?se.effects.length:0)}catch{}}let g=null,R=null;function I(N){let K=Math.max(0,Math.floor(Date.now()/1e3-N)),Q=Math.floor(K/3600),se=Math.floor(K%3600/60),z=K%60;return Q>0?`${Q}:${String(se).padStart(2,"0")}:${String(z).padStart(2,"0")}`:`${String(se).padStart(2,"0")}:${String(z).padStart(2,"0")}`}function C(N){let K=document.getElementById("admin-session-banner"),Q=document.getElementById("sec-live-feed");if(Q&&Q.classList.toggle("is-idle-collapsed",!(N&&N.status==="live")),K&&K.classList.toggle("is-hero",!(N&&N.status==="live")),!K)return;let se=N&&N.status==="live",z=g;g=N,!(!se&&K.querySelector("[data-sess-name]"))&&(se&&z?.status==="live"&&z.id===N.id&&z.started_at===N.started_at&&z.name===N.name&&z.viewer_end_behavior===N.viewer_end_behavior&&K.querySelector("[data-sess-timer]")||(se?(K.hidden=!1,K.innerHTML=`
        <div class="admin-session-banner-live">
          <div class="admin-ui-dot is-success admin-session-live-dot"></div>
          <div class="admin-session-live-info">
            <span class="admin-session-live-name">${f(N.name||ServerI18n.t("dashSessFallbackName"))}</span>
            <span class="admin-session-live-timer" data-sess-timer></span>
          </div>
          <!-- 2026-07-30\uFF1A\u62C6\u6389\u9019\u88E1\u7684\u300C\u23F8 \u66AB\u505C\u986F\u793A\u300D\u2014\u2014\u5B83\u662F\u540C\u4E00\u500B
               broadcast standby \u958B\u95DC\u7684\u7B2C\u4E09\u500B\u5165\u53E3\uFF08overlay \u4E3B\u6309\u9215\u3001
               \u5DF2\u780D\u7684 overlay \u6B21\u8981\u9215\u4E4B\u5916\u53C8\u4E00\u9846\uFF09\u3002\u4E00\u529F\u80FD\u4E00\u6247\u9580\uFF1A
               \u986F\u793A\u63A7\u5236\u4F4F\u5728 #/overlay\uFF0C\u9019\u88E1\u53EA\u7559\u5834\u6B21\u751F\u547D\u9031\u671F\uFF0B\u6377\u5F91\u3002 -->
          <!-- 2026-07-30 \u5834\u4E2D\u5BE9\u67E5\uFF1A\u300C\u7D50\u675F\u5F8C viewer\u300D\u4E0B\u62C9\u5F9E\u6A6B\u5E45\u79FB\u51FA\u2014\u2014\u5B83\u662F
               \u5834\u6B21\u8A2D\u5B9A\u3001\u5834\u4E2D\u6BCF\u4E00\u79D2\u90FD\u5728\u65C1\u908A\u7B49\u65BC\u5E72\u64FE\u3002\u6539\u5728\u300C\u7D50\u675F\u5834\u6B21\u300D\u78BA\u8A8D
               \u5F48\u7A97\u88E1\u4E00\u6B21\u8A2D\u5B9A\uFF08\u898B close handler\uFF09\u3002data-current-behavior
               \u66AB\u5B58\u76EE\u524D\u503C\u4F9B\u5F48\u7A97\u9810\u9078\u3002 -->
          <div class="admin-session-live-actions" data-current-behavior="${N.viewer_end_behavior||"continue"}">
            <a class="admin-ui-action admin-session-display-link" href="#/overlay" title="${ServerI18n.t("dashSessDisplayLinkTitle")}">${ServerI18n.t("dashSessDisplayLink")}</a>
            <button type="button" class="admin-ui-action is-danger admin-session-end-btn" data-sess-action="close">${ServerI18n.t("dashSessEndBtn")}</button>
          </div>
        </div>`):(K.hidden=!1,K.innerHTML=`
        <div class="admin-session-banner-idle">
          <span class="admin-session-banner-idle-label">${ServerI18n.t("dashSessIdleLabel")}</span>
          <div class="admin-session-open-row">
            <input type="text" class="admin-ui-input admin-ui-grow admin-session-name-input" aria-label="${ServerI18n.t("dashSessNamePlaceholder")}" placeholder="${ServerI18n.t("dashSessNamePlaceholder")}" maxlength="120" data-sess-name />
            <button type="button" class="admin-ui-action is-primary admin-ui-nowrap admin-session-open-btn" data-sess-action="open">${ServerI18n.t("dashSessOpenBtn")}</button>
          </div>
          <div class="admin-session-banner-idle-hint">${ServerI18n.t("dashSessIdleHint")}</div>
        </div>`),K.dataset.bound||(K.dataset.bound="1",K.addEventListener("click",$),K.addEventListener("keydown",q=>{q.key!=="Enter"||q.isComposing||q.keyCode===229||!q.target.matches("[data-sess-name]")||(q.preventDefault(),K.querySelector('[data-sess-action="open"]')?.click())}))))}async function $(N){let K=N.target.closest("[data-sess-action]");if(!K)return;let Q=K.dataset.sessAction;if(Q==="open"){let se=document.querySelector("[data-sess-name]"),z=(se?se.value:"").trim();if(!z){se&&se.focus(),window.showToast&&window.showToast(ServerI18n.t("dashToastNeedName"),!1);return}K.disabled=!0;try{let q=await window.csrfFetch("/admin/session/open",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:z})}),h=await q.json();if(!q.ok){window.showToast&&window.showToast(h.error||ServerI18n.t("dashToastOpenFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessOpened",{name:z}),!0),B(),C(h.session),n(),E(Object.assign({message_count:0},h.session))}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastOpenSessFailed"),!1)}finally{K.disabled=!1}}else if(Q==="close"){let se=g?.id,z=K.closest("[data-current-behavior]")?.dataset.currentBehavior||"continue",q=(U,O)=>`<option value="${U}"${U===z?" selected":""}>${O}</option>`,h=window.HudConfirm?.open({icon:"\u25A0",title:ServerI18n.t("dashCloseTitle"),subtitle:ServerI18n.t("cfmSubCloseSession"),severity:"danger",body:`
          <div style="font-size:13px;color:var(--hud-text,#f1f5f9);line-height:1.7;">
            ${ServerI18n.t("dashCloseBody")} ${ServerI18n.t("stageCloseNote")}
          </div>
          <label style="display:flex;flex-direction:column;gap:6px;margin-top:14px;">
            <span class="admin-ui-monolabel">${ServerI18n.t("dashCloseBehaviorLabel")}</span>
            <select id="sessCloseBehavior" class="admin-ui-select" style="width:100%">
              ${q("continue",ServerI18n.t("dashCloseBehaviorContinue"))}
              ${q("ended_screen",ServerI18n.t("dashCloseBehaviorEnded"))}
              ${q("reload",ServerI18n.t("dashCloseBehaviorReload"))}
            </select>
          </label>`,confirmLabel:ServerI18n.t("dashCloseTitle")}),S=document.getElementById("sessCloseBehavior");if(!await h)return;K.disabled=!0;try{let U=await window.csrfFetch("/admin/session/close",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_id:se,viewer_end_behavior:S?.value})}),O=await U.json();if(!U.ok){window.showToast&&window.showToast(O.error||ServerI18n.t("dashToastCloseFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessClosed"),!0),B(),C({status:"idle",viewer_end_behavior:O.archived&&O.archived.viewer_end_behavior||"continue"}),E(null),n()}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastCloseSessFailed"),!1)}finally{K.disabled=!1}}}async function P(){try{let N=B(),K=await fetch("/admin/session/current",{credentials:"same-origin"});if(!K.ok)return;let Q=await K.json();if(!x(N))return;C(Q),E(Q)}catch{}}function L(){R||(P(),R=setInterval(P,1e4))}function k(){B(),clearInterval(R),clearInterval(M),R=M=null}let m=null,y=null,u=0;function s(){let N=document.querySelector("[data-overlay-pill]"),K=y;if(!N||!K)return;let Q=K.live&&K.count>0;N.classList.toggle("is-on",!!Q),N.classList.toggle("is-off",!Q);let se=N.querySelector("[data-overlay-pill-state]");if(se){let z=K.live==null?"uiDisplayUnavailable":K.live?K.count===0?"uiDisplayDisconnected":"statusOn":"statePaused",q=ServerI18n.t(z);se.dataset.i18n=z,se.textContent!==q&&(se.textContent=q)}}async function a(){document.querySelector("[data-overlay-pill]")&&await i(!1)}function t(){s();let N=document.querySelector("[data-cockpit-overlay]"),K=window.AdminOverlayControl,Q=y;if(!N||!K||!Q)return;N.classList.toggle("is-on",Q.live&&Q.count>0);let se=(S,U)=>{S.textContent!==U&&(S.textContent=U)},z=N.querySelector("[data-cockpit-status]");z&&se(z,K.statusText(Q.live,Q.count));let q=N.querySelector("[data-cockpit-lost]");q&&(q.hidden=!Q.lost,Q.lost&&se(q.querySelector("[data-cockpit-lost-text]"),ServerI18n.t("stageLost",{n:Q.lost})));let h=N.querySelector('[data-cockpit-action="toggle"]');h&&(h.disabled=Q.live==null,h.dataset.i18n=h.disabled?"uiDisplayRetrying":K.toggleKey(Q.live),se(h,ServerI18n.t(h.dataset.i18n)),h.dataset.next=h.disabled?"":Q.live?"standby":"live")}async function n(){let N=document.querySelector("[data-cockpit-overlay]");!N||N.offsetParent===null||await i()}let d=0,l=35e3;function p(){Date.now()-d<l||n()}let e=0;async function i(N=!0){let K=u,Q=++e,se=null,z;try{let h=await fetch("/overlay_status",{credentials:"same-origin"});if(h.ok){let S=await h.json();Number.isInteger(S.overlay_count)&&S.overlay_count>=0&&(se=S.overlay_count),z=S.mode}}catch{}if(N&&z!=="live"&&z!=="standby")try{let h=await fetch("/admin/broadcast/status",{credentials:"same-origin"});h.ok&&(z=(await h.json()).mode)}catch{}if(K!==u||Q!==e)return;let q=z==="live"||z==="standby";y={live:q?z==="live":y?.live??null,count:q?se:se??y?.count??null,lost:y?.lost??0},t()}document.addEventListener("admin-overlay-state",N=>{d=Date.now();let K=N&&N.detail||{};K.session&&K.session.id!==g?.id&&(B(),C(K.session),P()),u+=1,y={live:K.live??null,count:K.count===void 0?y?.count??null:K.count,lost:K.lost===void 0||K.lost===null?y?.lost??0:K.lost},t()});let r=null;function v(N){if(N!==r&&(r=N,k(),clearInterval(m),m=null,!!N)){if(N!=="live"){N!=="overlay"&&a();return}D(),o(),document.getElementById("admin-session-banner")&&L(),n(),m=setInterval(p,5e3)}}document.addEventListener("admin-panel-rendered",()=>v(null)),document.addEventListener("admin-route-applied",N=>{v(document.hidden?null:N.detail.route),N.detail.route==="live"&&t()}),document.addEventListener("visibilitychange",()=>{let N=document.querySelector(".admin-dash-grid")?.dataset.activeRoute;v(document.hidden?null:N)});function D(){let N=document.querySelector("[data-cockpit-overlay]");if(!N||N.dataset.bound)return;N.dataset.bound="1",N.addEventListener("click",async se=>{let z=se.target.closest("[data-cockpit-action]");if(!z)return;let q=z.dataset.cockpitAction;if(q==="clear"){window.AdminOverlayControl?.clearScreen();return}q==="toggle"&&(await window.AdminOverlayControl?.setDisplay(z.dataset.next==="live"),n())});let K=N.parentElement&&N.parentElement.querySelector('[data-cockpit-action="idle-qr"]');K&&K.addEventListener("click",A);let Q=N.parentElement&&N.parentElement.querySelector('[data-cockpit-action="poll"]');Q&&Q.addEventListener("click",()=>{location.hash="#/polls"})}async function A(){let N;try{let z=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!z.ok)throw new Error("HTTP "+z.status);N=await z.json()}catch{window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1);return}let K=document.createElement("div"),Q=document.createElement("div");if(Q.className="admin-soh-qr",Q.innerHTML=N.svg,K.appendChild(Q),N.source==="unavailable"){let z=document.createElement("p");z.className="admin-soh-urlwarn",z.textContent=N.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:N.blocked_host}):ServerI18n.t("joinUrlLocalOnly"),K.appendChild(z)}await window.HudConfirm?.open({icon:"\u25A6",titleText:N.url,body:K,severity:"info",confirmLabel:ServerI18n.t("copyBtn"),cancelLabel:ServerI18n.t("close"),width:360})&&window.AdminUtils.copyText(N.url)}window.AdminDashboard={refreshSidebarBadges:w,refreshSessionBanner:P,startSessionPolling:L,stopSessionPolling:k,refreshCockpitOverlay:n,renderCockpitOverlay:t}})()});var Lt=Se(()=>{(function(){"use strict";let c="sec-viewer-config-defaults",f="sec-overlay-layout",o="sec-viewer-config-limits",b=["sec-themes",c,"sec-viewer-theme",o],M=["sec-color","sec-opacity","sec-fontsize","sec-speed","sec-fontfamily","sec-layout"],T=window.AdminUtils&&window.AdminUtils.escapeHtml||function(H){return String(H).replace(/[&<>"']/g,function(J){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[J]})},B=window.DANMU_CONFIG?.settingRanges||{},x=Object.fromEntries(Object.entries({Opacity:{min:20,max:100,step:1,unit:"%"},FontSize:{min:16,max:64,step:2,unit:"px"},Speed:{min:.5,max:3,step:.1,unit:"\xD7"}}).map(([H,J])=>{let Y=B[H]||{};return[H,{...J,min:Number.isFinite(Number(Y.min))?Number(Y.min):J.min,max:Number.isFinite(Number(Y.max))?Number(Y.max):J.max}]})),j=[16,20,32,44,64],E=window.DANMU_CONFIG?.defaultColorPalette||[],_=[{value:"scroll",labelKey:"layoutPresetScroll",icon:"\u2192"},{value:"top_fixed",labelKey:"layoutPresetTop",icon:"\u2580"},{value:"bottom_fixed",labelKey:"layoutPresetBottom",icon:"\u2584"},{value:"float",labelKey:"layoutPresetCenter",icon:"\u25A0"},{value:"rise",labelKey:"layoutPresetSide",icon:"\u258C"}],w={stroke:[{value:"none",labelKey:"themeStrokeNone"},{value:"thin",labelKey:"themeStrokeThin"},{value:"thick",labelKey:"themeStrokeThick"}],shadow:[{value:"none",labelKey:"themeShadowNone"},{value:"soft",labelKey:"themeShadowSoft"},{value:"strong",labelKey:"themeShadowStrong"}]};function g(H,J){if(window.ServerI18n&&typeof window.ServerI18n.t=="function"){let Y=window.ServerI18n.t(H,J);if(Y&&Y!==H)return Y}return H}let R={};function I(H){if(R[H]!=null)return R[H];let J=x[H];return J?J.step:1}function C(H,J){R[H]=Number(J)||I(H)}let $={options:null,fonts:[],allowlistEdit:{},paletteBusy:!1,paletteDraft:"#38BDF8",paletteInvalid:!1,palettePreview:null,paletteNotice:null},P=[{value:"png",label:"PNG"},{value:"jpg",label:"JPG"},{value:"gif",label:"GIF"},{value:"webp",label:"WebP"}],L=["Color","FontFamily","Layout"];function k(H){return L.indexOf(H)!==-1}function m(H){let J=$.options&&$.options[H],Y=J&&J[1];return Array.isArray(Y)?Y.slice():[]}function y(H){return H==="Color"?E.map(J=>J.replace(/^#/,"").toUpperCase()):H==="Layout"?_.map(J=>J.value):H==="FontFamily"?($.fonts&&$.fonts.length?$.fonts:["NotoSansTC","Inter"]).map(Y=>typeof Y=="string"?Y:Y.name||Y.family||"").filter(Boolean):[]}function u(H,J){return H==="Color"?String(J||"").replace(/^#/,"").toUpperCase():String(J||"")}function s(){return`
      <div id="${c}" class="admin-dsp2-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-dsp2-grid">
          <div class="admin-dsp2-list" id="dsp2-list">
            <div class="admin-dsp2-list-head" aria-hidden="true">
              <span>${T(g("displayColParam"))}</span>
              <span>${T(g("displayColValue"))}</span>
              <span class="admin-dsp2-list-head-right">${T(g("displayColAudience"))}</span>
            </div>
            <div id="dsp2-rows">
              ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):T(g("loading"))}
            </div>
          </div>

          <div class="admin-dsp2-rail">
            <div class="admin-dsp2-card admin-dsp2-preview" id="dsp2-preview">
              <div class="admin-dsp2-preview-head">
                <span class="admin-ui-monolabel">${T(g("mlLivePreview"))}</span>
              </div>
              <div class="admin-dsp2-preview-stage" data-preview-stage>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-1" data-preview-pill="1">
                  <span class="admin-dsp2-preview-tag">@guest1</span>
                  <span data-preview-text>${T(g("displayPreviewSample1"))}</span>
                </div>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-2" data-preview-pill="2">
                  <span class="admin-dsp2-preview-tag">@guest2</span>
                  <span>${T(g("displayPreviewSample2"))}</span>
                </div>
              </div>
              <div class="admin-dsp2-preview-foot">
                <span data-preview-foot-l>\u2014</span>
                <span data-preview-foot-r>\u2014</span>
              </div>
            </div>
            <!-- \u6BCF\u4E00\u6B21\u8B8A\u66F4\u90FD\u76F4\u63A5\u5B58\uFF0C\u6C92\u6709\u300C\u5957\u7528\u300D\u9215\uFF1B\u9019\u88E1\u53EA\u5269\u9084\u539F\u3002\u532F\u51FA\u5728\u7CFB\u7D71 \u203A \u532F\u51FA\u8207\u5099\u4EFD\u7684\u300C\u8A2D\u5B9A\u300D\uFF082026-12-24\uFF0CD10\uFF09\u3002 -->
            <div class="admin-dsp2-actions">
              <button type="button" class="admin-dsp2-btn admin-dsp2-btn-ghost" id="dsp2-revert">
                \u21BA ${T(g("displayDeployRevert"))}
              </button>
            </div>
          </div>
        </div>

        <!-- \u89C0\u773E\u5916\u90E8\u5716\u7247\uFF085.8.0\uFF09\u3002\u9810\u8A2D\u95DC\u9589\uFF1B\u5224\u65B7\u5728\u4F3A\u670D\u5668\uFF08/fire\uFF09\uFF0C\u9019\u88E1\u53EA\u8B80\u5BEB
             /admin/viewer-images\u3002\u95DC\u9589\u6642\u7DB2\u7AD9\u8207\u683C\u5F0F\u5169\u5217\u6536\u8D77\u4F86\u3002 -->
        <div id="viewer-images-group">
          <div class="admin-ui-group-label">${T(g("viGroupLabel"))}</div>
          <div class="admin-ui-group">
            <label class="admin-ui-group-row" for="viewer-images-enabled">
              <span class="lbl">${T(g("viAllowExternal"))}</span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" id="viewer-images-enabled" data-vi-toggle />
              </span>
            </label>
            <div class="admin-ui-group-row is-tall admin-vi-row" data-vi-row style="display:none">
              <label class="lbl" for="viewer-images-hosts">${T(g("viHosts"))}</label>
              <span class="val admin-vi-hosts">
                <textarea id="viewer-images-hosts" class="admin-ui-input" rows="3" spellcheck="false"
                  autocapitalize="off" autocomplete="off"
                  placeholder="${T(g("viHostsPlaceholder"))}"></textarea>
              </span>
            </div>
            <div class="admin-ui-group-row admin-vi-row" data-vi-row style="display:none" role="group"
                 aria-labelledby="viewer-images-ext-label">
              <span class="lbl" id="viewer-images-ext-label">${T(g("viExtensions"))}</span>
              <span class="val admin-vi-exts" id="viewer-images-extensions">
                ${P.map(H=>`
                <label class="admin-vi-ext">
                  <input type="checkbox" class="admin-ui-checkbox" data-vi-ext="${H.value}" />
                  <span>${H.label}</span>
                </label>`).join("")}
              </span>
            </div>
          </div>
        </div>
      </div>`}function a(){return`
      <details id="${f}" class="admin-dsp2-fold lg:col-span-2" data-dsp-fold data-tpl="C">
        <summary class="admin-ui-page-title">${T(g("overlayLayoutFoldTitle"))}</summary>
        <div class="admin-dsp2-page hud-page-stack">
          <div class="admin-ui-group-label">${T(g("dlGroupLayout"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${T(g("dlMaxTracks"))}
                <span class="sub">${T(g("dlMaxTracksHint"))}</span>
              </span>
              <span class="val admin-ui-stepper" data-dl-stepper="max_tracks">
                <button type="button" data-dl-step="-1">\u2212</button>
                <span class="stepper-val" data-dl-value="max_tracks">\u2014</span>
                <button type="button" data-dl-step="1">+</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${T(g("dlAvoidOverlap"))}
                <span class="sub">${T(g("dlAvoidOverlapHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="avoid_overlap" />
              </span>
            </div>
          </div>

          <div class="admin-ui-group-label">${T(g("dlGroupArea"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${T(g("dlAreaTop"))}</span>
              <span class="val">
                <input type="range" min="0" max="90" step="5" data-dl-range="area_top" />
                <span class="stepper-val" data-dl-value="area_top">\u2014</span>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${T(g("dlAreaHeight"))}</span>
              <span class="val">
                <input type="range" min="10" max="100" step="5" data-dl-range="area_height" />
                <span class="stepper-val" data-dl-value="area_height">\u2014</span>
              </span>
            </div>
          </div>

          <!-- \u6295\u5F71\u5B89\u5168\u5340\u8207\u6DFA\u5E95\u63CF\u908A\uFF08\u8A2D\u8A08\u7A3F 16 \xB7 OS1\uFF0FOS2\uFF09\u3002 -->
          <div class="admin-ui-group-label">${T(g("dlGroupStage"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${T(g("dlSafeArea"))}
                <span class="sub">${T(g("dlSafeAreaHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="safe_area">
                <button type="button" data-dl-opt="0">0%</button>
                <button type="button" data-dl-opt="5">5%</button>
                <button type="button" data-dl-opt="8">8%</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${T(g("dlStrokeMode"))}
                <span class="sub">${T(g("dlStrokeModeHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="stroke_mode">
                <button type="button" data-dl-opt="auto">${T(g("dlStrokeAuto"))}</button>
                <button type="button" data-dl-opt="always">${T(g("dlStrokeAlways"))}</button>
                <button type="button" data-dl-opt="never">${T(g("dlStrokeNever"))}</button>
              </span>
            </div>
            <!-- 2026-09-08\uFF1A\u6253\u5B57\u6295\u7968\u6703\u8B93\u5927\u87A2\u5E55\u51FA\u73FE\u4E00\u6574\u7247 A / B / C / D\u3002\u4E0D\u85CF\u8D77\u4F86\uFF0C
                 \u800C\u662F\u8ABF\u6697\u3002\u4E00\u6B21\u6309\u4E0B\u5373\u6295\u7968\uFF08POST /poll/vote\uFF09\u4E0D\u7522\u751F\u5F48\u5E55\uFF0C\u4E0D\u53D7\u5F71\u97FF\u3002 -->
            <div class="admin-ui-group-row">
              <span class="lbl">${T(g("dlDimPollVotes"))}
                <span class="sub">${T(g("dlDimPollVotesHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="dim_poll_votes" />
              </span>
            </div>
            <div class="admin-ui-group-row is-tall" data-dl-row="poll_vote_opacity">
              <span class="lbl">${T(g("dlPollVoteOpacity"))}
                <span class="sub">${T(g("dlPollVoteOpacityHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="poll_vote_opacity">
                <button type="button" data-dl-opt="15">15%</button>
                <button type="button" data-dl-opt="25">25%</button>
                <button type="button" data-dl-opt="40">40%</button>
              </span>
            </div>
          </div>
        </div>
      </details>`}let t=[{key:"Opacity",labelKey:"displayLabelOpacity",kind:"slider",fmt:H=>`${Math.round(H)}%`},{key:"FontSize",labelKey:"displayLabelFontSize",kind:"size",fmt:H=>`${H}px`},{key:"Speed",labelKey:"displayLabelSpeed",kind:"slider",fmt:H=>`${(+H).toFixed(1)}\xD7`},{key:"Color",labelKey:"displayLabelColor",kind:"color",fmt:H=>`#${String(H||"").replace(/^#/,"").toUpperCase()||"\u2014"}`},{key:"FontFamily",labelKey:"displayLabelFontFamily",kind:"pick",fmt:H=>H||"\u2014"},{key:"Layout",labelKey:"displayLabelLayout",kind:"pick",fmt:H=>n(H)},{key:"Effects",labelKey:"displayLabelEffect",kind:"effects",fixed:!0},{key:"stroke",labelKey:"themeDetailStroke",kind:"theme",fixed:!0},{key:"shadow",labelKey:"themeDetailShadow",kind:"theme",fixed:!0}];function n(H){let J=_.find(Y=>Y.value===H);return J?g(J.labelKey):H||"\u2014"}function d(H){let J=window.AdminThemes;return J&&typeof J.segOf=="function"?J.segOf(H):null}function l(H){let J=$.options||{};if(H.kind==="theme")return!1;if(H.kind==="effects")return!J.Effects||J.Effects[0]!==!1;let Y=J[H.key];return!!(Y&&Y[0]!==!1)}function p(H){let J=window.AdminThemes,Y=J&&typeof J.styleDefaults=="function"?J.styleDefaults():null;return Y&&Y[H]||null}function e(H){let J=p(H);return J&&J.source==="theme"?J.value:($.options&&$.options[H]||[])[3]}function i(H){if(H.key!=="Color"&&H.key!=="FontFamily")return"";let J=p(H.key);return J?J.source==="theme"?`<span class="admin-ui-chip" data-source-chip="theme">${T(g("styleFromTheme"))}</span>`:J.rejected?`<span class="admin-ui-chip is-warn" data-source-chip="rejected"
        title="${T(String(J.theme_value||""))}">${T(g("styleThemeValueUnused"))}</span>`:"":""}function r(H){let J=l(H),Y=v(H);return(Y?`<div class="admin-dsp2-value-badge ${J?"is-on":""}" data-value-badge>${T(Y)}</div>`:"")+i(H)}function v(H){if(H.key==="Color"||H.key==="FontFamily")return H.fmt(e(H.key));if(H.kind==="theme"){let oe=d(H.key),ge=w[H.key].find(we=>we.value===oe);return ge?g(ge.labelKey):"\u2014"}if(H.kind==="effects")return"";let Y=($.options&&$.options[H.key]||[])[3];return H.fmt?H.fmt(Y):Y!=null?String(Y):"\u2014"}function D(H,J){let Y=J[3],oe=x[H.key],ge=l(H);if(H.kind==="slider"){let we=oe,ye=Y!=null?Number(Y):we.min,Ie=isFinite(ye)?ye:we.min,Fe=(Ie-we.min)/Math.max(1e-6,we.max-we.min)*100,Le=T(g(H.labelKey));return`
        <div class="admin-dsp2-track" data-track="${H.key}">
          <input type="number" class="admin-dsp2-num" data-num-key="${H.key}" data-num-index="3"
            aria-label="${Le}"
            min="${we.min}" max="${we.max}" step="${I(H.key)}" value="${T(String(Ie))}" />
          <div class="admin-dsp2-slider">
            <div class="admin-dsp2-slider-track">
              <div class="admin-dsp2-slider-fill" style="width:${Fe.toFixed(2)}%"></div>
              <div class="admin-dsp2-slider-thumb" style="left:calc(${Fe.toFixed(2)}% - 8px)"></div>
            </div>
            <input type="range" class="admin-dsp2-range" data-range-key="${H.key}" aria-label="${Le}"
              min="${we.min}" max="${we.max}" step="${I(H.key)}" value="${T(String(Ie))}" />
            <div class="admin-dsp2-slider-axis">
              <span>${we.min}${we.unit}</span><span>${we.max}${we.unit}</span>
            </div>
          </div>
        </div>`}if(H.kind==="size"){let we=Number(Y);return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${j.map(ye=>{let Ie=we===ye;return`<button type="button" class="admin-dsp2-fchip ${Ie?"is-active":""}"
              data-chip-key="FontSize" data-chip-value="${ye}" aria-pressed="${Ie}">${ye}</button>`}).join("")}
        </div>`}if(H.kind==="color"){let we="#"+String(Y||"FFFFFF").replace(/^#/,"").toUpperCase();return`
        <div class="admin-dsp2-swatches">
          ${q().map(ye=>{let Ie=ye.slice(1),Fe=ye.toUpperCase()===we;return`<button type="button" class="admin-dsp2-swatch ${Fe?"is-active":""}"
              data-chip-key="Color" data-chip-value="${Ie}"
              style="background:${ye}" aria-label="${ye}" aria-pressed="${Fe}"></button>`}).join("")}
          <label class="admin-dsp2-swatch-custom" title="${T(g("specificColor"))}">
            <span class="sr-only">${T(g("specificColor"))}</span>
            <input type="color" data-num-key="Color" data-num-index="3"
              value="${T(we)}" />
          </label>
        </div>
      `}if(H.key==="FontFamily"){let we=($.fonts&&$.fonts.length?$.fonts:["NotoSansTC","Inter"]).map(Te=>{let Pe=typeof Te=="string"?Te:Te.name||Te.family||"",Oe=typeof Te=="string"?Te:Te.label||Te.name||Te.family||"";return{value:Pe,label:Oe}}).filter(Te=>Te.value),ye=String(Y||""),Ie=ge&&!!$.allowlistEdit.FontFamily,Fe=Ie?$.allowlistEdit.FontFamily:new Set(m("FontFamily").map(Te=>u("FontFamily",Te))),Le=!Ie&&Fe.size===0;return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${we.map(Te=>{let Pe=Te.value===ye,Oe=Ie?Fe.has(Te.value):Le||Fe.has(Te.value),He=["admin-dsp2-tchip",Pe?"is-active":"",Ie?"is-editing":"",ge&&!Oe?"is-blocked":""].filter(Boolean).join(" "),Ge=Ie?`data-allow-key="FontFamily" data-allow-value="${T(Te.value)}"`:`data-chip-key="FontFamily" data-chip-value="${T(Te.value)}"`;return`<button type="button" class="${He}" ${Ge}
              aria-pressed="${Ie?Oe?"true":"false":Pe?"true":"false"}">
              ${Ie?`<span class="admin-dsp2-allow-mark">${Oe?"\u2713 ":""}</span>`:""}${T(Te.label)}
            </button>`}).join("")}
          <a class="admin-dsp2-link" href="#/assets/fonts">${T(g("adminRouteTitle_fonts"))} \u203A</a>
        </div>
        ${A(H)}
      `}if(H.key==="Layout"){let we=String(Y||"scroll"),ye=ge&&!!$.allowlistEdit.Layout,Ie=ye?$.allowlistEdit.Layout:new Set(m("Layout").map(Le=>u("Layout",Le))),Fe=!ye&&Ie.size===0;return`
        <div class="admin-dsp2-tiles">
          ${_.map(Le=>{let Te=Le.value===we,Pe=ye?Ie.has(Le.value):Fe||Ie.has(Le.value),Oe=["admin-dsp2-tile",Te?"is-active":"",ye?"is-editing":"",ge&&!Pe?"is-blocked":""].filter(Boolean).join(" "),He=ye?`data-allow-key="Layout" data-allow-value="${Le.value}"`:`data-chip-key="Layout" data-chip-value="${Le.value}"`;return`<button type="button" class="${Oe}" ${He}
              aria-pressed="${ye?Pe?"true":"false":Te?"true":"false"}">
              <span class="admin-dsp2-tile-icon" aria-hidden="true">${Le.icon}</span>
              <span class="admin-dsp2-tile-label">${g(Le.labelKey)}</span>
              ${ye?`<span class="admin-dsp2-allow-mark">${Pe?"\u2713":""}</span>`:""}
            </button>`}).join("")}
        </div>
        ${A(H)}
      `}if(H.kind==="effects")return`<a class="admin-dsp2-link" href="#/effects">${T(g("adminNavEffects"))} \u203A</a>`;if(H.kind==="theme"){let we=d(H.key);return`
        <span class="admin-ui-seg admin-dsp2-seg" data-theme-seg="${H.key}" role="group"
              aria-label="${T(g(H.labelKey))}">
          ${w[H.key].map(ye=>{let Ie=ye.value===we;return`<button type="button" data-theme-opt="${ye.value}" class="${Ie?"is-active":""}"
              aria-pressed="${Ie?"true":"false"}">${T(g(ye.labelKey))}</button>`}).join("")}
        </span>`}return""}function A(H){if(!k(H.key)||!l(H))return"";let J=!!$.allowlistEdit[H.key],Y=m(H.key),oe=y(H.key).length||0,ge=Y.length>0?g("displayAllowSummaryPartial",{n:Y.length,total:oe,label:N(H.key)}):g("displayAllowSummaryAll",{total:oe});return`
      <div class="admin-dsp2-allow-controls" data-allow-controls="${H.key}">
        <span class="admin-dsp2-allow-summary" data-allow-summary="${H.key}">${T(ge)}</span>
        ${J?`
          <button type="button" class="admin-dsp2-allow-btn is-apply" data-allow-action="apply" data-allow-key="${H.key}">${T(g("displayApply"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-cancel" data-allow-action="cancel" data-allow-key="${H.key}">${T(g("cancel"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-clear" data-allow-action="clear" data-allow-key="${H.key}">${T(g("displayAllowAllBtn"))}</button>
        `:`
          <button type="button" class="admin-dsp2-allow-btn" data-allow-action="edit" data-allow-key="${H.key}">${T(g("displayEditAllowlistTitle"))}</button>
        `}
      </div>`}function N(H){return g(H==="Color"?"displayLabelColor":H==="FontFamily"?"displayLabelFontFamily":H==="Layout"?"displayLabelLayout":"displayLabelOption")}function K(H,J){if(H.kind!=="slider"&&H.kind!=="size"||!l(H))return"";let Y=x[H.key],oe=J[1]!=null?J[1]:Y.min,ge=J[2]!=null?J[2]:Y.max,we=I(H.key),ye=(Ie,Fe,Le,Te)=>`
        <label class="admin-dsp2-band-cell">
          <span class="admin-ui-monolabel">${T(g(Ie))}</span>
          <span class="admin-dsp2-band-input">
            <input type="number" data-num-key="${H.key}" data-num-index="${Fe}" ${Te}
              value="${T(String(Le))}" />
            ${Y.unit?`<span>${Y.unit}</span>`:""}
          </span>
        </label>`;return`
      <div class="admin-dsp2-band">
        ${ye("displayMinAudience",1,oe,`min="${Y.min}" max="${Y.max}" step="${we}"`)}
        ${ye("displayMaxAudience",2,ge,`min="${Y.min}" max="${Y.max}" step="${we}"`)}
        ${H.kind==="size"?`<p class="admin-dsp2-band-note">${T(g("displaySizeBandNote"))}</p>`:ye("mlStep","step",we,'min="0.1" step="0.1"')}
      </div>`}function Q(H){let J=l(H),Y=T(window.AdminUtils.withNote(g(H.labelKey),g("displayColAudience"))),oe=T(g(J?"displayCustomizable":"displayLocked")),ge=H.fixed?`disabled aria-disabled="true" data-fixed-toggle="${H.key}"`:`data-toggle-key="${H.key}"`;return`
      <button type="button" class="admin-dsp2-pill ${J?"is-on":""}" ${ge}
        aria-pressed="${J?"true":"false"}" aria-label="${Y}">
        <span class="admin-dsp2-pill-track" aria-hidden="true"><span class="admin-dsp2-pill-thumb"></span></span>
        <span class="admin-dsp2-pill-label">${oe}</span>
      </button>`}function se(H){let J=$.options&&$.options[H.key]||[!1,"","",""],Y=l(H),oe=H.kind==="color"&&Y?'<div class="admin-dsp2-row-ext admin-color-palette" data-row-ext="Color" data-admin-color-palette></div>':"";return`
      <div class="admin-dsp2-row ${Y?"is-on":"is-off"} ${H.fixed?"is-fixed":""}" data-row-key="${H.key}">
        <div class="admin-dsp2-cell-label">
          <div class="admin-dsp2-cell-label-name">${T(g(H.labelKey))}</div>
          <div class="admin-dsp2-cell-badges" data-row-badges>${r(H)}</div>
        </div>
        <div class="admin-dsp2-cell-center">
          <div class="admin-dsp2-picker" data-picker-host>${D(H,J)}</div>
          <div class="admin-dsp2-band-host" data-band-host>${K(H,J)}</div>
        </div>
        <div class="admin-dsp2-cell-toggle">${Q(H)}</div>
      </div>${oe}`}function z(){let H=document.getElementById("dsp2-rows");if(H){if(!$.options){H.innerHTML=`${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):T(g("loading"))}`;return}H.innerHTML=t.map(se).join(""),O(),ae()}}function q(){let H=m("Color");return[...new Set((H.length?H:E).map(J=>"#"+String(J).replace(/^#/,"").toUpperCase()).filter(J=>/^#[0-9A-F]{6}$/.test(J)))]}function h(H){let J=H.slice(1).match(/.{2}/g).map(Y=>{let oe=parseInt(Y,16)/255;return oe<=.04045?oe/12.92:((oe+.055)/1.055)**2.4});return J[0]*.2126+J[1]*.7152+J[2]*.0722>.179?"var(--slate-950)":"var(--color-white)"}function S(H,J="error"){$.paletteNotice={message:H,type:J};let Y=document.querySelector("[data-palette-feedback]");Y&&(Y.textContent=H,Y.classList.toggle("is-error",J==="error"))}function U(H,J=!0){let Y=document.querySelector("[data-admin-color-palette]"),oe=Y?.querySelector("[data-palette-preview-text]");!oe||!/^#[0-9A-F]{6}$/i.test(H)||($.palettePreview=H.toUpperCase(),oe.style.color=H,Y.querySelector("[data-palette-preview-code]").textContent=H.toUpperCase(),Y.querySelectorAll("[data-palette-preview]").forEach(ge=>{let we=ge.dataset.palettePreview===H.toUpperCase();ge.setAttribute("aria-pressed",String(we)),ge.closest(".admin-color-palette-chip").classList.toggle("is-previewing",we)}),J&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(oe.getAnimations().forEach(ge=>ge.cancel()),oe.animate([{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.7,.2,1)"})))}function O(){let H=document.querySelector("[data-admin-color-palette]");if(!H||!$.options)return;let J=q(),Y=($.options.ViewerColorPicker||[!0])[0]!==!1,oe=$.paletteBusy?"disabled":"",ge=$.palettePreview||J[0],we=T($.paletteDraft),ye=$.paletteNotice;H.setAttribute("aria-busy",String($.paletteBusy)),H.innerHTML=`
      <div class="admin-color-palette-head">
        <div>
          <h3 class="admin-color-palette-title">${T(g("viewerPaletteTitle"))}</h3>
          <p class="admin-color-palette-note">${T(g("viewerPaletteHint"))}</p>
        </div>
        <span class="admin-color-palette-count"><strong data-palette-count>${J.length}</strong><span>${T(g("viewerPaletteCountUnit"))}</span></span>
      </div>
      <div class="admin-color-palette-body">
        <div class="admin-color-palette-editor">
          <div class="admin-color-palette-list">
            ${J.map((Ie,Fe)=>`<div class="admin-color-palette-chip" style="--palette-color:${Ie};--palette-ink:${h(Ie)}">
              <button type="button" class="admin-color-palette-sample" data-palette-preview="${Ie}"
                aria-label="${T(g("viewerPalettePreviewColor",{color:Ie}))}" aria-pressed="${Ie===ge}" ${oe}>
                <span class="admin-color-palette-number" aria-hidden="true">${String(Fe+1).padStart(2,"0")}</span>
                <span class="admin-color-palette-tick" aria-hidden="true">\u2713</span>
              </button>
              <code>${Ie}</code>
              <button type="button" class="admin-color-palette-remove" data-palette-remove="${Ie}" ${J.length<=1?"disabled":oe}
                aria-label="${T(g("viewerPaletteRemove",{color:Ie}))}"><span aria-hidden="true">\xD7</span></button>
            </div>`).join("")}
          </div>
          <div class="admin-color-palette-compose">
            <label class="admin-color-palette-compose-label" for="adminPaletteHex">${T(g("viewerPaletteAdd"))}</label>
            <div class="admin-color-palette-add">
              <label class="admin-color-palette-picker">
                <span class="sr-only">${T(g("viewerCustomColor"))}</span>
                <input type="color" value="${/^#[0-9A-F]{6}$/i.test($.paletteDraft)?we:"#38bdf8"}" data-palette-picker ${oe} />
              </label>
              <input id="adminPaletteHex" class="admin-color-palette-code" type="text" data-palette-hex value="${we}"
                ${$.paletteInvalid?'aria-invalid="true"':""}
                placeholder="#RRGGBB" maxlength="7" spellcheck="false" autocomplete="off" ${oe} />
              <button type="button" class="admin-color-palette-add-btn" data-palette-add ${J.length>=64?"disabled":oe}>
                <span aria-hidden="true">\uFF0B</span> ${T(g("viewerPaletteAdd"))}
              </button>
            </div>
            <p class="admin-color-palette-note">${T(g(J.length>=64?"viewerPaletteLimit":"viewerPaletteMinimum"))}</p>
            <p class="admin-color-palette-feedback ${ye?.type==="error"?"is-error":""}" data-palette-feedback role="status" aria-live="polite">${ye?T(ye.message):""}</p>
          </div>
        </div>
        <aside class="admin-color-palette-aside">
          <div class="admin-color-palette-stage">
            <div class="admin-color-palette-stage-head"><span>${T(g("viewerPalettePreview"))}</span><span class="admin-color-palette-stage-dot" aria-hidden="true"></span></div>
            <div class="admin-color-palette-stage-content"><span data-palette-preview-text>${T(g("viewerPreviewSample"))}</span></div>
            <div class="admin-color-palette-stage-foot"><span data-palette-preview-code>${ge}</span></div>
          </div>
          <p class="admin-color-palette-note admin-color-palette-preview-hint">${T(g("viewerPalettePreviewHint"))}</p>
          <label class="admin-color-palette-policy">
            <span><strong>${T(g("viewerPaletteAllowPicker"))}</strong>
              <span class="admin-color-palette-note">${T(g("viewerPaletteAllowPickerHint"))}</span></span>
            <span class="admin-color-palette-switch">
              <input type="checkbox" data-viewer-color-picker ${Y?"checked":""} ${oe} />
              <span class="admin-color-palette-switch-track" aria-hidden="true"></span>
            </span>
          </label>
          <div class="admin-color-palette-sync" role="status"><span aria-hidden="true"></span><span data-palette-sync-status>${T(g("viewerPaletteSync"))}</span></div>
        </aside>
      </div>`,U(ge,!1)}async function W(H,J){if($.paletteBusy)return;let Y=document.querySelector("[data-admin-color-palette]");$.paletteBusy=!0,Y.setAttribute("aria-busy","true"),Y.querySelector("[data-palette-sync-status]").textContent=g("viewerPaletteSaving"),Y.querySelectorAll("input, button").forEach(we=>{we.disabled=!0});let oe=await $e("Color",H);$.paletteBusy=!1,$.paletteNotice={type:oe?"success":"error",message:g(oe?"viewerPaletteSaved":"updateFailed")},oe&&J&&($.palettePreview=J),O(),(J&&oe?Y.querySelector(`[data-palette-preview="${J}"]`):Y.querySelector("[data-palette-hex]"))?.focus({preventScroll:!0})}function Z(H,J){let Y=$.options&&$.options[H];return Y&&Y[3]!=null?Y[3]:J}function ae(){let H=document.querySelector("[data-preview-stage]"),J=document.querySelector("[data-preview-pill='1']"),Y=document.querySelector("[data-preview-pill='2']"),oe=document.querySelector("[data-preview-foot-l]"),ge=document.querySelector("[data-preview-foot-r]");if(!H||!J||!Y||!$.options)return;let we=Number(Z("FontSize",32)),ye=Number(Z("Opacity",92)),Ie=Number(Z("Speed",1)),Fe="#"+String(e("Color")||Z("Color","7DD3FC")).replace(/^#/,""),Le=String(e("FontFamily")||Z("FontFamily","NotoSansTC")),Te=String(Z("Layout","scroll")),Pe=Math.min(we,36),Oe=Math.max(0,Math.min(100,ye))/100,He=window.AdminThemes&&window.AdminThemes.activeStyles&&window.AdminThemes.activeStyles()||{},Ge=He.textStroke?Math.max(0,Math.min(6,Number(He.strokeWidth)||0)):0,Xe=/^#[0-9a-fA-F]{3,8}$/.test(String(He.strokeColor||""))?He.strokeColor:"#000000",tt=He.textShadow?Math.max(0,Math.min(40,Number(He.shadowBlur)||0)):0;J.style.fontSize=Pe+"px",J.style.color=Fe,J.style.opacity=Oe.toFixed(2),J.style.fontFamily=Le+", system-ui, sans-serif",J.style.webkitTextStroke=Ge?`${Ge}px ${Xe}`:"",J.style.paintOrder=Ge?"stroke fill":"",J.style.textShadow=tt?`0 0 ${tt}px ${Fe}`:"none",Y.style.fontSize=(Pe*.78).toFixed(0)+"px",Y.style.opacity=(Oe*.9).toFixed(2),Y.style.fontFamily=Le+", system-ui, sans-serif",H.dataset.layout=Te,oe&&(oe.textContent=window.AdminUtils.joinList([n(Te),we+"px",(+Ie).toFixed(1)+"\xD7"])),ge&&(ge.textContent=g("displayOpacitySuffix",{n:Math.round(ye)}))}let re=["Color","ViewerColorPicker","FontFamily"];function me(H){re.includes(H)&&window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh()}async function he(H,J){try{let Y=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:H,enabled:!!J})});if(!Y.ok)throw new Error("toggle "+Y.status);Array.isArray($.options[H])||($.options[H]=[!1,"","",""]),$.options[H][0]=!!J,J||delete $.allowlistEdit[H],z(),me(H),H==="ViewerColorPicker"?document.querySelector("[data-viewer-color-picker]")?.focus({preventScroll:!0}):document.querySelector(`[data-toggle-key="${H}"]`)?.focus({preventScroll:!0});let oe=t.find(we=>we.key===H),ge=H==="ViewerColorPicker"?g("viewerPaletteAllowPicker"):oe?g(oe.labelKey):H;window.showToast&&window.showToast(`${ge} ${g("settingsUpdated")}`,!0)}catch(Y){console.warn("[admin-display] toggle failed:",Y),window.showToast&&window.showToast(g("updateFailed"),!1),await X(),z()}}async function xe(H,J,Y){try{let oe=Y;if(H==="Color"){let we=String(oe).replace(/^#/,"");if(!/^[0-9A-Fa-f]{6}$/.test(we)){window.showToast&&window.showToast(g("colorFormatError"),!1);return}oe=we.toUpperCase()}else if(H==="Opacity"||H==="FontSize"||H==="Speed"){oe=H==="Speed"?parseFloat(oe):parseInt(oe,10);let we=x[H];if(Number.isNaN(oe)||we&&(oe<we.min||oe>we.max)){window.showToast&&window.showToast(`${H} ${we.min}\u2013${we.max}`,!1);return}}let ge=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:H,value:oe,index:J})});if(!ge.ok)throw new Error("update "+ge.status);Array.isArray($.options[H])||($.options[H]=[!1,"","",""]),$.options[H][J]=oe,De(H),ae(),me(H)}catch(oe){console.warn("[admin-display] update failed:",oe),window.showToast&&window.showToast(g("updateFailed"),!1)}}async function $e(H,J){try{let Y=await window.csrfFetch(`/admin/options/${encodeURIComponent(H)}/allowlist`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({allowlist:J})});if(!Y.ok)throw new Error("allowlist "+Y.status);let oe=await Y.json().catch(()=>({}));oe&&Array.isArray(oe.option)?$.options[H]=oe.option:Array.isArray($.options[H])&&($.options[H][1]=J.slice()),De(H),ae(),me(H);let ge=y(H).length||0,we=H==="Color"?g("settingsUpdated"):J.length>0?g("displayAllowlistToastPartial",{key:H,n:J.length,total:ge}):g("displayAllowlistToastAll",{key:H});return H!=="Color"&&window.showToast&&window.showToast(we,!0),!0}catch(Y){return console.warn("[admin-display] allowlist failed:",Y),H!=="Color"&&window.showToast&&window.showToast(g("updateFailed"),!1),!1}}function De(H){let J=document.querySelector(`#${c} [data-row-key="${H}"]`);if(!J||!$.options)return;let Y=t.find(ye=>ye.key===H);if(!Y)return;let oe=$.options[H]||[!1,"","",""],ge=oe[3],we=J.querySelector("[data-row-badges]");if(we&&(we.innerHTML=r(Y)),k(H)||Y.kind==="theme"){let ye=J.querySelector("[data-picker-host]");ye&&(ye.innerHTML=D(Y,oe));return}if(H==="FontSize"){J.querySelectorAll(`[data-chip-key="${H}"]`).forEach(Ie=>{let Fe=String(Ie.getAttribute("data-chip-value"))===String(ge??"");Ie.classList.toggle("is-active",Fe),Ie.setAttribute("aria-pressed",Fe?"true":"false")});let ye=J.querySelector("[data-band-host]");ye&&!ye.contains(document.activeElement)&&(ye.innerHTML=K(Y,oe))}if(Y.kind==="slider"){let ye=x[H],Ie=Number(ge??ye.min),Fe=(Ie-ye.min)/Math.max(1e-6,ye.max-ye.min)*100,Le=J.querySelector(".admin-dsp2-slider-fill"),Te=J.querySelector(".admin-dsp2-slider-thumb");Le&&(Le.style.width=Fe.toFixed(2)+"%"),Te&&(Te.style.left=`calc(${Fe.toFixed(2)}% - 8px)`);let Pe=J.querySelector(".admin-dsp2-range");Pe&&document.activeElement!==Pe&&(Pe.value=String(Ie));let Oe=J.querySelector(".admin-dsp2-num");Oe&&document.activeElement!==Oe&&(Oe.value=String(Ie));let He=J.querySelector("[data-band-host]");He&&!He.contains(document.activeElement)&&(He.innerHTML=K(Y,oe))}}async function X(){try{let H=await fetch("/get_settings",{credentials:"same-origin"});if(!H.ok)throw new Error(H.status);$.options=await H.json()}catch(H){console.warn("[admin-display] /get_settings failed:",H),$.options=$.options||{}}}async function ie(){try{let H=await fetch("/fonts",{credentials:"same-origin"});if(!H.ok)throw new Error(H.status);let J=await H.json();$.fonts=Array.isArray(J)?J:J.fonts||[],window.AdminThemes?.setFontOptions?.($.fonts)}catch{$.fonts=["NotoSansTC","Inter"]}}let ce=["Opacity","FontSize","Speed","Color","FontFamily","Layout"],le=["Color","FontFamily","Layout"];function ve(){let H=window.DANMU_CONFIG?.settingDefaults||{},J=window.DANMU_CONFIG?.settingRanges||{},Y=[];for(let oe of ce){let ge=H[oe];if(!Array.isArray(ge)||ge.length<4)return null;if(Y.push({url:"/admin/Set",body:{key:oe,enabled:!!ge[0]}}),le.includes(oe)){if(ge[3]!==""&&ge[3]!=null){let we=oe==="Color"?String(ge[3]).replace(/^#/,"").toUpperCase():ge[3];Y.push({url:"/admin/update",body:{type:oe,value:we,index:3}})}}else{let we=J[oe];if(!we)return null;let ye=Ie=>Math.min(we.max,Math.max(we.min,Number(Ie)));Y.push({url:"/admin/update",body:{type:oe,value:we.min,index:1}}),Y.push({url:"/admin/update",body:{type:oe,value:we.max,index:2}}),Y.push({url:"/admin/update",body:{type:oe,value:ye(ge[3]),index:3}})}}return Y}async function pe(){if(!await window.HudConfirm?.open({icon:"\u21A9",title:g("displayRevertConfirmTitle"),subtitle:g("cfmSubRevertDefaults"),severity:"danger",body:g("displayRevertConfirm"),confirmLabel:g("displayDeployRevert")}))return;let J=!1;try{let Y=ve();if(!Y)throw new Error("server defaults unavailable");for(let oe of Y){let ge=await window.csrfFetch(oe.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(oe.body)});if(!ge||!ge.ok)throw new Error(`${oe.url} ${ge?ge.status:"?"}`)}}catch(Y){J=!0,console.warn("[admin-display] revert failed:",Y)}await X(),z(),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh(),window.showToast&&window.showToast(g(J?"updateFailed":"displayRevertDone"),!J)}function be(H){H.addEventListener("click",J=>{let Y=J.target.closest("[data-palette-preview]");if(Y){U(Y.dataset.palettePreview);return}let oe=J.target.closest("[data-palette-remove]");if(oe){let Le=q();if(Le.length>1){let Te=Le.filter(Pe=>Pe!==oe.dataset.paletteRemove);W(Te,Te.includes($.palettePreview)?$.palettePreview:Te[0])}return}if(J.target.closest("[data-palette-add]")){let Le=H.querySelector("[data-palette-hex]"),Te=String(Le.value).trim().replace(/^#/,"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(Te)){$.paletteInvalid=!0,Le.setAttribute("aria-invalid","true"),S(g("colorFormatError"));return}let Pe=q();if(Pe.includes("#"+Te)){S(g("viewerPaletteDuplicate"));return}Pe.length<64&&W([...Pe,"#"+Te],"#"+Te);return}let ge=J.target.closest("[data-toggle-key]");if(ge){let Le=ge.getAttribute("data-toggle-key"),Te=!!($.options[Le]||[])[0];he(Le,!Te);return}let we=J.target.closest("[data-theme-opt]");if(we){let Le=we.closest("[data-theme-seg]");Le&&window.AdminThemes&&window.AdminThemes.setSeg&&window.AdminThemes.setSeg(Le.getAttribute("data-theme-seg"),we.getAttribute("data-theme-opt"));return}let ye=J.target.closest("[data-allow-action]");if(ye){let Le=ye.getAttribute("data-allow-action"),Te=ye.getAttribute("data-allow-key");if(!Te)return;if(Le==="edit"){let Pe=m(Te).map(Oe=>u(Te,Oe));$.allowlistEdit[Te]=new Set(Pe.length?Pe:y(Te)),De(Te);return}if(Le==="cancel"){delete $.allowlistEdit[Te],De(Te);return}if(Le==="clear"){delete $.allowlistEdit[Te],$e(Te,[]);return}if(Le==="apply"){let Pe=$.allowlistEdit[Te]||new Set,Oe=y(Te),He=Array.from(Pe),Ge=Oe.length>0&&He.length===Oe.length&&Oe.every(Xe=>Pe.has(Xe));delete $.allowlistEdit[Te],$e(Te,Ge?[]:He);return}}let Ie=J.target.closest("[data-allow-key][data-allow-value]");if(Ie){let Le=Ie.getAttribute("data-allow-key"),Te=$.allowlistEdit[Le];if(Te){let Pe=u(Le,Ie.getAttribute("data-allow-value"));Te.has(Pe)?Te.delete(Pe):Te.add(Pe),De(Le)}return}let Fe=J.target.closest("[data-chip-key]");if(Fe){let Le=Fe.getAttribute("data-chip-key"),Te=Fe.getAttribute("data-chip-value");H.querySelectorAll(`[data-chip-key="${Le}"]`).forEach(Pe=>Pe.classList.remove("is-active")),Fe.classList.add("is-active"),xe(Le,3,Te);return}if(J.target.closest("#dsp2-revert")){pe();return}}),H.addEventListener("keydown",J=>{J.key==="Enter"&&J.target.matches("[data-palette-hex]")&&!J.isComposing&&(J.preventDefault(),H.querySelector("[data-palette-add]")?.click())}),H.addEventListener("change",J=>{let Y=J.target;if(!Y)return;if(Y.matches("[data-viewer-color-picker]")){Y.disabled=!0,he("ViewerColorPicker",Y.checked);return}if(Y.closest("[data-vi-toggle]")){Ee({enabled:Y.checked});return}if(Y.closest("[data-vi-ext]")){let Ie=Array.from(H.querySelectorAll("[data-vi-ext]")).filter(Fe=>Fe.checked).map(Fe=>Fe.getAttribute("data-vi-ext"));Ee({extensions:Ie});return}if(Y.id==="viewer-images-hosts"){Ee({hosts:Y.value.split(/[\s,]+/).filter(Boolean)});return}if(Y.classList&&Y.classList.contains("admin-dsp2-range")){xe(Y.getAttribute("data-range-key"),3,Y.value);return}let oe=Y.getAttribute("data-num-key");if(!oe)return;let ge=Y.getAttribute("data-num-index");if(ge==="step"){C(oe,Y.value);let Ie=Y.closest("[data-row-key]"),Fe=t.find(Te=>Te.key===oe),Le=Ie&&Ie.querySelector("[data-band-host]");Le&&Fe&&(Le.innerHTML=K(Fe,$.options[oe]||[])),De(oe);return}let we=parseInt(ge,10);if(Number.isNaN(we))return;let ye=Y.value;oe==="Color"&&(ye=String(ye).replace(/^#/,"").toUpperCase()),xe(oe,we,ye)}),H.addEventListener("input",J=>{let Y=J.target;if(Y){if(Y.matches("[data-palette-picker]")){$.paletteDraft=Y.value.toUpperCase(),$.paletteInvalid=!1;let oe=H.querySelector("[data-palette-hex]");oe.value=$.paletteDraft,oe.removeAttribute("aria-invalid"),S("","success"),U($.paletteDraft);return}if(Y.matches("[data-palette-hex]")){$.paletteDraft=Y.value,$.paletteInvalid=!1;let oe=Y.value.replace(/^#/,"");Y.removeAttribute("aria-invalid"),S("","success"),/^[0-9a-fA-F]{6}$/.test(oe)&&(H.querySelector("[data-palette-picker]").value="#"+oe,U("#"+oe));return}if(Y.classList&&Y.classList.contains("admin-dsp2-range")){let oe=Y.getAttribute("data-range-key"),ge=x[oe],we=Number(Y.value),ye=(we-ge.min)/Math.max(1e-6,ge.max-ge.min)*100,Ie=Y.closest("[data-row-key]");if(Ie){let Fe=Ie.querySelector(".admin-dsp2-slider-fill"),Le=Ie.querySelector(".admin-dsp2-slider-thumb");Fe&&(Fe.style.width=ye.toFixed(2)+"%"),Le&&(Le.style.left=`calc(${ye.toFixed(2)}% - 8px)`);let Te=Ie.querySelector(".admin-dsp2-num");Te&&(Te.value=String(we))}Array.isArray($.options[oe])&&($.options[oe][3]=we),ae();return}if(Y.classList&&Y.classList.contains("admin-dsp2-num")){let oe=Y.getAttribute("data-num-key"),ge=parseInt(Y.getAttribute("data-num-index"),10);if(Number.isNaN(ge)||!Array.isArray($.options[oe]))return;$.options[oe][ge]=Y.type==="number"?Number(Y.value):Y.value,ae()}}})}function Ae(H){H.addEventListener("click",J=>{let Y=J.target.closest("[data-dl-step]");if(Y){let ge=Y.closest("[data-dl-stepper]");if(!ge)return;let we=ge.getAttribute("data-dl-stepper"),ye=Number(je[we]??0);Be(we,ye+Number(Y.getAttribute("data-dl-step")));return}let oe=J.target.closest("[data-dl-opt]");if(oe){let ge=oe.closest("[data-dl-seg]");if(!ge)return;let we=ge.getAttribute("data-dl-seg"),ye=oe.getAttribute("data-dl-opt");Be(we,["safe_area","poll_vote_opacity"].indexOf(we)!==-1?Number(ye):ye)}}),H.addEventListener("change",J=>{let Y=J.target.closest("[data-dl-toggle]");if(Y){Be(Y.getAttribute("data-dl-toggle"),Y.checked);return}let oe=J.target.closest("[data-dl-range]");oe&&Be(oe.getAttribute("data-dl-range"),Number(oe.value))}),H.addEventListener("input",J=>{let Y=J.target.closest("[data-dl-range]");if(!Y)return;let oe=Y.getAttribute("data-dl-range"),ge=H.querySelector(`[data-dl-value="${oe}"]`);ge&&(ge.textContent=Y.value+"%")})}let Ce=null,Ne=null,ee={},te=0,de="",ue=H=>(H&&H.hosts||[]).join(`
`);function _e(){return Object.assign({},Ce||{},Ne||{},ee)}function F(){let H=document.getElementById(c);if(!H||!Ce)return;let J=_e(),Y=H.querySelector("[data-vi-toggle]");Y&&(Y.checked=!!J.enabled),G(H,!!J.enabled);let oe=H.querySelector("#viewer-images-hosts"),ge=Ne&&"hosts"in Ne||"hosts"in ee;oe&&!ge&&document.activeElement!==oe&&oe.value===de&&(oe.value=ue(Ce),de=oe.value);let we=J.extensions||[];H.querySelectorAll("[data-vi-ext]").forEach(ye=>{ye.checked=we.indexOf(ye.getAttribute("data-vi-ext"))!==-1})}function G(H,J){H.querySelectorAll("[data-vi-row]").forEach(Y=>{Y.style.display=J?"":"none"})}async function V(H){try{let J=await H(),Y=null;try{Y=await J.json()}catch{Y=null}return{ok:!!(J.ok&&Y),body:Y}}catch(J){return console.warn("[admin-display] viewer-images request failed:",J),{ok:!1,body:null}}}async function ne(){let H=te,J=await V(()=>fetch("/admin/viewer-images",{credentials:"same-origin"})),Y=!Ne&&!Object.keys(ee).length;J.ok&&Y&&H===te&&(Ce=J.body,F())}function fe(H){let J=H&&H.code;return J==="invalid_host"?g("viErrInvalidHost",{host:String(H.detail||"")}):J==="too_many_hosts"?g("viErrTooManyHosts",{max:H.max}):g("updateFailed")}function Ee(H){te+=1;let J=document.getElementById("viewer-images-hosts");if("hosts"in H&&J&&(de=J.value),"enabled"in H){let Y=document.getElementById(c);Y&&G(Y,!!H.enabled)}Object.assign(ee,H),Ne||Me()}async function Me(){if(Ne||!Object.keys(ee).length)return;let H=ee;ee={},Ne=H;let J=await V(()=>window.csrfFetch("/admin/viewer-images",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(H)}));if(Ne=null,J.ok){Ce=J.body,F(),Me();return}let Y=ee;ee={},window.showToast&&window.showToast(fe(J.body),!1),("hosts"in H||"hosts"in Y)&&(de=null),F(),ne()}let je={};function Re(){let H=document.getElementById(f);H&&Object.entries(je).forEach(([J,Y])=>{let oe=H.querySelector(`[data-dl-value="${J}"]`);oe&&(oe.textContent=J==="max_tracks"?Number(Y)===0?g("dlMaxTracksAuto"):String(Y):String(Y)+"%");let ge=H.querySelector(`[data-dl-range="${J}"]`);ge&&document.activeElement!==ge&&(ge.value=String(Y));let we=H.querySelector(`[data-dl-toggle="${J}"]`);we&&(we.checked=!!Y);let ye=H.querySelector(`[data-dl-seg="${J}"]`);ye&&ye.querySelectorAll("[data-dl-opt]").forEach(Ie=>{let Fe=Ie.getAttribute("data-dl-opt")===String(Y);Ie.classList.toggle("is-active",Fe),Ie.setAttribute("aria-pressed",Fe?"true":"false")})})}async function qe(){try{let H=await fetch("/admin/display-layer",{credentials:"same-origin"});if(!H.ok)throw new Error("HTTP "+H.status);je=await H.json(),Re()}catch(H){let J=document.getElementById(f);J&&delete J.dataset.loaded,console.warn("[admin-display] display-layer fetch failed:",H)}}async function Be(H,J){let Y=je[H];je[H]=J,Re();try{let oe=await window.csrfFetch("/admin/display-layer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[H]:J})});if(!oe.ok)throw new Error("display-layer "+oe.status);je=await oe.json(),Re()}catch(oe){je[H]=Y,Re(),console.warn("[admin-display] display-layer update failed:",oe),window.showToast&&window.showToast(g("updateFailed"),!1)}}let Ue=!1;async function Ke(){let H=document.getElementById("sec-viewer-config-limits");if(!H||Ue)return;Ue=!0;let J=(Y,oe)=>{let ge=H.querySelector(Y);ge&&(ge.textContent=oe==null?"\u2014":String(oe))};try{let Y=await fetch("/admin/metrics",{credentials:"same-origin"});if(!Y.ok)return;let oe=await Y.json(),ge=oe.rate_limits&&oe.rate_limits.fire||{},we=oe.rate_limits&&oe.rate_limits.totals||{},ye=Math.max(1,(oe.server_time||0)-(oe.server_started_at||0)),Ie=(ge.hits||0)/ye;J("[data-vc-avg-rate]",Ie.toFixed(2)+"/s"),J("[data-vc-throttled]",ge.violations||0),J("[data-vc-blocked]",we.locked_sources||0)}catch{}finally{Ue=!1}}function Je(){M.forEach(H=>{let J=document.getElementById(H);J&&J.setAttribute("data-admin-ui-replaced","1")})}function ze(){let H=null;b.forEach(J=>{let Y=document.getElementById(J);Y&&(H&&H.parentElement===Y.parentElement&&H.nextElementSibling!==Y&&H.after(Y),H=Y)})}let Ve=null;function We(){let H=window.ServerI18n&&window.ServerI18n.currentLang;if(!H||H===Ve)return;let J=Ve===null;if(Ve=H,J)return;let Y=document.createElement("div"),oe=document.getElementById(c);oe&&(Y.innerHTML=s(),oe.replaceChildren(...Y.firstElementChild.childNodes),z(),de="",F());let ge=document.getElementById(f);if(ge){let we=ge.open;Y.innerHTML=a(),ge.replaceChildren(...Y.firstElementChild.childNodes),ge.open=we,Re()}}function Qe(){if(document.getElementById(o))return;let H=document.getElementById("settings-grid");if(!H)return;function J(oe,ge,we,ye,Ie,Fe){let Le=Fe?"var(--color-crimson, #f87171)":"var(--color-text-strong)";return'<div class="admin-vc-limit-row"><div class="admin-vc-limit-row__label"><div class="admin-vc-limit-row__zh">'+oe+'</div></div><div class="admin-vc-limit-row__value" style="color:'+Le+'">'+we+'<span class="admin-vc-limit-row__unit">'+(ye||"")+"</span></div>"+(Ie?'<div class="admin-vc-limit-row__hint">'+Ie+"</div>":"")+"</div>"}let Y=document.createElement("details");Y.id=o,Y.className="admin-dsp2-fold lg:col-span-2",Y.innerHTML='<summary class="admin-ui-page-title">'+T(g("displayContentLimitsTitle"))+'</summary><div class="admin-vc-limits-grid"><div class="admin-vc-limit-card">'+J(T(g("displayMsgLenLabel")),"","<span data-vc-msg-len>100</span>",T(g("displayMsgLenUnit")),T(g("displayMsgLenHint")))+J(T(g("displayNickLenLabel")),"","<span data-vc-nick-len>12</span>",T(g("displayNickLenUnit")),T(g("displayNickLenHint")))+J(T(g("displayDedupLabel")),"",T(g("displayDedupValue")),"",T(g("displayDedupHint")))+J(T(g("displayProfanityLabel")),"",T(g("displayProfanityDefaultValue")),"",T(g("displayProfanityHint")))+'</div><div class="admin-vc-limit-status"><span class="admin-vc-limit-status__label">'+T(g("displayStatSinceStart"))+'</span><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+T(g("displayStatAvgRate"))+'</span><span class="admin-vc-limit-status__metric-val" data-vc-avg-rate>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+T(g("displayStatThrottled"))+'</span><span class="admin-vc-limit-status__metric-val is-amber" data-vc-throttled>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+T(g("displayStatLockedNow"))+'</span><span class="admin-vc-limit-status__metric-val is-crimson" data-vc-blocked>\u2014</span></div><span class="admin-vc-limit-status__spacer"></span><a href="#/history/audit" class="admin-vc-limit-status__detail">'+T(g("displayAuditLogLink"))+"</a></div></div>",H.appendChild(Y),ze()}let Ye=!1;function Ze(H){let J=document.getElementById("settings-grid");if(!J)return;let Y=H==="viewer"&&!Ye;if(Ye=H==="viewer",!(!Ye&&H!=="overlay")){if(We(),document.getElementById(f)||(J.insertAdjacentHTML("beforeend",a()),Ae(document.getElementById(f))),H==="overlay"){let oe=document.getElementById(f);oe.dataset.loaded||(oe.dataset.loaded="1",qe());return}!Y&&document.getElementById(c)||(document.getElementById(c)||(J.insertAdjacentHTML("beforeend",s()),be(document.getElementById(c)),Qe(),Je(),ne()),document.getElementById("sec-themes")?window.AdminThemes?.refresh():window.AdminThemes?.init(),ze(),Ke(),Promise.all([X(),ie()]).then(z))}}function et(){if(!window.DANMU_CONFIG?.session?.logged_in)return;document.addEventListener("admin-route-mount",({detail:J})=>Ze(J.route)),document.addEventListener("admin-undo-applied",({detail:J})=>{let Y=J&&J.area;Y==="style"?Promise.all([X(),ie()]).then(z):Y==="viewer-images"?ne():Y==="display-layer"&&qe()}),document.addEventListener("admin-themes-changed",()=>{De("stroke"),De("shadow"),De("Color"),De("FontFamily"),ae()});let H=document.querySelector(".admin-dash-grid");document.getElementById("settings-grid")&&Ze(H?.dataset.activeRoute||"viewer")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",et):et()})()});var At=Se(()=>{(function(){"use strict";let c=window.AdminUtils.escapeHtml;function f(){return`
                    <div class="admin-dash-grid" data-active-route="live">
                        <aside class="admin-dash-sidebar" aria-label="Admin navigation" data-i18n-aria="ariaAdminNav">
                            <!-- 2026-09-06 \u8A2D\u8A08\u7A3F 06\uFF1A\u5074\u6B04\u9802\u7AEF\uFF1D app icon 28px \uFF0B
                                 \u300CDanmu Fire\u300D15px 700\u3002\u539F\u672C\u662F 28px \u7684 Bebas \u5168\u5927\u5BEB
                                 \u9752\u8272\u5927\u6A19\uFF0B\u7B49\u5BEC\u300CADMIN \xB7 v5.4.0\u300D\u526F\u6A19\uFF0C\u5169\u884C\u52A0\u8D77\u4F86\u4F54\u6389
                                 \u5074\u6B04\u6700\u4E0A\u9762 70px\uFF0C\u537B\u53EA\u5728\u8AAA\u4E00\u4EF6\u6240\u6709\u4EBA\u90FD\u5DF2\u7D93\u77E5\u9053\u7684\u4E8B\u3002
                                 \u7248\u672C\u865F\u79FB\u5230\u300C\u7CFB\u7D71\u300D\u9801\uFF08\u8A2D\u8A08\u7A3F 08 \xB7 S1\uFF09\u3002 -->
                            <div class="admin-dash-brand">
                                <img class="admin-dash-brand-icon" src="/static/icon.png" alt="" width="28" height="28" />
                                <span class="admin-dash-brand-name">Danmu Fire</span>
                            </div>
                            <nav class="admin-dash-nav" role="tablist" aria-label="Admin pages" data-i18n-aria="ariaAdminPages">
                                <!-- IA v6 grouped nav (2026-07-28): 4-section structure
                                     organised on a frequency + object axis \u2014 \u5834\u4E2D (what you
                                     touch while a session runs) / \u5834\u524D (the one sit-down
                                     before it) / \u7DAD\u904B (non-realtime upkeep) / \u64F4\u5145
                                     (extensibility surfaces). Supersedes the v4 5-section
                                     abstract grouping (\u7E3D\u89BD/\u4E92\u52D5/\u5BE9\u6838/\u8A2D\u5B9A/\u6574\u5408), whose
                                     "\u8A2D\u5B9A" had become a grab bag and whose "\u6574\u5408" held
                                     backup. No route slugs changed \u2014 this is grouping and
                                     labels only. -->

                                                                <!-- IA v8 grouped nav\uFF082026-08-19\uFF0C\u8A2D\u8A08\u7A3F 07\u300CAdmin \u5404\u9801\u5957\u7528\u300D\uFF09\uFF1A
                                     3 \u5340 12 \u5217\uFF0C\u53D6\u4EE3 v7 \u7684 4 \u5340 15 \u5217\u3002\u5206\u7D44\u8EF8\u7DDA\u5F9E\u300C\u983B\u7387\xD7\u5C0D\u8C61\u300D\u6539\u6210
                                     \u300C\u6D3B\u52D5\u7576\u4E0B / \u6D3B\u52D5\u4E4B\u524D / \u8207\u6D3B\u52D5\u7121\u95DC\u300D\u2014\u2014\u4E3B\u6301\u4EBA\u554F\u7684\u662F\u300C\u73FE\u5728\u8981\u7528\u9084\u662F
                                     \u5148\u8A2D\u597D\u300D\uFF0C\u4E0D\u662F\u300C\u9019\u529F\u80FD\u5C6C\u65BC\u54EA\u4E00\u985E\u300D\u3002

                                     \u5169\u500B\u63D0\u5347\uFF1Aoverlay\uFF08\u986F\u793A\u5C64\uFF09\u8207 security\uFF08\u5B89\u5168\uFF09\u672C\u4F86\u5C31\u662F first-class
                                     route\uFF0C\u53EA\u662F\u4E0D\u5728\u5074\u6B04\uFF1B\u8A2D\u8A08\u7A3F\u628A\u5B83\u5011\u653E\u56DE\u4F86\u3002

                                     \u4E94\u500B\u964D\u7D1A\uFF1Awidgets / system / plugins / webhooks / api-tokens \u96E2\u958B\u5074\u6B04
                                     \u4F46**\u8DEF\u7531\u5168\u90E8\u4FDD\u7559**\u2014\u2014\u6DF1\u9023\u7D50\u3001\u2318K\u3001\u65E2\u6709\u66F8\u7C64\u90FD\u7167\u5E38\uFF0C\u53EA\u662F\u4E0D\u518D\u5404\u4F54\u4E00\u5217\u3002
                                     \u5B83\u5011\u7684\u5165\u53E3\u6536\u5728\u300C\u64F4\u5145\u300D\u9019\u500B hub \u9801\u3002

                                     \u547D\u540D\u53BB\u8853\u8A9E\u5316\uFF1A\u6548\u679C\u5EAB .dme \u2192 \u52D5\u756B\u6548\u679C\uFF08\u526F\u6A94\u540D\u53EA\u5728\u532F\u5165\u6642\u624D\u9700\u8981\u51FA\u73FE\uFF09\u3001
                                     \u98A8\u683C\u4E3B\u984C\u5305 \u2192 \u4E3B\u984C\u3001\u7D20\u6750\u5EAB \u2192 \u7D20\u6750\u3001Desktop \u63A7\u5236 \u2192 \u986F\u793A\u5C64\u3002 -->
                                <div class="admin-dash-nav-label" data-i18n="adminNavGroupLive">\u6D3B\u52D5\u4E2D</div>
                                <button type="button" class="admin-dash-nav-row is-active" data-route="live" role="tab" aria-selected="true">
                                    <span class="admin-dash-nav-icon">\u25C9</span>
                                    <span data-i18n="adminNavLive">\u63A7\u5236\u53F0</span>
                                    <span class="admin-dash-nav-badge" data-count-messages hidden>\u2014</span>
                                </button>
                                <button type="button" class="admin-dash-nav-row" data-route="overlay" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">\u25A3</span>
                                    <span data-i18n="adminNavOverlay">\u986F\u793A\u5C64</span>
                                </button>
                                <button type="button" class="admin-dash-nav-row" data-route="polls" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">\u25C8</span>
                                    <span data-i18n="adminNavPolls">\u6295\u7968</span>
                                    <span class="admin-dash-nav-live"></span>
                                </button>
                                <button type="button" class="admin-dash-nav-row" data-route="moderation" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">\u2298</span>
                                    <span data-i18n="adminNavModeration">\u5BE9\u6838</span>
                                    <span class="admin-dash-nav-badge" data-count-blacklist hidden>\u2014</span>
                                </button>

                                <!-- \u5916\u89C0\u8207\u7D20\u6750\uFF1A\u5148\u662F\u89C0\u773E\u770B\u5230\u7684\u8868\u9762\uFF0C\u518D\u662F\u53EF\u4E0A\u50B3\u7684\u7D20\u6750\u5EAB\u3002
                                     2026-11-14 \u5F48\u5E55\u6A23\u5F0F\u5408\u4E00\uFF1A\u300C\u89C0\u773E\u9801\u300D\u8207\u300C\u4E3B\u984C\u300D\u5169\u5217\u4F75\u6210
                                     \u300C\u5F48\u5E55\u6A23\u5F0F\u300D\u4E00\u5217\uFF08slug \u6CBF\u7528 viewer\uFF09\uFF0C#/themes \u843D\u5728\u90A3\u4E00\u9801
                                     \u7684\u4E3B\u984C\u5340\u584A\u3002\u986F\u793A\u5C64\u9801\u6536\u5408\u5340\u7684\u5916\u89C0\u63A7\u5236\u4E5F\u642C\u904E\u53BB\u4E86\u3002 -->
                                <div class="admin-dash-nav-label" data-i18n="adminNavGroupAppearance">\u5916\u89C0\u8207\u7D20\u6750</div>
                                <button type="button" class="admin-dash-nav-row" data-route="viewer" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">\u25D0</span>
                                    <span data-i18n="adminNavViewer">\u5F48\u5E55\u6A23\u5F0F</span>
                                </button>
                                <button type="button" class="admin-dash-nav-row" data-route="effects" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">\u2726</span>
                                    <span data-i18n="adminNavEffects">\u52D5\u756B\u6548\u679C</span>
                                    <span class="admin-dash-nav-badge" data-count-effects>\u2014</span>
                                </button>
                                <button type="button" class="admin-dash-nav-row" data-route="assets" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">\u25A6</span>
                                    <span data-i18n="adminNavAssets">\u7D20\u6750</span>
                                </button>
                                <!-- 2026-09-06 \u8A2D\u8A08\u7A3F 08/14\uFF1A\u5C0F\u5DE5\u5177\uFF08\u8A08\u5206\u677F\uFF0F\u8DD1\u99AC\u71C8\uFF0F\u6587\u5B57\u6A19\u7C64\uFF09
                                     \u56DE\u5230\u5074\u6B04\u3002v8 \u628A\u5B83\u964D\u7D1A\u6536\u9032\u300C\u64F4\u5145\u300Dhub\uFF0C\u4F46\u90A3\u662F\u7D66 IT \u4EBA\u54E1\u7684
                                     \u5340\u57DF\u2014\u2014\u5C0F\u5DE5\u5177\u662F\u4E3B\u6301\u4EBA\u5728\u6D3B\u52D5\u524D\u6703\u64FA\u4E00\u6B21\u7684\u6771\u897F\uFF0C\u8DDF\u4E3B\u984C\u3001\u7D20\u6750
                                     \u540C\u4E00\u985E\uFF0C\u4E0D\u8A72\u8DDF Webhook \u6DF7\u5728\u4E00\u8D77\u3002 -->
                                <button type="button" class="admin-dash-nav-row" data-route="widgets" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">\u25A5</span>
                                    <span data-i18n="adminNavWidgets">\u5C0F\u5DE5\u5177</span>
                                </button>

                                <!-- \u7CFB\u7D71\uFF1A\u8207\u6D3B\u52D5\u7576\u4E0B\u7121\u95DC\u7684\u7DAD\u904B\u3002\u6E05\u9664\u8CC7\u6599\u96C6\u4E2D\u5728\u532F\u51FA\u8207\u5099\u4EFD\u9801\u3002 -->
                                <div class="admin-dash-nav-label" data-i18n="adminNavGroupSystem">\u7CFB\u7D71</div>
                                <!-- 2026-10-29\uFF1A\u9019\u500B\u7FA4\u7D44\u4EE5\u524D**\u6C92\u6709\u300C\u7CFB\u7D71\u300D\u9019\u4E00\u5217**\u3002
                                     \u5206\u7D44\u6A19\u7C64\u5BEB\u8457\u300C\u7CFB\u7D71\u300D\uFF0C\u5E95\u4E0B\u56DB\u5217\u537B\u90FD\u4E0D\u662F\u7CFB\u7D71\u9801\uFF1B
                                     \u7CFB\u7D71\u7E3D\u89BD\uFF0FWCAG\uFF0F\u95DC\u65BC\uFF0FFire Token \u53EA\u80FD\u9760 \u2318K \u6216\u76F4\u93C8
                                     \u624D\u5230\u5F97\u4E86\uFF08\u5168\u5EAB\u6C92\u6709\u4EFB\u4F55\u5074\u6B04\u5165\u53E3\uFF09\u3002\u88DC\u4E0A\u9019\u4E00\u5217\uFF0C
                                     \u5B83\u540C\u6642\u662F\u90A3\u56DB\u500B\u5206\u9801\u7684\u5BB6\u3002
                                     2026-11-14\uFF1A\u5099\u4EFD\u8207\u9084\u539F\uFF0F\u5B89\u5168\uFF0F\u64F4\u5145\u4E09\u5217\u4F75\u9032\u4F86\u2014\u2014
                                     \u5B83\u5011\u540C\u6642\u662F\u5074\u6B04\u4E00\u5217\u8207\u7CFB\u7D71\u9801\u7684\u5C0E\u5411\u5217\uFF0C\u540C\u4E00\u4EF6\u4E8B\u5169\u4E09\u500B
                                     \u5165\u53E3\u3002\u73FE\u5728\u53EA\u5F9E\u7CFB\u7D71\u9801\u7684\u5206\u9801\u5217\u9032\u53BB\u3002 -->
                                <button type="button" class="admin-dash-nav-row" data-route="system" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">\u25EB</span>
                                    <span data-i18n="adminNavSystem">\u7CFB\u7D71</span>
                                </button>
                                <button type="button" class="admin-dash-nav-row" data-route="history" role="tab" aria-selected="false">
                                    <span class="admin-dash-nav-icon">\u25F7</span>
                                    <span data-i18n="adminNavHistory">\u7D00\u9304</span>
                                </button>
</nav>
                            <!-- 2026-08-19 \u8A2D\u8A08\u7A3F 03\uFF1A\u5074\u6B04 TELEMETRY \u5340\u79FB\u9664
                                 \uFF08CPU/MEM/WS/RATE \u56DB\u689D\u5373\u6642\u9577\u689D\u662F\u7D66\u7DAD\u904B\u770B\u7684\u5100\u8868\uFF0C
                                 \u4E3B\u6301\u4EBA\u5728\u6D3B\u52D5\u4E2D\u4E0D\u6703\u770B\uFF0C\u537B\u6C38\u4E45\u4F54\u8457\u5074\u6B04\u5E95\u90E8\uFF09\u3002
                                 \u7CFB\u7D71\u5065\u5EB7\u5EA6\u6539\u5728\u300C\u7CFB\u7D71\u300D\u9801\u770B\u3002\u9019\u88E1\u63DB\u6210\u5E33\u865F\u5217\uFF0C
                                 \u767B\u51FA\u5F9E\u9802\u6B04\u642C\u4E0B\u4F86\u2014\u2014\u5B83\u662F\u4F4E\u983B\u4E14\u4E0D\u53EF\u9006\u7684\u52D5\u4F5C\uFF0C
                                 \u4E0D\u8A72\u548C\u9AD8\u983B\u63A7\u5236\u9805\u4E26\u6392\u5728\u53F3\u4E0A\u3002 -->
                            <div class="admin-dash-account">
                                <span class="admin-dash-account-avatar" aria-hidden="true">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>
                                </span>
                                <span class="admin-dash-account-name" data-i18n="adminAccountLabel">${ServerI18n.t("adminAccountLabel")}</span>
                                <button type="button" id="logoutButton" class="admin-dash-account-logout" data-i18n="logout">${ServerI18n.t("logout")}</button>
                            </div>
                        </aside>

                        <div class="admin-dash-main">
                            <header class="admin-dash-topbar">
                                <!-- 2026-08-19 \u8A2D\u8A08\u7A3F 07\uFF1A\u9801\u9996\u6536\u6582\u6210\u300C\u6A19\u984C + \u4E00\u884C\u8AAA\u660E +
                                     \u53F3\u5074\u6700\u591A 1 \u4E3B 1 \u6B21\u52D5\u4F5C\u300D\u3002\u9EB5\u5305\u5C51\u8207 kicker \u4E00\u4F75\u79FB\u9664\u2014\u2014
                                     \u4F4D\u7F6E\u7531\u5074\u6B04\u9AD8\u4EAE\u8868\u9054\uFF0Ckicker \u7684\u82F1\u6587\u4EE3\u865F\u5C0D\u4E3B\u6301\u4EBA\u6C92\u6709\u8CC7\u8A0A\u91CF\u3002
                                     -->
                                <div class="admin-dash-topbar-title">
                                    <h1 data-route-title>\u63A7\u5236\u53F0</h1>
                                </div>
                                <div class="admin-dash-topbar-actions">
                                    <!-- 2026-09-07 \u8A2D\u8A08\u7A3F 07/08\uFF1A\u6BCF\u4E00\u9801\u7684\u4E3B\u8981\u52D5\u4F5C\u90FD\u5728\u9801\u9996\u53F3\u5074
                                         \uFF08\u4E3B\u984C\u300C\u65B0\u4E3B\u984C\u300D\u3001\u7D20\u6750\u300C\u4E0A\u50B3\u300D\u3001\u5C0F\u5DE5\u5177\u300C\u65B0\u589E\u5C0F\u5DE5\u5177\u300D\u3001
                                         \u64F4\u5145\u300C\u65B0\u589E Webhook\u300D\uFF09\u3002\u4F46\u5340\u584A\u9801\u9996\u5728\u6A19\u984C\u8207\u8DEF\u7531\u540C\u540D\u6642
                                         \u6703\u6574\u584A\u4F75\u9032 topbar\uFF0C\u52D5\u4F5C\u653E\u5728\u88E1\u9762\u5C31\u8DDF\u8457\u6D88\u5931\u4E86\u3002\u9019\u500B\u63D2\u69FD
                                         \u63A5\u4F4F\u5B83\u5011\uFF1A_dedupSectionTitles \u6703\u628A\u88AB\u4F75\u6389\u7684\u9801\u9996\u88E1\u7684
                                         .admin-ui-page-actions \u642C\u904E\u4F86\uFF0C\u63DB\u8DEF\u7531\u6642\u518D\u642C\u56DE\u53BB\u3002 -->
                                    <div class="admin-dash-topbar-action" data-route-action></div>
                                    <!-- 2026-08-19 \u8A2D\u8A08\u7A3F 03\uFF1A\u9802\u6B04\u6536\u6582\u6210\u300C\u72C0\u614B + \u641C\u5C0B\u5716\u793A\u300D\u3002
                                         \xB7 \u2318K \u63D0\u793A\u6587\u5B57\u79FB\u9664\u3001\u53EA\u7559\u5716\u793A\u2014\u2014\u63D0\u793A\u6587\u5B57\u5C0D\u7528\u904E\u4E00\u6B21\u7684\u4EBA
                                           \u662F\u6C38\u4E45\u566A\u97F3\uFF0C\u5716\u793A\u672C\u8EAB\u5DF2\u8DB3\u5920\u3002
                                         \xB7 \u8A9E\u8A00\u9078\u55AE\u79FB\u81F3\u300C\u7CFB\u7D71\u300D\u9801\uFF08\u4F4E\u983B\u8A2D\u5B9A\uFF0C\u4E0D\u8A72\u5E38\u99D0\u9802\u6B04\uFF09\u3002
                                         \xB7 \u767B\u51FA\u79FB\u81F3\u5074\u6B04\u5DE6\u4E0B\u5E33\u865F\u5217\uFF08\u4F4E\u983B\u4E14\u4E0D\u53EF\u9006\uFF0C\u4E0D\u8A72\u8207\u9AD8\u983B
                                           \u63A7\u5236\u9805\u4E26\u6392\u5728\u53F3\u4E0A\uFF09\u3002 -->
                                    <button class="admin-dash-search is-icon-only" type="button" data-open-palette
                                         aria-label="${c(ServerI18n.t("adminSearchHint"))}"
                                         title="${c(ServerI18n.t("adminSearchHint"))} \u2318K">
                                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/></svg>
                                    </button>
                                    <!-- \u8A2D\u8A08\u7A3F 15 \xB7 HD1\uFF1A\u8AAA\u660E\u62BD\u5C5C\u7531\u300C?\u300D\u6309\u9215\u958B\u3002
                                         \u5728\u9019\u4E4B\u524D\u62BD\u5C5C\u53EA\u6709\u9375\u76E4\uFF08F1\uFF09\u80FD\u958B\uFF0C\u7B49\u65BC\u5C0D\u6ED1\u9F20\u4F7F\u7528\u8005
                                         \u4E0D\u5B58\u5728\u3002\u9375\u76E4\u7684 ? \u5DF2\u6539\u6210\u53EB\u300C\u5FEB\u901F\u9375\u4E00\u89BD\u300D\uFF08KS1\uFF09\u3002 -->
                                    <button class="admin-dash-search is-icon-only" type="button" data-open-help
                                         aria-label="${c(ServerI18n.t("helpDrawerTitle"))}"
                                         title="${c(ServerI18n.t("helpDrawerTitle"))} F1">
                                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 0 1 5 1c0 2-2.5 2-2.5 4M12 17h.01"/></svg>
                                    </button>
                                    <!-- \u8AA0\u5BE6\u7684\u72C0\u614B\u71C8\uFF0B\u6377\u5F91\uFF1A\u5B83\u662F\u5C0E\u822A\uFF08\u524D\u5F80\u986F\u793A\u5C64\u9801\uFF09\uFF0C
                                         \u4E0D\u662F\u958B\u95DC\u3002 -->
                                    <button class="admin-dash-broadcast" type="button" aria-live="polite"
                                        title="${c(ServerI18n.t("adminRouteTitle_overlay"))}" data-i18n-title="adminRouteTitle_overlay" data-route="overlay" data-overlay-pill>
                                        <span class="dot"></span>
                                        <span data-i18n="adminRouteTitle_overlay">${c(ServerI18n.t("adminRouteTitle_overlay"))}</span> <span data-overlay-pill-state>\u2014</span>
                                    </button>
                                </div>
                                <!-- 2026-07-30\uFF1Anote \u5F9E\u6A19\u984C\u584A\u79FB\u51FA\u4F86\u3001\u653E\u6210 topbar \u7684
                                     \u6EFF\u5BEC\u7B2C\u4E8C\u5217\uFF08flex-basis:100% \u5F37\u5236\u63DB\u884C\uFF09\u3002\u7559\u5728\u6A19\u984C\u584A\u88E1
                                     \u6703\u628A\u584A\u6490\u5BEC\u3001\u628A\u53F3\u5074\u63A7\u5236\u9805\u64E0\u5230\u4E0B\u4E00\u884C\u3002 -->
                                <p class="admin-dash-topbar-note" data-route-note hidden></p>
                            </header>

                            <!-- Session banner \u2014 hidden until JS populates -->
                            <div id="admin-session-banner" class="admin-session-banner" data-route-view="dashboard" hidden></div>

                            <!-- KPI strip \u2014 design v4 live-console.jsx:85 spec.
                                 4 tiles: MESSAGES (cyan) / PEAK (amber) / UNIQUE FP
                                 (lime) / SESSION (text). Each tile has a 20-bar
                                 sparkline; the last bar is the current bucket
                                 rendered at full opacity, prior bars fade. Color
                                 modifier classes (is-cyan/is-amber/is-lime/is-text)
                                 colorize the value + sparkline so the strip reads
                                 as a HUD telemetry row. Sparkline contents are
                                 hydrated by admin-dashboard.js refreshKpi(). -->
                            <!-- 2026-09-06 \u8A2D\u8A08\u7A3F 06 \xB7 K1/K2\uFF1A\u63A7\u5236\u53F0\u9996\u5C4F\uFF1D\u4E09\u584A\uFF0C\u4E00\u5C4F\u770B\u5B8C\u3002
                                 \u2460 \u986F\u793A\u5C64\u958B\u95DC\u5361\uFF08\u5DE6\u534A\uFF09\u2461 \u4E00\u884C\u6578\u5B57\uFF08\u53F3\u534A\uFF09\u2462 \u5373\u6642\u8A0A\u606F\u6D41\u3002

                                 \u539F\u672C\u662F\u56DB\u5F35 KPI \u5361\uFF0C\u6BCF\u5F35\u5E36 Bebas \u5927\u6578\u5B57 \uFF0B 20 \u689D sparkline
                                 \uFF0B\u4E00\u884C delta\u3002sparkline \u5728 20 \u500B\u8CC7\u6599\u9EDE\u4E0A\u756B\u4E0D\u51FA\u8DA8\u52E2\uFF0C\u53EA\u662F
                                 \u8B93\u6BCF\u5F35\u5361\u9577\u9AD8\u5230 154px\u2014\u2014\u56DB\u5F35\u52A0\u8D77\u4F86\u5C31\u628A\u8A0A\u606F\u6D41\u63A8\u5230\u647A\u7DDA\u4E0B\u9762\uFF0C
                                 \u800C\u4E3B\u6301\u4EBA\u76E4\u4E2D\u8981\u770B\u7684\u5C31\u662F\u8A0A\u606F\u6D41\u3002\u6578\u5B57\u7E2E\u6210\u4E00\u884C\u3001\u53BB\u6389 sparkline
                                 \u4E4B\u5F8C\uFF0C\u958B\u95DC\u5361\uFF0B\u6578\u5B57\uFF0B\u8A0A\u606F\u6D41\u525B\u597D\u4E00\u5C4F\u3002 -->
                            <section class="admin-cockpit" data-route-view="dashboard">
                                <!-- \u2460 \u986F\u793A\u5C64\uFF1A\u5168\u9801\u552F\u4E00\u7684\u72C0\u614B\u986F\u793A\u8207\u4E3B\u8981\u52D5\u4F5C -->
                                <div class="admin-cockpit-card admin-cockpit-overlay" data-cockpit-overlay>
                                    <span class="admin-cockpit-overlay-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg></span>
                                    <div class="admin-cockpit-overlay-body">
                                        <div class="admin-cockpit-overlay-title" data-i18n="adminNavOverlay">\u986F\u793A\u5C64</div>
                                        <div class="admin-cockpit-overlay-status" role="status" aria-live="polite">
                                            <span class="admin-cockpit-dot" data-cockpit-dot></span>
                                            <span data-cockpit-status>\u2014</span>
                                        </div>
                                        <p class="admin-bc-v5__lost" data-cockpit-lost role="status" hidden>
                                            <span data-cockpit-lost-text></span>
                                            <a class="admin-bc-v5__session-link" href="#/moderation/ratelimit" data-i18n="stageLostAdjust">\u8ABF\u6574\u540C\u6642\u986F\u793A\u4E0A\u9650</a>
                                        </p>
                                    </div>
                                    <!-- \u8207\u986F\u793A\u5C64\u9801\u540C\u540D\u3001\u540C\u78BA\u8A8D\u884C\u70BA\uFF08admin-broadcast.js \u7684
                                         AdminOverlayControl\uFF09\u3002\u6E05\u7A7A\u4E0D\u53EF\u5FA9\u539F\uFF0C\u8207\u4E3B\u52D5\u4F5C\u62C9\u958B\u8DDD\u96E2\u3002 -->
                                    <div class="admin-cockpit-overlay-actions">
                                        <button type="button" class="admin-ui-action is-danger" data-cockpit-action="clear"
                                                data-i18n="broadcastClearScreenBtn">\u6E05\u7A7A\u756B\u9762</button>
                                        <button type="button" class="admin-ui-action is-primary" data-cockpit-action="toggle" disabled
                                                data-i18n="loading">${c(ServerI18n.t("loading"))}</button>
                                    </div>
                                </div>

                                <!-- \u2461 \u4E00\u884C\u6578\u5B57\uFF08tabular-nums\uFF09\uFF0B\u5169\u9846\u6B21\u8981\u52D5\u4F5C -->
                                <div class="admin-cockpit-card admin-cockpit-stats">
                                    <div class="admin-cockpit-stat" data-kpi="messages">
                                        <div class="admin-cockpit-stat-label">${ServerI18n.t("dashKpiMsgTotal")}</div>
                                        <div class="admin-cockpit-stat-value" data-kpi-value>\u2014</div>
                                    </div>
                                    <div class="admin-cockpit-stat" data-kpi="peak">
                                        <div class="admin-cockpit-stat-label">${ServerI18n.t("dashKpiPeakPerHour")}</div>
                                        <div class="admin-cockpit-stat-value" data-kpi-value>\u2014</div>
                                    </div>
                                    <div class="admin-cockpit-stat" data-kpi="unique-fp">
                                        <div class="admin-cockpit-stat-label">${ServerI18n.t("dashKpiUniqueFp")}</div>
                                        <div class="admin-cockpit-stat-value" data-kpi-value>\u2014</div>
                                    </div>
                                    <div class="admin-cockpit-stat" data-kpi="session">
                                        <div class="admin-cockpit-stat-label">${ServerI18n.t("dashKpiSessionDuration")}</div>
                                        <div class="admin-cockpit-stat-value" data-kpi-value>\u2014</div>
                                    </div>
                                    <div class="admin-cockpit-stats-actions">
                                        <button type="button" class="admin-ui-action" data-cockpit-action="idle-qr"
                                                data-i18n="adminCockpitShowQr">\u986F\u793A\u5165\u5834 QR</button>
                                        <button type="button" class="admin-ui-action" data-cockpit-action="poll"
                                                data-i18n="adminCockpitStartPoll">\u958B\u59CB\u6295\u7968\u2026</button>
                                    </div>
                                </div>
                            </section>

                            <!-- Dashboard summary grid \u2014 design v4 live-console.jsx:80
                                 12-col grid: LIVE FEED (7) + QUICK ACTIONS (3) +
                                 MY ACTIONS (2). The QUICK ACTIONS panel stacks
                                 4 sub-panels (Effects/Poll/Blacklist/Broadcast)
                                 mapped to F1\u2013F4 shortcuts in the prototype. Active
                                 poll status and quick-poll launch live INSIDE the
                                 \u2461 POLL sub-panel so polls are not a top-level card
                                 anymore \u2014 full poll editing lives on /polls.
                                 Widgets card was removed from dashboard; widget
                                 management is on /widgets. -->

                            <div id="settings-grid" class="grid grid-cols-1 lg:grid-cols-2 gap-6 admin-route-sections">
                                <!-- display setting cards -->
                            </div>
                            <div id="moderation-grid" class="grid grid-cols-1 lg:grid-cols-2 gap-6 admin-route-sections">
                                <!-- moderation sections -->
                            </div>
                            <div id="assets-grid" class="grid grid-cols-1 lg:grid-cols-2 gap-6 admin-route-sections">
                                <!-- assets sections -->
                            </div>
                            <!-- 2026-11-14\uFF1A\u539F\u672C\u9019\u88E1\u9084\u6709\u4E00\u500B\u88DD Webhook\uFF0F\u5B9A\u6642\u767C\u9001\u7684
                                 \u300C\u9032\u968E\u300D<details open> \u5BB9\u5668\uFF08summary \u662F sr-only\uFF09\u3002
                                 \u5169\u584A\u4F75\u9032\u300C\u7CFB\u7D71 \u203A \u64F4\u5145\u300D\u5F8C\u8DDF\u63D2\u4EF6\u3001API \u91D1\u9470\u540C\u4E00\u500B\u5BB9\u5668
                                 \uFF08settings-grid\uFF09\uFF0C\u756B\u9762\u9806\u5E8F\u624D\u7531 TabConfig \u4E00\u8655\u6C7A\u5B9A\u3002 -->

                            <!-- 2026-09-06 \u8A2D\u8A08\u7A3F 06\uFF1AQuick Actions F1\u2013F4 \u8207 My Actions \u6574\u5340\u79FB\u9664\u3002
                                 \u63A7\u5236\u53F0\u9996\u5C4F\u61C9\u8A72\u53EA\u6709\u4E09\u584A\u2014\u2014\u986F\u793A\u5C64\u958B\u95DC\u3001\u4E00\u884C\u6578\u5B57\u3001\u5373\u6642\u8A0A\u606F\u6D41\u3002
                                 F1\u2013F4 \u90A3\u56DB\u5F35\u5E38\u99D0\u9762\u677F\uFF08\u6548\u679C\uFF0F\u6295\u7968\uFF0F\u9ED1\u540D\u55AE\uFF0F\u5EE3\u64AD\uFF09\u662F\u300C\u56DB\u500B\u5165\u53E3\u7684
                                 \u6377\u5F91\u300D\uFF0C\u4F46\u4E3B\u6301\u4EBA\u771F\u6B63\u8981\u7528\u6642\u662F\u6709\u660E\u78BA\u76EE\u6A19\u7684\uFF0C\u2318K \u547D\u4EE4\u9762\u677F\u4E00\u6B21
                                 \u5C31\u5230\uFF08\u8A2D\u8A08\u7A3F 15 \xB7 CK1 \u660E\u8B1B\u300C\u53D6\u4EE3 F1\u2013F4\u300D\uFF09\uFF1BMy Actions \u662F\u7A3D\u6838
                                 \u7528\u7684\u56DE\u9867\uFF0C\u5BB6\u5728\u300C\u7D00\u9304 \u203A \u64CD\u4F5C\u7D00\u9304\u300D\u3002 -->
                        </div>
                    </div>
                `}window.AdminShell={html:f}})()});var Ct=Se(()=>{document.addEventListener("DOMContentLoaded",()=>{function c(){let k=document.querySelector('meta[name="csrf-token"]');return k&&k.content||""}let o=(window.DANMU_CONFIG||{}).session||{logged_in:!1};function b(k,m={}){let y={credentials:"same-origin",...m},u=new Headers(m.headers||{});return u.set("X-CSRF-Token",c()),y.headers=u,fetch(k,y)}window.csrfFetch=b;let M=5e3,T={at:0,data:null,promise:null};function B(){return T.data&&Date.now()-T.at<M}function x(){return B()?Promise.resolve(T.data):(T.promise||(T.promise=fetch("/admin/bootstrap",{credentials:"same-origin"}).then(k=>k.ok?k.json():null).then(k=>(k&&(T.data=k,T.at=Date.now()),T.promise=null,k)).catch(()=>(T.promise=null,null))),T.promise)}function j(k){if(!B())return null;let m=T.data[k];return m&&typeof m=="object"&&"_error"in m?null:m}window.__danmuAdminBootstrap={prime:x,get:j},x();let E={};var _=window.AdminUtils.escapeHtml;window.AdminBootstrap={primeBootstrap:x,bootstrapSection:j};async function w(){try{let k=await fetch("/get_settings",{method:"GET",credentials:"same-origin"});if(!k.ok)throw new Error("get_settings "+k.status);E=await k.json()}catch(k){console.error("Get settings failed:",k),showToast(ServerI18n.t("getSettingsFailed"),!1)}}let g=document.getElementById("app-container"),R=(k,m=500)=>"requestIdleCallback"in window?window.requestIdleCallback(k,{timeout:m}):setTimeout(k,m);window.__adminCtx=window.__adminCtx||{},window.__adminCtx.appContainer=g,window.__adminCtx.getSettings=()=>E;function I(){g&&(g.innerHTML=`
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">${_(ServerI18n.t("adminLoginSignIn"))}</button>
        </form>
      </div></div>`)}function C(){window.AdminLogin&&typeof window.AdminLogin.render=="function"?window.AdminLogin.render():I()}function $(){g.innerHTML=window.AdminShell.html(),window.AdminEffects?.renderPage(document.getElementById("settings-grid"),E),P(),R(()=>window.AdminEffects?.init()),document.dispatchEvent(new CustomEvent("admin-panel-rendered")),window.AdminRouter.syncSectionLayout(),window.AdminRouter.init(),setTimeout(()=>{window.AdminDashboard?.refreshSidebarBadges?.()},3e3)}function P(){window.ServerI18n&&typeof window.ServerI18n.bindLanguageSelector=="function"&&window.ServerI18n.bindLanguageSelector();let k=document.querySelector("[data-open-help]");k&&k.addEventListener("click",()=>{window.AdminHelp&&window.AdminHelp.toggle()});let m=document.querySelector("[data-open-palette]");if(m){let u=()=>{window.AdminCommandPalette&&window.AdminCommandPalette.open()};m.addEventListener("click",u),m.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),u())})}let y=document.getElementById("logoutButton");y&&y.addEventListener("click",async()=>{try{let u=await b("/logout",{method:"POST"});u.redirected&&(window.location.href=u.url),showToast(ServerI18n.t("logoutSuccess"))}catch(u){console.error("Logout Failed:",u),showToast(ServerI18n.t("logoutFailed"),!1)}})}async function L(){if(o.logged_in){try{sessionStorage.removeItem("admin_login_attempts")}catch{}await w(),$()}else C();window.ServerI18n&&typeof ServerI18n.updateUI=="function"&&ServerI18n.updateUI()}L()},{once:!0})});var Bt=Se(()=>{(function(){"use strict";let b=t=>t.ok?t.json():Promise.reject(new Error("HTTP "+t.status)),M=t=>fetch(t,{credentials:"same-origin"}).then(b),T=[{id:"style",labelKey:"undoAreaStyle",match:(t,n)=>t==="POST"&&(n==="/admin/Set"||n==="/admin/update"||/^\/admin\/options\/[^/]+\/allowlist$/.test(n)),snapshot:()=>M("/get_settings"),changedKeys:(t,n)=>Object.keys(t).filter(d=>JSON.stringify(t[d])!==JSON.stringify(n[d])),restore:(t,n,d)=>{let l={};return(d||Object.keys(t)).forEach(p=>{p in t&&(l[p]=t[p])}),n("/admin/settings/restore","POST",l)},remount:!0},{id:"viewer-images",labelKey:"undoAreaViewerImages",match:(t,n)=>t==="PATCH"&&n==="/admin/viewer-images",snapshot:()=>M("/admin/viewer-images").then(t=>({enabled:t.enabled,hosts:t.hosts,extensions:t.extensions})),restore:(t,n)=>n("/admin/viewer-images","PATCH",t)},{id:"display-layer",labelKey:"undoAreaDisplayLayer",match:(t,n)=>t==="PATCH"&&n==="/admin/display-layer",snapshot:()=>M("/admin/display-layer"),restore:(t,n)=>n("/admin/display-layer","PATCH",t)},{id:"theme",labelKey:"undoAreaTheme",match:(t,n)=>t==="POST"&&n==="/admin/themes/active",snapshot:()=>M("/admin/themes").then(t=>({name:t.active})),restore:(t,n)=>n("/admin/themes/active","POST",t),after:()=>window.AdminThemes?.refresh?.()},{id:"plugin-settings",labelKey:"undoAreaPluginSettings",match:(t,n)=>t==="POST"&&/^\/admin\/plugins\/[^/]+\/settings$/.test(n),snapshot:t=>M(t).then(n=>({url:t,values:n.values})),scope:t=>t.url,changedKeys:(t,n)=>Object.keys(t.values||{}).filter(d=>JSON.stringify(t.values[d])!==JSON.stringify((n.values||{})[d])),restore:(t,n)=>n(t.url,"POST",{values:t.values})}],B=[],x=!1,j=Promise.resolve(),E=null,_=null,w=0;function g(t){try{return new URL(t,window.location.origin).pathname}catch{return""}}function R(t,n){let d=String(t||"GET").toUpperCase(),l=g(n);return T.find(p=>p.match(d,l))||null}function I(t,n,d,l){return!!t&&t.domain.id===n&&(t.scope||"")===(l||"")&&d-t.at<2e3}function C(t,n,d){let l=Date.now(),p=B[B.length-1],e=t.scope?t.scope(n):"";I(p,t.id,l,e)?(p.at=l,p.keys&&d?d.forEach(i=>{p.keys.includes(i)||p.keys.push(i)}):p.keys=null):(B.push({domain:t,snapshot:n,keys:d,scope:e,at:l}),B.length>20&&B.shift()),k(ServerI18n.t("undoChanged",{area:ServerI18n.t(t.labelKey)}))}function $(t,n,d){return E(t,{method:n,headers:{"Content-Type":"application/json"},body:JSON.stringify(d)}).then(l=>{if(!l.ok){let p=new Error("HTTP "+l.status);throw p.status=l.status,p}return l})}function P(t){if(document.dispatchEvent(new CustomEvent("admin-undo-applied",{detail:{area:t.id}})),t.remount){let n=document.querySelector(".admin-dash-grid"),d=n?.dataset.activeRoute;d&&document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:d,leaf:n.dataset.activeLeaf||null}}))}t.after?.()}async function L(){if(x)return!1;let t=B.pop();if(!t)return window.showToast?.(ServerI18n.t("undoNothing"),!0),!1;let n=ServerI18n.t(t.domain.labelKey);x=!0;let d=j.then(()=>t.domain.restore(t.snapshot,$,t.keys));j=d.catch(()=>{});try{return await d,P(t.domain),m(),window.showToast?.(ServerI18n.t("undoDone",{area:n}),!0),!0}catch(l){return l&&l.status>=400&&l.status<500||B.push(t),window.showToast?.(ServerI18n.t("undoFailed",{area:n}),!1),!1}finally{x=!1}}function k(t){if(!_){_=document.createElement("div"),_.className="admin-undo-bar",_.setAttribute("role","status"),_.setAttribute("aria-live","polite"),_.innerHTML='<span class="admin-undo-bar-text"></span><button type="button" class="admin-undo-bar-btn"></button>',_.querySelector("button").addEventListener("click",()=>L());let d=()=>clearTimeout(w),l=()=>{clearTimeout(w),w=setTimeout(m,6e3)};_.addEventListener("mouseenter",d),_.addEventListener("focusin",d),_.addEventListener("mouseleave",l),_.addEventListener("focusout",l),document.body.appendChild(_)}_.querySelector(".admin-undo-bar-text").textContent=t;let n=_.querySelector("button");n.textContent=ServerI18n.t("undoAction"),n.setAttribute("aria-keyshortcuts","Meta+Z Control+Z"),_.hidden=!1,clearTimeout(w),w=setTimeout(m,6e3)}function m(){clearTimeout(w),_&&(_.hidden=!0)}function y(t){if(!t)return!1;if(t.isContentEditable)return!0;let n=t.tagName;return n==="TEXTAREA"||n==="SELECT"?!0:n!=="INPUT"?!1:!["checkbox","radio","button","submit","range","color"].includes(t.type)}function u(){return[...document.querySelectorAll('.admin-hud-modal[role="dialog"], [role="dialog"][aria-modal="true"]')].some(t=>t.getClientRects().length>0)}function s(t){t.key!=="z"&&t.key!=="Z"||!(t.metaKey||t.ctrlKey)||t.shiftKey||t.altKey||y(t.target)||u()||(t.preventDefault(),L())}function a(){E||typeof window.csrfFetch!="function"||(E=window.csrfFetch,window.csrfFetch=function(t,n){let d=R(n&&n.method,t);if(!d)return E.apply(this,arguments);let l=this,p=arguments,e=j.then(async()=>{let i=null;try{i=await d.snapshot(t)}catch{}let r=await E.apply(l,p);if(r&&r.ok&&i){let v=null;if(d.changedKeys)try{v=d.changedKeys(i,await d.snapshot(t))}catch{v=null}(!v||v.length)&&C(d,i,v)}return r});return j=e.catch(()=>{}),e},document.addEventListener("keydown",s))}window.AdminUndo={undo:L,domainFor:R,shouldCoalesce:I,size:()=>B.length},document.readyState==="complete"?a():(document.addEventListener("DOMContentLoaded",a),window.addEventListener("load",a))})()});var Ft=Se(()=>{(function(){"use strict";var c=null,f=null;function o(_){return window.csrfFetch("/admin/poll/"+_,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:f})})}async function b(){var _=(document.getElementById("pollQuestion")?.value||"").trim(),w=document.querySelectorAll(".poll-option-input"),g=Array.from(w).map(function(C){return C.value.trim()}).filter(Boolean);if(!_){window.showToast(ServerI18n.t("pollEnterQuestion"),!1);return}if(g.length<2){window.showToast(ServerI18n.t("pollMinOptions"),!1);return}try{var R=await window.csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:_,options:g})}),I=await R.json();if(!R.ok){window.showToast(I.error||ServerI18n.t("pollCreateFailed"),!1);return}window.showToast(ServerI18n.t("pollCreated"),!0),j(I),B()}catch{window.showToast(ServerI18n.t("pollCreateFailed"),!1)}}async function M(){try{var _=await o("end"),w=await _.json();if(!_.ok){window.showToast(w.error||ServerI18n.t("pollEndFailed"),!1);return}window.showToast(ServerI18n.t("pollEnded"),!0),j(w),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollEndFailed"),!1)}}async function T(){try{var _=await o("reset"),w=await _.json();if(!_.ok){window.showToast(w.error||ServerI18n.t("pollResetFailed"),!1);return}window.showToast(ServerI18n.t("pollResetDone"),!0),j(w),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollResetFailed"),!1)}}function B(){c&&(clearInterval(c),c=null);var _=async function(){try{var w=await fetch("/admin/poll/status",{credentials:"same-origin"});if(w.ok){var g=await w.json(),R=document.getElementById("sec-polls");g.active&&R&&R.dispatchEvent(new CustomEvent("admin-poll-active",{detail:g})),R?.dataset.pollView==="builder"&&j(g),(g.state!=="active"||R?.dataset.pollView==="live")&&c&&(clearInterval(c),c=null)}}catch{}};_(),c=setInterval(function(){document.hidden||_()},2e3)}function x(){var _=window.AdminEmpty.renderCustom({icon:"\u22B7",title:ServerI18n.t("pollEmptyTitle"),desc:ServerI18n.t("pollEmptyDesc"),actionLabel:ServerI18n.t("pollEmptyAction"),action:function(){var w=document.querySelector('#sec-polls [data-poll-action="add"]');w&&w.click()},extra:`
      <div class="admin-proto-poll-template-grid">
        <div class="admin-proto-poll-template-card">
          <div class="t">${ServerI18n.t("pollTplYesNo")}</div>
          <div class="d">${ServerI18n.t("pollTplYesNoDesc")}</div>
          <div class="eta">${ServerI18n.t("pollTplEta5s")}</div>
        </div>
        <div class="admin-proto-poll-template-card">
          <div class="t">${ServerI18n.t("pollTplSatisfaction")}</div>
          <div class="d">${ServerI18n.t("pollTplSatisfactionDesc")}</div>
          <div class="eta">${ServerI18n.t("pollTplEta10s")}</div>
        </div>
        <div class="admin-proto-poll-template-card">
          <div class="t">${ServerI18n.t("pollTplMulti")}</div>
          <div class="d">${ServerI18n.t("pollTplMultiDesc")}</div>
          <div class="eta">${ServerI18n.t("pollTplEta30s")}</div>
        </div>
      </div>`});return _.dataset.emptyKind="poll",_}function j(_){f=_?.poll_id??null;var w=document.getElementById("pollStatusDisplay");if(w){if(w.textContent="",!_||_.state==="idle"){w.appendChild(x());return}var g=_.total_votes||0,R=Math.max(1,..._.options.map(function(m){return m.count})),I=document.createElement("div");I.className="admin-poll-status-card";var C=document.createElement("div");C.className="admin-poll-status-header";var $=document.createElement("span");$.className="admin-poll-status-dot"+(_.state==="active"?" is-active":" is-ended"),C.appendChild($);var P=document.createElement("span");P.className="admin-poll-status-question",P.textContent=_.question||"",C.appendChild(P);var L=document.createElement("span");L.className="admin-poll-status-state",L.textContent=_.state,C.appendChild(L),I.appendChild(C),_.options.forEach(function(m){var y=document.createElement("div");y.className="admin-poll-status-row";var u=document.createElement("div");u.className="admin-poll-status-label";var s=document.createElement("span"),a=document.createElement("b");a.textContent=m.key+".",s.appendChild(a),s.appendChild(document.createTextNode(" "+m.text));var t=document.createElement("span");t.textContent=m.count+" ("+m.percentage+"%)",u.appendChild(s),u.appendChild(t);var n=document.createElement("div");n.className="admin-poll-status-bar";var d=document.createElement("div");d.className="admin-poll-status-bar-fill",d.style.width=m.count/R*100+"%",n.appendChild(d),y.appendChild(u),y.appendChild(n),I.appendChild(y)});var k=document.createElement("div");k.className="admin-poll-status-footer",k.textContent=ServerI18n.t("pollTotalVotes").replace("{0}",g),I.appendChild(k),w.appendChild(I)}}function E(){var _=document.getElementById("sec-polls");if(_&&_.dataset.pollLegacyBound!=="1"){_.dataset.pollLegacyBound="1";var w=document.getElementById("pollCreateBtn");w&&w.addEventListener("click",b);var g=document.getElementById("pollEndBtn");g&&g.addEventListener("click",M);var R=document.getElementById("pollResetBtn");R&&R.addEventListener("click",T);var I=document.getElementById("pollAddOptionBtn");I&&I.addEventListener("click",function(){var P=document.getElementById("pollOptionsContainer");if(P){var L=P.querySelectorAll(".poll-option-input").length;if(L>=6){window.showToast(ServerI18n.t("maxPollOptions"),!1);return}var k=document.createElement("input");k.type="text",k.className="poll-option-input admin-ui-input",k.placeholder=String.fromCharCode(65+L)+". Option "+(L+1),k.maxLength=100,P.appendChild(k)}});var C=document.getElementById("pollRemoveOptionBtn");C&&C.addEventListener("click",function(){var P=document.getElementById("pollOptionsContainer");if(P){var L=P.querySelectorAll(".poll-option-input");if(L.length<=2){window.showToast(ServerI18n.t("minPollOptions"),!1);return}L[L.length-1].remove()}});var $=_;$&&($.addEventListener("toggle",function(){$.open&&B()}),B()),window.addEventListener("beforeunload",function(){c&&(clearInterval(c),c=null)})}}document.addEventListener("admin-poll-ready",E),document.addEventListener("admin-panel-rendered",function(){E()}),document.addEventListener("DOMContentLoaded",function(){E()}),window.addEventListener("hashchange",function(){var _=window.location.hash||"";_.indexOf("/polls")!==-1&&E()})})()});var Dt=Se(()=>{(function(){"use strict";let c="admin-replay-bar";function f(){let b=document.getElementById(c);return b||(document.body?(b=document.createElement("div"),b.id=c,b.className="admin-replay-bar",b.hidden=!0,b.setAttribute("role","status"),b.setAttribute("aria-live","polite"),b.innerHTML='<span class="admin-replay-bar__dot" aria-hidden="true"></span><span class="admin-replay-bar__label">'+ServerI18n.t("replayBarLabel")+'</span><span id="replayProgress" class="admin-replay-bar__progress hidden"></span><span class="admin-replay-bar__spacer"></span><button type="button" id="replayPauseBtn" class="admin-ui-action admin-replay-control-action hidden">'+ServerI18n.t("pause")+'</button><button type="button" id="replayResumeBtn" class="admin-ui-action is-primary admin-replay-control-action hidden">'+ServerI18n.t("resume")+'</button><button type="button" id="replayStopBtn" class="admin-ui-action is-danger admin-replay-control-action hidden">'+ServerI18n.t("stop")+"</button>",document.body.insertBefore(b,document.body.firstChild),b):null)}function o(b){let M=f();M&&(M.hidden=!b)}window.AdminReplayBar={ensure:f,setActive:o},document.addEventListener("admin-panel-rendered",f)})()});var Nt=Se(()=>{(function(){"use strict";let c=null;function f(g){window.AdminReplayBar&&window.AdminReplayBar.ensure();let R=document.getElementById("replayPauseBtn"),I=document.getElementById("replayResumeBtn"),C=document.getElementById("replayStopBtn"),$=document.getElementById("replayProgress"),P=(m,y)=>{m&&m.classList.toggle("hidden",!y)},L=g==="playing",k=g==="paused";P(R,L),P(I,k),P(C,L||k),P($,L||k),!L&&!k&&$&&($.textContent=""),window.AdminReplayBar&&window.AdminReplayBar.setActive(L||k)}function o(){c&&clearInterval(c),c=setInterval(async()=>{if(!document.hidden)try{let g=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!g.ok)return;let R=await g.json(),I=document.getElementById("replayProgress");I&&(I.textContent=ServerI18n.t("replayingProgress").replace("{sent}",R.sent).replace("{total}",R.total)),f(R.state),R.state==="stopped"&&(clearInterval(c),c=null)}catch{}},500)}async function b(){try{await window.csrfFetch("/admin/replay/pause",{method:"POST"}),f("paused")}catch{window.showToast(window.ServerI18n.t("replayPauseFailed"),!1)}}async function M(){try{await window.csrfFetch("/admin/replay/resume",{method:"POST"}),f("playing")}catch{window.showToast(window.ServerI18n.t("replayResumeFailed"),!1)}}async function T(){try{await window.csrfFetch("/admin/replay/stop",{method:"POST"}),f("stopped"),c&&(clearInterval(c),c=null)}catch{window.showToast(window.ServerI18n.t("replayStopFailed"),!1)}}let B=null,x=null,j=0,E=null;function _(){[["replayPauseBtn",b],["replayResumeBtn",M],["replayStopBtn",T]].forEach(function([R,I]){let C=document.getElementById(R);C&&!C.dataset.replayCtrlsBound&&(C.addEventListener("click",I),C.dataset.replayCtrlsBound="1")})}async function w(){try{let g=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!g.ok)return;let R=await g.json();(R.state==="playing"||R.state==="paused")&&(f(R.state),o())}catch{}}window.AdminReplayControls={notifyStarted:function(){f("playing"),o()}},document.addEventListener("admin-panel-rendered",function(){_(),w()}),document.addEventListener("DOMContentLoaded",function(){setTimeout(_,800)})})()});var Mt=Se(()=>{(function(){"use strict";let c="sec-ratelimit",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(w){return String(w).replace(/[&<>"']/g,function(g){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[g]})},o=(w,g)=>ServerI18n.t(w,g),b=(w,g)=>{typeof showToast=="function"&&showToast(w,g)},M={viewer:{targets:["fire","fire_fingerprint","fire_global"],unitKey:"rlMaxMessages"},other:{targets:["api","admin","login","fire_admin"],unitKey:"rlMaxRequests"}},T={fire:"rlTargetViewer",fire_fingerprint:"rlTargetDevice",fire_global:"rlTargetRoom",api:"ratelimitScopeApiDesc",admin:"ratelimitScopeAdminDesc",login:"ratelimitScopeLoginDesc",fire_admin:"rlTargetTokenLane"},B=[10,30,60,300,3600];function x(w){return w>=3600&&w%3600===0?o("rlHours",{n:w/3600}):w>60&&w%60===0?o("rlMinutes",{n:w/60}):o("rlSeconds",{n:w})}function j(w){let g=M[w];return`
            <div class="admin-ratelimit-form" data-rl-form="${w}">
              <div class="admin-ratelimit-row-body admin-ratelimit-row-body--form">
                <label class="admin-ratelimit-field">
                  <span>${o("rlTargetLabel")}</span>
                  <select data-rl-target>
                    ${g.targets.map(R=>`<option value="${R}">${f(o(T[R]))}</option>`).join("")}
                  </select>
                </label>
                <label class="admin-ratelimit-field">
                  <span>${o(g.unitKey)}</span>
                  <input type="number" step="1" inputmode="numeric" data-rl-limit />
                </label>
                <label class="admin-ratelimit-field">
                  <span>${o("rlPer")}</span>
                  <select data-rl-window>
                    ${B.map(R=>`<option value="${R}">${f(x(R))}</option>`).join("")}
                  </select>
                </label>
                <div class="admin-ratelimit-field admin-ratelimit-save-field">
                  <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save">${o("ratelimitSaveBtn")}</button>
                </div>
              </div>
              <div class="admin-ratelimit-usage">
                <svg class="admin-ratelimit-sparkline" data-rl-spark viewBox="0 0 96 24" preserveAspectRatio="none" aria-hidden="true">
                  <polyline points="" fill="none" stroke="currentColor" stroke-width="1.4" />
                </svg>
                <span class="admin-ratelimit-bar-text" data-rl-current>\u2014</span>
                <div class="admin-ratelimit-bar" data-rl-bar-wrap hidden>
                  <div class="admin-ratelimit-bar-fill is-blocked" data-rl-bar></div>
                </div>
              </div>
            </div>`}function E(){return`
      <div id="${c}" class="admin-ratelimit-page hud-page-stack lg:col-span-2">
        <div class="admin-ratelimit-rows">
          <div class="admin-ratelimit-row" data-rl-pace>
            ${j("viewer")}
            <div class="admin-ratelimit-row-body admin-ratelimit-row-body--pace admin-ratelimit-row-body--next">
              <label class="admin-ratelimit-field">
                <span>${o("ratelimitCooldownLabel")}</span>
                <input type="number" min="0" max="10" step="0.5" inputmode="decimal" data-rl-cooldown />
              </label>
              <div class="admin-ratelimit-field admin-ratelimit-save-field">
                <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save-cooldown">${o("ratelimitSaveBtn")}</button>
              </div>
            </div>
            <div class="admin-ratelimit-row-body admin-ratelimit-row-body--pace admin-ratelimit-row-body--next">
              <label class="admin-ratelimit-field">
                <span>${o("ratelimitOnscreenMaxLabel")}</span>
                <input type="number" min="0" max="200" step="1" inputmode="numeric" data-rl-onscreen-max />
              </label>
              <label class="admin-ratelimit-field">
                <span>${o("ratelimitOnscreenModeLabel")}</span>
                <select data-rl-onscreen-mode>
                  <option value="drop">${o("ratelimitOnscreenModeDrop")}</option>
                  <option value="queue">${o("ratelimitOnscreenModeQueue")}</option>
                </select>
              </label>
              <div class="admin-ratelimit-field admin-ratelimit-save-field">
                <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save-onscreen">${o("ratelimitSaveBtn")}</button>
              </div>
            </div>
          </div>
        </div>

        <div class="hud-stats-strip">
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value" data-rl-sum-hits>\u2014</span>
            <span class="hud-stat-tile-label" data-rl-sum-hits-delta>${o("ratelimitCalculatingLabel")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-amber" data-rl-sum-viol>\u2014</span>
            <span class="hud-stat-tile-label" data-rl-sum-viol-rate>${o("ratelimitBlockRateLabel")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-crimson" data-rl-sum-locked>\u2014</span>
            <span class="hud-stat-tile-label">${window.AdminUtils.withNote(o("ratelimitLoginLabel"),o("ratelimitLockedHint"))}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-cyan" data-rl-sum-black>\u2014</span>
            <span class="hud-stat-tile-label">${o("ratelimitBlacklistHint")}</span>
          </div>
        </div>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="other">
          <summary class="admin-ui-page-title">${o("rlFoldOther")}</summary>
          <div class="admin-ratelimit-row">
            ${j("other")}
          </div>
        </details>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="ip">
          <summary class="admin-ui-page-title">
            <span>${o("rlFoldIp")}</span>
            <span class="admin-ratelimit-fold-count" data-rl-ip-summary></span>
          </summary>
          <div class="admin-ratelimit-ip-policy">
            <div class="admin-ratelimit-ip-form">
              <input type="text" data-rl-ip-input placeholder="${o("ratelimitIpInputPlaceholder")}" maxlength="43" autocomplete="off" spellcheck="false" />
              <select data-rl-ip-select aria-label="${o("ratelimitIpSelectAriaLabel")}">
                <option value="allowlist">${o("ratelimitAllowlistOption")}</option>
                <option value="denylist">${o("ratelimitDenylistOption")}</option>
              </select>
              <button type="button" class="admin-ui-action is-primary" data-rl-ip-add>${o("ratelimitIpAddBtn")}</button>
            </div>
            <div class="admin-ratelimit-ip-error" data-rl-ip-error hidden></div>
            <div class="admin-ratelimit-ip-lists">
              <div class="admin-ratelimit-ip-col" data-rl-ip-col="allowlist">
                <div class="admin-ratelimit-ip-col-head">
                  <span class="lbl">${o("ratelimitAllowlistOption")}</span>
                  <span class="cnt" data-rl-ip-allow-count>0</span>
                </div>
                <div class="admin-ratelimit-ip-col-body" data-rl-ip-body="allowlist">
                  <div class="admin-ratelimit-vfeed-empty">${o("ratelimitNoEntriesYet",{list:o("ratelimitAllowlistName")})}</div>
                </div>
              </div>
              <div class="admin-ratelimit-ip-col" data-rl-ip-col="denylist">
                <div class="admin-ratelimit-ip-col-head">
                  <span class="lbl">${o("ratelimitDenylistOption")}</span>
                  <span class="cnt" data-rl-ip-deny-count>0</span>
                </div>
                <div class="admin-ratelimit-ip-col-body" data-rl-ip-body="denylist">
                  <div class="admin-ratelimit-vfeed-empty">${o("ratelimitNoEntriesYet",{list:o("ratelimitDenylistName")})}</div>
                </div>
              </div>
            </div>
          </div>
        </details>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="blocked">
          <summary class="admin-ui-page-title">
            <span>${o("rlFoldBlocked")}</span>
            <span class="admin-ratelimit-fold-count" data-rl-vcount></span>
          </summary>
          <div class="admin-ratelimit-suggestions" data-rl-suggestions></div>
          <div class="admin-ratelimit-violations">
            <div class="admin-ratelimit-vfeed-table">
              <div class="admin-ratelimit-vfeed-row is-head">
                <span>${o("uiColTime")}</span><span>${o("rlTargetLabel")}</span><span>IP</span>
              </div>
              <div class="admin-ratelimit-vfeed-body" data-rl-vbody>
                <div class="admin-ratelimit-vfeed-empty">${o("ratelimitNoViolationsYet")}</div>
              </div>
            </div>
          </div>
        </details>

        <div class="admin-ratelimit-footer">
          <button type="button" class="admin-ui-action admin-rl-footer-action" data-rl-action="reset">${o("ratelimitResetBtn")}</button>
        </div>
      </div>`}function _(w){let g={},R={},I=!1,C=0,$=Array.from(w.querySelectorAll("[data-rl-form]")),P=h=>({target:h.querySelector("[data-rl-target]"),limit:h.querySelector("[data-rl-limit]"),window:h.querySelector("[data-rl-window]"),current:h.querySelector("[data-rl-current]"),barWrap:h.querySelector("[data-rl-bar-wrap]"),bar:h.querySelector("[data-rl-bar]"),spark:h.querySelector("[data-rl-spark]")}),L=h=>o(T[h]||h);function k(h){let S=P(h);S.window.disabled=S.limit.value.trim()!==""&&Number(S.limit.value)===0}function m(h){let S=P(h),U=g[S.target.value];if(U){if(S.limit.min=U.min,S.limit.max=U.max,S.limit.value=U.limit,S.window.querySelectorAll("option[data-rl-custom]").forEach(O=>O.remove()),!S.window.querySelector(`option[value="${U.window}"]`)){let O=document.createElement("option");O.value=String(U.window),O.textContent=x(U.window),O.dataset.rlCustom="1",S.window.appendChild(O)}S.window.value=String(U.window),k(h)}}function y(h){let S=P(h),U=R[S.target.value],O=U&&U.hits||0,W=U&&U.violations||0;S.current.textContent=U?o("ratelimitHitsViolations",{hits:O.toLocaleString(),viol:W.toLocaleString()}):"\u2014",S.barWrap.hidden=O+W===0,S.bar.style.width=O+W===0?"0":(W/(O+W)*100).toFixed(1)+"%",u(S.spark,U&&(U.bucket_history||U.history))}function u(h,S){if(!h)return;let U=96,O=24,W=Array.isArray(S)&&S.length?S.slice(-24):new Array(24).fill(0),Z=Math.max(1,...W),ae=U/Math.max(1,W.length-1),re=W.map((he,xe)=>`${(xe*ae).toFixed(1)},${(O-2-he/Z*(O-4)).toFixed(1)}`).join(" "),me=h.querySelector("polyline");me&&me.setAttribute("points",re)}async function s(){let h=C;try{let S=await fetch("/admin/ratelimit/config",{credentials:"same-origin"});if(!S.ok)return;let U=await S.json();if(h!==C){await s();return}g=U&&U.scopes||{},$.forEach(m)}catch{}}let a=!1;async function t(){if(a)return;a=!0;let h=null;try{let Z=await fetch("/admin/metrics",{credentials:"same-origin"});Z.ok&&(h=await Z.json())}catch{}finally{a=!1}let S=h&&h.rate_limits;if(R=S||{},$.forEach(y),!h)return;l(),d(h.recent_violations);let U=w.querySelector("[data-rl-sum-viol]"),O=w.querySelector("[data-rl-sum-viol-rate]"),W=w.querySelector("[data-rl-sum-locked]");if(S&&S.totals){let Z=S.totals.hits||0,ae=S.totals.violations||0;U&&(U.textContent=ae.toLocaleString()),O&&(O.textContent=Z+ae>0?o("ratelimitBlockRateValue",{rate:(ae/(Z+ae)*100).toFixed(1)}):"\u2014"),W&&(W.textContent=o("ratelimitLockedSources",{n:(S.totals.locked_sources||0).toLocaleString()}))}else U&&(U.textContent="\u2014"),O&&(O.textContent="\u2014"),W&&(W.textContent="\u2014")}async function n(){try{let h=window.AdminBootstrap;h&&typeof h.primeBootstrap=="function"&&await h.primeBootstrap();let S=h&&h.bootstrapSection?h.bootstrapSection("history_stats"):null,U=h&&h.bootstrapSection?h.bootstrapSection("blacklist"):null,[O,W]=await Promise.all([S?null:fetch("/admin/history?hours=24&limit=1",{credentials:"same-origin"}),U?null:fetch("/admin/blacklist/get",{credentials:"same-origin"})]),Z=S||(O&&O.ok?await O.json():null);if(Z){let re=w.querySelector("[data-rl-sum-hits]"),me=w.querySelector("[data-rl-sum-hits-delta]");re&&(re.textContent=(Z.stats&&Z.stats.last_24h||0).toLocaleString()),me&&(me.textContent=o("ratelimitSumTotal",{n:(Z.stats&&Z.stats.total||0).toLocaleString()}))}let ae=U||(W&&W.ok?await W.json():null);if(ae){let re=Array.isArray(ae)?ae:ae.entries||ae.keywords||[],me=w.querySelector("[data-rl-sum-black]");me&&(me.textContent=re.length?o("ratelimitCountUnit",{n:re.length}):"0")}}catch{}}function d(h){let S=w.querySelector("[data-rl-vbody]"),U=w.querySelector("[data-rl-vcount]");if(!S)return;let O=Array.isArray(h)?h:[];if(U&&(U.textContent=O.length?String(O.length):""),O.length===0){S.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${o("ratelimitNoViolationsYet")}</div>`;return}let W=ae=>String(ae).padStart(2,"0"),Z=ae=>{let re=new Date(ae*1e3);return`${W(re.getHours())}:${W(re.getMinutes())}:${W(re.getSeconds())}`};S.innerHTML=O.slice(0,30).map(ae=>`
        <div class="admin-ratelimit-vfeed-row">
          <span class="admin-ratelimit-vfeed-time">${Z(ae.ts)}</span>
          <span class="admin-ratelimit-vfeed-scope">${f(L(ae.scope||""))}</span>
          <span class="admin-ratelimit-vfeed-ip">${f(ae.ip||"")}</span>
        </div>
      `).join("")}function l(){let h=w.querySelector("[data-rl-suggestions]");if(h&&(h.innerHTML=Object.keys(T).map(S=>{let U=R[S],O=U&&U.suggestion;if(!O)return"";let W=o("ratelimitSuggestDetail",{p95:Number(O.p95_per_second||0).toFixed(2),limit:U.limit||"\u2014",window:U.window||"\u2014",suggLimit:O.suggested_limit,suggWindow:O.suggested_window});return`
          <div class="admin-ratelimit-suggest" data-rl-suggest="${S}">
            <span class="admin-ratelimit-suggest-icon" aria-hidden="true">\u25B2</span>
            <span class="admin-ratelimit-suggest-body">
              <span class="admin-ratelimit-suggest-title">${f(L(S))}</span>
              <span class="admin-ratelimit-suggest-detail">${f(W)}</span>
            </span>
            <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="apply-suggest" data-rl-apply="${S}" data-rl-suggest-limit="${Number(O.suggested_limit)}" data-rl-suggest-window="${Number(O.suggested_window)}">${o("ratelimitApplySuggestBtn")}</button>
          </div>`}).join(""),h.children.length&&!I)){I=!0;let S=h.closest("details");S&&(S.open=!0)}}async function p(h,S,U,O){h.disabled=!0;try{let W=await window.csrfFetch("/admin/ratelimit/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scope:S,limit:U,window:O})});if(W.ok){let ae=await W.json();return C+=1,g[S]=Object.assign({},g[S],{limit:ae.limit,window:ae.window,saved:!0}),ae.persisted===!1?b(o("rlNotPersisted"),!1):b(o("ratelimitPaceSavedToast"),!0),!0}let Z=await W.clone().json().catch(()=>({}));b(o("ratelimitApplyFailedToast",{msg:Z&&Z.error||`HTTP ${W.status}`}),!1)}catch{b(o("ratelimitApplyFailedToast",{msg:o("ratelimitNetworkError")}),!1)}finally{h.disabled=!1}return!1}let e={cooldown:w.querySelector("[data-rl-cooldown]"),max:w.querySelector("[data-rl-onscreen-max]"),mode:w.querySelector("[data-rl-onscreen-mode]")};async function i(){try{let h=await fetch("/get_settings",{credentials:"same-origin"});if(h.ok){let S=(await h.json()).ViewerFireCooldownSec;e.cooldown&&Array.isArray(S)&&(e.cooldown.value=S[1])}}catch{}try{let h=await fetch("/admin/api/onscreen-limits",{credentials:"same-origin"});if(h.ok){let S=await h.json();e.max&&(e.max.value=S.max_onscreen_danmu),e.mode&&(e.mode.value=S.overflow_mode),r()}}catch{}}function r(){!e.max||!e.mode||(e.mode.disabled=Number(e.max.value)===0)}e.max&&e.max.addEventListener("input",r);async function v(h,S,U){h.disabled=!0;try{let O=await window.csrfFetch(S,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(U)});if(O.ok)b(o("ratelimitPaceSavedToast"),!0);else{let W=await O.clone().json().catch(()=>({}));b(o("ratelimitApplyFailedToast",{msg:W&&W.error||`HTTP ${O.status}`}),!1)}}catch{b(o("ratelimitApplyFailedToast",{msg:o("ratelimitNetworkError")}),!1)}finally{h.disabled=!1}}w.addEventListener("click",async h=>{let S=h.target.closest("[data-rl-action]");if(!S)return;let U=S.dataset.rlAction;if(U==="save"){let O=S.closest("[data-rl-form]"),W=P(O),Z=W.limit.value.trim(),ae=Number(Z),re=parseInt(W.window.value,10);if(Z===""||!Number.isInteger(ae)||ae<0||!Number.isFinite(re)){b(o("ratelimitInvalidInputToast"),!1);return}let me=g[W.target.value];if(me&&(ae<me.min||ae>me.max)){b(o("rlOutOfRange",{min:me.min,max:me.max}),!1);return}await p(S,W.target.value,ae,re)&&(m(O),t());return}if(U==="apply-suggest"){let O=S.dataset.rlApply,W=parseInt(S.dataset.rlSuggestLimit,10),Z=parseInt(S.dataset.rlSuggestWindow,10);if(!O||!Number.isFinite(W)||!Number.isFinite(Z))return;let ae=g[O];if(ae&&(W<ae.min||W>ae.max)){b(o("rlOutOfRange",{min:ae.min,max:ae.max}),!1);return}await p(S,O,W,Z)&&($.forEach(re=>{P(re).target.value===O&&m(re)}),t());return}if(U==="save-cooldown"){let O=parseFloat(e.cooldown&&e.cooldown.value);if(!Number.isFinite(O)||O<0||O>10){b(o("ratelimitInvalidInputToast"),!1);return}await v(S,"/admin/update",{type:"ViewerFireCooldownSec",value:O,index:1});return}if(U==="save-onscreen"){let O=e.max?e.max.value.trim():"",W=Number(O);if(O===""||!Number.isInteger(W)||W<0||W>200){b(o("ratelimitInvalidInputToast"),!1);return}await v(S,"/admin/api/onscreen-limits",{max_onscreen_danmu:W,overflow_mode:e.mode&&e.mode.value==="queue"?"queue":"drop"});return}if(U==="reset"){S.disabled=!0;try{let O=await window.csrfFetch("/admin/ratelimit/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(O.ok){let W=await O.json();C+=1,g=W&&W.scopes||g,$.forEach(m),t(),W&&W.persisted===!1?b(o("rlNotPersisted"),!1):b(o("ratelimitResetDoneToast"),!0)}else b(o("ratelimitApplyFailedToast",{msg:`HTTP ${O.status}`}),!1)}catch{b(o("ratelimitApplyFailedToast",{msg:o("ratelimitNetworkError")}),!1)}finally{S.disabled=!1}}}),w.addEventListener("change",h=>{let S=h.target.closest&&h.target.closest("[data-rl-form]");!S||!h.target.matches("[data-rl-target]")||(m(S),y(S),t())}),w.addEventListener("input",h=>{let S=h.target.closest&&h.target.closest("[data-rl-form]");S&&h.target.matches("[data-rl-limit]")&&k(S)});let D=/^([0-9a-f:.]+)(\/\d{1,3})?$/i,A={allowlist:[],denylist:[]},N={input:w.querySelector("[data-rl-ip-input]"),select:w.querySelector("[data-rl-ip-select]"),addBtn:w.querySelector("[data-rl-ip-add]"),summary:w.querySelector("[data-rl-ip-summary]"),error:w.querySelector("[data-rl-ip-error]"),allowCount:w.querySelector("[data-rl-ip-allow-count]"),denyCount:w.querySelector("[data-rl-ip-deny-count]"),allowBody:w.querySelector('[data-rl-ip-body="allowlist"]'),denyBody:w.querySelector('[data-rl-ip-body="denylist"]')};function K(h){if(N.error){if(!h){N.error.hidden=!0,N.error.textContent="";return}N.error.hidden=!1,N.error.textContent=h}}function Q(h){let S=h==="allowlist"?N.allowBody:N.denyBody,U=h==="allowlist"?N.allowCount:N.denyCount;if(!S||!U)return;let O=Array.isArray(A[h])?A[h]:[];if(U.textContent=String(O.length),O.length===0){let W=ServerI18n.t(h==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName");S.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${ServerI18n.t("ratelimitNoEntriesYet",{list:W})}</div>`;return}S.innerHTML=O.map(W=>{let Z=ServerI18n.t("ratelimitRemoveEntryTitle",{entry:f(W)});return`
        <div class="admin-ratelimit-ip-chip" data-rl-ip-entry="${f(W)}">
          <span class="admin-ratelimit-ip-chip-cidr">${f(W)}</span>
          <button type="button" class="admin-ratelimit-ip-chip-remove" data-rl-ip-remove="${f(W)}" data-rl-ip-remove-kind="${h}" title="${Z}" aria-label="${Z}">\xD7</button>
        </div>
      `}).join("")}function se(){if(Q("allowlist"),Q("denylist"),N.summary){let h=(A.allowlist||[]).length,S=(A.denylist||[]).length;N.summary.textContent=ServerI18n.t("ratelimitIpCounts",{allow:h,deny:S})}}async function z(){try{let h=await fetch("/admin/ratelimit/ip-rules",{credentials:"same-origin"});if(!h.ok){N.summary&&(N.summary.textContent=ServerI18n.t("ratelimitLoadFailedStatus",{status:h.status}));return}let S=await h.json();S&&typeof S=="object"&&(A={allowlist:Array.isArray(S.allowlist)?S.allowlist:[],denylist:Array.isArray(S.denylist)?S.denylist:[]},se())}catch{N.summary&&(N.summary.textContent=ServerI18n.t("ratelimitNetworkError"))}}async function q(h,{toastLabel:S}={}){try{let U=await window.csrfFetch("/admin/ratelimit/ip-rules",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(h)});if(U.ok){let Z=await U.json();return A={allowlist:Array.isArray(Z.allowlist)?Z.allowlist:[],denylist:Array.isArray(Z.denylist)?Z.denylist:[]},se(),K(""),S&&typeof showToast=="function"&&showToast(S,!0),!0}let O=await U.json().catch(()=>({})),W=O&&O.error||`HTTP ${U.status}`;return K(W),!1}catch{return K(ServerI18n.t("ratelimitNetworkError")),!1}}N.addBtn&&N.addBtn.addEventListener("click",async()=>{if(!N.input||!N.select)return;let h=(N.input.value||"").trim();if(!h){K(ServerI18n.t("ratelimitIpRequiredError"));return}if(!D.test(h)){K(ServerI18n.t("ratelimitIpFormatError"));return}let S=N.select.value==="denylist"?"denylist":"allowlist",U=Array.from(new Set([...A[S]||[],h]));await q({[S]:U},{toastLabel:ServerI18n.t("ratelimitToastAdded",{list:ServerI18n.t(S==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:h})})&&(N.input.value="")}),N.input&&(N.input.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),N.addBtn&&N.addBtn.click())}),N.input.addEventListener("input",()=>{N.error&&!N.error.hidden&&K("")})),w.addEventListener("click",async h=>{let S=h.target.closest("[data-rl-ip-remove]");if(!S)return;let U=S.dataset.rlIpRemove,O=S.dataset.rlIpRemoveKind==="denylist"?"denylist":"allowlist",W=(A[O]||[]).filter(Z=>Z!==U);await q({[O]:W},{toastLabel:ServerI18n.t("ratelimitToastRemoved",{list:ServerI18n.t(O==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:U})})}),z(),s(),i(),document.addEventListener("admin-undo-applied",({detail:h})=>{h&&h.area==="style"&&document.body.contains(w)&&i()}),t(),n()}document.addEventListener("admin-panel-rendered",()=>{let w=document.getElementById("settings-grid");w&&!document.getElementById(c)&&w.insertAdjacentHTML("beforeend",E())}),document.addEventListener("admin-route-applied",({detail:w})=>{if(w.route!=="moderation"||w.leaf!=="ratelimit")return;let g=document.getElementById(c);!g||g.dataset.bound||(g.dataset.bound="1",_(g))})})()});var Pt=Se(()=>{(function(){"use strict";let c="sec-viewer-theme",f="danmu.viewerTheme.v1",o=[{id:"default",nameKey:"viewerThemePresetDefaultName",bg:"#050910",primary:"#7DD3FC",hero:"#FCD34D",mode:"dark",font:"Zen Kaku Gothic New"},{id:"daylight",nameKey:"viewerThemePresetDaylightName",bg:"#F8FAFC",primary:"#0284C7",hero:"#D97706",mode:"light",font:"Zen Kaku Gothic New"},{id:"cinema",nameKey:"viewerThemePresetCinemaName",bg:"#0A0A0F",primary:"#FBBF24",hero:"#FCD34D",mode:"dark",font:"Chakra Petch"},{id:"retro",nameKey:"viewerThemePresetRetroName",bg:"#1A1511",primary:"#FB923C",hero:"#FDE68A",mode:"dark",font:"Bebas Neue"}];function b(){return`
      <!-- 2026-11-14 \u5F48\u5E55\u6A23\u5F0F\u5408\u4E00\uFF1A\u89C0\u773E\u9801\u5916\u89C0\u8B8A\u6210\u5F48\u5E55\u6A23\u5F0F\u9801\u88E1\u9810\u8A2D\u6536\u5408\u7684\u4E00\u584A
           \uFF08\u5C11\u7528\uFF1B#/viewer/page \u6703\u5C55\u958B\u5B83\uFF09\u3002summary \u5C31\u662F\u6A19\u984C\u3002 -->
      <details id="${c}" class="admin-vt-page admin-dsp2-fold lg:col-span-2">
        <summary class="admin-ui-page-title">${ServerI18n.t("viewerThemePageTitle")}</summary>
        <div class="hud-page-stack">
        <p class="admin-ui-page-note">${ServerI18n.t("viewerThemePageNote")}</p>

        <div class="admin-vt-grid">
          <div class="admin-vt-controls">
            <div class="admin-vt-card">
              <div class="admin-vt-card-head"><span class="title">${ServerI18n.t("viewerThemePresetsTitle")}</span></div>
              <div class="admin-vt-presets" data-vt-presets></div>
            </div>

            <div class="admin-vt-card">
              <div class="admin-vt-card-head"><span class="title">${ServerI18n.t("viewerThemePreviewModeTitle")}</span><span class="admin-vt-note">${ServerI18n.t("viewerThemePreviewModeKickerNote")}</span></div>
              <div class="admin-vt-mode" data-vt-mode>
                <button type="button" data-vt-mode-btn="dark"><span class="icon">\u25D0</span><span class="lbl">${ServerI18n.t("viewerThemeModeDark")}</span><span class="sub">${ServerI18n.t("lbDark")}</span></button>
                <button type="button" data-vt-mode-btn="light"><span class="icon">\u263C</span><span class="lbl">${ServerI18n.t("viewerThemeModeLight")}</span><span class="sub">${ServerI18n.t("lbLight")}</span></button>
                <button type="button" data-vt-mode-btn="auto"><span class="icon">\u25D1</span><span class="lbl">${ServerI18n.t("viewerThemeModeAuto")}</span><span class="sub">${ServerI18n.t("lbAuto")}</span></button>
              </div>
            </div>

            <!-- 2026-05-16: VIEWER FORCE OVERRIDE \u2014 pushes to backend.
                 Audience /fire follows prefers-color-scheme + navigator.language
                 by default; admin can force theme + language from here. The
                 in-viewer toggles were removed, so this card is the only
                 way to override. -->
            <div class="admin-vt-card admin-vt-force">
              <div class="admin-vt-card-head">
                <span class="title">${ServerI18n.t("viewerThemeForceOverrideTitle")}</span>
                <span class="admin-vt-note">${ServerI18n.t("viewerThemeForceOverrideKickerNote")}</span>
              </div>
              <div class="admin-vt-force-row">
                <div class="admin-vt-force-label">
                  <span class="title">${ServerI18n.t("viewerThemeForceThemeLabel")}</span>
                  <span class="admin-vt-note">${ServerI18n.t("viewerThemeThemeModeKickerNote")}</span>
                </div>
                <div class="admin-vt-mode" data-vt-theme-force>
                  <button type="button" data-vt-theme-btn="auto"><span class="icon">\u25D1</span><span class="lbl">${ServerI18n.t("viewerThemeModeAuto")}</span><span class="sub">${ServerI18n.t("lbAuto")}</span></button>
                  <button type="button" data-vt-theme-btn="force-light"><span class="icon">\u263C</span><span class="lbl">${ServerI18n.t("viewerThemeForceLight")}</span></button>
                  <button type="button" data-vt-theme-btn="force-dark"><span class="icon">\u25D0</span><span class="lbl">${ServerI18n.t("viewerThemeForceDark")}</span></button>
                </div>
              </div>
              <div class="admin-vt-force-row">
                <div class="admin-vt-force-label">
                  <span class="title">${ServerI18n.t("viewerThemeForceLangLabel")}</span>
                  <span class="admin-vt-note">${ServerI18n.t("viewerThemeLangModeKickerNote")}</span>
                </div>
                <div class="admin-vt-mode" data-vt-lang-force>
                  <button type="button" data-vt-lang-btn="auto"><span class="icon">\u232C</span><span class="lbl">${ServerI18n.t("viewerThemeFollowBrowser")}</span><span class="sub">${ServerI18n.t("lbAuto")}</span></button>
                  <!-- D-4\uFF1A\u8A9E\u8A00\u81EA\u7A31\u540D\uFF08\u7E41\u9AD4\u4E2D\u6587\uFF0FEnglish\uFF0F\u65E5\u672C\u8A9E\uFF0F\uD55C\uAD6D\uC5B4\uFF09\u662F\u8A9E\u8A00\u9078\u64C7\u5668
                       \u6163\u4F8B\u2014\u2014\u7528\u8A72\u8A9E\u8A00\u81EA\u8EAB\u6587\u5B57\u5448\u73FE\uFF0C\u4E0D\u96A8 admin UI \u8A9E\u8A00\u7FFB\u8B6F\uFF0C\u4E0D\u642C\u3002icon
                       \u5B57\u7B26\uFF08\u4E2D/EN/\u65E5/\uD55C\uFF09\u540C\u7406\uFF0C\u7DAD\u6301\u539F\u6A23\u3002 -->
                  <button type="button" data-vt-lang-btn="force-zh"><span class="icon">\u4E2D</span><span class="lbl">\u7E41\u9AD4\u4E2D\u6587</span></button>
                  <button type="button" data-vt-lang-btn="force-en"><span class="icon">EN</span><span class="lbl">English</span></button>
                  <button type="button" data-vt-lang-btn="force-ja"><span class="icon">\u65E5</span><span class="lbl">\u65E5\u672C\u8A9E</span></button>
                  <button type="button" data-vt-lang-btn="force-ko"><span class="icon">\uD55C</span><span class="lbl">\uD55C\uAD6D\uC5B4</span></button>
                </div>
              </div>
              <div class="admin-vt-force-note">
                <p>${ServerI18n.t("viewerThemeForceBoundaryNote")}</p>
              </div>
            </div>

            <div class="admin-vt-card">
              <div class="admin-vt-card-head"><span class="title">${ServerI18n.t("viewerThemeColorsTitle")}</span></div>
              <div class="admin-vt-color-rows" data-vt-colors></div>
            </div>

            <div class="admin-vt-card">
              <div class="admin-vt-card-head"><span class="title">Logo</span><span class="admin-vt-note">${ServerI18n.t("viewerThemeLogoKickerSpec")}</span></div>
              <label class="admin-vt-logo-drop" data-vt-logo-drop>
                <span class="hint-empty">${ServerI18n.t("viewerThemeLogoDropHint")}<br><small>${ServerI18n.t("viewerThemeLogoDropHintSmall")}</small></span>
                <img class="hint-preview" hidden data-vt-logo-preview alt="logo" />
                <input type="file" accept="image/png,image/jpeg" class="sr-only" data-vt-logo-input />
              </label>
              <div class="admin-vt-logo-actions" hidden data-vt-logo-actions>
                <button type="button" data-vt-logo-publish>${ServerI18n.t("publishEventLogo")}</button>
                <button type="button" data-vt-logo-remove>${ServerI18n.t("viewerThemeLogoRemove")}</button>
              </div>
            </div>

            <div class="admin-vt-card">
              <div class="admin-vt-card-head"><span class="title">${ServerI18n.t("viewerThemeFontTitle")}</span><span class="admin-vt-note">${ServerI18n.t("viewerThemeFontKickerNote")}</span></div>
              <select data-vt-font>
                <option value="Zen Kaku Gothic New">${window.AdminUtils.withNote("Zen Kaku",ServerI18n.t("viewerThemeFontDescDefault"))}</option>
                <option value="Noto Sans TC">${window.AdminUtils.withNote("Noto Sans TC",ServerI18n.t("viewerThemeFontDescNotoTC"))}</option>
                <option value="Chakra Petch">${window.AdminUtils.withNote("Chakra Petch",ServerI18n.t("viewerThemeFontDescChakra"))}</option>
                <option value="Bebas Neue">${window.AdminUtils.withNote("Bebas Neue",ServerI18n.t("viewerThemeFontDescBebas"))}</option>
                <option value="IBM Plex Mono">${window.AdminUtils.withNote("IBM Plex Mono",ServerI18n.t("viewerThemeFontDescMono"))}</option>
                <option value="system-ui">${window.AdminUtils.withNote("System UI",ServerI18n.t("viewerThemeFontDescSystem"))}</option>
              </select>
              <div class="admin-vt-font-specimen" data-vt-font-specimen>${ServerI18n.t("viewerThemeFontSpecimen")}</div>
            </div>

            <div class="admin-vt-persist">
              <button type="button" class="admin-ui-action admin-vt-reset" data-vt-action="reset">${ServerI18n.t("viewerThemeResetBtn")}</button>
            </div>
          </div>

          <div class="admin-vt-preview">
            <div class="admin-vt-preview-head">
              <span class="admin-vt-note">${ServerI18n.t("viewerThemePreviewNote")}</span>
              <div class="admin-vt-device" data-vt-device>
                <button type="button" data-vt-device-btn="desktop" class="is-active">${ServerI18n.t("viewerThemeDeviceDesktop")}</button>
                <button type="button" data-vt-device-btn="tablet">${ServerI18n.t("viewerThemeDeviceTablet")}</button>
                <button type="button" data-vt-device-btn="mobile">${ServerI18n.t("viewerThemeDeviceMobile")}</button>
              </div>
            </div>
            <div class="admin-vt-contrast" data-vt-contrast></div>
            <div class="admin-vt-preview-frame" data-vt-frame>
              <div class="admin-vt-preview-stage" data-vt-stage>
                <div class="hero">
                  <div class="logo" data-vt-preview-logo>Danmu Fire</div>
                  <span class="admin-ui-chip admin-vt-preview-status"><span class="dot"></span>${ServerI18n.t("viewerThemePreviewConnected")}</span>
                </div>
                <div class="stream">
                  <span class="row"><b>@guest1</b><span>${ServerI18n.t("viewerThemeDemoMsgGuest")}</span></span>
                  <span class="row"><b>@guest2</b><span>${ServerI18n.t("viewerThemeDemoMsgAudience")}</span></span>
                  <span class="row self"><b>@${ServerI18n.t("viewerThemeDemoYouLabel")}</b><span>${ServerI18n.t("viewerThemeDemoMsgYou")}</span></span>
                </div>
                <div class="composer">
                  <input type="text" placeholder="${ServerI18n.t("viewerThemeComposerPlaceholder")}" disabled />
                  <button type="button">${ServerI18n.t("fireDanmu")}</button>
                </div>
              </div>
            </div>

            <div class="admin-viewer-theme-legend" data-vt-legend>
              <div class="admin-viewer-theme-legend-head">
                <span class="title">${ServerI18n.t("viewerThemeLegendTitle")}</span>
                <span class="admin-vt-note">${ServerI18n.t("viewerThemeLegendOutOfScope")}${ServerI18n.t("uiListSep")}${ServerI18n.t("viewerThemeLegendKickerNote")}</span>
              </div>
              <div class="admin-viewer-theme-legend-rows">
                <!-- 2026-11-14\uFF1A\u300C\u4E3B\u984C\u300D\u300C\u986F\u793A\u8A2D\u5B9A\u300D\u5169\u5217\u9000\u5834\u2014\u2014\u5B83\u5011\u73FE\u5728\u5C31\u5728\u540C\u4E00\u9801\u4E0A\u3002 -->
                <button type="button" class="admin-viewer-theme-legend-row" data-vt-jump="effects">
                  <span class="k">${ServerI18n.t("viewerThemeLegendRowEffects")}</span>
                  <span class="v">${ServerI18n.t("adminRouteTitle_effects")}</span>
                </button>
                <button type="button" class="admin-viewer-theme-legend-row" data-vt-jump="moderation/ratelimit">
                  <span class="k">${ServerI18n.t("viewerThemeLegendRowModeration")}</span>
                  <span class="v">${ServerI18n.t("adminRouteTitle_moderation")}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        </div>
      </details>`}let M=/^#[0-9a-f]{6}$/i,T=/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i;function B(_){return String(_??"").replace(/[&<>"']/g,w=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[w])}function x(_){let w={};return!_||typeof _!="object"||(["bg","primary","hero"].forEach(g=>{typeof _[g]=="string"&&M.test(_[g])&&(w[g]=_[g])}),(_.mode==="dark"||_.mode==="light")&&(w.mode=_.mode),typeof _.font=="string"&&/^[\w .-]{1,64}$/.test(_.font)&&(w.font=_.font),(_.logo===null||typeof _.logo=="string"&&T.test(_.logo))&&(w.logo=_.logo)),w}function j(_){let w={...o[0],logo:null};try{let v=localStorage.getItem(f);v&&(w={...w,...x(JSON.parse(v))})}catch{}let g=window.DANMU_CONFIG?.hasEventLogo?"/admin/logo":null,R=!1,I="default";function C(){try{localStorage.setItem(f,JSON.stringify(w))}catch{}}function $(v){let D=/^#?([0-9a-f]{6})$/i.exec(v);if(!D)return[0,0,0];let A=parseInt(D[1],16);return[A>>16&255,A>>8&255,A&255]}function P([v,D,A]){let N=[v,D,A].map(K=>(K/=255,K<=.03928?K/12.92:Math.pow((K+.055)/1.055,2.4)));return .2126*N[0]+.7152*N[1]+.0722*N[2]}function L(v,D){let A=P($(v)),N=P($(D)),[K,Q]=A>N?[A,N]:[N,A];return(K+.05)/(Q+.05)}function k(v){return v>=7?{label:"AAA",cls:"is-good"}:v>=4.5?{label:"AA",cls:"is-ok"}:v>=3?{label:ServerI18n.t("vtGradeAaLarge"),cls:"is-meh"}:{label:ServerI18n.t("vtGradeFail"),cls:"is-fail"}}function m(){let v=_.querySelector("[data-vt-presets]");v.innerHTML="",o.forEach(D=>{let A=document.createElement("button");A.type="button",A.className="admin-vt-preset"+(I===D.id?" is-active":""),A.innerHTML=`
          <div class="swatch" style="background:${D.bg}">
            <span style="background:${D.primary}"></span>
            <span style="background:${D.hero}"></span>
          </div>
          <div class="name">${ServerI18n.t(D.nameKey)}</div>
          <div class="mode">${ServerI18n.t(D.mode==="dark"?"lbDark":"lbLight")}</div>
        `,A.addEventListener("click",()=>{w={...w,...D},I=D.id,C(),r()}),v.appendChild(A)})}function y(){_.querySelectorAll("[data-vt-mode-btn]").forEach(v=>{v.classList.toggle("is-active",w.mode===v.dataset.vtModeBtn)})}function u(){let v=_.querySelector("[data-vt-colors]"),D=w.mode==="dark"?"#F8FAFC":"#0F172A",A=[{key:"bg",label:ServerI18n.t("viewerThemeColorLabelBg"),en:"BG",vs:D,vsLbl:ServerI18n.t("viewerThemeColorLabelText")},{key:"primary",label:ServerI18n.t("viewerThemeColorLabelPrimary"),en:"PRIMARY",vs:w.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")},{key:"hero",label:ServerI18n.t("viewerThemeColorLabelHero"),en:"HERO",vs:w.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")}];v.innerHTML=A.map(N=>{let K=L(w[N.key],N.vs),Q=k(K),se=B(w[N.key]);return`
          <div class="admin-vt-color-row">
            <div class="swatch" style="background:${se}"></div>
            <div class="meta">
              <div class="top">
                <span class="label">${N.label}</span>
                <span class="grade ${Q.cls}">${Q.label} ${K.toFixed(1)}</span>
              </div>
              <div class="bottom">
                <input type="color" value="${se}" data-vt-color="${N.key}" />
                <input type="text" value="${se}" data-vt-hex="${N.key}" spellcheck="false" />
                <span class="vs">${ServerI18n.t("vtVs",{name:N.vsLbl})}</span>
              </div>
            </div>
          </div>`}).join("")}function s(){let v=_.querySelector("[data-vt-logo-preview]"),D=_.querySelector(".hint-empty"),A=_.querySelector("[data-vt-logo-actions]");_.querySelector("[data-vt-logo-publish]").hidden=!w.logo,_.querySelector("[data-vt-logo-input]").disabled=R,A.querySelector("[data-vt-logo-remove]").textContent=ServerI18n.t(w.logo?"eventLogoDiscard":"viewerThemeLogoRemove"),A.querySelectorAll("button").forEach(N=>{N.disabled=R}),w.logo||g?(v.src=w.logo||g,v.hidden=!1,D.style.display="none",A.hidden=!1):(v.hidden=!0,D.style.display="",A.hidden=!0)}function a(){let v=_.querySelector("[data-vt-font]");v.value=w.font;let D=_.querySelector("[data-vt-font-specimen]");D.style.fontFamily=w.font}function t(){let v=w.mode==="dark"?"#F8FAFC":"#0F172A",D=N=>ServerI18n.t("vtContrastPair",{a:ServerI18n.t(N),b:ServerI18n.t("viewerThemeColorLabelBg")}),A=[{lbl:D("viewerThemeColorLabelText"),ratio:L(v,w.bg)},{lbl:D("viewerThemeColorLabelPrimary"),ratio:L(w.primary,w.bg)},{lbl:D("viewerThemeColorLabelHero"),ratio:L(w.hero,w.bg)}];_.querySelector("[data-vt-contrast]").innerHTML=A.map(N=>{let K=k(N.ratio);return`<span class="vt-contrast-chip ${K.cls}">${ServerI18n.t("vtContrastChip",{pair:N.lbl,grade:`${K.label} ${N.ratio.toFixed(1)}`})}</span>`}).join("")}function n(){let v=_.querySelector("[data-vt-stage]"),D=w.mode==="dark"?"#F8FAFC":"#0F172A";v.style.setProperty("--vt-bg",w.bg),v.style.setProperty("--vt-primary",w.primary),v.style.setProperty("--vt-hero",w.hero),v.style.setProperty("--vt-fg",D),v.style.fontFamily=w.font;let A=_.querySelector("[data-vt-preview-logo]");if(w.logo||g){let N=document.createElement("img");N.src=w.logo||g,N.style.maxHeight="40px",A.replaceChildren(N)}else A.textContent="Danmu Fire"}let d=window.__adminCtx?.getSettings?.(),l=d?.ViewerThemeMode?.[1]||"auto",p=d?.ViewerLangMode?.[1]||"auto";document.addEventListener("admin-undo-applied",async({detail:v})=>{if(!(!v||v.area!=="style"||!document.body.contains(_)))try{let D=await(await fetch("/get_settings",{credentials:"same-origin"})).json();l=D?.ViewerThemeMode?.[1]||"auto",p=D?.ViewerLangMode?.[1]||"auto",e()}catch{}});function e(){_.querySelectorAll("[data-vt-theme-btn]").forEach(v=>{v.classList.toggle("is-active",v.dataset.vtThemeBtn===l)}),_.querySelectorAll("[data-vt-lang-btn]").forEach(v=>{v.classList.toggle("is-active",v.dataset.vtLangBtn===p)})}async function i(v,D){if(window.csrfFetch)try{let A=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:v,value:D,index:1})});if(!A.ok)throw new Error(A.status);window.showToast&&window.showToast(`${v} = ${D}`,!0)}catch(A){console.warn("[admin-viewer-theme] force-mode update failed:",A),window.showToast&&window.showToast(ServerI18n.t("viewerThemeForceUpdateFailed",{field:v}),!1)}}function r(){m(),y(),u(),s(),a(),t(),n(),e()}_.addEventListener("input",v=>{if(v.target.matches("[data-vt-color]")){let D=v.target.dataset.vtColor;M.test(v.target.value)&&(w[D]=v.target.value,I="custom",C(),r())}else if(v.target.matches("[data-vt-hex]")){let D=v.target.dataset.vtHex;/^#[0-9a-f]{6}$/i.test(v.target.value)&&(w[D]=v.target.value,I="custom",C(),r())}else v.target.matches("[data-vt-font]")&&(w.font=v.target.value,C(),r())}),_.addEventListener("change",v=>{if(v.target.matches("[data-vt-logo-input]")){let D=v.target.files&&v.target.files[0];if(!D)return;if(D.size>500*1024){typeof showToast=="function"&&showToast("Logo \u2264 500 KB",!1);return}let A=new FileReader;A.onload=()=>{v.target.files?.[0]===D&&(w.logo=String(A.result||""),C(),r())},A.readAsDataURL(D)}}),_.addEventListener("click",async v=>{let D=v.target.closest("[data-vt-mode-btn]");if(D){w.mode=D.dataset.vtModeBtn,I="custom",C(),r();return}let A=v.target.closest("[data-vt-theme-btn]");if(A){l=A.dataset.vtThemeBtn,e(),i("ViewerThemeMode",l);return}let N=v.target.closest("[data-vt-lang-btn]");if(N){p=N.dataset.vtLangBtn,e(),i("ViewerLangMode",p);return}let K=v.target.closest("[data-vt-logo-remove], [data-vt-logo-publish]");if(K){if(R)return;let z=K.hasAttribute("data-vt-logo-publish");if(!z&&w.logo){w.logo=null,_.querySelector("[data-vt-logo-input]").value="",C(),r();return}R=!0,s();try{let q={method:z?"POST":"DELETE"};if(z){let[U,O]=w.logo.split(","),W=U.slice(5,U.indexOf(";")),Z=Uint8Array.from(atob(O),ae=>ae.charCodeAt(0));q.body=new FormData,q.body.append("logo",new Blob([Z],{type:W}),"logo")}let h=await window.csrfFetch("/admin/logo",q),S=await h.json();if(!h.ok)throw new Error(S.error||ServerI18n.t("updateFailed"));g=z?"/admin/logo?v="+Date.now():null,window.DANMU_CONFIG.hasEventLogo=z,w.logo=null,_.querySelector("[data-vt-logo-input]").value="",C(),window.showToast(ServerI18n.t(z?"eventLogoPublished":"viewerThemeLogoRemoved"))}catch(q){window.showToast(q.message||ServerI18n.t("updateFailed"),!1)}finally{R=!1,r()}return}let Q=v.target.closest("[data-vt-device-btn]");if(Q){_.querySelectorAll("[data-vt-device-btn]").forEach(z=>z.classList.toggle("is-active",z===Q)),_.querySelector("[data-vt-frame]").dataset.device=Q.dataset.vtDeviceBtn;return}let se=v.target.closest("[data-vt-action]");se&&se.dataset.vtAction==="reset"&&(w={...o[0],logo:null},I="default",C(),r())}),r()}document.addEventListener("click",function(_){let w=_.target.closest("[data-vt-jump]");if(!w)return;let g=w.dataset.vtJump;if(g){_.preventDefault();try{location.hash="#/"+g}catch{}}});function E(){let _=document.getElementById("settings-grid");if(!_||document.getElementById(c))return;_.insertAdjacentHTML("beforeend",b());let w=document.getElementById(c);w&&j(w)}document.addEventListener("admin-route-mount",({detail:_})=>{_.route==="viewer"&&E()})})()});var Rt=Se(()=>{(function(){"use strict";let c="sec-system-overview";function f(){return`
      <div id="${c}" class="admin-soh-v4 hud-page-stack lg:col-span-2" data-tpl="A">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("sohPageTitle")}</h2>
          <div class="admin-ui-page-actions">
            <span class="admin-soh-chip" data-soh-chip>
              <span class="admin-soh-chip__dot" data-soh-banner-dot></span>
              <span data-soh-banner-title>${ServerI18n.t("sohChecking")}</span>
            </span>
          </div>
        </div>

        <div class="admin-soh-kpis">
          ${[{id:"uptime",label:ServerI18n.t("sohMetricUptime")},{id:"conn",label:ServerI18n.t("sohMetricConnected")},{id:"ram",label:ServerI18n.t("sohMetricMemory")},{id:"ver",label:ServerI18n.t("sohMetricVersion")}].map(E=>`
            <div class="admin-soh-kpi" data-m="${E.id}">
              <div class="admin-soh-kpi__label">${E.label}</div>
              <div class="admin-soh-kpi__value" data-m-v>\u2014</div>
              <div class="admin-soh-kpi__sub" data-m-sub></div>
            </div>`).join("")}
        </div>

        <div class="admin-ui-group">
          <div class="admin-ui-group-row">
            <span class="lbl">${ServerI18n.t("sohPublicUrlLabel")}</span>
            <span class="val admin-soh-urlrow">
              <code id="sysoPublicUrl">${location.origin}</code>
              <span class="admin-soh-urlwarn" data-soh-urlwarn hidden>${ServerI18n.t("joinUrlLocalOnly")}</span>
              <button type="button" class="admin-ui-action" data-soh-action="copy-url">${ServerI18n.t("copyBtn")}</button>
              <button type="button" class="admin-ui-action" data-soh-action="show-qr">QR</button>
            </span>
          </div>
          <div class="admin-soh-qr" data-soh-qr hidden></div>

          <!-- 2026-08-19 \u8A2D\u8A08\u7A3F 03\uFF1A\u8A9E\u8A00\u9078\u55AE\u7531\u9802\u6B04\u79FB\u5230\u9019\u88E1\u3002ID \u6CBF\u7528
               server-lang-select\uFF0Ci18n.js \u7684 bindLanguageSelector \u9760\u5B83\u7D81\u5B9A\u3002 -->
          <div class="admin-ui-group-row">
            <span class="lbl">${ServerI18n.t("sohLanguageLabel")}</span>
            <span class="val">
              <select id="server-lang-select" class="admin-ui-select" aria-label="${ServerI18n.t("sohLanguageLabel")}">
                <option value="en">English</option>
                <option value="zh">\u4E2D\u6587</option>
                <option value="ja">\u65E5\u672C\u8A9E</option>
                <option value="ko">\uD55C\uAD6D\uC5B4</option>
              </select>
            </span>
          </div>

          <div class="admin-ui-group-row">
            <span class="lbl">${ServerI18n.t("sohAppearanceLabel")}</span>
            <span class="val admin-soh-seg" role="group" data-soh-theme>
              <button type="button" data-soh-mode="auto">${ServerI18n.t("sohAppearanceAuto")}</button>
              <button type="button" data-soh-mode="light">${ServerI18n.t("sohAppearanceLight")}</button>
              <button type="button" data-soh-mode="dark">${ServerI18n.t("sohAppearanceDark")}</button>
            </span>
          </div>
        </div>
      </div>`}function o(E){let _=Math.floor(E/86400),w=Math.floor(E%86400/3600),g=Math.floor(E%3600/60);return _>0?`${_}d ${String(w).padStart(2,"0")}h ${String(g).padStart(2,"0")}m`:w>0?`${w}h ${String(g).padStart(2,"0")}m`:`${g}m ${String(E%60).padStart(2,"0")}s`}function b(E,_,w){let g=document.querySelector(`[data-m="${E}"]`);if(!g)return;let R=g.querySelector("[data-m-v]");R&&(R.textContent=_);let I=g.querySelector("[data-m-sub]");I&&(I.textContent=w||"")}function M(E){let _=document.querySelector("[data-soh-banner-dot]"),w=document.querySelector("[data-soh-banner-title]"),g=document.querySelector("[data-soh-chip]"),I=!(E.queue_size!=null&&E.queue_capacity!=null&&E.queue_size>=E.queue_capacity);g&&g.classList.toggle("is-warn",!I),_&&_.classList.toggle("is-warn",!I),w&&(w.textContent=I?ServerI18n.t("sohAllHealthy"):ServerI18n.t("sohOneUnhealthy"))}function T(){(async()=>{try{let w=await window.csrfFetch("/admin/metrics");if(!w.ok)return;let g=await w.json(),R=m=>Array.isArray(m)&&m.length?m[m.length-1]:null,I=g.server_started_at?Math.max(0,Math.floor(Date.now()/1e3-g.server_started_at)):0;b("uptime",I>0?o(I):"\u2014","");let C=null;try{let m=await fetch("/admin/audience/stats",{credentials:"same-origin"});m.ok&&(C=(await m.json()).total_live)}catch{}let $=g.ws_clients??0;b("conn",String($+(C||0)),C==null?ServerI18n.t("sohConnOverlaysOnly",{n:$}):ServerI18n.t("sohConnBreakdown",{overlays:$,viewers:C}));let P=R(g.mem_series||[]),L=g.mem_total_mb?(g.mem_total_mb/1024).toFixed(0):null;b("ram",P!=null?`${Number(P).toFixed(0)}%`:"\u2014",L?ServerI18n.t("sohMemorySub",{total:L}):"");let k=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"?";b("ver",`v${k}`,ServerI18n.t("sohVersionSub")),M(g)}catch{}})();let E=document.getElementById(c);if(!E)return;let _=()=>{let w=window.AdminThemeSwitcher&&window.AdminThemeSwitcher.getMode()||"auto";E.querySelectorAll("[data-soh-mode]").forEach(g=>{let R=g.dataset.sohMode===w;g.classList.toggle("is-active",R),g.setAttribute("aria-pressed",R?"true":"false")})};_(),document.addEventListener("admin:theme-mode",_),E.addEventListener("click",function(w){let g=w.target.closest("[data-soh-mode]");if(g){window.AdminThemeSwitcher&&window.AdminThemeSwitcher.setMode(g.dataset.sohMode),_();return}let R=w.target.closest("[data-soh-action]");if(!(!R||R.disabled)){if(R.dataset.sohAction==="copy-url"){let I=document.getElementById("sysoPublicUrl")?.textContent||"";window.AdminUtils.copyText(I);return}if(R.dataset.sohAction==="show-qr"){let I=E.querySelector("[data-soh-qr]");if(!I)return;if(!I.hidden){I.hidden=!0;return}fetch("/admin/qr/public",{credentials:"same-origin"}).then(C=>C.ok?C.json():Promise.reject(C)).then(C=>{B(E,C),I.innerHTML=C.svg,I.hidden=!1}).catch(()=>window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1))}}}),x(E)}function B(E,_){let w=E.querySelector("#sysoPublicUrl"),g=E.querySelector("[data-soh-urlwarn]");w&&_&&_.url&&(w.textContent=_.url),g&&(g.hidden=!(_&&_.source==="unavailable"),g.textContent=_&&_.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:_.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}function x(E){fetch("/admin/qr/public",{credentials:"same-origin"}).then(_=>_.ok?_.json():null).then(_=>{_&&B(E,_)}).catch(()=>{})}function j(){let E=document.getElementById("settings-grid");!E||document.getElementById(c)||(E.insertAdjacentHTML("beforeend",f()),window.ServerI18n.bindLanguageSelector(),T())}document.addEventListener("admin-route-applied",({detail:E})=>{E.route==="system"&&E.leaf==="overview"&&j()})})()});var qt=Se(()=>{(function(){"use strict";let c="sec-polls",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(T){return String(T).replace(/[&<>"']/g,function(B){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[B]})};function o(){return`
      <div id="sec-polls" class="admin-poll-page-v5 hud-page-stack lg:col-span-2" data-tpl="C" data-poll-view="builder">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("pollBuilderPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("pollBuilderPageNote")}
            <a class="admin-poll-deeplink" href="#/poll-deepdive" title="${ServerI18n.t("pollBuilderDeepdiveTitle")}">${ServerI18n.t("pollBuilderDeepdiveLink")}</a></p>
        </div>

        <!-- BUILDER VIEW -->
        <div class="admin-poll-master-detail" data-poll-view-builder>
          <!-- LEFT \xB7 queue with real DnD -->
          <aside class="admin-poll-queue-panel">
            <!-- v8\uFF082026-08-19 \u8A2D\u8A08\u7A3F 07 \xB7 R2\uFF09\uFF1AQUEUE \u82F1\u6587\u5C0D\u7167\u62FF\u6389\uFF0C
                 \u300C\u984C\u76EE\u4F47\u5217\u300D\u6539\u6210\u7A3F\u4E0A\u7684\u300C\u6392\u968A\u4E2D\u7684\u984C\u76EE\u300D\u2014\u2014\u5F8C\u8005\u662F\u767D\u8A71\uFF0C
                 \u524D\u8005\u662F\u8CC7\u6599\u7D50\u69CB\u7684\u540D\u5B57\u3002 -->
            <div class="admin-ui-group-label">${ServerI18n.t("pollQueueTitle")}</div>
            <div class="admin-poll-queue" data-poll-queue></div>
            <button type="button" class="admin-poll-add-btn" data-poll-action="add">${ServerI18n.t("pollBuilderAddQuestion")}</button>

            <!-- \u5FEB\u901F\u7BC4\u672C\uFF08\u7A3F\u4E0A\u6709\u3001\u539F\u672C\u6C92\u6709\uFF09\uFF1A\u4E09\u500B\u6700\u5E38\u898B\u7684\u984C\u578B\u4E00\u9375\u958B\u597D\uFF0C
                 \u7701\u6389\u300C\u65B0\u589E \u2192 \u6253\u5B57 \u2192 \u518D\u65B0\u589E\u4E00\u500B\u9078\u9805\u300D\u7684\u4F86\u56DE\u3002 -->
            <div class="admin-poll-templates">
              <span class="tpl-label">${ServerI18n.t("pollTemplatesLabel")}</span>
              <button type="button" class="admin-ui-chip" data-poll-template="yesno">${ServerI18n.t("pollTemplateYesNo")}</button>
              <button type="button" class="admin-ui-chip" data-poll-template="stars">${ServerI18n.t("pollTemplateStars")}</button>
              <button type="button" class="admin-ui-chip" data-poll-template="four">${ServerI18n.t("pollTemplateFourImg")}</button>
            </div>

            <div class="admin-poll-mode">
              <div class="admin-ui-group-label">${ServerI18n.t("pollBuilderPlayModeLabel")}</div>
              <div class="admin-ui-seg mode-row">
                <button type="button" class="seg-item is-active" data-poll-mode="manual"
                  title="${ServerI18n.t("pollBuilderModeManualSub")}">${ServerI18n.t("pollBuilderModeManual")}</button>
                <button type="button" class="seg-item" data-poll-mode="auto"
                  title="${ServerI18n.t("pollBuilderAutoAdvanceDesc")}">${ServerI18n.t("pollBuilderModeAuto")}</button>
              </div>
            </div>

            <!-- Multi-question session controls (P0-1) -->
            <div class="admin-poll-session" data-poll-session>
              <div class="session-status" data-poll-session-status>
                <span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>
              </div>
              <div class="session-actions">
                <button type="button" class="admin-ui-action is-primary admin-poll-session-action" data-poll-session-action="start">${ServerI18n.t("pollSessionStartBtn")}</button>
                <button type="button" class="admin-ui-action admin-poll-session-action" data-poll-session-action="advance" hidden>${ServerI18n.t("pollBuilderNextQuestionBtn")}</button>
                <button type="button" class="admin-ui-action is-danger admin-poll-session-action" data-poll-session-action="end" hidden>${ServerI18n.t("pollBuilderEndSessionBtn")}</button>
              </div>
            </div>
          </aside>

          <!-- RIGHT \xB7 active question editor -->
          <main class="admin-poll-editor" data-poll-editor></main>
        </div>

        <!-- LIVE HUD VIEW (rendered by renderLive()) -->
        <div class="admin-polls-live" data-poll-view-live hidden></div>

        <!-- RESULTS VIEW (rendered by renderResults()) -->
        <div class="admin-polls-results" data-poll-view-results hidden></div>

        <!-- Legacy single-question inputs retained for admin-poll.js compatibility -->
        <div class="admin-poll-legacy" hidden>
          <input type="text" id="pollQuestion" />
          <div id="pollOptionsContainer">
            <input type="text" class="poll-option-input" />
            <input type="text" class="poll-option-input" />
          </div>
          <button id="pollAddOptionBtn"></button>
          <button id="pollRemoveOptionBtn"></button>
          <button id="pollCreateBtn"></button>
          <button id="pollEndBtn"></button>
          <button id="pollResetBtn"></button>
        </div>

        <div id="pollStatusDisplay" class="admin-poll-status"></div>
      </div>
  `}function b(){let T=document.getElementById("sec-polls");if(!T)return;let B=T.querySelector("[data-poll-queue]"),x=T.querySelector("[data-poll-editor]"),j=T.querySelector("[data-poll-view-builder]"),E=T.querySelector("[data-poll-view-live]"),_=T.querySelector("[data-poll-view-results]"),w="danmu.adminPollQueue.v2";function g(){return"q_"+Math.random().toString(36).slice(2,8)}function R(){return"o_"+Math.random().toString(36).slice(2,6)}function I(X){return{id:R(),label:""}}function C(){return{id:g(),text:"",timer:90,image_url:"",server_q_id:"",options:[I("A"),I("B")]}}let $=null,P="builder",L=null,k=0,m=!1,y="danmu.poll.autoAdvance";function u(X){m=X;try{X?sessionStorage.setItem(y,e.pollId):sessionStorage.removeItem(y)}catch{}}let s=!1,a=null,t=[];try{let X=localStorage.getItem(w);if(X){let ie=JSON.parse(X);Array.isArray(ie)?t=ie:ie&&Array.isArray(ie.queue)&&(t=ie.queue)}}catch{}(!Array.isArray(t)||t.length===0)&&(t=[C()]),t.forEach(X=>{typeof X.image_url!="string"&&(X.image_url=""),typeof X.server_q_id!="string"&&(X.server_q_id="")});let n=t[0].id,d="manual",l=null,p=null,e={pollId:"",active:!1,currentIndex:-1,statusTimer:null};function i(){try{localStorage.setItem(w,JSON.stringify({queue:t,activeId:n,mode:d}))}catch{}}function r(X){return t.find(ie=>ie.id===X)}function v(X,ie){let ce=r(X);ce&&Object.assign(ce,ie)}function D(X,ie,ce){let le=X.slice(),[ve]=le.splice(ie,1);return le.splice(ce,0,ve),le}function A(){B.innerHTML="",t.forEach((X,ie)=>{let ce=document.createElement("div");ce.className="admin-poll-qrow",X.id===n&&ce.classList.add("is-active");let le=e.active&&e.currentIndex===ie;le&&ce.classList.add("is-running"),ce.dataset.qid=X.id,ce.draggable=!0;let ve=!!X.image_url;ce.innerHTML=`
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">\u22EE\u22EE</span>
            <span class="idx">${ie+1}</span>
            <div class="info">
              <div class="text">${f(X.text||ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount",{n:X.options.length})}${ServerI18n.t("uiListSep")}${X.timer===0?ServerI18n.t("pollBuilderNoTimeLimit"):X.timer+"s"}${ServerI18n.t("uiListSep")}${ve?ServerI18n.t("pollBuilderHasImage"):ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${le?'<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">\u25CF '+ServerI18n.t("uiLive")+"</span>":X.id===n?`<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>`:""}
          `,B.appendChild(ce)})}function N(){let X=r(n)||t[0];if(!X){x.innerHTML="";return}let ie=t.indexOf(X);x.innerHTML=`
          <div class="admin-poll-edit-head">
            <span class="idx">${ie+1}</span>
            <div class="head-info">
              <span class="title">${ServerI18n.t("pollBuilderEditQuestionTitle",{n:ie+1})}</span>
            </div>
            <span class="progress">Q${ie+1} / ${t.length}</span>
          </div>

          <div class="admin-poll-field-label">${ServerI18n.t("pollQuestion")}</div>
          <input type="text" class="admin-poll-q-text" data-ed-text value="${f(X.text||"")}" placeholder="${ServerI18n.t("pollBuilderQuestionPlaceholder")}" maxlength="200" />

          <div class="admin-poll-field-label">${ServerI18n.t("pollBuilderFieldQuestionImage")}</div>
          <div class="admin-poll-q-image">
            ${X.image_url?`
              <img class="admin-poll-q-image-thumb" src="${f(X.image_url)}" alt="" />
              <button type="button" class="admin-ui-action is-danger admin-poll-editor-action" data-ed-action="remove-q-image">${ServerI18n.t("pollBuilderRemoveImage")}</button>
            `:`
              <button type="button" class="admin-ui-action admin-poll-editor-action" data-ed-action="upload-q-image">${ServerI18n.t("pollBuilderUploadImageBtn")}</button>
              <input type="file" data-ed-q-image-input accept="image/jpeg,image/png,image/webp" hidden />
            `}
          </div>

          <!-- 2026-10-29\uFF1A\u88C1\u5207\u6BD4\u4F8B\u5217\u79FB\u9664\u3002q.crop \u53EA\u5BEB\u672C\u6A5F state\u2014\u2014\u5EFA\u7ACB\u8ACB\u6C42
               \u4E0D\u9001\u3001PollQuestionSchema \u4E0D\u6536\uFF0C\u89C0\u773E\u7AEF\u5F9E\u4F86\u6C92\u6709\u8B80\u904E\u5B83\u3002 -->
          <div class="admin-poll-field-label">${ServerI18n.t("pollBuilderOptionsFieldLabel")}</div>
          <div class="admin-poll-opts" data-ed-opts>
            ${X.options.map((ce,le)=>`
              <div class="admin-poll-opt" data-oid="${ce.id}" draggable="true">
                <span class="drag-handle">\u22EE\u22EE</span>
                <span class="opt-tag">${String.fromCharCode(65+le)}</span>
                <!-- 2026-10-29\uFF1A\u9078\u9805\u5716\u7247\u9215\u79FB\u9664\u3002\u5B83\u53EA\u628A opt.img \u8A2D\u6210\u5B57\u4E32
                     "placeholder"\uFF0C\u6C92\u6709\u4E0A\u50B3\u3001\u6C92\u6709\u9001\u51FA\u3001\u5F8C\u7AEF schema \u4E5F\u53EA\u6536
                     options \u5B57\u4E32\u9663\u5217\u2014\u2014\u662F\u4E00\u9846\u770B\u8D77\u4F86\u80FD\u7528\u7684\u5047\u6309\u9215\u3002 -->
                <input type="text" data-ed-opt-text="${ce.id}" value="${f(ce.label||"")}" placeholder="${ServerI18n.t("pollBuilderOptionPlaceholder",{letter:String.fromCharCode(65+le)})}" maxlength="100" />
                ${X.options.length>2?`<button type="button" class="opt-remove" data-ed-opt-remove="${ce.id}" title="${ServerI18n.t("pollBuilderDeleteTitle")}">${window.AdminUtils.closeIcon}</button>`:""}
              </div>
            `).join("")}
            ${X.options.length<6?`<button type="button" class="admin-poll-opt-add" data-ed-opt-add>${ServerI18n.t("pollBuilderAddOptionBtn",{n:X.options.length})}</button>`:""}
          </div>

          <div class="admin-poll-edit-foot">
            <label class="foot-field">
              <span>${ServerI18n.t("pollBuilderTimeLimitLabel")}</span>
              <select data-ed-timer>
                <option value="30"${X.timer===30?" selected":""}>30s</option>
                <option value="90"${X.timer===90?" selected":""}>90s</option>
                <option value="180"${X.timer===180?" selected":""}>${ServerI18n.t("pollBuilderTimer3Min")}</option>
                <option value="300"${X.timer===300?" selected":""}>${ServerI18n.t("pollBuilderTimer5Min")}</option>
                <option value="0"${X.timer===0?" selected":""}>${ServerI18n.t("pollBuilderNoTimeLimit")}</option>
              </select>
            </label>
            <!-- 2026-10-29\uFF1A\u300C\u5141\u8A31\u591A\u9078\u300D\u79FB\u9664\u3002q.multi \u53EA\u5BEB\u672C\u6A5F state\uFF0C\u5EFA\u7ACB
                 \u8ACB\u6C42\u6C92\u6709\u9019\u500B\u6B04\u4F4D\u3001PollQuestionSchema \u4E5F\u4E0D\u6536\u2014\u2014\u89C0\u773E\u7AEF\u5F9E\u982D\u5230
                 \u5C3E\u90FD\u662F\u55AE\u9078\u3002\u8981\u56DE\u4F86\u5C31\u5F97\u6574\u689D\u4E32\uFF1Aschema \u2192 poll_service \u2192
                 viewer \u6295\u7968 UI \u2192 \u8A08\u7968\u3002 -->
            <div class="foot-spacer"></div>
            <!-- 2026-07-30\uFF1A\u300CSTART Qn\u300D\u820A\u8DEF\u5F91\u79FB\u9664\u2014\u2014\u5B83\u7E5E\u904E session \u6A21\u578B\u76F4\u6253
                 \u820A\u55AE\u984C /admin/poll/create\u3001\u524D\u7AEF\u81EA\u5DF1 watchAndAdvance\uFF0C\u9023\u5716\u7247
                 \u90FD\u50B3\u4E0D\u4E86\u3002\u552F\u4E00\u7684\u958B\u59CB\u5165\u53E3\u662F\u5DE6\u6B04 START SESSION\uFF08P0-1 \u6A21\u578B\uFF09\u3002 -->
            <button type="button" class="admin-ui-action is-danger admin-poll-editor-action" data-ed-action="remove-q">${ServerI18n.t("pollBuilderDeleteThisQuestion")}</button>
          </div>
        `}function K(){$&&$.active?P="live":L?P="results":P="builder",T.dataset.pollView=P;let X=T.querySelector("#pollStatusDisplay");X&&(X.hidden=P!=="builder"),j.hidden=P!=="builder",E.hidden=P!=="live",_.hidden=P!=="results",A(),N(),ae(),P==="live"?S():P==="results"&&O(),P==="live"?Q():se()}function Q(){a||(a=setInterval(()=>{P!=="live"||!$||!$.active||U()},1e3))}function se(){a&&(clearInterval(a),a=null)}function z(X,ie){if(!X||!X.time_limit_seconds)return null;if(!ie)return X.time_limit_seconds;let ce=Date.now()/1e3-ie;return Math.max(0,Math.ceil(X.time_limit_seconds-Math.max(0,ce)))}function q(X){if(X==null)return"\u221E";let ie=String(Math.floor(X/60)).padStart(2,"0"),ce=String(X%60).padStart(2,"0");return`${ie}:${ce}`}function h(X,ie){return X==null?ServerI18n.t("pollBuilderNoTimeLimit"):ie>0&&X===0?ServerI18n.t("pollBuilderTimeUp"):q(X)}function S(){if(!$||!$.questions||$.questions.length===0){E.innerHTML="";return}let X=$.current_index>=0?$.current_index:0,ie=$.questions.length,ce=$.questions[X],le=z(ce,$.question_started_at??$.started_at),ve=ce.time_limit_seconds||0,pe=ve>0&&le!=null?Math.max(0,Math.min(1,le/ve)):1,be=ve>0&&le!=null&&le<=Math.max(5,ve*.15),Ae=ce.options.reduce((F,G)=>F+(G.count||0),0),Ce=[...ce.options].sort((F,G)=>(G.count||0)-(F.count||0)),Ne=Ce[0]?Ce[0].count:0,ee=$.questions[X+1],te=110,de=te/2-6,ue=2*Math.PI*de,_e=ue*pe;E.innerHTML=`
          <div class="admin-polls-live-grid">
            <!-- LEFT \xB7 big HUD -->
            <div class="admin-polls-live-card">
              <div class="admin-polls-live-strip">
                <span class="admin-polls-live-chip">
                  <span class="dot"></span>${ServerI18n.t("uiLive")} #${f(($.poll_id||"").slice(-6))}
                </span>
                <span class="admin-polls-live-progress">
                  ${ServerI18n.t("pollBuilderLiveQuestionProgress",{idx:`<strong>${X+1}</strong>`,total:ie})}
                </span>
                <div class="admin-polls-live-time" data-live-time>
                  <div class="admin-polls-live-ring">
                    <svg viewBox="0 0 ${te} ${te}" width="56" height="56">
                      <circle cx="${te/2}" cy="${te/2}" r="${de}" fill="none"
                        stroke="rgba(148,163,184,0.25)" stroke-width="4" />
                      <circle data-live-ring cx="${te/2}" cy="${te/2}" r="${de}" fill="none"
                        stroke="${be?"var(--hud-crimson)":"var(--color-primary)"}" stroke-width="5"
                        stroke-dasharray="${_e} ${ue}" stroke-linecap="round"
                        transform="rotate(-90 ${te/2} ${te/2})"
                        style="filter: drop-shadow(0 0 4px ${be?"var(--hud-crimson)":"var(--color-primary)"})" />
                    </svg>
                  </div>
                  <div>
                    <div class="poll-caption">${ServerI18n.t("pollBuilderRemainingLabel")}</div>
                    <div class="mmss ${be?"is-low":""}" data-live-mmss>${f(h(le,ve))}</div>
                  </div>
                </div>
              </div>

              <div class="admin-polls-live-question">
                <div class="text">${f(ce.text||"")}</div>
              </div>

              <div class="admin-polls-live-bars">
                ${Ce.map(F=>{let G=Ae>0?F.count/Ae*100:0,V=(F.count||0)>0&&F.count===Ne;return`
                    <div class="admin-polls-live-bar ${V?"is-leader":""}">
                      <div class="row">
                        <span class="tag">${f(F.key)}</span>
                        <span class="lbl">${f(F.text||"")}</span>
                        ${V?`<span class="lead">${ServerI18n.t("pollBuilderLeadingBadge")}</span>`:""}
                        <span class="pct">${G.toFixed(0)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:F.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${G.toFixed(1)}%"></div></div>
                    </div>
                  `}).join("")}
              </div>

              <div class="admin-polls-live-foot">
                <span class="meta">${ServerI18n.t("pollBuilderTotalVotesLabel",{total:`<strong data-live-total>${Ae}</strong>`})}</span>
                ${ee?`<span class="sep"></span><span class="meta">${ServerI18n.t("pollBuilderNextQuestionLabel",{text:`<em>${f(ee.text||"")}</em>`})}</span>`:""}
                <div class="actions">
                  <button type="button" class="admin-polls-live-btn" data-live-action="advance" ${X>=ie-1?"disabled":""}>${ServerI18n.t("pollBuilderLiveAdvanceBtn")}</button>
                  <button type="button" class="admin-polls-live-btn is-danger" data-live-action="end">${ServerI18n.t("pollBuilderLiveEndBtn")}</button>
                </div>
              </div>
            </div>

            <!-- RIGHT \xB7 queue mini + broadcast -->
            <aside class="admin-polls-live-rail">
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderQuestionProgressTitle")}</span>
                  <span class="poll-caption">${X+1}/${ie}</span>
                </div>
                <div class="admin-polls-live-queue">
                  ${$.questions.map((F,G)=>{let V=G<X?"done":G===X?"active":"queued";return`
                      <div class="admin-polls-live-qmini is-${V}">
                        <span class="idx">${V==="done"?"\u2713":G+1}</span>
                        <span class="t">${f(F.text||ServerI18n.t("pollBuilderEmptyShort"))}</span>
                        ${V==="active"?'<span class="dot"></span>':""}
                      </div>
                    `}).join("")}
                </div>
              </div>
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderPlayModeLabel")}</span>
                </div>
                <div class="admin-polls-live-toggles">
                  <button type="button" role="switch" aria-checked="${m}"
                    class="admin-polls-live-toggle ${m?"is-on":""}" data-live-toggle="autoAdvance">
                    <span class="lbl">${ServerI18n.t("pollBuilderAutoAdvanceDesc")}</span>
                    <span class="sw"><span class="knob"></span></span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        `}function U(){if(!$||!$.active)return;let X=$.current_index>=0?$.current_index:0,ie=$.questions[X];if(!ie)return;let ce=z(ie,$.question_started_at??$.started_at),le=ie.time_limit_seconds||0,ve=E.querySelector("[data-live-mmss]"),pe=E.querySelector("[data-live-ring]");if(ve&&(ve.textContent=h(ce,le),ve.classList.toggle("is-low",le>0&&ce!=null&&ce<=Math.max(5,le*.15))),pe&&le>0&&ce!=null){let be=+pe.getAttribute("r"),Ae=2*Math.PI*be,Ce=Math.max(0,Math.min(1,ce/le));pe.setAttribute("stroke-dasharray",`${Ae*Ce} ${Ae}`);let Ne=ce<=Math.max(5,le*.15);pe.setAttribute("stroke",Ne?"var(--hud-crimson)":"var(--color-primary)")}m&&le>0&&ce===0&&(X>=$.questions.length-1?$e():xe())}function O(){let X=L;if(!X||!X.questions||X.questions.length===0){_.innerHTML="";return}let ie=X.questions.length,ce=Math.max(0,Math.min(k,ie-1)),le=X.questions[ce],ve=le.options.reduce((_e,F)=>_e+(F.count||0),0),pe=[...le.options].sort((_e,F)=>(F.count||0)-(_e.count||0)),be=pe[0]||{key:"-",text:"\u2014",count:0},Ae=pe.filter(_e=>_e.count>0&&_e.count===be.count),Ce=pe[1],Ne=ve>0?be.count/ve*100:0,ee=Ce?Math.max(0,be.count-Ce.count):be.count,te=X.started_at||0,de=X.ended_at||Date.now()/1e3,ue=Math.max(0,Math.round(de-te));_.innerHTML=`
          <div class="admin-polls-results-grid">
            <div class="admin-polls-results-main">
              <!-- Tabs for per-question pagination -->
              ${ie>1?`
                <div class="admin-polls-results-tabs" role="group">
                  ${X.questions.map((_e,F)=>`
                    <button type="button" aria-pressed="${F===ce}" class="${F===ce?"is-active":""}" data-results-tab="${F}">
                      Q${F+1}<span class="t">${f((_e.text||"").slice(0,24))}</span>
                    </button>
                  `).join("")}
                </div>`:""}

              <div class="admin-polls-results-head">
                <div class="meta">
                  <span class="admin-ui-chip admin-poll-result-state">${ServerI18n.t("pollStateEnded")}</span>
                  <span>Q${ce+1}/${ie}${ServerI18n.t("uiListSep")}${ServerI18n.t("pollBuilderResultsMetaLine",{dur:q(ue),n:ve})}</span>
                </div>
                <div class="text">${f(le.text||"")}</div>
              </div>

              <div class="admin-polls-results-winner">
                ${Ae.length===1?`<div class="badge">${f(be.key)}</div>
                <div class="info">
                  <div class="lbl">${f(be.text||"\u2014")}</div>
                  <div class="sub">${f(window.AdminUtils.joinList([ServerI18n.t("pollBuilderVoteCount",{n:be.count}),Ne.toFixed(1)+"%",Ce?ServerI18n.t("pollBuilderLeadOverRunnerUp",{lead:ee}):""]))}</div>
                </div>
                <div class="pct">${Ne.toFixed(0)}<span>%</span></div>`:`
                <div class="info">
                  <div class="lbl">${ServerI18n.t(Ae.length?"pollResultsTie":"pollResultsEmpty")}</div>
                  ${Ae.length?`<div class="sub">${f(window.AdminUtils.joinList(Ae.map(_e=>_e.key)))}</div>`:""}
                </div>`}
              </div>

              <div class="admin-polls-results-list">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderFullResultsTitle")}</span>
                  <span class="poll-caption">${window.AdminUtils.withNote(ServerI18n.t("uiResults"),ServerI18n.t("pollBuilderVoteCount",{n:ve}))}</span>
                </div>
                ${pe.map(_e=>{let F=ve>0?_e.count/ve*100:0,G=Ae.includes(_e),V=pe.findIndex(ne=>ne.count===_e.count)+1;return`
                    <div class="admin-polls-results-bar ${G?"is-winner":""}">
                      <div class="row">
                        <span class="rank">${ve?"#"+V:"\u2014"}</span>
                        <span class="tag">${f(_e.key)}</span>
                        <span class="lbl">${f(_e.text||"")}</span>
                        <span class="pct">${F.toFixed(1)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:_e.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${F.toFixed(1)}%"></div></div>
                    </div>
                  `}).join("")}
              </div>
            </div>

            <aside class="admin-polls-results-rail">
              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderParticipationTitle")}</span>
                </div>
                <div class="admin-polls-results-stat">
                  <span class="big">${ve}</span>
                  <span class="unit">${ServerI18n.t("pollBuilderVotesThisQuestion")}</span>
                </div>
                <div class="admin-polls-results-meta-row">
                  <span>${ServerI18n.t("pollBuilderOptionsCountLabel",{n:le.options.length})}</span>
                  <span>${ServerI18n.t("pollBuilderTimeLimitLabel")} ${le.time_limit_seconds?q(le.time_limit_seconds):ServerI18n.t("pollBuilderNone")}</span>
                </div>
              </div>

              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderTimelineTitle")}</span>
                </div>
                <div class="admin-polls-results-timeline">
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderStartedLabel")}</span><span class="v">${X.started_at?new Date(X.started_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderEndedLabel")}</span><span class="v">${X.ended_at?new Date(X.ended_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderDurationLabel")}</span><span class="v">${q(ue)}</span></div>
                </div>
              </div>

              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderActionsTitle")}</span>
                </div>
                <div class="admin-polls-results-actions">
                  <button type="button" class="admin-polls-results-btn" data-results-action="copy">${ServerI18n.t("pollBuilderCopyResultsBtn")}</button>
                  <button type="button" class="admin-polls-results-btn" data-results-action="csv">${ServerI18n.t("pollBuilderExportCsvBtn")}</button>
                  <button type="button" class="admin-polls-results-btn" data-results-action="json">${ServerI18n.t("pollBuilderExportJsonBtn")}</button>
                  <button type="button" class="admin-polls-results-btn is-primary" data-results-action="reset">${ServerI18n.t("pollBuilderNewPollBtn")}</button>
                </div>
              </div>
            </aside>
          </div>
        `}function W(X){let ie=[["question_index","question","option_key","option_text","count","percentage"]];return X.questions.forEach((ce,le)=>{let ve=ce.options.reduce((pe,be)=>pe+(be.count||0),0);ce.options.forEach(pe=>{let be=ve>0?(pe.count/ve*100).toFixed(1):"0";ie.push([le+1,ce.text,pe.key,pe.text,pe.count,be])})}),ie.map(ce=>ce.map(window.AdminUtils.csvCell).join(",")).join(`
`)}function Z(X,ie,ce){let le=new Blob([ce],{type:ie}),ve=document.createElement("a");ve.href=URL.createObjectURL(le),ve.download=X,document.body.appendChild(ve),ve.click(),setTimeout(()=>{URL.revokeObjectURL(ve.href),ve.remove()},0)}T.addEventListener("click",X=>{let ie=X.target.closest("[data-live-action]");if(ie){let pe=ie.dataset.liveAction;pe==="advance"?xe():pe==="end"?$e():pe==="pause"&&(u(!1),S());return}let ce=X.target.closest("[data-live-toggle]");if(ce){u(!m),ce.classList.toggle("is-on",m),ce.setAttribute("aria-checked",String(m));return}let le=X.target.closest("[data-results-tab]");if(le){k=+le.dataset.resultsTab||0,O(),_.querySelector(`[data-results-tab="${k}"]`)?.focus({preventScroll:!0});return}let ve=X.target.closest("[data-results-action]");if(ve){let pe=ve.dataset.resultsAction,be=L;if(!be)return;if(pe==="copy"){let Ae=be.questions.map((Ce,Ne)=>{let ee=Ce.options.reduce((de,ue)=>de+(ue.count||0),0),te=Ce.options.map(de=>{let ue=ee>0?(de.count/ee*100).toFixed(1):"0.0";return`  ${de.key}. ${de.text} \u2014 ${ServerI18n.t("pollBuilderVoteCount",{n:de.count})} (${ue}%)`});return`Q${Ne+1}: ${Ce.text}
${te.join(`
`)}`}).join(`

`);window.AdminUtils.copyText(Ae,ServerI18n.t("pollBuilderToastResultsCopied"))}else pe==="csv"?Z(`poll_${(be.poll_id||"results").slice(-8)}.csv`,"text/csv;charset=utf-8",W(be)):pe==="json"?Z(`poll_${(be.poll_id||"results").slice(-8)}.json`,"application/json",JSON.stringify(be,null,2)):pe==="reset"&&(L=null,k=0,K());return}}),B.addEventListener("dragstart",X=>{let ie=X.target.closest(".admin-poll-qrow");ie&&(l=ie.dataset.qid,ie.classList.add("is-dragging"))}),B.addEventListener("dragend",X=>{let ie=X.target.closest(".admin-poll-qrow");ie&&ie.classList.remove("is-dragging"),l=null,B.querySelectorAll(".is-drag-over").forEach(ce=>ce.classList.remove("is-drag-over"))}),B.addEventListener("dragover",X=>{X.preventDefault();let ie=X.target.closest(".admin-poll-qrow");!ie||!l||ie.dataset.qid===l||(B.querySelectorAll(".is-drag-over").forEach(ce=>ce.classList.remove("is-drag-over")),ie.classList.add("is-drag-over"))}),B.addEventListener("drop",X=>{X.preventDefault();let ie=X.target.closest(".admin-poll-qrow");if(!ie||!l)return;let ce=t.findIndex(ve=>ve.id===l),le=t.findIndex(ve=>ve.id===ie.dataset.qid);ce<0||le<0||ce===le||(t=D(t,ce,le),i(),K())}),B.addEventListener("click",X=>{let ie=X.target.closest(".admin-poll-qrow");ie&&(n=ie.dataset.qid,i(),K())}),x.addEventListener("input",X=>{let ie=r(n);if(ie){if(X.target.matches("[data-ed-text]")){ie.text=X.target.value,i(),A();return}if(X.target.matches("[data-ed-opt-text]")){let ce=X.target.dataset.edOptText,le=ie.options.find(ve=>ve.id===ce);le&&(le.label=X.target.value,i(),A())}}}),x.addEventListener("change",X=>{let ie=r(n);ie&&X.target.matches("[data-ed-timer]")&&(ie.timer=+X.target.value,i(),A())}),x.addEventListener("click",async X=>{let ie=r(n);if(!ie)return;let ce=X.target.closest("[data-ed-opt-remove]");if(ce){let ve=ce.dataset.edOptRemove;ie.options.length>2&&(ie.options=ie.options.filter(pe=>pe.id!==ve),i(),N(),A());return}if(X.target.closest("[data-ed-opt-add]")){ie.options.length<6&&(ie.options.push(I()),i(),N(),A());return}let le=X.target.closest("[data-ed-action]");if(le)if(le.dataset.edAction==="remove-q"){if(t.length>1&&await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("pollBuilderRemoveQConfirmTitle"),subtitle:ServerI18n.t("cfmSubRemoveQuestion"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("pollBuilderRemoveQConfirmBody"),confirmLabel:ServerI18n.t("pollBuilderRemoveQConfirmTitle")})){let pe=t.findIndex(be=>be.id===n);t=t.filter(be=>be.id!==n),n=t[Math.min(pe,t.length-1)].id,i(),K()}}else if(le.dataset.edAction==="upload-q-image"){let ve=x.querySelector("[data-ed-q-image-input]");ve&&ve.click()}else le.dataset.edAction==="remove-q-image"&&(ie.image_url="",i(),N(),A())}),x.addEventListener("change",async X=>{if(!X.target.matches("[data-ed-q-image-input]"))return;let ie=X.target.files&&X.target.files[0];if(!ie)return;let ce=r(n);if(!ce)return;if(!e.pollId){showToast&&showToast(ServerI18n.t("pollBuilderToastNeedSession"),!1),X.target.value="";return}if(!ce.server_q_id){showToast&&showToast(ServerI18n.t("pollBuilderToastNotSynced"),!1),X.target.value="";return}if(ie.size>2*1024*1024){showToast&&showToast(ServerI18n.t("pollBuilderToastImageTooLarge"),!1),X.target.value="";return}let le=new FormData;le.append("file",ie);try{let ve=await csrfFetch(`/admin/poll/${encodeURIComponent(e.pollId)}/upload-image/${encodeURIComponent(ce.server_q_id)}`,{method:"POST",body:le}),pe=await ve.json().catch(()=>({}));if(!ve.ok)throw new Error(pe.error||"upload failed");ce.image_url=pe.image_url,i(),N(),A(),showToast&&showToast(ServerI18n.t("pollBuilderToastImageUploaded"),!0)}catch(ve){showToast&&showToast(String(ve.message||ve),!1)}finally{X.target.value=""}}),x.addEventListener("dragstart",X=>{let ie=X.target.closest(".admin-poll-opt");ie&&(p=ie.dataset.oid,ie.classList.add("is-dragging"))}),x.addEventListener("dragend",X=>{x.querySelectorAll(".is-dragging, .is-drag-over").forEach(ie=>ie.classList.remove("is-dragging","is-drag-over")),p=null}),x.addEventListener("dragover",X=>{let ie=X.target.closest(".admin-poll-opt");!ie||!p||ie.dataset.oid===p||(X.preventDefault(),x.querySelectorAll(".is-drag-over").forEach(ce=>ce.classList.remove("is-drag-over")),ie.classList.add("is-drag-over"))}),x.addEventListener("drop",X=>{X.preventDefault();let ie=X.target.closest(".admin-poll-opt"),ce=r(n);if(!ie||!p||!ce)return;let le=ce.options.findIndex(pe=>pe.id===p),ve=ce.options.findIndex(pe=>pe.id===ie.dataset.oid);le<0||ve<0||le===ve||(ce.options=D(ce.options,le,ve),i(),N())}),T.addEventListener("click",X=>{if(X.target.closest("[data-poll-action='add']")){let pe=C();t.push(pe),n=pe.id,i(),K();return}let ce=X.target.closest("[data-poll-template]");if(ce){let pe=C(),be=ce.dataset.pollTemplate,Ae=["A","B","C","D","E"],Ce=Ne=>Ne.map((ee,te)=>{let de=I(Ae[te]);return de.label=ee,de});be==="yesno"?(pe.text="",pe.options=Ce([ServerI18n.t("pollTemplateYes"),ServerI18n.t("pollTemplateNo")])):be==="stars"?(pe.timer=60,pe.options=Ce(["1","2","3","4","5"])):be==="four"&&(pe.options=Ce(["","","",""])),t.push(pe),n=pe.id,i(),K();return}let le=X.target.closest("[data-poll-mode]");le&&(d=le.dataset.pollMode,T.querySelectorAll("[data-poll-mode]").forEach(pe=>pe.classList.toggle("is-active",pe===le)),i());let ve=X.target.closest("[data-poll-session-action]");if(ve){let pe=ve.dataset.pollSessionAction;pe==="start"?he():pe==="advance"?xe():pe==="end"&&$e()}});function ae(){let X=T.querySelector("[data-poll-session]");if(!X)return;let ie=X.querySelector("[data-poll-session-status]"),ce=X.querySelector("[data-poll-session-action='start']"),le=X.querySelector("[data-poll-session-action='advance']"),ve=X.querySelector("[data-poll-session-action='end']");if(!e.pollId||!e.active){ie.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`,ce.hidden=!1,le.hidden=!0,ve.hidden=!0;return}let pe=$?.questions.length??t.length,be=e.currentIndex+1,Ae=e.currentIndex>=pe-1;ie.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${be} / ${pe}</span>`,ce.hidden=!0,le.hidden=Ae,ve.hidden=!1}function re(X,ie){e.pollId=X.poll_id,e.active=!0,e.currentIndex=X.current_index,$=X,L=null,u(ie),K(),De()}T.addEventListener("admin-poll-active",({detail:X})=>{if(s||e.active||L||!X.poll_id||!X.questions?.[X.current_index])return;let ie=!1;try{ie=sessionStorage.getItem(y)===X.poll_id}catch{}re(X,ie)});function me(X){return csrfFetch("/admin/poll/"+X,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:e.pollId})})}async function he(){if(!s){s=!0;try{let X=t.map((be,Ae)=>{let Ce=(be.text||"").trim(),Ne=be.options.map(ee=>(ee.label||"").trim()).filter(Boolean);if(!Ce)throw new Error(ServerI18n.t("pollBuilderErrMissingText",{n:Ae+1}));if(Ne.length<2)throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions",{n:Ae+1}));return{text:Ce,options:Ne,time_limit_seconds:be.timer&&be.timer>0?be.timer:null}});if(!X.length)throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));let ie=(()=>{let be=t.map(Ae=>Number(Ae.timer)||0).filter(Ae=>Ae>0);return be.length?Math.round(be.reduce((Ae,Ce)=>Ae+Ce,0)/be.length):null})(),ce=await csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questions:X,mode:d||"manual",default_duration_s:ie})}),le=await ce.json().catch(()=>({}));if(!ce.ok)throw new Error(le.error||ServerI18n.t("pollBuilderErrCreateFailed"));e.pollId=le.poll_id,(le.questions||[]).forEach((be,Ae)=>{t[Ae]&&(t[Ae].server_q_id=be.id)}),i();let ve=await me("start"),pe=await ve.json().catch(()=>({}));if(!ve.ok)throw new Error(pe.error||ServerI18n.t("pollBuilderErrStartFailed"));re(pe,pe.mode==="auto"),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionStarted"),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{s=!1}}}async function xe(){if(!s){s=!0;try{let X=await me("advance"),ie=await X.json().catch(()=>({}));if(!X.ok)throw new Error(ie.error||ServerI18n.t("pollBuilderErrAdvanceFailed"));e.currentIndex=ie.current_index,e.active=!!ie.active,$=ie,K(),showToast&&showToast(ServerI18n.t("pollBuilderToastAdvanced",{n:e.currentIndex+1}),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{s=!1}}}async function $e(){if(!s){s=!0;try{let X=await me("end"),ie=await X.json();if(!X.ok)throw new Error(ie.error||ServerI18n.t("pollBuilderErrEndFailed"));ie.questions&&(L=ie,k=Math.max(0,ie.current_index??0)),u(!1),e.active=!1,e.pollId="",e.currentIndex=-1,$=null,e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),K(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionEnded"),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{s=!1}}}function De(){e.statusTimer&&clearInterval(e.statusTimer),e.statusTimer=setInterval(async()=>{if(!(!e.pollId||document.hidden))try{let X=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!X.ok)return;let ie=await X.json();if(!e.active||s)return;if(ie.state==="idle"){clearInterval(e.statusTimer),e.statusTimer=null,u(!1),e.active=!1,e.pollId="",e.currentIndex=-1,$=null,K();return}if(ie.poll_id!==e.pollId||ie.current_index<e.currentIndex)return;e.active=!!ie.active,e.currentIndex=ie.current_index??-1;let ce=$,le=!!ce?.active;if($=ie,ie.active||(u(!1),clearInterval(e.statusTimer),e.statusTimer=null,le&&ie.questions&&!L&&(L=ie,k=ie.current_index>=0?ie.current_index:0),$=null),P==="live"&&ie.active){if(ce?.current_index===ie.current_index&&ce?.total_votes===ie.total_votes)return;let ve=E.contains(document.activeElement)?document.activeElement:null;S(),ve?.dataset.liveToggle&&E.querySelector("[data-live-toggle]")?.focus({preventScroll:!0}),ve?.dataset.liveAction&&E.querySelector(`[data-live-action="${ve.dataset.liveAction}"]`)?.focus({preventScroll:!0})}else K()}catch{}},2e3)}window.addEventListener("beforeunload",()=>{e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),se()}),K(),document.dispatchEvent(new Event("admin-poll-ready"))}function M(){let T=document.getElementById("settings-grid");!T||document.getElementById(c)||(T.insertAdjacentHTML("beforeend",o()),document.getElementById(c)&&b())}document.addEventListener("admin-panel-rendered",M),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&M()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),M()})})()});var Ot=Se(()=>{(function(){"use strict";let b="sec-live-feed",M={slido:"Slido",discord:"Discord",obs:"OBS",bookmarklet:"Bookmarklet"},T=[],B=[],x=!1,j="",E="all",_=0,w=0,g=null,R=null,I=null;function C(F){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(F):String(F??"").replace(/[&<>"']/g,function(G){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[G]})}function $(F,G){return F?F.length>G?F.slice(0,G)+"\u2026":F:""}function P(F){let G=new Date(F),V=ne=>String(ne).padStart(2,"0");return`${V(G.getHours())}:${V(G.getMinutes())}:${V(G.getSeconds())}`}function L(F){if(!j)return!0;let G=j.toLowerCase(),V=F.data;return V.text&&V.text.toLowerCase().includes(G)||V.nickname&&V.nickname.toLowerCase().includes(G)||V.fingerprint&&V.fingerprint.toLowerCase().includes(G)||V.layout&&V.layout.toLowerCase().includes(G)}function k(F){return E==="muted"?!!F.muted:!0}function m(){E="all",document.querySelectorAll(".admin-live-feed-tab").forEach(F=>F.classList.toggle("is-active",F.dataset.tab==="all"))}function y(){j="",I&&(I.value=""),m()}function u(F,G){if(window.AdminEmpty&&typeof window.AdminEmpty.renderCustom=="function"){let ne;return F==="paused"?ne=window.AdminEmpty.renderCustom({icon:"\u23F8",title:ServerI18n.t("lfPausedTitle"),desc:G||ServerI18n.t("lfPausedDesc"),accent:"var(--color-ink-warning)"}):F==="no-result"?ne=window.AdminEmpty.renderCustom({icon:"\u25CB",title:ServerI18n.t("lfNoMatchTitle"),desc:G||ServerI18n.t("lfNoMatchDesc")}):ne=window.AdminEmpty.render("messages"),ne.classList.add("admin-proto-placeholder-box","admin-live-feed-empty-placeholder"),ne.setAttribute("data-empty-kind","live-feed"),ne}let V=document.createElement("div");return V.className="admin-proto-placeholder-box admin-live-feed-empty-placeholder",V.setAttribute("data-empty-kind","live-feed"),V.innerHTML=`<div class="admin-proto-placeholder-title">${C(F)}</div><div class="admin-proto-placeholder-body">${C(G||"")}</div>`,V}function s(F){let G=F.data,V=document.createElement("div");V.className="admin-live-feed-row"+(F.muted?" is-muted":""),V.dataset.id=F.id,V.tabIndex=-1;let ne=document.createElement("span");ne.className="admin-live-feed-time",ne.textContent=P(F.ts),V.appendChild(ne);let fe=[M[G.integration]];G.layout&&G.layout.toLowerCase()!=="scroll"&&fe.push(G.layout);let Ee=window.AdminUtils.joinList(fe);if(Ee){let Be=document.createElement("span");Be.className="admin-ui-chip admin-live-feed-tag",Be.textContent=Ee,V.appendChild(Be)}let Me=document.createElement("span");Me.className="admin-live-feed-text",Me.textContent=$(G.text||"",80),Me.title=G.text||"",V.appendChild(Me);let je=document.createElement("span");je.className="admin-live-feed-identity",window.AdminIdentity&&je.appendChild(AdminIdentity.render({nickname:G.nickname||"",fp:"",onNicknameClick:function(Be){!Be||!I||(I.value=Be,I.dispatchEvent(new Event("input",{bubbles:!0})),I.focus())}})),V.appendChild(je);let Re=document.createElement("span");if(Re.className="admin-live-feed-actions is-hover-reveal",G.message_id){let Be=document.createElement("button");Be.type="button",Be.className="admin-ui-chip admin-live-feed-action",Be.textContent=ServerI18n.t("lfRecallBtn"),Be.title=ServerI18n.t("lfRecallTitle"),Be.addEventListener("click",Ue=>{Ue.stopPropagation(),t(F)}),Re.appendChild(Be)}let qe=document.createElement("button");if(qe.type="button",qe.className="admin-ui-chip is-danger admin-live-feed-action",qe.textContent=ServerI18n.t("blockKeywordBtn"),qe.title=ServerI18n.t("blockKeywordTitle"),qe.addEventListener("click",Be=>{Be.stopPropagation(),n("keyword",G.text,F.id)}),Re.appendChild(qe),G.fingerprint){let Be=document.createElement("button");Be.type="button",Be.className="admin-ui-chip is-warn admin-live-feed-action",Be.textContent=ServerI18n.t("blockFpBtn"),Be.title=ServerI18n.t("blockFpTitle").replace("{fp}",G.fingerprint),Be.addEventListener("click",Ue=>{Ue.stopPropagation(),n("fingerprint",G.fingerprint,F.id)}),Re.appendChild(Be)}return V.appendChild(Re),V.classList.add("is-clickable"),V.addEventListener("click",Be=>{Be.target.closest(".admin-live-feed-actions")||a(F)}),V.addEventListener("keydown",Be=>{Be.key!=="Enter"||Be.target.closest("button")||(Be.preventDefault(),a(F))}),V}function a(F){window.AdminMessageDrawer&&typeof window.AdminMessageDrawer.open=="function"&&window.AdminMessageDrawer.open(F)}async function t(F){let G=F&&F.data&&F.data.message_id;if(!G)return;let V=await window.AdminModeration.recall(G);if(!V.ok){console.error("[LiveFeed] Recall failed:",V.error),showToast(ServerI18n.t("lfRecallFailed"),!1);return}F.recalled=!0;let ne=d(F.id);ne&&ne.classList.add("is-recalled"),showToast(ServerI18n.t("lfRecallDone"))}async function n(F,G,V){if(!(!G||!await(F==="keyword"?window.AdminModeration.blockKeyword:window.AdminModeration.blockFingerprint).call(window.AdminModeration,G))){if(V){let Ee=T.find(Me=>Me.id===V);Ee&&(Ee.muted=!0)}else T.forEach(Ee=>{F==="keyword"&&Ee.data.text===G&&(Ee.muted=!0),F==="fingerprint"&&Ee.data.fingerprint===G&&(Ee.muted=!0)});e()}}function d(F){if(!g||!F)return null;let G=g.children;for(let V=0;V<G.length;V++)if(G[V].dataset&&G[V].dataset.id===F)return G[V];return null}function l(){let F=document.activeElement,G=F&&F.closest?F.closest(".admin-live-feed-row"):null;return G?G.dataset.id:null}function p(F){if(!F)return;let G=d(F);G&&document.activeElement!==G&&G.focus({preventScroll:!0})}function e(){if(!g)return;let F=l(),G=document.createDocumentFragment(),V=T.filter(ne=>L(ne)&&k(ne));for(let ne=V.length-1;ne>=0;ne--)G.appendChild(s(V[ne]));if(g.textContent="",G.childNodes.length===0){let ne=x?u("paused"):T.length===0?u("empty"):u("no-result");g.appendChild(ne)}else g.appendChild(G);v(),p(F)}function i(F){if(!g||!L(F)||!k(F))return null;let G=g.querySelector("[data-empty-kind='live-feed']");G&&G.remove();let V=g.scrollTop<=8,ne=s(F);if(V)g.insertBefore(ne,g.firstChild);else{let fe=g.scrollHeight;g.insertBefore(ne,g.firstChild),g.scrollTop+=g.scrollHeight-fe,w+=1}return ne}function r(){let F=T.length-200;if(F<=0)return;T.splice(0,F).forEach(V=>{let ne=d(V.id);ne&&ne.remove()})}function v(){K(),Q(),A()}function D(F,G){let V={ts:typeof G=="number"&&G>0?G*1e3:Date.now(),data:F,id:F&&F.message_id?"m"+F.message_id:"e"+ ++_};if(F&&F.status==="blocked"&&(V.muted=!0),x){B.push(V),Q(),A();return}T.push(V),i(V),r(),v()}function A(){let F=document.querySelector("[data-lf-jump]"),G=document.querySelector("[data-lf-jump-n]");if(!F||!G)return;let V=B.length,ne=V>0?V:w;ne>0?(F.hidden=!1,G.textContent=String(ne)):F.hidden=!0}function N(){x&&se(),w=0,g&&(g.scrollTop=0),A()}function K(){let F=document.querySelector("[data-lf-state]");F&&(F.className=x?"ui-status is-warning":"ui-status is-success",F.textContent=x?ServerI18n.t("lfAutoScrollPaused"):ServerI18n.t("lfAutoScrollOn"))}function Q(){let F=document.getElementById(b)||document,G=(V,ne)=>{let fe=F.querySelector(V);fe&&(fe.textContent=String(ne))};G("[data-cnt-all]",T.length),G("[data-cnt-mut]",T.filter(V=>V.muted).length)}function se(){if(x=!x,g&&g.setAttribute("aria-live",x?"off":"polite"),R&&(R.textContent=x?ServerI18n.t("resumeBtn"):ServerI18n.t("pauseBtn"),R.classList.toggle("is-primary",x),R.classList.toggle("is-ghost",!x)),x)Q(),A();else{for(let F of B)T.push(F);B=[],T.length>200&&T.splice(0,T.length-200),w=0,e()}}function z(){let F=document.getElementById("settings-grid");if(!F)return!1;let G=`
      <div id="${b}" class="admin-live-feed-page admin-lf-v4 hud-page-stack lg:col-span-2" data-tpl="A">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("lfPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("lfPageNote")}</p>
        </div>

        <div class="admin-lf-v4__card">
          <!-- Filter bar \u2014 design v4 chips with counts -->
          <div class="admin-lf-v4__filterbar">
            <div class="admin-lf-v4__chips" role="tablist">
              <button type="button" class="admin-lf-v4__chip is-active admin-live-feed-tab" data-tab="all" role="tab">
                ${ServerI18n.t("lfChipAll")} <span class="admin-lf-v4__count" data-cnt-all>0</span>
              </button>
              <button type="button" class="admin-lf-v4__chip admin-live-feed-tab" data-tab="muted" role="tab">
                ${ServerI18n.t("lfChipBlocked")} <span class="admin-lf-v4__count" data-cnt-mut>0</span>
              </button>
            </div>
            <!-- \u5F85\u5BE9\u4E0D\u662F\u9019\u4E32\u8A0A\u606F\u7684\u7BE9\u9078\u689D\u4EF6\uFF08\u5F85\u5BE9\u8A0A\u606F\u5C1A\u672A\u986F\u793A\uFF09\uFF0C\u662F\u901A\u5F80\u5BE9\u6838\u4F47\u5217\u7684\u5165\u53E3\u3002
                 \u653E\u5728 tablist \u5916\u9762\uFF0C\u56E0\u70BA\u5B83\u662F\u9023\u7D50\u4E0D\u662F\u5206\u9801\u3002 -->
            <a class="admin-lf-v4__chip admin-lf-v4__chip--link" href="#/moderation/queue" data-lf-pending-link>
              ${ServerI18n.t("lfChipPending")} <span class="admin-lf-v4__count" data-cnt-q>0</span>
            </a>
            <span class="admin-lf-v4__spacer"></span>
            <input id="liveFeedSearch" type="search"
              placeholder="${C(ServerI18n.t("liveFeedSearchPlaceholder"))}"
              class="admin-lf-v4__search" />
            <button id="liveFeedPauseBtn" type="button" class="admin-lf-v4__pausebtn">${C(ServerI18n.t("pauseBtn"))}</button>
            <button id="liveFeedClearBtn" type="button" class="admin-lf-v4__pausebtn">${C(ServerI18n.t("clearBtn"))}</button>
          </div>


          <!-- Message list (relative for sticky jump pill) -->
          <div class="admin-lf-v4__streamwrap">
            <!-- role="log" \uFF0B aria-live\uFF08\u8A2D\u8A08\u7A3F 17\uFF09\uFF1A\u9019\u662F\u4E00\u4E32\u6703\u81EA\u5DF1\u9577\u51FA\u65B0
                 \u9805\u76EE\u7684\u5167\u5BB9\uFF0C\u87A2\u5E55\u95B1\u8B80\u5668\u8981\u5538\u51FA\u65B0\u5230\u7684\u8A0A\u606F\u3002\u539F\u672C\u662F role="list"
                 \u4E14\u6C92\u6709 aria-live\u2014\u2014\u65B0\u5F48\u5E55\u9032\u4F86\u5B8C\u5168\u4E0D\u6703\u88AB\u6717\u8B80\u3002
                 aria-relevant="additions" \u8B93\u5B83\u53EA\u5538\u65B0\u589E\u7684\uFF0C\u4E0D\u6703\u56E0\u70BA\u5217\u8868\u91CD\u6392
                 \u5C31\u628A\u6574\u4E32\u91CD\u5538\u4E00\u904D\u3002\u66AB\u505C\u6372\u52D5\u6642\u5207\u6210 "off"\uFF08\u898B togglePause\uFF09\u3002 -->
            <div
              id="liveFeedList"
              class="admin-live-feed-list admin-lf-v4__list"
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              aria-label="${ServerI18n.t("lfAriaLabel")}"
            ></div>
            <div class="admin-lf-v4__jump" data-lf-jump hidden>
              <button type="button" data-lf-jump-btn><span data-lf-jump-n>0</span> ${ServerI18n.t("lfJumpNew")}</button>
            </div>
          </div>

          <!-- \u5361\u5E95\u4E00\u884C\uFF08\u8A2D\u8A08\u7A3F 06 \xB7 \xA73\uFF09\uFF1A\u300C\u81EA\u52D5\u6372\u52D5\u4E2D \xB7 \u6ED1\u9F20\u505C\u5728\u8A0A\u606F\u4E0A\u53EF\u96B1\u85CF\u6216\u5C01\u9396\u300D\u3002
               \u539F\u672C\u9019\u88E1\u662F 0 TOTAL \xB7 0.0 MSG/S \u5169\u500B\u8A08\u6578\u5668\u2014\u2014\u5BEB\u6B7B\u7684\u5168\u5927\u5BEB\u82F1\u6587\uFF0C
               \u6C92\u9032 i18n\uFF0C\u9055\u53CD\u8A2D\u8A08\u7A3F 14 \u7684\u6587\u6848\u898F\u5247\uFF1B\u800C\u4E14\u6578\u91CF\u672C\u4F86\u5C31\u5728\u5361\u982D\u7684\u5206\u6BB5
               \u63A7\u5236\u4E0A\uFF08\u5168\u90E8 N\uFF0F\u53EF\u7591 N\uFF0F\u5DF2\u5C01\u9396 N\uFF09\uFF0C\u9019\u88E1\u662F\u7B2C\u4E8C\u6B21\u8B1B\u540C\u4E00\u4EF6\u4E8B\u3002
               \u72C0\u614B\uFF1D\u8272\u9EDE\uFF0B\u6587\u5B57\uFF08\u8A2D\u8A08\u7A3F 03\u300C\u539F\u5247 4\u300D\uFF09\uFF0C\u4E00\u9846 .ui-status \u627F\u8F09\u5169\u8005\u3002 -->
          <div class="admin-lf-v4__bottom">
            <span class="ui-status is-success" data-lf-state>${ServerI18n.t("lfAutoScrollOn")}</span>
            <span class="admin-lf-v4__hint">${ServerI18n.t("lfRowHint")}</span>
          </div>
        </div>
      </div>`;return F.insertAdjacentHTML("beforeend",G),!0}let q=!1,h=null,S=0,U=1500,O=15e3,W=null,Z=!1,ae=3e4,re=null,me=!1,he=0;function xe(){return!!(re&&window.EventSource&&re.readyState===window.EventSource.OPEN)}function $e(){xe()&&Date.now()-he<ae||De()}async function De(){if(Z){me=!0;return}Z=!0,he=Date.now();try{let F=await fetch("/admin/live-feed/recent?since="+encodeURIComponent(S),{credentials:"same-origin"});if(!F.ok)return;let G=await F.json();if(Array.isArray(G.entries)){for(let V of G.entries)if(!(!V||!V.data)){if(typeof V.seq=="number"){if(V.seq<=S)continue;S=V.seq}D(V.data,V.ts)}}typeof G.next_since=="number"&&G.next_since>S&&(S=G.next_since)}catch{}finally{Z=!1,me&&(me=!1,De())}}function X(){let F=W&&!document.hidden&&window.EventSource;F&&!re?(re=new EventSource("/admin/live-feed/events"),re.onmessage=G=>{let V=Number(G.data);(!Number.isFinite(V)||V>S)&&De()}):!F&&re&&(re.close(),re=null)}function ie(){let F=document.getElementById("admin-mobile-nav-root");return F&&getComputedStyle(F).display!=="none"}let ce=null,le=!1;function ve(){return!!document.querySelector('.admin-dash-grid[data-active-leaf="queue"]')}function pe(F){let G=document.querySelector("[data-mn-badge='pending']");G&&(G.textContent!==String(F)&&(G.textContent=String(F)),G.toggleAttribute("hidden",F===0));let V=document.getElementById(b);if(!V)return;let ne=V.querySelector("[data-cnt-q]");ne&&ne.textContent!==String(F)&&(ne.textContent=String(F));let fe=V.querySelector("[data-lf-pending-link]");fe&&fe.classList.toggle("has-pending",F>0)}async function be(){if(!(le||ve()||document.hidden||!(W||ie()))){le=!0;try{let F=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!F.ok)return;let G=await F.json(),V=Array.isArray(G.pending)?G.pending.length:0;ve()||pe(V)}catch{}finally{le=!1}}}function Ae(){if(q)return;q=!0;function F(){clearInterval(h),clearInterval(ce),X()}function G(){clearInterval(ce),!(document.hidden||!(W||ie()))&&(be(),ce=setInterval(be,W?5e3:8e3))}function V(fe=!1){F(),!document.hidden&&((W||fe)&&De(),X(),h=setInterval($e,W?U:O),G())}function ne(fe){if(W===fe)return;let Ee=W===null;W=fe,V(Ee)}document.addEventListener("admin-route-applied",({detail:fe})=>{ne(fe.route==="live")}),queueMicrotask(()=>{W===null&&ne(!0)}),document.addEventListener("visibilitychange",()=>V()),window.matchMedia?.("(max-width: 768px)")?.addEventListener?.("change",G),window.addEventListener("beforeunload",F)}function Ce(){window.DANMU_CONFIG?.session?.logged_in&&!document.getElementById(b)&&z()&&(Ne(),e())}function Ne(){g=document.getElementById("liveFeedList"),R=document.getElementById("liveFeedPauseBtn"),I=document.getElementById("liveFeedSearch");let F=document.getElementById("liveFeedClearBtn"),G=document.querySelectorAll(".admin-live-feed-tab");R&&R.addEventListener("click",se),F&&F.addEventListener("click",()=>{T=[],B=[],w=0,e()});let V=document.querySelector("[data-lf-jump-btn]");if(V&&V.addEventListener("click",N),g&&g.addEventListener("scroll",()=>{g.scrollTop<=8&&w>0&&(w=0,A())},{passive:!0}),G.forEach(ne=>{ne.addEventListener("click",()=>{G.forEach(fe=>fe.classList.remove("is-active")),ne.classList.add("is-active"),E=ne.dataset.tab||"all",e()})}),I){let ne=null;I.addEventListener("input",()=>{clearTimeout(ne),ne=setTimeout(()=>{j=I.value.trim(),e()},200)})}Ae()}function ee(F){if(!("ontouchstart"in window))return;let G=0,V=0,ne=0,fe=null,Ee=null,Me=!1;function je(Re){if(Re.querySelector(".admin-live-feed-row__swipe-actions"))return;let qe=Re.dataset.id,Be=T.find(Je=>Je.id===qe),Ue=!!(Be&&Be.data&&Be.data.message_id),Ke=document.createElement("div");Ke.className="admin-live-feed-row__swipe-actions",Ke.innerHTML=`
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--mask" data-swipe-act="recall" ${Ue?"":"disabled"}>
          <span class="admin-live-feed-row__swipe-btn-icon">\u25CC</span>${ServerI18n.t("lfRecallBtn")}
        </button>
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--ban" data-swipe-act="ban">
          <span class="admin-live-feed-row__swipe-btn-icon">\u2298</span>${ServerI18n.t("lfSwipeBan")}
        </button>`,Ke.addEventListener("click",function(Je){let ze=Je.target.closest("[data-swipe-act]");if(!ze||ze.disabled)return;let Ve=Re.dataset.id,We=T.find(Ye=>Ye.id===Ve);if(!We||!We.data)return;let Qe=ze.dataset.swipeAct;Qe==="ban"?We.data.fingerprint&&n("fingerprint",We.data.fingerprint,Ve):Qe==="recall"&&t(We),Re.classList.remove("is-swiped")}),Re.appendChild(Ke)}F.addEventListener("touchstart",function(Re){let qe=Re.target.closest(".admin-live-feed-row");qe&&(Re.target.closest(".admin-live-feed-row__swipe-actions")||(fe=qe,Me=!1,G=Re.touches[0].clientX,V=Re.touches[0].clientY,ne=0))},{passive:!0}),F.addEventListener("touchmove",function(Re){if(!fe||Me)return;let qe=Re.touches[0],Be=qe.clientX-G,Ue=qe.clientY-V;if(Math.abs(Ue)>Math.abs(Be)&&Math.abs(Ue)>12){Me=!0;return}if(ne=Be,Be<-10){je(fe),Ee=fe,fe.classList.add("is-swiping");let Ke=Math.max(-180,Be);fe.style.transform=`translateX(${Ke}px)`}else Be>10&&fe.classList.contains("is-swiped")&&(fe.style.transform="")},{passive:!0}),F.addEventListener("touchend",function(){fe&&(fe.classList.remove("is-swiping"),fe.style.transform="",ne<=-60?fe.classList.add("is-swiped"):fe.classList.remove("is-swiped"),fe=null,Ee=null,ne=0)},{passive:!0})}function te(){return g?Array.from(g.querySelectorAll(".admin-live-feed-row")):[]}function de(){let F=te(),G=document.activeElement;for(let V of F)if(V===G||V.contains(G))return V;return null}function ue(F){let G=te();if(!G.length)return!1;let V=de(),ne=V?G.indexOf(V)+F:F>0?0:G.length-1;return ne=Math.max(0,Math.min(G.length-1,ne)),G[ne].focus(),G[ne].scrollIntoView({block:"nearest"}),!0}function _e(F){let G=de();if(!G)return!1;let V=T.find(fe=>fe.id===G.dataset.id);if(!V)return!1;let ne=F==="keyword"?V.data.text:V.data.fingerprint;return ne?(n(F,ne,V.id),!0):!1}window.AdminLiveFeed={updatePending:pe,getEntries:function(){return T.slice()},isVisible:function(){return!!(g&&g.offsetParent!==null)},isPaused:function(){return x},moveFocus:ue,blockFocused:_e,togglePause:function(){se()}},document.addEventListener("admin-panel-rendered",Ce),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ce):Ce()})()});var jt=Se(()=>{(function(){"use strict";let c=s=>window.AdminUtils.escapeHtml(String(s??"")),f=(s,a)=>ServerI18n.t(s,a);function o(s,a){if(s==null)return"";if(typeof s=="string")return s;if(typeof s!="object")return"";if(s[a])return s[a];if(s.en)return s.en;let t=Object.keys(s).find(n=>typeof s[n]=="string"&&s[n]);return t?s[t]:""}function b(){return window.ServerI18n&&ServerI18n.currentLang||"en"}function M(s){return"/admin/plugins/"+encodeURIComponent(s)+"/settings"}function T(s){let a=/^#?([0-9a-fA-F]{6})$/.exec(String(s||""));return a?"#"+a[1].toLowerCase():"#ffffff"}function B(s,a){return s+"-f-"+a}function x(s,a,t,n){let d=`id="${c(t)}" name="${c(s.key)}" data-ps-key="${c(s.key)}" aria-describedby="${c(n)}"`;switch(s.type){case"textarea":return`<textarea ${d} class="admin-ui-input admin-ps-textarea" rows="3" maxlength="${s.max_length}">${c(a)}</textarea>`;case"number":{let l=[s.min!=null?`min="${s.min}"`:"",s.max!=null?`max="${s.max}"`:"",`step="${s.step!=null?s.step:s.integer?1:"any"}"`].join(" ");return`<input ${d} type="number" class="admin-ui-input admin-ps-number" value="${c(a)}" ${l} />`}case"bool":return`<input ${d} type="checkbox" class="admin-ui-checkbox admin-ps-check" ${a?"checked":""} />`;case"select":return`<select ${d} class="admin-ui-select">${s.options.map(l=>`<option value="${c(l.value)}" ${l.value===a?"selected":""}>${c(o(l.label,b()))}</option>`).join("")}</select>`;case"color":return`<input ${d} type="color" class="admin-ps-color" value="${T(a)}" />`;default:return`<input ${d} type="text" class="admin-ui-input" maxlength="${s.max_length}" value="${c(a)}" />`}}function j(s,a,t){let n=B(t,s.key),d=n+"-err",l=n+"-help",p=c(o(s.label,b())||s.key),e=o(s.help,b());return`
      <div class="admin-ps-field${s.type==="bool"?" is-bool":""}" data-ps-field="${c(s.key)}">
        <label class="admin-ps-label" for="${c(n)}">${p}</label>
        <div class="admin-ps-control">${x(s,a,n,e?l+" "+d:d)}</div>
        ${e?`<p class="admin-ps-help" id="${c(l)}">${c(e)}</p>`:""}
        <p class="admin-ps-err" id="${c(d)}" aria-live="polite"></p>
      </div>`}function E(s,a,t){let n=(a.schema||[]).map(d=>j(d,(a.values||{})[d.key],t)).join("");return`
      <form class="admin-ps-form" data-ps-plugin="${c(s)}" novalidate>
        ${n}
        <div class="admin-ps-actions">
          <button type="submit" class="admin-ui-action is-primary">${c(f("pluginsSettingsSave"))}</button>
          <button type="button" class="admin-ui-action" data-ps-reset>${c(f("pluginsSettingsReset"))}</button>
          <span class="admin-ps-status" data-ps-status role="status"></span>
        </div>
      </form>`}function _(s,a){let t={};return a.forEach(n=>{let d=g(s,n.key);d&&(n.type==="bool"?t[n.key]=!!d.checked:n.type==="number"?t[n.key]=d.value.trim()===""?null:Number(d.value):n.type==="color"?t[n.key]=String(d.value||"").replace(/^#/,"").toUpperCase():t[n.key]=d.value)}),t}function w(s,a){switch(a){case"too_long":return f("pluginsSettingErrTooLong",{n:s?s.max_length:""});case"min":return f("pluginsSettingErrMin",{n:s?s.min:""});case"max":return f("pluginsSettingErrMax",{n:s?s.max:""});case"integer":return f("pluginsSettingErrInteger");case"option":return f("pluginsSettingErrOption");case"color":return f("pluginsSettingErrColor");case"control_chars":return f("pluginsSettingErrControl");default:return f("pluginsSettingErrType")}}function g(s,a){return[...s.querySelectorAll("[data-ps-key]")].find(t=>t.dataset.psKey===a)||null}function R(s,a){let t=[...s.querySelectorAll("[data-ps-field]")].find(n=>n.dataset.psField===a);return t?t.querySelector(".admin-ps-err"):null}function I(s){s.querySelectorAll(".admin-ps-err").forEach(a=>{a.textContent=""}),s.querySelectorAll("[aria-invalid]").forEach(a=>a.removeAttribute("aria-invalid"))}function C(s,a,t){let n=s.querySelector("[data-ps-status]");n&&(n.textContent=a,n.classList.toggle("is-error",t===!1))}async function $(s,a){let t=await window.csrfFetch(M(s),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}),n=await t.json().catch(()=>({}));return{ok:t.ok,status:t.status,data:n}}function P(s,a,t){let n=s.querySelector("form"),d=t.schema||[],l=e=>n.querySelectorAll("button").forEach(i=>{i.disabled=e});async function p(e){I(n),C(n,"",null),l(!0);try{let i=await $(a,e);if(i.ok){await L(s,a,e.reset?f("pluginsSettingsResetDone"):f("pluginsSettingsSaved"),e.reset?"[data-ps-reset]":'button[type="submit"]');return}if(i.data&&i.data.code==="invalid_setting"&&i.data.field){let r=d.find(A=>A.key===i.data.field),v=g(n,i.data.field),D=R(n,i.data.field);D&&(D.textContent=w(r,i.data.reason)),v&&(v.setAttribute("aria-invalid","true"),v.focus()),C(n,f("pluginsSettingsFixField"),!1)}else i.status===404?C(n,f("pluginsSettingsGone"),!1):C(n,f("pluginsSettingsSaveFailed"),!1)}catch{C(n,f("pluginsSettingsSaveFailed"),!1)}finally{l(!1)}}n.addEventListener("submit",e=>{e.preventDefault(),p({values:_(n,d)})}),n.querySelector("[data-ps-reset]").addEventListener("click",()=>p({reset:!0}))}async function L(s,a,t,n){let d=s.id||"ps";try{let l=await fetch(M(a),{credentials:"same-origin"});if(!l.ok)throw new Error("HTTP "+l.status);let p=await l.json();s.innerHTML=E(a,p,d),P(s,a,p);let e=s.querySelector("form");if(n){let i=e.querySelector(n);i&&i.focus()}t&&setTimeout(()=>C(e,t,!0),50)}catch{s.innerHTML=`<p class="admin-ps-loadfail" role="alert">${c(f("pluginsSettingsLoadFailed"))}</p>`}}function k(s){let a=document.getElementById(s.getAttribute("aria-controls"));if(!a)return;let t=s.getAttribute("aria-expanded")==="true";s.setAttribute("aria-expanded",t?"false":"true"),a.hidden=t,t||(a.innerHTML=`<p class="admin-ps-loading">${c(f("pluginsSettingsLoading"))}</p>`,L(a,s.dataset.pluginName))}document.addEventListener("admin-undo-applied",s=>{!s.detail||s.detail.area!=="plugin-settings"||document.querySelectorAll(".admin-plugins-settings:not([hidden])").forEach(a=>{let t=a.dataset.pluginName;t&&L(a,t)})});function m(s){return"plugin-settings-"+Array.from(String(s)).map(a=>a.codePointAt(0).toString(16)).join("-")}function y(s){return[...s.querySelectorAll(".admin-plugins-settings:not([hidden])")].map(a=>a.dataset.pluginName)}function u(s,a){(a||[]).forEach(t=>{let n=[...s.querySelectorAll(".admin-plugins-settings-btn")].find(d=>d.dataset.pluginName===t);n&&n.getAttribute("aria-expanded")!=="true"&&k(n)})}window.AdminPluginSettings={pickText:o,readForm:_,errorText:w,renderField:j,settingsUrl:M,toggle:k,toColorInput:T,panelId:m,openPanels:y,reopen:u}})()});var Ht=Se(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;document.addEventListener("admin-route-mount",({detail:a})=>{if(a.route!=="system"||a.leaf!=="integrations")return;let t=document.getElementById("settings-grid");t&&!document.getElementById("sec-plugins")&&f(t)});function f(a){let t=`
        <details id="sec-plugins" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
          <summary class="admin-ui-page-title" data-i18n="tabExtPlugins">${ServerI18n.t("tabExtPlugins")}</summary>
          <div class="hud-page-stack">
          <div class="admin-ui-page-head">
          <p class="admin-ui-page-note">${ServerI18n.t("pluginsPageNote2")}</p>
          </div>

          <div class="admin-ui-toolbar admin-plugins-toolbar">
            <span class="admin-ui-monolabel">${ServerI18n.t("pluginsSectionLabel")} <span data-plugins-count>0</span> ${ServerI18n.t("pluginsCountUnit")}</span>
            <span class="admin-ui-spacer"></span>
            <button id="pluginsUploadBtn" class="admin-ui-action is-primary admin-plugins-toolbar-btn" type="button">${ServerI18n.t("pluginsUploadBtnLabel")}</button>
            <button id="pluginsReloadBtn" class="admin-ui-action admin-plugins-toolbar-btn" type="button">${ServerI18n.t("reloadBtn")}</button>
          </div>

          <section class="admin-kpi-strip is-4col">
            <div class="admin-kpi-tile is-text" data-plugins-kpi="loaded">
              <div class="admin-kpi-tile-head">
                <span class="label">${ServerI18n.t("pluginsStatLoaded")}</span>
              </div>
              <div class="admin-kpi-tile-value" data-plugins-stat="loaded">\u2014</div>
              <div class="admin-kpi-tile-delta is-muted">\xA0</div>
            </div>
            <div class="admin-kpi-tile is-lime" data-plugins-kpi="running">
              <div class="admin-kpi-tile-head">
                <span class="label">${ServerI18n.t("pluginsStatRunning")}</span>
              </div>
              <div class="admin-kpi-tile-value" data-plugins-stat="running">\u2014</div>
              <div class="admin-kpi-tile-delta is-success">${ServerI18n.t("pluginsDeltaLive")}</div>
            </div>
            <div class="admin-kpi-tile is-amber" data-plugins-kpi="paused">
              <div class="admin-kpi-tile-head">
                <span class="label">${ServerI18n.t("pluginsStatPaused")}</span>
              </div>
              <div class="admin-kpi-tile-value" data-plugins-stat="paused">\u2014</div>
              <div class="admin-kpi-tile-delta is-warn">${ServerI18n.t("pluginsDeltaWaiting")}</div>
            </div>
            <div class="admin-kpi-tile is-cyan" data-plugins-kpi="priority">
              <div class="admin-kpi-tile-head">
                <span class="label">${ServerI18n.t("pluginsStatAvgPriority")}</span>
              </div>
              <div class="admin-kpi-tile-value" data-plugins-stat="priority">\u2014</div>
              <div class="admin-kpi-tile-delta is-info">${ServerI18n.t("pluginsDeltaPriorityHint")}</div>
            </div>
          </section>

          <div class="admin-plugins-card">
            <div class="admin-plugins-table">
              <div class="admin-plugins-row admin-plugins-row--head">
                <span>\u25CF</span>
                <span>${ServerI18n.t("pluginsSecDesc")}</span>
                <span>${ServerI18n.t("uiColVersion")}</span>
                <span>${ServerI18n.t("uiColPriority")}</span>
                <span>${ServerI18n.t("uiColLang")}</span>
                <span style="text-align:right">${ServerI18n.t("ulStatus")}</span>
              </div>
              <div id="pluginsList">
                <div class="admin-plugins-row admin-plugins-empty">
                  <span></span>
                  <span class="admin-plugins-loading">${ServerI18n.t("loadingPlugins")}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="admin-plugins-card admin-plugins-console-card">
            <div class="admin-plugins-console-head">
              <span class="admin-plugins-console-dot"></span>
              <span class="admin-plugins-console-title">${ServerI18n.t("pluginsConsoleTitle")}</span>
              <span class="admin-ui-monolabel" style="margin:0">stdout + stderr</span>
              <span class="admin-ui-spacer"></span>
              <span class="admin-ui-chip-group admin-plugins-console-filters" data-console-filters>
                <button type="button" class="admin-ui-chip admin-plugins-console-chip is-active" data-console-filter="all">${ServerI18n.t("uiLevelAll")}</button>
                <button type="button" class="admin-ui-chip admin-plugins-console-chip" data-console-filter="INFO">${ServerI18n.t("uiLevelInfo")}</button>
                <button type="button" class="admin-ui-chip admin-plugins-console-chip" data-console-filter="WARN">${ServerI18n.t("uiLevelWarn")}</button>
                <button type="button" class="admin-ui-chip admin-plugins-console-chip" data-console-filter="ERROR">${ServerI18n.t("uiLevelError")}</button>
              </span>
              <span class="admin-ui-monolabel" style="margin-left:8px">${ServerI18n.t("uiLiveTail")}</span>
            </div>
            <div class="admin-plugins-console-body" id="pluginsConsoleBody">
              <div class="admin-plugins-console-line">
                <span class="ts">\u2014</span>
                <span class="lv is-info">INFO</span>
                <span class="plg">plugin-manager</span>
                <span class="msg">Console stream becomes live when plugins emit stdout/stderr.</span>
              </div>
            </div>
          </div>
          </div>
        </details>
      `;a.insertAdjacentHTML("beforeend",t);let n=document.querySelector("[data-console-filters]");n&&n.addEventListener("click",l=>{let p=l.target.closest("[data-console-filter]");p&&(n.querySelectorAll("[data-console-filter]").forEach(e=>e.classList.toggle("is-active",e===p)),M=p.dataset.consoleFilter,E())}),document.getElementById("pluginsReloadBtn").addEventListener("click",s);let d=document.getElementById("sec-plugins");d.addEventListener("toggle",()=>{d.open&&g()}),w()}let o=0,b=0,M="all",T=[],B=80;function x(a){let t=(a||"INFO").toUpperCase();return t==="ERROR"?"is-error":t==="WARN"?"is-warn":t==="DEBUG"?"is-debug":"is-info"}function j(a){let t=new Date(a*1e3),n=d=>String(d).padStart(2,"0");return`${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}function E(){let a=document.getElementById("pluginsConsoleBody");if(!a)return;let t=M==="all"?T:T.filter(n=>(n.level||"INFO").toUpperCase()===M);if(t.length===0){let n=M==="all"?ServerI18n.t("pluginsConsoleEmptyAll"):ServerI18n.t("pluginsConsoleEmptyLevel",{level:M});a.innerHTML=`
          <div class="admin-plugins-console-line">
            <span class="ts">\u2014</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${n}</span>
          </div>`;return}a.innerHTML=t.map(n=>{let d=j(n.ts),l=(n.msg||"").replace(/[<>&"]/g,i=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[i]),p=(n.plugin||"\u2014").replace(/[<>&"]/g,i=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[i]),e=(n.level||"INFO").toUpperCase();return`<div class="admin-plugins-console-line">
          <span class="ts">${d}</span>
          <span class="lv ${x(n.level)}">${e}</span>
          <span class="plg">${p}</span>
          <span class="msg">${l}</span>
        </div>`}).join("")}async function _(){try{let a=await fetch(`/admin/plugins/console?since=${o}`,{credentials:"same-origin"});if(!a.ok)return;let t=await a.json();if(!Array.isArray(t.events)||t.events.length===0)return;for(T.unshift(...t.events);T.length>B;)T.pop();o=t.latest_seq||o,E()}catch{}}function w(){b||(b=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById("sec-plugins")},intervalMs:5e3,tick:_}))}async function g(){let a=document.getElementById("pluginsList");if(a)try{let t=await csrfFetch("/admin/plugins/list");if(!t.ok)throw new Error(`HTTP ${t.status}`);let n=await t.json(),d=n.plugins||[];if(R(n.upload_allowed!==!1),d.length===0){a.innerHTML='<div class="admin-plugins-row admin-plugins-empty"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("noPluginsFound")+"</span></div>",I([]);return}let l=window.AdminPluginSettings.openPanels(a);a.innerHTML=d.map(C).join(""),y(a),window.AdminPluginSettings.reopen(a,l),I(d)}catch(t){console.error("Failed to load plugins:",t),a.innerHTML='<div class="admin-plugins-row admin-plugins-empty is-error"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("loadPluginsFailed")+"</span></div>"}}function R(a){let t=document.getElementById("pluginsUploadBtn");t&&(t.disabled=!a,t.toggleAttribute("data-upload-disabled",!a),t.textContent=ServerI18n.t(a?"pluginsUploadBtnLabel":"pluginsUploadDisabled"),a?t.removeAttribute("title"):t.title="ALLOW_PLUGIN_UPLOAD")}function I(a){let t=a.length,n=a.filter(i=>i.enabled).length,d=t-n,l=a.map(i=>i.priority).filter(i=>typeof i=="number"),p=l.length?Math.round(l.reduce((i,r)=>i+r,0)/l.length):null,e=(i,r)=>{document.querySelectorAll(`[data-plugins-stat="${i}"]`).forEach(v=>{v.textContent=r})};e("loaded",t),e("running",n),e("paused",d),e("priority",p??"\u2014"),document.querySelectorAll("[data-plugins-count]").forEach(i=>{i.textContent=t})}function C(a){let{name:t,version:n,description:d,priority:l,enabled:p,is_user:e,file:i,has_settings:r}=a,v=window.AdminPluginSettings.panelId(t),D=r?`<button type="button" class="admin-ui-action admin-plugins-settings-btn"
            data-plugin-name="${c(t)}" aria-expanded="false" aria-controls="${c(v)}">${ServerI18n.t("pluginsSettingsBtn")}</button>`:"",A=r?`<div class="admin-plugins-settings" id="${c(v)}" data-plugin-name="${c(t)}" hidden></div>`:"",N=`plugin-toggle-${t}`,K=L(l),Q=m(l),se=P(a),z=e&&i?`<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${c(i)}"
            data-plugin-name="${c(t)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${c(t)}">\u2298</button>`:"";return`
        <div class="admin-plugins-row" data-plugin="${c(t)}">
          <span class="admin-plugins-dot ${p?"is-running":"is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${c(t)}</div>
            ${d?`<div class="desc">${c(d)}</div>`:""}
            ${D}
          </div>
          <span class="admin-plugins-ver">${n?"v"+c(n):"\u2014"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${K}">${window.AdminUtils.joinList([l!=null?String(l):"\u2014",Q])}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${k(se)}">${se}</span>
          <div class="admin-plugins-toggle-cell">
            ${z}
            <label class="admin-plugins-switch" for="${N}">
              <input type="checkbox" id="${N}" role="switch"
                aria-checked="${!!p}" aria-label="Toggle plugin ${c(t)}"
                class="plugin-toggle admin-plugins-switch-input"
                data-plugin-name="${c(t)}"
                ${p?"checked":""} />
              <span class="admin-plugins-switch-track">
                <span class="admin-plugins-switch-thumb"></span>
              </span>
            </label>
          </div>
        </div>
        ${A}
      `}async function $(a,t){if(await window.HudConfirm?.open({icon:"\u2298",titleText:ServerI18n.t("pluginsRemoveModalTitle",{name:a}),subtitle:ServerI18n.t("cfmSubUninstallPlugin"),severity:"danger",bodyText:ServerI18n.t("pluginsRemoveBody",{filename:t}),confirmLabel:ServerI18n.t("pluginsRemoveConfirm")}))try{let d=await csrfFetch("/admin/plugins/uninstall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:t})}),l=await d.json().catch(()=>({}));if(!d.ok){showToast(l.error||ServerI18n.t("pluginsToastRemoveFailed",{status:d.status}),!1);return}showToast(ServerI18n.t("pluginsToastRemoved",{name:a}),!0),await g()}catch(d){showToast(ServerI18n.t("pluginsToastNetError",{msg:d.message||""}),!1)}}function P(a){let t=a.file||a.path||a.source||"";if(typeof t=="string"){if(t.endsWith(".py"))return"PY";if(t.endsWith(".js"))return"JS"}return(a.language||"PY").toUpperCase()}function L(a){return a==null?"is-muted":a<=10?"is-danger":a<=50?"is-warn":"is-cyan"}function k(a){return a==="JS"?"is-cyan":a==="PY"?"is-warn":"is-muted"}function m(a){return a==null?"":a<=10?"CRITICAL":a<=50?"HIGH":"NORMAL"}function y(a){a.querySelectorAll(".plugin-toggle").forEach(t=>{t.addEventListener("change",async function(){let n=this.dataset.pluginName,d=this.checked;await u(n,d,this)})}),a.querySelectorAll(".admin-plugins-settings-btn").forEach(t=>{t.addEventListener("click",function(){window.AdminPluginSettings.toggle(this)})}),a.querySelectorAll(".plugin-uninstall").forEach(t=>{t.addEventListener("click",function(){$(this.dataset.pluginName,this.dataset.pluginFilename)})})}async function u(a,t,n){let d=t?"/admin/plugins/enable":"/admin/plugins/disable";try{let l=await csrfFetch(d,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a})});if(!l.ok){let p=await l.json().catch(()=>({}));throw new Error(p.error||`HTTP ${l.status}`)}showToast(t?ServerI18n.t("pluginEnabled").replace("{name}",a):ServerI18n.t("pluginDisabled").replace("{name}",a),!0)}catch(l){console.error(`Failed to ${t?"enable":"disable"} plugin:`,l),showToast(l.message||ServerI18n.t("operationFailed"),!1),n&&(n.checked=!t)}}async function s(){let a=document.getElementById("pluginsReloadBtn");a&&(a.disabled=!0);try{let t=await csrfFetch("/admin/plugins/reload",{method:"POST"});if(!t.ok){let n=await t.json().catch(()=>({}));throw new Error(n.error||`HTTP ${t.status}`)}showToast(ServerI18n.t("pluginsReloaded"),!0),await g()}catch(t){console.error("Failed to reload plugins:",t),showToast(t.message||ServerI18n.t("reloadFailed"),!1)}finally{a&&(a.disabled=!1)}}})})()});var Ut=Se(()=>{(function(){"use strict";let c=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},f={"messages.read":"pluginsUploadPermMessagesRead","messages.block":"pluginsUploadPermMessagesBlock","filters.add":"pluginsUploadPermFiltersAdd","session.read":"pluginsUploadPermSessionRead","overlay.write":"pluginsUploadPermOverlayWrite"},o=null,b=null;function M(){return o||(o=document.createElement("div"),o.className="admin-pu-backdrop",o.hidden=!0,o.innerHTML=`
      <div class="admin-pu-modal" role="dialog" aria-label="${ServerI18n.t("pluginsUploadTitle")}">
        <header class="admin-pu-head">
          <span class="admin-ui-monolabel" style="color: var(--color-ink-accent)">${ServerI18n.t("pluginsUploadTitle")}</span>
          <button type="button" class="admin-pu-close" aria-label="${ServerI18n.t("pluginsUploadCloseAriaLabel")}" data-pu-close>${window.AdminUtils.closeIcon}</button>
        </header>
        <nav class="admin-pu-steps" data-pu-steps aria-label="${ServerI18n.t("pluginsUploadProgressAriaLabel")}"></nav>
        <div class="admin-pu-body" data-pu-body></div>
      </div>`,document.body.appendChild(o),o.addEventListener("click",s=>{(s.target.matches("[data-pu-close]")||s.target===o)&&u()}),o)}function T(s){return[ServerI18n.t("pluginsUploadStepPick"),ServerI18n.t("pluginsUploadStepValidate"),ServerI18n.t("pluginsUploadStepConfirm"),ServerI18n.t("pluginsUploadStepInstall")].map((t,n)=>{let d=n+1,l=d<s,e=l?"is-done":d===s?"is-active":"";return(n>0?`<span class="admin-pu-step-line ${l?"is-done":""}"></span>`:"")+`<div class="admin-pu-step ${e}">
          <span class="circle">${l?"\u2713":d}</span>
          <span class="label">${t}</span>
        </div>`}).join("")}function B(s,a){b.step=s;let t=o.querySelector("[data-pu-steps]");t&&(t.innerHTML=T(s));let n=o.querySelector("[data-pu-body]");n&&(n.innerHTML=a)}function x(s){let a=s==="error-type"?ServerI18n.t("pluginsUploadErrorType"):s==="error-size"?ServerI18n.t("pluginsUploadErrorSize"):s==="error-multi"?ServerI18n.t("pluginsUploadErrorMulti"):s==="dragover"?ServerI18n.t("pluginsUploadDragoverMsg"):ServerI18n.t("pluginsUploadDropzoneMsg"),t=(s||"").startsWith("error")?"\u2715":s==="dragover"?"\u2193":"\u2191";return`
      <div class="admin-pu-step1">
        <div class="admin-pu-dropzone ${(s||"").startsWith("error")?"is-error":s==="dragover"?"is-over":""}" data-pu-dropzone>
          <div class="admin-pu-dropzone-icon">${t}</div>
          <div class="admin-pu-dropzone-msg">${c(a)}</div>
          <div class="admin-pu-dropzone-hint">${ServerI18n.t("pluginsUploadDropzoneHint")}</div>
          <input type="file" accept=".py" data-pu-file hidden />
        </div>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-close>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-primary admin-pu-btn" data-pu-browse>${ServerI18n.t("pluginsUploadBrowseFile")}</button>
        </footer>
      </div>`}function j(){let s=o.querySelector("[data-pu-dropzone]"),a=o.querySelector("[data-pu-file]"),t=o.querySelector("[data-pu-browse]");t&&t.addEventListener("click",()=>a&&a.click()),a&&a.addEventListener("change",()=>{a.files&&a.files[0]&&E(a.files[0])}),s&&(s.addEventListener("click",()=>a&&a.click()),s.addEventListener("dragover",n=>{n.preventDefault(),s.classList.add("is-over")}),s.addEventListener("dragleave",()=>s.classList.remove("is-over")),s.addEventListener("drop",n=>{n.preventDefault(),s.classList.remove("is-over");let d=n.dataTransfer&&n.dataTransfer.files;if(!(!d||d.length===0)){if(d.length>1){B(1,x("error-multi")),j();return}E(d[0])}}))}function E(s){if(!s.name.match(/\.py$/i)){B(1,x("error-type")),j();return}if(s.size>256*1024){B(1,x("error-size")),j();return}b.file=s,B(2,_(s.name)),w(s)}function _(s){return`
      <div class="admin-pu-step2-loading">
        <div class="admin-pu-spinner"></div>
        <div class="admin-pu-loading-msg">${ServerI18n.t("pluginsUploadAnalyzing")}</div>
        <div class="admin-pu-loading-hint">${c(s)}</div>
      </div>`}async function w(s){try{let a=new FormData;a.append("file",s);let t=await window.csrfFetch("/admin/plugins/upload?dry_run=true",{method:"POST",body:a}),n=await t.json().catch(()=>({}));if(!t.ok&&!n.validation){window.showToast?.(n.error||ServerI18n.t("pluginsUploadToastUploadFailed",{status:t.status}),!1),B(1,x()),j();return}b.manifest=n.manifest||{},b.validation=n.validation||{},b.filename=n.filename||s.name,g(b)}catch(a){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:a.message||""}),!1),B(1,x()),j()}}function g(s){let a=s.manifest||{},t=s.validation||{},n="";if(!t.syntax_ok)n=R(t.syntax_err,s);else if(Object.keys(a).length===0)n=I(s);else{let d=(t.deps||[]).some(l=>l.status==="missing");n=P(a,t,s,d)}B(2,`<div class="admin-pu-step2">${n}</div>`),L()}function R(s,a){let t=s&&s.line?s.line:"?",n=s&&s.msg?s.msg:"syntax error";return`
      <div class="admin-pu-syntax-card">
        <div class="admin-pu-syntax-head">
          <span class="dot"></span>
          <span>${ServerI18n.t("pluginsUploadSyntaxLine",{n:t})}</span>
        </div>
        <pre class="admin-pu-syntax-body">${c(`>>> ${a.filename}
${n}`)}</pre>
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="admin-ui-action admin-pu-btn" disabled>${ServerI18n.t("pluginsUploadCannotContinue")}</button>
      </footer>`}function I(s){return`
      <div class="admin-pu-no-manifest">
        <div class="admin-pu-no-manifest-icon">\u26A0</div>
        <div class="admin-pu-no-manifest-title">${ServerI18n.t("pluginsUploadNoManifestTitle")}</div>
        <p class="admin-pu-no-manifest-body">${ServerI18n.t("pluginsUploadNoManifestBody")}</p>
        <pre class="admin-pu-manifest-example"># @name auto_moderate
# @version 1.0.0
# @author @mei
# @priority 50</pre>
        <label class="admin-pu-no-manifest-ack">
          <input type="checkbox" data-pu-no-manifest-ack />
          <span>${ServerI18n.t("pluginsUploadNoManifestAck")}</span>
        </label>
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="admin-ui-action is-warn admin-pu-btn" disabled data-pu-confirm>${ServerI18n.t("pluginsUploadContinueNoManifest")}</button>
      </footer>`}function C(s){return s==null?"is-muted":s<=10?"is-danger":s<=50?"is-warn":"is-cyan"}function $(s){if(s==null)return'<span class="admin-ui-pill admin-pu-pill is-muted">\u2014</span>';let a=C(s),t=s<=10?"CRITICAL":s<=50?"HIGH":"NORMAL";return`<span class="admin-ui-pill admin-pu-pill ${a}">${window.AdminUtils.joinList([s,t])}</span>`}function P(s,a,t,n){let d=s.name||t.filename.replace(/\.(py|js)$/i,""),l=s.version?`v${c(s.version)}`:"\u2014",p=s.author?`@${c(s.author.replace(/^@/,""))}`:"\u2014",e=s.description||ServerI18n.t("pluginsUploadNoDescription"),i="PY",r="is-warn",v=Array.isArray(s.permissions)?s.permissions:[],D=Object.keys(f).map(se=>{let z=v.includes(se);return`
        <div class="admin-pu-perm-row ${z?"is-req":"is-not"}">
          <span class="dot">${z?"\u25CF":"\u25CB"}</span>
          <span class="key">${c(se)}</span>
          <span class="label">${c(ServerI18n.t(f[se]))}</span>
        </div>`}).join(""),A=a.deps||[],N=A.map(se=>{let z=se.status==="ok"?"is-ok":se.status==="warn"?"is-warn":"is-err",q=se.status==="ok"?"\u2713":se.status==="warn"?"\u26A0":"\u2717";return`
        <div class="admin-pu-dep-row ${z}">
          <span class="dot">${q}</span>
          <span class="name">${c(se.name)}</span>
          <span class="note">${c(se.note||"")}</span>
        </div>`}).join(""),K=a.duplicate_name?`
      <div class="admin-pu-dup-banner">
        ${ServerI18n.t("pluginsUploadDupWarning",{name:`<span class="mono">${c(d)}</span>`})}
      </div>`:"",Q=A.length===0?"":`
      <section class="admin-pu-section">
        <span class="admin-ui-monolabel">${ServerI18n.t("mlDependencies")}</span>
        <div class="admin-pu-dep-list">${N}</div>
      </section>`;return`
      ${K}
      <div class="admin-pu-manifest-card">
        <div class="admin-pu-manifest-head">
          <span class="name">${c(d)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${l}</span>
          <span class="author">${p}</span>
          <span class="admin-ui-pill admin-pu-pill ${r}" style="margin-left:auto">${i}</span>
        </div>
        <div class="admin-pu-manifest-desc">${c(e)}</div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPriority")}</span>
          ${$(s.priority)}
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPermissions")}</span>
          <div class="admin-pu-perm-list">${D}</div>
        </section>
        ${Q}
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="${n?"admin-ui-action admin-pu-btn":"admin-ui-action is-warn admin-pu-btn"}" ${n?"disabled":""} data-pu-confirm>${n?ServerI18n.t("pluginsUploadFixDeps"):ServerI18n.t("pluginsUploadContinueInstall")}</button>
      </footer>`}function L(){let s=o.querySelector("[data-pu-back]");s&&s.addEventListener("click",()=>{b.file=null,b.manifest=null,b.validation=null,B(1,x()),j()});let a=o.querySelector("[data-pu-confirm]");a&&a.addEventListener("click",()=>k());let t=o.querySelector("[data-pu-no-manifest-ack]");t&&a&&t.addEventListener("change",()=>{a.disabled=!t.checked})}function k(){let s=b.manifest||{},a=s.name||(b.filename||"").replace(/\.(py|js)$/i,""),t=s.version?`v${c(s.version)}`:"\u2014",n=Array.isArray(s.permissions)?s.permissions:[],d=n.length===0?`<div class="admin-pu-confirm-empty">${ServerI18n.t("pluginsUploadNoPermsDeclared")}</div>`:n.map(e=>`<div class="admin-pu-confirm-perm">\u25CF <span class="mono">${c(e)}</span></div>`).join("");B(3,`
      <div class="admin-pu-confirm">
        <div class="admin-pu-confirm-icon">\u26A0</div>
        <div class="admin-pu-confirm-title">${ServerI18n.t("pluginsUploadConfirmTitle")}</div>
        <div class="admin-pu-confirm-hint">${ServerI18n.t("pluginsUploadConfirmHint")}</div>
        <div class="admin-pu-confirm-target">
          <span class="name">${c(a)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${t}</span>
        </div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadWillAccess")}</span>
          <div class="admin-pu-confirm-perms">${d}</div>
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadInstallSteps")}</span>
          <ol class="admin-pu-confirm-steps">
            <li>${ServerI18n.t("pluginsUploadStepWrite",{path:`server/user_plugins/${c(b.filename||"")}`})}</li>
            <li>${ServerI18n.t("pluginsUploadStepHotReload")}</li>
            <li>${ServerI18n.t("pluginsUploadStepDefaultEnable",{priority:s.priority!=null?s.priority:100})}</li>
          </ol>
        </section>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-warn admin-pu-btn" data-pu-install>${ServerI18n.t("pluginsUploadConfirmInstall")}</button>
        </footer>
      </div>`);let l=o.querySelector("[data-pu-install]");l&&l.addEventListener("click",m);let p=o.querySelector("[data-pu-back]");p&&p.addEventListener("click",()=>g(b))}async function m(){B(4,`
      <div class="admin-pu-installing">
        <div class="admin-pu-spinner is-large"></div>
        <div class="admin-pu-installing-title">${ServerI18n.t("pluginsUploadInstalling")}</div>
        <div class="admin-pu-installing-progress" data-pu-progress>${ServerI18n.t("pluginsUploadProgressSteps")}</div>
        <div class="admin-pu-installing-hint">${ServerI18n.t("pluginsUploadDontClose")}</div>
      </div>`);try{let s=new FormData;s.append("file",b.file);let a=await window.csrfFetch("/admin/plugins/upload",{method:"POST",body:s}),t=await a.json().catch(()=>({}));if(!a.ok){window.showToast?.(t.error||ServerI18n.t("pluginsUploadToastInstallFailed",{status:a.status}),!1),g(b);return}window.showToast?.(ServerI18n.t("pluginsUploadToastInstalled",{name:t.name||b.filename}),!0),u();let n=document.getElementById("pluginsReloadBtn");n&&n.click()}catch(s){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:s.message||""}),!1),g(b)}}function y(){M(),b={step:1,file:null,manifest:null,validation:null,filename:null},B(1,x()),j(),o.hidden=!1,document.body.classList.add("admin-pu-open")}function u(){o&&(o.hidden=!0,document.body.classList.remove("admin-pu-open"),b=null)}window.AdminPluginUpload={open:y,close:u},document.addEventListener("click",s=>{let a=s.target.closest("#pluginsUploadBtn");a&&!a.disabled&&(s.preventDefault(),y())})})()});var Kt=Se(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function f(l){var p=Math.max(0,Math.min(10,Number(l)||0));if(p===0)return ServerI18n.t("whBackoffNone");for(var e=[],i=0;i<p;i++)e.push(String(Math.pow(2,i)));return ServerI18n.t("whBackoffValue",{list:e.join(ServerI18n.t("whListSep"))})}let o="sec-webhooks",b=12e3,M=[{slug:"on_danmu",labelKey:"webhooksEvtOnDanmu"},{slug:"on_danmu_blocked",labelKey:"webhooksEvtOnDanmuBlocked"},{slug:"on_poll_create",labelKey:"webhooksEvtOnPollCreate"},{slug:"on_poll_vote",labelKey:"webhooksEvtOnPollVote"},{slug:"on_poll_end",labelKey:"webhooksEvtOnPollEnd"},{slug:"on_session_start",labelKey:"webhooksEvtOnSessionStart"},{slug:"on_session_end",labelKey:"webhooksEvtOnSessionEnd"},{slug:"on_overlay_clear",labelKey:"webhooksEvtOnOverlayClear"},{slug:"on_audit_alert",labelKey:"webhooksEvtOnAuditAlert"},{slug:"on_plugin_change",labelKey:"webhooksEvtOnPluginChange"}];function T(l,p){return l?l.length>p?l.slice(0,p)+"\u2026":l:""}function B(l){if(!l)return"\u2014";try{let p=new Date(l),e=Math.max(0,(Date.now()-p.getTime())/1e3);return e<60?ServerI18n.t("webhooksTimeAgoSeconds",{n:Math.floor(e)}):e<3600?ServerI18n.t("webhooksTimeAgoMinutes",{n:Math.floor(e/60)}):e<86400?ServerI18n.t("webhooksTimeAgoHours",{n:Math.floor(e/3600)}):ServerI18n.t("webhooksTimeAgoDays",{n:Math.floor(e/86400)})}catch{return"\u2014"}}function x(l){if(!l)return"\u2014";try{return new URL(l).hostname}catch{return T(l,30)}}function j(l){return l==="active"?"is-success":l==="degraded"?"is-warn":"is-muted"}let E={hooks:[],deliveries:[],stats:null,selectedHookId:null,deliveryFilter:"all",pollTimer:0,eventCatalog:M,eventCatalogLoaded:!1};function _(){let l=document.getElementById("settings-grid");!l||document.getElementById(o)||(l.insertAdjacentHTML("beforeend",`
      <details id="${o}" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
        <summary class="admin-ui-page-title" data-i18n="tabExtWebhooks">${ServerI18n.t("tabExtWebhooks")}</summary>
        <div class="admin-webhooks-page hud-page-stack">
        <div class="admin-ui-page-head">
          <p class="admin-ui-page-note">
            ${ServerI18n.t("webhooksPageNote")}
          </p>
          <!-- 2026-11-14\uFF1A\u9801\u9996\u53F3\u5074\u90A3\u9846\u300C\u65B0\u589E Webhook\u300D\u79FB\u9664\u3002\u5B83\u4EE5\u524D\u6703\u88AB\u642C\u9032\u9802\u6B04\uFF1B
               \u6536\u9032\u300C\u7CFB\u7D71 \u203A \u64F4\u5145\u300D\u7684\u6536\u5408\u5340\u584A\u5F8C\u9801\u9996\u4E0D\u518D\u88AB\u4F75\u6389\uFF0C\u5169\u9846\u540C\u4E00\u500B handler
               \u7684\u6309\u9215\u5C31\u758A\u5728\u540C\u4E00\u584A\u88E1\u2014\u2014\u7559\u7AEF\u9EDE\u5361\u6A19\u982D\u90A3\u4E00\u9846\u3002 -->
        </div>

        <div class="admin-wh-grid">
          <div class="admin-wh-main">
            <!-- 4-KPI stats strip -->
            <div class="admin-wh-stats" data-wh-stats></div>

            <!-- Endpoints list -->
            <div class="admin-ui-card admin-wh-endpoints-card">
              <div class="admin-ui-section-head admin-wh-section-head">
                <span class="admin-ui-monolabel">${ServerI18n.t("webhooksEndpointCountLabel",{n:"<span data-wh-count>0</span>"})}</span>
                <span class="admin-ui-spacer" aria-hidden="true"></span>
                <button type="button" class="admin-ui-action is-primary admin-wh-add-btn" data-wh-action="show-add">${ServerI18n.t("webhooksAddEndpointBtn")}</button>
              </div>

              <!-- Inline add form (shown when "+ \u65B0\u589E endpoint" pressed) -->
              <form id="wh-register-form" class="admin-wh-add-form" hidden autocomplete="off">
                <div class="admin-wh-form-grid">
                  <label class="admin-wh-form-field">
                    <span class="admin-ui-monolabel">URL</span>
                    <input id="wh-url" type="url" required placeholder="https://example.com/hook" class="admin-ui-input" />
                  </label>
                  <label class="admin-wh-form-field">
                    <span class="admin-ui-monolabel">${ServerI18n.t("mlFormat")}</span>
                    <select id="wh-format" class="admin-ui-select">
                      <option value="json">JSON</option>
                      <option value="discord">Discord</option>
                      <option value="slack">Slack</option>
                    </select>
                  </label>
                  <label class="admin-wh-form-field">
                    <span class="admin-ui-monolabel">${ServerI18n.t("whSecretLabel")}</span>
                    <input id="wh-secret" type="text" placeholder="optional" class="admin-ui-input" />
                  </label>
                </div>
                <fieldset class="admin-wh-form-events">
                  <legend class="admin-ui-monolabel">${ServerI18n.t("mlEvents")}</legend>
                  <div data-wh-register-events></div>
                </fieldset>
                <div class="admin-wh-form-actions">
                  <button type="submit" class="admin-ui-action is-primary admin-wh-form-action">${ServerI18n.t("webhooksRegisterBtn")}</button>
                  <button type="button" class="admin-ui-action admin-wh-form-action" data-wh-action="try">${ServerI18n.t("webhooksTryBtn")}</button>
                  <button type="button" class="admin-ui-action admin-wh-form-action" data-wh-action="hide-add">${ServerI18n.t("cancel")}</button>
                </div>
                <p class="admin-wh-try-result" data-wh-try-result role="status" hidden></p>
              </form>

              <div id="wh-list" class="admin-ui-list-stack admin-wh-list">
                ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):ServerI18n.t("webhooksLoadingFallback")}
              </div>
            </div>

            <!-- Delivery log table -->
            <div class="admin-ui-card admin-wh-log-card">
              <div class="admin-ui-section-head admin-wh-section-head">
                <span class="admin-ui-monolabel">${window.AdminUtils.withNote(ServerI18n.t("webhooksDeliveryLogLabel"),ServerI18n.t("webhooksLogLiveLabel"))}</span>
                <span class="admin-ui-spacer" aria-hidden="true"></span>
                <span class="admin-ui-chip-group admin-wh-log-filters" data-wh-log-filters>
                  <button type="button" class="admin-ui-chip admin-wh-log-filter is-active" data-wh-log-filter="all">${ServerI18n.t("webhooksFilterAll")}</button>
                  <button type="button" class="admin-ui-chip admin-wh-log-filter" data-wh-log-filter="failed">${ServerI18n.t("webhooksFilterFailed")}</button>
                  <button type="button" class="admin-ui-chip admin-wh-log-filter" data-wh-log-filter="2xx">2xx</button>
                  <button type="button" class="admin-ui-chip admin-wh-log-filter" data-wh-log-filter="5xx">5xx</button>
                </span>
              </div>
              <div class="admin-wh-log-scroll" tabindex="0">
                <div class="admin-wh-log-row admin-wh-log-row--head">
                  <span>${ServerI18n.t("uiColTime")}</span><span>${ServerI18n.t("uiColCode")}</span><span>${ServerI18n.t("uiColDuration")}</span>
                  <span>${ServerI18n.t("uiColEndpoint")}</span><span>${ServerI18n.t("uiColEvent")}</span><span>${ServerI18n.t("uiColRetry")}</span>
                </div>
                <div id="wh-log-list" class="admin-ui-list-stack is-tight admin-wh-log-list">
                  ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):ServerI18n.t("webhooksLoadingFallback")}
                </div>
              </div>
            </div>
          </div>

          <aside class="admin-wh-detail" data-wh-detail hidden>
            <!-- populated by _renderDetail() -->
          </aside>
        </div>
        </div>
      </details>
    `),w())}function w(){let l=document.getElementById(o);if(!l)return;let p=document.getElementById("wh-register-form");p&&p.addEventListener("submit",async i=>{i.preventDefault();let r=document.getElementById("wh-url").value.trim();if(!r)return;let v=Array.from(p.querySelectorAll('input[name="wh-event"]:checked')).map(K=>K.value);if(v.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let D=document.getElementById("wh-format").value,A=document.getElementById("wh-secret").value.trim(),N={url:r,events:v,format:D};A&&(N.secret=A);try{let K=await csrfFetch("/admin/webhooks/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(N)}),Q=await K.json();K.ok&&Q.hook_id?(showToast(ServerI18n.t("webhookRegistered")),p.reset(),P(),p.hidden=!0,await g()):showToast(Q.error||ServerI18n.t("registrationFailed"),!1)}catch(K){console.error("Webhook register error:",K),showToast(ServerI18n.t("registrationFailed"),!1)}});async function e(i){let r=l.querySelector("[data-wh-try-result]"),v=document.getElementById("wh-url").value.trim(),D=Array.from(p.querySelectorAll('input[name="wh-event"]:checked')).map(K=>K.value);if(!v){document.getElementById("wh-url").focus();return}if(D.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let A={url:v,events:D,format:document.getElementById("wh-format").value},N=document.getElementById("wh-secret").value.trim();N&&(A.secret=N),i.disabled=!0,r.hidden=!1,r.dataset.state="pending",r.textContent=ServerI18n.t("webhooksTrySending");try{let K=await csrfFetch("/admin/webhooks/try",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(A)}),Q=await K.json().catch(()=>({}));if(K.ok&&Q.ok)r.dataset.state="ok",r.textContent=ServerI18n.t("webhooksTryOk",{status:Q.status});else{r.dataset.state="fail";let se=Q.error==="Validation failed"?ServerI18n.t("webhooksTryInvalid"):Q.error||"";r.textContent=ServerI18n.t("webhooksTryFail",{reason:se})}}catch(K){r.dataset.state="fail",r.textContent=ServerI18n.t("webhooksTryFail",{reason:String(K&&K.message||K)})}finally{i.disabled=!1}}l.addEventListener("click",i=>{if(i.target.closest("[data-wh-action='show-add']")){p&&(p.hidden=!1);return}if(i.target.closest("[data-wh-action='hide-add']")){p&&(p.hidden=!0);return}let D=i.target.closest("[data-wh-action='try']");if(D){e(D);return}let A=i.target.closest("[data-wh-log-filter]");if(A){E.deliveryFilter=A.dataset.whLogFilter,l.querySelectorAll("[data-wh-log-filter]").forEach(S=>{S.classList.toggle("is-active",S.dataset.whLogFilter===E.deliveryFilter)}),u();return}let N=i.target.closest("[data-wh-action='test']");if(N){i.stopPropagation(),t(N.dataset.whHookId);return}let K=i.target.closest("[data-wh-action='settings']");if(K){i.stopPropagation(),s(K.dataset.whHookId);return}if(i.target.closest("[data-wh-action='close-detail']")){E.selectedHookId=null,a(),m();return}let se=i.target.closest("[data-wh-action='detail-ping']");if(se){t(se.dataset.whHookId);return}let z=i.target.closest("[data-wh-action='detail-toggle']");if(z){n(z.dataset.whHookId,z.dataset.whNextEnabled==="1");return}let q=i.target.closest("[data-wh-action='detail-delete']");if(q){d(q.dataset.whHookId);return}let h=i.target.closest("[data-wh-hook-row]");if(h&&!i.target.closest("button")){s(h.dataset.whHookId);return}}),E.stopPoll||(E.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(o)},intervalMs:b,tick:g}))}async function g(){await C(),await Promise.all([R(),I()]),L(),m(),u(),a()}async function R(){try{let p=await(await csrfFetch("/admin/webhooks/list")).json();E.hooks=Array.isArray(p.webhooks)?p.webhooks:[]}catch{E.hooks=[]}}async function I(){try{let l=await fetch("/admin/webhooks/deliveries?limit=50",{credentials:"same-origin"});if(!l.ok)return;let p=await l.json();E.deliveries=Array.isArray(p.deliveries)?p.deliveries:[],E.stats=p.stats||null}catch{}}async function C(){if(!E.eventCatalogLoaded)try{let l=await fetch("/admin/webhooks/events",{credentials:"same-origin"});if(l.ok){let p=await l.json(),e=Array.isArray(p.events)?p.events:[];e.length&&(E.eventCatalog=e)}}catch{}finally{E.eventCatalogLoaded=!0,P()}}function $(l){let p=l&&l.slug?String(l.slug):"";if(l&&l.labelKey){let D=ServerI18n.t(l.labelKey);return{slug:p,label:D?window.AdminUtils.withNote(D,p):p,title:D}}let e=l&&l.zh?String(l.zh):"",i=l&&l.en?String(l.en):"",r=window.ServerI18n&&ServerI18n.currentLang||"zh",v=(l&&l[r]?String(l[r]):"")||i||e;return{slug:p,label:v?window.AdminUtils.withNote(v,p):p,title:v}}function P(){let l=document.querySelector("[data-wh-register-events]");l&&(l.innerHTML=E.eventCatalog.map(function(p){let e=$(p);if(!e.slug)return"";let i=e.slug==="on_danmu"?" checked":"";return'<label title="'+c(e.title)+'"><input type="checkbox" name="wh-event" value="'+c(e.slug)+'"'+i+" /> "+c(e.label)+"</label>"}).join(""))}function L(){let l=document.querySelector("[data-wh-stats]");if(!l)return;let p=E.stats||{endpoints_enabled:0,endpoints_total:0,deliveries_24h:0,failed_pending_retry:0,dropped_24h:0};l.innerHTML=`
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatEnabledLabel")}</div>
        <div class="v">${p.endpoints_enabled} / ${p.endpoints_total}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDeliveries24hLabel")}</div>
        <div class="v" style="color: var(--color-ink-success)">${p.deliveries_24h.toLocaleString?p.deliveries_24h.toLocaleString():p.deliveries_24h}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatFailedLabel")}</div>
        <div class="v" style="color:${p.failed_pending_retry>0?"var(--hud-amber)":"var(--color-text-secondary)"}">${p.failed_pending_retry}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDroppedLabel",{n:k()})}</div>
        <div class="v" style="color:${p.dropped_24h>0?"var(--hud-crimson)":"var(--color-text-secondary)"}">${p.dropped_24h}</div>
      </div>`}function k(){return E.hooks.length&&E.hooks[0].retry_count||3}function m(){let l=document.getElementById("wh-list"),p=document.querySelector("[data-wh-count]");if(l){if(p&&(p.textContent=String(E.hooks.length)),E.hooks.length===0){l.innerHTML="";let e=window.AdminEmpty.renderCustom({icon:"\u21CC",title:ServerI18n.t("webhooksEmptyTitle"),desc:ServerI18n.t("webhooksEmptyDesc"),actionLabel:ServerI18n.t("webhooksEmptyActionLabel"),action:()=>{let i=document.getElementById("wh-register-form");i&&(i.hidden=!1),document.getElementById("wh-url")?.focus()}});e.dataset.emptyKind="webhooks",l.appendChild(e);return}l.innerHTML=E.hooks.map(y).join("")}}function y(l){let p=c(l.id||""),e=Number(l.success_count)||0,i=Number(l.fail_count)||0,r=e+i,v=r>0?Math.round(e/r*1e3)/10:100,D=l.enabled!==!1,A=Number(l.last_status)||null,N=D?A&&A>=400||l.last_error?"degraded":"active":"paused",K=N==="active"?"var(--hud-lime)":N==="degraded"?"var(--hud-amber)":"var(--color-text-secondary)",Q=N==="active"?"ACTIVE":N==="degraded"?"DEGRADED":"PAUSED",se=E.selectedHookId===l.id?" is-selected":"",z=j(N),q=(l.events||[]).map(function(S){return'<span class="admin-ui-pill admin-wh-evt-chip">'+c(S)+"</span>"}).join(""),h=l.last_error?'<div class="admin-wh-card-warn">\u26A0 '+c(T(l.last_error,90))+"</div>":"";return`
      <article class="admin-wh-card${se}" data-wh-hook-row data-wh-hook-id="${p}">
        <div class="admin-wh-card-head">
          <span class="dot" style="background:${K};box-shadow:${D?"0 0 6px "+K:"none"}"></span>
          <span class="name">${c(x(l.url))}</span>
          <span class="admin-ui-pill admin-wh-status-pill ${z}">${Q}</span>
          <span class="last">${c(ServerI18n.t("webhooksLastDelivery",{when:B(l.last_delivery_at)}))}</span>
        </div>
        <div class="admin-wh-card-url">${c(l.url)}</div>
        <div class="admin-wh-card-events">${q}</div>
        ${h}
        <div class="admin-wh-card-foot">
          <div class="admin-wh-card-rate">
            <span class="lbl">${ServerI18n.t("whSuccessRate")}</span>
            <div class="bar"><div class="fill" style="width:${v}%;background:${K}"></div></div>
            <span class="pct" style="color:${K}">${v}%</span>
          </div>
          <span class="admin-wh-card-counters" role="img"
                title="${ServerI18n.t("webhooksCardCountersTitle",{ok:e,fail:i})}"
                aria-label="${ServerI18n.t("webhooksCardCountersTitle",{ok:e,fail:i})}">
            <span class="counter ok" aria-hidden="true">\u2713 ${e.toLocaleString()}</span>
            <span class="counter ${i>0?"fail":"fail-zero"}" aria-hidden="true">\u2717 ${i}</span>
          </span>
          <button type="button" class="admin-ui-action admin-wh-card-btn" data-wh-action="test" data-wh-hook-id="${p}">${ServerI18n.t("webhooksCardTestBtn")}</button>
          <button type="button" class="admin-ui-action is-primary admin-wh-card-btn" data-wh-action="settings" data-wh-hook-id="${p}">${ServerI18n.t("webhooksCardSettingsBtn")}</button>
        </div>
      </article>`}function u(){let l=document.getElementById("wh-log-list");if(!l)return;let p=E.deliveries.filter(function(e){return E.deliveryFilter==="all"?!0:E.deliveryFilter==="failed"?!e.ok:E.deliveryFilter==="2xx"?e.code&&e.code>=200&&e.code<300:E.deliveryFilter==="5xx"?e.code&&e.code>=500:!0});if(p.length===0){l.innerHTML=`<div class="admin-wh-empty">${ServerI18n.t("webhooksLogEmpty")}</div>`;return}l.innerHTML=p.map(function(e){let i=e.ts?new Date(e.ts).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014",r=e.code?String(e.code):"\u2014",v=e.ok?"var(--hud-lime)":"var(--hud-crimson)",D=e.duration_ms?e.duration_ms>=1e3?(e.duration_ms/1e3).toFixed(1)+"s":e.duration_ms+"ms":"\u2014",A=e.ok?"var(--color-text-strong)":"var(--hud-amber)",N=c(x(e.hook_url||"")),K=(e.retries||0)===0?"\u2014":"\xD7"+e.retries,Q=(e.retries||0)>0?"var(--hud-amber)":"var(--color-text-muted)";return`
        <div class="admin-wh-log-row${e.dropped?" is-dropped":""}">
          <span class="time">${c(i)}</span>
          <span class="code" style="color:${v};border-color:${v}55;background:${v}15;">${r}</span>
          <span class="dur" style="color:${A}">${c(D)}</span>
          <span class="ep">${N}</span>
          <span class="evt">${c(e.event||"")}</span>
          <span class="retry" style="color:${Q}">${K}</span>
        </div>`}).join("")}function s(l){E.selectedHookId=l,m(),a()}function a(){let l=document.querySelector("[data-wh-detail]");if(!l)return;let p=E.hooks.find(function(N){return N.id===E.selectedHookId});if(!p){l.hidden=!0,l.innerHTML="";return}l.hidden=!1;let e=p.enabled!==!1,i=Number(p.last_status)||null,r=e?i&&i>=400||p.last_error?"var(--hud-amber)":"var(--hud-lime)":"var(--color-text-secondary)",v=new Set(p.events||[]),D=E.eventCatalog.map(function(N){let K=$(N),Q=v.has(K.slug);return'<label class="admin-ui-chip admin-wh-detail-evt '+(Q?"is-active is-on":"")+'" title="'+c(K.title)+'"><span aria-hidden="true">'+(Q?"\u2713":"\u25CB")+"</span><span>"+c(K.label)+"</span></label>"}).join(""),A={event:p.events&&p.events[0]||"on_danmu",ts:Math.floor(Date.now()/1e3),hook_id:p.id,data:{text:ServerI18n.t("webhooksSamplePayloadText"),color:"#ffffff",size:50}};l.innerHTML='<div class="admin-wh-detail-head"><span class="dot" style="background:'+r+";box-shadow:0 0 6px "+r+'"></span><span class="name">'+c(x(p.url))+'</span><span class="admin-ui-spacer" aria-hidden="true"></span><button type="button" class="admin-ui-action admin-wh-detail-close" data-wh-action="close-detail" aria-label="'+ServerI18n.t("webhooksCloseAriaLabel")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("webhooksEventSubscriptionsLabel")+'</div><div class="admin-wh-detail-events">'+D+'</div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whRetryPolicy")+'</div><div class="admin-wh-detail-policy"><div><span class="k">'+ServerI18n.t("whMaxRetries")+'</span><span class="v">'+(p.retry_count!=null?p.retry_count:3)+'</span></div><div><span class="k">'+ServerI18n.t("whBackoff")+'</span><span class="v">'+f(p.retry_count!=null?p.retry_count:3)+'</span></div><div><span class="k">'+ServerI18n.t("whTimeout")+'</span><span class="v">'+ServerI18n.t("whTimeoutValue",{n:10})+'</span></div><div><span class="k">'+ServerI18n.t("whHmacSign")+'</span><span class="v" style="color: var(--color-ink-success)">'+(p.secret?"SHA-256, X-Webhook-Signature":ServerI18n.t("webhooksSecretNotSet"))+'</span></div></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whPayloadSample")+'</div><pre class="admin-wh-detail-payload">'+c(JSON.stringify(A,null,2))+'</pre><div class="admin-wh-detail-actions"><button type="button" class="admin-ui-action is-primary admin-wh-detail-action" data-wh-action="detail-ping" data-wh-hook-id="'+c(p.id)+'">'+ServerI18n.t("webhooksDetailPingBtn")+'</button><button type="button" class="admin-ui-action is-warn admin-wh-detail-action" data-wh-action="detail-toggle" data-wh-hook-id="'+c(p.id)+'" data-wh-next-enabled="'+(e?"0":"1")+'">'+(e?ServerI18n.t("webhooksDetailPauseBtn"):ServerI18n.t("webhooksDetailEnableBtn"))+'</button><button type="button" class="admin-ui-action is-danger admin-wh-detail-action" data-wh-action="detail-delete" data-wh-hook-id="'+c(p.id)+'">'+ServerI18n.t("webhooksDetailDeleteBtn")+"</button></div>"}async function t(l){if(l)try{let p=await csrfFetch("/admin/webhooks/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:l})}),e=await p.json();p.ok?showToast(ServerI18n.t("testPayloadSent")):showToast(e.error||ServerI18n.t("testFailed"),!1),setTimeout(g,1500)}catch(p){console.error("Webhook test error:",p),showToast(ServerI18n.t("testFailed"),!1)}}async function n(l,p){if(l)try{let e=await csrfFetch("/admin/webhooks/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:l,enabled:p})}),i=await e.json();if(!e.ok){showToast(i.error||ServerI18n.t("webhooksToggleFailed"),!1);return}let r=E.hooks.find(function(v){return v.id===l});r&&(r.enabled=i.enabled),showToast(i.enabled?ServerI18n.t("webhooksEnabledToast"):ServerI18n.t("webhooksPausedToast")),L(),m(),a()}catch(e){console.error("Webhook toggle error:",e),showToast(ServerI18n.t("webhooksToggleFailed"),!1)}}async function d(l){if(!(!l||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("webhooksDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteWebhook"),severity:"danger",body:ServerI18n.t("deleteWebhookConfirm"),confirmLabel:ServerI18n.t("webhooksConfirmDeleteLabel")})))try{let e=await csrfFetch("/admin/webhooks/unregister",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:l})}),i=await e.json();e.ok?(showToast(ServerI18n.t("webhookDeleted")),E.selectedHookId===l&&(E.selectedHookId=null),g()):showToast(i.error||ServerI18n.t("deleteFailed"),!1)}catch(e){console.error("Webhook delete error:",e),showToast(ServerI18n.t("deleteFailed"),!1)}}document.addEventListener("admin-route-mount",({detail:l})=>{l.route==="system"&&l.leaf==="integrations"&&_()})})()});var Wt=Se(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let f="sec-sounds",o=null,b=[],M=[];async function T(){try{let m=await window.csrfFetch("/admin/sounds/list",{method:"GET"});if(!m.ok)throw new Error(await m.text());let y=await m.json();b=y.sounds||[],M=y.rules||[],window.AdminTabs?.setTabCount?.("assets","sounds",b.length||"")}catch(m){console.error("Failed to fetch sounds:",m),window.showToast(ServerI18n.t("loadSoundsFailed"),!1),b=[],M=[]}}async function B(m,y){let u=new FormData;u.append("file",m),u.append("name",y);let s=await window.csrfFetch("/admin/sounds/upload",{method:"POST",body:u}),a=await s.json();if(!s.ok)throw new Error(a.error||"Upload failed");return a}async function x(m){let y=await window.csrfFetch("/admin/sounds/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:m})}),u=await y.json();if(!y.ok)throw new Error(u.error||"Delete failed");return u}async function j(m){let y=await window.csrfFetch("/admin/sounds/rules/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m)}),u=await y.json();if(!y.ok)throw new Error(u.error||"Failed to add rule");return u}async function E(m){let y=await window.csrfFetch("/admin/sounds/rules/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:m})}),u=await y.json();if(!y.ok)throw new Error(u.error||"Failed to delete rule");return u}function _(){let m=document.getElementById("soundsList");if(m){if(b.length===0){m.innerHTML="";var y=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundsUploaded"),desc:ServerI18n.t("soundsEmptyDesc")});y.dataset.emptyKind="sounds",y.style.gridColumn="1 / -1",m.appendChild(y);return}m.innerHTML=b.map(function(s){var a=c(s.name),t=Math.round((s.volume!=null?s.volume:1)*100);return'<div class="admin-sounds-tile" data-sound-name="'+c(s.name)+'"><div class="name" title="'+a+'">'+a+'</div><div class="admin-sounds-tile-volume" style="display:flex;align-items:center;gap:6px;margin-top:6px"><span class="admin-ui-monolabel" style="font-size:11px">'+ServerI18n.t("mlVolume")+'</span><input type="range" class="sound-volume-slider" data-name="'+c(s.name)+'" min="0" max="100" step="1" value="'+t+'" style="flex:1;min-width:80px;max-width:120px;accent-color:var(--color-primary)" /><span class="admin-ui-monolabel sound-volume-label" data-name="'+c(s.name)+'" style="min-width:32px;text-align:right">'+t+'%</span></div><div class="actions" style="margin-top:6px"><button type="button" class="admin-ui-chip is-active sound-play-btn" data-name="'+c(s.name)+'">'+c(ServerI18n.t("previewBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sound-delete-btn" data-name="'+c(s.name)+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}).join(""),m.querySelectorAll(".sound-play-btn").forEach(function(s){s.addEventListener("click",function(){var a=s.dataset.name,t=b.find(function(n){return n.name===a});t&&(o&&(o.pause(),o=null),o=new Audio(t.url),o.volume=.5,o.play().catch(function(n){console.warn("Audio preview failed:",n)}))})}),m.querySelectorAll(".sound-delete-btn").forEach(function(s){s.addEventListener("click",async function(){var a=s.dataset.name;if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("soundsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSound"),severity:"danger",bodyText:ServerI18n.t("deleteSoundConfirm").replace("{name}",a),confirmLabel:ServerI18n.t("soundsDeleteConfirm")}))try{await x(a),window.showToast(ServerI18n.t("soundDeleted").replace("{name}",a),!0),await T(),_(),g()}catch(n){window.showToast(n.message,!1)}})});var u={};m.querySelectorAll(".sound-volume-slider").forEach(function(s){var a=s.dataset.name,t=m.querySelector('.sound-volume-label[data-name="'+CSS.escape(a)+'"]');s.addEventListener("input",function(){t&&(t.textContent=s.value+"%"),clearTimeout(u[a]),u[a]=setTimeout(function(){w(a,Number(s.value)/100)},300)}),s.addEventListener("change",function(){clearTimeout(u[a]),w(a,Number(s.value)/100)})})}}async function w(m,y){try{var u=await window.csrfFetch("/admin/sounds/"+encodeURIComponent(m)+"/volume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({volume:y})}),s=await u.json();if(!u.ok){window.showToast(s.error||"Volume update failed",!1);return}var a=b.find(function(t){return t.name===m});a&&(a.volume=y),window.showToast(ServerI18n.t("soundsToastVolumeSaved",{pct:Math.round(y*100)}),!0)}catch(t){console.warn("[admin-sounds] volume save failed:",t),window.showToast("Network error",!1)}}function g(){let m=document.getElementById("ruleSoundName");if(!m)return;let y=m.value;if(m.innerHTML="",b.length===0){let u=document.createElement("option");u.value="",u.textContent=ServerI18n.t("noSoundsAvailable"),u.disabled=!0,m.appendChild(u);return}b.forEach(u=>{let s=document.createElement("option");s.value=u.name,s.textContent=u.name,m.appendChild(s)}),y&&[...m.options].some(u=>u.value===y)&&(m.value=y)}function R(){let m=document.getElementById("rulesList");if(m){if(M.length===0){m.innerHTML="";var y=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundRules"),desc:ServerI18n.t("soundsRulesEmptyDesc")});y.dataset.emptyKind="sound-rules",m.appendChild(y);return}m.innerHTML=M.map(function(u){var s=u.trigger_type==="all"?ServerI18n.t("triggerAllMessages"):u.trigger_type==="keyword"?ServerI18n.t("triggerKeywordPrefix").replace("{value}",u.trigger_value):ServerI18n.t("triggerEffectPrefix").replace("{value}",u.trigger_value),a=Math.round((u.volume!=null?u.volume:1)*100),t=ServerI18n.t("soundDetailLine").replace("{sound}",u.sound_name).replace("{vol}",a).replace("{cd}",u.cooldown!=null?u.cooldown:0);return'<div class="admin-sounds-rule" data-rule-id="'+c(String(u.id))+'"><div class="admin-sounds-rule-body"><div class="admin-sounds-rule-trigger">'+c(s)+'</div><div class="admin-sounds-rule-detail">'+c(t)+'</div></div><button type="button" class="admin-ui-chip is-danger sound-rule-del-btn" data-rule-id="'+c(String(u.id))+'">'+window.AdminUtils.closeIcon+"</button></div>"}).join(""),m.querySelectorAll(".sound-rule-del-btn").forEach(function(u){u.addEventListener("click",async function(){try{await E(u.dataset.ruleId),window.showToast(ServerI18n.t("soundRuleDeleted"),!0),await T(),R()}catch(s){window.showToast(s.message,!1)}})})}}function I(){let m=document.getElementById("soundUploadBtn");m&&m.addEventListener("click",async()=>{let y=document.getElementById("soundFileInput"),u=document.getElementById("soundNameInput"),s=y.files[0];if(!s){window.showToast(ServerI18n.t("selectAudioFile"),!1);return}let a=u.value.trim();if(!a){window.showToast(ServerI18n.t("enterSoundName"),!1);return}m.disabled=!0,m.textContent=ServerI18n.t("uploadingStatus");try{await B(s,a),window.showToast(ServerI18n.t("soundUploaded").replace("{name}",a),!0),y.value="",u.value="",await T(),_(),g()}catch(t){window.showToast(t.message,!1)}finally{m.disabled=!1,m.textContent=ServerI18n.t("soundsUploadIdle")}})}function C(){let m=document.getElementById("addRuleBtn");m&&m.addEventListener("click",async()=>{let y=document.getElementById("ruleTriggerType").value,u=document.getElementById("ruleTriggerValue").value.trim(),s=document.getElementById("ruleSoundName").value,a=document.getElementById("ruleVolume"),t=document.getElementById("ruleCooldown");if(y!=="all"&&!u){window.showToast(ServerI18n.t("enterTriggerValue"),!1);return}if(!s){window.showToast(ServerI18n.t("selectSound"),!1);return}let n=parseInt(a.value,10)/100,d=parseInt(t.value,10)||0,l={trigger_type:y,trigger_value:y==="all"?"":u,sound_name:s,volume:Math.max(0,Math.min(1,n)),cooldown:Math.max(0,d)};m.disabled=!0;try{await j(l),window.showToast(ServerI18n.t("soundRuleAdded"),!0),document.getElementById("ruleTriggerValue").value="",await T(),R()}catch(p){window.showToast(p.message,!1)}finally{m.disabled=!1}})}function $(){let m=document.getElementById("ruleTriggerType"),y=document.getElementById("ruleTriggerValue");if(!m||!y)return;function u(){m.value==="all"?(y.disabled=!0,y.placeholder=ServerI18n.t("triggerValueAllPlaceholder"),y.value=""):m.value==="keyword"?(y.disabled=!1,y.placeholder=ServerI18n.t("triggerValueKeywordPlaceholder")):m.value==="effect"&&(y.disabled=!1,y.placeholder=ServerI18n.t("triggerValueEffectPlaceholder"))}m.addEventListener("change",u),u()}function P(){let m=document.getElementById("ruleVolume"),y=document.getElementById("ruleVolumeLabel");!m||!y||m.addEventListener("input",()=>{y.textContent=m.value+"%"})}function L(){return`
      <div id="${f}" class="admin-sounds-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("soundsPageTitle")}</h2>
          <p class="admin-ui-page-note">
            ${ServerI18n.t("soundsPageNote")}
          </p>
        </div>

        <!-- v4 P1-3 dual-column layout (2026-05-19 retrofit) \u2014 sounds
             library left, trigger rules right. Matches admin-p1.jsx
             AdminSoundsPage spec. Falls back to single column at <960px. -->
        <div class="admin-sounds-layout">
          <!-- LEFT: Sound library (upload + list) -->
          <div class="admin-ui-card admin-sounds-col">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
              <span class="admin-ui-monolabel">${ServerI18n.t("sndSecLibrary")}</span>
            </div>
            <div id="soundsList" class="admin-sounds-grid"></div>

            <!-- Upload form (collapsed into library card per v4 spec) -->
            <div class="admin-sounds-upload-foot">
              <div class="admin-ui-monolabel" style="margin-bottom:8px">${ServerI18n.t("soundsUploadLabel")}</div>
              <div class="admin-sounds-form">
                <label class="admin-webhooks-field">
                  <span class="admin-ui-monolabel">${ServerI18n.t("soundsFileHint")}</span>
                  <input type="file" id="soundFileInput" accept=".mp3,.ogg,.wav,audio/mpeg,audio/ogg,audio/wav" class="admin-ui-input" />
                </label>
                <label class="admin-webhooks-field">
                  <span class="admin-ui-monolabel">${ServerI18n.t("mlName")}</span>
                  <input type="text" id="soundNameInput" placeholder="${c(ServerI18n.t("soundNamePlaceholder"))}" maxlength="100" class="admin-ui-input" />
                </label>
                <div class="admin-sounds-form-full" style="display:flex;justify-content:flex-end">
                  <button id="soundUploadBtn" type="button" class="admin-ui-action is-primary admin-sound-action">${ServerI18n.t("soundsUploadIdle")}</button>
                </div>
              </div>
            </div>
          </div>

          <!-- RIGHT: Trigger rules (form + list) -->
          <div class="admin-ui-card admin-sounds-col">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
              <span class="admin-ui-monolabel">${ServerI18n.t("mlTriggerRulesEventSound")}</span>
            </div>
            <div id="rulesList" class="admin-sounds-rules"></div>

            <!-- New rule form (collapsed into rules card per v4 spec) -->
            <div class="admin-sounds-rule-foot">
              <div class="admin-ui-monolabel" style="margin-bottom:8px">${ServerI18n.t("soundsAddRuleLabel")}</div>
              <div class="admin-sounds-form">
                <label class="admin-webhooks-field">
                  <span class="admin-ui-monolabel">${ServerI18n.t("mlTriggerType")}</span>
                  <select id="ruleTriggerType" class="admin-ui-select">
                    <option value="keyword">${c(ServerI18n.t("triggerTypeKeyword"))}</option>
                    <option value="effect">${c(ServerI18n.t("triggerTypeEffect"))}</option>
                    <option value="all">${c(ServerI18n.t("triggerTypeAll"))}</option>
                  </select>
                </label>
                <label class="admin-webhooks-field">
                  <span class="admin-ui-monolabel">${ServerI18n.t("mlTriggerValue")}</span>
                  <input type="text" id="ruleTriggerValue" placeholder="${c(ServerI18n.t("triggerValueKeywordPlaceholder"))}" class="admin-ui-input" />
                </label>
                <label class="admin-webhooks-field admin-sounds-form-full">
                  <span class="admin-ui-monolabel">${ServerI18n.t("mlSound")}</span>
                  <select id="ruleSoundName" class="admin-ui-select">
                    <option value="" disabled>${c(ServerI18n.t("soundLoading"))}</option>
                  </select>
                </label>
                <label class="admin-webhooks-field">
                  <span class="admin-ui-monolabel">${ServerI18n.t("mlVolume")} <span id="ruleVolumeLabel">80%</span></span>
                  <input type="range" id="ruleVolume" min="0" max="100" value="80" class="admin-ui-input" />
                </label>
                <label class="admin-webhooks-field">
                  <span class="admin-ui-monolabel">${ServerI18n.t("mlCooldownMs")}</span>
                  <input type="number" id="ruleCooldown" min="0" step="100" value="1000" class="admin-ui-input" />
                </label>
                <div class="admin-sounds-form-full" style="display:flex;justify-content:flex-end">
                  <button id="addRuleBtn" type="button" class="admin-ui-action is-primary admin-sound-action">${ServerI18n.t("soundsAddRuleBtn")}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `}async function k(){let m=document.getElementById("assets-grid");if(!(!m||document.getElementById(f))){if(m.insertAdjacentHTML("beforeend",L()),window.AdminSkeletons){let y=document.getElementById("soundsList");y&&(y.innerHTML="",y.appendChild(window.AdminSkeletons.listRows({rows:3})));let u=document.getElementById("rulesList");u&&(u.innerHTML="",u.appendChild(window.AdminSkeletons.listRows({rows:3})))}await T(),_(),g(),R(),I(),C(),$(),P()}}document.addEventListener("admin-route-mount",({detail:m})=>{m.route==="assets"&&k()})})()});var Gt=Se(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let f=/^[a-zA-Z0-9_]{1,32}$/,o=".png,.gif,.webp",b="sec-emojis",M=[];function T(){return`
      <div id="${b}" class="admin-emojis-page admin-em-v4 hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("emojisPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("emojisPageNote")}</p>
        </div>

        <!-- Upload zone (dashed dropzone) -->
        <div class="admin-em-v4__upzone" data-em-dropzone>
          <div class="admin-em-v4__upicon">\u2191</div>
          <div class="admin-em-v4__upcopy">
            <div class="admin-em-v4__uptitle">${ServerI18n.t("emojisUpTitle")}</div>
            <div class="admin-em-v4__upsub">${ServerI18n.t("emojisUpSub")}</div>
            <div class="admin-em-v4__upform">
              <input id="emojiNameInput" type="text" placeholder=":name:" maxlength="32" pattern="[a-zA-Z0-9_]+" autocomplete="off" />
              <input id="emojiFileInput" type="file" accept="${o}" />
              <button id="emojiUploadBtn" type="button">${ServerI18n.t("emojisUploadBtn")}</button>
            </div>
          </div>
        </div>

        <!-- Quota + search toolbar -->
        <div class="admin-em-v4__toolbar">
          <span class="admin-em-v4__quota-label" data-em-quota-label>${ServerI18n.t("emojisQuotaUsed",{n:0,max:100})}</span>
          <div class="admin-em-v4__quota-bar"><div class="admin-em-v4__quota-fill" data-em-quota-fill style="width:0%"></div></div>
          <span class="admin-em-v4__spacer"></span>
          <input id="emojiSearchInput" type="search" placeholder="${ServerI18n.t("emojisSearchPlaceholder")}" class="admin-em-v4__search" />
          <span class="admin-em-v4__count" id="emojiCount">0</span>
        </div>

        <!-- 8-col emoji grid (initial state: skeleton, swapped by renderGrid) -->
        <div id="emojiGrid" class="admin-em-v4__grid"></div>

        <p class="admin-em-v4__footnote">${ServerI18n.t("emojisFootNote")}</p>

        <!-- Audience preview row -->
        <div class="admin-em-v4__preview" data-em-preview>
          <!-- \u8A2D\u8A08\u7A3F 14\uFF1A\u4E2D\u6587\u5DF2\u7D93\u662F\u6A19\u7C64\uFF0C\u65C1\u908A\u518D\u64FA\u4E00\u884C\u5927\u5BEB\u82F1\u6587\u662F\u540C\u4E00\u4EF6\u4E8B\u8AAA\u5169\u6B21 -->
          <div class="admin-em-v4__preview-label">${ServerI18n.t("emojisPreviewLabel")}</div>
          <div class="admin-em-v4__preview-body" data-em-preview-body>
            <span class="admin-em-v4__preview-empty">${ServerI18n.t("emojisPreviewEmpty")}</span>
          </div>
        </div>
      </div>
    `}function B(L){let k=":"+L.name+":",m=Number(L.used)||0,y=m>0?ServerI18n.t("emojisUsedCount",{n:m}):ServerI18n.t("emojisNeverUsed");return'<div class="admin-em-v4__tile" data-em-name="'+E(L.name)+'"><div class="admin-em-v4__tile-thumb"><img src="'+E(L.url)+'" alt="'+E(k)+'" loading="lazy" /></div><div class="admin-em-v4__tile-name">'+c(k)+'</div><div class="admin-em-v4__tile-meta">'+c(y)+'</div><span class="admin-em-v4__tile-dot" aria-label="'+ServerI18n.t("enabled")+'"></span><div class="admin-em-v4__tile-actions"><button type="button" class="emoji-copy-btn" data-label="'+E(k)+'" title="'+E(ServerI18n.t("copyToClipboard"))+'">'+ServerI18n.t("emojisCopyBtn")+'</button><button type="button" class="emoji-delete-btn" data-name="'+E(L.name)+'" title="'+E(ServerI18n.t("deleteEmoji"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function x(L){let k=document.querySelector("[data-em-quota-label]"),m=document.querySelector("[data-em-quota-fill]");if(!k||!m)return;let y=L.length,u=100;k.textContent=ServerI18n.t("emojisQuotaUsed",{n:y,max:u}),m.style.width=Math.min(100,y/u*100)+"%"}function j(L){let k=document.querySelector("[data-em-preview-body]");if(!k)return;if(!L||L.length===0){k.innerHTML='<span class="admin-em-v4__preview-empty">'+ServerI18n.t("emojisPreviewEmpty")+"</span>";return}let y=L.slice(0,3).map(u=>`<span class="admin-em-v4__preview-pair"><code>:${c(u.name)}:</code> \u2192 <img src="${E(u.url)}" alt=":${E(u.name)}:" /></span>`);k.innerHTML=ServerI18n.t("emojisPreviewTyping",{pairs:window.AdminUtils.joinList(y)})}function E(L){return c(L)}function _(L){var k=document.getElementById("emojiGrid"),m=document.getElementById("emojiCount");k&&(!L||L.length===0?(window.AdminEmpty?(k.innerHTML="",k.appendChild(window.AdminEmpty.renderCustom({icon:"\u229E",title:ServerI18n.t("emojisEmptyTitle"),desc:ServerI18n.t("emojisEmptyDesc"),actionLabel:ServerI18n.t("emojisEmptyAction"),action:function(){var y=document.getElementById("emojiFileInput");y&&y.click()}}))):k.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("noEmojisUploaded"))+"</div>",m&&(m.textContent="0")):(k.innerHTML=L.map(B).join(""),m&&(m.textContent=String(L.length))),x(M),j(M))}function w(){var L=document.getElementById("emojiGrid");if(L)if(window.AdminSkeletons){L.innerHTML="";for(var k=0;k<8;k++){var m=document.createElement("div");m.className="admin-em-v4__tile admin-em-v4__tile--skel";var y=document.createElement("div");y.className="admin-em-v4__tile-thumb";var u=document.createElement("div");u.className="admin-skel",u.style.width="100%",u.style.height="100%",y.appendChild(u),m.appendChild(y);var s=document.createElement("div");s.className="admin-skel admin-skel-bar",s.style.width="60%",s.style.height="8px",s.style.margin="6px auto",m.appendChild(s),L.appendChild(m)}}else L.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadingEmojis"))+"</div>"}async function g(){try{var L=await fetch("/admin/emojis/list",{method:"GET",credentials:"same-origin"});if(!L.ok)throw new Error("HTTP "+L.status);var k=await L.json();M=k.emojis||[],window.AdminTabs?.setTabCount?.("assets","emojis",M.length||""),R()}catch(y){console.error("[admin-emojis] fetch failed:",y);var m=document.getElementById("emojiGrid");m&&(m.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadEmojiFailed"))+"</div>")}}function R(){var L=document.getElementById("emojiSearchInput"),k=(L&&L.value||"").trim().toLowerCase(),m=k?M.filter(function(y){return(y.name||"").toLowerCase().includes(k)}):M;_(m)}async function I(){var L=document.getElementById("emojiNameInput"),k=document.getElementById("emojiFileInput"),m=document.getElementById("emojiUploadBtn");if(!(!L||!k||!m)){var y=L.value.trim(),u=k.files&&k.files[0];if(!y){showToast(ServerI18n.t("emojiNameRequired"),!1),L.focus();return}if(!f.test(y)){showToast(ServerI18n.t("emojiNameInvalid"),!1),L.focus();return}if(!u){showToast(ServerI18n.t("emojiFileRequired"),!1);return}var s=u.name.split(".").pop().toLowerCase();if(!["png","gif","webp"].includes(s)){showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}m.disabled=!0,m.textContent=ServerI18n.t("uploadingStatus");try{var a=new FormData;a.append("name",y),a.append("emojifile",u);var t=await csrfFetch("/admin/emojis/upload",{method:"POST",body:a}),n=await t.json();t.ok?(showToast(n.message||ServerI18n.t("emojiUploadFallback")),L.value="",k.value="",await g()):showToast(n.error||ServerI18n.t("uploadFailed"),!1)}catch(d){console.error("[admin-emojis] upload error:",d),showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{m.disabled=!1,m.textContent=ServerI18n.t("emojisUploadBtnIdle")}}}async function C(L){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("emojisDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteEmoji"),severity:"danger",bodyText:ServerI18n.t("deleteEmojiConfirm").replace("{name}",L),confirmLabel:ServerI18n.t("emojisDeleteConfirm")}))try{var m=await csrfFetch("/admin/emojis/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:L})}),y=await m.json();m.ok?(showToast(y.message||ServerI18n.t("emojiDeleteFallback")),await g()):showToast(y.error||ServerI18n.t("deleteFailed"),!1)}catch(u){console.error("[admin-emojis] delete error:",u),showToast(ServerI18n.t("deleteNetworkError"),!1)}}function $(L){return window.AdminUtils.copyText(L,ServerI18n.t("copiedLabel").replace("{label}",L))}function P(){var L=document.getElementById("assets-grid");if(!(!L||document.getElementById(b))){L.insertAdjacentHTML("beforeend",T());var k=document.getElementById("emojiUploadBtn");k&&k.addEventListener("click",I);var m=document.getElementById("emojiNameInput");m&&m.addEventListener("keydown",function(t){t.key==="Enter"&&(t.preventDefault(),I())});var y=document.getElementById("emojiSearchInput");y&&y.addEventListener("input",R);var u=document.getElementById("emojiGrid");u&&u.addEventListener("click",function(t){var n=t.target.closest(".emoji-copy-btn");if(n){$(n.dataset.label);return}var d=t.target.closest(".emoji-delete-btn");d&&C(d.dataset.name)});var s=document.querySelector("[data-em-dropzone]"),a=document.getElementById("emojiFileInput");s&&a&&(["dragenter","dragover"].forEach(function(t){s.addEventListener(t,function(n){n.preventDefault(),s.classList.add("is-dragover")})}),["dragleave","drop"].forEach(function(t){s.addEventListener(t,function(n){n.preventDefault(),s.classList.remove("is-dragover")})}),s.addEventListener("drop",function(t){var n=t.dataTransfer&&t.dataTransfer.files&&t.dataTransfer.files[0];if(n){var d=new DataTransfer;d.items.add(n),a.files=d.files;var l=document.getElementById("emojiNameInput");if(l&&!l.value){var p=n.name.replace(/\.[a-z0-9]+$/i,"").replace(/[^a-zA-Z0-9_]/g,"_");l.value=p.slice(0,32),l.focus()}s.classList.add("is-dropping"),setTimeout(function(){s.classList.remove("is-dropping")},1200)}})),w(),g()}}document.addEventListener("admin-route-mount",({detail:L})=>{L.route==="assets"&&P()})})()});var zt=Se(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml,f="sec-stickers",o=["png","gif","webp"],b=".gif,.png,.webp",M="__all__",T=[],B=[],x=M;function j(y){return c(y)}function E(){var y=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,u=y?`
          <div class="admin-ui-monolabel" style="margin-bottom:10px">${ServerI18n.t("stickersAddLabel")}</div>
          <div class="admin-stickers-upload">
            <label class="admin-stickers-field">
              <span class="admin-ui-monolabel">${ServerI18n.t("stickersFileHint")}</span>
              <input
                type="file"
                id="stickerFileInput"
                accept="${b}"
                class="admin-ui-input"
              />
            </label>
            <button id="stickerUploadBtn" type="button" class="admin-ui-action is-primary admin-sticker-action">${ServerI18n.t("stickersUploadBtn")}</button>
          </div>`:"";return`
      <div id="${f}" class="admin-stickers-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("stickersPageTitle")}</h2>
          <p class="admin-ui-page-note">
            ${ServerI18n.t("stickersPageNote")}
          </p>
        </div>

        <div class="admin-stickers-layout">
          <!-- Left sidebar: pack list -->
          <aside class="admin-ui-card admin-stickers-sidebar">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
              <span class="admin-ui-monolabel">${ServerI18n.t("mlPacks")}</span>
              <button
                id="stickerPackAddBtn"
                type="button"
                class="admin-ui-action is-primary admin-sticker-pack-add"
                style="margin-left:auto"
                title="${ServerI18n.t("stickersNewPackTitle")}"
              >${ServerI18n.t("stickersNewBtn")}</button>
            </div>
            <div id="stickerPackList" class="admin-stickers-pack-list"></div>
          </aside>

          <!-- Main: upload + grid -->
          <div class="admin-stickers-main">
            ${y?`<div class="admin-ui-card">${u}</div>`:""}

            <div class="admin-ui-card">
              <div class="admin-stickers-toolbar">
                <span class="admin-ui-monolabel">${ServerI18n.t("mlSearch")}</span>
                <input
                  id="stickerSearchInput"
                  type="search"
                  placeholder="${ServerI18n.t("stickersSearchPlaceholder")}"
                  class="admin-ui-input"
                  style="flex:1;max-width:280px"
                />
                <span class="admin-ui-monolabel" style="margin-left:auto" id="stickerCount">\u2014</span>
              </div>
            </div>

            <div class="admin-ui-card">
              <div id="stickerGrid" class="admin-stickers-grid">
                ${window.AdminSkeletons?window.AdminSkeletons.html("statsTiles",{cols:4}):c(ServerI18n.t("loadingStickers"))}
              </div>
            </div>
          </div>
        </div>
      </div>
    `}function _(y){return y===M?T.length:T.filter(function(u){return u.pack_id===y}).length}function w(){var y=document.getElementById("stickerPackList");if(y){var u='<button type="button" class="admin-stickers-pack'+(x===M?" is-active":"")+'" data-pack="'+M+'"><span class="admin-ui-dot is-success"></span><span class="admin-stickers-pack-name">'+ServerI18n.t("stickersAllPacks")+'</span><span class="admin-stickers-pack-count">'+_(M)+"</span></button>";B.forEach(function(s){var a=s.enabled?"is-success":"is-muted",t="admin-stickers-pack"+(s.id===x?" is-active":""),n=s.id==="default",d=n?"":'<div class="admin-stickers-pack-actions" style="display:flex;gap:4px;flex-wrap:wrap;padding-left:14px"><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="rename" data-pack-id="'+j(s.id)+'" title="'+ServerI18n.t("stickersRenameTitle")+'">\u270E</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="up" data-pack-id="'+j(s.id)+'" title="'+ServerI18n.t("stickersMoveUp")+'">\u2191</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="down" data-pack-id="'+j(s.id)+'" title="'+ServerI18n.t("stickersMoveDown")+'">\u2193</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="toggle" data-pack-id="'+j(s.id)+'" title="'+(s.enabled?ServerI18n.t("stickersDisable"):ServerI18n.t("stickersEnable"))+'">'+ServerI18n.t(s.enabled?"uiOn":"uiOff")+'</button><button type="button" class="admin-ui-chip is-danger admin-sticker-pack-action" data-pack-action="delete" data-pack-id="'+j(s.id)+'" title="'+ServerI18n.t("stickersDeletePackTitle")+'">'+window.AdminUtils.closeIcon+"</button></div>";u+='<div class="'+t+'" data-pack="'+j(s.id)+'" style="display:flex;flex-direction:column;gap:4px"><button type="button" class="admin-stickers-pack-row" data-pack-action="select" data-pack-id="'+j(s.id)+'" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:inherit;text-align:left;padding:0;cursor:pointer;width:100%"><span class="admin-ui-dot '+a+'"></span><span class="admin-stickers-pack-name" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+c(s.name)+'</span><span class="admin-stickers-pack-count">'+_(s.id)+"</span></button>"+d+"</div>"}),y.innerHTML=u}}function g(y){var u=":"+y.name+":";return'<div class="admin-stickers-tile"><img src="'+j(y.url)+'" alt="'+j(u)+'" width="56" height="56" loading="lazy" /><span class="label" title="'+j(u)+'">'+c(u)+"</span>"+(B.length>1?"<label>"+c(ServerI18n.t("stickerMovePack"))+'<select class="admin-ui-input" data-move-sticker="'+j(y.name)+'">'+B.map(s=>'<option value="'+j(s.id)+'"'+(s.id===y.pack_id?" selected":"")+">"+c(s.name)+"</option>").join("")+"</select></label>":"")+'<div class="actions"><button type="button" class="admin-ui-chip sticker-copy-btn" data-label="'+j(u)+'" title="'+j(ServerI18n.t("copyToClipboard"))+'">'+c(ServerI18n.t("copyBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sticker-delete-btn" data-name="'+j(y.name)+'" title="'+j(ServerI18n.t("deleteSticker"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function R(){var y=document.getElementById("stickerGrid"),u=document.getElementById("stickerCount");if(y){var s=document.getElementById("stickerSearchInput"),a=(s&&s.value||"").trim().toLowerCase(),t=T.filter(function(d){return!(x!==M&&d.pack_id!==x||a&&!(d.name||"").toLowerCase().includes(a))});if(t.length===0){y.innerHTML="";var n=window.AdminEmpty.renderCustom({icon:"\u25A6",title:ServerI18n.t("noStickersUploaded"),desc:ServerI18n.t("stickersEmptyDesc")});n.dataset.emptyKind="stickers",n.style.gridColumn="1 / -1",y.appendChild(n),u&&(u.textContent=ServerI18n.t("stickersItemCount",{n:0}));return}y.innerHTML=t.map(g).join(""),u&&(u.textContent=ServerI18n.t("stickersItemCount",{n:t.length}))}}async function I(){var y=document.getElementById("stickerGrid");if(y)try{var[u,s]=await Promise.all([fetch("/stickers",{method:"GET",credentials:"same-origin"}),window.csrfFetch("/admin/stickers/packs",{method:"GET"})]);if(!u.ok)throw new Error("HTTP "+u.status);T=(await u.json()).stickers||[],B=s.ok?(await s.json()).packs||[]:[],x!==M&&!B.some(function(a){return a.id===x})&&(x=M),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("assets","stickers",B.length?ServerI18n.t("tabCountPacks",{n:B.length}):""),w(),R()}catch(a){console.error("[admin-stickers] fetch failed:",a),y.innerHTML='<div class="admin-stickers-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadStickersFailed"))+"</div>"}}async function C(y,u){if(y==="select"){x=u,w(),R();return}if(y==="rename"){var s=B.find(function(A){return A.id===u}),a=prompt(ServerI18n.t("stickersPackNamePrompt"),s?s.name:"");if(!a)return;try{var t=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(u)+"/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a})}),n=await t.json();t.ok?(window.showToast(ServerI18n.t("stickersToastRenamed")),await I()):window.showToast(n.error||ServerI18n.t("stickersToastRenameFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(y==="toggle"){try{var d=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(u)+"/toggle",{method:"POST"});d.ok&&await I()}catch{}return}if(y==="delete"){if(!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeletePackTitle"),subtitle:ServerI18n.t("cfmSubDeletePack"),severity:"danger",body:ServerI18n.t("stickersDeletePackBody"),confirmLabel:ServerI18n.t("stickersDeletePackTitle")}))return;try{var l=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(u),{method:"DELETE"}),p=await l.json();l.ok?(window.showToast(ServerI18n.t("stickersToastPackDeleted")),x===u&&(x=M),await I()):window.showToast(p.error||ServerI18n.t("stickersToastDeleteFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(y==="up"||y==="down"){var e=B.slice().sort(function(A,N){return(A.order||0)-(N.order||0)}),i=e.findIndex(function(A){return A.id===u});if(i<0)return;var r=y==="up"?i-1:i+1;if(r<0||r>=e.length)return;var v=e[i],D=e[r];try{await Promise.all([window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(v.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:D.order||0})}),window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(D.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:v.order||0})})]),await I()}catch{}}}async function $(){var y=prompt(ServerI18n.t("stickersNewPackPrompt"));if(y)try{var u=await window.csrfFetch("/admin/stickers/packs/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:y})}),s=await u.json();u.ok?(window.showToast(ServerI18n.t("stickersToastPackCreated")),x=s.pack&&s.pack.id?s.pack.id:x,await I()):window.showToast(s.error||ServerI18n.t("stickersToastCreateFailed"),!1)}catch{window.showToast("Network error",!1)}}async function P(){var y=document.getElementById("stickerFileInput"),u=document.getElementById("stickerUploadBtn");if(!(!y||!u)){var s=y.files&&y.files[0];if(!s){window.showToast(ServerI18n.t("stickerFileRequired"),!1);return}var a=s.name.split(".").pop().toLowerCase();if(o.indexOf(a)===-1){window.showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}u.disabled=!0;var t=u.textContent;u.textContent=ServerI18n.t("uploadingStatus");try{var n=new FormData;n.append("file",s),x&&x!==M&&n.append("pack_id",x);var d=await window.csrfFetch("/admin/upload_sticker",{method:"POST",body:n}),l=await d.json();d.ok?(window.showToast(l.message||ServerI18n.t("stickerUploadFallback")),y.value="",await I()):window.showToast(l.error||ServerI18n.t("uploadFailed"),!1)}catch(p){console.error("[admin-stickers] upload error:",p),window.showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{u.disabled=!1,u.textContent=t}}}async function L(y){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSticker"),severity:"danger",bodyText:ServerI18n.t("deleteStickerConfirm").replace("{name}",y),confirmLabel:ServerI18n.t("stickersDeleteConfirm")}))try{var s=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(y),{method:"DELETE"}),a=await s.json();s.ok?(window.showToast(a.message||ServerI18n.t("stickerDeleteFallback")),await I()):window.showToast(a.error||ServerI18n.t("deleteFailed"),!1)}catch(t){console.error("[admin-stickers] delete error:",t),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function k(y){return window.AdminUtils.copyText(y,ServerI18n.t("copiedLabel").replace("{label}",y))}function m(){var y=document.getElementById("assets-grid");if(!(!y||document.getElementById(f))){y.insertAdjacentHTML("beforeend",E());var u=document.getElementById("stickerUploadBtn");u&&u.addEventListener("click",P);var s=document.getElementById("stickerPackAddBtn");s&&s.addEventListener("click",$);var a=document.getElementById("stickerSearchInput");a&&a.addEventListener("input",R);var t=document.getElementById("stickerPackList");t&&t.addEventListener("click",function(d){var l=d.target.closest("[data-pack-action]");if(!l){var p=d.target.closest("[data-pack]");p&&C("select",p.dataset.pack);return}var e=l.dataset.packAction,i=l.dataset.packId;e==="select"&&!i&&(i=l.closest("[data-pack]")&&l.closest("[data-pack]").dataset.pack),C(e,i)});var n=document.getElementById("stickerGrid");n&&(n.addEventListener("change",async d=>{let l=d.target.closest("[data-move-sticker]");if(!l||l.disabled)return;l.disabled=!0;let p=l.dataset.moveSticker;try{let e=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(p)+"/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack_id:l.value})});if(!e.ok)throw new Error((await e.json()).error||ServerI18n.t("updateFailed"));window.showToast(ServerI18n.t("stickerPackMoved")),await I()}catch(e){l.value=T.find(i=>i.name===p)?.pack_id||"default",window.showToast(e.message||ServerI18n.t("updateFailed"),!1)}finally{l.disabled=!1}}),n.addEventListener("click",function(d){var l=d.target.closest(".sticker-copy-btn");if(l){k(l.dataset.label);return}var p=d.target.closest(".sticker-delete-btn");p&&L(p.dataset.name)})),I()}}document.addEventListener("admin-route-mount",({detail:y})=>{y.route==="assets"&&m()})})()});var Vt=Se(()=>{(function(){"use strict";let c="sec-extensions-overview",f=window.AdminUtils.escapeHtml,o=15e3,b=[{id:"slido",nameKey:"extSlidoName",version:"\u2014",descKey:"extSlidoDesc",sourceMatch:"slido",install:{steps:[{kind:"download",labelKey:"extSlidoStepDownload"},{kind:"config",labelKey:"extSlidoStepConfig",showOrigin:!0}]},hasLiveStatus:!0},{id:"obs",nameKey:"extObsName",descKey:"extObsDesc",sourceMatch:"obs",install:{steps:[{kind:"download",labelKey:"extObsStepDownload",href:"/static/extensions/danmu_obs_hotkeys.py"},{kind:"text",labelKey:"extObsStepAdd"},{kind:"config",labelKey:"extObsStepConfig",showOrigin:!0},{kind:"text",labelKey:"extObsStepHotkeys"}]}},{id:"discord",nameKey:"extDiscordName",descKey:"extDiscordDesc",sourceMatch:"discord",install:{steps:[{kind:"download",labelKey:"extDiscordStepDownload",href:"/static/extensions/danmu_discord_bridge.py"},{kind:"text",labelKey:"extDiscordStepBot"},{kind:"command",labelKey:"extDiscordStepRun",command:M},{kind:"text",labelKey:"extDiscordStepApprove"}]}},{id:"link",nameKey:"extLinkName",descKey:"extLinkDesc",hasLinkBuilder:!0}];function M(n){return`pip install "discord.py>=2.3"
DISCORD_BOT_TOKEN=\u2026 DANMU_FIRE_TOKEN=\u2026 python danmu_discord_bridge.py --server `+n+" --channel CHANNEL_ID"}let T={fireToken:null,plainToken:null,sources:[],sourcesTimer:0,slidoStatus:null,joinUrl:null},B=["rate_limited","screen_full","no_overlay","rejected","captcha_required","token_invalid","feed_unrecognized","tracking_full","server_unreachable"];function x(n){let d=n&&!n.stale?n.report:null;if(!d&&n&&n.token_rejected)return{tone:"is-error",text:ServerI18n.t("extSlidoErr_token_invalid")};if(!d)return{tone:"",text:ServerI18n.t("extSlidoStatusNone")};if(d.state==="error"){let l=B.includes(d.error)?d.error:"rejected";return{tone:"is-error",text:ServerI18n.t("extSlidoErr_"+l)}}return{tone:"is-live",text:ServerI18n.t("extSlidoStatusWatching",{sent:d.sent||0,queued:d.queued||0,held:d.held||0,blocked:d.blocked||0,skipped:d.late_skipped||0})}}function j(){return`
      <div id="${c}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${w()}
          ${b.map(g).join("")}
        </div>
      </div>`}function E(n){let d=f(ServerI18n.t(n.labelKey));if(n.kind==="download"&&n.href)return`<li><a class="admin-ext-step-link" href="${f(n.href)}" download>${d}</a></li>`;if(n.kind==="download")return`<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${d}</a></li>`;if(n.kind==="command")return`<li>${d}<pre class="admin-ext-step-code admin-ext-step-cmd">${f(n.command(window.location.origin))}</pre></li>`;let l=n.showOrigin?` <code class="admin-ext-step-code">${f(window.location.origin)}</code>`:"";return`<li>${d}${l}</li>`}function _(){return`
        <div class="admin-ext-install admin-ext-link" data-ext-link>
          <div class="admin-ext-link-fields">
            <label class="admin-ext-link-field">
              <span>${f(ServerI18n.t("extLinkNick"))}</span>
              <input type="text" class="admin-ui-input" data-ext-link-nick maxlength="12"
                autocomplete="off" spellcheck="false" />
            </label>
            <label class="admin-ext-link-field">
              <input type="checkbox" class="admin-ui-checkbox" data-ext-link-use-color />
              <span>${f(ServerI18n.t("extLinkColor"))}</span>
              <input type="color" class="admin-ext-link-color" data-ext-link-color value="#ffd700"
                aria-label="${f(ServerI18n.t("extLinkColor"))}" disabled />
            </label>
          </div>
          <code class="admin-ext-step-code" data-ext-link-url></code>
          <p class="admin-ext-link-warn" data-ext-link-warn hidden></p>
          <div class="admin-ext-token-row">
            <button type="button" class="admin-ui-action admin-ext-token-action" data-ext-link-copy>${f(ServerI18n.t("extLinkCopy"))}</button>
          </div>
        </div>`}function w(){return`
      <article class="admin-ext-card is-ready admin-ext-token-card" data-ext="firetoken">
        <div class="admin-ext-head">
          <div class="admin-ext-title">
            <div class="name">Fire Token</div>
          </div>
          <a href="#/system/firetoken" class="admin-ext-token-deeplink">${ServerI18n.t("extTokenDeepLink")}</a>
        </div>
        <p class="admin-ext-desc">${f(ServerI18n.t("extTokenCardDesc"))}</p>
        <div class="admin-ext-token" data-ext-token>
          <div class="admin-ext-token-row">
            <code class="admin-ext-token-code" data-fire-token-display>${ServerI18n.t("firetokenTokenUnsetPlaceholder")}</code>
            <button type="button" class="admin-ui-action admin-ext-token-action" data-fire-token-action="copy" disabled>${ServerI18n.t("extTokenCopyBtn")}</button>
            <button type="button" class="admin-ui-action admin-ext-token-action" data-fire-token-action="regen">${ServerI18n.t("firetokenGenerateBtn")}</button>
            <button type="button" class="admin-ui-action is-danger admin-ext-token-action" data-fire-token-action="revoke" disabled>${ServerI18n.t("firetokenRevokeBtn")}</button>
          </div>
        </div>
      </article>`}function g(n){let d=n.install?`<div class="admin-ext-install">
          <ol class="admin-ext-install-steps">
            ${n.install.steps.map(E).join("")}
          </ol>
        </div>`:"",l=n.sourceMatch?'<span class="admin-ext-status-dot is-cold" data-ext-dot></span>':"";return`
      <article class="admin-ext-card is-ready" data-ext="${n.id}">
        <div class="admin-ext-head">
          ${l}
          <div class="admin-ext-title">
            <div class="name">${f(ServerI18n.t(n.nameKey))}</div>
            ${n.version?`<span class="meta" data-ext-version>${f(n.version)}</span>`:""}
          </div>
        </div>
        <p class="admin-ext-desc">${f(ServerI18n.t(n.descKey))}</p>
        ${n.hasLiveStatus?`<p class="admin-ext-live-status" data-slido-status role="status" aria-live="polite">${f(ServerI18n.t("extSlidoStatusNone"))}</p>`:""}
        ${d}
        ${n.hasLinkBuilder?_():""}
      </article>`}function R(n,d,l){let p=new URL(n||window.location.origin+"/"),e=String(d||"").trim().slice(0,12);e&&p.searchParams.set("nick",e);let i=String(l||"").replace(/^#/,"");return/^[0-9a-fA-F]{6}$/.test(i)&&p.searchParams.set("color",i.toLowerCase()),p.toString()}function I(){let n=document.querySelector("[data-ext-link]");if(!n)return;let d=n.querySelector("[data-ext-link-use-color]"),l=n.querySelector("[data-ext-link-color]");l.disabled=!d.checked;let p=T.joinUrl,e=R(p&&p.url,n.querySelector("[data-ext-link-nick]").value,d.checked?l.value:"");n.querySelector("[data-ext-link-url]").textContent=e;let i=n.querySelector("[data-ext-link-warn]"),r=p&&p.source==="unavailable";i.hidden=!r,r&&(i.textContent=p.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:p.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}async function C(){try{let n=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!n.ok)return;let d=await n.json();T.joinUrl={url:d.url,source:d.source,blocked_host:d.blocked_host}}catch{}I()}async function $(){try{let n=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!n.ok)return;T.fireToken=await n.json(),u()}catch{}}async function P(){try{let n=await fetch("/admin/integrations/sources/recent",{credentials:"same-origin"});if(!n.ok)return;let d=await n.json();T.sources=Array.isArray(d.sources)?d.sources:[],s()}catch{}}async function L(){try{let n=await fetch("/admin/integrations/slido/status",{credentials:"same-origin"});if(!n.ok)return;T.slidoStatus=await n.json(),a()}catch{}}function k(){P(),L()}async function m(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let d=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!d.ok)throw new Error("HTTP "+d.status);let l=await d.json();T.fireToken={enabled:l.enabled,prefix:l.prefix,has_token:!0,rotated_at:l.rotated_at},T.plainToken=l.token,u(),window.AdminUtils.copyText(l.token,ServerI18n.t("extToastTokenGenerated"))}catch(d){console.warn("[ext] regen failed:",d),window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function y(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let d=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!d.ok)throw new Error("HTTP "+d.status);T.fireToken=await d.json(),T.plainToken=null,u(),window.showToast&&window.showToast(ServerI18n.t("extToastTokenRevoked"),!0)}catch(d){console.warn("[ext] revoke failed:",d),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function u(){let n=document.querySelector("[data-fire-token-display]"),d=document.querySelector('[data-fire-token-action="copy"]'),l=document.querySelector('[data-fire-token-action="regen"]'),p=document.querySelector('[data-fire-token-action="revoke"]');if(!n)return;let e=T.fireToken;T.plainToken?(n.textContent=T.plainToken,n.classList.add("is-plain")):e&&e.has_token?(n.textContent=ServerI18n.t("extTokenPrefixHint",{prefix:e.prefix||""}),n.classList.remove("is-plain")):(n.textContent=ServerI18n.t("extTokenNotSetHint"),n.classList.remove("is-plain")),d&&(d.disabled=!T.plainToken),l&&(l.textContent=e&&e.has_token?ServerI18n.t("extTokenRegenerateLabel"):ServerI18n.t("firetokenGenerateBtn")),p&&(p.disabled=!(e&&e.has_token))}function s(){let n=new Set(T.sources.map(d=>d.source));document.querySelectorAll(".admin-ext-card").forEach(d=>{let l=b.find(i=>i.id===d.dataset.ext);if(!l)return;let p=d.querySelector("[data-ext-dot]");if(!p)return;let e=l.sourceMatch&&n.has(l.sourceMatch);p.classList.toggle("is-live",!!e),p.classList.toggle("is-cold",!e)})}function a(){let n=document.querySelector("[data-slido-status]");if(!n)return;let d=x(T.slidoStatus);n.textContent!==d.text&&(n.textContent=d.text),n.classList.toggle("is-live",d.tone==="is-live"),n.classList.toggle("is-error",d.tone==="is-error");let l=T.slidoStatus&&T.slidoStatus.extension,p=n.closest(".admin-ext-card"),e=p&&p.querySelector("[data-ext-download-step]"),i=p&&p.querySelector("[data-ext-download]"),r=p&&p.querySelector("[data-ext-version]");l&&l.download_url&&l.version?(i&&i.getAttribute("href")!==l.download_url&&i.setAttribute("href",l.download_url),e&&e.hidden&&(e.hidden=!1),r&&r.textContent!=="v"+l.version&&(r.textContent="v"+l.version)):e&&!e.hidden&&(e.hidden=!0)}function t(){let n=document.getElementById("settings-grid");if(!n||document.getElementById(c))return;n.insertAdjacentHTML("beforeend",j());let d=document.getElementById(c);d&&d.addEventListener("click",p=>{let e=p.target.closest("[data-fire-token-action]");if(!e)return;let i=e.dataset.fireTokenAction;i==="regen"?m():i==="revoke"?y():i==="copy"&&T.plainToken&&window.AdminUtils.copyText(T.plainToken,ServerI18n.t("firetokenToastCopied"))});let l=d&&d.querySelector("[data-ext-link]");l&&(l.addEventListener("input",I),l.addEventListener("change",I),l.querySelector("[data-ext-link-copy]").addEventListener("click",()=>{let p=l.querySelector("[data-ext-link-url]").textContent;window.AdminUtils.copyText(p,ServerI18n.t("extLinkCopied"))}),I(),C()),$(),T.stopPoll||(T.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(c)},intervalMs:o,tick:k}))}window.AdminExtensions={slidoStatusView:x,buildViewerLink:R},document.addEventListener("admin-route-mount",({detail:n})=>{n.route==="system"&&n.leaf==="integrations"&&t()})})()});var Jt=Se(()=>{(function(){"use strict";let c="sec-firetoken-overview",f=window.AdminUtils.escapeHtml,o=15e3,b={token:null,plainToken:null,usage24h:[],ceilingPerMin:0,ips:[],audit:[],pollTimer:0};function M(){return`
      <div id="${c}" class="admin-ft-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("firetokenPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("firetokenPageNote",{link:'<a href="#/system/api-tokens">API Tokens</a>'})}</p>
        </div>

        <div class="admin-ft-grid">
          <!-- Main column -->
          <div class="admin-ft-main">
            <!-- Token card -->
            <section class="admin-ft-token-card" id="adminFtTokenCard">
              <div class="admin-ft-token-head">
                <span class="admin-ft-token-icon">\u26BF</span>
                <div class="admin-ft-token-title">
                  <div class="name">${window.AdminUtils.withNote("Fire Token",ServerI18n.t("firetokenSharedSecretLabel"))}</div>
                  <div class="meta">${ServerI18n.t("firetokenCardMeta")}<span data-ft-ceiling></span></div>
                </div>
                <span class="admin-ft-status" data-ft-status>${ServerI18n.t("firetokenStatusLoading")}</span>
              </div>

              <div class="admin-ft-token-display">
                <code class="admin-ft-token-code" data-ft-token-display>${ServerI18n.t("firetokenTokenUnsetPlaceholder")}</code>
                <button type="button" class="admin-ui-action admin-ft-action" data-ft-action="copy" disabled>${ServerI18n.t("firetokenCopyBtn")}</button>
                <button type="button" class="admin-ui-action is-warn admin-ft-action" data-ft-action="regen">${ServerI18n.t("firetokenRegenBtn")}</button>
                <button type="button" class="admin-ui-action is-danger admin-ft-action" data-ft-action="revoke" disabled>${ServerI18n.t("firetokenRevokeBtn")}</button>
              </div>

              <div class="admin-ft-token-stats">
                <div class="kv"><span class="k">${ServerI18n.t("firetokenStatCreated")}</span><span class="v" data-ft-stat="created">\u2014</span></div>
                <div class="kv"><span class="k">${ServerI18n.t("firetokenStatRotated")}</span><span class="v" data-ft-stat="rotated">\u2014</span></div>
                <div class="kv"><span class="k">${ServerI18n.t("firetokenStatHits")}</span><span class="v is-good" data-ft-stat="hits">\u2014</span></div>
                <div class="kv"><span class="k">${ServerI18n.t("firetokenStatPeak")}</span><span class="v is-cyan" data-ft-stat="peak">\u2014</span></div>
              </div>
            </section>

            <!-- 24h hourly chart -->
            <section class="admin-ft-card">
              <div class="admin-ft-card-head">
                <span class="admin-ft-meta" data-ft-peak-meta>${ServerI18n.t("firetokenPeakPlaceholder")}</span>
              </div>
              <div class="admin-ft-chart" id="adminFtChart24h">
                <div class="admin-ft-chart-empty">${ServerI18n.t("firetokenChartLoading")}</div>
              </div>
            </section>

            <!-- Audit log -->
            <section class="admin-ft-card">
              <div class="admin-ft-card-head">
                <span class="admin-ft-meta">${ServerI18n.t("firetokenAuditMeta")}</span>
              </div>
              <div class="admin-ft-audit" id="adminFtAudit">
                <div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>
              </div>
            </section>

            <!-- curl example -->
            <section class="admin-ft-card admin-ft-curl-card">
              <div class="admin-ft-card-head">
                <span class="admin-ft-meta">${ServerI18n.t("firetokenCurlMeta")}</span>
              </div>
              <pre class="admin-ft-curl" id="adminFtCurl"></pre>
            </section>
          </div>

          <!-- Right rail -->
          <aside class="admin-ft-rail">
            <section class="admin-ft-card">
              <div class="admin-ft-card-head">
                <span class="admin-ft-meta" data-ft-ip-count>\u2014</span>
              </div>
              <div class="admin-ft-ip-list" id="adminFtIps">
                <div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>
              </div>
            </section>

            <section class="admin-ft-card admin-ft-rotation-card">
              <div class="admin-ft-card-head">
              </div>
              <div class="admin-ft-rotation-body">
                <ul>
                  <li>${ServerI18n.t("firetokenRotationTip1")}</li>
                  <li>${ServerI18n.t("firetokenRotationTip2")}</li>
                  <li>${ServerI18n.t("firetokenRotationTip3")}</li>
                </ul>
              </div>
            </section>
          </aside>
        </div>
      </div>
    `}async function T(){await Promise.all([B(),x(),j()])}async function B(){try{let k=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!k.ok)return;b.token=await k.json(),R()}catch{}}async function x(){try{let k=await fetch("/admin/integrations/fire-token/usage",{credentials:"same-origin"});if(!k.ok)return;let m=await k.json();b.usage24h=Array.isArray(m.usage_24h)?m.usage_24h:[],b.ceilingPerMin=Number(m.ceiling_per_min)||0;let y=document.querySelector("[data-ft-ceiling]");y&&(y.textContent=b.ceilingPerMin>0?ServerI18n.t("uiListSep")+ServerI18n.t("firetokenCeilingPerMin",{n:b.ceilingPerMin}):""),b.ips=Array.isArray(m.ips)?m.ips:[],C(),$(),I()}catch{}}async function j(){try{let k=await fetch("/admin/integrations/fire-token/audit?limit=20",{credentials:"same-origin"});if(!k.ok)return;let m=await k.json();b.audit=Array.isArray(m.events)?m.events:[],P()}catch{}}async function E(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let m=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!m.ok)throw new Error("HTTP "+m.status);let y=await m.json();b.token={enabled:y.enabled,prefix:y.prefix,has_token:!0,rotated_at:y.rotated_at,created_at:y.created_at||y.rotated_at},b.plainToken=y.token,R(),window.AdminUtils.copyText(y.token,ServerI18n.t("firetokenToastGenerated")),j()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function _(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let m=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!m.ok)throw new Error("HTTP "+m.status);b.token=await m.json(),b.plainToken=null,R(),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevoked"),!0),j()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function w(k){if(!k)return"\u2014";let m=Date.now()/1e3-k;return m<60?ServerI18n.t("firetokenJustNow"):m<3600?ServerI18n.t("firetokenMinutesAgo",{n:Math.floor(m/60)}):m<86400?ServerI18n.t("firetokenHoursAgo",{n:Math.floor(m/3600)}):ServerI18n.t("firetokenDaysAgo",{n:Math.floor(m/86400)})}function g(k){if(!k)return"\u2014";try{return new Date(k*1e3).toISOString().replace("T"," ").slice(0,16)}catch{return"\u2014"}}function R(){let k=b.token,m=document.querySelector("[data-ft-token-display]"),y=document.querySelector("[data-ft-status]"),u=document.querySelector('[data-ft-action="copy"]'),s=document.querySelector('[data-ft-action="regen"]'),a=document.querySelector('[data-ft-action="revoke"]'),t=document.querySelector('[data-ft-stat="created"]'),n=document.querySelector('[data-ft-stat="rotated"]'),d=document.getElementById("adminFtCurl");if(m&&(b.plainToken?(m.textContent=b.plainToken,m.classList.add("is-plain")):k&&k.has_token?(m.textContent=(k.prefix||"")+" \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",m.classList.remove("is-plain")):(m.textContent=ServerI18n.t("firetokenNotSetHint"),m.classList.remove("is-plain")),y&&(k&&k.enabled&&k.has_token?(y.textContent=ServerI18n.t("firetokenStatusHealthy"),y.className="admin-ft-status is-good"):k&&k.has_token?(y.textContent=ServerI18n.t("firetokenStatusDisabled"),y.className="admin-ft-status is-warn"):(y.textContent=ServerI18n.t("firetokenStatusUnset"),y.className="admin-ft-status is-muted")),u&&(u.disabled=!b.plainToken),a&&(a.disabled=!(k&&k.has_token)),s&&(s.textContent=k&&k.has_token?ServerI18n.t("firetokenRegenBtn"):ServerI18n.t("firetokenGenerateBtn")),t&&(t.textContent=k?g(k.created_at):"\u2014"),n&&(n.textContent=k?w(k.rotated_at):"\u2014"),d)){let l=b.plainToken?b.plainToken:k&&k.prefix?k.prefix.replace("\u2026","\u2026<full token>"):"<your-token>";d.textContent=`curl -X POST https://${location.host}/fire \\
  -H 'Content-Type: application/json' \\
  -H 'X-Fire-Source: slido' \\
  -H 'X-Fire-Token: ${l}' \\
  -d '{"text":"${ServerI18n.t("firetokenCurlSampleText")}","color":"#7dd3fc","size":48}'`}}function I(){let k=b.usage24h.map(t=>Number(t)||0),m=k.reduce((t,n)=>t+n,0),y=k.length?Math.max(...k):0,u=document.querySelector('[data-ft-stat="hits"]'),s=document.querySelector('[data-ft-stat="peak"]'),a=document.querySelector("[data-ft-peak-meta]");u&&(u.textContent=m.toLocaleString()),s&&(s.textContent=y.toLocaleString()),a&&(a.textContent=ServerI18n.t("firetokenPeakMeta",{peak:y.toLocaleString()}))}function C(){let k=document.getElementById("adminFtChart24h");if(!k)return;let m=b.usage24h.map(a=>Number(a)||0);if(!m.length){k.innerHTML=`<div class="admin-ft-chart-empty">${ServerI18n.t("firetokenNoChartData")}</div>`;return}let y=Math.max(...m),u=(b.ceilingPerMin||0)*60,s=y>0?Math.min(100,u/Math.max(y,u)*100):100;k.innerHTML=`
      <div class="admin-ft-chart-bars">
        ${m.map((a,t)=>{let n=y>0?Math.max(2,a/y*100):2;return`<div class="bar ${y>0&&a===y?"is-peak":""}" style="height:${n}%" title="${t.toString().padStart(2,"0")}:00 \u2014 ${a}"></div>`}).join("")}
      </div>
      <div class="admin-ft-chart-axis">
        ${[0,4,8,12,16,20].map(a=>`<span>${String(a).padStart(2,"0")}:00</span>`).join("")}
      </div>`}function $(){let k=document.getElementById("adminFtIps"),m=document.querySelector("[data-ft-ip-count]");if(!k)return;let y=b.ips||[];if(m&&(m.textContent=y.length?`${y.length} IP`:"\u2014"),!y.length){k.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>`;return}let u=y[0]?.ip;k.innerHTML=y.map((s,a)=>{let t=a===0,n=s.source==="web"&&(s.ua||"").length<8;return`
        <div class="admin-ft-ip-row ${t?"is-top":""}">
          <span class="ip">${f(s.ip||"?")}</span>
          ${t?`<span class="tag is-top">${ServerI18n.t("uiTop")}</span>`:""}
          ${n?'<span class="tag is-warn">\u26A0 UA</span>':""}
          <span class="src">${f(s.source||"\u2014")}</span>
          <span class="cnt">${s.count||0} hits</span>
          <span class="when">${w(s.last_seen)}</span>
        </div>`}).join("")}function P(){let k=document.getElementById("adminFtAudit");if(!k)return;let m=b.audit||[];if(!m.length){k.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>`;return}let y={rotated:ServerI18n.t("firetokenKindRotated"),revoked:ServerI18n.t("firetokenKindRevoked"),toggled:ServerI18n.t("firetokenKindToggled")},u={rotated:"is-rotated",revoked:"is-revoked",toggled:"is-toggled"};k.innerHTML=m.map(s=>{let a=u[s.kind]||"is-info",t=y[s.kind]||s.kind,n=s.meta||{},d=n.prefix?ServerI18n.t("uiListSep")+f(n.prefix):n.enabled!=null?ServerI18n.t("uiListSep")+ServerI18n.t(n.enabled?"uiOn":"uiOff"):"";return`
        <div class="admin-ft-audit-row ${a}">
          <span class="ts">${g(s.ts)}</span>
          <span class="kind">${f(t)}</span>
          <span class="detail">${d}</span>
        </div>`}).join("")}function L(){let k=document.getElementById("settings-grid");if(!k||document.getElementById(c))return;k.insertAdjacentHTML("beforeend",M());let m=document.getElementById(c);m&&m.addEventListener("click",y=>{let u=y.target.closest("[data-ft-action]");if(!u)return;let s=u.dataset.ftAction;s==="regen"?E():s==="revoke"?_():s==="copy"&&b.plainToken&&window.AdminUtils.copyText(b.plainToken,ServerI18n.t("firetokenToastCopied"))}),b.stopPoll||(b.stopPoll=window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:o,tick:T}))}document.addEventListener("admin-route-mount",({detail:k})=>{k.route==="system"&&k.leaf==="firetoken"&&L()})})()});var Yt=Se(()=>{(function(){"use strict";let c="sec-about-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(P){return String(P).replace(/[&<>"']/g,function(L){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[L]})},o="Danmu Fire",b="https://github.com/guan4tou2/danmu-desktop",M=[{n:"Flask",v:"3.x",l:"BSD-3"},{n:"Electron",v:"32.x",l:"MIT"},{n:"Tailwind CSS",v:"3.x",l:"MIT"},{n:"Playwright",v:"1.x",l:"Apache-2.0"},{n:"Werkzeug",v:"3.x",l:"BSD-3"},{n:"websockets",v:"12.x",l:"BSD-3"},{n:"marshmallow",v:"3.x",l:"MIT"}],T="danmu.about.lastUpdateCheck",B={serverStartedAt:0,serverTime:0,appVersion:"\u2014",latestVersion:null,lastCheckedAt:0,isLatest:null};function x(){return`
      <div id="${c}" style="display:none" class="admin-about-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("aboutPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("aboutPageNote")}</p>
        </div>

        <div class="admin-about-grid">
          <article class="admin-about-version-card" data-about-version style="grid-column:1 / -1">
            <div class="admin-about-version-head">
              <div class="admin-about-version-icon">\u25B2</div>
              <div class="admin-about-version-meta">
                <div class="admin-about-version-name">${o}</div>
                <div class="admin-about-version-tag" data-about-tag>v\u2014</div>
                <div class="admin-about-version-build" data-about-build>\u2014</div>
              </div>
            </div>
            <div class="admin-about-actions">
              <button type="button" class="admin-ui-action is-primary admin-about-btn" data-about-action="check-update">${ServerI18n.t("aboutBtnCheckUpdate")}</button>
              <button type="button" class="admin-ui-action admin-about-btn" data-about-action="copy">${ServerI18n.t("aboutBtnCopy")}</button>
              <button type="button" class="admin-ui-action admin-about-btn" data-about-action="setup-wizard">${ServerI18n.t("aboutBtnWizard")}</button>
              <button type="button" class="admin-ui-action admin-about-btn" data-about-action="onboarding">${ServerI18n.t("aboutBtnOnboarding")}</button>
            </div>
          </article>

          <article class="admin-about-oss" data-about-system>
            <div class="admin-ui-monolabel">${ServerI18n.t("uiSectionServerInfo")}</div>
            <div class="admin-about-oss-list" style="margin-top:12px">
              <div class="admin-about-oss-row" data-about-system-row>
                <span class="n">${ServerI18n.t("uiVersionStatus")}</span>
                <span class="v" style="grid-column: span 2" data-about-update>\u2014</span>
              </div>
              <div class="admin-about-oss-row" data-about-system-row>
                <span class="n">${ServerI18n.t("uiLastCheck")}</span>
                <span class="v" style="grid-column: span 2" data-about-checked>${ServerI18n.t("aboutNeverChecked")}</span>
              </div>
              <div class="admin-about-oss-row" data-about-system-row>
                <span class="n">${ServerI18n.t("uiServerUptime")}</span>
                <span class="v" style="grid-column: span 2" data-about-uptime>\u2014</span>
              </div>
              <div class="admin-about-oss-row" data-about-system-row>
                <span class="n">${ServerI18n.t("uiEnvironment")}</span>
                <span class="v" style="grid-column: span 2" data-about-env>production</span>
              </div>
              <div class="admin-about-oss-row" data-about-system-row>
                <span class="n">${ServerI18n.t("uiWsPath")}</span>
                <span class="v" style="grid-column: span 2" data-about-ws-path>\u2014</span>
              </div>
              <div class="admin-about-oss-row" data-about-system-row>
                <span class="n">${ServerI18n.t("uiAdminUrl")}</span>
                <span class="v" style="grid-column: span 2" data-about-admin-url>${f(location.origin+"/admin/")}</span>
              </div>
            </div>
          </article>

          <article class="admin-about-changelog">
            <div class="admin-about-changelog-head">
              <span class="admin-ui-monolabel">${ServerI18n.t("uiSectionChangelog")}</span>
              <a class="admin-about-changelog-more" href="${b}/releases" target="_blank" rel="noopener noreferrer">${ServerI18n.t("aboutFullChangelog")}</a>
            </div>
            <p class="admin-ui-page-note">${ServerI18n.t("aboutChangelogNote")}</p>
          </article>

          <article class="admin-about-oss" data-about-license style="grid-column:1 / -1">
            <div class="admin-ui-monolabel">${ServerI18n.t("uiSectionLicense")}</div>
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:12px">
              <span style="font-size:13px;color:var(--color-text-strong)">MIT License, \xA9 2026 Danmu Fire Contributors</span>
              <span style="margin-left:auto;font-family:var(--font-mono);font-size:11px;color: var(--color-ink-accent)">GitHub</span>
            </div>
            <div class="admin-about-oss-list" style="margin-top:12px">
              ${M.slice(0,6).map(P=>`
                <div class="admin-about-oss-row">
                  <span class="n">${f(P.n)}</span>
                  <span class="v">${f(P.v)}</span>
                  <span class="l">${f(P.l)}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </div>`}function j(P){if(!P||P<0)return"\u2014";let L=Math.floor(P/86400),k=Math.floor(P%86400/3600),m=Math.floor(P%3600/60);return L>0?`${L}d ${k}h`:k>0?`${k}h ${m}m`:`${m}m`}function E(){let P=document.querySelector("[data-about-tag]"),L=document.querySelector("[data-about-build]"),k=document.querySelector("[data-about-uptime]"),m=document.querySelector("[data-about-update]"),y=document.querySelector("[data-about-checked]"),u=document.querySelector("[data-about-env]"),s=document.querySelector("[data-about-ws-path]");if(P&&(P.textContent=`v${B.appVersion}`),L){let a=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",t="aboutEnv_"+a,n=ServerI18n.t(t);L.textContent=ServerI18n.t("aboutBuildLine",{env:n!==t?n:a}),u&&(u.textContent=n!==t?n:a)}if(k){let a=B.serverStartedAt?B.serverTime-B.serverStartedAt:0;k.textContent=j(a)}if(m&&(B.isLatest===!0?m.textContent=ServerI18n.t("aboutIsLatestYes"):B.isLatest===!1?m.textContent=ServerI18n.t("aboutHasNewVersion",{v:B.latestVersion||""}):m.textContent="\u2014",m.style.color=B.isLatest===!0?"var(--hud-lime)":B.isLatest===!1?"var(--hud-amber)":""),y&&(y.textContent=B.lastCheckedAt?ServerI18n.t("aboutCheckedAgo",{t:_(B.lastCheckedAt)}):ServerI18n.t("aboutNeverChecked")),s){let a=window.DANMU_CONFIG||{};s.textContent=a.wsPath||"/ws"}}function _(P){let L=Number(P)||0;if(!L)return"\u2014";let k=String(L).length>12?L:L*1e3,m=(Date.now()-k)/1e3;return m<60?ServerI18n.t("aboutDeltaSec",{n:Math.floor(m)}):m<3600?ServerI18n.t("aboutDeltaMin",{n:Math.floor(m/60)}):m<86400?ServerI18n.t("aboutDeltaHour",{n:Math.floor(m/3600)}):ServerI18n.t("aboutDeltaDay",{n:Math.floor(m/86400)})}function w(P,L){let k=s=>String(s||"").replace(/^v/i,"").split("-")[0].split(".").map(function(a){return parseInt(a,10)||0}),m=k(P),y=k(L),u=Math.max(m.length,y.length);for(let s=0;s<u;s++){let a=m[s]||0,t=y[s]||0;if(a>t)return!0;if(a<t)return!1}return!1}async function g({silent:P}={}){P||window.showToast&&window.showToast(ServerI18n.t("aboutToastChecking"),!0);try{let L=await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(!L.ok)throw new Error("HTTP "+L.status);let m=((await L.json()).tag_name||"").replace(/^v/i,"");B.latestVersion=m,B.lastCheckedAt=Date.now(),B.isLatest=!w(m,B.appVersion);try{localStorage.setItem(T,JSON.stringify({ts:B.lastCheckedAt,latest:m,isLatest:B.isLatest}))}catch{}E(),P||window.showToast&&window.showToast(B.isLatest?ServerI18n.t("aboutToastLatest",{v:B.appVersion}):ServerI18n.t("aboutToastNewVersion",{tag:m}),!0)}catch(L){P||window.showToast&&window.showToast(ServerI18n.t("aboutToastCheckFailed",{msg:L.message||""}),!1)}}function R(){try{let P=localStorage.getItem(T);if(!P)return;let L=JSON.parse(P);B.latestVersion=L.latest,B.lastCheckedAt=Number(L.ts)||0,B.isLatest=!!L.isLatest}catch{}}async function I(){try{let P=await fetch("/admin/metrics",{credentials:"same-origin"});if(!P.ok)return;let L=await P.json();B.serverStartedAt=Number(L.server_started_at)||0,B.serverTime=Number(L.server_time)||Date.now()/1e3,E()}catch{}}function C(){let P=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",L=B.serverStartedAt?B.serverTime-B.serverStartedAt:0,k=(navigator.userAgent||"").slice(0,200),m=[`${o} v${B.appVersion}`,`Channel: ${P}`,`Uptime: ${j(L)}`,`User-Agent: ${k}`,`URL: ${location.origin}`].join(`
`);window.AdminUtils.copyText(m,ServerI18n.t("aboutToastCopied"))}function $(){let P=document.getElementById("settings-grid");if(!P||document.getElementById(c))return;P.insertAdjacentHTML("beforeend",x()),B.appVersion=window.DANMU_CONFIG&&(window.DANMU_CONFIG.appVersion||window.DANMU_CONFIG.app_version)||"\u2014",R(),E();let L=document.getElementById(c);L&&L.addEventListener("click",function(k){let m=k.target.closest("[data-about-action]");if(!m)return;let y=m.dataset.aboutAction;y==="copy"?C():y==="check-update"?g({silent:!1}):y==="setup-wizard"?window.AdminSetupWizard&&typeof window.AdminSetupWizard.open=="function"&&window.AdminSetupWizard.open():y==="onboarding"&&window.AdminOnboarding&&typeof window.AdminOnboarding.start=="function"&&(window.AdminOnboarding.reset(),window.AdminOnboarding.start())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",$),$(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:I}))})})()});var Qt=Se(()=>{(function(){"use strict";let c="admin-setup-wizard-root",f="danmu.setupWizard.completed",o=window.AdminUtils&&window.AdminUtils.escapeHtml||function(p){return String(p).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},b=[{id:"server",labelKey:"setupWizardStepServer"},{id:"theme",labelKey:"setupWizardStepTheme"},{id:"moderation",labelKey:"setupWizardStepModeration"},{id:"done",labelKey:"setupWizardStepDone"}],M=[{name:"default",labelKey:"setupWizardThemeDefaultLabel",descriptionKey:"setupWizardThemeDefaultDesc",colors:["#7dd3fc","#e2e8f0","#fbbf24","#86efac"]},{name:"neon",labelKey:"setupWizardThemeNeonLabel",descriptionKey:"setupWizardThemeNeonDesc",colors:["#38bdf8","#fbbf24","#86efac","#f87171"]},{name:"retro",labelKey:"setupWizardThemeRetroLabel",descriptionKey:"setupWizardThemeRetroDesc",colors:["#f97316","#facc15","#fb7185","#60a5fa"]},{name:"cinema",labelKey:"setupWizardThemeCinemaLabel",descriptionKey:"setupWizardThemeCinemaDesc",colors:["#f5d08a","#fef3c7","#94a3b8","#e5e7eb"]}];function T(p){return p?p.label?p.label:p.labelKey?ServerI18n.t(p.labelKey):p.name||p.id||"\u2014":"\u2014"}function B(p){return p?p.descriptionKey?ServerI18n.t(p.descriptionKey):p.description||"":""}let x={open:!1,step:0,themes:M.slice(),activeTheme:M[0].name,selectedTheme:M[0].name,publicUrl:"",publicUrlWarning:"",moderationRules:[{id:"ratelimit",labelKey:"setupWizardModRateLimitLabel",descKey:"setupWizardModRateLimitDesc",route:"moderation/ratelimit"},{id:"words",labelKey:"setupWizardModSensitiveLabel",descKey:"setupWizardModSensitiveDesc",route:"moderation/blacklist"},{id:"bans",labelKey:"setupWizardModFingerprintLabel",descKey:"setupWizardModFingerprintDesc",route:"moderation/bans"}],readiness:null};function j(){x.publicUrl||(x.publicUrl=window.location.origin+"/"),fetch("/admin/qr/public",{credentials:"same-origin"}).then(p=>p.ok?p.json():null).then(p=>{if(!p||!p.url)return;let e=p.url+"/",i="";p.source==="unavailable"&&(i=p.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:p.blocked_host}):ServerI18n.t("joinUrlLocalOnly")),!(e===x.publicUrl&&i===x.publicUrlWarning)&&(x.publicUrl=e,x.publicUrlWarning=i,x.open&&I())}).catch(()=>{})}function E(){let p=(window.location.hash.match(/^#\/(\w[\w-]*)/)||[])[1]||"";p==="setup"&&!x.open?w():p!=="setup"&&x.open&&g({silent:!0})}let _;function w(){x.open||(_=document.activeElement),x.open=!0,x.step=0,j(),document.body.dataset.setupWizardOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",R()),u()),a(),$(),I(),document.querySelector(".admin-setup-close")?.focus({preventScroll:!0})}function g(p){let e=p&&p.silent;x.open=!1,document.body.dataset.setupWizardOpen="";let i=document.getElementById(c);if(i&&i.remove(),_?.isConnected&&_.focus({preventScroll:!0}),_=null,!e&&window.location.hash==="#/setup"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function R(){return`
      <div id="${c}" class="admin-setup-overlay" role="dialog" aria-modal="true" aria-labelledby="setup-wiz-title">
        <div class="admin-setup-modal">
          <header class="admin-setup-head">
            <div class="admin-setup-brand">
              <div class="admin-setup-brand-name">Danmu Fire</div>
              <!-- \u300CSETUP WIZARD \xB7 v5 YELLOW\u300D\u662F\u5167\u90E8\u7248\u672C\u4EE3\u865F\uFF0C\u5C0D\u7B2C\u4E00\u6B21
                   \u6253\u958B\u9019\u500B\u7522\u54C1\u7684\u4EBA\u6C92\u6709\u4EFB\u4F55\u610F\u7FA9\uFF08\u8A2D\u8A08\u7A3F 14\uFF09\u3002 -->
              <div class="admin-setup-brand-sub" id="setup-wiz-title">${ServerI18n.t("setupWizardTitle")}</div>
            </div>
            <button type="button" class="admin-setup-close" data-setup-action="close" aria-label="${o(ServerI18n.t("close"))}">${window.AdminUtils.closeIcon}</button>
          </header>

          <div class="admin-setup-stepbar" data-setup-stepbar>
            ${b.map(function(p,e){return`
                <div class="admin-setup-step" data-step-index="${e}">
                  <span class="bullet">${e+1}</span>
                  <span class="lbl">${o(ServerI18n.t(p.labelKey))}</span>
                </div>
                ${e<b.length-1?'<span class="admin-setup-step-sep"></span>':""}
              `}).join("")}
          </div>

          <div class="admin-setup-content" data-setup-content></div>

          <footer class="admin-setup-foot" data-setup-foot>
            <button type="button" class="admin-ui-action admin-setup-foot-action" data-setup-action="close">${ServerI18n.t("setupWizardSkip")}</button>
            <span class="admin-setup-foot-meta" data-setup-meta>${ServerI18n.t("setupWizardStepMeta",{current:1,total:b.length})}</span>
            <span class="admin-setup-foot-spacer"></span>
            <button type="button" class="admin-ui-action admin-setup-foot-action" data-setup-action="prev" disabled>${ServerI18n.t("setupWizardBack")}</button>
            <button type="button" class="admin-ui-action is-primary admin-setup-foot-action" data-setup-action="next">${ServerI18n.t("setupWizardNext")}</button>
          </footer>
        </div>
      </div>`}function I(){let p=document.getElementById(c);if(!p)return;p.querySelectorAll(".admin-setup-step").forEach(function(K,Q){K.classList.toggle("is-done",Q<x.step),K.classList.toggle("is-active",Q===x.step),Q===x.step?K.setAttribute("aria-current","step"):K.removeAttribute("aria-current")}),p.querySelectorAll(".admin-setup-step-sep").forEach(function(K,Q){K.classList.toggle("is-done",Q<x.step)});let e=p.querySelector("[data-setup-meta]");e&&(e.textContent=ServerI18n.t("setupWizardStepMeta",{current:x.step+1,total:b.length}));let i=p.querySelector('[data-setup-action="prev"]');i&&(i.disabled=x.step===0);let r=p.querySelector('[data-setup-action="next"]');if(r){let K=b[x.step].id;r.textContent=ServerI18n.t("setupWizardNext")}let v=p.querySelector("[data-setup-foot]");v&&(v.hidden=b[x.step].id==="done");let D=p.querySelector("[data-setup-content]");if(!D)return;let A=b[x.step].id,N=D.contains(document.activeElement)&&document.activeElement.matches("[data-setup-theme]");A==="server"?D.innerHTML=C():A==="moderation"?D.innerHTML=P():A==="theme"?D.innerHTML=m():D.innerHTML=y(),s(A),N&&D.querySelector("[data-setup-theme].is-selected")?.focus({preventScroll:!0}),A==="done"&&D.querySelector("[data-setup-complete-cta]")?.focus()}function C(){let p=x.readiness,e=p?Number(p.overlay_count)||0:null,i=e!==null&&e>0,v=[{ok:!x.publicUrlWarning,title:ServerI18n.t("setupWizardReadyServer"),value:x.publicUrlWarning||x.publicUrl},{ok:i,unknown:e===null,title:ServerI18n.t("setupWizardReadyDisplay"),value:i?ServerI18n.t("setupWizardReadyDisplayOk",{n:e}):ServerI18n.t("setupWizardReadyDisplayNone"),goto:"#/overlay"},{ok:!!(x.activeTheme||x.selectedTheme),title:ServerI18n.t("setupWizardReadyTheme"),value:T(x.themes.filter(function(D){return(D.name||D.id)===(x.selectedTheme||x.activeTheme)})[0]||x.themes[0])},{ok:!1,title:ServerI18n.t("setupWizardReadyViewerTest"),value:ServerI18n.t("setupWizardReadyViewerTestDesc"),goto:"#/viewer"}].map(function(D){let A=D.unknown?"is-unknown":D.ok?"is-done":"is-pending",N=D.unknown?"?":D.ok?"\u2713":"!",K='<span class="admin-setup-ready-title">'+o(D.title)+'</span><span class="admin-setup-ready-value">'+o(D.value||"")+"</span>",Q=D.goto?'<a class="admin-setup-ready-go" href="'+D.goto+'" data-setup-goto="'+D.goto+'">'+o(ServerI18n.t("setupWizardModGo"))+'<span aria-hidden="true">\u203A</span></a>':"";return'<div class="admin-setup-ready-row '+A+'"><span class="admin-setup-ready-mark" aria-hidden="true">'+N+"</span>"+K+Q+"</div>"}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${o(ServerI18n.t("setupWizardStepServer"))}</h2>
        <p class="admin-setup-step-desc">${o(ServerI18n.t("setupWizardServerDesc"))}</p>
        <div class="admin-setup-ready-list">${v}</div>
      </div>`}async function $(){try{let p=await fetch("/overlay_status",{credentials:"same-origin"});if(!p.ok)throw new Error("HTTP "+p.status);let e=await p.json();x.readiness={overlay_count:Number(e.overlay_count)||0,mode:e.mode||""}}catch{x.readiness=null}x.open&&b[x.step].id==="server"&&I()}function P(){let p=x.moderationRules.map(function(e){return`
        <a class="admin-setup-mod-row" href="#/${e.route}" data-setup-goto="#/${e.route}">
          <span class="admin-setup-mod-body">
            <span class="admin-setup-mod-title">${o(ServerI18n.t(e.labelKey))}</span>
            <span class="admin-setup-mod-desc">${o(ServerI18n.t(e.descKey))}</span>
          </span>
          <span class="admin-setup-mod-go">${o(ServerI18n.t("setupWizardModGo"))}<span aria-hidden="true">\u203A</span></span>
        </a>`}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${o(ServerI18n.t("setupWizardStepModeration"))}</h2>
        <p class="admin-setup-step-desc">${o(ServerI18n.t("setupWizardModerationDesc"))}</p>
        <div class="admin-setup-mod-list">${p}</div>
      </div>`}let L=["default","neon","retro","cinema"];function k(){let p={};return(x.themes||[]).forEach(function(e){p[e.name||e.id]=e}),L.map(function(e){let i=M.filter(function(v){return v.name===e})[0],r=p[e];return i?{name:e,label:r&&r.label,labelKey:i.labelKey,descriptionKey:i.descriptionKey,colors:i.colors}:r}).filter(Boolean)}function m(){let p=k();return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardThemeStepTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardThemeDesc")}</p>
        <div class="admin-setup-theme-grid">
          ${p.map(function(e){let i=e.name||e.id||"",r=(x.selectedTheme||x.activeTheme)===i,v=(e.colors||[]).slice(0,4);return`
              <button type="button" class="admin-setup-theme-card${r?" is-selected":""}" aria-pressed="${r}" data-setup-theme="${o(i)}">
                ${r?'<span class="admin-setup-theme-check">\u2713</span>':""}
                <div class="admin-setup-theme-swatch">
                  ${v.map(function(D,A){let N=["+1",ServerI18n.t("setupWizardThemeSwatchLaugh"),"\u{1F525}","\u2728"];return`<span class="admin-setup-theme-swatch-token" style="color:${o(D)};font-size:${10+A*2}px;text-shadow:0 0 6px ${o(D)}66;">${N[A]||"\xB7"}</span>`}).join("")}
                </div>
                <div class="admin-setup-theme-name">${o(T(e))}</div>
                <div class="admin-setup-theme-sub">${o(B(e))}</div>
              </button>`}).join("")}
        </div>
      </div>`}function y(){let p=(function(){for(let e=0;e<x.themes.length;e+=1){let i=x.themes[e];if((i.name||i.id)===(x.selectedTheme||x.activeTheme))return T(i)}return x.selectedTheme||x.activeTheme||"\u2014"})();return`
      <div class="admin-setup-step-pad admin-setup-done">
        <div class="admin-setup-done-icon">\u2713</div>
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardDoneTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardDoneDesc")}</p>
        <div class="admin-setup-done-summary">
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepServer")}</span><span class="v">${o(x.publicUrlWarning||x.publicUrl)}</span></div>
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepTheme")}</span><span class="v">${o(p)}</span></div>
        </div>
        <div class="admin-setup-done-next">
          <a class="admin-setup-done-link" href="#/moderation" data-setup-goto="#/moderation">${o(ServerI18n.t("setupWizardStepModeration"))}<span aria-hidden="true">\u203A</span></a>
          <a class="admin-setup-done-link" href="#/overlay" data-setup-goto="#/overlay">${o(ServerI18n.t("adminRouteTitle_overlay"))}<span aria-hidden="true">\u203A</span></a>
        </div>
        <button type="button" class="admin-setup-done-cta" data-setup-complete-cta>${ServerI18n.t("setupWizardEnterConsole")}</button>
      </div>`}function u(){let p=document.getElementById(c);p&&(p.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),g();return}if(e.key!=="Tab")return;let i=[...p.querySelectorAll("button:enabled, a[href], input:enabled, select:enabled")].filter(D=>D.getClientRects().length&&D.tabIndex>=0),r=i[0],v=i[i.length-1];(e.shiftKey&&e.target===r||!e.shiftKey&&e.target===v)&&(e.preventDefault(),(e.shiftKey?v:r).focus())}),p.addEventListener("click",function(e){if(e.target===p){g();return}let i=e.target.closest("[data-setup-action]");if(i){if(i.dataset.setupAction==="close"){g();return}if(i.dataset.setupAction==="prev"&&x.step>0){x.step-=1,I();return}i.dataset.setupAction==="next"&&n()}}))}function s(p){let e=document.getElementById(c);if(e){if(p==="moderation"||p==="done"||p==="server"){if(e.querySelectorAll("[data-setup-goto]").forEach(function(i){i.addEventListener("click",function(){g();let r=i.dataset.setupGoto;r&&(window.location.hash=r)})}),p==="done"){let i=e.querySelector("[data-setup-complete-cta]");i&&i.addEventListener("click",d)}return}if(p==="theme"){e.querySelectorAll("[data-setup-theme]").forEach(function(i){i.addEventListener("click",function(){x.selectedTheme=i.dataset.setupTheme||x.selectedTheme,I()})});return}}}async function a(){try{let p=await fetch("/admin/themes",{credentials:"same-origin"});if(!p.ok)return;let e=await p.json(),i=Array.isArray(e.themes)?e.themes:[];if(!i.length)return;x.themes=i.map(function(r){return{name:r.name||r.id||"",label:r.label||r.display_name||r.name||"",description:r.description||"",colors:r.preview_colors||r.colors||r.palette||M[0].colors}}),x.activeTheme=e.active||x.themes[0]&&x.themes[0].name||x.activeTheme,x.selectedTheme||(x.selectedTheme=x.activeTheme),x.open&&b[x.step].id==="theme"&&I()}catch{}}async function t(){if(!x.selectedTheme||x.selectedTheme===x.activeTheme)return!0;try{let p=await window.csrfFetch("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:x.selectedTheme})});if(!p.ok)throw new Error("HTTP "+p.status);return x.activeTheme=x.selectedTheme,window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplied"),!0),!0}catch{return window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplyFailed"),!1),!1}}async function n(){if(!(b[x.step].id==="theme"&&!await t())){if(x.step<b.length-1){x.step+=1,I();return}d()}}function d(){try{localStorage.setItem(f,"1")}catch{}window.showToast&&window.showToast(ServerI18n.t("setupWizardToastComplete"),!0),g()}window.AdminSetupWizard={open:function(){try{history.replaceState(null,"","#/setup")}catch{}w()},close:function(){g()},isCompleted:function(){try{return!!localStorage.getItem(f)}catch{return!1}},__setCapabilityForTest:function(){}};function l(){window.addEventListener("hashchange",E),E()}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&l()})})()});var Xt=Se(()=>{(function(){"use strict";let c="sec-poll-deepdive-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(I){return String(I).replace(/[&<>"']/g,function(C){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[C]})},o=null;function b(){return`
      <div id="${c}" style="display:none" class="admin-pdd-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title" data-pdd-title>${ServerI18n.t("adminRouteTitle_poll-deepdive")}</h2>
          <!-- \u8FD4\u56DE\u9023\u7D50\u5728\u5361\u7247\u9801\u9996\uFF08\u2039 \u6295\u7968\uFF0C\u8A2D\u8A08\u7A3F 08 \xB7 P1\uFF09\u2014\u2014\u9019\u88E1\u518D\u653E\u4E00\u500B
               \u300C\u2190 \u56DE\u6295\u7968\u5217\u8868\u300D\u662F\u540C\u4E00\u4EF6\u4E8B\u8AAA\u5169\u6B21\u3002 -->
          <p class="admin-ui-page-note" data-pdd-note>${ServerI18n.t("pollDeepdivePageNote")}</p>
        </div>

        <div class="admin-pdd-grid" data-pdd-grid>
          <div class="admin-pdd-loading">${ServerI18n.t("pollDeepdiveLoadingText")}</div>
        </div>
      </div>`}function M(I){if(I.innerHTML="",!window.AdminEmpty){I.innerHTML='<div class="admin-pdd-loading">'+ServerI18n.t("pollDeepdiveEmptyTitle")+"</div>";return}let C=window.AdminEmpty.renderCustom({icon:"\u25CC",title:ServerI18n.t("pollDeepdiveEmptyTitle"),desc:ServerI18n.t("pollDeepdiveEmptyDesc"),actionLabel:ServerI18n.t("pollDeepdiveEmptyActionLabel"),action:()=>{location.hash="#/polls"}});C.classList.add("lg:col-span-2"),C.dataset.emptyKind="poll-deepdive",I.appendChild(C)}let T=["var(--color-ink-success)","var(--color-ink-accent)","var(--color-ink-warning)","var(--color-danger)"];function B(I){return I?new Date(I*1e3).toLocaleTimeString(window.ServerI18n&&ServerI18n.dateLocale&&ServerI18n.dateLocale()||void 0,{hour:"2-digit",minute:"2-digit"}):""}function x(I){if(!I||I.length<2)return"";let C=Math.max.apply(null,I.map(function(m){return m.n}).concat([1])),$=100,P=32,L=$/(I.length-1),k=I.map(function(m,y){let u=(y*L).toFixed(2),s=(P-m.n/C*(P-2)-1).toFixed(2);return u+","+s});return'<svg class="admin-pdd-timeline-svg" viewBox="0 0 '+$+" "+P+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+k.join(" ")+'" /></svg>'}function j(I){let C=I.state||(I.active?"active":"ended"),$=I.question||"\u2014",P=Array.isArray(I.options)?I.options:[],L=function(p){return Number(p.votes!=null?p.votes:p.count)||0},k=P.reduce(function(p,e){return p+L(e)},0),m=C==="active"?ServerI18n.t("pollDeepdiveStateActive"):ServerI18n.t("pollDeepdiveStateEnded",{time:B(I.ended_at)}),y=(function(){let p=Number(I.started_at)||0;if(!p)return"\u2014";let e=C==="active"?Date.now()/1e3:Number(I.ended_at)||p,i=Math.max(0,Math.floor(e-p));return Math.floor(i/60)+":"+String(i%60).padStart(2,"0")})(),u=Number(window._lastOverlayCount)||0,s=u>0?Math.round(k/u*100)+"%":"\u2014",a=u>0?ServerI18n.t("pollDeepdiveParticipationSub",{total:k,audience:u}):ServerI18n.t("pollDeepdiveParticipationUnknown"),t=(function(){let p=Array.isArray(I.questions)?I.questions:[],e=0;for(let i of p)e+=Number(i.duplicate_attempts)||0;return p.length||(e=Number(I.duplicate_attempts)||0),e})(),n=P.map(function(p,e){let i=L(p),r=k>0?i/k*100:0,v=T[e%T.length];return`
        <div class="admin-pdd-row">
          <div class="admin-pdd-row-head">
            <span class="lbl">${f(p.label||p.text||p.key||ServerI18n.t("pollDeepdiveOptionFallbackLabel",{n:e+1}))}</span>
            <span class="votes">${i}${ServerI18n.t("uiListSep")}${r.toFixed(0)}%</span>
          </div>
          <div class="admin-pdd-row-bar">
            <div class="admin-pdd-row-fill" style="width:${r.toFixed(2)}%;background:${v}"></div>
          </div>
        </div>`}).join(""),d=Array.isArray(I.vote_timeline)?I.vote_timeline:[],l=d.length>=2?x(d):'<div class="admin-pdd-timeline-empty">'+ServerI18n.t("pollDeepdiveTimelineTooShort")+"</div>";return`
      <div class="admin-pdd-main">
        <article class="admin-pdd-card admin-pdd-header">
          <a class="admin-pdd-back" href="#/polls">\u2039 ${ServerI18n.t("adminNavPolls")}</a>
          <div class="admin-pdd-question">${f($)}</div>
          <div class="admin-pdd-state">${f(m)}</div>
          <div class="admin-pdd-headactions">
            <button type="button" class="admin-ui-action" data-pdd-action="export-csv">${ServerI18n.t("pollDeepdiveExportCsvBtn")}</button>
            <button type="button" class="admin-ui-action is-primary" data-pdd-action="push">${ServerI18n.t("pollDeepdivePushBtn")}</button>
          </div>
        </article>

        <div class="admin-pdd-kpis">
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiTotalVotes")}</div><div class="v">${k}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiParticipation")}</div><div class="v">${s}</div><div class="sub">${f(a)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuration")}</div><div class="v">${f(y)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuplicates")}</div><div class="v">${t}</div><div class="sub">${ServerI18n.t("pollDeepdiveKpiDuplicatesSub")}</div></div>
        </div>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecDistribution")}</div>
          <div class="admin-pdd-rows">
            ${P.length?n:'<div class="admin-pdd-empty-rows">'+ServerI18n.t("pollDeepdiveNoOptions")+"</div>"}
          </div>
        </article>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecTimeline")}</div>
          <div class="admin-pdd-timeline">${l}</div>
        </article>
      </div>`}function E(){let I=document.querySelector("[data-pdd-grid]");if(I){if(!o||!o.poll_id){M(I);return}I.innerHTML=j(o)}}async function _(){try{let I=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!I.ok)return;o=await I.json(),E()}catch{}}function w(){if(!o||!Array.isArray(o.options)){window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastNoData"),!1);return}let I=[["option_label","votes","percentage"]],C=o.options.reduce(function(m,y){return m+(Number(y.votes!=null?y.votes:y.count)||0)},0);o.options.forEach(function(m,y){let u=Number(m.votes!=null?m.votes:m.count)||0,s=C>0?(u/C*100).toFixed(2):"0.00";I.push([m.label||"option_"+(y+1),u,s])});let $=I.map(function(m){return m.map(window.AdminUtils.csvCell).join(",")}).join(`
`),P=new Blob([$],{type:"text/csv;charset=utf-8"}),L=URL.createObjectURL(P),k=document.createElement("a");k.href=L,k.download="poll-"+(o.poll_id||"current")+".csv",document.body.appendChild(k),k.click(),document.body.removeChild(k),setTimeout(function(){URL.revokeObjectURL(L)},1e3),window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastCsvExported"),!0)}async function g(){try{let I=await window.csrfFetch("/admin/poll/broadcast",{method:"POST"});if(!I.ok)throw new Error("HTTP "+I.status);window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushDone"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushFailed"),!1)}}function R(){let I=document.getElementById("settings-grid");if(!I||document.getElementById(c))return;I.insertAdjacentHTML("beforeend",b());let C=document.getElementById(c);C&&C.addEventListener("click",function($){let P=$.target.closest("[data-pdd-action]");P&&(P.dataset.pddAction==="export-csv"?w():P.dataset.pddAction==="push"&&g())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",R),R(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:5e3,tick:_}))})})()});var Zt=Se(()=>{(function(){"use strict";let c="admin-message-drawer-root",o=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},b={open:!1,entry:null,fingerprintRecord:null,sameFpEntries:[]},M=null;function T(a){let t=a.detail&&a.detail.entry;t&&(b.open||(M=document.activeElement),b.entry=t,B(),t.data&&t.data.fingerprint&&_(t.data.fingerprint),w(t))}function B(){b.open=!0,document.body.dataset.messageDrawerOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",g()),R()),I();let a=document.querySelector("#"+c+" .admin-msgd-v4__close")||document.querySelector("#"+c+" button");if(a)try{a.focus({preventScroll:!0})}catch{}}function x(){b.open=!1,document.body.dataset.messageDrawerOpen="";let a=document.getElementById(c);if(a&&a.remove(),M&&typeof M.focus=="function"&&document.contains(M))try{M.focus({preventScroll:!0})}catch{}M=null}function j(a){if(!b.open)return;if(a.key==="Escape"){x();return}let t=document.activeElement,n=t?(t.tagName||"").toLowerCase():"";if(!(t&&(t.isContentEditable||n==="input"||n==="textarea"||n==="select"))){if(a.key==="ArrowLeft"||a.key==="k"){E(-1),a.preventDefault();return}if(a.key==="ArrowRight"||a.key==="j"){E(1),a.preventDefault();return}}}function E(a){if(!b.entry)return;let t=[];if(window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(t=window.AdminLiveFeed.getEntries()),!t.length)return;let n=t.findIndex(function(p){return p.id===b.entry.id});if(n<0)return;let d=n+-a;if(d<0||d>=t.length){window.showToast&&window.showToast(a<0?ServerI18n.t("msgDrawerNavAtNewest"):ServerI18n.t("msgDrawerNavAtOldest"),!1);return}let l=t[d];b.entry=l,b.fingerprintRecord=null,w(l),I(),l.data&&l.data.fingerprint&&_(l.data.fingerprint)}async function _(a){try{let t=await fetch("/admin/fingerprints?limit=500",{credentials:"same-origin"});if(!t.ok)return;let n=await t.json(),l=(Array.isArray(n.records)?n.records:[]).find(function(p){return p.fingerprint===a});b.fingerprintRecord=l||null,I()}catch{}}function w(a){let t=a.data&&a.data.fingerprint;if(!t){b.sameFpEntries=[];return}let n=[];window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(n=window.AdminLiveFeed.getEntries()),b.sameFpEntries=n.filter(function(d){return(d.data&&d.data.fingerprint||d.fingerprint||"")===t}).slice(0,8)}function g(){return`
      <div id="${c}" class="admin-msgd-overlay" role="dialog" aria-modal="true" aria-labelledby="msgd-title">
        <div class="admin-msgd-backdrop" data-msgd-action="close"></div>
        <aside class="admin-msgd-drawer" data-msgd-body></aside>
      </div>`}function R(){let a=document.getElementById(c);a&&a.addEventListener("click",function(t){let n=t.target.closest("[data-msgd-action]");if(!n)return;t.stopPropagation();let d=n.dataset.msgdAction;d==="close"?x():d==="ban-fp"?k():d==="ban-fp-quick"?L():d==="recall-msg"?y():d==="blacklist-kw"?u():d==="reply"?s():d==="prev"?E(-1):d==="next"&&E(1)})}function I(){let a=document.getElementById(c);if(!a)return;let t=a.querySelector("[data-msgd-body]");t&&(t.innerHTML=C())}function C(){let a=b.entry;if(!a)return`<div class="admin-msgd-empty">${ServerI18n.t("msgDrawerEmptyState")}</div>`;let t=a.data||{},n=t.fingerprint||"\u2014",d=n==="\u2014"?"\u2014":n.slice(0,8),l=n==="\u2014"?"\u2014":n.slice(0,12),p=a.ts?$(a.ts):"\u2014",e=t.nickname||ServerI18n.t("msgDrawerAnonymous"),i=b.fingerprintRecord||{},r=Number(i.message_count)||0,v=Number(i.violation_count)||0,D=b.sameFpEntries||[],A=D.length?Math.round(D.reduce((K,Q)=>K+((Q.data||Q).text||"").length,0)/D.length):(t.text||"").length,N=0;for(let K=0;K<n.length;K++)N=N*31+n.charCodeAt(K)&65535;return N=N%360,`
      <header class="admin-msgd-v4__topbar">
        <span class="admin-msgd-v4__spacer"></span>
        <button type="button" class="admin-msgd-v4__close" data-msgd-action="close" title="${ServerI18n.t("msgDrawerCloseTitle")}">${window.AdminUtils.closeIcon}</button>
      </header>

      <div class="admin-msgd-v4__header">
        <span class="admin-msgd-v4__avatar" style="background: oklch(0.65 0.18 ${N})">${o((e||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-msgd-v4__id">
          <div class="admin-msgd-v4__nick">@${o(e)}</div>
          <div class="admin-msgd-v4__fp">fp:${o(l)}</div>
        </div>
        <span class="admin-msgd-v4__ts">${o(p)}</span>
      </div>

      <div class="admin-msgd-v4__body">${o(t.text||"")}</div>

      <section class="admin-msgd-v4__section">
        <!-- D-4 i18n: "\u767C\u9001\u8005 \xB7 SENDER PROFILE" is the sitewide EN\xB7\u4E2D\u6587
             bilingual monolabel pattern (same family as admin-ui-monolabel,
             pattern-level decision still deferred \u2014 see TODOS.md "\u300CEN \xB7
             \u4E2D\u6587\u300D\u96D9\u8A9E monolabel \u7684 pattern \u6C7A\u7B56", precedent commit 4771242).
             .admin-msgd-v4__seclabel mirrors .admin-ui-monolabel styling
             (style.css) so it's treated the same \u2014 left untouched, as are the
             two seclabel headers below. -->
        <div class="admin-msgd-v4__seclabel">${ServerI18n.t("msgDrawerSecSender")}</div>
        <div class="admin-msgd-v4__sender-stats">
          <div><div class="k">${ServerI18n.t("msgDrawerStatTotalMessages")}</div><div class="v">${r||D.length}</div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatAvgLength")}</div><div class="v dim">${A}<span class="u">${ServerI18n.t("msgDrawerCharUnit")}</span></div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatSensitiveHits")}</div><div class="v ${v>0?"warn":"good"}">${v}</div></div>
        </div>
        <div class="admin-msgd-v4__sender-meta">
          IP ${o(t.ip||"\u2014")}<br/>
          UA ${o(t.user_agent||t.ua||"\u2014")}
        </div>
      </section>

      <section class="admin-msgd-v4__section">
        <!-- D-4 i18n: same deferred EN\xB7\u4E2D\u6587 bilingual monolabel pattern as
             SENDER PROFILE above \u2014 left untouched. -->
        <div class="admin-msgd-v4__seclabel">${ServerI18n.t("msgDrawerSecModeration")}</div>
        <div class="admin-msgd-v4__mod-buttons">
          <button type="button" class="admin-msgd-v4__modbtn is-ban" data-msgd-action="ban-fp" ${n==="\u2014"?"disabled":""}>${o(ServerI18n.t("msgdBanFpBtn"))}</button>
          <!-- 2026-10-29\uFF1A\u539F\u672C\u9019\u88E1\u662F\u300C\u975C\u97F3\u6307\u7D0B\u300D\uFF0B\u300C\u25D1 Mask\u300D\u5169\u9846\u3002
               \u975C\u97F3\u8207\u5C01\u7981\u6253\u7684\u662F\u540C\u4E00\u652F API\uFF08\u540C\u4E00\u500B\u6C38\u4E45\u6548\u679C\uFF09\uFF0C\u800C Mask \u5176\u5BE6\u662F
               \u628A\u6574\u53E5\u6587\u672C\u52A0\u9032\u9ED1\u540D\u55AE\u2014\u2014\u5169\u9846\u90FD\u5728\u627F\u8AFE\u4E00\u500B\u4E0D\u5B58\u5728\u7684\u9078\u9805\u3002
               \u63DB\u6210\u771F\u7684\u505A\u5F97\u5230\u7684\u4E8B\uFF1A\u628A\u9019\u4E00\u5247\u5F9E\u5927\u87A2\u5E55\u64A4\u4E0B\u3002 -->
          <button type="button" class="admin-msgd-v4__modbtn is-mask" data-msgd-action="recall-msg" ${t.message_id?"":"disabled"}>${o(ServerI18n.t("lfRecallBtn"))}</button>
          <button type="button" class="admin-msgd-v4__modbtn is-blacklist" data-msgd-action="blacklist-kw">${ServerI18n.t("msgDrawerBlacklistBtn")}</button>
        </div>
      </section>

      <section class="admin-msgd-v4__section is-grow">
        <!-- D-4 i18n: same deferred EN\xB7\u4E2D\u6587 bilingual monolabel pattern as
             SENDER PROFILE above \u2014 left untouched. -->
        <div class="admin-msgd-v4__seclabel">${ServerI18n.t("msgDrawerSecReply")}</div>
        <textarea class="admin-msgd-v4__reply" data-msgd-reply placeholder="${ServerI18n.t("msgDrawerReplyPlaceholder")}" rows="3"></textarea>
        <button type="button" class="admin-msgd-v4__replybtn" data-msgd-action="reply">${ServerI18n.t("msgDrawerSendReply")}</button>
      </section>

      <footer class="admin-msgd-v4__footer">
        <button type="button" data-msgd-action="prev">${ServerI18n.t("uiPrev")}</button>
        <button type="button" data-msgd-action="next">${ServerI18n.t("uiNext")}</button>
      </footer>
    `}function $(a){try{let t=new Date(a),n=String(t.getHours()).padStart(2,"0"),d=String(t.getMinutes()).padStart(2,"0"),l=String(t.getSeconds()).padStart(2,"0");return n+":"+d+":"+l}catch{return"\u2014"}}function P(a){let t;if(typeof a=="number")t=a*1e3;else if(typeof a=="string")t=new Date(a).getTime();else return"\u2014";if(!t)return"\u2014";let n=(Date.now()-t)/1e3;return n<60?ServerI18n.t("msgDrawerSecAgo",{n:Math.floor(n)}):n<3600?ServerI18n.t("msgDrawerMinAgo",{n:Math.floor(n/60)}):n<86400?ServerI18n.t("msgDrawerHourAgo",{n:Math.floor(n/3600)}):ServerI18n.t("msgDrawerDayAgo",{n:Math.floor(n/86400)})}async function L(a,t,n){let d=b.entry&&b.entry.data&&b.entry.data.fingerprint;if(!d)return;let l=parseInt(t||0,10)||0,p=await window.AdminModeration.applyFingerprintBan(d,{seconds:l,reason:a});if(!p.ok){window.showToast&&window.showToast(ServerI18n.t("msgDrawerBanFailed",{msg:p.error||""}),!1);return}let e=n||(l>0?ServerI18n.t("msgDrawerSecondsLabel",{n:l}):ServerI18n.t("msgDrawerPermanent"));window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:d.slice(0,8),label:e}),!0),x()}async function k(){let a=b.entry&&b.entry.data||{},t=a.fingerprint||"\u2014";if(t==="\u2014")return;let n=await window.AdminModeration.chooseFingerprintBan({fp:t,nick:a.nickname||ServerI18n.t("msgDrawerAnonymous"),meta:window.AdminUtils.joinList(["IP "+(a.ip||"\u2014"),a.user_agent||a.ua||"\u2014"])});if(n)return L(n.reason,n.seconds,n.label)}function m(){}async function y(){let a=b.entry,t=a&&a.data&&a.data.message_id;if(!t)return;if(!(await window.AdminModeration.recall(t)).ok){window.showToast&&window.showToast(ServerI18n.t("lfRecallFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("lfRecallDone"),!0),x()}async function u(){let a=b.entry&&b.entry.data&&b.entry.data.text;if(!a)return;await window.AdminModeration.blockKeyword(a)&&x()}async function s(){let a=document.querySelector("[data-msgd-reply]"),t=a?a.value.trim():"";if(t)try{let n=await window.csrfFetch("/admin/broadcast/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:t})});if(!n.ok)throw new Error("HTTP "+n.status);window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplySent"),!0),a&&(a.value="")}catch(n){window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplyFailed",{msg:n.message||""}),!1)}}window.AdminMessageDrawer={open:function(a){document.dispatchEvent(new CustomEvent("admin:message-detail-open",{detail:{entry:a}}))},close:x},document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(document.addEventListener("admin:message-detail-open",T),document.addEventListener("keydown",j))})})()});var en=Se(()=>{(function(){"use strict";let c="danmu.notifications.read",f="danmu.notifications.archived",o=window.AdminUtils&&window.AdminUtils.escapeHtml||function(e){return String(e).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},b={items:[],refreshTimer:0};function M(e){try{let i=localStorage.getItem(e);if(!i)return new Set;let r=JSON.parse(i);return new Set(Array.isArray(r)?r:[])}catch{return new Set}}function T(e,i){try{localStorage.setItem(e,JSON.stringify(Array.from(i)))}catch{}}function B(e){let i=M(c);i.add(e),T(c,i)}async function x(){let e=[j().catch(function(){return[]}),w().catch(function(){return[]}),g().catch(function(){return[]}),I().catch(function(){return[]})],r=(await Promise.all(e)).flat();r.sort(function(v,D){return(D.ts||0)-(v.ts||0)}),b.items=r,k(),u()&&m()}async function j(){let e=await fetch("/admin/integrations/fire-token/audit",{credentials:"same-origin"});if(!e.ok)return[];let i=await e.json();return(Array.isArray(i.events)?i.events:[]).map(function(v,D){let A=(Number(v.ts)||0)*1e3,N="tok-"+(v.ts||D)+"-"+(v.kind||"x"),K=v.kind||"?",Q="info",se=ServerI18n.t("notifTitleFireTokenEvent");if(K==="rotated")Q="info",se=ServerI18n.t("notifTitleFireTokenRotated");else if(K==="revoked")Q="warn",se=ServerI18n.t("notifTitleFireTokenRevoked");else if(K==="toggled"){let z=v.meta&&v.meta.enabled;Q=z?"good":"warn",se=ServerI18n.t("notifTitleFireTokenToggled",{state:z?ServerI18n.t("notifStateEnabled"):ServerI18n.t("notifStateDisabled")})}return{id:N,sev:Q,src:"Fire Token",ts:A,title:se,desc:ServerI18n.t("notifDescEventType",{kind:window.AdminUtils.auditEventLabel({source:"fire_token",kind:K})}),raw:v}})}function E(e){let i=typeof e=="string"?e:JSON.stringify(e||""),r=5381;for(let v=0;v<i.length;v++)r=(r<<5)+r+i.charCodeAt(v)>>>0;return r.toString(36)}function _(e,i,r){return e+(i.id?String(i.id):r)}async function w(){let e=await fetch("/admin/filters/events",{credentials:"same-origin"});if(!e.ok)return[];let i=await e.json();return(Array.isArray(i.events)?i.events:[]).map(function(v,D){let A=(Number(v.ts)||0)*1e3,N="flt-"+(v.ts||0)+"-"+(v.seq!=null?"s"+v.seq:(v.action||"x")+"-"+E([v.rule_id,v.text_excerpt])),K=v.action||"match";return{id:N,sev:K==="drop"?"warn":"info",src:"Moderation",ts:A,title:ServerI18n.t("notifTitleFilterHit",{action:K}),desc:ServerI18n.t("notifDescFilterHit",{rule:v.rule_id||"?",text:(v.text_excerpt||"").slice(0,60)}),raw:v}})}async function g(){let e=await fetch("/admin/audit?source=webhooks&limit=100",{credentials:"same-origin"});if(!e.ok)return[];let i=await e.json();return(Array.isArray(i.events)?i.events:[]).map(function(v,D){let A=(Number(v.ts)||0)*1e3,N=String(v.kind||"?");return{id:_("wh-",v,(v.ts||0)+"-"+N+"-"+E([v.actor,v.meta])),sev:N==="unregister"?"warn":"info",src:"Webhooks",ts:A,title:window.AdminUtils.auditEventLabel(v),desc:ServerI18n.t("notifDescWebhookEvent",{actor:R(v.actor)}),raw:v}})}function R(e){let i=String(e||"system"),r="auditActor_"+i,v=ServerI18n.t(r);return v!==r?v:i}async function I(){let e=await fetch("/admin/audit?limit=120",{credentials:"same-origin"});if(!e.ok)return[];let i=await e.json(),r=Array.isArray(i.events)?i.events:[],v=new Set(["auth","broadcast","system","session","sessions"]);return r.filter(function(D){return v.has(String(D.source||""))?!(String(D.source)==="auth"&&(D.kind==="login"||D.kind==="logout")):!1}).map(function(D){let A=(Number(D.ts)||0)*1e3,N=String(D.kind||"?"),K=_("sys-",D,(D.ts||0)+"-"+(D.source||"x")+"-"+N+"-"+E([D.actor,D.meta])),Q=N==="login_failed"?"warn":"info",se=D.source==="broadcast"&&N==="mode_changed"?D.meta?.to:null;return{id:K,sev:Q,src:"System",ts:A,title:se==="live"?ServerI18n.t("uiDisplayEnabled"):se==="standby"?ServerI18n.t("uiDisplayOff"):window.AdminUtils.auditEventLabel(D),desc:ServerI18n.t("notifDescSystemEvent",{source:window.AdminUtils.auditSourceLabel(D.source),actor:R(D.actor)}),raw:D}})}let C="admin-notif-panel",$={Moderation:{key:"adminNavModeration",hash:"#/moderation"},Webhooks:{key:"adminNavIntegrations",hash:"#/system/webhooks"},"Fire Token":{key:"adminNavIntegrations",hash:"#/system/integrations"},System:{key:"adminNavSystem",hash:"#/events"}};function P(e){let i=$[e];return i?ServerI18n.t(i.key):e}function L(){let e=M(c),i=M(f);return b.items.filter(r=>!e.has(r.id)&&!i.has(r.id))}function k(){let e=document.querySelector("[data-notif-badge]");if(!e)return;let i=L().length;e.textContent=i>99?"99+":String(i),e.hidden=i===0}function m(){let e=document.getElementById(C);if(!e)return;let i=e.contains(document.activeElement)?document.activeElement:null,r=L().slice(0,20),v=r.length?r.map(D=>{let A=$[D.src];return'<li class="admin-notif__item" data-sev="'+o(D.sev)+'"><div class="admin-notif__text">'+o(D.title)+'</div><div class="admin-notif__meta">'+o(window.AdminUtils.joinList([P(D.src),y(D.ts)]))+"</div>"+(A?'<button type="button" class="admin-notif__action" data-notif-go="'+o(A.hash)+'" data-notif-id="'+o(D.id)+'">'+o(ServerI18n.t("notifViewBtn"))+"</button>":"")+"</li>"}).join(""):'<li class="admin-notif__empty">'+o(ServerI18n.t("notifEmpty"))+"</li>";e.innerHTML='<div class="admin-notif__head"><span class="admin-notif__title">'+o(ServerI18n.t("adminRouteTitle_notifications"))+'</span><button type="button" class="admin-notif__readall" data-notif-readall>'+o(ServerI18n.t("notifMarkAllRead"))+'</button></div><ul class="admin-notif__list">'+v+"</ul>",i&&(Array.from(e.querySelectorAll("[data-notif-id]")).find(A=>A.dataset.notifId===i.dataset.notifId)||e.querySelector("[data-notif-readall]")).focus({preventScroll:!0})}function y(e){if(!e)return"\u2014";let i=(Date.now()-e)/1e3;return i<60?ServerI18n.t("notifTimeSecAgo",{n:Math.floor(i)}):i<3600?ServerI18n.t("notifTimeMinAgo",{n:Math.floor(i/60)}):i<86400?ServerI18n.t("notifTimeHourAgo",{n:Math.floor(i/3600)}):ServerI18n.t("notifTimeDayAgo",{n:Math.floor(i/86400)})}function u(){let e=document.getElementById(C);return!!e&&!e.hidden}function s(){let e=document.getElementById(C);e&&(m(),e.hidden=!1,document.getElementById("admin-notif-bell")?.setAttribute("aria-expanded","true"),e.querySelector("[data-notif-readall]").focus({preventScroll:!0}),b.refreshTimer||(b.refreshTimer=setInterval(function(){document.hidden||x()},3e4)))}function a(){(location.hash||"").replace(/^#\/?/,"").split("/")[0]==="notifications"&&s()}function t(){let e=document.getElementById(C),i=document.getElementById("admin-notif-bell");i?.setAttribute("aria-expanded","false"),e?.contains(document.activeElement)&&i?.focus({preventScroll:!0}),e&&(e.hidden=!0),b.refreshTimer&&(clearInterval(b.refreshTimer),b.refreshTimer=0)}function n(){u()?t():s()}function d(){let e=document.querySelector(".admin-dash-topbar-actions");if(!e||document.getElementById("admin-notif-bell"))return;let i=document.createElement("button");if(i.id="admin-notif-bell",i.type="button",i.className="admin-dash-search is-icon-only admin-notif-bell",i.setAttribute("aria-haspopup","dialog"),i.setAttribute("aria-controls",C),i.setAttribute("aria-expanded",String(u())),i.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),i.title=ServerI18n.t("adminRouteTitle_notifications"),i.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10a6.5 6.5 0 0 1 13 0c0 4 2 5 2 7h-17c0-2 2-3 2-7ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1.5"/></svg><span class="admin-notif-bell__badge" data-notif-badge hidden>0</span>',e.insertBefore(i,e.firstChild),!document.getElementById(C)){let r=document.createElement("div");r.id=C,r.className="admin-notif",r.setAttribute("role","dialog"),r.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),r.hidden=!0,document.body.appendChild(r)}k(),a()}function l(){document.addEventListener("click",e=>{if(e.target.closest("#admin-notif-bell")){e.preventDefault(),n();return}let i=e.target.closest("[data-notif-go]");if(i){B(i.dataset.notifId),t(),location.hash=i.dataset.notifGo,k();return}if(e.target.closest("[data-notif-readall]")){L().forEach(r=>B(r.id)),m(),k();return}u()&&!e.target.closest("#"+C)&&t()}),document.addEventListener("keydown",e=>{e.key==="Escape"&&u()&&t()}),window.addEventListener("hashchange",a),a()}function p(){d(),x()}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(d).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),l(),p()})})()});var tn=Se(()=>{(function(){"use strict";let c="sec-audit-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(u){return String(u).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},o={events:[],filterActor:"all",filterSeverity:"all"};function b(){return`
      <div id="${c}" style="display:none" class="admin-audit-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("auditPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("auditPageNote")}</p>
        </div>

        <div class="admin-ui-toolbar admin-audit-toolbar-v5">
          <div class="admin-ui-chip-group admin-audit-chip-group" data-audit-actor-group>
            <button type="button" class="admin-ui-chip admin-audit-filter-chip is-active" data-audit-actor-filter="all">${ServerI18n.t("auditFilterAll")}</button>
            <button type="button" class="admin-ui-chip admin-audit-filter-chip" data-audit-actor-filter="admin">${ServerI18n.t("auditActor_admin")}</button>
            <button type="button" class="admin-ui-chip admin-audit-filter-chip" data-audit-actor-filter="system">${ServerI18n.t("auditActor_system")}</button>
          </div>
          <div class="admin-ui-chip-group admin-audit-chip-group" data-audit-severity-group>
            <button type="button" class="admin-ui-chip admin-audit-filter-chip" data-severity="info" data-audit-severity-filter="info">${ServerI18n.t("uiLevelInfo")}</button>
            <button type="button" class="admin-ui-chip admin-audit-filter-chip" data-severity="warn" data-audit-severity-filter="warn">${ServerI18n.t("uiLevelWarn")}</button>
            <button type="button" class="admin-ui-chip admin-audit-filter-chip" data-severity="danger" data-audit-severity-filter="danger">${ServerI18n.t("uiLevelDanger")}</button>
          </div>
          <span class="admin-ui-spacer admin-audit-toolbar-spacer"></span>
          <span class="admin-ui-summary admin-audit-summary" data-audit-summary>${ServerI18n.t("auditLoading")}</span>
          <button type="button" class="admin-ui-action admin-audit-action" data-audit-export>${ServerI18n.t("auditExportBtn")}</button>
          <button type="button" class="admin-ui-action admin-audit-action" data-audit-refresh>${ServerI18n.t("auditRefreshBtn")}</button>
        </div>

        <div class="admin-ui-scroll-list admin-ui-timeline admin-audit-timeline" data-audit-rows>
          ${Array.from({length:5}).map(function(){return`
              <div class="admin-ui-timeline-row admin-audit-timeline-row admin-audit-timeline-row--skeleton is-skeleton" aria-hidden="true">
                <div class="admin-ui-stamp admin-audit-cell-stamp">
                  <span class="admin-skel admin-skel-bar" style="width:42px;height:9px"></span>
                  <span class="admin-skel admin-skel-bar" style="width:7px;height:7px;border-radius:50%"></span>
                </div>
                <div class="admin-ui-row-body admin-audit-cell-body">
                  <div class="admin-ui-row-head admin-audit-row-head">
                    <span class="admin-skel admin-skel-bar" style="width:46px;height:10px"></span>
                    <span class="admin-skel admin-skel-bar" style="width:120px;height:10px"></span>
                    <span class="admin-skel admin-skel-bar" style="width:90px;height:10px"></span>
                  </div>
                  <span class="admin-skel admin-skel-bar" style="width:220px;height:10px"></span>
                </div>
              </div>`}).join("")}
        </div>
      </div>`}function M(u){if(!u)return"\u2014";try{let s=new Date(Number(u)*1e3),a=String(s.getHours()).padStart(2,"0"),t=String(s.getMinutes()).padStart(2,"0"),n=String(s.getSeconds()).padStart(2,"0");return`${a}:${t}:${n}`}catch{return"\u2014"}}function T(u){let s=String(u.action||u.kind||"").toLowerCase();return/(block|ban|revoke|delete|kick|reject|drop)/.test(s)?"danger":/(fail|error|timeout|warn|rate|deny|denied|limit)/.test(s)?"warn":"info"}function B(u){return u==="danger"?"var(--hud-crimson, #f87171)":u==="warn"?"var(--hud-amber, #fbbf24)":"var(--color-text-muted, #94a3b8)"}function x(u){return o.filterActor==="all"||String(u.actor||"").toLowerCase()===o.filterActor}function j(u){return o.filterSeverity==="all"||T(u)===o.filterSeverity}function E(){return o.events.filter(function(u){return x(u)&&j(u)})}function _(u){let s=u&&u.meta&&typeof u.meta=="object"?u.meta:{};return s.target||s.keyword||s.fp||s.fingerprint||s.name||s.mode||s.session||s.hook_id||u.target||""}function w(u,s){let a=u!=null,t=s!=null;if(!a&&!t)return"";let n=a?f(JSON.stringify(u)):"",d=t?f(JSON.stringify(s)):"";return a?`<span class="admin-audit-diff"><span class="admin-audit-diff-b">${n}</span> \u2192 <span class="admin-audit-diff-a">${d}</span></span>`:`<span class="admin-audit-diff"><span class="admin-audit-diff-a">${d}</span></span>`}function g(u){let s=u&&u.meta&&typeof u.meta=="object"?u.meta:{},a=[];u.detail&&a.push(`<span>${f(String(u.detail))}</span>`);let t=w(u.before,u.after);t&&a.push(t);let n=Object.assign({},s);return["target","keyword","fp","fingerprint","name","mode","session","hook_id"].forEach(function(l){delete n[l]}),Object.keys(n).length&&a.push(`<code class="admin-ui-code admin-audit-meta-extra">${f(JSON.stringify(n))}</code>`),a.length||a.push(`<span>${f(window.AdminUtils.auditSourceLabel(u.source))}</span>`),a.join(" ")}function R(u){let s="auditActor_"+u,a=ServerI18n.t(s);return a!==s?a:u}function I(u){return u==="admin"?"admin-ui-pill admin-audit-row-pill is-admin":u==="system"?"admin-ui-pill admin-audit-row-pill":"admin-ui-pill admin-audit-row-pill is-generic"}function C(){let u=document.querySelector("[data-audit-rows]");if(!u)return;let s=E();if(!s.length){u.innerHTML=`<div class="admin-audit-empty">${ServerI18n.t("auditNoMatch")}</div>`;return}u.innerHTML=s.map(function(a){let t=T(a),n=B(t),d=String(a.actor||"system"),l=_(a);return`
        <div class="admin-ui-timeline-row admin-audit-timeline-row" data-severity="${t}">
          <div class="admin-ui-stamp admin-audit-cell-stamp">
            <span class="admin-ui-time admin-audit-ts">${f(M(a.ts))}</span>
            <span class="admin-ui-dot admin-audit-sev-dot" style="background:${n};box-shadow:0 0 6px ${n}"></span>
          </div>
          <div class="admin-ui-row-body admin-audit-cell-body">
            <div class="admin-ui-row-head admin-audit-row-head">
              <span class="${I(d)}">${f(R(d))}</span>
              <span class="admin-ui-row-action admin-audit-event-action">${f(window.AdminUtils.auditEventLabel(a))}</span>
              ${l?`<span class="admin-ui-target admin-audit-target">\u2192 ${f(String(l))}</span>`:""}
            </div>
            <div class="admin-ui-row-detail admin-audit-row-detail">${g(a)}</div>
          </div>
        </div>`}).join("")}function $(){let u=document.querySelector("[data-audit-summary]");if(!u)return;let s=E().length,a=o.filterActor==="all"?ServerI18n.t("auditAllRoles"):R(o.filterActor),t={info:"uiLevelInfo",warn:"uiLevelWarn",danger:"uiLevelDanger"},n=o.filterSeverity==="all"?ServerI18n.t("auditAllLevels"):ServerI18n.t(t[o.filterSeverity]||"auditAllLevels");u.textContent=ServerI18n.t("auditSummaryLine",{n:s,actor:a,sev:n})}function P(){document.querySelectorAll("[data-audit-actor-filter]").forEach(function(u){u.classList.toggle("is-active",u.dataset.auditActorFilter===o.filterActor)}),document.querySelectorAll("[data-audit-severity-filter]").forEach(function(u){u.classList.toggle("is-active",u.dataset.auditSeverityFilter===o.filterSeverity)})}async function L(){try{let u=await fetch("/admin/audit?limit=200",{credentials:"same-origin"});if(!u.ok)return;let s=await u.json(),a=Array.isArray(s.events)?s.events.slice():[];a.sort(function(t,n){return Number(n.ts||0)-Number(t.ts||0)}),o.events=a,P(),C(),$()}catch{}}function k(){let u=E();if(!u.length){window.showToast&&window.showToast(ServerI18n.t("auditNothingToExport"),!1);return}window.AdminUtils.downloadAuditJson(u),window.showToast&&window.showToast(ServerI18n.t("auditToastExported",{n:u.length}),!0)}function m(){let u=document.getElementById(c);u&&u.addEventListener("click",function(s){let a=s.target.closest("[data-audit-actor-filter]");if(a){o.filterActor=a.dataset.auditActorFilter||"all",P(),C(),$();return}let t=s.target.closest("[data-audit-severity-filter]");if(t){let n=t.dataset.auditSeverityFilter||"all";o.filterSeverity=o.filterSeverity===n?"all":n,P(),C(),$();return}if(s.target.closest("[data-audit-export]")){k();return}s.target.closest("[data-audit-refresh]")&&L()})}function y(){let u=document.getElementById("settings-grid");!u||document.getElementById(c)||(u.insertAdjacentHTML("beforeend",b()),m())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",y),y(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:L}))})})()});var nn=Se(()=>{(function(){"use strict";let c="sec-audience-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(e){return String(e).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},o=["#38bdf8","#fbbf24","#86efac","#f87171","#94a3b8","#64748b","#334155","#1e293b"],b=20,M={records:[],filter:"all",shown:b,search:"",sort:"msgs",selectedFp:null,detailMessages:[],detailLoading:!1};function T(e){if(!e)return o[0];let i=0;for(let r=0;r<e.length;r++)i=i*31+e.charCodeAt(r)>>>0;return o[i%o.length]}function B(e){if(!e)return"\u2014";let i=typeof e=="number"?e*1e3:new Date(e).getTime();if(!i)return"\u2014";let r=Math.max(0,(Date.now()-i)/1e3);return r<60?Math.floor(r)+"s":r<3600?Math.floor(r/60)+"m":r<86400?Math.floor(r/3600)+"h":Math.floor(r/86400)+"d"}function x(e){return e==="blocked"||e==="high"?"is-danger":e==="mid"?"is-warn":"is-success"}function j(){return`
      <div id="${c}" style="display:none" class="admin-audience-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("audiencePageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("audiencePageNote")}</p>
        </div>

        <div class="admin-aud-grid">
          <div class="admin-aud-stats" data-aud-stats></div>

          <div class="admin-aud-main-row">
            <div class="admin-aud-table-wrap">
              <div class="admin-ui-toolbar admin-aud-toolbar">
                <!-- \u8A2D\u8A08\u7A3F 15 \xB7 AU1 \u7684\u7BE9\u9078\u5217\uFF1A\u641C\u5C0B\u6846\uFF0B\u6392\u5E8F\u3002\u7A3F\u4E0A\u9084\u6709\u4E00\u500B
                     \u300C\u9019\u5834 \xB7 37 \u4EBA\u300D\u7684\u4E0B\u62C9\uFF0C\u4F46\u9019\u4EFD\u540D\u55AE\u662F in-memory \u7684\u5373\u6642
                     \u805A\u5408\u3001\u6C92\u6709\u5834\u6B21\u7DAD\u5EA6\u2014\u2014\u8207\u5176\u505A\u4E00\u500B\u53EA\u6709\u4E00\u500B\u9078\u9805\u7684\u4E0B\u62C9\uFF0C
                     \u4E0D\u5982\u4E0D\u505A\u3002 -->
                <input type="search" class="admin-ui-input admin-aud-search" data-aud-search
                       placeholder="${ServerI18n.t("audienceSearchPlaceholder")}"
                       aria-label="${ServerI18n.t("audienceSearchPlaceholder")}" />
                <select class="admin-ui-select admin-aud-sort" data-aud-sort
                        aria-label="${ServerI18n.t("audienceSortAria")}">
                  <option value="msgs">${ServerI18n.t("audienceSortByMsgs")}</option>
                  <option value="last_seen">${ServerI18n.t("audienceSortByLastSeen")}</option>
                </select>
                <span class="admin-ui-summary admin-aud-summary" data-aud-summary>${ServerI18n.t("audienceLoading")}</span>
                <span class="admin-ui-spacer"></span>
                <span class="admin-ui-chip-group admin-aud-filters" data-aud-filters></span>
                <button type="button" class="admin-ui-action admin-aud-refresh" data-aud-action="refresh" aria-label="${ServerI18n.t("audienceRefreshAria")}">\u21BB</button>
              </div>
              <div class="admin-aud-list" data-aud-list>
                <div class="admin-aud-loading">${ServerI18n.t("audienceListLoading")}</div>
              </div>
            </div>
            <aside class="admin-aud-detail" data-aud-detail hidden>
              <!-- populated by _renderDetail() on row click -->
            </aside>
          </div>
        </div>
      </div>`}function E(){let e=M.search.trim().toLowerCase(),i=M.records.slice();return e&&(i=i.filter(function(r){return String(r.nickname||"").toLowerCase().indexOf(e)!==-1||String(r.hash||"").toLowerCase().indexOf(e)!==-1})),i.sort(function(r,v){return M.sort==="last_seen"?(Number(v.last_seen)||0)-(Number(r.last_seen)||0):(Number(v.msgs)||0)-(Number(r.msgs)||0)}),M.filter==="all"?i:M.filter==="flagged"?i.filter(function(r){return r.state==="flagged"||r.state==="blocked"}):M.filter==="extension"?i.filter(function(r){return r.fingerprint&&(r.fingerprint.indexOf("slido")===0||r.fingerprint.indexOf("ext_")===0)}):i}function _(){let e=document.querySelector("[data-aud-stats]");if(!e)return;let i=M.records,r=i.length,v=i.filter(function(K){return K.state==="flagged"}).length,D=i.filter(function(K){return K.state==="blocked"}).length,A=i.reduce(function(K,Q){return K+(Number(Q.msgs)||0)},0),N=i.filter(function(K){let Q=K.last_seen;if(!Q)return!1;let se=typeof Q=="number"?Q*1e3:new Date(Q).getTime();return(Date.now()-se)/1e3<300}).length;e.innerHTML=`
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatCurrentFp")}</div><div class="v">${r}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatActive5min")}</div><div class="v" style="color: var(--color-ink-success)">${N}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatTotalMsgs")}</div><div class="v" style="color: var(--color-ink-accent)">${A}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatFlagged")}</div><div class="v" style="color: var(--color-ink-warning)">${v}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatBlocked")}</div><div class="v" style="color: var(--color-ink-error)">${D}</div></div>`}function w(){let e=document.querySelector("[data-aud-filters]");if(!e)return;let i=M.records.length,r=M.records.filter(function(v){return v.state==="flagged"||v.state==="blocked"}).length;e.innerHTML=`
      <button type="button" class="admin-ui-chip admin-aud-filter ${M.filter==="all"?"is-active":""}" data-aud-filter="all">${ServerI18n.t("audienceFilterAll",{n:i})}</button>
      <button type="button" class="admin-ui-chip admin-aud-filter ${M.filter==="flagged"?"is-active":""}" data-aud-filter="flagged">${ServerI18n.t("audienceFilterFlagged",{n:r})}</button>`}let g="__anon__";function R(e){let i=(e.nickname||"").trim();return!i||i==="\u533F\u540D"}function I(e){let i=e.hash||e.fingerprint||"";return i?i.length>9?i.slice(0,4)+"\u2026"+i.slice(-4):i:"\u2014"}function C(){let e=[],i=[];return E().forEach(function(r){R(r)?i.push(r):e.push(r)}),i.length&&e.push({_anonGroup:!0,_count:i.length,fingerprint:g,msgs:i.reduce(function(r,v){return r+(Number(v.msgs)||0)},0),blocked:i.reduce(function(r,v){return r+(Number(v.blocked)||0)},0),last_seen:Math.max.apply(null,i.map(function(r){return r.last_seen||0})),state:i.some(function(r){return r.state==="blocked"})?"blocked":"active"}),e}function $(){let e=document.querySelector("[data-aud-list]"),i=document.querySelector("[data-aud-summary]");if(!e)return;let r=C(),v=Math.min(r.length,M.shown);if(i&&(i.textContent=ServerI18n.t("audienceShownOfTotal",{n:v,total:r.length})),r.length===0){e.innerHTML="";let K=window.AdminEmpty.render("audience");K.dataset.emptyKind="audience",e.appendChild(K);return}let D=`
      <div class="admin-aud-row admin-aud-row--head">
        <span class="col col-avatar"></span>
        <span class="col col-nick">${ServerI18n.t("audienceColViewer")}</span>
        <span class="col col-fp">${ServerI18n.t("audienceColDeviceId")}</span>
        <span class="col col-msgs">${ServerI18n.t("audienceColMsgs")}</span>
        <span class="col col-blocked">${ServerI18n.t("audienceColBlocked")}</span>
        <span class="col col-seen">${ServerI18n.t("audienceColLastSeen")}</span>
        <span class="col col-actions"></span>
      </div>`,A=r.slice(0,v).map(function(K){let Q=K.fingerprint||"\u2014",se=K.state==="blocked",z=K._anonGroup?ServerI18n.t("audienceAnonymous"):(K.nickname||"").trim(),q=K._anonGroup?"?":z.slice(0,1),h=T(Q);return`
        <div class="admin-aud-row${M.selectedFp===Q?" is-selected":""}" data-aud-row data-aud-fp="${f(Q)}">
          <span class="col col-avatar">
            <span class="avatar" style="background:${h}">${f(q)}</span>
          </span>
          <span class="col col-nick">
            <span class="nick">${f(z)}</span>
            ${K._anonGroup?`<span class="admin-aud-count">${ServerI18n.t("audienceAnonCount",{n:K._count})}</span>`:""}
            ${se&&!K._anonGroup?`<span class="admin-aud-blockedtag">${ServerI18n.t("audienceBlockedTag")}</span>`:""}
          </span>
          <span class="col col-fp">${K._anonGroup?"\u2014":f(I(K))}</span>
          <span class="col col-msgs">${Number(K.msgs)||0}</span>
          <span class="col col-blocked">${Number(K.blocked)||0}</span>
          <span class="col col-seen">${f(B(K.last_seen))}</span>
          <span class="col col-actions">
            ${K._anonGroup?"":`<button type="button" class="admin-ui-action is-danger admin-aud-action" data-aud-action="ban" data-aud-fp="${f(Q)}">${ServerI18n.t("audienceBanBtn")}</button>`}
          </span>
        </div>`}).join(""),N=r.length>v?`<button type="button" class="admin-aud-more" data-aud-action="more">${ServerI18n.t("audienceLoadMore")}</button>`:"";e.innerHTML=D+A+N}function P(e){return e&&M.records.find(function(i){return i.fingerprint===e})||null}function L(e){if(!e)return{level:"normal",color:"var(--hud-lime)",label:"NORMAL",rules:[]};let i=[],r=Number(e.msgs)||0,v=e.fingerprint||"";e.state==="blocked"&&i.push(ServerI18n.t("audienceRuleBlocked")),e.state==="flagged"&&i.push(ServerI18n.t("audienceRuleFlagged")),r>=25?i.push(ServerI18n.t("audienceRuleMsgOver",{n:r})):r>=15&&i.push(ServerI18n.t("audienceRuleMsgNear",{n:r}));let D=M.records.filter(function(Q){return Q.ip&&e.ip&&Q.ip===e.ip}).length;D>=3&&i.push(ServerI18n.t("audienceRuleSameIp",{n:D})),(v.indexOf("slido")===0||v.indexOf("ext_")===0)&&i.push(ServerI18n.t("audienceRuleBridge")),(e.nickname==="\u533F\u540D"||!e.nickname)&&i.push(ServerI18n.t("audienceRuleNoNick"));let A="normal",N="var(--hud-lime)",K="NORMAL";return e.state==="blocked"?(A="blocked",N="var(--hud-crimson)",K="BLOCKED"):e.state==="flagged"||r>=25?(A="high",N="var(--hud-crimson)",K="HIGH RISK"):(r>=15||D>=3)&&(A="mid",N="var(--hud-amber)",K="MID"),{level:A,color:N,label:K,rules:i}}async function k(e){M.detailLoading=!0;try{let i=await fetch("/admin/history?hours=1&limit=200",{credentials:"same-origin"});if(!i.ok){M.detailMessages=[];return}let r=await i.json(),v=Array.isArray(r.records)?r.records:[],D=Date.now()-300*1e3;M.detailMessages=v.filter(function(A){return(A.fingerprint||"")!==e?!1:(A.timestamp?new Date(A.timestamp).getTime():0)>=D}).slice(0,8)}catch{M.detailMessages=[]}finally{M.detailLoading=!1}}function m(){let e=document.querySelector("[data-aud-detail]");if(!e)return;let i=M.selectedFp;if(!i){e.hidden=!0,e.innerHTML="";return}let r=P(i);if(!r){M.selectedFp=null,e.hidden=!0;return}e.hidden=!1;let v=L(r);e.dataset.riskLevel=v.level;let D=T(i),A=!r.nickname||r.nickname==="\u533F\u540D",N=A?ServerI18n.t("audienceAnonymous"):r.nickname,K=A?"?":N.slice(0,1),Q="fp:"+(i||"").slice(0,8),se=v.rules.length?v.rules.map(function(q){return"<li>"+f(q)+"</li>"}).join(""):'<li class="ok">'+ServerI18n.t("audienceNoFlags")+"</li>",z="";M.detailLoading?z='<div class="admin-aud-detail-loading">'+ServerI18n.t("audienceDetailLoadingMsgs")+"</div>":M.detailMessages.length===0?z='<div class="admin-aud-detail-empty">'+ServerI18n.t("audienceDetailNoMsgs")+"</div>":z=M.detailMessages.map(function(q){let h=q.muted?"MASKED":q.banned?"BLOCKED":"SHOWN",S=q.muted?"var(--hud-amber)":q.banned?"var(--hud-crimson)":"var(--hud-lime)",U=q.timestamp?new Date(q.timestamp).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014";return'<div class="admin-aud-detail-msg"><span class="ts">'+f(U)+'</span><span class="m">'+f(q.text||"")+'</span><span class="s" style="color:'+S+'">'+h+"</span></div>"}).join(""),e.innerHTML='<div class="admin-aud-detail-head"><span class="admin-ui-pill admin-aud-risk-pill '+x(v.level)+'">'+f(v.label)+'</span><button type="button" class="admin-ui-action admin-aud-detail-close" data-aud-action="close-detail" aria-label="'+ServerI18n.t("audienceCloseAria")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-aud-detail-id"><span class="avatar" style="background:'+D+'">'+f(K)+'</span><div><div class="nick">'+f(N)+'</div><div class="fp">'+f(Q)+'</div></div></div><div class="admin-aud-detail-flag" data-risk="'+v.level+'"><div class="hd">'+ServerI18n.t("audienceFlagHeader",{n:v.rules.length})+"</div><ul>"+se+'</ul></div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailMsgsLabel")+'</div><div class="admin-aud-detail-messages">'+z+'</div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailActionsLabel")+'</div><div class="admin-aud-detail-actions"><button type="button" class="admin-ui-action is-danger is-block admin-aud-detail-action" data-aud-action="detail-ban" data-aud-fp="'+f(i)+'">'+ServerI18n.t("audienceActionBanFp")+"</button>"+(r.is_kicked?'<button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="unkick" data-aud-fp="'+f(i)+'">'+ServerI18n.t("audienceActionUnkick")+"</button>":'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="kick" data-aud-fp="'+f(i)+'">'+ServerI18n.t("audienceActionKick")+"</button>")+'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="flag" data-aud-fp="'+f(i)+'" data-aud-flagged="'+(r.is_flagged?"true":"false")+'">'+(r.is_flagged?ServerI18n.t("audienceActionUnflag"):ServerI18n.t("audienceActionFlag"))+'</button><button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="detail-safe" data-aud-fp="'+f(i)+'">'+ServerI18n.t("audienceActionSafe")+"</button></div>"}function y(e){M.selectedFp=e,M.detailMessages=[],m(),k(e).then(m)}async function u(){try{let e=await fetch("/admin/audience/list?limit=500",{credentials:"same-origin"});if(!e.ok)return;let i=await e.json();M.records=Array.isArray(i.entries)?i.entries:[],M.serverStats=i&&i.stats||null,_(),w(),$(),M.selectedFp&&m()}catch{}}async function s(e,i,r){if(e)try{let v=await window.csrfFetch("/admin/audience/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e,flagged:!!i,note:r||""})});if(!v.ok)throw new Error("HTTP "+v.status);window.showToast&&window.showToast(i?ServerI18n.t("audienceToastFlagged",{fp:e.slice(0,8)}):ServerI18n.t("audienceToastUnflagged",{fp:e.slice(0,8)}),!0),u()}catch(v){window.showToast&&window.showToast(ServerI18n.t("audienceToastFlagFailed",{msg:v.message||""}),!1)}}async function a(e,i){if(!e||e==="\u2014")return;let r=i??(window.prompt(ServerI18n.t("audienceKickPrompt",{fp:e.slice(0,8)}),"")||"");if(r!==null)try{let v=await window.csrfFetch("/admin/audience/kick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e,reason:r})});if(!v.ok)throw new Error("HTTP "+v.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastKicked",{fp:e.slice(0,8)}),!0),u()}catch(v){window.showToast&&window.showToast(ServerI18n.t("audienceToastKickFailed",{msg:v.message||""}),!1)}}async function t(e){if(!(!e||!await window.HudConfirm?.open({icon:"\u21A9",title:ServerI18n.t("audienceUnkickTitle"),subtitle:ServerI18n.t("cfmSubUnkick"),severity:"warn",body:ServerI18n.t("audienceUnkickBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+f(e.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceUnkickTitle")})))try{let r=await window.csrfFetch("/admin/audience/unkick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e})});if(!r.ok)throw new Error("HTTP "+r.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkicked"),!0),u()}catch(r){window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkickFailed",{msg:r.message||""}),!1)}}async function n(e){if(!(!e||e==="\u2014"))try{let i=await fetch("/admin/filters/list",{credentials:"same-origin"});if(!i.ok)throw new Error("HTTP "+i.status);let r=await i.json(),D=(Array.isArray(r.rules)?r.rules:[]).filter(function(Q){return Q&&Q.type==="fingerprint"&&Q.pattern===e}),A=P(e),N=0;if(A&&A.is_kicked||((await fetch("/admin/mod/bans/list",{credentials:"same-origin"}).then(function(z){return z.ok?z.json():{bans:[]}}).catch(function(){return{bans:[]}})).bans||[]).some(function(z){return z.target_kind==="fingerprint"&&z.target===e&&z.status==="active"})&&(await window.csrfFetch("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:e,reason:"marked safe"})}).catch(function(){return{ok:!1}})).ok&&(N=1),D.length===0&&!N){window.showToast&&window.showToast(ServerI18n.t("audienceToastNoRules"),!0);return}let K=0;for(let Q of D)(await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:Q.rule_id||Q.id})}).catch(function(){return{ok:!1}})).ok&&(K+=1);window.showToast&&window.showToast(ServerI18n.t("audienceToastRulesCleared",{n:K+N,fp:e.slice(0,8)}),!0),u()}catch(i){window.showToast&&window.showToast(ServerI18n.t("audienceToastClearFailed",{msg:i.message||""}),!1)}}async function d(e){if(!e||e==="\u2014")return;let i=P(e),r=await window.AdminModeration.chooseFingerprintBan({fp:e,nick:i&&i.nickname?i.nickname:ServerI18n.t("audienceAnonymous"),permanentOnly:!!(i&&i.is_kicked)});if(!r)return;let v=await window.AdminModeration.applyFingerprintBan(e,r);if(!v.ok){window.showToast&&window.showToast(ServerI18n.t("audienceToastBanFailed",{msg:v.error||""}),!1);return}window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:e.slice(0,8),label:r.label}),!0),u()}function l(){let e=document.getElementById(c);e&&(e.addEventListener("input",function(i){let r=i.target.closest("[data-aud-search]");r&&(M.search=r.value||"",M.shown=b,$())}),e.addEventListener("change",function(i){let r=i.target.closest("[data-aud-sort]");r&&(M.sort=r.value,$())}),e.addEventListener("click",function(i){let r=i.target.closest("[data-aud-filter]");if(r){M.filter=r.dataset.audFilter,M.shown=b,w(),$();return}let v=i.target.closest("[data-aud-action='ban']");if(v){i.stopPropagation(),d(v.dataset.audFp);return}if(i.target.closest("[data-aud-action='refresh']")){u();return}if(i.target.closest("[data-aud-action='more']")){M.shown+=b,$();return}if(i.target.closest("[data-aud-action='close-detail']")){M.selectedFp=null,m();return}let K=i.target.closest("[data-aud-action='detail-ban']");if(K){d(K.dataset.audFp);return}let Q=i.target.closest("[data-aud-action='detail-safe']");if(Q){n(Q.dataset.audFp);return}let se=i.target.closest("[data-aud-action='flag']");if(se){i.stopPropagation(),s(se.dataset.audFp,se.dataset.audFlagged!=="true");return}let z=i.target.closest("[data-aud-action='kick']");if(z){i.stopPropagation(),a(z.dataset.audFp);return}let q=i.target.closest("[data-aud-action='unkick']");if(q){i.stopPropagation(),t(q.dataset.audFp);return}let h=i.target.closest("[data-aud-row]");if(!(h&&h.dataset.audFp===g)&&h&&!i.target.closest("button")){y(h.dataset.audFp);return}}))}function p(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",j()),l())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",p),p(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:15e3,tick:u}))})})()});var an=Se(()=>{(function(){"use strict";let c=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],f={ArrowUp:"\u25B2",ArrowDown:"\u25BC",ArrowLeft:"\u25C0",ArrowRight:"\u25B6",b:"B",a:"A"},o=2500,b=0,M=0,T=null;function B(){if(T)return T;let w=document.createElement("div");return w.className="admin-konami-hud",w.setAttribute("aria-hidden","true"),w.innerHTML=`
      <div class="admin-konami-hud-label">Konami</div>
      <div class="admin-konami-hud-keys"></div>
      <div class="admin-konami-hud-progress"></div>
    `,document.body.appendChild(w),T=w,w}function x(){if(b===0){T&&T.classList.remove("is-on");return}let w=B();w.classList.add("is-on");let g=w.querySelector(".admin-konami-hud-keys");g&&(g.innerHTML=c.map((I,C)=>`<span class="admin-konami-hud-key ${C<b?"is-filled":""}">${f[I]}</span>`).join(""));let R=w.querySelector(".admin-konami-hud-progress");if(R){let I=Math.round(b/c.length*100);R.style.width=I+"%"}}function j(w){b=0,M&&(clearTimeout(M),M=0),w||x()}function E(){M&&clearTimeout(M),M=setTimeout(()=>j(),o)}async function _(){try{let w=await window.csrfFetch("/admin/konami/trigger",{method:"POST"});if(!w.ok)throw new Error("HTTP "+w.status);window.showToast&&window.showToast(ServerI18n.t("konamiToastFired"),!0)}catch(w){console.warn("[konami] trigger failed:",w&&w.message),window.showToast&&window.showToast(ServerI18n.t("konamiToastFailed"),!1)}}document.addEventListener("keydown",w=>{let g=w.target;if(g&&(g.tagName==="INPUT"||g.tagName==="TEXTAREA"||g.isContentEditable))return;let R=c[b];if(!(w.key===R||R==="b"&&w.key.toLowerCase()==="b"||R==="a"&&w.key.toLowerCase()==="a")){b=w.key===c[0]?1:0,x(),b>0?E():M&&(clearTimeout(M),M=0);return}if(b++,x(),b>=c.length){j(!0),_();return}E()}),window.AdminKonami={trigger:_}})()});var sn=Se(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function f(n){return n==="default"?`<span class="hud-pill is-default">${ServerI18n.t("fontTypeDefault")}</span>`:n==="enabled"?`<span class="hud-pill is-lime">${ServerI18n.t("fontsPillOn")}</span>`:n==="system"?`<span class="hud-pill">${ServerI18n.t("fontsPillSystem")}</span>`:`<span class="hud-pill">${ServerI18n.t("fontsPillOff")}</span>`}function o(){let n=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,d=n?'<input type="file" id="adminFontFileInput" accept=".ttf,.otf,.woff2" class="hidden" />':"";return`
      <div id="sec-fonts" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("font")}</h2>
          <p class="admin-ui-page-note">
            ${ServerI18n.t("fontsPageNote")}
          </p>
        </div>
        <div class="hud-page-grid-2-wide">
          <!-- Left: font table -->
          <div class="hud-page-stack" style="gap:0">
            <div class="hud-table" id="fontsTable">
              <div class="hud-table-head">
                <span>${ServerI18n.t("fontsColFamily")}</span>
                <span>${ServerI18n.t("fontsColFoundry")}</span>
                <span>${ServerI18n.t("fontsColWeight")}</span>
                <span>${ServerI18n.t("fontsColSize")}</span>
                <span>${ServerI18n.t("fontsColFormat")}</span>
                <span style="text-align:right">${ServerI18n.t("ulStatus")}</span>
              </div>
              <div id="adminFontList">
                <div class="hud-table-row" style="grid-template-columns: 1fr;">
                  <span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("loadingFonts")}</span>
                </div>
              </div>
              <div class="hud-table-foot" style="padding:14px 16px;display:flex;align-items:center;gap:10px;">
                ${n?`<label for="adminFontFileInput" class="admin-ui-action admin-font-upload-action" style="cursor:pointer" title="${c(ServerI18n.t("uploadFont"))}">${ServerI18n.t("uploadFont")}</label>${d}`:""}
                <span id="fontsTotalSize" style="margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted);letter-spacing:0.12em">${ServerI18n.t("fontsTotalPlaceholder")}</span>
              </div>
            </div>
            <div id="adminFontEmptyStateHost"></div>
            ${n?`
            <div class="admin-ui-card admin-fonts-upload-card" id="adminFontDropWrap" style="margin-top:12px">
              <div class="admin-ui-monolabel" style="margin-bottom:8px">${ServerI18n.t("fontsUploadCustomLabel")}</div>
              <div
                id="adminFontDrop"
                class="admin-fonts-drop"
                role="button"
                tabindex="0"
                aria-label="${c(ServerI18n.t("uploadFont"))}"
              >
                <div class="admin-fonts-drop-icon">\u2B06</div>
                <div class="admin-fonts-drop-title">${ServerI18n.t("fontsDropTitle")}</div>
                <div class="admin-fonts-drop-hint">${ServerI18n.t("fontsDropHint")}</div>
                <div id="adminFontDropStatus" class="admin-fonts-drop-status" hidden></div>
              </div>
              <div id="adminFontUploadError" class="admin-font-upload-error" hidden></div>
            </div>`:""}
          </div>

          <!-- Right: preview + metadata panels -->
          <div class="hud-page-stack" style="gap:16px">
            <div class="hud-inspector" style="min-height:auto">
              <div class="hud-inspector-head">
                <h3 class="admin-fonts-panel-title" id="fontsPreviewFamily">Noto Sans TC</h3>
              </div>
              <div style="padding:16px;display:flex;flex-direction:column;gap:8px">
                <div id="fontsPreviewHeadline" style="font-size:34px;font-weight:700;line-height:1.2;color:var(--color-text-strong)">${ServerI18n.t("fontsPreviewHeadline")}</div>
                <div id="fontsPreviewLatin" style="font-size:20px;color:var(--color-text-muted)">${ServerI18n.t("fontsPreviewLatin")}</div>
                <div style="padding:10px;background:color-mix(in srgb, var(--color-bg-deep) 65%, transparent);border-radius:4px;font-size:13px;color:var(--color-text-strong)">
                  <div id="fontsPreviewCJK">${ServerI18n.t("fontsPreviewCJK")}</div>
                  <div style="margin-top:6px;font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">
                    U+6C38 U+548C U+5B89 U+5EB7${ServerI18n.t("uiListSep")}${ServerI18n.t("fontsPreviewCJKNote")}
                  </div>
                </div>
              </div>
            </div>

            <!-- 2026-09-07 \u8A2D\u8A08\u7A3F 08 \xB7 T2\uFF1A
                 \xB7 \u5B50\u96C6\u5316\u5361\u539F\u672C\u756B\u4E00\u689D\u5BEB\u6B7B 38% \u7684\u9032\u5EA6\u689D\uFF0C\u52A0\u4E0A ORIG \xB7 N \u5B57\u578B /
                   SUBSET \xB7 ~38%\u2014\u2014\u7A0B\u5F0F\u78BC\u8A3B\u89E3\u81EA\u5DF1\u5BEB\u8457\u300Cnot real data\u300D\u3002\u800C\u4E14
                   \u5B50\u96C6\u5316\u6839\u672C\u4E0D\u662F\u81EA\u52D5\u7684\uFF1A\u5B83\u662F\u6BCF\u500B\u5B57\u578B\u5404\u81EA\u6309\u4E00\u6B21\u7684\u52D5\u4F5C
                   \uFF08POST /admin/fonts/<name>/subset\uFF09\u3002\u6539\u6210\u8B1B\u771F\u8A71\u4E26\u6307\u8DEF\u3002
                 \xB7 \u300CCDN DELIVERY \xB7 \u4EA4\u4ED8\u72C0\u614B\u300D\u6574\u5F35\u9000\u5834\uFF1AHIT RATE\uFF0FP95 TTFB\uFF0F
                   REQ/24H \u4E09\u500B id \u5F9E\u4F86\u6C92\u6709\u4EFB\u4F55\u7A0B\u5F0F\u5BEB\u904E\u503C\uFF0CEDGE \u6C38\u9060\u5370
                   \u300CLOCAL\u300D\u3002\u6C92\u6709 CDN\uFF0C\u90A3\u5F35\u5361\u662F\u5728\u5BA3\u50B3\u4E0D\u5B58\u5728\u7684\u6771\u897F\u3002 -->
            <div class="hud-inspector" style="min-height:auto">
              <div class="hud-inspector-head">
                <h3 class="admin-fonts-panel-title">${ServerI18n.t("fontsSecSubsetting")}</h3>
              </div>
              <div style="padding:16px">
                <div style="font-size:13px;line-height:1.7;color:var(--color-text-strong)">${ServerI18n.t("fontsSubsetHowto")}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `}var b=null,M=[];function T(n,d){var l=document.getElementById("adminFontEmptyStateHost");if(!l)return;if((n||[]).some(i=>i.type==="uploaded")){l.innerHTML="";return}l.innerHTML="";var e=window.AdminEmpty.renderCustom({icon:"\u2302",title:ServerI18n.t("fontsEmptyTitle"),desc:ServerI18n.t("fontsEmptyDesc"),actionLabel:d?"\u21EA "+ServerI18n.t("uploadFont"):void 0,action:function(){var i=document.getElementById("adminFontFileInput");i&&i.click()},extra:ServerI18n.t("fontsSupportedFormats")+" "+window.AdminUtils.joinList(["WOFF2","WOFF","TTF","OTF"])});e.dataset.emptyKind="fonts",l.appendChild(e)}function B(n,d){let l=n.weight||"\u2014",p=n.sizeLabel||"\u2014",e=n.foundry==="System"||!n.foundry&&n.type==="system"?ServerI18n.t("fontsFoundrySystem"):n.foundry||(n.type==="default"?"Google / Noto":ServerI18n.t("fontsFoundryUploaded")),i=String(n.format||"").toUpperCase()==="SYS"?ServerI18n.t("fontsFoundrySystem"):n.format||"\u2014",r=n.status||n.type,v=`font-family: "${c(n.name)}", sans-serif;`,D=f(r),A=[];if(d){if(r!=="default"&&A.push(`<button class="admin-font-default-btn admin-ui-action" data-name="${c(n.name)}">${ServerI18n.t("fontsSetDefaultBtn")}</button>`),r!=="default"){let N=r==="enabled"||r==="system",K=N?ServerI18n.t("fontsToggleOff"):ServerI18n.t("fontsToggleOn");A.push(`<button class="admin-font-toggle-btn admin-ui-action" data-name="${c(n.name)}" data-enabled="${N?"true":"false"}">${K}</button>`)}n.type==="uploaded"&&(A.push(`<button class="admin-font-subset-btn admin-ui-action" data-name="${c(n.name)}" title="${c(ServerI18n.t("fontsSubsetBtnTitle"))}">${ServerI18n.t("fontsSubsetBtn")}</button>`),A.push(`<button class="admin-font-delete-btn admin-ui-action is-danger" data-name="${c(n.name)}">${c(ServerI18n.t("deleteBtn"))}</button>`))}return`<div class="hud-table-row" data-font="${c(n.name)}"><div class="min-w-0"><div style="font-size:16px;color:var(--color-text-strong);${v}" class="truncate">${c(n.name)}</div><div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;font-family:var(--font-mono)">${ServerI18n.t("fontsRowSample")}</div>`+(A.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${A.join("")}</div>`:"")+`</div><span style="font-size:13px;color:var(--color-text-strong)">${c(e)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">${c(l)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong)">${c(p)}</span><span class="hud-pill" style="text-transform:uppercase;justify-self:start">${c(i)}</span><div style="text-align:right">${D}</div></div>`}let x=null,j={latin:{label:"Latin",glyphs:"224",estSize:"48 KB"},latin_ext:{label:"Latin Ext",glyphs:"608",estSize:"120 KB"},cjk_common:{labelKey:"fontsSubsetLabelCjkCommon",glyphs:"20,992",estSize:"1.8 MB"},cjk_full:{labelKey:"fontsSubsetLabelCjkFull",glyphs:"29,810",estSize:"2.6 MB"},kana:{labelKey:"fontsSubsetLabelKana",glyphs:"352",estSize:"84 KB"},hangul:{labelKey:"fontsSubsetLabelHangul",glyphs:"11,400",estSize:"1.4 MB"}};async function E(){if(x)return x;try{let n=await fetch("/admin/fonts/subset/presets",{credentials:"same-origin"});return n.ok?(x=(await n.json()).presets||{},x):{}}catch{return{}}}function _(n){return!n||!Number.isFinite(n)?"\u2014":n<1024?n+" B":n<1024*1024?(n/1024).toFixed(1)+" KB":(n/(1024*1024)).toFixed(2)+" MB"}async function w(n){if(!window.HudConfirm){window.showToast?.(ServerI18n.t("fontsToastNeedsModal"),!1);return}let d=await E();if(!Object.keys(d).length){window.showToast?.(ServerI18n.t("fontsToastNoPresets"),!1);return}let l=new Set(["cjk_common","latin"]),p="",e=document.createElement("div");e.className="admin-font-subset-modal-body";let i=()=>{let D=Object.keys(d).map(N=>{let K=j[N]||{label:N,glyphs:"\u2014",estSize:"\u2014"},Q=K.labelKey?ServerI18n.t(K.labelKey):K.label,se=l.has(N);return`
          <label class="admin-font-subset-chip${se?" is-active":""}" data-subset-preset="${N}">
            <span class="admin-font-subset-chip-check">${se?"\u2713":""}</span>
            <span class="admin-font-subset-chip-label">${c(Q)}</span>
            <span class="admin-font-subset-chip-range">${c(d[N])}</span>
            <span class="admin-font-subset-chip-meta">${c(window.AdminUtils.joinList([ServerI18n.t("fontsGlyphCount",{n:K.glyphs}),K.estSize]))}</span>
          </label>`}).join("");e.innerHTML=`
        <div class="admin-font-subset-target">
          <span class="admin-font-subset-target-glyph">${ServerI18n.t("fontsSubsetTargetGlyph")}</span>
          <div>
            <div class="admin-ui-monolabel">${ServerI18n.t("mlFont")}</div>
            <div class="admin-font-subset-target-name">${c(n)}</div>
          </div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${window.AdminUtils.withNote(ServerI18n.t("fontsSubsetPresetsLabel"),ServerI18n.t("fontsSecPresets"))}</div>
          <div class="admin-font-subset-chips">${D}</div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsCustomRangeLabel")}${ServerI18n.t("fontsSecUnicodeRange")}</div>
          <textarea class="admin-font-subset-custom" data-subset-custom
            placeholder="U+4E00-9FFF, U+FF00-FFEF">${c(p)}</textarea>
          <div class="admin-font-subset-hint">${ServerI18n.t("fontsSubsetCustomHint")}</div>
        </div>
        <div class="admin-font-subset-warn">${ServerI18n.t("fontsSubsetWarn")}</div>`,e.querySelectorAll("[data-subset-preset]").forEach(N=>{N.addEventListener("click",K=>{K.preventDefault();let Q=N.dataset.subsetPreset;l.has(Q)?l.delete(Q):l.add(Q),i()})});let A=e.querySelector("[data-subset-custom]");A&&A.addEventListener("input",()=>{p=A.value})};if(i(),!await window.HudConfirm.open({icon:"\u2297",title:ServerI18n.t("fontsSubsetModalTitle"),subtitle:ServerI18n.t("cfmSubFontSubset"),severity:"warn",defaultFocus:"cancel",confirmLabel:ServerI18n.t("fontsSubsetGenerateBtn"),cancelLabel:ServerI18n.t("cancel"),body:e,width:540}))return;let v=[];if(l.forEach(D=>{d[D]&&v.push(d[D])}),p.trim()&&v.push(p.trim()),!v.length){window.showToast?.(ServerI18n.t("fontsToastNeedPresetOrRange"),!1);return}await g(n,v.join(","))}async function g(n,d){try{window.showToast?.(ServerI18n.t("fontsToastSubsetting",{name:n}),!0);let l=await window.csrfFetch(`/admin/fonts/${encodeURIComponent(n)}/subset`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({unicode_range:d})}),p=await l.json().catch(()=>({}));if(l.status===503){window.showToast?.(ServerI18n.t("fontsToastMissingFontTools"),!1);return}if(!l.ok){window.showToast?.(p.error||ServerI18n.t("fontsToastSubsetFailedHttp",{status:l.status}),!1);return}let e=p.saved_bytes||0,i=Math.round((p.saved_ratio||0)*100);window.showToast?.(ServerI18n.t("fontsToastSubsetDone",{name:n,before:_(p.original_size),after:_(p.new_size),pct:i}),!0),C()}catch(l){window.showToast?.(ServerI18n.t("fontsToastSubsetFailed",{msg:l.message||ServerI18n.t("fontsUnknownError")}),!1)}}async function R(n){try{let d=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"FontFamily",index:3,value:n})});if(!d.ok)throw new Error("HTTP "+d.status);b=n,window.showToast(ServerI18n.t("fontsSetDefaultToast",{name:n}),!0),C()}catch(d){console.error("[admin-fonts] set default failed:",d),window.showToast(ServerI18n.t("fontsSetDefaultFailed"),!1)}}async function I(n,d){try{let l=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(n)+"/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!d})});if(!l.ok)throw new Error("HTTP "+l.status);window.showToast(ServerI18n.t(d?"fontsToggleOffToast":"fontsToggleOnToast",{name:n}),!0),C()}catch(l){console.error("[admin-fonts] toggle failed:",l),window.showToast(ServerI18n.t("fontsToggleFailed"),!1)}}async function C(){var n=document.getElementById("adminFontList");if(!n)return;let d=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in;try{var l=await window.csrfFetch("/admin/fonts",{method:"GET"});if(!l.ok)throw new Error("HTTP "+l.status);var p=await l.json(),e=p.fonts||[];if(M=e,window.AdminTabs?.setTabCount?.("assets","fonts",e.length||""),T(e,d),e.length===0){n.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("noFontsUploaded")}</span></div>`,m(e);return}n.innerHTML=e.map(i=>B(i,d)).join(""),m(e),y()}catch(i){console.error("[admin-fonts] fetch failed:",i),n.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color: var(--color-ink-error)">${ServerI18n.t("loadFontsFailed")}</span></div>`,T([],d)}}async function $(n){try{let d=await n.slice(0,4).arrayBuffer(),l=new Uint8Array(d);return l[0]===0&&l[1]===1&&l[2]===0&&l[3]===0?"TTF":l[0]===79&&l[1]===84&&l[2]===84&&l[3]===79?"OTF":l[0]===119&&l[1]===79&&l[2]===70&&l[3]===50?"WOFF2":l[0]===116&&l[1]===114&&l[2]===117&&l[3]===101?"TTF":l[0]===116&&l[1]===116&&l[2]===99&&l[3]===102?"TTC":null}catch{return null}}function P(n,d){let l=document.getElementById("adminFontDropStatus");if(l){if(!n){l.textContent="",l.hidden=!0,l.classList.remove("is-good","is-bad");return}l.hidden=!1,l.textContent=n,l.classList.toggle("is-good",d==="good"),l.classList.toggle("is-bad",d==="bad")}}function L(n){let d=document.getElementById("adminFontUploadError");if(!d)return;if(!n){d.hidden=!0,d.innerHTML="";return}d.hidden=!1,d.innerHTML=`
      <div class="admin-error-panel" data-error-kind="font-upload">
        <div class="admin-error-panel-title">${ServerI18n.t("fontsUploadErrorTitle")}</div>
        <div class="admin-error-panel-desc">${c(n)}</div>
        <button type="button" class="admin-error-panel-cta" data-font-error-retry>${ServerI18n.t("fontsRetrySelectFile")}</button>
      </div>
    `;let l=d.querySelector("[data-font-error-retry]");l&&l.addEventListener("click",function(){let p=document.getElementById("adminFontFileInput");p&&p.click()})}async function k(n){if(!n)return;L("");let d=n.name.toLowerCase();if(!/\.(ttf|otf|woff2)$/.test(d)){window.showToast(ServerI18n.t("invalidFileType"),!1),P(ServerI18n.t("fontsExtNotSupportedShort"),"bad"),L(ServerI18n.t("fontsExtNotSupportedFull"));return}if(n.size>5*1024*1024){window.showToast(ServerI18n.t("fontsFileTooLarge"),!1),P(ServerI18n.t("fontsFileTooLarge"),"bad"),L(ServerI18n.t("fontsFileTooLargeFull"));return}let l=await $(n);if(!l){window.showToast(ServerI18n.t("fontsInvalidFontToast"),!1),P(ServerI18n.t("fontsMagicInvalid"),"bad"),L(ServerI18n.t("fontsMagicValidationFailed"));return}P(ServerI18n.t("fontsUploadValidated",{magic:l,size:(n.size/1024).toFixed(1)}),"good");try{var p=new FormData;p.append("fontfile",n);var e=await window.csrfFetch("/admin/upload_font",{method:"POST",body:p}),i=await e.json();e.ok?(window.showToast(i.message||ServerI18n.t("fontUploadFallback")),P(ServerI18n.t("fontsUploadedStatus",{filename:n.name}),"good"),L(""),await C()):(window.showToast(i.error||ServerI18n.t("uploadFailed"),!1),P(i.error||ServerI18n.t("uploadFailed"),"bad"),L(i.error||ServerI18n.t("fontsUploadFailedRetry")))}catch(r){console.error("[admin-fonts] upload error:",r),window.showToast(ServerI18n.t("uploadNetworkError"),!1),P(ServerI18n.t("fontsNetworkErrorShort"),"bad"),L(ServerI18n.t("fontsNetworkDisconnected"))}}function m(n){let d=document.getElementById("fontsTotalSize");d&&(d.textContent=ServerI18n.t("fontsTotalCount",{n:n.length}))}function y(){document.querySelectorAll("#adminFontList .hud-table-row[data-font]").forEach(n=>{n.addEventListener("click",d=>{if(d.target.closest(".admin-font-delete-btn"))return;let l=n.dataset.font,p=document.getElementById("fontsPreviewFamily"),e=document.getElementById("fontsPreviewHeadline"),i=document.getElementById("fontsPreviewLatin"),r=document.getElementById("fontsPreviewCJK");p&&(p.textContent=l);let v=`"${l}", sans-serif`;e&&(e.style.fontFamily=v),i&&(i.style.fontFamily=v),r&&(r.style.fontFamily=v)})})}async function u(){var n=document.getElementById("adminFontFileInput");if(n){var d=n.files&&n.files[0];if(!d){window.showToast(ServerI18n.t("selectTTFFile"),!1);return}await k(d),n.value=""}}function s(){let n=document.getElementById("adminFontDrop"),d=document.getElementById("adminFontFileInput");!n||!d||(n.addEventListener("click",l=>{l.target!==d&&d.click()}),n.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),d.click())}),["dragenter","dragover"].forEach(l=>{n.addEventListener(l,p=>{p.preventDefault(),p.stopPropagation(),n.classList.add("is-drag")})}),["dragleave","drop"].forEach(l=>{n.addEventListener(l,p=>{p.preventDefault(),p.stopPropagation(),n.classList.remove("is-drag")})}),n.addEventListener("drop",async l=>{let p=l.dataTransfer&&l.dataTransfer.files;p&&p[0]&&await k(p[0])}))}async function a(n){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("fontsDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteFont"),severity:"danger",bodyText:ServerI18n.t("deleteFontConfirm").replace("{name}",n),confirmLabel:ServerI18n.t("deleteBtn")}))try{var l=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(n),{method:"DELETE"}),p=await l.json();l.ok?(window.showToast(p.message||ServerI18n.t("fontDeleteFallback")),await C()):window.showToast(p.error||ServerI18n.t("deleteFailed"),!1)}catch(e){console.error("[admin-fonts] delete error:",e),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function t(){var n=document.getElementById("assets-grid");if(!(!n||document.getElementById("sec-fonts"))){n.insertAdjacentHTML("beforeend",o());var d=document.getElementById("adminFontFileInput");d&&d.addEventListener("change",u),s();var l=document.getElementById("adminFontList");l&&l.addEventListener("click",function(p){var e=p.target.closest(".admin-font-delete-btn");if(e){p.stopPropagation(),a(e.dataset.name);return}var i=p.target.closest(".admin-font-default-btn");if(i){p.stopPropagation(),R(i.dataset.name);return}var r=p.target.closest(".admin-font-toggle-btn");if(r){p.stopPropagation();let D=r.dataset.enabled==="true";I(r.dataset.name,D);return}var v=p.target.closest(".admin-font-subset-btn");v&&(p.stopPropagation(),w(v.dataset.name))}),fetch("/get_settings",{credentials:"same-origin"}).then(p=>p.ok?p.json():null).then(p=>{p&&Array.isArray(p.FontFamily)&&(b=p.FontFamily[3]||null)}).catch(()=>{}).finally(C)}}document.addEventListener("admin-route-mount",({detail:n})=>{n.route==="assets"&&t()}),document.addEventListener("admin-undo-applied",({detail:n})=>{!n||n.area!=="style"||!document.getElementById("sec-fonts")||fetch("/get_settings",{credentials:"same-origin"}).then(d=>d.ok?d.json():null).then(d=>{d&&Array.isArray(d.FontFamily)&&(b=d.FontFamily[3]||null)}).catch(()=>{}).finally(C)})})()});var on=Se(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let f="sec-scheduler",o=5e3,b=null;function M(u,s,a,t){return`
      <div class="admin-scheduler-msg-row" data-msg-index="${u}">
        <input type="text" placeholder="${x(ServerI18n.t("messageTextPlaceholder"))}"
          class="scheduler-msg-text admin-ui-input"
          value="${x(s)}" />
        <input type="color"
          class="scheduler-msg-color admin-ui-input"
          style="padding:2px;height:36px;cursor:pointer"
          value="${x(a||"#ffffff")}" title="Color" />
        <input type="number" min="12" max="200" placeholder="Size"
          class="scheduler-msg-size admin-ui-input"
          value="${t||48}" />
        <button type="button" class="admin-ui-action is-danger scheduler-remove-msg" title="${x(ServerI18n.t("remove"))}" aria-label="${x(ServerI18n.t("remove"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function T(u){var s=u==="active"?"is-success":u==="paused"?"is-warn":"is-muted";return'<span class="admin-ui-dot '+s+'" title="'+x(u)+'"></span>'}function B(u){let s=u.state==="paused",a=u.repeat_count===void 0?"\u2014":u.repeat_count===-1?"\u221E":String(u.repeat_count),t=u.repeat_count>0&&typeof u.remaining=="number"?String(u.repeat_count-u.remaining):"\u2014";return`
      <div class="admin-scheduler-job" data-job-id="${x(u.id)}">
        ${T(u.state)}
        <div>
          <div class="admin-scheduler-job-title">#${c(u.id)}</div>
          <div class="admin-scheduler-job-meta">${c(ServerI18n.t("schedulerMessages"))} ${u.messages?u.messages.length:"?"}</div>
        </div>
        <span class="admin-scheduler-job-val">${u.interval_sec??"?"}s</span>
        <span class="admin-scheduler-job-val">${c(t)}</span>
        <span class="admin-scheduler-job-val">${c(a)}</span>
        <div class="admin-scheduler-job-actions">
          <button type="button" class="admin-ui-action scheduler-job-toggle ${s?"is-primary":"is-warn"}"
            data-job-id="${x(u.id)}" data-action="${s?"resume":"pause"}">
            ${c(ServerI18n.t(s?"resumeJobBtn":"pauseJobBtn"))}
          </button>
          <button type="button" class="admin-ui-action is-danger scheduler-job-cancel"
            data-job-id="${x(u.id)}"
            title="${x(ServerI18n.t("cancelJobBtn"))}" aria-label="${x(ServerI18n.t("cancelJobBtn"))}">${window.AdminUtils.closeIcon}</button>
        </div>
      </div>`}function x(u){return c(u)}function j(){let u=document.querySelectorAll("#schedulerMessages [data-msg-index]"),s=[];return u.forEach(function(a){let t=a.querySelector(".scheduler-msg-text").value.trim(),n=a.querySelector(".scheduler-msg-color").value,d=parseInt(a.querySelector(".scheduler-msg-size").value,10)||48;t&&s.push({text:t,color:n,size:d})}),s}function E(u,s,a){let t=document.getElementById("schedulerMessages");if(!t)return;let n=t.children.length;t.insertAdjacentHTML("beforeend",M(n,u||"",s||"#ffffff",a||48))}function _(u){let s=u.closest("[data-msg-index]");s&&s.remove();let a=document.getElementById("schedulerMessages");a&&a.querySelectorAll("[data-msg-index]").forEach(function(t,n){t.dataset.msgIndex=n})}async function w(){let u=j();if(u.length===0){showToast(ServerI18n.t("schedulerNoMessages")||"Add at least one message",!1);return}let s=parseInt(document.getElementById("schedulerInterval").value,10);if(!s||s<1||s>3600){showToast(ServerI18n.t("schedulerBadInterval")||"Interval must be 1-3600 seconds",!1);return}let a=parseInt(document.getElementById("schedulerRepeat").value,10);if(isNaN(a)||a<-1||a>1e4){showToast(ServerI18n.t("schedulerBadRepeat")||"Repeat must be -1 to 10000",!1);return}let t=document.getElementById("schedulerCreateBtn");t&&(t.disabled=!0);try{let n=await csrfFetch("/admin/scheduler/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:u,interval_sec:s,repeat_count:a})}),d=await n.json();n.ok?(showToast(ServerI18n.t("schedulerCreated")||"Job created"),await L()):showToast(d.error||ServerI18n.t("schedulerCreateFailed"),!1)}catch(n){console.error("Scheduler create error:",n),showToast(ServerI18n.t("schedulerCreateFailed")||"Failed to create job",!1)}finally{t&&(t.disabled=!1)}}function g(u){return"msg"}function R(u){return{poll:"\u22B7",msg:"\u25C8",theme:"\u2756",mute:"\u2225",webhook:"\u21CC"}[u]||"\u25C8"}function I(u){return u.next_run_at?new Date(u.next_run_at*1e3).getHours():new Date().getHours()}function C(u){if(u.next_run_at){let s=new Date(u.next_run_at*1e3);return String(s.getHours()).padStart(2,"0")+":"+String(s.getMinutes()).padStart(2,"0")}return"--:--"}function $(u){let s=u.id||"job",a=Array.isArray(u.messages)?u.messages.length:null;return a!=null?ServerI18n.t("schJobDesc",{id:s,n:a}):"#"+s}function P(u){let s=document.querySelector("[data-sch-timeline]");if(!s)return;let a=[],t=new Date().getHours();for(let d=0;d<24;d++){let l=d>=Math.max(0,t-1)&&d<=Math.min(23,t+2);a.push('<div class="admin-sch-timeline-hour'+(l?" is-peak":"")+'">'+String(d).padStart(2,"0")+"</div>")}let n=(u||[]).map(function(d){let l=g(d),p=R(l),e=d.state!=="paused";return'<div class="admin-sch-timeline-row'+(e?"":" is-off")+'"><div class="admin-sch-timeline-row-time">'+c(C(d))+'</div><div class="admin-sch-timeline-row-body"><span class="admin-sch-evt-icon is-'+l+'">'+p+'</span><span class="admin-sch-evt-desc">'+c($(d))+"</span>"+(!1?'<span class="admin-sch-evt-conflict">\u26A0 '+ServerI18n.t("schConflict")+"</span>":"")+'<span class="admin-sch-evt-state'+(e?" is-on":"")+'">'+ServerI18n.t(e?"uiOn":"uiOff")+"</span></div></div>"}).join("");s.innerHTML='<div class="admin-sch-timeline-head"><div class="admin-sch-timeline-head-label">'+ServerI18n.t("schHour")+'</div><div class="admin-sch-timeline-hours">'+a.join("")+"</div></div>"+n}async function L(){let u=document.getElementById("schedulerJobsList"),s=document.getElementById("schedulerJobsCount");if(u)try{let a=await csrfFetch("/admin/scheduler/list",{method:"GET"});if(!a.ok){u.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",s&&(s.textContent="\u2014");return}let t=await a.json();if(!Array.isArray(t.jobs)){u.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",s&&(s.textContent="\u2014");return}s&&(s.textContent=ServerI18n.t("schItemCount",{n:t.jobs.length})),P(t.jobs);let n=document.querySelector("[data-sch-meta]");if(n){let d=new Date().toISOString().slice(0,10);n.textContent=ServerI18n.t("schTodayMeta",{date:d,n:t.jobs.length})}if(t.jobs.length===0){u.innerHTML="";let d=window.AdminEmpty.render("scheduler");d.dataset.emptyKind="scheduler",u.appendChild(d);return}u.innerHTML='<div class="admin-scheduler-jobs-head"><span></span><span>'+c(ServerI18n.t("schJobsHeadMsg"))+"</span><span>"+c(ServerI18n.t("schColInterval"))+"</span><span>"+c(ServerI18n.t("schColSent"))+"</span><span>"+c(ServerI18n.t("schColRepeat"))+"</span><span></span></div>"+t.jobs.map(B).join("")}catch(a){console.error("Scheduler fetch error:",a),u.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadJobsError"))+"</div>"}}async function k(u,s){try{let a=await csrfFetch("/admin/scheduler/"+encodeURIComponent(s),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:u})}),t=await a.json();a.ok?(showToast(s==="pause"?ServerI18n.t("jobPaused"):ServerI18n.t("jobResumed")),await L()):showToast(t.error||ServerI18n.t("actionFailed"),!1)}catch(a){console.error("Scheduler toggle error:",a),showToast(ServerI18n.t("actionFailed"),!1)}}async function m(u){try{let s=await csrfFetch("/admin/scheduler/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:u})}),a=await s.json();s.ok?(showToast(ServerI18n.t("schedulerCancelled")||"Job cancelled"),await L()):showToast(a.error||ServerI18n.t("cancelFailed"),!1)}catch(s){console.error("Scheduler cancel error:",s),showToast(ServerI18n.t("cancelFailed"),!1)}}function y(){let u=document.getElementById("settings-grid");if(!u||document.getElementById(f))return;u.insertAdjacentHTML("beforeend",`
      <details id="${f}" class="admin-dsp2-fold lg:col-span-2">
        <summary class="admin-ui-page-title" data-i18n="tabExtScheduler">${ServerI18n.t("tabExtScheduler")}</summary>
        <div class="admin-scheduler-page hud-page-stack">
        <div class="admin-ui-page-head">
          <p class="admin-ui-page-note">
            ${ServerI18n.t("schPageNote")}
          </p>
        </div>

        <!-- \u4ECA\u5929\u7684 24 \u5C0F\u6642\u6642\u9593\u8EF8\uFF1A\u770B\u5F97\u51FA\u6392\u7A0B\u5728\u4E00\u5929\u88E1\u7684\u5206\u5E03\u8207\u91CD\u758A\u3002
             2026-12-22\u300C7 \u5929\u884C\u4E8B\u66C6\u300D\u9000\u5834\u2014\u2014\u5F8C\u7AEF\u6C92\u6709\u9010\u65E5\u6392\u7A0B\uFF0C\u5B83\u53EA\u662F\u628A
             \u6240\u6709\u6392\u7A0B\u756B\u5728\u4ECA\u5929\u90A3\u4E00\u6B04\u3002\u53EA\u5269\u4E00\u7A2E\u6AA2\u8996\uFF0C\u5207\u63DB\u9215\u4E5F\u4E00\u4F75\u62FF\u6389\u3002 -->
        <div class="admin-ui-toolbar admin-sch-toolbar">
          <span class="admin-ui-summary admin-sch-meta" data-sch-meta>\u2014</span>
        </div>
        <div class="admin-sch-timeline" data-sch-timeline></div>

        <!-- Create job form -->
        <div class="admin-ui-card">
          <div class="admin-ui-monolabel" style="margin-bottom:10px">+ ${ServerI18n.t("schAddLabel")}</div>
          <div class="admin-scheduler-form-stack">
            <div>
              <div class="admin-ui-monolabel" style="margin-bottom:6px">${ServerI18n.t("schMessages")}</div>
              <div id="schedulerMessages" class="admin-scheduler-message-stack"></div>
              <button type="button" id="schedulerAddMsg" class="admin-ui-action admin-sch-add-msg">${c(ServerI18n.t("addMessageBtn"))}</button>
            </div>
            <div class="admin-scheduler-config">
              <label>
                <span class="admin-ui-monolabel">${ServerI18n.t("schIntervalSec")}</span>
                <input id="schedulerInterval" type="number" value="10" min="1" max="3600" class="admin-ui-input" />
              </label>
              <label>
                <span class="admin-ui-monolabel">${ServerI18n.t("mlRepeat1")}</span>
                <input id="schedulerRepeat" type="number" value="-1" min="-1" max="10000" class="admin-ui-input" />
              </label>
              <div class="admin-scheduler-create-cell">
                <button type="button" id="schedulerCreateBtn" class="admin-ui-action is-primary admin-sch-create-btn">${c(ServerI18n.t("createBtn"))}</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Active jobs list -->
        <div class="admin-ui-card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
            <span class="admin-ui-monolabel">${ServerI18n.t("schJobsRunning")}</span>
            <span class="admin-ui-monolabel" style="margin-left:auto" id="schedulerJobsCount">\u2014</span>
          </div>
          <div id="schedulerJobsList" class="admin-scheduler-jobs">
            ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):c(ServerI18n.t("loadingJobs"))}
          </div>
        </div>
        </div>
      </details>
    `),E("","#ffffff",48);let s=document.getElementById("schedulerMessages");s&&s.addEventListener("click",function(d){let l=d.target.closest(".scheduler-remove-msg");l&&_(l)});let a=document.getElementById("schedulerAddMsg");a&&a.addEventListener("click",function(){E("","#ffffff",48)});let t=document.getElementById("schedulerCreateBtn");t&&t.addEventListener("click",w);let n=document.getElementById("schedulerJobsList");n&&n.addEventListener("click",function(d){let l=d.target.closest(".scheduler-job-toggle");if(l){k(l.dataset.jobId,l.dataset.action);return}let p=d.target.closest(".scheduler-job-cancel");p&&m(p.dataset.jobId)}),b||(b=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(f)},intervalMs:o,tick:L}),window.addEventListener("beforeunload",function(){b&&(b(),b=null)}))}document.addEventListener("admin-route-mount",({detail:u})=>{u.route==="system"&&u.leaf==="integrations"&&y()})})()});var rn=Se(()=>{(function(){"use strict";let c="admin-security-v2-page";var f=window.AdminUtils.escapeHtml;let o=null,b=!1,M=!1,T=0;function B(){let e=i=>ServerI18n.t(i);return`
        <div id="${c}" class="admin-security-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${e("security2PageTitle")}</h2>
          <p class="admin-ui-page-note">${e("security2PageNote")}</p>
        </div>

        <div class="admin-ui-group-label">${e("security2CardPasswordTitle")}</div>
        <div class="admin-ui-group">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${e("security2PwRowLabel")}
              <span class="sub">${e("security2PwDiscloseHint")}</span>
            </span>
            <span class="val">
              <button type="button" class="admin-ui-action" data-sec-disclose="sec2-pw-form">${e("security2SubmitChangePassword")}\u2026</button>
            </span>
          </div>
          <div class="admin-ui-group-row is-tall" data-sec-disclosure="sec2-pw-form" hidden>
            <form id="sec2-pw-form" class="admin-security-form" autocomplete="off">
              <label class="admin-security-field">
                <span class="admin-ui-monolabel">${ServerI18n.t("mlCurrent")}</span>
                <input id="sec2-pw-current" type="password" required autocomplete="current-password" class="admin-ui-input" />
              </label>
              <label class="admin-security-field">
                <span class="admin-ui-monolabel">${ServerI18n.t("mlNew8")}</span>
                <input id="sec2-pw-new" type="password" required minlength="8" autocomplete="new-password" class="admin-ui-input" />
                <div class="admin-security-strength">
                  <div class="admin-security-strength-bar"><span id="sec2-pw-meter" style="width:0%"></span></div>
                  <span id="sec2-pw-label" class="admin-ui-monolabel">\u2014</span>
                </div>
              </label>
              <label class="admin-security-field">
                <span class="admin-ui-monolabel">${ServerI18n.t("mlConfirm")}</span>
                <input id="sec2-pw-confirm" type="password" required autocomplete="new-password" class="admin-ui-input" />
              </label>
              <button type="submit" class="admin-ui-action is-primary admin-sec-action">${e("security2SubmitChangePassword")}</button>
            </form>
          </div>
          <div class="admin-ui-group-row">
            <span class="lbl">${e("security2CurrentSessionRowLabel")}</span>
            <span class="val" id="sec2-session-self-line">\u2014</span>
          </div>
        </div>

        <div class="admin-ui-group-label">${e("security2CardWsTokenTitle")}</div>
        <div class="admin-ui-group admin-security-ws">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${e("security2WsTokenToggleLabel")}
              <span class="sub" id="sec2-wsa-toggle-hint">${e("security2WsTokenToggleHint")}</span>
            </span>
            <span class="val">
              <span id="sec2-wsa-status" class="admin-ui-chip admin-sec-status-chip" role="status">${e("security2Loading")}</span>
              <input id="sec2-wsa-toggle" type="checkbox" class="admin-ui-checkbox" aria-label="${e("security2WsTokenToggleLabel")}" aria-describedby="sec2-wsa-toggle-hint sec2-wsa-connection-hint" disabled />
            </span>
          </div>
          <div class="admin-ui-group-row is-tall admin-security-ws-token-row">
            <input id="sec2-wsa-token" type="password" class="admin-ui-input admin-ui-grow" aria-label="${e("security2CardWsTokenTitle")}" placeholder="${e("security2NotConfigured")}" autocomplete="off" spellcheck="false" disabled />
            <span class="val">
              <button type="button" id="sec2-wsa-reveal" class="admin-ui-action admin-sec-token-action" aria-label="${e("security2WsAuthRevealLabel")}" aria-pressed="false" disabled>${e("security2WsAuthRevealLabel")}</button>
              <button type="button" id="sec2-wsa-copy" class="admin-ui-action admin-sec-token-action" disabled>${e("security2CopyButton")}</button>
              <button type="button" id="sec2-wsa-rotate" class="admin-ui-danger-btn" disabled>${e("security2RegenerateButton")}\u2026</button>
            </span>
          </div>
          <div class="admin-ui-group-row">
            <span class="lbl">${e("security2LastRotationLabel")}</span>
            <span class="val">
              <span id="sec2-wsa-lastrot" class="admin-security-timestamp">\u2014</span>
              <button type="button" id="sec2-wsa-save" class="admin-ui-action is-primary" disabled>${e("security2SaveButton")}</button>
            </span>
          </div>
        </div>
        <p id="sec2-wsa-disabled-warning" class="admin-ui-notice is-warn" role="status" hidden>${e("security2WsAuthDisabledWarning")}</p>
        <p id="sec2-wsa-draft-hint" class="admin-ui-notice is-warn" role="status" hidden>${e("security2WsAuthDraftHint")}</p>
        <p id="sec2-wsa-saving-hint" class="admin-ui-notice" role="status" hidden>${e("security2WsAuthSavingHint")}</p>
        <p id="sec2-wsa-load-error" class="admin-ui-notice is-danger" role="alert" hidden>${e("security2WsAuthLoadFailed")}</p>
        <p id="sec2-wsa-connection-hint" class="admin-ui-page-note">${e("security2WsAuthConnectionHint")}</p>
        <details class="admin-security-ws-migration">
          <summary>${e("security2WsAuthMigrationTitle")}</summary>
          <ol>
            <li>${e("security2WsAuthMigrationPrepare")}</li>
            <li>${e("security2WsAuthMigrationDesktop")}</li>
            <li>${e("security2WsAuthMigrationEnable")}</li>
            <li>${e("security2WsAuthMigrationVerify")}</li>
          </ol>
        </details>

        <div class="admin-ui-group-label">${e("security2CardIpTitle")}</div>
        <div class="admin-ui-group">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${e("security2IpToggleLabel")}
              <span class="sub" id="sec2-ip-status-line">\u2014</span>
            </span>
            <span class="val">
              <span id="sec2-ip-dot" class="admin-ui-dot is-amber"></span>
              <span id="sec2-ip-status-chip" class="admin-ui-chip admin-sec-status-chip">${e("security2Loading")}</span>
              <input id="sec2-ip-toggle" type="checkbox" class="admin-ui-checkbox" />
            </span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <textarea id="sec2-ip-entries" class="admin-ui-input admin-ui-grow" rows="3" spellcheck="false" placeholder="127.0.0.1/32"></textarea>
          </div>
          <div class="admin-ui-group-row">
            <span class="lbl">${e("security2CurrentIpLabel")}</span>
            <span class="val">
              <span id="sec2-ip-current" class="admin-security-timestamp">\u2014</span>
              <button type="button" id="sec2-ip-save" class="admin-ui-action is-primary">${e("security2SaveButton")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row">
            <span class="lbl">${e("security2CardAuditTitle")}</span>
            <span class="val"><a href="#/history/audit" class="admin-ui-action">${e("security2ViewFullLogLink")}</a></span>
          </div>
        </div>

        <div class="admin-ui-group-label">${e("security2CardCorsTitle")}</div>
        <div class="admin-ui-group">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${e("security2CorsOriginsRowLabel")}
              <span class="sub" id="sec2-cors-origins-line">\u2014</span>
            </span>
            <textarea id="sec2-cors-origins" class="admin-ui-input" rows="2" spellcheck="false" placeholder="*"></textarea>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${e("security2CorsCredentialsToggleLabel")}
              <span class="sub" id="sec2-cors-credentials-line">\u2014</span>
            </span>
            <span class="val">
              <span id="sec2-cors-cred-dot" class="admin-ui-dot is-lime"></span>
              <input id="sec2-cors-credentials" type="checkbox" class="admin-ui-checkbox" />
            </span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${e("security2CorsMethodsLabel")}<span class="sub" id="sec2-cors-methods-line">\u2014</span></span>
            <span class="val">
              <input id="sec2-cors-methods" type="text" class="admin-ui-input" spellcheck="false" placeholder="GET, POST, DELETE, PATCH, OPTIONS" />
              <button type="button" id="sec2-cors-save" class="admin-ui-action is-primary">${e("security2SaveButton")}</button>
            </span>
          </div>
        </div>

        <div class="admin-ui-group-label">HTTPS / TLS</div>
        <div class="admin-ui-group">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${e("security2StatusLabel")}
              <span class="sub">${e("security2TlsRecommendationNote")}</span>
            </span>
            <span class="val">
              <span class="admin-ui-dot" id="sec2-tls-dot"></span>
              <span id="sec2-tls-status">\u2014</span>
            </span>
          </div>
          <div class="admin-ui-group-row">
            <span class="lbl">${e("security2HstsLabel")}</span>
            <span class="val" id="sec2-hsts-status">\u2014</span>
          </div>
        </div>

        <div class="admin-ui-danger-label">${e("security2CardDangerTitle")}</div>
        <div class="admin-ui-group is-danger">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${e("security2RevokeApiTokensTitle")}
              <span class="sub">${e("security2RevokeApiTokensDesc")}</span>
            </span>
            <span class="val"><button type="button" class="admin-ui-danger-btn" data-sec-danger="revoke-tokens">${e("security2RevokeButton")}\u2026</button></span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${e("security2RevokeFireTokenTitle")}
              <span class="sub">${e("security2RevokeFireTokenDesc")}</span>
            </span>
            <span class="val"><button type="button" class="admin-ui-danger-btn" data-sec-danger="revoke-firetoken">${e("security2RevokeButton")}\u2026</button></span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${e("security2ResetWsTokenTitle")}
              <span class="sub">${e("security2ResetWsTokenDesc")}</span>
            </span>
            <span class="val"><button type="button" class="admin-ui-danger-btn" data-sec-danger="reset-ws">${e("security2RegenerateButton")}\u2026</button></span>
          </div>
        </div>
      </div>`}function x(e){if(!e)return 0;let i=0;e.length>=8&&i++,e.length>=12&&i++;let r=(/[a-z]/.test(e)?1:0)+(/[A-Z]/.test(e)?1:0)+(/\d/.test(e)?1:0)+(/[^\w]/.test(e)?1:0);return r>=2&&i++,r>=3&&i++,Math.min(4,i)}function j(e){let i=document.getElementById("sec2-pw-meter"),r=document.getElementById("sec2-pw-label");if(!i||!r)return;let v=x(e),D=[0,25,50,75,100],A=["","is-bad","is-warn","is-warn","is-good"],N=["\u2014",ServerI18n.t("security2PwWeak"),ServerI18n.t("security2PwFair"),ServerI18n.t("security2PwGood"),ServerI18n.t("security2PwStrong")];i.style.width=D[v]+"%",i.className=A[v],r.textContent=N[v]}async function E(e){e.preventDefault();let i=document.getElementById("sec2-pw-current").value,r=document.getElementById("sec2-pw-new").value,v=document.getElementById("sec2-pw-confirm").value;if(!i||!r||!v){window.showToast&&showToast(ServerI18n.t("security2ToastFillAllFields"),!1);return}if(r.length<8){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMinLength"),!1);return}if(r!==v){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMismatch"),!1);return}try{let D=await window.csrfFetch("/admin/change_password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:i,new_password:r,confirm_password:v})}),A=await D.json().catch(()=>({}));D.ok?(window.showToast&&showToast(ServerI18n.t("security2ToastPasswordChanged"),!0),document.getElementById("sec2-pw-form").reset(),j(""),A.reauthenticate&&window.AdminSessionExpired?.open()):window.showToast&&showToast(A.error||ServerI18n.t("security2ToastChangeFailed"),!1)}catch(D){console.error("Password change error:",D),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function _(){let e=++T,i=document.getElementById("sec2-wsa-status");M=!0,w(!0),i.textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0;try{let r=await fetch("/admin/ws-auth",{credentials:"same-origin"});if(!r.ok)throw new Error(r.status);let v=await r.json();if(e!==T)return!1;o={require_token:!!v.require_token,token:v.token||""},document.getElementById("sec2-wsa-toggle").checked=!!v.require_token,document.getElementById("sec2-wsa-token").value=v.token||"",i.textContent=v.require_token?ServerI18n.t("security2StatusEnabled"):ServerI18n.t("security2StatusDisabled"),i.className="admin-ui-chip admin-sec-status-chip "+(v.require_token?"is-active":""),document.getElementById("sec2-wsa-load-error").hidden=!0,I();let D=localStorage.getItem("ws-auth-last-rotation");return document.getElementById("sec2-wsa-lastrot").textContent=D?new Date(parseInt(D,10)).toLocaleString():"\u2014",!0}catch{return e!==T||(o=null,w(!0),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-load-error").hidden=!1,i.textContent=ServerI18n.t("security2LoadFailed"),i.className="admin-ui-chip is-danger admin-sec-status-chip"),!1}finally{e===T&&(M=!1,w(b||!o),b||I())}}function w(e){["toggle","token","save","rotate","copy","reveal"].forEach(i=>{document.getElementById("sec2-wsa-"+i).disabled=e}),document.querySelector('[data-sec-danger="reset-ws"]')?.toggleAttribute("disabled",e)}function g(){return b||M||!o?!1:(b=!0,++T,w(!0),document.getElementById("sec2-wsa-status").textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-saving-hint").hidden=!1,!0)}function R(){if(b=!1,document.getElementById("sec2-wsa-saving-hint").hidden=!0,w(M||!o),o&&!M){let e=document.getElementById("sec2-wsa-status");e.textContent=ServerI18n.t(o.require_token?"security2StatusEnabled":"security2StatusDisabled"),e.className="admin-ui-chip admin-sec-status-chip "+(o.require_token?"is-active":""),I()}}function I(){if(b||M||!o)return;document.getElementById("sec2-wsa-disabled-warning").hidden=o.require_token;let e=document.getElementById("sec2-wsa-toggle").checked!==o.require_token||document.getElementById("sec2-wsa-token").value.trim()!==o.token;document.getElementById("sec2-wsa-draft-hint").hidden=!e}function C(e){return String(e||"").split(/\n+/).map(i=>i.trim()).filter(Boolean)}function $(e){return String(e||"").split(",").map(i=>i.trim().toUpperCase()).filter(Boolean)}function P(e,i){let r=document.getElementById(e);r&&(r.textContent=i==null||i===""?"\u2014":String(i))}async function L(){try{let e=await fetch("/admin/security/settings",{credentials:"same-origin"}),i=await e.json().catch(()=>({}));if(!e.ok)throw new Error(i.error||e.status);let r=i.ip_allowlist||{},v=i.cors||{},D=i.tls||{},A=!!r.enabled,N=Array.isArray(r.entries)?r.entries:[],K=document.getElementById("sec2-ip-dot"),Q=document.getElementById("sec2-ip-status-chip"),se=document.getElementById("sec2-ip-toggle"),z=document.getElementById("sec2-ip-entries");K&&(K.classList.toggle("is-lime",A),K.classList.toggle("is-amber",!A)),Q&&(Q.textContent=A?ServerI18n.t("security2IpRestricted"):ServerI18n.t("security2StatusDisabled"),Q.className="admin-ui-chip admin-sec-status-chip "+(A?"is-active":"is-warn")),se&&(se.checked=A),z&&(z.value=N.join(`
`)),P("sec2-ip-current",r.current_ip||"\u2014"),P("sec2-ip-status-line",A?ServerI18n.t("security2IpStatusEnabled",{n:N.length}):ServerI18n.t("security2IpStatusDisabled"));let q=Array.isArray(v.origins)?v.origins:["*"],h=Array.isArray(v.methods)?v.methods:[],S=document.getElementById("sec2-cors-origins"),U=document.getElementById("sec2-cors-credentials"),O=document.getElementById("sec2-cors-methods"),W=document.getElementById("sec2-cors-cred-dot");S&&(S.value=q.join(`
`)),U&&(U.checked=!!v.supports_credentials),O&&(O.value=h.join(", ")),W&&(W.classList.toggle("is-lime",!v.supports_credentials),W.classList.toggle("is-amber",!!v.supports_credentials)),P("sec2-cors-origins-line",q.join(", ")),P("sec2-cors-credentials-line",v.supports_credentials?"true":"false"),P("sec2-cors-methods-line",h.join(", "));let Z=D.hsts_enabled?ServerI18n.t("security2HstsConfigured",{header:D.hsts_header||"Strict-Transport-Security"}):ServerI18n.t("security2NotConfigured");P("sec2-hsts-status",Z)}catch(e){console.error("Security settings load error:",e);let i=document.getElementById("sec2-ip-status-chip");i&&(i.textContent=ServerI18n.t("security2LoadFailed"),i.className="admin-ui-chip is-danger admin-sec-status-chip")}}async function k(e){let i={};if(e==="ip")i.ip_allowlist={enabled:!!document.getElementById("sec2-ip-toggle")?.checked,entries:C(document.getElementById("sec2-ip-entries")?.value||"")};else if(e==="cors"){let r=C(document.getElementById("sec2-cors-origins")?.value||"");i.cors={origins:r.length?r:["*"],supports_credentials:!!document.getElementById("sec2-cors-credentials")?.checked,methods:$(document.getElementById("sec2-cors-methods")?.value||"")}}try{let r=await window.csrfFetch("/admin/security/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(i)}),v=await r.json().catch(()=>({}));if(!r.ok){window.showToast&&showToast(v.error||ServerI18n.t("security2ToastSaveFailed"),!1);return}window.showToast&&showToast(ServerI18n.t("security2ToastSecuritySettingsSaved"),!0),await L()}catch(r){console.error("Security settings save error:",r),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function m(){if(b||M||!o)return;let e=document.getElementById("sec2-wsa-toggle").checked,i=document.getElementById("sec2-wsa-token").value.trim();if(e&&!i){window.showToast&&showToast(ServerI18n.t("security2ToastTokenRequiredWhenEnabled"),!1);return}if(g())try{let r=await window.csrfFetch("/admin/ws-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({require_token:e,token:i})}),v=await r.json().catch(()=>({}));r.ok?await _()&&window.showToast&&showToast(ServerI18n.t("security2ToastWsAuthSaved"),!0):window.showToast&&showToast(v.error||ServerI18n.t("security2ToastSaveFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{R()}}async function y(){if(!(b||M||!o||!await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("security2ResetWsTokenTitle"),subtitle:ServerI18n.t("cfmSubRotateWsToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("security2RotateConfirmBody"),confirmLabel:ServerI18n.t("security2GenerateNewTokenLabel")}))&&g())try{let i=await window.csrfFetch("/admin/ws-auth/rotate",{method:"POST"}),r=await i.json().catch(()=>({}));if(i.ok){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}await _()&&window.showToast&&showToast(ServerI18n.t("security2ToastNewTokenGenerated"),!0)}else window.showToast&&showToast(r.error||ServerI18n.t("security2ToastRegenerateFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{R()}}function u(){let e=document.getElementById("sec2-wsa-token").value;if(!e){window.showToast&&showToast(ServerI18n.t("security2ToastTokenEmpty"),!1);return}window.AdminUtils.copyText(e,ServerI18n.t("security2ToastCopied"))}function s(){let e=document.getElementById("sec2-wsa-token");e.type=e.type==="password"?"text":"password";let i=e.type==="text",r=document.getElementById("sec2-wsa-reveal");r.setAttribute("aria-pressed",String(i)),r.textContent=ServerI18n.t(i?"security2WsAuthHideLabel":"security2WsAuthRevealLabel"),r.setAttribute("aria-label",r.textContent)}async function a(e){if(e==="reset-ws"&&(b||M||!o))return;let i={"revoke-tokens":{confirm:ServerI18n.t("security2ConfirmRevokeApiTokens"),url:"/admin/security/revoke-api-tokens",ok:v=>ServerI18n.t("security2ToastApiTokensRevoked",{n:v.revoked||0})},"revoke-firetoken":{confirm:ServerI18n.t("security2ConfirmRevokeFireToken"),url:"/admin/integrations/fire-token/revoke",ok:()=>ServerI18n.t("security2ToastFireTokenRevoked")},"reset-ws":{confirm:ServerI18n.t("security2ConfirmResetWsToken"),url:"/admin/ws-auth/rotate",ok:()=>ServerI18n.t("security2ToastWsTokenReset")}}[e];if(!(!i||!await window.HudConfirm?.open({icon:"\u26A0",title:i.title||ServerI18n.t("security2ConfirmDefaultTitle"),subtitle:i.subtitle||ServerI18n.t("cfmSubSecurityAction"),severity:i.severity||"warn",defaultFocus:"cancel",body:i.confirm,confirmLabel:i.confirmLabel||ServerI18n.t("security2ConfirmDefaultLabel")}))&&!(e==="reset-ws"&&!g()))try{let v=await window.csrfFetch(i.url,{method:"POST"}),D=await v.json().catch(()=>({}));if(!v.ok){window.showToast&&showToast(D.error||ServerI18n.t("security2ToastActionFailed"),!1);return}if(e==="reset-ws"){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}if(!await _())return}window.showToast&&showToast(i.ok(D),!0)}catch(v){console.error("Security danger action error:",v),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{e==="reset-ws"&&R()}}function t(){let e=document.getElementById("sec2-session-self-line");if(e){let v=(navigator.userAgent||"").match(/(Chrome|Firefox|Safari|Edg|Opera)\/[\d.]+/),D=navigator.platform||navigator.userAgentData?.platform||"",A=v?v[0].split("/")[0]:"Browser";e.textContent=ServerI18n.t("security2SessionSelfLine",{browser:A,platform:D})}let i=document.getElementById("sec2-tls-dot"),r=document.getElementById("sec2-tls-status");if(i&&r){let v=location.protocol==="https:";i.classList.add(v?"is-lime":"is-crimson"),r.textContent=v?ServerI18n.t("security2TlsEnabledHttps"):ServerI18n.t("security2TlsDisabledHttp")}}function n(){let e=document.getElementById("sec2-pw-form");e&&e.addEventListener("submit",E);let i=document.getElementById("sec2-pw-new");i&&i.addEventListener("input",r=>j(r.target.value)),document.getElementById("sec2-wsa-save")?.addEventListener("click",m),document.getElementById("sec2-wsa-rotate")?.addEventListener("click",y),document.getElementById("sec2-wsa-copy")?.addEventListener("click",u),document.getElementById("sec2-wsa-reveal")?.addEventListener("click",s),document.getElementById("sec2-wsa-toggle")?.addEventListener("change",I),document.getElementById("sec2-wsa-token")?.addEventListener("input",I),document.getElementById("sec2-ip-save")?.addEventListener("click",()=>k("ip")),document.getElementById("sec2-cors-save")?.addEventListener("click",()=>k("cors")),document.querySelectorAll("[data-sec-disclose]").forEach(r=>{r.addEventListener("click",()=>{let v=document.querySelector(`[data-sec-disclosure="${r.dataset.secDisclose}"]`);v&&(v.hidden=!v.hidden,r.setAttribute("aria-expanded",v.hidden?"false":"true"),v.hidden||document.getElementById("sec2-pw-current")?.focus())})}),document.querySelectorAll("[data-sec-danger]").forEach(r=>{r.dataset.secBound!=="1"&&(r.dataset.secBound="1",r.addEventListener("click",()=>a(r.dataset.secDanger)))}),t(),_(),L()}function d(){let e=document.querySelector(".admin-dash-grid"),i=document.getElementById(c);if(!e||!i)return;let r=(e.dataset.activeLeaf||e.dataset.activeRoute)==="security";i.style.display=r?"":"none",!(!r||i.dataset.bound)&&(i.dataset.bound="1",n())}function l(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",B()),d())}function p(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",l),document.addEventListener("admin-route-applied",d),l())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",p):p()})()});var ln=Se(()=>{(function(){"use strict";let c="admin-backup-v2-page",o=(ee,te)=>ServerI18n.t(ee,te),b=ee=>window.AdminUtils.escapeHtml(ee),M=["full","settings","assets","records","audit"],T={full:"backupKindFull",settings:"backupKindSettings",assets:"backupKindAssets",records:"backupKindRecords",audit:"backupKindAudit"},B=[["live","historyV2RangeLive"],["1h","historyV2Range1h"],["24h","historyV2Range24h"],["today","sessionsBucketToday"],["yest","sessionsBucketYesterday"],["7d","historyV2Range7d"],["custom","historyV2RangeCustom"]],x=[["24h","historyV2Range24h"],["7d","historyV2Range7d"],["all","backupAuditRangeAll"]];function j(ee,te){return ee.map(([de,ue])=>`<option value="${de}"${de===te?" selected":""}>${b(o(ue))}</option>`).join("")}function E(ee,te,de){return`<label class="admin-ui-group-row" for="${ee}">
            <span class="lbl">${b(o(te))}${de?`<span class="sub" id="${de}"></span>`:""}</span>
            <span class="val"><input type="checkbox" class="admin-ui-checkbox" id="${ee}" /></span>
          </label>`}function _(){return`
      <div id="${c}" class="admin-backup-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${b(o("backupPageTitle"))}</h2>
          <p class="admin-ui-page-note">${b(o("backupPageNote"))}</p>
        </div>

        <div class="admin-ui-group" data-zone="export">
          <label class="admin-ui-group-row" for="bk2-kind">
            <span class="lbl">${b(o("backupExportWhat"))}</span>
            <span class="val">
              <select id="bk2-kind" class="admin-ui-select">
                ${M.map(ee=>`<option value="${ee}">${b(o(T[ee]))}</option>`).join("")}
              </select>
            </span>
          </label>

          <div data-bk2-kind="full">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${b(o("backupPackContentList"))}
                <span class="sub" id="bk2-pack-summary">${b(o("backupCalculatingSize"))}</span>
              </span>
            </div>
            ${E("bk2-pack-include-credentials","backupIncludeCredentials")}
            ${E("bk2-pack-include-records","backupIncludeRecords","bk2-records-size")}
          </div>

          <div data-bk2-kind="settings" hidden>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${b(o("backupSettingsSnapshotDesc"))}</span>
            </div>
          </div>

          <div data-bk2-kind="assets" hidden>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${b(o("backupAssetContentList"))}
                <span class="sub" id="bk2-assets-summary">${b(o("backupCalculatingAssetSize"))}</span>
              </span>
            </div>
          </div>

          <div data-bk2-kind="records" hidden>
            <label class="admin-ui-group-row" for="bk2-rec-range">
              <span class="lbl">${b(o("backupRecordsRange"))}</span>
              <span class="val"><select id="bk2-rec-range" class="admin-ui-select">${j(B,"24h")}</select></span>
            </label>
            <div class="admin-ui-group-row" id="bk2-rec-custom" hidden>
              <span class="lbl">${b(o("historyV2RangeCustom"))}</span>
              <span class="val">
                <input class="admin-ui-input" type="datetime-local" id="bk2-rec-from" aria-label="${b(o("historyV2From"))}" />
                <input class="admin-ui-input" type="datetime-local" id="bk2-rec-until" aria-label="${b(o("historyV2Until"))}" />
              </span>
            </div>
            <label class="admin-ui-group-row" for="bk2-rec-format">
              <span class="lbl">${b(o("backupRecordsFormat"))}</span>
              <span class="val"><select id="bk2-rec-format" class="admin-ui-select">
                <option value="csv">CSV</option><option value="json">JSON</option><option value="srt">SRT</option>
              </select></span>
            </label>
            ${E("bk2-rec-polls","backupRecordsPolls")}
            ${E("bk2-rec-blocked","backupRecordsBlocked")}
            ${E("bk2-rec-pii","backupRecordsPii")}
          </div>

          <div data-bk2-kind="audit" hidden>
            <label class="admin-ui-group-row" for="bk2-audit-range">
              <span class="lbl">${b(o("backupRecordsRange"))}
                <span class="sub">${b(o("backupAuditNote"))}</span>
              </span>
              <span class="val"><select id="bk2-audit-range" class="admin-ui-select">${j(x,"24h")}</select></span>
            </label>
          </div>

          <div class="admin-ui-group-row">
            <span class="lbl"><span class="sub" id="bk2-export-status" role="status" aria-live="polite"></span></span>
            <span class="val">
              <button type="button" id="bk2-download" class="admin-ui-action is-primary">${b(o("backupDownloadBtn"))}</button>
            </span>
          </div>
        </div>

        <details class="admin-dsp2-fold admin-backup-fold" id="bk2-restore-fold">
          <summary class="admin-ui-page-title">${b(o("backupGroupRestore"))}</summary>
          <div class="admin-ui-group" data-zone="restore">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${b(o("backupRestorePick"))}
                <span class="sub">${b(o("backupRestoreNote"))}</span>
              </span>
              <span class="val">
                <input id="bk2-restore-file" type="file" accept=".json,.tar.gz,.tgz,application/json,application/gzip,application/x-gzip" class="admin-ui-input" aria-label="${b(o("backupRestorePick"))}" />
                <button type="button" id="bk2-restore-dryrun" class="admin-ui-action">${b(o("backupDryRunBtn"))}</button>
                <button type="button" id="bk2-restore-apply" class="admin-ui-danger-btn" disabled title="${b(o("backupApplyDisabledTitle"))}">${b(o("backupApplyBtn"))}</button>
              </span>
            </div>
            <div class="admin-ui-group-row"><pre id="bk2-restore-out" class="admin-backup-diff" hidden></pre></div>
          </div>
        </details>

        <details class="admin-dsp2-fold admin-backup-fold" id="bk2-danger-fold">
          <summary class="admin-ui-page-title">${b(o("backupGroupDanger"))}</summary>
          <div class="admin-ui-group is-danger" data-zone="danger">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${b(o("backupSecClearHistory"))}
                <span class="sub">${b(o("backupClearHistoryDesc"))}</span>
              </span>
              <span class="val">
                <button type="button" id="bk2-clear-history" class="admin-ui-danger-btn">${b(o("backupClearBtn"))}</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${b(o("backupSecFactoryReset"))}
                <span class="sub">${b(o("backupFactoryResetDesc"))}</span>
              </span>
              <span class="val">
                <input id="bk2-factory-confirm" type="text" class="admin-ui-input" placeholder="reset" autocomplete="off" spellcheck="false" aria-label="${b(o("backupEnterResetToConfirm"))}" />
                <button type="button" id="bk2-factory-reset" class="admin-ui-danger-btn" disabled>${b(o("backupFactoryResetBtn"))}</button>
              </span>
            </div>
          </div>
        </details>
      </div>`}function w(ee,te){window.showToast&&window.showToast(ee,te)}function g(ee){let te=document.getElementById("bk2-export-status");te&&(te.textContent=ee||"")}function R(ee){let te=ee||0;return te<1024*1024?Math.max(1,Math.round(te/1024))+" KB":(te/(1024*1024)).toFixed(1)+" MB"}function I(ee,te){let de=URL.createObjectURL(ee),ue=document.createElement("a");ue.href=de,ue.download=te,document.body.appendChild(ue),ue.click(),ue.remove(),setTimeout(()=>URL.revokeObjectURL(de),4e3)}function C(ee){window.location.href=ee}function $(){return new Date().toISOString().replace(/[:.]/g,"-")}function P(){return document.getElementById("bk2-kind")?.value||"full"}function L(ee){document.querySelectorAll(`#${c} [data-bk2-kind]`).forEach(te=>{te.hidden=te.dataset.bk2Kind!==ee}),g(""),ee==="records"&&i()}async function k(){let ee=document.getElementById("bk2-pack-summary"),te=document.getElementById("bk2-records-size");if(ee)try{let de=await fetch("/admin/backup/manifest",{credentials:"same-origin"});if(!de.ok){ee.textContent=o("backupPreviewUnavailable");return}if(m=await de.json(),y(),te){te.textContent=o("backupSizeOnly",{size:R((m.options||{}).records)});let ue=u((m.oversized||[]).filter(_e=>_e.option==="records"));ue&&(te.textContent+=" "+ue)}}catch{ee.textContent=o("backupPreviewFailedNetwork")}}let m=null;function y(){let ee=document.getElementById("bk2-pack-summary");if(!ee||!m)return;let te=m,de=!!document.getElementById("bk2-pack-include-records")?.checked,ue=(te.total_bytes||0)+(de&&(te.options||{}).records||0),_e=o("backupPackSizeSummary",{count:te.file_count||0,size:R(ue)});ue>67108864&&(_e+=" "+o("backupPackOverRestoreLimit"));let F=u((te.oversized||[]).filter(G=>!G.option));F&&(_e+=" "+F),ee.textContent=_e}function u(ee){if(!ee.length)return"";let te=ee.map(de=>window.AdminUtils.withNote(String(de.path||"").split("/").pop(),R(de.size)));return o("backupOversizedSkipped",{files:window.AdminUtils.joinList(te)})}async function s(){let ee=document.getElementById("bk2-assets-summary");if(ee)try{let te=await fetch("/admin/backup/assets/manifest",{credentials:"same-origin"});if(!te.ok){ee.textContent=o("backupAssetPreviewUnavailable");return}let de=await te.json();ee.textContent=o("backupPackSizeSummary",{count:de.file_count||0,size:R(de.total_bytes)})}catch{ee.textContent=o("backupAssetPreviewFailedNetwork")}}function a(){let ee=new URLSearchParams;document.getElementById("bk2-pack-include-credentials")?.checked&&ee.set("include_credentials","1"),document.getElementById("bk2-pack-include-records")?.checked&&ee.set("records","1");let te=ee.toString();C("/admin/backup/export"+(te?"?"+te:"")),g(o("backupDownloadingFullSnapshot"))}function t(){C("/admin/backup/assets/export"),g(o("backupDownloadingAssetPack"))}async function n(){try{let ee=await fetch("/get_settings",{credentials:"same-origin"});if(!ee.ok)throw new Error(String(ee.status));let te=await ee.json(),de=["password","token","secret","hash"],ue={};Object.keys(te||{}).forEach(F=>{de.some(G=>F.toLowerCase().includes(G))||(ue[F]=te[F])});let _e=JSON.stringify({exported_at:new Date().toISOString(),version:1,settings:ue},null,2);I(new Blob([_e],{type:"application/json"}),"danmu-settings-"+$()+".json"),g(o("backupSettingsSnapshotDownloaded"))}catch{g(o("backupSnapshotFailed")),w(o("backupSnapshotFailed"),!1)}}function d(){let ee=document.getElementById("bk2-rec-range")?.value||"24h",te=new URLSearchParams({format:document.getElementById("bk2-rec-format")?.value||"csv",rawText:"1",polls:document.getElementById("bk2-rec-polls")?.checked?"1":"0",masked:document.getElementById("bk2-rec-blocked")?.checked?"1":"0",metadata:document.getElementById("bk2-rec-pii")?.checked?"1":"0"});if(ee==="live")return te.set("range","live"),te;let de=new Date,ue;if(ee==="custom"){if(ue=new Date(document.getElementById("bk2-rec-from")?.value||""),de=new Date(document.getElementById("bk2-rec-until")?.value||""),!(ue<de))throw new Error(o("historyV2InvalidRange"))}else if(ee==="today"||ee==="yest")ue=new Date(de.getFullYear(),de.getMonth(),de.getDate()),ee==="yest"&&(de=new Date(ue),ue.setDate(ue.getDate()-1));else{let _e={"1h":1,"24h":24,"7d":168}[ee]||24;ue=new Date(de.getTime()-_e*36e5)}return te.set("since",ue.toISOString()),te.set("until",de.toISOString()),te}async function l(ee){let te=await fetch("/admin/history/selection?"+ee,{credentials:"same-origin",cache:"no-store"});if(!te.ok){let de=await te.json().catch(()=>({})),ue=de&&de.error;throw new Error(ue&&String(ue).startsWith("historyV2")?o(ue):"HTTP "+te.status)}return te}let p=0,e=null;function i(){let ee=++p;clearTimeout(e);let te=document.getElementById("bk2-rec-custom");te&&(te.hidden=document.getElementById("bk2-rec-range")?.value!=="custom"),g(""),e=setTimeout(async()=>{try{let de=d();de.set("preview","1");let ue=await(await l(de)).json();if(ee!==p)return;g(ue.count?o("historyV2Coverage",{count:ue.count,first:new Date(ue.first).toLocaleString(ServerI18n.dateLocale?.()),last:new Date(ue.last).toLocaleString(ServerI18n.dateLocale?.())}):o("historyV2NoMatchingRecords"))}catch(de){ee===p&&g(de.message)}},250)}async function r(){p++,clearTimeout(e);try{let ee=d(),te=await l(ee),de=await te.blob(),ue=Number(te.headers.get("X-Record-Count"))||0;I(de,"danmu-history-"+$()+"."+ee.get("format")),g(o("historyV2ToastExported",{n:ue}))}catch(ee){g(o("historyV2ToastExportFailed",{msg:ee.message})),w(o("historyV2ToastExportFailed",{msg:ee.message}),!1)}}async function v(){try{let ee=await fetch("/admin/audit?limit=500",{credentials:"same-origin"});if(!ee.ok)throw new Error("HTTP "+ee.status);let te=await ee.json(),de=document.getElementById("bk2-audit-range")?.value||"24h",ue={"24h":24,"7d":168}[de],_e=ue?Date.now()/1e3-ue*3600:-1/0,F=(te.events||[]).filter(G=>Number(G.ts)>=_e);if(!F.length){g(o("auditNothingToExport"));return}window.AdminUtils.downloadAuditJson(F),g(o("auditToastExported",{n:F.length}))}catch(ee){g(o("historyV2ToastExportFailed",{msg:ee.message}))}}function D(){let ee=P();ee==="full"?a():ee==="assets"?t():ee==="settings"?n():ee==="records"?r():ee==="audit"&&v()}function A(ee){return typeof ee.arrayBuffer=="function"?ee.arrayBuffer().then(te=>new Uint8Array(te)):new Promise((te,de)=>{let ue=new FileReader;ue.onload=()=>te(new Uint8Array(ue.result)),ue.onerror=()=>de(ue.error),ue.readAsArrayBuffer(ee)})}function N(ee){if(typeof TextDecoder=="function")return new TextDecoder().decode(ee);let te="";for(let de=0;de<ee.length;de++)te+=String.fromCharCode(ee[de]);try{return decodeURIComponent(escape(te))}catch{return te}}function K(ee){let te=[],de=null,ue=0,_e=(F,G)=>{let V="";for(let ne=F;ne<G&&ee[ne];ne++)V+=String.fromCharCode(ee[ne]);return V};for(;ue+512<=ee.length&&!ee.subarray(ue,ue+512).every(ne=>ne===0);){let F=_e(ue+345,ue+500),G=(F?F+"/":"")+_e(ue,ue+100),V=parseInt(_e(ue+124,ue+136).trim()||"0",8)||0;if(te.push(G),G==="manifest.json")try{de=JSON.parse(N(ee.subarray(ue+512,ue+512+V)))}catch{de=null}ue+=512+Math.ceil(V/512)*512}return{names:te,manifest:de}}let Q=["emojis/","stickers/","sounds/"];function se(ee){let{names:te,manifest:de}=K(ee),ue=de&&de.tool;if(ue==="danmu-fire asset backup")return"assets";if(ue==="danmu-fire backup")return"full";let _e=te.filter(F=>F!=="manifest.json");return _e.length&&_e.every(F=>Q.some(G=>F.startsWith(G)))?"assets":"full"}async function z(ee){let te=await A(ee.slice(0,2));if(te[0]===31&&te[1]===139){if(typeof DecompressionStream!="function"||typeof ee.stream!="function")return"full";try{let ue=ee.stream().pipeThrough(new DecompressionStream("gzip")),_e=new Uint8Array(await new Response(ue).arrayBuffer());return se(_e)}catch{return"full"}}if(!N(await A(ee.slice(0,64))).trimStart().startsWith("{"))return null;try{let ue=JSON.parse(N(await A(ee)));if(!ue||typeof ue!="object"||Array.isArray(ue))return null;if(ue.settings&&typeof ue.settings=="object"&&!Array.isArray(ue.settings))return"settings";let _e=Object.keys(ue);return _e.length&&_e.every(F=>/^[A-Z]/.test(F))?"settings":null}catch{return null}}let q={file:null,kind:null,settings:null};function h(ee){let te=document.getElementById("bk2-restore-out");te&&(te.hidden=!1,te.textContent=Array.isArray(ee)?ee.join(`
`):String(ee))}function S(ee){let te=document.getElementById("bk2-restore-apply");te&&(te.disabled=!ee,te.title=o(ee?"backupApplyEnabledTitle":"backupApplyDisabledTitle"))}function U(){q.file=null,q.kind=null,q.settings=null,S(!1)}let O={unsafe_path:"backupSkipUnsafePath",not_backup_file:"backupSkipNotBackupFile",admin_password:"backupSkipAdminPassword",read_failed:"backupSkipReadFailed",plugin_upload_disabled:"backupSkipPluginUploadDisabled",webhook_no_credentials:"backupSkipWebhookNoCredentials",webhook_invalid:"backupSkipWebhookInvalid",credential_invalid:"backupSkipCredentialInvalid",webhook_store_mismatch:"backupSkipWebhookStoreMismatch",too_large:"backupSkipTooLarge",bad_content:"backupSkipBadContent"},W={webhook_updated:"backupMergeWebhookUpdated",webhook_kept:"backupMergeWebhookKept",unreadable_file_kept:"backupMergeUnreadableKept",fire_token_legacy_ignored:"backupMergeFireTokenLegacy",ws_auth_turned_off:"backupMergeWsAuthOff"};function Z(ee){return!ee||!ee.length?[]:["",o("backupMergedHeader")].concat(ee.map(te=>{let de=te&&W[te.code];return"  "+te.path+"\uFF1A"+(de?o(de):te.reason)}))}function ae(ee){return!ee||!ee.length?[]:["",o("backupOutSkipped",{n:ee.length})].concat(ee.map(te=>{let de=te&&O[te.code];return"  "+te.path+"\uFF1A"+(de?o(de):te.reason)}))}function re(ee){let te=ee&&ee.errors||[];return te.length?te.map(de=>"  "+de):[JSON.stringify(ee||{},null,2)]}async function me(){let ee=document.getElementById("bk2-restore-file"),te=ee&&ee.files&&ee.files[0];if(U(),!te){w(o("backupRestorePickFirst"),!1);return}let de=await z(te);if(!de){h(o("backupRestoreUnknown"));return}if(de!=="settings"&&te.size>67108864){h(o("backupFileTooLarge"));return}let ue=o("backupRestoreDetected",{kind:o(T[de])});return de==="settings"?he(te,ue):$e(te,de,ue)}async function he(ee,te){try{let de=JSON.parse(N(await A(ee))),ue=de.settings||de;if(!ue||typeof ue!="object"||Array.isArray(ue))throw new Error(o("backupSettingsMustBeObject"));let _e=await fetch("/get_settings",{credentials:"same-origin"}),F=_e.ok?await _e.json():{},G=[];Object.keys(ue).forEach(V=>{let ne=JSON.stringify(F[V]),fe=JSON.stringify(ue[V]);ne!==fe&&(ne===void 0?G.push("+ "+V+": "+fe):G.push("~ "+V+": "+ne+" \u2192 "+fe))}),h([te,o("backupSettingsRestoreNote"),""].concat(G.length?G:[o("backupNoDiff")])),q.kind="settings",q.settings=ue,S(!0)}catch(de){h([te,o("backupParseFailedDetail",{msg:de&&de.message?de.message:String(de)})])}}function xe(ee){return ee==="assets"?"/admin/backup/assets/import":"/admin/backup/import"}async function $e(ee,te,de){let ue=new FormData;ue.append("file",ee);try{let _e=await window.csrfFetch(xe(te)+"?dry_run=true",{method:"POST",body:ue}),F=await _e.json().catch(()=>({}));if(!_e.ok||!F.ok){h([de,o("backupDryRunFailed")].concat(re(F)));return}let G=F.manifest||{},V=[de];te==="full"&&V.push(o("backupFullPackRestoreNote")),G.generated_at&&V.push(o("backupOutMadeAt",{when:new Date(G.generated_at*1e3).toLocaleString(ServerI18n.dateLocale?.())})),F.credentials==="omitted"&&V.push(o("backupCredentialsKept")),F.session_rules>0&&V.push(o("backupSessionRulesNote",{n:F.session_rules})),V.push("",o("backupOutWillWrite",{n:(F.members||[]).length})),(F.members||[]).forEach(ne=>V.push("  "+ne.path+" ("+(ne.size||0)+" B)")),V.push(...ae(F.skipped),...Z(F.merged)),h(V),q.file=ee,q.kind=te,S(!0)}catch(_e){h([de,o("backupDryRunErrorDetail",{msg:_e.message||""})])}}async function De(){if(!q.kind){w(o("backupDryRunFirst"),!1);return}let ee=q.kind,te={settings:["backupApplySettingsConfirmTitle","cfmSubRestoreSettings","backupApplySettingsConfirmBody","backupApplyBtn"],full:["backupApplyFullPackConfirmTitle","cfmSubRestorePack","backupApplyFullPackConfirmBody","backupApplyPackConfirmLabel"],assets:["backupApplyAssetPackConfirmTitle","cfmSubRestoreAssets","backupApplyAssetPackConfirmBody","backupApplyAssetPackConfirmTitle"]}[ee];if(await window.HudConfirm?.open({icon:"\u26A0",title:o(te[0]),subtitle:o(te[1]),severity:"danger",body:o(te[2]),confirmLabel:o(te[3])}))return ee==="settings"?X():ie(ee)}async function X(){try{let ee=await window.csrfFetch("/admin/settings/restore",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings:q.settings})}),te=await ee.json().catch(()=>({}));if(!ee.ok){h([o("backupSettingsApplyFailed"),JSON.stringify(te.details||te,null,2)]),w(o("backupSettingsApplyFailed"),!1);return}h([o("backupApplyCompleteHeader"),o("backupOutSettingsApplied",{n:(te.applied||[]).length})]),U(),w(o("backupSettingsApplied"),!0)}catch(ee){h(o("backupApplyErrorDetail",{msg:ee&&ee.message?ee.message:String(ee)})),w(o("backupNetworkError"),!1)}}async function ie(ee){let te=new FormData;te.append("file",q.file);try{let ue=await(await window.csrfFetch(xe(ee),{method:"POST",body:te})).json().catch(()=>({})),_e=[];if(ue.ok?(_e.push(o("backupApplyCompleteHeader"),o("backupOutApplied",{n:ue.applied||0})),ue.restart_required&&_e.push(o("backupRestartRequired")),ue.session_rules>0&&_e.push(o("backupSessionRulesNote",{n:ue.session_rules})),_e.push(...ae(ue.skipped),...Z(ue.merged))):(_e.push(o("backupApplyFailedHeader")),ue.restart_required&&_e.push(o("backupRestartRequired")),_e.push(...re(ue))),h(_e),ue.ok){let F=ee==="assets"?"backupAssetPackApplied":ue.restart_required?"backupPackAppliedRestartHint":"backupPackApplied";w(o(F,{n:ue.applied}),!0),U(),k(),s()}else w(o("backupApplyFailedHeader"),!1)}catch(de){w(o("backupApplyErrorToast",{msg:de.message||""}),!1)}}async function ce(){if(await window.HudConfirm?.open({icon:"\u2298",title:o("backupClearHistoryConfirmTitle"),subtitle:o("cfmSubClearHistory"),severity:"danger",body:o("backupClearHistoryConfirmBody"),confirmLabel:o("backupClearHistoryConfirmLabel")}))try{let te=await window.csrfFetch("/admin/history/clear",{method:"POST"});w(o(te.ok?"backupHistoryCleared":"backupClearFailed"),te.ok),te.ok&&k()}catch{w(o("backupNetworkError"),!1)}}function le(){let ee=document.getElementById("bk2-factory-confirm"),te=document.getElementById("bk2-factory-reset");!ee||!te||(ee.addEventListener("input",()=>{let de=ee.value.trim()==="reset";te.classList.toggle("is-ready",de),te.disabled=!de}),te.addEventListener("click",ve))}async function ve(){let ee=document.getElementById("bk2-factory-confirm"),te=document.getElementById("bk2-factory-reset");if((ee?.value||"").trim()!=="reset"){w(o("backupEnterResetToConfirm"),!1);return}if(await window.HudConfirm?.open({icon:"\u2298",title:o("backupSecFactoryReset"),subtitle:o("cfmSubFactoryReset"),severity:"danger",body:o("backupFactoryResetConfirmBody"),confirmLabel:o("backupFactoryResetConfirmLabel")}))try{te&&(te.disabled=!0);let ue=await window.csrfFetch("/admin/backup/factory-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:"reset"})}),_e=await ue.json().catch(()=>({}));if(!ue.ok||!_e.ok){w(o("backupFactoryResetFailed"),!1),te&&(te.disabled=!1);return}ee&&(ee.value=""),te&&(te.classList.remove("is-ready"),te.disabled=!0),w(o("backupFactoryResetDone"),!0),k()}catch{te&&(te.disabled=!1),w(o("backupFactoryResetNetworkError"),!1)}}function pe(){let ee=document.getElementById(c);document.getElementById("bk2-kind")?.addEventListener("change",te=>L(te.target.value)),document.getElementById("bk2-download")?.addEventListener("click",D),ee?.querySelector('[data-bk2-kind="records"]')?.addEventListener("change",i),document.getElementById("bk2-pack-include-records")?.addEventListener("change",y),document.getElementById("bk2-restore-file")?.addEventListener("change",()=>{U();let te=document.getElementById("bk2-restore-out");te&&(te.hidden=!0)}),document.getElementById("bk2-restore-dryrun")?.addEventListener("click",me),document.getElementById("bk2-restore-apply")?.addEventListener("click",De),document.getElementById("bk2-clear-history")?.addEventListener("click",ce),le(),k(),s()}function be(){let ee=/[?&]export=([a-z]+)/.exec(location.hash||""),te=document.getElementById("bk2-kind");!ee||!te||!M.includes(ee[1])||(te.value=ee[1],L(ee[1]))}function Ae(){let ee=document.querySelector(".admin-dash-grid"),te=document.getElementById(c);if(!ee||!te)return;let de=(ee.dataset.activeLeaf||ee.dataset.activeRoute)==="backup";te.style.display=de?"":"none",de&&(te.dataset.bound||(te.dataset.bound="1",pe()),be())}function Ce(){let ee=document.getElementById("settings-grid");!ee||document.getElementById(c)||(ee.insertAdjacentHTML("beforeend",_()),Ae())}function Ne(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",Ce),document.addEventListener("admin-route-applied",Ae),Ce())}window.AdminBackup={readTar:K,kindFromTar:se,detectKind:z},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ne):Ne()})()});var dn=Se(()=>{(function(){let c=o=>ServerI18n.t(o);function f(o,b,{act:M,order:T="votes",spotlight:B,liked:x=new Set,find:j="",unanswered:E=!1}){let _=B!==void 0,w=JSON.stringify([b,T,B,[...x],j,E,document.documentElement.lang]);if(o._snapshot===w)return;let g=o.contains(document.activeElement)&&document.activeElement.dataset.control;o._snapshot=w,o.replaceChildren();let R=b.filter(C=>_&&C.id===B||(!E||C.state!=="answered")&&(!j||C.text.toLowerCase().includes(j)));R.length||(o.textContent=b.length?ServerI18n.t("liveFeedNoMatches"):c("stageEmpty")),R.sort((C,$)=>_&&($.id===B)-(C.id===B)||$.pinned-C.pinned||(C.state==="answered")-($.state==="answered")||(T==="votes"?$.votes-C.votes:0)||$.created-C.created);for(let C of R){let m=function(y,u,s=!1){let a=document.createElement("button");a.type="button",a.dataset.control=C.id+u,a.textContent=y,a.disabled=s,a.onclick=()=>M(C.id,u,b),k.appendChild(a)};var I=m;let $=document.createElement("article"),P=document.createElement("strong");P.textContent=C.text;let L=document.createElement("small");_&&C.id===B&&($.className="is-projected"),L.textContent=[_&&C.id===B&&c("stageOnAir"),C.pinned&&c("stagePinned"),C.source==="slido"&&"Slido",C.state!=="open"&&c("stage"+C.state),C.copies>1&&"\xD7 "+C.copies].filter(Boolean).join(c("uiListSep")),$.append(P,L);let k=document.createElement("div");k.className="stage-line",_?(k.append(c("stageLikes")+" "+C.votes),m(c(C.pinned?"stageUnpin":"stagePin"),"pin"),m(c(B===C.id?"stageHide":"stageProject"),"project"),C.state!=="answered"&&m(c("stageanswered"),"answered"),C.state!=="later"&&m(c("stagelater"),"later"),C.state!=="open"&&m(c("stageReopen"),"open"),b.length>1&&m(c("stageMerge"),"merge")):m(c(x.has(C.id)?"stageLiked":"stageLike")+" "+C.votes,"vote",x.has(C.id)||C.state==="answered"),$.append(k),o.append($)}g&&Array.from(o.querySelectorAll("button")).find(C=>C.dataset.control===g)?.focus({preventScroll:!0})}window.StageBoard={render:f}})()});var cn=Se(()=>{(function(){let c=T=>ServerI18n.t(T),f=(T,B,x=!1)=>`<button type="button" data-stage="${T}" class="admin-ui-action${x?" is-danger":""}">${c("stage"+B)}</button>`,o=(T,B)=>`<details><summary><span>${c("stage"+T)}</span><small data-summary="${T}"></small></summary>${B}</details>`;function b(){return`<div class="stage-tools" id="stage-tools">
      <div class="stage-line admin-bc-v4__secondary">
        <button type="button" class="admin-ui-action" data-bc-clear data-i18n="broadcastClearScreenBtn">${ServerI18n.t("broadcastClearScreenBtn")}</button>
        ${f("discard","Discard")}${f("stop","Stop",!0)}
      </div>
      ${o("Rehearsal",`<p data-practice-note>${c("stagePracticeNote")}</p>
        <div class="stage-line">${f("rehearse","Begin")}${f("finish","Finish")}</div>
        <div data-samples hidden>
          <input data-sample-text aria-label="${c("stageSample")}" maxlength="120" value="${c("stageSample")}">
          <div class="stage-line">
            <label>${c("stageCrowd")} <select data-count><option>1</option><option>10</option><option>30</option><option>50</option></select></label>
            <label>${c("stageSize")} <input data-size type="number" min="16" max="120" value="48"></label>
            <input type="color" aria-label="${c("stageColor")}" value="#ffffff" data-color>
            <label><input data-effect type="checkbox"> ${c("stageEffect")}</label>
            ${f("sample","SendTest")}
          </div>
        </div>`)}
      ${o("Announce",`<p data-notice-note hidden></p><textarea data-notice maxlength="500" rows="2" aria-label="${c("stageAnnounce")}"></textarea>
        <div class="stage-line">
          <select data-kind aria-label="${c("stageMode")}"><option value="scroll">${c("stageFollow")}</option>
            <option value="local">${c("stageLocal")}</option><option value="top_fixed">${c("stageFixed")}</option></select>
          <span data-length>0 / 500</span>${f("notice","SendNow")}
        </div>`)}
      ${o("Board",`<label><input type="checkbox" data-stage="questions"> ${c("stageCollect")}</label>
        <p>${c("stageBoardNote")}</p>
        <div data-questions hidden>
          <div class="stage-line stage-filter">
            <input type="search" data-find aria-label="${c("stageFind")}" placeholder="${c("stageFind")}">
            <select data-sort aria-label="${c("stageSort")}"><option value="votes">${c("stageLikes")}</option><option value="recent">${c("stageLatest")}</option></select>
            <label><input type="checkbox" data-unanswered> ${c("stageUnanswered")}</label>
          </div>
          <p class="stage-board-full" data-board-full role="status" hidden></p>
          <div class="stage-list"></div>
        </div>`)}
      ${o("Density",`<label><input type="checkbox" data-auto> ${c("stageAdaptive")}</label>
        <p>${c("stageDensityNote")}</p>
        <div class="stage-line"><label>${c("stageExpiry")} <input data-age type="number" min="5" max="60" value="60"></label>
        ${f("density","Apply")}</div>`)}
    </div>`}function M(T,B){let x=k=>T.querySelector(k),j=x("[data-notice]"),E=x('[data-stage="notice"]'),_=T.closest(".admin-broadcast-page").querySelector("[data-pressure]"),w,g=!1;function R(){x("[data-length]").textContent=j.value.length+" / 500",E.disabled=g||!w||w.stopped||w.stage.rehearsing||!j.value.trim()}j.addEventListener("input",R),R();async function I(k,m="control"){try{let y=await window.csrfFetch("/admin/broadcast/"+m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(k)});if(y.status===409)return window.showToast?.(c("stageChanged"),!1),B();if(!y.ok)throw new Error;m==="send"?(j.value.trim()===k.text&&(j.value=""),window.showToast?.(c("stageSent"),!0)):k.action==="density"&&window.showToast?.(c("stageDone"),!0)}catch{window.showToast?.(c("stageFailed"),!1)}await B()}async function C(k,m,y){let u=w?.control_version??null,s;if(m==="merge"){let a=document.createElement("select");if(a.className="admin-ui-select",a.setAttribute("aria-label",c("stageMergeInto")),y.filter(t=>t.id!==k).forEach(t=>a.add(new Option(t.text,t.id))),!await window.HudConfirm.open({title:c("stageMergeInto"),body:a,confirmLabel:c("stageMerge"),defaultFocus:"cancel"}))return;s=a.value}return I({action:"question",id:k,operation:m,target:s,expected_version:u})}T.addEventListener("click",async k=>{let m=k.target.closest("[data-stage]");if(!m||!w)return;let y=m.dataset.stage,u=w?.control_version??null;if((y==="stop"||y==="discard")&&!await window.HudConfirm.open({titleText:m.textContent,severity:"danger",bodyText:c(y==="stop"?"stageStopNote":"stageDiscardNote"),confirmLabel:m.textContent}))return;let s={action:y,expected_version:u};if(y==="notice"){let a=j.value.trim();if(!a||g)return;let t=x("[data-kind]").value;g=!0,R();try{await I({text:a,expected_version:u,layout:t==="local"?"scroll":t,localOnly:t==="local"},"send")}finally{g=!1,R()}return}y==="sample"&&Object.assign(s,{count:Number(x("[data-count]").value),size:Number(x("[data-size]").value),text:x("[data-sample-text]").value||c("stageSample"),color:x("[data-color]").value,effect:x("[data-effect]").checked}),y==="questions"&&(s.enabled=m.checked),y==="density"&&Object.assign(s,{enabled:x("[data-auto]").checked,seconds:Number(x("[data-age]").value)}),m.disabled=!0;try{await I(s)}finally{m.disabled=!1,w&&L(w)}});function $(){if(!w)return;let k=w.stage;window.StageBoard.render(x(".stage-list"),k.questions,{act:C,order:x("[data-sort]").value,spotlight:k.spotlight,find:x("[data-find]").value.trim().toLowerCase(),unanswered:x("[data-unanswered]").checked})}x("[data-sort]").onchange=$,x("[data-find]").oninput=$,x("[data-unanswered]").onchange=$;let P;function L(k){if(!k?.stage)return;w=k;let m=k.stage,y=m.pending,u=k.queue_size+y.count;_.textContent=[k.stopped?c("stageStopped"):m.rehearsing?c("stageRehearsal"):"",m.confirmed!=null?c("stageConfirmed")+" "+m.confirmed+" / "+k.overlay_count:"",c("stageWaiting")+" "+u,y.count>(y.expiring||0)?c("stageEstimate")+" "+y.seconds+" s":"",y.expiring?c("stageExpiring")+" "+y.expiring:"",c("stageActive")+" "+y.active+" / "+(y.cap||"\u221E")].filter(Boolean).join(ServerI18n.t("uiListSep"));let s=_.closest(".admin-broadcast-page")?.querySelector("[data-bc-lost]");s&&(s.hidden=!y.lost,y.lost&&(s.querySelector("[data-bc-lost-text]").textContent=ServerI18n.t("stageLost",{n:y.lost}))),x('[data-stage="discard"]').disabled=!u,x('[data-stage="stop"]').disabled=!!k.stopped,x('[data-stage="rehearse"]').hidden=m.rehearsing,x('[data-stage="rehearse"]').disabled=!!k.stopped||!k.overlay_count||k.session?.status==="live",x('[data-stage="finish"]').hidden=!m.rehearsing,x("[data-samples]").hidden=!m.rehearsing,R();let a=k.stopped?c("stageStopped"):k.session?.status==="live"?c("stageLiveNote"):k.overlay_count?"":ServerI18n.t("uiDisplayNoClients");x("[data-practice-note]").textContent=!m.rehearsing&&a||c("stagePracticeNote");let t=k.stopped?c("stageStopped"):m.rehearsing?c("stageRehearsal"):k.mode==="standby"?c("stageStandbyNotice"):"";x("[data-notice-note]").hidden=!t,x("[data-notice-note]").textContent=t,x('[data-summary="Board"]').textContent=m.questions_enabled?(m.spotlight?c("stageOnAir")+ServerI18n.t("uiListSep"):"")+m.questions.length:ServerI18n.t("notifStateDisabled"),x('[data-summary="Density"]').textContent=m.adaptive?m.max_age+" s":ServerI18n.t("notifStateDisabled"),x('[data-stage="questions"]').checked=m.questions_enabled,x("[data-questions]").hidden=!m.questions_enabled;let n=x("[data-board-full]");if(n){let d=Number(m.questions_dropped)||0,l=(m.questions||[]).length>=(m.questions_max||200);n.hidden=!(m.questions_enabled&&d>0&&l),n.hidden||(n.textContent=ServerI18n.t("stageBoardFull",{max:m.questions_max||200,n:d}))}P!==String(m.adaptive)+m.max_age&&(x("[data-auto]").checked=m.adaptive,x("[data-age]").value=m.max_age,P=String(m.adaptive)+m.max_age),$()}return L}window.AdminStage={template:b,bind:M}})()});var un=Se(()=>{(function(){"use strict";let c="admin-broadcast-v2-page",f="/admin/broadcast/status",o="/admin/broadcast/toggle",b={mode:null},M=0,T=null,B,x,j;async function E(){let e=++M;try{let i=await fetch(f,{credentials:"same-origin"});if(!i.ok)return!1;let r=await i.json();return e!==M||!["live","standby"].includes(r.mode)?!1:(T=r.session||null,b=r,B?.(r),Number.isInteger(r.overlay_count)&&r.overlay_count>=0?j=r.overlay_count:_(e),w(),t(),!0)}catch{return!1}}async function _(e){let i=null;try{let r=await fetch("/overlay_status",{credentials:"same-origin"});if(r.ok){let v=(await r.json()).overlay_count;Number.isInteger(v)&&v>=0&&(i=v)}}catch{}e===M&&(j=i,w(),t())}function w(){document.dispatchEvent(new CustomEvent("admin-overlay-state",{detail:{session:T,live:b.mode==null?null:b.mode==="live",count:j,lost:b.stage?.pending?.lost??null}}))}async function g(e,i){try{let r=await window.csrfFetch(o,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:e,...i})});if(!r.ok){if(r.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),!1;let v=await r.json().catch(()=>({}));throw new Error(v&&v.error?v.error:`HTTP ${r.status}`)}return b={...b,...await r.json(),stopped:!1},B?.(b),M+=1,w(),!0}catch(r){return console.warn("[admin-broadcast] toggle failed:",r),window.showToast&&window.showToast(ServerI18n.t("broadcastToastToggleFailed",{msg:r&&r.message||""}),!1),!1}}function R(e,i){let r=e==null?"uiDisplayUnknown":e?i>0?"uiDisplayOn":"uiDisplayEnabled":"uiDisplayOff",v=i==null?ServerI18n.t("uiDisplayCountUnknown"):i===0?ServerI18n.t("uiDisplayNoClients"):ServerI18n.t("setupWizardReadyDisplayOk",{n:i});return window.AdminUtils.joinList([ServerI18n.t(r),v])}function I(e){return e?"broadcastBigPause":"broadcastBigResume"}async function C(e){let i=e?"standby":"live";if(!await E()||b.mode!==i||b.stage?.rehearsing)return window.showToast?.(ServerI18n.t("stageFailed"),!1),!1;let r={expected:i,expected_version:b.control_version},v=!!b.stopped,D=b.queue_size+(b.stage?.pending?.count||0);if(e&&(D||b.stopped)){let N=document.createElement("select");if(N.className="admin-ui-select",N.setAttribute("aria-label",ServerI18n.t("stageWaiting")),N.add(new Option(window.AdminUtils.joinList([ServerI18n.t("stageKeep"),D]),"play")),N.add(new Option(ServerI18n.t("stageDiscard"),"discard")),!await window.HudConfirm?.open({titleText:ServerI18n.t("stageResume"),body:D?N:ServerI18n.t("stageStopped"),confirmLabel:ServerI18n.t("stageResume")}))return!1;r.discard=N.value==="discard",r.resume=v}let A=await g(e?"live":"standby",r);return A||await E(),A&&window.showToast&&window.showToast(ServerI18n.t(e?"broadcastToastResumed":"broadcastToastPaused"),!0),t(),A}async function $(){return await E()?C(b.mode!=="live"):(window.showToast?.(ServerI18n.t("uiDisplayUnknown"),!1),!1)}async function P(){if(!b.control_version&&!await E()){window.showToast?.(ServerI18n.t("stageFailed"),!1);return}let e=b.control_version??null;if(await window.HudConfirm?.open({icon:"\u232B",title:ServerI18n.t("broadcastClearModalTitle"),subtitle:ServerI18n.t("cfmSubClearScreen"),severity:"danger",body:ServerI18n.t("broadcastClearModalBody"),confirmLabel:ServerI18n.t("broadcastClearScreenBtn")}))try{let r=await window.csrfFetch("/admin/overlay/clear",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_version:e})});if(r.status===409){window.showToast?.(ServerI18n.t("stageChanged"),!1),await E();return}r.ok?window.showToast&&showToast(ServerI18n.t("broadcastToastCleared"),!0):window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailedHttp",{status:r.status}),!1)}catch{window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailed"),!1)}}window.AdminOverlayControl={setDisplay:C,toggleDisplay:$,clearScreen:P,statusText:R,toggleKey:I};function L(){let e=i=>ServerI18n.t(i);return`
      <div id="${c}" class="admin-broadcast-page hud-page-stack lg:col-span-2" data-bc-state="unknown">
        <div class="admin-bc-v4__body">
          <div class="stage-console">
            <div class="stage-readout">
              <div class="admin-bc-v5__status-row" role="status" aria-live="polite">
                <span class="admin-bc-v4__statedot" data-bc-statedot></span>
                <span class="admin-bc-v5__status-label" data-bc-statelabel>\u2014</span>
              </div>
              <span data-pressure></span>
            </div>
            <button type="button" class="admin-ui-action is-primary admin-bc-v4__big" data-bc-big
                    disabled data-i18n="loading">${e("loading")}</button>
          </div>
          <p class="admin-bc-v5__lost" data-bc-lost role="status" hidden>
            <span data-bc-lost-text></span>
            <a class="admin-bc-v5__session-link" href="#/moderation/ratelimit"
               data-i18n="stageLostAdjust">${e("stageLostAdjust")}</a>
          </p>
          ${window.AdminStage?.template()||""}
          <div class="admin-bc-v5__session-ctx" data-bc-session-ctx hidden>
            <div class="admin-bc-v5__session-row">
              <span class="admin-bc-v5__session-id" data-bc-session-id>\u2014</span>
              <span class="admin-bc-v5__spacer"></span>
              <a class="admin-bc-v5__session-link" href="#/history/sessions"
                 data-i18n="broadcastManageSessionsLink">${e("broadcastManageSessionsLink")}</a>
            </div>
          </div>
        </div>
      </div>`}let k=0,m=!1,y=0,u=3e4;function s(){x&&window.EventSource&&x.readyState===window.EventSource.OPEN&&Date.now()-y<u||a()}async function a(){if(!m){m=!0,y=Date.now();try{!await E()&&b.mode==null&&(j=null,t())}finally{m=!1}}}function t(){let e=document.getElementById(c);if(!e)return;let i=b.mode==null?null:b.mode==="live",r=i&&j>0?"live":i===!1?"standby":"unavailable",v=(z,q)=>{z&&z.textContent!==q&&(z.textContent=q)};e.dataset.bcState=r;let D=e.querySelector("[data-bc-statedot]");D&&(D.dataset.state=r);let A=e.querySelector("[data-bc-statelabel]");A&&(v(A,R(i,j)),A.dataset.state=r);let N=e.querySelector("[data-bc-big]");N&&(N.disabled=i==null||!!b.stage?.rehearsing,N.dataset.i18n=N.disabled?j===void 0?"loading":"uiDisplayRetrying":I(i),b.stage?.rehearsing&&(N.dataset.i18n="stageRehearsal"),b.stopped&&(N.dataset.i18n="stageResume"),v(N,ServerI18n.t(N.dataset.i18n)));let K=T||{},Q=!!(K.id||K.name),se=e.querySelector("[data-bc-session-ctx]");se&&(se.hidden=!Q),Q&&v(e.querySelector("[data-bc-session-id]"),String(K.name||K.id))}function n(){let e=document.getElementById(c);e&&(B=window.AdminStage?.bind(e.querySelector("#stage-tools"),E),e.querySelector("[data-bc-big]")?.addEventListener("click",()=>C(b.mode!=="live")),e.querySelector("[data-bc-clear]")?.addEventListener("click",P))}function d(){let e=document.getElementById(c),i=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf,r=i==="overlay"||i==="broadcast";if(!document.hidden&&e&&(r||i==="live")?!x&&window.EventSource&&(x=new EventSource("/admin/broadcast/events"),x.onmessage=a):x&&(x.close(),x=null),e&&(e.style.display=r?"":"none"),!r&&i!=="live"||!e||document.hidden){clearInterval(k),k=0;return}t(),!k&&(a(),k=setInterval(s,5e3))}function l(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("afterbegin",L()),n(),d())}function p(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",l),document.addEventListener("admin-route-applied",d),document.addEventListener("visibilitychange",d),l())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",p):p()})()});var mn=Se(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function f(F,G){return window.ServerI18n?window.ServerI18n.t(F,G):F}let o=["keyword","regex","rate_limit","fingerprint"],b={keyword:"ulWord",regex:"ulRegex",rate_limit:"ulRate",fingerprint:"blkMatchFingerprint"},M=["block","replace","allow","review"],T={block:"fltActBlock",replace:"fltActReplace",allow:"fltActAllow",review:"fltActReview"},B={keyword:["block","allow","review"],regex:["block","replace","allow","review"],rate_limit:["block"],fingerprint:["block"]},x={keyword:"modAddWordPlaceholder",regex:"blkPhRegex",rate_limit:"blkPhRate",fingerprint:"blkPhFingerprint"},j=[{value:"permanent",key:"msgDrawerPermanent"},{value:"session",key:"blkLifeSession"},{value:"3600",key:"msgDrawerDurationHour1"},{value:"86400",key:"msgDrawerDurationHour24"},{value:"604800",key:"msgDrawerDurationDay7"}];function E(F){switch(F.type){case"word":return{match:"keyword",action:"block"};case"keyword":return{match:"keyword",action:F.action};case"replace":return{match:"regex",action:"replace"};case"regex":return{match:"regex",action:F.action};case"rate_limit":return{match:"rate_limit",action:"block"};case"fingerprint":return{match:"fingerprint",action:"block"};default:return{match:"keyword",action:F.action||"block"}}}function _(F,G){return F==="keyword"?G==="block"?"word":"keyword":F==="regex"?G==="replace"?"replace":"regex":F}function w(F){return F==="permanent"||F==="session"?{lifetime:F}:F==="keep"?{lifetime:"timed"}:{lifetime:"timed",duration_sec:parseInt(F,10)}}function g(F){let G=new Date(F*1e3),V=Ee=>String(Ee).padStart(2,"0"),ne=`${V(G.getHours())}:${V(G.getMinutes())}`,fe=new Date;return G.toDateString()===fe.toDateString()?ne:`${G.getMonth()+1}/${G.getDate()} ${ne}`}function R(F){return F.lifetime==="session"?f("blkLifeSession"):F.lifetime==="timed"&&F.expires_at?f("blkLifeUntil",{time:g(F.expires_at)}):f("msgDrawerPermanent")}function I(F){return F.type==="rate_limit"?f("blkRateSummary",{n:F.max_count||5,s:F.window_sec||60}):F.type==="replace"?`${F.pattern}  \u2192  ${F.replacement||""}`:F.pattern}let C=[{id:"url",key:"fltPresetUrl",pattern:"https?://[^\\s]+",action:"block"},{id:"allcaps",key:"fltPresetAllcaps",pattern:"^(?-i:(?!.*[a-z])(?=.*[A-Z][A-Z][A-Z])(?:.*?[A-Z]){8})",action:"review"},{id:"repeat",key:"fltPresetRepeat",pattern:"(.)\\1{6,}",action:"review"},{id:"emojionly",key:"blkPresetEmojiOnly",pattern:"^(?!\\s*$)(?:[\\U0001F000-\\U0001FAFF]\\uFE0F?|[\\u231A\\u231B\\u23E9-\\u23EC\\u23F0\\u23F3\\u25FD\\u25FE\\u2614\\u2615\\u2648-\\u2653\\u267F\\u2693\\u26A1\\u26AA\\u26AB\\u26BD\\u26BE\\u26C4\\u26C5\\u26CE\\u26D4\\u26EA\\u26F2\\u26F3\\u26F5\\u26FA\\u26FD\\u2705\\u270A\\u270B\\u2728\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2795-\\u2797\\u27B0\\u27BF\\u2B1B\\u2B1C\\u2B50\\u2B55]|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u21AA\\u2300-\\u23FF\\u25AA-\\u25FE\\u2600-\\u27BF\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299]\\uFE0F|[0-9#*]\\uFE0F?\\u20E3|\\u200D|\\s)+$",action:"block"}];function $(F,G){return G.find(V=>V.type==="regex"&&V.pattern===F.pattern&&V.action===F.action)}let P=[],L="all",k=null,m=!1,y=new Set,u=0,s=0,a=!0;function t(F,G,V){return F.map(ne=>`<option value="${c(ne)}"${ne===V?" selected":""}>${c(G(ne))}</option>`).join("")}function n(){return`
      <div id="sec-blacklist" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${c(f("modBlockedWordsTitle"))}</h2>
        </div>

        <div class="admin-block-add" data-block-add>
          <div class="admin-mod-addrow">
            <input type="text" id="blockRuleInput" class="admin-ui-input admin-ui-grow"
              placeholder="${c(f("modAddWordPlaceholder"))}" aria-label="${c(f("ulPattern"))}" />
            <button id="blockRuleSubmit" type="button" class="admin-ui-action is-primary admin-filter-action">${c(f("modAddWordBtn"))}</button>
            <button id="blockRuleCancel" type="button" class="admin-ui-action admin-filter-action" hidden>${c(f("cancel"))}</button>
          </div>
          <div class="admin-block-options">
            <select id="blockRuleMatch" class="admin-ui-select" aria-label="${c(f("blkMatchLabel"))}">
              ${t(o,F=>f(b[F]),"keyword")}
            </select>
            <select id="blockRuleAction" class="admin-ui-select" aria-label="${c(f("blkActionLabel"))}">
              ${t(M,F=>f(T[F]),"block")}
            </select>
            <select id="blockRuleLifetime" class="admin-ui-select" aria-label="${c(f("blkLifetimeLabel"))}">
              ${j.map(F=>`<option value="${F.value}">${c(f(F.key))}</option>`).join("")}
            </select>
            <input type="text" id="blockRuleReplacement" class="admin-ui-input" hidden
              placeholder="${c(f("fltColReplacement"))}" aria-label="${c(f("fltColReplacement"))}" />
            <label class="admin-block-num" data-block-rate hidden>
              <span>${c(f("fltColMaxCount"))}</span>
              <input type="number" id="blockRuleMaxCount" class="admin-ui-input" value="5" min="1" max="100" />
            </label>
            <label class="admin-block-num" data-block-rate hidden>
              <span>${c(f("fltColWindowSec"))}</span>
              <input type="number" id="blockRuleWindowSec" class="admin-ui-input" value="60" min="1" max="3600" />
            </label>
          </div>
          <p id="blockRulePreview" class="admin-block-preview" aria-live="polite"></p>
        </div>

        <div class="admin-flt-v4__quick" data-flt-quick>
          ${C.map(F=>`
            <button type="button" class="admin-flt-v4__qchip" data-flt-quick-id="${F.id}" aria-pressed="false">
              <span class="admin-flt-v4__qchip-toggle"><span class="admin-flt-v4__qchip-knob"></span></span>
              <span class="admin-flt-v4__qchip-label">${c(f(F.key))}</span>
            </button>`).join("")}
        </div>

        <div class="admin-block-listhead">
          <span class="admin-ui-seg" id="blockRuleScope" role="tablist">
            ${["all"].concat(o).map(F=>`
              <button type="button" class="seg-item${F==="all"?" is-active":""}" data-scope="${F}">
                ${c(f(F==="all"?"fltChipAll":b[F]))}
                <span class="admin-block-scope-count" data-scope-count="${F}">0</span>
              </button>`).join("")}
          </span>
          <button id="blockRuleClearSession" type="button" class="admin-ui-chip" hidden>${c(f("blkClearSession"))}</button>
        </div>
        <div class="admin-ui-group" data-block-list-group>
          <div id="blockRuleList" class="admin-mod-wordlist"></div>
        </div>
        <div data-block-empty hidden></div>

        <details class="admin-dsp2-fold" id="blockRuleMore">
          <summary>${c(f("blkMoreTitle"))}</summary>
          <div class="admin-block-more">
            <label class="admin-block-num">
              <span>${c(window.AdminUtils.withNote(f("uiColPriority"),f("fltPriorityTail")))}</span>
              <input type="number" id="blockRulePriority" class="admin-ui-input" value="0" min="0" max="9999" />
            </label>
            <div class="admin-mod-addrow">
              <input id="filterTestText" type="text" class="admin-ui-input admin-ui-grow"
                placeholder="${c(f("sampleText"))}" aria-label="${c(f("sampleText"))}" />
              <button id="filterTestBtn" type="button" class="admin-ui-action admin-filter-action">${c(f("testBtn"))}</button>
            </div>
            <div id="filterTestResult" class="admin-block-test-result" aria-live="polite"></div>
          </div>
        </details>

        <details class="admin-dsp2-fold" id="blockRuleLog">
          <summary>${c(f("fltLiveLog"))}</summary>
          <div class="hud-console-body" id="filterLiveLog"></div>
        </details>
      </div>`}function d(F){let G=E(F),V=c(F.id);return`
      <div class="hud-rule-row admin-block-row${F.enabled?"":" is-off"}" data-rule-id="${V}" data-rule-type="${c(F.type)}"
        style="${F.enabled?"":"opacity:0.45"}">
        <span class="admin-block-row__pattern">${c(I(F))}</span>
        <span class="admin-block-row__meta">
          <span>${c(f(b[G.match]))}</span>
          <span class="admin-block-row__action" data-action="${c(G.action)}">${c(f(T[G.action]||"fltActBlock"))}</span>
          <span>${c(R(F))}</span>
          ${F.timeouts?`<span class="admin-block-row__warn" title="${c(f("blkTimedOutHint"))}">${c(f("blkTimedOut",{n:F.timeouts}))}</span>`:""}
        </span>
        <label class="admin-block-row__toggle" title="${c(F.enabled?f("enabled"):f("disabled"))}">
          <input type="checkbox" class="sr-only filter-toggle-cb" data-rule-id="${V}" ${F.enabled?"checked":""} />
          <span class="admin-filter-toggle-dot ${F.enabled?"is-on":"is-off"}"></span>
        </label>
        <button class="admin-ui-chip block-rule-edit" type="button" data-rule-id="${V}">${c(f("blkEdit"))}</button>
        <button class="filter-delete-btn" type="button" data-rule-id="${V}" title="${c(f("deleteRule"))}" aria-label="${c(f("deleteRule"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function l(){let F=document.getElementById("blockRuleList");if(!F)return;let G={all:P.length,keyword:0,regex:0,rate_limit:0,fingerprint:0};P.forEach(Ee=>{G[E(Ee).match]+=1}),Object.keys(G).forEach(Ee=>{let Me=document.querySelector(`[data-scope-count="${Ee}"]`);Me&&(Me.textContent=String(G[Ee]))}),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("moderation","blacklist",P.length||"");let V=P.filter(Ee=>Ee.lifetime==="session").length,ne=document.getElementById("blockRuleClearSession");ne&&(ne.hidden=V===0);let fe=L==="all"?P:P.filter(Ee=>E(Ee).match===L);F.innerHTML=fe.map(d).join(""),p(fe.length===0),e()}function p(F){let G=document.querySelector("[data-block-list-group]"),V=document.querySelector("[data-block-empty]");if(!(!G||!V)&&(G.hidden=F,V.hidden=!F,V.innerHTML="",!!F))if(window.AdminEmpty){let ne=window.AdminEmpty.renderCustom({icon:"\u2298",title:f("blkEmpty"),accent:"var(--color-ink-error)"});ne.dataset.emptyKind="filters",V.appendChild(ne)}else V.innerHTML=`<div class="admin-block-empty" data-empty-kind="filters">${c(f("blkEmpty"))}</div>`}function e(){C.forEach(F=>{let G=document.querySelector(`[data-flt-quick-id="${F.id}"]`);if(!G)return;let V=$(F,P),ne=!!V&&V.enabled!==!1;G.classList.toggle("is-active",ne),G.setAttribute("aria-pressed",ne?"true":"false")})}let i=0,r=new Map;async function v(){let F=++i;try{let G=await window.csrfFetch("/admin/filters/list");if(!G.ok)throw new Error("HTTP "+G.status);let V=await G.json();if(F!==i)return;P=Array.isArray(V.rules)?V.rules:[],r.forEach((ne,fe)=>{F>=ne&&r.delete(fe)}),a=V.session_live!==!1}catch(G){if(F!==i)return;console.error("Failed to fetch block rules:",G),window.showToast(f("fetchFiltersFailed"),!1)}l(),D()}function D(){let F=A("blockRuleLifetime");if(!F)return;let G=F.querySelector('option[value="session"]'),V=a||!!(k&&k.lifetime==="session");G&&(G.hidden=!V,G.disabled=!V),!V&&F.value==="session"&&(F.value="permanent")}function A(F){return document.getElementById(F)}function N(){let F=A("blockRuleMatch").value,G=A("blockRuleAction"),V=B[F];Array.from(G.options).forEach(ne=>{ne.disabled=V.indexOf(ne.value)===-1}),V.indexOf(G.value)===-1&&(G.value=V[0]),G.disabled=V.length===1,A("blockRuleInput").placeholder=f(x[F]),A("blockRuleReplacement").hidden=G.value!=="replace",document.querySelectorAll("[data-block-rate]").forEach(ne=>{ne.hidden=F!=="rate_limit"})}function K(){let F=A("blockRuleMatch").value,G=A("blockRuleAction").value,V=A("blockRuleInput").value||"",ne={type:_(F,G),pattern:F==="regex"?V:V.trim(),action:G,priority:parseInt(A("blockRulePriority").value,10)||0};return k&&k.type===ne.type&&(ne.type==="fingerprint"||ne.type==="rate_limit")&&(ne.action=k.action||G),ne.type==="replace"&&(ne.replacement=A("blockRuleReplacement").value||""),ne.type==="rate_limit"&&(ne.max_count=parseInt(A("blockRuleMaxCount").value,10)||5,ne.window_sec=parseFloat(A("blockRuleWindowSec").value)||60),Object.assign(ne,w(A("blockRuleLifetime").value))}function Q(F,G){let V=F&&F.code;return f(V==="duplicate"?"blkErrDuplicate":V==="invalid_regex"?"blkErrRegex":V==="invalid_replacement"?"blkErrReplacement":V==="unsafe_regex"?"blkErrUnsafe":V==="regex_timeout"?"blkErrTimeout":V==="no_session"?"blkErrNoSession":V==="save_failed"?"blkErrNotSaved":V==="conflict"?"blkErrConflict":V==="regex_busy"?"blkErrBusy":G)}let se=0,z=0;function q(){let F=A("blockRulePreview");F&&(F.textContent="",F.dataset.state="")}function h(){clearTimeout(se),se=setTimeout(S,500)}async function S(){let F=A("blockRulePreview");if(!F)return;let G=A("blockRuleMatch").value,V=K();if(!V.pattern||G==="rate_limit"||G==="fingerprint"){q();return}let ne=++z;try{let fe=await window.csrfFetch("/admin/filters/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:V})}),Ee=await fe.json().catch(()=>({}));if(ne!==z)return;fe.ok?Ee.timed_out?(F.dataset.state="fail",F.textContent=f("blkPreviewTimedOut")):Ee.checked?(F.dataset.state=Ee.matched?"hit":"",F.textContent=f("blkPreviewResult",{checked:Ee.checked,matched:Ee.matched})+(Ee.samples&&Ee.samples[0]?" "+f("blkPreviewExample",{text:Ee.samples[0]}):"")):(F.dataset.state="",F.textContent=f("blkPreviewNoMessages")):(F.dataset.state="fail",F.textContent=Q(Ee,"testError"))}catch{ne===z&&q()}}function U(){u+=1,clearTimeout(se),z+=1,q(),k=null,A("blockRuleInput").value="",A("blockRuleReplacement").value="",A("blockRuleMatch").value="keyword",A("blockRuleAction").value="block";let F=A("blockRuleLifetime"),G=F.querySelector('option[value="keep"]');G&&G.remove(),F.value="permanent",A("blockRulePriority").value="0",A("blockRuleSubmit").textContent=f("modAddWordBtn"),A("blockRuleCancel").hidden=!0,N(),D()}function O(F){u+=1,k=F;let G=E(F);A("blockRuleMatch").value=G.match,N(),A("blockRuleAction").value=G.action,A("blockRuleInput").value=F.pattern||"",A("blockRuleReplacement").value=F.replacement||"",A("blockRuleMaxCount").value=String(F.max_count||5),A("blockRuleWindowSec").value=String(F.window_sec||60),A("blockRulePriority").value=String(F.priority||0);let V=A("blockRuleLifetime"),ne=V.querySelector('option[value="keep"]');if(ne&&ne.remove(),F.lifetime==="timed"&&F.expires_at){let fe=document.createElement("option");fe.value="keep",fe.textContent=R(F),V.insertBefore(fe,V.firstChild),V.value="keep"}else V.value=F.lifetime==="session"?"session":"permanent";N(),D(),A("blockRuleSubmit").textContent=f("blkSave"),A("blockRuleCancel").hidden=!1,A("blockRuleInput").focus()}async function W(){if(m)return;let F=K();if(!F.pattern&&F.type!=="rate_limit"){window.showToast(f("patternRequired"),!1),A("blockRuleInput").focus();return}let G=k,V=u,ne=()=>V===u,fe=G?"/admin/filters/update":"/admin/filters/add",Ee=G?{rule_id:G.id,updates:F}:F,Me=A("blockRuleSubmit"),je=++s;m=!0,G&&y.add(G.id),Me&&(Me.disabled=!0);try{let Re=await window.csrfFetch(fe,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Ee)}),qe=await Re.json().catch(()=>({}));if(G&&Re.status===404){ne()&&U(),await v(),window.showToast(f("blkErrGone"),!1);return}if(!Re.ok){window.showToast(Q(qe,G?"updateRuleFailed":"addRuleFailed"),!1);return}ne()&&U(),G&&r.set(G.id,i+1),await v(),G?window.showToast(f("blkUpdated"),!0):window.AdminQuickAction&&qe.rule_id?window.AdminQuickAction.fire({label:f("blkAdded",{pattern:F.pattern||I(F)}),undo:{label:f("histUndo"),run:async()=>{if(!await Z(qe.rule_id))throw new Error("remove failed")}}}):window.showToast(f("ruleAdded"),!0)}catch(Re){console.error("Save block rule error:",Re),window.showToast(f(G?"updateRuleFailed":"addRuleFailed"),!1)}finally{G&&y.delete(G.id),je===s&&(m=!1),Me&&(Me.disabled=!1)}}async function Z(F){let G=await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:F})});return G.ok&&await v(),G.ok}async function ae(F){let G=P.find(ne=>ne.id===F);if(await window.HudConfirm?.open({icon:"\u2298",title:f("filtersDeleteTitle"),severity:"danger",bodyText:G?I(G):"",confirmLabel:f("filtersDeleteConfirm")}))try{await Z(F)?(k&&k.id===F&&U(),window.showToast(f("ruleDeleted"),!0)):window.showToast(f("deleteRuleFailed"),!1)}catch(ne){console.error("Delete block rule error:",ne),window.showToast(f("deleteRuleFailed"),!1)}}let re={};async function me(F,G){try{let V=await window.csrfFetch("/admin/filters/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:F,updates:{enabled:G}})}),ne=await V.json().catch(()=>({}));if(!V.ok)return window.showToast(Q(ne,"updateRuleFailed"),!1),!1;let fe=P.find(Ee=>Ee.id===F);return fe&&(fe.enabled=G),e(),!0}catch(V){return console.error("Toggle block rule error:",V),window.showToast(f("updateRuleFailed"),!1),!1}}function he(F,G){let V=Array.from(document.querySelectorAll("#blockRuleList .admin-block-row")).find(Ee=>Ee.dataset.ruleId===F);if(!V)return;let ne=V.querySelector(".filter-toggle-cb");ne&&(ne.checked=G);let fe=V.querySelector(".admin-filter-toggle-dot");fe&&(fe.classList.toggle("is-on",G),fe.classList.toggle("is-off",!G)),V.classList.toggle("is-off",!G),V.style.opacity=G?"":"0.45"}async function xe(F,G){let V=re[F]||(re[F]={want:G,busy:!1});if(V.want=G,V.busy)return null;V.busy=!0;try{let ne;do if(ne=V.want,!await me(F,ne))return await v(),!1;while(V.want!==ne);return he(F,ne),!0}finally{delete re[F]}}async function $e(){let F=P.filter(V=>V.lifetime==="session").length;if(await window.HudConfirm?.open({icon:"\u2298",title:f("blkClearSessionTitle"),severity:"danger",bodyText:f("blkClearSessionBody",{n:F}),confirmLabel:f("blkClearSession")}))try{let V=await window.csrfFetch("/admin/filters/clear-session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),ne=await V.json().catch(()=>({}));if(!V.ok)throw new Error("HTTP "+V.status);window.showToast(f("blkClearedSession",{n:ne.removed||0}),!0),await v()}catch(V){console.error("Clear session rules error:",V),window.showToast(f("deleteRuleFailed"),!1)}}async function De(F){let G=C.find(fe=>fe.id===F);if(!G)return;let V=f(G.key),ne=$(G,P);if(ne&&ne.enabled===!1){await xe(ne.id,!0)&&(window.showToast(f("filtersToastEnabled",{label:V}),!0),await v());return}if(ne){let fe=await Z(ne.id).catch(()=>!1);window.showToast(fe?f("filtersToastDisabled",{label:V}):f("filtersToastDisableFailed"),fe);return}try{let fe=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"regex",pattern:G.pattern,action:G.action,priority:50,lifetime:a?"session":"permanent"})});if(!fe.ok){let Ee=await fe.json().catch(()=>({}));window.showToast(f("filtersToastEnableFailed",{msg:Q(Ee,"addRuleFailed")}),!1);return}window.showToast(f("filtersToastEnabled",{label:V}),!0),await v()}catch{window.showToast(f("filtersToastEnableFailed",{msg:""}),!1)}}async function X(){let F=A("filterTestText"),G=A("filterTestResult"),V=(F.value||"").trim();if(!V){window.showToast(f("sampleTextRequired"),!1),F.focus();return}let ne=K();if(!ne.pattern&&ne.type!=="rate_limit"){window.showToast(f("patternRequired"),!1),A("blockRuleInput").focus();return}G.textContent=f("testing");try{let fe=await window.csrfFetch("/admin/filters/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:ne,text:V})}),Ee=await fe.json().catch(()=>({}));if(!fe.ok){G.textContent=Q(Ee,"testError");return}let Me={block:f("blocked"),replace:f("replaced"),allow:f("allowed"),review:f("fltActReview")}[Ee.action]||f("noMatch");G.dataset.verdict=Ee.action||"pass",G.textContent=Ee.action==="replace"?`${Me} \u2192 ${Ee.text||""}`:Me}catch(fe){console.error("Test block rule error:",fe),G.textContent=f("testError")}}let ie=6,ce=[],le=0,ve=null,pe=null;function be(F){let G=new Date(F*1e3),V=ne=>String(ne).padStart(2,"0");return`${V(G.getHours())}:${V(G.getMinutes())}:${V(G.getSeconds())}`}let Ae={BLOCK:"fltActBlock",REPLACE:"fltActReplace",MASK:"fltActReplace",ALLOW:"fltActAllow",REVIEW:"fltActReview"};function Ce(){let F=A("filterLiveLog");if(F){if(ce.length===0){F.innerHTML=`<div class="admin-block-empty">${c(f("fltNoEvents"))}</div>`;return}F.innerHTML=ce.map(G=>{let V=String(G.action||"").toUpperCase(),ne=Ae[V]?f(Ae[V]):V,fe=String(G.source||"").slice(0,16);return`<div class="admin-filter-log-row" data-action="${c(V)}">
        <span class="admin-filter-log-row__time">${c(be(G.ts))}</span>
        <span class="admin-filter-log-row__action">${c(ne)}</span>
        <span class="admin-filter-log-row__text">\u300C${c(G.text_excerpt||"")}\u300D<span class="admin-filter-log-row__rule"> \u2014 ${c(f("blkLogRule",{pattern:G.pattern||""}))}${fe?c(ServerI18n.t("uiListSep")+fe):""}</span></span>
      </div>`}).join("")}}async function Ne(){try{let F=await fetch("/admin/session/current",{credentials:"same-origin"});if(!F.ok)return;let G=(await F.json()).status==="live";if(G===a)return;a=G,D(),v()}catch{}}async function ee(){try{let F=await fetch(`/admin/filters/events?since=${le}`,{credentials:"same-origin"});if(!F.ok)return;let G=await F.json();if(!Array.isArray(G.events)||G.events.length===0)return;for(ce.unshift(...G.events);ce.length>ie;)ce.pop();le=G.latest_seq||le,Ce()}catch{}}function te(F){A("blockRuleMatch").addEventListener("change",N),A("blockRuleAction").addEventListener("change",N),A("blockRuleMatch").addEventListener("change",h),A("blockRuleAction").addEventListener("change",h),A("blockRuleInput").addEventListener("input",h),A("blockRuleSubmit").addEventListener("click",W),A("blockRuleCancel").addEventListener("click",U),A("blockRuleInput").addEventListener("keydown",ne=>{ne.key==="Enter"&&!ne.isComposing&&(ne.preventDefault(),W())}),A("filterTestBtn").addEventListener("click",X),A("filterTestText").addEventListener("keydown",ne=>{ne.key==="Enter"&&!ne.isComposing&&(ne.preventDefault(),X())}),A("blockRuleClearSession").addEventListener("click",$e),F.querySelector("[data-flt-quick]").addEventListener("click",ne=>{let fe=ne.target.closest("[data-flt-quick-id]");fe&&De(fe.dataset.fltQuickId)});let G=A("blockRuleScope");G.addEventListener("click",ne=>{let fe=ne.target.closest("[data-scope]");fe&&(L=fe.dataset.scope,G.querySelectorAll("[data-scope]").forEach(Ee=>Ee.classList.toggle("is-active",Ee===fe)),l())});let V=A("blockRuleList");V.addEventListener("change",ne=>{let fe=ne.target.closest(".filter-toggle-cb");if(!fe)return;xe(fe.dataset.ruleId,fe.checked);let Ee=fe.closest(".admin-block-row"),Me=Ee?.querySelector(".admin-filter-toggle-dot");Me&&(Me.classList.toggle("is-on",fe.checked),Me.classList.toggle("is-off",!fe.checked)),Ee&&(Ee.style.opacity=fe.checked?"":"0.45")}),V.addEventListener("click",ne=>{let fe=ne.target.closest(".filter-delete-btn");if(fe)return ae(fe.dataset.ruleId);let Ee=ne.target.closest(".block-rule-edit");if(Ee){let Me=P.find(je=>je.id===Ee.dataset.ruleId);Me&&r.has(Me.id)&&!y.has(Me.id)?v():Me&&!y.has(Me.id)&&O(Me)}}),ve&&ve(),ve=window.AdminUtils.pollWhileVisible({el:()=>A("filterLiveLog"),intervalMs:4e3,tick:ee}),pe&&pe(),pe=window.AdminUtils.pollWhileVisible({el:()=>A("sec-blacklist"),intervalMs:1e4,tick:Ne})}function de(){let F=document.getElementById("settings-grid");if(!F)return;k=null,L="all",m=!1,s+=1,u+=1,F.insertAdjacentHTML("beforeend",n());let G=document.getElementById("sec-blacklist");te(G),N(),Ce(),v()}let ue=!1;document.addEventListener("admin-route-applied",F=>{let G=!!(F.detail&&F.detail.route==="moderation"&&F.detail.leaf==="blacklist");G&&!ue&&document.getElementById("blockRuleList")&&v(),ue=G});function _e(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let F=()=>document.getElementById("settings-grid")&&!document.getElementById("sec-blacklist");new MutationObserver(()=>{F()&&de()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),F()&&de()}window.AdminBlockRules={viewOf:E,typeFor:_,lifetimePayload:w,ACTIONS_FOR_MATCH:B,QUICK:C,refresh:v},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",_e):_e()})()});var pn=Se(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function f(){return`
      <div id="sec-fingerprints" style="display:none" class="admin-fp-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${c(ServerI18n.t("fingerprintsTitle"))}</h2>
          <p class="admin-ui-page-note">${c(ServerI18n.t("fingerprintsDesc"))}</p>
        </div>

        <div class="admin-fp-toolbar">
          <span id="adminFingerprintCount" class="admin-fp-count">\u2014</span>
          <span style="flex:1"></span>
          <button id="adminFingerprintRefreshBtn" class="admin-ui-action admin-fp-toolbar-action" type="button">${c(ServerI18n.t("refreshBtn"))}</button>
          <button id="adminFingerprintResetBtn" class="admin-ui-action is-danger admin-fp-toolbar-action" type="button">${c(ServerI18n.t("fingerprintResetBtn"))}</button>
        </div>

        <div class="admin-fp-card" id="adminFingerprintTableWrap">
          <div class="admin-fp-loading">${c(ServerI18n.t("loadingFingerprints"))}</div>
        </div>
      </div>
    `}function o(j){var E=ServerI18n.t("fingerprintState_"+j),_="";return j==="blocked"?_=" is-crimson":j==="flagged"?_=" is-amber":j==="active"?_=" is-cyan":_=" is-mute",'<span class="admin-fp-state'+_+'">'+c(E)+"</span>"}function b(j){if(!j)return"\u2014";try{var E=new Date(j*1e3);return E.toLocaleTimeString()}catch{return String(j)}}function M(j){var E=document.getElementById("adminFingerprintTableWrap");if(E){if(!j||j.length===0){E.innerHTML="";var _=window.AdminEmpty.render("audience");_.dataset.emptyKind="fingerprints",E.appendChild(_);return}var w='<div class="admin-fp-row admin-fp-row--head"><span>'+c(ServerI18n.t("fingerprintCol_hash"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ip"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ua"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_msgs"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_rate"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_blocked"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_state"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_lastSeen"))+"</span></div>",g=j.map(function(R){var I=R.blocked|0,C=R.hash||"",$=C.slice(0,8);return'<div class="admin-fp-row admin-fp-data" data-fp-hash="'+c(C)+'"><span class="admin-fp-hash admin-identity-fp" title="'+c(C)+'">fp:'+c($)+'</span><span class="admin-fp-ip admin-identity-ip">'+c(R.ip||"\u2014")+'</span><span class="admin-fp-ua" title="'+c(R.ua||"")+'">'+c(R.ua||"\u2014")+'</span><span class="admin-fp-num">'+(R.msgs|0)+'</span><span class="admin-fp-num">'+(R.rate_per_min|0)+'/m</span><span class="admin-fp-num '+(I>0?"is-crimson":"is-mute")+'">'+I+"</span><span>"+o(R.state||"active")+'</span><span class="admin-fp-ts">'+c(b(R.last_seen))+"</span></div>"}).join("");E.innerHTML=w+g}}async function T(){var j=document.getElementById("adminFingerprintCount");try{var E=await fetch("/admin/fingerprints?limit=100",{method:"GET",credentials:"same-origin"});if(!E.ok)throw new Error("HTTP "+E.status);var _=await E.json(),w=_.records||[];if(M(w),j){var g=_.count||w.length,R=_.flagged!=null?_.flagged:w.filter(function(C){return C.state==="flagged"||C.state==="blocked"}).length;j.textContent=ServerI18n.t("fpCountSummary",{unique:g,flagged:R})}}catch(C){console.error("[admin-fingerprints] fetch failed:",C);var I=document.getElementById("adminFingerprintTableWrap");I&&(I.innerHTML='<span class="hud-pill is-danger">'+c(ServerI18n.t("loadFingerprintsFailed"))+"</span>")}}async function B(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("fpResetTitle"),subtitle:ServerI18n.t("cfmSubResetFingerprints"),severity:"danger",body:ServerI18n.t("fingerprintResetConfirm"),confirmLabel:ServerI18n.t("fpResetConfirm")}))try{var E=await window.csrfFetch("/admin/fingerprints/reset",{method:"POST"});if(E.ok)window.showToast(ServerI18n.t("fingerprintResetOk")),await T();else{var _=await E.json().catch(function(){return{}});window.showToast(_.error||ServerI18n.t("fingerprintResetFailed"),!1)}}catch(w){console.error("[admin-fingerprints] reset error:",w),window.showToast(ServerI18n.t("fingerprintResetFailed"),!1)}}function x(){var j=document.getElementById("moderation-grid")||document.getElementById("settings-grid");if(!(!j||document.getElementById("sec-fingerprints"))){j.insertAdjacentHTML("beforeend",f());var E=document.getElementById("adminFingerprintRefreshBtn");E&&E.addEventListener("click",T);var _=document.getElementById("adminFingerprintResetBtn");_&&_.addEventListener("click",B)}}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",x),x(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById("sec-fingerprints"),intervalMs:1e4,tick:T}))})})()});var fn=Se(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;let f=(d,l)=>{let p=window.ServerI18n?.t?.(d);return p&&p!==d?p:l||d};document.addEventListener("admin-route-mount",({detail:d})=>{if(d.route!=="widgets"||document.getElementById("sec-widgets"))return;let l=document.getElementById("assets-grid");l&&o(l)});function o(d){let l=document.createElement("div");l.id="sec-widgets",l.className="admin-widgets-page hud-page-stack lg:col-span-2";let p=location.origin+"/overlay";l.dataset.tpl="B",l.innerHTML=`
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${c(f("widgetsTitle"))}</h2>
          <p class="admin-ui-page-note">${c(f("widgetsDesc"))}</p>
          <!-- \u8A2D\u8A08\u7A3F 08 \xB7 W1\uFF1A\u4E3B\u8981\u52D5\u4F5C\u5728\u9801\u9996\u53F3\u5074\u3002\u9801\u9996\u5728\u6A19\u984C\u8207\u8DEF\u7531\u540C\u540D\u6642\u6703\u88AB
               \u4F75\u9032 topbar\uFF0Cshell \u7684 [data-route-action] \u63D2\u69FD\u6703\u628A\u9019\u4E00\u584A\u63A5\u904E\u53BB
               \uFF08\u898B admin.js \u7684 _dedupSectionTitles\uFF09\u3002 -->
          <div class="admin-ui-page-actions admin-ow-addrow">
            <button id="widget-add" type="button" class="admin-ui-action is-primary">
              ${c(f("widgetsAddBtn"))}
            </button>
            <div class="admin-ow-addmenu" data-ow-addmenu hidden>
              <button type="button" data-ow-add="scoreboard">${c(f("widgetScoreboard"))}</button>
              <button type="button" data-ow-add="ticker">${c(f("widgetTicker"))}</button>
              <button type="button" data-ow-add="label">${c(f("widgetLabel"))}</button>
            </div>
          </div>
        </div>

        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:12px">
            <div id="widgets-list" class="admin-widgets-list"></div>
            <div class="admin-widgets-actions">
              <button id="widget-clear-all" type="button" class="admin-ui-action is-danger admin-widget-toolbar-action">
                ${c(f("clearAll"))}
              </button>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:12px;position:sticky;top:0">
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${c(f("widgetsPreviewLabel"))}</div>
              <div class="admin-ow-stage" data-ow-stage></div>
              <p class="admin-ow-card-note">${c(f("widgetsDragHint"))}</p>
            </div>
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${c(f("widgetsObsLabel"))}</div>
              <p class="admin-ow-card-note">
                ${c(f("widgetsObsNote"))}
              </p>
              <div class="admin-ow-urlrow">
                <code class="admin-ow-url" data-ow-obs-url>${c(p)}</code>
                <button type="button" class="admin-ui-action admin-widget-toolbar-action" data-ow-copy>${c(f("widgetsCopyBtn"))}</button>
              </div>
              <div class="admin-ow-card-meta">
                <span>${c(f("widgetsResolutionHint"))}</span><code>1920 \xD7 1080</code>
              </div>
            </div>
          </aside>
        </div>`,d.appendChild(l);let e=document.getElementById("widget-add"),i=l.querySelector("[data-ow-addmenu]");e.addEventListener("click",r=>{r.stopPropagation(),i.hidden=!i.hidden}),i.addEventListener("click",r=>{let v=r.target.closest("[data-ow-add]")?.dataset.owAdd;v&&(i.hidden=!0,T(v))}),document.addEventListener("click",r=>{!i.hidden&&!r.target.closest(".admin-ui-page-actions")&&(i.hidden=!0)}),document.getElementById("widget-clear-all").addEventListener("click",E),l.querySelector("[data-ow-copy]")?.addEventListener("click",()=>{let r=l.querySelector("[data-ow-obs-url]")?.textContent||"";window.AdminUtils.copyText(r,ServerI18n.t("widgetsToastUrlCopied"))}),M()}async function b(d,l="GET",p=null){let e={method:l,headers:{"Content-Type":"application/json"},credentials:"same-origin"};if(p){let r=document.querySelector('meta[name="csrf-token"]');r&&(e.headers["X-CSRF-Token"]=r.content),e.body=JSON.stringify(p)}return(await fetch("/admin/widgets/"+d,e)).json()}async function M(){try{let d=await b("list");w(d.widgets||[])}catch(d){console.error("[admin-widgets] Load failed:",d)}}async function T(d){let l={scoreboard:{title:"Score",teams:[{name:"Team A",score:0,color:"#38bdf8"},{name:"Team B",score:0,color:"#fbbf24"}],position:"top-left"},ticker:{messages:["Welcome!","Subscribe for updates"],speed:60,position:"bottom-center"},label:{text:"Hello World",fontSize:28,position:"top-right"}};try{await b("create","POST",{type:d,config:l[d]||{}}),M()}catch(p){console.error("[admin-widgets] Create failed:",p)}}async function B(d){let l=ServerI18n.t("widgetDeleteConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteWidget"),severity:"danger",body:l,confirmLabel:ServerI18n.t("widgetsDeleteConfirmBtn")}))try{await b("delete","POST",{id:d}),M()}catch(e){console.error("[admin-widgets] Delete failed:",e)}}async function x(d,l){try{await b("update","POST",{id:d,config:l}),M()}catch(p){console.error("[admin-widgets] Update failed:",p)}}async function j(d,l,p){try{await b("score","POST",{id:d,team_index:l,delta:p}),M()}catch(e){console.error("[admin-widgets] Score update failed:",e)}}async function E(){let d=ServerI18n.t("widgetClearConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsClearTitle"),subtitle:ServerI18n.t("cfmSubClearWidgets"),severity:"danger",body:d,confirmLabel:ServerI18n.t("clearAll")}))try{await b("clear","POST",{}),M()}catch(p){console.error("[admin-widgets] Clear failed:",p)}}let _=["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right","center"];function w(d){let l=document.getElementById("widgets-list");if(l){if(l.innerHTML="",y(d),d.length===0){let p=window.AdminEmpty.renderCustom({icon:"\u2B1A",title:ServerI18n.t("widgetNone"),desc:ServerI18n.t("widgetsEmptyDesc"),actionLabel:ServerI18n.t("widgetsEmptyAction"),action:()=>document.getElementById("widget-add")?.click()});p.dataset.emptyKind="widgets",l.appendChild(p);return}d.forEach(p=>{l.appendChild(P(p))})}}let g={scoreboard:"\u25A6",ticker:"\u224B",label:"\u25AD"};function R(d){return f("widgetPos_"+String(d||"top-left").replace("-","_"),d||"")}function I(d){let l=d.config||{},p="";d.type==="scoreboard"?p=(l.teams||[]).map(i=>`${i.name} ${i.score}`).join(ServerI18n.t("uiListSep")):d.type==="ticker"?(p=(l.messages||[])[0]||"",p&&(p=`\u300C${p}\u300D`)):d.type==="label"&&(p=l.text?`\u300C${l.text}\u300D`:"");let e=R(d.position);return window.AdminUtils.joinList([p,e])}function C(d){return d==="scoreboard"?f("widgetScoreboard"):d==="ticker"?f("widgetTicker"):d==="label"?f("widgetLabel"):d}let $=new Set;function P(d){let l=document.createElement("div");l.className="admin-widget-card",d.visible!==!1&&l.classList.add("is-on");let p=document.createElement("button");p.type="button",p.className="admin-widget-summary",p.setAttribute("aria-expanded","false"),p.innerHTML='<span class="admin-widget-summary-icon" aria-hidden="true">'+c(g[d.type]||"\u25AB")+'</span><span class="admin-widget-summary-name">'+c(C(d.type))+'</span><span class="admin-widget-summary-text">'+c(I(d))+"</span>"+(d.visible===!1?'<span class="admin-widget-summary-off">'+c(f("widgetHiddenChip"))+"</span>":"")+'<span class="admin-widget-summary-chev" aria-hidden="true">\u203A</span>',l.appendChild(p);let e=document.createElement("div");e.className="admin-widget-card-body",e.hidden=!0;let i=N=>{e.hidden=!N,p.setAttribute("aria-expanded",N?"true":"false"),l.classList.toggle("is-open",N),N?$.add(d.id):$.delete(d.id)};p.addEventListener("click",()=>i(e.hidden));let r=n(f("widgetPosition"),_,d.position,N=>x(d.id,{position:N}));e.appendChild(r),d.type==="scoreboard"?u(e,d):d.type==="ticker"?s(e,d):d.type==="label"&&a(e,d);let v=document.createElement("div");v.className="admin-widget-card-actions";let D=document.createElement("button");D.type="button",D.className="admin-ui-action admin-widget-card-action",D.textContent=d.visible?f("widgetHide"):f("widgetShow"),D.addEventListener("click",()=>x(d.id,{visible:!d.visible})),v.appendChild(D);let A=document.createElement("button");return A.type="button",A.className="admin-ui-action is-danger admin-widget-card-action",A.textContent=f("remove"),A.addEventListener("click",()=>B(d.id)),v.appendChild(A),e.appendChild(v),l.appendChild(e),$.has(d.id)&&i(!0),l}let L={"top-left":[0,0],"top-center":[1,0],"top-right":[2,0],center:[1,1],"bottom-left":[0,2],"bottom-center":[1,2],"bottom-right":[2,2]};function k(d,l){let p="top-left",e=1/0;for(let[i,[r,v]]of Object.entries(L)){let D=d-r/2,A=l-v/2,N=D*D+A*A;N<e&&(e=N,p=i)}return p}function m(d){let l=d.config||{};return d.type==="scoreboard"?(l.teams||[]).map(p=>`${p.name} ${p.score}`).join("  ")||f("widgetScoreboard"):d.type==="ticker"?(l.messages||[])[0]||f("widgetTicker"):d.type==="label"?l.text||f("widgetLabel"):d.type}function y(d){let l=document.querySelector("[data-ow-stage]");if(l){if(l.innerHTML="",!d.length){l.innerHTML='<span class="admin-ow-stage-empty">'+c(f("widgetsStageEmpty"))+"</span>";return}d.forEach(p=>{let e=document.createElement("div");e.className="admin-ow-box is-"+(p.position||"top-left"),p.visible===!1&&e.classList.add("is-off"),e.dataset.owBox=p.id,e.draggable=!0,e.textContent=m(p),e.title=C(p.type),e.addEventListener("dragend",i=>{let r=l.getBoundingClientRect();if(!r.width||!r.height)return;let v=(i.clientX-r.left)/r.width,D=(i.clientY-r.top)/r.height;if(v<0||v>1||D<0||D>1)return;let A=k(v,D);A!==p.position&&x(p.id,{position:A})}),l.appendChild(e)})}}function u(d,l){let p=l.config||{},e=t(window.ServerI18n?.t?.("widgetScoreboardTitle")||"TITLE",p.title||"",i=>x(l.id,{title:i}));d.appendChild(e),(p.teams||[]).forEach((i,r)=>{let v=document.createElement("div");v.className="admin-widget-team";let D=document.createElement("input");D.type="color",D.value=i.color||"#38bdf8",D.className="admin-widget-team-color",D.addEventListener("change",()=>{let se=[...p.teams];se[r]={...se[r],color:D.value},x(l.id,{teams:se})}),v.appendChild(D);let A=document.createElement("input");A.type="text",A.value=i.name,A.className="admin-widget-input",A.addEventListener("change",()=>{let se=[...p.teams];se[r]={...se[r],name:A.value},x(l.id,{teams:se})}),v.appendChild(A);let N=document.createElement("span");N.className="admin-widget-team-score",N.textContent=i.score,v.appendChild(N);let K=document.createElement("button");K.type="button",K.className="admin-widget-step",K.textContent="\u2212",K.addEventListener("click",()=>j(l.id,r,-1)),v.appendChild(K);let Q=document.createElement("button");Q.type="button",Q.className="admin-widget-step",Q.textContent="+",Q.addEventListener("click",()=>j(l.id,r,1)),v.appendChild(Q),d.appendChild(v)})}function s(d,l){let p=l.config||{},e=document.createElement("div");e.className="admin-widget-row";let i=document.createElement("span");i.className="lbl",i.textContent=window.ServerI18n?.t?.("speed")||"SPEED",e.appendChild(i);let r=document.createElement("input");r.type="range",r.min="10",r.max="200",r.value=p.speed||60,r.style.flex="1",r.addEventListener("change",()=>{x(l.id,{speed:parseInt(r.value)})}),e.appendChild(r);let v=document.createElement("span");v.style.cssText="min-width:38px;font-family:var(--font-mono);font-size:13px;color: var(--color-ink-accent);text-align:right",v.textContent=r.value,r.addEventListener("input",()=>{v.textContent=r.value}),e.appendChild(v),d.appendChild(e);let D=document.createElement("div");D.className="admin-widget-row",D.style.alignItems="flex-start";let A=document.createElement("span");A.className="lbl",A.textContent=window.ServerI18n?.t?.("widgetTickerMessages")||"MESSAGES",D.appendChild(A);let N=document.createElement("textarea");N.className="admin-widget-textarea",N.value=(p.messages||[]).join(`
`),N.rows=3,N.placeholder=ServerI18n.t("widgetTickerPlaceholder"),N.addEventListener("change",()=>{let K=N.value.split(`
`).filter(Q=>Q.trim());x(l.id,{messages:K})}),D.appendChild(N),d.appendChild(D)}function a(d,l){let p=l.config||{};d.appendChild(t(window.ServerI18n?.t?.("widgetLabelText")||"TEXT",p.text||"",e=>x(l.id,{text:e}))),d.appendChild(t(window.ServerI18n?.t?.("size")||"SIZE",String(p.fontSize||24),e=>x(l.id,{fontSize:parseInt(e)||24}),"number"))}function t(d,l,p,e="text"){let i=document.createElement("div");i.className="admin-widget-row";let r=document.createElement("span");r.className="lbl",r.textContent=d,i.appendChild(r);let v=document.createElement("input");return v.type=e,v.value=l,v.className="admin-widget-input",v.addEventListener("change",()=>p(v.value)),i.appendChild(v),i}function n(d,l,p,e){let i=document.createElement("div");i.className="admin-widget-row";let r=document.createElement("span");r.className="lbl",r.textContent=d,i.appendChild(r);let v=document.createElement("select");return v.className="admin-widget-select",l.forEach(D=>{let A=document.createElement("option");A.value=D,A.textContent=D,D===p&&(A.selected=!0),v.appendChild(A)}),v.addEventListener("change",()=>e(v.value)),i.appendChild(v),i}})})()});var vn=Se(()=>{(function(){"use strict";if(!document.body||!document.body.classList.contains("admin-body"))return;let c=["live","polls","moderation","viewer","widgets","effects","assets","system","history","notifications","overlay"];function f(){let z=window.ADMIN_ROUTES||{},q={};return c.forEach(h=>{let S=z[h];S&&S.title&&(q[h]={title:S.title})}),q}let o=[{labelKey:"styleThemePacks",route:"viewer/themes",section:"sec-themes"},{labelKey:"cmdkSettingViewerDefaults",route:"viewer/defaults",section:"sec-viewer-config-defaults"},{labelKey:"cmdkSettingViewerTheme",route:"viewer/page",section:"sec-viewer-theme"},{labelKey:"cmdkSettingViewerLimits",route:"viewer/limits",section:"sec-viewer-config-limits"},{labelKey:"overlayLayoutFoldTitle",route:"overlay",section:"sec-overlay-layout"},{labelKey:"cmdkSettingBlacklist",route:"moderation/blacklist",section:"sec-blacklist"},{labelKey:"cmdkSettingRatelimit",route:"moderation/ratelimit",section:"sec-ratelimit"},{labelKey:"cmdkSettingEffects",route:"effects",section:"sec-effects"},{labelKey:"cmdkSettingEffectsMgmt",route:"effects",section:"sec-effects-mgmt"},{labelKey:"adminRouteTitle_security",route:"system/security",section:"admin-security-v2-page"},{labelKey:"adminRouteTitle_backup",route:"system/backup",section:"admin-backup-v2-page"},{labelKey:"adminRouteTitle_integrations",route:"system/integrations",section:"sec-extensions-overview"},{labelKey:"tabExtPlugins",route:"system/plugins",section:"sec-plugins"},{labelKey:"tabExtApiKeys",route:"system/api-tokens",section:"sec-api-tokens-overview"},{labelKey:"adminRouteTitle_firetoken",route:"system/firetoken",section:"sec-firetoken-overview"},{labelKey:"tabSystemWcag",route:"system/wcag",section:"sec-wcag-overview"},{labelKey:"tabSystemAbout",route:"system/about",section:"sec-about-overview"},{labelKey:"tabHistoryAudience",route:"history/audience",section:"sec-audience-overview"},{label:"Emoji",route:"assets/emojis",section:"sec-emojis"},{label:"Stickers",route:"assets/stickers",section:"sec-stickers"},{label:"Sounds",route:"assets/sounds",section:"sec-sounds"},{labelKey:"adminRouteTitle_fonts",route:"assets/fonts",section:"sec-fonts"},{labelKey:"tabExtWebhooks",route:"system/webhooks",section:"sec-webhooks"},{labelKey:"tabExtScheduler",route:"system/scheduler",section:"sec-scheduler"},{label:"Fingerprints",route:"moderation/bans",section:"sec-fingerprints"},{labelKey:"cmdkSettingSystemOverview",route:"system",section:"sec-system-overview"}],b=[{id:"actions",labelKey:"cmdkGroupActions",types:["action"]},{id:"pages",labelKey:"cmdkGroupPages",types:["route","setting","theme"]},{id:"messages",labelKey:"cmdkGroupMessages",types:["message","user"]}];function M(){let z=document.querySelector('meta[name="csrf-token"]');return z&&z.content||""}function T(z,q){if(typeof window.csrfFetch=="function")return window.csrfFetch(z,q);let h=Object.assign({credentials:"same-origin"},q||{}),S=new Headers(q&&q.headers||{});return S.set("X-CSRF-Token",M()),h.headers=S,fetch(z,h)}function B(z,q){typeof window.showToast=="function"&&window.showToast(z,q!==!1)}let x=[{id:"restart-effects",labelKey:"cmdkActionReloadEffects",subKey:"adminNavEffects",action:()=>T("/effects/reload",{method:"POST"}).then(z=>B(z.ok?ServerI18n.t("effectsReloadFallback"):ServerI18n.t("cmdkToastEffectsReloadFailed"),z.ok)).catch(()=>B(ServerI18n.t("cmdkToastEffectsReloadFailed"),!1))},{id:"overlay-off",labelKey:"broadcastBigPause",subKey:"adminNavOverlay",action:()=>window.AdminOverlayControl?.setDisplay(!1)},{id:"reset-poll",labelKey:"cmdkActionResetPoll",subKey:"adminNavPolls",action:()=>T("/admin/poll/reset",{method:"POST"}).then(z=>B(z.ok?ServerI18n.t("cmdkToastPollReset"):ServerI18n.t("cmdkToastPollResetFailed"),z.ok)).catch(()=>B(ServerI18n.t("cmdkToastPollResetFailed"),!1))},{id:"export-backup",labelKey:"cmdkActionExportBackup",subKey:"adminNavBackup",action:()=>{location.hash="#/system/backup?export=full"}},{id:"export-records",labelKey:"cmdkActionExportRecords",subKey:"adminNavBackup",action:()=>{location.hash="#/system/backup?export=records"}},{id:"clear-history",labelKey:"cmdkActionClearHistory",subKey:"adminNavBackup",action:async()=>{if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("cmdkActionClearHistory"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("cmdkClearHistoryBody"),confirmLabel:ServerI18n.t("cmdkClearHistoryConfirm")}))return T("/admin/history/clear",{method:"POST"}).then(q=>B(q.ok?ServerI18n.t("cmdkToastHistoryCleared"):ServerI18n.t("cmdkToastHistoryClearFailed"),q.ok)).catch(()=>B(ServerI18n.t("cmdkToastHistoryClearFailed"),!1))}},{id:"logout",labelKey:"logout",sub:"",action:()=>fetch("/logout",{method:"POST",credentials:"same-origin"}).finally(()=>location.reload())},{id:"reload-page",labelKey:"cmdkActionReloadPage",sub:"",action:()=>location.reload()}],j=null,E=null,_=null,w="",g=[],R=[],I=0,C=null,$=null,P=null,L=15e3;function k(z){return String(z??"").replace(/[&<>"']/g,q=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[q])}function m(z,q){if(!q)return 0;let h=String(z||"").toLowerCase(),S=q.toLowerCase(),U=0,O=0,W=0,Z=0;for(;U<h.length&&O<S.length;)h[U]===S[O]?(O++,Z++,W+=2+Z):Z=0,U++;return O<S.length?-1:(h.startsWith(S)&&(W+=10),W)}function y(){let z=document.createElement("div");z.className="admin-cmdk",z.setAttribute("hidden",""),z.setAttribute("aria-hidden","true"),z.innerHTML=`
      <div class="admin-cmdk-backdrop" data-cmdk-close></div>
      <div class="admin-cmdk-panel" role="dialog" aria-modal="true" aria-label="Command palette">
        <div class="admin-cmdk-search">
          <span class="admin-cmdk-search-icon" aria-hidden="true">\u2315</span>
          <input type="text" class="admin-cmdk-input" placeholder="${ServerI18n.t("cmdkSearchPlaceholder")}" autocomplete="off" spellcheck="false" />
          <span class="admin-cmdk-prompt">\u2318K</span>
        </div>
        <ul class="admin-cmdk-list" role="listbox"></ul>
        <div class="admin-cmdk-foot">
          <span><kbd>\u2191\u2193</kbd> ${ServerI18n.t("cmdkFootSelect")}</span>
          <span><kbd>\u21B5</kbd> ${ServerI18n.t("cmdkFootRun")}</span>
          <span><kbd>\u2318K</kbd> ${ServerI18n.t("cmdkFootToggle")}</span>
        </div>
      </div>
    `,document.body.appendChild(z),j=z,E=z.querySelector(".admin-cmdk-input"),_=z.querySelector(".admin-cmdk-list"),z.addEventListener("click",q=>{q.target.matches("[data-cmdk-close]")&&Q()}),E.addEventListener("input",q=>{w=q.target.value,A()}),E.addEventListener("keydown",u),_.addEventListener("click",q=>{let h=q.target.closest("[data-cmdk-idx]");h&&(I=parseInt(h.dataset.cmdkIdx,10)||0,a())})}function u(z){if(z.key==="Escape"){z.preventDefault(),Q();return}if(z.key==="ArrowDown"){z.preventDefault(),s(1);return}if(z.key==="ArrowUp"){z.preventDefault(),s(-1);return}if(z.key==="Enter"){z.preventDefault(),a();return}}function s(z){if(!g.length)return;I=(I+z+g.length)%g.length,N();let q=_.querySelector(`[data-cmdk-idx="${I}"]`);q&&q.scrollIntoView({block:"nearest"})}function a(){let z=g[I];if(z){if(z.type==="route")window.location.hash="#/"+z.route,Q();else if(z.type==="setting")window.location.hash="#/"+z.route,setTimeout(()=>window.dispatchEvent(new Event("hashchange")),20),setTimeout(()=>{let q=document.getElementById(z.section);q&&(q.scrollIntoView({behavior:"smooth",block:"start"}),q.tagName==="DETAILS"&&!q.open&&(q.open=!0))},80),Q();else if(z.type==="message")window.location.hash="#/live",Q();else if(z.type==="user")window.location.hash="#/moderation/bans",setTimeout(()=>{let q=document.getElementById("sec-fingerprints");q&&q.scrollIntoView({behavior:"smooth",block:"start"})},80),Q();else if(z.type==="theme"){let q=window.AdminThemes;(q&&q.activate?q.activate(z.id):Promise.resolve({ok:!1})).then(h=>{h.ok?(B(ServerI18n.t("cmdkThemeApplied",{name:z.label}),!0),P=null):B(ServerI18n.t("cmdkThemeApplyFailed"),!1)}).catch(()=>B(ServerI18n.t("cmdkThemeApplyFailed"),!1)),Q()}else if(z.type==="action"){try{let q=z.action&&z.action();q&&typeof q.then=="function"&&q.catch(()=>{})}catch{}Q()}}}let t={live:"adminNavGroupLive",overlay:"adminNavGroupLive",polls:"adminNavGroupLive",moderation:"adminNavGroupLive",viewer:"adminNavGroupAppearance",effects:"adminNavGroupAppearance",assets:"adminNavGroupAppearance",widgets:"adminNavGroupAppearance",system:"adminNavGroupSystem",history:"adminNavGroupSystem"};function n(z){return Object.entries(f()).map(([q,h])=>{let S=Math.max(m(h.title,z),m(q,z)),U=t[q];return{type:"route",route:q,label:h.title,sub:U?ServerI18n.t(U):"",score:S}}).filter(q=>q.score>=0)}function d(z){let q=f()[z];if(!q)return"";let h="adminRouteTitle_"+z,S=ServerI18n.t(h);return S!==h?S:q.title}function l(z){return o.map(q=>{let h=q.labelKey?ServerI18n.t(q.labelKey):q.label;return{type:"setting",route:q.route,tab:q.tab,section:q.section,label:d(q.route.split("/")[0])?`${d(q.route.split("/")[0])} \u203A ${h}`:h,sub:"",score:m(h,z)}}).filter(q=>q.score>=0)}function p(z){return C?(C.records||[]).map(h=>{let S=h.text||h.message||"",U=h.nickname||h.user||"guest",O=(h.timestamp||"").slice(11,19)||"\u2014",W=(h.fingerprint||h.fp||"").slice(0,8);return{type:"message",label:window.AdminUtils.joinList([S,"@"+U]),sub:window.AdminUtils.joinList([O,W&&ServerI18n.t("blkMatchFingerprint")+" "+W]),score:Math.max(m(S,z),m(U,z))}}).filter(h=>h.score>=0):[]}function e(z){if(!P)return[];let q=P.records||[],h=P.active||"";return q.map(S=>{let U=S.label||S.display_name||S.name||"",O=S.description||ServerI18n.t("cmdkThemeDefaultDesc"),W=S.name===h;return{type:"theme",id:S.name,label:W?ServerI18n.t("cmdkThemeActive",{name:U}):U,sub:O,score:Math.max(m(U,z),m(S.name||"",z),m(O,z))}}).filter(S=>S.score>=0)}function i(z){return x.map(q=>{let h=ServerI18n.t(q.labelKey),S=q.subKey?ServerI18n.t(q.subKey):q.sub;return{type:"action",id:q.id,label:h,sub:S,action:q.action,score:Math.max(m(h,z),m(q.id,z),m(S,z))}}).filter(q=>q.score>=0)}function r(z){return $?($.records||[]).map(h=>{let S=h.fingerprint||h.fp||h.id||"",U=h.ip||h.last_ip||"",O=h.nickname||"";return{type:"user",label:window.AdminUtils.joinList([O?"@"+O:"",S.slice(0,12)+"\u2026"]),sub:U||ServerI18n.t("cmdkIpUnknown"),score:Math.max(m(S,z),m(U,z),m(O,z))}}).filter(h=>h.score>=0):[]}async function v(){let z=Date.now(),q=[];(!C||z-C.at>L)&&q.push(fetch("/admin/history?hours=24&limit=50",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{C={at:z,records:h&&h.records||[]}}).catch(()=>{C={at:z,records:[]}})),(!$||z-$.at>L)&&q.push(fetch("/admin/fingerprints?limit=50",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{$={at:z,records:h&&h.records||[]}}).catch(()=>{$={at:z,records:[]}})),(!P||z-P.at>L)&&q.push(fetch("/admin/themes",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{P={at:z,records:h&&h.themes||[],active:h&&h.active||""}}).catch(()=>{P={at:z,records:[],active:""}})),q.length&&await Promise.all(q)}let D={actions:5,pages:5,messages:4};async function A(){await v();let z=w.trim(),q={action:i(z),route:n(z),setting:l(z),theme:e(z),message:p(z),user:r(z)};g=[],R=[],b.forEach(h=>{let S=h.types.reduce((U,O)=>U.concat(q[O]||[]),[]).sort((U,O)=>O.score-U.score).slice(0,D[h.id]||5);S.length&&(R.push({id:h.id,labelKey:h.labelKey,from:g.length,count:S.length}),g=g.concat(S))}),I=0,N()}function N(){if(!g.length){_.innerHTML=`<li class="admin-cmdk-empty">${ServerI18n.t("cmdkEmptyResults")}</li>`;return}let z=[];R.forEach(q=>{z.push(`<li class="admin-cmdk-group" role="presentation">${k(ServerI18n.t(q.labelKey))}</li>`);for(let h=q.from;h<q.from+q.count;h++){let S=g[h],U=h===I;z.push(`
        <li class="admin-cmdk-row ${U?"is-active":""}"
            data-cmdk-idx="${h}" role="option" aria-selected="${U}">
          <span class="admin-cmdk-label">${k(S.label)}</span>
          <span class="admin-cmdk-sub">${k(S.sub||"")}</span>
          <span class="admin-cmdk-shortcut" aria-hidden="true">${U?"\u21B5":""}</span>
        </li>`)}}),_.innerHTML=z.join("")}function K(){j||y(),j.removeAttribute("hidden"),j.setAttribute("aria-hidden","false"),j.classList.add("is-open"),w="",E.value="",A(),setTimeout(()=>E.focus(),20)}function Q(){j&&(j.setAttribute("hidden",""),j.setAttribute("aria-hidden","true"),j.classList.remove("is-open"))}function se(){return!!(j&&!j.hasAttribute("hidden"))}window.AdminCommandPalette={open:K,close:Q,isOpen:se,toggle:()=>se()?Q():K()}})()});var hn=Se(()=>{(function(){"use strict";let c="sec-sessions-overview";var f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(t){return String(t).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},o={sessions:[],total:0,archiveLimit:100,archiveShown:0,archiveTotal:0,exportId:null,exportExtra:null,exportFormat:"csv",exportPii:!1,loading:!0};function b(t){if(t=Number(t)||0,t<=0)return"\u2014";var n=Math.floor(t/3600),d=Math.floor(t%3600/60),l=t%60;return n>0?n+"h "+d+"m":d>0?d+"m":l+"s"}function M(t){if(!t)return"\u2014";try{var n=typeof t=="number"?new Date(t<1e12?t*1e3:t):new Date(t);return n.toLocaleString(ServerI18n.dateLocale(),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return String(t)}}function T(){return'<div id="'+c+'" class="admin-sessions-page hud-page-stack lg:col-span-2" data-tpl="B"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("adminRouteTitle_sessions")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("sessionsPageNote")+'</p></div><div class="admin-sessions-table" id="admin-sessions-table-body"></div><div class="admin-sx-export" data-sessions-export hidden></div></div>'}function B(){return'<div class="admin-sessions-th"><span>'+f(ServerI18n.t("sessionsColSession"))+"</span><span>"+f(ServerI18n.t("sessionsColMessages"))+"</span><span>"+f(ServerI18n.t("sessionsColViewers"))+"</span><span>"+f(ServerI18n.t("sessionsLabelDuration"))+"</span><span></span></div>"}function x(t){return t.name||ServerI18n.t("sessionsFallbackName",{id:(t.id||"").slice(0,12)})}function j(){var t=document.getElementById("admin-sessions-table-body");if(t){if(o.loading){window.AdminSkeletons?(t.innerHTML="",t.appendChild(window.AdminSkeletons.listRows({rows:5}))):t.innerHTML='<div class="admin-sessions-loading">'+ServerI18n.t("sessionsLoadingText")+"</div>";return}if(!o.sessions.length){t.innerHTML="";var n=window.AdminEmpty.render("sessions");n.dataset.emptyKind="sessions",t.appendChild(n);return}var d=o.sessions.map(function(p){var e=f(p.id||"");return'<div class="admin-sessions-tr'+(p.is_live?" is-live":"")+'" data-session-id="'+e+'" role="button" tabindex="0"><span class="admin-sessions-td-name">'+(p.is_live?'<span class="admin-sessions-livedot" aria-hidden="true"></span>':"")+f(x(p))+'<span class="admin-sessions-td-sub">'+f(M(p.started_at))+'</span></span><span class="admin-sessions-td-num">'+I(p.msg_count)+'</span><span class="admin-sessions-td-num">'+I(p.viewer_count)+'</span><span class="admin-sessions-td-num">'+f(b(p.duration_s))+'</span><button type="button" class="admin-sessions-export-btn" data-sessions-export-open="'+e+'">'+f(ServerI18n.t("sessionsExportBtn"))+" \u203A</button></div>"}).join(""),l="";o.archiveTotal>o.archiveShown&&o.archiveLimit<1e3&&(l='<div class="admin-sessions-more"><span>'+f(ServerI18n.t("sessionsShowingRecent",{n:o.archiveShown,total:o.archiveTotal}))+'</span><button type="button" class="admin-ui-action" data-sessions-show-all>'+f(ServerI18n.t("sessionsShowAll"))+"</button></div>"),t.innerHTML=B()+d+l}}var E=[{id:"csv",labelKey:"sessionsExportFmtCsv"},{id:"json",labelKey:"sessionsExportFmtJson"},{id:"srt",labelKey:"sessionsExportFmtSrt"}];function _(){var t=document.querySelector("[data-sessions-export]");if(t){if(!o.exportId){t.hidden=!0,t.innerHTML="";return}var n=o.sessions.find(function(l){return l.id===o.exportId})||(o.exportExtra&&o.exportExtra.id===o.exportId?o.exportExtra:null);if(!n){o.exportId=null,t.hidden=!0,t.innerHTML="";return}var d=E.map(function(l){return'<button type="button" class="admin-sx-export__seg'+(l.id===o.exportFormat?" is-active":"")+'" data-sessions-export-fmt="'+l.id+'" aria-pressed="'+(l.id===o.exportFormat?"true":"false")+'">'+f(ServerI18n.t(l.labelKey))+"</button>"}).join("");t.hidden=!1,t.innerHTML='<div class="admin-sx-export__head"><h3 class="admin-sx-export__title">'+f(ServerI18n.t("sessionsExportTitle",{name:x(n)}))+'</h3><button type="button" class="admin-sx-export__close" data-sessions-export-close aria-label="'+f(ServerI18n.t("close"))+'">\xD7</button></div><div class="admin-sx-export__segs" role="group">'+d+'</div><label class="admin-sx-export__pii"><input type="checkbox" data-sessions-export-pii'+(o.exportPii?" checked":"")+' /><span><span class="admin-sx-export__pii-label">'+f(ServerI18n.t("sessionsExportPii"))+'</span><span class="admin-sx-export__pii-warn">'+f(ServerI18n.t("sessionsExportPiiWarn"))+'</span></span></label><div class="admin-sx-export__actions"><button type="button" class="admin-sx-export__secondary" data-sessions-replay>'+f(ServerI18n.t("sessionsReplayBtn"))+'</button><button type="button" class="admin-sx-export__primary" data-sessions-download>'+f(ServerI18n.t("sessionsDownloadBtn",{fmt:o.exportFormat.toUpperCase()}))+"</button></div>"}}function w(){if(o.exportId){var t="/admin/sessions/"+encodeURIComponent(o.exportId)+"/export?format="+encodeURIComponent(o.exportFormat)+"&include_pii="+(o.exportPii?"1":"0"),n=document.createElement("a");n.href=t,n.rel="noopener",document.body.appendChild(n),n.click(),n.remove()}}async function g(){var t=o.exportId;if(t)try{var n=await fetch("/admin/sessions/"+encodeURIComponent(t)+"/export?format=json",{credentials:"same-origin"});if(!n.ok)throw new Error("HTTP "+n.status);var d=await n.json(),l=(d.records||[]).slice(0,500);if(!l.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}var p=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:l,speedMultiplier:1})});if(p.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!p.ok)throw new Error("HTTP "+p.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0),window.AdminReplayControls&&window.AdminReplayControls.notifyStarted()}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function R(){j(),_()}function I(t){return t==null||t===""||!isFinite(Number(t))?"\u2014":Number(t).toLocaleString()}function C(t){return t==null||t===""?NaN:typeof t=="number"?t*1e3:Date.parse(t)}function $(t){var n=Date.now(),d=t.filter(function(l){return l._explicit&&l.msg_count!=null}).map(function(l){var p=C(l.started_at),e=l.ended_at==null?n:C(l.ended_at);return[p,isNaN(e)?n:e]}).filter(function(l){return!isNaN(l[0])});return t.filter(function(l){if(l._explicit)return!0;var p=C(l.started_at),e=C(l.ended_at);return isNaN(p)?!0:(isNaN(e)&&(e=p),!d.some(function(i){return p<=i[1]&&e>=i[0]}))})}async function P(){o.loading=!0,j();try{var[t,n]=await Promise.all([fetch("/admin/session/archive?limit="+o.archiveLimit,{credentials:"same-origin"}),fetch("/admin/sessions?hours=168",{credentials:"same-origin"})]),d=[],l=[];if(o.archiveShown=0,o.archiveTotal=0,t.ok){var p=await t.json();d=Array.isArray(p.sessions)?p.sessions:[],o.archiveShown=d.length,o.archiveTotal=Number(p.total)||d.length,d.forEach(function(N){N._explicit=!0})}if(n.ok){var e=await n.json();l=Array.isArray(e.sessions)?e.sessions:[]}var i=d.slice(),r=new Set(d.map(function(N){return N.id}));l.forEach(function(N){r.has(N.id)||i.push(N)}),i.sort(function(N,K){return(C(K.started_at)||0)-(C(N.started_at)||0)});try{var v=await fetch("/admin/session/current",{credentials:"same-origin"});if(v.ok){var D=await v.json();if(D.status==="live"){var A=Object.assign({},D,{id:D.id,ended_at:null,is_live:!0,msg_count:D.message_count,viewer_count:D.viewer_count,duration_s:D.started_at?Math.max(0,Math.floor(Date.now()/1e3-Number(D.started_at))):null,_explicit:!0});i.unshift(A)}}}catch{}i=$(i),o.sessions=i,o.total=i.length}catch(N){console.error("[admin-sessions] fetch error:",N),o.sessions=[],o.total=0,window.showToast&&window.showToast(ServerI18n.t("sessionsToastLoadFailed",{msg:N.message||""}),!1)}finally{o.loading=!1,R(),m()}}function L(t){t&&(window.location.hash="#/session-detail?id="+encodeURIComponent(t))}function k(t){o.exportId=t,_();var n=document.querySelector("[data-sessions-export]");n&&n.scrollIntoView({block:"nearest"})}function m(){var t=/[?&]export=([^&]+)/.exec(window.location.hash||"");if(t){var n=decodeURIComponent(t[1]);if(o.sessions.some(function(d){return d.id===n})){k(n);return}fetch("/admin/session/archive/"+encodeURIComponent(n),{credentials:"same-origin"}).then(function(d){return d.ok?d.json():null}).then(function(d){var l=d&&d.session;if(!l||l.id!==n){window.showToast&&window.showToast(ServerI18n.t("sessionsExportNotFound"),!1);return}o.exportExtra=l,k(n)}).catch(function(){window.showToast&&window.showToast(ServerI18n.t("sessionsExportNotFound"),!1)})}}function y(){var t=document.getElementById(c);t&&(t.addEventListener("click",function(n){if(n.target.closest("[data-sessions-show-all]")){o.archiveLimit=1e3,P();return}var d=n.target.closest("[data-sessions-export-open]");if(d){n.stopPropagation(),k(d.dataset.sessionsExportOpen);return}if(n.target.closest("[data-sessions-export-close]")){o.exportId=null,_();return}var l=n.target.closest("[data-sessions-export-fmt]");if(l){o.exportFormat=l.dataset.sessionsExportFmt,_();return}if(n.target.closest("[data-sessions-replay]")){g();return}if(n.target.closest("[data-sessions-download]")){w();return}var p=n.target.closest(".admin-sessions-tr");p&&L(p.dataset.sessionId||null)}),t.addEventListener("change",function(n){var d=n.target.closest("[data-sessions-export-pii]");d&&(o.exportPii=!!d.checked)}),t.addEventListener("keydown",function(n){if(!(n.key!=="Enter"&&n.key!==" ")){var d=n.target.closest(".admin-sessions-tr");d&&(n.preventDefault(),L(d.dataset.sessionId||null))}}))}function u(){let t=document.getElementById(c);if(!t)return;let n=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf==="sessions";t.style.display=n?"":"none",n&&!t.dataset.active&&P(),t.dataset.active=n?"1":""}function s(){let t=document.getElementById("settings-grid");!t||document.getElementById(c)||(t.insertAdjacentHTML("beforeend",T()),y(),u())}function a(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",s),document.addEventListener("admin-route-applied",u),s())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",a):a()})()});var gn=Se(()=>{(function(){"use strict";let c="sec-session-detail-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(q){return String(q).replace(/[&<>"']/g,function(h){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[h]})},o={sessionId:null,session:null,records:[],density:[],loading:!1,error:null,msgQuery:"",msgFilter:"all",annotations:[],activeAnnId:null,hoverTsMs:null},b=!1,M={highlight:{icon:"\u2605",color:"var(--color-primary)",label:"HIGHLIGHT",shape:"star"},vote:{icon:"\u22B7",color:"var(--hud-amber)",label:"VOTE",shape:"circle"},note:{icon:"\u25CF",color:"var(--color-text-muted)",label:"NOTE",shape:"circle"},warning:{icon:"!",color:"var(--hud-crimson)",label:"WARNING",shape:"square"}};function T(){let q=window.location.hash||"",h=q.indexOf("?");if(h===-1)return null;let S=q.slice(h+1);return new URLSearchParams(S).get("id")||null}function B(q){if(!q)return"\u2014";try{let h=new Date(typeof q=="number"&&q<1e12?q*1e3:q);if(isNaN(h.getTime()))return String(q);let S=U=>String(U).padStart(2,"0");return`${h.getFullYear()}-${S(h.getMonth()+1)}-${S(h.getDate())} ${S(h.getHours())}:${S(h.getMinutes())}:${S(h.getSeconds())}`}catch{return String(q)}}function x(q){if(!q||q<0)return"\u2014";let h=Math.round(Number(q)),S=Math.floor(h/3600),U=Math.floor(h%3600/60),O=h%60;return S>0?`${S}h ${U}m ${O}s`:U>0?`${U}m ${O}s`:`${O}s`}function j(q,h){if(!q||!h)return"";try{let S=Math.max(0,Math.round((new Date(q)-new Date(h))/1e3)),U=Math.floor(S/60),O=S%60;return`+${String(U).padStart(2,"0")}:${String(O).padStart(2,"0")}`}catch{return""}}function E(q){let h=Number(q);return isNaN(h)?"\u2014":h.toLocaleString()}function _(q){if(!q)return"#64748b";let h=0;for(let U=0;U<q.length;U++)h=h*31+q.charCodeAt(U)>>>0;return`hsl(${h%360}, 60%, 60%)`}function w(){return`
      <div id="${c}" class="admin-sd-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title" data-sd-title>${ServerI18n.t("sessionDetailPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("sessionDetailPageNote")}</p>
        </div>

        <div class="admin-sd-loading" data-sd-loading hidden>
          <div class="admin-sd-loading-spinner" aria-hidden="true"></div>
          <span>${ServerI18n.t("sessionDetailLoadingText")}</span>
        </div>
        <div class="admin-sd-error" data-sd-error hidden>
          <span data-sd-error-msg></span>
          <button type="button" class="admin-ui-action admin-sd-retry-action" data-sd-action="retry">${ServerI18n.t("sessionDetailRetryBtn")}</button>
        </div>

        <article class="admin-sd-card admin-sd-header" data-sd-session-header hidden>
          <a class="admin-sd-back-link" href="#/history/sessions" data-sd-action="back">\u2039 ${ServerI18n.t("adminRouteTitle_history")}</a>
          <div class="admin-sd-name" data-sd-session-id></div>
          <div class="admin-sd-time"><span data-sd-meta-start></span>${ServerI18n.t("uiListSep")}<span data-sd-meta-duration></span></div>
          <div class="admin-sd-headactions">
            <button type="button" class="admin-ui-action" data-sd-action="replay">${ServerI18n.t("sessionsReplayBtn")}</button>
            <button type="button" class="admin-ui-action is-primary" data-sd-action="export">${ServerI18n.t("sessionsExportBtn")}</button>
          </div>
        </article>

        <div class="admin-sd-kpis" data-sd-kpis hidden>
          <div class="admin-sd-kpi"><div class="k">${ServerI18n.t("sessionDetailStatMsgCount")}</div><div class="v" data-sd-stat="msg_count">\u2014</div></div>
          <div class="admin-sd-kpi"><div class="k">${ServerI18n.t("sessionDetailStatViewerCount")}</div><div class="v" data-sd-stat="viewer_count">\u2014</div></div>
          <div class="admin-sd-kpi"><div class="k">${ServerI18n.t("sessionDetailStatPeak")}</div><div class="v" data-sd-stat="peak">\u2014</div><div class="sub" data-sd-stat-sub="peak"></div></div>
          <div class="admin-sd-kpi"><div class="k">${ServerI18n.t("sessionDetailStatBlocked")}</div><div class="v" data-sd-stat="blocked">\u2014</div></div>
        </div>

        <section class="admin-sd-card admin-sd-recap" data-sd-polls hidden>
          <div class="admin-sd-recap-head">
            <h3 class="admin-sd-recap-title">${ServerI18n.t("sessionDetailPollsTitle")}</h3>
            <button type="button" class="admin-ui-action" data-sd-action="export-polls">${ServerI18n.t("sessionDetailExportCsv")}</button>
          </div>
          <div data-sd-polls-list></div>
        </section>

        <section class="admin-sd-card admin-sd-recap" data-sd-questions hidden>
          <div class="admin-sd-recap-head">
            <h3 class="admin-sd-recap-title" data-sd-questions-title></h3>
            <button type="button" class="admin-ui-action" data-sd-action="export-questions">${ServerI18n.t("sessionDetailExportCsv")}</button>
          </div>
          <ol class="admin-sd-qa-list" data-sd-questions-list></ol>
        </section>

        <div class="admin-sd-msgs-wrap" data-sd-msgs-wrap hidden>
          <div class="admin-sd-msgbar">
            <input type="search" class="admin-ui-input admin-sd-search" data-sd-search
                   placeholder="${ServerI18n.t("sessionDetailSearchPlaceholder")}"
                   aria-label="${ServerI18n.t("sessionDetailSearchPlaceholder")}" />
            <span class="admin-sd-seg" role="group">
              <button type="button" class="is-active" data-sd-filter="all">${ServerI18n.t("sessionDetailFilterAll")}</button>
              <button type="button" data-sd-filter="blocked" data-sd-blocked-btn>${ServerI18n.t("sessionDetailStatBlocked")}</button>
            </span>
          </div>
          <div class="admin-sd-msgs-list" data-sd-msgs-list></div>
        </div>

        <details class="admin-sd-timeline-wrap" data-sd-timeline-wrap hidden>
          <summary class="admin-sd-timeline-summary">${ServerI18n.t("sessionDetailSecDensity")}</summary>
          <div class="admin-sd-timeline-head">
            <span class="admin-sd-peak-marker" data-sd-peak-label></span>
            <span class="admin-sd-timeline-spacer"></span>
            <span class="admin-sd-ann-count" data-sd-ann-count></span>
            <button type="button" class="admin-sd-ann-add" data-sd-action="add-annotation">${ServerI18n.t("sessionDetailAddAnnotationBtn")}</button>
          </div>
          <div class="admin-sd-timeline-inner" data-sd-timeline-inner>
            <div class="admin-sd-timeline" data-sd-timeline></div>
            <div class="admin-sd-ann-layer" data-sd-ann-layer aria-hidden="true"></div>
            <div class="admin-sd-ann-hover" data-sd-ann-hover hidden></div>
          </div>
          <div class="admin-sd-timeline-axis" data-sd-timeline-axis></div>
          <div class="admin-sd-ann-legend" data-sd-ann-legend></div>
          <div class="admin-sd-ann-list" data-sd-ann-list></div>
        </details>
      </div>
    `}async function g(q){if(!q){L(ServerI18n.t("sessionDetailErrMissingId"));return}P(!0);try{let h=await fetch(`/admin/sessions/${encodeURIComponent(q)}`,{credentials:"same-origin"});if(h.status===404&&(h=await fetch(`/admin/session/archive/${encodeURIComponent(q)}`,{credentials:"same-origin"})),!h.ok)throw new Error(`HTTP ${h.status}`);let S=await h.json();o.session=S.session||null,o.records=S.records||[],o.density=S.density||[],P(!1),a(),R()}catch(h){P(!1),L(ServerI18n.t("sessionDetailErrLoadFailed",{msg:h.message||ServerI18n.t("sessionDetailUnknownError")}))}}async function R(){if(o.sessionId)try{let q=await fetch(`/admin/replay/annotations?session_id=${encodeURIComponent(o.sessionId)}`,{credentials:"same-origin"});if(!q.ok)return;let h=await q.json();o.annotations=Array.isArray(h.annotations)?h.annotations:[],e()}catch{}}function I(){let q=o.session;if(!q)return 0;if(q.duration_s)return Math.round(q.duration_s*1e3);if(q.duration)return Math.round(q.duration*1e3);let h=q.started_at||q.start_time,S=q.ended_at||q.end_time;if(h&&S)try{return Math.max(0,new Date(S)-new Date(h))}catch{return 0}return o.density&&o.density.length?o.density.length*60*1e3:0}function C(q){let h=Date.parse(q||0);if(Number.isNaN(h))return"\u2014";let S=new Date(h),U=O=>String(O).padStart(2,"0");return`${U(S.getHours())}:${U(S.getMinutes())}:${U(S.getSeconds())}`}function $(q){let h=Math.floor(q/1e3),S=Math.floor(h/3600),U=Math.floor(h%3600/60),O=h%60,W=Z=>String(Z).padStart(2,"0");return S>0?`${W(S)}:${W(U)}:${W(O)}`:`${W(U)}:${W(O)}`}function P(q){o.loading=q;let h=document.querySelector("[data-sd-loading]"),S=document.querySelector("[data-sd-error]");h&&(h.hidden=!q),S&&q&&(S.hidden=!0);let U=document.querySelector("[data-sd-timeline-wrap]");if(U&&window.AdminSkeletons){let O=U.querySelector("[data-sd-timeline-skel]");q?(U.hidden=!1,O||(O=window.AdminSkeletons.chart(),O.setAttribute("data-sd-timeline-skel","1"),U.appendChild(O))):O&&O.remove()}}function L(q){o.error=q;let h=document.querySelector("[data-sd-error]"),S=document.querySelector("[data-sd-error-msg]");h&&(h.hidden=!1),S&&(S.textContent=q),["data-sd-session-header","data-sd-kpis","data-sd-timeline-wrap","data-sd-msgs-wrap"].forEach(function(U){let O=document.querySelector(`[${U}]`);O&&(O.hidden=!0)})}function k(){return(o.session&&Array.isArray(o.session.questions)?o.session.questions.slice():[]).sort(function(h,S){return(S.votes||0)+(S.copies||0)-((h.votes||0)+(h.copies||0))})}function m(){let q=o.session||{},h=Array.isArray(q.polls)?q.polls:[],S=document.querySelector("[data-sd-polls]"),U=document.querySelector("[data-sd-polls-list]");S&&U&&(S.hidden=h.length===0,U.innerHTML=h.map(function(re){return(re.questions||[]).map(function(me){let he=me.total_votes||0,xe=Math.max.apply(null,(me.options||[]).map(function($e){return $e.count||0}).concat([0]));return'<div class="admin-sd-poll"><div class="admin-sd-poll-q">'+f(me.text||"")+'<span class="admin-sd-poll-total">'+f(ServerI18n.t("sessionDetailPollVotes",{n:he}))+"</span></div>"+(me.options||[]).map(function($e){let De=he?Math.round(($e.count||0)*100/he):0;return'<div class="admin-sd-poll-opt'+(he&&($e.count||0)===xe?" is-lead":"")+'"><span class="admin-sd-poll-key">'+f($e.key||"")+'</span><span class="admin-sd-poll-text">'+f($e.text||"")+'</span><span class="admin-sd-poll-bar" aria-hidden="true"><span style="width:'+De+'%"></span></span><span class="admin-sd-poll-num">'+($e.count||0)+'<span class="admin-sd-poll-pct">'+De+"%</span></span></div>"}).join("")+"</div>"}).join("")}).join(""));let O=k(),W=document.querySelector("[data-sd-questions]"),Z=document.querySelector("[data-sd-questions-list]"),ae=document.querySelector("[data-sd-questions-title]");W&&Z&&(W.hidden=O.length===0,ae&&(ae.textContent=ServerI18n.t("sessionDetailQuestionsTitle",{n:O.length})),Z.innerHTML=O.map(function(re){let me=[ServerI18n.t("sessionDetailQuestionAsked",{n:re.copies||1})];return re.votes&&me.push(ServerI18n.t("sessionDetailQuestionVotes",{n:re.votes})),re.state==="answered"&&me.push(ServerI18n.t("sessionDetailQuestionAnswered")),'<li class="admin-sd-qa'+(re.state==="answered"?" is-answered":"")+'"><span class="admin-sd-qa-text">'+f(re.text||"")+'</span><span class="admin-sd-qa-meta">'+me.map(function(he){return"<span>"+f(he)+"</span>"}).join("")+"</span></li>"}).join(""))}function y(q,h){let S=window.AdminUtils&&window.AdminUtils.csvCell||function(W){let Z=String(W??"");return/[",\n]/.test(Z)?'"'+Z.replace(/"/g,'""')+'"':Z},U="\uFEFF"+h.map(function(W){return W.map(S).join(",")}).join(`
`),O=document.createElement("a");O.href=URL.createObjectURL(new Blob([U],{type:"text/csv;charset=utf-8"})),O.download=q,document.body.appendChild(O),O.click(),O.remove(),setTimeout(function(){URL.revokeObjectURL(O.href)},1e3)}function u(){let q=o.session||{},h=[["poll","question","key","option","votes","percent"]];(q.polls||[]).forEach(function(S,U){(S.questions||[]).forEach(function(O){(O.options||[]).forEach(function(W){let Z=O.total_votes?Math.round((W.count||0)*100/O.total_votes):0;h.push([U+1,O.text,W.key,W.text,W.count||0,Z])})})}),y((q.id||"session")+"-polls.csv",h)}function s(){let q=o.session||{},h=[["question","asked","upvotes","state","source"]];k().forEach(function(S){h.push([S.text,S.copies||1,S.votes||0,S.state||"",S.source||""])}),y((q.id||"session")+"-questions.csv",h)}function a(){t(),n(),m(),d(),p(),e();let q=document.querySelector("[data-sd-error]");q&&(q.hidden=!0)}function t(){let q=o.session,h=document.querySelector("[data-sd-session-header]");if(!h)return;h.hidden=!1;let S=document.querySelector("[data-sd-session-id]"),U=document.querySelector("[data-sd-meta-start]"),O=document.querySelector("[data-sd-meta-duration]"),W=document.querySelector("[data-sd-title]"),Z=q&&(q.session_id||q.id)||o.sessionId||"\u2014";S&&(S.textContent=q&&q.name||Z),U&&(U.textContent=B(q&&(q.started_at||q.start_time))),O&&(O.textContent=x(q&&(q.duration_s||q.duration))),W&&(W.textContent=ServerI18n.t("sessionDetailTitleWithId",{id:String(Z).slice(-8)}))}function n(){let q=o.session;if(!q)return;let h=document.querySelector("[data-sd-kpis]");h&&(h.hidden=!1);let S=function(Z,ae,re){let me=document.querySelector(`[data-sd-stat="${Z}"]`);me&&(me.textContent=ae);let he=document.querySelector(`[data-sd-stat-sub="${Z}"]`);he&&(he.textContent=re||"")};S("msg_count",E(q.msg_count)),S("viewer_count",E(q.viewer_count));let U=Array.isArray(o.density)?o.density:[];if(U.length){let Z=0,ae=0;U.forEach(function(he,xe){he>Z&&(Z=he,ae=xe)});let re=Date.parse(q.started_at||q.start_time||0),me="";if(!Number.isNaN(re)){let he=new Date(re+ae*6e4),xe=$e=>String($e).padStart(2,"0");me=`${xe(he.getHours())}:${xe(he.getMinutes())}`}S("peak",E(Z),me)}else S("peak","\u2014","");let O=Number(q.blocked_count)||0;S("blocked",E(O));let W=document.querySelector("[data-sd-blocked-btn]");W&&(W.textContent=ServerI18n.t("sessionDetailStatBlocked")+(O?" "+O:""),W.disabled=O===0)}function d(){let q=document.querySelector("[data-sd-timeline-wrap]"),h=document.querySelector("[data-sd-timeline]"),S=document.querySelector("[data-sd-timeline-axis]"),U=document.querySelector("[data-sd-peak-label]");if(!q||!h||!S)return;let O=o.density;if(!O||O.length===0){q.hidden=!0;return}q.hidden=!1;let W=Math.max(1,...O),Z=0;O.forEach(function($e,De){$e>O[Z]&&(Z=De)});let ae=O.map(function($e,De){let X=Math.max(2,Math.round($e/W*100));return`<div class="admin-sd-bar${De===Z?" is-peak":""}" style="height:${X}%" title="${ServerI18n.t("sessionDetailBarTitle",{count:$e,minute:De+1})}" aria-label="${ServerI18n.t("sessionDetailBarAriaLabel",{count:$e})}"></div>`}).join("");h.innerHTML=ae;let re=o.session,me=B(re&&(re.started_at||re.start_time)).slice(11,16)||"00:00",he=B(re&&(re.ended_at||re.end_time)).slice(11,16)||"",xe=O.length>2?`+${Math.round(O.length/2)}min`:"";S.innerHTML=`
      <span class="admin-sd-axis-label">${f(me)}</span>
      <span class="admin-sd-axis-label" style="text-align:center">${f(xe)}</span>
      <span class="admin-sd-axis-label" style="text-align:right">${f(he)}</span>
    `,U&&(U.textContent=ServerI18n.t("sessionDetailPeakLabel",{count:O[Z],minute:Z}))}function l(){let q=(o.msgQuery||"").trim().toLowerCase();return o.records.filter(function(h){let S=(h.status||"shown")==="blocked";return o.msgFilter==="blocked"&&!S?!1:q?String(h.text||"").toLowerCase().indexOf(q)!==-1||String(h.nickname||"").toLowerCase().indexOf(q)!==-1:!0})}function p(){let q=document.querySelector("[data-sd-msgs-wrap]"),h=document.querySelector("[data-sd-msgs-list]");if(!q||!h)return;if(!o.records.length){q.hidden=!0;return}q.hidden=!1;let S=l().slice(0,300);if(!S.length){h.innerHTML='<div class="admin-sd-msgs-empty">'+f(ServerI18n.t("sessionDetailNoMatch"))+"</div>";return}h.innerHTML=S.map(function(U){let O=(U.status||"shown")==="blocked",W=_(U.fingerprint||U.fp||""),Z=C(U.timestamp||U.created_at),ae=String(U.nickname||"").trim();return`
        <div class="admin-sd-msg-row${O?" is-blocked":""}">
          <span class="admin-sd-msg-time">${f(Z)}</span>
          <span class="admin-sd-msg-dot" style="background:${W}" aria-hidden="true"></span>
          <span class="admin-sd-msg-text">${f(U.text||"")}</span>
          <span class="admin-sd-msg-status">
            ${f(ServerI18n.t("deliveryStatus_"+(U.status||"shown")))}
            ${U.delivery_reason?`<span class="admin-sd-msg-rule">${f(ServerI18n.t("deliveryReason_"+U.delivery_reason))}</span>`:""}
            ${O&&U.blockedBy?`<span class="admin-sd-msg-rule">${f(ServerI18n.t("sessionDetailBlockedBy",{rule:U.blockedBy}))}</span>`:""}
          </span>
          <span class="admin-sd-msg-nick">${f(ae||ServerI18n.t("audienceAnonymous"))}</span>
        </div>`}).join("")}function e(){let q=o.annotations||[],h=I(),S=document.querySelector("[data-sd-ann-count]");S&&(S.textContent=q.length?ServerI18n.t("sessionDetailAnnCount",{n:q.length}):"");let U=document.querySelector("[data-sd-ann-layer]");U&&(!h||q.length===0?U.innerHTML="":U.innerHTML=q.map(function(Z){let ae=M[Z.label]||M.note,re=Math.min(100,Math.max(0,Z.ts_ms/h*100)),me=Z.id===o.activeAnnId;return`
            <button type="button"
              class="admin-sd-ann-marker is-shape-${ae.shape}${me?" is-active":""}"
              data-sd-ann-marker="${f(Z.id)}"
              style="left:${re.toFixed(2)}%;--ann-color:${ae.color}"
              title="${f(window.AdminUtils.joinList([ae.label,$(Z.ts_ms)]))}"
              aria-label="${f(ae.label)} at ${$(Z.ts_ms)}: ${f(Z.note||"")}">
              ${ae.shape==="square"?'<span class="admin-sd-ann-marker-glyph">!</span>':""}
              ${me?`<span class="admin-sd-ann-tip"><span style="color:${ae.color}">${ae.icon}</span> ${f((Z.note||"").slice(0,40))}${(Z.note||"").length>40?"\u2026":""}</span>`:""}
            </button>`}).join(""));let O=document.querySelector("[data-sd-ann-legend]");O&&(O.innerHTML=Object.keys(M).map(function(Z){let ae=M[Z],re=ae.shape==="square"?"2px":ae.shape==="star"?"0":"50%";return`<span class="admin-sd-ann-legend-item">
          <span class="admin-sd-ann-legend-dot" style="background:${ae.color};border-radius:${re}"></span>
          <span class="admin-sd-ann-legend-label">${ae.label}</span>
        </span>`}).join(""));let W=document.querySelector("[data-sd-ann-list]");if(W){if(q.length===0){W.innerHTML="";let Z=window.AdminEmpty.renderCustom({icon:"\u25C6",title:ServerI18n.t("sessionDetailAnnEmptyTitle"),desc:ServerI18n.t("sessionDetailAnnEmptyDesc")});Z.dataset.emptyKind="session-annotations",W.appendChild(Z);return}W.innerHTML=q.map(function(Z){let ae=M[Z.label]||M.note,re=Z.id===o.activeAnnId,he=(Z.note||"").length>80?(Z.note||"").slice(0,80)+"\u2026":Z.note||"";return`
        <div class="admin-sd-ann-row${re?" is-active":""}" data-sd-ann-row="${f(Z.id)}">
          <span class="admin-sd-ann-ts" style="color:${ae.color}">${$(Z.ts_ms)}</span>
          <span class="admin-sd-ann-chip" style="--ann-color:${ae.color}">${ae.icon} ${ae.label}</span>
          <span class="admin-sd-ann-note">${f(he)}</span>
          <button type="button" class="admin-sd-ann-del" data-sd-ann-del="${f(Z.id)}" aria-label="${ServerI18n.t("sessionDetailAnnDeleteAria")}" title="${ServerI18n.t("sessionDetailAnnDeleteTitle")}">\u{1F5D1}</button>
        </div>`}).join("")}}function i(q){if(!o.sessionId)return;let h=window.HudConfirm;if(!h){let re=window.prompt(ServerI18n.t("sessionDetailPromptFallback",{time:$(q)}),"");re!=null&&re.trim()&&r(q,"note",re.trim());return}let U="highlight",O="",W=document.createElement("div");W.className="admin-sd-ann-modal-body",W.innerHTML=`
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlTime")}</div>
        <div class="admin-sd-ann-modal-time">${$(q)}</div>
        <div class="admin-sd-ann-modal-hint">${ServerI18n.t("sdAnnPrefilled")}</div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlLabel")}</div>
        <div class="admin-sd-ann-modal-labels" data-ann-modal-labels>
          ${Object.keys(M).map(function(re){let me=M[re];return`
              <button type="button" class="admin-sd-ann-modal-lbl${re==="highlight"?" is-active":""}"
                data-ann-label="${re}" style="--ann-color:${me.color}">
                <span class="admin-sd-ann-modal-lbl-icon">${me.icon}</span>
                <span class="admin-sd-ann-modal-lbl-text">${me.label}</span>
              </button>`}).join("")}
        </div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <!-- D-4 i18n: "NOTE \xB7 \u2264 280 \u5B57" is the same deferred EN\xB7\u4E2D\u6587
             bilingual monolabel pattern \u2014 left untouched (see PLAYBACK
             note in buildSection() above). -->
        <div class="admin-ui-monolabel">${window.AdminUtils.withNote(ServerI18n.t("uiNote"),ServerI18n.t("sessionDetailSecNote"))}</div>
        <textarea class="admin-sd-ann-modal-note" data-ann-modal-note
          placeholder="${ServerI18n.t("sessionDetailNotePlaceholder")}" maxlength="280"></textarea>
        <div class="admin-sd-ann-modal-counter" data-ann-modal-counter>0 / 280</div>
      </div>`,W.addEventListener("click",function(re){let me=re.target.closest("[data-ann-label]");me&&(U=me.dataset.annLabel,W.querySelectorAll(".admin-sd-ann-modal-lbl").forEach(function(he){he.classList.toggle("is-active",he===me)}))});let Z=W.querySelector("[data-ann-modal-note]"),ae=W.querySelector("[data-ann-modal-counter]");Z.addEventListener("input",function(){O=Z.value,ae.textContent=`${O.length} / 280`}),setTimeout(function(){Z&&Z.focus()},50),h.open({icon:"\u25C6",title:ServerI18n.t("sessionDetailAddAnnotationModalTitle"),subtitle:ServerI18n.t("cfmSubAddAnnotation"),severity:"info",confirmLabel:ServerI18n.t("sessionDetailConfirmAdd"),cancelLabel:ServerI18n.t("cancel"),body:W,width:460}).then(function(re){re&&r(q,U,Z.value.trim())})}async function r(q,h,S){if(o.sessionId)try{let U=await(window.csrfFetch||fetch)("/admin/replay/annotations",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({session_id:o.sessionId,ts_ms:Math.max(0,Math.round(q)),label:h||"note",note:S||""})});if(!U.ok)throw new Error(`HTTP ${U.status}`);let O=await U.json();O.annotation&&(o.annotations.push(O.annotation),o.annotations.sort(function(W,Z){return W.ts_ms-Z.ts_ms}),o.activeAnnId=O.annotation.id,e(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastAdded"),!0))}catch(U){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrAddFailed",{msg:U.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}async function v(q){if(q)try{let h=await(window.csrfFetch||fetch)(`/admin/replay/annotations/${encodeURIComponent(q)}`,{method:"DELETE",credentials:"same-origin"});if(!h.ok)throw new Error(`HTTP ${h.status}`);o.annotations=o.annotations.filter(function(S){return S.id!==q}),o.activeAnnId===q&&(o.activeAnnId=null),e(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastDeleted"),!0)}catch(h){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrDeleteFailed",{msg:h.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}function D(q){let h=document.querySelector("[data-sd-timeline-inner]"),S=document.querySelector("[data-sd-ann-hover]");if(!h||!S)return;let U=h.getBoundingClientRect();if(!U.width)return;let O=q.clientX-U.left,W=Math.min(1,Math.max(0,O/U.width)),Z=I();if(!Z){S.hidden=!0;return}let ae=Math.round(W*Z);o.hoverTsMs=ae,S.hidden=!1,S.style.left=`${(W*100).toFixed(2)}%`,S.textContent=ServerI18n.t("sessionDetailHoverAddCta",{time:$(ae)})}function A(){let q=document.querySelector("[data-sd-ann-hover]");q&&(q.hidden=!0),o.hoverTsMs=null}function N(q){if(q.target.closest("[data-sd-ann-marker]"))return;let h=document.querySelector("[data-sd-timeline-inner]");if(!h)return;let S=h.getBoundingClientRect();if(!S.width)return;let U=q.clientX-S.left,O=Math.min(1,Math.max(0,U/S.width)),W=I();W&&i(Math.round(O*W))}async function K(){if(o.sessionId)try{let q=o.records.slice(0,500);if(!q.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}let h=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:q,speedMultiplier:1})});if(h.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!h.ok)throw new Error("HTTP "+h.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function Q(q,h){if(q==="export-polls")u();else if(q==="export-questions")s();else if(q==="back")window.location.hash="#/history/sessions";else if(q==="retry")o.sessionId&&g(o.sessionId);else if(q==="export"){if(!o.sessionId)return;window.location.hash="#/history/sessions?export="+encodeURIComponent(o.sessionId)}else if(q==="replay")K();else if(q==="add-annotation"){let S=I(),U=o.hoverTsMs!=null?o.hoverTsMs:Math.round(S/2);i(U)}}function se(){if((window.location.hash||"").indexOf("/session-detail")===-1)return;let h=T();if(!h){o.sessionId=null,L(ServerI18n.t("sessionDetailErrNoSessionSelected"));return}o.sessionId=h,g(h)}function z(){let q=document.getElementById("settings-grid");if(!q)return;let h=document.getElementById(c);h||(q.insertAdjacentHTML("beforeend",w()),h=document.getElementById(c),e()),h&&h.dataset.sdBound!=="1"&&(h.dataset.sdBound="1",h.addEventListener("click",function(S){let U=S.target.closest("[data-sd-ann-del]");if(U){S.stopPropagation(),v(U.dataset.sdAnnDel);return}let O=S.target.closest("[data-sd-ann-marker]");if(O){S.stopPropagation(),o.activeAnnId=O.dataset.sdAnnMarker,e();let me=document.querySelector(`[data-sd-ann-row="${o.activeAnnId}"]`);me&&me.scrollIntoView&&me.scrollIntoView({block:"nearest",behavior:"smooth"});return}let W=S.target.closest("[data-sd-ann-row]");if(W){o.activeAnnId=W.dataset.sdAnnRow,e();return}if(S.target.closest("[data-sd-timeline-inner]")){N(S);return}let ae=S.target.closest("[data-sd-action]");if(ae){S.preventDefault(),Q(ae.dataset.sdAction,ae);return}let re=S.target.closest("[data-sd-filter]");re&&(o.msgFilter=re.dataset.sdFilter,h.querySelectorAll("[data-sd-filter]").forEach(function(me){me.classList.toggle("is-active",me===re)}),p())}),h.addEventListener("input",function(S){let U=S.target.closest("[data-sd-search]");U&&(o.msgQuery=U.value||"",p())}),h.addEventListener("mousemove",function(S){S.target.closest("[data-sd-timeline-inner]")&&D(S)}),h.addEventListener("mouseleave",function(S){S.target.closest&&S.target.closest("[data-sd-timeline-inner]")&&A()},!0)),o.sessionId=T(),o.sessionId?g(o.sessionId):L(ServerI18n.t("sessionDetailErrNoSessionSelected")),b||(b=!0,window.addEventListener("hashchange",se))}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&(window.location.hash||"").indexOf("/session-detail")!==-1&&z()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});let h=window.location.hash||"";document.getElementById("settings-grid")&&!document.getElementById(c)&&h.indexOf("/session-detail")!==-1&&z(),window.addEventListener("admin-route-changed",function(S){(S&&S.detail&&S.detail.route)==="session-detail"&&z()}),window.addEventListener("hashchange",function(){(window.location.hash||"").indexOf("/session-detail")!==-1&&z()})})})()});var wn=Se(()=>{(function(){"use strict";let c="sec-search-overview";var f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},o=20,b={query:"",scope:"session",blockedOnly:!1,who:"",shown:o,results:[],url:"",total:0,loading:!1,searched:!1},M=0;function T(){return'<div id="'+c+'" class="admin-search-page hud-page-stack lg:col-span-2"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("searchPageTitle")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("searchPageNote")+'</p></div><div class="admin-search-bar"><input id="admin-search-input" type="search" class="admin-ui-input admin-search-input" placeholder="'+f(ServerI18n.t("searchInputPlaceholder"))+'" autocomplete="off" spellcheck="false" /><span id="admin-search-count" class="admin-search-count"></span></div><div class="admin-search-filters"><button type="button" class="admin-ui-chip admin-search-chip is-active" data-search-scope="session">'+f(ServerI18n.t("searchScopeSession"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-scope="all">'+f(ServerI18n.t("searchScopeAll"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-blocked>'+f(ServerI18n.t("searchOnlyBlocked"))+'</button><select class="admin-ui-select admin-search-who" data-search-who aria-label="'+f(ServerI18n.t("searchWhoAria"))+'"><option value="">'+f(ServerI18n.t("searchWhoAnyone"))+'</option></select><span class="admin-ui-spacer"></span><button type="button" id="admin-search-export-btn" class="admin-ui-action" hidden>'+f(ServerI18n.t("searchExportCsv"))+'</button></div><div id="admin-search-results" class="admin-search-results"><div id="admin-search-empty-state" class="admin-search-empty">'+f(ServerI18n.t("searchPromptStart"))+"</div></div></div>"}function B(s){if(!s)return 200;for(var a=0,t=0;t<Math.min(s.length,6);t++)a=a*31+s.charCodeAt(t)&65535;return a%360}function x(s,a){if(!a||!s)return f(s||"");var t=f(s),n=f(a);try{var d=new RegExp("("+n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return t.replace(d,'<mark class="admin-search-hit">$1</mark>')}catch{return t}}function j(s){if(!s)return"\u2014";try{var a=new Date(s);return a.toLocaleString(ServerI18n.dateLocale(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return s}}function E(){var s=b.results;return b.blockedOnly&&(s=s.filter(function(a){return(a.status||"shown")==="blocked"})),b.who&&(s=s.filter(function(a){return(a.nickname||"")===b.who})),s}function _(){var s=document.getElementById("admin-search-count");if(s){if(!b.searched||!b.query.trim()){s.textContent="";return}s.textContent=ServerI18n.t("searchResultCount",{n:E().length})}}function w(){var s=document.querySelector("[data-search-who]");if(s){var a=[];b.results.forEach(function(n){var d=(n.nickname||"").trim();d&&a.indexOf(d)===-1&&a.push(d)}),a.sort();var t=b.who;s.innerHTML='<option value="">'+f(ServerI18n.t("searchWhoAnyone"))+"</option>"+a.map(function(n){return'<option value="'+f(n)+'"'+(n===t?" selected":"")+">"+f(n)+"</option>"}).join("")}}function g(){var s=document.getElementById("admin-search-results"),a=document.getElementById("admin-search-empty-state"),t=document.getElementById("admin-search-export-btn");if(s){s.querySelectorAll(".admin-search-row, .admin-search-more").forEach(function(i){i.remove()});var n=function(i){a&&(a.style.display="block",a.textContent=i),t&&(t.hidden=!0)};if(b.loading)return n(ServerI18n.t("searchSearching"));if(!b.searched)return n(ServerI18n.t("searchPromptStart"));var d=E();if(d.length===0)return n(ServerI18n.t("searchNoMatch"));a&&(a.style.display="none"),t&&(t.hidden=!1);var l=Math.min(d.length,b.shown),p=document.createDocumentFragment();if(d.slice(0,l).forEach(function(i){var r=document.createElement("div");r.className="admin-search-row",r.innerHTML='<span class="admin-search-row__ts">'+f(j(i.timestamp))+'</span><span class="admin-search-row__text">'+x(i.text||"",b.query)+'</span><span class="admin-search-row__nick">'+f((i.nickname||"").trim()||ServerI18n.t("audienceAnonymous"))+'<span class="admin-search-row__delivery">'+f(ServerI18n.t("deliveryStatus_"+(i.status||"shown")))+(i.delivery_reason?"<br>"+f(ServerI18n.t("deliveryReason_"+i.delivery_reason)):"")+"</span></span>",p.appendChild(r)}),s.appendChild(p),d.length>l){var e=document.createElement("button");e.type="button",e.className="admin-search-more",e.dataset.searchMore="1",e.textContent=ServerI18n.t("searchMoreLeft",{n:d.length-l}),s.appendChild(e)}}}function R(){_(),w(),g()}async function I(){var s=b.query.trim();if(!s){b.loading=!1,b.searched=!1,b.results=[],b.total=0,R();return}b.loading=!0,R();try{var a="/admin/search?q="+encodeURIComponent(s);if(b.scope==="session"){var t=await $();t&&(a+="&since="+encodeURIComponent(t))}b.url=a;var n=Date.now(),d=await fetch(a,{credentials:"same-origin"}),l=Date.now()-n;if(!d.ok)throw new Error("HTTP "+d.status);var p=await d.json();b.results=Array.isArray(p.results)?p.results:[],b.total=typeof p.total=="number"?p.total:b.results.length,b.shown=o}catch(e){console.error("[admin-search] fetch error:",e),b.results=[],b.total=0,window.showToast&&window.showToast(ServerI18n.t("searchToastFailed",{msg:e.message||""}),!1)}finally{b.loading=!1,b.searched=!0,R()}}var C=null;async function $(){if(C!==null)return C;try{var s=await fetch("/admin/session/current",{credentials:"same-origin"});if(s.ok){var a=await s.json();if(a.status==="live"&&a.started_at)return C=new Date(a.started_at*1e3).toISOString(),C}}catch{}return C="",""}function P(){clearTimeout(M),M=setTimeout(I,300)}function L(){if(!(!b.results.length||!b.url)){var s=document.createElement("a");s.href=b.url+"&format=csv",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}}function k(){var s=document.getElementById(c);if(s){var a=document.getElementById("admin-search-input");a&&(a.addEventListener("input",function(){b.query=a.value,P()}),a.addEventListener("keydown",function(n){n.key==="Enter"&&(clearTimeout(M),b.query=a.value,I())})),s.addEventListener("click",function(n){var d=n.target.closest("[data-search-scope]");if(d){b.scope=d.dataset.searchScope,s.querySelectorAll("[data-search-scope]").forEach(function(p){p.classList.toggle("is-active",p===d)}),b.query.trim()&&P();return}var l=n.target.closest("[data-search-blocked]");if(l){b.blockedOnly=!b.blockedOnly,l.classList.toggle("is-active",b.blockedOnly),b.shown=o,R();return}if(n.target.closest("[data-search-more]")){b.shown+=o,g();return}}),s.addEventListener("change",function(n){var d=n.target.closest("[data-search-who]");d&&(b.who=d.value||"",b.shown=o,R())});var t=document.getElementById("admin-search-export-btn");t&&t.addEventListener("click",L)}}function m(){var s=document.querySelector(".admin-dash-grid"),a=document.getElementById(c);if(!(!s||!a)){var t=s.dataset.activeLeaf||"live";a.style.display=t==="search"?"":"none"}}function y(){var s=document.getElementById("settings-grid");!s||document.getElementById(c)||(s.insertAdjacentHTML("beforeend",T()),k(),m())}function u(){if(window.DANMU_CONFIG?.session?.logged_in){var s=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&y(),m()});s.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",m),document.addEventListener("admin-panel-rendered",function(){y(),m()}),y()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",u):u()})()});var yn=Se(()=>{(function(){"use strict";let c="sec-api-tokens-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(r){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[r]})},o=[{id:"read:history",labelKey:"apiTokensScopeReadHistory",badge:"green",badgeTxt:"read:history"},{id:"read:stats",labelKey:"apiTokensScopeReadStats",badge:"cyan",badgeTxt:"read:stats"},{id:"fire:danmu",labelKey:"apiTokensScopeFireDanmu",badge:"amber",badgeTxt:"fire:danmu"},{id:"admin:*",labelKey:"apiTokensScopeAdminAll",badge:"red",badgeTxt:"admin:*"}],b=[{labelKey:"apiTokensExpiry7d",days:7},{labelKey:"apiTokensExpiry30d",days:30},{labelKey:"apiTokensExpiry90d",days:90,default:!0},{labelKey:"apiTokensExpiryPermanent",days:null}],M={tokens:[],loading:!1,creating:!1,newTokenRaw:null,formError:null};function T(i){if(!i)return"\u2014";try{let r=new Date(i);if(isNaN(r.getTime()))return String(i);let v=D=>String(D).padStart(2,"0");return`${r.getFullYear()}-${v(r.getMonth()+1)}-${v(r.getDate())}`}catch{return String(i)}}function B(i){if(!i)return null;try{let r=new Date(i);if(isNaN(r.getTime()))return null;let v=D=>String(D).padStart(2,"0");return`${r.getFullYear()}-${v(r.getMonth()+1)}-${v(r.getDate())} ${v(r.getHours())}:${v(r.getMinutes())}`}catch{return null}}function x(i){let r=Number(i);return isNaN(r)?"0":r.toLocaleString()}function j(i){if(!i||i.enabled===!1)return"inactive";if(!i.expires_at)return"active";try{let r=new Date(i.expires_at).getTime(),v=Date.now();if(r<v)return"expired";if(r-v<168*3600*1e3)return"expiring"}catch{}return"active"}function E(i){if(!i)return 1/0;try{return Math.floor((Date.now()-new Date(i).getTime())/864e5)}catch{return 1/0}}function _(i){return!i||!i.length?'<span class="admin-ui-pill admin-at-scope-badge is-muted">\u2014</span>':i.map(function(r){let v="admin-ui-pill admin-at-scope-badge";return r==="admin:*"?v+=" is-danger":r.startsWith("fire:")?v+=" is-warn":r.startsWith("read:stats")?v+=" is-cyan":v+=" is-success",`<span class="${v}">${f(r)}</span>`}).join(" ")}function w(i){let r="admin-ui-dot admin-at-dot";return i==="active"?r+=" is-success":i==="expiring"?r+=" is-warn":i==="expired"?r+=" is-danger":r+=" is-muted",`<span class="${r}" aria-hidden="true"></span>`}function g(){let i=o.map(function(v){let D=v.id==="admin:*"?`<span class="admin-at-scope-warn" id="adminAtAdminWarn" hidden>${ServerI18n.t("apiTokensAdminScopeWarn")}</span>`:"",N=`admin-ui-pill admin-at-scope-badge is-${v.badge==="red"?"danger":v.badge==="amber"?"warn":v.badge==="green"?"success":v.badge}`;return`
        <label class="admin-ui-option-row admin-at-scope-row" for="adminAtScope_${v.id.replace(/[^a-z0-9]/g,"_")}">
          <input
            type="checkbox"
            id="adminAtScope_${v.id.replace(/[^a-z0-9]/g,"_")}"
            class="admin-ui-checkbox admin-at-scope-cb"
            value="${f(v.id)}"
          >
          <span class="${N}">${f(v.badgeTxt)}</span>
          <span class="admin-at-scope-label">${f(ServerI18n.t(v.labelKey))}</span>
          ${D}
        </label>
      `}).join(""),r=b.map(function(v){let D=v.default?"checked":"";return`
        <label class="admin-ui-choice admin-at-expiry-btn">
          <input type="radio" name="adminAtExpiry" value="${v.days!==null?String(v.days):"null"}" ${D} class="sr-only">
          <span>${f(ServerI18n.t(v.labelKey))}</span>
        </label>
      `}).join("");return`
      <details id="${c}" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
        <summary class="admin-ui-page-title" data-i18n="tabExtApiKeys">${ServerI18n.t("tabExtApiKeys")}</summary>
        <div class="admin-at-page hud-page-stack">
        <!-- Page header -->
        <div class="admin-ui-page-head">
          <p class="admin-ui-page-note">${ServerI18n.t("apiTokensPageNote")}</p>
        </div>

        <div class="admin-at-grid">
          <!-- \u2500\u2500 LEFT: token list \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
          <div class="admin-at-main">
            <div class="admin-ui-monolabel" style="margin-bottom:10px">${ServerI18n.t("apiTokensIssuedLabel")}</div>

            <!-- list loading state -->
            <div class="admin-at-list-loading" data-at-list-loading hidden>${ServerI18n.t("apiTokensListLoading")}</div>

            <!-- empty state\uFF08\u5167\u5BB9\u7531 AdminEmpty \u65BC\u9996\u6B21\u986F\u793A\u6642\u586B\u5145\uFF09 -->
            <div data-at-empty hidden></div>

            <!-- table -->
            <div class="admin-ui-table-wrap" data-at-table-wrap hidden>
              <table class="admin-ui-table admin-at-table">
                <thead>
                  <tr>
                    <th>${ServerI18n.t("uiLabel")}</th>
                    <th>${ServerI18n.t("apiTokensThPrefixScope")}</th>
                    <th>${ServerI18n.t("apiTokensThLastUsed")}</th>
                    <th>${ServerI18n.t("apiTokensThUsage")}</th>
                    <th>${ServerI18n.t("apiTokensThCreated")}</th>
                    <th>${ServerI18n.t("apiTokensThActions")}</th>
                  </tr>
                </thead>
                <tbody data-at-tbody>
                  <!-- populated by _renderList() -->
                </tbody>
              </table>
            </div>
          </div>

          <!-- \u2500\u2500 RIGHT: create form (380px) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
          <aside class="admin-at-rail">
            <div class="admin-at-form-card" id="adminAtFormCard">
              <div class="admin-at-form-head">
                <span class="admin-ui-monolabel">${ServerI18n.t("apiTokensGenerateNewLabel")}</span>
              </div>

              <!-- Success banner (shown after create) -->
              <div class="admin-at-success-banner" id="adminAtSuccessBanner" hidden>
                <div class="admin-at-success-title">${ServerI18n.t("apiTokensSuccessTitle")}</div>
                <p class="admin-at-success-note">${ServerI18n.t("apiTokensSuccessNote")}</p>
                <div class="admin-at-token-display-row">
                  <input
                    type="text"
                    id="adminAtTokenDisplay"
                    class="admin-ui-input admin-at-token-raw"
                    readonly
                    aria-label="${ServerI18n.t("apiTokensRawTokenAriaLabel")}"
                  >
                  <button type="button" class="admin-ui-action admin-at-copy-btn" id="adminAtCopyBtn" data-at-action="copy-token">
                    ${ServerI18n.t("apiTokensCopyBtn")}
                  </button>
                </div>
              </div>

              <!-- Create form -->
              <form id="adminAtCreateForm" class="admin-at-form" novalidate>
                <!-- Label -->
                <div class="admin-at-field">
                  <label class="admin-ui-monolabel" for="adminAtLabel">${ServerI18n.t("uiLabel")}</label>
                  <input
                    type="text"
                    id="adminAtLabel"
                    name="label"
                    class="admin-ui-input admin-at-input"
                    placeholder="OBS Widget"
                    maxlength="80"
                    required
                    autocomplete="off"
                  >
                </div>

                <!-- Scopes -->
                <div class="admin-at-field">
                  <div class="admin-ui-monolabel" style="margin-bottom:8px">${ServerI18n.t("apiTokensScopesLabel")}</div>
                  <div class="admin-at-scopes" id="adminAtScopes">
                    ${i}
                  </div>
                </div>

                <!-- Expiry -->
                <div class="admin-at-field">
                  <div class="admin-ui-monolabel" style="margin-bottom:8px">${ServerI18n.t("apiTokensExpiryLabel")}</div>
                  <div class="admin-at-expiry-row" id="adminAtExpiryRow">
                    ${r}
                  </div>
                </div>

                <!-- Warning note -->
                <p class="admin-ui-notice is-warn admin-at-once-note">
                  ${ServerI18n.t("apiTokensOnceWarnNote")}
                </p>

                <!-- Form error -->
                <div class="admin-ui-notice is-danger admin-at-form-error" id="adminAtFormError" hidden></div>

                <!-- Submit -->
                <button type="submit" class="admin-ui-action is-primary is-block admin-at-submit-btn" id="adminAtSubmitBtn">
                  ${ServerI18n.t("apiTokensGenerateBtn")}
                </button>
              </form>
            </div>
          </aside>
        </div>
        </div>
      </details>
    `}async function R(){P(!0);try{let i=await fetch("/admin/api-tokens",{credentials:"same-origin"});if(!i.ok)throw new Error(`HTTP ${i.status}`);let r=await i.json();M.tokens=r.tokens||r||[],k()}catch(i){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastLoadFailed",{msg:i.message||ServerI18n.t("apiTokensUnknownError")}),!1)}finally{P(!1)}}async function I(i){M.creating=!0,L(!0),a();try{let r=await csrfFetch("/admin/api-tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(i)});if(!r.ok){let A=await r.json().catch(()=>({}));throw new Error(A.error||A.message||`HTTP ${r.status}`)}let v=await r.json(),D=v.token||v.raw_token||v.access_token||null;M.newTokenRaw=D,m(D),u(),await R(),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreated"),!0)}catch(r){s(ServerI18n.t("apiTokensFormErrCreateFailed",{msg:r.message||ServerI18n.t("apiTokensUnknownError")})),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreateFailed",{msg:r.message||""}),!1)}finally{M.creating=!1,L(!1)}}async function C(i,r){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("apiTokensRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeUndone"),severity:"danger",body:`<div style="line-height:1.7">${ServerI18n.t("apiTokensRevokeBody")}</div><div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">${f(r||i)}</div>`,confirmLabel:ServerI18n.t("apiTokensRevoke")}))try{let D=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(i)}`,{method:"DELETE"});if(!D.ok){let A=await D.json().catch(()=>({}));throw new Error(A.error||A.message||`HTTP ${D.status}`)}window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevoked"),!0),await R()}catch(D){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevokeFailed",{msg:D.message||""}),!1)}}async function $(i,r){try{let v=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(i)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:r})});if(!v.ok){let D=await v.json().catch(()=>({}));throw new Error(D.error||D.message||`HTTP ${v.status}`)}window.showToast&&window.showToast(r?ServerI18n.t("apiTokensToastEnabled"):ServerI18n.t("apiTokensToastDisabled"),!0),await R()}catch(v){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastActionFailed",{msg:v.message||""}),!1)}}function P(i){let r=document.querySelector("[data-at-list-loading]");r&&(r.hidden=!i)}function L(i){let r=document.getElementById("adminAtSubmitBtn");r&&(r.disabled=i,r.textContent=i?ServerI18n.t("apiTokensGenerating"):ServerI18n.t("apiTokensGenerateBtn"))}function k(){let i=M.tokens,r=document.querySelector("[data-at-empty]"),v=document.querySelector("[data-at-table-wrap]"),D=document.querySelector("[data-at-tbody]");if(!(!r||!v||!D)){if(!i||i.length===0){if(!r.firstElementChild&&window.AdminEmpty){let A=window.AdminEmpty.renderCustom({icon:"\u26BF",title:ServerI18n.t("apiTokensEmptyTitle"),desc:ServerI18n.t("apiTokensEmptyDesc")});A.dataset.emptyKind="api-tokens",r.appendChild(A)}r.hidden=!1,v.hidden=!0;return}r.hidden=!0,v.hidden=!1,D.innerHTML=i.map(function(A){let N=j(A),K=w(N),Q=A.scopes||A.scope||[],se=Array.isArray(Q)?Q:String(Q).split(",").map(O=>O.trim()).filter(Boolean),q=E(A.last_used_at)>=90?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensUnusedWarn")}</span>`:"",h=N==="expired"?`<span class="admin-ui-pill admin-at-badge is-danger">${ServerI18n.t("apiTokensExpiredBadge")}</span>`:"",S=N==="expiring"?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensExpiringBadge")}</span>`:"",U=A.last_used_at?`${B(A.last_used_at)||T(A.last_used_at)}<br><span class="admin-at-ip">${f(A.last_used_ip||"")}</span>`:ServerI18n.t("apiTokensNeverUsed");return`
        <tr class="admin-at-row" data-token-id="${f(A.id||A.token_id||"")}">
          <td class="admin-at-td-label">
            ${K}
            <span class="admin-at-label-text">${f(A.label||A.name||"\u2014")}</span>
            ${q}${h}${S}
          </td>
          <td class="admin-at-td-prefix">
            <span class="admin-at-prefix">${f(A.prefix||A.id_prefix||"\u2014")}</span>
            <div class="admin-at-scopes-cell">${_(se)}</div>
          </td>
          <td class="admin-at-td-used">${U}</td>
          <td class="admin-at-td-usage">${x(A.usage_count||A.use_count)}</td>
          <td class="admin-at-td-created">${T(A.created_at)}</td>
          <td class="admin-at-td-actions">
            <button
              type="button"
              class="admin-ui-action admin-at-row-btn"
              data-at-action="toggle"
              data-token-id="${f(A.id||A.token_id||"")}"
              data-token-enabled="${A.enabled===!1?"0":"1"}"
              title="${A.enabled===!1?ServerI18n.t("apiTokensEnableTitle"):ServerI18n.t("apiTokensDisableTitle")}"
            >${A.enabled===!1?ServerI18n.t("apiTokensEnableLabel"):ServerI18n.t("apiTokensDisableLabel")}</button>
            <button
              type="button"
              class="admin-ui-action is-danger admin-at-row-btn"
              data-at-action="revoke"
              data-token-id="${f(A.id||A.token_id||"")}"
              data-token-label="${f(A.label||A.name||"")}"
            >${ServerI18n.t("apiTokensRevoke")}</button>
          </td>
        </tr>
      `}).join("")}}function m(i){let r=document.getElementById("adminAtSuccessBanner"),v=document.getElementById("adminAtTokenDisplay"),D=document.getElementById("adminAtCreateForm");r&&(r.hidden=!1),v&&i&&(v.value=i),D&&(D.style.opacity="0.5"),r&&r.scrollIntoView({behavior:"smooth",block:"nearest"})}function y(){let i=document.getElementById("adminAtSuccessBanner"),r=document.getElementById("adminAtCreateForm");i&&(i.hidden=!0),r&&(r.style.opacity=""),M.newTokenRaw=null}function u(){let i=document.getElementById("adminAtCreateForm");i&&i.reset(),document.querySelectorAll(".admin-at-expiry-btn").forEach(function(D){D.classList.remove("is-active")});let r=document.querySelector("input[name='adminAtExpiry'][value='90']");if(r){r.checked=!0;let D=r.closest(".admin-at-expiry-btn");D&&D.classList.add("is-active")}let v=document.getElementById("adminAtAdminWarn");v&&(v.hidden=!0),a()}function s(i){let r=document.getElementById("adminAtFormError");r&&(r.hidden=!1,r.textContent=i)}function a(){let i=document.getElementById("adminAtFormError");i&&(i.hidden=!0,i.textContent="")}function t(){let i=document.getElementById("adminAtLabel"),r=i?i.value.trim():"",v=[];document.querySelectorAll(".admin-at-scope-cb:checked").forEach(function(K){v.push(K.value)});let D=document.querySelector("input[name='adminAtExpiry']:checked"),A=D?D.value:"90",N=A==="null"?null:parseInt(A,10);return{label:r,scopes:v,expiry_days:N}}function n(i){return i.label?i.label.length>80?ServerI18n.t("apiTokensErrLabelTooLong"):!i.scopes||i.scopes.length===0?ServerI18n.t("apiTokensErrNeedScope"):null:ServerI18n.t("apiTokensErrNeedLabel")}function d(i){if(i.preventDefault(),M.creating)return;a();let r=t(),v=n(r);if(v){s(v);return}I(r)}function l(){let i=M.newTokenRaw;if(!i)return;let r=document.getElementById("adminAtCopyBtn");window.AdminUtils.copyText(i,ServerI18n.t("apiTokensToastCopied")).then(function(v){!v||!r||(r.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){r.textContent=ServerI18n.t("apiTokensCopyBtn")},2500))})}function p(){let i=document.getElementById(c);if(!i)return;i.addEventListener("click",function(A){let N=A.target.closest("[data-at-action]");if(N){let Q=N.dataset.atAction;if(Q==="revoke"){let se=N.dataset.tokenId,z=N.dataset.tokenLabel;C(se,z)}else if(Q==="toggle"){let se=N.dataset.tokenId,z=N.dataset.tokenEnabled==="1";$(se,!z)}else Q==="copy-token"&&l();return}let K=A.target.closest(".admin-at-expiry-btn");K&&(document.querySelectorAll(".admin-at-expiry-btn").forEach(function(Q){Q.classList.remove("is-active")}),K.classList.add("is-active"))});let r=document.getElementById("adminAtScope_admin__");r&&r.addEventListener("change",function(){let A=document.getElementById("adminAtAdminWarn");A&&(A.hidden=!r.checked)});let v=document.getElementById("adminAtCreateForm");v&&v.addEventListener("submit",d);let D=document.querySelector("input[name='adminAtExpiry'][value='90']");if(D){let A=D.closest(".admin-at-expiry-btn");A&&A.classList.add("is-active")}}function e(){let i=document.getElementById("settings-grid");if(!i||document.getElementById(c))return;i.insertAdjacentHTML("beforeend",g()),p();let r=document.getElementById(c);r.addEventListener("toggle",()=>{r.open&&R()})}document.addEventListener("admin-route-mount",({detail:i})=>{i.route==="system"&&i.leaf==="integrations"&&e()})})()});var bn=Se(()=>{(function(){"use strict";let c="sec-wcag-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(u){return String(u).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})};function o(u){let s=u.replace(/^#/,""),a=s.length===3?s.split("").map(function(t){return t+t}).join(""):s;return[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}function b(u){return u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4)}function M(u){let s=o(u);return .2126*b(s[0])+.7152*b(s[1])+.0722*b(s[2])}function T(u,s){let a=M(u),t=M(s),n=Math.max(a,t),d=Math.min(a,t);return(n+.05)/(d+.05)}function B(u){return u>=7?"AAA":u>=4.5?"AA":u>=3?"AA-large":"fail"}function x(u,s){let a=M(s),t=[],n=o(u);for(let d=.05;d<=.6&&t.length<3;d+=.05){let p="#"+n.map(function(i){return Math.min(1,i+d)}).map(function(i){return Math.round(i*255).toString(16).padStart(2,"0")}).join("").toUpperCase(),e=T(p,s);e>=4.5&&t.push({hex:p,ratio:e})}return t}let j=[{nameKey:"wcagPairWhiteBlack",fg:"#FFFFFF",bg:"#000000"},{nameKey:"wcagPairCyanBlack",fg:"#38BDF8",bg:"#000000"},{nameKey:"wcagPairYellowBlack",fg:"#FBBF24",bg:"#000000"},{nameKey:"wcagPairRedBlack",fg:"#F87171",bg:"#000000"},{nameKey:"wcagPairSystemRedWhite",fg:"#DC2626",bg:"#FFFFFF"},{nameKey:"wcagPairGreenProjection",fg:"#86EFAC",bg:"#0F172A"},{nameKey:"wcagPairSystemMessagePanel",fg:"#94A3B8",bg:"#1E293B"},{nameKey:"wcagPairAuxGrayCard",fg:"#64748B",bg:"#1E293B"}],E={fg:"#FB7185",bg:"#000000"},_="minmax(0, 1.2fr) minmax(0, 1.6fr) 68px 88px",w={AAA:{mod:"is-pass",label:"\u2713 AAA"},AA:{mod:"is-pass",label:"\u2713 AA"},"AA-large":{mod:"is-large",labelKey:"wcagPillLevelAALarge"},fail:{mod:"is-fail",label:"\u2717 FAIL"}};function g(){let u=j.filter(function(t){return B(T(t.fg,t.bg))!=="fail"}).length,s=j.length-u,a=Math.round(u/j.length*100);return`
      <div id="${c}" class="admin-wcag-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("wcagPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("wcagPageNote")}</p>
        </div>

        <div class="hud-page-grid-2-wide">
          <!-- Left: pairs table -->
          <div class="hud-page-col-gap">
            <div class="hud-stats-strip">
              ${R("PASS AA+",u,ServerI18n.t("wcagStatPassLabel"))}
              ${R("BELOW AA",s,ServerI18n.t("wcagStatFailLabel"))}
              ${R("PAIRS",j.length,ServerI18n.t("wcagStatPairsLabel"))}
              ${R("PASS RATE",a+"%",ServerI18n.t("wcagStatRateLabel"))}
              <div class="admin-wcag-meter" role="img" aria-label="${ServerI18n.t("wcagMeterAriaLabel",{rate:a})}">
                <div class="admin-wcag-meter-fill" style="width:${a}%"></div>
              </div>
            </div>

            <div class="hud-table" data-wcag-pairs>
              <div class="hud-table-head" style="grid-template-columns:${_}">
                <span>${ServerI18n.t("wcagColHeadTheme")}</span>
                <span>${ServerI18n.t("wcagColHeadSample")}</span>
                <span class="admin-wcag-col-num">${ServerI18n.t("wcagColHeadContrast")}</span>
                <span>${ServerI18n.t("wcagColHeadLevel")}</span>
              </div>
              ${j.map(function(t,n){return I(t,n)}).join("")}
            </div>

            <div class="admin-wcag-guardrail">
              <span class="admin-ui-monolabel">${ServerI18n.t("mlBuiltInGuardrail")}</span>
              ${ServerI18n.t("wcagGuardrailNote")}
            </div>
          </div>

          <!-- Right: single-pair tester -->
          <div class="admin-ui-card hud-page-col-gap admin-wcag-tester" data-wcag-tester>
            ${C()}
          </div>
        </div>
      </div>`}function R(u,s,a){return`
      <div class="hud-stat-tile">
        <span class="hud-stat-tile-value">${f(String(s))}</span>
        <span class="hud-stat-tile-label">${f(a)}</span>
      </div>`}function I(u,s){let a=T(u.fg,u.bg),t=B(a),n=w[t],d=ServerI18n.t(u.nameKey),l=n.labelKey?ServerI18n.t(n.labelKey):n.label,p=t==="fail"?ServerI18n.t("wcagWarnFail"):t==="AA-large"?ServerI18n.t("wcagWarnLargeOnly"):"";return`
      <div class="hud-table-row admin-wcag-pair-row" style="grid-template-columns:${_}"
        data-wcag-pair-idx="${s}" role="button" tabindex="0"
        aria-label="${f(ServerI18n.t("wcagPairAriaLabel",{name:d,ratio:a.toFixed(2),level:l.slice(2)}))}">
        <span class="admin-wcag-pair-name">${f(d)}</span>
        <span class="admin-wcag-swatch" data-wcag-specimen style="background:${f(u.bg)}">
          <span class="admin-wcag-swatch-aa" style="color:${f(u.fg)}">${ServerI18n.t("wcagSwatchSample")}</span>
          <span class="admin-wcag-swatch-hex" style="color:${f(u.fg)}">${f(u.fg)} / ${f(u.bg)}</span>
        </span>
        <span class="admin-wcag-ratio">${a.toFixed(2)}<span class="unit">:1</span></span>
        <span class="hud-pill admin-wcag-pill ${n.mod}">${l}</span>
        ${p?`<span class="admin-wcag-warn">\u26A0 ${p}</span>`:""}
      </div>`}function C(){let u=T(E.fg,E.bg),s=B(u),a=w[s],t=a.labelKey?ServerI18n.t(a.labelKey):a.label,n=x(E.fg,E.bg);return`
      <div class="admin-ui-section-head">
        <span class="admin-ui-monolabel">${ServerI18n.t("wcagSinglePairTesterLabel")}</span>
      </div>

      <div class="admin-wcag-fields">
        ${$(ServerI18n.t("wcagForegroundLabel"),E.fg,"fg")}
        ${$(ServerI18n.t("wcagBackgroundLabel"),E.bg,"bg")}
      </div>

      <div class="admin-wcag-preview" data-wcag-specimen style="background:${f(E.bg)}">
        <div class="admin-wcag-preview-lg" style="color:${f(E.fg)}">${ServerI18n.t("wcagPreviewLarge")}</div>
        <div class="admin-wcag-preview-md" style="color:${f(E.fg)}">The quick brown fox jumps over</div>
        <div class="admin-wcag-preview-sm" style="color:${f(E.fg)}">${ServerI18n.t("wcagPreviewSmall")}</div>
      </div>

      <div class="admin-wcag-result">
        <div class="hud-stat-tile">
          <span class="hud-stat-tile-value">${u.toFixed(2)}<span class="admin-wcag-unit"> : 1</span></span>
        </div>
        <span class="hud-pill admin-wcag-pill ${a.mod}">${t}</span>
      </div>

      <div class="admin-wcag-levels">
        ${P(ServerI18n.t("wcagCheckAANormal"),u>=4.5)}
        ${P(ServerI18n.t("wcagCheckAALarge"),u>=3)}
        ${P(ServerI18n.t("wcagCheckAAANormal"),u>=7)}
        ${P(ServerI18n.t("wcagCheckAAALarge"),u>=4.5)}
      </div>

      ${n.length?`
        <div class="admin-wcag-sugg">
          <div class="admin-ui-monolabel">${ServerI18n.t("wcagSuggForegroundLabel")}</div>
          <div class="admin-wcag-sugg-chips">
            ${n.map(function(d){return`<button type="button" class="admin-wcag-sugg-chip" data-wcag-sugg="${f(d.hex)}"
                title="${f(ServerI18n.t("wcagSuggApplyTitle",{ratio:d.ratio.toFixed(2)}))}">
                <span class="admin-wcag-sugg-plate" data-wcag-specimen
                  style="background:${f(E.bg)};color:${f(d.hex)}">${f(d.hex)}</span>
                <span class="admin-wcag-sugg-ratio">${d.ratio.toFixed(1)}:1</span>
              </button>`}).join("")}
          </div>
        </div>`:""}`}function $(u,s,a){let t="wcag-tester-"+a;return`
      <div class="admin-wcag-field">
        <label class="admin-ui-monolabel" for="${t}">${f(u)}</label>
        <div class="admin-wcag-field-row">
          <span class="admin-wcag-dot" style="background:${f(s)}"></span>
          <input type="text" id="${t}" class="admin-ui-input" data-wcag-tester-${a}
            aria-label="${f(ServerI18n.t("wcagHexAria",{label:u}))}"
            value="${f(s)}" placeholder="#RRGGBB" maxlength="7" />
        </div>
      </div>`}function P(u,s){return`<div class="admin-wcag-level ${s?"is-pass":"is-fail"}">
      <span class="admin-wcag-level-icon">${s?"\u2713":"\u2717"}</span>
      <span>${f(u)}</span>
    </div>`}function L(){let u=document.getElementById(c);u&&(u.addEventListener("click",function(s){let a=s.target.closest("[data-wcag-pair-idx]");if(a){k(a);return}let t=s.target.closest("[data-wcag-sugg]");t&&(E.fg=t.dataset.wcagSugg,m())}),u.addEventListener("keydown",function(s){if(s.key!=="Enter"&&s.key!==" "&&s.key!=="Spacebar")return;let a=s.target.closest("[data-wcag-pair-idx]");a&&(s.preventDefault(),k(a))}),u.addEventListener("input",function(s){let a=s.target.closest("[data-wcag-tester-fg]"),t=s.target.closest("[data-wcag-tester-bg]");a&&/^#[0-9A-Fa-f]{6}$/.test(a.value)&&(E.fg=a.value.toUpperCase(),m()),t&&/^#[0-9A-Fa-f]{6}$/.test(t.value)&&(E.bg=t.value.toUpperCase(),m())}))}function k(u){let s=j[parseInt(u.dataset.wcagPairIdx,10)];s&&(E.fg=s.fg,E.bg=s.bg,m())}function m(){let u=document.querySelector("[data-wcag-tester]");u&&(u.innerHTML=C())}function y(){let u=document.getElementById("settings-grid");!u||document.getElementById(c)||(u.insertAdjacentHTML("beforeend",g()),L())}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&y()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(c)&&y()})})()});var Sn=Se(()=>{(function(){"use strict";let c="danmu.onboarding.done",f="admin-onboarding-root",M=[{titleKey:"obStep1Title",bodyKey:"obStep1Body",labelKey:"obStep1Label",target:".admin-cockpit-overlay",side:"bottom"},{titleKey:"obStep2Title",bodyKey:"obStep2Body",labelKey:"obStep2Label",target:".admin-cockpit-stats-actions",side:"bottom"},{titleKey:"obStep3Title",bodyKey:"obStep3Body",labelKey:"obStep3Label",target:"#sec-live-feed .admin-lf-v4__card, #sec-live-feed",side:"top"}],T=0,B=!1,x=null;window.AdminOnboarding={start:g,isDone:function(){try{return!!localStorage.getItem(c)}catch{return!1}},reset:function(){try{localStorage.removeItem(c)}catch{}}};let j=new Set(["live"]);function E(){if(B||window.AdminOnboarding.isDone()||!j.has(_()))return;let u=()=>!!document.querySelector(".admin-session-banner-live");u()||setTimeout(()=>{if(B||window.AdminOnboarding.isDone()||u()||!j.has(_())||document.activeElement?.matches("input, textarea, select, [contenteditable=true]")||document.querySelector("[data-sess-name]")?.value)return;let s=document.querySelectorAll('dialog[open], [role="dialog"]:not([aria-hidden="true"])');Array.from(s).some(a=>a.getClientRects().length)||g()},1200)}function _(){let u=document.querySelector(".admin-dash-grid");return u&&u.dataset.activeRoute||"live"}function w(){((window.location.hash.match(/^#\/(\S+)/)||[])[1]||"")==="onboarding-tour"&&g()}function g(){B||(x=document.activeElement,B=!0,T=0,P())}function R(u){if(!B)return;B=!1,document.body.removeEventListener("click",C),document.removeEventListener("keydown",$),window.removeEventListener("resize",L);let s=document.getElementById(f);if(s&&s.remove(),x?.isConnected&&x.focus({preventScroll:!0}),x=null,u)try{localStorage.setItem(c,"1")}catch{}if(window.location.hash==="#/onboarding-tour"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function I(){T<M.length-1?(T++,L()):R(!0)}function C(u){let s=u.target.closest("[data-ob-action]");s&&(u.stopPropagation(),s.dataset.obAction==="next"?I():s.dataset.obAction==="skip"&&R(!1))}function $(u){B&&u.key==="Escape"&&(u.preventDefault(),R(!1))}function P(){let u=document.getElementById(f);u&&u.remove();let s=document.createElement("div");s.id=f,s.className="admin-ob-root",s.setAttribute("role","dialog"),s.setAttribute("aria-modal","false"),s.setAttribute("aria-label",ServerI18n.t("obAriaLabel")),document.body.appendChild(s),document.body.addEventListener("click",C),document.addEventListener("keydown",$),window.addEventListener("resize",L),L()}function L(){let u=document.getElementById(f);if(!u)return;let s=M[T],a=M.length,t=m(s.target),n=window.innerWidth,d=window.innerHeight,l=Math.min(360,n-32),p="";t?p='<div class="admin-ob-spot" style="left:'+(t.left-8)+"px;top:"+(t.top-8)+"px;width:"+(t.width+16)+"px;height:"+(t.height+16)+'px;"></div>':p='<div class="admin-ob-scrim"></div>';let e=(n-l)/2,i=d/2-110,r="none";if(t){let Q=t.left+t.width/2;s.side==="top"?(e=Q-l/2,i=t.top-16,r="bottom"):s.side==="right"?(e=t.right+16+8,i=t.top,r="left"):(e=Q-l/2,i=t.bottom+16+8,r="top"),e=Math.max(16,Math.min(n-l-16,e))}let v=M.map(function(Q,se){return'<span class="admin-ob-progress-item'+(se===T?" is-current":"")+'">'+(se+1)+" "+y(ServerI18n.t(Q.labelKey))+"</span>"}).join(""),D=u.contains(document.activeElement)?document.activeElement.dataset.obAction:null;u.innerHTML=p+'<div class="admin-ob-bubble" data-arrow="'+r+'" style="left:'+e+"px;top:"+i+'px"><div class="admin-ob-count">'+(T+1)+" / "+a+'</div><div class="admin-ob-title">'+y(ServerI18n.t(s.titleKey))+'</div><div class="admin-ob-body">'+y(ServerI18n.t(s.bodyKey))+'</div><div class="admin-ob-foot"><button type="button" class="admin-ob-skip" data-ob-action="skip">'+y(ServerI18n.t("obSkip"))+'</button><div class="admin-ob-foot-spacer"></div><button type="button" class="admin-ob-next" data-ob-action="next">'+y(ServerI18n.t(T===a-1?"obDone":"obNext"))+'</button></div><div class="admin-ob-progress">'+v+"</div></div>";let A=u.querySelector(".admin-ob-bubble");if(!A)return;A.querySelector(D==="skip"?".admin-ob-skip":".admin-ob-next")?.focus({preventScroll:!0}),A.scrollHeight>d-32&&(A.style.maxHeight=d-32+"px",A.style.overflowY="auto");let K=A.offsetHeight;if(!t){A.style.top=Math.max(16,(d-K)/2)+"px";return}if(s.side==="top")A.style.top=Math.max(16,Math.min(d-16-K,t.top-16-8-K))+"px";else if(i+K>d-16){let Q=t.top-16-8-K;Q>=16?(A.style.top=Q+"px",A.setAttribute("data-arrow","bottom")):(A.style.top=Math.max(16,d-K-16)+"px",A.setAttribute("data-arrow","none"))}k(A,t)}function k(u,s){let a=u.getAttribute("data-arrow");if(a==="none")return;let t=u.getBoundingClientRect(),n=a==="top"||a==="bottom",d=n?s.left+s.width/2-t.left:s.top+s.height/2-t.top,l=n?t.width:t.height,p=Math.max(16,Math.min(l-32,d-8));u.style.setProperty("--ob-arrow",p+"px")}function m(u){if(!u)return null;let s=document.querySelector(u);if(!s)return null;let a=s.getBoundingClientRect();return a.width<8||a.height<8||a.bottom<0||a.top>window.innerHeight?null:a}function y(u){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(u):u==null?"":String(u).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(window.addEventListener("hashchange",w),w(),window.addEventListener("hashchange",function(){j.has(_())&&setTimeout(E,600)}),setTimeout(E,800))})})()});var xn=Se(()=>{var ms=ke(at()),ps=ke(it()),fs=ke(st()),vs=ke(ot()),hs=ke(rt()),gs=ke(lt()),ws=ke(dt()),ys=ke(ct()),bs=ke(ut()),Ss=ke(mt()),ks=ke(pt()),Is=ke(ft()),_s=ke(vt()),Ts=ke(ht()),Es=ke(gt()),$s=ke(wt()),xs=ke(yt()),Ls=ke(bt()),As=ke(St()),Cs=ke(kt()),Bs=ke(It()),Fs=ke(_t()),Ds=ke(Tt()),Ns=ke(Et()),Ms=ke($t()),Ps=ke(xt()),Rs=ke(Lt()),qs=ke(At()),Os=ke(Ct()),js=ke(Bt()),Hs=ke(Ft()),Us=ke(Dt()),Ks=ke(Nt()),Ws=ke(Mt()),Gs=ke(Pt()),zs=ke(Rt()),Vs=ke(qt()),Js=ke(Ot()),Ys=ke(jt()),Qs=ke(Ht()),Xs=ke(Ut()),Zs=ke(Kt()),eo=ke(Wt()),to=ke(Gt()),no=ke(zt()),ao=ke(Vt()),io=ke(Jt()),so=ke(Yt()),oo=ke(Qt()),ro=ke(Xt()),lo=ke(Zt()),co=ke(en()),uo=ke(tn()),mo=ke(nn()),po=ke(an()),fo=ke(sn()),vo=ke(on()),ho=ke(rn()),go=ke(ln()),wo=ke(dn()),yo=ke(cn()),bo=ke(un()),So=ke(mn()),ko=ke(pn()),Io=ke(fn()),_o=ke(vn()),To=ke(hn()),Eo=ke(gn()),$o=ke(wn()),xo=ke(yn()),Lo=ke(bn()),Ao=ke(Sn())});xn();})();
