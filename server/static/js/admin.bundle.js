/* AUTO-GENERATED — do NOT edit. Source: the <script> list in templates/admin.html
 * Regenerate: npm run build:admin-js  (see scripts/build-admin-bundle.mjs) */
(()=>{var In=Object.create;var at=Object.defineProperty;var _n=Object.getOwnPropertyDescriptor;var Tn=Object.getOwnPropertyNames;var En=Object.getPrototypeOf,$n=Object.prototype.hasOwnProperty;var be=(c,v)=>()=>{try{return v||c((v={exports:{}}).exports,v),v.exports}catch(f){throw v=0,f}};var xn=(c,v,f,T)=>{if(v&&typeof v=="object"||typeof v=="function")for(let M of Tn(v))!$n.call(c,M)&&M!==f&&at(c,M,{get:()=>v[M],enumerable:!(T=_n(v,M))||T.enumerable});return c};var ye=(c,v,f)=>(f=c!=null?In(En(c)):{},xn(v||!c||!c.__esModule?at(f,"default",{value:c,enumerable:!0}):f,c));var it=be(()=>{(function(){"use strict";var c=4,v=2500,f=3e3,T=Object.create(null);function M(){return Date.now()}function x(E,A){return(A?"ok:":"err:")+E}function B(E,A){return"var("+E+", "+A+")"}function $(E){return E?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>'}function N(E){for(var A=Array.prototype.slice.call(E.children);A.length>c;){var L=A.shift();L&&L.parentNode&&L.parentNode.removeChild(L)}}function D(E,A){E.remaining=A,E.startedAt=M(),E.timer=setTimeout(function(){b(E)},A)}function _(E){E.timer&&(clearTimeout(E.timer),E.timer=null,E.remaining=Math.max(600,E.remaining-(M()-E.startedAt)))}function y(E){E.timer||!E.el.parentNode||D(E,E.remaining)}function b(E){clearTimeout(E.timer),E.timer=null,E.key&&T[E.key]===E&&delete T[E.key];var A=E.el;!A||!A.parentNode||(A.style.opacity="0",A.style.transform="translateX(8px)",setTimeout(function(){A.parentNode&&A.parentNode.removeChild(A)},180))}function P(E,A){var L=document.getElementById("toast-container");if(L){A=A!==!1;var O=x(String(E),A),S=T[O];if(S&&S.el.parentNode&&M()-S.startedAt<v){S.count+=1,S.countEl&&(S.countEl.textContent="\xD7"+S.count,S.countEl.hidden=!1),_(S),y(S);return}var g=A?B("--color-ink-success","#639922"):B("--color-ink-error","#e24b4a"),m=B("--color-surface","#ffffff"),w=B("--color-text-primary","#1a1a1a"),d=B("--color-border-soft","rgba(0,0,0,.12)"),l=document.createElement("div");l.style.cssText=["display:flex","align-items:center","gap:10px","min-width:220px","max-width:340px","padding:10px 12px","background:"+m,"color:"+w,"border:1px solid "+d,"border-left:3px solid "+g,"border-radius:10px","box-shadow:0 8px 24px rgba(0,0,0,.18)","font-size:13px","line-height:1.45","opacity:0","transform:translateX(8px)","transition:opacity 180ms ease-out, transform 180ms ease-out","pointer-events:auto"].join(";");var i=document.createElement("span");i.style.cssText="display:inline-flex;color:"+g+";flex:0 0 auto",i.innerHTML=$(A);var s=document.createElement("span");s.style.cssText="flex:1 1 auto;min-width:0;overflow-wrap:anywhere",s.textContent=E;var n=document.createElement("span");n.hidden=!0,n.style.cssText="flex:0 0 auto;font-variant-numeric:tabular-nums;font-size:12px;opacity:.65",l.appendChild(i),l.appendChild(s),l.appendChild(n),L.appendChild(l),N(L),requestAnimationFrame(function(){l.style.opacity="1",l.style.transform="translateX(0)"});var o={key:O,el:l,countEl:n,count:1,timer:null,remaining:f,startedAt:M()};T[O]=o,D(o,f),l.addEventListener("mouseenter",function(){_(o)}),l.addEventListener("mouseleave",function(){y(o)}),l.addEventListener("focusin",function(){_(o)}),l.addEventListener("focusout",function(){y(o)})}}window.showToast=P})()});var st=be(()=>{(function(){"use strict";var c="admin-details-open-state";function v(){try{return JSON.parse(localStorage.getItem(c))||{}}catch{return{}}}function f(S){try{localStorage.setItem(c,JSON.stringify(S))}catch{}}var T={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function M(S){return S==null?"":String(S).replace(/[&<>"']/g,function(g){return T[g]})}function x(){var S=document.querySelector("script[nonce]");return S&&S.nonce||""}function B(S,g){var m=x();return"<style"+(S?' id="'+M(S)+'"':"")+(m?' nonce="'+M(m)+'"':"")+">"+(g||"")+"</style>"}var $='<svg class="admin-icon-close" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:middle" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',N=[],D=null;function _(S){if(!S)return!1;for(var g=S,m=null;g&&g!==document.documentElement;m=g,g=g.parentElement)if(g.style&&g.style.display==="none"||g.tagName==="DETAILS"&&!g.open&&!(m&&m.tagName==="SUMMARY"))return!1;return!!(S.offsetParent||S.getClientRects().length)}function y(){var S=document.hidden;N.forEach(function(g){var m=typeof g.el=="function"?g.el():g.el,w=!S&&_(m);if(w&&!g.timer){if(g.immediate!==!1)try{g.tick()}catch{}g.timer=setInterval(g.tick,g.intervalMs)}else!w&&g.timer&&(clearInterval(g.timer),g.timer=0)})}function b(S){var g={el:S.el,intervalMs:S.intervalMs,tick:S.tick,immediate:S.immediate,timer:0};return N.push(g),D||(D=new MutationObserver(function(){y()}),D.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style","class","hidden","open"]}),window.addEventListener("hashchange",y),document.addEventListener("visibilitychange",y),document.addEventListener("admin-panel-rendered",y)),y(),function(){g.timer&&clearInterval(g.timer);var w=N.indexOf(g);w!==-1&&N.splice(w,1)}}function P(S){let g=document.createElement("textarea");g.value=S,g.setAttribute("readonly",""),g.style.position="fixed",g.style.opacity="0",document.body.appendChild(g),g.select();let m=!1;try{m=!!document.execCommand("copy")}catch{m=!1}return document.body.removeChild(g),m}function E(S,g){let m=l=>window.ServerI18n?window.ServerI18n.t(l):l,w=l=>(window.showToast&&window.showToast(l?g||m("sohCopied"):m("sohCopyFailed"),l),l);if(!S)return Promise.resolve(w(!1));let d=navigator.clipboard;return d&&typeof d.writeText=="function"?d.writeText(S).then(()=>w(!0),()=>w(P(S))):Promise.resolve(w(P(S)))}let A=/^[=+\-@\t\r\n]/;function L(S){let g=S==null?"":String(S);return typeof S=="string"&&A.test(g)?"'"+g:g}function O(S){let g=L(S);return/[",\r\n]/.test(g)?'"'+g.replace(/"/g,'""')+'"':g}window.AdminUtils={csvCell:O,csvSafeText:L,copyText:E,DETAILS_STATE_KEY:c,loadDetailsState:v,saveDetailsState:f,escapeHtml:M,cspNonce:x,styleTag:B,closeIcon:$,pollWhileVisible:b}})()});var ot=be(()=>{(function(c){"use strict";let v={moderation:{defaultTab:"blacklist",tabs:[{slug:"queue",labelKey:"tabModQueue",en:"QUEUE",section:"sec-modqueue"},{slug:"blacklist",labelKey:"tabModBlockedWords",en:"WORDS",section:"sec-blacklist"},{slug:"bans",labelKey:"tabModBlockedViewers",en:"VIEWERS",sections:["sec-modbans-overview","sec-fingerprints"]},{slug:"ratelimit",labelKey:"tabModSendLimits",en:"LIMITS",section:"sec-ratelimit"}]},assets:{defaultTab:"emojis",tabs:[{slug:"emojis",labelKey:"tabAssetsEmojis",en:"EMOJIS",section:"sec-emojis"},{slug:"stickers",labelKey:"tabAssetsStickers",en:"STICKERS",section:"sec-stickers"},{slug:"fonts",labelKey:"tabAssetsFonts",en:"FONTS",section:"sec-fonts"},{slug:"sounds",labelKey:"tabAssetsSounds",en:"SOUNDS",section:"sec-sounds"}]},system:{defaultTab:"overview",tabs:[{slug:"overview",labelKey:"tabSystemOverview",en:"OVERVIEW",section:"sec-system-overview"},{slug:"security",labelKey:"tabSystemSecurity",en:"SECURITY",section:"admin-security-v2-page"},{slug:"backup",labelKey:"adminNavBackup",sections:["admin-backup-v2-page","sec-timeline-export"]},{slug:"integrations",labelKey:"adminNavIntegrations",sections:["sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler"],folds:{webhooks:"sec-webhooks",plugins:"sec-plugins","api-tokens":"sec-api-tokens-overview",scheduler:"sec-scheduler"}},{slug:"firetoken",label:"Fire Token",en:"FIRETOKEN",section:"sec-firetoken-overview"},{slug:"wcag",labelKey:"tabSystemWcag",en:"WCAG",section:"sec-wcag-overview"},{slug:"about",labelKey:"tabSystemAbout",en:"ABOUT",section:"sec-about-overview"}]},history:{defaultTab:"sessions",tabs:[{slug:"sessions",labelKey:"tabHistorySessions",en:"SESSIONS",section:"sec-sessions-overview"},{slug:"audience",labelKey:"tabHistoryAudience",en:"AUDIENCE",section:"sec-audience-overview"},{slug:"search",labelKey:"tabHistorySearch",en:"SEARCH",section:"sec-search-overview"},{slug:"audit",labelKey:"tabHistoryAudit",en:"AUDIT",section:"sec-audit-overview"}]}};function f(P){return Array.isArray(P.sections)?P.sections:P.section?[P.section]:[]}function T(P){return!!v[P]}function M(P){return v[P]||null}let x={moderation:{filters:"blacklist",fingerprints:"bans"}},B={viewer:{themes:"sec-themes",defaults:"sec-viewer-config-defaults",fields:"sec-viewer-config-defaults",page:"sec-viewer-theme",limits:"sec-viewer-config-limits"}};function $(P,E){if(!E)return null;let A=B[P]&&B[P][E];if(A)return{tab:null,section:A};let L=v[P];if(!L)return null;let O=L.tabs.find(S=>S.folds&&S.folds[E]);return O?{tab:O.slug,section:O.folds[E]}:null}function N(P,E){let A=v[P];if(!A)return null;let L=m=>A.tabs.some(w=>w.slug===m),O=$(P,E);if(O)return O.tab;let S=x[P]?.[E];if(S&&L(S))return S;if(E&&L(E))return E;let g=c.AdminRouter?.tabMemory?.get?.(P);return g&&L(g)?g:A.defaultTab}function D(P,E,A){let L=v[P];if(!L)return null;let O=document.createElement("div");return O.className="admin-tabs-strip",O.dataset.nav=P,O.setAttribute("role","tablist"),O.setAttribute("aria-label",P+" tabs"),L.tabs.forEach(S=>{let g=document.createElement("button");g.type="button",g.className="admin-tabs-btn"+(S.slug===E?" is-active":""),g.dataset.nav=P,g.dataset.tab=S.slug,g.tabIndex=S.slug===E?0:-1,g.setAttribute("role","tab"),g.setAttribute("aria-selected",S.slug===E?"true":"false");let m=document.createElement("span");m.className="admin-tabs-btn-label",m.textContent=S.labelKey?ServerI18n.t(S.labelKey):S.label,g.appendChild(m);let w=document.createElement("span");w.className="admin-tabs-btn-count",w.dataset.tabCount=S.slug,w.textContent=_[P]&&_[P][S.slug]?_[P][S.slug]:"",g.appendChild(w),g.addEventListener("click",()=>{typeof A?.onSelect=="function"&&A.onSelect(S.slug)}),O.appendChild(g)}),O.addEventListener("keydown",S=>{let g=Array.from(O.querySelectorAll('[role="tab"]')),m=g.indexOf(S.target);if(m<0)return;let w={ArrowLeft:(m+g.length-1)%g.length,ArrowRight:(m+1)%g.length,Home:0,End:g.length-1}[S.key];Number.isInteger(w)&&(S.preventDefault(),g[w].click())}),O}let _={};function y(P,E,A){if(!v[P])return;_[P]=_[P]||{},_[P][E]=A==null?"":String(A);let L=document.querySelector('.admin-tabs-strip[data-nav="'+P+'"] [data-tab-count="'+E+'"]');L&&(L.textContent=_[P][E])}function b(P,E,A){let L=v[P];!L||!A||L.tabs.forEach(O=>{let S=O.slug===E,g=new Map;f(O).forEach(m=>{let w=A.querySelector("#"+m);if(!w)return;w.style.display=S?"":"none";let d=g.get(w.parentElement);S&&O.folds&&d&&d.nextElementSibling!==w&&d.after(w),g.set(w.parentElement,w)})})}c.AdminTabs={hasTabsFor:T,getConfig:M,foldFor:$,resolveActiveTab:N,renderTabStrip:D,applyTabSectionVisibility:b,setTabCount:y}})(window)});var rt=be(()=>{(function(){"use strict";let c={live:{title:"\u63A7\u5236\u53F0",sections:["sec-live-feed"],showKpi:!0},viewer:{title:"\u5F48\u5E55\u6A23\u5F0F",sections:["sec-themes","sec-viewer-config-defaults","sec-viewer-theme","sec-viewer-config-limits"]},history:{title:"\u7D00\u9304\u8207\u532F\u51FA",sections:["sec-sessions-overview","sec-search-overview","sec-audit-overview","sec-audience-overview"]},polls:{title:"\u6295\u7968",sections:["sec-polls"]},widgets:{title:"\u5C0F\u5DE5\u5177",sections:["sec-widgets"]},assets:{title:"\u7D20\u6750",sections:["sec-emojis","sec-stickers","sec-sounds","sec-fonts"]},moderation:{title:"\u5BE9\u6838",sections:["sec-modqueue","sec-modbans-overview","sec-blacklist","sec-ratelimit","sec-fingerprints"]},effects:{title:"\u52D5\u756B\u6548\u679C",sections:["sec-effects","sec-effects-mgmt"]},system:{title:"\u7CFB\u7D71",sections:["sec-system-overview","admin-security-v2-page","admin-backup-v2-page","sec-timeline-export","sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler","sec-firetoken-overview","sec-wcag-overview","sec-about-overview"]},notifications:{title:"\u901A\u77E5",sections:[]},audience:{title:"\u89C0\u773E",sections:["sec-audience-overview"]},events:{title:"\u7CFB\u7D71\u4E8B\u4EF6",sections:["sec-events"]},about:{title:"\u95DC\u65BC",sections:["sec-about-overview"]},setup:{title:"\u8A2D\u5B9A\u7CBE\u9748",sections:[]},"poll-deepdive":{title:"\u6295\u7968\u6DF1\u5EA6\u5206\u6790",sections:["sec-poll-deepdive-overview"]},overlay:{title:"\u986F\u793A\u5C64",sections:["admin-broadcast-v2-page","sec-overlay-layout"]},sessions:{title:"\u5834\u6B21",sections:["sec-sessions-overview"]},"session-detail":{title:"\u5834\u6B21\u8A73\u60C5",sections:["sec-session-detail-overview"]},search:{title:"\u641C\u5C0B",sections:["sec-search-overview"]},wcag:{title:"WCAG \u5C0D\u6BD4\u5EA6",sections:["sec-wcag-overview"]},"onboarding-tour":{title:"\u65B0\u624B\u5C0E\u89BD",sections:[]}};window.ADMIN_ROUTES=c;let v={_key:x=>"admin:tab:"+x,get(x){try{return sessionStorage.getItem(this._key(x))||null}catch{return null}},set(x,B){try{B?sessionStorage.setItem(this._key(x),B):sessionStorage.removeItem(this._key(x))}catch{}}};function f(x){let B=(x||"").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);return B?{nav:B[1],tab:B[2]||null}:null}function T(x,B){return B?"#/"+x+"/"+B:"#/"+x}function M(x,B){let $=c[x]?x:"live";$!==x&&(B=null);let N=window.AdminTabs,D=N?.hasTabsFor?.($)?N.resolveActiveTab($,B):null,_=N?.foldFor?N.foldFor($,B):null;return{route:$,tab:D,fold:_?B:null,foldSection:_?_.section:null}}window.AdminRouter=window.AdminRouter||{},Object.assign(window.AdminRouter,{tabMemory:v,parseHash:f,buildHash:T,resolveRoute:M,resolve(x){let B=f(x);return B?M(B.nav,B.tab):null}})})()});var lt=be(()=>{(function(){"use strict";let c=window.ADMIN_ROUTES,v=window.AdminRouter.parseHash,f=window.AdminRouter.buildHash,T=window.AdminRouter.resolveRoute,M=null,x=null,B={moderation:{containerId:"moderation-grid",orderedIds:["sec-live-feed","sec-modqueue","sec-modbans-overview","sec-blacklist","sec-polls","sec-security","sec-ws-auth"]},assets:{containerId:"assets-grid",orderedIds:["sec-emojis","sec-stickers","sec-sounds","sec-widgets"]}};function $(){Object.values(B).forEach(D=>{let _=document.getElementById(D.containerId);_&&D.orderedIds.forEach(y=>{let b=document.getElementById(y);b&&b.parentElement!==_&&_.appendChild(b)})})}function N(){let D=document.querySelector(".admin-dash-grid");if(!D)return;let _="live",y=null;function b(u){return B.moderation.orderedIds.indexOf(u)!==-1?"moderation-grid":B.assets.orderedIds.indexOf(u)!==-1?"assets-grid":"settings-grid"}function P(){let u=D.querySelector("[data-route-title]")?.textContent?.trim().replace(/\s+/g," "),r=D.querySelector("[data-route-note]"),e=D.querySelector("[data-route-action]"),t=e?Array.prototype.slice.call(e.children):[],a=W=>W.querySelector(".admin-ui-page-actions")||t.find(R=>R._adminHomeHead===W)||null,p=(W,R)=>{e&&(t.forEach(h=>{h!==W&&(h._adminHomeHead?h._adminHomeHead.appendChild(h):h.remove())}),W&&W.parentNode!==e&&(W._adminHomeHead=R,e.appendChild(W)))};if(!u){p(null,null);return}let C=!!(window.AdminTabs&&window.AdminTabs.hasTabsFor&&window.AdminTabs.hasTabsFor(_)),I=Array.prototype.slice.call(D.querySelectorAll(".admin-ui-page-head"));I.forEach(W=>W.classList.remove("is-merged-into-topbar"));let F=(c[_]?.title||"").trim().replace(/\s+/g," "),U=null,V=null,oe=null;if(I.forEach(W=>{let R=W.querySelector(".admin-ui-page-title"),h=R&&R.textContent.trim().replace(/\s+/g," ");if(h&&(C||h===u||h===F)){if(W.offsetParent!==null){U===null&&(U=W.querySelector(".admin-ui-page-note")?.innerHTML||"");let j=a(W);j&&!V&&(V=j,oe=W)}W.classList.add("is-merged-into-topbar")}}),p(V,oe),r){let W=U||"";r.innerHTML!==W&&(r.innerHTML=W),r.toggleAttribute("hidden",!U)}}function E(){let u=c[_],r=new Set((u.sections||[]).map(b)),e=t=>Array.from(t.children).some(a=>getComputedStyle(a).display!=="none");D.querySelectorAll(".admin-route-sections").forEach(t=>{if(!r.has(t.id)){t.style.display="none";return}t.style.display="",t.style.display=e(t)?"":"none"})}let A=()=>{let u=c[_],r=new Set(u.sections);D.querySelectorAll('[id^="sec-"]').forEach(e=>{e.id&&(e.style.display=r.has(e.id)?"":"none")}),y&&window.AdminTabs?.hasTabsFor?.(_)&&window.AdminTabs.applyTabSectionVisibility(_,y,D),E(),P()},L=null,O=null;function S(){let u=O&&document.getElementById(O);!u||!u.getClientRects().length||(O=null,u.tagName==="DETAILS"&&(u.open=!0),u.scrollIntoView({block:"start"}))}function g(u){let r=window.location.hash||"",e=r.indexOf("?");if(e===-1)return"";let t=v(r);if(!t)return"";let a=T(t.nav,t.tab);return a.route===u.route&&(a.tab||null)===(u.tab||null)&&(a.fold||null)===(u.fold||null)?r.slice(e):""}let m=(u,r)=>{let e=T(u,r);_=e.route,D.dataset.activeRoute=_;let t=e.tab,a=(e.fold?f(_,e.fold):f(_,t))+g(e);if(window.location.hash!==a){try{history.replaceState(null,"",a)}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}let p=c[_];Array.from(D.querySelectorAll(".admin-dash-nav-row[data-route]")).forEach(W=>{let R=W.dataset.route===_;W.classList.toggle("is-active",R),W.setAttribute("aria-selected",R?"true":"false")});let I=D.querySelector("[data-route-title]");var F=window.ServerI18n?window.ServerI18n.t.bind(window.ServerI18n):function(W){return W},U="adminRouteTitle_"+_,V=F(U);I&&(I.textContent=V!==U?V:p.title);let oe=_==="live";D.querySelectorAll('[data-route-view="dashboard"]').forEach(W=>{W.style.display=oe?"":"none"}),y=t,t&&window.AdminRouter?.tabMemory?.set?.(_,t),D.dataset.activeLeaf=t||_,document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:_,leaf:t}})),A(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:_,leaf:t}})),E(),P(),w(_,t),e.fold!==L&&(L=e.fold,O=e.foldSection),S();try{history.replaceState(null,"",a)}catch{}};function w(u,r){let e=D.querySelector("[data-admin-tabs-host]");if(!e){let a=D.querySelector(".admin-dash-topbar");if(!a)return;e=document.createElement("div"),e.dataset.adminTabsHost="",a.insertAdjacentElement("afterend",e)}let t=e.contains(document.activeElement);if(e.innerHTML="",window.AdminTabs?.hasTabsFor?.(u)&&r){e.hidden=!1;let a=window.AdminTabs.renderTabStrip(u,r,{onSelect:p=>m(u,p)});if(a){e.appendChild(a);let p=a.querySelector('[aria-selected="true"]');if(p){t&&p.focus({preventScroll:!0});let C=p.getBoundingClientRect(),I=a.getBoundingClientRect();(C.right>I.right||C.left<I.left)&&(a.scrollLeft+=C.left-I.left-(I.width-C.width)/2)}}e.classList.remove("admin-tabs-host--accordion");return}e.classList.remove("admin-tabs-host--accordion"),e.hidden=!0}x&&window.removeEventListener("hashchange",x),x=()=>{if(!D.isConnected)return;let u=v(window.location.hash);u&&m(u.nav,u.tab)},window.addEventListener("hashchange",x),D.querySelectorAll("[data-route]").forEach(u=>{u.addEventListener("click",r=>{r.preventDefault(),m(u.dataset.route)})});let d=v(window.location.hash);m(d?.nav||"live",d?.tab||null),window._adminNavigateTo=()=>m(_,L||y);let l=!1,i=0,s=0;function n(){if(l)return;l=!0;let u=()=>{l&&(l=!1,i&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(i),clearTimeout(s),i=0,s=0,D.isConnected&&(A(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:_,leaf:y}})),S()))};typeof requestAnimationFrame=="function"&&document.visibilityState!=="hidden"?(i=requestAnimationFrame(u),s=setTimeout(u,100)):s=setTimeout(u,0)}let o=D.querySelector(".admin-dash-main");o&&typeof MutationObserver=="function"&&(M?.disconnect(),M=new MutationObserver(u=>{let r=u.some(({target:e})=>e.matches(".admin-route-sections"));r&&$(),(r||u.some(({target:e})=>e.closest(".admin-ui-page-head")||e.parentElement?.matches(".admin-route-sections")))&&n()}),M.observe(o,{childList:!0,subtree:!0}),n())}window.addEventListener("beforeunload",()=>{M&&(M.disconnect(),M=null)}),Object.assign(window.AdminRouter,{init:N,syncSectionLayout:$})})()});var dt=be(()=>{(function(c,v){"use strict";let f="data-quick-action-host",T="admin-quick-action-bar";function M(D){if(D?.host instanceof HTMLElement)return D.host;let _=v.querySelector(".admin-dash-main");if(!_)return v.body;let y=_.querySelector(`[${f}]`);if(!y){y=v.createElement("div"),y.setAttribute(f,"");let b=_.querySelector(".admin-dash-topbar"),E=_.querySelector("[data-admin-tabs-host]")||b;E&&E.parentNode?E.insertAdjacentElement("afterend",y):_.prepend(y)}return y}function x(D,_){typeof c.showToast=="function"&&c.showToast(D,_!==!1)}function B({label:D,undoLabel:_,onUndo:y,windowMs:b}){let P=M(),E=P.querySelector("."+T);E&&E.remove();let A=v.createElement("div");A.className=T,A.setAttribute("role","status"),A.setAttribute("aria-live","polite");let L=v.createElement("span");L.className=T+"-text",L.textContent="\u2713 "+D,A.appendChild(L);let O=v.createElement("button");O.type="button",O.className=T+"-undo",O.textContent="\u21B6 "+(_||ServerI18n.t("qaUndoLabel")),A.appendChild(O);let S=()=>{A.classList.add("is-leaving"),setTimeout(()=>A.remove(),200)},g=setTimeout(S,b||5e3);return O.addEventListener("click",async()=>{clearTimeout(g),O.disabled=!0,O.textContent=ServerI18n.t("qaUndoing");try{await y(),x(ServerI18n.t("qaUndone"),!0)}catch(m){x(ServerI18n.t("qaUndoFailed",{msg:m?.message||String(m)}),!1)}finally{S()}}),P.appendChild(A),requestAnimationFrame(()=>A.classList.add("is-entering")),A}function $(D){if(!D||typeof D!="object")return;let _=D.label||ServerI18n.t("qaDone");D.toast!==!1&&x(_,!0),D.undo&&typeof D.undo.run=="function"&&B({label:_,undoLabel:D.undo.label,onUndo:D.undo.run,windowMs:D.undo.window})}function N(){v.querySelectorAll("."+T).forEach(D=>D.remove())}c.AdminQuickAction={fire:$,dismissAll:N}})(window,document)});var ct=be(()=>{(function(){"use strict";let c="admin-hud-modal-root",v=null,f=null,T='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function M(){let N=document.getElementById(c);return N?Array.prototype.slice.call(N.querySelectorAll(T)).filter(D=>D.offsetParent!==null||D===document.activeElement):[]}function x(N){let D=document.getElementById(c);if(D&&D.remove(),v&&(v(N),v=null),document.removeEventListener("keydown",B),f&&typeof f.focus=="function")try{f.focus()}catch{}f=null}function B(N){if(N.key==="Escape"){N.preventDefault(),x(!1);return}if(N.key==="Tab"){let D=M();if(!D.length){N.preventDefault();return}let _=D[0],y=D[D.length-1],b=document.activeElement;N.shiftKey?(b===_||!D.includes(b))&&(N.preventDefault(),y.focus()):(b===y||!D.includes(b))&&(N.preventDefault(),_.focus())}}function $(N){return new Promise(D=>{v&&x(!1),v=D,f=document.activeElement;let{icon:_="\u26A0",title:y=ServerI18n.t("hudConfirmTitle"),subtitle:b="",severity:P="warn",body:E="",titleText:A,bodyText:L,confirmLabel:O=ServerI18n.t("hudConfirmLabel"),cancelLabel:S=ServerI18n.t("cancel"),width:g=480,defaultFocus:m}=N||{},w=document.createElement("div");w.id=c,w.className=`admin-hud-modal admin-hud-modal--${P}`,w.setAttribute("role","dialog"),w.setAttribute("aria-modal","true"),w.setAttribute("aria-labelledby","admin-hud-modal-title");let d=b?`<div class="admin-hud-modal__subtitle">${b}</div>`:"",l=typeof E=="string"?E:"",i=typeof E!="string"&&E&&E.nodeType;if(w.innerHTML=`
        <div class="admin-hud-modal__backdrop" data-modal-action="cancel"></div>
        <div class="admin-hud-modal__panel" style="width:${g}px;max-width:calc(100% - 32px)">
          <div class="admin-hud-modal__head">
            <span class="admin-hud-modal__icon">${_}</span>
            <div>
              <div class="admin-hud-modal__title" id="admin-hud-modal-title">${y}</div>
              ${d}
            </div>
          </div>
          <div class="admin-hud-modal__body" data-modal-body>${l}</div>
          <div class="admin-hud-modal__foot">
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--cancel" data-modal-action="cancel">${S}</button>
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--confirm" data-modal-action="confirm">${O}</button>
          </div>
        </div>`,A!=null){let n=w.querySelector(".admin-hud-modal__title");n&&(n.textContent=String(A))}if(L!=null){let n=w.querySelector("[data-modal-body]");n&&(n.textContent=String(L))}if(i){let n=w.querySelector("[data-modal-body]");n.innerHTML="",n.appendChild(E)}w.addEventListener("click",function(n){let o=n.target.closest("[data-modal-action]");o&&(n.stopPropagation(),x(o.dataset.modalAction==="confirm"))}),document.body.appendChild(w),document.addEventListener("keydown",B);let s=m==="cancel"||m==="confirm"?m:P==="danger"?"cancel":"confirm";requestAnimationFrame(()=>{w.querySelector(`.admin-hud-modal__btn--${s}`)?.focus({focusVisible:!0})})})}window.HudConfirm={open:$}})()});var ut=be(()=>{(function(){"use strict";var c=8,v=30;function f(L,O){return window.ServerI18n?window.ServerI18n.t(L,O):L}function T(L,O){return L?L.length>O?L.slice(0,O)+"\u2026":L:""}function M(L){return f(L==="keyword"?"blockLabelKeyword":"blockLabelFingerprint")}function x(L,O){return L==="keyword"?T(O,v):O.slice(0,c)}async function B(L,O,S){if(!O)return{ok:!1,error:"empty-value"};try{var g={type:L==="keyword"?"keyword":"fingerprint",value:O};S&&(g.reason=S);var m=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(g)});return m.ok?{ok:!0}:{ok:!1,error:"HTTP "+m.status}}catch(w){return{ok:!1,error:w&&w.message||"network"}}}async function $(L,O,S){if(!L)return{ok:!1,error:"empty-fingerprint"};var g=parseInt(O||0,10)||0;try{var m=await window.csrfFetch("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:L,duration_s:g,reason:S||"",kind:"ban"})});return m.ok?{ok:!0}:{ok:!1,error:"HTTP "+m.status}}catch(w){return{ok:!1,error:w&&w.message||"network"}}}async function N(L){if(!L)return{ok:!1,error:"empty-message-id"};try{var O=await window.csrfFetch("/admin/overlay/recall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:L})});return O.ok?{ok:!0}:{ok:!1,error:"HTTP "+O.status}}catch(S){return{ok:!1,error:S&&S.message||"network"}}}function D(L,O){return window.HudConfirm?window.HudConfirm.open({icon:"\u2298",title:f("lfBlockTitle"),subtitle:f("cfmSubBlockFuture"),severity:"danger",bodyText:f("blockConfirm").replace("{label}",M(L)).replace("{display}",x(L,O)),confirmLabel:f("lfBlockTitle")}):(window.showToast&&window.showToast(f("blockFailed"),!1),Promise.resolve(!1))}function _(L,O,S){window.showToast&&window.showToast(L?f(O,S||{}):f("blockFailed"),!!L)}async function y(L,O){if(!L||(O=O||{},!O.skipConfirm&&!await D("keyword",L)))return!1;var S=await B("keyword",L);return _(S.ok,"blockFallback",{label:M("keyword"),display:x("keyword",L)}),S.ok}async function b(L,O){if(!L||(O=O||{},!O.skipConfirm&&!await D("fingerprint",L)))return!1;var S=await B("fingerprint",L,O.reason);return _(S.ok,"blockFallback",{label:M("fingerprint"),display:x("fingerprint",L)}),S.ok}function P(L){var O=window.AdminUtils&&window.AdminUtils.escapeHtml;return O?O(L):String(L??"").replace(/[&<>"']/g,function(S){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[S]})}async function E(L){L=L||{};var O=L.fp;if(!O||O==="\u2014")return null;if(!window.HudConfirm)return window.showToast&&window.showToast(f("blockFailed"),!1),null;for(var S=L.nick||f("msgDrawerAnonymous"),g=0,m=0;m<O.length;m++)g=g*31+O.charCodeAt(m)&65535;g=g%360;var w=document.createElement("div");w.innerHTML='<div class="admin-bancfm-target"><span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 '+g+')">'+P(S.slice(0,2).toUpperCase())+'</span><div class="admin-bancfm-meta"><div class="nick">@'+P(S)+'</div><div class="fp">fp:'+P(O.slice(0,12))+"</div>"+(L.meta?'<div class="ip">'+P(L.meta)+"</div>":"")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+P(f("msgDrawerBanDurationLabel"))+'</div><div class="admin-bancfm-duration" role="radiogroup" aria-label="'+P(f("msgDrawerBanDurationLabel"))+'">'+[["3600","msgDrawerDurationHour1"],["86400","msgDrawerDurationHour24"],["604800","msgDrawerDurationDay7"],["0","msgDrawerPermanent"]].filter(function(s){return!L.permanentOnly||s[0]==="0"}).map(function(s){var n=s[0]==="0";return'<span class="admin-bancfm-dchip'+(n?" is-active":"")+'" role="radio" aria-checked="'+n+'" tabindex="0" data-ban-duration="'+s[0]+'">'+P(f(s[1]))+"</span>"}).join("")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+P(f("msgDrawerReasonLabel"))+'</div><input type="text" class="admin-bancfm-reason" data-ban-reason placeholder="'+P(f("msgDrawerReasonPlaceholder"))+'" maxlength="200" /></div><div class="admin-bancfm-warn">'+P(f("msgDrawerBanWarn"))+"</div>";function d(s){w.querySelectorAll(".admin-bancfm-dchip").forEach(function(n){n.classList.remove("is-active"),n.setAttribute("aria-checked","false")}),s.classList.add("is-active"),s.setAttribute("aria-checked","true")}w.addEventListener("click",function(s){var n=s.target.closest("[data-ban-duration]");n&&d(n)}),w.addEventListener("keydown",function(s){if(!(s.key!=="Enter"&&s.key!==" ")){var n=s.target.closest("[data-ban-duration]");n&&(s.preventDefault(),d(n))}});var l=await window.HudConfirm.open({icon:"\u2298",title:f("msgDrawerBanConfirmTitle"),subtitle:f("cfmSubBanConfirm"),severity:"danger",body:w,confirmLabel:f("msgDrawerConfirmBan"),cancelLabel:f("cancel"),width:480});if(!l)return null;var i=w.querySelector(".admin-bancfm-dchip.is-active");return{seconds:i&&parseInt(i.dataset.banDuration||"0",10)||0,label:i?i.textContent.trim():f("msgDrawerPermanent"),reason:((w.querySelector("[data-ban-reason]")||{}).value||"").trim()}}function A(L,O){return O.seconds>0?$(L,O.seconds,O.reason):B("fingerprint",L,O.reason)}window.AdminModeration={chooseFingerprintBan:E,applyFingerprintBan:A,callBlock:B,banFingerprint:$,recall:N,blockKeyword:y,blockFingerprint:b}})()});var mt=be(()=>{(function(){"use strict";function v($){let N=document.createElement("div");return N.className="admin-skel-slow",N.hidden=!0,N.textContent=window.ServerI18n&&ServerI18n.t("skeletonSlowHint")||"\u9023\u7DDA\u8F03\u6162\u2026",$.appendChild(N),setTimeout(function(){N.isConnected&&(N.hidden=!1)},3e3),$}function f($,N){let D=document.createElement("div");if(D.className="admin-skel "+($||""),N)for(let _ in N)D.style[_]=N[_];return D}function T({rows:$=8}={}){let N=document.createElement("div");N.className="admin-skel-card admin-skel-list";let D=document.createElement("div");D.className="admin-skel-list__head",[60,80,140,200,80].forEach(_=>{D.appendChild(f("admin-skel-bar",{width:_+"px",height:"10px"}))}),N.appendChild(D);for(let _=0;_<$;_++){let y=document.createElement("div");y.className="admin-skel-list__row",y.appendChild(f("admin-skel-circle",{width:"24px",height:"24px"}));let b=document.createElement("div");b.className="admin-skel-list__col",b.appendChild(f("admin-skel-bar",{width:50+_*13%40+"%",height:"10px"})),b.appendChild(f("admin-skel-bar",{width:30+_*7%30+"%",height:"8px"})),y.appendChild(b),y.appendChild(f("admin-skel-bar",{width:"60px",height:"10px"})),N.appendChild(y)}return v(N)}function M({cols:$=4}={}){let N=document.createElement("div");N.className="admin-skel-stats",N.style.gridTemplateColumns=`repeat(${$}, 1fr)`;for(let D=0;D<$;D++){let _=document.createElement("div");_.className="admin-skel-card admin-skel-tile",_.appendChild(f("admin-skel-bar",{width:"60px",height:"8px"})),_.appendChild(f("admin-skel-bar",{width:"80px",height:"28px"})),_.appendChild(f("admin-skel-bar",{width:"100%",height:"18px"})),_.appendChild(f("admin-skel-bar",{width:"90px",height:"8px"})),N.appendChild(_)}return v(N)}function x(){let $=document.createElement("div");$.className="admin-skel-card admin-skel-chart";let N=document.createElement("div");N.className="admin-skel-chart__head",N.appendChild(f("admin-skel-bar",{width:"120px",height:"10px"}));let D=document.createElement("span");D.style.flex="1",N.appendChild(D),N.appendChild(f("admin-skel-bar",{width:"80px",height:"10px"})),$.appendChild(N);let _=document.createElement("div");_.className="admin-skel-chart__body";let y=document.createElement("div");y.className="admin-skel-chart__y",[100,75,50,25,0].forEach(()=>y.appendChild(f("admin-skel-bar",{width:"24px",height:"6px"}))),_.appendChild(y);let b=document.createElement("div");return b.className="admin-skel-chart__bars",[38,55,22,70,48,33,62,45,78,28,52,41,67,31,58,49,73,36,51,64,29,47,56,39].forEach(E=>b.appendChild(f("admin-skel-bar admin-skel-chart__bar",{height:E+"%"}))),_.appendChild(b),$.appendChild(_),v($)}function B($,N){let D={listRows:T,statsTiles:M,chart:x}[$];return D?D(N||{}).outerHTML:""}window.AdminSkeletons={listRows:T,statsTiles:M,chart:x,html:B}})()});var pt=be(()=>{(function(){"use strict";let c={cyan:"var(--color-ink-accent)",amber:"var(--color-ink-warning)",lime:"var(--color-ink-success)",crimson:"var(--color-ink-error)",textDim:"var(--color-text-muted)"},v={sessions:{icon:"\u25F7",titleKey:"emptySessionsTitle",descKey:"emptySessionsDesc",actionLabelKey:"emptySessionsAction",action:()=>{location.hash="#/overlay"},accent:c.cyan},polls:{icon:"\u22B7",titleKey:"emptyPollsTitle",descKey:"emptyPollsDesc",actionLabelKey:"emptyPollsAction",action:()=>{location.hash="#/polls"},accent:c.amber},audience:{icon:"\u25C9",titleKey:"emptyAudienceTitle",descKey:"emptyAudienceDesc",accent:c.lime},events:{icon:"\u2299",titleKey:"emptyEventsTitle",descKey:"emptyEventsDesc",accent:c.lime},messages:{icon:"\u2261",titleKey:"emptyMessagesTitle",descKey:"emptyMessagesDesc",accent:c.cyan},blacklist:{icon:"\u2298",titleKey:"emptyBlacklistTitle",descKey:"emptyBlacklistDesc",actionLabelKey:"emptyBlacklistAction",action:()=>{location.hash="#/moderation/blacklist"},accent:c.crimson},filters:{icon:"\u26A1",titleKey:"emptyFiltersTitle",descKey:"emptyFiltersDesc",actionLabelKey:"emptyFiltersAction",action:()=>{location.hash="#/moderation"},accent:c.amber},scheduler:{icon:"\u25F7",titleKey:"emptySchedulerTitle",descKey:"emptySchedulerDesc",actionLabelKey:"emptySchedulerAction",action:()=>{location.hash="#/system/scheduler"},accent:c.cyan}};function f(M){let{icon:x="\xB7",title:B="",desc:$="",accent:N=c.cyan,ctaAccent:D,actionLabel:_,action:y,extra:b}=M||{},P=document.createElement("div");P.className="admin-empty",P.dataset.empty="1",P.style.setProperty("--admin-empty-accent",N),D&&P.style.setProperty("--admin-empty-cta",D);let E=document.createElement("div");if(E.className="admin-empty__icon",E.textContent=x,P.appendChild(E),B){let A=document.createElement("div");A.className="admin-empty__title",A.textContent=B,P.appendChild(A)}if($){let A=document.createElement("div");A.className="admin-empty__desc",A.textContent=$,P.appendChild(A)}if(_){let A=document.createElement("button");A.type="button",A.className="admin-empty__btn",A.textContent=_,typeof y=="function"&&A.addEventListener("click",y),P.appendChild(A)}if(b){let A=document.createElement("div");A.className="admin-empty__extra",typeof b=="string"?A.innerHTML=b:A.appendChild(b),P.appendChild(A)}return P}function T(M){let x=v[M];if(!x)return f({title:ServerI18n.t("emptyNoData"),desc:""});let B=Object.assign({},x,{title:x.titleKey?ServerI18n.t(x.titleKey):x.title,desc:x.descKey?ServerI18n.t(x.descKey):x.desc,actionLabel:x.actionLabelKey?ServerI18n.t(x.actionLabelKey):x.actionLabel});return f(B)}window.AdminEmpty={render:T,renderCustom:f,PRESETS:v}})()});var ft=be(()=>{(function(){"use strict";var c=8;function v(B){return B?String(B).slice(0,c):""}function f(B){if(!B||typeof B!="object")return{nickname:"",fp:"",ip:""};var $=B.fingerprint||B.fp||B.hash||"",N=B.clientIp||B.client_ip||B.ip||"",D=B.nickname||B.nick||"";return{nickname:String(D||""),fp:String($||""),ip:String(N||"")}}function T(B){if(!B||!window.crypto||!window.crypto.subtle||!window.TextEncoder)return Promise.resolve(null);try{var $=new TextEncoder().encode(String(B));return window.crypto.subtle.digest("SHA-256",$).then(function(N){var D=Array.from(new Uint8Array(N));return D.map(function(_){return _.toString(16).padStart(2,"0")}).join("").slice(0,12)}).catch(function(){return null})}catch{return Promise.resolve(null)}}function M(B){if(location.hash!=="#/system")try{location.hash="#/system"}catch{}var $=document.getElementById("sec-fingerprints");if($&&!$.open&&($.open=!0),$)try{$.scrollIntoView({behavior:"smooth",block:"start"})}catch{}T(B).then(function(N){if(N)var D=0,_=setInterval(function(){D+=1;var y=document.querySelector('[data-fp-hash="'+N+'"]');if(y){clearInterval(_),y.classList.add("admin-identity-flash"),setTimeout(function(){y.classList.remove("admin-identity-flash")},2e3);try{y.scrollIntoView({behavior:"smooth",block:"center"})}catch{}}else D>12&&clearInterval(_)},250)})}function x(B){B=B||{};var $=B.nickname||"",N=B.fp||"",D=B.ip||"",_=!!B.compact,y=typeof B.onNicknameClick=="function"?B.onNicknameClick:null,b=typeof B.onFpClick=="function"?B.onFpClick:M,P=document.createElement("span");P.className="admin-identity-row";var E;if(y?(E=document.createElement("button"),E.type="button",E.className="admin-identity-nick is-clickable",E.addEventListener("click",function(m){m.stopPropagation(),y($)})):(E=document.createElement("span"),E.className="admin-identity-nick"),$)E.textContent="@"+$;else{var A="guest";try{if(typeof ServerI18n<"u"&&ServerI18n.t){var L=ServerI18n.t("anonymousPlaceholder");L&&L!=="anonymousPlaceholder"&&(A=L)}}catch{}E.textContent="@"+A,E.classList.add("is-guest")}if($&&(E.title=$),P.appendChild(E),N){var O;if(b?(O=document.createElement("button"),O.type="button",O.className="admin-identity-fp is-clickable",O.addEventListener("click",function(m){m.stopPropagation(),b(N)})):(O=document.createElement("span"),O.className="admin-identity-fp"),N==="new"){var S=document.createElement("span");S.className="admin-identity-dot",O.appendChild(S),O.appendChild(document.createTextNode("fp:new"))}else O.textContent="fp:"+v(N);O.title=N,P.appendChild(O)}if(D&&!_){var g=document.createElement("span");g.className="admin-identity-ip",g.textContent=D,g.title=D,P.appendChild(g)}return P}window.AdminIdentity={render:x,parse:f,focusFingerprint:M,hashFp:T,FP_DISPLAY_LEN:c}})()});var vt=be(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(a,p){return window.csrfFetch(a,p)}function f(a,p){return window.showToast(a,p)}let T="default",M=[],x={},B=null,$=!1,N="sec-themes";function D(){let a=p=>c(ServerI18n.t(p));return`
      <div id="${N}" class="admin-style-themes lg:col-span-2">
        <div class="admin-style-themes-head">
          <span class="admin-ui-group-label" data-i18n="styleThemePacks">${a("styleThemePacks")}</span>
          <span class="admin-style-themes-actions">
            <button type="button" class="admin-ui-action" id="themeNewBtn">${a("themesNewBtn")}</button>
            <button type="button" id="themeReloadBtn" class="admin-ui-action admin-theme-reload-action">${a("themesReloadBtn")}</button>
          </span>
        </div>
        <div id="themesList">
          <span class="theme-pack-muted" style="padding:14px">${a("themesLoading")}</span>
        </div>
        <!-- \u300C<\u4E3B\u984C> \xB7 \u7D30\u90E8\u8A2D\u5B9A\u300D\uFF08\u8A2D\u8A08\u7A3F 08 \xB7 T1\uFF09\u3002\u4E3B\u984C\u6A94\u672C\u8EAB\u662F repo \u88E1\u7684
             YAML\uFF0C\u6539\u5B83\u7B49\u65BC\u6539\u7A0B\u5F0F\u78BC\uFF1B\u9019\u88E1\u8ABF\u7684\u503C\u5B58\u6210\u4E00\u5C64\u8986\u5BEB\uFF0C\u758A\u5728 YAML \u4E4B\u4E0A\u3002
             \u63CF\u908A\u8207\u9670\u5F71\u662F\u6A23\u5F0F\u8868\u7684\u5169\u5217\uFF0C\u9019\u88E1\u5269\u4E0B\u5C11\u7528\u7684\u5B57\u578B\u8207\u9810\u8A2D\u984F\u8272\u3002 -->
        <details class="admin-dsp2-fold admin-style-themes-detail" data-theme-detail-fold>
          <summary id="themeDetailLabel">\u2014</summary>
          <div class="admin-ui-group" id="themeDetail" data-theme-detail>
            <div class="admin-ui-group-row is-tall">
              <label class="lbl" for="themeOvFont">${a("themeDetailFont")}</label>
              <span class="val">
                <select class="admin-ui-input" data-theme-ov="font_family" id="themeOvFont"></select>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <label class="lbl" for="themeOvColor">${a("themeDetailColor")}
                <span class="sub">${a("themeDetailColorHint")}</span>
              </label>
              <span class="val">
                <input type="color" class="admin-ui-input" data-theme-ov="color" id="themeOvColor" />
                <button type="button" class="admin-ui-action" data-theme-ov-clear="color" hidden>${a("themeDetailFontInherit")}</button>
              </span>
            </div>
          </div>
          <div class="theme-pack-sample" id="themeDetailPreview">
            <span class="theme-pack-sample-label">${a("themesSampleLabel")}</span>
            <span class="theme-pack-sample-line" data-theme-preview-line>
              <span class="theme-pack-sample-nick">${c(A)}</span>${c(ServerI18n.t("viewerPreviewSample"))}
            </span>
          </div>
        </details>
      </div>`}function _(){if(document.getElementById(N))return!1;let a=document.getElementById("settings-grid");return a?(a.insertAdjacentHTML("beforeend",D()),!0):!1}function y(){document.dispatchEvent(new CustomEvent("admin-themes-changed",{detail:{active:T}}))}function b(){let a=document.getElementById("themesList");a&&window.AdminSkeletons&&(a.innerHTML="",a.appendChild(window.AdminSkeletons.listRows({rows:4})))}async function P(a){a&&$||b();try{let p=await v("/admin/themes");if(!p.ok)return!1;let C=await p.json();return T=C.active||"default",M=C.themes||[],x=C.overrides||{},B=C.style_defaults||null,$=!0,w(M,T),i(),y(),!0}catch(p){return console.warn("[Themes] Failed to fetch themes:",p),!1}}async function E(a){let p;try{p=await v("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a})})}catch{return{ok:!1,error:""}}return p.ok?(T=a,await P(!0)||(B=null,w(M,a),i(),y()),{ok:!0,error:""}):{ok:!1,error:(await p.json().catch(()=>({}))).error||""}}var A="guest";function L(a,p){var C=String(a||"").trim();return/^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\))$/.test(C)?C:p}function O(a){var p=String(a||"").trim(),C=p.match(/^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/);return C&&(p="#"+C[1]+C[1]+C[2]+C[2]+C[3]+C[3]),/^[0-9a-fA-F]{6}$/.test(p)&&(p="#"+p),/^#[0-9a-fA-F]{6}$/.test(p)?p.toLowerCase():null}function S(a){var p=x[a.name]||{},C=B&&B.Color&&B.Color.global;return O(p.color)||O(C)||"#ffffff"}function g(a){var p=a.styles||{},C=S(a),I=["color:"+C];if(p.textStroke){var F=Math.max(0,Math.min(6,Number(p.strokeWidth)||0));I.push("-webkit-text-stroke:"+F+"px "+L(p.strokeColor,"#000000")),I.push("paint-order:stroke fill")}if(p.textShadow){var U=Math.max(0,Math.min(40,Number(p.shadowBlur)||0));I.push("text-shadow:0 0 "+U+"px "+C)}var V=(x[a.name]||{}).font_family||B&&B.FontFamily&&B.FontFamily.global;return V&&/^[\w\s-]{1,40}$/.test(V)&&I.push("font-family:'"+V+"', var(--font-sans)"),a.font&&Number(a.font.weight)&&I.push("font-weight:"+Math.max(100,Math.min(900,Number(a.font.weight)))),I.join(";")}function m(a){var p=a.bg&&a.bg.gradient;return p&&/^linear-gradient\([^;"'<>]{1,200}\)$/.test(String(p).trim())?"background:"+String(p).trim():""}function w(a,p){let C=document.getElementById("themesList");if(C){if(C.innerHTML="",a.length===0){C.innerHTML='<span class="theme-pack-muted" style="padding:14px">'+ServerI18n.t("noThemesFound")+"</span>";return}a.forEach(I=>{let F=I.name===p,U=c(ServerI18n.t("theme_"+I.name)!=="theme_"+I.name?ServerI18n.t("theme_"+I.name):I.label||I.name),V=document.createElement("div");V.className=`theme-pack-card${F?" is-active":""}`,V.innerHTML=`
        <div class="theme-pack-name">${U}</div>
        <div class="theme-pack-sample" style="${c(m(I))}">
          <span class="theme-pack-sample-label">${ServerI18n.t("themesSampleLabel")}</span>
          <span class="theme-pack-sample-line" style="${c(g(I))}">
            <span class="theme-pack-sample-nick">${c(A)}</span>
            ${c(ServerI18n.t("viewerPreviewSample"))}
          </span>
        </div>
        <div class="theme-pack-actions">
          ${I.custom?`<button class="admin-ui-action theme-delete-btn" data-theme="${c(I.name)}">${ServerI18n.t("themesDeleteBtn")}</button>`:""}
          ${F?'<span class="admin-ui-chip admin-theme-pack-status is-active">'+ServerI18n.t("themesActiveChip")+"</span>":`<button class="admin-ui-action is-primary admin-theme-pack-action theme-activate-btn" data-theme="${c(I.name)}">${ServerI18n.t("themesActivateBtn")}</button>`}
        </div>
      `,C.appendChild(V)}),C.querySelectorAll(".theme-delete-btn").forEach(I=>{I.addEventListener("click",async()=>{let F=I.dataset.theme;if(await window.HudConfirm.open({title:ServerI18n.t("themesDeleteBtn"),severity:"danger",body:ServerI18n.t("themesDeleteConfirm"),confirmLabel:ServerI18n.t("themesDeleteBtn"),cancelLabel:ServerI18n.t("cancel")}))try{let V=await v("/admin/themes/"+encodeURIComponent(F),{method:"DELETE"});if(!V.ok)throw new Error("HTTP "+V.status);f(ServerI18n.t("themeDeleted"),!0),P()}catch{f(ServerI18n.t("themesDeleteFailed"),!1)}})}),C.querySelectorAll(".theme-activate-btn").forEach(I=>{I.addEventListener("click",async()=>{let F=await E(I.dataset.theme);F.ok?f(ServerI18n.t("themeActivated"),!0):f(F.error||ServerI18n.t("setThemeFailed"),!1)})})}}function d(){return M.find(a=>a.name===T)||null}function l(a,p){let C=x[T]||{};if(C[a])return C[a];let I=p&&p.styles||{};return a==="stroke"?I.textStroke?Number(I.strokeWidth)>=3?"thick":"thin":"none":I.textShadow?Number(I.shadowBlur)>=10?"strong":"soft":"none"}function i(){let a=document.getElementById("themeDetail"),p=document.getElementById("themeDetailLabel");if(!a||!p)return;let C=d();if(!C)return;let I=ServerI18n.t("theme_"+C.name)!=="theme_"+C.name?ServerI18n.t("theme_"+C.name):C.label||C.name;p.textContent=ServerI18n.t("themeDetailGroup",{name:I});let F=x[T]||{},U=a.querySelector('[data-theme-ov="color"]');U&&(U.value=O(F.color)||S(C));let V=a.querySelector('[data-theme-ov-clear="color"]');V&&(V.hidden=!F.color),n(),o(C)}var s=[];function n(){let a=document.getElementById("themeOvFont");if(!a)return;let C=(x[T]||{}).font_family||"";a.innerHTML=`<option value="">${c(ServerI18n.t("themeDetailFontInherit"))}</option>`+s.map(I=>{let F=String(I.name||I);return`<option value="${c(F)}"${F===C?" selected":""}>${c(F)}</option>`}).join("")}function o(a){let p=document.querySelector("[data-theme-preview-line]");p&&p.setAttribute("style",g(a))}async function u(a){try{let p=await v("/admin/themes/"+encodeURIComponent(T)+"/overrides",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)});if(!p.ok)throw new Error("HTTP "+p.status);f(ServerI18n.t("themeDetailSaved"),!0),await P(!0)}catch{f(ServerI18n.t("themeDetailSaveFailed"),!1)}}function r(){let a=document.getElementById("themeDetail");a&&(a.addEventListener("change",p=>{let C=p.target.closest("[data-theme-ov]");C&&u({[C.getAttribute("data-theme-ov")]:C.value})}),a.addEventListener("click",p=>{let C=p.target.closest("[data-theme-ov-clear]");C&&u({[C.getAttribute("data-theme-ov-clear")]:""})}))}function e(){let a=document.getElementById("themeNewBtn");a&&a.addEventListener("click",async()=>{let p=window.prompt(ServerI18n.t("themesNewPrompt"),"");if(!(!p||!p.trim()))try{let C=await v("/admin/themes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:p.trim(),base:T})});if(!C.ok)throw new Error("HTTP "+C.status);f(ServerI18n.t("themeCreated"),!0),P()}catch{f(ServerI18n.t("themesNewFailed"),!1)}})}function t(){let a=_();if(P(),!a)return;r(),e();let p=document.getElementById("themeReloadBtn");p&&p.addEventListener("click",async()=>{try{(await v("/admin/themes/reload",{method:"POST",headers:{"Content-Type":"application/json"}})).ok?(f(ServerI18n.t("themesReloaded")),P()):f(ServerI18n.t("themesReloadFailed"),!1)}catch{f(ServerI18n.t("themesReloadFailed"),!1)}})}window.AdminThemes={init:t,setFontOptions(a){s=a,n()},segOf(a){let p=d();return $&&p?l(a,p):null},activeStyles(){let a=d();return a&&a.styles||{}},styleDefaults(){return B},activate:E,refresh(){return P(!0)},setSeg(a,p){return a!=="stroke"&&a!=="shadow"?Promise.resolve():u({[a]:p})}}})()});var ht=be(()=>{(function(){"use strict";function c(h,k){return window.csrfFetch(h,k)}function v(h,k){return window.showToast(h,k)}var f=window.ServerI18n;function T(h,k){return window.AdminUtils.styleTag(h,k)}let M=null;function x(){let h=document.getElementById("effectEditModal");return h?Array.from(h.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(k=>!k.hasAttribute("disabled")&&k.getAttribute("aria-hidden")!=="true"):[]}function B(h){let k=document.getElementById("effectEditModal");if(!k||k.classList.contains("hidden"))return;if(h.key==="Escape"){h.preventDefault(),$();return}if(h.key!=="Tab")return;let j=x();if(j.length===0){h.preventDefault();return}let q=j[0],K=j[j.length-1],Z=document.activeElement;h.shiftKey&&Z===q?(h.preventDefault(),K.focus()):!h.shiftKey&&Z===K&&(h.preventDefault(),q.focus())}function $(){let h=document.getElementById("effectEditModal");h&&(h.classList.add("hidden"),h.classList.remove("flex"),h.removeEventListener("keydown",B),M&&(M.focus(),M=null))}let N={blink:"dme-blink 0.6s step-start infinite",bounce:"dme-bounce 0.6s ease-in-out infinite",glow:"dme-glow-medium 1.2s ease-in-out infinite",rainbow:"dme-rainbow 2s linear infinite",shake:"dme-shake 0.25s ease-in-out infinite",spin:"dme-spin 1.5s linear infinite normal",wave:"dme-wave 0.5s ease-in-out infinite",zoom:"dme-zoom 0.8s ease-in-out infinite"};window.AdminEffectsMeta={isBuiltin:function(h){return!!N[h]}};let D=new Map,_=new Map;function y(h){if(!h||!h.styleId||!h.keyframes)return;let k="dme-user-"+h.styleId;if(document.getElementById(k))return;let j=document.createElement("style");j.id=k,j.textContent=h.keyframes,document.head.appendChild(j)}async function b(h){if(D.has(h))return D.get(h);if(_.has(h))return _.get(h);let k=(async()=>{try{let j=await c(`/admin/effects/${encodeURIComponent(h)}/content`);if(!j.ok)throw new Error("content fetch failed");let q=await j.json(),K=q&&q.content||"";if(!K)throw new Error("empty content");let Z=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:K,params:{}})});if(!Z.ok)throw new Error("preview failed");let te=await Z.json();if(!te||!te.animation)throw new Error("no animation");return y(te),D.set(h,te),te}catch{return D.set(h,"failed"),null}finally{_.delete(h)}})();return _.set(h,k),k}function P(h,k){let j=h.querySelector(".effect-demo-text");if(!j)return;j.style.animation=k.animation||"",k.animationComposition&&(j.style.animationComposition=k.animationComposition),j.style.animationPlayState="paused";let q=A();q&&q.observe(h)}let E=null;function A(){return E||(typeof IntersectionObserver>"u"?null:(E=new IntersectionObserver(h=>{h.forEach(k=>{let j=k.target.querySelector(".effect-demo-text");j&&(j.style.animationPlayState=k.intersectionRatio>=.5?"running":"paused")})},{threshold:[0,.5,1]}),E))}let L=null;function O(h){let k=document.getElementById("effectPreviewParams");if(!k)return{};let j;try{let K=h.split(`
`),Z=!1,te=0,ie=null,ce=0,me={};for(let _e of K){let Ie=_e.trimStart(),xe=_e.length-Ie.length;if(Ie.startsWith("params:")){Z=!0,te=xe;continue}if(!Z||Ie===""||Ie.startsWith("#"))continue;if(xe<=te&&!Ie.startsWith("params:")){Z=!1;continue}let Q=Ie.match(/^([a-zA-Z0-9_]+):\s*$/);if(Q&&xe===te+2){ie=Q[1],ce=xe,me[ie]={};continue}if(ie&&xe>ce){let ne=Ie.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);if(ne){let le=ne[1],re=ne[2].trim();if((re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),le!=="options"){let pe=Number(re);me[ie][le]=isNaN(pe)?re:pe}}if(Ie.startsWith("- value:")){me[ie].options||(me[ie].options=[]);let le=Ie.match(/^- value:\s*(.+)$/);if(le){let re=le[1].trim();(re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),me[ie].options.push({value:re,label:re})}}if(Ie.startsWith("label:")&&me[ie].options&&me[ie].options.length>0){let le=Ie.match(/^label:\s*(.+)$/);if(le){let re=le[1].trim();(re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),me[ie].options[me[ie].options.length-1].label=re}}}}j=me}catch{j={}}k.innerHTML="";let q={};for(let[K,Z]of Object.entries(j||{})){let te=Z.type||"float",ie=document.createElement("div");ie.className="flex flex-col gap-0.5";let ce=document.createElement("label");if(ce.className="font-mono",ce.style.cssText="font-size:0.65rem;color:var(--color-text-muted)",ce.textContent=`${K} (${te})`,ie.appendChild(ce),te==="select"&&Array.isArray(Z.options)){let me=document.createElement("select");me.className="admin-ui-select",me.style.cssText="font-size:13px;padding:4px 8px",me.dataset.paramKey=K;for(let _e of Z.options){let Ie=document.createElement("option");Ie.value=_e.value,Ie.textContent=_e.label||_e.value,_e.value===String(Z.default)&&(Ie.selected=!0),me.appendChild(Ie)}q[K]=String(Z.default||Z.options[0]&&Z.options[0].value||""),me.addEventListener("change",()=>{m()}),ie.appendChild(me)}else{let me=Z.min!=null?Z.min:0,_e=Z.max!=null?Z.max:10,Ie=Z.step!=null?Z.step:te==="int"?1:.1,xe=Z.default!=null?Z.default:me,Q=document.createElement("div");Q.className="flex items-center gap-2";let ne=document.createElement("input");ne.type="range",ne.min=me,ne.max=_e,ne.step=Ie,ne.value=xe,ne.dataset.paramKey=K,ne.className="flex-1",ne.style.accentColor="var(--color-primary)";let le=document.createElement("span");le.className="font-mono",le.style.cssText="font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right",le.textContent=String(xe),ne.addEventListener("input",()=>{le.textContent=ne.value,m()}),Q.appendChild(ne),Q.appendChild(le),ie.appendChild(Q),q[K]=xe}k.appendChild(ie)}return q}function S(){let h=document.getElementById("effectPreviewParams");if(!h)return{};let k={};return h.querySelectorAll("[data-param-key]").forEach(j=>{k[j.dataset.paramKey]=j.type==="range"?Number(j.value):j.value}),k}async function g(){let h=document.getElementById("effectEditModalTextarea"),k=document.getElementById("effectPreviewText"),j=document.getElementById("effectPreviewStyle"),q=document.getElementById("effectPreviewError");if(!h||!k||!j)return;let K=h.value;if(!K||K===f.t("effectLoadContent")||K===f.t("effectsNetworkError"))return;let Z=S();q?.classList.add("hidden");try{let te=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:K,params:Z})}),ie=await te.json().catch(()=>({}));te.ok?(j.textContent=ie.keyframes||"",k.style.animation=ie.animation||"none",k.style.animationComposition=ie.animationComposition||""):(k.style.animation="none",j.textContent="",q&&(q.textContent=ie.error||f.t("previewFailed"),q.classList.remove("hidden")))}catch{k.style.animation="none",j.textContent="",q&&(q.textContent=f.t("effectsNetworkError"),q.classList.remove("hidden"))}}function m(){clearTimeout(L),L=setTimeout(()=>g(),500)}async function w(){document.getElementById("effectEditModal")||(document.body.insertAdjacentHTML("beforeend",`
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
                  <p class="text-xs font-semibold m-0" style="color:var(--color-text-muted)">${f.t("livePreviewLabel")}</p>
                  <button id="effectPreviewRefreshBtn" class="admin-ui-action admin-fx-preview-refresh">${f.t("refresh")}</button>
                </div>
                <div id="effectPreviewBox" style="background:var(--color-bg-elevated);padding:20px;border-radius:8px;display:flex;align-items:center;justify-content:center;min-height:80px;">
                  <span id="effectPreviewText" style="font-size:34px;color:var(--color-text-strong);display:inline-block;">${f.t("previewText")}</span>
                </div>
                ${T("effectPreviewStyle","")}
                <div id="effectPreviewParams" class="flex flex-col gap-2"></div>
                <p id="effectPreviewError" class="text-xs m-0 hidden" style="color: var(--color-ink-error)"></p>
              </div>
            </div>
            <div class="flex justify-end gap-2 px-5 py-3 shrink-0" style="border-top:1px solid var(--admin-line)">
              <button id="effectEditModalCancel" class="admin-ui-action admin-fx-modal-action">${f.t("cancel")}</button>
              <button id="effectEditModalSave" class="admin-ui-action is-primary admin-fx-modal-action">${f.t("saveChanges")}</button>
            </div>
          </div>
        </div>
      `),document.getElementById("effectEditModalClose").addEventListener("click",$),document.getElementById("effectEditModalCancel").addEventListener("click",$),document.getElementById("effectEditModal").addEventListener("click",K=>{K.target===K.currentTarget&&$()}),document.getElementById("effectEditModalTextarea").addEventListener("input",()=>{let K=document.getElementById("effectEditModalTextarea");K&&(O(K.value),m())}),document.getElementById("effectPreviewRefreshBtn").addEventListener("click",()=>{g()}),document.getElementById("effectEditModalSave").addEventListener("click",async()=>{let K=document.getElementById("effectEditModal"),Z=document.getElementById("effectEditModalTextarea"),te=document.getElementById("effectEditModalSave"),ie=K?.dataset.effectName;if(!(!ie||!Z)){te.disabled=!0;try{let ce=await c("/admin/effects/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:ie,content:Z.value})}),me=await ce.json().catch(()=>({}));ce.ok?(v(me.message||f.t("effectSaveFallback"),!0),$(),await i()):v(me.error||f.t("saveFailed"),!1)}catch{v(f.t("effectsNetworkError"),!1)}finally{te.disabled=!1}}})),await i(),document.getElementById("effectReloadBtn")?.addEventListener("click",async()=>{let K=document.getElementById("effectReloadBtn");K&&(K.disabled=!0);try{let Z=await c("/admin/effects/reload",{method:"POST"}),te=await Z.json().catch(()=>({}));Z.ok?(v(te.message||f.t("effectsReloadFallback")),await i()):v(te.error||f.t("reloadFailed"),!1)}catch{v(f.t("effectsNetworkError"),!1)}finally{K&&(K.disabled=!1)}});async function h(K){if(!K)return;let Z=new FormData;Z.append("effectfile",K);try{let te=await c("/admin/effects/upload",{method:"POST",body:Z}),ie=await te.json().catch(()=>({}));te.ok?(v(ie.message||f.t("effectUploadFallback")),await i()):v(ie.error||f.t("uploadFailed"),!1)}catch{v(f.t("effectsNetworkError"),!1)}}let k=document.getElementById("effectUploadInput"),j=k&&!k.dataset.uploadWired;j&&(k.dataset.uploadWired="1"),(j?k:null)?.addEventListener("change",async K=>{await h(K.target.files?.[0]),K.target.value=""});let q=document.getElementById("sec-effects-mgmt");if(q){let K=0,Z=me=>{me.preventDefault(),K++,q.classList.add("is-drag")},te=me=>{me.preventDefault()},ie=me=>{me.preventDefault(),K=Math.max(0,K-1),K===0&&q.classList.remove("is-drag")},ce=async me=>{me.preventDefault(),K=0,q.classList.remove("is-drag");let _e=me.dataTransfer?.files?.[0];if(_e){if(!/\.(dme|dme\.zip)$/i.test(_e.name)){v(f.t("fxToastBadExt"),!1);return}await h(_e)}};q.addEventListener("dragenter",Z),q.addEventListener("dragover",te),q.addEventListener("dragleave",ie),q.addEventListener("drop",ce)}}function d(h){let k=(h||"").toLowerCase();return k.startsWith("glow")||k.includes("neon")?"GLOW":k.startsWith("shake")?"SHAKE":k.startsWith("wave")||k.startsWith("spin")||k.startsWith("bounce")||k.startsWith("zoom")||k.startsWith("fire")||k.includes("motion")?"MOTION":k.startsWith("rainbow")||k.startsWith("blink")||k.includes("color")?"COLOR":k.startsWith("type")||k.includes("text")?"TEXT":"MISC"}let l={all:[],filter:"ALL",selected:null};async function i(){let h=document.getElementById("effectsList");if(h)try{let k=await c("/admin/effects");if(!k.ok){h.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+f.t("effectsLoadFailed")+"</span>";return}let j=await k.json();l.all=j.effects||[],s(),o()}catch{h.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+f.t("effectsNetworkError")+"</span>"}}function s(){let h=document.getElementById("effectsFilterRow");if(!h)return;let k={GLOW:0,MOTION:0,COLOR:0,SHAKE:0,TEXT:0,MISC:0};l.all.forEach(te=>{k[d(te.name)]+=1});let j=l.all.length,q=[["ALL",f.t("fxChipAll"),j],["GLOW",f.t("fxCatGlow"),k.GLOW],["MOTION",f.t("fxCatMotion"),k.MOTION],["COLOR",f.t("fxCatColor"),k.COLOR],["SHAKE",f.t("fxCatShake"),k.SHAKE],["TEXT",f.t("fxCatText"),k.TEXT]];k.MISC>0&&q.push(["MISC",f.t("fxCatMisc"),k.MISC]);let K=q.map(([te,ie,ce])=>`<span class="hud-filter-chip ${l.filter===te?"is-active":""}" data-effect-filter="${te}">${ie} ${ce}</span>`).join(""),Z=h.querySelector("[data-toolbar-spacer]");Z?(h.querySelectorAll("[data-effect-filter]").forEach(te=>te.remove()),Z.insertAdjacentHTML("beforebegin",K)):h.innerHTML=K,h.querySelectorAll("[data-effect-filter]").forEach(te=>{te.addEventListener("click",()=>{l.filter=te.dataset.effectFilter,s(),o()})})}function n(h){let k=(te,ie)=>{let ce=document.querySelector(te);ce&&(ce.textContent=ie==null?"\u2014":String(ie))},j=h.length,q=h.filter(te=>te.enabled!==!1).length,K=new Set(h.map(te=>d(te.name))),Z=h.filter(te=>!N[te.name]).length;k("[data-eflib-total]",j),k("[data-eflib-active]",q),k("[data-eflib-cats]",K.size),k("[data-eflib-user]",Z)}function o(){let h=document.getElementById("effectsList");if(!h)return;let k=l.all;n(k);let j=l.filter==="ALL"?k:k.filter(q=>d(q.name)===l.filter);if(!j.length){h.innerHTML='<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">'+(k.length?f.t("fxNoFilterMatch"):f.t("noEffectsLoaded"))+"</span>";return}E&&E.disconnect(),h.innerHTML="",j.forEach(q=>{let K=d(q.name),Z=K==="GLOW"?"is-glow":K==="COLOR"?"is-color":K==="TEXT"?"is-text":"",te=N[q.name]||"",ie=!!te,ce=document.createElement("div");ce.className="hud-effect-card"+(l.selected===q.name?" is-selected":""),ce.dataset.effectName=q.name,ce.title=[q.description,`file: ${q.filename}`].filter(Boolean).join(`
`);var me="effect_"+q.name;let _e=f.t(me)!==me?f.t(me):q.label||q.name,Ie=ie?"built-in":"user",xe=te?`animation:${te};animation-play-state:paused;`:"";if(ce.innerHTML=`
        <div class="hud-effect-card-preview effect-card-preview ${Z}"><span class="effect-demo-text" style="${xe}">ABC</span></div>
        <div>
          <div class="hud-effect-card-name">${u(_e)}</div>
          <div class="hud-effect-card-meta">${u(f.t("fxCat"+K.charAt(0)+K.slice(1).toLowerCase())||K)} \xB7 ${u(Ie)} \xB7 ${u(q.name)}</div>
        </div>
        <div class="hud-effect-card-actions">
          <span class="hud-effect-chip is-on" data-role="on">ON</span>
          <button type="button" class="admin-ui-action" data-role="fire">${f.t("effectBroadcastNow")}</button>
          <button type="button" class="admin-ui-action" data-role="edit">${f.t("lbEdit")}</button>
          <button type="button" class="admin-ui-action is-danger" data-role="delete" style="margin-left:auto">${f.t("lbDelete")}</button>
        </div>
      `,h.appendChild(ce),te){let re=A();re&&re.observe(ce)}else{let re=D.get(q.name);re&&re!=="failed"?(y(re),P(ce,re)):re!=="failed"&&b(q.name).then(pe=>{if(!pe)return;let ue=h.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(q.name)}"]`);ue&&P(ue,pe)})}ce.addEventListener("click",re=>{re.target.closest("[data-role]")||C(q)});let Q=ce.querySelector('[data-role="fire"]');Q.addEventListener("click",async()=>{if(!Q.disabled){Q.disabled=!0;try{let re=await c("/admin/effects/"+encodeURIComponent(q.name)+"/fire",{method:"POST"}),pe=await re.json();if(!re.ok||!pe.fired)throw new Error(pe.error||f.t("updateFailed"));v(f.t("effectBroadcastSent"),!0)}catch(re){v(re.message||f.t("effectsNetworkError"),!1)}finally{Q.disabled=!1}}});let ne=ce.querySelector('[data-role="edit"]'),le=ce.querySelector('[data-role="delete"]');ne.addEventListener("click",async()=>{let re=document.getElementById("effectEditModal"),pe=document.getElementById("effectEditModalTitle"),ue=document.getElementById("effectEditModalFile"),ge=document.getElementById("effectEditModalTextarea"),Ee=document.getElementById("effectEditModalSave");if(!re)return;M=document.activeElement instanceof HTMLElement?document.activeElement:null,pe.textContent=q.label||q.name,ue.textContent=q.filename,ge.value=f.t("effectLoadContent"),ge.disabled=!0,Ee.disabled=!0,re.dataset.effectName=q.name,re.classList.remove("hidden"),re.classList.add("flex"),re.addEventListener("keydown",B),ge.focus();let Ae=document.getElementById("effectPreviewText"),Be=document.getElementById("effectPreviewStyle"),Me=document.getElementById("effectPreviewError"),Ce=document.getElementById("effectPreviewParams");Ae&&(Ae.style.animation="none"),Be&&(Be.textContent=""),Me&&Me.classList.add("hidden"),Ce&&(Ce.innerHTML="");try{let De=await c(`/admin/effects/${encodeURIComponent(q.name)}/content`),X=await De.json().catch(()=>({}));De.ok?(ge.value=X.content||"",ge.disabled=!1,Ee.disabled=!1,ge.focus(),O(ge.value),g()):(ge.value=X.error||f.t("effectLoadContentFailed"),v(X.error||f.t("effectLoadContentFailed"),!1))}catch{ge.value=f.t("effectsNetworkError"),v(f.t("effectsNetworkError"),!1)}}),le.addEventListener("click",async()=>{let re=q.label||q.name;if(await window.HudConfirm?.open({icon:"\u2297",title:f.t("fxDeleteTitle"),subtitle:f.t("cfmSubDeleteUndone"),severity:"danger",body:`
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${f.t("fxDeleteBody",{name:`<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${re}.dme</span>`})}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${f.t("fxDeleteWarn")}
                </div>`,confirmLabel:f.t("fxDeleteConfirm"),cancelLabel:f.t("cancel"),width:400}))try{let ue=await c("/admin/effects/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:q.name})}),ge=await ue.json().catch(()=>({}));ue.ok?(v(ge.message||f.t("effectDeleteFallback"),!0),await i()):v(ge.error||f.t("deleteFailed"),!1)}catch{v(f.t("effectsNetworkError"),!1)}})})}function u(h){return String(h??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function r(h){let k={name:"",label:"",description:"",params:[]};if(!h)return k;let j=h.split(`
`),q="top",K=null;for(let Z of j){let te=Z.replace(/\r$/,""),ie=te.trimStart();if(!ie||ie.startsWith("#"))continue;let ce=te.length-ie.length;if(ce===0){if(q="top",K&&(k.params.push(K),K=null),ie==="params:"){q="params";continue}let me=ie.match(/^([a-z_]+):\s*(.+)$/);me&&(me[1]==="name"?k.name=me[2].trim():me[1]==="label"?k.label=me[2].trim():me[1]==="description"&&(k.description=me[2].trim()));continue}if(!(q!=="params"&&q!=="param-fields"&&q!=="options")){if(ce===2&&(q==="params"||q==="param-fields"||q==="options")){K&&(k.params.push(K),K=null);let me=ie.match(/^(\w+):$/);me&&(K={key:me[1]},q="param-fields");continue}if(ce===4&&q==="param-fields"&&K){let me=ie.match(/^(\w+):\s*(.*)$/);if(me){let _e=me[1],Ie=me[2].trim();_e==="label"?K.label=Ie:_e==="type"?K.type=Ie:_e==="default"?K.default=Ie:_e==="min"?K.min=parseFloat(Ie):_e==="max"?K.max=parseFloat(Ie):_e==="step"?K.step=parseFloat(Ie):_e==="options"&&(K.options=[],q="options")}continue}if(q==="options"&&K&&ce>=6){let me=ie.match(/^-\s*value:\s*(.+)$/);me&&(K.options||(K.options=[]),K.options.push({value:me[1].trim(),label:me[1].trim()}));let _e=ie.match(/^label:\s*(.+)$/);_e&&K.options&&K.options.length>0&&(K.options[K.options.length-1].label=_e[1].trim())}}}return K&&k.params.push(K),k}function e(h,k){let j=h.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms),q=j?j[1]:"",K=h.match(/^animation:\s*["']?(.+?)["']?\s*$/m),Z=K?K[1].trim():"";for(let te of k.params){let ie=te.default!==void 0?te.default:"",ce=new RegExp(`\\{${te.key}\\}`,"g");q=q.replace(ce,ie),Z=Z.replace(ce,ie)}return{keyframes:q,animation:Z}}function t(h,k){if(h==="COLOR"){let j=k.find(q=>q.key==="duration");if(j&&j.default){let q=parseFloat(j.default);if(q<.25)return"crimson";if(q<.33)return"amber"}}if(h==="MOTION"){let j=k.find(q=>q.key==="height");if(j&&j.default){let q=parseFloat(j.default);if(q>30)return"crimson";if(q>24)return"amber"}}return"lime"}function a(h,k){return h==="COLOR"?k==="crimson"?f.t("fxHintFlashBlock"):k==="amber"?f.t("fxHintFlashWarn"):f.t("fxHintFlashOk"):k==="crimson"?f.t("fxHintAmpBlock"):k==="amber"?f.t("fxHintAmpWarn"):f.t("fxHintAmpOk")}function p(h,k){let j=r(k),{keyframes:q,animation:K}=e(k,j),Z=d(h.name),te=j.params.filter(ue=>ue.type!=="select"),ie=j.params.filter(ue=>ue.type==="select"),ce=t(Z,j.params),me=ce==="crimson"?"BLOCK":ce==="amber"?"WARN":"OK",_e=a(Z,ce),Ie="fx-anim-"+h.name.replace(/[^a-z0-9]/gi,"-"),xe=q&&K?T(Ie,q):"",Q=K?`animation:${K};animation-play-state:running;`:"",ne=te.map(ue=>{let ge=parseFloat(ue.default)||0,Ee=ue.min??0,Ae=ue.max??100,Be=Math.max(0,Math.min(100,(ge-Ee)/(Ae-Ee)*100)),Me=(ue.label||"").match(/\(([^)]+)\)$/),Ce=Me?Me[1]:"",De=ue.label||ue.key;return`<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${u(De)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${ge}<span style="color:var(--color-text-muted);margin-left:2px">${u(Ce)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${Be}%"></div>
          <div class="fx-slider-knob" style="left:${Be}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${Ee}${u(Ce)}</span><span>${Ae}${u(Ce)}</span>
        </div>
      </div>`}).join("")||`<span style="font-size:11px;color:var(--color-text-muted)">${f.t("fxNoNumericParams")}</span>`,le=ie.map(ue=>{let ge=ue.options||[],Ee=String(ue.default||""),Ae=ge.map(Be=>`<span class="fx-radio-btn${Be.value===Ee||Be.label===Ee?" is-active":""}">${u(Be.label)}</span>`).join("");return`<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${u(ue.label||ue.key)}</div>
        <div class="fx-radio-group">${Ae||"<span>\u2014</span>"}</div>
      </div>`}).join(""),re=["dark","light","photo"].map(ue=>{let ge=ue==="light"?"#0F172A":"#ffffff";return`<div class="fx-preview-cell is-${ue}">
        <span class="fx-preview-bg-label">${ue.toUpperCase()}</span>
        <span class="fx-preview-text" style="${Q}color:${ge}">ABC</span>
      </div>`}).join(""),pe=`${xe}<div class="fx-param-body">
      <div>
        <div class="fx-section-head">${f.t("fxSectionParams")}</div>
        <div style="display:flex;flex-direction:column;gap:14px">${ne}</div>
      </div>`;return le&&(pe+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${f.t("fxSectionControls")}</div>
        <div style="display:flex;flex-direction:column;gap:12px">${le}</div>
      </div>`),pe+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${f.t("uiLivePreview")}</div>
        <div class="fx-preview-3">${re}</div>
      </div>
      <div class="fx-warn-box${ce!=="lime"?" is-"+ce:""}">
        <span class="fx-warn-chip${ce!=="lime"?" is-"+ce:""}">${me}</span>
        <span class="fx-warn-text">${u(_e)}</span>
      </div>
    </div>`,pe}async function C(h){l.selected=h.name;let k=document.getElementById("effectsInspector"),j=document.getElementById("effectsInspectorTitle"),q=document.getElementById("effectsInspectorKicker"),K=document.getElementById("effectsInspectorBody");if(k){document.getElementById("effectsInspectorReload")?.removeAttribute("disabled"),document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled"),j&&(j.textContent=h.label||h.name),q&&(q.textContent="LOADING"),K&&(K.className="hud-inspector-body",K.textContent="# "+f.t("fxYamlLoading")),document.querySelectorAll(".hud-effect-card").forEach(Z=>{Z.classList.toggle("is-selected",Z.dataset.effectName===h.name)});try{let Z=await c(`/admin/effects/${encodeURIComponent(h.name)}/content`),te=await Z.json().catch(()=>({}));if(Z.ok){let ie=te.content||"";K&&(K.className="hud-inspector-body has-param-panel",K.innerHTML=p(h,ie)),q&&(q.textContent=d(h.name))}else K&&(K.className="hud-inspector-body",K.textContent="# "+(te.error||f.t("effectLoadContentFailed"))),q&&(q.textContent="ERROR")}catch{K&&(K.className="hud-inspector-body",K.textContent="# "+f.t("effectsNetworkError")),q&&(q.textContent="NETWORK")}}}function I(){let h=document.getElementById("effectsInspectorReload"),k=document.getElementById("effectsInspectorEdit");h?.addEventListener("click",async()=>{if(!l.selected){v(f.t("fxSelectFirst"),!1);return}let j=l.all.find(q=>q.name===l.selected);j&&await C(j)}),k?.addEventListener("click",()=>{if(!l.selected){v(f.t("fxSelectFirst"),!1);return}document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(l.selected)}"]`)?.querySelector('[data-role="edit"]')?.click()})}new MutationObserver(()=>{document.getElementById("effectsInspector")&&!document.getElementById("effectsInspector").dataset.wired&&(document.getElementById("effectsInspector").dataset.wired="1",I())}).observe(document.body,{childList:!0,subtree:!0});function U(h){let k=j=>f.t(j);return`
      <div id="sec-effects" class="admin-ui-group admin-master-toggle admin-master-toggle--slim lg:col-span-2">
        <div class="admin-ui-group-row is-tall admin-master-toggle__row">
          <span class="lbl">${k("effectsSetting")}
            <span class="sub admin-master-toggle__state" data-on="${h}">${k(h?"effectsEnabledMsg":"effectsDisabledMsg")}</span>
          </span>
          <span class="admin-master-toggle__spacer"></span>
          <div class="relative inline-block w-12 align-middle select-none transition duration-200 ease-in flex-shrink-0">
            <input type="checkbox" name="Effects" id="toggle-Effects" role="switch" aria-checked="${h}" aria-label="${k("effectsSetting")}" class="toggle-checkbox absolute block w-7 h-7 rounded-full bg-white border-4 appearance-none cursor-pointer" ${h?"checked":""} />
            <label for="toggle-Effects" class="toggle-label block overflow-hidden h-7 rounded-full cursor-pointer" style="background:var(--color-bg-elevated)"></label>
          </div>
        </div>
      </div>`}function V(){let h=k=>f.t(k);return`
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
                <li>\xB7 ${h("fxStackSameType")}</li>
                <li>\xB7 ${h("fxStackCrossType")}</li>
                <li>\xB7 ${h("fxStackViewerPick")}</li>
                <li>\xB7 ${h("fxStackPriority")}</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>`}function oe(h,k){h.checked=k,h.setAttribute("aria-checked",String(k));let j=document.querySelector("#sec-effects .admin-master-toggle__state");j&&(j.dataset.on=String(k),j.textContent=f.t(k?"effectsEnabledMsg":"effectsDisabledMsg"))}document.addEventListener("admin-undo-applied",async({detail:h})=>{let k=document.getElementById("toggle-Effects");if(!(!k||!h||h.area!=="style"))try{let j=await(await fetch("/get_settings",{credentials:"same-origin"})).json();Array.isArray(j.Effects)&&oe(k,j.Effects[0]!==!1)}catch{}});function W(h){let k=document.getElementById("toggle-Effects");k&&k.addEventListener("change",async()=>{let j=k.checked,q=f.t("settingsUpdated");try{let K=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:"Effects",enabled:j})}),Z=await K.json().catch(()=>({}));if(!K.ok){oe(k,!j),window.showToast(Z.error||f.t("updateFailed"),!1);return}h&&(Array.isArray(h.Effects)||(h.Effects=[!1,"","",""]),h.Effects[0]=j),oe(k,j),window.showToast(q,!0)}catch(K){console.error("Effects toggle failed:",K),oe(k,!j),window.showToast(f.t("updateFailed"),!1)}})}function R(h,k){if(!h)return;let j=k&&k.Effects?k.Effects[0]!==!1:!0;h.insertAdjacentHTML("beforeend",U(j)),h.insertAdjacentHTML("beforeend",V()),W(k)}window.AdminEffects={init:w,renderPage:R}})()});var gt=be(()=>{(function(){"use strict";var c={};window.DanmuEvents={on:function(v,f){c[v]||(c[v]=[]),c[v].push(f)},off:function(v,f){c[v]=(c[v]||[]).filter(function(T){return T!==f})},emit:function(v,f){(c[v]||[]).forEach(function(T){T(f)})}}})()});var bt=be(()=>{(function(){"use strict";let c="sec-events",v="/admin/audit?limit=200",T=window.AdminUtils&&window.AdminUtils.escapeHtml||function(S){return String(S).replace(/[&<>"']/g,function(g){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[g]})},M={events:[],filterSev:"all",filterCat:"all",timer:0};function x(S){let g=(S.source||S.kind||"").toLowerCase(),m=(S.action||"").toLowerCase();return g.includes("plugin")||m.includes("plugin")?"plugin":g.includes("webhook")||m.includes("webhook")?"webhook":g.includes("rate")||m.includes("rate")||m.includes("limit")?"rate":g.includes("filter")||m.includes("filter")?"filter":g.includes("overlay")||m.includes("overlay")||g==="broadcast"?"overlay":g.includes("backup")||m.includes("backup")?"backup":g.includes("msg")||g==="messaging"?"msg":g.includes("ws")||g==="websocket"?"ws":"system"}let B=/(fail|error|revoke|ban|kill|denied|reject|oom)/i,$=/(warn|timeout|degraded|retry|slow|throttle|standby)/i;function N(S){let g=(S.action||S.kind||"").toLowerCase();return S.severity?S.severity:B.test(g)?"error":$.test(g)?"warn":"info"}function D(S){let g=S.source||"system",m=S.action||S.kind||"";return m?`${g.toUpperCase()}_${m.toUpperCase()}`:g.toUpperCase()}function _(S){if(!S)return"\u2014";let g=new Date(S*1e3),m=w=>String(w).padStart(2,"0");return`${m(g.getHours())}:${m(g.getMinutes())}:${m(g.getSeconds())}`}function y(S){if(S.message)return S.message;let g=S.meta||{},m=[];if(g.from&&g.to)m.push(`${g.from} \u2192 ${g.to}`);else if(g.text_preview)m.push(`"${g.text_preview.slice(0,60)}"`);else if(Object.keys(g).length){let w=Object.keys(g).slice(0,3);for(let d of w)m.push(`${d}=${JSON.stringify(g[d]).slice(0,30)}`)}return m.length?m.join(" \xB7 "):`${S.source||"system"}.${S.action||S.kind||"?"}`}function b(){return`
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
          <div class="admin-ui-chip-group admin-ev-v4__cat-chips" role="tablist" aria-label="Category filter">
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip is-active" data-ev-cat="all">${ServerI18n.t("evChipAll")}</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="ws">ws</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="msg">msg</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="plugin">plugin</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="webhook">webhook</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="rate">rate</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="system">system</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="filter">filter</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="overlay">desktop</button>
            <button type="button" class="admin-ui-chip admin-ev-v4__cat-chip" data-ev-cat="backup">backup</button>
          </div>
          <span class="admin-ui-spacer admin-ev-v4__spacer"></span>
          <span class="admin-ui-dot is-success admin-ev-v4__live-dot"></span>
          <span class="admin-ui-summary admin-ev-v4__live-label">${ServerI18n.t("uiLive")}</span>
          <span class="admin-ui-summary admin-ev-v4__count" data-ev-total>0</span>
          <button type="button" class="admin-ui-action admin-ev-v4__refresh" data-ev-action="refresh">${ServerI18n.t("evRefreshBtn")}</button>
          <button type="button" class="admin-ui-action admin-ev-v4__refresh" data-ev-action="export">${ServerI18n.t("evExportBtn")}</button>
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
      </div>`}function P(){let S=document.querySelector("[data-ev-rows]");if(!S)return;let g=M.events,m=g.filter(l=>!(M.filterSev!=="all"&&N(l)!==M.filterSev||M.filterCat!=="all"&&x(l)!==M.filterCat));m.length===0?(S.innerHTML="",window.AdminEmpty?S.appendChild(window.AdminEmpty.render("events")):S.innerHTML='<div class="admin-ev-v4__empty">'+ServerI18n.t("evNoEvents")+"</div>"):S.innerHTML=m.map(l=>{let i=N(l);return`
          <div class="admin-ev-v4__row" data-sev="${i}">
            <span class="admin-ev-v4__cell admin-ev-v4__time">${T(_(l.ts))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__sev">
              <span class="admin-ev-v4__sev-dot" data-sev="${i}"></span>
            </span>
            <span class="admin-ev-v4__cell admin-ev-v4__type" data-sev="${i}">${T(D(l))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__actor">${T(l.actor||"system")}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__msg">${T(y(l))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__link"></span>
          </div>`}).join("");let w={all:g.length,info:0,warn:0,error:0};for(let l of g)w[N(l)]+=1;Object.keys(w).forEach(l=>{let i=document.querySelector(`[data-ev-cnt="${l}"]`);i&&(i.textContent=String(w[l]))});let d=document.querySelector("[data-ev-total]");d&&(d.textContent=`${m.length} / ${g.length}`)}async function E(){try{let S=await fetch(v,{credentials:"same-origin"});if(!S.ok)return;let g=await S.json();M.events=Array.isArray(g.events)?g.events:[],P()}catch{}}function A(){let S=document.getElementById(c);S&&S.addEventListener("click",g=>{let m=g.target.closest("[data-ev-sev]");if(m){S.querySelectorAll("[data-ev-sev]").forEach(l=>l.classList.toggle("is-active",l===m)),M.filterSev=m.dataset.evSev,P();return}let w=g.target.closest("[data-ev-cat]");if(w){S.querySelectorAll("[data-ev-cat]").forEach(l=>l.classList.toggle("is-active",l===w)),M.filterCat=w.dataset.evCat,P();return}let d=g.target.closest("[data-ev-action]");if(d){if(d.dataset.evAction==="refresh")E();else if(d.dataset.evAction==="export"){let l=new Blob([JSON.stringify(M.events,null,2)],{type:"application/json"}),i=URL.createObjectURL(l),s=document.createElement("a");s.href=i,s.download=`events-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"")}.json`,document.body.appendChild(s),s.click(),s.remove(),URL.revokeObjectURL(i),window.showToast?.(ServerI18n.t("evToastDownloaded"),!0)}}})}function L(){let S=document.querySelector(".admin-dash-grid"),g=document.getElementById(c);if(!g)return;let w=(S?.dataset.activeLeaf||(location.hash||"").replace("#/","")||"")==="events";g.style.display=w?"":"none",w?(E(),M.timer||(M.timer=setInterval(E,15e3))):M.timer&&(clearInterval(M.timer),M.timer=0)}function O(){let S=document.getElementById("settings-grid");!S||document.getElementById(c)||(S.insertAdjacentHTML("beforeend",b()),A(),L())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&O(),L()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",L),document.addEventListener("admin-panel-rendered",()=>{O(),L()}),O()})})()});var yt=be(()=>{(function(){"use strict";let c="sec-modqueue",v="/admin/modqueue/list",M=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},x=new Set,B={pending:[],approved:[],rejected:[],stats:{throughput:0,avg_review_sec:0,auto_reject_pct:0},timer:0,countdownTimer:0,lastUpdated:null,readFailed:!1,autoRejectSec:30},$={high:"var(--color-danger, #ff4d4f)",medium:"var(--color-warning, #fbbf24)",low:"var(--color-text-muted, #94a3b8)"},N={high:"modqueueSevHigh",medium:"modqueueSevMedium",low:"modqueueSevLow"};function D(i){let s=0,n=String(i||"");for(let o=0;o<n.length;o++)s=s*31+n.charCodeAt(o)&65535;return s%360}function _(i){let s=i.created_at_ms??i.created_at*1e3;if(!Number.isFinite(s))return null;let n=(Date.now()-s)/1e3,o=Math.max(0,B.autoRejectSec-n);return Math.ceil(o)}function y(i,s){let n=(i.severity||"low").toLowerCase(),o=$[n]||$.low,u=D(i.fp),r=String(i.fp||"\u2014").slice(0,8),e=i.nick||i.nickname||ServerI18n.t("audienceAnonymous"),t=(e||"?").slice(0,2).toUpperCase(),a=s==="pending"?_(i):null,p=s==="pending"?`
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${M(i.id||"")}">${M(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${M(i.id||"")}">${M(ServerI18n.t("modqueueRejectBtn"))}</button>

      </div>`:"",C=s==="approved"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${M(ServerI18n.t("modqueueStampApproved"))} \xB7 ${M(i.resolved_by||"admin")} \xB7 ${M(i.resolved_ago||"")}
        </div>`:s==="rejected"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${i.auto_rejected?`${M(ServerI18n.t("modqueueStampAutoRejected"))} \xB7 ${M(ServerI18n.t("modqueueAutoRejectTimeout",{n:B.autoRejectSec}))}`:`${M(ServerI18n.t("modqueueStampRejected"))} \xB7 ${M(i.resolved_by||"admin")} \xB7 ${M(i.resolved_ago||"")}`}
        </div>`:"",I=s==="pending"&&a!=null?`
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span><span data-mq-seconds>${a}s</span>
      </span>`:"";return`
      <div class="admin-mq-card" data-mq-id="${M(i.id||"")}" data-mq-sev="${M(n)}" style="--mq-sev:${o}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${u})">${M(t)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${M(e)}</div>
            ${i.fp?`<div class="admin-mq-card__fp">fp:${M(r)}</div>`:""}
          </div>
          <div class="admin-mq-card__time">${M(i.time||"")}</div>
        </div>
        <div class="admin-mq-card__body">${M(i.content||i.text||"")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${o}">${M(ServerI18n.t(N[n]||N.low))}</span>
          <span class="admin-mq-card__rule">${M(ServerI18n.t("modqueueRuleLabel"))}: ${M(i.rule||i.matched_rule||"?")}</span>
          ${I}
        </div>
        ${p}
        ${C}
      </div>`}function b(i,s,n){if(!i)return;let o=JSON.stringify([document.documentElement.lang,B.autoRejectSec,s]);i._snapshot!==o&&(i._snapshot=o,i.innerHTML=s.map(u=>y(u,n)).join(""))}function P(){let i=document.querySelector("[data-mq-col-pending]");i&&B.pending.forEach((s,n)=>{let o=i.children[n]?.querySelector("[data-mq-seconds]");if(o){let u=_(s)+"s";o.textContent!==u&&(o.textContent=u)}})}function E(){let i=document.getElementById(c);if(!i)return;i.querySelectorAll("[data-mq-bulk]").forEach(n=>{n.disabled=!0}),i.querySelector(".admin-mq__body").hidden=!0;let s=i.querySelector("[data-mq-empty]");s&&window.AdminEmpty&&(s.hidden||!s.childElementCount)&&(s.hidden=!1,s.innerHTML="",s.appendChild(window.AdminEmpty.renderCustom({icon:"\u2713",title:ServerI18n.t("modqueueEmptyTitle"),desc:ServerI18n.t("modqueueEmptyDesc"),accent:"var(--color-ink-success)",actionLabel:ServerI18n.t("modqueueEmptyAction"),action:function(){location.hash="#/live"},extra:'<a href="#/history/audit" style="color: var(--color-ink-accent); text-decoration:underline">'+ServerI18n.t("modqueueEmptyAuditLink")+"</a>"})))}function A(){let i=document.getElementById(c);if(!i)return;let s=B.pending.length+B.approved.length+B.rejected.length,n=i.querySelector("[data-mq-status]"),o=B.readFailed?B.lastUpdated?ServerI18n.t("mqReadStale",{time:B.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.())}):ServerI18n.t("mqReadFailed"):ServerI18n.t(B.lastUpdated?"mqQueueHealthy":"loading");if(n.textContent!==o&&(n.textContent=o),n.classList.toggle("is-stale",B.readFailed),s===0&&(B.readFailed||!B.lastUpdated)){B.lastUpdated||i.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(t=>{t.textContent!=="\u2014"&&(t.textContent="\u2014")}),i.querySelector("[data-mq-empty]").hidden=!0,i.querySelector(".admin-mq__body").hidden=!0,i.querySelectorAll("[data-mq-bulk]").forEach(t=>{t.disabled=!0});return}i.querySelector(".admin-mq__body").hidden=!1;let u=i.querySelector("[data-mq-empty]");u&&s&&(u.hidden=!0),b(i.querySelector("[data-mq-col-pending]"),B.pending,"pending"),b(i.querySelector("[data-mq-col-approved]"),B.approved,"approved"),b(i.querySelector("[data-mq-col-rejected]"),B.rejected,"rejected");let r=(t,a)=>{i.querySelectorAll(t).forEach(p=>{p.textContent=String(a)})};r("[data-mq-cnt-pending]",B.pending.length),r("[data-mq-cnt-approved]",B.approved.length),r("[data-mq-cnt-rejected]",B.rejected.length);let e=B.readFailed||B.pending.length===0;r("[data-mq-autoreject]",B.autoRejectSec+"s"),i.querySelectorAll("[data-mq-action]").forEach(t=>{t.disabled=B.readFailed||x.has(t.dataset.mqId)}),i.querySelectorAll("[data-mq-bulk]").forEach(t=>{t.disabled=e}),r("[data-mq-throughput]",B.stats.throughput.toFixed?B.stats.throughput.toFixed(1):B.stats.throughput),r("[data-mq-avg-review]",B.stats.avg_review_sec.toFixed?B.stats.avg_review_sec.toFixed(1):B.stats.avg_review_sec),r("[data-mq-auto-rate]",Math.round(B.stats.auto_reject_pct||0)+"%"),s===0&&E()}let L=0,O=0;async function S(){let i=++L;try{let s=await fetch(v,{credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status);let n=await s.json();if(![n.pending,n.approved,n.rejected].every(Array.isArray))throw new Error("Invalid queue");if(i<O)return;B.version=n.control_version,B.pending=n.pending,B.approved=n.approved,B.rejected=n.rejected,B.lastUpdated=new Date,B.readFailed=!1,Object.assign(B.stats,n.stats),typeof n.auto_reject_sec=="number"&&(B.autoRejectSec=n.auto_reject_sec)}catch{if(i<O)return;B.readFailed=!0}O=i,!B.readFailed&&B.timer&&window.AdminLiveFeed?.updatePending?.(B.pending.length),A()}async function g(i,s,n){if(window.csrfFetch)try{let o=await window.csrfFetch("/admin/modqueue/"+s,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:i,...n||{}})});if(o.ok){let u=(n?.action||s)==="approve",r=s==="bulk"?ServerI18n.t(u?"mqBulkApproved":"mqBulkRejected",{n:(await o.json()).applied}):ServerI18n.t(u?"modqueueToastApproved":"modqueueToastRejected");return window.showToast?.(r,!0),S()}else{if(o.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),S();let u=await o.json().catch(()=>({}));window.showToast&&window.showToast(ServerI18n.t("modqueueToastActionFailed",{msg:u.error||""}),!1)}}catch{window.showToast&&window.showToast(ServerI18n.t("modqueueToastNetworkError"),!1)}}function m(){return`
      <div id="${c}" class="admin-mq hud-page-stack lg:col-span-2" data-tpl="B" style="display:none">
        <!-- Toolbar: stats chips + bulk + auto-reject config -->
        <div class="admin-mq__toolbar">
          <span class="admin-mq__chip admin-mq__chip--pending">
            <span class="admin-mq__dot admin-mq__dot--amber"></span>
            ${M(ServerI18n.t("mqStatePending"))} \xB7 <span data-mq-cnt-pending>0</span>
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
          <span>${ServerI18n.t("mqStatThroughput")} \xB7 <span data-mq-throughput>0</span> decisions/min</span>
          <span>${ServerI18n.t("mqStatAvgReview")} \xB7 <span data-mq-avg-review>0</span>s</span>
          <span>${ServerI18n.t("mqStatAutoRejectRate")} \xB7 <span data-mq-auto-rate>0%</span></span>
          <span class="admin-mq__spacer"></span>
          <span class="admin-mq__health" role="status" data-mq-status></span>
        </div>
      </div>`}function w(){let i=document.getElementById(c);i&&i.addEventListener("click",async s=>{let n=s.target.closest("[data-mq-action]");if(n){let u=n.dataset.mqId,r=n.dataset.mqAction;if(B.readFailed||x.has(u))return;x.add(u),n.parentNode.querySelectorAll("button").forEach(e=>{e.disabled=!0});try{await g(u,r)}finally{x.delete(u),i.querySelectorAll("[data-mq-action]").forEach(e=>{e.dataset.mqId===u&&(e.disabled=B.readFailed)})}return}let o=s.target.closest("[data-mq-bulk]");if(o){let u=B.version??null,r=o.dataset.mqBulk,e=r==="approve-low";if(!await window.HudConfirm?.open({icon:e?"\u2713":"\u2298",title:e?ServerI18n.t("modqueueBulkApproveTitle"):ServerI18n.t("modqueueBulkRejectTitle"),subtitle:ServerI18n.t("cfmSubBulkModeration"),severity:e?"warn":"danger",body:e?ServerI18n.t("modqueueBulkApproveBody"):ServerI18n.t("modqueueBulkRejectBody"),confirmLabel:e?ServerI18n.t("modqueueBulkApproveConfirm"):ServerI18n.t("modqueueBulkRejectConfirm")})||B.readFailed)return;let a=r.startsWith("approve")?"approve":"reject",p=r.endsWith("low")?"low":"high";g(null,"bulk",{action:a,severity:p,expected_version:u})}})}function d(){let i=document.querySelector(".admin-dash-grid"),s=document.getElementById(c);if(!s)return;let n=(location.hash||"").replace("#/","").split("/"),o=i?.dataset.activeRoute||n[0]||"",u=i?.dataset.activeLeaf||n[1]||"",r=o==="modqueue"||o==="moderation"&&(u==="queue"||u===""||u==="moderation");s.style.display=r?"":"none",r&&!document.hidden?(B.timer||(S(),B.timer=setInterval(S,4e3)),B.countdownTimer||(B.countdownTimer=setInterval(P,1e3))):(B.timer&&(clearInterval(B.timer),B.timer=0),B.countdownTimer&&(clearInterval(B.countdownTimer),B.countdownTimer=0))}function l(){let i=document.getElementById("moderation-grid")||document.getElementById("settings-grid");!i||document.getElementById(c)||(i.insertAdjacentHTML("beforeend",m()),w(),A(),d())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){(document.getElementById("moderation-grid")||document.getElementById("settings-grid"))&&!document.getElementById(c)&&l(),d()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",d),document.addEventListener("visibilitychange",d),document.addEventListener("admin-panel-rendered",()=>{l(),d()}),l()})})()});var wt=be(()=>{(function(){"use strict";let c="sec-modbans-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(A){return String(A).replace(/[&<>"']/g,function(L){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[L]})},f=[{label:"1h",val:3600},{label:"6h",val:21600},{label:"24h",val:86400,defaultPick:!0},{label:"7d",val:604800},{labelKey:"modbansPermanent",val:0,permanent:!0}],T={fingerprint:"\u25C9",ip:"\u2299",nick:"@"},M={fingerprint:"FP",ip:"IP",nick:"NICK"};async function x(){try{let A=await fetch("/admin/mod/bans/list",{credentials:"same-origin"});if(!A.ok)return;let L=await A.json();N(Array.isArray(L.bans)?L.bans:[])}catch{}}function B(A){if(!A||A<=0)return"\u2014";let L=Math.floor(A/86400),O=Math.floor(A%86400/3600),S=Math.floor(A%3600/60);return L>0?`${L}d ${O}h`:O>0?`${O}h ${S}m`:`${S}m`}function $(A){let L=A.target_kind;return L==="fingerprint"?`fp:${(A.target||"").slice(0,8)}`:L==="nick"?`@${A.target}`:A.target||"\u2014"}function N(A){let L=document.querySelector("[data-modbans-list]");if(!L)return;let O=document.querySelector("[data-modbans-count]");if(O&&(O.textContent=String(A.length)),A.length===0){L.innerHTML="";let S=window.AdminEmpty.render("blacklist");S.dataset.emptyKind="modbans",L.appendChild(S);return}L.innerHTML=A.map(function(S){let g=S.status==="expired",m=S.status==="permanent",w="admin-modbans-chip is-"+S.status,d=m?ServerI18n.t("modbansPermanent"):g?ServerI18n.t("modbansExpiredAuto"):ServerI18n.t("modbansRemaining",{time:B(S.remaining_s)}),l=encodeURIComponent(S.target_kind)+"|"+encodeURIComponent(S.target);return`
        <div class="admin-modbans-row ${g?"is-expired":""}">
          <span class="admin-modbans-target">${v($(S))}</span>
          <span class="admin-modbans-kind">${v(M[S.target_kind]||S.target_kind)}</span>
          <span class="admin-modbans-reason">${v(S.reason||"\u2014")}</span>
          <span class="${w}">
            ${S.status==="active"?'<span class="admin-modbans-chip-pulse"></span>':""}
            ${v(d)}
          </span>
          <button type="button" class="admin-modbans-unban" data-modbans-unban="${l}"
            ${g?"disabled":""}
            title="${g?ServerI18n.t("modbansAutoUnbanned"):ServerI18n.t("modbansUnbanTitle")}">
            ${g?"\u2014":ServerI18n.t("modbansUnban")}
          </button>
        </div>`}).join("")}function D(A){let L=A||{},O=L.kind||"ban",S=window.HudConfirm,g=!L.target,m=L.target_kind||"fingerprint",w=L.target||"";return new Promise(function(d){if(!S){d(!1);return}let l=86400,i=!1,s=12,n="hour",o=document.createElement("div");o.className="admin-modbans-modal-body",o.innerHTML=`
        <div class="admin-modbans-modal-target">
          <span class="admin-modbans-modal-target-icon" data-modbans-target-icon>${v(T[m]||"?")}</span>
          <div>
            <div class="admin-ui-monolabel" data-modbans-target-label>${v(M[m]||"?")} ${v((O||"ban").toUpperCase())}</div>
            <div class="admin-modbans-modal-target-val" data-modbans-target-val>${v(w?$({target_kind:m,target:w}):"\u2014")}</div>
          </div>
        </div>
        ${g?`
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansTargetLabel")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-kinds>
            ${["fingerprint","ip","nick"].map(function(q){return`<button type="button" class="admin-modbans-modal-preset${q===m?" is-active":""}"
                data-modbans-target-kind="${q}">${v(T[q])} ${v(M[q])}</button>`}).join("")}
          </div>
          <input type="text" class="admin-modbans-modal-target-input" data-modbans-target
            placeholder="${ServerI18n.t("modbansTargetPlaceholder")}" maxlength="120" autocomplete="off" />
        </div>`:""}
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("mlBanDuration")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-presets>
            ${f.map(function(q){return`<button type="button" class="${"admin-modbans-modal-preset"+(q.defaultPick?" is-active":"")+(q.permanent?" is-permanent":"")}" data-modbans-duration="${q.val}">${q.labelKey?ServerI18n.t(q.labelKey):q.label}</button>`}).join("")}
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
        <div class="admin-modbans-modal-hint">${ServerI18n.t("modbansHint")}</div>`;let u=o.querySelector("[data-modbans-custom-row]"),r=o.querySelector("[data-modbans-custom-input]"),e=o.querySelector("[data-modbans-custom-seconds]"),t=o.querySelector("[data-modbans-when]"),a=o.querySelector("[data-modbans-custom]"),p=o.querySelector("[data-modbans-target]"),C=o.querySelector("[data-modbans-target-icon]"),I=o.querySelector("[data-modbans-target-label]"),F=o.querySelector("[data-modbans-target-val]"),U=function(){C.textContent=T[m]||"?",I.textContent=`${M[m]||"?"} ${(O||"ban").toUpperCase()}`,F.textContent=w?$({target_kind:m,target:w}):"\u2014"},V=function(){return Math.max(1,parseInt(r.value,10)||1)*(n==="day"?86400:3600)},oe=function(){if(l===0){t.textContent=ServerI18n.t("modbansWhenPermanent"),t.classList.remove("is-custom");return}let q=new Date(Date.now()+l*1e3),K=te=>String(te).padStart(2,"0"),Z=`${q.getFullYear()}-${K(q.getMonth()+1)}-${K(q.getDate())} ${K(q.getHours())}:${K(q.getMinutes())}`;i?(t.textContent=ServerI18n.t("modbansWhenCustom",{n:s,unit:ServerI18n.t(n==="day"?"modbansDay":"modbansHour"),stamp:Z}),t.classList.add("is-custom")):(t.textContent=ServerI18n.t("modbansWhenPreset",{dur:B(l),stamp:Z}),t.classList.remove("is-custom"))},W=function(){let q=V();e.textContent=`= ${q.toLocaleString()}s`,i&&(s=Math.max(1,parseInt(r.value,10)||1),l=q,oe())},R=o.querySelector("[data-modbans-presets]"),h=function(){i=!0,u.hidden=!1,R.querySelectorAll(".admin-modbans-modal-preset").forEach(function(q){q.classList.toggle("is-active",q===a)}),W()},k=function(q){i=!1,u.hidden=!0,R.querySelectorAll(".admin-modbans-modal-preset").forEach(function(K){K.classList.toggle("is-active",K===q)})};U(),oe(),W(),o.addEventListener("click",function(q){let K=q.target.closest("[data-modbans-target-kind]");if(K){m=K.dataset.modbansTargetKind,K.parentElement.querySelectorAll("[data-modbans-target-kind]").forEach(function(ie){ie.classList.toggle("is-active",ie===K)}),U();return}if(q.target.closest("[data-modbans-custom]")){h();return}let Z=q.target.closest("[data-modbans-custom-unit]");if(Z){n=Z.dataset.modbansCustomUnit||"hour",o.querySelectorAll("[data-modbans-custom-unit]").forEach(function(ie){ie.classList.toggle("is-active",ie===Z)}),W();return}let te=q.target.closest("[data-modbans-duration]");te&&(l=parseInt(te.dataset.modbansDuration,10)||0,k(te),oe())}),r.addEventListener("input",W),p&&p.addEventListener("input",function(){w=p.value.trim(),U()});let j=o.querySelector("[data-modbans-reason]");S.open({icon:"\u2298",title:ServerI18n.t("modbansModalTitle"),subtitle:ServerI18n.t("cfmSubBanTimed"),severity:"danger",confirmLabel:ServerI18n.t("modbansConfirmBan"),cancelLabel:ServerI18n.t("cancel"),body:o,width:480}).then(function(q){if(!q){d(!1);return}if(!w){window.showToast&&window.showToast(ServerI18n.t("modbansToastNeedTarget"),!1),d(!1);return}l===0?S.open({icon:"\u26A0",title:ServerI18n.t("modbansConfirmPermTitle"),subtitle:ServerI18n.t("cfmSubBanPermanent"),severity:"warn",confirmLabel:ServerI18n.t("modbansConfirmPermLabel"),cancelLabel:ServerI18n.t("modbansBack"),body:ServerI18n.t("modbansConfirmPermBody",{target:`<b>${v($({target_kind:m,target:w}))}</b>`})}).then(function(K){if(!K){d(!1);return}_(m,w,l,j.value.trim(),O).then(d)}):_(m,w,l,j.value.trim(),O).then(d)})})}async function _(A,L,O,S,g){try{let m=await(window.csrfFetch||fetch)("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:A,target:L,duration_s:O,reason:S||"",kind:g||"ban"})});if(!m.ok)throw new Error(`HTTP ${m.status}`);return window.showToast&&window.showToast(O===0?ServerI18n.t("modbansToastPermBanned"):ServerI18n.t("modbansToastBanned",{dur:B(O)}),!0),x(),!0}catch(m){return window.showToast&&window.showToast(ServerI18n.t("modbansToastBanFailed",{msg:m.message||ServerI18n.t("modbansUnknownError")}),!1),!1}}async function y(A){let L=(A||"").split("|");if(L.length!==2)return;let O=decodeURIComponent(L[0]),S=decodeURIComponent(L[1]);try{let g=await(window.csrfFetch||fetch)("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:O,target:S})});if(!g.ok)throw new Error(`HTTP ${g.status}`);window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanned"),!0),x()}catch(g){window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanFailed",{msg:g.message||ServerI18n.t("modbansUnknownError")}),!1)}}function b(){return`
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
      </div>`}function P(){let A=document.getElementById(c);if(!A||A.dataset.modbansBound==="1")return;A.dataset.modbansBound="1",A.addEventListener("click",function(O){if(O.target.closest("[data-modbans-add]")){D({kind:"ban"});return}let S=O.target.closest("[data-modbans-unban]");S&&!S.disabled&&y(S.dataset.modbansUnban)});let L=A.querySelector("[data-modbans-list]");L&&window.AdminSkeletons&&!L.children.length&&L.appendChild(window.AdminSkeletons.listRows({rows:4}))}function E(){let A=document.getElementById("settings-grid");!A||document.getElementById(c)||(A.insertAdjacentHTML("beforeend",b()),P())}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",E),E(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:x}))}),window.ModBans={openPicker:D,refreshList:x,formatTarget:$,formatRemaining:B}})()});var St=be(()=>{(function(){"use strict";let c="admin-mobile-nav-root",v=[{id:"live",route:"live",icon:"\u25B6",label:"Live"},{id:"moderation",route:"moderation",icon:"\u2298",labelKey:"adminRouteTitle_moderation",badgeKey:"pending"},{id:"polls",route:"polls",icon:"\u22B7",labelKey:"adminRouteTitle_polls"},{id:"assets",route:"assets",icon:"\u229E",labelKey:"mnavTabAssets"},{id:"more",route:null,icon:"\u22EF",labelKey:"mnavMore"}],f=[{route:"overlay",icon:"\u25A3",labelKey:"adminRouteTitle_overlay",descKey:"mnavDescOverlay"},{route:"viewer",icon:"\u25D0",labelKey:"adminRouteTitle_viewer",descKey:"mnavDescViewer"},{route:"effects",icon:"\u2726",labelKey:"mnavEffects",descKey:"mnavDescEffects"},{route:"widgets",icon:"\u25A5",labelKey:"adminNavWidgets"},{route:"history",icon:"\u25F7",labelKey:"adminRouteTitle_history",descKey:"mnavDescHistory"},{route:"system",icon:"\u25EB",labelKey:"adminNavSystem",descKey:"mnavDescSystem"}],T=!1;function M(){return`
      <nav id="${c}" class="admin-mobile-nav" data-overflow="closed" aria-label="Mobile navigation">
        <div class="admin-mobile-nav__backdrop" data-mn-backdrop hidden></div>
        <div class="admin-mobile-nav__overflow" data-mn-overflow id="admin-mobile-more-menu" hidden>
          ${f.map(y=>`
            <button type="button" class="admin-mobile-nav__o-row" data-mn-route="${y.route}">
              <span class="admin-mobile-nav__o-icon">${y.icon}</span>
              <span class="admin-mobile-nav__o-txt">
                <span class="admin-mobile-nav__o-label" data-i18n="${y.labelKey}">${ServerI18n.t(y.labelKey)}</span>
                <span class="admin-mobile-nav__o-desc" ${y.descKey?`data-i18n="${y.descKey}"`:""}>${y.descKey?ServerI18n.t(y.descKey):""}</span>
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
          ${v.map(y=>`
            <button type="button" class="admin-mobile-nav__tab" data-mn-tab="${y.id}" data-mn-route="${y.route||""}" ${y.id==="more"?'aria-expanded="false" aria-controls="admin-mobile-more-menu"':'aria-current="false"'}>
              <span class="admin-mobile-nav__icon">${y.icon}</span>
              <span class="admin-mobile-nav__label" ${y.labelKey?`data-i18n="${y.labelKey}"`:""}>${y.labelKey?ServerI18n.t(y.labelKey):y.label}</span>
              ${y.badgeKey?`<span class="admin-mobile-nav__badge" data-mn-badge="${y.badgeKey}" hidden>0</span>`:""}
              <span class="admin-mobile-nav__active-line"></span>
            </button>`).join("")}
        </div>
      </nav>`}function x(){let y=(location.hash||"").replace(/^#\//,"").split(/[/?]/)[0]||"";return v.some(b=>b.id===y)?y:f.some(b=>b.route===y)?"more":""}function B(){let y=document.getElementById(c);if(!y)return;let b=x();y.querySelectorAll("[data-mn-tab]").forEach(P=>{P.classList.toggle("is-active",P.dataset.mnTab===b),P.dataset.mnTab!=="more"&&P.setAttribute("aria-current",P.dataset.mnTab===b?"page":"false")})}function $(y){let b=document.getElementById(c);if(!b)return;T=y,b.dataset.overflow=y?"open":"closed",b.querySelector("[data-mn-overflow]").hidden=!y,b.querySelector("[data-mn-backdrop]").hidden=!y;let P=b.querySelector("[data-mn-tab='more']");P?.classList.toggle("is-active",y),P?.setAttribute("aria-expanded",y?"true":"false")}function N(y){if(y.target.closest("[data-mn-backdrop]")){$(!1);return}if(y.target.closest("[data-mn-logout]")){$(!1);let E=document.getElementById("logoutButton");E&&E.click();return}let b=y.target.closest("[data-mn-tab]");if(b){if(b.dataset.mnTab==="more"){$(!T);return}if($(!1),b.dataset.mnRoute){let A=b.querySelector('[data-mn-badge="pending"]:not([hidden])');location.hash="#/"+(A?"moderation/queue":b.dataset.mnRoute)}return}let P=y.target.closest("[data-mn-route]");P&&P.classList.contains("admin-mobile-nav__o-row")&&($(!1),location.hash="#/"+P.dataset.mnRoute)}function D(){let y=0;function b(){let P=document.activeElement,E=P&&!P.readOnly&&(P.isContentEditable||P.tagName==="TEXTAREA"||P.tagName==="INPUT"&&/^(text|search|tel|email|url|password|number)$/.test(P.type));document.body.classList.toggle("admin-mobile-nav--hidden",!!E)}document.addEventListener("focusin",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(b)}),document.addEventListener("focusout",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(()=>setTimeout(b,50))})}function _(){document.getElementById(c)||window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&(document.body.insertAdjacentHTML("beforeend",M()),document.addEventListener("click",N),window.addEventListener("hashchange",()=>{$(!1),B()}),B(),D())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",_):_()})()});var kt=be(()=>{(function(){"use strict";var c="admin-session-expired-root",v=!1,f=null;function T(N,D){try{var _=window.ServerI18n&&ServerI18n.t(N);return _&&_!==N?_:D}catch{return D}}function M(){var N=document.getElementById(c);if(N&&N.remove(),document.body.classList.remove("is-session-expired"),v=!1,f&&f.focus)try{f.focus()}catch{}f=null}function x(N){if(N.key==="Tab"){var D=document.getElementById(c);if(D){var _=D.querySelectorAll("input, button");if(_.length){var y=_[0],b=_[_.length-1];N.shiftKey&&document.activeElement===y?(N.preventDefault(),b.focus()):!N.shiftKey&&document.activeElement===b&&(N.preventDefault(),y.focus())}}}}function B(){if(!(v||document.getElementById(c))){v=!0,f=document.activeElement,document.body.classList.add("is-session-expired");var N=document.createElement("div");N.id=c,N.className="admin-sx",N.setAttribute("role","alertdialog"),N.setAttribute("aria-modal","true"),N.setAttribute("aria-labelledby","admin-sx-title"),N.setAttribute("aria-describedby","admin-sx-body"),N.innerHTML='<div class="admin-sx__backdrop"></div><div class="admin-sx__panel"><h2 class="admin-sx__title" id="admin-sx-title" data-i18n="sxTitle">'+T("sxTitle","\u767B\u5165\u5DF2\u904E\u671F")+'</h2><p class="admin-sx__body" id="admin-sx-body" data-i18n="sxBody">'+T("sxBody","\u8ACB\u91CD\u65B0\u767B\u5165\u3002\u5927\u87A2\u5E55\u8207\u89C0\u773E\u4E0D\u53D7\u5F71\u97FF\uFF0C\u91CD\u65B0\u8F38\u5165\u5BC6\u78BC\u5373\u53EF\u56DE\u5230\u525B\u624D\u7684\u9801\u9762\u3002")+'</p><form class="admin-sx__form" data-sx-form><label class="admin-sx__label" for="admin-sx-password" data-i18n="sxPasswordLabel">'+T("sxPasswordLabel","\u7BA1\u7406\u5BC6\u78BC")+'</label><input class="admin-sx__input" type="password" id="admin-sx-password" name="password" autocomplete="current-password" required /><label class="admin-login-remember" for="admin-sx-remember"><input type="checkbox" id="admin-sx-remember" name="remember" value="1" /><span data-i18n="adminLoginRemember">'+T("adminLoginRemember","\u5728\u9019\u53F0\u88DD\u7F6E\u4FDD\u6301\u767B\u5165 30 \u5929")+'</span></label><p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">'+T("adminLoginRememberNote","\u53EA\u5728\u81EA\u5DF1\u7684\u88DD\u7F6E\u52FE\u9078\uFF1B\u5171\u7528\u88DD\u7F6E\u8ACB\u4FDD\u6301\u672A\u52FE\u9078\u3002")+'</p><p class="admin-sx__error" data-sx-error role="alert" hidden></p><button type="submit" class="admin-sx__submit" data-i18n="sxSubmit">'+T("sxSubmit","\u91CD\u65B0\u767B\u5165")+"</button></form></div>",document.body.appendChild(N),document.addEventListener("keydown",x,!0);var D=N.querySelector("#admin-sx-password");setTimeout(function(){try{D.focus()}catch{}},30),N.querySelector("[data-sx-form]").addEventListener("submit",function(_){_.preventDefault(),$(N,D)})}}function $(N,D){var _=N.querySelector("[data-sx-error]"),y=N.querySelector(".admin-sx__submit");_.hidden=!0,y.disabled=!0;var b=new URLSearchParams;b.set("password",D.value),N.querySelector("#admin-sx-remember").checked&&b.set("remember","1");var P=window.__adminRawFetch||window.fetch;P.call(window,"/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"fetch",Accept:"application/json"},body:b.toString()}).then(function(E){return E.json().then(function(A){return{status:E.status,data:A}},function(){return{status:E.status,data:{}}})}).then(function(E){if(y.disabled=!1,E.status===200&&E.data&&E.data.ok){var A=document.querySelector('meta[name="csrf-token"]');A&&E.data.csrf_token&&(A.content=E.data.csrf_token),document.removeEventListener("keydown",x,!0),M(),document.dispatchEvent(new CustomEvent("admin:session-restored")),window.showToast&&window.showToast(T("sxToastBack","\u5DF2\u91CD\u65B0\u767B\u5165"),!0);return}E.status===429?_.textContent=T("sxLockedOut","\u5617\u8A66\u592A\u591A\u6B21\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u518D\u8A66\u3002"):_.textContent=T("sxWrongPassword","\u5BC6\u78BC\u4E0D\u6B63\u78BA\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),_.hidden=!1,D.select()}).catch(function(){y.disabled=!1,_.textContent=T("sxNetworkError","\u9023\u4E0D\u4E0A\u4F3A\u670D\u5668\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002"),_.hidden=!1})}window.AdminSessionExpired={open:B,close:M,isOpen:function(){return v}}})()});var It=be(()=>{(function(){"use strict";let c="admin-reconnect-banner",M=0,x=0,B="ok",$=0,N=5e3,D=!1,_=0;function y(d){if(B!==d){if(B=d,d==="ok"||d==="dismissed"){P(),d==="ok"&&(M=0,x=0,N=5e3);return}b()}}function b(){let d=document.getElementById(c);d||(d=document.createElement("div"),d.id=c,d.className="admin-rcb",d.setAttribute("role","status"),d.setAttribute("aria-live","polite"),document.body.insertBefore(d,document.body.firstChild)),d.dataset.state=B;let l=B==="exhausted",i=l?"admin-rcb--crimson":"admin-rcb--amber";d.className=`admin-rcb ${i}`,d.innerHTML=l?A():E(),d.querySelector("[data-rcb-action='retry']")?.addEventListener("click",O),d.querySelector("[data-rcb-action='dismiss']")?.addEventListener("click",()=>y("dismissed")),document.body.classList.toggle("admin-rcb-active",!0),document.body.classList.toggle("admin-rcb-exhausted",l),_||(_=setInterval(L,250))}function P(){let d=document.getElementById(c);d&&d.remove(),document.body.classList.remove("admin-rcb-active","admin-rcb-exhausted"),_&&(clearInterval(_),_=0)}function E(){let d=Math.max(0,($-Date.now())/1e3),l=N/1e3,i=Math.min(100,(l-d)/l*100);return`
      <span class="admin-rcb__dot"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbReconnectingTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbReconnectingBody",{n:x})}</span>
      <div class="admin-rcb__progress"><div class="admin-rcb__progress-fill" style="width:${i}%"></div></div>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function A(){return`
      <span class="admin-rcb__dot admin-rcb__dot--static"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbLostTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbLostBody")}</span>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function L(){if(B!=="reconnecting")return;let d=document.getElementById(c);if(!d)return;let l=Math.max(0,($-Date.now())/1e3),i=N/1e3,s=Math.min(100,(i-l)/i*100),n=d.querySelector(".admin-rcb__progress-fill");n&&(n.style.width=s+"%")}function O(){x=0,M=0,N=5e3,y("reconnecting"),S()}async function S(){try{let d=await fetch("/admin/bootstrap",{credentials:"same-origin"});d.ok?g():d.status===401||d.status===403?y("ok"):m()}catch{m()}}function g(){y("ok")}function m(){if(M+=1,x+=1,x>=10){y("exhausted");return}M>=3&&(N=Math.min(3e4,5e3*Math.pow(1.5,Math.max(0,x-1))),$=Date.now()+N,y("reconnecting"),setTimeout(S,N))}function w(){if(!window.DANMU_CONFIG?.session?.logged_in||!document.body.classList.contains("admin-body"))return;let d=window.csrfFetch,l=window.fetch;window.__adminRawFetch=l,document.addEventListener("admin:session-restored",()=>{D=!1,g()});async function i(s){try{let n=await s;return n&&n.ok?B!=="ok"&&B!=="dismissed"&&g():n&&n.status===401&&!D?(D=!0,window.AdminSessionExpired?window.AdminSessionExpired.open():location.reload()):n&&n.status>=500&&m(),n}catch(n){throw m(),n}}typeof d=="function"&&(window.csrfFetch=function(){return i(d.apply(this,arguments))}),window.fetch=function(s,n){let o=typeof s=="string"?s:s&&s.url||"",u=l.call(this,s,n);return o.startsWith("/admin/")||o.indexOf("//")===-1&&o.startsWith("admin/")?i(u):u}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",w):w()})()});var _t=be(()=>{(function(){"use strict";let c="admin-help-drawer-root",v={_default:{title:"Danmu Fire",tipKeys:["helpDrawerDefaultTip1","helpDrawerDefaultTip2","helpDrawerDefaultTip3"]},live:{titleKey:"helpDrawerLiveTitle",tipKeys:["helpDrawerLiveTip1","helpDrawerLiveTip2","helpDrawerLiveTip3"]},polls:{titleKey:"helpDrawerPollsTitle",tipKeys:["helpDrawerPollsTip1","helpDrawerPollsTip2","helpDrawerPollsTip3","helpDrawerPollsTip4"]},widgets:{titleKey:"adminNavWidgets",tipKeys:["helpDrawerWidgetsTip1","helpDrawerWidgetsTip2","helpDrawerWidgetsTip3"]},moderation:{titleKey:"helpDrawerModerationTitle",fieldTipKey:"helpDrawerModerationFieldTip",tipKeys:["helpDrawerModerationTip1","helpDrawerModerationTip2","helpDrawerModerationTip3"]},webhooks:{title:"Webhooks",tipKeys:["helpDrawerWebhooksTip1","helpDrawerWebhooksTip2","helpDrawerWebhooksTip3"]},"api-tokens":{title:"API Tokens",tipKeys:["helpDrawerApiTokensTip1","helpDrawerApiTokensTip2","helpDrawerApiTokensTip3"]},plugins:{titleKey:"helpDrawerPluginsTitle",tipKeys:["helpDrawerPluginsTip1","helpDrawerPluginsTip2","helpDrawerPluginsTip3"]},overlay:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},broadcast:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},viewer:{titleKey:"helpDrawerViewerTitle",tipKeys:["helpDrawerViewerTip1","helpDrawerViewerTip2","helpDrawerViewerTip3"]},modqueue:{titleKey:"helpDrawerModqueueTitle",tipKeys:["helpDrawerModqueueTip1","helpDrawerModqueueTip2","helpDrawerModqueueTip3","helpDrawerModqueueTip4"]},sessions:{titleKey:"helpDrawerSessionsTitle",tipKeys:["helpDrawerSessionsTip1","helpDrawerSessionsTip2","helpDrawerSessionsTip3"]},system:{titleKey:"helpDrawerSystemTitle",tipKeys:["helpDrawerSystemTip1","helpDrawerSystemTip2","helpDrawerSystemTip3","helpDrawerSystemTip4"]}},f=[{term:"Desktop",defKey:"helpDrawerGlossaryDesktopDef"},{term:"Session",defKey:"helpDrawerGlossarySessionDef"},{term:"Fire Token",defKey:"helpDrawerGlossaryFireTokenDef"},{term:"Fingerprint (fp)",defKey:"helpDrawerGlossaryFingerprintDef"},{term:".dme",defKey:"helpDrawerGlossaryDmeDef"}],T=[{label:"GitHub Repo",url:"https://github.com/guan4tou2/danmu-desktop"},{label:"Issues",url:"https://github.com/guan4tou2/danmu-desktop/issues"},{label:"CHANGELOG",url:"https://github.com/guan4tou2/danmu-desktop/blob/main/CHANGELOG.md"},{label:"Plugin SDK",url:"https://github.com/guan4tou2/danmu-desktop/tree/main/server/plugins"}];function M(E){return E==null?"":String(E).replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})}function x(){let E=(location.hash||"").replace("#/","").split("/")[0]||"";return v[E]?E:"_default"}function B(){return`
      <div id="${c}" class="admin-help" role="complementary" aria-labelledby="admin-help-title">
        <aside class="admin-help__drawer" data-help-body></aside>
      </div>`}function $(){let E=v[x()],A=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",L=E.titleKey?ServerI18n.t(E.titleKey):E.title,O=E.tipKeys.map(w=>`
      <div class="admin-help__tip">
        <span class="admin-help__tip-arrow">\u2192</span>
        <span>${M(typeof w=="string"?ServerI18n.t(w):w.literal)}</span>
      </div>`).join(""),S=E.fieldTipKey?`
      <div class="admin-help__fieldtip">
        <span class="admin-help__fieldtip-label">${ServerI18n.t("helpDrawerFieldTipLabel")}</span>
        <span>${M(ServerI18n.t(E.fieldTipKey))}</span>
      </div>`:"",g=f.map(w=>`
      <div class="admin-help__glossary-row">
        <div class="admin-help__glossary-term">${M(w.term)}</div>
        <div class="admin-help__glossary-def">${M(ServerI18n.t(w.defKey))}</div>
      </div>`).join(""),m=T.map(w=>`
      <a class="admin-help__resource" href="${M(w.url)}" target="_blank" rel="noopener noreferrer">
        <span class="admin-help__resource-label">${M(w.label)}</span>
        <span class="admin-help__resource-url">${M(w.url.replace(/^https?:\/\//,""))}</span>
        <span class="admin-help__resource-arrow">\u2197</span>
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
            <span class="admin-help__route-title">${M(L)}</span>
            <span class="admin-help__route-tag">${ServerI18n.t("helpDrawerCurrentPageTag")}</span>
          </div>
          <div class="admin-help__tips">${O}</div>
          ${S}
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
          <div class="admin-help__glossary">${g}</div>
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerResourcesLabel")}</div>
          <div class="admin-help__resources">${m}</div>
        </section>

      </div>
      <footer class="admin-help__foot">
        Danmu Fire ${A?"v"+M(A):""} \xB7 ${ServerI18n.t("helpDrawerFooterHint")}
      </footer>`}function N(){let E=document.getElementById(c);E||(document.body.insertAdjacentHTML("beforeend",B()),E=document.getElementById(c),E.addEventListener("click",A=>{if(A.target.closest("[data-help-close]")){D();return}A.target.closest("[data-help-shortcuts]")&&(D(),window.AdminShortcuts&&window.AdminShortcuts.open())})),E.querySelector("[data-help-body]").innerHTML=$(),document.body.classList.add("is-help-open"),document.addEventListener("keydown",y)}function D(){let E=document.getElementById(c);E&&E.remove(),document.body.classList.remove("is-help-open"),document.removeEventListener("keydown",y)}function _(){document.getElementById(c)?D():N()}function y(E){E.key==="Escape"&&(E.preventDefault(),D())}function b(E){let A=E.target;A&&(A.tagName==="INPUT"||A.tagName==="TEXTAREA"||A.isContentEditable)||E.key==="F1"&&(E.preventDefault(),_())}function P(){window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&document.addEventListener("keydown",b)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",P):P(),window.AdminHelp={open:N,close:D,toggle:_}})()});var Tt=be(()=>{(function(){"use strict";var c="admin-shortcuts-root",v=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||"");function f(m,w){try{var d=window.ServerI18n&&ServerI18n.t(m);return d&&d!==m?d:w}catch{return w}}function T(m,w){window.showToast&&window.showToast(m,w!==!1)}function M(m,w){return(window.csrfFetch||window.fetch)(m,w||{})}function x(){window.AdminCommandPalette&&window.AdminCommandPalette.toggle()}function B(){window.AdminOverlayControl&&window.AdminOverlayControl.toggleDisplay()}function $(){window.AdminOverlayControl&&window.AdminOverlayControl.clearScreen()}async function N(){var m="idle";try{var w=await fetch("/admin/poll/status",{credentials:"same-origin"});w.ok&&(m=(await w.json()).state||"idle")}catch{}if(m==="idle"){location.hash="#/polls",T(f("ksToastNoPoll","\u9084\u6C92\u6709\u6295\u7968\uFF0C\u5148\u5EFA\u7ACB\u4E00\u500B"),!1);return}var d=m==="active";try{var l=await M(d?"/admin/poll/end":"/admin/poll/start",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);T(f(d?"ksToastPollEnded":"ksToastPollStarted",d?"\u5DF2\u7D50\u675F":"\u5DF2\u958B\u59CB"))}catch{T(f("ksToastPollFailed","\u6295\u7968\u64CD\u4F5C\u5931\u6557"),!1)}}function D(m){return v?m.metaKey:m.ctrlKey}var _=v?"\u2318":"Ctrl",y=[{group:"global",keys:[_,"K"],labelKey:"ksOpenPalette",fallback:"\u958B\u555F\u547D\u4EE4\u9762\u677F",match:function(m){return D(m)&&(m.key==="k"||m.key==="K")},run:x},{group:"global",keys:["?"],labelKey:"ksThisSheet",fallback:"\u9019\u4EFD\u5FEB\u901F\u9375",match:function(m){return m.key==="?"&&!D(m)&&!m.altKey||m.key==="/"&&D(m)},run:function(){O()}},{group:"global",keys:[_,"\u21E7","D"],labelKey:"ksToggleDisplay",fallback:"\u66AB\u505C\u986F\u793A\uFF0F\u7E7C\u7E8C\u986F\u793A",match:function(m){return D(m)&&m.shiftKey&&(m.key==="d"||m.key==="D")},run:B},{group:"global",keys:[_,"\u21E7","\u232B"],labelKey:"ksClearScreen",fallback:"\u6E05\u7A7A\u756B\u9762",match:function(m){return D(m)&&m.shiftKey&&m.key==="Backspace"},run:$},{group:"feed",keys:["J","/","K"],labelKey:"ksFeedMove",fallback:"\u4E0A\uFF0F\u4E0B\u4E00\u5247",match:function(m){return!D(m)&&"jkJK".indexOf(m.key)>=0},run:function(m){window.AdminLiveFeed.moveFocus(m.key==="j"||m.key==="J"?1:-1)}},{group:"feed",keys:["B","/","\u21E7B"],labelKey:"ksFeedBlock",fallback:"\u5C01\u9396\u9019\u5247\u7684\u5B57\uFF0F\u4EBA",match:function(m){return!D(m)&&(m.key==="b"||m.key==="B")},run:function(m){window.AdminLiveFeed.blockFocused(m.shiftKey?"fingerprint":"keyword")}},{group:"feed",keys:["Space"],labelKey:"ksFeedPause",fallback:"\u66AB\u505C\uFF0F\u7E7C\u7E8C\u6372\u52D5",match:function(m){return!D(m)&&m.key===" "},run:function(){window.AdminLiveFeed.togglePause()}},{group:"feed",keys:["P"],labelKey:"ksFeedPoll",fallback:"\u958B\u59CB\uFF0F\u7D50\u675F\u6295\u7968",match:function(m){return!D(m)&&(m.key==="p"||m.key==="P")},run:N}];function b(m){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(m):m==null?"":String(m).replace(/[&<>"']/g,function(w){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[w]})}function P(m){return y.filter(function(w){return w.group===m}).map(function(w){var d=w.keys.map(function(l){return l==="/"?'<span class="admin-ks__sep">/</span>':'<kbd class="admin-ks__key">'+b(l)+"</kbd>"}).join("");return'<div class="admin-ks__row"><span class="admin-ks__desc">'+b(f(w.labelKey,w.fallback))+'</span><span class="admin-ks__keys">'+d+"</span></div>"}).join("")}function E(){var m=document.getElementById(c);m&&m.remove(),document.removeEventListener("keydown",A,!0)}function A(m){(m.key==="Escape"||m.key==="?")&&(m.preventDefault(),E())}function L(){if(!document.getElementById(c)){var m=document.createElement("div");m.id=c,m.className="admin-ks",m.setAttribute("role","dialog"),m.setAttribute("aria-modal","true"),m.setAttribute("aria-labelledby","admin-ks-title"),m.innerHTML='<div class="admin-ks__backdrop" data-ks-close></div><div class="admin-ks__panel"><h2 class="admin-ks__title" id="admin-ks-title">'+b(f("ksTitle","\u9375\u76E4\u5FEB\u901F\u9375"))+'</h2><div class="admin-ks__group-label">'+b(f("ksGroupGlobal","\u5168\u57DF"))+'</div><div class="admin-ks__group">'+P("global")+'</div><div class="admin-ks__group-label">'+b(f("ksGroupFeed","\u63A7\u5236\u53F0\u8A0A\u606F\u6D41"))+'</div><div class="admin-ks__group">'+P("feed")+'</div><p class="admin-ks__note">'+b(f("ksNote","Windows \u4EE5 Ctrl \u53D6\u4EE3 \u2318\u3002"))+'</p><button type="button" class="admin-ks__close" data-ks-close>'+b(f("closeBtn","\u95DC\u9589"))+"</button></div>",document.body.appendChild(m),m.addEventListener("click",function(d){d.target.closest("[data-ks-close]")&&E()}),document.addEventListener("keydown",A,!0);var w=m.querySelector(".admin-ks__close");w&&setTimeout(function(){try{w.focus()}catch{}},30)}}function O(){document.getElementById(c)?E():L()}function S(m){if(!m)return!1;if(m.isContentEditable)return!0;var w=(m.tagName||"").toLowerCase();return w==="input"||w==="textarea"||w==="select"}function g(){return!(!(window.AdminLiveFeed&&window.AdminLiveFeed.isVisible&&window.AdminLiveFeed.isVisible())||document.body.dataset.messageDrawerOpen==="1"||document.getElementById("admin-hud-modal-root"))}document.addEventListener("keydown",function(m){if(document.body.classList.contains("admin-body")&&window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&!document.getElementById("admin-session-expired-root"))for(var w=S(document.activeElement),d=0;d<y.length;d++){var l=y[d];if(l.group==="feed"){if(w||!g())continue}else if(w&&!D(m))continue;if(l.match(m)){m.preventDefault(),l.run(m);return}}}),window.AdminShortcuts={open:L,close:E,toggle:O,list:function(){return y.slice()}}})()});var Et=be(()=>{(function(){"use strict";let c="theme-mode",v="admin-theme-mode",f="admin-theme-toggle";(function(){try{if(localStorage.getItem(c)!=null)return;let b=localStorage.getItem(v);(b==="light"||b==="dark"||b==="auto")&&(localStorage.setItem(c,b),localStorage.removeItem(v))}catch{}})();function M(){try{let y=localStorage.getItem(c);if(y==="light"||y==="dark"||y==="auto")return y}catch{}return"auto"}function x(y){try{localStorage.setItem(c,y)}catch{}}function B(y){let b=document.documentElement;y==="auto"?b.removeAttribute("data-theme"):b.setAttribute("data-theme",y),N(y)}function $(y){return y==="light"||y==="dark"?y:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function N(y){let b=document.getElementById(f);if(!b)return;let P=$(y);b.dataset.mode=y,b.dataset.effective=P,b.textContent=y==="auto"?"\u25D0":P==="light"?"\u2600":"\u263E",b.title=y==="auto"?ServerI18n.t("themeModeFollowSystem",{mode:P==="light"?ServerI18n.t("themeModeLightShort"):ServerI18n.t("themeModeDarkShort")}):y==="light"?ServerI18n.t("themeModeLight"):ServerI18n.t("themeModeDark")}function D(){let y=M(),b=y==="auto"?"light":y==="light"?"dark":"auto";x(b),B(b)}function _(){if(!document.body.classList.contains("admin-body")||!window.DANMU_CONFIG?.session?.logged_in)return;let y=document.querySelector(".admin-dash-broadcast")||document.querySelector("#logoutButton")||null,b=document.getElementById(f);if(b){y&&b.classList.contains("admin-theme-toggle--floating")&&y.parentNode&&!y.parentNode.contains(b)&&(b.classList.remove("admin-theme-toggle--floating"),y.parentNode.insertBefore(b,y));return}let P=document.createElement("button");P.id=f,P.type="button",P.className="admin-theme-toggle",P.addEventListener("click",D),y&&y.parentNode?y.parentNode.insertBefore(P,y):(P.classList.add("admin-theme-toggle--floating"),document.body.appendChild(P)),N(M())}if(B(M()),window.matchMedia)try{window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{M()==="auto"&&N("auto")})}catch{}window.addEventListener("storage",y=>{y.key===c&&B(M())}),window.AdminThemeSwitcher={getMode:M,setMode:function(y){y!=="auto"&&y!=="light"&&y!=="dark"||(x(y),B(y),N(y),document.dispatchEvent(new CustomEvent("admin:theme-mode",{detail:{mode:y}})))}},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{_(),new MutationObserver(_).observe(document.body,{childList:!0,subtree:!0})}):(_(),new MutationObserver(_).observe(document.body,{childList:!0,subtree:!0}))})()});var $t=be(()=>{(function(){"use strict";var c={csrfToken:null,settings:{},session:{logged_in:!1},fontCache:[],wsConnected:!1},v=[];window.DanmuStore={get:function(f){return c[f]},set:function(f,T){c[f]=T,v.forEach(function(M){M(f,T)}),window.DanmuEvents&&window.DanmuEvents.emit("store:"+f,T)},subscribe:function(f){v.push(f)},getAll:function(){return Object.assign({},c)}}})()});var xt=be(()=>{(function(){"use strict";let c=window.DANMU_CONFIG||{},v=Number(c.loginLimit)>0?Number(c.loginLimit):5,f=Number(c.loginWindow)>0?Number(c.loginWindow):300,T=0;function M(){return window.__adminCtx||{}}function x(){let N=M();return typeof N.getSettings=="function"?N.getSettings()||{}:{}}function B(){let N=M().appContainer||document.getElementById("app-container");if(!N)return;let D=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"";N.innerHTML=`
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
              <span data-i18n="adminLoginServerOnline">${ServerI18n.t("adminLoginServerOnline")}</span>${D?` \xB7 v${D}`:""}
            </span>
          </div>
        </div>
      </div>
    `;let _=N.querySelector("[data-login-reveal]");_&&_.addEventListener("click",()=>{let E=document.getElementById("password");if(!E)return;let A=E.type==="text";E.type=A?"password":"text",_.textContent=ServerI18n.t(A?"adminLoginReveal":"adminLoginHide");try{E.focus()}catch{}});let y=document.getElementById("loginForm"),b=document.getElementById("password"),P=document.getElementById("loginAttemptsHint");if(y){try{let E=parseInt(sessionStorage.getItem("admin_login_attempts")||"0",10);if(Number.isFinite(E)&&E>0){T=E;let A=Math.max(0,v-T);if(P&&T>0&&A>0){P.hidden=!1;let L=document.getElementById("password");L&&L.classList.add("is-error"),P.textContent=ServerI18n.t("loginAttemptsRemaining",{n:A,min:Math.max(1,Math.ceil(f/60))})}}}catch{}y.addEventListener("submit",async E=>{if(E.preventDefault(),!b)return;let A=new URLSearchParams;A.set("password",b.value),document.getElementById("admin-login-remember")?.checked&&A.set("remember","1");try{let L=await fetch("/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:A.toString(),redirect:"manual"});if(L.status===429){let O=L.headers.get("Retry-After"),S=parseInt(O,10),g=Number.isFinite(S)&&S>0?S:f;$(g);return}T+=1;try{sessionStorage.setItem("admin_login_attempts",String(T))}catch{}window.location.reload()}catch(L){console.error("Login submit failed:",L),P&&(P.hidden=!1,P.textContent=ServerI18n.t("networkError"))}})}}function $(N){let D=document.getElementById("adminLoginCard");if(!D)return;D.classList.add("admin-lockout-card"),D.innerHTML=`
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
    `;let _=document.getElementById("lockoutCountdown"),y=N,b=E=>{let A=Math.floor(E/60),L=E%60;return`${String(A).padStart(2,"0")}:${String(L).padStart(2,"0")}`};_&&(_.textContent=b(y));let P=setInterval(()=>{y-=1,_&&(_.textContent=b(Math.max(0,y))),y<=0&&(clearInterval(P),T=0,B(),ServerI18n.updateUI())},1e3)}window.AdminLogin={render:B,renderLockout:$}})()});var Lt=be(()=>{(function(){"use strict";function c(){return window.__danmuAdminBootstrap||{prime:()=>Promise.resolve(null),get:()=>null}}function v(F){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(F):String(F??"").replace(/[&<>"']/g,U=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[U])}async function f(){let F=document.querySelector('[data-kpi="peak"]');if(!(!F||F.dataset.loaded)){F.dataset.loaded="1";try{let U=c();await U.prime();let V=U.get("history_stats"),[oe,W]=await Promise.all([V?null:fetch("/admin/history?hours=24&limit=200",{credentials:"same-origin"}),fetch("/admin/stats/hourly?hours=24",{credentials:"same-origin"})]);if(!W.ok){delete F.dataset.loaded;return}let R=V||(oe&&oe.ok?await oe.json():null);if(!R){delete F.dataset.loaded;return}let k=((await W.json()).distribution||[]).reduce((K,Z)=>Z.count>(K?.count||-1)?Z:K,null),j=k?k.count:0;F.querySelector("[data-kpi-value]").textContent=j.toLocaleString();let q=document.querySelector('[data-kpi="unique-fp"]');if(q){let K=new Set;(R.records||[]).forEach(Z=>{let te=Z.fingerprint||Z.fp||Z.user_fingerprint;te&&K.add(te)}),q.querySelector("[data-kpi-value]").textContent=K.size.toLocaleString()}}catch{delete F.dataset.loaded}}}let T=null,M=null,x=0;function B(){return++x}function $(F){return F===x}function N(){let F=T?E(T):"\u2014";for(let U of document.querySelectorAll('[data-kpi="session"] [data-kpi-value], [data-sess-timer]'))U.textContent!==F&&(U.textContent=F)}function D(F){let U=!!(F&&F.status==="live"&&F.started_at),V=document.querySelector('[data-kpi="messages"] [data-kpi-value]');if(V){let oe=U&&typeof F.message_count=="number"?F.message_count.toLocaleString():"\u2014";V.textContent!==oe&&(V.textContent=oe)}T=U?F.started_at:null,N(),U&&!document.hidden&&!M?M=setInterval(N,1e3):!U&&M&&(clearInterval(M),M=null)}function _(F,U){let V=document.querySelector(F);if(V){if(typeof U!="number"||U<=0){V.hidden=!0;return}V.hidden=!1,V.textContent=U>999?"999+":String(U)}}async function y(){try{let F=c();await F.prime();let U=F.get("blacklist"),V=F.get("history_stats"),oe=F.get("effects");_("[data-count-blacklist]",Array.isArray(U)?U.length:0),_("[data-count-messages]",V?.stats?.last_24h||0),_("[data-count-effects]",Array.isArray(oe?.effects)?oe.effects.length:0)}catch{}}let b=null,P=null;function E(F){let U=Math.max(0,Math.floor(Date.now()/1e3-F)),V=Math.floor(U/3600),oe=Math.floor(U%3600/60),W=U%60;return V>0?`${V}:${String(oe).padStart(2,"0")}:${String(W).padStart(2,"0")}`:`${String(oe).padStart(2,"0")}:${String(W).padStart(2,"0")}`}function A(F){let U=document.getElementById("admin-session-banner"),V=document.getElementById("sec-live-feed");if(V&&V.classList.toggle("is-idle-collapsed",!(F&&F.status==="live")),U&&U.classList.toggle("is-hero",!(F&&F.status==="live")),!U)return;let oe=F&&F.status==="live",W=b;b=F,!(!oe&&U.querySelector("[data-sess-name]"))&&(oe&&W?.status==="live"&&W.id===F.id&&W.started_at===F.started_at&&W.name===F.name&&W.viewer_end_behavior===F.viewer_end_behavior&&U.querySelector("[data-sess-timer]")||(oe?(U.hidden=!1,U.innerHTML=`
        <div class="admin-session-banner-live">
          <div class="admin-ui-dot is-success admin-session-live-dot"></div>
          <div class="admin-session-live-info">
            <span class="admin-session-live-name">${v(F.name||ServerI18n.t("dashSessFallbackName"))}</span>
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
          <div class="admin-session-live-actions" data-current-behavior="${F.viewer_end_behavior||"continue"}">
            <a class="admin-ui-action admin-session-display-link" href="#/overlay" title="${ServerI18n.t("dashSessDisplayLinkTitle")}">${ServerI18n.t("dashSessDisplayLink")}</a>
            <button type="button" class="admin-ui-action is-danger admin-session-end-btn" data-sess-action="close">${ServerI18n.t("dashSessEndBtn")}</button>
          </div>
        </div>`):(U.hidden=!1,U.innerHTML=`
        <div class="admin-session-banner-idle">
          <span class="admin-session-banner-idle-label">${ServerI18n.t("dashSessIdleLabel")}</span>
          <div class="admin-session-open-row">
            <input type="text" class="admin-ui-input admin-ui-grow admin-session-name-input" aria-label="${ServerI18n.t("dashSessNamePlaceholder")}" placeholder="${ServerI18n.t("dashSessNamePlaceholder")}" maxlength="120" data-sess-name />
            <button type="button" class="admin-ui-action is-primary admin-ui-nowrap admin-session-open-btn" data-sess-action="open">${ServerI18n.t("dashSessOpenBtn")}</button>
          </div>
          <div class="admin-session-banner-idle-hint">${ServerI18n.t("dashSessIdleHint")}</div>
        </div>`),U.dataset.bound||(U.dataset.bound="1",U.addEventListener("click",L),U.addEventListener("keydown",R=>{R.key!=="Enter"||R.isComposing||R.keyCode===229||!R.target.matches("[data-sess-name]")||(R.preventDefault(),U.querySelector('[data-sess-action="open"]')?.click())}))))}async function L(F){let U=F.target.closest("[data-sess-action]");if(!U)return;let V=U.dataset.sessAction;if(V==="open"){let oe=document.querySelector("[data-sess-name]"),W=(oe?oe.value:"").trim();if(!W){oe&&oe.focus(),window.showToast&&window.showToast(ServerI18n.t("dashToastNeedName"),!1);return}U.disabled=!0;try{let R=await window.csrfFetch("/admin/session/open",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:W})}),h=await R.json();if(!R.ok){window.showToast&&window.showToast(h.error||ServerI18n.t("dashToastOpenFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessOpened",{name:W}),!0),B(),A(h.session),n(),D(Object.assign({message_count:0},h.session))}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastOpenSessFailed"),!1)}finally{U.disabled=!1}}else if(V==="close"){let oe=b?.id,W=U.closest("[data-current-behavior]")?.dataset.currentBehavior||"continue",R=(j,q)=>`<option value="${j}"${j===W?" selected":""}>${q}</option>`,h=window.HudConfirm?.open({icon:"\u25A0",title:ServerI18n.t("dashCloseTitle"),subtitle:ServerI18n.t("cfmSubCloseSession"),severity:"danger",body:`
          <div style="font-size:13px;color:var(--hud-text,#f1f5f9);line-height:1.7;">
            ${ServerI18n.t("dashCloseBody")} ${ServerI18n.t("stageCloseNote")}
          </div>
          <label style="display:flex;flex-direction:column;gap:6px;margin-top:14px;">
            <span class="admin-ui-monolabel">${ServerI18n.t("dashCloseBehaviorLabel")}</span>
            <select id="sessCloseBehavior" class="admin-ui-select" style="width:100%">
              ${R("continue",ServerI18n.t("dashCloseBehaviorContinue"))}
              ${R("ended_screen",ServerI18n.t("dashCloseBehaviorEnded"))}
              ${R("reload",ServerI18n.t("dashCloseBehaviorReload"))}
            </select>
          </label>`,confirmLabel:ServerI18n.t("dashCloseTitle")}),k=document.getElementById("sessCloseBehavior");if(!await h)return;U.disabled=!0;try{let j=await window.csrfFetch("/admin/session/close",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_id:oe,viewer_end_behavior:k?.value})}),q=await j.json();if(!j.ok){window.showToast&&window.showToast(q.error||ServerI18n.t("dashToastCloseFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessClosed"),!0),B(),A({status:"idle",viewer_end_behavior:q.archived&&q.archived.viewer_end_behavior||"continue"}),D(null),n()}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastCloseSessFailed"),!1)}finally{U.disabled=!1}}}async function O(){try{let F=B(),U=await fetch("/admin/session/current",{credentials:"same-origin"});if(!U.ok)return;let V=await U.json();if(!$(F))return;A(V),D(V)}catch{}}function S(){P||(O(),P=setInterval(O,1e4))}function g(){B(),clearInterval(P),clearInterval(M),P=M=null}let m=null,w=null,d=0;function l(){let F=document.querySelector("[data-overlay-pill]"),U=w;if(!F||!U)return;let V=U.live&&U.count>0;F.classList.toggle("is-on",!!V),F.classList.toggle("is-off",!V);let oe=F.querySelector("[data-overlay-pill-state]");if(oe){let W=U.live==null?"uiDisplayUnavailable":U.live?U.count===0?"uiDisplayDisconnected":"statusOn":"statePaused",R=ServerI18n.t(W);oe.dataset.i18n=W,oe.textContent!==R&&(oe.textContent=R)}}async function i(){document.querySelector("[data-overlay-pill]")&&await t(!1)}function s(){l();let F=document.querySelector("[data-cockpit-overlay]"),U=window.AdminOverlayControl,V=w;if(!F||!U||!V)return;F.classList.toggle("is-on",V.live&&V.count>0);let oe=(k,j)=>{k.textContent!==j&&(k.textContent=j)},W=F.querySelector("[data-cockpit-status]");W&&oe(W,U.statusText(V.live,V.count));let R=F.querySelector("[data-cockpit-lost]");R&&(R.hidden=!V.lost,V.lost&&oe(R.querySelector("[data-cockpit-lost-text]"),ServerI18n.t("stageLost",{n:V.lost})));let h=F.querySelector('[data-cockpit-action="toggle"]');h&&(h.disabled=V.live==null,h.dataset.i18n=h.disabled?"uiDisplayRetrying":U.toggleKey(V.live),oe(h,ServerI18n.t(h.dataset.i18n)),h.dataset.next=h.disabled?"":V.live?"standby":"live")}async function n(){let F=document.querySelector("[data-cockpit-overlay]");!F||F.offsetParent===null||await t()}let o=0,u=35e3;function r(){Date.now()-o<u||n()}let e=0;async function t(F=!0){let U=d,V=++e,oe=null,W;try{let h=await fetch("/overlay_status",{credentials:"same-origin"});if(h.ok){let k=await h.json();Number.isInteger(k.overlay_count)&&k.overlay_count>=0&&(oe=k.overlay_count),W=k.mode}}catch{}if(F&&W!=="live"&&W!=="standby")try{let h=await fetch("/admin/broadcast/status",{credentials:"same-origin"});h.ok&&(W=(await h.json()).mode)}catch{}if(U!==d||V!==e)return;let R=W==="live"||W==="standby";w={live:R?W==="live":w?.live??null,count:R?oe:oe??w?.count??null,lost:w?.lost??0},s()}document.addEventListener("admin-overlay-state",F=>{o=Date.now();let U=F&&F.detail||{};U.session&&U.session.id!==b?.id&&(B(),A(U.session),O()),d+=1,w={live:U.live??null,count:U.count===void 0?w?.count??null:U.count,lost:U.lost===void 0||U.lost===null?w?.lost??0:U.lost},s()});let a=null;function p(F){if(F!==a&&(a=F,g(),clearInterval(m),m=null,!!F)){if(F!=="live"){F!=="overlay"&&i();return}C(),f(),document.getElementById("admin-session-banner")&&S(),n(),m=setInterval(r,5e3)}}document.addEventListener("admin-panel-rendered",()=>p(null)),document.addEventListener("admin-route-applied",F=>{p(document.hidden?null:F.detail.route),F.detail.route==="live"&&s()}),document.addEventListener("visibilitychange",()=>{let F=document.querySelector(".admin-dash-grid")?.dataset.activeRoute;p(document.hidden?null:F)});function C(){let F=document.querySelector("[data-cockpit-overlay]");if(!F||F.dataset.bound)return;F.dataset.bound="1",F.addEventListener("click",async oe=>{let W=oe.target.closest("[data-cockpit-action]");if(!W)return;let R=W.dataset.cockpitAction;if(R==="clear"){window.AdminOverlayControl?.clearScreen();return}R==="toggle"&&(await window.AdminOverlayControl?.setDisplay(W.dataset.next==="live"),n())});let U=F.parentElement&&F.parentElement.querySelector('[data-cockpit-action="idle-qr"]');U&&U.addEventListener("click",I);let V=F.parentElement&&F.parentElement.querySelector('[data-cockpit-action="poll"]');V&&V.addEventListener("click",()=>{location.hash="#/polls"})}async function I(){let F;try{let W=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!W.ok)throw new Error("HTTP "+W.status);F=await W.json()}catch{window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1);return}let U=document.createElement("div"),V=document.createElement("div");if(V.className="admin-soh-qr",V.innerHTML=F.svg,U.appendChild(V),F.source==="unavailable"){let W=document.createElement("p");W.className="admin-soh-urlwarn",W.textContent=F.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:F.blocked_host}):ServerI18n.t("joinUrlLocalOnly"),U.appendChild(W)}await window.HudConfirm?.open({icon:"\u25A6",titleText:F.url,body:U,severity:"info",confirmLabel:ServerI18n.t("copyBtn"),cancelLabel:ServerI18n.t("close"),width:360})&&window.AdminUtils.copyText(F.url)}window.AdminDashboard={refreshSidebarBadges:y,refreshSessionBanner:O,startSessionPolling:S,stopSessionPolling:g,refreshCockpitOverlay:n,renderCockpitOverlay:s}})()});var At=be(()=>{(function(){"use strict";let c="sec-viewer-config-defaults",v="sec-overlay-layout",f="sec-viewer-config-limits",T=["sec-themes",c,"sec-viewer-theme",f],M=["sec-color","sec-opacity","sec-fontsize","sec-speed","sec-fontfamily","sec-layout"],x=window.AdminUtils&&window.AdminUtils.escapeHtml||function(H){return String(H).replace(/[&<>"']/g,function(z){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[z]})},B=window.DANMU_CONFIG?.settingRanges||{},$=Object.fromEntries(Object.entries({Opacity:{min:20,max:100,step:1,unit:"%"},FontSize:{min:16,max:64,step:2,unit:"px"},Speed:{min:.5,max:3,step:.1,unit:"\xD7"}}).map(([H,z])=>{let J=B[H]||{};return[H,{...z,min:Number.isFinite(Number(J.min))?Number(J.min):z.min,max:Number.isFinite(Number(J.max))?Number(J.max):z.max}]})),N=[16,20,32,44,64],D=window.DANMU_CONFIG?.defaultColorPalette||[],_=[{value:"scroll",labelKey:"layoutPresetScroll",icon:"\u2192"},{value:"top_fixed",labelKey:"layoutPresetTop",icon:"\u2580"},{value:"bottom_fixed",labelKey:"layoutPresetBottom",icon:"\u2584"},{value:"float",labelKey:"layoutPresetCenter",icon:"\u25A0"},{value:"rise",labelKey:"layoutPresetSide",icon:"\u258C"}],y={stroke:[{value:"none",labelKey:"themeStrokeNone"},{value:"thin",labelKey:"themeStrokeThin"},{value:"thick",labelKey:"themeStrokeThick"}],shadow:[{value:"none",labelKey:"themeShadowNone"},{value:"soft",labelKey:"themeShadowSoft"},{value:"strong",labelKey:"themeShadowStrong"}]};function b(H,z){if(window.ServerI18n&&typeof window.ServerI18n.t=="function"){let J=window.ServerI18n.t(H,z);if(J&&J!==H)return J}return H}let P={};function E(H){if(P[H]!=null)return P[H];let z=$[H];return z?z.step:1}function A(H,z){P[H]=Number(z)||E(H)}let L={options:null,fonts:[],allowlistEdit:{},paletteBusy:!1,paletteDraft:"#38BDF8",paletteInvalid:!1,palettePreview:null,paletteNotice:null},O=[{value:"png",label:"PNG"},{value:"jpg",label:"JPG"},{value:"gif",label:"GIF"},{value:"webp",label:"WebP"}],S=["Color","FontFamily","Layout"];function g(H){return S.indexOf(H)!==-1}function m(H){let z=L.options&&L.options[H],J=z&&z[1];return Array.isArray(J)?J.slice():[]}function w(H){return H==="Color"?D.map(z=>z.replace(/^#/,"").toUpperCase()):H==="Layout"?_.map(z=>z.value):H==="FontFamily"?(L.fonts&&L.fonts.length?L.fonts:["NotoSansTC","Inter"]).map(J=>typeof J=="string"?J:J.name||J.family||"").filter(Boolean):[]}function d(H,z){return H==="Color"?String(z||"").replace(/^#/,"").toUpperCase():String(z||"")}function l(){return`
      <div id="${c}" class="admin-dsp2-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-dsp2-grid">
          <div class="admin-dsp2-list" id="dsp2-list">
            <div class="admin-dsp2-list-head" aria-hidden="true">
              <span>${x(b("displayColParam"))}</span>
              <span>${x(b("displayColValue"))}</span>
              <span class="admin-dsp2-list-head-right">${x(b("displayColAudience"))}</span>
            </div>
            <div id="dsp2-rows">
              ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):x(b("loading"))}
            </div>
          </div>

          <div class="admin-dsp2-rail">
            <div class="admin-dsp2-card admin-dsp2-preview" id="dsp2-preview">
              <div class="admin-dsp2-preview-head">
                <span class="admin-ui-monolabel">${x(b("mlLivePreview"))}</span>
              </div>
              <div class="admin-dsp2-preview-stage" data-preview-stage>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-1" data-preview-pill="1">
                  <span class="admin-dsp2-preview-tag">@guest1</span>
                  <span data-preview-text>${x(b("displayPreviewSample1"))}</span>
                </div>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-2" data-preview-pill="2">
                  <span class="admin-dsp2-preview-tag">@guest2</span>
                  <span>${x(b("displayPreviewSample2"))}</span>
                </div>
              </div>
              <div class="admin-dsp2-preview-foot">
                <span data-preview-foot-l>\u2014</span>
                <span data-preview-foot-r>\u2014</span>
              </div>
            </div>
            <!-- \u6BCF\u4E00\u6B21\u8B8A\u66F4\u90FD\u76F4\u63A5\u5B58\uFF0C\u6C92\u6709\u300C\u5957\u7528\u300D\u9215\uFF1B\u9019\u88E1\u53EA\u5269\u9084\u539F\u8207\u532F\u51FA\u3002 -->
            <div class="admin-dsp2-actions">
              <button type="button" class="admin-dsp2-btn admin-dsp2-btn-ghost" id="dsp2-revert">
                \u21BA ${x(b("displayDeployRevert"))}
              </button>
              <button type="button" class="admin-dsp2-btn admin-dsp2-btn-ghost" id="dsp2-export">
                \u2197 ${x(b("displayExportJson"))}
              </button>
            </div>
          </div>
        </div>

        <!-- \u89C0\u773E\u5916\u90E8\u5716\u7247\uFF085.8.0\uFF09\u3002\u9810\u8A2D\u95DC\u9589\uFF1B\u5224\u65B7\u5728\u4F3A\u670D\u5668\uFF08/fire\uFF09\uFF0C\u9019\u88E1\u53EA\u8B80\u5BEB
             /admin/viewer-images\u3002\u95DC\u9589\u6642\u7DB2\u7AD9\u8207\u683C\u5F0F\u5169\u5217\u6536\u8D77\u4F86\u3002 -->
        <div id="viewer-images-group">
          <div class="admin-ui-group-label">${x(b("viGroupLabel"))}</div>
          <div class="admin-ui-group">
            <label class="admin-ui-group-row" for="viewer-images-enabled">
              <span class="lbl">${x(b("viAllowExternal"))}</span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" id="viewer-images-enabled" data-vi-toggle />
              </span>
            </label>
            <div class="admin-ui-group-row is-tall admin-vi-row" data-vi-row style="display:none">
              <label class="lbl" for="viewer-images-hosts">${x(b("viHosts"))}</label>
              <span class="val admin-vi-hosts">
                <textarea id="viewer-images-hosts" class="admin-ui-input" rows="3" spellcheck="false"
                  autocapitalize="off" autocomplete="off"
                  placeholder="${x(b("viHostsPlaceholder"))}"></textarea>
              </span>
            </div>
            <div class="admin-ui-group-row admin-vi-row" data-vi-row style="display:none" role="group"
                 aria-labelledby="viewer-images-ext-label">
              <span class="lbl" id="viewer-images-ext-label">${x(b("viExtensions"))}</span>
              <span class="val admin-vi-exts" id="viewer-images-extensions">
                ${O.map(H=>`
                <label class="admin-vi-ext">
                  <input type="checkbox" class="admin-ui-checkbox" data-vi-ext="${H.value}" />
                  <span>${H.label}</span>
                </label>`).join("")}
              </span>
            </div>
          </div>
        </div>
      </div>`}function i(){return`
      <details id="${v}" class="admin-dsp2-fold lg:col-span-2" data-dsp-fold data-tpl="C">
        <summary class="admin-ui-page-title">${x(b("overlayLayoutFoldTitle"))}</summary>
        <div class="admin-dsp2-page hud-page-stack">
          <div class="admin-ui-group-label">${x(b("dlGroupLayout"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${x(b("dlMaxTracks"))}
                <span class="sub">${x(b("dlMaxTracksHint"))}</span>
              </span>
              <span class="val admin-ui-stepper" data-dl-stepper="max_tracks">
                <button type="button" data-dl-step="-1">\u2212</button>
                <span class="stepper-val" data-dl-value="max_tracks">\u2014</span>
                <button type="button" data-dl-step="1">+</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${x(b("dlAvoidOverlap"))}
                <span class="sub">${x(b("dlAvoidOverlapHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="avoid_overlap" />
              </span>
            </div>
          </div>

          <div class="admin-ui-group-label">${x(b("dlGroupArea"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${x(b("dlAreaTop"))}</span>
              <span class="val">
                <input type="range" min="0" max="90" step="5" data-dl-range="area_top" />
                <span class="stepper-val" data-dl-value="area_top">\u2014</span>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${x(b("dlAreaHeight"))}</span>
              <span class="val">
                <input type="range" min="10" max="100" step="5" data-dl-range="area_height" />
                <span class="stepper-val" data-dl-value="area_height">\u2014</span>
              </span>
            </div>
          </div>

          <!-- \u6295\u5F71\u5B89\u5168\u5340\u8207\u6DFA\u5E95\u63CF\u908A\uFF08\u8A2D\u8A08\u7A3F 16 \xB7 OS1\uFF0FOS2\uFF09\u3002 -->
          <div class="admin-ui-group-label">${x(b("dlGroupStage"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${x(b("dlSafeArea"))}
                <span class="sub">${x(b("dlSafeAreaHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="safe_area">
                <button type="button" data-dl-opt="0">0%</button>
                <button type="button" data-dl-opt="5">5%</button>
                <button type="button" data-dl-opt="8">8%</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${x(b("dlStrokeMode"))}
                <span class="sub">${x(b("dlStrokeModeHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="stroke_mode">
                <button type="button" data-dl-opt="auto">${x(b("dlStrokeAuto"))}</button>
                <button type="button" data-dl-opt="always">${x(b("dlStrokeAlways"))}</button>
                <button type="button" data-dl-opt="never">${x(b("dlStrokeNever"))}</button>
              </span>
            </div>
            <!-- 2026-09-08\uFF1A\u6253\u5B57\u6295\u7968\u6703\u8B93\u5927\u87A2\u5E55\u51FA\u73FE\u4E00\u6574\u7247 A / B / C / D\u3002\u4E0D\u85CF\u8D77\u4F86\uFF0C
                 \u800C\u662F\u8ABF\u6697\u3002\u4E00\u6B21\u6309\u4E0B\u5373\u6295\u7968\uFF08POST /poll/vote\uFF09\u4E0D\u7522\u751F\u5F48\u5E55\uFF0C\u4E0D\u53D7\u5F71\u97FF\u3002 -->
            <div class="admin-ui-group-row">
              <span class="lbl">${x(b("dlDimPollVotes"))}
                <span class="sub">${x(b("dlDimPollVotesHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="dim_poll_votes" />
              </span>
            </div>
            <div class="admin-ui-group-row is-tall" data-dl-row="poll_vote_opacity">
              <span class="lbl">${x(b("dlPollVoteOpacity"))}
                <span class="sub">${x(b("dlPollVoteOpacityHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="poll_vote_opacity">
                <button type="button" data-dl-opt="15">15%</button>
                <button type="button" data-dl-opt="25">25%</button>
                <button type="button" data-dl-opt="40">40%</button>
              </span>
            </div>
          </div>
        </div>
      </details>`}let s=[{key:"Opacity",labelKey:"displayLabelOpacity",kind:"slider",fmt:H=>`${Math.round(H)}%`},{key:"FontSize",labelKey:"displayLabelFontSize",kind:"size",fmt:H=>`${H}px`},{key:"Speed",labelKey:"displayLabelSpeed",kind:"slider",fmt:H=>`${(+H).toFixed(1)}\xD7`},{key:"Color",labelKey:"displayLabelColor",kind:"color",fmt:H=>`#${String(H||"").replace(/^#/,"").toUpperCase()||"\u2014"}`},{key:"FontFamily",labelKey:"displayLabelFontFamily",kind:"pick",fmt:H=>H||"\u2014"},{key:"Layout",labelKey:"displayLabelLayout",kind:"pick",fmt:H=>n(H)},{key:"Effects",labelKey:"displayLabelEffect",kind:"effects",fixed:!0},{key:"stroke",labelKey:"themeDetailStroke",kind:"theme",fixed:!0},{key:"shadow",labelKey:"themeDetailShadow",kind:"theme",fixed:!0}];function n(H){let z=_.find(J=>J.value===H);return z?b(z.labelKey):H||"\u2014"}function o(H){let z=window.AdminThemes;return z&&typeof z.segOf=="function"?z.segOf(H):null}function u(H){let z=L.options||{};if(H.kind==="theme")return!1;if(H.kind==="effects")return!z.Effects||z.Effects[0]!==!1;let J=z[H.key];return!!(J&&J[0]!==!1)}function r(H){let z=window.AdminThemes,J=z&&typeof z.styleDefaults=="function"?z.styleDefaults():null;return J&&J[H]||null}function e(H){let z=r(H);return z&&z.source==="theme"?z.value:(L.options&&L.options[H]||[])[3]}function t(H){if(H.key!=="Color"&&H.key!=="FontFamily")return"";let z=r(H.key);return z?z.source==="theme"?`<span class="admin-ui-chip" data-source-chip="theme">${x(b("styleFromTheme"))}</span>`:z.rejected?`<span class="admin-ui-chip is-warn" data-source-chip="rejected"
        title="${x(String(z.theme_value||""))}">${x(b("styleThemeValueUnused"))}</span>`:"":""}function a(H){let z=u(H),J=p(H);return(J?`<div class="admin-dsp2-value-badge ${z?"is-on":""}" data-value-badge>${x(J)}</div>`:"")+t(H)}function p(H){if(H.key==="Color"||H.key==="FontFamily")return H.fmt(e(H.key));if(H.kind==="theme"){let se=o(H.key),fe=y[H.key].find(ve=>ve.value===se);return fe?b(fe.labelKey):"\u2014"}if(H.kind==="effects")return"";let J=(L.options&&L.options[H.key]||[])[3];return H.fmt?H.fmt(J):J!=null?String(J):"\u2014"}function C(H,z){let J=z[3],se=$[H.key],fe=u(H);if(H.kind==="slider"){let ve=se,he=J!=null?Number(J):ve.min,we=isFinite(he)?he:ve.min,$e=(we-ve.min)/Math.max(1e-6,ve.max-ve.min)*100,Te=x(b(H.labelKey));return`
        <div class="admin-dsp2-track" data-track="${H.key}">
          <input type="number" class="admin-dsp2-num" data-num-key="${H.key}" data-num-index="3"
            aria-label="${Te}"
            min="${ve.min}" max="${ve.max}" step="${E(H.key)}" value="${x(String(we))}" />
          <div class="admin-dsp2-slider">
            <div class="admin-dsp2-slider-track">
              <div class="admin-dsp2-slider-fill" style="width:${$e.toFixed(2)}%"></div>
              <div class="admin-dsp2-slider-thumb" style="left:calc(${$e.toFixed(2)}% - 8px)"></div>
            </div>
            <input type="range" class="admin-dsp2-range" data-range-key="${H.key}" aria-label="${Te}"
              min="${ve.min}" max="${ve.max}" step="${E(H.key)}" value="${x(String(we))}" />
            <div class="admin-dsp2-slider-axis">
              <span>${ve.min}${ve.unit}</span><span>${ve.max}${ve.unit}</span>
            </div>
          </div>
        </div>`}if(H.kind==="size"){let ve=Number(J);return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${N.map(he=>{let we=ve===he;return`<button type="button" class="admin-dsp2-fchip ${we?"is-active":""}"
              data-chip-key="FontSize" data-chip-value="${he}" aria-pressed="${we}">${he}</button>`}).join("")}
        </div>`}if(H.kind==="color"){let ve="#"+String(J||"FFFFFF").replace(/^#/,"").toUpperCase();return`
        <div class="admin-dsp2-swatches">
          ${R().map(he=>{let we=he.slice(1),$e=he.toUpperCase()===ve;return`<button type="button" class="admin-dsp2-swatch ${$e?"is-active":""}"
              data-chip-key="Color" data-chip-value="${we}"
              style="background:${he}" aria-label="${he}" aria-pressed="${$e}"></button>`}).join("")}
          <label class="admin-dsp2-swatch-custom" title="${x(b("specificColor"))}">
            <span class="sr-only">${x(b("specificColor"))}</span>
            <input type="color" data-num-key="Color" data-num-index="3"
              value="${x(ve)}" />
          </label>
        </div>
      `}if(H.key==="FontFamily"){let ve=(L.fonts&&L.fonts.length?L.fonts:["NotoSansTC","Inter"]).map(Se=>{let Fe=typeof Se=="string"?Se:Se.name||Se.family||"",Oe=typeof Se=="string"?Se:Se.label||Se.name||Se.family||"";return{value:Fe,label:Oe}}).filter(Se=>Se.value),he=String(J||""),we=fe&&!!L.allowlistEdit.FontFamily,$e=we?L.allowlistEdit.FontFamily:new Set(m("FontFamily").map(Se=>d("FontFamily",Se))),Te=!we&&$e.size===0;return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${ve.map(Se=>{let Fe=Se.value===he,Oe=we?$e.has(Se.value):Te||$e.has(Se.value),He=["admin-dsp2-tchip",Fe?"is-active":"",we?"is-editing":"",fe&&!Oe?"is-blocked":""].filter(Boolean).join(" "),Ge=we?`data-allow-key="FontFamily" data-allow-value="${x(Se.value)}"`:`data-chip-key="FontFamily" data-chip-value="${x(Se.value)}"`;return`<button type="button" class="${He}" ${Ge}
              aria-pressed="${we?Oe?"true":"false":Fe?"true":"false"}">
              ${we?`<span class="admin-dsp2-allow-mark">${Oe?"\u2713 ":""}</span>`:""}${x(Se.label)}
            </button>`}).join("")}
          <a class="admin-dsp2-link" href="#/assets/fonts">${x(b("adminRouteTitle_fonts"))} \u203A</a>
        </div>
        ${I(H)}
      `}if(H.key==="Layout"){let ve=String(J||"scroll"),he=fe&&!!L.allowlistEdit.Layout,we=he?L.allowlistEdit.Layout:new Set(m("Layout").map(Te=>d("Layout",Te))),$e=!he&&we.size===0;return`
        <div class="admin-dsp2-tiles">
          ${_.map(Te=>{let Se=Te.value===ve,Fe=he?we.has(Te.value):$e||we.has(Te.value),Oe=["admin-dsp2-tile",Se?"is-active":"",he?"is-editing":"",fe&&!Fe?"is-blocked":""].filter(Boolean).join(" "),He=he?`data-allow-key="Layout" data-allow-value="${Te.value}"`:`data-chip-key="Layout" data-chip-value="${Te.value}"`;return`<button type="button" class="${Oe}" ${He}
              aria-pressed="${he?Fe?"true":"false":Se?"true":"false"}">
              <span class="admin-dsp2-tile-icon" aria-hidden="true">${Te.icon}</span>
              <span class="admin-dsp2-tile-label">${b(Te.labelKey)}</span>
              ${he?`<span class="admin-dsp2-allow-mark">${Fe?"\u2713":""}</span>`:""}
            </button>`}).join("")}
        </div>
        ${I(H)}
      `}if(H.kind==="effects")return`<a class="admin-dsp2-link" href="#/effects">${x(b("adminNavEffects"))} \u203A</a>`;if(H.kind==="theme"){let ve=o(H.key);return`
        <span class="admin-ui-seg admin-dsp2-seg" data-theme-seg="${H.key}" role="group"
              aria-label="${x(b(H.labelKey))}">
          ${y[H.key].map(he=>{let we=he.value===ve;return`<button type="button" data-theme-opt="${he.value}" class="${we?"is-active":""}"
              aria-pressed="${we?"true":"false"}">${x(b(he.labelKey))}</button>`}).join("")}
        </span>`}return""}function I(H){if(!g(H.key)||!u(H))return"";let z=!!L.allowlistEdit[H.key],J=m(H.key),se=w(H.key).length||0,fe=J.length>0?b("displayAllowSummaryPartial",{n:J.length,total:se,label:F(H.key)}):b("displayAllowSummaryAll",{total:se});return`
      <div class="admin-dsp2-allow-controls" data-allow-controls="${H.key}">
        <span class="admin-dsp2-allow-summary" data-allow-summary="${H.key}">${x(fe)}</span>
        ${z?`
          <button type="button" class="admin-dsp2-allow-btn is-apply" data-allow-action="apply" data-allow-key="${H.key}">${x(b("displayApply"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-cancel" data-allow-action="cancel" data-allow-key="${H.key}">${x(b("cancel"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-clear" data-allow-action="clear" data-allow-key="${H.key}">${x(b("displayAllowAllBtn"))}</button>
        `:`
          <button type="button" class="admin-dsp2-allow-btn" data-allow-action="edit" data-allow-key="${H.key}">${x(b("displayEditAllowlistTitle"))}</button>
        `}
      </div>`}function F(H){return b(H==="Color"?"displayLabelColor":H==="FontFamily"?"displayLabelFontFamily":H==="Layout"?"displayLabelLayout":"displayLabelOption")}function U(H,z){if(H.kind!=="slider"&&H.kind!=="size"||!u(H))return"";let J=$[H.key],se=z[1]!=null?z[1]:J.min,fe=z[2]!=null?z[2]:J.max,ve=E(H.key),he=(we,$e,Te,Se)=>`
        <label class="admin-dsp2-band-cell">
          <span class="admin-ui-monolabel">${x(b(we))}</span>
          <span class="admin-dsp2-band-input">
            <input type="number" data-num-key="${H.key}" data-num-index="${$e}" ${Se}
              value="${x(String(Te))}" />
            ${J.unit?`<span>${J.unit}</span>`:""}
          </span>
        </label>`;return`
      <div class="admin-dsp2-band">
        ${he("displayMinAudience",1,se,`min="${J.min}" max="${J.max}" step="${ve}"`)}
        ${he("displayMaxAudience",2,fe,`min="${J.min}" max="${J.max}" step="${ve}"`)}
        ${H.kind==="size"?`<p class="admin-dsp2-band-note">${x(b("displaySizeBandNote"))}</p>`:he("mlStep","step",ve,'min="0.1" step="0.1"')}
      </div>`}function V(H){let z=u(H),J=x(b(H.labelKey)+" \xB7 "+b("displayColAudience")),se=x(b(z?"displayCustomizable":"displayLocked")),fe=H.fixed?`disabled aria-disabled="true" data-fixed-toggle="${H.key}"`:`data-toggle-key="${H.key}"`;return`
      <button type="button" class="admin-dsp2-pill ${z?"is-on":""}" ${fe}
        aria-pressed="${z?"true":"false"}" aria-label="${J}">
        <span class="admin-dsp2-pill-track" aria-hidden="true"><span class="admin-dsp2-pill-thumb"></span></span>
        <span class="admin-dsp2-pill-label">${se}</span>
      </button>`}function oe(H){let z=L.options&&L.options[H.key]||[!1,"","",""],J=u(H),se=H.kind==="color"&&J?'<div class="admin-dsp2-row-ext admin-color-palette" data-row-ext="Color" data-admin-color-palette></div>':"";return`
      <div class="admin-dsp2-row ${J?"is-on":"is-off"} ${H.fixed?"is-fixed":""}" data-row-key="${H.key}">
        <div class="admin-dsp2-cell-label">
          <div class="admin-dsp2-cell-label-name">${x(b(H.labelKey))}</div>
          <div class="admin-dsp2-cell-badges" data-row-badges>${a(H)}</div>
        </div>
        <div class="admin-dsp2-cell-center">
          <div class="admin-dsp2-picker" data-picker-host>${C(H,z)}</div>
          <div class="admin-dsp2-band-host" data-band-host>${U(H,z)}</div>
        </div>
        <div class="admin-dsp2-cell-toggle">${V(H)}</div>
      </div>${se}`}function W(){let H=document.getElementById("dsp2-rows");if(H){if(!L.options){H.innerHTML=`${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):x(b("loading"))}`;return}H.innerHTML=s.map(oe).join(""),q(),te()}}function R(){let H=m("Color");return[...new Set((H.length?H:D).map(z=>"#"+String(z).replace(/^#/,"").toUpperCase()).filter(z=>/^#[0-9A-F]{6}$/.test(z)))]}function h(H){let z=H.slice(1).match(/.{2}/g).map(J=>{let se=parseInt(J,16)/255;return se<=.04045?se/12.92:((se+.055)/1.055)**2.4});return z[0]*.2126+z[1]*.7152+z[2]*.0722>.179?"var(--slate-950)":"var(--color-white)"}function k(H,z="error"){L.paletteNotice={message:H,type:z};let J=document.querySelector("[data-palette-feedback]");J&&(J.textContent=H,J.classList.toggle("is-error",z==="error"))}function j(H,z=!0){let J=document.querySelector("[data-admin-color-palette]"),se=J?.querySelector("[data-palette-preview-text]");!se||!/^#[0-9A-F]{6}$/i.test(H)||(L.palettePreview=H.toUpperCase(),se.style.color=H,J.querySelector("[data-palette-preview-code]").textContent=H.toUpperCase(),J.querySelectorAll("[data-palette-preview]").forEach(fe=>{let ve=fe.dataset.palettePreview===H.toUpperCase();fe.setAttribute("aria-pressed",String(ve)),fe.closest(".admin-color-palette-chip").classList.toggle("is-previewing",ve)}),z&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(se.getAnimations().forEach(fe=>fe.cancel()),se.animate([{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.7,.2,1)"})))}function q(){let H=document.querySelector("[data-admin-color-palette]");if(!H||!L.options)return;let z=R(),J=(L.options.ViewerColorPicker||[!0])[0]!==!1,se=L.paletteBusy?"disabled":"",fe=L.palettePreview||z[0],ve=x(L.paletteDraft),he=L.paletteNotice;H.setAttribute("aria-busy",String(L.paletteBusy)),H.innerHTML=`
      <div class="admin-color-palette-head">
        <div>
          <h3 class="admin-color-palette-title">${x(b("viewerPaletteTitle"))}</h3>
          <p class="admin-color-palette-note">${x(b("viewerPaletteHint"))}</p>
        </div>
        <span class="admin-color-palette-count"><strong data-palette-count>${z.length}</strong><span>${x(b("viewerPaletteCountUnit"))}</span></span>
      </div>
      <div class="admin-color-palette-body">
        <div class="admin-color-palette-editor">
          <div class="admin-color-palette-list">
            ${z.map((we,$e)=>`<div class="admin-color-palette-chip" style="--palette-color:${we};--palette-ink:${h(we)}">
              <button type="button" class="admin-color-palette-sample" data-palette-preview="${we}"
                aria-label="${x(b("viewerPalettePreviewColor",{color:we}))}" aria-pressed="${we===fe}" ${se}>
                <span class="admin-color-palette-number" aria-hidden="true">${String($e+1).padStart(2,"0")}</span>
                <span class="admin-color-palette-tick" aria-hidden="true">\u2713</span>
              </button>
              <code>${we}</code>
              <button type="button" class="admin-color-palette-remove" data-palette-remove="${we}" ${z.length<=1?"disabled":se}
                aria-label="${x(b("viewerPaletteRemove",{color:we}))}"><span aria-hidden="true">\xD7</span></button>
            </div>`).join("")}
          </div>
          <div class="admin-color-palette-compose">
            <label class="admin-color-palette-compose-label" for="adminPaletteHex">${x(b("viewerPaletteAdd"))}</label>
            <div class="admin-color-palette-add">
              <label class="admin-color-palette-picker">
                <span class="sr-only">${x(b("viewerCustomColor"))}</span>
                <input type="color" value="${/^#[0-9A-F]{6}$/i.test(L.paletteDraft)?ve:"#38bdf8"}" data-palette-picker ${se} />
              </label>
              <input id="adminPaletteHex" class="admin-color-palette-code" type="text" data-palette-hex value="${ve}"
                ${L.paletteInvalid?'aria-invalid="true"':""}
                placeholder="#RRGGBB" maxlength="7" spellcheck="false" autocomplete="off" ${se} />
              <button type="button" class="admin-color-palette-add-btn" data-palette-add ${z.length>=64?"disabled":se}>
                <span aria-hidden="true">\uFF0B</span> ${x(b("viewerPaletteAdd"))}
              </button>
            </div>
            <p class="admin-color-palette-note">${x(b(z.length>=64?"viewerPaletteLimit":"viewerPaletteMinimum"))}</p>
            <p class="admin-color-palette-feedback ${he?.type==="error"?"is-error":""}" data-palette-feedback role="status" aria-live="polite">${he?x(he.message):""}</p>
          </div>
        </div>
        <aside class="admin-color-palette-aside">
          <div class="admin-color-palette-stage">
            <div class="admin-color-palette-stage-head"><span>${x(b("viewerPalettePreview"))}</span><span class="admin-color-palette-stage-dot" aria-hidden="true"></span></div>
            <div class="admin-color-palette-stage-content"><span data-palette-preview-text>${x(b("viewerPreviewSample"))}</span></div>
            <div class="admin-color-palette-stage-foot"><span data-palette-preview-code>${fe}</span><span aria-hidden="true">\u2192</span></div>
          </div>
          <p class="admin-color-palette-note admin-color-palette-preview-hint">${x(b("viewerPalettePreviewHint"))}</p>
          <label class="admin-color-palette-policy">
            <span><strong>${x(b("viewerPaletteAllowPicker"))}</strong>
              <span class="admin-color-palette-note">${x(b("viewerPaletteAllowPickerHint"))}</span></span>
            <span class="admin-color-palette-switch">
              <input type="checkbox" data-viewer-color-picker ${J?"checked":""} ${se} />
              <span class="admin-color-palette-switch-track" aria-hidden="true"></span>
            </span>
          </label>
          <div class="admin-color-palette-sync" role="status"><span aria-hidden="true"></span><span data-palette-sync-status>${x(b("viewerPaletteSync"))}</span></div>
        </aside>
      </div>`,j(fe,!1)}async function K(H,z){if(L.paletteBusy)return;let J=document.querySelector("[data-admin-color-palette]");L.paletteBusy=!0,J.setAttribute("aria-busy","true"),J.querySelector("[data-palette-sync-status]").textContent=b("viewerPaletteSaving"),J.querySelectorAll("input, button").forEach(ve=>{ve.disabled=!0});let se=await Ie("Color",H);L.paletteBusy=!1,L.paletteNotice={type:se?"success":"error",message:b(se?"viewerPaletteSaved":"updateFailed")},se&&z&&(L.palettePreview=z),q(),(z&&se?J.querySelector(`[data-palette-preview="${z}"]`):J.querySelector("[data-palette-hex]"))?.focus({preventScroll:!0})}function Z(H,z){let J=L.options&&L.options[H];return J&&J[3]!=null?J[3]:z}function te(){let H=document.querySelector("[data-preview-stage]"),z=document.querySelector("[data-preview-pill='1']"),J=document.querySelector("[data-preview-pill='2']"),se=document.querySelector("[data-preview-foot-l]"),fe=document.querySelector("[data-preview-foot-r]");if(!H||!z||!J||!L.options)return;let ve=Number(Z("FontSize",32)),he=Number(Z("Opacity",92)),we=Number(Z("Speed",1)),$e="#"+String(e("Color")||Z("Color","7DD3FC")).replace(/^#/,""),Te=String(e("FontFamily")||Z("FontFamily","NotoSansTC")),Se=String(Z("Layout","scroll")),Fe=Math.min(ve,36),Oe=Math.max(0,Math.min(100,he))/100,He=window.AdminThemes&&window.AdminThemes.activeStyles&&window.AdminThemes.activeStyles()||{},Ge=He.textStroke?Math.max(0,Math.min(6,Number(He.strokeWidth)||0)):0,Ze=/^#[0-9a-fA-F]{3,8}$/.test(String(He.strokeColor||""))?He.strokeColor:"#000000",nt=He.textShadow?Math.max(0,Math.min(40,Number(He.shadowBlur)||0)):0;z.style.fontSize=Fe+"px",z.style.color=$e,z.style.opacity=Oe.toFixed(2),z.style.fontFamily=Te+", system-ui, sans-serif",z.style.webkitTextStroke=Ge?`${Ge}px ${Ze}`:"",z.style.paintOrder=Ge?"stroke fill":"",z.style.textShadow=nt?`0 0 ${nt}px ${$e}`:"none",J.style.fontSize=(Fe*.78).toFixed(0)+"px",J.style.opacity=(Oe*.9).toFixed(2),J.style.fontFamily=Te+", system-ui, sans-serif",H.dataset.layout=Se,se&&(se.textContent=`${n(Se)} \xB7 ${ve}px \xB7 ${(+we).toFixed(1)}\xD7`),fe&&(fe.textContent=b("displayOpacitySuffix",{n:Math.round(he)}))}let ie=["Color","ViewerColorPicker","FontFamily"];function ce(H){ie.includes(H)&&window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh()}async function me(H,z){try{let J=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:H,enabled:!!z})});if(!J.ok)throw new Error("toggle "+J.status);Array.isArray(L.options[H])||(L.options[H]=[!1,"","",""]),L.options[H][0]=!!z,z||delete L.allowlistEdit[H],W(),ce(H),H==="ViewerColorPicker"?document.querySelector("[data-viewer-color-picker]")?.focus({preventScroll:!0}):document.querySelector(`[data-toggle-key="${H}"]`)?.focus({preventScroll:!0});let se=s.find(ve=>ve.key===H),fe=H==="ViewerColorPicker"?b("viewerPaletteAllowPicker"):se?b(se.labelKey):H;window.showToast&&window.showToast(`${fe} ${b("settingsUpdated")}`,!0)}catch(J){console.warn("[admin-display] toggle failed:",J),window.showToast&&window.showToast(b("updateFailed"),!1),await Q(),W()}}async function _e(H,z,J){try{let se=J;if(H==="Color"){let ve=String(se).replace(/^#/,"");if(!/^[0-9A-Fa-f]{6}$/.test(ve)){window.showToast&&window.showToast(b("colorFormatError"),!1);return}se=ve.toUpperCase()}else if(H==="Opacity"||H==="FontSize"||H==="Speed"){se=H==="Speed"?parseFloat(se):parseInt(se,10);let ve=$[H];if(Number.isNaN(se)||ve&&(se<ve.min||se>ve.max)){window.showToast&&window.showToast(`${H} ${ve.min}\u2013${ve.max}`,!1);return}}let fe=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:H,value:se,index:z})});if(!fe.ok)throw new Error("update "+fe.status);Array.isArray(L.options[H])||(L.options[H]=[!1,"","",""]),L.options[H][z]=se,xe(H),te(),ce(H)}catch(se){console.warn("[admin-display] update failed:",se),window.showToast&&window.showToast(b("updateFailed"),!1)}}async function Ie(H,z){try{let J=await window.csrfFetch(`/admin/options/${encodeURIComponent(H)}/allowlist`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({allowlist:z})});if(!J.ok)throw new Error("allowlist "+J.status);let se=await J.json().catch(()=>({}));se&&Array.isArray(se.option)?L.options[H]=se.option:Array.isArray(L.options[H])&&(L.options[H][1]=z.slice()),xe(H),te(),ce(H);let fe=w(H).length||0,ve=H==="Color"?b("settingsUpdated"):z.length>0?b("displayAllowlistToastPartial",{key:H,n:z.length,total:fe}):b("displayAllowlistToastAll",{key:H});return H!=="Color"&&window.showToast&&window.showToast(ve,!0),!0}catch(J){return console.warn("[admin-display] allowlist failed:",J),H!=="Color"&&window.showToast&&window.showToast(b("updateFailed"),!1),!1}}function xe(H){let z=document.querySelector(`#${c} [data-row-key="${H}"]`);if(!z||!L.options)return;let J=s.find(he=>he.key===H);if(!J)return;let se=L.options[H]||[!1,"","",""],fe=se[3],ve=z.querySelector("[data-row-badges]");if(ve&&(ve.innerHTML=a(J)),g(H)||J.kind==="theme"){let he=z.querySelector("[data-picker-host]");he&&(he.innerHTML=C(J,se));return}if(H==="FontSize"){z.querySelectorAll(`[data-chip-key="${H}"]`).forEach(we=>{let $e=String(we.getAttribute("data-chip-value"))===String(fe??"");we.classList.toggle("is-active",$e),we.setAttribute("aria-pressed",$e?"true":"false")});let he=z.querySelector("[data-band-host]");he&&!he.contains(document.activeElement)&&(he.innerHTML=U(J,se))}if(J.kind==="slider"){let he=$[H],we=Number(fe??he.min),$e=(we-he.min)/Math.max(1e-6,he.max-he.min)*100,Te=z.querySelector(".admin-dsp2-slider-fill"),Se=z.querySelector(".admin-dsp2-slider-thumb");Te&&(Te.style.width=$e.toFixed(2)+"%"),Se&&(Se.style.left=`calc(${$e.toFixed(2)}% - 8px)`);let Fe=z.querySelector(".admin-dsp2-range");Fe&&document.activeElement!==Fe&&(Fe.value=String(we));let Oe=z.querySelector(".admin-dsp2-num");Oe&&document.activeElement!==Oe&&(Oe.value=String(we));let He=z.querySelector("[data-band-host]");He&&!He.contains(document.activeElement)&&(He.innerHTML=U(J,se))}}async function Q(){try{let H=await fetch("/get_settings",{credentials:"same-origin"});if(!H.ok)throw new Error(H.status);L.options=await H.json()}catch(H){console.warn("[admin-display] /get_settings failed:",H),L.options=L.options||{}}}async function ne(){try{let H=await fetch("/fonts",{credentials:"same-origin"});if(!H.ok)throw new Error(H.status);let z=await H.json();L.fonts=Array.isArray(z)?z:z.fonts||[],window.AdminThemes?.setFontOptions?.(L.fonts)}catch{L.fonts=["NotoSansTC","Inter"]}}function le(){if(!L.options){window.showToast&&window.showToast(b("loading"),!1);return}let H={exported_at:new Date().toISOString(),app_version:window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",options:L.options},z=new Blob([JSON.stringify(H,null,2)],{type:"application/json"}),J=URL.createObjectURL(z),se=document.createElement("a");se.href=J,se.download=`danmu-display-settings-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(se),se.click(),document.body.removeChild(se),URL.revokeObjectURL(J),window.showToast&&window.showToast(b("displayExportDone"),!0)}let re=["Opacity","FontSize","Speed","Color","FontFamily","Layout"],pe=["Color","FontFamily","Layout"];function ue(){let H=window.DANMU_CONFIG?.settingDefaults||{},z=window.DANMU_CONFIG?.settingRanges||{},J=[];for(let se of re){let fe=H[se];if(!Array.isArray(fe)||fe.length<4)return null;if(J.push({url:"/admin/Set",body:{key:se,enabled:!!fe[0]}}),pe.includes(se)){if(fe[3]!==""&&fe[3]!=null){let ve=se==="Color"?String(fe[3]).replace(/^#/,"").toUpperCase():fe[3];J.push({url:"/admin/update",body:{type:se,value:ve,index:3}})}}else{let ve=z[se];if(!ve)return null;let he=we=>Math.min(ve.max,Math.max(ve.min,Number(we)));J.push({url:"/admin/update",body:{type:se,value:ve.min,index:1}}),J.push({url:"/admin/update",body:{type:se,value:ve.max,index:2}}),J.push({url:"/admin/update",body:{type:se,value:he(fe[3]),index:3}})}}return J}async function ge(){if(!await window.HudConfirm?.open({icon:"\u21A9",title:b("displayRevertConfirmTitle"),subtitle:b("cfmSubRevertDefaults"),severity:"danger",body:b("displayRevertConfirm"),confirmLabel:b("displayDeployRevert")}))return;let z=!1;try{let J=ue();if(!J)throw new Error("server defaults unavailable");for(let se of J){let fe=await window.csrfFetch(se.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(se.body)});if(!fe||!fe.ok)throw new Error(`${se.url} ${fe?fe.status:"?"}`)}}catch(J){z=!0,console.warn("[admin-display] revert failed:",J)}await Q(),W(),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh(),window.showToast&&window.showToast(b(z?"updateFailed":"displayRevertDone"),!z)}function Ee(H){H.addEventListener("click",z=>{let J=z.target.closest("[data-palette-preview]");if(J){j(J.dataset.palettePreview);return}let se=z.target.closest("[data-palette-remove]");if(se){let Te=R();if(Te.length>1){let Se=Te.filter(Fe=>Fe!==se.dataset.paletteRemove);K(Se,Se.includes(L.palettePreview)?L.palettePreview:Se[0])}return}if(z.target.closest("[data-palette-add]")){let Te=H.querySelector("[data-palette-hex]"),Se=String(Te.value).trim().replace(/^#/,"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(Se)){L.paletteInvalid=!0,Te.setAttribute("aria-invalid","true"),k(b("colorFormatError"));return}let Fe=R();if(Fe.includes("#"+Se)){k(b("viewerPaletteDuplicate"));return}Fe.length<64&&K([...Fe,"#"+Se],"#"+Se);return}let fe=z.target.closest("[data-toggle-key]");if(fe){let Te=fe.getAttribute("data-toggle-key"),Se=!!(L.options[Te]||[])[0];me(Te,!Se);return}let ve=z.target.closest("[data-theme-opt]");if(ve){let Te=ve.closest("[data-theme-seg]");Te&&window.AdminThemes&&window.AdminThemes.setSeg&&window.AdminThemes.setSeg(Te.getAttribute("data-theme-seg"),ve.getAttribute("data-theme-opt"));return}let he=z.target.closest("[data-allow-action]");if(he){let Te=he.getAttribute("data-allow-action"),Se=he.getAttribute("data-allow-key");if(!Se)return;if(Te==="edit"){let Fe=m(Se).map(Oe=>d(Se,Oe));L.allowlistEdit[Se]=new Set(Fe.length?Fe:w(Se)),xe(Se);return}if(Te==="cancel"){delete L.allowlistEdit[Se],xe(Se);return}if(Te==="clear"){delete L.allowlistEdit[Se],Ie(Se,[]);return}if(Te==="apply"){let Fe=L.allowlistEdit[Se]||new Set,Oe=w(Se),He=Array.from(Fe),Ge=Oe.length>0&&He.length===Oe.length&&Oe.every(Ze=>Fe.has(Ze));delete L.allowlistEdit[Se],Ie(Se,Ge?[]:He);return}}let we=z.target.closest("[data-allow-key][data-allow-value]");if(we){let Te=we.getAttribute("data-allow-key"),Se=L.allowlistEdit[Te];if(Se){let Fe=d(Te,we.getAttribute("data-allow-value"));Se.has(Fe)?Se.delete(Fe):Se.add(Fe),xe(Te)}return}let $e=z.target.closest("[data-chip-key]");if($e){let Te=$e.getAttribute("data-chip-key"),Se=$e.getAttribute("data-chip-value");H.querySelectorAll(`[data-chip-key="${Te}"]`).forEach(Fe=>Fe.classList.remove("is-active")),$e.classList.add("is-active"),_e(Te,3,Se);return}if(z.target.closest("#dsp2-revert")){ge();return}if(z.target.closest("#dsp2-export")){le();return}}),H.addEventListener("keydown",z=>{z.key==="Enter"&&z.target.matches("[data-palette-hex]")&&!z.isComposing&&(z.preventDefault(),H.querySelector("[data-palette-add]")?.click())}),H.addEventListener("change",z=>{let J=z.target;if(!J)return;if(J.matches("[data-viewer-color-picker]")){J.disabled=!0,me("ViewerColorPicker",J.checked);return}if(J.closest("[data-vi-toggle]")){Re({enabled:J.checked});return}if(J.closest("[data-vi-ext]")){let we=Array.from(H.querySelectorAll("[data-vi-ext]")).filter($e=>$e.checked).map($e=>$e.getAttribute("data-vi-ext"));Re({extensions:we});return}if(J.id==="viewer-images-hosts"){Re({hosts:J.value.split(/[\s,]+/).filter(Boolean)});return}if(J.classList&&J.classList.contains("admin-dsp2-range")){_e(J.getAttribute("data-range-key"),3,J.value);return}let se=J.getAttribute("data-num-key");if(!se)return;let fe=J.getAttribute("data-num-index");if(fe==="step"){A(se,J.value);let we=J.closest("[data-row-key]"),$e=s.find(Se=>Se.key===se),Te=we&&we.querySelector("[data-band-host]");Te&&$e&&(Te.innerHTML=U($e,L.options[se]||[])),xe(se);return}let ve=parseInt(fe,10);if(Number.isNaN(ve))return;let he=J.value;se==="Color"&&(he=String(he).replace(/^#/,"").toUpperCase()),_e(se,ve,he)}),H.addEventListener("input",z=>{let J=z.target;if(J){if(J.matches("[data-palette-picker]")){L.paletteDraft=J.value.toUpperCase(),L.paletteInvalid=!1;let se=H.querySelector("[data-palette-hex]");se.value=L.paletteDraft,se.removeAttribute("aria-invalid"),k("","success"),j(L.paletteDraft);return}if(J.matches("[data-palette-hex]")){L.paletteDraft=J.value,L.paletteInvalid=!1;let se=J.value.replace(/^#/,"");J.removeAttribute("aria-invalid"),k("","success"),/^[0-9a-fA-F]{6}$/.test(se)&&(H.querySelector("[data-palette-picker]").value="#"+se,j("#"+se));return}if(J.classList&&J.classList.contains("admin-dsp2-range")){let se=J.getAttribute("data-range-key"),fe=$[se],ve=Number(J.value),he=(ve-fe.min)/Math.max(1e-6,fe.max-fe.min)*100,we=J.closest("[data-row-key]");if(we){let $e=we.querySelector(".admin-dsp2-slider-fill"),Te=we.querySelector(".admin-dsp2-slider-thumb");$e&&($e.style.width=he.toFixed(2)+"%"),Te&&(Te.style.left=`calc(${he.toFixed(2)}% - 8px)`);let Se=we.querySelector(".admin-dsp2-num");Se&&(Se.value=String(ve))}Array.isArray(L.options[se])&&(L.options[se][3]=ve),te();return}if(J.classList&&J.classList.contains("admin-dsp2-num")){let se=J.getAttribute("data-num-key"),fe=parseInt(J.getAttribute("data-num-index"),10);if(Number.isNaN(fe)||!Array.isArray(L.options[se]))return;L.options[se][fe]=J.type==="number"?Number(J.value):J.value,te()}}})}function Ae(H){H.addEventListener("click",z=>{let J=z.target.closest("[data-dl-step]");if(J){let fe=J.closest("[data-dl-stepper]");if(!fe)return;let ve=fe.getAttribute("data-dl-stepper"),he=Number(Ne[ve]??0);je(ve,he+Number(J.getAttribute("data-dl-step")));return}let se=z.target.closest("[data-dl-opt]");if(se){let fe=se.closest("[data-dl-seg]");if(!fe)return;let ve=fe.getAttribute("data-dl-seg"),he=se.getAttribute("data-dl-opt");je(ve,["safe_area","poll_vote_opacity"].indexOf(ve)!==-1?Number(he):he)}}),H.addEventListener("change",z=>{let J=z.target.closest("[data-dl-toggle]");if(J){je(J.getAttribute("data-dl-toggle"),J.checked);return}let se=z.target.closest("[data-dl-range]");se&&je(se.getAttribute("data-dl-range"),Number(se.value))}),H.addEventListener("input",z=>{let J=z.target.closest("[data-dl-range]");if(!J)return;let se=J.getAttribute("data-dl-range"),fe=H.querySelector(`[data-dl-value="${se}"]`);fe&&(fe.textContent=J.value+"%")})}let Be=null,Me=null,Ce={},De=0,X="",ae=H=>(H&&H.hosts||[]).join(`
`);function G(){return Object.assign({},Be||{},Me||{},Ce)}function Y(){let H=document.getElementById(c);if(!H||!Be)return;let z=G(),J=H.querySelector("[data-vi-toggle]");J&&(J.checked=!!z.enabled),ee(H,!!z.enabled);let se=H.querySelector("#viewer-images-hosts"),fe=Me&&"hosts"in Me||"hosts"in Ce;se&&!fe&&document.activeElement!==se&&se.value===X&&(se.value=ae(Be),X=se.value);let ve=z.extensions||[];H.querySelectorAll("[data-vi-ext]").forEach(he=>{he.checked=ve.indexOf(he.getAttribute("data-vi-ext"))!==-1})}function ee(H,z){H.querySelectorAll("[data-vi-row]").forEach(J=>{J.style.display=z?"":"none"})}async function de(H){try{let z=await H(),J=null;try{J=await z.json()}catch{J=null}return{ok:!!(z.ok&&J),body:J}}catch(z){return console.warn("[admin-display] viewer-images request failed:",z),{ok:!1,body:null}}}async function ke(){let H=De,z=await de(()=>fetch("/admin/viewer-images",{credentials:"same-origin"})),J=!Me&&!Object.keys(Ce).length;z.ok&&J&&H===De&&(Be=z.body,Y())}function Pe(H){let z=H&&H.code;return z==="invalid_host"?b("viErrInvalidHost",{host:String(H.detail||"")}):z==="too_many_hosts"?b("viErrTooManyHosts",{max:H.max}):b("updateFailed")}function Re(H){De+=1;let z=document.getElementById("viewer-images-hosts");if("hosts"in H&&z&&(X=z.value),"enabled"in H){let J=document.getElementById(c);J&&ee(J,!!H.enabled)}Object.assign(Ce,H),Me||Ue()}async function Ue(){if(Me||!Object.keys(Ce).length)return;let H=Ce;Ce={},Me=H;let z=await de(()=>window.csrfFetch("/admin/viewer-images",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(H)}));if(Me=null,z.ok){Be=z.body,Y(),Ue();return}let J=Ce;Ce={},window.showToast&&window.showToast(Pe(z.body),!1),("hosts"in H||"hosts"in J)&&(X=null),Y(),ke()}let Ne={};function qe(){let H=document.getElementById(v);H&&Object.entries(Ne).forEach(([z,J])=>{let se=H.querySelector(`[data-dl-value="${z}"]`);se&&(se.textContent=z==="max_tracks"?Number(J)===0?b("dlMaxTracksAuto"):String(J):String(J)+"%");let fe=H.querySelector(`[data-dl-range="${z}"]`);fe&&document.activeElement!==fe&&(fe.value=String(J));let ve=H.querySelector(`[data-dl-toggle="${z}"]`);ve&&(ve.checked=!!J);let he=H.querySelector(`[data-dl-seg="${z}"]`);he&&he.querySelectorAll("[data-dl-opt]").forEach(we=>{let $e=we.getAttribute("data-dl-opt")===String(J);we.classList.toggle("is-active",$e),we.setAttribute("aria-pressed",$e?"true":"false")})})}async function Le(){try{let H=await fetch("/admin/display-layer",{credentials:"same-origin"});if(!H.ok)throw new Error("HTTP "+H.status);Ne=await H.json(),qe()}catch(H){let z=document.getElementById(v);z&&delete z.dataset.loaded,console.warn("[admin-display] display-layer fetch failed:",H)}}async function je(H,z){let J=Ne[H];Ne[H]=z,qe();try{let se=await window.csrfFetch("/admin/display-layer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[H]:z})});if(!se.ok)throw new Error("display-layer "+se.status);Ne=await se.json(),qe()}catch(se){Ne[H]=J,qe(),console.warn("[admin-display] display-layer update failed:",se),window.showToast&&window.showToast(b("updateFailed"),!1)}}let Ke=!1;async function Ve(){let H=document.getElementById("sec-viewer-config-limits");if(!H||Ke)return;Ke=!0;let z=(J,se)=>{let fe=H.querySelector(J);fe&&(fe.textContent=se==null?"\u2014":String(se))};try{let J=await fetch("/admin/metrics",{credentials:"same-origin"});if(!J.ok)return;let se=await J.json(),fe=se.rate_limits&&se.rate_limits.fire||{},ve=se.rate_limits&&se.rate_limits.totals||{},he=Math.max(1,(se.server_time||0)-(se.server_started_at||0)),we=(fe.hits||0)/he;z("[data-vc-avg-rate]",we.toFixed(2)+"/s"),z("[data-vc-throttled]",fe.violations||0),z("[data-vc-blocked]",ve.locked_sources||0)}catch{}finally{Ke=!1}}function ze(){M.forEach(H=>{let z=document.getElementById(H);z&&z.setAttribute("data-admin-ui-replaced","1")})}function Je(){let H=null;T.forEach(z=>{let J=document.getElementById(z);J&&(H&&H.parentElement===J.parentElement&&H.nextElementSibling!==J&&H.after(J),H=J)})}let We=null;function Ye(){let H=window.ServerI18n&&window.ServerI18n.currentLang;if(!H||H===We)return;let z=We===null;if(We=H,z)return;let J=document.createElement("div"),se=document.getElementById(c);se&&(J.innerHTML=l(),se.replaceChildren(...J.firstElementChild.childNodes),W(),X="",Y());let fe=document.getElementById(v);if(fe){let ve=fe.open;J.innerHTML=i(),fe.replaceChildren(...J.firstElementChild.childNodes),fe.open=ve,qe()}}function Qe(){if(document.getElementById(f))return;let H=document.getElementById("settings-grid");if(!H)return;function z(se,fe,ve,he,we,$e){let Te=$e?"var(--color-crimson, #f87171)":"var(--color-text-strong)";return'<div class="admin-vc-limit-row"><div class="admin-vc-limit-row__label"><div class="admin-vc-limit-row__zh">'+se+'</div></div><div class="admin-vc-limit-row__value" style="color:'+Te+'">'+ve+'<span class="admin-vc-limit-row__unit">'+(he||"")+"</span></div>"+(we?'<div class="admin-vc-limit-row__hint">'+we+"</div>":"")+"</div>"}let J=document.createElement("details");J.id=f,J.className="admin-dsp2-fold lg:col-span-2",J.innerHTML='<summary class="admin-ui-page-title">'+x(b("displayContentLimitsTitle"))+'</summary><div class="admin-vc-limits-grid"><div class="admin-vc-limit-card">'+z(x(b("displayMsgLenLabel")),"","<span data-vc-msg-len>100</span>",x(b("displayMsgLenUnit")),x(b("displayMsgLenHint")))+z(x(b("displayNickLenLabel")),"","<span data-vc-nick-len>12</span>",x(b("displayNickLenUnit")),x(b("displayNickLenHint")))+z(x(b("displayDedupLabel")),"",x(b("displayDedupValue")),"",x(b("displayDedupHint")))+z(x(b("displayProfanityLabel")),"",x(b("displayProfanityDefaultValue")),"",x(b("displayProfanityHint")))+'</div><div class="admin-vc-limit-status"><span class="admin-vc-limit-status__label">'+x(b("displayStatSinceStart"))+'</span><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+x(b("displayStatAvgRate"))+'</span><span class="admin-vc-limit-status__metric-val" data-vc-avg-rate>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+x(b("displayStatThrottled"))+'</span><span class="admin-vc-limit-status__metric-val is-amber" data-vc-throttled>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+x(b("displayStatLockedNow"))+'</span><span class="admin-vc-limit-status__metric-val is-crimson" data-vc-blocked>\u2014</span></div><span class="admin-vc-limit-status__spacer"></span><a href="#/history/audit" class="admin-vc-limit-status__detail">'+x(b("displayAuditLogLink"))+"</a></div></div>",H.appendChild(J),Je()}let Xe=!1;function et(H){let z=document.getElementById("settings-grid");if(!z)return;let J=H==="viewer"&&!Xe;if(Xe=H==="viewer",!(!Xe&&H!=="overlay")){if(Ye(),document.getElementById(v)||(z.insertAdjacentHTML("beforeend",i()),Ae(document.getElementById(v))),H==="overlay"){let se=document.getElementById(v);se.dataset.loaded||(se.dataset.loaded="1",Le());return}!J&&document.getElementById(c)||(document.getElementById(c)||(z.insertAdjacentHTML("beforeend",l()),Ee(document.getElementById(c)),Qe(),ze(),ke()),document.getElementById("sec-themes")?window.AdminThemes?.refresh():window.AdminThemes?.init(),Je(),Ve(),Promise.all([Q(),ne()]).then(W))}}function tt(){if(!window.DANMU_CONFIG?.session?.logged_in)return;document.addEventListener("admin-route-mount",({detail:z})=>et(z.route)),document.addEventListener("admin-undo-applied",({detail:z})=>{let J=z&&z.area;J==="style"?Promise.all([Q(),ne()]).then(W):J==="viewer-images"?ke():J==="display-layer"&&Le()}),document.addEventListener("admin-themes-changed",()=>{xe("stroke"),xe("shadow"),xe("Color"),xe("FontFamily"),te()});let H=document.querySelector(".admin-dash-grid");document.getElementById("settings-grid")&&et(H?.dataset.activeRoute||"viewer")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",tt):tt()})()});var Ct=be(()=>{(function(){"use strict";let c=window.AdminUtils.escapeHtml;function v(){return`
                    <div class="admin-dash-grid" data-active-route="live">
                        <aside class="admin-dash-sidebar" aria-label="Admin navigation">
                            <!-- 2026-09-06 \u8A2D\u8A08\u7A3F 06\uFF1A\u5074\u6B04\u9802\u7AEF\uFF1D app icon 28px \uFF0B
                                 \u300CDanmu Fire\u300D15px 700\u3002\u539F\u672C\u662F 28px \u7684 Bebas \u5168\u5927\u5BEB
                                 \u9752\u8272\u5927\u6A19\uFF0B\u7B49\u5BEC\u300CADMIN \xB7 v5.4.0\u300D\u526F\u6A19\uFF0C\u5169\u884C\u52A0\u8D77\u4F86\u4F54\u6389
                                 \u5074\u6B04\u6700\u4E0A\u9762 70px\uFF0C\u537B\u53EA\u5728\u8AAA\u4E00\u4EF6\u6240\u6709\u4EBA\u90FD\u5DF2\u7D93\u77E5\u9053\u7684\u4E8B\u3002
                                 \u7248\u672C\u865F\u79FB\u5230\u300C\u7CFB\u7D71\u300D\u9801\uFF08\u8A2D\u8A08\u7A3F 08 \xB7 S1\uFF09\u3002 -->
                            <div class="admin-dash-brand">
                                <img class="admin-dash-brand-icon" src="/static/icon.png" alt="" width="28" height="28" />
                                <span class="admin-dash-brand-name">Danmu Fire</span>
                            </div>
                            <nav class="admin-dash-nav" role="tablist" aria-label="Admin pages">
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

                                <!-- \u7CFB\u7D71\uFF1A\u8207\u6D3B\u52D5\u7576\u4E0B\u7121\u95DC\u7684\u7DAD\u904B\u3002\u5371\u96AA\u64CD\u4F5C\u96C6\u4E2D\u5728\u5099\u4EFD\u8207\u9084\u539F\u9801\u6700\u5E95\u3002 -->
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
                                    <span data-i18n="adminNavHistory">\u7D00\u9304\u8207\u532F\u51FA</span>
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
                                        <span data-i18n="adminRouteTitle_overlay">${c(ServerI18n.t("adminRouteTitle_overlay"))}</span> \xB7 <span data-overlay-pill-state>\u2014</span>
                                        <span class="admin-dash-broadcast-go" aria-hidden="true">\u2192</span>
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
                                 \u7528\u7684\u56DE\u9867\uFF0C\u5BB6\u5728\u300C\u7D00\u9304\u8207\u532F\u51FA \u203A \u64CD\u4F5C\u7D00\u9304\u300D\u3002 -->
                        </div>
                    </div>
                `}window.AdminShell={html:v}})()});var Bt=be(()=>{document.addEventListener("DOMContentLoaded",()=>{function c(){let g=document.querySelector('meta[name="csrf-token"]');return g&&g.content||""}let f=(window.DANMU_CONFIG||{}).session||{logged_in:!1};function T(g,m={}){let w={credentials:"same-origin",...m},d=new Headers(m.headers||{});return d.set("X-CSRF-Token",c()),w.headers=d,fetch(g,w)}window.csrfFetch=T;let M=5e3,x={at:0,data:null,promise:null};function B(){return x.data&&Date.now()-x.at<M}function $(){return B()?Promise.resolve(x.data):(x.promise||(x.promise=fetch("/admin/bootstrap",{credentials:"same-origin"}).then(g=>g.ok?g.json():null).then(g=>(g&&(x.data=g,x.at=Date.now()),x.promise=null,g)).catch(()=>(x.promise=null,null))),x.promise)}function N(g){if(!B())return null;let m=x.data[g];return m&&typeof m=="object"&&"_error"in m?null:m}window.__danmuAdminBootstrap={prime:$,get:N},$();let D={};var _=window.AdminUtils.escapeHtml;window.AdminBootstrap={primeBootstrap:$,bootstrapSection:N};async function y(){try{let g=await fetch("/get_settings",{method:"GET",credentials:"same-origin"});if(!g.ok)throw new Error("get_settings "+g.status);D=await g.json()}catch(g){console.error("Get settings failed:",g),showToast(ServerI18n.t("getSettingsFailed"),!1)}}let b=document.getElementById("app-container"),P=(g,m=500)=>"requestIdleCallback"in window?window.requestIdleCallback(g,{timeout:m}):setTimeout(g,m);window.__adminCtx=window.__adminCtx||{},window.__adminCtx.appContainer=b,window.__adminCtx.getSettings=()=>D;function E(){b&&(b.innerHTML=`
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">${_(ServerI18n.t("adminLoginSignIn"))}</button>
        </form>
      </div></div>`)}function A(){window.AdminLogin&&typeof window.AdminLogin.render=="function"?window.AdminLogin.render():E()}function L(){b.innerHTML=window.AdminShell.html(),window.AdminEffects?.renderPage(document.getElementById("settings-grid"),D),O(),P(()=>window.AdminEffects?.init()),document.dispatchEvent(new CustomEvent("admin-panel-rendered")),window.AdminRouter.syncSectionLayout(),window.AdminRouter.init(),setTimeout(()=>{window.AdminDashboard?.refreshSidebarBadges?.()},3e3)}function O(){window.ServerI18n&&typeof window.ServerI18n.bindLanguageSelector=="function"&&window.ServerI18n.bindLanguageSelector();let g=document.querySelector("[data-open-help]");g&&g.addEventListener("click",()=>{window.AdminHelp&&window.AdminHelp.toggle()});let m=document.querySelector("[data-open-palette]");if(m){let d=()=>{window.AdminCommandPalette&&window.AdminCommandPalette.open()};m.addEventListener("click",d),m.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),d())})}let w=document.getElementById("logoutButton");w&&w.addEventListener("click",async()=>{try{let d=await T("/logout",{method:"POST"});d.redirected&&(window.location.href=d.url),showToast(ServerI18n.t("logoutSuccess"))}catch(d){console.error("Logout Failed:",d),showToast(ServerI18n.t("logoutFailed"),!1)}})}async function S(){if(f.logged_in){try{sessionStorage.removeItem("admin_login_attempts")}catch{}await y(),L()}else A();window.ServerI18n&&typeof ServerI18n.updateUI=="function"&&ServerI18n.updateUI()}S()},{once:!0})});var Ft=be(()=>{(function(){"use strict";let T=s=>s.ok?s.json():Promise.reject(new Error("HTTP "+s.status)),M=s=>fetch(s,{credentials:"same-origin"}).then(T),x=[{id:"style",labelKey:"undoAreaStyle",match:(s,n)=>s==="POST"&&(n==="/admin/Set"||n==="/admin/update"||/^\/admin\/options\/[^/]+\/allowlist$/.test(n)),snapshot:()=>M("/get_settings"),changedKeys:(s,n)=>Object.keys(s).filter(o=>JSON.stringify(s[o])!==JSON.stringify(n[o])),restore:(s,n,o)=>{let u={};return(o||Object.keys(s)).forEach(r=>{r in s&&(u[r]=s[r])}),n("/admin/settings/restore","POST",u)},remount:!0},{id:"viewer-images",labelKey:"undoAreaViewerImages",match:(s,n)=>s==="PATCH"&&n==="/admin/viewer-images",snapshot:()=>M("/admin/viewer-images").then(s=>({enabled:s.enabled,hosts:s.hosts,extensions:s.extensions})),restore:(s,n)=>n("/admin/viewer-images","PATCH",s)},{id:"display-layer",labelKey:"undoAreaDisplayLayer",match:(s,n)=>s==="PATCH"&&n==="/admin/display-layer",snapshot:()=>M("/admin/display-layer"),restore:(s,n)=>n("/admin/display-layer","PATCH",s)},{id:"theme",labelKey:"undoAreaTheme",match:(s,n)=>s==="POST"&&n==="/admin/themes/active",snapshot:()=>M("/admin/themes").then(s=>({name:s.active})),restore:(s,n)=>n("/admin/themes/active","POST",s),after:()=>window.AdminThemes?.refresh?.()}],B=[],$=!1,N=Promise.resolve(),D=null,_=null,y=0;function b(s){try{return new URL(s,window.location.origin).pathname}catch{return""}}function P(s,n){let o=String(s||"GET").toUpperCase(),u=b(n);return x.find(r=>r.match(o,u))||null}function E(s,n,o){return!!s&&s.domain.id===n&&o-s.at<2e3}function A(s,n,o){let u=Date.now(),r=B[B.length-1];E(r,s.id,u)?(r.at=u,r.keys&&o?o.forEach(e=>{r.keys.includes(e)||r.keys.push(e)}):r.keys=null):(B.push({domain:s,snapshot:n,keys:o,at:u}),B.length>20&&B.shift()),g(ServerI18n.t("undoChanged",{area:ServerI18n.t(s.labelKey)}))}function L(s,n,o){return D(s,{method:n,headers:{"Content-Type":"application/json"},body:JSON.stringify(o)}).then(u=>{if(!u.ok){let r=new Error("HTTP "+u.status);throw r.status=u.status,r}return u})}function O(s){if(document.dispatchEvent(new CustomEvent("admin-undo-applied",{detail:{area:s.id}})),s.remount){let n=document.querySelector(".admin-dash-grid"),o=n?.dataset.activeRoute;o&&document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:o,leaf:n.dataset.activeLeaf||null}}))}s.after?.()}async function S(){if($)return!1;let s=B.pop();if(!s)return window.showToast?.(ServerI18n.t("undoNothing"),!0),!1;let n=ServerI18n.t(s.domain.labelKey);$=!0;let o=N.then(()=>s.domain.restore(s.snapshot,L,s.keys));N=o.catch(()=>{});try{return await o,O(s.domain),m(),window.showToast?.(ServerI18n.t("undoDone",{area:n}),!0),!0}catch(u){return u&&u.status>=400&&u.status<500||B.push(s),window.showToast?.(ServerI18n.t("undoFailed",{area:n}),!1),!1}finally{$=!1}}function g(s){if(!_){_=document.createElement("div"),_.className="admin-undo-bar",_.setAttribute("role","status"),_.setAttribute("aria-live","polite"),_.innerHTML='<span class="admin-undo-bar-text"></span><button type="button" class="admin-undo-bar-btn"></button>',_.querySelector("button").addEventListener("click",()=>S());let o=()=>clearTimeout(y),u=()=>{clearTimeout(y),y=setTimeout(m,6e3)};_.addEventListener("mouseenter",o),_.addEventListener("focusin",o),_.addEventListener("mouseleave",u),_.addEventListener("focusout",u),document.body.appendChild(_)}_.querySelector(".admin-undo-bar-text").textContent=s;let n=_.querySelector("button");n.textContent=ServerI18n.t("undoAction"),n.setAttribute("aria-keyshortcuts","Meta+Z Control+Z"),_.hidden=!1,clearTimeout(y),y=setTimeout(m,6e3)}function m(){clearTimeout(y),_&&(_.hidden=!0)}function w(s){if(!s)return!1;if(s.isContentEditable)return!0;let n=s.tagName;return n==="TEXTAREA"||n==="SELECT"?!0:n!=="INPUT"?!1:!["checkbox","radio","button","submit","range","color"].includes(s.type)}function d(){return[...document.querySelectorAll('.admin-hud-modal[role="dialog"], [role="dialog"][aria-modal="true"]')].some(s=>s.getClientRects().length>0)}function l(s){s.key!=="z"&&s.key!=="Z"||!(s.metaKey||s.ctrlKey)||s.shiftKey||s.altKey||w(s.target)||d()||(s.preventDefault(),S())}function i(){D||typeof window.csrfFetch!="function"||(D=window.csrfFetch,window.csrfFetch=function(s,n){let o=P(n&&n.method,s);if(!o)return D.apply(this,arguments);let u=this,r=arguments,e=N.then(async()=>{let t=null;try{t=await o.snapshot()}catch{}let a=await D.apply(u,r);if(a&&a.ok&&t){let p=null;if(o.changedKeys)try{p=o.changedKeys(t,await o.snapshot())}catch{p=null}(!p||p.length)&&A(o,t,p)}return a});return N=e.catch(()=>{}),e},document.addEventListener("keydown",l))}window.AdminUndo={undo:S,domainFor:P,shouldCoalesce:E,size:()=>B.length},document.readyState==="complete"?i():(document.addEventListener("DOMContentLoaded",i),window.addEventListener("load",i))})()});var Dt=be(()=>{(function(){"use strict";var c=null,v=null;function f(_){return window.csrfFetch("/admin/poll/"+_,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:v})})}async function T(){var _=(document.getElementById("pollQuestion")?.value||"").trim(),y=document.querySelectorAll(".poll-option-input"),b=Array.from(y).map(function(A){return A.value.trim()}).filter(Boolean);if(!_){window.showToast(ServerI18n.t("pollEnterQuestion"),!1);return}if(b.length<2){window.showToast(ServerI18n.t("pollMinOptions"),!1);return}try{var P=await window.csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:_,options:b})}),E=await P.json();if(!P.ok){window.showToast(E.error||ServerI18n.t("pollCreateFailed"),!1);return}window.showToast(ServerI18n.t("pollCreated"),!0),N(E),B()}catch{window.showToast(ServerI18n.t("pollCreateFailed"),!1)}}async function M(){try{var _=await f("end"),y=await _.json();if(!_.ok){window.showToast(y.error||ServerI18n.t("pollEndFailed"),!1);return}window.showToast(ServerI18n.t("pollEnded"),!0),N(y),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollEndFailed"),!1)}}async function x(){try{var _=await f("reset"),y=await _.json();if(!_.ok){window.showToast(y.error||ServerI18n.t("pollResetFailed"),!1);return}window.showToast(ServerI18n.t("pollResetDone"),!0),N(y),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollResetFailed"),!1)}}function B(){c&&(clearInterval(c),c=null);var _=async function(){try{var y=await fetch("/admin/poll/status",{credentials:"same-origin"});if(y.ok){var b=await y.json(),P=document.getElementById("sec-polls");b.active&&P&&P.dispatchEvent(new CustomEvent("admin-poll-active",{detail:b})),P?.dataset.pollView==="builder"&&N(b),(b.state!=="active"||P?.dataset.pollView==="live")&&c&&(clearInterval(c),c=null)}}catch{}};_(),c=setInterval(_,2e3)}function $(){var _=window.AdminEmpty.renderCustom({icon:"\u22B7",title:ServerI18n.t("pollEmptyTitle"),desc:ServerI18n.t("pollEmptyDesc"),actionLabel:ServerI18n.t("pollEmptyAction"),action:function(){var y=document.querySelector('#sec-polls [data-poll-action="add"]');y&&y.click()},extra:`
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
      </div>`});return _.dataset.emptyKind="poll",_}function N(_){v=_?.poll_id??null;var y=document.getElementById("pollStatusDisplay");if(y){if(y.textContent="",!_||_.state==="idle"){y.appendChild($());return}var b=_.total_votes||0,P=Math.max(1,..._.options.map(function(m){return m.count})),E=document.createElement("div");E.className="admin-poll-status-card";var A=document.createElement("div");A.className="admin-poll-status-header";var L=document.createElement("span");L.className="admin-poll-status-dot"+(_.state==="active"?" is-active":" is-ended"),A.appendChild(L);var O=document.createElement("span");O.className="admin-poll-status-question",O.textContent=_.question||"",A.appendChild(O);var S=document.createElement("span");S.className="admin-poll-status-state",S.textContent=_.state,A.appendChild(S),E.appendChild(A),_.options.forEach(function(m){var w=document.createElement("div");w.className="admin-poll-status-row";var d=document.createElement("div");d.className="admin-poll-status-label";var l=document.createElement("span"),i=document.createElement("b");i.textContent=m.key+".",l.appendChild(i),l.appendChild(document.createTextNode(" "+m.text));var s=document.createElement("span");s.textContent=m.count+" ("+m.percentage+"%)",d.appendChild(l),d.appendChild(s);var n=document.createElement("div");n.className="admin-poll-status-bar";var o=document.createElement("div");o.className="admin-poll-status-bar-fill",o.style.width=m.count/P*100+"%",n.appendChild(o),w.appendChild(d),w.appendChild(n),E.appendChild(w)});var g=document.createElement("div");g.className="admin-poll-status-footer",g.textContent=ServerI18n.t("pollTotalVotes").replace("{0}",b),E.appendChild(g),y.appendChild(E)}}function D(){var _=document.getElementById("sec-polls");if(_&&_.dataset.pollLegacyBound!=="1"){_.dataset.pollLegacyBound="1";var y=document.getElementById("pollCreateBtn");y&&y.addEventListener("click",T);var b=document.getElementById("pollEndBtn");b&&b.addEventListener("click",M);var P=document.getElementById("pollResetBtn");P&&P.addEventListener("click",x);var E=document.getElementById("pollAddOptionBtn");E&&E.addEventListener("click",function(){var O=document.getElementById("pollOptionsContainer");if(O){var S=O.querySelectorAll(".poll-option-input").length;if(S>=6){window.showToast(ServerI18n.t("maxPollOptions"),!1);return}var g=document.createElement("input");g.type="text",g.className="poll-option-input admin-ui-input",g.placeholder=String.fromCharCode(65+S)+". Option "+(S+1),g.maxLength=100,O.appendChild(g)}});var A=document.getElementById("pollRemoveOptionBtn");A&&A.addEventListener("click",function(){var O=document.getElementById("pollOptionsContainer");if(O){var S=O.querySelectorAll(".poll-option-input");if(S.length<=2){window.showToast(ServerI18n.t("minPollOptions"),!1);return}S[S.length-1].remove()}});var L=_;L&&(L.addEventListener("toggle",function(){L.open&&B()}),B()),window.addEventListener("beforeunload",function(){c&&(clearInterval(c),c=null)})}}document.addEventListener("admin-poll-ready",D),document.addEventListener("admin-panel-rendered",function(){D()}),document.addEventListener("DOMContentLoaded",function(){D()}),window.addEventListener("hashchange",function(){var _=window.location.hash||"";_.indexOf("/polls")!==-1&&D()})})()});var Mt=be(()=>{(function(){"use strict";var c="sec-timeline-export",v="danmu.adminHistoryExports.v1",f=10,T={rawText:!0,polls:!0,masked:!1,metadata:!1},M=[{k:"live",labelKey:"historyV2RangeLive",hours:null},{k:"1h",labelKey:"historyV2Range1h",hours:1},{k:"24h",labelKey:"historyV2Range24h",hours:24},{k:"today",labelKey:"sessionsBucketToday",hours:null},{k:"yest",labelKey:"sessionsBucketYesterday",hours:null},{k:"7d",labelKey:"historyV2Range7d",hours:168},{k:"custom",labelKey:"historyV2RangeCustom",hours:null}],x=[{k:"JSON",descKey:"historyV2FormatJsonDesc"},{k:"CSV",descKey:"historyV2FormatCsvDesc"},{k:"SRT",descKey:"historyV2FormatSrtDesc",badgeKey:"historyV2FormatSrtBadge"}],B={range:"24h",filters:Object.assign({},T),format:"JSON"};function $(){return document.getElementById(c)}function N(){try{return JSON.parse(localStorage.getItem(v)||"[]")}catch{return[]}}function D(e){try{localStorage.setItem(v,JSON.stringify(e.slice(0,f)))}catch{}}function _(e){var t=N();t.unshift(e),D(t)}function y(e){return e?e<1024?e+" B":e<1024*1024?(e/1024).toFixed(1)+" KB":(e/1024/1024).toFixed(1)+" MB":"0 B"}function b(e){try{var t=new Date(e),a=new Date,p=t.toDateString()===a.toDateString();if(p)return ServerI18n.t("historyV2TodayAt",{time:String(t.getHours()).padStart(2,"0")+":"+String(t.getMinutes()).padStart(2,"0")});var C=new Date(a);return C.setDate(a.getDate()-1),t.toDateString()===C.toDateString()?ServerI18n.t("historyV2YesterdayAt",{time:String(t.getHours()).padStart(2,"0")+":"+String(t.getMinutes()).padStart(2,"0")}):t.getMonth()+1+"-"+String(t.getDate()).padStart(2,"0")+" "+String(t.getHours()).padStart(2,"0")+":"+String(t.getMinutes()).padStart(2,"0")}catch{return e||""}}function P(){var e=new URLSearchParams({format:B.format.toLowerCase()});if(Object.entries(B.filters).forEach(function([C,I]){e.set(C,I?"1":"0")}),B.range==="live")return e.set("range","live"),e;var t=new Date,a;if(B.range==="custom"){if(a=new Date(document.getElementById("histv2-from").value),t=new Date(document.getElementById("histv2-until").value),!(a<t))throw new Error(ServerI18n.t("historyV2InvalidRange"))}else if(B.range==="today"||B.range==="yest")a=new Date(t.getFullYear(),t.getMonth(),t.getDate()),B.range==="yest"&&(t=new Date(a),a.setDate(a.getDate()-1));else{var p=M.find(function(C){return C.k===B.range});a=new Date(t.getTime()-p.hours*36e5)}return e.set("since",a.toISOString()),e.set("until",t.toISOString()),e}async function E(e){var t=await fetch("/admin/history/selection?"+e,{credentials:"same-origin",cache:"no-store"});if(!t.ok){var a=await t.json().catch(function(){return{}});throw new Error(a.error&&a.error.startsWith("historyV2")?ServerI18n.t(a.error):"HTTP "+t.status)}return t}function A(e,t){var a=URL.createObjectURL(e),p=document.createElement("a");p.href=a,p.download=t,p.click(),URL.revokeObjectURL(a)}async function L(){var e=document.getElementById("histv2-go"),t=B.format;e.disabled=!0;try{var a=await E(P()),p=await a.blob(),C=Number(a.headers.get("X-Record-Count")),I="danmu-history-"+new Date().toISOString().replace(/[:.]/g,"-")+"."+t.toLowerCase();A(p,I),_({name:I,fmt:t,size:p.size,when:new Date().toISOString(),count:C}),O(),window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExported",{n:C}),!0)}catch(F){window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExportFailed",{msg:F.message}),!1)}finally{e.disabled=!1}}function O(){var e=document.getElementById("histv2-recent-list");if(e){var t=N();if(t.length===0){e.innerHTML='<div class="histv2-recent-empty">'+ServerI18n.t("historyV2RecentEmpty")+"</div>";return}e.innerHTML=t.map(function(a){return'<div class="histv2-recent-row"><span class="histv2-recent-fmt">'+a.fmt+'</span><div class="histv2-recent-meta"><div class="histv2-recent-name">'+S(a.name)+'</div><div class="histv2-recent-sub">admin \xB7 '+S(b(a.when))+" \xB7 "+y(a.size)+"</div></div></div>"}).join("")}}function S(e){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(e):e==null?"":String(e).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})}function g(){return M.map(function(e){var t=B.range===e.k;return'<button type="button" class="histv2-chip'+(t?" is-active":"")+'" data-histv2-range="'+e.k+'">'+S(ServerI18n.t(e.labelKey))+"</button>"}).join("")}function m(){var e=[{k:"rawText",labelKey:"historyV2ToggleRawText"},{k:"polls",labelKey:"historyV2TogglePolls"},{k:"masked",labelKey:"historyV2ToggleMasked"},{k:"metadata",labelKey:"historyV2ToggleMetadata"}];return e.map(function(t){var a=!!B.filters[t.k];return'<button type="button" class="histv2-toggle'+(a?" is-on":"")+'" aria-pressed="'+a+'" data-histv2-toggle="'+t.k+'"><span class="histv2-toggle-mark">'+(a?"\u2713":"\u25CB")+"</span><span>"+S(ServerI18n.t(t.labelKey))+"</span></button>"}).join("")}function w(){return x.map(function(e){var t=B.format===e.k;return'<button type="button" class="histv2-fmt'+(t?" is-selected":"")+'" data-histv2-fmt="'+e.k+'">'+(t?'<span class="histv2-fmt-check">\u2713</span>':"")+(e.badgeKey?'<span class="histv2-fmt-badge">'+S(ServerI18n.t(e.badgeKey))+"</span>":"")+'<div class="histv2-fmt-ext">'+e.k+'</div><div class="histv2-fmt-desc">'+S(ServerI18n.t(e.descKey))+"</div></button>"}).join("")}function d(){var e=$();e&&(e.innerHTML='<div class="histv2-grid"><div class="histv2-pane histv2-picker"><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepTime")+'</div><div class="histv2-chips" id="histv2-chips">'+g()+'</div><div id="histv2-custom" hidden><label>'+S(ServerI18n.t("historyV2From"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-from"></label> <label>'+S(ServerI18n.t("historyV2Until"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-until"></label></div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFilter")+'</div><div class="histv2-toggles" id="histv2-toggles">'+m()+'</div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFormat")+'</div><div class="histv2-formats" id="histv2-formats">'+w()+'</div><div class="histv2-actions"><button type="button" id="histv2-go" class="histv2-go">'+ServerI18n.t("historyV2GoButton")+'</button><span id="histv2-estimate" class="histv2-estimate" role="status"></span></div></div><div class="histv2-pane histv2-recent"><div class="histv2-recent-hd"><span class="histv2-recent-label">'+ServerI18n.t("historyV2RecentLabel")+'</span><span class="histv2-recent-period">'+ServerI18n.t("historyV2RecentPeriod")+'</span></div><div id="histv2-recent-list" class="histv2-recent-list"></div><div class="histv2-privacy"><div class="histv2-privacy-hd">'+ServerI18n.t("historyV2PrivacyTitle")+"</div>"+ServerI18n.t("historyV2PrivacyBody")+"</div></div></div>",e.addEventListener("click",l),e.addEventListener("input",r),document.getElementById("histv2-custom").hidden=B.range!=="custom",O(),r())}function l(e){var t=e.target.closest("[data-histv2-range]");if(t){B.range=t.dataset.histv2Range,document.getElementById("histv2-custom").hidden=B.range!=="custom",i(),r();return}var a=e.target.closest("[data-histv2-toggle]");if(a){var p=a.dataset.histv2Toggle;B.filters[p]=!B.filters[p],s(),r();return}var C=e.target.closest("[data-histv2-fmt]");if(C){B.format=C.dataset.histv2Fmt,n(),r();return}var I=e.target.closest("#histv2-go");if(I&&!I.disabled){L();return}}function i(){var e=document.getElementById("histv2-chips");e&&(e.innerHTML=g())}function s(){var e=document.getElementById("histv2-toggles");e&&(e.innerHTML=m())}function n(){var e=document.getElementById("histv2-formats");e&&(e.innerHTML=w())}var o=0,u;function r(){var e=++o,t=document.getElementById("histv2-estimate");t&&(clearTimeout(u),t.textContent="",u=setTimeout(async function(){try{var a=P();a.set("preview","1");var p=await E(a),C=await p.json();if(e!==o)return;t.textContent=C.count?ServerI18n.t("historyV2Coverage",{count:C.count,first:new Date(C.first).toLocaleString(),last:new Date(C.last).toLocaleString()}):ServerI18n.t("historyV2NoMatchingRecords")}catch(I){e===o&&(t.textContent=I.message)}},250))}document.addEventListener("admin-route-mount",({detail:e})=>{if(e.route!=="system"||e.leaf!=="backup"||$())return;let t=document.getElementById("admin-backup-v2-page");if(!t)return;let a=document.createElement("div");a.id=c,a.className="admin-ui-card lg:col-span-2 history-v2-section",t.after(a),d()}),window.AdminHistoryV2={refresh:r,state:B}})()});var Nt=be(()=>{(function(){"use strict";let c="admin-replay-bar";function v(){let T=document.getElementById(c);return T||(document.body?(T=document.createElement("div"),T.id=c,T.className="admin-replay-bar",T.hidden=!0,T.setAttribute("role","status"),T.setAttribute("aria-live","polite"),T.innerHTML='<span class="admin-replay-bar__dot" aria-hidden="true"></span><span class="admin-replay-bar__label">'+ServerI18n.t("replayBarLabel")+'</span><span id="replayProgress" class="admin-replay-bar__progress hidden"></span><span class="admin-replay-bar__spacer"></span><button type="button" id="replayPauseBtn" class="admin-ui-action admin-replay-control-action hidden">'+ServerI18n.t("pause")+'</button><button type="button" id="replayResumeBtn" class="admin-ui-action is-primary admin-replay-control-action hidden">'+ServerI18n.t("resume")+'</button><button type="button" id="replayStopBtn" class="admin-ui-action is-danger admin-replay-control-action hidden">'+ServerI18n.t("stop")+"</button>",document.body.insertBefore(T,document.body.firstChild),T):null)}function f(T){let M=v();M&&(M.hidden=!T)}window.AdminReplayBar={ensure:v,setActive:f},document.addEventListener("admin-panel-rendered",v)})()});var Pt=be(()=>{(function(){"use strict";let c=null;function v(b){window.AdminReplayBar&&window.AdminReplayBar.ensure();let P=document.getElementById("replayPauseBtn"),E=document.getElementById("replayResumeBtn"),A=document.getElementById("replayStopBtn"),L=document.getElementById("replayProgress"),O=(m,w)=>{m&&m.classList.toggle("hidden",!w)},S=b==="playing",g=b==="paused";O(P,S),O(E,g),O(A,S||g),O(L,S||g),!S&&!g&&L&&(L.textContent=""),window.AdminReplayBar&&window.AdminReplayBar.setActive(S||g)}function f(){c&&clearInterval(c),c=setInterval(async()=>{try{let b=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!b.ok)return;let P=await b.json(),E=document.getElementById("replayProgress");E&&(E.textContent=ServerI18n.t("replayingProgress").replace("{sent}",P.sent).replace("{total}",P.total)),v(P.state),P.state==="stopped"&&(clearInterval(c),c=null)}catch{}},500)}async function T(){try{await window.csrfFetch("/admin/replay/pause",{method:"POST"}),v("paused")}catch{window.showToast(window.ServerI18n.t("replayPauseFailed"),!1)}}async function M(){try{await window.csrfFetch("/admin/replay/resume",{method:"POST"}),v("playing")}catch{window.showToast(window.ServerI18n.t("replayResumeFailed"),!1)}}async function x(){try{await window.csrfFetch("/admin/replay/stop",{method:"POST"}),v("stopped"),c&&(clearInterval(c),c=null)}catch{window.showToast(window.ServerI18n.t("replayStopFailed"),!1)}}let B=null,$=null,N=0,D=null;function _(){[["replayPauseBtn",T],["replayResumeBtn",M],["replayStopBtn",x]].forEach(function([P,E]){let A=document.getElementById(P);A&&!A.dataset.replayCtrlsBound&&(A.addEventListener("click",E),A.dataset.replayCtrlsBound="1")})}async function y(){try{let b=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!b.ok)return;let P=await b.json();(P.state==="playing"||P.state==="paused")&&(v(P.state),f())}catch{}}window.AdminReplayControls={notifyStarted:function(){v("playing"),f()}},document.addEventListener("admin-panel-rendered",function(){_(),y()}),document.addEventListener("DOMContentLoaded",function(){setTimeout(_,800)})})()});var Rt=be(()=>{(function(){"use strict";let c="sec-ratelimit",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(y){return String(y).replace(/[&<>"']/g,function(b){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[b]})},f=(y,b)=>ServerI18n.t(y,b),T=(y,b)=>{typeof showToast=="function"&&showToast(y,b)},M={viewer:{targets:["fire","fire_fingerprint","fire_global"],unitKey:"rlMaxMessages"},other:{targets:["api","admin","login","fire_admin"],unitKey:"rlMaxRequests"}},x={fire:"rlTargetViewer",fire_fingerprint:"rlTargetDevice",fire_global:"rlTargetRoom",api:"ratelimitScopeApiDesc",admin:"ratelimitScopeAdminDesc",login:"ratelimitScopeLoginDesc",fire_admin:"rlTargetTokenLane"},B=[10,30,60,300,3600];function $(y){return y>=3600&&y%3600===0?f("rlHours",{n:y/3600}):y>60&&y%60===0?f("rlMinutes",{n:y/60}):f("rlSeconds",{n:y})}function N(y){let b=M[y];return`
            <div class="admin-ratelimit-form" data-rl-form="${y}">
              <div class="admin-ratelimit-row-body admin-ratelimit-row-body--form">
                <label class="admin-ratelimit-field">
                  <span>${f("rlTargetLabel")}</span>
                  <select data-rl-target>
                    ${b.targets.map(P=>`<option value="${P}">${v(f(x[P]))}</option>`).join("")}
                  </select>
                </label>
                <label class="admin-ratelimit-field">
                  <span>${f(b.unitKey)}</span>
                  <input type="number" step="1" inputmode="numeric" data-rl-limit />
                </label>
                <label class="admin-ratelimit-field">
                  <span>${f("rlPer")}</span>
                  <select data-rl-window>
                    ${B.map(P=>`<option value="${P}">${v($(P))}</option>`).join("")}
                  </select>
                </label>
                <div class="admin-ratelimit-field admin-ratelimit-save-field">
                  <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save">${f("ratelimitSaveBtn")}</button>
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
            </div>`}function D(){return`
      <div id="${c}" class="admin-ratelimit-page hud-page-stack lg:col-span-2">
        <div class="admin-ratelimit-rows">
          <div class="admin-ratelimit-row" data-rl-pace>
            ${N("viewer")}
            <div class="admin-ratelimit-row-body admin-ratelimit-row-body--pace admin-ratelimit-row-body--next">
              <label class="admin-ratelimit-field">
                <span>${f("ratelimitCooldownLabel")}</span>
                <input type="number" min="0" max="10" step="0.5" inputmode="decimal" data-rl-cooldown />
              </label>
              <div class="admin-ratelimit-field admin-ratelimit-save-field">
                <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save-cooldown">${f("ratelimitSaveBtn")}</button>
              </div>
            </div>
            <div class="admin-ratelimit-row-body admin-ratelimit-row-body--pace admin-ratelimit-row-body--next">
              <label class="admin-ratelimit-field">
                <span>${f("ratelimitOnscreenMaxLabel")}</span>
                <input type="number" min="0" max="200" step="1" inputmode="numeric" data-rl-onscreen-max />
              </label>
              <label class="admin-ratelimit-field">
                <span>${f("ratelimitOnscreenModeLabel")}</span>
                <select data-rl-onscreen-mode>
                  <option value="drop">${f("ratelimitOnscreenModeDrop")}</option>
                  <option value="queue">${f("ratelimitOnscreenModeQueue")}</option>
                </select>
              </label>
              <div class="admin-ratelimit-field admin-ratelimit-save-field">
                <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save-onscreen">${f("ratelimitSaveBtn")}</button>
              </div>
            </div>
          </div>
        </div>

        <div class="hud-stats-strip">
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value" data-rl-sum-hits>\u2014</span>
            <span class="hud-stat-tile-label" data-rl-sum-hits-delta>${f("ratelimitCalculatingLabel")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-amber" data-rl-sum-viol>\u2014</span>
            <span class="hud-stat-tile-label" data-rl-sum-viol-rate>${f("ratelimitBlockRateLabel")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-crimson" data-rl-sum-locked>\u2014</span>
            <span class="hud-stat-tile-label">${f("ratelimitLoginLabel")} \xB7 ${f("ratelimitLockedHint")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-cyan" data-rl-sum-black>\u2014</span>
            <span class="hud-stat-tile-label">${f("ratelimitBlacklistHint")}</span>
          </div>
        </div>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="other">
          <summary class="admin-ui-page-title">${f("rlFoldOther")}</summary>
          <div class="admin-ratelimit-row">
            ${N("other")}
          </div>
        </details>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="ip">
          <summary class="admin-ui-page-title">
            <span>${f("rlFoldIp")}</span>
            <span class="admin-ratelimit-fold-count" data-rl-ip-summary></span>
          </summary>
          <div class="admin-ratelimit-ip-policy">
            <div class="admin-ratelimit-ip-form">
              <input type="text" data-rl-ip-input placeholder="${f("ratelimitIpInputPlaceholder")}" maxlength="43" autocomplete="off" spellcheck="false" />
              <select data-rl-ip-select aria-label="${f("ratelimitIpSelectAriaLabel")}">
                <option value="allowlist">${f("ratelimitAllowlistOption")}</option>
                <option value="denylist">${f("ratelimitDenylistOption")}</option>
              </select>
              <button type="button" class="admin-ui-action is-primary" data-rl-ip-add>${f("ratelimitIpAddBtn")}</button>
            </div>
            <div class="admin-ratelimit-ip-error" data-rl-ip-error hidden></div>
            <div class="admin-ratelimit-ip-lists">
              <div class="admin-ratelimit-ip-col" data-rl-ip-col="allowlist">
                <div class="admin-ratelimit-ip-col-head">
                  <span class="lbl">${f("ratelimitAllowlistOption")}</span>
                  <span class="cnt" data-rl-ip-allow-count>0</span>
                </div>
                <div class="admin-ratelimit-ip-col-body" data-rl-ip-body="allowlist">
                  <div class="admin-ratelimit-vfeed-empty">${f("ratelimitNoEntriesYet",{list:f("ratelimitAllowlistName")})}</div>
                </div>
              </div>
              <div class="admin-ratelimit-ip-col" data-rl-ip-col="denylist">
                <div class="admin-ratelimit-ip-col-head">
                  <span class="lbl">${f("ratelimitDenylistOption")}</span>
                  <span class="cnt" data-rl-ip-deny-count>0</span>
                </div>
                <div class="admin-ratelimit-ip-col-body" data-rl-ip-body="denylist">
                  <div class="admin-ratelimit-vfeed-empty">${f("ratelimitNoEntriesYet",{list:f("ratelimitDenylistName")})}</div>
                </div>
              </div>
            </div>
          </div>
        </details>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="blocked">
          <summary class="admin-ui-page-title">
            <span>${f("rlFoldBlocked")}</span>
            <span class="admin-ratelimit-fold-count" data-rl-vcount></span>
          </summary>
          <div class="admin-ratelimit-suggestions" data-rl-suggestions></div>
          <div class="admin-ratelimit-violations">
            <div class="admin-ratelimit-vfeed-table">
              <div class="admin-ratelimit-vfeed-row is-head">
                <span>${f("uiColTime")}</span><span>${f("rlTargetLabel")}</span><span>IP</span>
              </div>
              <div class="admin-ratelimit-vfeed-body" data-rl-vbody>
                <div class="admin-ratelimit-vfeed-empty">${f("ratelimitNoViolationsYet")}</div>
              </div>
            </div>
          </div>
        </details>

        <div class="admin-ratelimit-footer">
          <button type="button" class="admin-ui-action admin-rl-footer-action" data-rl-action="reset">${f("ratelimitResetBtn")}</button>
        </div>
      </div>`}function _(y){let b={},P={},E=!1,A=0,L=Array.from(y.querySelectorAll("[data-rl-form]")),O=h=>({target:h.querySelector("[data-rl-target]"),limit:h.querySelector("[data-rl-limit]"),window:h.querySelector("[data-rl-window]"),current:h.querySelector("[data-rl-current]"),barWrap:h.querySelector("[data-rl-bar-wrap]"),bar:h.querySelector("[data-rl-bar]"),spark:h.querySelector("[data-rl-spark]")}),S=h=>f(x[h]||h);function g(h){let k=O(h);k.window.disabled=k.limit.value.trim()!==""&&Number(k.limit.value)===0}function m(h){let k=O(h),j=b[k.target.value];if(j){if(k.limit.min=j.min,k.limit.max=j.max,k.limit.value=j.limit,k.window.querySelectorAll("option[data-rl-custom]").forEach(q=>q.remove()),!k.window.querySelector(`option[value="${j.window}"]`)){let q=document.createElement("option");q.value=String(j.window),q.textContent=$(j.window),q.dataset.rlCustom="1",k.window.appendChild(q)}k.window.value=String(j.window),g(h)}}function w(h){let k=O(h),j=P[k.target.value],q=j&&j.hits||0,K=j&&j.violations||0;k.current.textContent=j?f("ratelimitHitsViolations",{hits:q.toLocaleString(),viol:K.toLocaleString()}):"\u2014",k.barWrap.hidden=q+K===0,k.bar.style.width=q+K===0?"0":(K/(q+K)*100).toFixed(1)+"%",d(k.spark,j&&(j.bucket_history||j.history))}function d(h,k){if(!h)return;let j=96,q=24,K=Array.isArray(k)&&k.length?k.slice(-24):new Array(24).fill(0),Z=Math.max(1,...K),te=j/Math.max(1,K.length-1),ie=K.map((me,_e)=>`${(_e*te).toFixed(1)},${(q-2-me/Z*(q-4)).toFixed(1)}`).join(" "),ce=h.querySelector("polyline");ce&&ce.setAttribute("points",ie)}async function l(){let h=A;try{let k=await fetch("/admin/ratelimit/config",{credentials:"same-origin"});if(!k.ok)return;let j=await k.json();if(h!==A){await l();return}b=j&&j.scopes||{},L.forEach(m)}catch{}}let i=!1;async function s(){if(i)return;i=!0;let h=null;try{let Z=await fetch("/admin/metrics",{credentials:"same-origin"});Z.ok&&(h=await Z.json())}catch{}finally{i=!1}let k=h&&h.rate_limits;if(P=k||{},L.forEach(w),!h)return;u(),o(h.recent_violations);let j=y.querySelector("[data-rl-sum-viol]"),q=y.querySelector("[data-rl-sum-viol-rate]"),K=y.querySelector("[data-rl-sum-locked]");if(k&&k.totals){let Z=k.totals.hits||0,te=k.totals.violations||0;j&&(j.textContent=te.toLocaleString()),q&&(q.textContent=Z+te>0?f("ratelimitBlockRateValue",{rate:(te/(Z+te)*100).toFixed(1)}):"\u2014"),K&&(K.textContent=f("ratelimitLockedSources",{n:(k.totals.locked_sources||0).toLocaleString()}))}else j&&(j.textContent="\u2014"),q&&(q.textContent="\u2014"),K&&(K.textContent="\u2014")}async function n(){try{let h=window.AdminBootstrap;h&&typeof h.primeBootstrap=="function"&&await h.primeBootstrap();let k=h&&h.bootstrapSection?h.bootstrapSection("history_stats"):null,j=h&&h.bootstrapSection?h.bootstrapSection("blacklist"):null,[q,K]=await Promise.all([k?null:fetch("/admin/history?hours=24&limit=1",{credentials:"same-origin"}),j?null:fetch("/admin/blacklist/get",{credentials:"same-origin"})]),Z=k||(q&&q.ok?await q.json():null);if(Z){let ie=y.querySelector("[data-rl-sum-hits]"),ce=y.querySelector("[data-rl-sum-hits-delta]");ie&&(ie.textContent=(Z.stats&&Z.stats.last_24h||0).toLocaleString()),ce&&(ce.textContent=f("ratelimitSumTotal",{n:(Z.stats&&Z.stats.total||0).toLocaleString()}))}let te=j||(K&&K.ok?await K.json():null);if(te){let ie=Array.isArray(te)?te:te.entries||te.keywords||[],ce=y.querySelector("[data-rl-sum-black]");ce&&(ce.textContent=ie.length?f("ratelimitCountUnit",{n:ie.length}):"0")}}catch{}}function o(h){let k=y.querySelector("[data-rl-vbody]"),j=y.querySelector("[data-rl-vcount]");if(!k)return;let q=Array.isArray(h)?h:[];if(j&&(j.textContent=q.length?String(q.length):""),q.length===0){k.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${f("ratelimitNoViolationsYet")}</div>`;return}let K=te=>String(te).padStart(2,"0"),Z=te=>{let ie=new Date(te*1e3);return`${K(ie.getHours())}:${K(ie.getMinutes())}:${K(ie.getSeconds())}`};k.innerHTML=q.slice(0,30).map(te=>`
        <div class="admin-ratelimit-vfeed-row">
          <span class="admin-ratelimit-vfeed-time">${Z(te.ts)}</span>
          <span class="admin-ratelimit-vfeed-scope">${v(S(te.scope||""))}</span>
          <span class="admin-ratelimit-vfeed-ip">${v(te.ip||"")}</span>
        </div>
      `).join("")}function u(){let h=y.querySelector("[data-rl-suggestions]");if(h&&(h.innerHTML=Object.keys(x).map(k=>{let j=P[k],q=j&&j.suggestion;if(!q)return"";let K=f("ratelimitSuggestDetail",{p95:Number(q.p95_per_second||0).toFixed(2),limit:j.limit||"\u2014",window:j.window||"\u2014",suggLimit:q.suggested_limit,suggWindow:q.suggested_window});return`
          <div class="admin-ratelimit-suggest" data-rl-suggest="${k}">
            <span class="admin-ratelimit-suggest-icon" aria-hidden="true">\u25B2</span>
            <span class="admin-ratelimit-suggest-body">
              <span class="admin-ratelimit-suggest-title">${v(S(k))}</span>
              <span class="admin-ratelimit-suggest-detail">${v(K)}</span>
            </span>
            <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="apply-suggest" data-rl-apply="${k}" data-rl-suggest-limit="${Number(q.suggested_limit)}" data-rl-suggest-window="${Number(q.suggested_window)}">${f("ratelimitApplySuggestBtn")}</button>
          </div>`}).join(""),h.children.length&&!E)){E=!0;let k=h.closest("details");k&&(k.open=!0)}}async function r(h,k,j,q){h.disabled=!0;try{let K=await window.csrfFetch("/admin/ratelimit/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scope:k,limit:j,window:q})});if(K.ok){let te=await K.json();return A+=1,b[k]=Object.assign({},b[k],{limit:te.limit,window:te.window,saved:!0}),te.persisted===!1?T(f("rlNotPersisted"),!1):T(f("ratelimitPaceSavedToast"),!0),!0}let Z=await K.clone().json().catch(()=>({}));T(f("ratelimitApplyFailedToast",{msg:Z&&Z.error||`HTTP ${K.status}`}),!1)}catch{T(f("ratelimitApplyFailedToast",{msg:f("ratelimitNetworkError")}),!1)}finally{h.disabled=!1}return!1}let e={cooldown:y.querySelector("[data-rl-cooldown]"),max:y.querySelector("[data-rl-onscreen-max]"),mode:y.querySelector("[data-rl-onscreen-mode]")};async function t(){try{let h=await fetch("/get_settings",{credentials:"same-origin"});if(h.ok){let k=(await h.json()).ViewerFireCooldownSec;e.cooldown&&Array.isArray(k)&&(e.cooldown.value=k[1])}}catch{}try{let h=await fetch("/admin/api/onscreen-limits",{credentials:"same-origin"});if(h.ok){let k=await h.json();e.max&&(e.max.value=k.max_onscreen_danmu),e.mode&&(e.mode.value=k.overflow_mode),a()}}catch{}}function a(){!e.max||!e.mode||(e.mode.disabled=Number(e.max.value)===0)}e.max&&e.max.addEventListener("input",a);async function p(h,k,j){h.disabled=!0;try{let q=await window.csrfFetch(k,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(j)});if(q.ok)T(f("ratelimitPaceSavedToast"),!0);else{let K=await q.clone().json().catch(()=>({}));T(f("ratelimitApplyFailedToast",{msg:K&&K.error||`HTTP ${q.status}`}),!1)}}catch{T(f("ratelimitApplyFailedToast",{msg:f("ratelimitNetworkError")}),!1)}finally{h.disabled=!1}}y.addEventListener("click",async h=>{let k=h.target.closest("[data-rl-action]");if(!k)return;let j=k.dataset.rlAction;if(j==="save"){let q=k.closest("[data-rl-form]"),K=O(q),Z=K.limit.value.trim(),te=Number(Z),ie=parseInt(K.window.value,10);if(Z===""||!Number.isInteger(te)||te<0||!Number.isFinite(ie)){T(f("ratelimitInvalidInputToast"),!1);return}let ce=b[K.target.value];if(ce&&(te<ce.min||te>ce.max)){T(f("rlOutOfRange",{min:ce.min,max:ce.max}),!1);return}await r(k,K.target.value,te,ie)&&(m(q),s());return}if(j==="apply-suggest"){let q=k.dataset.rlApply,K=parseInt(k.dataset.rlSuggestLimit,10),Z=parseInt(k.dataset.rlSuggestWindow,10);if(!q||!Number.isFinite(K)||!Number.isFinite(Z))return;let te=b[q];if(te&&(K<te.min||K>te.max)){T(f("rlOutOfRange",{min:te.min,max:te.max}),!1);return}await r(k,q,K,Z)&&(L.forEach(ie=>{O(ie).target.value===q&&m(ie)}),s());return}if(j==="save-cooldown"){let q=parseFloat(e.cooldown&&e.cooldown.value);if(!Number.isFinite(q)||q<0||q>10){T(f("ratelimitInvalidInputToast"),!1);return}await p(k,"/admin/update",{type:"ViewerFireCooldownSec",value:q,index:1});return}if(j==="save-onscreen"){let q=e.max?e.max.value.trim():"",K=Number(q);if(q===""||!Number.isInteger(K)||K<0||K>200){T(f("ratelimitInvalidInputToast"),!1);return}await p(k,"/admin/api/onscreen-limits",{max_onscreen_danmu:K,overflow_mode:e.mode&&e.mode.value==="queue"?"queue":"drop"});return}if(j==="reset"){k.disabled=!0;try{let q=await window.csrfFetch("/admin/ratelimit/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(q.ok){let K=await q.json();A+=1,b=K&&K.scopes||b,L.forEach(m),s(),K&&K.persisted===!1?T(f("rlNotPersisted"),!1):T(f("ratelimitResetDoneToast"),!0)}else T(f("ratelimitApplyFailedToast",{msg:`HTTP ${q.status}`}),!1)}catch{T(f("ratelimitApplyFailedToast",{msg:f("ratelimitNetworkError")}),!1)}finally{k.disabled=!1}}}),y.addEventListener("change",h=>{let k=h.target.closest&&h.target.closest("[data-rl-form]");!k||!h.target.matches("[data-rl-target]")||(m(k),w(k),s())}),y.addEventListener("input",h=>{let k=h.target.closest&&h.target.closest("[data-rl-form]");k&&h.target.matches("[data-rl-limit]")&&g(k)});let C=/^([0-9a-f:.]+)(\/\d{1,3})?$/i,I={allowlist:[],denylist:[]},F={input:y.querySelector("[data-rl-ip-input]"),select:y.querySelector("[data-rl-ip-select]"),addBtn:y.querySelector("[data-rl-ip-add]"),summary:y.querySelector("[data-rl-ip-summary]"),error:y.querySelector("[data-rl-ip-error]"),allowCount:y.querySelector("[data-rl-ip-allow-count]"),denyCount:y.querySelector("[data-rl-ip-deny-count]"),allowBody:y.querySelector('[data-rl-ip-body="allowlist"]'),denyBody:y.querySelector('[data-rl-ip-body="denylist"]')};function U(h){if(F.error){if(!h){F.error.hidden=!0,F.error.textContent="";return}F.error.hidden=!1,F.error.textContent=h}}function V(h){let k=h==="allowlist"?F.allowBody:F.denyBody,j=h==="allowlist"?F.allowCount:F.denyCount;if(!k||!j)return;let q=Array.isArray(I[h])?I[h]:[];if(j.textContent=String(q.length),q.length===0){let K=ServerI18n.t(h==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName");k.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${ServerI18n.t("ratelimitNoEntriesYet",{list:K})}</div>`;return}k.innerHTML=q.map(K=>{let Z=ServerI18n.t("ratelimitRemoveEntryTitle",{entry:v(K)});return`
        <div class="admin-ratelimit-ip-chip" data-rl-ip-entry="${v(K)}">
          <span class="admin-ratelimit-ip-chip-cidr">${v(K)}</span>
          <button type="button" class="admin-ratelimit-ip-chip-remove" data-rl-ip-remove="${v(K)}" data-rl-ip-remove-kind="${h}" title="${Z}" aria-label="${Z}">\xD7</button>
        </div>
      `}).join("")}function oe(){if(V("allowlist"),V("denylist"),F.summary){let h=(I.allowlist||[]).length,k=(I.denylist||[]).length;F.summary.textContent=ServerI18n.t("ratelimitIpCounts",{allow:h,deny:k})}}async function W(){try{let h=await fetch("/admin/ratelimit/ip-rules",{credentials:"same-origin"});if(!h.ok){F.summary&&(F.summary.textContent=ServerI18n.t("ratelimitLoadFailedStatus",{status:h.status}));return}let k=await h.json();k&&typeof k=="object"&&(I={allowlist:Array.isArray(k.allowlist)?k.allowlist:[],denylist:Array.isArray(k.denylist)?k.denylist:[]},oe())}catch{F.summary&&(F.summary.textContent=ServerI18n.t("ratelimitNetworkError"))}}async function R(h,{toastLabel:k}={}){try{let j=await window.csrfFetch("/admin/ratelimit/ip-rules",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(h)});if(j.ok){let Z=await j.json();return I={allowlist:Array.isArray(Z.allowlist)?Z.allowlist:[],denylist:Array.isArray(Z.denylist)?Z.denylist:[]},oe(),U(""),k&&typeof showToast=="function"&&showToast(k,!0),!0}let q=await j.json().catch(()=>({})),K=q&&q.error||`HTTP ${j.status}`;return U(K),!1}catch{return U(ServerI18n.t("ratelimitNetworkError")),!1}}F.addBtn&&F.addBtn.addEventListener("click",async()=>{if(!F.input||!F.select)return;let h=(F.input.value||"").trim();if(!h){U(ServerI18n.t("ratelimitIpRequiredError"));return}if(!C.test(h)){U(ServerI18n.t("ratelimitIpFormatError"));return}let k=F.select.value==="denylist"?"denylist":"allowlist",j=Array.from(new Set([...I[k]||[],h]));await R({[k]:j},{toastLabel:ServerI18n.t("ratelimitToastAdded",{list:ServerI18n.t(k==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:h})})&&(F.input.value="")}),F.input&&(F.input.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),F.addBtn&&F.addBtn.click())}),F.input.addEventListener("input",()=>{F.error&&!F.error.hidden&&U("")})),y.addEventListener("click",async h=>{let k=h.target.closest("[data-rl-ip-remove]");if(!k)return;let j=k.dataset.rlIpRemove,q=k.dataset.rlIpRemoveKind==="denylist"?"denylist":"allowlist",K=(I[q]||[]).filter(Z=>Z!==j);await R({[q]:K},{toastLabel:ServerI18n.t("ratelimitToastRemoved",{list:ServerI18n.t(q==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:j})})}),W(),l(),t(),document.addEventListener("admin-undo-applied",({detail:h})=>{h&&h.area==="style"&&document.body.contains(y)&&t()}),s(),n()}document.addEventListener("admin-panel-rendered",()=>{let y=document.getElementById("settings-grid");y&&!document.getElementById(c)&&y.insertAdjacentHTML("beforeend",D())}),document.addEventListener("admin-route-applied",({detail:y})=>{if(y.route!=="moderation"||y.leaf!=="ratelimit")return;let b=document.getElementById(c);!b||b.dataset.bound||(b.dataset.bound="1",_(b))})})()});var qt=be(()=>{(function(){"use strict";let c="sec-viewer-theme",v="danmu.viewerTheme.v1",f=[{id:"default",nameKey:"viewerThemePresetDefaultName",bg:"#050910",primary:"#7DD3FC",hero:"#FCD34D",mode:"dark",font:"Zen Kaku Gothic New"},{id:"daylight",nameKey:"viewerThemePresetDaylightName",bg:"#F8FAFC",primary:"#0284C7",hero:"#D97706",mode:"light",font:"Zen Kaku Gothic New"},{id:"cinema",nameKey:"viewerThemePresetCinemaName",bg:"#0A0A0F",primary:"#FBBF24",hero:"#FCD34D",mode:"dark",font:"Chakra Petch"},{id:"retro",nameKey:"viewerThemePresetRetroName",bg:"#1A1511",primary:"#FB923C",hero:"#FDE68A",mode:"dark",font:"Bebas Neue"}];function T(){return`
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
                <option value="Zen Kaku Gothic New">Zen Kaku \xB7 ${ServerI18n.t("viewerThemeFontDescDefault")}</option>
                <option value="Noto Sans TC">Noto Sans TC \xB7 ${ServerI18n.t("viewerThemeFontDescNotoTC")}</option>
                <option value="Chakra Petch">Chakra Petch \xB7 ${ServerI18n.t("viewerThemeFontDescChakra")}</option>
                <option value="Bebas Neue">Bebas Neue \xB7 ${ServerI18n.t("viewerThemeFontDescBebas")}</option>
                <option value="IBM Plex Mono">IBM Plex Mono \xB7 ${ServerI18n.t("viewerThemeFontDescMono")}</option>
                <option value="system-ui">System UI \xB7 ${ServerI18n.t("viewerThemeFontDescSystem")}</option>
              </select>
              <div class="admin-vt-font-specimen" data-vt-font-specimen>${ServerI18n.t("viewerThemeFontSpecimen")}</div>
            </div>

            <div class="admin-vt-persist">
              <button type="button" class="admin-ui-action admin-vt-reset" data-vt-action="reset">${ServerI18n.t("viewerThemeResetBtn")}</button>
            </div>
          </div>

          <div class="admin-vt-preview">
            <div class="admin-vt-preview-head">
              <span class="admin-vt-note">${ServerI18n.t("uiLivePreview")} \xB7 /fire</span>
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
                  <!-- D-4 REUSED\uFF1A\u9019\u662F /fire \u9801\u9762\u7684 live \u6A19\u8A9E\u9010\u5B57\u91CD\u73FE\u65BC\u9810\u89BD\u5361\u7247\uFF0C
                       \u8A9E\u610F\u5B8C\u5168\u76F8\u540C\u2014\u2014\u76F4\u63A5\u8907\u7528\u65E2\u6709 mainSubtitle key\uFF0C\u4E0D\u53E6\u958B\u65B0 key\u3002 -->
                  <p class="subtitle">${ServerI18n.t("mainSubtitle")}</p>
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
                <span class="admin-vt-note">${ServerI18n.t("viewerThemeLegendOutOfScope")} \xB7 ${ServerI18n.t("viewerThemeLegendKickerNote")}</span>
              </div>
              <div class="admin-viewer-theme-legend-rows">
                <!-- 2026-11-14\uFF1A\u300C\u4E3B\u984C\u300D\u300C\u986F\u793A\u8A2D\u5B9A\u300D\u5169\u5217\u9000\u5834\u2014\u2014\u5B83\u5011\u73FE\u5728\u5C31\u5728\u540C\u4E00\u9801\u4E0A\u3002 -->
                <button type="button" class="admin-viewer-theme-legend-row" data-vt-jump="effects">
                  <span class="k">${ServerI18n.t("viewerThemeLegendRowEffects")}</span>
                  <span class="v">\u2197 Effects</span>
                </button>
                <button type="button" class="admin-viewer-theme-legend-row" data-vt-jump="moderation/ratelimit">
                  <span class="k">${ServerI18n.t("viewerThemeLegendRowModeration")}</span>
                  <span class="v">\u2197 Moderation</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        </div>
      </details>`}let M=/^#[0-9a-f]{6}$/i,x=/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i;function B(_){return String(_??"").replace(/[&<>"']/g,y=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[y])}function $(_){let y={};return!_||typeof _!="object"||(["bg","primary","hero"].forEach(b=>{typeof _[b]=="string"&&M.test(_[b])&&(y[b]=_[b])}),(_.mode==="dark"||_.mode==="light")&&(y.mode=_.mode),typeof _.font=="string"&&/^[\w .-]{1,64}$/.test(_.font)&&(y.font=_.font),(_.logo===null||typeof _.logo=="string"&&x.test(_.logo))&&(y.logo=_.logo)),y}function N(_){let y={...f[0],logo:null};try{let p=localStorage.getItem(v);p&&(y={...y,...$(JSON.parse(p))})}catch{}let b=window.DANMU_CONFIG?.hasEventLogo?"/admin/logo":null,P=!1,E="default";function A(){try{localStorage.setItem(v,JSON.stringify(y))}catch{}}function L(p){let C=/^#?([0-9a-f]{6})$/i.exec(p);if(!C)return[0,0,0];let I=parseInt(C[1],16);return[I>>16&255,I>>8&255,I&255]}function O([p,C,I]){let F=[p,C,I].map(U=>(U/=255,U<=.03928?U/12.92:Math.pow((U+.055)/1.055,2.4)));return .2126*F[0]+.7152*F[1]+.0722*F[2]}function S(p,C){let I=O(L(p)),F=O(L(C)),[U,V]=I>F?[I,F]:[F,I];return(U+.05)/(V+.05)}function g(p){return p>=7?{label:"AAA",cls:"is-good"}:p>=4.5?{label:"AA",cls:"is-ok"}:p>=3?{label:"AA/LG",cls:"is-meh"}:{label:"FAIL",cls:"is-fail"}}function m(){let p=_.querySelector("[data-vt-presets]");p.innerHTML="",f.forEach(C=>{let I=document.createElement("button");I.type="button",I.className="admin-vt-preset"+(E===C.id?" is-active":""),I.innerHTML=`
          <div class="swatch" style="background:${C.bg}">
            <span style="background:${C.primary}"></span>
            <span style="background:${C.hero}"></span>
          </div>
          <div class="name">${ServerI18n.t(C.nameKey)}</div>
          <div class="mode">${ServerI18n.t(C.mode==="dark"?"lbDark":"lbLight")}</div>
        `,I.addEventListener("click",()=>{y={...y,...C},E=C.id,A(),a()}),p.appendChild(I)})}function w(){_.querySelectorAll("[data-vt-mode-btn]").forEach(p=>{p.classList.toggle("is-active",y.mode===p.dataset.vtModeBtn)})}function d(){let p=_.querySelector("[data-vt-colors]"),C=y.mode==="dark"?"#F8FAFC":"#0F172A",I=[{key:"bg",label:ServerI18n.t("viewerThemeColorLabelBg"),en:"BG",vs:C,vsLbl:ServerI18n.t("viewerThemeColorLabelText")},{key:"primary",label:ServerI18n.t("viewerThemeColorLabelPrimary"),en:"PRIMARY",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")},{key:"hero",label:ServerI18n.t("viewerThemeColorLabelHero"),en:"HERO",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")}];p.innerHTML=I.map(F=>{let U=S(y[F.key],F.vs),V=g(U),oe=B(y[F.key]);return`
          <div class="admin-vt-color-row">
            <div class="swatch" style="background:${oe}"></div>
            <div class="meta">
              <div class="top">
                <span class="label">${F.label}</span>
                <span class="grade ${V.cls}">${V.label} \xB7 ${U.toFixed(1)}</span>
              </div>
              <div class="bottom">
                <input type="color" value="${oe}" data-vt-color="${F.key}" />
                <input type="text" value="${oe}" data-vt-hex="${F.key}" spellcheck="false" />
                <span class="vs">vs ${F.vsLbl}</span>
              </div>
            </div>
          </div>`}).join("")}function l(){let p=_.querySelector("[data-vt-logo-preview]"),C=_.querySelector(".hint-empty"),I=_.querySelector("[data-vt-logo-actions]");_.querySelector("[data-vt-logo-publish]").hidden=!y.logo,_.querySelector("[data-vt-logo-input]").disabled=P,I.querySelector("[data-vt-logo-remove]").textContent=ServerI18n.t(y.logo?"eventLogoDiscard":"viewerThemeLogoRemove"),I.querySelectorAll("button").forEach(F=>{F.disabled=P}),y.logo||b?(p.src=y.logo||b,p.hidden=!1,C.style.display="none",I.hidden=!1):(p.hidden=!0,C.style.display="",I.hidden=!0)}function i(){let p=_.querySelector("[data-vt-font]");p.value=y.font;let C=_.querySelector("[data-vt-font-specimen]");C.style.fontFamily=y.font}function s(){let p=y.mode==="dark"?"#F8FAFC":"#0F172A",C=[{lbl:ServerI18n.t("viewerThemeColorLabelText")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:S(p,y.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelPrimary")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:S(y.primary,y.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelHero")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:S(y.hero,y.bg)}];_.querySelector("[data-vt-contrast]").innerHTML=C.map(I=>{let F=g(I.ratio);return`<span class="vt-contrast-chip ${F.cls}">${I.lbl} \xB7 ${F.label} ${I.ratio.toFixed(1)}</span>`}).join("")}function n(){let p=_.querySelector("[data-vt-stage]"),C=y.mode==="dark"?"#F8FAFC":"#0F172A";p.style.setProperty("--vt-bg",y.bg),p.style.setProperty("--vt-primary",y.primary),p.style.setProperty("--vt-hero",y.hero),p.style.setProperty("--vt-fg",C),p.style.fontFamily=y.font;let I=_.querySelector("[data-vt-preview-logo]");if(y.logo||b){let F=document.createElement("img");F.src=y.logo||b,F.style.maxHeight="40px",I.replaceChildren(F)}else I.textContent="Danmu Fire"}let o=window.__adminCtx?.getSettings?.(),u=o?.ViewerThemeMode?.[1]||"auto",r=o?.ViewerLangMode?.[1]||"auto";document.addEventListener("admin-undo-applied",async({detail:p})=>{if(!(!p||p.area!=="style"||!document.body.contains(_)))try{let C=await(await fetch("/get_settings",{credentials:"same-origin"})).json();u=C?.ViewerThemeMode?.[1]||"auto",r=C?.ViewerLangMode?.[1]||"auto",e()}catch{}});function e(){_.querySelectorAll("[data-vt-theme-btn]").forEach(p=>{p.classList.toggle("is-active",p.dataset.vtThemeBtn===u)}),_.querySelectorAll("[data-vt-lang-btn]").forEach(p=>{p.classList.toggle("is-active",p.dataset.vtLangBtn===r)})}async function t(p,C){if(window.csrfFetch)try{let I=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:p,value:C,index:1})});if(!I.ok)throw new Error(I.status);window.showToast&&window.showToast(`${p} = ${C}`,!0)}catch(I){console.warn("[admin-viewer-theme] force-mode update failed:",I),window.showToast&&window.showToast(ServerI18n.t("viewerThemeForceUpdateFailed",{field:p}),!1)}}function a(){m(),w(),d(),l(),i(),s(),n(),e()}_.addEventListener("input",p=>{if(p.target.matches("[data-vt-color]")){let C=p.target.dataset.vtColor;M.test(p.target.value)&&(y[C]=p.target.value,E="custom",A(),a())}else if(p.target.matches("[data-vt-hex]")){let C=p.target.dataset.vtHex;/^#[0-9a-f]{6}$/i.test(p.target.value)&&(y[C]=p.target.value,E="custom",A(),a())}else p.target.matches("[data-vt-font]")&&(y.font=p.target.value,A(),a())}),_.addEventListener("change",p=>{if(p.target.matches("[data-vt-logo-input]")){let C=p.target.files&&p.target.files[0];if(!C)return;if(C.size>500*1024){typeof showToast=="function"&&showToast("Logo \u2264 500 KB",!1);return}let I=new FileReader;I.onload=()=>{p.target.files?.[0]===C&&(y.logo=String(I.result||""),A(),a())},I.readAsDataURL(C)}}),_.addEventListener("click",async p=>{let C=p.target.closest("[data-vt-mode-btn]");if(C){y.mode=C.dataset.vtModeBtn,E="custom",A(),a();return}let I=p.target.closest("[data-vt-theme-btn]");if(I){u=I.dataset.vtThemeBtn,e(),t("ViewerThemeMode",u);return}let F=p.target.closest("[data-vt-lang-btn]");if(F){r=F.dataset.vtLangBtn,e(),t("ViewerLangMode",r);return}let U=p.target.closest("[data-vt-logo-remove], [data-vt-logo-publish]");if(U){if(P)return;let W=U.hasAttribute("data-vt-logo-publish");if(!W&&y.logo){y.logo=null,_.querySelector("[data-vt-logo-input]").value="",A(),a();return}P=!0,l();try{let R={method:W?"POST":"DELETE"};if(W){let[j,q]=y.logo.split(","),K=j.slice(5,j.indexOf(";")),Z=Uint8Array.from(atob(q),te=>te.charCodeAt(0));R.body=new FormData,R.body.append("logo",new Blob([Z],{type:K}),"logo")}let h=await window.csrfFetch("/admin/logo",R),k=await h.json();if(!h.ok)throw new Error(k.error||ServerI18n.t("updateFailed"));b=W?"/admin/logo?v="+Date.now():null,window.DANMU_CONFIG.hasEventLogo=W,y.logo=null,_.querySelector("[data-vt-logo-input]").value="",A(),window.showToast(ServerI18n.t(W?"eventLogoPublished":"viewerThemeLogoRemoved"))}catch(R){window.showToast(R.message||ServerI18n.t("updateFailed"),!1)}finally{P=!1,a()}return}let V=p.target.closest("[data-vt-device-btn]");if(V){_.querySelectorAll("[data-vt-device-btn]").forEach(W=>W.classList.toggle("is-active",W===V)),_.querySelector("[data-vt-frame]").dataset.device=V.dataset.vtDeviceBtn;return}let oe=p.target.closest("[data-vt-action]");oe&&oe.dataset.vtAction==="reset"&&(y={...f[0],logo:null},E="default",A(),a())}),a()}document.addEventListener("click",function(_){let y=_.target.closest("[data-vt-jump]");if(!y)return;let b=y.dataset.vtJump;if(b){_.preventDefault();try{location.hash="#/"+b}catch{}}});function D(){let _=document.getElementById("settings-grid");if(!_||document.getElementById(c))return;_.insertAdjacentHTML("beforeend",T());let y=document.getElementById(c);y&&N(y)}document.addEventListener("admin-route-mount",({detail:_})=>{_.route==="viewer"&&D()})})()});var Ot=be(()=>{(function(){"use strict";let c="sec-system-overview";function v(){return`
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
          ${[{id:"uptime",label:ServerI18n.t("sohMetricUptime")},{id:"conn",label:ServerI18n.t("sohMetricConnected")},{id:"ram",label:ServerI18n.t("sohMetricMemory")},{id:"ver",label:ServerI18n.t("sohMetricVersion")}].map(D=>`
            <div class="admin-soh-kpi" data-m="${D.id}">
              <div class="admin-soh-kpi__label">${D.label}</div>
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
      </div>`}function f(D){let _=Math.floor(D/86400),y=Math.floor(D%86400/3600),b=Math.floor(D%3600/60);return _>0?`${_}d ${String(y).padStart(2,"0")}h ${String(b).padStart(2,"0")}m`:y>0?`${y}h ${String(b).padStart(2,"0")}m`:`${b}m ${String(D%60).padStart(2,"0")}s`}function T(D,_,y){let b=document.querySelector(`[data-m="${D}"]`);if(!b)return;let P=b.querySelector("[data-m-v]");P&&(P.textContent=_);let E=b.querySelector("[data-m-sub]");E&&(E.textContent=y||"")}function M(D){let _=document.querySelector("[data-soh-banner-dot]"),y=document.querySelector("[data-soh-banner-title]"),b=document.querySelector("[data-soh-chip]"),E=!(D.queue_size!=null&&D.queue_capacity!=null&&D.queue_size>=D.queue_capacity);b&&b.classList.toggle("is-warn",!E),_&&_.classList.toggle("is-warn",!E),y&&(y.textContent=E?ServerI18n.t("sohAllHealthy"):ServerI18n.t("sohOneUnhealthy"))}function x(){(async()=>{try{let y=await window.csrfFetch("/admin/metrics");if(!y.ok)return;let b=await y.json(),P=m=>Array.isArray(m)&&m.length?m[m.length-1]:null,E=b.server_started_at?Math.max(0,Math.floor(Date.now()/1e3-b.server_started_at)):0;T("uptime",E>0?f(E):"\u2014","");let A=null;try{let m=await fetch("/admin/audience/stats",{credentials:"same-origin"});m.ok&&(A=(await m.json()).total_live)}catch{}let L=b.ws_clients??0;T("conn",String(L+(A||0)),A==null?ServerI18n.t("sohConnOverlaysOnly",{n:L}):ServerI18n.t("sohConnBreakdown",{overlays:L,viewers:A}));let O=P(b.mem_series||[]),S=b.mem_total_mb?(b.mem_total_mb/1024).toFixed(0):null;T("ram",O!=null?`${Number(O).toFixed(0)}%`:"\u2014",S?ServerI18n.t("sohMemorySub",{total:S}):"");let g=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"?";T("ver",`v${g}`,ServerI18n.t("sohVersionSub")),M(b)}catch{}})();let D=document.getElementById(c);if(!D)return;let _=()=>{let y=window.AdminThemeSwitcher&&window.AdminThemeSwitcher.getMode()||"auto";D.querySelectorAll("[data-soh-mode]").forEach(b=>{let P=b.dataset.sohMode===y;b.classList.toggle("is-active",P),b.setAttribute("aria-pressed",P?"true":"false")})};_(),document.addEventListener("admin:theme-mode",_),D.addEventListener("click",function(y){let b=y.target.closest("[data-soh-mode]");if(b){window.AdminThemeSwitcher&&window.AdminThemeSwitcher.setMode(b.dataset.sohMode),_();return}let P=y.target.closest("[data-soh-action]");if(!(!P||P.disabled)){if(P.dataset.sohAction==="copy-url"){let E=document.getElementById("sysoPublicUrl")?.textContent||"";window.AdminUtils.copyText(E);return}if(P.dataset.sohAction==="show-qr"){let E=D.querySelector("[data-soh-qr]");if(!E)return;if(!E.hidden){E.hidden=!0;return}fetch("/admin/qr/public",{credentials:"same-origin"}).then(A=>A.ok?A.json():Promise.reject(A)).then(A=>{B(D,A),E.innerHTML=A.svg,E.hidden=!1}).catch(()=>window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1))}}}),$(D)}function B(D,_){let y=D.querySelector("#sysoPublicUrl"),b=D.querySelector("[data-soh-urlwarn]");y&&_&&_.url&&(y.textContent=_.url),b&&(b.hidden=!(_&&_.source==="unavailable"),b.textContent=_&&_.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:_.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}function $(D){fetch("/admin/qr/public",{credentials:"same-origin"}).then(_=>_.ok?_.json():null).then(_=>{_&&B(D,_)}).catch(()=>{})}function N(){let D=document.getElementById("settings-grid");!D||document.getElementById(c)||(D.insertAdjacentHTML("beforeend",v()),window.ServerI18n.bindLanguageSelector(),x())}document.addEventListener("admin-route-applied",({detail:D})=>{D.route==="system"&&D.leaf==="overview"&&N()})})()});var Ht=be(()=>{(function(){"use strict";let c="sec-polls",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(x){return String(x).replace(/[&<>"']/g,function(B){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[B]})};function f(){return`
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
  `}function T(){let x=document.getElementById("sec-polls");if(!x)return;let B=x.querySelector("[data-poll-queue]"),$=x.querySelector("[data-poll-editor]"),N=x.querySelector("[data-poll-view-builder]"),D=x.querySelector("[data-poll-view-live]"),_=x.querySelector("[data-poll-view-results]"),y="danmu.adminPollQueue.v2";function b(){return"q_"+Math.random().toString(36).slice(2,8)}function P(){return"o_"+Math.random().toString(36).slice(2,6)}function E(Q){return{id:P(),label:""}}function A(){return{id:b(),text:"",timer:90,image_url:"",server_q_id:"",options:[E("A"),E("B")]}}let L=null,O="builder",S=null,g=0,m=!1,w="danmu.poll.autoAdvance";function d(Q){m=Q;try{Q?sessionStorage.setItem(w,e.pollId):sessionStorage.removeItem(w)}catch{}}let l=!1,i=null,s=[];try{let Q=localStorage.getItem(y);if(Q){let ne=JSON.parse(Q);Array.isArray(ne)?s=ne:ne&&Array.isArray(ne.queue)&&(s=ne.queue)}}catch{}(!Array.isArray(s)||s.length===0)&&(s=[A()]),s.forEach(Q=>{typeof Q.image_url!="string"&&(Q.image_url=""),typeof Q.server_q_id!="string"&&(Q.server_q_id="")});let n=s[0].id,o="manual",u=null,r=null,e={pollId:"",active:!1,currentIndex:-1,statusTimer:null};function t(){try{localStorage.setItem(y,JSON.stringify({queue:s,activeId:n,mode:o}))}catch{}}function a(Q){return s.find(ne=>ne.id===Q)}function p(Q,ne){let le=a(Q);le&&Object.assign(le,ne)}function C(Q,ne,le){let re=Q.slice(),[pe]=re.splice(ne,1);return re.splice(le,0,pe),re}function I(){B.innerHTML="",s.forEach((Q,ne)=>{let le=document.createElement("div");le.className="admin-poll-qrow",Q.id===n&&le.classList.add("is-active");let re=e.active&&e.currentIndex===ne;re&&le.classList.add("is-running"),le.dataset.qid=Q.id,le.draggable=!0;let pe=!!Q.image_url;le.innerHTML=`
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">\u22EE\u22EE</span>
            <span class="idx">${ne+1}</span>
            <div class="info">
              <div class="text">${v(Q.text||ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount",{n:Q.options.length})} \xB7 ${Q.timer===0?ServerI18n.t("pollBuilderNoTimeLimit"):Q.timer+"s"} \xB7 ${pe?ServerI18n.t("pollBuilderHasImage"):ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${re?'<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">\u25CF '+ServerI18n.t("uiLive")+"</span>":Q.id===n?`<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>`:""}
          `,B.appendChild(le)})}function F(){let Q=a(n)||s[0];if(!Q){$.innerHTML="";return}let ne=s.indexOf(Q);$.innerHTML=`
          <div class="admin-poll-edit-head">
            <span class="idx">${ne+1}</span>
            <div class="head-info">
              <span class="title">${ServerI18n.t("pollBuilderEditQuestionTitle",{n:ne+1})}</span>
            </div>
            <span class="progress">Q${ne+1} / ${s.length}</span>
          </div>

          <div class="admin-poll-field-label">${ServerI18n.t("pollQuestion")}</div>
          <input type="text" class="admin-poll-q-text" data-ed-text value="${v(Q.text||"")}" placeholder="${ServerI18n.t("pollBuilderQuestionPlaceholder")}" maxlength="200" />

          <div class="admin-poll-field-label">${ServerI18n.t("pollBuilderFieldQuestionImage")}</div>
          <div class="admin-poll-q-image">
            ${Q.image_url?`
              <img class="admin-poll-q-image-thumb" src="${v(Q.image_url)}" alt="" />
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
            ${Q.options.map((le,re)=>`
              <div class="admin-poll-opt" data-oid="${le.id}" draggable="true">
                <span class="drag-handle">\u22EE\u22EE</span>
                <span class="opt-tag">${String.fromCharCode(65+re)}</span>
                <!-- 2026-10-29\uFF1A\u9078\u9805\u5716\u7247\u9215\u79FB\u9664\u3002\u5B83\u53EA\u628A opt.img \u8A2D\u6210\u5B57\u4E32
                     "placeholder"\uFF0C\u6C92\u6709\u4E0A\u50B3\u3001\u6C92\u6709\u9001\u51FA\u3001\u5F8C\u7AEF schema \u4E5F\u53EA\u6536
                     options \u5B57\u4E32\u9663\u5217\u2014\u2014\u662F\u4E00\u9846\u770B\u8D77\u4F86\u80FD\u7528\u7684\u5047\u6309\u9215\u3002 -->
                <input type="text" data-ed-opt-text="${le.id}" value="${v(le.label||"")}" placeholder="${ServerI18n.t("pollBuilderOptionPlaceholder",{letter:String.fromCharCode(65+re)})}" maxlength="100" />
                ${Q.options.length>2?`<button type="button" class="opt-remove" data-ed-opt-remove="${le.id}" title="${ServerI18n.t("pollBuilderDeleteTitle")}">${window.AdminUtils.closeIcon}</button>`:""}
              </div>
            `).join("")}
            ${Q.options.length<6?`<button type="button" class="admin-poll-opt-add" data-ed-opt-add>${ServerI18n.t("pollBuilderAddOptionBtn",{n:Q.options.length})}</button>`:""}
          </div>

          <div class="admin-poll-edit-foot">
            <label class="foot-field">
              <span>${ServerI18n.t("pollBuilderTimeLimitLabel")}</span>
              <select data-ed-timer>
                <option value="30"${Q.timer===30?" selected":""}>30s</option>
                <option value="90"${Q.timer===90?" selected":""}>90s</option>
                <option value="180"${Q.timer===180?" selected":""}>${ServerI18n.t("pollBuilderTimer3Min")}</option>
                <option value="300"${Q.timer===300?" selected":""}>${ServerI18n.t("pollBuilderTimer5Min")}</option>
                <option value="0"${Q.timer===0?" selected":""}>${ServerI18n.t("pollBuilderNoTimeLimit")}</option>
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
        `}function U(){L&&L.active?O="live":S?O="results":O="builder",x.dataset.pollView=O;let Q=x.querySelector("#pollStatusDisplay");Q&&(Q.hidden=O!=="builder"),N.hidden=O!=="builder",D.hidden=O!=="live",_.hidden=O!=="results",I(),F(),te(),O==="live"?k():O==="results"&&q(),O==="live"?V():oe()}function V(){i||(i=setInterval(()=>{O!=="live"||!L||!L.active||j()},1e3))}function oe(){i&&(clearInterval(i),i=null)}function W(Q,ne){if(!Q||!Q.time_limit_seconds)return null;if(!ne)return Q.time_limit_seconds;let le=Date.now()/1e3-ne;return Math.max(0,Math.ceil(Q.time_limit_seconds-Math.max(0,le)))}function R(Q){if(Q==null)return"\u221E";let ne=String(Math.floor(Q/60)).padStart(2,"0"),le=String(Q%60).padStart(2,"0");return`${ne}:${le}`}function h(Q,ne){return Q==null?ServerI18n.t("pollBuilderNoTimeLimit"):ne>0&&Q===0?ServerI18n.t("pollBuilderTimeUp"):R(Q)}function k(){if(!L||!L.questions||L.questions.length===0){D.innerHTML="";return}let Q=L.current_index>=0?L.current_index:0,ne=L.questions.length,le=L.questions[Q],re=W(le,L.question_started_at??L.started_at),pe=le.time_limit_seconds||0,ue=pe>0&&re!=null?Math.max(0,Math.min(1,re/pe)):1,ge=pe>0&&re!=null&&re<=Math.max(5,pe*.15),Ee=le.options.reduce((G,Y)=>G+(Y.count||0),0),Ae=[...le.options].sort((G,Y)=>(Y.count||0)-(G.count||0)),Be=Ae[0]?Ae[0].count:0,Me=L.questions[Q+1],Ce=110,De=Ce/2-6,X=2*Math.PI*De,ae=X*ue;D.innerHTML=`
          <div class="admin-polls-live-grid">
            <!-- LEFT \xB7 big HUD -->
            <div class="admin-polls-live-card">
              <div class="admin-polls-live-strip">
                <span class="admin-polls-live-chip">
                  <span class="dot"></span>${ServerI18n.t("uiLive")} \xB7 #${v((L.poll_id||"").slice(-6))}
                </span>
                <span class="admin-polls-live-progress">
                  ${ServerI18n.t("pollBuilderLiveQuestionProgress",{idx:`<strong>${Q+1}</strong>`,total:ne})}
                </span>
                <div class="admin-polls-live-time" data-live-time>
                  <div class="admin-polls-live-ring">
                    <svg viewBox="0 0 ${Ce} ${Ce}" width="56" height="56">
                      <circle cx="${Ce/2}" cy="${Ce/2}" r="${De}" fill="none"
                        stroke="rgba(148,163,184,0.25)" stroke-width="4" />
                      <circle data-live-ring cx="${Ce/2}" cy="${Ce/2}" r="${De}" fill="none"
                        stroke="${ge?"var(--hud-crimson)":"var(--color-primary)"}" stroke-width="5"
                        stroke-dasharray="${ae} ${X}" stroke-linecap="round"
                        transform="rotate(-90 ${Ce/2} ${Ce/2})"
                        style="filter: drop-shadow(0 0 4px ${ge?"var(--hud-crimson)":"var(--color-primary)"})" />
                    </svg>
                  </div>
                  <div>
                    <div class="poll-caption">${ServerI18n.t("pollBuilderRemainingLabel")}</div>
                    <div class="mmss ${ge?"is-low":""}" data-live-mmss>${v(h(re,pe))}</div>
                  </div>
                </div>
              </div>

              <div class="admin-polls-live-question">
                <div class="text">${v(le.text||"")}</div>
              </div>

              <div class="admin-polls-live-bars">
                ${Ae.map(G=>{let Y=Ee>0?G.count/Ee*100:0,ee=(G.count||0)>0&&G.count===Be;return`
                    <div class="admin-polls-live-bar ${ee?"is-leader":""}">
                      <div class="row">
                        <span class="tag">${v(G.key)}</span>
                        <span class="lbl">${v(G.text||"")}</span>
                        ${ee?`<span class="lead">${ServerI18n.t("pollBuilderLeadingBadge")}</span>`:""}
                        <span class="pct">${Y.toFixed(0)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:G.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${Y.toFixed(1)}%"></div></div>
                    </div>
                  `}).join("")}
              </div>

              <div class="admin-polls-live-foot">
                <span class="meta">${ServerI18n.t("pollBuilderTotalVotesLabel",{total:`<strong data-live-total>${Ee}</strong>`})}</span>
                ${Me?`<span class="sep"></span><span class="meta">${ServerI18n.t("pollBuilderNextQuestionLabel",{text:`<em>${v(Me.text||"")}</em>`})}</span>`:""}
                <div class="actions">
                  <button type="button" class="admin-polls-live-btn" data-live-action="advance" ${Q>=ne-1?"disabled":""}>${ServerI18n.t("pollBuilderLiveAdvanceBtn")}</button>
                  <button type="button" class="admin-polls-live-btn is-danger" data-live-action="end">${ServerI18n.t("pollBuilderLiveEndBtn")}</button>
                </div>
              </div>
            </div>

            <!-- RIGHT \xB7 queue mini + broadcast -->
            <aside class="admin-polls-live-rail">
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderQuestionProgressTitle")}</span>
                  <span class="poll-caption">${Q+1}/${ne}</span>
                </div>
                <div class="admin-polls-live-queue">
                  ${L.questions.map((G,Y)=>{let ee=Y<Q?"done":Y===Q?"active":"queued";return`
                      <div class="admin-polls-live-qmini is-${ee}">
                        <span class="idx">${ee==="done"?"\u2713":Y+1}</span>
                        <span class="t">${v(G.text||ServerI18n.t("pollBuilderEmptyShort"))}</span>
                        ${ee==="active"?'<span class="dot"></span>':""}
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
        `}function j(){if(!L||!L.active)return;let Q=L.current_index>=0?L.current_index:0,ne=L.questions[Q];if(!ne)return;let le=W(ne,L.question_started_at??L.started_at),re=ne.time_limit_seconds||0,pe=D.querySelector("[data-live-mmss]"),ue=D.querySelector("[data-live-ring]");if(pe&&(pe.textContent=h(le,re),pe.classList.toggle("is-low",re>0&&le!=null&&le<=Math.max(5,re*.15))),ue&&re>0&&le!=null){let ge=+ue.getAttribute("r"),Ee=2*Math.PI*ge,Ae=Math.max(0,Math.min(1,le/re));ue.setAttribute("stroke-dasharray",`${Ee*Ae} ${Ee}`);let Be=le<=Math.max(5,re*.15);ue.setAttribute("stroke",Be?"var(--hud-crimson)":"var(--color-primary)")}m&&re>0&&le===0&&(Q>=L.questions.length-1?Ie():_e())}function q(){let Q=S;if(!Q||!Q.questions||Q.questions.length===0){_.innerHTML="";return}let ne=Q.questions.length,le=Math.max(0,Math.min(g,ne-1)),re=Q.questions[le],pe=re.options.reduce((ae,G)=>ae+(G.count||0),0),ue=[...re.options].sort((ae,G)=>(G.count||0)-(ae.count||0)),ge=ue[0]||{key:"-",text:"\u2014",count:0},Ee=ue.filter(ae=>ae.count>0&&ae.count===ge.count),Ae=ue[1],Be=pe>0?ge.count/pe*100:0,Me=Ae?Math.max(0,ge.count-Ae.count):ge.count,Ce=Q.started_at||0,De=Q.ended_at||Date.now()/1e3,X=Math.max(0,Math.round(De-Ce));_.innerHTML=`
          <div class="admin-polls-results-grid">
            <div class="admin-polls-results-main">
              <!-- Tabs for per-question pagination -->
              ${ne>1?`
                <div class="admin-polls-results-tabs" role="group">
                  ${Q.questions.map((ae,G)=>`
                    <button type="button" aria-pressed="${G===le}" class="${G===le?"is-active":""}" data-results-tab="${G}">
                      Q${G+1}<span class="t">${v((ae.text||"").slice(0,24))}</span>
                    </button>
                  `).join("")}
                </div>`:""}

              <div class="admin-polls-results-head">
                <div class="meta">
                  <span class="admin-ui-chip admin-poll-result-state">${ServerI18n.t("pollStateEnded")}</span>
                  <span>Q${le+1}/${ne} \xB7 ${ServerI18n.t("pollBuilderResultsMetaLine",{dur:R(X),n:pe})}</span>
                </div>
                <div class="text">${v(re.text||"")}</div>
              </div>

              <div class="admin-polls-results-winner">
                ${Ee.length===1?`<div class="badge">${v(ge.key)}</div>
                <div class="info">
                  <div class="lbl">${v(ge.text||"\u2014")}</div>
                  <div class="sub">${ServerI18n.t("pollBuilderVoteCount",{n:ge.count})} \xB7 ${Be.toFixed(1)}% ${Ae?ServerI18n.t("pollBuilderLeadOverRunnerUp",{lead:Me}):""}</div>
                </div>
                <div class="pct">${Be.toFixed(0)}<span>%</span></div>`:`
                <div class="info">
                  <div class="lbl">${ServerI18n.t(Ee.length?"pollResultsTie":"pollResultsEmpty")}</div>
                  ${Ee.length?`<div class="sub">${Ee.map(ae=>v(ae.key)).join(" \xB7 ")}</div>`:""}
                </div>`}
              </div>

              <div class="admin-polls-results-list">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderFullResultsTitle")}</span>
                  <span class="poll-caption">${ServerI18n.t("uiResults")} \xB7 ${ServerI18n.t("pollBuilderVoteCount",{n:pe})}</span>
                </div>
                ${ue.map(ae=>{let G=pe>0?ae.count/pe*100:0,Y=Ee.includes(ae),ee=ue.findIndex(de=>de.count===ae.count)+1;return`
                    <div class="admin-polls-results-bar ${Y?"is-winner":""}">
                      <div class="row">
                        <span class="rank">${pe?"#"+ee:"\u2014"}</span>
                        <span class="tag">${v(ae.key)}</span>
                        <span class="lbl">${v(ae.text||"")}</span>
                        <span class="pct">${G.toFixed(1)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:ae.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${G.toFixed(1)}%"></div></div>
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
                  <span class="big">${pe}</span>
                  <span class="unit">${ServerI18n.t("pollBuilderVotesThisQuestion")}</span>
                </div>
                <div class="admin-polls-results-meta-row">
                  <span>${ServerI18n.t("pollBuilderOptionsCountLabel",{n:re.options.length})}</span>
                  <span>${ServerI18n.t("pollBuilderTimeLimitLabel")} ${re.time_limit_seconds?R(re.time_limit_seconds):ServerI18n.t("pollBuilderNone")}</span>
                </div>
              </div>

              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderTimelineTitle")}</span>
                </div>
                <div class="admin-polls-results-timeline">
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderStartedLabel")}</span><span class="v">${Q.started_at?new Date(Q.started_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderEndedLabel")}</span><span class="v">${Q.ended_at?new Date(Q.ended_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderDurationLabel")}</span><span class="v">${R(X)}</span></div>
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
        `}function K(Q){let ne=[["question_index","question","option_key","option_text","count","percentage"]];return Q.questions.forEach((le,re)=>{let pe=le.options.reduce((ue,ge)=>ue+(ge.count||0),0);le.options.forEach(ue=>{let ge=pe>0?(ue.count/pe*100).toFixed(1):"0";ne.push([re+1,le.text,ue.key,ue.text,ue.count,ge])})}),ne.map(le=>le.map(window.AdminUtils.csvCell).join(",")).join(`
`)}function Z(Q,ne,le){let re=new Blob([le],{type:ne}),pe=document.createElement("a");pe.href=URL.createObjectURL(re),pe.download=Q,document.body.appendChild(pe),pe.click(),setTimeout(()=>{URL.revokeObjectURL(pe.href),pe.remove()},0)}x.addEventListener("click",Q=>{let ne=Q.target.closest("[data-live-action]");if(ne){let ue=ne.dataset.liveAction;ue==="advance"?_e():ue==="end"?Ie():ue==="pause"&&(d(!1),k());return}let le=Q.target.closest("[data-live-toggle]");if(le){d(!m),le.classList.toggle("is-on",m),le.setAttribute("aria-checked",String(m));return}let re=Q.target.closest("[data-results-tab]");if(re){g=+re.dataset.resultsTab||0,q(),_.querySelector(`[data-results-tab="${g}"]`)?.focus({preventScroll:!0});return}let pe=Q.target.closest("[data-results-action]");if(pe){let ue=pe.dataset.resultsAction,ge=S;if(!ge)return;if(ue==="copy"){let Ee=ge.questions.map((Ae,Be)=>{let Me=Ae.options.reduce((De,X)=>De+(X.count||0),0),Ce=Ae.options.map(De=>{let X=Me>0?(De.count/Me*100).toFixed(1):"0.0";return`  ${De.key}. ${De.text} \u2014 ${ServerI18n.t("pollBuilderVoteCount",{n:De.count})} (${X}%)`});return`Q${Be+1}: ${Ae.text}
${Ce.join(`
`)}`}).join(`

`);window.AdminUtils.copyText(Ee,ServerI18n.t("pollBuilderToastResultsCopied"))}else ue==="csv"?Z(`poll_${(ge.poll_id||"results").slice(-8)}.csv`,"text/csv;charset=utf-8",K(ge)):ue==="json"?Z(`poll_${(ge.poll_id||"results").slice(-8)}.json`,"application/json",JSON.stringify(ge,null,2)):ue==="reset"&&(S=null,g=0,U());return}}),B.addEventListener("dragstart",Q=>{let ne=Q.target.closest(".admin-poll-qrow");ne&&(u=ne.dataset.qid,ne.classList.add("is-dragging"))}),B.addEventListener("dragend",Q=>{let ne=Q.target.closest(".admin-poll-qrow");ne&&ne.classList.remove("is-dragging"),u=null,B.querySelectorAll(".is-drag-over").forEach(le=>le.classList.remove("is-drag-over"))}),B.addEventListener("dragover",Q=>{Q.preventDefault();let ne=Q.target.closest(".admin-poll-qrow");!ne||!u||ne.dataset.qid===u||(B.querySelectorAll(".is-drag-over").forEach(le=>le.classList.remove("is-drag-over")),ne.classList.add("is-drag-over"))}),B.addEventListener("drop",Q=>{Q.preventDefault();let ne=Q.target.closest(".admin-poll-qrow");if(!ne||!u)return;let le=s.findIndex(pe=>pe.id===u),re=s.findIndex(pe=>pe.id===ne.dataset.qid);le<0||re<0||le===re||(s=C(s,le,re),t(),U())}),B.addEventListener("click",Q=>{let ne=Q.target.closest(".admin-poll-qrow");ne&&(n=ne.dataset.qid,t(),U())}),$.addEventListener("input",Q=>{let ne=a(n);if(ne){if(Q.target.matches("[data-ed-text]")){ne.text=Q.target.value,t(),I();return}if(Q.target.matches("[data-ed-opt-text]")){let le=Q.target.dataset.edOptText,re=ne.options.find(pe=>pe.id===le);re&&(re.label=Q.target.value,t(),I())}}}),$.addEventListener("change",Q=>{let ne=a(n);ne&&Q.target.matches("[data-ed-timer]")&&(ne.timer=+Q.target.value,t(),I())}),$.addEventListener("click",async Q=>{let ne=a(n);if(!ne)return;let le=Q.target.closest("[data-ed-opt-remove]");if(le){let pe=le.dataset.edOptRemove;ne.options.length>2&&(ne.options=ne.options.filter(ue=>ue.id!==pe),t(),F(),I());return}if(Q.target.closest("[data-ed-opt-add]")){ne.options.length<6&&(ne.options.push(E()),t(),F(),I());return}let re=Q.target.closest("[data-ed-action]");if(re)if(re.dataset.edAction==="remove-q"){if(s.length>1&&await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("pollBuilderRemoveQConfirmTitle"),subtitle:ServerI18n.t("cfmSubRemoveQuestion"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("pollBuilderRemoveQConfirmBody"),confirmLabel:ServerI18n.t("pollBuilderRemoveQConfirmTitle")})){let ue=s.findIndex(ge=>ge.id===n);s=s.filter(ge=>ge.id!==n),n=s[Math.min(ue,s.length-1)].id,t(),U()}}else if(re.dataset.edAction==="upload-q-image"){let pe=$.querySelector("[data-ed-q-image-input]");pe&&pe.click()}else re.dataset.edAction==="remove-q-image"&&(ne.image_url="",t(),F(),I())}),$.addEventListener("change",async Q=>{if(!Q.target.matches("[data-ed-q-image-input]"))return;let ne=Q.target.files&&Q.target.files[0];if(!ne)return;let le=a(n);if(!le)return;if(!e.pollId){showToast&&showToast(ServerI18n.t("pollBuilderToastNeedSession"),!1),Q.target.value="";return}if(!le.server_q_id){showToast&&showToast(ServerI18n.t("pollBuilderToastNotSynced"),!1),Q.target.value="";return}if(ne.size>2*1024*1024){showToast&&showToast(ServerI18n.t("pollBuilderToastImageTooLarge"),!1),Q.target.value="";return}let re=new FormData;re.append("file",ne);try{let pe=await csrfFetch(`/admin/poll/${encodeURIComponent(e.pollId)}/upload-image/${encodeURIComponent(le.server_q_id)}`,{method:"POST",body:re}),ue=await pe.json().catch(()=>({}));if(!pe.ok)throw new Error(ue.error||"upload failed");le.image_url=ue.image_url,t(),F(),I(),showToast&&showToast(ServerI18n.t("pollBuilderToastImageUploaded"),!0)}catch(pe){showToast&&showToast(String(pe.message||pe),!1)}finally{Q.target.value=""}}),$.addEventListener("dragstart",Q=>{let ne=Q.target.closest(".admin-poll-opt");ne&&(r=ne.dataset.oid,ne.classList.add("is-dragging"))}),$.addEventListener("dragend",Q=>{$.querySelectorAll(".is-dragging, .is-drag-over").forEach(ne=>ne.classList.remove("is-dragging","is-drag-over")),r=null}),$.addEventListener("dragover",Q=>{let ne=Q.target.closest(".admin-poll-opt");!ne||!r||ne.dataset.oid===r||(Q.preventDefault(),$.querySelectorAll(".is-drag-over").forEach(le=>le.classList.remove("is-drag-over")),ne.classList.add("is-drag-over"))}),$.addEventListener("drop",Q=>{Q.preventDefault();let ne=Q.target.closest(".admin-poll-opt"),le=a(n);if(!ne||!r||!le)return;let re=le.options.findIndex(ue=>ue.id===r),pe=le.options.findIndex(ue=>ue.id===ne.dataset.oid);re<0||pe<0||re===pe||(le.options=C(le.options,re,pe),t(),F())}),x.addEventListener("click",Q=>{if(Q.target.closest("[data-poll-action='add']")){let ue=A();s.push(ue),n=ue.id,t(),U();return}let le=Q.target.closest("[data-poll-template]");if(le){let ue=A(),ge=le.dataset.pollTemplate,Ee=["A","B","C","D","E"],Ae=Be=>Be.map((Me,Ce)=>{let De=E(Ee[Ce]);return De.label=Me,De});ge==="yesno"?(ue.text="",ue.options=Ae([ServerI18n.t("pollTemplateYes"),ServerI18n.t("pollTemplateNo")])):ge==="stars"?(ue.timer=60,ue.options=Ae(["1","2","3","4","5"])):ge==="four"&&(ue.options=Ae(["","","",""])),s.push(ue),n=ue.id,t(),U();return}let re=Q.target.closest("[data-poll-mode]");re&&(o=re.dataset.pollMode,x.querySelectorAll("[data-poll-mode]").forEach(ue=>ue.classList.toggle("is-active",ue===re)),t());let pe=Q.target.closest("[data-poll-session-action]");if(pe){let ue=pe.dataset.pollSessionAction;ue==="start"?me():ue==="advance"?_e():ue==="end"&&Ie()}});function te(){let Q=x.querySelector("[data-poll-session]");if(!Q)return;let ne=Q.querySelector("[data-poll-session-status]"),le=Q.querySelector("[data-poll-session-action='start']"),re=Q.querySelector("[data-poll-session-action='advance']"),pe=Q.querySelector("[data-poll-session-action='end']");if(!e.pollId||!e.active){ne.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`,le.hidden=!1,re.hidden=!0,pe.hidden=!0;return}let ue=L?.questions.length??s.length,ge=e.currentIndex+1,Ee=e.currentIndex>=ue-1;ne.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${ge} / ${ue}</span>`,le.hidden=!0,re.hidden=Ee,pe.hidden=!1}function ie(Q,ne){e.pollId=Q.poll_id,e.active=!0,e.currentIndex=Q.current_index,L=Q,S=null,d(ne),U(),xe()}x.addEventListener("admin-poll-active",({detail:Q})=>{if(l||e.active||S||!Q.poll_id||!Q.questions?.[Q.current_index])return;let ne=!1;try{ne=sessionStorage.getItem(w)===Q.poll_id}catch{}ie(Q,ne)});function ce(Q){return csrfFetch("/admin/poll/"+Q,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:e.pollId})})}async function me(){if(!l){l=!0;try{let Q=s.map((ge,Ee)=>{let Ae=(ge.text||"").trim(),Be=ge.options.map(Me=>(Me.label||"").trim()).filter(Boolean);if(!Ae)throw new Error(ServerI18n.t("pollBuilderErrMissingText",{n:Ee+1}));if(Be.length<2)throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions",{n:Ee+1}));return{text:Ae,options:Be,time_limit_seconds:ge.timer&&ge.timer>0?ge.timer:null}});if(!Q.length)throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));let ne=(()=>{let ge=s.map(Ee=>Number(Ee.timer)||0).filter(Ee=>Ee>0);return ge.length?Math.round(ge.reduce((Ee,Ae)=>Ee+Ae,0)/ge.length):null})(),le=await csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questions:Q,mode:o||"manual",default_duration_s:ne})}),re=await le.json().catch(()=>({}));if(!le.ok)throw new Error(re.error||ServerI18n.t("pollBuilderErrCreateFailed"));e.pollId=re.poll_id,(re.questions||[]).forEach((ge,Ee)=>{s[Ee]&&(s[Ee].server_q_id=ge.id)}),t();let pe=await ce("start"),ue=await pe.json().catch(()=>({}));if(!pe.ok)throw new Error(ue.error||ServerI18n.t("pollBuilderErrStartFailed"));ie(ue,ue.mode==="auto"),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionStarted"),!0)}catch(Q){showToast&&showToast(String(Q.message||Q),!1)}finally{l=!1}}}async function _e(){if(!l){l=!0;try{let Q=await ce("advance"),ne=await Q.json().catch(()=>({}));if(!Q.ok)throw new Error(ne.error||ServerI18n.t("pollBuilderErrAdvanceFailed"));e.currentIndex=ne.current_index,e.active=!!ne.active,L=ne,U(),showToast&&showToast(ServerI18n.t("pollBuilderToastAdvanced",{n:e.currentIndex+1}),!0)}catch(Q){showToast&&showToast(String(Q.message||Q),!1)}finally{l=!1}}}async function Ie(){if(!l){l=!0;try{let Q=await ce("end"),ne=await Q.json();if(!Q.ok)throw new Error(ne.error||ServerI18n.t("pollBuilderErrEndFailed"));ne.questions&&(S=ne,g=Math.max(0,ne.current_index??0)),d(!1),e.active=!1,e.pollId="",e.currentIndex=-1,L=null,e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),U(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionEnded"),!0)}catch(Q){showToast&&showToast(String(Q.message||Q),!1)}finally{l=!1}}}function xe(){e.statusTimer&&clearInterval(e.statusTimer),e.statusTimer=setInterval(async()=>{if(e.pollId)try{let Q=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!Q.ok)return;let ne=await Q.json();if(!e.active||l)return;if(ne.state==="idle"){clearInterval(e.statusTimer),e.statusTimer=null,d(!1),e.active=!1,e.pollId="",e.currentIndex=-1,L=null,U();return}if(ne.poll_id!==e.pollId||ne.current_index<e.currentIndex)return;e.active=!!ne.active,e.currentIndex=ne.current_index??-1;let le=L,re=!!le?.active;if(L=ne,ne.active||(d(!1),clearInterval(e.statusTimer),e.statusTimer=null,re&&ne.questions&&!S&&(S=ne,g=ne.current_index>=0?ne.current_index:0),L=null),O==="live"&&ne.active){if(le?.current_index===ne.current_index&&le?.total_votes===ne.total_votes)return;let pe=D.contains(document.activeElement)?document.activeElement:null;k(),pe?.dataset.liveToggle&&D.querySelector("[data-live-toggle]")?.focus({preventScroll:!0}),pe?.dataset.liveAction&&D.querySelector(`[data-live-action="${pe.dataset.liveAction}"]`)?.focus({preventScroll:!0})}else U()}catch{}},2e3)}window.addEventListener("beforeunload",()=>{e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),oe()}),U(),document.dispatchEvent(new Event("admin-poll-ready"))}function M(){let x=document.getElementById("settings-grid");!x||document.getElementById(c)||(x.insertAdjacentHTML("beforeend",f()),document.getElementById(c)&&T())}document.addEventListener("admin-panel-rendered",M),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&M()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),M()})})()});var jt=be(()=>{(function(){"use strict";let T="sec-live-feed",M={slido:"Slido",discord:"Discord",obs:"OBS",bookmarklet:"Bookmarklet"},x=[],B=[],$=!1,N="",D="all",_=0,y=0,b=null,P=null,E=null;function A(G){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(G):String(G??"").replace(/[&<>"']/g,function(Y){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[Y]})}function L(G,Y){return G?G.length>Y?G.slice(0,Y)+"\u2026":G:""}function O(G){let Y=new Date(G),ee=de=>String(de).padStart(2,"0");return`${ee(Y.getHours())}:${ee(Y.getMinutes())}:${ee(Y.getSeconds())}`}function S(G){if(!N)return!0;let Y=N.toLowerCase(),ee=G.data;return ee.text&&ee.text.toLowerCase().includes(Y)||ee.nickname&&ee.nickname.toLowerCase().includes(Y)||ee.fingerprint&&ee.fingerprint.toLowerCase().includes(Y)||ee.layout&&ee.layout.toLowerCase().includes(Y)}function g(G){return D==="muted"?!!G.muted:!0}function m(){D="all",document.querySelectorAll(".admin-live-feed-tab").forEach(G=>G.classList.toggle("is-active",G.dataset.tab==="all"))}function w(){N="",E&&(E.value=""),m()}function d(G,Y){if(window.AdminEmpty&&typeof window.AdminEmpty.renderCustom=="function"){let de;return G==="paused"?de=window.AdminEmpty.renderCustom({icon:"\u23F8",title:ServerI18n.t("lfPausedTitle"),desc:Y||ServerI18n.t("lfPausedDesc"),accent:"var(--color-ink-warning)"}):G==="no-result"?de=window.AdminEmpty.renderCustom({icon:"\u25CB",title:ServerI18n.t("lfNoMatchTitle"),desc:Y||ServerI18n.t("lfNoMatchDesc")}):de=window.AdminEmpty.render("messages"),de.classList.add("admin-proto-placeholder-box","admin-live-feed-empty-placeholder"),de.setAttribute("data-empty-kind","live-feed"),de}let ee=document.createElement("div");return ee.className="admin-proto-placeholder-box admin-live-feed-empty-placeholder",ee.setAttribute("data-empty-kind","live-feed"),ee.innerHTML=`<div class="admin-proto-placeholder-title">${A(G)}</div><div class="admin-proto-placeholder-body">${A(Y||"")}</div>`,ee}function l(G){let Y=G.data,ee=document.createElement("div");ee.className="admin-live-feed-row"+(G.muted?" is-muted":""),ee.dataset.id=G.id,ee.tabIndex=-1;let de=document.createElement("span");de.className="admin-live-feed-time",de.textContent=O(G.ts),ee.appendChild(de);let ke=[M[Y.integration]];Y.layout&&Y.layout.toLowerCase()!=="scroll"&&ke.push(Y.layout);let Pe=ke.filter(Boolean).join(" \xB7 ");if(Pe){let Le=document.createElement("span");Le.className="admin-ui-chip admin-live-feed-tag",Le.textContent=Pe,ee.appendChild(Le)}let Re=document.createElement("span");Re.className="admin-live-feed-text",Re.textContent=L(Y.text||"",80),Re.title=Y.text||"",ee.appendChild(Re);let Ue=document.createElement("span");Ue.className="admin-live-feed-identity",window.AdminIdentity&&Ue.appendChild(AdminIdentity.render({nickname:Y.nickname||"",fp:"",onNicknameClick:function(Le){!Le||!E||(E.value=Le,E.dispatchEvent(new Event("input",{bubbles:!0})),E.focus())}})),ee.appendChild(Ue);let Ne=document.createElement("span");if(Ne.className="admin-live-feed-actions is-hover-reveal",Y.message_id){let Le=document.createElement("button");Le.type="button",Le.className="admin-ui-chip admin-live-feed-action",Le.textContent=ServerI18n.t("lfRecallBtn"),Le.title=ServerI18n.t("lfRecallTitle"),Le.addEventListener("click",je=>{je.stopPropagation(),s(G)}),Ne.appendChild(Le)}let qe=document.createElement("button");if(qe.type="button",qe.className="admin-ui-chip is-danger admin-live-feed-action",qe.textContent=ServerI18n.t("blockKeywordBtn"),qe.title=ServerI18n.t("blockKeywordTitle"),qe.addEventListener("click",Le=>{Le.stopPropagation(),n("keyword",Y.text,G.id)}),Ne.appendChild(qe),Y.fingerprint){let Le=document.createElement("button");Le.type="button",Le.className="admin-ui-chip is-warn admin-live-feed-action",Le.textContent=ServerI18n.t("blockFpBtn"),Le.title=ServerI18n.t("blockFpTitle").replace("{fp}",Y.fingerprint),Le.addEventListener("click",je=>{je.stopPropagation(),n("fingerprint",Y.fingerprint,G.id)}),Ne.appendChild(Le)}return ee.appendChild(Ne),ee.classList.add("is-clickable"),ee.addEventListener("click",Le=>{Le.target.closest(".admin-live-feed-actions")||i(G)}),ee.addEventListener("keydown",Le=>{Le.key!=="Enter"||Le.target.closest("button")||(Le.preventDefault(),i(G))}),ee}function i(G){window.AdminMessageDrawer&&typeof window.AdminMessageDrawer.open=="function"&&window.AdminMessageDrawer.open(G)}async function s(G){let Y=G&&G.data&&G.data.message_id;if(!Y)return;let ee=await window.AdminModeration.recall(Y);if(!ee.ok){console.error("[LiveFeed] Recall failed:",ee.error),showToast(ServerI18n.t("lfRecallFailed"),!1);return}G.recalled=!0;let de=o(G.id);de&&de.classList.add("is-recalled"),showToast(ServerI18n.t("lfRecallDone"))}async function n(G,Y,ee){if(!(!Y||!await(G==="keyword"?window.AdminModeration.blockKeyword:window.AdminModeration.blockFingerprint).call(window.AdminModeration,Y))){if(ee){let Pe=x.find(Re=>Re.id===ee);Pe&&(Pe.muted=!0)}else x.forEach(Pe=>{G==="keyword"&&Pe.data.text===Y&&(Pe.muted=!0),G==="fingerprint"&&Pe.data.fingerprint===Y&&(Pe.muted=!0)});e()}}function o(G){if(!b||!G)return null;let Y=b.children;for(let ee=0;ee<Y.length;ee++)if(Y[ee].dataset&&Y[ee].dataset.id===G)return Y[ee];return null}function u(){let G=document.activeElement,Y=G&&G.closest?G.closest(".admin-live-feed-row"):null;return Y?Y.dataset.id:null}function r(G){if(!G)return;let Y=o(G);Y&&document.activeElement!==Y&&Y.focus({preventScroll:!0})}function e(){if(!b)return;let G=u(),Y=document.createDocumentFragment(),ee=x.filter(de=>S(de)&&g(de));for(let de=ee.length-1;de>=0;de--)Y.appendChild(l(ee[de]));if(b.textContent="",Y.childNodes.length===0){let de=$?d("paused"):x.length===0?d("empty"):d("no-result");b.appendChild(de)}else b.appendChild(Y);p(),r(G)}function t(G){if(!b||!S(G)||!g(G))return null;let Y=b.querySelector("[data-empty-kind='live-feed']");Y&&Y.remove();let ee=b.scrollTop<=8,de=l(G);if(ee)b.insertBefore(de,b.firstChild);else{let ke=b.scrollHeight;b.insertBefore(de,b.firstChild),b.scrollTop+=b.scrollHeight-ke,y+=1}return de}function a(){let G=x.length-200;if(G<=0)return;x.splice(0,G).forEach(ee=>{let de=o(ee.id);de&&de.remove()})}function p(){U(),V(),I()}function C(G,Y){let ee={ts:typeof Y=="number"&&Y>0?Y*1e3:Date.now(),data:G,id:G&&G.message_id?"m"+G.message_id:"e"+ ++_};if(G&&G.status==="blocked"&&(ee.muted=!0),$){B.push(ee),V(),I();return}x.push(ee),t(ee),a(),p()}function I(){let G=document.querySelector("[data-lf-jump]"),Y=document.querySelector("[data-lf-jump-n]");if(!G||!Y)return;let ee=B.length,de=ee>0?ee:y;de>0?(G.hidden=!1,Y.textContent=String(de)):G.hidden=!0}function F(){$&&oe(),y=0,b&&(b.scrollTop=0),I()}function U(){let G=document.querySelector("[data-lf-state]");G&&(G.className=$?"ui-status is-warning":"ui-status is-success",G.textContent=$?ServerI18n.t("lfAutoScrollPaused"):ServerI18n.t("lfAutoScrollOn"))}function V(){let G=document.getElementById(T)||document,Y=(ee,de)=>{let ke=G.querySelector(ee);ke&&(ke.textContent=String(de))};Y("[data-cnt-all]",x.length),Y("[data-cnt-mut]",x.filter(ee=>ee.muted).length)}function oe(){if($=!$,b&&b.setAttribute("aria-live",$?"off":"polite"),P&&(P.textContent=$?ServerI18n.t("resumeBtn"):ServerI18n.t("pauseBtn"),P.classList.toggle("is-primary",$),P.classList.toggle("is-ghost",!$)),$)V(),I();else{for(let G of B)x.push(G);B=[],x.length>200&&x.splice(0,x.length-200),y=0,e()}}function W(){let G=document.getElementById("settings-grid");if(!G)return!1;let Y=`
      <div id="${T}" class="admin-live-feed-page admin-lf-v4 hud-page-stack lg:col-span-2" data-tpl="A">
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
              placeholder="${A(ServerI18n.t("liveFeedSearchPlaceholder"))}"
              class="admin-lf-v4__search" />
            <button id="liveFeedPauseBtn" type="button" class="admin-lf-v4__pausebtn">${A(ServerI18n.t("pauseBtn"))}</button>
            <button id="liveFeedClearBtn" type="button" class="admin-lf-v4__pausebtn">${A(ServerI18n.t("clearBtn"))}</button>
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
      </div>`;return G.insertAdjacentHTML("beforeend",Y),!0}let R=!1,h=null,k=0,j=1500,q=15e3,K=null,Z=!1,te=3e4,ie=null,ce=!1,me=0;function _e(){return!!(ie&&window.EventSource&&ie.readyState===window.EventSource.OPEN)}function Ie(){_e()&&Date.now()-me<te||xe()}async function xe(){if(Z){ce=!0;return}Z=!0,me=Date.now();try{let G=await fetch("/admin/live-feed/recent?since="+encodeURIComponent(k),{credentials:"same-origin"});if(!G.ok)return;let Y=await G.json();if(Array.isArray(Y.entries)){for(let ee of Y.entries)if(!(!ee||!ee.data)){if(typeof ee.seq=="number"){if(ee.seq<=k)continue;k=ee.seq}C(ee.data,ee.ts)}}typeof Y.next_since=="number"&&Y.next_since>k&&(k=Y.next_since)}catch{}finally{Z=!1,ce&&(ce=!1,xe())}}function Q(){let G=K&&!document.hidden&&window.EventSource;G&&!ie?(ie=new EventSource("/admin/live-feed/events"),ie.onmessage=Y=>{let ee=Number(Y.data);(!Number.isFinite(ee)||ee>k)&&xe()}):!G&&ie&&(ie.close(),ie=null)}function ne(){let G=document.getElementById("admin-mobile-nav-root");return G&&getComputedStyle(G).display!=="none"}let le=null,re=!1;function pe(){return!!document.querySelector('.admin-dash-grid[data-active-leaf="queue"]')}function ue(G){let Y=document.querySelector("[data-mn-badge='pending']");Y&&(Y.textContent!==String(G)&&(Y.textContent=String(G)),Y.toggleAttribute("hidden",G===0));let ee=document.getElementById(T);if(!ee)return;let de=ee.querySelector("[data-cnt-q]");de&&de.textContent!==String(G)&&(de.textContent=String(G));let ke=ee.querySelector("[data-lf-pending-link]");ke&&ke.classList.toggle("has-pending",G>0)}async function ge(){if(!(re||pe()||document.hidden||!(K||ne()))){re=!0;try{let G=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!G.ok)return;let Y=await G.json(),ee=Array.isArray(Y.pending)?Y.pending.length:0;pe()||ue(ee)}catch{}finally{re=!1}}}function Ee(){if(R)return;R=!0;function G(){clearInterval(h),clearInterval(le),Q()}function Y(){clearInterval(le),!(document.hidden||!(K||ne()))&&(ge(),le=setInterval(ge,K?5e3:8e3))}function ee(ke=!1){G(),!document.hidden&&((K||ke)&&xe(),Q(),h=setInterval(Ie,K?j:q),Y())}function de(ke){if(K===ke)return;let Pe=K===null;K=ke,ee(Pe)}document.addEventListener("admin-route-applied",({detail:ke})=>{de(ke.route==="live")}),queueMicrotask(()=>{K===null&&de(!0)}),document.addEventListener("visibilitychange",()=>ee()),window.matchMedia?.("(max-width: 768px)")?.addEventListener?.("change",Y),window.addEventListener("beforeunload",G)}function Ae(){window.DANMU_CONFIG?.session?.logged_in&&!document.getElementById(T)&&W()&&(Be(),e())}function Be(){b=document.getElementById("liveFeedList"),P=document.getElementById("liveFeedPauseBtn"),E=document.getElementById("liveFeedSearch");let G=document.getElementById("liveFeedClearBtn"),Y=document.querySelectorAll(".admin-live-feed-tab");P&&P.addEventListener("click",oe),G&&G.addEventListener("click",()=>{x=[],B=[],y=0,e()});let ee=document.querySelector("[data-lf-jump-btn]");if(ee&&ee.addEventListener("click",F),b&&b.addEventListener("scroll",()=>{b.scrollTop<=8&&y>0&&(y=0,I())},{passive:!0}),Y.forEach(de=>{de.addEventListener("click",()=>{Y.forEach(ke=>ke.classList.remove("is-active")),de.classList.add("is-active"),D=de.dataset.tab||"all",e()})}),E){let de=null;E.addEventListener("input",()=>{clearTimeout(de),de=setTimeout(()=>{N=E.value.trim(),e()},200)})}Ee()}function Me(G){if(!("ontouchstart"in window))return;let Y=0,ee=0,de=0,ke=null,Pe=null,Re=!1;function Ue(Ne){if(Ne.querySelector(".admin-live-feed-row__swipe-actions"))return;let qe=Ne.dataset.id,Le=x.find(Ve=>Ve.id===qe),je=!!(Le&&Le.data&&Le.data.message_id),Ke=document.createElement("div");Ke.className="admin-live-feed-row__swipe-actions",Ke.innerHTML=`
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--mask" data-swipe-act="recall" ${je?"":"disabled"}>
          <span class="admin-live-feed-row__swipe-btn-icon">\u25CC</span>${ServerI18n.t("lfRecallBtn")}
        </button>
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--ban" data-swipe-act="ban">
          <span class="admin-live-feed-row__swipe-btn-icon">\u2298</span>${ServerI18n.t("lfSwipeBan")}
        </button>`,Ke.addEventListener("click",function(Ve){let ze=Ve.target.closest("[data-swipe-act]");if(!ze||ze.disabled)return;let Je=Ne.dataset.id,We=x.find(Qe=>Qe.id===Je);if(!We||!We.data)return;let Ye=ze.dataset.swipeAct;Ye==="ban"?We.data.fingerprint&&n("fingerprint",We.data.fingerprint,Je):Ye==="recall"&&s(We),Ne.classList.remove("is-swiped")}),Ne.appendChild(Ke)}G.addEventListener("touchstart",function(Ne){let qe=Ne.target.closest(".admin-live-feed-row");qe&&(Ne.target.closest(".admin-live-feed-row__swipe-actions")||(ke=qe,Re=!1,Y=Ne.touches[0].clientX,ee=Ne.touches[0].clientY,de=0))},{passive:!0}),G.addEventListener("touchmove",function(Ne){if(!ke||Re)return;let qe=Ne.touches[0],Le=qe.clientX-Y,je=qe.clientY-ee;if(Math.abs(je)>Math.abs(Le)&&Math.abs(je)>12){Re=!0;return}if(de=Le,Le<-10){Ue(ke),Pe=ke,ke.classList.add("is-swiping");let Ke=Math.max(-180,Le);ke.style.transform=`translateX(${Ke}px)`}else Le>10&&ke.classList.contains("is-swiped")&&(ke.style.transform="")},{passive:!0}),G.addEventListener("touchend",function(){ke&&(ke.classList.remove("is-swiping"),ke.style.transform="",de<=-60?ke.classList.add("is-swiped"):ke.classList.remove("is-swiped"),ke=null,Pe=null,de=0)},{passive:!0})}function Ce(){return b?Array.from(b.querySelectorAll(".admin-live-feed-row")):[]}function De(){let G=Ce(),Y=document.activeElement;for(let ee of G)if(ee===Y||ee.contains(Y))return ee;return null}function X(G){let Y=Ce();if(!Y.length)return!1;let ee=De(),de=ee?Y.indexOf(ee)+G:G>0?0:Y.length-1;return de=Math.max(0,Math.min(Y.length-1,de)),Y[de].focus(),Y[de].scrollIntoView({block:"nearest"}),!0}function ae(G){let Y=De();if(!Y)return!1;let ee=x.find(ke=>ke.id===Y.dataset.id);if(!ee)return!1;let de=G==="keyword"?ee.data.text:ee.data.fingerprint;return de?(n(G,de,ee.id),!0):!1}window.AdminLiveFeed={updatePending:ue,getEntries:function(){return x.slice()},isVisible:function(){return!!(b&&b.offsetParent!==null)},isPaused:function(){return $},moveFocus:X,blockFocused:ae,togglePause:function(){oe()}},document.addEventListener("admin-panel-rendered",Ae),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ae):Ae()})()});var Ut=be(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;document.addEventListener("admin-route-mount",({detail:i})=>{if(i.route!=="system"||i.leaf!=="integrations")return;let s=document.getElementById("settings-grid");s&&!document.getElementById("sec-plugins")&&v(s)});function v(i){let s=`
        <details id="sec-plugins" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
          <summary class="admin-ui-page-title" data-i18n="tabExtPlugins">${ServerI18n.t("tabExtPlugins")}</summary>
          <div class="hud-page-stack">
          <div class="admin-ui-page-head">
          <p class="admin-ui-page-note">${ServerI18n.t("pluginsPageNote2")}</p>
          </div>

          <div class="admin-ui-toolbar admin-plugins-toolbar">
            <span class="admin-ui-monolabel">${ServerI18n.t("pluginsSectionLabel")} \xB7 <span data-plugins-count>0</span> ${ServerI18n.t("pluginsCountUnit")}</span>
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
              <div class="admin-kpi-tile-delta is-muted">SDK plugin slots</div>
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
      `;i.insertAdjacentHTML("beforeend",s);let n=document.querySelector("[data-console-filters]");n&&n.addEventListener("click",u=>{let r=u.target.closest("[data-console-filter]");r&&(n.querySelectorAll("[data-console-filter]").forEach(e=>e.classList.toggle("is-active",e===r)),M=r.dataset.consoleFilter,D())}),document.getElementById("pluginsReloadBtn").addEventListener("click",l);let o=document.getElementById("sec-plugins");o.addEventListener("toggle",()=>{o.open&&b()}),y()}let f=0,T=0,M="all",x=[],B=80;function $(i){let s=(i||"INFO").toUpperCase();return s==="ERROR"?"is-error":s==="WARN"?"is-warn":s==="DEBUG"?"is-debug":"is-info"}function N(i){let s=new Date(i*1e3),n=o=>String(o).padStart(2,"0");return`${n(s.getHours())}:${n(s.getMinutes())}:${n(s.getSeconds())}`}function D(){let i=document.getElementById("pluginsConsoleBody");if(!i)return;let s=M==="all"?x:x.filter(n=>(n.level||"INFO").toUpperCase()===M);if(s.length===0){let n=M==="all"?"Console stream becomes live when plugins emit stdout/stderr.":`No ${M} lines yet \xB7 waiting\u2026`;i.innerHTML=`
          <div class="admin-plugins-console-line">
            <span class="ts">\u2014</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${n}</span>
          </div>`;return}i.innerHTML=s.map(n=>{let o=N(n.ts),u=(n.msg||"").replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),r=(n.plugin||"\u2014").replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),e=(n.level||"INFO").toUpperCase();return`<div class="admin-plugins-console-line">
          <span class="ts">${o}</span>
          <span class="lv ${$(n.level)}">${e}</span>
          <span class="plg">${r}</span>
          <span class="msg">${u}</span>
        </div>`}).join("")}async function _(){try{let i=await fetch(`/admin/plugins/console?since=${f}`,{credentials:"same-origin"});if(!i.ok)return;let s=await i.json();if(!Array.isArray(s.events)||s.events.length===0)return;for(x.unshift(...s.events);x.length>B;)x.pop();f=s.latest_seq||f,D()}catch{}}function y(){T||(T=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById("sec-plugins")},intervalMs:5e3,tick:_}))}async function b(){let i=document.getElementById("pluginsList");if(i)try{let s=await csrfFetch("/admin/plugins/list");if(!s.ok)throw new Error(`HTTP ${s.status}`);let n=await s.json(),o=n.plugins||[];if(P(n.upload_allowed!==!1),o.length===0){i.innerHTML='<div class="admin-plugins-row admin-plugins-empty"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("noPluginsFound")+"</span></div>",E([]);return}i.innerHTML=o.map(A).join(""),w(i),E(o)}catch(s){console.error("Failed to load plugins:",s),i.innerHTML='<div class="admin-plugins-row admin-plugins-empty is-error"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("loadPluginsFailed")+"</span></div>"}}function P(i){let s=document.getElementById("pluginsUploadBtn");s&&(s.disabled=!i,s.toggleAttribute("data-upload-disabled",!i),s.textContent=ServerI18n.t(i?"pluginsUploadBtnLabel":"pluginsUploadDisabled"),i?s.removeAttribute("title"):s.title="ALLOW_PLUGIN_UPLOAD")}function E(i){let s=i.length,n=i.filter(t=>t.enabled).length,o=s-n,u=i.map(t=>t.priority).filter(t=>typeof t=="number"),r=u.length?Math.round(u.reduce((t,a)=>t+a,0)/u.length):null,e=(t,a)=>{document.querySelectorAll(`[data-plugins-stat="${t}"]`).forEach(p=>{p.textContent=a})};e("loaded",s),e("running",n),e("paused",o),e("priority",r??"\u2014"),document.querySelectorAll("[data-plugins-count]").forEach(t=>{t.textContent=s})}function A(i){let{name:s,version:n,description:o,priority:u,enabled:r,is_user:e,file:t}=i,a=`plugin-toggle-${s}`,p=S(u),C=m(u),I=O(i),F=e&&t?`<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${c(t)}"
            data-plugin-name="${c(s)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${c(s)}">\u2298</button>`:"";return`
        <div class="admin-plugins-row" data-plugin="${c(s)}">
          <span class="admin-plugins-dot ${r?"is-running":"is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${c(s)}</div>
            ${o?`<div class="desc">${c(o)}</div>`:""}
          </div>
          <span class="admin-plugins-ver">${n?"v"+c(n):"\u2014"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${p}">${u??"\u2014"}${C?" \xB7 "+C:""}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${g(I)}">${I}</span>
          <div class="admin-plugins-toggle-cell">
            ${F}
            <label class="admin-plugins-switch" for="${a}">
              <input type="checkbox" id="${a}" role="switch"
                aria-checked="${!!r}" aria-label="Toggle plugin ${c(s)}"
                class="plugin-toggle admin-plugins-switch-input"
                data-plugin-name="${c(s)}"
                ${r?"checked":""} />
              <span class="admin-plugins-switch-track">
                <span class="admin-plugins-switch-thumb"></span>
              </span>
            </label>
          </div>
        </div>
      `}async function L(i,s){if(await window.HudConfirm?.open({icon:"\u2298",titleText:ServerI18n.t("pluginsRemoveModalTitle",{name:i}),subtitle:ServerI18n.t("cfmSubUninstallPlugin"),severity:"danger",bodyText:ServerI18n.t("pluginsRemoveBody",{filename:s}),confirmLabel:ServerI18n.t("pluginsRemoveConfirm")}))try{let o=await csrfFetch("/admin/plugins/uninstall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:s})}),u=await o.json().catch(()=>({}));if(!o.ok){showToast(u.error||ServerI18n.t("pluginsToastRemoveFailed",{status:o.status}),!1);return}showToast(ServerI18n.t("pluginsToastRemoved",{name:i}),!0),await b()}catch(o){showToast(ServerI18n.t("pluginsToastNetError",{msg:o.message||""}),!1)}}function O(i){let s=i.file||i.path||i.source||"";if(typeof s=="string"){if(s.endsWith(".py"))return"PY";if(s.endsWith(".js"))return"JS"}return(i.language||"PY").toUpperCase()}function S(i){return i==null?"is-muted":i<=10?"is-danger":i<=50?"is-warn":"is-cyan"}function g(i){return i==="JS"?"is-cyan":i==="PY"?"is-warn":"is-muted"}function m(i){return i==null?"":i<=10?"CRITICAL":i<=50?"HIGH":"NORMAL"}function w(i){i.querySelectorAll(".plugin-toggle").forEach(s=>{s.addEventListener("change",async function(){let n=this.dataset.pluginName,o=this.checked;await d(n,o,this)})}),i.querySelectorAll(".plugin-uninstall").forEach(s=>{s.addEventListener("click",function(){L(this.dataset.pluginName,this.dataset.pluginFilename)})})}async function d(i,s,n){let o=s?"/admin/plugins/enable":"/admin/plugins/disable";try{let u=await csrfFetch(o,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i})});if(!u.ok){let r=await u.json().catch(()=>({}));throw new Error(r.error||`HTTP ${u.status}`)}showToast(s?ServerI18n.t("pluginEnabled").replace("{name}",i):ServerI18n.t("pluginDisabled").replace("{name}",i),!0)}catch(u){console.error(`Failed to ${s?"enable":"disable"} plugin:`,u),showToast(u.message||ServerI18n.t("operationFailed"),!1),n&&(n.checked=!s)}}async function l(){let i=document.getElementById("pluginsReloadBtn");i&&(i.disabled=!0);try{let s=await csrfFetch("/admin/plugins/reload",{method:"POST"});if(!s.ok){let n=await s.json().catch(()=>({}));throw new Error(n.error||`HTTP ${s.status}`)}showToast(ServerI18n.t("pluginsReloaded"),!0),await b()}catch(s){console.error("Failed to reload plugins:",s),showToast(s.message||ServerI18n.t("reloadFailed"),!1)}finally{i&&(i.disabled=!1)}}})})()});var Kt=be(()=>{(function(){"use strict";let c=window.AdminUtils&&window.AdminUtils.escapeHtml||function(l){return String(l).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},v={"messages.read":"pluginsUploadPermMessagesRead","messages.block":"pluginsUploadPermMessagesBlock","filters.add":"pluginsUploadPermFiltersAdd","session.read":"pluginsUploadPermSessionRead","overlay.write":"pluginsUploadPermOverlayWrite"},f=null,T=null;function M(){return f||(f=document.createElement("div"),f.className="admin-pu-backdrop",f.hidden=!0,f.innerHTML=`
      <div class="admin-pu-modal" role="dialog" aria-label="${ServerI18n.t("pluginsUploadTitle")}">
        <header class="admin-pu-head">
          <span class="admin-ui-monolabel" style="color: var(--color-ink-accent)">${ServerI18n.t("pluginsUploadTitle")}</span>
          <button type="button" class="admin-pu-close" aria-label="${ServerI18n.t("pluginsUploadCloseAriaLabel")}" data-pu-close>${window.AdminUtils.closeIcon}</button>
        </header>
        <nav class="admin-pu-steps" data-pu-steps aria-label="${ServerI18n.t("pluginsUploadProgressAriaLabel")}"></nav>
        <div class="admin-pu-body" data-pu-body></div>
      </div>`,document.body.appendChild(f),f.addEventListener("click",l=>{(l.target.matches("[data-pu-close]")||l.target===f)&&d()}),f)}function x(l){return[ServerI18n.t("pluginsUploadStepPick"),ServerI18n.t("pluginsUploadStepValidate"),ServerI18n.t("pluginsUploadStepConfirm"),ServerI18n.t("pluginsUploadStepInstall")].map((s,n)=>{let o=n+1,u=o<l,e=u?"is-done":o===l?"is-active":"";return(n>0?`<span class="admin-pu-step-line ${u?"is-done":""}"></span>`:"")+`<div class="admin-pu-step ${e}">
          <span class="circle">${u?"\u2713":o}</span>
          <span class="label">${s}</span>
        </div>`}).join("")}function B(l,i){T.step=l;let s=f.querySelector("[data-pu-steps]");s&&(s.innerHTML=x(l));let n=f.querySelector("[data-pu-body]");n&&(n.innerHTML=i)}function $(l){let i=l==="error-type"?ServerI18n.t("pluginsUploadErrorType"):l==="error-size"?ServerI18n.t("pluginsUploadErrorSize"):l==="error-multi"?ServerI18n.t("pluginsUploadErrorMulti"):l==="dragover"?ServerI18n.t("pluginsUploadDragoverMsg"):ServerI18n.t("pluginsUploadDropzoneMsg"),s=(l||"").startsWith("error")?"\u2715":l==="dragover"?"\u2193":"\u2191";return`
      <div class="admin-pu-step1">
        <div class="admin-pu-dropzone ${(l||"").startsWith("error")?"is-error":l==="dragover"?"is-over":""}" data-pu-dropzone>
          <div class="admin-pu-dropzone-icon">${s}</div>
          <div class="admin-pu-dropzone-msg">${c(i)}</div>
          <div class="admin-pu-dropzone-hint">${ServerI18n.t("pluginsUploadDropzoneHint")}</div>
          <input type="file" accept=".py" data-pu-file hidden />
        </div>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-close>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-primary admin-pu-btn" data-pu-browse>${ServerI18n.t("pluginsUploadBrowseFile")}</button>
        </footer>
      </div>`}function N(){let l=f.querySelector("[data-pu-dropzone]"),i=f.querySelector("[data-pu-file]"),s=f.querySelector("[data-pu-browse]");s&&s.addEventListener("click",()=>i&&i.click()),i&&i.addEventListener("change",()=>{i.files&&i.files[0]&&D(i.files[0])}),l&&(l.addEventListener("click",()=>i&&i.click()),l.addEventListener("dragover",n=>{n.preventDefault(),l.classList.add("is-over")}),l.addEventListener("dragleave",()=>l.classList.remove("is-over")),l.addEventListener("drop",n=>{n.preventDefault(),l.classList.remove("is-over");let o=n.dataTransfer&&n.dataTransfer.files;if(!(!o||o.length===0)){if(o.length>1){B(1,$("error-multi")),N();return}D(o[0])}}))}function D(l){if(!l.name.match(/\.py$/i)){B(1,$("error-type")),N();return}if(l.size>256*1024){B(1,$("error-size")),N();return}T.file=l,B(2,_(l.name)),y(l)}function _(l){return`
      <div class="admin-pu-step2-loading">
        <div class="admin-pu-spinner"></div>
        <div class="admin-pu-loading-msg">${ServerI18n.t("pluginsUploadAnalyzing")}</div>
        <div class="admin-pu-loading-hint">${c(l)}</div>
      </div>`}async function y(l){try{let i=new FormData;i.append("file",l);let s=await window.csrfFetch("/admin/plugins/upload?dry_run=true",{method:"POST",body:i}),n=await s.json().catch(()=>({}));if(!s.ok&&!n.validation){window.showToast?.(n.error||ServerI18n.t("pluginsUploadToastUploadFailed",{status:s.status}),!1),B(1,$()),N();return}T.manifest=n.manifest||{},T.validation=n.validation||{},T.filename=n.filename||l.name,b(T)}catch(i){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:i.message||""}),!1),B(1,$()),N()}}function b(l){let i=l.manifest||{},s=l.validation||{},n="";if(!s.syntax_ok)n=P(s.syntax_err,l);else if(Object.keys(i).length===0)n=E(l);else{let o=(s.deps||[]).some(u=>u.status==="missing");n=O(i,s,l,o)}B(2,`<div class="admin-pu-step2">${n}</div>`),S()}function P(l,i){let s=l&&l.line?l.line:"?",n=l&&l.msg?l.msg:"syntax error";return`
      <div class="admin-pu-syntax-card">
        <div class="admin-pu-syntax-head">
          <span class="dot"></span>
          <span>SyntaxError \xB7 Line ${s}</span>
        </div>
        <pre class="admin-pu-syntax-body">${c(`>>> ${i.filename}
${n}`)}</pre>
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="admin-ui-action admin-pu-btn" disabled>${ServerI18n.t("pluginsUploadCannotContinue")}</button>
      </footer>`}function E(l){return`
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
      </footer>`}function A(l){return l==null?"is-muted":l<=10?"is-danger":l<=50?"is-warn":"is-cyan"}function L(l){if(l==null)return'<span class="admin-ui-pill admin-pu-pill is-muted">\u2014</span>';let i=A(l),s=l<=10?"CRITICAL":l<=50?"HIGH":"NORMAL";return`<span class="admin-ui-pill admin-pu-pill ${i}">${l} \xB7 ${s}</span>`}function O(l,i,s,n){let o=l.name||s.filename.replace(/\.(py|js)$/i,""),u=l.version?`v${c(l.version)}`:"\u2014",r=l.author?`@${c(l.author.replace(/^@/,""))}`:"\u2014",e=l.description||ServerI18n.t("pluginsUploadNoDescription"),t="PY",a="is-warn",p=Array.isArray(l.permissions)?l.permissions:[],C=Object.keys(v).map(oe=>{let W=p.includes(oe);return`
        <div class="admin-pu-perm-row ${W?"is-req":"is-not"}">
          <span class="dot">${W?"\u25CF":"\u25CB"}</span>
          <span class="key">${c(oe)}</span>
          <span class="label">${c(ServerI18n.t(v[oe]))}</span>
        </div>`}).join(""),I=i.deps||[],F=I.map(oe=>{let W=oe.status==="ok"?"is-ok":oe.status==="warn"?"is-warn":"is-err",R=oe.status==="ok"?"\u2713":oe.status==="warn"?"\u26A0":"\u2717";return`
        <div class="admin-pu-dep-row ${W}">
          <span class="dot">${R}</span>
          <span class="name">${c(oe.name)}</span>
          <span class="note">${c(oe.note||"")}</span>
        </div>`}).join(""),U=i.duplicate_name?`
      <div class="admin-pu-dup-banner">
        ${ServerI18n.t("pluginsUploadDupWarning",{name:`<span class="mono">${c(o)}</span>`})}
      </div>`:"",V=I.length===0?"":`
      <section class="admin-pu-section">
        <span class="admin-ui-monolabel">${ServerI18n.t("mlDependencies")}</span>
        <div class="admin-pu-dep-list">${F}</div>
      </section>`;return`
      ${U}
      <div class="admin-pu-manifest-card">
        <div class="admin-pu-manifest-head">
          <span class="name">${c(o)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${u}</span>
          <span class="author">${r}</span>
          <span class="admin-ui-pill admin-pu-pill ${a}" style="margin-left:auto">${t}</span>
        </div>
        <div class="admin-pu-manifest-desc">${c(e)}</div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPriority")}</span>
          ${L(l.priority)}
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPermissions")}</span>
          <div class="admin-pu-perm-list">${C}</div>
        </section>
        ${V}
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="${n?"admin-ui-action admin-pu-btn":"admin-ui-action is-warn admin-pu-btn"}" ${n?"disabled":""} data-pu-confirm>${n?ServerI18n.t("pluginsUploadFixDeps"):ServerI18n.t("pluginsUploadContinueInstall")}</button>
      </footer>`}function S(){let l=f.querySelector("[data-pu-back]");l&&l.addEventListener("click",()=>{T.file=null,T.manifest=null,T.validation=null,B(1,$()),N()});let i=f.querySelector("[data-pu-confirm]");i&&i.addEventListener("click",()=>g());let s=f.querySelector("[data-pu-no-manifest-ack]");s&&i&&s.addEventListener("change",()=>{i.disabled=!s.checked})}function g(){let l=T.manifest||{},i=l.name||(T.filename||"").replace(/\.(py|js)$/i,""),s=l.version?`v${c(l.version)}`:"\u2014",n=Array.isArray(l.permissions)?l.permissions:[],o=n.length===0?`<div class="admin-pu-confirm-empty">${ServerI18n.t("pluginsUploadNoPermsDeclared")}</div>`:n.map(e=>`<div class="admin-pu-confirm-perm">\u25CF <span class="mono">${c(e)}</span></div>`).join("");B(3,`
      <div class="admin-pu-confirm">
        <div class="admin-pu-confirm-icon">\u26A0</div>
        <div class="admin-pu-confirm-title">${ServerI18n.t("pluginsUploadConfirmTitle")}</div>
        <div class="admin-pu-confirm-hint">${ServerI18n.t("pluginsUploadConfirmHint")}</div>
        <div class="admin-pu-confirm-target">
          <span class="name">${c(i)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${s}</span>
        </div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadWillAccess")}</span>
          <div class="admin-pu-confirm-perms">${o}</div>
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadInstallSteps")}</span>
          <ol class="admin-pu-confirm-steps">
            <li>${ServerI18n.t("pluginsUploadStepWrite",{path:`server/user_plugins/${c(T.filename||"")}`})}</li>
            <li>${ServerI18n.t("pluginsUploadStepHotReload")}</li>
            <li>${ServerI18n.t("pluginsUploadStepDefaultEnable",{priority:l.priority!=null?l.priority:100})}</li>
          </ol>
        </section>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-warn admin-pu-btn" data-pu-install>${ServerI18n.t("pluginsUploadConfirmInstall")}</button>
        </footer>
      </div>`);let u=f.querySelector("[data-pu-install]");u&&u.addEventListener("click",m);let r=f.querySelector("[data-pu-back]");r&&r.addEventListener("click",()=>b(T))}async function m(){B(4,`
      <div class="admin-pu-installing">
        <div class="admin-pu-spinner is-large"></div>
        <div class="admin-pu-installing-title">${ServerI18n.t("pluginsUploadInstalling")}</div>
        <div class="admin-pu-installing-progress" data-pu-progress>${ServerI18n.t("pluginsUploadProgressSteps")}</div>
        <div class="admin-pu-installing-hint">${ServerI18n.t("pluginsUploadDontClose")}</div>
      </div>`);try{let l=new FormData;l.append("file",T.file);let i=await window.csrfFetch("/admin/plugins/upload",{method:"POST",body:l}),s=await i.json().catch(()=>({}));if(!i.ok){window.showToast?.(s.error||ServerI18n.t("pluginsUploadToastInstallFailed",{status:i.status}),!1),b(T);return}window.showToast?.(ServerI18n.t("pluginsUploadToastInstalled",{name:s.name||T.filename}),!0),d();let n=document.getElementById("pluginsReloadBtn");n&&n.click()}catch(l){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:l.message||""}),!1),b(T)}}function w(){M(),T={step:1,file:null,manifest:null,validation:null,filename:null},B(1,$()),N(),f.hidden=!1,document.body.classList.add("admin-pu-open")}function d(){f&&(f.hidden=!0,document.body.classList.remove("admin-pu-open"),T=null)}window.AdminPluginUpload={open:w,close:d},document.addEventListener("click",l=>{let i=l.target.closest("#pluginsUploadBtn");i&&!i.disabled&&(l.preventDefault(),w())})})()});var Wt=be(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v="sec-webhooks",f=12e3,T=[{slug:"on_danmu",labelKey:"webhooksEvtOnDanmu"},{slug:"on_danmu_blocked",labelKey:"webhooksEvtOnDanmuBlocked"},{slug:"on_poll_create",labelKey:"webhooksEvtOnPollCreate"},{slug:"on_poll_vote",labelKey:"webhooksEvtOnPollVote"},{slug:"on_poll_end",labelKey:"webhooksEvtOnPollEnd"},{slug:"on_session_start",labelKey:"webhooksEvtOnSessionStart"},{slug:"on_session_end",labelKey:"webhooksEvtOnSessionEnd"},{slug:"on_overlay_clear",labelKey:"webhooksEvtOnOverlayClear"},{slug:"on_audit_alert",labelKey:"webhooksEvtOnAuditAlert"},{slug:"on_plugin_change",labelKey:"webhooksEvtOnPluginChange"}];function M(o,u){return o?o.length>u?o.slice(0,u)+"\u2026":o:""}function x(o){if(!o)return"\u2014";try{let u=new Date(o),r=Math.max(0,(Date.now()-u.getTime())/1e3);return r<60?ServerI18n.t("webhooksTimeAgoSeconds",{n:Math.floor(r)}):r<3600?ServerI18n.t("webhooksTimeAgoMinutes",{n:Math.floor(r/60)}):r<86400?ServerI18n.t("webhooksTimeAgoHours",{n:Math.floor(r/3600)}):ServerI18n.t("webhooksTimeAgoDays",{n:Math.floor(r/86400)})}catch{return"\u2014"}}function B(o){if(!o)return"\u2014";try{return new URL(o).hostname}catch{return M(o,30)}}function $(o){return o==="active"?"is-success":o==="degraded"?"is-warn":"is-muted"}let N={hooks:[],deliveries:[],stats:null,selectedHookId:null,deliveryFilter:"all",pollTimer:0,eventCatalog:T,eventCatalogLoaded:!1};function D(){let o=document.getElementById("settings-grid");!o||document.getElementById(v)||(o.insertAdjacentHTML("beforeend",`
      <details id="${v}" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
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
                <span class="admin-ui-monolabel">${ServerI18n.t("webhooksDeliveryLogLabel")} \xB7 ${ServerI18n.t("webhooksLogLiveLabel")}</span>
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
    `),_())}function _(){let o=document.getElementById(v);if(!o)return;let u=document.getElementById("wh-register-form");u&&u.addEventListener("submit",async e=>{e.preventDefault();let t=document.getElementById("wh-url").value.trim();if(!t)return;let a=Array.from(u.querySelectorAll('input[name="wh-event"]:checked')).map(F=>F.value);if(a.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let p=document.getElementById("wh-format").value,C=document.getElementById("wh-secret").value.trim(),I={url:t,events:a,format:p};C&&(I.secret=C);try{let F=await csrfFetch("/admin/webhooks/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(I)}),U=await F.json();F.ok&&U.hook_id?(showToast(ServerI18n.t("webhookRegistered")),u.reset(),L(),u.hidden=!0,await y()):showToast(U.error||ServerI18n.t("registrationFailed"),!1)}catch(F){console.error("Webhook register error:",F),showToast(ServerI18n.t("registrationFailed"),!1)}});async function r(e){let t=o.querySelector("[data-wh-try-result]"),a=document.getElementById("wh-url").value.trim(),p=Array.from(u.querySelectorAll('input[name="wh-event"]:checked')).map(F=>F.value);if(!a){document.getElementById("wh-url").focus();return}if(p.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let C={url:a,events:p,format:document.getElementById("wh-format").value},I=document.getElementById("wh-secret").value.trim();I&&(C.secret=I),e.disabled=!0,t.hidden=!1,t.dataset.state="pending",t.textContent=ServerI18n.t("webhooksTrySending");try{let F=await csrfFetch("/admin/webhooks/try",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(C)}),U=await F.json().catch(()=>({}));if(F.ok&&U.ok)t.dataset.state="ok",t.textContent=ServerI18n.t("webhooksTryOk",{status:U.status});else{t.dataset.state="fail";let V=U.error==="Validation failed"?ServerI18n.t("webhooksTryInvalid"):U.error||"";t.textContent=ServerI18n.t("webhooksTryFail",{reason:V})}}catch(F){t.dataset.state="fail",t.textContent=ServerI18n.t("webhooksTryFail",{reason:String(F&&F.message||F)})}finally{e.disabled=!1}}o.addEventListener("click",e=>{if(e.target.closest("[data-wh-action='show-add']")){u&&(u.hidden=!1);return}if(e.target.closest("[data-wh-action='hide-add']")){u&&(u.hidden=!0);return}let p=e.target.closest("[data-wh-action='try']");if(p){r(p);return}let C=e.target.closest("[data-wh-log-filter]");if(C){N.deliveryFilter=C.dataset.whLogFilter,o.querySelectorAll("[data-wh-log-filter]").forEach(h=>{h.classList.toggle("is-active",h.dataset.whLogFilter===N.deliveryFilter)}),w();return}let I=e.target.closest("[data-wh-action='test']");if(I){e.stopPropagation(),i(I.dataset.whHookId);return}let F=e.target.closest("[data-wh-action='settings']");if(F){e.stopPropagation(),d(F.dataset.whHookId);return}if(e.target.closest("[data-wh-action='close-detail']")){N.selectedHookId=null,l(),g();return}let V=e.target.closest("[data-wh-action='detail-ping']");if(V){i(V.dataset.whHookId);return}let oe=e.target.closest("[data-wh-action='detail-toggle']");if(oe){s(oe.dataset.whHookId,oe.dataset.whNextEnabled==="1");return}let W=e.target.closest("[data-wh-action='detail-delete']");if(W){n(W.dataset.whHookId);return}let R=e.target.closest("[data-wh-hook-row]");if(R&&!e.target.closest("button")){d(R.dataset.whHookId);return}}),N.stopPoll||(N.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(v)},intervalMs:f,tick:y}))}async function y(){await E(),await Promise.all([b(),P()]),O(),g(),w(),l()}async function b(){try{let u=await(await csrfFetch("/admin/webhooks/list")).json();N.hooks=Array.isArray(u.webhooks)?u.webhooks:[]}catch{N.hooks=[]}}async function P(){try{let o=await fetch("/admin/webhooks/deliveries?limit=50",{credentials:"same-origin"});if(!o.ok)return;let u=await o.json();N.deliveries=Array.isArray(u.deliveries)?u.deliveries:[],N.stats=u.stats||null}catch{}}async function E(){if(!N.eventCatalogLoaded)try{let o=await fetch("/admin/webhooks/events",{credentials:"same-origin"});if(o.ok){let u=await o.json(),r=Array.isArray(u.events)?u.events:[];r.length&&(N.eventCatalog=r)}}catch{}finally{N.eventCatalogLoaded=!0,L()}}function A(o){let u=o&&o.slug?String(o.slug):"";if(o&&o.labelKey){let p=ServerI18n.t(o.labelKey);return{slug:u,label:p?p+" \xB7 "+u:u,title:p}}let r=o&&o.zh?String(o.zh):"",e=o&&o.en?String(o.en):"",t=window.ServerI18n&&ServerI18n.currentLang||"zh",a=(o&&o[t]?String(o[t]):"")||e||r;return{slug:u,label:a?a+" \xB7 "+u:u,title:r&&e?r+" \xB7 "+e:r||e}}function L(){let o=document.querySelector("[data-wh-register-events]");o&&(o.innerHTML=N.eventCatalog.map(function(u){let r=A(u);if(!r.slug)return"";let e=r.slug==="on_danmu"?" checked":"";return'<label title="'+c(r.title)+'"><input type="checkbox" name="wh-event" value="'+c(r.slug)+'"'+e+" /> "+c(r.label)+"</label>"}).join(""))}function O(){let o=document.querySelector("[data-wh-stats]");if(!o)return;let u=N.stats||{endpoints_enabled:0,endpoints_total:0,deliveries_24h:0,failed_pending_retry:0,dropped_24h:0};o.innerHTML=`
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatEnabledLabel")}</div>
        <div class="v">${u.endpoints_enabled} / ${u.endpoints_total}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDeliveries24hLabel")}</div>
        <div class="v" style="color: var(--color-ink-success)">${u.deliveries_24h.toLocaleString?u.deliveries_24h.toLocaleString():u.deliveries_24h}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatFailedLabel")}</div>
        <div class="v" style="color:${u.failed_pending_retry>0?"var(--hud-amber)":"var(--color-text-secondary)"}">${u.failed_pending_retry}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDroppedLabel",{n:S()})}</div>
        <div class="v" style="color:${u.dropped_24h>0?"var(--hud-crimson)":"var(--color-text-secondary)"}">${u.dropped_24h}</div>
      </div>`}function S(){return N.hooks.length&&N.hooks[0].retry_count||3}function g(){let o=document.getElementById("wh-list"),u=document.querySelector("[data-wh-count]");if(o){if(u&&(u.textContent=String(N.hooks.length)),N.hooks.length===0){o.innerHTML="";let r=window.AdminEmpty.renderCustom({icon:"\u21CC",title:ServerI18n.t("webhooksEmptyTitle"),desc:ServerI18n.t("webhooksEmptyDesc"),actionLabel:ServerI18n.t("webhooksEmptyActionLabel"),action:()=>{let e=document.getElementById("wh-register-form");e&&(e.hidden=!1),document.getElementById("wh-url")?.focus()}});r.dataset.emptyKind="webhooks",o.appendChild(r);return}o.innerHTML=N.hooks.map(m).join("")}}function m(o){let u=c(o.id||""),r=Number(o.success_count)||0,e=Number(o.fail_count)||0,t=r+e,a=t>0?Math.round(r/t*1e3)/10:100,p=o.enabled!==!1,C=Number(o.last_status)||null,I=p?C&&C>=400||o.last_error?"degraded":"active":"paused",F=I==="active"?"var(--hud-lime)":I==="degraded"?"var(--hud-amber)":"var(--color-text-secondary)",U=I==="active"?"ACTIVE":I==="degraded"?"DEGRADED":"PAUSED",V=N.selectedHookId===o.id?" is-selected":"",oe=$(I),W=(o.events||[]).map(function(h){return'<span class="admin-ui-pill admin-wh-evt-chip">'+c(h)+"</span>"}).join(""),R=o.last_error?'<div class="admin-wh-card-warn">\u26A0 '+c(M(o.last_error,90))+"</div>":"";return`
      <article class="admin-wh-card${V}" data-wh-hook-row data-wh-hook-id="${u}">
        <div class="admin-wh-card-head">
          <span class="dot" style="background:${F};box-shadow:${p?"0 0 6px "+F:"none"}"></span>
          <span class="name">${c(B(o.url))}</span>
          <span class="admin-ui-pill admin-wh-status-pill ${oe}">${U}</span>
          <span class="last">last \xB7 ${c(x(o.last_delivery_at))}</span>
        </div>
        <div class="admin-wh-card-url">${c(o.url)}</div>
        <div class="admin-wh-card-events">${W}</div>
        ${R}
        <div class="admin-wh-card-foot">
          <div class="admin-wh-card-rate">
            <span class="lbl">${ServerI18n.t("whSuccessRate")}</span>
            <div class="bar"><div class="fill" style="width:${a}%;background:${F}"></div></div>
            <span class="pct" style="color:${F}">${a}%</span>
          </div>
          <span class="counter ok">\u2713 ${r.toLocaleString()}</span>
          <span class="counter ${e>0?"fail":"fail-zero"}">\u2717 ${e}</span>
          <button type="button" class="admin-ui-action admin-wh-card-btn" data-wh-action="test" data-wh-hook-id="${u}">${ServerI18n.t("webhooksCardTestBtn")}</button>
          <button type="button" class="admin-ui-action is-primary admin-wh-card-btn" data-wh-action="settings" data-wh-hook-id="${u}">${ServerI18n.t("webhooksCardSettingsBtn")}</button>
        </div>
      </article>`}function w(){let o=document.getElementById("wh-log-list");if(!o)return;let u=N.deliveries.filter(function(r){return N.deliveryFilter==="all"?!0:N.deliveryFilter==="failed"?!r.ok:N.deliveryFilter==="2xx"?r.code&&r.code>=200&&r.code<300:N.deliveryFilter==="5xx"?r.code&&r.code>=500:!0});if(u.length===0){o.innerHTML=`<div class="admin-wh-empty">${ServerI18n.t("webhooksLogEmpty")}</div>`;return}o.innerHTML=u.map(function(r){let e=r.ts?new Date(r.ts).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014",t=r.code?String(r.code):"\u2014",a=r.ok?"var(--hud-lime)":"var(--hud-crimson)",p=r.duration_ms?r.duration_ms>=1e3?(r.duration_ms/1e3).toFixed(1)+"s":r.duration_ms+"ms":"\u2014",C=r.ok?"var(--color-text-strong)":"var(--hud-amber)",I=c(B(r.hook_url||"")),F=(r.retries||0)===0?"\u2014":"\xD7"+r.retries,U=(r.retries||0)>0?"var(--hud-amber)":"var(--color-text-muted)";return`
        <div class="admin-wh-log-row${r.dropped?" is-dropped":""}">
          <span class="time">${c(e)}</span>
          <span class="code" style="color:${a};border-color:${a}55;background:${a}15;">${t}</span>
          <span class="dur" style="color:${C}">${c(p)}</span>
          <span class="ep">${I}</span>
          <span class="evt">${c(r.event||"")}</span>
          <span class="retry" style="color:${U}">${F}</span>
        </div>`}).join("")}function d(o){N.selectedHookId=o,g(),l()}function l(){let o=document.querySelector("[data-wh-detail]");if(!o)return;let u=N.hooks.find(function(I){return I.id===N.selectedHookId});if(!u){o.hidden=!0,o.innerHTML="";return}o.hidden=!1;let r=u.enabled!==!1,e=Number(u.last_status)||null,t=r?e&&e>=400||u.last_error?"var(--hud-amber)":"var(--hud-lime)":"var(--color-text-secondary)",a=new Set(u.events||[]),p=N.eventCatalog.map(function(I){let F=A(I),U=a.has(F.slug);return'<label class="admin-ui-chip admin-wh-detail-evt '+(U?"is-active is-on":"")+'" title="'+c(F.title)+'"><span aria-hidden="true">'+(U?"\u2713":"\u25CB")+"</span><span>"+c(F.label)+"</span></label>"}).join(""),C={event:u.events&&u.events[0]||"on_danmu",ts:Math.floor(Date.now()/1e3),hook_id:u.id,data:{text:ServerI18n.t("webhooksSamplePayloadText"),color:"#ffffff",size:50}};o.innerHTML='<div class="admin-wh-detail-head"><span class="dot" style="background:'+t+";box-shadow:0 0 6px "+t+'"></span><span class="name">'+c(B(u.url))+'</span><span class="admin-ui-spacer" aria-hidden="true"></span><button type="button" class="admin-ui-action admin-wh-detail-close" data-wh-action="close-detail" aria-label="'+ServerI18n.t("webhooksCloseAriaLabel")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("webhooksEventSubscriptionsLabel")+'</div><div class="admin-wh-detail-events">'+p+'</div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whRetryPolicy")+'</div><div class="admin-wh-detail-policy"><div><span class="k">Max retries</span><span class="v">'+(u.retry_count!=null?u.retry_count:3)+'</span></div><div><span class="k">Backoff</span><span class="v">exponential \xB7 1s \u2192 2s \u2192 4s</span></div><div><span class="k">Timeout</span><span class="v">5,000 ms</span></div><div><span class="k">HMAC sign</span><span class="v" style="color: var(--color-ink-success)">'+(u.secret?"SHA-256 \xB7 X-Webhook-Signature":ServerI18n.t("webhooksSecretNotSet"))+'</span></div></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whPayloadSample")+'</div><pre class="admin-wh-detail-payload">'+c(JSON.stringify(C,null,2))+'</pre><div class="admin-wh-detail-actions"><button type="button" class="admin-ui-action is-primary admin-wh-detail-action" data-wh-action="detail-ping" data-wh-hook-id="'+c(u.id)+'">'+ServerI18n.t("webhooksDetailPingBtn")+'</button><button type="button" class="admin-ui-action is-warn admin-wh-detail-action" data-wh-action="detail-toggle" data-wh-hook-id="'+c(u.id)+'" data-wh-next-enabled="'+(r?"0":"1")+'">'+(r?ServerI18n.t("webhooksDetailPauseBtn"):ServerI18n.t("webhooksDetailEnableBtn"))+'</button><button type="button" class="admin-ui-action is-danger admin-wh-detail-action" data-wh-action="detail-delete" data-wh-hook-id="'+c(u.id)+'">'+ServerI18n.t("webhooksDetailDeleteBtn")+"</button></div>"}async function i(o){if(o)try{let u=await csrfFetch("/admin/webhooks/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:o})}),r=await u.json();u.ok?showToast(ServerI18n.t("testPayloadSent")):showToast(r.error||ServerI18n.t("testFailed"),!1),setTimeout(y,1500)}catch(u){console.error("Webhook test error:",u),showToast(ServerI18n.t("testFailed"),!1)}}async function s(o,u){if(o)try{let r=await csrfFetch("/admin/webhooks/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:o,enabled:u})}),e=await r.json();if(!r.ok){showToast(e.error||ServerI18n.t("webhooksToggleFailed"),!1);return}let t=N.hooks.find(function(a){return a.id===o});t&&(t.enabled=e.enabled),showToast(e.enabled?ServerI18n.t("webhooksEnabledToast"):ServerI18n.t("webhooksPausedToast")),O(),g(),l()}catch(r){console.error("Webhook toggle error:",r),showToast(ServerI18n.t("webhooksToggleFailed"),!1)}}async function n(o){if(!(!o||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("webhooksDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteWebhook"),severity:"danger",body:ServerI18n.t("deleteWebhookConfirm"),confirmLabel:ServerI18n.t("webhooksConfirmDeleteLabel")})))try{let r=await csrfFetch("/admin/webhooks/unregister",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:o})}),e=await r.json();r.ok?(showToast(ServerI18n.t("webhookDeleted")),N.selectedHookId===o&&(N.selectedHookId=null),y()):showToast(e.error||ServerI18n.t("deleteFailed"),!1)}catch(r){console.error("Webhook delete error:",r),showToast(ServerI18n.t("deleteFailed"),!1)}}document.addEventListener("admin-route-mount",({detail:o})=>{o.route==="system"&&o.leaf==="integrations"&&D()})})()});var Gt=be(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v="sec-sounds",f=null,T=[],M=[];async function x(){try{let m=await window.csrfFetch("/admin/sounds/list",{method:"GET"});if(!m.ok)throw new Error(await m.text());let w=await m.json();T=w.sounds||[],M=w.rules||[],window.AdminTabs?.setTabCount?.("assets","sounds",T.length||"")}catch(m){console.error("Failed to fetch sounds:",m),window.showToast(ServerI18n.t("loadSoundsFailed"),!1),T=[],M=[]}}async function B(m,w){let d=new FormData;d.append("file",m),d.append("name",w);let l=await window.csrfFetch("/admin/sounds/upload",{method:"POST",body:d}),i=await l.json();if(!l.ok)throw new Error(i.error||"Upload failed");return i}async function $(m){let w=await window.csrfFetch("/admin/sounds/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:m})}),d=await w.json();if(!w.ok)throw new Error(d.error||"Delete failed");return d}async function N(m){let w=await window.csrfFetch("/admin/sounds/rules/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m)}),d=await w.json();if(!w.ok)throw new Error(d.error||"Failed to add rule");return d}async function D(m){let w=await window.csrfFetch("/admin/sounds/rules/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:m})}),d=await w.json();if(!w.ok)throw new Error(d.error||"Failed to delete rule");return d}function _(){let m=document.getElementById("soundsList");if(m){if(T.length===0){m.innerHTML="";var w=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundsUploaded"),desc:ServerI18n.t("soundsEmptyDesc")});w.dataset.emptyKind="sounds",w.style.gridColumn="1 / -1",m.appendChild(w);return}m.innerHTML=T.map(function(l){var i=c(l.name),s=Math.round((l.volume!=null?l.volume:1)*100);return'<div class="admin-sounds-tile" data-sound-name="'+c(l.name)+'"><div class="name" title="'+i+'">'+i+'</div><div class="admin-sounds-tile-volume" style="display:flex;align-items:center;gap:6px;margin-top:6px"><span class="admin-ui-monolabel" style="font-size:11px">'+ServerI18n.t("mlVolume")+'</span><input type="range" class="sound-volume-slider" data-name="'+c(l.name)+'" min="0" max="100" step="1" value="'+s+'" style="flex:1;min-width:80px;max-width:120px;accent-color:var(--color-primary)" /><span class="admin-ui-monolabel sound-volume-label" data-name="'+c(l.name)+'" style="min-width:32px;text-align:right">'+s+'%</span></div><div class="actions" style="margin-top:6px"><button type="button" class="admin-ui-chip is-active sound-play-btn" data-name="'+c(l.name)+'">'+c(ServerI18n.t("previewBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sound-delete-btn" data-name="'+c(l.name)+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}).join(""),m.querySelectorAll(".sound-play-btn").forEach(function(l){l.addEventListener("click",function(){var i=l.dataset.name,s=T.find(function(n){return n.name===i});s&&(f&&(f.pause(),f=null),f=new Audio(s.url),f.volume=.5,f.play().catch(function(n){console.warn("Audio preview failed:",n)}))})}),m.querySelectorAll(".sound-delete-btn").forEach(function(l){l.addEventListener("click",async function(){var i=l.dataset.name;if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("soundsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSound"),severity:"danger",bodyText:ServerI18n.t("deleteSoundConfirm").replace("{name}",i),confirmLabel:ServerI18n.t("soundsDeleteConfirm")}))try{await $(i),window.showToast(ServerI18n.t("soundDeleted").replace("{name}",i),!0),await x(),_(),b()}catch(n){window.showToast(n.message,!1)}})});var d={};m.querySelectorAll(".sound-volume-slider").forEach(function(l){var i=l.dataset.name,s=m.querySelector('.sound-volume-label[data-name="'+CSS.escape(i)+'"]');l.addEventListener("input",function(){s&&(s.textContent=l.value+"%"),clearTimeout(d[i]),d[i]=setTimeout(function(){y(i,Number(l.value)/100)},300)}),l.addEventListener("change",function(){clearTimeout(d[i]),y(i,Number(l.value)/100)})})}}async function y(m,w){try{var d=await window.csrfFetch("/admin/sounds/"+encodeURIComponent(m)+"/volume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({volume:w})}),l=await d.json();if(!d.ok){window.showToast(l.error||"Volume update failed",!1);return}var i=T.find(function(s){return s.name===m});i&&(i.volume=w),window.showToast(ServerI18n.t("soundsToastVolumeSaved",{pct:Math.round(w*100)}),!0)}catch(s){console.warn("[admin-sounds] volume save failed:",s),window.showToast("Network error",!1)}}function b(){let m=document.getElementById("ruleSoundName");if(!m)return;let w=m.value;if(m.innerHTML="",T.length===0){let d=document.createElement("option");d.value="",d.textContent=ServerI18n.t("noSoundsAvailable"),d.disabled=!0,m.appendChild(d);return}T.forEach(d=>{let l=document.createElement("option");l.value=d.name,l.textContent=d.name,m.appendChild(l)}),w&&[...m.options].some(d=>d.value===w)&&(m.value=w)}function P(){let m=document.getElementById("rulesList");if(m){if(M.length===0){m.innerHTML="";var w=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundRules"),desc:ServerI18n.t("soundsRulesEmptyDesc")});w.dataset.emptyKind="sound-rules",m.appendChild(w);return}m.innerHTML=M.map(function(d){var l=d.trigger_type==="all"?ServerI18n.t("triggerAllMessages"):d.trigger_type==="keyword"?ServerI18n.t("triggerKeywordPrefix").replace("{value}",d.trigger_value):ServerI18n.t("triggerEffectPrefix").replace("{value}",d.trigger_value),i=Math.round((d.volume!=null?d.volume:1)*100),s=ServerI18n.t("soundDetailLine").replace("{sound}",d.sound_name).replace("{vol}",i).replace("{cd}",d.cooldown!=null?d.cooldown:0);return'<div class="admin-sounds-rule" data-rule-id="'+c(String(d.id))+'"><div class="admin-sounds-rule-body"><div class="admin-sounds-rule-trigger">'+c(l)+'</div><div class="admin-sounds-rule-detail">'+c(s)+'</div></div><button type="button" class="admin-ui-chip is-danger sound-rule-del-btn" data-rule-id="'+c(String(d.id))+'">'+window.AdminUtils.closeIcon+"</button></div>"}).join(""),m.querySelectorAll(".sound-rule-del-btn").forEach(function(d){d.addEventListener("click",async function(){try{await D(d.dataset.ruleId),window.showToast(ServerI18n.t("soundRuleDeleted"),!0),await x(),P()}catch(l){window.showToast(l.message,!1)}})})}}function E(){let m=document.getElementById("soundUploadBtn");m&&m.addEventListener("click",async()=>{let w=document.getElementById("soundFileInput"),d=document.getElementById("soundNameInput"),l=w.files[0];if(!l){window.showToast(ServerI18n.t("selectAudioFile"),!1);return}let i=d.value.trim();if(!i){window.showToast(ServerI18n.t("enterSoundName"),!1);return}m.disabled=!0,m.textContent=ServerI18n.t("uploadingStatus");try{await B(l,i),window.showToast(ServerI18n.t("soundUploaded").replace("{name}",i),!0),w.value="",d.value="",await x(),_(),b()}catch(s){window.showToast(s.message,!1)}finally{m.disabled=!1,m.textContent=ServerI18n.t("soundsUploadIdle")}})}function A(){let m=document.getElementById("addRuleBtn");m&&m.addEventListener("click",async()=>{let w=document.getElementById("ruleTriggerType").value,d=document.getElementById("ruleTriggerValue").value.trim(),l=document.getElementById("ruleSoundName").value,i=document.getElementById("ruleVolume"),s=document.getElementById("ruleCooldown");if(w!=="all"&&!d){window.showToast(ServerI18n.t("enterTriggerValue"),!1);return}if(!l){window.showToast(ServerI18n.t("selectSound"),!1);return}let n=parseInt(i.value,10)/100,o=parseInt(s.value,10)||0,u={trigger_type:w,trigger_value:w==="all"?"":d,sound_name:l,volume:Math.max(0,Math.min(1,n)),cooldown:Math.max(0,o)};m.disabled=!0;try{await N(u),window.showToast(ServerI18n.t("soundRuleAdded"),!0),document.getElementById("ruleTriggerValue").value="",await x(),P()}catch(r){window.showToast(r.message,!1)}finally{m.disabled=!1}})}function L(){let m=document.getElementById("ruleTriggerType"),w=document.getElementById("ruleTriggerValue");if(!m||!w)return;function d(){m.value==="all"?(w.disabled=!0,w.placeholder=ServerI18n.t("triggerValueAllPlaceholder"),w.value=""):m.value==="keyword"?(w.disabled=!1,w.placeholder=ServerI18n.t("triggerValueKeywordPlaceholder")):m.value==="effect"&&(w.disabled=!1,w.placeholder=ServerI18n.t("triggerValueEffectPlaceholder"))}m.addEventListener("change",d),d()}function O(){let m=document.getElementById("ruleVolume"),w=document.getElementById("ruleVolumeLabel");!m||!w||m.addEventListener("input",()=>{w.textContent=m.value+"%"})}function S(){return`
      <div id="${v}" class="admin-sounds-page hud-page-stack lg:col-span-2" data-tpl="B">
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
    `}async function g(){let m=document.getElementById("assets-grid");if(!(!m||document.getElementById(v))){if(m.insertAdjacentHTML("beforeend",S()),window.AdminSkeletons){let w=document.getElementById("soundsList");w&&(w.innerHTML="",w.appendChild(window.AdminSkeletons.listRows({rows:3})));let d=document.getElementById("rulesList");d&&(d.innerHTML="",d.appendChild(window.AdminSkeletons.listRows({rows:3})))}await x(),_(),b(),P(),E(),A(),L(),O()}}document.addEventListener("admin-route-mount",({detail:m})=>{m.route==="assets"&&g()})})()});var Vt=be(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v=/^[a-zA-Z0-9_]{1,32}$/,f=".png,.gif,.webp",T="sec-emojis",M=[];function x(){return`
      <div id="${T}" class="admin-emojis-page admin-em-v4 hud-page-stack lg:col-span-2" data-tpl="B">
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
              <input id="emojiFileInput" type="file" accept="${f}" />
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
    `}function B(S){let g=":"+S.name+":",m=Number(S.used)||0,w=m>0?ServerI18n.t("emojisUsedCount",{n:m}):ServerI18n.t("emojisNeverUsed");return'<div class="admin-em-v4__tile" data-em-name="'+D(S.name)+'"><div class="admin-em-v4__tile-thumb"><img src="'+D(S.url)+'" alt="'+D(g)+'" loading="lazy" /></div><div class="admin-em-v4__tile-name">'+c(g)+'</div><div class="admin-em-v4__tile-meta">'+c(w)+'</div><span class="admin-em-v4__tile-dot" aria-label="enabled"></span><div class="admin-em-v4__tile-actions"><button type="button" class="emoji-copy-btn" data-label="'+D(g)+'" title="'+D(ServerI18n.t("copyToClipboard"))+'">'+ServerI18n.t("emojisCopyBtn")+'</button><button type="button" class="emoji-delete-btn" data-name="'+D(S.name)+'" title="'+D(ServerI18n.t("deleteEmoji"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function $(S){let g=document.querySelector("[data-em-quota-label]"),m=document.querySelector("[data-em-quota-fill]");if(!g||!m)return;let w=S.length,d=100;g.textContent=ServerI18n.t("emojisQuotaUsed",{n:w,max:d}),m.style.width=Math.min(100,w/d*100)+"%"}function N(S){let g=document.querySelector("[data-em-preview-body]");if(!g)return;if(!S||S.length===0){g.innerHTML='<span class="admin-em-v4__preview-empty">'+ServerI18n.t("emojisPreviewEmpty")+"</span>";return}let w=S.slice(0,3).map(d=>`<span class="admin-em-v4__preview-pair"><code>:${c(d.name)}:</code> \u2192 <img src="${D(d.url)}" alt=":${D(d.name)}:" /></span>`);g.innerHTML=ServerI18n.t("emojisPreviewTyping",{pairs:w.join(" \xB7 ")})}function D(S){return c(S)}function _(S){var g=document.getElementById("emojiGrid"),m=document.getElementById("emojiCount");g&&(!S||S.length===0?(window.AdminEmpty?(g.innerHTML="",g.appendChild(window.AdminEmpty.renderCustom({icon:"\u229E",title:ServerI18n.t("emojisEmptyTitle"),desc:ServerI18n.t("emojisEmptyDesc"),actionLabel:ServerI18n.t("emojisEmptyAction"),action:function(){var w=document.getElementById("emojiFileInput");w&&w.click()}}))):g.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("noEmojisUploaded"))+"</div>",m&&(m.textContent="0")):(g.innerHTML=S.map(B).join(""),m&&(m.textContent=String(S.length))),$(M),N(M))}function y(){var S=document.getElementById("emojiGrid");if(S)if(window.AdminSkeletons){S.innerHTML="";for(var g=0;g<8;g++){var m=document.createElement("div");m.className="admin-em-v4__tile admin-em-v4__tile--skel";var w=document.createElement("div");w.className="admin-em-v4__tile-thumb";var d=document.createElement("div");d.className="admin-skel",d.style.width="100%",d.style.height="100%",w.appendChild(d),m.appendChild(w);var l=document.createElement("div");l.className="admin-skel admin-skel-bar",l.style.width="60%",l.style.height="8px",l.style.margin="6px auto",m.appendChild(l),S.appendChild(m)}}else S.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadingEmojis"))+"</div>"}async function b(){try{var S=await fetch("/admin/emojis/list",{method:"GET",credentials:"same-origin"});if(!S.ok)throw new Error("HTTP "+S.status);var g=await S.json();M=g.emojis||[],window.AdminTabs?.setTabCount?.("assets","emojis",M.length||""),P()}catch(w){console.error("[admin-emojis] fetch failed:",w);var m=document.getElementById("emojiGrid");m&&(m.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadEmojiFailed"))+"</div>")}}function P(){var S=document.getElementById("emojiSearchInput"),g=(S&&S.value||"").trim().toLowerCase(),m=g?M.filter(function(w){return(w.name||"").toLowerCase().includes(g)}):M;_(m)}async function E(){var S=document.getElementById("emojiNameInput"),g=document.getElementById("emojiFileInput"),m=document.getElementById("emojiUploadBtn");if(!(!S||!g||!m)){var w=S.value.trim(),d=g.files&&g.files[0];if(!w){showToast(ServerI18n.t("emojiNameRequired"),!1),S.focus();return}if(!v.test(w)){showToast(ServerI18n.t("emojiNameInvalid"),!1),S.focus();return}if(!d){showToast(ServerI18n.t("emojiFileRequired"),!1);return}var l=d.name.split(".").pop().toLowerCase();if(!["png","gif","webp"].includes(l)){showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}m.disabled=!0,m.textContent=ServerI18n.t("uploadingStatus");try{var i=new FormData;i.append("name",w),i.append("emojifile",d);var s=await csrfFetch("/admin/emojis/upload",{method:"POST",body:i}),n=await s.json();s.ok?(showToast(n.message||ServerI18n.t("emojiUploadFallback")),S.value="",g.value="",await b()):showToast(n.error||ServerI18n.t("uploadFailed"),!1)}catch(o){console.error("[admin-emojis] upload error:",o),showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{m.disabled=!1,m.textContent=ServerI18n.t("emojisUploadBtnIdle")}}}async function A(S){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("emojisDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteEmoji"),severity:"danger",bodyText:ServerI18n.t("deleteEmojiConfirm").replace("{name}",S),confirmLabel:ServerI18n.t("emojisDeleteConfirm")}))try{var m=await csrfFetch("/admin/emojis/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:S})}),w=await m.json();m.ok?(showToast(w.message||ServerI18n.t("emojiDeleteFallback")),await b()):showToast(w.error||ServerI18n.t("deleteFailed"),!1)}catch(d){console.error("[admin-emojis] delete error:",d),showToast(ServerI18n.t("deleteNetworkError"),!1)}}function L(S){return window.AdminUtils.copyText(S,ServerI18n.t("copiedLabel").replace("{label}",S))}function O(){var S=document.getElementById("assets-grid");if(!(!S||document.getElementById(T))){S.insertAdjacentHTML("beforeend",x());var g=document.getElementById("emojiUploadBtn");g&&g.addEventListener("click",E);var m=document.getElementById("emojiNameInput");m&&m.addEventListener("keydown",function(s){s.key==="Enter"&&(s.preventDefault(),E())});var w=document.getElementById("emojiSearchInput");w&&w.addEventListener("input",P);var d=document.getElementById("emojiGrid");d&&d.addEventListener("click",function(s){var n=s.target.closest(".emoji-copy-btn");if(n){L(n.dataset.label);return}var o=s.target.closest(".emoji-delete-btn");o&&A(o.dataset.name)});var l=document.querySelector("[data-em-dropzone]"),i=document.getElementById("emojiFileInput");l&&i&&(["dragenter","dragover"].forEach(function(s){l.addEventListener(s,function(n){n.preventDefault(),l.classList.add("is-dragover")})}),["dragleave","drop"].forEach(function(s){l.addEventListener(s,function(n){n.preventDefault(),l.classList.remove("is-dragover")})}),l.addEventListener("drop",function(s){var n=s.dataTransfer&&s.dataTransfer.files&&s.dataTransfer.files[0];if(n){var o=new DataTransfer;o.items.add(n),i.files=o.files;var u=document.getElementById("emojiNameInput");if(u&&!u.value){var r=n.name.replace(/\.[a-z0-9]+$/i,"").replace(/[^a-zA-Z0-9_]/g,"_");u.value=r.slice(0,32),u.focus()}l.classList.add("is-dropping"),setTimeout(function(){l.classList.remove("is-dropping")},1200)}})),y(),b()}}document.addEventListener("admin-route-mount",({detail:S})=>{S.route==="assets"&&O()})})()});var zt=be(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml,v="sec-stickers",f=["png","gif","webp"],T=".gif,.png,.webp",M="__all__",x=[],B=[],$=M;function N(w){return c(w)}function D(){var w=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,d=w?`
          <div class="admin-ui-monolabel" style="margin-bottom:10px">${ServerI18n.t("stickersAddLabel")}</div>
          <div class="admin-stickers-upload">
            <label class="admin-stickers-field">
              <span class="admin-ui-monolabel">${ServerI18n.t("stickersFileHint")}</span>
              <input
                type="file"
                id="stickerFileInput"
                accept="${T}"
                class="admin-ui-input"
              />
            </label>
            <button id="stickerUploadBtn" type="button" class="admin-ui-action is-primary admin-sticker-action">${ServerI18n.t("stickersUploadBtn")}</button>
          </div>`:"";return`
      <div id="${v}" class="admin-stickers-page hud-page-stack lg:col-span-2" data-tpl="B">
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
            ${w?`<div class="admin-ui-card">${d}</div>`:""}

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
    `}function _(w){return w===M?x.length:x.filter(function(d){return d.pack_id===w}).length}function y(){var w=document.getElementById("stickerPackList");if(w){var d='<button type="button" class="admin-stickers-pack'+($===M?" is-active":"")+'" data-pack="'+M+'"><span class="admin-ui-dot is-success"></span><span class="admin-stickers-pack-name">'+ServerI18n.t("stickersAllPacks")+'</span><span class="admin-stickers-pack-count">'+_(M)+"</span></button>";B.forEach(function(l){var i=l.enabled?"is-success":"is-muted",s="admin-stickers-pack"+(l.id===$?" is-active":""),n=l.id==="default",o=n?"":'<div class="admin-stickers-pack-actions" style="display:flex;gap:4px;flex-wrap:wrap;padding-left:14px"><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="rename" data-pack-id="'+N(l.id)+'" title="'+ServerI18n.t("stickersRenameTitle")+'">\u270E</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="up" data-pack-id="'+N(l.id)+'" title="'+ServerI18n.t("stickersMoveUp")+'">\u2191</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="down" data-pack-id="'+N(l.id)+'" title="'+ServerI18n.t("stickersMoveDown")+'">\u2193</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="toggle" data-pack-id="'+N(l.id)+'" title="'+(l.enabled?ServerI18n.t("stickersDisable"):ServerI18n.t("stickersEnable"))+'">'+ServerI18n.t(l.enabled?"uiOn":"uiOff")+'</button><button type="button" class="admin-ui-chip is-danger admin-sticker-pack-action" data-pack-action="delete" data-pack-id="'+N(l.id)+'" title="'+ServerI18n.t("stickersDeletePackTitle")+'">'+window.AdminUtils.closeIcon+"</button></div>";d+='<div class="'+s+'" data-pack="'+N(l.id)+'" style="display:flex;flex-direction:column;gap:4px"><button type="button" class="admin-stickers-pack-row" data-pack-action="select" data-pack-id="'+N(l.id)+'" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:inherit;text-align:left;padding:0;cursor:pointer;width:100%"><span class="admin-ui-dot '+i+'"></span><span class="admin-stickers-pack-name" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+c(l.name)+'</span><span class="admin-stickers-pack-count">'+_(l.id)+"</span></button>"+o+"</div>"}),w.innerHTML=d}}function b(w){var d=":"+w.name+":";return'<div class="admin-stickers-tile"><img src="'+N(w.url)+'" alt="'+N(d)+'" width="56" height="56" loading="lazy" /><span class="label" title="'+N(d)+'">'+c(d)+"</span>"+(B.length>1?"<label>"+c(ServerI18n.t("stickerMovePack"))+'<select class="admin-ui-input" data-move-sticker="'+N(w.name)+'">'+B.map(l=>'<option value="'+N(l.id)+'"'+(l.id===w.pack_id?" selected":"")+">"+c(l.name)+"</option>").join("")+"</select></label>":"")+'<div class="actions"><button type="button" class="admin-ui-chip sticker-copy-btn" data-label="'+N(d)+'" title="'+N(ServerI18n.t("copyToClipboard"))+'">'+c(ServerI18n.t("copyBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sticker-delete-btn" data-name="'+N(w.name)+'" title="'+N(ServerI18n.t("deleteSticker"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function P(){var w=document.getElementById("stickerGrid"),d=document.getElementById("stickerCount");if(w){var l=document.getElementById("stickerSearchInput"),i=(l&&l.value||"").trim().toLowerCase(),s=x.filter(function(o){return!($!==M&&o.pack_id!==$||i&&!(o.name||"").toLowerCase().includes(i))});if(s.length===0){w.innerHTML="";var n=window.AdminEmpty.renderCustom({icon:"\u25A6",title:ServerI18n.t("noStickersUploaded"),desc:ServerI18n.t("stickersEmptyDesc")});n.dataset.emptyKind="stickers",n.style.gridColumn="1 / -1",w.appendChild(n),d&&(d.textContent=ServerI18n.t("stickersItemCount",{n:0}));return}w.innerHTML=s.map(b).join(""),d&&(d.textContent=ServerI18n.t("stickersItemCount",{n:s.length}))}}async function E(){var w=document.getElementById("stickerGrid");if(w)try{var[d,l]=await Promise.all([fetch("/stickers",{method:"GET",credentials:"same-origin"}),window.csrfFetch("/admin/stickers/packs",{method:"GET"})]);if(!d.ok)throw new Error("HTTP "+d.status);x=(await d.json()).stickers||[],B=l.ok?(await l.json()).packs||[]:[],$!==M&&!B.some(function(i){return i.id===$})&&($=M),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("assets","stickers",B.length?ServerI18n.t("tabCountPacks",{n:B.length}):""),y(),P()}catch(i){console.error("[admin-stickers] fetch failed:",i),w.innerHTML='<div class="admin-stickers-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadStickersFailed"))+"</div>"}}async function A(w,d){if(w==="select"){$=d,y(),P();return}if(w==="rename"){var l=B.find(function(I){return I.id===d}),i=prompt(ServerI18n.t("stickersPackNamePrompt"),l?l.name:"");if(!i)return;try{var s=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(d)+"/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i})}),n=await s.json();s.ok?(window.showToast(ServerI18n.t("stickersToastRenamed")),await E()):window.showToast(n.error||ServerI18n.t("stickersToastRenameFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(w==="toggle"){try{var o=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(d)+"/toggle",{method:"POST"});o.ok&&await E()}catch{}return}if(w==="delete"){if(!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeletePackTitle"),subtitle:ServerI18n.t("cfmSubDeletePack"),severity:"danger",body:ServerI18n.t("stickersDeletePackBody"),confirmLabel:ServerI18n.t("stickersDeletePackTitle")}))return;try{var u=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(d),{method:"DELETE"}),r=await u.json();u.ok?(window.showToast(ServerI18n.t("stickersToastPackDeleted")),$===d&&($=M),await E()):window.showToast(r.error||ServerI18n.t("stickersToastDeleteFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(w==="up"||w==="down"){var e=B.slice().sort(function(I,F){return(I.order||0)-(F.order||0)}),t=e.findIndex(function(I){return I.id===d});if(t<0)return;var a=w==="up"?t-1:t+1;if(a<0||a>=e.length)return;var p=e[t],C=e[a];try{await Promise.all([window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(p.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:C.order||0})}),window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(C.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:p.order||0})})]),await E()}catch{}}}async function L(){var w=prompt(ServerI18n.t("stickersNewPackPrompt"));if(w)try{var d=await window.csrfFetch("/admin/stickers/packs/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:w})}),l=await d.json();d.ok?(window.showToast(ServerI18n.t("stickersToastPackCreated")),$=l.pack&&l.pack.id?l.pack.id:$,await E()):window.showToast(l.error||ServerI18n.t("stickersToastCreateFailed"),!1)}catch{window.showToast("Network error",!1)}}async function O(){var w=document.getElementById("stickerFileInput"),d=document.getElementById("stickerUploadBtn");if(!(!w||!d)){var l=w.files&&w.files[0];if(!l){window.showToast(ServerI18n.t("stickerFileRequired"),!1);return}var i=l.name.split(".").pop().toLowerCase();if(f.indexOf(i)===-1){window.showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}d.disabled=!0;var s=d.textContent;d.textContent=ServerI18n.t("uploadingStatus");try{var n=new FormData;n.append("file",l),$&&$!==M&&n.append("pack_id",$);var o=await window.csrfFetch("/admin/upload_sticker",{method:"POST",body:n}),u=await o.json();o.ok?(window.showToast(u.message||ServerI18n.t("stickerUploadFallback")),w.value="",await E()):window.showToast(u.error||ServerI18n.t("uploadFailed"),!1)}catch(r){console.error("[admin-stickers] upload error:",r),window.showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{d.disabled=!1,d.textContent=s}}}async function S(w){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSticker"),severity:"danger",bodyText:ServerI18n.t("deleteStickerConfirm").replace("{name}",w),confirmLabel:ServerI18n.t("stickersDeleteConfirm")}))try{var l=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(w),{method:"DELETE"}),i=await l.json();l.ok?(window.showToast(i.message||ServerI18n.t("stickerDeleteFallback")),await E()):window.showToast(i.error||ServerI18n.t("deleteFailed"),!1)}catch(s){console.error("[admin-stickers] delete error:",s),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function g(w){return window.AdminUtils.copyText(w,ServerI18n.t("copiedLabel").replace("{label}",w))}function m(){var w=document.getElementById("assets-grid");if(!(!w||document.getElementById(v))){w.insertAdjacentHTML("beforeend",D());var d=document.getElementById("stickerUploadBtn");d&&d.addEventListener("click",O);var l=document.getElementById("stickerPackAddBtn");l&&l.addEventListener("click",L);var i=document.getElementById("stickerSearchInput");i&&i.addEventListener("input",P);var s=document.getElementById("stickerPackList");s&&s.addEventListener("click",function(o){var u=o.target.closest("[data-pack-action]");if(!u){var r=o.target.closest("[data-pack]");r&&A("select",r.dataset.pack);return}var e=u.dataset.packAction,t=u.dataset.packId;e==="select"&&!t&&(t=u.closest("[data-pack]")&&u.closest("[data-pack]").dataset.pack),A(e,t)});var n=document.getElementById("stickerGrid");n&&(n.addEventListener("change",async o=>{let u=o.target.closest("[data-move-sticker]");if(!u||u.disabled)return;u.disabled=!0;let r=u.dataset.moveSticker;try{let e=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(r)+"/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack_id:u.value})});if(!e.ok)throw new Error((await e.json()).error||ServerI18n.t("updateFailed"));window.showToast(ServerI18n.t("stickerPackMoved")),await E()}catch(e){u.value=x.find(t=>t.name===r)?.pack_id||"default",window.showToast(e.message||ServerI18n.t("updateFailed"),!1)}finally{u.disabled=!1}}),n.addEventListener("click",function(o){var u=o.target.closest(".sticker-copy-btn");if(u){g(u.dataset.label);return}var r=o.target.closest(".sticker-delete-btn");r&&S(r.dataset.name)})),E()}}document.addEventListener("admin-route-mount",({detail:w})=>{w.route==="assets"&&m()})})()});var Jt=be(()=>{(function(){"use strict";let c="sec-extensions-overview",v=window.AdminUtils.escapeHtml,f=15e3,T=[{id:"slido",nameKey:"extSlidoName",version:"\u2014",descKey:"extSlidoDesc",sourceMatch:"slido",install:{steps:[{kind:"download",labelKey:"extSlidoStepDownload"},{kind:"config",labelKey:"extSlidoStepConfig",showOrigin:!0}]},hasLiveStatus:!0},{id:"obs",nameKey:"extObsName",descKey:"extObsDesc",sourceMatch:"obs",install:{steps:[{kind:"download",labelKey:"extObsStepDownload",href:"/static/extensions/danmu_obs_hotkeys.py"},{kind:"text",labelKey:"extObsStepAdd"},{kind:"config",labelKey:"extObsStepConfig",showOrigin:!0},{kind:"text",labelKey:"extObsStepHotkeys"}]}},{id:"discord",nameKey:"extDiscordName",descKey:"extDiscordDesc",sourceMatch:"discord",install:{steps:[{kind:"download",labelKey:"extDiscordStepDownload",href:"/static/extensions/danmu_discord_bridge.py"},{kind:"text",labelKey:"extDiscordStepBot"},{kind:"command",labelKey:"extDiscordStepRun",command:M},{kind:"text",labelKey:"extDiscordStepApprove"}]}},{id:"link",nameKey:"extLinkName",descKey:"extLinkDesc",hasLinkBuilder:!0}];function M(n){return`pip install "discord.py>=2.3"
DISCORD_BOT_TOKEN=\u2026 DANMU_FIRE_TOKEN=\u2026 python danmu_discord_bridge.py --server `+n+" --channel CHANNEL_ID"}let x={fireToken:null,plainToken:null,sources:[],sourcesTimer:0,slidoStatus:null,joinUrl:null},B=["rate_limited","screen_full","no_overlay","rejected","captcha_required","token_invalid","feed_unrecognized","tracking_full","server_unreachable"];function $(n){let o=n&&!n.stale?n.report:null;if(!o&&n&&n.token_rejected)return{tone:"is-error",text:ServerI18n.t("extSlidoErr_token_invalid")};if(!o)return{tone:"",text:ServerI18n.t("extSlidoStatusNone")};if(o.state==="error"){let u=B.includes(o.error)?o.error:"rejected";return{tone:"is-error",text:ServerI18n.t("extSlidoErr_"+u)}}return{tone:"is-live",text:ServerI18n.t("extSlidoStatusWatching",{sent:o.sent||0,queued:o.queued||0,held:o.held||0,blocked:o.blocked||0,skipped:o.late_skipped||0})}}function N(){return`
      <div id="${c}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${y()}
          ${T.map(b).join("")}
        </div>
      </div>`}function D(n){let o=v(ServerI18n.t(n.labelKey));if(n.kind==="download"&&n.href)return`<li><a class="admin-ext-step-link" href="${v(n.href)}" download>${o}</a></li>`;if(n.kind==="download")return`<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${o}</a></li>`;if(n.kind==="command")return`<li>${o}<pre class="admin-ext-step-code admin-ext-step-cmd">${v(n.command(window.location.origin))}</pre></li>`;let u=n.showOrigin?` <code class="admin-ext-step-code">${v(window.location.origin)}</code>`:"";return`<li>${o}${u}</li>`}function _(){return`
        <div class="admin-ext-install admin-ext-link" data-ext-link>
          <div class="admin-ext-link-fields">
            <label class="admin-ext-link-field">
              <span>${v(ServerI18n.t("extLinkNick"))}</span>
              <input type="text" class="admin-ui-input" data-ext-link-nick maxlength="12"
                autocomplete="off" spellcheck="false" />
            </label>
            <label class="admin-ext-link-field">
              <input type="checkbox" class="admin-ui-checkbox" data-ext-link-use-color />
              <span>${v(ServerI18n.t("extLinkColor"))}</span>
              <input type="color" class="admin-ext-link-color" data-ext-link-color value="#ffd700"
                aria-label="${v(ServerI18n.t("extLinkColor"))}" disabled />
            </label>
          </div>
          <code class="admin-ext-step-code" data-ext-link-url></code>
          <p class="admin-ext-link-warn" data-ext-link-warn hidden></p>
          <div class="admin-ext-token-row">
            <button type="button" class="admin-ui-action admin-ext-token-action" data-ext-link-copy>${v(ServerI18n.t("extLinkCopy"))}</button>
          </div>
        </div>`}function y(){return`
      <article class="admin-ext-card is-ready admin-ext-token-card" data-ext="firetoken">
        <div class="admin-ext-head">
          <div class="admin-ext-title">
            <div class="name">Fire Token</div>
          </div>
          <a href="#/system/firetoken" class="admin-ext-token-deeplink">${ServerI18n.t("extTokenDeepLink")}</a>
        </div>
        <p class="admin-ext-desc">${v(ServerI18n.t("extTokenCardDesc"))}</p>
        <div class="admin-ext-token" data-ext-token>
          <div class="admin-ext-token-row">
            <code class="admin-ext-token-code" data-fire-token-display>${ServerI18n.t("firetokenTokenUnsetPlaceholder")}</code>
            <button type="button" class="admin-ui-action admin-ext-token-action" data-fire-token-action="copy" disabled>${ServerI18n.t("extTokenCopyBtn")}</button>
            <button type="button" class="admin-ui-action admin-ext-token-action" data-fire-token-action="regen">${ServerI18n.t("firetokenGenerateBtn")}</button>
            <button type="button" class="admin-ui-action is-danger admin-ext-token-action" data-fire-token-action="revoke" disabled>${ServerI18n.t("firetokenRevokeBtn")}</button>
          </div>
        </div>
      </article>`}function b(n){let o=n.install?`<div class="admin-ext-install">
          <ol class="admin-ext-install-steps">
            ${n.install.steps.map(D).join("")}
          </ol>
        </div>`:"",u=n.sourceMatch?'<span class="admin-ext-status-dot is-cold" data-ext-dot></span>':"";return`
      <article class="admin-ext-card is-ready" data-ext="${n.id}">
        <div class="admin-ext-head">
          ${u}
          <div class="admin-ext-title">
            <div class="name">${v(ServerI18n.t(n.nameKey))}</div>
            ${n.version?`<span class="meta" data-ext-version>${v(n.version)}</span>`:""}
          </div>
        </div>
        <p class="admin-ext-desc">${v(ServerI18n.t(n.descKey))}</p>
        ${n.hasLiveStatus?`<p class="admin-ext-live-status" data-slido-status role="status" aria-live="polite">${v(ServerI18n.t("extSlidoStatusNone"))}</p>`:""}
        ${o}
        ${n.hasLinkBuilder?_():""}
      </article>`}function P(n,o,u){let r=new URL(n||window.location.origin+"/"),e=String(o||"").trim().slice(0,12);e&&r.searchParams.set("nick",e);let t=String(u||"").replace(/^#/,"");return/^[0-9a-fA-F]{6}$/.test(t)&&r.searchParams.set("color",t.toLowerCase()),r.toString()}function E(){let n=document.querySelector("[data-ext-link]");if(!n)return;let o=n.querySelector("[data-ext-link-use-color]"),u=n.querySelector("[data-ext-link-color]");u.disabled=!o.checked;let r=x.joinUrl,e=P(r&&r.url,n.querySelector("[data-ext-link-nick]").value,o.checked?u.value:"");n.querySelector("[data-ext-link-url]").textContent=e;let t=n.querySelector("[data-ext-link-warn]"),a=r&&r.source==="unavailable";t.hidden=!a,a&&(t.textContent=r.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:r.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}async function A(){try{let n=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!n.ok)return;let o=await n.json();x.joinUrl={url:o.url,source:o.source,blocked_host:o.blocked_host}}catch{}E()}async function L(){try{let n=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!n.ok)return;x.fireToken=await n.json(),d()}catch{}}async function O(){try{let n=await fetch("/admin/integrations/sources/recent",{credentials:"same-origin"});if(!n.ok)return;let o=await n.json();x.sources=Array.isArray(o.sources)?o.sources:[],l()}catch{}}async function S(){try{let n=await fetch("/admin/integrations/slido/status",{credentials:"same-origin"});if(!n.ok)return;x.slidoStatus=await n.json(),i()}catch{}}function g(){O(),S()}async function m(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let o=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!o.ok)throw new Error("HTTP "+o.status);let u=await o.json();x.fireToken={enabled:u.enabled,prefix:u.prefix,has_token:!0,rotated_at:u.rotated_at},x.plainToken=u.token,d(),window.AdminUtils.copyText(u.token,ServerI18n.t("extToastTokenGenerated"))}catch(o){console.warn("[ext] regen failed:",o),window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function w(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let o=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!o.ok)throw new Error("HTTP "+o.status);x.fireToken=await o.json(),x.plainToken=null,d(),window.showToast&&window.showToast(ServerI18n.t("extToastTokenRevoked"),!0)}catch(o){console.warn("[ext] revoke failed:",o),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function d(){let n=document.querySelector("[data-fire-token-display]"),o=document.querySelector('[data-fire-token-action="copy"]'),u=document.querySelector('[data-fire-token-action="regen"]'),r=document.querySelector('[data-fire-token-action="revoke"]');if(!n)return;let e=x.fireToken;x.plainToken?(n.textContent=x.plainToken,n.classList.add("is-plain")):e&&e.has_token?(n.textContent=ServerI18n.t("extTokenPrefixHint",{prefix:e.prefix||""}),n.classList.remove("is-plain")):(n.textContent=ServerI18n.t("extTokenNotSetHint"),n.classList.remove("is-plain")),o&&(o.disabled=!x.plainToken),u&&(u.textContent=e&&e.has_token?ServerI18n.t("extTokenRegenerateLabel"):ServerI18n.t("firetokenGenerateBtn")),r&&(r.disabled=!(e&&e.has_token))}function l(){let n=new Set(x.sources.map(o=>o.source));document.querySelectorAll(".admin-ext-card").forEach(o=>{let u=T.find(t=>t.id===o.dataset.ext);if(!u)return;let r=o.querySelector("[data-ext-dot]");if(!r)return;let e=u.sourceMatch&&n.has(u.sourceMatch);r.classList.toggle("is-live",!!e),r.classList.toggle("is-cold",!e)})}function i(){let n=document.querySelector("[data-slido-status]");if(!n)return;let o=$(x.slidoStatus);n.textContent!==o.text&&(n.textContent=o.text),n.classList.toggle("is-live",o.tone==="is-live"),n.classList.toggle("is-error",o.tone==="is-error");let u=x.slidoStatus&&x.slidoStatus.extension,r=n.closest(".admin-ext-card"),e=r&&r.querySelector("[data-ext-download-step]"),t=r&&r.querySelector("[data-ext-download]"),a=r&&r.querySelector("[data-ext-version]");u&&u.download_url&&u.version?(t&&t.getAttribute("href")!==u.download_url&&t.setAttribute("href",u.download_url),e&&e.hidden&&(e.hidden=!1),a&&a.textContent!=="v"+u.version&&(a.textContent="v"+u.version)):e&&!e.hidden&&(e.hidden=!0)}function s(){let n=document.getElementById("settings-grid");if(!n||document.getElementById(c))return;n.insertAdjacentHTML("beforeend",N());let o=document.getElementById(c);o&&o.addEventListener("click",r=>{let e=r.target.closest("[data-fire-token-action]");if(!e)return;let t=e.dataset.fireTokenAction;t==="regen"?m():t==="revoke"?w():t==="copy"&&x.plainToken&&window.AdminUtils.copyText(x.plainToken,ServerI18n.t("firetokenToastCopied"))});let u=o&&o.querySelector("[data-ext-link]");u&&(u.addEventListener("input",E),u.addEventListener("change",E),u.querySelector("[data-ext-link-copy]").addEventListener("click",()=>{let r=u.querySelector("[data-ext-link-url]").textContent;window.AdminUtils.copyText(r,ServerI18n.t("extLinkCopied"))}),E(),A()),L(),x.stopPoll||(x.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(c)},intervalMs:f,tick:g}))}window.AdminExtensions={slidoStatusView:$,buildViewerLink:P},document.addEventListener("admin-route-mount",({detail:n})=>{n.route==="system"&&n.leaf==="integrations"&&s()})})()});var Yt=be(()=>{(function(){"use strict";let c="sec-firetoken-overview",v=window.AdminUtils.escapeHtml,f=15e3,T={token:null,plainToken:null,usage24h:[],ceilingPerMin:0,ips:[],audit:[],pollTimer:0};function M(){return`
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
                  <div class="name">Fire Token \xB7 ${ServerI18n.t("firetokenSharedSecretLabel")}</div>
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
                <span class="admin-ft-meta">in-memory \xB7 ${ServerI18n.t("firetokenAuditMeta")}</span>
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
    `}async function x(){await Promise.all([B(),$(),N()])}async function B(){try{let g=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!g.ok)return;T.token=await g.json(),P()}catch{}}async function $(){try{let g=await fetch("/admin/integrations/fire-token/usage",{credentials:"same-origin"});if(!g.ok)return;let m=await g.json();T.usage24h=Array.isArray(m.usage_24h)?m.usage_24h:[],T.ceilingPerMin=Number(m.ceiling_per_min)||0;let w=document.querySelector("[data-ft-ceiling]");w&&(w.textContent=T.ceilingPerMin>0?" \xB7 "+ServerI18n.t("firetokenCeilingPerMin",{n:T.ceilingPerMin}):""),T.ips=Array.isArray(m.ips)?m.ips:[],A(),L(),E()}catch{}}async function N(){try{let g=await fetch("/admin/integrations/fire-token/audit?limit=20",{credentials:"same-origin"});if(!g.ok)return;let m=await g.json();T.audit=Array.isArray(m.events)?m.events:[],O()}catch{}}async function D(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let m=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!m.ok)throw new Error("HTTP "+m.status);let w=await m.json();T.token={enabled:w.enabled,prefix:w.prefix,has_token:!0,rotated_at:w.rotated_at,created_at:w.created_at||w.rotated_at},T.plainToken=w.token,P(),window.AdminUtils.copyText(w.token,ServerI18n.t("firetokenToastGenerated")),N()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function _(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let m=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!m.ok)throw new Error("HTTP "+m.status);T.token=await m.json(),T.plainToken=null,P(),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevoked"),!0),N()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function y(g){if(!g)return"\u2014";let m=Date.now()/1e3-g;return m<60?ServerI18n.t("firetokenJustNow"):m<3600?ServerI18n.t("firetokenMinutesAgo",{n:Math.floor(m/60)}):m<86400?ServerI18n.t("firetokenHoursAgo",{n:Math.floor(m/3600)}):ServerI18n.t("firetokenDaysAgo",{n:Math.floor(m/86400)})}function b(g){if(!g)return"\u2014";try{return new Date(g*1e3).toISOString().replace("T"," ").slice(0,16)}catch{return"\u2014"}}function P(){let g=T.token,m=document.querySelector("[data-ft-token-display]"),w=document.querySelector("[data-ft-status]"),d=document.querySelector('[data-ft-action="copy"]'),l=document.querySelector('[data-ft-action="regen"]'),i=document.querySelector('[data-ft-action="revoke"]'),s=document.querySelector('[data-ft-stat="created"]'),n=document.querySelector('[data-ft-stat="rotated"]'),o=document.getElementById("adminFtCurl");if(m&&(T.plainToken?(m.textContent=T.plainToken,m.classList.add("is-plain")):g&&g.has_token?(m.textContent=(g.prefix||"")+" \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",m.classList.remove("is-plain")):(m.textContent=ServerI18n.t("firetokenNotSetHint"),m.classList.remove("is-plain")),w&&(g&&g.enabled&&g.has_token?(w.textContent=ServerI18n.t("firetokenStatusHealthy"),w.className="admin-ft-status is-good"):g&&g.has_token?(w.textContent=ServerI18n.t("firetokenStatusDisabled"),w.className="admin-ft-status is-warn"):(w.textContent=ServerI18n.t("firetokenStatusUnset"),w.className="admin-ft-status is-muted")),d&&(d.disabled=!T.plainToken),i&&(i.disabled=!(g&&g.has_token)),l&&(l.textContent=g&&g.has_token?ServerI18n.t("firetokenRegenBtn"):ServerI18n.t("firetokenGenerateBtn")),s&&(s.textContent=g?b(g.created_at):"\u2014"),n&&(n.textContent=g?y(g.rotated_at):"\u2014"),o)){let u=T.plainToken?T.plainToken:g&&g.prefix?g.prefix.replace("\u2026","\u2026<full token>"):"<your-token>";o.textContent=`curl -X POST https://${location.host}/fire \\
  -H 'Content-Type: application/json' \\
  -H 'X-Fire-Source: slido' \\
  -H 'X-Fire-Token: ${u}' \\
  -d '{"text":"${ServerI18n.t("firetokenCurlSampleText")}","color":"#7dd3fc","size":48}'`}}function E(){let g=T.usage24h.map(s=>Number(s)||0),m=g.reduce((s,n)=>s+n,0),w=g.length?Math.max(...g):0,d=document.querySelector('[data-ft-stat="hits"]'),l=document.querySelector('[data-ft-stat="peak"]'),i=document.querySelector("[data-ft-peak-meta]");d&&(d.textContent=m.toLocaleString()),l&&(l.textContent=w.toLocaleString()),i&&(i.textContent=ServerI18n.t("firetokenPeakMeta",{peak:w.toLocaleString()}))}function A(){let g=document.getElementById("adminFtChart24h");if(!g)return;let m=T.usage24h.map(i=>Number(i)||0);if(!m.length){g.innerHTML=`<div class="admin-ft-chart-empty">${ServerI18n.t("firetokenNoChartData")}</div>`;return}let w=Math.max(...m),d=(T.ceilingPerMin||0)*60,l=w>0?Math.min(100,d/Math.max(w,d)*100):100;g.innerHTML=`
      <div class="admin-ft-chart-bars">
        ${m.map((i,s)=>{let n=w>0?Math.max(2,i/w*100):2;return`<div class="bar ${w>0&&i===w?"is-peak":""}" style="height:${n}%" title="${s.toString().padStart(2,"0")}:00 \u2014 ${i}"></div>`}).join("")}
      </div>
      <div class="admin-ft-chart-axis">
        ${[0,4,8,12,16,20].map(i=>`<span>${String(i).padStart(2,"0")}:00</span>`).join("")}
      </div>`}function L(){let g=document.getElementById("adminFtIps"),m=document.querySelector("[data-ft-ip-count]");if(!g)return;let w=T.ips||[];if(m&&(m.textContent=w.length?`${w.length} IP`:"\u2014"),!w.length){g.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>`;return}let d=w[0]?.ip;g.innerHTML=w.map((l,i)=>{let s=i===0,n=l.source==="web"&&(l.ua||"").length<8;return`
        <div class="admin-ft-ip-row ${s?"is-top":""}">
          <span class="ip">${v(l.ip||"?")}</span>
          ${s?`<span class="tag is-top">${ServerI18n.t("uiTop")}</span>`:""}
          ${n?'<span class="tag is-warn">\u26A0 UA</span>':""}
          <span class="src">${v(l.source||"\u2014")}</span>
          <span class="cnt">${l.count||0} hits</span>
          <span class="when">${y(l.last_seen)}</span>
        </div>`}).join("")}function O(){let g=document.getElementById("adminFtAudit");if(!g)return;let m=T.audit||[];if(!m.length){g.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>`;return}let w={rotated:ServerI18n.t("firetokenKindRotated"),revoked:ServerI18n.t("firetokenKindRevoked"),toggled:ServerI18n.t("firetokenKindToggled")},d={rotated:"is-rotated",revoked:"is-revoked",toggled:"is-toggled"};g.innerHTML=m.map(l=>{let i=d[l.kind]||"is-info",s=w[l.kind]||l.kind,n=l.meta||{},o=n.prefix?` \xB7 prefix=${v(n.prefix)}`:n.enabled!=null?` \xB7 enabled=${n.enabled}`:"";return`
        <div class="admin-ft-audit-row ${i}">
          <span class="ts">${b(l.ts)}</span>
          <span class="kind">${v(s)}</span>
          <span class="detail">${o}</span>
        </div>`}).join("")}function S(){let g=document.getElementById("settings-grid");if(!g||document.getElementById(c))return;g.insertAdjacentHTML("beforeend",M());let m=document.getElementById(c);m&&m.addEventListener("click",w=>{let d=w.target.closest("[data-ft-action]");if(!d)return;let l=d.dataset.ftAction;l==="regen"?D():l==="revoke"?_():l==="copy"&&T.plainToken&&window.AdminUtils.copyText(T.plainToken,ServerI18n.t("firetokenToastCopied"))}),T.stopPoll||(T.stopPoll=window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:f,tick:x}))}document.addEventListener("admin-route-mount",({detail:g})=>{g.route==="system"&&g.leaf==="firetoken"&&S()})})()});var Qt=be(()=>{(function(){"use strict";let c="sec-about-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(S){return String(S).replace(/[&<>"']/g,function(g){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[g]})},f="Danmu Fire",T="https://github.com/guan4tou2/danmu-desktop",M=[{v:"5.3.1",d:"2026-05-20",tag:"current",notes:[{t:"fix",l:"Portable-only \u767C\u4F48\u6253\u5305 \xB7 Windows \u53EA\u51FA portable x64 \xB7 macOS \u53EA\u51FA arm64 ZIP \xB7 \u505C\u7528 NSIS/DMG"},{t:"fix",l:"Release notes \u8A3B\u660E portable-only \u653F\u7B56\u8207 macOS ad-hoc \u7C3D\u7AE0 / \u672A\u516C\u8B49\u9650\u5236"}]},{v:"5.3.0",d:"2026-05-20",tag:"",notes:[{t:"feat",l:"Desktop \u986F\u793A\u5BA2\u6236\u7AEF\u5B9A\u6848 \xB7 \u5C0D\u9F4A v3 \u8A2D\u8A08 \xB7 \u79FB\u9664\u9000\u5F79 setup-wizard / bridge / debug \u8DEF\u5F91"},{t:"feat",l:"WebSocket runtime \u7D71\u4E00\u81F3 Flask /ws \u8DEF\u7531 \xB7 CI \u79FB\u9664\u820A 4001 \u5047\u8A2D \xB7 Docker smoke \u8986\u84CB"},{t:"fix",l:"\u79FB\u9664 admin \u547D\u4EE4\u9762\u677F debug log fallback \xB7 sidebar IA + regression guard \u9396\u5B9A"},{t:"fix",l:"\u76F8\u4F9D\u4E0B\u9650\u63D0\u5347 idna>=3.15 \xB7 pip-audit \u4FDD\u7559 scoped flask-cors \u5FFD\u7565\u8A3B\u8A18"}]},{v:"5.2.0",d:"2026-05-19",tag:"",notes:[{t:"feat",l:"Danmu Redesign v5 finish \xB7 Batch 12 closes design coverage 22/28 \u2192 28/28"},{t:"feat",l:"BE audience module \xB7 risk score \xB7 flag / kick / unkick \xB7 /admin/audience/*"},{t:"feat",l:"BE backup pack \xB7 .tar.gz export / dry-run / atomic apply \xB7 /admin/backup/*"},{t:"feat",l:"Help Drawer v5 \xB7 360 px route-aware tips + shortcuts + glossary + resources"},{t:"feat",l:"Webhook event vocab 3 \u2192 10 \xB7 toggle endpoint \xB7 session/Desktop/plugin emit sites"},{t:"feat",l:"/admin/search filters \xB7 since/until/type/fp/status \xB7 custom date range"},{t:"fix",l:"\u25D0 \u986F\u793A\u8A2D\u5B9A retired \xB7 merged into viewer 4-tab (page/fields/defaults/limits)"}]},{v:"5.1.0",d:"2026-05-18",tag:"",notes:[{t:"feat",l:"Polestar pivot \xB7 #/broadcast \u2192 #/overlay \xB7 Desktop on/off \u5225\u540D \xB7 4-state UI (off/on/paused/ended)"},{t:"feat",l:"Brief 0518 \u7CFB\u5217 \xB7 replay annotations \xB7 time-bound bans \xB7 sessions bucket \xB7 \u591A\u984C polls + \u5716\u7247 \xB7 fonts subset"},{t:"feat",l:"Moderation 6 sub-tabs \xB7 \u5BE9\u6838\u4F47\u5217 / \u5C01\u7981 / \u9ED1\u540D\u55AE / \u654F\u611F\u5B57 / \u901F\u7387 / \u6307\u7D0B"},{t:"feat",l:"Viewer mobile hamburger sheet \xB7 \u684C\u6A5F \u263C/\u25D0/\u263E theme chip \xB7 \u66B1\u7A31\u6D6E\u52D5 popover"},{t:"feat",l:"P0-0 IA migration \xB7 sidebar 8-area flat \u2192 5-section grouped (\u7E3D\u89BD/\u4E92\u52D5/\u5BE9\u6838/\u8A2D\u5B9A/\u6574\u5408)"}]},{v:"5.0.0",d:"2026-04-25",tag:"",notes:[{t:"feat",l:"Design v2 retrofit \xB7 22 commit sprint \xB7 \u6574\u5957 admin shell + 10 \u500B page \u91CD\u69CB"},{t:"feat",l:"\u2318K \u547D\u4EE4\u9762\u677F \xB7 effects 8-card live preview \xB7 Edge state pages"},{t:"feat",l:"Slido extension v0.2.0 + Fire Token shared bearer + Audit timeline"},{t:"feat",l:"Sidebar \u6574\u4F75 \xB7 20 \u2192 17 row \xB7 history/viewer-config \u52A0 2-tab strip"}]},{v:"4.8.7",d:"2026-04-22",tag:"",notes:[{t:"feat",l:"Design tokens (shared/tokens.css) \xB7 type scale \xB7 4px spacing grid"},{t:"feat",l:"Effects .dme \u71B1\u63D2\u62D4 \xB7 8 \u500B\u5167\u5EFA\u6548\u679C \xB7 5 \u79D2\u6383\u76EE\u9304"},{t:"fix",l:"WebKit slider track \u986F\u793A cyan progress"}]},{v:"4.8.0",d:"2026-04-18",tag:"",notes:[{t:"feat",l:"WS Token live-state auth \xB7 \u6301\u4E45\u5316 + chmod 0o600"},{t:"feat",l:"ProxyFix wrapper \xB7 X-Forwarded-For \u4FE1\u4EFB"},{t:"fix",l:"graceful-degradation on unwritable disk"}]},{v:"4.6.0",d:"2026-04-19",tag:"",notes:[{t:"feat",l:"Electron build \xB7 macOS / Windows / Ubuntu \xB7 6 binaries"},{t:"feat",l:"auto-update flow \xB7 GitHub Release manifest"},{t:"feat",l:"skip-link \xB7 WCAG \xB7 prefers-reduced-motion"}]}],x=[{n:"Flask",v:"3.x",l:"BSD-3"},{n:"Electron",v:"32.x",l:"MIT"},{n:"Tailwind CSS",v:"3.x",l:"MIT"},{n:"Playwright",v:"1.x",l:"Apache-2.0"},{n:"Werkzeug",v:"3.x",l:"BSD-3"},{n:"websockets",v:"12.x",l:"BSD-3"},{n:"marshmallow",v:"3.x",l:"MIT"}],B="danmu.about.lastUpdateCheck",$={serverStartedAt:0,serverTime:0,appVersion:"\u2014",latestVersion:null,lastCheckedAt:0,isLatest:null};function N(){return`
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
                <div class="admin-about-version-name">${f}</div>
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
                <span class="v" style="grid-column: span 2" data-about-admin-url>${v(location.origin+"/admin/")}</span>
              </div>
            </div>
          </article>

          <article class="admin-about-changelog">
            <div class="admin-about-changelog-head">
              <span class="admin-ui-monolabel">${ServerI18n.t("uiSectionChangelog")}</span>
              <a class="admin-about-changelog-more" href="${T}/releases" target="_blank" rel="noopener noreferrer">${ServerI18n.t("aboutFullChangelog")}</a>
            </div>
            ${M.slice(0,4).map(S=>`
              <div class="admin-about-cl-entry" data-about-changelog-item>
                <div class="admin-about-cl-head">
                  <span class="ver">v${v(S.v)}</span>
                  ${S.tag==="current"?'<span class="cur">'+ServerI18n.t("aboutCurrentVersion")+"</span>":""}
                  <span class="date">${v(S.d)}</span>
                </div>
                <div class="admin-about-cl-notes">
                  ${S.notes.slice(0,3).map(g=>`
                    <div class="admin-about-cl-row">
                      <span class="tag tag-${v(g.t)}">${v(g.t.toUpperCase())}</span>
                      <span class="msg">${v(g.l)}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
            `).join("")}
          </article>

          <article class="admin-about-oss" data-about-license style="grid-column:1 / -1">
            <div class="admin-ui-monolabel">${ServerI18n.t("uiSectionLicense")}</div>
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:12px">
              <span style="font-size:13px;color:var(--color-text-strong)">MIT License \xB7 \xA9 2026 Danmu Fire Contributors</span>
              <span style="margin-left:auto;font-family:var(--font-mono);font-size:11px;color: var(--color-ink-accent)">GitHub \u2192</span>
            </div>
            <div class="admin-about-oss-list" style="margin-top:12px">
              ${x.slice(0,6).map(S=>`
                <div class="admin-about-oss-row">
                  <span class="n">${v(S.n)}</span>
                  <span class="v">${v(S.v)}</span>
                  <span class="l">${v(S.l)}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </div>`}function D(S){if(!S||S<0)return"\u2014";let g=Math.floor(S/86400),m=Math.floor(S%86400/3600),w=Math.floor(S%3600/60);return g>0?`${g}d ${m}h`:m>0?`${m}h ${w}m`:`${w}m`}function _(){let S=document.querySelector("[data-about-tag]"),g=document.querySelector("[data-about-build]"),m=document.querySelector("[data-about-uptime]"),w=document.querySelector("[data-about-update]"),d=document.querySelector("[data-about-checked]"),l=document.querySelector("[data-about-env]"),i=document.querySelector("[data-about-ws-path]");if(S&&(S.textContent=`v${$.appVersion}`),g){let s=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production";g.textContent=`BUILD \xB7 ${s} \xB7 stable channel`,l&&(l.textContent=s)}if(m){let s=$.serverStartedAt?$.serverTime-$.serverStartedAt:0;m.textContent=D(s)}if(w&&($.isLatest===!0?w.textContent=ServerI18n.t("aboutIsLatestYes"):$.isLatest===!1?w.textContent=ServerI18n.t("aboutHasNewVersion",{v:$.latestVersion||""}):w.textContent="\u2014",w.style.color=$.isLatest===!0?"var(--hud-lime)":$.isLatest===!1?"var(--hud-amber)":""),d&&(d.textContent=$.lastCheckedAt?ServerI18n.t("aboutCheckedAgo",{t:y($.lastCheckedAt)}):ServerI18n.t("aboutNeverChecked")),i){let s=window.DANMU_CONFIG||{};i.textContent=s.wsPath||"/ws"}}function y(S){let g=Number(S)||0;if(!g)return"\u2014";let m=String(g).length>12?g:g*1e3,w=(Date.now()-m)/1e3;return w<60?ServerI18n.t("aboutDeltaSec",{n:Math.floor(w)}):w<3600?ServerI18n.t("aboutDeltaMin",{n:Math.floor(w/60)}):w<86400?ServerI18n.t("aboutDeltaHour",{n:Math.floor(w/3600)}):ServerI18n.t("aboutDeltaDay",{n:Math.floor(w/86400)})}function b(S,g){let m=i=>String(i||"").replace(/^v/i,"").split("-")[0].split(".").map(function(s){return parseInt(s,10)||0}),w=m(S),d=m(g),l=Math.max(w.length,d.length);for(let i=0;i<l;i++){let s=w[i]||0,n=d[i]||0;if(s>n)return!0;if(s<n)return!1}return!1}async function P({silent:S}={}){S||window.showToast&&window.showToast(ServerI18n.t("aboutToastChecking"),!0);try{let g=await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(!g.ok)throw new Error("HTTP "+g.status);let w=((await g.json()).tag_name||"").replace(/^v/i,"");$.latestVersion=w,$.lastCheckedAt=Date.now(),$.isLatest=!b(w,$.appVersion);try{localStorage.setItem(B,JSON.stringify({ts:$.lastCheckedAt,latest:w,isLatest:$.isLatest}))}catch{}_(),S||window.showToast&&window.showToast($.isLatest?ServerI18n.t("aboutToastLatest",{v:$.appVersion}):ServerI18n.t("aboutToastNewVersion",{tag:w}),!0)}catch(g){S||window.showToast&&window.showToast(ServerI18n.t("aboutToastCheckFailed",{msg:g.message||""}),!1)}}function E(){try{let S=localStorage.getItem(B);if(!S)return;let g=JSON.parse(S);$.latestVersion=g.latest,$.lastCheckedAt=Number(g.ts)||0,$.isLatest=!!g.isLatest}catch{}}async function A(){try{let S=await fetch("/admin/metrics",{credentials:"same-origin"});if(!S.ok)return;let g=await S.json();$.serverStartedAt=Number(g.server_started_at)||0,$.serverTime=Number(g.server_time)||Date.now()/1e3,_()}catch{}}function L(){let S=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",g=$.serverStartedAt?$.serverTime-$.serverStartedAt:0,m=(navigator.userAgent||"").slice(0,200),w=[`${f} v${$.appVersion}`,`Channel: ${S}`,`Uptime: ${D(g)}`,`User-Agent: ${m}`,`URL: ${location.origin}`].join(`
`);window.AdminUtils.copyText(w,ServerI18n.t("aboutToastCopied"))}function O(){let S=document.getElementById("settings-grid");if(!S||document.getElementById(c))return;S.insertAdjacentHTML("beforeend",N()),$.appVersion=window.DANMU_CONFIG&&(window.DANMU_CONFIG.appVersion||window.DANMU_CONFIG.app_version)||"\u2014",E(),_();let g=document.getElementById(c);g&&g.addEventListener("click",function(m){let w=m.target.closest("[data-about-action]");if(!w)return;let d=w.dataset.aboutAction;d==="copy"?L():d==="check-update"?P({silent:!1}):d==="setup-wizard"?window.AdminSetupWizard&&typeof window.AdminSetupWizard.open=="function"&&window.AdminSetupWizard.open():d==="onboarding"&&window.AdminOnboarding&&typeof window.AdminOnboarding.start=="function"&&(window.AdminOnboarding.reset(),window.AdminOnboarding.start())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",O),O(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:A}))})})()});var Xt=be(()=>{(function(){"use strict";let c="admin-setup-wizard-root",v="danmu.setupWizard.completed",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(r){return String(r).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},T=[{id:"server",labelKey:"setupWizardStepServer"},{id:"theme",labelKey:"setupWizardStepTheme"},{id:"moderation",labelKey:"setupWizardStepModeration"},{id:"done",labelKey:"setupWizardStepDone"}],M=[{name:"default",labelKey:"setupWizardThemeDefaultLabel",descriptionKey:"setupWizardThemeDefaultDesc",colors:["#7dd3fc","#e2e8f0","#fbbf24","#86efac"]},{name:"neon",labelKey:"setupWizardThemeNeonLabel",descriptionKey:"setupWizardThemeNeonDesc",colors:["#38bdf8","#fbbf24","#86efac","#f87171"]},{name:"retro",labelKey:"setupWizardThemeRetroLabel",descriptionKey:"setupWizardThemeRetroDesc",colors:["#f97316","#facc15","#fb7185","#60a5fa"]},{name:"cinema",labelKey:"setupWizardThemeCinemaLabel",descriptionKey:"setupWizardThemeCinemaDesc",colors:["#f5d08a","#fef3c7","#94a3b8","#e5e7eb"]}];function x(r){return r?r.label?r.label:r.labelKey?ServerI18n.t(r.labelKey):r.name||r.id||"\u2014":"\u2014"}function B(r){return r?r.descriptionKey?ServerI18n.t(r.descriptionKey):r.description||"":""}let $={open:!1,step:0,themes:M.slice(),activeTheme:M[0].name,selectedTheme:M[0].name,publicUrl:"",publicUrlWarning:"",moderationRules:[{id:"ratelimit",labelKey:"setupWizardModRateLimitLabel",descKey:"setupWizardModRateLimitDesc",route:"moderation/ratelimit"},{id:"words",labelKey:"setupWizardModSensitiveLabel",descKey:"setupWizardModSensitiveDesc",route:"moderation/blacklist"},{id:"bans",labelKey:"setupWizardModFingerprintLabel",descKey:"setupWizardModFingerprintDesc",route:"moderation/bans"}],readiness:null};function N(){$.publicUrl||($.publicUrl=window.location.origin+"/"),fetch("/admin/qr/public",{credentials:"same-origin"}).then(r=>r.ok?r.json():null).then(r=>{if(!r||!r.url)return;let e=r.url+"/",t="";r.source==="unavailable"&&(t=r.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:r.blocked_host}):ServerI18n.t("joinUrlLocalOnly")),!(e===$.publicUrl&&t===$.publicUrlWarning)&&($.publicUrl=e,$.publicUrlWarning=t,$.open&&E())}).catch(()=>{})}function D(){let r=(window.location.hash.match(/^#\/(\w[\w-]*)/)||[])[1]||"";r==="setup"&&!$.open?y():r!=="setup"&&$.open&&b({silent:!0})}let _;function y(){$.open||(_=document.activeElement),$.open=!0,$.step=0,N(),document.body.dataset.setupWizardOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",P()),d()),i(),L(),E(),document.querySelector(".admin-setup-close")?.focus({preventScroll:!0})}function b(r){let e=r&&r.silent;$.open=!1,document.body.dataset.setupWizardOpen="";let t=document.getElementById(c);if(t&&t.remove(),_?.isConnected&&_.focus({preventScroll:!0}),_=null,!e&&window.location.hash==="#/setup"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function P(){return`
      <div id="${c}" class="admin-setup-overlay" role="dialog" aria-modal="true" aria-labelledby="setup-wiz-title">
        <div class="admin-setup-modal">
          <header class="admin-setup-head">
            <div class="admin-setup-brand">
              <div class="admin-setup-brand-name">Danmu Fire</div>
              <!-- \u300CSETUP WIZARD \xB7 v5 YELLOW\u300D\u662F\u5167\u90E8\u7248\u672C\u4EE3\u865F\uFF0C\u5C0D\u7B2C\u4E00\u6B21
                   \u6253\u958B\u9019\u500B\u7522\u54C1\u7684\u4EBA\u6C92\u6709\u4EFB\u4F55\u610F\u7FA9\uFF08\u8A2D\u8A08\u7A3F 14\uFF09\u3002 -->
              <div class="admin-setup-brand-sub" id="setup-wiz-title">${ServerI18n.t("setupWizardTitle")}</div>
            </div>
            <button type="button" class="admin-setup-close" data-setup-action="close" aria-label="${f(ServerI18n.t("close"))}">${window.AdminUtils.closeIcon}</button>
          </header>

          <div class="admin-setup-stepbar" data-setup-stepbar>
            ${T.map(function(r,e){return`
                <div class="admin-setup-step" data-step-index="${e}">
                  <span class="bullet">${e+1}</span>
                  <span class="lbl">${f(ServerI18n.t(r.labelKey))}</span>
                </div>
                ${e<T.length-1?'<span class="admin-setup-step-sep"></span>':""}
              `}).join("")}
          </div>

          <div class="admin-setup-content" data-setup-content></div>

          <footer class="admin-setup-foot" data-setup-foot>
            <button type="button" class="admin-ui-action admin-setup-foot-action" data-setup-action="close">${ServerI18n.t("setupWizardSkip")}</button>
            <span class="admin-setup-foot-meta" data-setup-meta>${ServerI18n.t("setupWizardStepMeta",{current:1,total:T.length})}</span>
            <span class="admin-setup-foot-spacer"></span>
            <button type="button" class="admin-ui-action admin-setup-foot-action" data-setup-action="prev" disabled>${ServerI18n.t("setupWizardBack")}</button>
            <button type="button" class="admin-ui-action is-primary admin-setup-foot-action" data-setup-action="next">${ServerI18n.t("setupWizardNext")}</button>
          </footer>
        </div>
      </div>`}function E(){let r=document.getElementById(c);if(!r)return;r.querySelectorAll(".admin-setup-step").forEach(function(U,V){U.classList.toggle("is-done",V<$.step),U.classList.toggle("is-active",V===$.step),V===$.step?U.setAttribute("aria-current","step"):U.removeAttribute("aria-current")}),r.querySelectorAll(".admin-setup-step-sep").forEach(function(U,V){U.classList.toggle("is-done",V<$.step)});let e=r.querySelector("[data-setup-meta]");e&&(e.textContent=ServerI18n.t("setupWizardStepMeta",{current:$.step+1,total:T.length}));let t=r.querySelector('[data-setup-action="prev"]');t&&(t.disabled=$.step===0);let a=r.querySelector('[data-setup-action="next"]');if(a){let U=T[$.step].id;a.textContent=ServerI18n.t("setupWizardNext")}let p=r.querySelector("[data-setup-foot]");p&&(p.hidden=T[$.step].id==="done");let C=r.querySelector("[data-setup-content]");if(!C)return;let I=T[$.step].id,F=C.contains(document.activeElement)&&document.activeElement.matches("[data-setup-theme]");I==="server"?C.innerHTML=A():I==="moderation"?C.innerHTML=O():I==="theme"?C.innerHTML=m():C.innerHTML=w(),l(I),F&&C.querySelector("[data-setup-theme].is-selected")?.focus({preventScroll:!0}),I==="done"&&C.querySelector("[data-setup-complete-cta]")?.focus()}function A(){let r=$.readiness,e=r?Number(r.overlay_count)||0:null,t=e!==null&&e>0,p=[{ok:!$.publicUrlWarning,title:ServerI18n.t("setupWizardReadyServer"),value:$.publicUrlWarning||$.publicUrl},{ok:t,unknown:e===null,title:ServerI18n.t("setupWizardReadyDisplay"),value:t?ServerI18n.t("setupWizardReadyDisplayOk",{n:e}):ServerI18n.t("setupWizardReadyDisplayNone"),goto:"#/overlay"},{ok:!!($.activeTheme||$.selectedTheme),title:ServerI18n.t("setupWizardReadyTheme"),value:x($.themes.filter(function(C){return(C.name||C.id)===($.selectedTheme||$.activeTheme)})[0]||$.themes[0])},{ok:!1,title:ServerI18n.t("setupWizardReadyViewerTest"),value:ServerI18n.t("setupWizardReadyViewerTestDesc"),goto:"#/viewer"}].map(function(C){let I=C.unknown?"is-unknown":C.ok?"is-done":"is-pending",F=C.unknown?"?":C.ok?"\u2713":"!",U='<span class="admin-setup-ready-title">'+f(C.title)+'</span><span class="admin-setup-ready-value">'+f(C.value||"")+"</span>",V=C.goto?'<a class="admin-setup-ready-go" href="'+C.goto+'" data-setup-goto="'+C.goto+'">'+f(ServerI18n.t("setupWizardModGo"))+'<span aria-hidden="true">\u203A</span></a>':"";return'<div class="admin-setup-ready-row '+I+'"><span class="admin-setup-ready-mark" aria-hidden="true">'+F+"</span>"+U+V+"</div>"}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${f(ServerI18n.t("setupWizardStepServer"))}</h2>
        <p class="admin-setup-step-desc">${f(ServerI18n.t("setupWizardServerDesc"))}</p>
        <div class="admin-setup-ready-list">${p}</div>
      </div>`}async function L(){try{let r=await fetch("/overlay_status",{credentials:"same-origin"});if(!r.ok)throw new Error("HTTP "+r.status);let e=await r.json();$.readiness={overlay_count:Number(e.overlay_count)||0,mode:e.mode||""}}catch{$.readiness=null}$.open&&T[$.step].id==="server"&&E()}function O(){let r=$.moderationRules.map(function(e){return`
        <a class="admin-setup-mod-row" href="#/${e.route}" data-setup-goto="#/${e.route}">
          <span class="admin-setup-mod-body">
            <span class="admin-setup-mod-title">${f(ServerI18n.t(e.labelKey))}</span>
            <span class="admin-setup-mod-desc">${f(ServerI18n.t(e.descKey))}</span>
          </span>
          <span class="admin-setup-mod-go">${f(ServerI18n.t("setupWizardModGo"))}<span aria-hidden="true">\u203A</span></span>
        </a>`}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${f(ServerI18n.t("setupWizardStepModeration"))}</h2>
        <p class="admin-setup-step-desc">${f(ServerI18n.t("setupWizardModerationDesc"))}</p>
        <div class="admin-setup-mod-list">${r}</div>
      </div>`}let S=["default","neon","retro","cinema"];function g(){let r={};return($.themes||[]).forEach(function(e){r[e.name||e.id]=e}),S.map(function(e){let t=M.filter(function(p){return p.name===e})[0],a=r[e];return t?{name:e,label:a&&a.label,labelKey:t.labelKey,descriptionKey:t.descriptionKey,colors:t.colors}:a}).filter(Boolean)}function m(){let r=g();return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardThemeStepTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardThemeDesc")}</p>
        <div class="admin-setup-theme-grid">
          ${r.map(function(e){let t=e.name||e.id||"",a=($.selectedTheme||$.activeTheme)===t,p=(e.colors||[]).slice(0,4);return`
              <button type="button" class="admin-setup-theme-card${a?" is-selected":""}" aria-pressed="${a}" data-setup-theme="${f(t)}">
                ${a?'<span class="admin-setup-theme-check">\u2713</span>':""}
                <div class="admin-setup-theme-swatch">
                  ${p.map(function(C,I){let F=["+1",ServerI18n.t("setupWizardThemeSwatchLaugh"),"\u{1F525}","\u2728"];return`<span class="admin-setup-theme-swatch-token" style="color:${f(C)};font-size:${10+I*2}px;text-shadow:0 0 6px ${f(C)}66;">${F[I]||"\xB7"}</span>`}).join("")}
                </div>
                <div class="admin-setup-theme-name">${f(x(e))}</div>
                <div class="admin-setup-theme-sub">${f(B(e))}</div>
              </button>`}).join("")}
        </div>
      </div>`}function w(){let r=(function(){for(let e=0;e<$.themes.length;e+=1){let t=$.themes[e];if((t.name||t.id)===($.selectedTheme||$.activeTheme))return x(t)}return $.selectedTheme||$.activeTheme||"\u2014"})();return`
      <div class="admin-setup-step-pad admin-setup-done">
        <div class="admin-setup-done-icon">\u2713</div>
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardDoneTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardDoneDesc")}</p>
        <div class="admin-setup-done-summary">
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepServer")}</span><span class="v">${f($.publicUrlWarning||$.publicUrl)}</span></div>
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepTheme")}</span><span class="v">${f(r)}</span></div>
        </div>
        <div class="admin-setup-done-next">
          <a class="admin-setup-done-link" href="#/moderation" data-setup-goto="#/moderation">${f(ServerI18n.t("setupWizardStepModeration"))}<span aria-hidden="true">\u203A</span></a>
          <a class="admin-setup-done-link" href="#/overlay" data-setup-goto="#/overlay">${f(ServerI18n.t("adminRouteTitle_overlay"))}<span aria-hidden="true">\u203A</span></a>
        </div>
        <button type="button" class="admin-setup-done-cta" data-setup-complete-cta>${ServerI18n.t("setupWizardEnterConsole")}</button>
      </div>`}function d(){let r=document.getElementById(c);r&&(r.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),b();return}if(e.key!=="Tab")return;let t=[...r.querySelectorAll("button:enabled, a[href], input:enabled, select:enabled")].filter(C=>C.getClientRects().length&&C.tabIndex>=0),a=t[0],p=t[t.length-1];(e.shiftKey&&e.target===a||!e.shiftKey&&e.target===p)&&(e.preventDefault(),(e.shiftKey?p:a).focus())}),r.addEventListener("click",function(e){if(e.target===r){b();return}let t=e.target.closest("[data-setup-action]");if(t){if(t.dataset.setupAction==="close"){b();return}if(t.dataset.setupAction==="prev"&&$.step>0){$.step-=1,E();return}t.dataset.setupAction==="next"&&n()}}))}function l(r){let e=document.getElementById(c);if(e){if(r==="moderation"||r==="done"||r==="server"){if(e.querySelectorAll("[data-setup-goto]").forEach(function(t){t.addEventListener("click",function(){b();let a=t.dataset.setupGoto;a&&(window.location.hash=a)})}),r==="done"){let t=e.querySelector("[data-setup-complete-cta]");t&&t.addEventListener("click",o)}return}if(r==="theme"){e.querySelectorAll("[data-setup-theme]").forEach(function(t){t.addEventListener("click",function(){$.selectedTheme=t.dataset.setupTheme||$.selectedTheme,E()})});return}}}async function i(){try{let r=await fetch("/admin/themes",{credentials:"same-origin"});if(!r.ok)return;let e=await r.json(),t=Array.isArray(e.themes)?e.themes:[];if(!t.length)return;$.themes=t.map(function(a){return{name:a.name||a.id||"",label:a.label||a.display_name||a.name||"",description:a.description||"",colors:a.preview_colors||a.colors||a.palette||M[0].colors}}),$.activeTheme=e.active||$.themes[0]&&$.themes[0].name||$.activeTheme,$.selectedTheme||($.selectedTheme=$.activeTheme),$.open&&T[$.step].id==="theme"&&E()}catch{}}async function s(){if(!$.selectedTheme||$.selectedTheme===$.activeTheme)return!0;try{let r=await window.csrfFetch("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:$.selectedTheme})});if(!r.ok)throw new Error("HTTP "+r.status);return $.activeTheme=$.selectedTheme,window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplied"),!0),!0}catch{return window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplyFailed"),!1),!1}}async function n(){if(!(T[$.step].id==="theme"&&!await s())){if($.step<T.length-1){$.step+=1,E();return}o()}}function o(){try{localStorage.setItem(v,"1")}catch{}window.showToast&&window.showToast(ServerI18n.t("setupWizardToastComplete"),!0),b()}window.AdminSetupWizard={open:function(){try{history.replaceState(null,"","#/setup")}catch{}y()},close:function(){b()},isCompleted:function(){try{return!!localStorage.getItem(v)}catch{return!1}},__setCapabilityForTest:function(){}};function u(){window.addEventListener("hashchange",D),D()}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&u()})})()});var Zt=be(()=>{(function(){"use strict";let c="sec-poll-deepdive-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(E){return String(E).replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})},f=null;function T(){return`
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
      </div>`}function M(E){if(E.innerHTML="",!window.AdminEmpty){E.innerHTML='<div class="admin-pdd-loading">'+ServerI18n.t("pollDeepdiveEmptyTitle")+"</div>";return}let A=window.AdminEmpty.renderCustom({icon:"\u25CC",title:ServerI18n.t("pollDeepdiveEmptyTitle"),desc:ServerI18n.t("pollDeepdiveEmptyDesc"),actionLabel:ServerI18n.t("pollDeepdiveEmptyActionLabel"),action:()=>{location.hash="#/polls"}});A.classList.add("lg:col-span-2"),A.dataset.emptyKind="poll-deepdive",E.appendChild(A)}let x=["var(--color-ink-success)","var(--color-ink-accent)","var(--color-ink-warning)","var(--color-danger)"];function B(E){return E?new Date(E*1e3).toLocaleTimeString(window.ServerI18n&&ServerI18n.dateLocale&&ServerI18n.dateLocale()||void 0,{hour:"2-digit",minute:"2-digit"}):""}function $(E){if(!E||E.length<2)return"";let A=Math.max.apply(null,E.map(function(m){return m.n}).concat([1])),L=100,O=32,S=L/(E.length-1),g=E.map(function(m,w){let d=(w*S).toFixed(2),l=(O-m.n/A*(O-2)-1).toFixed(2);return d+","+l});return'<svg class="admin-pdd-timeline-svg" viewBox="0 0 '+L+" "+O+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+g.join(" ")+'" /></svg>'}function N(E){let A=E.state||(E.active?"active":"ended"),L=E.question||"\u2014",O=Array.isArray(E.options)?E.options:[],S=function(r){return Number(r.votes!=null?r.votes:r.count)||0},g=O.reduce(function(r,e){return r+S(e)},0),m=A==="active"?ServerI18n.t("pollDeepdiveStateActive"):ServerI18n.t("pollDeepdiveStateEnded",{time:B(E.ended_at)}),w=(function(){let r=Number(E.started_at)||0;if(!r)return"\u2014";let e=A==="active"?Date.now()/1e3:Number(E.ended_at)||r,t=Math.max(0,Math.floor(e-r));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")})(),d=Number(window._lastOverlayCount)||0,l=d>0?Math.round(g/d*100)+"%":"\u2014",i=d>0?ServerI18n.t("pollDeepdiveParticipationSub",{total:g,audience:d}):ServerI18n.t("pollDeepdiveParticipationUnknown"),s=(function(){let r=Array.isArray(E.questions)?E.questions:[],e=0;for(let t of r)e+=Number(t.duplicate_attempts)||0;return r.length||(e=Number(E.duplicate_attempts)||0),e})(),n=O.map(function(r,e){let t=S(r),a=g>0?t/g*100:0,p=x[e%x.length];return`
        <div class="admin-pdd-row">
          <div class="admin-pdd-row-head">
            <span class="lbl">${v(r.label||r.text||r.key||ServerI18n.t("pollDeepdiveOptionFallbackLabel",{n:e+1}))}</span>
            <span class="votes">${t} \xB7 ${a.toFixed(0)}%</span>
          </div>
          <div class="admin-pdd-row-bar">
            <div class="admin-pdd-row-fill" style="width:${a.toFixed(2)}%;background:${p}"></div>
          </div>
        </div>`}).join(""),o=Array.isArray(E.vote_timeline)?E.vote_timeline:[],u=o.length>=2?$(o):'<div class="admin-pdd-timeline-empty">'+ServerI18n.t("pollDeepdiveTimelineTooShort")+"</div>";return`
      <div class="admin-pdd-main">
        <article class="admin-pdd-card admin-pdd-header">
          <a class="admin-pdd-back" href="#/polls">\u2039 ${ServerI18n.t("adminNavPolls")}</a>
          <div class="admin-pdd-question">${v(L)}</div>
          <div class="admin-pdd-state">${v(m)}</div>
          <div class="admin-pdd-headactions">
            <button type="button" class="admin-ui-action" data-pdd-action="export-csv">${ServerI18n.t("pollDeepdiveExportCsvBtn")}</button>
            <button type="button" class="admin-ui-action is-primary" data-pdd-action="push">${ServerI18n.t("pollDeepdivePushBtn")}</button>
          </div>
        </article>

        <div class="admin-pdd-kpis">
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiTotalVotes")}</div><div class="v">${g}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiParticipation")}</div><div class="v">${l}</div><div class="sub">${v(i)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuration")}</div><div class="v">${v(w)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuplicates")}</div><div class="v">${s}</div><div class="sub">${ServerI18n.t("pollDeepdiveKpiDuplicatesSub")}</div></div>
        </div>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecDistribution")}</div>
          <div class="admin-pdd-rows">
            ${O.length?n:'<div class="admin-pdd-empty-rows">'+ServerI18n.t("pollDeepdiveNoOptions")+"</div>"}
          </div>
        </article>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecTimeline")}</div>
          <div class="admin-pdd-timeline">${u}</div>
        </article>
      </div>`}function D(){let E=document.querySelector("[data-pdd-grid]");if(E){if(!f||!f.poll_id){M(E);return}E.innerHTML=N(f)}}async function _(){try{let E=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!E.ok)return;f=await E.json(),D()}catch{}}function y(){if(!f||!Array.isArray(f.options)){window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastNoData"),!1);return}let E=[["option_label","votes","percentage"]],A=f.options.reduce(function(m,w){return m+(Number(w.votes!=null?w.votes:w.count)||0)},0);f.options.forEach(function(m,w){let d=Number(m.votes!=null?m.votes:m.count)||0,l=A>0?(d/A*100).toFixed(2):"0.00";E.push([m.label||"option_"+(w+1),d,l])});let L=E.map(function(m){return m.map(window.AdminUtils.csvCell).join(",")}).join(`
`),O=new Blob([L],{type:"text/csv;charset=utf-8"}),S=URL.createObjectURL(O),g=document.createElement("a");g.href=S,g.download="poll-"+(f.poll_id||"current")+".csv",document.body.appendChild(g),g.click(),document.body.removeChild(g),setTimeout(function(){URL.revokeObjectURL(S)},1e3),window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastCsvExported"),!0)}async function b(){try{let E=await window.csrfFetch("/admin/poll/broadcast",{method:"POST"});if(!E.ok)throw new Error("HTTP "+E.status);window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushDone"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushFailed"),!1)}}function P(){let E=document.getElementById("settings-grid");if(!E||document.getElementById(c))return;E.insertAdjacentHTML("beforeend",T());let A=document.getElementById(c);A&&A.addEventListener("click",function(L){let O=L.target.closest("[data-pdd-action]");O&&(O.dataset.pddAction==="export-csv"?y():O.dataset.pddAction==="push"&&b())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",P),P(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:5e3,tick:_}))})})()});var en=be(()=>{(function(){"use strict";let c="admin-message-drawer-root",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},T={open:!1,entry:null,fingerprintRecord:null,sameFpEntries:[]},M=null;function x(i){let s=i.detail&&i.detail.entry;s&&(T.open||(M=document.activeElement),T.entry=s,B(),s.data&&s.data.fingerprint&&_(s.data.fingerprint),y(s))}function B(){T.open=!0,document.body.dataset.messageDrawerOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",b()),P()),E();let i=document.querySelector("#"+c+" .admin-msgd-v4__close")||document.querySelector("#"+c+" button");if(i)try{i.focus({preventScroll:!0})}catch{}}function $(){T.open=!1,document.body.dataset.messageDrawerOpen="";let i=document.getElementById(c);if(i&&i.remove(),M&&typeof M.focus=="function"&&document.contains(M))try{M.focus({preventScroll:!0})}catch{}M=null}function N(i){if(!T.open)return;if(i.key==="Escape"){$();return}let s=document.activeElement,n=s?(s.tagName||"").toLowerCase():"";if(!(s&&(s.isContentEditable||n==="input"||n==="textarea"||n==="select"))){if(i.key==="ArrowLeft"||i.key==="k"){D(-1),i.preventDefault();return}if(i.key==="ArrowRight"||i.key==="j"){D(1),i.preventDefault();return}}}function D(i){if(!T.entry)return;let s=[];if(window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(s=window.AdminLiveFeed.getEntries()),!s.length)return;let n=s.findIndex(function(r){return r.id===T.entry.id});if(n<0)return;let o=n+-i;if(o<0||o>=s.length){window.showToast&&window.showToast(i<0?ServerI18n.t("msgDrawerNavAtNewest"):ServerI18n.t("msgDrawerNavAtOldest"),!1);return}let u=s[o];T.entry=u,T.fingerprintRecord=null,y(u),E(),u.data&&u.data.fingerprint&&_(u.data.fingerprint)}async function _(i){try{let s=await fetch("/admin/fingerprints?limit=500",{credentials:"same-origin"});if(!s.ok)return;let n=await s.json(),u=(Array.isArray(n.records)?n.records:[]).find(function(r){return r.fingerprint===i});T.fingerprintRecord=u||null,E()}catch{}}function y(i){let s=i.data&&i.data.fingerprint;if(!s){T.sameFpEntries=[];return}let n=[];window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(n=window.AdminLiveFeed.getEntries()),T.sameFpEntries=n.filter(function(o){return(o.data&&o.data.fingerprint||o.fingerprint||"")===s}).slice(0,8)}function b(){return`
      <div id="${c}" class="admin-msgd-overlay" role="dialog" aria-modal="true" aria-labelledby="msgd-title">
        <div class="admin-msgd-backdrop" data-msgd-action="close"></div>
        <aside class="admin-msgd-drawer" data-msgd-body></aside>
      </div>`}function P(){let i=document.getElementById(c);i&&i.addEventListener("click",function(s){let n=s.target.closest("[data-msgd-action]");if(!n)return;s.stopPropagation();let o=n.dataset.msgdAction;o==="close"?$():o==="ban-fp"?g():o==="ban-fp-quick"?S():o==="recall-msg"?w():o==="blacklist-kw"?d():o==="reply"?l():o==="prev"?D(-1):o==="next"&&D(1)})}function E(){let i=document.getElementById(c);if(!i)return;let s=i.querySelector("[data-msgd-body]");s&&(s.innerHTML=A())}function A(){let i=T.entry;if(!i)return`<div class="admin-msgd-empty">${ServerI18n.t("msgDrawerEmptyState")}</div>`;let s=i.data||{},n=s.fingerprint||"\u2014",o=n==="\u2014"?"\u2014":n.slice(0,8),u=n==="\u2014"?"\u2014":n.slice(0,12),r=i.ts?L(i.ts):"\u2014",e=s.nickname||ServerI18n.t("msgDrawerAnonymous"),t=T.fingerprintRecord||{},a=Number(t.message_count)||0,p=Number(t.violation_count)||0,C=T.sameFpEntries||[],I=C.length?Math.round(C.reduce((U,V)=>U+((V.data||V).text||"").length,0)/C.length):(s.text||"").length,F=0;for(let U=0;U<n.length;U++)F=F*31+n.charCodeAt(U)&65535;return F=F%360,`
      <header class="admin-msgd-v4__topbar">
        <span class="admin-msgd-v4__spacer"></span>
        <button type="button" class="admin-msgd-v4__close" data-msgd-action="close" title="${ServerI18n.t("msgDrawerCloseTitle")}">${window.AdminUtils.closeIcon}</button>
      </header>

      <div class="admin-msgd-v4__header">
        <span class="admin-msgd-v4__avatar" style="background: oklch(0.65 0.18 ${F})">${f((e||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-msgd-v4__id">
          <div class="admin-msgd-v4__nick">@${f(e)}</div>
          <div class="admin-msgd-v4__fp">fp:${f(u)}</div>
        </div>
        <span class="admin-msgd-v4__ts">${f(r)}</span>
      </div>

      <div class="admin-msgd-v4__body">${f(s.text||"")}</div>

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
          <div><div class="k">${ServerI18n.t("msgDrawerStatTotalMessages")}</div><div class="v">${a||C.length}</div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatAvgLength")}</div><div class="v dim">${I}<span class="u">${ServerI18n.t("msgDrawerCharUnit")}</span></div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatSensitiveHits")}</div><div class="v ${p>0?"warn":"good"}">${p}</div></div>
        </div>
        <div class="admin-msgd-v4__sender-meta">
          IP \xB7 ${f(s.ip||"\u2014")}<br/>
          UA \xB7 ${f(s.user_agent||s.ua||"\u2014")}
        </div>
      </section>

      <section class="admin-msgd-v4__section">
        <!-- D-4 i18n: same deferred EN\xB7\u4E2D\u6587 bilingual monolabel pattern as
             SENDER PROFILE above \u2014 left untouched. -->
        <div class="admin-msgd-v4__seclabel">${ServerI18n.t("msgDrawerSecModeration")}</div>
        <div class="admin-msgd-v4__mod-buttons">
          <button type="button" class="admin-msgd-v4__modbtn is-ban" data-msgd-action="ban-fp" ${n==="\u2014"?"disabled":""}>${f(ServerI18n.t("msgdBanFpBtn"))}</button>
          <!-- 2026-10-29\uFF1A\u539F\u672C\u9019\u88E1\u662F\u300C\u975C\u97F3\u6307\u7D0B\u300D\uFF0B\u300C\u25D1 Mask\u300D\u5169\u9846\u3002
               \u975C\u97F3\u8207\u5C01\u7981\u6253\u7684\u662F\u540C\u4E00\u652F API\uFF08\u540C\u4E00\u500B\u6C38\u4E45\u6548\u679C\uFF09\uFF0C\u800C Mask \u5176\u5BE6\u662F
               \u628A\u6574\u53E5\u6587\u672C\u52A0\u9032\u9ED1\u540D\u55AE\u2014\u2014\u5169\u9846\u90FD\u5728\u627F\u8AFE\u4E00\u500B\u4E0D\u5B58\u5728\u7684\u9078\u9805\u3002
               \u63DB\u6210\u771F\u7684\u505A\u5F97\u5230\u7684\u4E8B\uFF1A\u628A\u9019\u4E00\u5247\u5F9E\u5927\u87A2\u5E55\u64A4\u4E0B\u3002 -->
          <button type="button" class="admin-msgd-v4__modbtn is-mask" data-msgd-action="recall-msg" ${s.message_id?"":"disabled"}>${f(ServerI18n.t("lfRecallBtn"))}</button>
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
        <button type="button" data-msgd-action="prev">\u2190 ${ServerI18n.t("uiPrev")}</button>
        <button type="button" data-msgd-action="next">${ServerI18n.t("uiNext")} \u2192</button>
      </footer>
    `}function L(i){try{let s=new Date(i),n=String(s.getHours()).padStart(2,"0"),o=String(s.getMinutes()).padStart(2,"0"),u=String(s.getSeconds()).padStart(2,"0");return n+":"+o+":"+u}catch{return"\u2014"}}function O(i){let s;if(typeof i=="number")s=i*1e3;else if(typeof i=="string")s=new Date(i).getTime();else return"\u2014";if(!s)return"\u2014";let n=(Date.now()-s)/1e3;return n<60?ServerI18n.t("msgDrawerSecAgo",{n:Math.floor(n)}):n<3600?ServerI18n.t("msgDrawerMinAgo",{n:Math.floor(n/60)}):n<86400?ServerI18n.t("msgDrawerHourAgo",{n:Math.floor(n/3600)}):ServerI18n.t("msgDrawerDayAgo",{n:Math.floor(n/86400)})}async function S(i,s,n){let o=T.entry&&T.entry.data&&T.entry.data.fingerprint;if(!o)return;let u=parseInt(s||0,10)||0,r=await window.AdminModeration.applyFingerprintBan(o,{seconds:u,reason:i});if(!r.ok){window.showToast&&window.showToast(ServerI18n.t("msgDrawerBanFailed",{msg:r.error||""}),!1);return}let e=n||(u>0?ServerI18n.t("msgDrawerSecondsLabel",{n:u}):ServerI18n.t("msgDrawerPermanent"));window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:o.slice(0,8),label:e}),!0),$()}async function g(){let i=T.entry&&T.entry.data||{},s=i.fingerprint||"\u2014";if(s==="\u2014")return;let n=await window.AdminModeration.chooseFingerprintBan({fp:s,nick:i.nickname||ServerI18n.t("msgDrawerAnonymous"),meta:"IP \xB7 "+(i.ip||"\u2014")+" \xB7 "+(i.user_agent||i.ua||"\u2014")});if(n)return S(n.reason,n.seconds,n.label)}function m(){}async function w(){let i=T.entry,s=i&&i.data&&i.data.message_id;if(!s)return;if(!(await window.AdminModeration.recall(s)).ok){window.showToast&&window.showToast(ServerI18n.t("lfRecallFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("lfRecallDone"),!0),$()}async function d(){let i=T.entry&&T.entry.data&&T.entry.data.text;if(!i)return;await window.AdminModeration.blockKeyword(i)&&$()}async function l(){let i=document.querySelector("[data-msgd-reply]"),s=i?i.value.trim():"";if(s)try{let n=await window.csrfFetch("/admin/broadcast/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:s})});if(!n.ok)throw new Error("HTTP "+n.status);window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplySent"),!0),i&&(i.value="")}catch(n){window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplyFailed",{msg:n.message||""}),!1)}}window.AdminMessageDrawer={open:function(i){document.dispatchEvent(new CustomEvent("admin:message-detail-open",{detail:{entry:i}}))},close:$},document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(document.addEventListener("admin:message-detail-open",x),document.addEventListener("keydown",N))})})()});var tn=be(()=>{(function(){"use strict";let c="danmu.notifications.read",v="danmu.notifications.archived",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(r){return String(r).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},T={items:[],refreshTimer:0};function M(r){try{let e=localStorage.getItem(r);if(!e)return new Set;let t=JSON.parse(e);return new Set(Array.isArray(t)?t:[])}catch{return new Set}}function x(r,e){try{localStorage.setItem(r,JSON.stringify(Array.from(e)))}catch{}}function B(r){let e=M(c);e.add(r),x(c,e)}async function $(){let r=[N().catch(function(){return[]}),y().catch(function(){return[]}),b().catch(function(){return[]}),P().catch(function(){return[]})],t=(await Promise.all(r)).flat();t.sort(function(a,p){return(p.ts||0)-(a.ts||0)}),T.items=t,S(),w()&&g()}async function N(){let r=await fetch("/admin/integrations/fire-token/audit",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json();return(Array.isArray(e.events)?e.events:[]).map(function(a,p){let C=(Number(a.ts)||0)*1e3,I="tok-"+(a.ts||p)+"-"+(a.kind||"x"),F=a.kind||"?",U="info",V=ServerI18n.t("notifTitleFireTokenEvent");if(F==="rotated")U="info",V=ServerI18n.t("notifTitleFireTokenRotated");else if(F==="revoked")U="warn",V=ServerI18n.t("notifTitleFireTokenRevoked");else if(F==="toggled"){let oe=a.meta&&a.meta.enabled;U=oe?"good":"warn",V=ServerI18n.t("notifTitleFireTokenToggled",{state:oe?ServerI18n.t("notifStateEnabled"):ServerI18n.t("notifStateDisabled")})}return{id:I,sev:U,src:"Fire Token",ts:C,title:V,desc:ServerI18n.t("notifDescEventType",{kind:F})+(a.meta?" \xB7 "+JSON.stringify(a.meta):""),raw:a}})}function D(r){let e=typeof r=="string"?r:JSON.stringify(r||""),t=5381;for(let a=0;a<e.length;a++)t=(t<<5)+t+e.charCodeAt(a)>>>0;return t.toString(36)}function _(r,e,t){return r+(e.id?String(e.id):t)}async function y(){let r=await fetch("/admin/filters/events",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json();return(Array.isArray(e.events)?e.events:[]).map(function(a,p){let C=(Number(a.ts)||0)*1e3,I="flt-"+(a.ts||0)+"-"+(a.seq!=null?"s"+a.seq:(a.action||"x")+"-"+D([a.rule_id,a.text_excerpt])),F=a.action||"match";return{id:I,sev:F==="drop"?"warn":"info",src:"Moderation",ts:C,title:ServerI18n.t("notifTitleFilterHit",{action:F}),desc:ServerI18n.t("notifDescFilterHit",{rule:a.rule_id||"?",text:(a.text_excerpt||"").slice(0,60)}),raw:a}})}async function b(){let r=await fetch("/admin/audit?source=webhooks&limit=100",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json();return(Array.isArray(e.events)?e.events:[]).map(function(a,p){let C=(Number(a.ts)||0)*1e3,I=String(a.kind||"?");return{id:_("wh-",a,(a.ts||0)+"-"+I+"-"+D([a.actor,a.meta])),sev:I==="unregister"?"warn":"info",src:"Webhooks",ts:C,title:ServerI18n.t("notifTitleWebhookEvent",{kind:I}),desc:ServerI18n.t("notifDescWebhookEvent",{actor:a.actor||"system"})+(a.meta?" \xB7 "+JSON.stringify(a.meta):""),raw:a}})}async function P(){let r=await fetch("/admin/audit?limit=120",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json(),t=Array.isArray(e.events)?e.events:[],a=new Set(["auth","broadcast","system","session","sessions"]);return t.filter(function(p){return a.has(String(p.source||""))?!(String(p.source)==="auth"&&(p.kind==="login"||p.kind==="logout")):!1}).map(function(p){let C=(Number(p.ts)||0)*1e3,I=String(p.kind||"?"),F=_("sys-",p,(p.ts||0)+"-"+(p.source||"x")+"-"+I+"-"+D([p.actor,p.meta])),U=I==="login_failed"?"warn":"info",V=p.source==="broadcast"&&I==="mode_changed"?p.meta?.to:null;return{id:F,sev:U,src:"System",ts:C,title:V==="live"?ServerI18n.t("uiDisplayEnabled"):V==="standby"?ServerI18n.t("uiDisplayOff"):ServerI18n.t("notifTitleSystemEvent",{kind:I}),desc:ServerI18n.t("notifDescSystemEvent",{source:p.source||"?",actor:p.actor||"system"}),raw:p}})}let E="admin-notif-panel",A={Moderation:{key:"adminNavModeration",hash:"#/moderation"},Webhooks:{key:"adminNavIntegrations",hash:"#/system/webhooks"},"Fire Token":{key:"adminNavIntegrations",hash:"#/system/integrations"},System:{key:"adminNavSystem",hash:"#/events"}};function L(r){let e=A[r];return e?ServerI18n.t(e.key):r}function O(){let r=M(c),e=M(v);return T.items.filter(t=>!r.has(t.id)&&!e.has(t.id))}function S(){let r=document.querySelector("[data-notif-badge]");if(!r)return;let e=O().length;r.textContent=e>99?"99+":String(e),r.hidden=e===0}function g(){let r=document.getElementById(E);if(!r)return;let e=r.contains(document.activeElement)?document.activeElement:null,t=O().slice(0,20),a=t.length?t.map(p=>{let C=A[p.src];return'<li class="admin-notif__item" data-sev="'+f(p.sev)+'"><div class="admin-notif__text">'+f(p.title)+'</div><div class="admin-notif__meta">'+f(L(p.src))+" \xB7 "+f(m(p.ts))+"</div>"+(C?'<button type="button" class="admin-notif__action" data-notif-go="'+f(C.hash)+'" data-notif-id="'+f(p.id)+'">'+f(ServerI18n.t("notifViewBtn"))+"</button>":"")+"</li>"}).join(""):'<li class="admin-notif__empty">'+f(ServerI18n.t("notifEmpty"))+"</li>";r.innerHTML='<div class="admin-notif__head"><span class="admin-notif__title">'+f(ServerI18n.t("adminRouteTitle_notifications"))+'</span><button type="button" class="admin-notif__readall" data-notif-readall>'+f(ServerI18n.t("notifMarkAllRead"))+'</button></div><ul class="admin-notif__list">'+a+"</ul>",e&&(Array.from(r.querySelectorAll("[data-notif-id]")).find(C=>C.dataset.notifId===e.dataset.notifId)||r.querySelector("[data-notif-readall]")).focus({preventScroll:!0})}function m(r){if(!r)return"\u2014";let e=(Date.now()-r)/1e3;return e<60?ServerI18n.t("notifTimeSecAgo",{n:Math.floor(e)}):e<3600?ServerI18n.t("notifTimeMinAgo",{n:Math.floor(e/60)}):e<86400?ServerI18n.t("notifTimeHourAgo",{n:Math.floor(e/3600)}):ServerI18n.t("notifTimeDayAgo",{n:Math.floor(e/86400)})}function w(){let r=document.getElementById(E);return!!r&&!r.hidden}function d(){let r=document.getElementById(E);r&&(g(),r.hidden=!1,document.getElementById("admin-notif-bell")?.setAttribute("aria-expanded","true"),r.querySelector("[data-notif-readall]").focus({preventScroll:!0}),T.refreshTimer||(T.refreshTimer=setInterval($,3e4)))}function l(){(location.hash||"").replace(/^#\/?/,"").split("/")[0]==="notifications"&&d()}function i(){let r=document.getElementById(E),e=document.getElementById("admin-notif-bell");e?.setAttribute("aria-expanded","false"),r?.contains(document.activeElement)&&e?.focus({preventScroll:!0}),r&&(r.hidden=!0),T.refreshTimer&&(clearInterval(T.refreshTimer),T.refreshTimer=0)}function s(){w()?i():d()}function n(){let r=document.querySelector(".admin-dash-topbar-actions");if(!r||document.getElementById("admin-notif-bell"))return;let e=document.createElement("button");if(e.id="admin-notif-bell",e.type="button",e.className="admin-dash-search is-icon-only admin-notif-bell",e.setAttribute("aria-haspopup","dialog"),e.setAttribute("aria-controls",E),e.setAttribute("aria-expanded",String(w())),e.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),e.title=ServerI18n.t("adminRouteTitle_notifications"),e.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10a6.5 6.5 0 0 1 13 0c0 4 2 5 2 7h-17c0-2 2-3 2-7ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1.5"/></svg><span class="admin-notif-bell__badge" data-notif-badge hidden>0</span>',r.insertBefore(e,r.firstChild),!document.getElementById(E)){let t=document.createElement("div");t.id=E,t.className="admin-notif",t.setAttribute("role","dialog"),t.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),t.hidden=!0,document.body.appendChild(t)}S(),l()}function o(){document.addEventListener("click",r=>{if(r.target.closest("#admin-notif-bell")){r.preventDefault(),s();return}let e=r.target.closest("[data-notif-go]");if(e){B(e.dataset.notifId),i(),location.hash=e.dataset.notifGo,S();return}if(r.target.closest("[data-notif-readall]")){O().forEach(t=>B(t.id)),g(),S();return}w()&&!r.target.closest("#"+E)&&i()}),document.addEventListener("keydown",r=>{r.key==="Escape"&&w()&&i()}),window.addEventListener("hashchange",l),l()}function u(){n(),$()}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(n).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),o(),u()})})()});var nn=be(()=>{(function(){"use strict";let c="sec-audit-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(d){return String(d).replace(/[&<>"']/g,function(l){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[l]})},f={auth:{label:"Auth"},fire_token:{label:"Fire Token"},broadcast:{label:"Desktop"},moderation:{label:"Moderation"},session:{label:"Session"}},T={events:[],filterActor:"all",filterSeverity:"all"};function M(){return`
      <div id="${c}" style="display:none" class="admin-audit-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("auditPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("auditPageNote")}</p>
        </div>

        <div class="admin-ui-toolbar admin-audit-toolbar-v5">
          <div class="admin-ui-chip-group admin-audit-chip-group" data-audit-actor-group>
            <button type="button" class="admin-ui-chip admin-audit-filter-chip is-active" data-audit-actor-filter="all">${ServerI18n.t("auditFilterAll")}</button>
            <button type="button" class="admin-ui-chip admin-audit-filter-chip" data-audit-actor-filter="admin">admin</button>
            <button type="button" class="admin-ui-chip admin-audit-filter-chip" data-audit-actor-filter="system">system</button>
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
      </div>`}function x(d){if(!d)return"\u2014";try{let l=new Date(Number(d)*1e3),i=String(l.getHours()).padStart(2,"0"),s=String(l.getMinutes()).padStart(2,"0"),n=String(l.getSeconds()).padStart(2,"0");return`${i}:${s}:${n}`}catch{return"\u2014"}}function B(d){let l=String(d.action||d.kind||"").toLowerCase();return/(block|ban|revoke|delete|kick|reject|drop)/.test(l)?"danger":/(fail|error|timeout|warn|rate|deny|denied|limit)/.test(l)?"warn":"info"}function $(d){return d==="danger"?"var(--hud-crimson, #f87171)":d==="warn"?"var(--hud-amber, #fbbf24)":"var(--color-text-muted, #94a3b8)"}function N(d){return T.filterActor==="all"||String(d.actor||"").toLowerCase()===T.filterActor}function D(d){return T.filterSeverity==="all"||B(d)===T.filterSeverity}function _(){return T.events.filter(function(d){return N(d)&&D(d)})}function y(d){let l=d&&d.meta&&typeof d.meta=="object"?d.meta:{};return l.target||l.keyword||l.fp||l.fingerprint||l.name||l.mode||l.session||l.hook_id||d.target||""}function b(d,l){let i=d!=null,s=l!=null;if(!i&&!s)return"";let n=i?v(JSON.stringify(d)):"",o=s?v(JSON.stringify(l)):"";return i?`<span class="admin-audit-diff"><span class="admin-audit-diff-b">${n}</span> \u2192 <span class="admin-audit-diff-a">${o}</span></span>`:`<span class="admin-audit-diff"><span class="admin-audit-diff-a">${o}</span></span>`}function P(d){let l=d&&d.meta&&typeof d.meta=="object"?d.meta:{},i=[];d.detail&&i.push(`<span>${v(String(d.detail))}</span>`);let s=b(d.before,d.after);s&&i.push(s);let n=Object.assign({},l);if(["target","keyword","fp","fingerprint","name","mode","session","hook_id"].forEach(function(u){delete n[u]}),Object.keys(n).length&&i.push(`<code class="admin-ui-code admin-audit-meta-extra">${v(JSON.stringify(n))}</code>`),!i.length){let u=f[d.source]&&f[d.source].label||d.source||"system";i.push(`<span>${v(String(u))}</span>`)}return i.join(" ")}function E(d){return d==="admin"?"admin-ui-pill admin-audit-row-pill is-admin":d==="system"?"admin-ui-pill admin-audit-row-pill":"admin-ui-pill admin-audit-row-pill is-generic"}function A(){let d=document.querySelector("[data-audit-rows]");if(!d)return;let l=_();if(!l.length){d.innerHTML=`<div class="admin-audit-empty">${ServerI18n.t("auditNoMatch")}</div>`;return}d.innerHTML=l.map(function(i){let s=B(i),n=$(s),o=String(i.actor||"system"),u=y(i);return`
        <div class="admin-ui-timeline-row admin-audit-timeline-row" data-severity="${s}">
          <div class="admin-ui-stamp admin-audit-cell-stamp">
            <span class="admin-ui-time admin-audit-ts">${v(x(i.ts))}</span>
            <span class="admin-ui-dot admin-audit-sev-dot" style="background:${n};box-shadow:0 0 6px ${n}"></span>
          </div>
          <div class="admin-ui-row-body admin-audit-cell-body">
            <div class="admin-ui-row-head admin-audit-row-head">
              <span class="${E(o)}">${v(o)}</span>
              <span class="admin-ui-row-action admin-audit-event-action">${v(String(i.action||i.kind||"\u2014"))}</span>
              ${u?`<span class="admin-ui-target admin-audit-target">\u2192 ${v(String(u))}</span>`:""}
            </div>
            <div class="admin-ui-row-detail admin-audit-row-detail">${P(i)}</div>
          </div>
        </div>`}).join("")}function L(){let d=document.querySelector("[data-audit-summary]");if(!d)return;let l=_().length,i=T.filterActor==="all"?ServerI18n.t("auditAllRoles"):T.filterActor,s=T.filterSeverity==="all"?ServerI18n.t("auditAllLevels"):T.filterSeverity.toUpperCase();d.textContent=ServerI18n.t("auditSummaryLine",{n:l,actor:i,sev:s})}function O(){document.querySelectorAll("[data-audit-actor-filter]").forEach(function(d){d.classList.toggle("is-active",d.dataset.auditActorFilter===T.filterActor)}),document.querySelectorAll("[data-audit-severity-filter]").forEach(function(d){d.classList.toggle("is-active",d.dataset.auditSeverityFilter===T.filterSeverity)})}async function S(){try{let d=await fetch("/admin/audit?limit=200",{credentials:"same-origin"});if(!d.ok)return;let l=await d.json(),i=Array.isArray(l.events)?l.events.slice():[];i.sort(function(s,n){return Number(n.ts||0)-Number(s.ts||0)}),T.events=i,O(),A(),L()}catch{}}function g(){let d=_();if(!d.length){window.showToast&&window.showToast(ServerI18n.t("auditNothingToExport"),!1);return}let l=new Blob([JSON.stringify(d,null,2)],{type:"application/json;charset=utf-8"}),i=URL.createObjectURL(l),s=document.createElement("a");s.href=i,s.download="audit-"+new Date().toISOString().slice(0,10)+".json",document.body.appendChild(s),s.click(),document.body.removeChild(s),setTimeout(function(){URL.revokeObjectURL(i)},1e3),window.showToast&&window.showToast(ServerI18n.t("auditToastExported",{n:d.length}),!0)}function m(){let d=document.getElementById(c);d&&d.addEventListener("click",function(l){let i=l.target.closest("[data-audit-actor-filter]");if(i){T.filterActor=i.dataset.auditActorFilter||"all",O(),A(),L();return}let s=l.target.closest("[data-audit-severity-filter]");if(s){let n=s.dataset.auditSeverityFilter||"all";T.filterSeverity=T.filterSeverity===n?"all":n,O(),A(),L();return}if(l.target.closest("[data-audit-export]")){g();return}l.target.closest("[data-audit-refresh]")&&S()})}function w(){let d=document.getElementById("settings-grid");!d||document.getElementById(c)||(d.insertAdjacentHTML("beforeend",M()),m())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",w),w(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:S}))})})()});var an=be(()=>{(function(){"use strict";let c="sec-audience-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(e){return String(e).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},f=["#38bdf8","#fbbf24","#86efac","#f87171","#94a3b8","#64748b","#334155","#1e293b"],T=20,M={records:[],filter:"all",shown:T,search:"",sort:"msgs",selectedFp:null,detailMessages:[],detailLoading:!1};function x(e){if(!e)return f[0];let t=0;for(let a=0;a<e.length;a++)t=t*31+e.charCodeAt(a)>>>0;return f[t%f.length]}function B(e){if(!e)return"\u2014";let t=typeof e=="number"?e*1e3:new Date(e).getTime();if(!t)return"\u2014";let a=Math.max(0,(Date.now()-t)/1e3);return a<60?Math.floor(a)+"s":a<3600?Math.floor(a/60)+"m":a<86400?Math.floor(a/3600)+"h":Math.floor(a/86400)+"d"}function $(e){return e==="blocked"||e==="high"?"is-danger":e==="mid"?"is-warn":"is-success"}function N(){return`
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
      </div>`}function D(){let e=M.search.trim().toLowerCase(),t=M.records.slice();return e&&(t=t.filter(function(a){return String(a.nickname||"").toLowerCase().indexOf(e)!==-1||String(a.hash||"").toLowerCase().indexOf(e)!==-1})),t.sort(function(a,p){return M.sort==="last_seen"?(Number(p.last_seen)||0)-(Number(a.last_seen)||0):(Number(p.msgs)||0)-(Number(a.msgs)||0)}),M.filter==="all"?t:M.filter==="flagged"?t.filter(function(a){return a.state==="flagged"||a.state==="blocked"}):M.filter==="extension"?t.filter(function(a){return a.fingerprint&&(a.fingerprint.indexOf("slido")===0||a.fingerprint.indexOf("ext_")===0)}):t}function _(){let e=document.querySelector("[data-aud-stats]");if(!e)return;let t=M.records,a=t.length,p=t.filter(function(U){return U.state==="flagged"}).length,C=t.filter(function(U){return U.state==="blocked"}).length,I=t.reduce(function(U,V){return U+(Number(V.msgs)||0)},0),F=t.filter(function(U){let V=U.last_seen;if(!V)return!1;let oe=typeof V=="number"?V*1e3:new Date(V).getTime();return(Date.now()-oe)/1e3<300}).length;e.innerHTML=`
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatCurrentFp")}</div><div class="v">${a}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatActive5min")}</div><div class="v" style="color: var(--color-ink-success)">${F}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatTotalMsgs")}</div><div class="v" style="color: var(--color-ink-accent)">${I}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatFlagged")}</div><div class="v" style="color: var(--color-ink-warning)">${p}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatBlocked")}</div><div class="v" style="color: var(--color-ink-error)">${C}</div></div>`}function y(){let e=document.querySelector("[data-aud-filters]");if(!e)return;let t=M.records.length,a=M.records.filter(function(p){return p.state==="flagged"||p.state==="blocked"}).length;e.innerHTML=`
      <button type="button" class="admin-ui-chip admin-aud-filter ${M.filter==="all"?"is-active":""}" data-aud-filter="all">${ServerI18n.t("audienceFilterAll",{n:t})}</button>
      <button type="button" class="admin-ui-chip admin-aud-filter ${M.filter==="flagged"?"is-active":""}" data-aud-filter="flagged">${ServerI18n.t("audienceFilterFlagged",{n:a})}</button>`}let b="__anon__";function P(e){let t=(e.nickname||"").trim();return!t||t==="\u533F\u540D"}function E(e){let t=e.hash||e.fingerprint||"";return t?t.length>9?t.slice(0,4)+"\u2026"+t.slice(-4):t:"\u2014"}function A(){let e=[],t=[];return D().forEach(function(a){P(a)?t.push(a):e.push(a)}),t.length&&e.push({_anonGroup:!0,_count:t.length,fingerprint:b,msgs:t.reduce(function(a,p){return a+(Number(p.msgs)||0)},0),blocked:t.reduce(function(a,p){return a+(Number(p.blocked)||0)},0),last_seen:Math.max.apply(null,t.map(function(a){return a.last_seen||0})),state:t.some(function(a){return a.state==="blocked"})?"blocked":"active"}),e}function L(){let e=document.querySelector("[data-aud-list]"),t=document.querySelector("[data-aud-summary]");if(!e)return;let a=A(),p=Math.min(a.length,M.shown);if(t&&(t.textContent=ServerI18n.t("audienceShownOfTotal",{n:p,total:a.length})),a.length===0){e.innerHTML="";let U=window.AdminEmpty.render("audience");U.dataset.emptyKind="audience",e.appendChild(U);return}let C=`
      <div class="admin-aud-row admin-aud-row--head">
        <span class="col col-avatar"></span>
        <span class="col col-nick">${ServerI18n.t("audienceColViewer")}</span>
        <span class="col col-fp">${ServerI18n.t("audienceColDeviceId")}</span>
        <span class="col col-msgs">${ServerI18n.t("audienceColMsgs")}</span>
        <span class="col col-blocked">${ServerI18n.t("audienceColBlocked")}</span>
        <span class="col col-seen">${ServerI18n.t("audienceColLastSeen")}</span>
        <span class="col col-actions"></span>
      </div>`,I=a.slice(0,p).map(function(U){let V=U.fingerprint||"\u2014",oe=U.state==="blocked",W=U._anonGroup?ServerI18n.t("audienceAnonymous"):(U.nickname||"").trim(),R=U._anonGroup?"?":W.slice(0,1),h=x(V);return`
        <div class="admin-aud-row${M.selectedFp===V?" is-selected":""}" data-aud-row data-aud-fp="${v(V)}">
          <span class="col col-avatar">
            <span class="avatar" style="background:${h}">${v(R)}</span>
          </span>
          <span class="col col-nick">
            <span class="nick">${v(W)}</span>
            ${U._anonGroup?`<span class="admin-aud-count">${ServerI18n.t("audienceAnonCount",{n:U._count})}</span>`:""}
            ${oe&&!U._anonGroup?`<span class="admin-aud-blockedtag">${ServerI18n.t("audienceBlockedTag")}</span>`:""}
          </span>
          <span class="col col-fp">${U._anonGroup?"\u2014":v(E(U))}</span>
          <span class="col col-msgs">${Number(U.msgs)||0}</span>
          <span class="col col-blocked">${Number(U.blocked)||0}</span>
          <span class="col col-seen">${v(B(U.last_seen))}</span>
          <span class="col col-actions">
            ${U._anonGroup?"":`<button type="button" class="admin-ui-action is-danger admin-aud-action" data-aud-action="ban" data-aud-fp="${v(V)}">${ServerI18n.t("audienceBanBtn")}</button>`}
          </span>
        </div>`}).join(""),F=a.length>p?`<button type="button" class="admin-aud-more" data-aud-action="more">${ServerI18n.t("audienceLoadMore")}</button>`:"";e.innerHTML=C+I+F}function O(e){return e&&M.records.find(function(t){return t.fingerprint===e})||null}function S(e){if(!e)return{level:"normal",color:"var(--hud-lime)",label:"NORMAL",rules:[]};let t=[],a=Number(e.msgs)||0,p=e.fingerprint||"";e.state==="blocked"&&t.push(ServerI18n.t("audienceRuleBlocked")),e.state==="flagged"&&t.push(ServerI18n.t("audienceRuleFlagged")),a>=25?t.push(ServerI18n.t("audienceRuleMsgOver",{n:a})):a>=15&&t.push(ServerI18n.t("audienceRuleMsgNear",{n:a}));let C=M.records.filter(function(V){return V.ip&&e.ip&&V.ip===e.ip}).length;C>=3&&t.push(ServerI18n.t("audienceRuleSameIp",{n:C})),(p.indexOf("slido")===0||p.indexOf("ext_")===0)&&t.push(ServerI18n.t("audienceRuleBridge")),(e.nickname==="\u533F\u540D"||!e.nickname)&&t.push(ServerI18n.t("audienceRuleNoNick"));let I="normal",F="var(--hud-lime)",U="NORMAL";return e.state==="blocked"?(I="blocked",F="var(--hud-crimson)",U="BLOCKED"):e.state==="flagged"||a>=25?(I="high",F="var(--hud-crimson)",U="HIGH RISK"):(a>=15||C>=3)&&(I="mid",F="var(--hud-amber)",U="MID"),{level:I,color:F,label:U,rules:t}}async function g(e){M.detailLoading=!0;try{let t=await fetch("/admin/history?hours=1&limit=200",{credentials:"same-origin"});if(!t.ok){M.detailMessages=[];return}let a=await t.json(),p=Array.isArray(a.records)?a.records:[],C=Date.now()-300*1e3;M.detailMessages=p.filter(function(I){return(I.fingerprint||"")!==e?!1:(I.timestamp?new Date(I.timestamp).getTime():0)>=C}).slice(0,8)}catch{M.detailMessages=[]}finally{M.detailLoading=!1}}function m(){let e=document.querySelector("[data-aud-detail]");if(!e)return;let t=M.selectedFp;if(!t){e.hidden=!0,e.innerHTML="";return}let a=O(t);if(!a){M.selectedFp=null,e.hidden=!0;return}e.hidden=!1;let p=S(a);e.dataset.riskLevel=p.level;let C=x(t),I=!a.nickname||a.nickname==="\u533F\u540D",F=I?ServerI18n.t("audienceAnonymous"):a.nickname,U=I?"?":F.slice(0,1),V="fp:"+(t||"").slice(0,8),oe=p.rules.length?p.rules.map(function(R){return"<li>"+v(R)+"</li>"}).join(""):'<li class="ok">'+ServerI18n.t("audienceNoFlags")+"</li>",W="";M.detailLoading?W='<div class="admin-aud-detail-loading">'+ServerI18n.t("audienceDetailLoadingMsgs")+"</div>":M.detailMessages.length===0?W='<div class="admin-aud-detail-empty">'+ServerI18n.t("audienceDetailNoMsgs")+"</div>":W=M.detailMessages.map(function(R){let h=R.muted?"MASKED":R.banned?"BLOCKED":"SHOWN",k=R.muted?"var(--hud-amber)":R.banned?"var(--hud-crimson)":"var(--hud-lime)",j=R.timestamp?new Date(R.timestamp).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014";return'<div class="admin-aud-detail-msg"><span class="ts">'+v(j)+'</span><span class="m">'+v(R.text||"")+'</span><span class="s" style="color:'+k+'">'+h+"</span></div>"}).join(""),e.innerHTML='<div class="admin-aud-detail-head"><span class="admin-ui-pill admin-aud-risk-pill '+$(p.level)+'">'+v(p.label)+'</span><button type="button" class="admin-ui-action admin-aud-detail-close" data-aud-action="close-detail" aria-label="'+ServerI18n.t("audienceCloseAria")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-aud-detail-id"><span class="avatar" style="background:'+C+'">'+v(U)+'</span><div><div class="nick">'+v(F)+'</div><div class="fp">'+v(V)+'</div></div></div><div class="admin-aud-detail-flag" data-risk="'+p.level+'"><div class="hd">'+ServerI18n.t("audienceFlagHeader",{n:p.rules.length})+"</div><ul>"+oe+'</ul></div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailMsgsLabel")+'</div><div class="admin-aud-detail-messages">'+W+'</div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailActionsLabel")+'</div><div class="admin-aud-detail-actions"><button type="button" class="admin-ui-action is-danger is-block admin-aud-detail-action" data-aud-action="detail-ban" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionBanFp")+"</button>"+(a.is_kicked?'<button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="unkick" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionUnkick")+"</button>":'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="kick" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionKick")+"</button>")+'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="flag" data-aud-fp="'+v(t)+'" data-aud-flagged="'+(a.is_flagged?"true":"false")+'">'+(a.is_flagged?ServerI18n.t("audienceActionUnflag"):ServerI18n.t("audienceActionFlag"))+'</button><button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="detail-safe" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionSafe")+"</button></div>"}function w(e){M.selectedFp=e,M.detailMessages=[],m(),g(e).then(m)}async function d(){try{let e=await fetch("/admin/audience/list?limit=500",{credentials:"same-origin"});if(!e.ok)return;let t=await e.json();M.records=Array.isArray(t.entries)?t.entries:[],M.serverStats=t&&t.stats||null,_(),y(),L(),M.selectedFp&&m()}catch{}}async function l(e,t,a){if(e)try{let p=await window.csrfFetch("/admin/audience/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e,flagged:!!t,note:a||""})});if(!p.ok)throw new Error("HTTP "+p.status);window.showToast&&window.showToast(t?ServerI18n.t("audienceToastFlagged",{fp:e.slice(0,8)}):ServerI18n.t("audienceToastUnflagged",{fp:e.slice(0,8)}),!0),d()}catch(p){window.showToast&&window.showToast(ServerI18n.t("audienceToastFlagFailed",{msg:p.message||""}),!1)}}async function i(e,t){if(!e||e==="\u2014")return;let a=t??(window.prompt(ServerI18n.t("audienceKickPrompt",{fp:e.slice(0,8)}),"")||"");if(a!==null)try{let p=await window.csrfFetch("/admin/audience/kick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e,reason:a})});if(!p.ok)throw new Error("HTTP "+p.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastKicked",{fp:e.slice(0,8)}),!0),d()}catch(p){window.showToast&&window.showToast(ServerI18n.t("audienceToastKickFailed",{msg:p.message||""}),!1)}}async function s(e){if(!(!e||!await window.HudConfirm?.open({icon:"\u21A9",title:ServerI18n.t("audienceUnkickTitle"),subtitle:ServerI18n.t("cfmSubUnkick"),severity:"warn",body:ServerI18n.t("audienceUnkickBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+v(e.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceUnkickTitle")})))try{let a=await window.csrfFetch("/admin/audience/unkick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e})});if(!a.ok)throw new Error("HTTP "+a.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkicked"),!0),d()}catch(a){window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkickFailed",{msg:a.message||""}),!1)}}async function n(e){if(!(!e||e==="\u2014"))try{let t=await fetch("/admin/filters/list",{credentials:"same-origin"});if(!t.ok)throw new Error("HTTP "+t.status);let a=await t.json(),C=(Array.isArray(a.rules)?a.rules:[]).filter(function(V){return V&&V.type==="fingerprint"&&V.pattern===e}),I=O(e),F=0;if(I&&I.is_kicked||((await fetch("/admin/mod/bans/list",{credentials:"same-origin"}).then(function(W){return W.ok?W.json():{bans:[]}}).catch(function(){return{bans:[]}})).bans||[]).some(function(W){return W.target_kind==="fingerprint"&&W.target===e&&W.status==="active"})&&(await window.csrfFetch("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:e,reason:"marked safe"})}).catch(function(){return{ok:!1}})).ok&&(F=1),C.length===0&&!F){window.showToast&&window.showToast(ServerI18n.t("audienceToastNoRules"),!0);return}let U=0;for(let V of C)(await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:V.rule_id||V.id})}).catch(function(){return{ok:!1}})).ok&&(U+=1);window.showToast&&window.showToast(ServerI18n.t("audienceToastRulesCleared",{n:U+F,fp:e.slice(0,8)}),!0),d()}catch(t){window.showToast&&window.showToast(ServerI18n.t("audienceToastClearFailed",{msg:t.message||""}),!1)}}async function o(e){if(!e||e==="\u2014")return;let t=O(e),a=await window.AdminModeration.chooseFingerprintBan({fp:e,nick:t&&t.nickname?t.nickname:ServerI18n.t("audienceAnonymous"),permanentOnly:!!(t&&t.is_kicked)});if(!a)return;let p=await window.AdminModeration.applyFingerprintBan(e,a);if(!p.ok){window.showToast&&window.showToast(ServerI18n.t("audienceToastBanFailed",{msg:p.error||""}),!1);return}window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:e.slice(0,8),label:a.label}),!0),d()}function u(){let e=document.getElementById(c);e&&(e.addEventListener("input",function(t){let a=t.target.closest("[data-aud-search]");a&&(M.search=a.value||"",M.shown=T,L())}),e.addEventListener("change",function(t){let a=t.target.closest("[data-aud-sort]");a&&(M.sort=a.value,L())}),e.addEventListener("click",function(t){let a=t.target.closest("[data-aud-filter]");if(a){M.filter=a.dataset.audFilter,M.shown=T,y(),L();return}let p=t.target.closest("[data-aud-action='ban']");if(p){t.stopPropagation(),o(p.dataset.audFp);return}if(t.target.closest("[data-aud-action='refresh']")){d();return}if(t.target.closest("[data-aud-action='more']")){M.shown+=T,L();return}if(t.target.closest("[data-aud-action='close-detail']")){M.selectedFp=null,m();return}let U=t.target.closest("[data-aud-action='detail-ban']");if(U){o(U.dataset.audFp);return}let V=t.target.closest("[data-aud-action='detail-safe']");if(V){n(V.dataset.audFp);return}let oe=t.target.closest("[data-aud-action='flag']");if(oe){t.stopPropagation(),l(oe.dataset.audFp,oe.dataset.audFlagged!=="true");return}let W=t.target.closest("[data-aud-action='kick']");if(W){t.stopPropagation(),i(W.dataset.audFp);return}let R=t.target.closest("[data-aud-action='unkick']");if(R){t.stopPropagation(),s(R.dataset.audFp);return}let h=t.target.closest("[data-aud-row]");if(!(h&&h.dataset.audFp===b)&&h&&!t.target.closest("button")){w(h.dataset.audFp);return}}))}function r(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",N()),u())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",r),r(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:15e3,tick:d}))})})()});var sn=be(()=>{(function(){"use strict";let c=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],v={ArrowUp:"\u25B2",ArrowDown:"\u25BC",ArrowLeft:"\u25C0",ArrowRight:"\u25B6",b:"B",a:"A"},f=2500,T=0,M=0,x=null;function B(){if(x)return x;let y=document.createElement("div");return y.className="admin-konami-hud",y.setAttribute("aria-hidden","true"),y.innerHTML=`
      <div class="admin-konami-hud-label">Konami</div>
      <div class="admin-konami-hud-keys"></div>
      <div class="admin-konami-hud-progress"></div>
    `,document.body.appendChild(y),x=y,y}function $(){if(T===0){x&&x.classList.remove("is-on");return}let y=B();y.classList.add("is-on");let b=y.querySelector(".admin-konami-hud-keys");b&&(b.innerHTML=c.map((E,A)=>`<span class="admin-konami-hud-key ${A<T?"is-filled":""}">${v[E]}</span>`).join(""));let P=y.querySelector(".admin-konami-hud-progress");if(P){let E=Math.round(T/c.length*100);P.style.width=E+"%"}}function N(y){T=0,M&&(clearTimeout(M),M=0),y||$()}function D(){M&&clearTimeout(M),M=setTimeout(()=>N(),f)}async function _(){try{let y=await window.csrfFetch("/admin/konami/trigger",{method:"POST"});if(!y.ok)throw new Error("HTTP "+y.status);window.showToast&&window.showToast(ServerI18n.t("konamiToastFired"),!0)}catch(y){console.warn("[konami] trigger failed:",y&&y.message),window.showToast&&window.showToast(ServerI18n.t("konamiToastFailed"),!1)}}document.addEventListener("keydown",y=>{let b=y.target;if(b&&(b.tagName==="INPUT"||b.tagName==="TEXTAREA"||b.isContentEditable))return;let P=c[T];if(!(y.key===P||P==="b"&&y.key.toLowerCase()==="b"||P==="a"&&y.key.toLowerCase()==="a")){T=y.key===c[0]?1:0,$(),T>0?D():M&&(clearTimeout(M),M=0);return}if(T++,$(),T>=c.length){N(!0),_();return}D()}),window.AdminKonami={trigger:_}})()});var on=be(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(n){return n==="default"?`<span class="hud-pill is-default">${ServerI18n.t("fontTypeDefault")}</span>`:n==="enabled"?`<span class="hud-pill is-lime">${ServerI18n.t("fontsPillOn")}</span>`:n==="system"?`<span class="hud-pill">${ServerI18n.t("fontsPillSystem")}</span>`:`<span class="hud-pill">${ServerI18n.t("fontsPillOff")}</span>`}function f(){let n=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,o=n?'<input type="file" id="adminFontFileInput" accept=".ttf,.otf,.woff2" class="hidden" />':"";return`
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
                ${n?`<label for="adminFontFileInput" class="admin-ui-action admin-font-upload-action" style="cursor:pointer" title="${c(ServerI18n.t("uploadFont"))}">${ServerI18n.t("uploadFont")}</label>${o}`:""}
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
                    U+6C38 U+548C U+5B89 U+5EB7 \xB7 ${ServerI18n.t("fontsPreviewCJKNote")}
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
    `}var T=null,M=[];function x(n,o){var u=document.getElementById("adminFontEmptyStateHost");if(!u)return;if((n||[]).some(t=>t.type==="uploaded")){u.innerHTML="";return}u.innerHTML="";var e=window.AdminEmpty.renderCustom({icon:"\u2302",title:ServerI18n.t("fontsEmptyTitle"),desc:ServerI18n.t("fontsEmptyDesc"),actionLabel:o?"\u21EA "+ServerI18n.t("uploadFont"):void 0,action:function(){var t=document.getElementById("adminFontFileInput");t&&t.click()},extra:ServerI18n.t("fontsSupportedFormats")+" \xB7 WOFF2 \xB7 WOFF \xB7 TTF \xB7 OTF"});e.dataset.emptyKind="fonts",u.appendChild(e)}function B(n,o){let u=n.weight||"\u2014",r=n.sizeLabel||"\u2014",e=n.foundry||(n.type==="system"?"System":n.type==="default"?"Google / Noto":"Uploaded"),t=n.format||"\u2014",a=n.status||n.type,p=`font-family: "${c(n.name)}", sans-serif;`,C=v(a),I=[];if(o){if(a!=="default"&&I.push(`<button class="admin-font-default-btn admin-ui-action" data-name="${c(n.name)}">${ServerI18n.t("fontsSetDefaultBtn")}</button>`),a!=="default"){let F=a==="enabled"||a==="system",U=F?ServerI18n.t("fontsToggleOff"):ServerI18n.t("fontsToggleOn");I.push(`<button class="admin-font-toggle-btn admin-ui-action" data-name="${c(n.name)}" data-enabled="${F?"true":"false"}">${U}</button>`)}n.type==="uploaded"&&(I.push(`<button class="admin-font-subset-btn admin-ui-action" data-name="${c(n.name)}" title="${c(ServerI18n.t("fontsSubsetBtnTitle"))}">${ServerI18n.t("fontsSubsetBtn")}</button>`),I.push(`<button class="admin-font-delete-btn admin-ui-action is-danger" data-name="${c(n.name)}">${c(ServerI18n.t("deleteBtn"))}</button>`))}return`<div class="hud-table-row" data-font="${c(n.name)}"><div class="min-w-0"><div style="font-size:16px;color:var(--color-text-strong);${p}" class="truncate">${c(n.name)}</div><div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;font-family:var(--font-mono)">${ServerI18n.t("fontsRowSample")}</div>`+(I.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${I.join("")}</div>`:"")+`</div><span style="font-size:13px;color:var(--color-text-strong)">${c(e)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">${c(u)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong)">${c(r)}</span><span class="hud-pill" style="text-transform:uppercase;justify-self:start">${c(t)}</span><div style="text-align:right">${C}</div></div>`}let $=null,N={latin:{label:"Latin",glyphs:"224",estSize:"48 KB"},latin_ext:{label:"Latin Ext",glyphs:"608",estSize:"120 KB"},cjk_common:{labelKey:"fontsSubsetLabelCjkCommon",glyphs:"20,992",estSize:"1.8 MB"},cjk_full:{labelKey:"fontsSubsetLabelCjkFull",glyphs:"29,810",estSize:"2.6 MB"},kana:{labelKey:"fontsSubsetLabelKana",glyphs:"352",estSize:"84 KB"},hangul:{labelKey:"fontsSubsetLabelHangul",glyphs:"11,400",estSize:"1.4 MB"}};async function D(){if($)return $;try{let n=await fetch("/admin/fonts/subset/presets",{credentials:"same-origin"});return n.ok?($=(await n.json()).presets||{},$):{}}catch{return{}}}function _(n){return!n||!Number.isFinite(n)?"\u2014":n<1024?n+" B":n<1024*1024?(n/1024).toFixed(1)+" KB":(n/(1024*1024)).toFixed(2)+" MB"}async function y(n){if(!window.HudConfirm){window.showToast?.(ServerI18n.t("fontsToastNeedsModal"),!1);return}let o=await D();if(!Object.keys(o).length){window.showToast?.(ServerI18n.t("fontsToastNoPresets"),!1);return}let u=new Set(["cjk_common","latin"]),r="",e=document.createElement("div");e.className="admin-font-subset-modal-body";let t=()=>{let C=Object.keys(o).map(F=>{let U=N[F]||{label:F,glyphs:"\u2014",estSize:"\u2014"},V=U.labelKey?ServerI18n.t(U.labelKey):U.label,oe=u.has(F);return`
          <label class="admin-font-subset-chip${oe?" is-active":""}" data-subset-preset="${F}">
            <span class="admin-font-subset-chip-check">${oe?"\u2713":""}</span>
            <span class="admin-font-subset-chip-label">${c(V)}</span>
            <span class="admin-font-subset-chip-range">${c(o[F])}</span>
            <span class="admin-font-subset-chip-meta">${U.glyphs} glyphs \xB7 ${U.estSize}</span>
          </label>`}).join("");e.innerHTML=`
        <div class="admin-font-subset-target">
          <span class="admin-font-subset-target-glyph">${ServerI18n.t("fontsSubsetTargetGlyph")}</span>
          <div>
            <div class="admin-ui-monolabel">${ServerI18n.t("mlFont")}</div>
            <div class="admin-font-subset-target-name">${c(n)}</div>
          </div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsSubsetPresetsLabel")} \xB7 ${ServerI18n.t("fontsSecPresets")}</div>
          <div class="admin-font-subset-chips">${C}</div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsCustomRangeLabel")}${ServerI18n.t("fontsSecUnicodeRange")}</div>
          <textarea class="admin-font-subset-custom" data-subset-custom
            placeholder="U+4E00-9FFF, U+FF00-FFEF">${c(r)}</textarea>
          <div class="admin-font-subset-hint">${ServerI18n.t("fontsSubsetCustomHint")}</div>
        </div>
        <div class="admin-font-subset-warn">${ServerI18n.t("fontsSubsetWarn")}</div>`,e.querySelectorAll("[data-subset-preset]").forEach(F=>{F.addEventListener("click",U=>{U.preventDefault();let V=F.dataset.subsetPreset;u.has(V)?u.delete(V):u.add(V),t()})});let I=e.querySelector("[data-subset-custom]");I&&I.addEventListener("input",()=>{r=I.value})};if(t(),!await window.HudConfirm.open({icon:"\u2297",title:ServerI18n.t("fontsSubsetModalTitle"),subtitle:ServerI18n.t("cfmSubFontSubset"),severity:"warn",defaultFocus:"cancel",confirmLabel:ServerI18n.t("fontsSubsetGenerateBtn"),cancelLabel:ServerI18n.t("cancel"),body:e,width:540}))return;let p=[];if(u.forEach(C=>{o[C]&&p.push(o[C])}),r.trim()&&p.push(r.trim()),!p.length){window.showToast?.(ServerI18n.t("fontsToastNeedPresetOrRange"),!1);return}await b(n,p.join(","))}async function b(n,o){try{window.showToast?.(ServerI18n.t("fontsToastSubsetting",{name:n}),!0);let u=await window.csrfFetch(`/admin/fonts/${encodeURIComponent(n)}/subset`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({unicode_range:o})}),r=await u.json().catch(()=>({}));if(u.status===503){window.showToast?.(ServerI18n.t("fontsToastMissingFontTools"),!1);return}if(!u.ok){window.showToast?.(r.error||ServerI18n.t("fontsToastSubsetFailedHttp",{status:u.status}),!1);return}let e=r.saved_bytes||0,t=Math.round((r.saved_ratio||0)*100);window.showToast?.(ServerI18n.t("fontsToastSubsetDone",{name:n,before:_(r.original_size),after:_(r.new_size),pct:t}),!0),A()}catch(u){window.showToast?.(ServerI18n.t("fontsToastSubsetFailed",{msg:u.message||ServerI18n.t("fontsUnknownError")}),!1)}}async function P(n){try{let o=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"FontFamily",index:3,value:n})});if(!o.ok)throw new Error("HTTP "+o.status);T=n,window.showToast(ServerI18n.t("fontsSetDefaultToast",{name:n}),!0),A()}catch(o){console.error("[admin-fonts] set default failed:",o),window.showToast(ServerI18n.t("fontsSetDefaultFailed"),!1)}}async function E(n,o){try{let u=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(n)+"/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!o})});if(!u.ok)throw new Error("HTTP "+u.status);window.showToast(ServerI18n.t(o?"fontsToggleOffToast":"fontsToggleOnToast",{name:n}),!0),A()}catch(u){console.error("[admin-fonts] toggle failed:",u),window.showToast(ServerI18n.t("fontsToggleFailed"),!1)}}async function A(){var n=document.getElementById("adminFontList");if(!n)return;let o=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in;try{var u=await window.csrfFetch("/admin/fonts",{method:"GET"});if(!u.ok)throw new Error("HTTP "+u.status);var r=await u.json(),e=r.fonts||[];if(M=e,window.AdminTabs?.setTabCount?.("assets","fonts",e.length||""),x(e,o),e.length===0){n.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("noFontsUploaded")}</span></div>`,m(e);return}n.innerHTML=e.map(t=>B(t,o)).join(""),m(e),w()}catch(t){console.error("[admin-fonts] fetch failed:",t),n.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color: var(--color-ink-error)">${ServerI18n.t("loadFontsFailed")}</span></div>`,x([],o)}}async function L(n){try{let o=await n.slice(0,4).arrayBuffer(),u=new Uint8Array(o);return u[0]===0&&u[1]===1&&u[2]===0&&u[3]===0?"TTF":u[0]===79&&u[1]===84&&u[2]===84&&u[3]===79?"OTF":u[0]===119&&u[1]===79&&u[2]===70&&u[3]===50?"WOFF2":u[0]===116&&u[1]===114&&u[2]===117&&u[3]===101?"TTF":u[0]===116&&u[1]===116&&u[2]===99&&u[3]===102?"TTC":null}catch{return null}}function O(n,o){let u=document.getElementById("adminFontDropStatus");if(u){if(!n){u.textContent="",u.hidden=!0,u.classList.remove("is-good","is-bad");return}u.hidden=!1,u.textContent=n,u.classList.toggle("is-good",o==="good"),u.classList.toggle("is-bad",o==="bad")}}function S(n){let o=document.getElementById("adminFontUploadError");if(!o)return;if(!n){o.hidden=!0,o.innerHTML="";return}o.hidden=!1,o.innerHTML=`
      <div class="admin-error-panel" data-error-kind="font-upload">
        <div class="admin-error-panel-title">${ServerI18n.t("fontsUploadErrorTitle")}</div>
        <div class="admin-error-panel-desc">${c(n)}</div>
        <button type="button" class="admin-error-panel-cta" data-font-error-retry>${ServerI18n.t("fontsRetrySelectFile")}</button>
      </div>
    `;let u=o.querySelector("[data-font-error-retry]");u&&u.addEventListener("click",function(){let r=document.getElementById("adminFontFileInput");r&&r.click()})}async function g(n){if(!n)return;S("");let o=n.name.toLowerCase();if(!/\.(ttf|otf|woff2)$/.test(o)){window.showToast(ServerI18n.t("invalidFileType"),!1),O(ServerI18n.t("fontsExtNotSupportedShort"),"bad"),S(ServerI18n.t("fontsExtNotSupportedFull"));return}if(n.size>5*1024*1024){window.showToast(ServerI18n.t("fontsFileTooLarge"),!1),O(ServerI18n.t("fontsFileTooLarge"),"bad"),S(ServerI18n.t("fontsFileTooLargeFull"));return}let u=await L(n);if(!u){window.showToast(ServerI18n.t("fontsInvalidFontToast"),!1),O(ServerI18n.t("fontsMagicInvalid"),"bad"),S(ServerI18n.t("fontsMagicValidationFailed"));return}O(ServerI18n.t("fontsUploadValidated",{magic:u,size:(n.size/1024).toFixed(1)}),"good");try{var r=new FormData;r.append("fontfile",n);var e=await window.csrfFetch("/admin/upload_font",{method:"POST",body:r}),t=await e.json();e.ok?(window.showToast(t.message||ServerI18n.t("fontUploadFallback")),O(ServerI18n.t("fontsUploadedStatus",{filename:n.name}),"good"),S(""),await A()):(window.showToast(t.error||ServerI18n.t("uploadFailed"),!1),O(t.error||ServerI18n.t("uploadFailed"),"bad"),S(t.error||ServerI18n.t("fontsUploadFailedRetry")))}catch(a){console.error("[admin-fonts] upload error:",a),window.showToast(ServerI18n.t("uploadNetworkError"),!1),O(ServerI18n.t("fontsNetworkErrorShort"),"bad"),S(ServerI18n.t("fontsNetworkDisconnected"))}}function m(n){let o=document.getElementById("fontsTotalSize");o&&(o.textContent=ServerI18n.t("fontsTotalCount",{n:n.length}))}function w(){document.querySelectorAll("#adminFontList .hud-table-row[data-font]").forEach(n=>{n.addEventListener("click",o=>{if(o.target.closest(".admin-font-delete-btn"))return;let u=n.dataset.font,r=document.getElementById("fontsPreviewFamily"),e=document.getElementById("fontsPreviewHeadline"),t=document.getElementById("fontsPreviewLatin"),a=document.getElementById("fontsPreviewCJK");r&&(r.textContent=u);let p=`"${u}", sans-serif`;e&&(e.style.fontFamily=p),t&&(t.style.fontFamily=p),a&&(a.style.fontFamily=p)})})}async function d(){var n=document.getElementById("adminFontFileInput");if(n){var o=n.files&&n.files[0];if(!o){window.showToast(ServerI18n.t("selectTTFFile"),!1);return}await g(o),n.value=""}}function l(){let n=document.getElementById("adminFontDrop"),o=document.getElementById("adminFontFileInput");!n||!o||(n.addEventListener("click",u=>{u.target!==o&&o.click()}),n.addEventListener("keydown",u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),o.click())}),["dragenter","dragover"].forEach(u=>{n.addEventListener(u,r=>{r.preventDefault(),r.stopPropagation(),n.classList.add("is-drag")})}),["dragleave","drop"].forEach(u=>{n.addEventListener(u,r=>{r.preventDefault(),r.stopPropagation(),n.classList.remove("is-drag")})}),n.addEventListener("drop",async u=>{let r=u.dataTransfer&&u.dataTransfer.files;r&&r[0]&&await g(r[0])}))}async function i(n){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("fontsDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteFont"),severity:"danger",bodyText:ServerI18n.t("deleteFontConfirm").replace("{name}",n),confirmLabel:ServerI18n.t("deleteBtn")}))try{var u=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(n),{method:"DELETE"}),r=await u.json();u.ok?(window.showToast(r.message||ServerI18n.t("fontDeleteFallback")),await A()):window.showToast(r.error||ServerI18n.t("deleteFailed"),!1)}catch(e){console.error("[admin-fonts] delete error:",e),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function s(){var n=document.getElementById("assets-grid");if(!(!n||document.getElementById("sec-fonts"))){n.insertAdjacentHTML("beforeend",f());var o=document.getElementById("adminFontFileInput");o&&o.addEventListener("change",d),l();var u=document.getElementById("adminFontList");u&&u.addEventListener("click",function(r){var e=r.target.closest(".admin-font-delete-btn");if(e){r.stopPropagation(),i(e.dataset.name);return}var t=r.target.closest(".admin-font-default-btn");if(t){r.stopPropagation(),P(t.dataset.name);return}var a=r.target.closest(".admin-font-toggle-btn");if(a){r.stopPropagation();let C=a.dataset.enabled==="true";E(a.dataset.name,C);return}var p=r.target.closest(".admin-font-subset-btn");p&&(r.stopPropagation(),y(p.dataset.name))}),fetch("/get_settings",{credentials:"same-origin"}).then(r=>r.ok?r.json():null).then(r=>{r&&Array.isArray(r.FontFamily)&&(T=r.FontFamily[3]||null)}).catch(()=>{}).finally(A)}}document.addEventListener("admin-route-mount",({detail:n})=>{n.route==="assets"&&s()}),document.addEventListener("admin-undo-applied",({detail:n})=>{!n||n.area!=="style"||!document.getElementById("sec-fonts")||fetch("/get_settings",{credentials:"same-origin"}).then(o=>o.ok?o.json():null).then(o=>{o&&Array.isArray(o.FontFamily)&&(T=o.FontFamily[3]||null)}).catch(()=>{}).finally(A)})})()});var rn=be(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v="sec-scheduler",f=5e3,T=null;function M(d,l,i,s){return`
      <div class="admin-scheduler-msg-row" data-msg-index="${d}">
        <input type="text" placeholder="${$(ServerI18n.t("messageTextPlaceholder"))}"
          class="scheduler-msg-text admin-ui-input"
          value="${$(l)}" />
        <input type="color"
          class="scheduler-msg-color admin-ui-input"
          style="padding:2px;height:36px;cursor:pointer"
          value="${$(i||"#ffffff")}" title="Color" />
        <input type="number" min="12" max="200" placeholder="Size"
          class="scheduler-msg-size admin-ui-input"
          value="${s||48}" />
        <button type="button" class="admin-ui-action is-danger scheduler-remove-msg" title="${$(ServerI18n.t("remove"))}" aria-label="${$(ServerI18n.t("remove"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function x(d){var l=d==="active"?"is-success":d==="paused"?"is-warn":"is-muted";return'<span class="admin-ui-dot '+l+'" title="'+$(d)+'"></span>'}function B(d){let l=d.state==="paused",i=d.repeat_count===void 0?"\u2014":d.repeat_count===-1?"\u221E":String(d.repeat_count),s=d.repeat_count>0&&typeof d.remaining=="number"?String(d.repeat_count-d.remaining):"\u2014";return`
      <div class="admin-scheduler-job" data-job-id="${$(d.id)}">
        ${x(d.state)}
        <div>
          <div class="admin-scheduler-job-title">#${c(d.id)}</div>
          <div class="admin-scheduler-job-meta">${c(ServerI18n.t("schedulerMessages"))} ${d.messages?d.messages.length:"?"}</div>
        </div>
        <span class="admin-scheduler-job-val">${d.interval_sec??"?"}s</span>
        <span class="admin-scheduler-job-val">${c(s)}</span>
        <span class="admin-scheduler-job-val">${c(i)}</span>
        <div class="admin-scheduler-job-actions">
          <button type="button" class="admin-ui-action scheduler-job-toggle ${l?"is-primary":"is-warn"}"
            data-job-id="${$(d.id)}" data-action="${l?"resume":"pause"}">
            ${c(ServerI18n.t(l?"resumeJobBtn":"pauseJobBtn"))}
          </button>
          <button type="button" class="admin-ui-action is-danger scheduler-job-cancel"
            data-job-id="${$(d.id)}"
            title="${$(ServerI18n.t("cancelJobBtn"))}" aria-label="${$(ServerI18n.t("cancelJobBtn"))}">${window.AdminUtils.closeIcon}</button>
        </div>
      </div>`}function $(d){return c(d)}function N(){let d=document.querySelectorAll("#schedulerMessages [data-msg-index]"),l=[];return d.forEach(function(i){let s=i.querySelector(".scheduler-msg-text").value.trim(),n=i.querySelector(".scheduler-msg-color").value,o=parseInt(i.querySelector(".scheduler-msg-size").value,10)||48;s&&l.push({text:s,color:n,size:o})}),l}function D(d,l,i){let s=document.getElementById("schedulerMessages");if(!s)return;let n=s.children.length;s.insertAdjacentHTML("beforeend",M(n,d||"",l||"#ffffff",i||48))}function _(d){let l=d.closest("[data-msg-index]");l&&l.remove();let i=document.getElementById("schedulerMessages");i&&i.querySelectorAll("[data-msg-index]").forEach(function(s,n){s.dataset.msgIndex=n})}async function y(){let d=N();if(d.length===0){showToast(ServerI18n.t("schedulerNoMessages")||"Add at least one message",!1);return}let l=parseInt(document.getElementById("schedulerInterval").value,10);if(!l||l<1||l>3600){showToast(ServerI18n.t("schedulerBadInterval")||"Interval must be 1-3600 seconds",!1);return}let i=parseInt(document.getElementById("schedulerRepeat").value,10);if(isNaN(i)||i<-1||i>1e4){showToast(ServerI18n.t("schedulerBadRepeat")||"Repeat must be -1 to 10000",!1);return}let s=document.getElementById("schedulerCreateBtn");s&&(s.disabled=!0);try{let n=await csrfFetch("/admin/scheduler/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:d,interval_sec:l,repeat_count:i})}),o=await n.json();n.ok?(showToast(ServerI18n.t("schedulerCreated")||"Job created"),await S()):showToast(o.error||ServerI18n.t("schedulerCreateFailed"),!1)}catch(n){console.error("Scheduler create error:",n),showToast(ServerI18n.t("schedulerCreateFailed")||"Failed to create job",!1)}finally{s&&(s.disabled=!1)}}function b(d){return"msg"}function P(d){return{poll:"\u22B7",msg:"\u25C8",theme:"\u2756",mute:"\u2225",webhook:"\u21CC"}[d]||"\u25C8"}function E(d){return d.next_run_at?new Date(d.next_run_at*1e3).getHours():new Date().getHours()}function A(d){if(d.next_run_at){let l=new Date(d.next_run_at*1e3);return String(l.getHours()).padStart(2,"0")+":"+String(l.getMinutes()).padStart(2,"0")}return"--:--"}function L(d){let l=d.id||"job",i=Array.isArray(d.messages)?d.messages.length:null;return i!=null?ServerI18n.t("schJobDesc",{id:l,n:i}):"#"+l}function O(d){let l=document.querySelector("[data-sch-timeline]");if(!l)return;let i=[],s=new Date().getHours();for(let o=0;o<24;o++){let u=o>=Math.max(0,s-1)&&o<=Math.min(23,s+2);i.push('<div class="admin-sch-timeline-hour'+(u?" is-peak":"")+'">'+String(o).padStart(2,"0")+"</div>")}let n=(d||[]).map(function(o){let u=b(o),r=P(u),e=o.state!=="paused";return'<div class="admin-sch-timeline-row'+(e?"":" is-off")+'"><div class="admin-sch-timeline-row-time">'+c(A(o))+'</div><div class="admin-sch-timeline-row-body"><span class="admin-sch-evt-icon is-'+u+'">'+r+'</span><span class="admin-sch-evt-desc">'+c(L(o))+"</span>"+(!1?'<span class="admin-sch-evt-conflict">\u26A0 '+ServerI18n.t("schConflict")+"</span>":"")+'<span class="admin-sch-evt-state'+(e?" is-on":"")+'">'+ServerI18n.t(e?"uiOn":"uiOff")+"</span></div></div>"}).join("");l.innerHTML='<div class="admin-sch-timeline-head"><div class="admin-sch-timeline-head-label">'+ServerI18n.t("schHour")+'</div><div class="admin-sch-timeline-hours">'+i.join("")+"</div></div>"+n}async function S(){let d=document.getElementById("schedulerJobsList"),l=document.getElementById("schedulerJobsCount");if(d)try{let i=await csrfFetch("/admin/scheduler/list",{method:"GET"});if(!i.ok){d.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",l&&(l.textContent="\u2014");return}let s=await i.json();if(!Array.isArray(s.jobs)){d.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",l&&(l.textContent="\u2014");return}l&&(l.textContent=ServerI18n.t("schItemCount",{n:s.jobs.length})),O(s.jobs);let n=document.querySelector("[data-sch-meta]");if(n){let o=new Date().toISOString().slice(0,10);n.textContent=ServerI18n.t("schTodayMeta",{date:o,n:s.jobs.length})}if(s.jobs.length===0){d.innerHTML="";let o=window.AdminEmpty.render("scheduler");o.dataset.emptyKind="scheduler",d.appendChild(o);return}d.innerHTML='<div class="admin-scheduler-jobs-head"><span></span><span>'+c(ServerI18n.t("schJobsHeadMsg"))+"</span><span>"+c(ServerI18n.t("schColInterval"))+"</span><span>"+c(ServerI18n.t("schColSent"))+"</span><span>"+c(ServerI18n.t("schColRepeat"))+"</span><span></span></div>"+s.jobs.map(B).join("")}catch(i){console.error("Scheduler fetch error:",i),d.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadJobsError"))+"</div>"}}async function g(d,l){try{let i=await csrfFetch("/admin/scheduler/"+encodeURIComponent(l),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:d})}),s=await i.json();i.ok?(showToast(l==="pause"?ServerI18n.t("jobPaused"):ServerI18n.t("jobResumed")),await S()):showToast(s.error||ServerI18n.t("actionFailed"),!1)}catch(i){console.error("Scheduler toggle error:",i),showToast(ServerI18n.t("actionFailed"),!1)}}async function m(d){try{let l=await csrfFetch("/admin/scheduler/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:d})}),i=await l.json();l.ok?(showToast(ServerI18n.t("schedulerCancelled")||"Job cancelled"),await S()):showToast(i.error||ServerI18n.t("cancelFailed"),!1)}catch(l){console.error("Scheduler cancel error:",l),showToast(ServerI18n.t("cancelFailed"),!1)}}function w(){let d=document.getElementById("settings-grid");if(!d||document.getElementById(v))return;d.insertAdjacentHTML("beforeend",`
      <details id="${v}" class="admin-dsp2-fold lg:col-span-2">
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
    `),D("","#ffffff",48);let l=document.getElementById("schedulerMessages");l&&l.addEventListener("click",function(o){let u=o.target.closest(".scheduler-remove-msg");u&&_(u)});let i=document.getElementById("schedulerAddMsg");i&&i.addEventListener("click",function(){D("","#ffffff",48)});let s=document.getElementById("schedulerCreateBtn");s&&s.addEventListener("click",y);let n=document.getElementById("schedulerJobsList");n&&n.addEventListener("click",function(o){let u=o.target.closest(".scheduler-job-toggle");if(u){g(u.dataset.jobId,u.dataset.action);return}let r=o.target.closest(".scheduler-job-cancel");r&&m(r.dataset.jobId)}),T||(T=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(v)},intervalMs:f,tick:S}),window.addEventListener("beforeunload",function(){T&&(T(),T=null)}))}document.addEventListener("admin-route-mount",({detail:d})=>{d.route==="system"&&d.leaf==="integrations"&&w()})})()});var ln=be(()=>{(function(){"use strict";let c="admin-security-v2-page";var v=window.AdminUtils.escapeHtml;let f=null,T=!1,M=!1,x=0;function B(){let e=t=>ServerI18n.t(t);return`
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
            <span class="lbl">Methods<span class="sub" id="sec2-cors-methods-line">\u2014</span></span>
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
            <span class="lbl">HSTS Header</span>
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
      </div>`}function $(e){if(!e)return 0;let t=0;e.length>=8&&t++,e.length>=12&&t++;let a=(/[a-z]/.test(e)?1:0)+(/[A-Z]/.test(e)?1:0)+(/\d/.test(e)?1:0)+(/[^\w]/.test(e)?1:0);return a>=2&&t++,a>=3&&t++,Math.min(4,t)}function N(e){let t=document.getElementById("sec2-pw-meter"),a=document.getElementById("sec2-pw-label");if(!t||!a)return;let p=$(e),C=[0,25,50,75,100],I=["","is-bad","is-warn","is-warn","is-good"],F=["\u2014",ServerI18n.t("security2PwWeak"),ServerI18n.t("security2PwFair"),ServerI18n.t("security2PwGood"),ServerI18n.t("security2PwStrong")];t.style.width=C[p]+"%",t.className=I[p],a.textContent=F[p]}async function D(e){e.preventDefault();let t=document.getElementById("sec2-pw-current").value,a=document.getElementById("sec2-pw-new").value,p=document.getElementById("sec2-pw-confirm").value;if(!t||!a||!p){window.showToast&&showToast(ServerI18n.t("security2ToastFillAllFields"),!1);return}if(a.length<8){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMinLength"),!1);return}if(a!==p){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMismatch"),!1);return}try{let C=await window.csrfFetch("/admin/change_password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:t,new_password:a,confirm_password:p})}),I=await C.json().catch(()=>({}));C.ok?(window.showToast&&showToast(ServerI18n.t("security2ToastPasswordChanged"),!0),document.getElementById("sec2-pw-form").reset(),N(""),I.reauthenticate&&window.AdminSessionExpired?.open()):window.showToast&&showToast(I.error||ServerI18n.t("security2ToastChangeFailed"),!1)}catch(C){console.error("Password change error:",C),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function _(){let e=++x,t=document.getElementById("sec2-wsa-status");M=!0,y(!0),t.textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0;try{let a=await fetch("/admin/ws-auth",{credentials:"same-origin"});if(!a.ok)throw new Error(a.status);let p=await a.json();if(e!==x)return!1;f={require_token:!!p.require_token,token:p.token||""},document.getElementById("sec2-wsa-toggle").checked=!!p.require_token,document.getElementById("sec2-wsa-token").value=p.token||"",t.textContent=p.require_token?ServerI18n.t("security2StatusEnabled"):ServerI18n.t("security2StatusDisabled"),t.className="admin-ui-chip admin-sec-status-chip "+(p.require_token?"is-active":""),document.getElementById("sec2-wsa-load-error").hidden=!0,E();let C=localStorage.getItem("ws-auth-last-rotation");return document.getElementById("sec2-wsa-lastrot").textContent=C?new Date(parseInt(C,10)).toLocaleString():"\u2014",!0}catch{return e!==x||(f=null,y(!0),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-load-error").hidden=!1,t.textContent=ServerI18n.t("security2LoadFailed"),t.className="admin-ui-chip is-danger admin-sec-status-chip"),!1}finally{e===x&&(M=!1,y(T||!f),T||E())}}function y(e){["toggle","token","save","rotate","copy","reveal"].forEach(t=>{document.getElementById("sec2-wsa-"+t).disabled=e}),document.querySelector('[data-sec-danger="reset-ws"]')?.toggleAttribute("disabled",e)}function b(){return T||M||!f?!1:(T=!0,++x,y(!0),document.getElementById("sec2-wsa-status").textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-saving-hint").hidden=!1,!0)}function P(){if(T=!1,document.getElementById("sec2-wsa-saving-hint").hidden=!0,y(M||!f),f&&!M){let e=document.getElementById("sec2-wsa-status");e.textContent=ServerI18n.t(f.require_token?"security2StatusEnabled":"security2StatusDisabled"),e.className="admin-ui-chip admin-sec-status-chip "+(f.require_token?"is-active":""),E()}}function E(){if(T||M||!f)return;document.getElementById("sec2-wsa-disabled-warning").hidden=f.require_token;let e=document.getElementById("sec2-wsa-toggle").checked!==f.require_token||document.getElementById("sec2-wsa-token").value.trim()!==f.token;document.getElementById("sec2-wsa-draft-hint").hidden=!e}function A(e){return String(e||"").split(/\n+/).map(t=>t.trim()).filter(Boolean)}function L(e){return String(e||"").split(",").map(t=>t.trim().toUpperCase()).filter(Boolean)}function O(e,t){let a=document.getElementById(e);a&&(a.textContent=t==null||t===""?"\u2014":String(t))}async function S(){try{let e=await fetch("/admin/security/settings",{credentials:"same-origin"}),t=await e.json().catch(()=>({}));if(!e.ok)throw new Error(t.error||e.status);let a=t.ip_allowlist||{},p=t.cors||{},C=t.tls||{},I=!!a.enabled,F=Array.isArray(a.entries)?a.entries:[],U=document.getElementById("sec2-ip-dot"),V=document.getElementById("sec2-ip-status-chip"),oe=document.getElementById("sec2-ip-toggle"),W=document.getElementById("sec2-ip-entries");U&&(U.classList.toggle("is-lime",I),U.classList.toggle("is-amber",!I)),V&&(V.textContent=I?ServerI18n.t("security2IpRestricted"):ServerI18n.t("security2StatusDisabled"),V.className="admin-ui-chip admin-sec-status-chip "+(I?"is-active":"is-warn")),oe&&(oe.checked=I),W&&(W.value=F.join(`
`)),O("sec2-ip-current",a.current_ip||"\u2014"),O("sec2-ip-status-line",I?ServerI18n.t("security2IpStatusEnabled",{n:F.length}):ServerI18n.t("security2IpStatusDisabled"));let R=Array.isArray(p.origins)?p.origins:["*"],h=Array.isArray(p.methods)?p.methods:[],k=document.getElementById("sec2-cors-origins"),j=document.getElementById("sec2-cors-credentials"),q=document.getElementById("sec2-cors-methods"),K=document.getElementById("sec2-cors-cred-dot");k&&(k.value=R.join(`
`)),j&&(j.checked=!!p.supports_credentials),q&&(q.value=h.join(", ")),K&&(K.classList.toggle("is-lime",!p.supports_credentials),K.classList.toggle("is-amber",!!p.supports_credentials)),O("sec2-cors-origins-line",R.join(", ")),O("sec2-cors-credentials-line",p.supports_credentials?"true":"false"),O("sec2-cors-methods-line",h.join(", "));let Z=C.hsts_enabled?ServerI18n.t("security2HstsConfigured",{header:C.hsts_header||"Strict-Transport-Security"}):ServerI18n.t("security2NotConfigured");O("sec2-hsts-status",Z)}catch(e){console.error("Security settings load error:",e);let t=document.getElementById("sec2-ip-status-chip");t&&(t.textContent=ServerI18n.t("security2LoadFailed"),t.className="admin-ui-chip is-danger admin-sec-status-chip")}}async function g(e){let t={};if(e==="ip")t.ip_allowlist={enabled:!!document.getElementById("sec2-ip-toggle")?.checked,entries:A(document.getElementById("sec2-ip-entries")?.value||"")};else if(e==="cors"){let a=A(document.getElementById("sec2-cors-origins")?.value||"");t.cors={origins:a.length?a:["*"],supports_credentials:!!document.getElementById("sec2-cors-credentials")?.checked,methods:L(document.getElementById("sec2-cors-methods")?.value||"")}}try{let a=await window.csrfFetch("/admin/security/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}),p=await a.json().catch(()=>({}));if(!a.ok){window.showToast&&showToast(p.error||ServerI18n.t("security2ToastSaveFailed"),!1);return}window.showToast&&showToast(ServerI18n.t("security2ToastSecuritySettingsSaved"),!0),await S()}catch(a){console.error("Security settings save error:",a),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function m(){if(T||M||!f)return;let e=document.getElementById("sec2-wsa-toggle").checked,t=document.getElementById("sec2-wsa-token").value.trim();if(e&&!t){window.showToast&&showToast(ServerI18n.t("security2ToastTokenRequiredWhenEnabled"),!1);return}if(b())try{let a=await window.csrfFetch("/admin/ws-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({require_token:e,token:t})}),p=await a.json().catch(()=>({}));a.ok?await _()&&window.showToast&&showToast(ServerI18n.t("security2ToastWsAuthSaved"),!0):window.showToast&&showToast(p.error||ServerI18n.t("security2ToastSaveFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{P()}}async function w(){if(!(T||M||!f||!await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("security2ResetWsTokenTitle"),subtitle:ServerI18n.t("cfmSubRotateWsToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("security2RotateConfirmBody"),confirmLabel:ServerI18n.t("security2GenerateNewTokenLabel")}))&&b())try{let t=await window.csrfFetch("/admin/ws-auth/rotate",{method:"POST"}),a=await t.json().catch(()=>({}));if(t.ok){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}await _()&&window.showToast&&showToast(ServerI18n.t("security2ToastNewTokenGenerated"),!0)}else window.showToast&&showToast(a.error||ServerI18n.t("security2ToastRegenerateFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{P()}}function d(){let e=document.getElementById("sec2-wsa-token").value;if(!e){window.showToast&&showToast(ServerI18n.t("security2ToastTokenEmpty"),!1);return}window.AdminUtils.copyText(e,ServerI18n.t("security2ToastCopied"))}function l(){let e=document.getElementById("sec2-wsa-token");e.type=e.type==="password"?"text":"password";let t=e.type==="text",a=document.getElementById("sec2-wsa-reveal");a.setAttribute("aria-pressed",String(t)),a.textContent=ServerI18n.t(t?"security2WsAuthHideLabel":"security2WsAuthRevealLabel"),a.setAttribute("aria-label",a.textContent)}async function i(e){if(e==="reset-ws"&&(T||M||!f))return;let t={"revoke-tokens":{confirm:ServerI18n.t("security2ConfirmRevokeApiTokens"),url:"/admin/security/revoke-api-tokens",ok:p=>ServerI18n.t("security2ToastApiTokensRevoked",{n:p.revoked||0})},"revoke-firetoken":{confirm:ServerI18n.t("security2ConfirmRevokeFireToken"),url:"/admin/integrations/fire-token/revoke",ok:()=>ServerI18n.t("security2ToastFireTokenRevoked")},"reset-ws":{confirm:ServerI18n.t("security2ConfirmResetWsToken"),url:"/admin/ws-auth/rotate",ok:()=>ServerI18n.t("security2ToastWsTokenReset")}}[e];if(!(!t||!await window.HudConfirm?.open({icon:"\u26A0",title:t.title||ServerI18n.t("security2ConfirmDefaultTitle"),subtitle:t.subtitle||ServerI18n.t("cfmSubSecurityAction"),severity:t.severity||"warn",defaultFocus:"cancel",body:t.confirm,confirmLabel:t.confirmLabel||ServerI18n.t("security2ConfirmDefaultLabel")}))&&!(e==="reset-ws"&&!b()))try{let p=await window.csrfFetch(t.url,{method:"POST"}),C=await p.json().catch(()=>({}));if(!p.ok){window.showToast&&showToast(C.error||ServerI18n.t("security2ToastActionFailed"),!1);return}if(e==="reset-ws"){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}if(!await _())return}window.showToast&&showToast(t.ok(C),!0)}catch(p){console.error("Security danger action error:",p),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{e==="reset-ws"&&P()}}function s(){let e=document.getElementById("sec2-session-self-line");if(e){let p=(navigator.userAgent||"").match(/(Chrome|Firefox|Safari|Edg|Opera)\/[\d.]+/),C=navigator.platform||navigator.userAgentData?.platform||"",I=p?p[0].split("/")[0]:"Browser";e.textContent=ServerI18n.t("security2SessionSelfLine",{browser:I,platform:C})}let t=document.getElementById("sec2-tls-dot"),a=document.getElementById("sec2-tls-status");if(t&&a){let p=location.protocol==="https:";t.classList.add(p?"is-lime":"is-crimson"),a.textContent=p?ServerI18n.t("security2TlsEnabledHttps"):ServerI18n.t("security2TlsDisabledHttp")}}function n(){let e=document.getElementById("sec2-pw-form");e&&e.addEventListener("submit",D);let t=document.getElementById("sec2-pw-new");t&&t.addEventListener("input",a=>N(a.target.value)),document.getElementById("sec2-wsa-save")?.addEventListener("click",m),document.getElementById("sec2-wsa-rotate")?.addEventListener("click",w),document.getElementById("sec2-wsa-copy")?.addEventListener("click",d),document.getElementById("sec2-wsa-reveal")?.addEventListener("click",l),document.getElementById("sec2-wsa-toggle")?.addEventListener("change",E),document.getElementById("sec2-wsa-token")?.addEventListener("input",E),document.getElementById("sec2-ip-save")?.addEventListener("click",()=>g("ip")),document.getElementById("sec2-cors-save")?.addEventListener("click",()=>g("cors")),document.querySelectorAll("[data-sec-disclose]").forEach(a=>{a.addEventListener("click",()=>{let p=document.querySelector(`[data-sec-disclosure="${a.dataset.secDisclose}"]`);p&&(p.hidden=!p.hidden,a.setAttribute("aria-expanded",p.hidden?"false":"true"),p.hidden||document.getElementById("sec2-pw-current")?.focus())})}),document.querySelectorAll("[data-sec-danger]").forEach(a=>{a.dataset.secBound!=="1"&&(a.dataset.secBound="1",a.addEventListener("click",()=>i(a.dataset.secDanger)))}),s(),_(),S()}function o(){let e=document.querySelector(".admin-dash-grid"),t=document.getElementById(c);if(!e||!t)return;let a=(e.dataset.activeLeaf||e.dataset.activeRoute)==="security";t.style.display=a?"":"none",!(!a||t.dataset.bound)&&(t.dataset.bound="1",n())}function u(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",B()),o())}function r(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",u),document.addEventListener("admin-route-applied",o),u())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r):r()})()});var dn=be(()=>{(function(){"use strict";let c="admin-backup-v2-page";var v=window.AdminUtils.escapeHtml;function f(){let r=e=>ServerI18n.t(e);return`
      <div id="${c}" class="admin-backup-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${r("backupPageTitle")}</h2>
          <p class="admin-ui-page-note">${r("backupPageNote")}</p>
          <!-- 2026-09-07\uFF1A\u642C\u56DE\u9801\u9996\u88E1\u3002\u9801\u9996\u88AB\u4F75\u9032 topbar \u6642\uFF0Cshell \u7684
               [data-route-action] \u63D2\u69FD\u6703\u628A\u9019\u4E00\u584A\u63A5\u904E\u53BB\uFF08\u898B admin.js \u7684
               _dedupSectionTitles\uFF09\uFF0C\u4E0D\u6703\u518D\u8DDF\u8457\u6D88\u5931\u3002 -->
          <div class="admin-ui-inline-toolbar admin-ui-page-actions">
            <button type="button" id="bk2-pack-export" class="admin-ui-action is-primary">${r("backupPackExportBtn")}</button>
          </div>
        </div>

        <div class="admin-ui-group-label">${r("backupGroupDownload")}</div>
        <div class="admin-ui-group" data-zone="export">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${r("backupSecFullState")}
              <span class="sub" id="bk2-pack-summary">${r("backupCalculatingSize")}</span>
              <span class="sub" id="bk2-pack-detail">${r("backupPackContentList")}</span>
            </span>
          </div>
          <label class="admin-ui-group-row" for="bk2-pack-include-credentials">
            <span class="lbl">${r("backupIncludeCredentials")}</span>
            <span class="val">
              <input type="checkbox" class="admin-ui-checkbox" id="bk2-pack-include-credentials" />
            </span>
          </label>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${r("backupSecSettingsSnap")}
              <span class="sub">${r("backupSettingsSnapshotDesc")}</span>
            </span>
            <span class="val">
              <button type="button" id="bk2-settings-download" class="admin-ui-action is-primary">${r("backupDownloadBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${r("backupSecAssetPack")}
              <span class="sub" id="bk2-assets-summary">${r("backupCalculatingAssetSize")}</span>
              <span class="sub" id="bk2-assets-detail">${r("backupAssetContentList")}</span>
            </span>
            <span class="val">
              <button type="button" id="bk2-assets-export" class="admin-ui-action is-primary">${r("backupAssetsExportBtn")}</button>
            </span>
          </div>

        </div>

        <div class="admin-ui-group-label">${r("backupGroupRestore")}</div>
        <div class="admin-ui-group" data-zone="restore">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${r("backupSecRestoreSettings")}
              <span class="sub">${r("backupSettingsRestoreNote")}</span>
            </span>
            <span class="val">
              <input id="bk2-settings-upload" type="file" accept="application/json,.json" class="admin-ui-input" />
              <button type="button" id="bk2-settings-dryrun" class="admin-ui-action">${r("backupDryRunBtn")}\u2026</button>
              <button type="button" id="bk2-settings-apply" class="admin-ui-danger-btn" disabled title="${r("backupApplyDisabledTitle")}">${r("backupApplyBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row"><pre id="bk2-settings-diff" class="admin-backup-diff" hidden></pre></div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${r("backupSecRestoreFull")}
              <span class="sub">${r("backupFullPackRestoreNote")}</span>
              <span class="sub">${r("backupRestoreBeforeApplyHint")}</span>
            </span>
            <span class="val">
              <input id="bk2-pack-upload" type="file" accept=".tar.gz,application/gzip,application/x-gzip" class="admin-ui-input" />
              <button type="button" id="bk2-pack-dryrun" class="admin-ui-action">${r("backupDryRunBtn")}\u2026</button>
              <button type="button" id="bk2-pack-apply" class="admin-ui-danger-btn" disabled title="${r("backupApplyDisabledTitle")}">${r("backupApplyBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row"><pre id="bk2-pack-diff" class="admin-backup-diff" hidden></pre></div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${r("backupSecRestoreAssets")}
              <span class="sub">${r("backupAssetRestoreNote")}</span>
            </span>
            <span class="val">
              <input id="bk2-assets-upload" type="file" accept=".tar.gz,application/gzip,application/x-gzip" class="admin-ui-input" />
              <button type="button" id="bk2-assets-dryrun" class="admin-ui-action">${r("backupDryRunBtn")}\u2026</button>
              <button type="button" id="bk2-assets-apply" class="admin-ui-danger-btn" disabled title="${r("backupApplyDisabledTitle")}">${r("backupApplyBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row"><pre id="bk2-assets-diff" class="admin-backup-diff" hidden></pre></div>
        </div>

        <div class="admin-ui-danger-label">${r("backupGroupDanger")}</div>
        <div class="admin-ui-group is-danger" data-zone="danger">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${r("backupSecClearHistory")}
              <span class="sub">${r("backupClearHistoryDesc")}</span>
            </span>
            <span class="val">
              <select id="bk2-clear-scope" class="admin-ui-select">
                <option value="all" selected>${r("backupClearScopeAll")}</option>
              </select>
              <button type="button" id="bk2-clear-history" class="admin-ui-danger-btn">${r("backupClearBtn")}\u2026</button>
            </span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${r("backupSecFactoryReset")}
              <span class="sub">${r("backupFactoryResetDesc")}</span>
            </span>
            <span class="val">
              <input id="bk2-factory-confirm" type="text" class="admin-ui-input" placeholder="reset" autocomplete="off" spellcheck="false" />
              <button type="button" id="bk2-factory-reset" class="admin-ui-danger-btn" disabled>${r("backupFactoryResetBtn")}\u2026</button>
            </span>
          </div>
        </div>
      </div>`}async function T(){try{let r=await fetch("/get_settings",{credentials:"same-origin"});if(!r.ok)throw new Error(r.status);let e=await r.json(),t=["password","token","secret","hash"],a={};Object.keys(e||{}).forEach(U=>{t.some(V=>U.toLowerCase().includes(V))||(a[U]=e[U])});let p=new Blob([JSON.stringify({exported_at:new Date().toISOString(),version:1,settings:a},null,2)],{type:"application/json"}),C=URL.createObjectURL(p),I=new Date().toISOString().replace(/[:.]/g,"-"),F=document.createElement("a");F.href=C,F.download="danmu-settings-"+I+".json",document.body.appendChild(F),F.click(),F.remove(),setTimeout(()=>URL.revokeObjectURL(C),4e3),window.showToast&&showToast(ServerI18n.t("backupSettingsSnapshotDownloaded"),!0)}catch(r){console.error("Settings snapshot error:",r),window.showToast&&showToast(ServerI18n.t("backupSnapshotFailed"),!1)}}let M=null;function x(){M=null;let r=document.getElementById("bk2-settings-apply");r&&(r.disabled=!0,r.title=ServerI18n.t("backupApplyDisabledTitle"))}async function B(){let r=document.getElementById("bk2-settings-upload"),e=document.getElementById("bk2-settings-diff"),t=document.getElementById("bk2-settings-apply"),a=r&&r.files&&r.files[0];if(!a){x(),window.showToast&&showToast(ServerI18n.t("backupSelectJsonFirst"),!1);return}try{let p=await a.text(),C=JSON.parse(p),I=C.settings||C;if(!I||typeof I!="object"||Array.isArray(I))throw new Error(ServerI18n.t("backupSettingsMustBeObject"));let F=await fetch("/get_settings",{credentials:"same-origin"}),U=F.ok?await F.json():{},V=[];new Set([...Object.keys(U),...Object.keys(I)]).forEach(W=>{let R=JSON.stringify(U[W]),h=JSON.stringify(I[W]);R!==h&&(R===void 0?V.push("+ "+W+": "+h):h===void 0?V.push("- "+W+": "+R):V.push("~ "+W+": "+R+" \u2192 "+h))}),e.textContent=V.length?V.join(`
`):ServerI18n.t("backupNoDiff"),e.hidden=!1,M=I,t&&(t.disabled=!1,t.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast&&showToast(ServerI18n.t("backupDiffCount",{n:V.length}),!0)}catch(p){console.error("Dry-run error:",p),x(),e.textContent=ServerI18n.t("backupParseFailedDetail",{msg:p&&p.message?p.message:String(p)}),e.hidden=!1,window.showToast&&showToast(ServerI18n.t("backupParseFailed"),!1)}}async function $(){let r=document.getElementById("bk2-settings-diff"),e=document.getElementById("bk2-settings-apply");if(!M){window.showToast&&showToast(ServerI18n.t("backupDryRunFirst"),!1);return}if(await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplySettingsConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreSettings"),severity:"danger",body:ServerI18n.t("backupApplySettingsConfirmBody"),confirmLabel:ServerI18n.t("backupApplyBtn")}))try{let a=await window.csrfFetch("/admin/settings/restore",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings:M})}),p=await a.json().catch(()=>({}));if(!a.ok){r&&(r.hidden=!1,r.textContent=ServerI18n.t("backupApplyFailedDetail",{details:JSON.stringify(p.details||p,null,2)})),window.showToast&&showToast(ServerI18n.t("backupSettingsApplyFailed"),!1);return}r&&(r.hidden=!1,r.textContent=ServerI18n.t("backupApplyCompleteHeader")+`
Applied `+(p.applied||[]).length+" settings"),M=null,e&&(e.disabled=!0,e.title=ServerI18n.t("backupApplyDisabledTitle")),window.showToast&&showToast(ServerI18n.t("backupSettingsApplied"),!0)}catch(a){r&&(r.hidden=!1,r.textContent=ServerI18n.t("backupApplyErrorDetail",{msg:a&&a.message?a.message:String(a)})),window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}async function N(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("backupClearHistoryConfirmTitle"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("backupClearHistoryConfirmBody"),confirmLabel:ServerI18n.t("backupClearHistoryConfirmLabel")}))try{(await window.csrfFetch("/admin/history/clear",{method:"POST"})).ok?window.showToast&&showToast(ServerI18n.t("backupHistoryCleared"),!0):window.showToast&&showToast(ServerI18n.t("backupClearFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}function D(){let r=document.getElementById("bk2-factory-confirm"),e=document.getElementById("bk2-factory-reset");!r||!e||(r.addEventListener("input",()=>{let t=r.value.trim()==="reset";e.classList.toggle("is-ready",t),e.disabled=!t}),e.addEventListener("click",_))}async function _(){let r=document.getElementById("bk2-factory-confirm"),e=document.getElementById("bk2-factory-reset");if((r?.value||"").trim()!=="reset"){window.showToast&&showToast(ServerI18n.t("backupEnterResetToConfirm"),!1);return}if(await window.HudConfirm?.open({icon:"\u2298",title:"Factory reset",subtitle:ServerI18n.t("cfmSubFactoryReset"),severity:"danger",body:ServerI18n.t("backupFactoryResetConfirmBody"),confirmLabel:ServerI18n.t("backupFactoryResetConfirmLabel")}))try{e&&(e.disabled=!0);let a=await window.csrfFetch("/admin/backup/factory-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:"reset"})}),p=await a.json().catch(()=>({}));if(!a.ok||!p.ok){window.showToast&&showToast(ServerI18n.t("backupFactoryResetFailed"),!1),e&&(e.disabled=!1);return}r&&(r.value=""),e&&(e.classList.remove("is-ready"),e.disabled=!0),window.showToast&&showToast(ServerI18n.t("backupFactoryResetDone"),!0),E()}catch{e&&(e.disabled=!1),window.showToast&&showToast(ServerI18n.t("backupFactoryResetNetworkError"),!1)}}function y(){document.getElementById("bk2-settings-download")?.addEventListener("click",T),document.getElementById("bk2-settings-dryrun")?.addEventListener("click",B),document.getElementById("bk2-settings-apply")?.addEventListener("click",$),document.getElementById("bk2-clear-history")?.addEventListener("click",N),document.getElementById("bk2-pack-export")?.addEventListener("click",A),document.getElementById("bk2-pack-dryrun")?.addEventListener("click",d),document.getElementById("bk2-pack-apply")?.addEventListener("click",l),document.getElementById("bk2-assets-export")?.addEventListener("click",O),document.getElementById("bk2-assets-dryrun")?.addEventListener("click",i),document.getElementById("bk2-assets-apply")?.addEventListener("click",s),D(),E(),L()}let b=null,P=null;async function E(){let r=document.getElementById("bk2-pack-summary");if(r)try{let e=await fetch("/admin/backup/manifest",{credentials:"same-origin"});if(!e.ok){r.textContent=ServerI18n.t("backupPreviewUnavailable");return}let t=await e.json(),a=(t.total_bytes/(1024*1024)).toFixed(2);r.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:t.file_count||0,mb:a})}catch{r.textContent=ServerI18n.t("backupPreviewFailedNetwork")}}function A(){let r=document.getElementById("bk2-pack-include-credentials")?.checked;window.location.href="/admin/backup/export"+(r?"?include_credentials=1":""),window.showToast?.(ServerI18n.t("backupDownloadingFullSnapshot"),!0)}async function L(){let r=document.getElementById("bk2-assets-summary");if(r)try{let e=await fetch("/admin/backup/assets/manifest",{credentials:"same-origin"});if(!e.ok){r.textContent=ServerI18n.t("backupAssetPreviewUnavailable");return}let t=await e.json(),a=(t.total_bytes/(1024*1024)).toFixed(2);r.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:t.file_count||0,mb:a})}catch{r.textContent=ServerI18n.t("backupAssetPreviewFailedNetwork")}}function O(){window.location.href="/admin/backup/assets/export",window.showToast?.(ServerI18n.t("backupDownloadingAssetPack"),!0)}let S={unsafe_path:"backupSkipUnsafePath",not_backup_file:"backupSkipNotBackupFile",admin_password:"backupSkipAdminPassword",read_failed:"backupSkipReadFailed",plugin_upload_disabled:"backupSkipPluginUploadDisabled",webhook_no_credentials:"backupSkipWebhookNoCredentials",webhook_invalid:"backupSkipWebhookInvalid",credential_invalid:"backupSkipCredentialInvalid",webhook_store_mismatch:"backupSkipWebhookStoreMismatch"},g={webhook_updated:"backupMergeWebhookUpdated",webhook_kept:"backupMergeWebhookKept",unreadable_file_kept:"backupMergeUnreadableKept",fire_token_legacy_ignored:"backupMergeFireTokenLegacy",ws_auth_turned_off:"backupMergeWsAuthOff"};function m(r){return!r||!r.length?[]:[""].concat(ServerI18n.t("backupMergedHeader")).concat(r.map(e=>{let t=e&&g[e.code];return"  "+e.path+" \u2014 "+(t?ServerI18n.t(t):e.reason)}))}function w(r){return(r||[]).map(e=>{let t=e&&S[e.code];return"  "+e.path+" \u2014 "+(t?ServerI18n.t(t):e.reason)})}async function d(){let e=document.getElementById("bk2-pack-upload")?.files?.[0];if(!e){window.showToast?.(ServerI18n.t("backupSelectTarGzFirst"),!1);return}if(e.size>16*1024*1024){window.showToast?.(ServerI18n.t("backupFileOver16MB"),!1);return}let t=new FormData;t.append("file",e);let a=document.getElementById("bk2-pack-diff"),p=document.getElementById("bk2-pack-apply");try{let C=await window.csrfFetch("/admin/backup/import?dry_run=true",{method:"POST",body:t}),I=await C.json().catch(()=>({}));if(!C.ok||!I.ok){a&&(a.hidden=!1,a.textContent=ServerI18n.t("backupValidateFailedDetail",{details:JSON.stringify(I.errors||I,null,2)})),window.showToast?.(ServerI18n.t("backupDryRunFailed"),!1),p&&(p.disabled=!0),b=null;return}if(a){a.hidden=!1;let F=[],U=I.manifest||{};F.push("manifest version: "+(U.version||"?")),F.push("generated_at: "+(U.generated_at?new Date(U.generated_at*1e3).toISOString():"\u2014")),I.credentials==="omitted"&&F.push(ServerI18n.t("backupCredentialsKept")),F.push(""),I.session_rules>0&&F.push(ServerI18n.t("backupSessionRulesNote",{n:I.session_rules})),F.push("Will write "+(I.members?.length||0)+" files:"),(I.members||[]).forEach(V=>{F.push("  "+V.label+"/"+V.path.split("/").slice(1).join("/")+" ("+(V.size||0)+" B)")}),I.skipped?.length&&(F.push(""),F.push("Skipped "+I.skipped.length+" entries:"),F.push(...w(I.skipped))),F.push(...m(I.merged)),a.textContent=F.join(`
`)}b=e,p&&(p.disabled=!1,p.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupDryRunPassedCount",{n:I.members?.length||0}),!0)}catch(C){window.showToast?.(ServerI18n.t("backupDryRunErrorDetail",{msg:C.message||""}),!1)}}async function l(){if(!b){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyFullPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestorePack"),severity:"danger",body:ServerI18n.t("backupApplyFullPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyPackConfirmLabel")}))return;let e=new FormData;e.append("file",b);try{let a=await(await window.csrfFetch("/admin/backup/import",{method:"POST",body:e})).json().catch(()=>({})),p=document.getElementById("bk2-pack-diff");if(p){p.hidden=!1;let C=[];a.ok?(C.push("\u2713 "+ServerI18n.t("backupApplyCompleteHeader")),C.push(""),C.push("Applied "+(a.applied||0)+" files"),a.restart_required&&C.push("\u26A0 "+ServerI18n.t("backupRestartRequired")),a.session_rules>0&&C.push(ServerI18n.t("backupSessionRulesNote",{n:a.session_rules})),a.skipped?.length&&(C.push("Skipped "+a.skipped.length+" entries:"),C.push(...w(a.skipped))),C.push(...m(a.merged))):(C.push("\u2717 "+ServerI18n.t("backupApplyFailedHeader")),a.restart_required&&C.push(ServerI18n.t("backupRestartRequired")),C.push(JSON.stringify(a.errors||a,null,2))),p.textContent=C.join(`
`)}if(a.ok){let C=a.restart_required?"backupPackAppliedRestartHint":"backupPackApplied";window.showToast?.(ServerI18n.t(C,{n:a.applied}),!0),b=null;let I=document.getElementById("bk2-pack-apply");I&&(I.disabled=!0)}else window.showToast?.(ServerI18n.t("backupApplyFailedHeader"),!1)}catch(t){window.showToast?.(ServerI18n.t("backupApplyErrorToast",{msg:t.message||""}),!1)}}async function i(){let e=document.getElementById("bk2-assets-upload")?.files?.[0];if(!e){window.showToast?.(ServerI18n.t("backupSelectAssetTarGzFirst"),!1);return}if(e.size>64*1024*1024){window.showToast?.(ServerI18n.t("backupAssetPackOver64MB"),!1);return}let t=new FormData;t.append("file",e);let a=document.getElementById("bk2-assets-diff"),p=document.getElementById("bk2-assets-apply");try{let C=await window.csrfFetch("/admin/backup/assets/import?dry_run=true",{method:"POST",body:t}),I=await C.json().catch(()=>({}));if(!C.ok||!I.ok){a&&(a.hidden=!1,a.textContent=ServerI18n.t("backupAssetValidateFailedDetail",{details:JSON.stringify(I.errors||I,null,2)})),window.showToast?.(ServerI18n.t("backupAssetDryRunFailed"),!1),p&&(p.disabled=!0),P=null;return}if(a){a.hidden=!1;let F=[],U=I.manifest||{};F.push("manifest version: "+(U.version||"?")),F.push("generated_at: "+(U.generated_at?new Date(U.generated_at*1e3).toISOString():"\u2014")),F.push(""),F.push("Will write "+(I.members?.length||0)+" asset files:"),(I.members||[]).forEach(V=>{F.push("  "+V.path+" ("+(V.size||0)+" B)")}),I.skipped?.length&&(F.push(""),F.push("Skipped "+I.skipped.length+" entries:"),I.skipped.forEach(V=>F.push("  "+V.path+" \u2014 "+V.reason))),a.textContent=F.join(`
`)}P=e,p&&(p.disabled=!1,p.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupAssetDryRunPassedCount",{n:I.members?.length||0}),!0)}catch(C){window.showToast?.(ServerI18n.t("backupAssetDryRunErrorDetail",{msg:C.message||""}),!1)}}async function s(){if(!P){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyAssetPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreAssets"),severity:"danger",body:ServerI18n.t("backupApplyAssetPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyAssetPackConfirmTitle")}))return;let e=new FormData;e.append("file",P);try{let a=await(await window.csrfFetch("/admin/backup/assets/import",{method:"POST",body:e})).json().catch(()=>({})),p=document.getElementById("bk2-assets-diff");if(p){p.hidden=!1;let C=[];a.ok?(C.push("\u2713 "+ServerI18n.t("backupAssetApplyCompleteHeader")),C.push(""),C.push("Applied "+(a.applied||0)+" files"),a.skipped?.length&&C.push("Skipped "+a.skipped.length+" (see above)")):(C.push("\u2717 "+ServerI18n.t("backupAssetApplyFailedHeader")),C.push(JSON.stringify(a.errors||a,null,2))),p.textContent=C.join(`
`)}if(a.ok){window.showToast?.(ServerI18n.t("backupAssetPackApplied",{n:a.applied}),!0),P=null;let C=document.getElementById("bk2-assets-apply");C&&(C.disabled=!0),L()}else window.showToast?.(ServerI18n.t("backupAssetApplyFailedHeader"),!1)}catch(t){window.showToast?.(ServerI18n.t("backupAssetApplyErrorToast",{msg:t.message||""}),!1)}}function n(){let r=document.querySelector(".admin-dash-grid"),e=document.getElementById(c);if(!r||!e)return;let t=(r.dataset.activeLeaf||r.dataset.activeRoute)==="backup";e.style.display=t?"":"none",!(!t||e.dataset.bound)&&(e.dataset.bound="1",y())}function o(){let r=document.getElementById("settings-grid");!r||document.getElementById(c)||(r.insertAdjacentHTML("beforeend",f()),n())}function u(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",o),document.addEventListener("admin-route-applied",n),o())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",u):u()})()});var cn=be(()=>{(function(){let c=f=>ServerI18n.t(f);function v(f,T,{act:M,order:x="votes",spotlight:B,liked:$=new Set,find:N="",unanswered:D=!1}){let _=B!==void 0,y=JSON.stringify([T,x,B,[...$],N,D,document.documentElement.lang]);if(f._snapshot===y)return;let b=f.contains(document.activeElement)&&document.activeElement.dataset.control;f._snapshot=y,f.replaceChildren();let P=T.filter(A=>_&&A.id===B||(!D||A.state!=="answered")&&(!N||A.text.toLowerCase().includes(N)));P.length||(f.textContent=T.length?ServerI18n.t("liveFeedNoMatches"):c("stageEmpty")),P.sort((A,L)=>_&&(L.id===B)-(A.id===B)||L.pinned-A.pinned||(A.state==="answered")-(L.state==="answered")||(x==="votes"?L.votes-A.votes:0)||L.created-A.created);for(let A of P){let m=function(w,d,l=!1){let i=document.createElement("button");i.type="button",i.dataset.control=A.id+d,i.textContent=w,i.disabled=l,i.onclick=()=>M(A.id,d,T),g.appendChild(i)};var E=m;let L=document.createElement("article"),O=document.createElement("strong");O.textContent=A.text;let S=document.createElement("small");_&&A.id===B&&(L.className="is-projected"),S.textContent=[_&&A.id===B&&c("stageOnAir"),A.pinned&&c("stagePinned"),A.source==="slido"&&"Slido",A.state!=="open"&&c("stage"+A.state),A.copies>1&&"\xD7 "+A.copies].filter(Boolean).join(" \xB7 "),L.append(O,S);let g=document.createElement("div");g.className="stage-line",_?(g.append(c("stageLikes")+" "+A.votes),m(c(A.pinned?"stageUnpin":"stagePin"),"pin"),m(c(B===A.id?"stageHide":"stageProject"),"project"),A.state!=="answered"&&m(c("stageanswered"),"answered"),A.state!=="later"&&m(c("stagelater"),"later"),A.state!=="open"&&m(c("stageReopen"),"open"),T.length>1&&m(c("stageMerge"),"merge")):m(c($.has(A.id)?"stageLiked":"stageLike")+" \xB7 "+A.votes,"vote",$.has(A.id)||A.state==="answered"),L.append(g),f.append(L)}b&&Array.from(f.querySelectorAll("button")).find(A=>A.dataset.control===b)?.focus({preventScroll:!0})}window.StageBoard={render:v}})()});var un=be(()=>{(function(){let c=x=>ServerI18n.t(x),v=(x,B,$=!1)=>`<button type="button" data-stage="${x}" class="admin-ui-action${$?" is-danger":""}">${c("stage"+B)}</button>`,f=(x,B)=>`<details><summary><span>${c("stage"+x)}</span><small data-summary="${x}"></small></summary>${B}</details>`;function T(){return`<div class="stage-tools" id="stage-tools">
      <div class="stage-line admin-bc-v4__secondary">
        <button type="button" class="admin-ui-action" data-bc-clear data-i18n="broadcastClearScreenBtn">${ServerI18n.t("broadcastClearScreenBtn")}</button>
        ${v("discard","Discard")}${v("stop","Stop",!0)}
      </div>
      ${f("Rehearsal",`<p data-practice-note>${c("stagePracticeNote")}</p>
        <div class="stage-line">${v("rehearse","Begin")}${v("finish","Finish")}</div>
        <div data-samples hidden>
          <input data-sample-text aria-label="${c("stageSample")}" maxlength="120" value="${c("stageSample")}">
          <div class="stage-line">
            <label>${c("stageCrowd")} <select data-count><option>1</option><option>10</option><option>30</option><option>50</option></select></label>
            <label>${c("stageSize")} <input data-size type="number" min="16" max="120" value="48"></label>
            <input type="color" aria-label="${c("stageColor")}" value="#ffffff" data-color>
            <label><input data-effect type="checkbox"> ${c("stageEffect")}</label>
            ${v("sample","SendTest")}
          </div>
        </div>`)}
      ${f("Announce",`<p data-notice-note hidden></p><textarea data-notice maxlength="500" rows="2" aria-label="${c("stageAnnounce")}"></textarea>
        <div class="stage-line">
          <select data-kind aria-label="${c("stageMode")}"><option value="scroll">${c("stageFollow")}</option>
            <option value="local">${c("stageLocal")}</option><option value="top_fixed">${c("stageFixed")}</option></select>
          <span data-length>0 / 500</span>${v("notice","SendNow")}
        </div>`)}
      ${f("Board",`<label><input type="checkbox" data-stage="questions"> ${c("stageCollect")}</label>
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
      ${f("Density",`<label><input type="checkbox" data-auto> ${c("stageAdaptive")}</label>
        <p>${c("stageDensityNote")}</p>
        <div class="stage-line"><label>${c("stageExpiry")} <input data-age type="number" min="5" max="60" value="60"></label>
        ${v("density","Apply")}</div>`)}
    </div>`}function M(x,B){let $=g=>x.querySelector(g),N=$("[data-notice]"),D=$('[data-stage="notice"]'),_=x.closest(".admin-broadcast-page").querySelector("[data-pressure]"),y,b=!1;function P(){$("[data-length]").textContent=N.value.length+" / 500",D.disabled=b||!y||y.stopped||y.stage.rehearsing||!N.value.trim()}N.addEventListener("input",P),P();async function E(g,m="control"){try{let w=await window.csrfFetch("/admin/broadcast/"+m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(g)});if(w.status===409)return window.showToast?.(c("stageChanged"),!1),B();if(!w.ok)throw new Error;m==="send"?(N.value.trim()===g.text&&(N.value=""),window.showToast?.(c("stageSent"),!0)):g.action==="density"&&window.showToast?.(c("stageDone"),!0)}catch{window.showToast?.(c("stageFailed"),!1)}await B()}async function A(g,m,w){let d=y?.control_version??null,l;if(m==="merge"){let i=document.createElement("select");if(i.className="admin-ui-select",i.setAttribute("aria-label",c("stageMergeInto")),w.filter(s=>s.id!==g).forEach(s=>i.add(new Option(s.text,s.id))),!await window.HudConfirm.open({title:c("stageMergeInto"),body:i,confirmLabel:c("stageMerge"),defaultFocus:"cancel"}))return;l=i.value}return E({action:"question",id:g,operation:m,target:l,expected_version:d})}x.addEventListener("click",async g=>{let m=g.target.closest("[data-stage]");if(!m||!y)return;let w=m.dataset.stage,d=y?.control_version??null;if((w==="stop"||w==="discard")&&!await window.HudConfirm.open({titleText:m.textContent,severity:"danger",bodyText:c(w==="stop"?"stageStopNote":"stageDiscardNote"),confirmLabel:m.textContent}))return;let l={action:w,expected_version:d};if(w==="notice"){let i=N.value.trim();if(!i||b)return;let s=$("[data-kind]").value;b=!0,P();try{await E({text:i,expected_version:d,layout:s==="local"?"scroll":s,localOnly:s==="local"},"send")}finally{b=!1,P()}return}w==="sample"&&Object.assign(l,{count:Number($("[data-count]").value),size:Number($("[data-size]").value),text:$("[data-sample-text]").value||c("stageSample"),color:$("[data-color]").value,effect:$("[data-effect]").checked}),w==="questions"&&(l.enabled=m.checked),w==="density"&&Object.assign(l,{enabled:$("[data-auto]").checked,seconds:Number($("[data-age]").value)}),m.disabled=!0;try{await E(l)}finally{m.disabled=!1,y&&S(y)}});function L(){if(!y)return;let g=y.stage;window.StageBoard.render($(".stage-list"),g.questions,{act:A,order:$("[data-sort]").value,spotlight:g.spotlight,find:$("[data-find]").value.trim().toLowerCase(),unanswered:$("[data-unanswered]").checked})}$("[data-sort]").onchange=L,$("[data-find]").oninput=L,$("[data-unanswered]").onchange=L;let O;function S(g){if(!g?.stage)return;y=g;let m=g.stage,w=m.pending,d=g.queue_size+w.count;_.textContent=[g.stopped?c("stageStopped"):m.rehearsing?c("stageRehearsal"):"",m.confirmed!=null?c("stageConfirmed")+" "+m.confirmed+" / "+g.overlay_count:"",c("stageWaiting")+" "+d,w.count>(w.expiring||0)?c("stageEstimate")+" "+w.seconds+" s":"",w.expiring?c("stageExpiring")+" "+w.expiring:"",c("stageActive")+" "+w.active+" / "+(w.cap||"\u221E")].filter(Boolean).join(" \xB7 ");let l=_.closest(".admin-broadcast-page")?.querySelector("[data-bc-lost]");l&&(l.hidden=!w.lost,w.lost&&(l.querySelector("[data-bc-lost-text]").textContent=ServerI18n.t("stageLost",{n:w.lost}))),$('[data-stage="discard"]').disabled=!d,$('[data-stage="stop"]').disabled=!!g.stopped,$('[data-stage="rehearse"]').hidden=m.rehearsing,$('[data-stage="rehearse"]').disabled=!!g.stopped||!g.overlay_count||g.session?.status==="live",$('[data-stage="finish"]').hidden=!m.rehearsing,$("[data-samples]").hidden=!m.rehearsing,P();let i=g.stopped?c("stageStopped"):g.session?.status==="live"?c("stageLiveNote"):g.overlay_count?"":ServerI18n.t("uiDisplayNoClients");$("[data-practice-note]").textContent=!m.rehearsing&&i||c("stagePracticeNote");let s=g.stopped?c("stageStopped"):m.rehearsing?c("stageRehearsal"):g.mode==="standby"?c("stageStandbyNotice"):"";$("[data-notice-note]").hidden=!s,$("[data-notice-note]").textContent=s,$('[data-summary="Board"]').textContent=m.questions_enabled?(m.spotlight?c("stageOnAir")+" \xB7 ":"")+m.questions.length:ServerI18n.t("notifStateDisabled"),$('[data-summary="Density"]').textContent=m.adaptive?m.max_age+" s":ServerI18n.t("notifStateDisabled"),$('[data-stage="questions"]').checked=m.questions_enabled,$("[data-questions]").hidden=!m.questions_enabled;let n=$("[data-board-full]");if(n){let o=Number(m.questions_dropped)||0,u=(m.questions||[]).length>=(m.questions_max||200);n.hidden=!(m.questions_enabled&&o>0&&u),n.hidden||(n.textContent=ServerI18n.t("stageBoardFull",{max:m.questions_max||200,n:o}))}O!==String(m.adaptive)+m.max_age&&($("[data-auto]").checked=m.adaptive,$("[data-age]").value=m.max_age,O=String(m.adaptive)+m.max_age),L()}return S}window.AdminStage={template:T,bind:M}})()});var mn=be(()=>{(function(){"use strict";let c="admin-broadcast-v2-page",v="/admin/broadcast/status",f="/admin/broadcast/toggle",T={mode:null},M=0,x=null,B,$,N;async function D(){let e=++M;try{let t=await fetch(v,{credentials:"same-origin"});if(!t.ok)return!1;let a=await t.json();return e!==M||!["live","standby"].includes(a.mode)?!1:(x=a.session||null,T=a,B?.(a),Number.isInteger(a.overlay_count)&&a.overlay_count>=0?N=a.overlay_count:_(e),y(),s(),!0)}catch{return!1}}async function _(e){let t=null;try{let a=await fetch("/overlay_status",{credentials:"same-origin"});if(a.ok){let p=(await a.json()).overlay_count;Number.isInteger(p)&&p>=0&&(t=p)}}catch{}e===M&&(N=t,y(),s())}function y(){document.dispatchEvent(new CustomEvent("admin-overlay-state",{detail:{session:x,live:T.mode==null?null:T.mode==="live",count:N,lost:T.stage?.pending?.lost??null}}))}async function b(e,t){try{let a=await window.csrfFetch(f,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:e,...t})});if(!a.ok){if(a.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),!1;let p=await a.json().catch(()=>({}));throw new Error(p&&p.error?p.error:`HTTP ${a.status}`)}return T={...T,...await a.json(),stopped:!1},B?.(T),M+=1,y(),!0}catch(a){return console.warn("[admin-broadcast] toggle failed:",a),window.showToast&&window.showToast(ServerI18n.t("broadcastToastToggleFailed",{msg:a&&a.message||""}),!1),!1}}function P(e,t){let a=e==null?"uiDisplayUnknown":e?t>0?"uiDisplayOn":"uiDisplayEnabled":"uiDisplayOff",p=t==null?ServerI18n.t("uiDisplayCountUnknown"):t===0?ServerI18n.t("uiDisplayNoClients"):ServerI18n.t("setupWizardReadyDisplayOk",{n:t});return ServerI18n.t(a)+" \xB7 "+p}function E(e){return e?"broadcastBigPause":"broadcastBigResume"}async function A(e){let t=e?"standby":"live";if(!await D()||T.mode!==t||T.stage?.rehearsing)return window.showToast?.(ServerI18n.t("stageFailed"),!1),!1;let a={expected:t,expected_version:T.control_version},p=!!T.stopped,C=T.queue_size+(T.stage?.pending?.count||0);if(e&&(C||T.stopped)){let F=document.createElement("select");if(F.className="admin-ui-select",F.setAttribute("aria-label",ServerI18n.t("stageWaiting")),F.add(new Option(ServerI18n.t("stageKeep")+" \xB7 "+C,"play")),F.add(new Option(ServerI18n.t("stageDiscard"),"discard")),!await window.HudConfirm?.open({titleText:ServerI18n.t("stageResume"),body:C?F:ServerI18n.t("stageStopped"),confirmLabel:ServerI18n.t("stageResume")}))return!1;a.discard=F.value==="discard",a.resume=p}let I=await b(e?"live":"standby",a);return I||await D(),I&&window.showToast&&window.showToast(ServerI18n.t(e?"broadcastToastResumed":"broadcastToastPaused"),!0),s(),I}async function L(){return await D()?A(T.mode!=="live"):(window.showToast?.(ServerI18n.t("uiDisplayUnknown"),!1),!1)}async function O(){if(!T.control_version&&!await D()){window.showToast?.(ServerI18n.t("stageFailed"),!1);return}let e=T.control_version??null;if(await window.HudConfirm?.open({icon:"\u232B",title:ServerI18n.t("broadcastClearModalTitle"),subtitle:ServerI18n.t("cfmSubClearScreen"),severity:"danger",body:ServerI18n.t("broadcastClearModalBody"),confirmLabel:ServerI18n.t("broadcastClearScreenBtn")}))try{let a=await window.csrfFetch("/admin/overlay/clear",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_version:e})});if(a.status===409){window.showToast?.(ServerI18n.t("stageChanged"),!1),await D();return}a.ok?window.showToast&&showToast(ServerI18n.t("broadcastToastCleared"),!0):window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailedHttp",{status:a.status}),!1)}catch{window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailed"),!1)}}window.AdminOverlayControl={setDisplay:A,toggleDisplay:L,clearScreen:O,statusText:P,toggleKey:E};function S(){let e=t=>ServerI18n.t(t);return`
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
              <a class="admin-bc-v5__session-link" href="#/sessions"
                 data-i18n="broadcastManageSessionsLink">${e("broadcastManageSessionsLink")}</a>
            </div>
          </div>
        </div>
      </div>`}let g=0,m=!1,w=0,d=3e4;function l(){$&&window.EventSource&&$.readyState===window.EventSource.OPEN&&Date.now()-w<d||i()}async function i(){if(!m){m=!0,w=Date.now();try{!await D()&&T.mode==null&&(N=null,s())}finally{m=!1}}}function s(){let e=document.getElementById(c);if(!e)return;let t=T.mode==null?null:T.mode==="live",a=t&&N>0?"live":t===!1?"standby":"unavailable",p=(W,R)=>{W&&W.textContent!==R&&(W.textContent=R)};e.dataset.bcState=a;let C=e.querySelector("[data-bc-statedot]");C&&(C.dataset.state=a);let I=e.querySelector("[data-bc-statelabel]");I&&(p(I,P(t,N)),I.dataset.state=a);let F=e.querySelector("[data-bc-big]");F&&(F.disabled=t==null||!!T.stage?.rehearsing,F.dataset.i18n=F.disabled?N===void 0?"loading":"uiDisplayRetrying":E(t),T.stage?.rehearsing&&(F.dataset.i18n="stageRehearsal"),T.stopped&&(F.dataset.i18n="stageResume"),p(F,ServerI18n.t(F.dataset.i18n)));let U=x||{},V=!!(U.id||U.name),oe=e.querySelector("[data-bc-session-ctx]");oe&&(oe.hidden=!V),V&&p(e.querySelector("[data-bc-session-id]"),String(U.name||U.id))}function n(){let e=document.getElementById(c);e&&(B=window.AdminStage?.bind(e.querySelector("#stage-tools"),D),e.querySelector("[data-bc-big]")?.addEventListener("click",()=>A(T.mode!=="live")),e.querySelector("[data-bc-clear]")?.addEventListener("click",O))}function o(){let e=document.getElementById(c),t=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf,a=t==="overlay"||t==="broadcast";if(!document.hidden&&e&&(a||t==="live")?!$&&window.EventSource&&($=new EventSource("/admin/broadcast/events"),$.onmessage=i):$&&($.close(),$=null),e&&(e.style.display=a?"":"none"),!a&&t!=="live"||!e||document.hidden){clearInterval(g),g=0;return}s(),!g&&(i(),g=setInterval(l,5e3))}function u(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("afterbegin",S()),n(),o())}function r(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",u),document.addEventListener("admin-route-applied",o),document.addEventListener("visibilitychange",o),u())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r):r()})()});var pn=be(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(X,ae){return window.ServerI18n?window.ServerI18n.t(X,ae):X}let f=["keyword","regex","rate_limit","fingerprint"],T={keyword:"ulWord",regex:"ulRegex",rate_limit:"ulRate",fingerprint:"blkMatchFingerprint"},M=["block","replace","allow","review"],x={block:"fltActBlock",replace:"fltActReplace",allow:"fltActAllow",review:"fltActReview"},B={keyword:["block","allow","review"],regex:["block","replace","allow","review"],rate_limit:["block"],fingerprint:["block"]},$={keyword:"modAddWordPlaceholder",regex:"blkPhRegex",rate_limit:"blkPhRate",fingerprint:"blkPhFingerprint"},N=[{value:"permanent",key:"msgDrawerPermanent"},{value:"session",key:"blkLifeSession"},{value:"3600",key:"msgDrawerDurationHour1"},{value:"86400",key:"msgDrawerDurationHour24"},{value:"604800",key:"msgDrawerDurationDay7"}];function D(X){switch(X.type){case"word":return{match:"keyword",action:"block"};case"keyword":return{match:"keyword",action:X.action};case"replace":return{match:"regex",action:"replace"};case"regex":return{match:"regex",action:X.action};case"rate_limit":return{match:"rate_limit",action:"block"};case"fingerprint":return{match:"fingerprint",action:"block"};default:return{match:"keyword",action:X.action||"block"}}}function _(X,ae){return X==="keyword"?ae==="block"?"word":"keyword":X==="regex"?ae==="replace"?"replace":"regex":X}function y(X){return X==="permanent"||X==="session"?{lifetime:X}:X==="keep"?{lifetime:"timed"}:{lifetime:"timed",duration_sec:parseInt(X,10)}}function b(X){let ae=new Date(X*1e3),G=de=>String(de).padStart(2,"0"),Y=`${G(ae.getHours())}:${G(ae.getMinutes())}`,ee=new Date;return ae.toDateString()===ee.toDateString()?Y:`${ae.getMonth()+1}/${ae.getDate()} ${Y}`}function P(X){return X.lifetime==="session"?v("blkLifeSession"):X.lifetime==="timed"&&X.expires_at?v("blkLifeUntil",{time:b(X.expires_at)}):v("msgDrawerPermanent")}function E(X){return X.type==="rate_limit"?v("blkRateSummary",{n:X.max_count||5,s:X.window_sec||60}):X.type==="replace"?`${X.pattern}  \u2192  ${X.replacement||""}`:X.pattern}let A=[{id:"url",key:"fltPresetUrl",pattern:"https?://[^\\s]+",action:"block"},{id:"allcaps",key:"fltPresetAllcaps",pattern:"^(?-i:(?!.*[a-z])(?=.*[A-Z][A-Z][A-Z])(?:.*?[A-Z]){8})",action:"review"},{id:"repeat",key:"fltPresetRepeat",pattern:"(.)\\1{6,}",action:"review"},{id:"emojionly",key:"blkPresetEmojiOnly",pattern:"^(?!\\s*$)(?:[\\U0001F000-\\U0001FAFF]\\uFE0F?|[\\u231A\\u231B\\u23E9-\\u23EC\\u23F0\\u23F3\\u25FD\\u25FE\\u2614\\u2615\\u2648-\\u2653\\u267F\\u2693\\u26A1\\u26AA\\u26AB\\u26BD\\u26BE\\u26C4\\u26C5\\u26CE\\u26D4\\u26EA\\u26F2\\u26F3\\u26F5\\u26FA\\u26FD\\u2705\\u270A\\u270B\\u2728\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2795-\\u2797\\u27B0\\u27BF\\u2B1B\\u2B1C\\u2B50\\u2B55]|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u21AA\\u2300-\\u23FF\\u25AA-\\u25FE\\u2600-\\u27BF\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299]\\uFE0F|[0-9#*]\\uFE0F?\\u20E3|\\u200D|\\s)+$",action:"block"}];function L(X,ae){return ae.find(G=>G.type==="regex"&&G.pattern===X.pattern&&G.action===X.action)}let O=[],S="all",g=null,m=!1,w=new Set,d=0,l=0,i=!0;function s(X,ae,G){return X.map(Y=>`<option value="${c(Y)}"${Y===G?" selected":""}>${c(ae(Y))}</option>`).join("")}function n(){return`
      <div id="sec-blacklist" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${c(v("modBlockedWordsTitle"))}</h2>
        </div>

        <div class="admin-block-add" data-block-add>
          <div class="admin-mod-addrow">
            <input type="text" id="blockRuleInput" class="admin-ui-input admin-ui-grow"
              placeholder="${c(v("modAddWordPlaceholder"))}" aria-label="${c(v("ulPattern"))}" />
            <button id="blockRuleSubmit" type="button" class="admin-ui-action is-primary admin-filter-action">${c(v("modAddWordBtn"))}</button>
            <button id="blockRuleCancel" type="button" class="admin-ui-action admin-filter-action" hidden>${c(v("cancel"))}</button>
          </div>
          <div class="admin-block-options">
            <select id="blockRuleMatch" class="admin-ui-select" aria-label="${c(v("blkMatchLabel"))}">
              ${s(f,X=>v(T[X]),"keyword")}
            </select>
            <select id="blockRuleAction" class="admin-ui-select" aria-label="${c(v("blkActionLabel"))}">
              ${s(M,X=>v(x[X]),"block")}
            </select>
            <select id="blockRuleLifetime" class="admin-ui-select" aria-label="${c(v("blkLifetimeLabel"))}">
              ${N.map(X=>`<option value="${X.value}">${c(v(X.key))}</option>`).join("")}
            </select>
            <input type="text" id="blockRuleReplacement" class="admin-ui-input" hidden
              placeholder="${c(v("fltColReplacement"))}" aria-label="${c(v("fltColReplacement"))}" />
            <label class="admin-block-num" data-block-rate hidden>
              <span>${c(v("fltColMaxCount"))}</span>
              <input type="number" id="blockRuleMaxCount" class="admin-ui-input" value="5" min="1" max="100" />
            </label>
            <label class="admin-block-num" data-block-rate hidden>
              <span>${c(v("fltColWindowSec"))}</span>
              <input type="number" id="blockRuleWindowSec" class="admin-ui-input" value="60" min="1" max="3600" />
            </label>
          </div>
          <p id="blockRulePreview" class="admin-block-preview" aria-live="polite"></p>
        </div>

        <div class="admin-flt-v4__quick" data-flt-quick>
          ${A.map(X=>`
            <button type="button" class="admin-flt-v4__qchip" data-flt-quick-id="${X.id}" aria-pressed="false">
              <span class="admin-flt-v4__qchip-toggle"><span class="admin-flt-v4__qchip-knob"></span></span>
              <span class="admin-flt-v4__qchip-label">${c(v(X.key))}</span>
            </button>`).join("")}
        </div>

        <div class="admin-block-listhead">
          <span class="admin-ui-seg" id="blockRuleScope" role="tablist">
            ${["all"].concat(f).map(X=>`
              <button type="button" class="seg-item${X==="all"?" is-active":""}" data-scope="${X}">
                ${c(v(X==="all"?"fltChipAll":T[X]))}
                <span class="admin-block-scope-count" data-scope-count="${X}">0</span>
              </button>`).join("")}
          </span>
          <button id="blockRuleClearSession" type="button" class="admin-ui-chip" hidden>${c(v("blkClearSession"))}</button>
        </div>
        <div class="admin-ui-group" data-block-list-group>
          <div id="blockRuleList" class="admin-mod-wordlist"></div>
        </div>
        <div data-block-empty hidden></div>

        <details class="admin-dsp2-fold" id="blockRuleMore">
          <summary>${c(v("blkMoreTitle"))}</summary>
          <div class="admin-block-more">
            <label class="admin-block-num">
              <span>${c(v("uiColPriority"))} \xB7 ${c(v("fltPriorityTail"))}</span>
              <input type="number" id="blockRulePriority" class="admin-ui-input" value="0" min="0" max="9999" />
            </label>
            <div class="admin-mod-addrow">
              <input id="filterTestText" type="text" class="admin-ui-input admin-ui-grow"
                placeholder="${c(v("sampleText"))}" aria-label="${c(v("sampleText"))}" />
              <button id="filterTestBtn" type="button" class="admin-ui-action admin-filter-action">${c(v("testBtn"))}</button>
            </div>
            <div id="filterTestResult" class="admin-block-test-result" aria-live="polite"></div>
          </div>
        </details>

        <details class="admin-dsp2-fold" id="blockRuleLog">
          <summary>${c(v("fltLiveLog"))}</summary>
          <div class="hud-console-body" id="filterLiveLog"></div>
        </details>
      </div>`}function o(X){let ae=D(X),G=c(X.id);return`
      <div class="hud-rule-row admin-block-row${X.enabled?"":" is-off"}" data-rule-id="${G}" data-rule-type="${c(X.type)}"
        style="${X.enabled?"":"opacity:0.45"}">
        <span class="admin-block-row__pattern">${c(E(X))}</span>
        <span class="admin-block-row__meta">
          <span>${c(v(T[ae.match]))}</span>
          <span class="admin-block-row__action" data-action="${c(ae.action)}">${c(v(x[ae.action]||"fltActBlock"))}</span>
          <span>${c(P(X))}</span>
          ${X.timeouts?`<span class="admin-block-row__warn" title="${c(v("blkTimedOutHint"))}">${c(v("blkTimedOut",{n:X.timeouts}))}</span>`:""}
        </span>
        <label class="admin-block-row__toggle" title="${c(X.enabled?v("enabled"):v("disabled"))}">
          <input type="checkbox" class="sr-only filter-toggle-cb" data-rule-id="${G}" ${X.enabled?"checked":""} />
          <span class="admin-filter-toggle-dot ${X.enabled?"is-on":"is-off"}"></span>
        </label>
        <button class="admin-ui-chip block-rule-edit" type="button" data-rule-id="${G}">${c(v("blkEdit"))}</button>
        <button class="filter-delete-btn" type="button" data-rule-id="${G}" title="${c(v("deleteRule"))}" aria-label="${c(v("deleteRule"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function u(){let X=document.getElementById("blockRuleList");if(!X)return;let ae={all:O.length,keyword:0,regex:0,rate_limit:0,fingerprint:0};O.forEach(de=>{ae[D(de).match]+=1}),Object.keys(ae).forEach(de=>{let ke=document.querySelector(`[data-scope-count="${de}"]`);ke&&(ke.textContent=String(ae[de]))}),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("moderation","blacklist",O.length||"");let G=O.filter(de=>de.lifetime==="session").length,Y=document.getElementById("blockRuleClearSession");Y&&(Y.hidden=G===0);let ee=S==="all"?O:O.filter(de=>D(de).match===S);X.innerHTML=ee.map(o).join(""),r(ee.length===0),e()}function r(X){let ae=document.querySelector("[data-block-list-group]"),G=document.querySelector("[data-block-empty]");if(!(!ae||!G)&&(ae.hidden=X,G.hidden=!X,G.innerHTML="",!!X))if(window.AdminEmpty){let Y=window.AdminEmpty.renderCustom({icon:"\u2298",title:v("blkEmpty"),accent:"var(--color-ink-error)"});Y.dataset.emptyKind="filters",G.appendChild(Y)}else G.innerHTML=`<div class="admin-block-empty" data-empty-kind="filters">${c(v("blkEmpty"))}</div>`}function e(){A.forEach(X=>{let ae=document.querySelector(`[data-flt-quick-id="${X.id}"]`);if(!ae)return;let G=L(X,O),Y=!!G&&G.enabled!==!1;ae.classList.toggle("is-active",Y),ae.setAttribute("aria-pressed",Y?"true":"false")})}let t=0,a=new Map;async function p(){let X=++t;try{let ae=await window.csrfFetch("/admin/filters/list");if(!ae.ok)throw new Error("HTTP "+ae.status);let G=await ae.json();if(X!==t)return;O=Array.isArray(G.rules)?G.rules:[],a.forEach((Y,ee)=>{X>=Y&&a.delete(ee)}),i=G.session_live!==!1}catch(ae){if(X!==t)return;console.error("Failed to fetch block rules:",ae),window.showToast(v("fetchFiltersFailed"),!1)}u(),C()}function C(){let X=I("blockRuleLifetime");if(!X)return;let ae=X.querySelector('option[value="session"]'),G=i||!!(g&&g.lifetime==="session");ae&&(ae.hidden=!G,ae.disabled=!G),!G&&X.value==="session"&&(X.value="permanent")}function I(X){return document.getElementById(X)}function F(){let X=I("blockRuleMatch").value,ae=I("blockRuleAction"),G=B[X];Array.from(ae.options).forEach(Y=>{Y.disabled=G.indexOf(Y.value)===-1}),G.indexOf(ae.value)===-1&&(ae.value=G[0]),ae.disabled=G.length===1,I("blockRuleInput").placeholder=v($[X]),I("blockRuleReplacement").hidden=ae.value!=="replace",document.querySelectorAll("[data-block-rate]").forEach(Y=>{Y.hidden=X!=="rate_limit"})}function U(){let X=I("blockRuleMatch").value,ae=I("blockRuleAction").value,G=I("blockRuleInput").value||"",Y={type:_(X,ae),pattern:X==="regex"?G:G.trim(),action:ae,priority:parseInt(I("blockRulePriority").value,10)||0};return g&&g.type===Y.type&&(Y.type==="fingerprint"||Y.type==="rate_limit")&&(Y.action=g.action||ae),Y.type==="replace"&&(Y.replacement=I("blockRuleReplacement").value||""),Y.type==="rate_limit"&&(Y.max_count=parseInt(I("blockRuleMaxCount").value,10)||5,Y.window_sec=parseFloat(I("blockRuleWindowSec").value)||60),Object.assign(Y,y(I("blockRuleLifetime").value))}function V(X,ae){let G=X&&X.code;return v(G==="duplicate"?"blkErrDuplicate":G==="invalid_regex"?"blkErrRegex":G==="unsafe_regex"?"blkErrUnsafe":G==="regex_timeout"?"blkErrTimeout":G==="no_session"?"blkErrNoSession":G==="save_failed"?"blkErrNotSaved":G==="conflict"?"blkErrConflict":G==="regex_busy"?"blkErrBusy":ae)}let oe=0,W=0;function R(){let X=I("blockRulePreview");X&&(X.textContent="",X.dataset.state="")}function h(){clearTimeout(oe),oe=setTimeout(k,500)}async function k(){let X=I("blockRulePreview");if(!X)return;let ae=I("blockRuleMatch").value,G=U();if(!G.pattern||ae==="rate_limit"||ae==="fingerprint"){R();return}let Y=++W;try{let ee=await window.csrfFetch("/admin/filters/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:G})}),de=await ee.json().catch(()=>({}));if(Y!==W)return;ee.ok?de.timed_out?(X.dataset.state="fail",X.textContent=v("blkPreviewTimedOut")):de.checked?(X.dataset.state=de.matched?"hit":"",X.textContent=v("blkPreviewResult",{checked:de.checked,matched:de.matched})+(de.samples&&de.samples[0]?" "+v("blkPreviewExample",{text:de.samples[0]}):"")):(X.dataset.state="",X.textContent=v("blkPreviewNoMessages")):(X.dataset.state="fail",X.textContent=V(de,"testError"))}catch{Y===W&&R()}}function j(){d+=1,clearTimeout(oe),W+=1,R(),g=null,I("blockRuleInput").value="",I("blockRuleReplacement").value="",I("blockRuleMatch").value="keyword",I("blockRuleAction").value="block";let X=I("blockRuleLifetime"),ae=X.querySelector('option[value="keep"]');ae&&ae.remove(),X.value="permanent",I("blockRulePriority").value="0",I("blockRuleSubmit").textContent=v("modAddWordBtn"),I("blockRuleCancel").hidden=!0,F(),C()}function q(X){d+=1,g=X;let ae=D(X);I("blockRuleMatch").value=ae.match,F(),I("blockRuleAction").value=ae.action,I("blockRuleInput").value=X.pattern||"",I("blockRuleReplacement").value=X.replacement||"",I("blockRuleMaxCount").value=String(X.max_count||5),I("blockRuleWindowSec").value=String(X.window_sec||60),I("blockRulePriority").value=String(X.priority||0);let G=I("blockRuleLifetime"),Y=G.querySelector('option[value="keep"]');if(Y&&Y.remove(),X.lifetime==="timed"&&X.expires_at){let ee=document.createElement("option");ee.value="keep",ee.textContent=P(X),G.insertBefore(ee,G.firstChild),G.value="keep"}else G.value=X.lifetime==="session"?"session":"permanent";F(),C(),I("blockRuleSubmit").textContent=v("blkSave"),I("blockRuleCancel").hidden=!1,I("blockRuleInput").focus()}async function K(){if(m)return;let X=U();if(!X.pattern&&X.type!=="rate_limit"){window.showToast(v("patternRequired"),!1),I("blockRuleInput").focus();return}let ae=g,G=d,Y=()=>G===d,ee=ae?"/admin/filters/update":"/admin/filters/add",de=ae?{rule_id:ae.id,updates:X}:X,ke=I("blockRuleSubmit"),Pe=++l;m=!0,ae&&w.add(ae.id),ke&&(ke.disabled=!0);try{let Re=await window.csrfFetch(ee,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(de)}),Ue=await Re.json().catch(()=>({}));if(ae&&Re.status===404){Y()&&j(),await p(),window.showToast(v("blkErrGone"),!1);return}if(!Re.ok){window.showToast(V(Ue,ae?"updateRuleFailed":"addRuleFailed"),!1);return}Y()&&j(),ae&&a.set(ae.id,t+1),await p(),ae?window.showToast(v("blkUpdated"),!0):window.AdminQuickAction&&Ue.rule_id?window.AdminQuickAction.fire({label:v("blkAdded",{pattern:X.pattern||E(X)}),undo:{label:v("histUndo"),run:async()=>{if(!await Z(Ue.rule_id))throw new Error("remove failed")}}}):window.showToast(v("ruleAdded"),!0)}catch(Re){console.error("Save block rule error:",Re),window.showToast(v(ae?"updateRuleFailed":"addRuleFailed"),!1)}finally{ae&&w.delete(ae.id),Pe===l&&(m=!1),ke&&(ke.disabled=!1)}}async function Z(X){let ae=await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:X})});return ae.ok&&await p(),ae.ok}async function te(X){let ae=O.find(Y=>Y.id===X);if(await window.HudConfirm?.open({icon:"\u2298",title:v("filtersDeleteTitle"),severity:"danger",bodyText:ae?E(ae):"",confirmLabel:v("filtersDeleteConfirm")}))try{await Z(X)?(g&&g.id===X&&j(),window.showToast(v("ruleDeleted"),!0)):window.showToast(v("deleteRuleFailed"),!1)}catch(Y){console.error("Delete block rule error:",Y),window.showToast(v("deleteRuleFailed"),!1)}}let ie={};async function ce(X,ae){try{let G=await window.csrfFetch("/admin/filters/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:X,updates:{enabled:ae}})}),Y=await G.json().catch(()=>({}));if(!G.ok)return window.showToast(V(Y,"updateRuleFailed"),!1),!1;let ee=O.find(de=>de.id===X);return ee&&(ee.enabled=ae),e(),!0}catch(G){return console.error("Toggle block rule error:",G),window.showToast(v("updateRuleFailed"),!1),!1}}function me(X,ae){let G=Array.from(document.querySelectorAll("#blockRuleList .admin-block-row")).find(de=>de.dataset.ruleId===X);if(!G)return;let Y=G.querySelector(".filter-toggle-cb");Y&&(Y.checked=ae);let ee=G.querySelector(".admin-filter-toggle-dot");ee&&(ee.classList.toggle("is-on",ae),ee.classList.toggle("is-off",!ae)),G.classList.toggle("is-off",!ae),G.style.opacity=ae?"":"0.45"}async function _e(X,ae){let G=ie[X]||(ie[X]={want:ae,busy:!1});if(G.want=ae,G.busy)return null;G.busy=!0;try{let Y;do if(Y=G.want,!await ce(X,Y))return await p(),!1;while(G.want!==Y);return me(X,Y),!0}finally{delete ie[X]}}async function Ie(){let X=O.filter(G=>G.lifetime==="session").length;if(await window.HudConfirm?.open({icon:"\u2298",title:v("blkClearSessionTitle"),severity:"danger",bodyText:v("blkClearSessionBody",{n:X}),confirmLabel:v("blkClearSession")}))try{let G=await window.csrfFetch("/admin/filters/clear-session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),Y=await G.json().catch(()=>({}));if(!G.ok)throw new Error("HTTP "+G.status);window.showToast(v("blkClearedSession",{n:Y.removed||0}),!0),await p()}catch(G){console.error("Clear session rules error:",G),window.showToast(v("deleteRuleFailed"),!1)}}async function xe(X){let ae=A.find(ee=>ee.id===X);if(!ae)return;let G=v(ae.key),Y=L(ae,O);if(Y&&Y.enabled===!1){await _e(Y.id,!0)&&(window.showToast(v("filtersToastEnabled",{label:G}),!0),await p());return}if(Y){let ee=await Z(Y.id).catch(()=>!1);window.showToast(ee?v("filtersToastDisabled",{label:G}):v("filtersToastDisableFailed"),ee);return}try{let ee=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"regex",pattern:ae.pattern,action:ae.action,priority:50,lifetime:i?"session":"permanent"})});if(!ee.ok){let de=await ee.json().catch(()=>({}));window.showToast(v("filtersToastEnableFailed",{msg:V(de,"addRuleFailed")}),!1);return}window.showToast(v("filtersToastEnabled",{label:G}),!0),await p()}catch{window.showToast(v("filtersToastEnableFailed",{msg:""}),!1)}}async function Q(){let X=I("filterTestText"),ae=I("filterTestResult"),G=(X.value||"").trim();if(!G){window.showToast(v("sampleTextRequired"),!1),X.focus();return}let Y=U();if(!Y.pattern&&Y.type!=="rate_limit"){window.showToast(v("patternRequired"),!1),I("blockRuleInput").focus();return}ae.textContent=v("testing");try{let ee=await window.csrfFetch("/admin/filters/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:Y,text:G})}),de=await ee.json().catch(()=>({}));if(!ee.ok){ae.textContent=V(de,"testError");return}let ke={block:v("blocked"),replace:v("replaced"),allow:v("allowed"),review:v("fltActReview")}[de.action]||v("noMatch");ae.dataset.verdict=de.action||"pass",ae.textContent=de.action==="replace"?`${ke} \u2192 ${de.text||""}`:ke}catch(ee){console.error("Test block rule error:",ee),ae.textContent=v("testError")}}let ne=6,le=[],re=0,pe=null;function ue(X){let ae=new Date(X*1e3),G=Y=>String(Y).padStart(2,"0");return`${G(ae.getHours())}:${G(ae.getMinutes())}:${G(ae.getSeconds())}`}let ge={BLOCK:"fltActBlock",REPLACE:"fltActReplace",MASK:"fltActReplace",ALLOW:"fltActAllow",REVIEW:"fltActReview"};function Ee(){let X=I("filterLiveLog");if(X){if(le.length===0){X.innerHTML=`<div class="admin-block-empty">${c(v("fltNoEvents"))}</div>`;return}X.innerHTML=le.map(ae=>{let G=String(ae.action||"").toUpperCase(),Y=ge[G]?v(ge[G]):G,ee=String(ae.source||"").slice(0,16);return`<div class="admin-filter-log-row" data-action="${c(G)}">
        <span class="admin-filter-log-row__time">${c(ue(ae.ts))}</span>
        <span class="admin-filter-log-row__action">${c(Y)}</span>
        <span class="admin-filter-log-row__text">\u300C${c(ae.text_excerpt||"")}\u300D<span class="admin-filter-log-row__rule"> \u2014 ${c(v("blkLogRule",{pattern:ae.pattern||""}))}${ee?" \xB7 "+c(ee):""}</span></span>
      </div>`}).join("")}}async function Ae(){try{let X=await fetch(`/admin/filters/events?since=${re}`,{credentials:"same-origin"});if(!X.ok)return;let ae=await X.json();if(typeof ae.session_live=="boolean"&&ae.session_live!==i&&p(),!Array.isArray(ae.events)||ae.events.length===0)return;for(le.unshift(...ae.events);le.length>ne;)le.pop();re=ae.latest_seq||re,Ee()}catch{}}function Be(X){I("blockRuleMatch").addEventListener("change",F),I("blockRuleAction").addEventListener("change",F),I("blockRuleMatch").addEventListener("change",h),I("blockRuleAction").addEventListener("change",h),I("blockRuleInput").addEventListener("input",h),I("blockRuleSubmit").addEventListener("click",K),I("blockRuleCancel").addEventListener("click",j),I("blockRuleInput").addEventListener("keydown",Y=>{Y.key==="Enter"&&!Y.isComposing&&(Y.preventDefault(),K())}),I("filterTestBtn").addEventListener("click",Q),I("filterTestText").addEventListener("keydown",Y=>{Y.key==="Enter"&&!Y.isComposing&&(Y.preventDefault(),Q())}),I("blockRuleClearSession").addEventListener("click",Ie),X.querySelector("[data-flt-quick]").addEventListener("click",Y=>{let ee=Y.target.closest("[data-flt-quick-id]");ee&&xe(ee.dataset.fltQuickId)});let ae=I("blockRuleScope");ae.addEventListener("click",Y=>{let ee=Y.target.closest("[data-scope]");ee&&(S=ee.dataset.scope,ae.querySelectorAll("[data-scope]").forEach(de=>de.classList.toggle("is-active",de===ee)),u())});let G=I("blockRuleList");G.addEventListener("change",Y=>{let ee=Y.target.closest(".filter-toggle-cb");if(!ee)return;_e(ee.dataset.ruleId,ee.checked);let de=ee.closest(".admin-block-row"),ke=de?.querySelector(".admin-filter-toggle-dot");ke&&(ke.classList.toggle("is-on",ee.checked),ke.classList.toggle("is-off",!ee.checked)),de&&(de.style.opacity=ee.checked?"":"0.45")}),G.addEventListener("click",Y=>{let ee=Y.target.closest(".filter-delete-btn");if(ee)return te(ee.dataset.ruleId);let de=Y.target.closest(".block-rule-edit");if(de){let ke=O.find(Pe=>Pe.id===de.dataset.ruleId);ke&&!w.has(ke.id)&&!a.has(ke.id)&&q(ke)}}),pe&&pe(),pe=window.AdminUtils.pollWhileVisible({el:()=>I("filterLiveLog"),intervalMs:4e3,tick:Ae})}function Me(){let X=document.getElementById("settings-grid");if(!X)return;g=null,S="all",m=!1,l+=1,d+=1,X.insertAdjacentHTML("beforeend",n());let ae=document.getElementById("sec-blacklist");Be(ae),F(),Ee(),p()}let Ce=!1;document.addEventListener("admin-route-applied",X=>{let ae=!!(X.detail&&X.detail.route==="moderation"&&X.detail.leaf==="blacklist");ae&&!Ce&&document.getElementById("blockRuleList")&&p(),Ce=ae});function De(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let X=()=>document.getElementById("settings-grid")&&!document.getElementById("sec-blacklist");new MutationObserver(()=>{X()&&Me()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),X()&&Me()}window.AdminBlockRules={viewOf:D,typeFor:_,lifetimePayload:y,ACTIONS_FOR_MATCH:B,QUICK:A,refresh:p},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",De):De()})()});var fn=be(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(){return`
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
    `}function f(N){var D=ServerI18n.t("fingerprintState_"+N),_="";return N==="blocked"?_=" is-crimson":N==="flagged"?_=" is-amber":N==="active"?_=" is-cyan":_=" is-mute",'<span class="admin-fp-state'+_+'">'+c(D)+"</span>"}function T(N){if(!N)return"\u2014";try{var D=new Date(N*1e3);return D.toLocaleTimeString()}catch{return String(N)}}function M(N){var D=document.getElementById("adminFingerprintTableWrap");if(D){if(!N||N.length===0){D.innerHTML="";var _=window.AdminEmpty.render("audience");_.dataset.emptyKind="fingerprints",D.appendChild(_);return}var y='<div class="admin-fp-row admin-fp-row--head"><span>'+c(ServerI18n.t("fingerprintCol_hash"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ip"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ua"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_msgs"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_rate"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_blocked"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_state"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_lastSeen"))+"</span></div>",b=N.map(function(P){var E=P.blocked|0,A=P.hash||"",L=A.slice(0,8);return'<div class="admin-fp-row admin-fp-data" data-fp-hash="'+c(A)+'"><span class="admin-fp-hash admin-identity-fp" title="'+c(A)+'">fp:'+c(L)+'</span><span class="admin-fp-ip admin-identity-ip">'+c(P.ip||"\u2014")+'</span><span class="admin-fp-ua" title="'+c(P.ua||"")+'">'+c(P.ua||"\u2014")+'</span><span class="admin-fp-num">'+(P.msgs|0)+'</span><span class="admin-fp-num">'+(P.rate_per_min|0)+'/m</span><span class="admin-fp-num '+(E>0?"is-crimson":"is-mute")+'">'+E+"</span><span>"+f(P.state||"active")+'</span><span class="admin-fp-ts">'+c(T(P.last_seen))+"</span></div>"}).join("");D.innerHTML=y+b}}async function x(){var N=document.getElementById("adminFingerprintCount");try{var D=await fetch("/admin/fingerprints?limit=100",{method:"GET",credentials:"same-origin"});if(!D.ok)throw new Error("HTTP "+D.status);var _=await D.json(),y=_.records||[];if(M(y),N){var b=_.count||y.length,P=_.flagged!=null?_.flagged:y.filter(function(A){return A.state==="flagged"||A.state==="blocked"}).length;N.textContent=ServerI18n.t("fpCountSummary",{unique:b,flagged:P})}}catch(A){console.error("[admin-fingerprints] fetch failed:",A);var E=document.getElementById("adminFingerprintTableWrap");E&&(E.innerHTML='<span class="hud-pill is-danger">'+c(ServerI18n.t("loadFingerprintsFailed"))+"</span>")}}async function B(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("fpResetTitle"),subtitle:ServerI18n.t("cfmSubResetFingerprints"),severity:"danger",body:ServerI18n.t("fingerprintResetConfirm"),confirmLabel:ServerI18n.t("fpResetConfirm")}))try{var D=await window.csrfFetch("/admin/fingerprints/reset",{method:"POST"});if(D.ok)window.showToast(ServerI18n.t("fingerprintResetOk")),await x();else{var _=await D.json().catch(function(){return{}});window.showToast(_.error||ServerI18n.t("fingerprintResetFailed"),!1)}}catch(y){console.error("[admin-fingerprints] reset error:",y),window.showToast(ServerI18n.t("fingerprintResetFailed"),!1)}}function $(){var N=document.getElementById("moderation-grid")||document.getElementById("settings-grid");if(!(!N||document.getElementById("sec-fingerprints"))){N.insertAdjacentHTML("beforeend",v());var D=document.getElementById("adminFingerprintRefreshBtn");D&&D.addEventListener("click",x);var _=document.getElementById("adminFingerprintResetBtn");_&&_.addEventListener("click",B)}}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",$),$(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById("sec-fingerprints"),intervalMs:1e4,tick:x}))})})()});var vn=be(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;let v=(n,o)=>{let u=window.ServerI18n?.t?.(n);return u&&u!==n?u:o||n};document.addEventListener("admin-route-mount",({detail:n})=>{if(n.route!=="widgets"||document.getElementById("sec-widgets"))return;let o=document.getElementById("assets-grid");o&&f(o)});function f(n){let o=document.createElement("div");o.id="sec-widgets",o.className="admin-widgets-page hud-page-stack lg:col-span-2";let u=location.origin+"/overlay";o.dataset.tpl="B",o.innerHTML=`
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${c(v("widgetsTitle"))}</h2>
          <p class="admin-ui-page-note">${c(v("widgetsDesc"))}</p>
          <!-- \u8A2D\u8A08\u7A3F 08 \xB7 W1\uFF1A\u4E3B\u8981\u52D5\u4F5C\u5728\u9801\u9996\u53F3\u5074\u3002\u9801\u9996\u5728\u6A19\u984C\u8207\u8DEF\u7531\u540C\u540D\u6642\u6703\u88AB
               \u4F75\u9032 topbar\uFF0Cshell \u7684 [data-route-action] \u63D2\u69FD\u6703\u628A\u9019\u4E00\u584A\u63A5\u904E\u53BB
               \uFF08\u898B admin.js \u7684 _dedupSectionTitles\uFF09\u3002 -->
          <div class="admin-ui-page-actions admin-ow-addrow">
            <button id="widget-add" type="button" class="admin-ui-action is-primary">
              ${c(v("widgetsAddBtn"))}
            </button>
            <div class="admin-ow-addmenu" data-ow-addmenu hidden>
              <button type="button" data-ow-add="scoreboard">${c(v("widgetScoreboard"))}</button>
              <button type="button" data-ow-add="ticker">${c(v("widgetTicker"))}</button>
              <button type="button" data-ow-add="label">${c(v("widgetLabel"))}</button>
            </div>
          </div>
        </div>

        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:12px">
            <div id="widgets-list" class="admin-widgets-list"></div>
            <div class="admin-widgets-actions">
              <button id="widget-clear-all" type="button" class="admin-ui-action is-danger admin-widget-toolbar-action">
                ${c(v("clearAll"))}
              </button>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:12px;position:sticky;top:0">
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${c(v("widgetsPreviewLabel"))}</div>
              <div class="admin-ow-stage" data-ow-stage></div>
              <p class="admin-ow-card-note">${c(v("widgetsDragHint"))}</p>
            </div>
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${c(v("widgetsObsLabel"))}</div>
              <p class="admin-ow-card-note">
                ${c(v("widgetsObsNote"))}
              </p>
              <div class="admin-ow-urlrow">
                <code class="admin-ow-url" data-ow-obs-url>${c(u)}</code>
                <button type="button" class="admin-ui-action admin-widget-toolbar-action" data-ow-copy>${c(v("widgetsCopyBtn"))}</button>
              </div>
              <div class="admin-ow-card-meta">
                <span>${c(v("widgetsResolutionHint"))}</span><code>1920 \xD7 1080</code>
              </div>
            </div>
          </aside>
        </div>`,n.appendChild(o);let r=document.getElementById("widget-add"),e=o.querySelector("[data-ow-addmenu]");r.addEventListener("click",t=>{t.stopPropagation(),e.hidden=!e.hidden}),e.addEventListener("click",t=>{let a=t.target.closest("[data-ow-add]")?.dataset.owAdd;a&&(e.hidden=!0,x(a))}),document.addEventListener("click",t=>{!e.hidden&&!t.target.closest(".admin-ui-page-actions")&&(e.hidden=!0)}),document.getElementById("widget-clear-all").addEventListener("click",D),o.querySelector("[data-ow-copy]")?.addEventListener("click",()=>{let t=o.querySelector("[data-ow-obs-url]")?.textContent||"";window.AdminUtils.copyText(t,ServerI18n.t("widgetsToastUrlCopied"))}),M()}async function T(n,o="GET",u=null){let r={method:o,headers:{"Content-Type":"application/json"},credentials:"same-origin"};if(u){let t=document.querySelector('meta[name="csrf-token"]');t&&(r.headers["X-CSRF-Token"]=t.content),r.body=JSON.stringify(u)}return(await fetch("/admin/widgets/"+n,r)).json()}async function M(){try{let n=await T("list");y(n.widgets||[])}catch(n){console.error("[admin-widgets] Load failed:",n)}}async function x(n){let o={scoreboard:{title:"Score",teams:[{name:"Team A",score:0,color:"#38bdf8"},{name:"Team B",score:0,color:"#fbbf24"}],position:"top-left"},ticker:{messages:["Welcome!","Subscribe for updates"],speed:60,position:"bottom-center"},label:{text:"Hello World",fontSize:28,position:"top-right"}};try{await T("create","POST",{type:n,config:o[n]||{}}),M()}catch(u){console.error("[admin-widgets] Create failed:",u)}}async function B(n){let o=ServerI18n.t("widgetDeleteConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteWidget"),severity:"danger",body:o,confirmLabel:ServerI18n.t("widgetsDeleteConfirmBtn")}))try{await T("delete","POST",{id:n}),M()}catch(r){console.error("[admin-widgets] Delete failed:",r)}}async function $(n,o){try{await T("update","POST",{id:n,config:o}),M()}catch(u){console.error("[admin-widgets] Update failed:",u)}}async function N(n,o,u){try{await T("score","POST",{id:n,team_index:o,delta:u}),M()}catch(r){console.error("[admin-widgets] Score update failed:",r)}}async function D(){let n=ServerI18n.t("widgetClearConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsClearTitle"),subtitle:ServerI18n.t("cfmSubClearWidgets"),severity:"danger",body:n,confirmLabel:ServerI18n.t("clearAll")}))try{await T("clear","POST",{}),M()}catch(u){console.error("[admin-widgets] Clear failed:",u)}}let _=["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right","center"];function y(n){let o=document.getElementById("widgets-list");if(o){if(o.innerHTML="",m(n),n.length===0){let u=window.AdminEmpty.renderCustom({icon:"\u2B1A",title:ServerI18n.t("widgetNone"),desc:ServerI18n.t("widgetsEmptyDesc"),actionLabel:ServerI18n.t("widgetsEmptyAction"),action:()=>document.getElementById("widget-add")?.click()});u.dataset.emptyKind="widgets",o.appendChild(u);return}n.forEach(u=>{o.appendChild(L(u))})}}let b={scoreboard:"\u25A6",ticker:"\u224B",label:"\u25AD"};function P(n){return v("widgetPos_"+String(n||"top-left").replace("-","_"),n||"")}function E(n){let o=n.config||{},u="";n.type==="scoreboard"?u=(o.teams||[]).map(e=>`${e.name} ${e.score}`).join(" \xB7 "):n.type==="ticker"?(u=(o.messages||[])[0]||"",u&&(u=`\u300C${u}\u300D`)):n.type==="label"&&(u=o.text?`\u300C${o.text}\u300D`:"");let r=P(n.position);return u?`${u} \xB7 ${r}`:r}function A(n){return n==="scoreboard"?v("widgetScoreboard"):n==="ticker"?v("widgetTicker"):n==="label"?v("widgetLabel"):n}function L(n){let o=document.createElement("div");o.className="admin-widget-card",n.visible!==!1&&o.classList.add("is-on");let u=document.createElement("button");u.type="button",u.className="admin-widget-summary",u.setAttribute("aria-expanded","false"),u.innerHTML='<span class="admin-widget-summary-icon" aria-hidden="true">'+c(b[n.type]||"\u25AB")+'</span><span class="admin-widget-summary-name">'+c(A(n.type))+'</span><span class="admin-widget-summary-text">'+c(E(n))+"</span>"+(n.visible===!1?'<span class="admin-widget-summary-off">'+c(v("widgetHiddenChip"))+"</span>":"")+'<span class="admin-widget-summary-chev" aria-hidden="true">\u203A</span>',o.appendChild(u);let r=document.createElement("div");r.className="admin-widget-card-body",r.hidden=!0,u.addEventListener("click",()=>{r.hidden=!r.hidden,u.setAttribute("aria-expanded",r.hidden?"false":"true"),o.classList.toggle("is-open",!r.hidden)});let e=s(v("widgetPosition"),_,n.position,C=>$(n.id,{position:C}));r.appendChild(e),n.type==="scoreboard"?w(r,n):n.type==="ticker"?d(r,n):n.type==="label"&&l(r,n);let t=document.createElement("div");t.className="admin-widget-card-actions";let a=document.createElement("button");a.type="button",a.className="admin-ui-action admin-widget-card-action",a.textContent=n.visible?v("widgetHide"):v("widgetShow"),a.addEventListener("click",()=>$(n.id,{visible:!n.visible})),t.appendChild(a);let p=document.createElement("button");return p.type="button",p.className="admin-ui-action is-danger admin-widget-card-action",p.textContent=v("remove"),p.addEventListener("click",()=>B(n.id)),t.appendChild(p),r.appendChild(t),o.appendChild(r),o}let O={"top-left":[0,0],"top-center":[1,0],"top-right":[2,0],center:[1,1],"bottom-left":[0,2],"bottom-center":[1,2],"bottom-right":[2,2]};function S(n,o){let u="top-left",r=1/0;for(let[e,[t,a]]of Object.entries(O)){let p=n-t/2,C=o-a/2,I=p*p+C*C;I<r&&(r=I,u=e)}return u}function g(n){let o=n.config||{};return n.type==="scoreboard"?(o.teams||[]).map(u=>`${u.name} ${u.score}`).join("  ")||v("widgetScoreboard"):n.type==="ticker"?(o.messages||[])[0]||v("widgetTicker"):n.type==="label"?o.text||v("widgetLabel"):n.type}function m(n){let o=document.querySelector("[data-ow-stage]");if(o){if(o.innerHTML="",!n.length){o.innerHTML='<span class="admin-ow-stage-empty">'+c(v("widgetsStageEmpty"))+"</span>";return}n.forEach(u=>{let r=document.createElement("div");r.className="admin-ow-box is-"+(u.position||"top-left"),u.visible===!1&&r.classList.add("is-off"),r.dataset.owBox=u.id,r.draggable=!0,r.textContent=g(u),r.title=A(u.type),r.addEventListener("dragend",e=>{let t=o.getBoundingClientRect();if(!t.width||!t.height)return;let a=(e.clientX-t.left)/t.width,p=(e.clientY-t.top)/t.height;if(a<0||a>1||p<0||p>1)return;let C=S(a,p);C!==u.position&&$(u.id,{position:C})}),o.appendChild(r)})}}function w(n,o){let u=o.config||{},r=i(window.ServerI18n?.t?.("widgetScoreboardTitle")||"TITLE",u.title||"",e=>$(o.id,{title:e}));n.appendChild(r),(u.teams||[]).forEach((e,t)=>{let a=document.createElement("div");a.className="admin-widget-team";let p=document.createElement("input");p.type="color",p.value=e.color||"#38bdf8",p.className="admin-widget-team-color",p.addEventListener("change",()=>{let V=[...u.teams];V[t]={...V[t],color:p.value},$(o.id,{teams:V})}),a.appendChild(p);let C=document.createElement("input");C.type="text",C.value=e.name,C.className="admin-widget-input",C.addEventListener("change",()=>{let V=[...u.teams];V[t]={...V[t],name:C.value},$(o.id,{teams:V})}),a.appendChild(C);let I=document.createElement("span");I.className="admin-widget-team-score",I.textContent=e.score,a.appendChild(I);let F=document.createElement("button");F.type="button",F.className="admin-widget-step",F.textContent="\u2212",F.addEventListener("click",()=>N(o.id,t,-1)),a.appendChild(F);let U=document.createElement("button");U.type="button",U.className="admin-widget-step",U.textContent="+",U.addEventListener("click",()=>N(o.id,t,1)),a.appendChild(U),n.appendChild(a)})}function d(n,o){let u=o.config||{},r=document.createElement("div");r.className="admin-widget-row";let e=document.createElement("span");e.className="lbl",e.textContent=window.ServerI18n?.t?.("speed")||"SPEED",r.appendChild(e);let t=document.createElement("input");t.type="range",t.min="10",t.max="200",t.value=u.speed||60,t.style.flex="1",t.addEventListener("change",()=>{$(o.id,{speed:parseInt(t.value)})}),r.appendChild(t);let a=document.createElement("span");a.style.cssText="min-width:38px;font-family:var(--font-mono);font-size:13px;color: var(--color-ink-accent);text-align:right",a.textContent=t.value,t.addEventListener("input",()=>{a.textContent=t.value}),r.appendChild(a),n.appendChild(r);let p=document.createElement("div");p.className="admin-widget-row",p.style.alignItems="flex-start";let C=document.createElement("span");C.className="lbl",C.textContent=window.ServerI18n?.t?.("widgetTickerMessages")||"MESSAGES",p.appendChild(C);let I=document.createElement("textarea");I.className="admin-widget-textarea",I.value=(u.messages||[]).join(`
`),I.rows=3,I.placeholder=ServerI18n.t("widgetTickerPlaceholder"),I.addEventListener("change",()=>{let F=I.value.split(`
`).filter(U=>U.trim());$(o.id,{messages:F})}),p.appendChild(I),n.appendChild(p)}function l(n,o){let u=o.config||{};n.appendChild(i(window.ServerI18n?.t?.("widgetLabelText")||"TEXT",u.text||"",r=>$(o.id,{text:r}))),n.appendChild(i(window.ServerI18n?.t?.("size")||"SIZE",String(u.fontSize||24),r=>$(o.id,{fontSize:parseInt(r)||24}),"number"))}function i(n,o,u,r="text"){let e=document.createElement("div");e.className="admin-widget-row";let t=document.createElement("span");t.className="lbl",t.textContent=n,e.appendChild(t);let a=document.createElement("input");return a.type=r,a.value=o,a.className="admin-widget-input",a.addEventListener("change",()=>u(a.value)),e.appendChild(a),e}function s(n,o,u,r){let e=document.createElement("div");e.className="admin-widget-row";let t=document.createElement("span");t.className="lbl",t.textContent=n,e.appendChild(t);let a=document.createElement("select");return a.className="admin-widget-select",o.forEach(p=>{let C=document.createElement("option");C.value=p,C.textContent=p,p===u&&(C.selected=!0),a.appendChild(C)}),a.addEventListener("change",()=>r(a.value)),e.appendChild(a),e}})})()});var hn=be(()=>{(function(){"use strict";if(!document.body||!document.body.classList.contains("admin-body"))return;let c=["live","polls","moderation","viewer","widgets","effects","assets","system","history","notifications","audience","overlay","about"];function v(){let W=window.ADMIN_ROUTES||{},R={};return c.forEach(h=>{let k=W[h];k&&k.title&&(R[h]={title:k.title})}),R}let f=[{labelKey:"styleThemePacks",route:"viewer/themes",section:"sec-themes"},{labelKey:"cmdkSettingViewerDefaults",route:"viewer/defaults",section:"sec-viewer-config-defaults"},{labelKey:"cmdkSettingViewerTheme",route:"viewer/page",section:"sec-viewer-theme"},{labelKey:"cmdkSettingViewerLimits",route:"viewer/limits",section:"sec-viewer-config-limits"},{labelKey:"overlayLayoutFoldTitle",route:"overlay",section:"sec-overlay-layout"},{labelKey:"cmdkSettingBlacklist",route:"moderation/blacklist",section:"sec-blacklist"},{labelKey:"cmdkSettingRatelimit",route:"moderation/ratelimit",section:"sec-ratelimit"},{labelKey:"cmdkSettingEffects",route:"effects",section:"sec-effects"},{labelKey:"cmdkSettingEffectsMgmt",route:"effects",section:"sec-effects-mgmt"},{labelKey:"adminRouteTitle_security",route:"system/security",section:"admin-security-v2-page"},{labelKey:"adminRouteTitle_backup",route:"system/backup",section:"admin-backup-v2-page"},{labelKey:"adminRouteTitle_integrations",route:"system/integrations",section:"sec-extensions-overview"},{labelKey:"tabExtPlugins",route:"system/plugins",section:"sec-plugins"},{labelKey:"tabExtApiKeys",route:"system/api-tokens",section:"sec-api-tokens-overview"},{labelKey:"adminRouteTitle_firetoken",route:"system/firetoken",section:"sec-firetoken-overview"},{label:"Emoji",route:"assets/emojis",section:"sec-emojis"},{label:"Stickers",route:"assets/stickers",section:"sec-stickers"},{label:"Sounds",route:"assets/sounds",section:"sec-sounds"},{labelKey:"adminRouteTitle_fonts",route:"assets/fonts",section:"sec-fonts"},{labelKey:"tabExtWebhooks",route:"system/webhooks",section:"sec-webhooks"},{labelKey:"tabExtScheduler",route:"system/scheduler",section:"sec-scheduler"},{label:"Fingerprints",route:"moderation/bans",section:"sec-fingerprints"},{labelKey:"cmdkSettingSystemOverview",route:"system",section:"sec-system-overview"}],T=[{id:"actions",labelKey:"cmdkGroupActions",types:["action"]},{id:"pages",labelKey:"cmdkGroupPages",types:["route","setting","theme"]},{id:"messages",labelKey:"cmdkGroupMessages",types:["message","user"]}];function M(){let W=document.querySelector('meta[name="csrf-token"]');return W&&W.content||""}function x(W,R){if(typeof window.csrfFetch=="function")return window.csrfFetch(W,R);let h=Object.assign({credentials:"same-origin"},R||{}),k=new Headers(R&&R.headers||{});return k.set("X-CSRF-Token",M()),h.headers=k,fetch(W,h)}function B(W,R){typeof window.showToast=="function"&&window.showToast(W,R!==!1)}let $=[{id:"restart-effects",labelKey:"cmdkActionReloadEffects",subKey:"adminNavEffects",action:()=>x("/effects/reload",{method:"POST"}).then(W=>B(W.ok?ServerI18n.t("effectsReloadFallback"):ServerI18n.t("cmdkToastEffectsReloadFailed"),W.ok)).catch(()=>B(ServerI18n.t("cmdkToastEffectsReloadFailed"),!1))},{id:"overlay-off",labelKey:"broadcastBigPause",subKey:"adminNavOverlay",action:()=>window.AdminOverlayControl?.setDisplay(!1)},{id:"reset-poll",labelKey:"cmdkActionResetPoll",subKey:"adminNavPolls",action:()=>x("/admin/poll/reset",{method:"POST"}).then(W=>B(W.ok?ServerI18n.t("cmdkToastPollReset"):ServerI18n.t("cmdkToastPollResetFailed"),W.ok)).catch(()=>B(ServerI18n.t("cmdkToastPollResetFailed"),!1))},{id:"clear-history",labelKey:"cmdkActionClearHistory",subKey:"adminNavHistory",action:async()=>{if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("cmdkActionClearHistory"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("cmdkClearHistoryBody"),confirmLabel:ServerI18n.t("cmdkClearHistoryConfirm")}))return x("/admin/history/clear",{method:"POST"}).then(R=>B(R.ok?ServerI18n.t("cmdkToastHistoryCleared"):ServerI18n.t("cmdkToastHistoryClearFailed"),R.ok)).catch(()=>B(ServerI18n.t("cmdkToastHistoryClearFailed"),!1))}},{id:"logout",labelKey:"logout",sub:"",action:()=>fetch("/logout",{method:"POST",credentials:"same-origin"}).finally(()=>location.reload())},{id:"reload-page",labelKey:"cmdkActionReloadPage",sub:"",action:()=>location.reload()}],N=null,D=null,_=null,y="",b=[],P=[],E=0,A=null,L=null,O=null,S=15e3;function g(W){return String(W??"").replace(/[&<>"']/g,R=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[R])}function m(W,R){if(!R)return 0;let h=String(W||"").toLowerCase(),k=R.toLowerCase(),j=0,q=0,K=0,Z=0;for(;j<h.length&&q<k.length;)h[j]===k[q]?(q++,Z++,K+=2+Z):Z=0,j++;return q<k.length?-1:(h.startsWith(k)&&(K+=10),K)}function w(){let W=document.createElement("div");W.className="admin-cmdk",W.setAttribute("hidden",""),W.setAttribute("aria-hidden","true"),W.innerHTML=`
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
    `,document.body.appendChild(W),N=W,D=W.querySelector(".admin-cmdk-input"),_=W.querySelector(".admin-cmdk-list"),W.addEventListener("click",R=>{R.target.matches("[data-cmdk-close]")&&V()}),D.addEventListener("input",R=>{y=R.target.value,I()}),D.addEventListener("keydown",d),_.addEventListener("click",R=>{let h=R.target.closest("[data-cmdk-idx]");h&&(E=parseInt(h.dataset.cmdkIdx,10)||0,i())})}function d(W){if(W.key==="Escape"){W.preventDefault(),V();return}if(W.key==="ArrowDown"){W.preventDefault(),l(1);return}if(W.key==="ArrowUp"){W.preventDefault(),l(-1);return}if(W.key==="Enter"){W.preventDefault(),i();return}}function l(W){if(!b.length)return;E=(E+W+b.length)%b.length,F();let R=_.querySelector(`[data-cmdk-idx="${E}"]`);R&&R.scrollIntoView({block:"nearest"})}function i(){let W=b[E];if(W){if(W.type==="route")window.location.hash="#/"+W.route,V();else if(W.type==="setting")window.location.hash="#/"+W.route,setTimeout(()=>window.dispatchEvent(new Event("hashchange")),20),setTimeout(()=>{let R=document.getElementById(W.section);R&&(R.scrollIntoView({behavior:"smooth",block:"start"}),R.tagName==="DETAILS"&&!R.open&&(R.open=!0))},80),V();else if(W.type==="message")window.location.hash="#/live",V();else if(W.type==="user")window.location.hash="#/moderation/bans",setTimeout(()=>{let R=document.getElementById("sec-fingerprints");R&&R.scrollIntoView({behavior:"smooth",block:"start"})},80),V();else if(W.type==="theme"){let R=window.AdminThemes;(R&&R.activate?R.activate(W.id):Promise.resolve({ok:!1})).then(h=>{h.ok?(B(ServerI18n.t("cmdkThemeApplied",{name:W.label}),!0),O=null):B(ServerI18n.t("cmdkThemeApplyFailed"),!1)}).catch(()=>B(ServerI18n.t("cmdkThemeApplyFailed"),!1)),V()}else if(W.type==="action"){try{let R=W.action&&W.action();R&&typeof R.then=="function"&&R.catch(()=>{})}catch{}V()}}}let s={live:"adminNavGroupLive",overlay:"adminNavGroupLive",polls:"adminNavGroupLive",moderation:"adminNavGroupLive",viewer:"adminNavGroupAppearance",effects:"adminNavGroupAppearance",assets:"adminNavGroupAppearance",widgets:"adminNavGroupAppearance",system:"adminNavGroupSystem",history:"adminNavGroupSystem"};function n(W){return Object.entries(v()).map(([R,h])=>{let k=Math.max(m(h.title,W),m(R,W)),j=s[R];return{type:"route",route:R,label:h.title,sub:j?ServerI18n.t(j):"",score:k}}).filter(R=>R.score>=0)}function o(W){let R=v()[W];if(!R)return"";let h="adminRouteTitle_"+W,k=ServerI18n.t(h);return k!==h?k:R.title}function u(W){return f.map(R=>{let h=R.labelKey?ServerI18n.t(R.labelKey):R.label;return{type:"setting",route:R.route,tab:R.tab,section:R.section,label:o(R.route.split("/")[0])?`${o(R.route.split("/")[0])} \u203A ${h}`:h,sub:"",score:m(h,W)}}).filter(R=>R.score>=0)}function r(W){return A?(A.records||[]).map(h=>{let k=h.text||h.message||"",j=h.nickname||h.user||"guest",q=(h.timestamp||"").slice(11,19)||"\u2014",K=(h.fingerprint||h.fp||"").slice(0,8);return{type:"message",label:`${k}  \xB7  @${j}`,sub:K?`${q} \xB7 fp:${K}`:q,score:Math.max(m(k,W),m(j,W))}}).filter(h=>h.score>=0):[]}function e(W){if(!O)return[];let R=O.records||[],h=O.active||"";return R.map(k=>{let j=k.label||k.display_name||k.name||"",q=k.description||ServerI18n.t("cmdkThemeDefaultDesc"),K=k.name===h;return{type:"theme",id:k.name,label:K?ServerI18n.t("cmdkThemeActive",{name:j}):j,sub:q,score:Math.max(m(j,W),m(k.name||"",W),m(q,W))}}).filter(k=>k.score>=0)}function t(W){return $.map(R=>{let h=ServerI18n.t(R.labelKey),k=R.subKey?ServerI18n.t(R.subKey):R.sub;return{type:"action",id:R.id,label:h,sub:k,action:R.action,score:Math.max(m(h,W),m(R.id,W),m(k,W))}}).filter(R=>R.score>=0)}function a(W){return L?(L.records||[]).map(h=>{let k=h.fingerprint||h.fp||h.id||"",j=h.ip||h.last_ip||"",q=h.nickname||"";return{type:"user",label:q?`@${q}  \xB7  ${k.slice(0,12)}\u2026`:`${k.slice(0,12)}\u2026`,sub:`user \xB7 ${j||ServerI18n.t("cmdkIpUnknown")}`,score:Math.max(m(k,W),m(j,W),m(q,W))}}).filter(h=>h.score>=0):[]}async function p(){let W=Date.now(),R=[];(!A||W-A.at>S)&&R.push(fetch("/admin/history?hours=24&limit=50",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{A={at:W,records:h&&h.records||[]}}).catch(()=>{A={at:W,records:[]}})),(!L||W-L.at>S)&&R.push(fetch("/admin/fingerprints?limit=50",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{L={at:W,records:h&&h.records||[]}}).catch(()=>{L={at:W,records:[]}})),(!O||W-O.at>S)&&R.push(fetch("/admin/themes",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{O={at:W,records:h&&h.themes||[],active:h&&h.active||""}}).catch(()=>{O={at:W,records:[],active:""}})),R.length&&await Promise.all(R)}let C={actions:5,pages:5,messages:4};async function I(){await p();let W=y.trim(),R={action:t(W),route:n(W),setting:u(W),theme:e(W),message:r(W),user:a(W)};b=[],P=[],T.forEach(h=>{let k=h.types.reduce((j,q)=>j.concat(R[q]||[]),[]).sort((j,q)=>q.score-j.score).slice(0,C[h.id]||5);k.length&&(P.push({id:h.id,labelKey:h.labelKey,from:b.length,count:k.length}),b=b.concat(k))}),E=0,F()}function F(){if(!b.length){_.innerHTML=`<li class="admin-cmdk-empty">${ServerI18n.t("cmdkEmptyResults")}</li>`;return}let W=[];P.forEach(R=>{W.push(`<li class="admin-cmdk-group" role="presentation">${g(ServerI18n.t(R.labelKey))}</li>`);for(let h=R.from;h<R.from+R.count;h++){let k=b[h],j=h===E;W.push(`
        <li class="admin-cmdk-row ${j?"is-active":""}"
            data-cmdk-idx="${h}" role="option" aria-selected="${j}">
          <span class="admin-cmdk-label">${g(k.label)}</span>
          <span class="admin-cmdk-sub">${g(k.sub||"")}</span>
          <span class="admin-cmdk-shortcut" aria-hidden="true">${j?"\u21B5":""}</span>
        </li>`)}}),_.innerHTML=W.join("")}function U(){N||w(),N.removeAttribute("hidden"),N.setAttribute("aria-hidden","false"),N.classList.add("is-open"),y="",D.value="",I(),setTimeout(()=>D.focus(),20)}function V(){N&&(N.setAttribute("hidden",""),N.setAttribute("aria-hidden","true"),N.classList.remove("is-open"))}function oe(){return!!(N&&!N.hasAttribute("hidden"))}window.AdminCommandPalette={open:U,close:V,isOpen:oe,toggle:()=>oe()?V():U()}})()});var gn=be(()=>{(function(){"use strict";let c="sec-sessions-overview";var v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},f={sessions:[],total:0,exportId:null,exportFormat:"csv",exportPii:!1,loading:!0};function T(i){if(i=Number(i)||0,i<=0)return"\u2014";var s=Math.floor(i/3600),n=Math.floor(i%3600/60),o=i%60;return s>0?s+"h "+n+"m":n>0?n+"m":o+"s"}function M(i){if(!i)return"\u2014";try{var s=typeof i=="number"?new Date(i<1e12?i*1e3:i):new Date(i);return s.toLocaleString(ServerI18n.dateLocale(),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return String(i)}}function x(){return'<div id="'+c+'" class="admin-sessions-page hud-page-stack lg:col-span-2" data-tpl="B"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("adminRouteTitle_sessions")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("sessionsPageNote")+'</p></div><form action="/admin/history/export" method="get" class="admin-ui-card"><label>'+ServerI18n.t("historyExportHours")+' <input class="admin-ui-input" type="number" name="hours" min="1" max="168" value="24" required></label> <select class="admin-ui-input" name="format" aria-label="'+ServerI18n.t("historyFileFormat")+'"><option value="csv">CSV</option><option value="json">JSON</option><option value="srt">SRT</option></select> <button class="admin-ui-action" type="submit">'+ServerI18n.t("backupDownloadBtn")+'</button></form><div class="admin-sessions-table" id="admin-sessions-table-body"></div><div class="admin-sx-export" data-sessions-export hidden></div></div>'}function B(){return'<div class="admin-sessions-th"><span>'+v(ServerI18n.t("sessionsColSession"))+"</span><span>"+v(ServerI18n.t("sessionsColMessages"))+"</span><span>"+v(ServerI18n.t("sessionsColViewers"))+"</span><span>"+v(ServerI18n.t("sessionsLabelDuration"))+"</span><span></span></div>"}function $(i){return i.name||ServerI18n.t("sessionsFallbackName",{id:(i.id||"").slice(0,12)})}function N(){var i=document.getElementById("admin-sessions-table-body");if(i){if(f.loading){window.AdminSkeletons?(i.innerHTML="",i.appendChild(window.AdminSkeletons.listRows({rows:5}))):i.innerHTML='<div class="admin-sessions-loading">'+ServerI18n.t("sessionsLoadingText")+"</div>";return}if(!f.sessions.length){i.innerHTML="";var s=window.AdminEmpty.render("sessions");s.dataset.emptyKind="sessions",i.appendChild(s);return}var n=f.sessions.map(function(o){var u=v(o.id||"");return'<div class="admin-sessions-tr'+(o.is_live?" is-live":"")+'" data-session-id="'+u+'" role="button" tabindex="0"><span class="admin-sessions-td-name">'+(o.is_live?'<span class="admin-sessions-livedot" aria-hidden="true"></span>':"")+v($(o))+'<span class="admin-sessions-td-sub">'+v(M(o.started_at))+'</span></span><span class="admin-sessions-td-num">'+E(o.msg_count)+'</span><span class="admin-sessions-td-num">'+E(o.viewer_count)+'</span><span class="admin-sessions-td-num">'+v(T(o.duration_s))+'</span><button type="button" class="admin-sessions-export-btn" data-sessions-export-open="'+u+'">'+v(ServerI18n.t("sessionsExportBtn"))+" \u203A</button></div>"}).join("");i.innerHTML=B()+n}}var D=[{id:"csv",labelKey:"sessionsExportFmtCsv"},{id:"json",labelKey:"sessionsExportFmtJson"},{id:"srt",labelKey:"sessionsExportFmtSrt"}];function _(){var i=document.querySelector("[data-sessions-export]");if(i){if(!f.exportId){i.hidden=!0,i.innerHTML="";return}var s=f.sessions.find(function(o){return o.id===f.exportId});if(!s){f.exportId=null,i.hidden=!0,i.innerHTML="";return}var n=D.map(function(o){return'<button type="button" class="admin-sx-export__seg'+(o.id===f.exportFormat?" is-active":"")+'" data-sessions-export-fmt="'+o.id+'" aria-pressed="'+(o.id===f.exportFormat?"true":"false")+'">'+v(ServerI18n.t(o.labelKey))+"</button>"}).join("");i.hidden=!1,i.innerHTML='<div class="admin-sx-export__head"><h3 class="admin-sx-export__title">'+v(ServerI18n.t("sessionsExportTitle",{name:$(s)}))+'</h3><button type="button" class="admin-sx-export__close" data-sessions-export-close aria-label="'+v(ServerI18n.t("close"))+'">\xD7</button></div><div class="admin-sx-export__segs" role="group">'+n+'</div><label class="admin-sx-export__pii"><input type="checkbox" data-sessions-export-pii'+(f.exportPii?" checked":"")+' /><span><span class="admin-sx-export__pii-label">'+v(ServerI18n.t("sessionsExportPii"))+'</span><span class="admin-sx-export__pii-warn">'+v(ServerI18n.t("sessionsExportPiiWarn"))+'</span></span></label><div class="admin-sx-export__actions"><button type="button" class="admin-sx-export__secondary" data-sessions-replay>'+v(ServerI18n.t("sessionsReplayBtn"))+'</button><button type="button" class="admin-sx-export__primary" data-sessions-download>'+v(ServerI18n.t("sessionsDownloadBtn",{fmt:f.exportFormat.toUpperCase()}))+"</button></div>"}}function y(){if(f.exportId){var i="/admin/sessions/"+encodeURIComponent(f.exportId)+"/export?format="+encodeURIComponent(f.exportFormat)+"&include_pii="+(f.exportPii?"1":"0"),s=document.createElement("a");s.href=i,s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}}async function b(){var i=f.exportId;if(i)try{var s=await fetch("/admin/sessions/"+encodeURIComponent(i)+"/export?format=json",{credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status);var n=await s.json(),o=(n.records||[]).slice(0,500);if(!o.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}var u=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:o,speedMultiplier:1})});if(u.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!u.ok)throw new Error("HTTP "+u.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0),window.AdminReplayControls&&window.AdminReplayControls.notifyStarted()}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function P(){N(),_()}function E(i){return i==null||i===""||!isFinite(Number(i))?"\u2014":Number(i).toLocaleString()}function A(i){return i==null||i===""?NaN:typeof i=="number"?i*1e3:Date.parse(i)}function L(i){var s=Date.now(),n=i.filter(function(o){return o._explicit&&o.msg_count!=null}).map(function(o){var u=A(o.started_at),r=o.ended_at==null?s:A(o.ended_at);return[u,isNaN(r)?s:r]}).filter(function(o){return!isNaN(o[0])});return i.filter(function(o){if(o._explicit)return!0;var u=A(o.started_at),r=A(o.ended_at);return isNaN(u)?!0:(isNaN(r)&&(r=u),!n.some(function(e){return u<=e[1]&&r>=e[0]}))})}async function O(){f.loading=!0,N();try{var[i,s]=await Promise.all([fetch("/admin/session/archive?limit=100",{credentials:"same-origin"}),fetch("/admin/sessions?hours=168",{credentials:"same-origin"})]),n=[],o=[];if(i.ok){var u=await i.json();n=Array.isArray(u.sessions)?u.sessions:[],n.forEach(function(I){I._explicit=!0})}if(s.ok){var r=await s.json();o=Array.isArray(r.sessions)?r.sessions:[]}var e=n.slice(),t=new Set(n.map(function(I){return I.id}));o.forEach(function(I){t.has(I.id)||e.push(I)}),e.sort(function(I,F){return(A(F.started_at)||0)-(A(I.started_at)||0)});try{var a=await fetch("/admin/session/current",{credentials:"same-origin"});if(a.ok){var p=await a.json();if(p.status==="live"){var C=Object.assign({},p,{id:p.id,ended_at:null,is_live:!0,msg_count:p.message_count,viewer_count:p.viewer_count,duration_s:p.started_at?Math.max(0,Math.floor(Date.now()/1e3-Number(p.started_at))):null,_explicit:!0});e.unshift(C)}}}catch{}e=L(e),f.sessions=e,f.total=e.length}catch(I){console.error("[admin-sessions] fetch error:",I),f.sessions=[],f.total=0,window.showToast&&window.showToast(ServerI18n.t("sessionsToastLoadFailed",{msg:I.message||""}),!1)}finally{f.loading=!1,P()}}function S(i){i&&(window.location.hash="#/session-detail?id="+encodeURIComponent(i))}function g(i){f.exportId=i,_();var s=document.querySelector("[data-sessions-export]");s&&s.scrollIntoView({block:"nearest"})}function m(){var i=document.getElementById(c);i&&(i.addEventListener("click",function(s){var n=s.target.closest("[data-sessions-export-open]");if(n){s.stopPropagation(),g(n.dataset.sessionsExportOpen);return}if(s.target.closest("[data-sessions-export-close]")){f.exportId=null,_();return}var o=s.target.closest("[data-sessions-export-fmt]");if(o){f.exportFormat=o.dataset.sessionsExportFmt,_();return}if(s.target.closest("[data-sessions-replay]")){b();return}if(s.target.closest("[data-sessions-download]")){y();return}var u=s.target.closest(".admin-sessions-tr");u&&S(u.dataset.sessionId||null)}),i.addEventListener("change",function(s){var n=s.target.closest("[data-sessions-export-pii]");n&&(f.exportPii=!!n.checked)}),i.addEventListener("keydown",function(s){if(!(s.key!=="Enter"&&s.key!==" ")){var n=s.target.closest(".admin-sessions-tr");n&&(s.preventDefault(),S(n.dataset.sessionId||null))}}))}function w(){let i=document.getElementById(c);if(!i)return;let s=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf==="sessions";i.style.display=s?"":"none",s&&!i.dataset.active&&O(),i.dataset.active=s?"1":""}function d(){let i=document.getElementById("settings-grid");!i||document.getElementById(c)||(i.insertAdjacentHTML("beforeend",x()),m(),w())}function l(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",d),document.addEventListener("admin-route-applied",w),d())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",l):l()})()});var bn=be(()=>{(function(){"use strict";let c="sec-session-detail-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(R){return String(R).replace(/[&<>"']/g,function(h){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[h]})},f={sessionId:null,session:null,records:[],density:[],loading:!1,error:null,msgQuery:"",msgFilter:"all",annotations:[],activeAnnId:null,hoverTsMs:null},T=!1,M={highlight:{icon:"\u2605",color:"var(--color-primary)",label:"HIGHLIGHT",shape:"star"},vote:{icon:"\u22B7",color:"var(--hud-amber)",label:"VOTE",shape:"circle"},note:{icon:"\u25CF",color:"var(--color-text-muted)",label:"NOTE",shape:"circle"},warning:{icon:"!",color:"var(--hud-crimson)",label:"WARNING",shape:"square"}};function x(){let R=window.location.hash||"",h=R.indexOf("?");if(h===-1)return null;let k=R.slice(h+1);return new URLSearchParams(k).get("id")||null}function B(R){if(!R)return"\u2014";try{let h=new Date(typeof R=="number"&&R<1e12?R*1e3:R);if(isNaN(h.getTime()))return String(R);let k=j=>String(j).padStart(2,"0");return`${h.getFullYear()}-${k(h.getMonth()+1)}-${k(h.getDate())} ${k(h.getHours())}:${k(h.getMinutes())}:${k(h.getSeconds())}`}catch{return String(R)}}function $(R){if(!R||R<0)return"\u2014";let h=Math.round(Number(R)),k=Math.floor(h/3600),j=Math.floor(h%3600/60),q=h%60;return k>0?`${k}h ${j}m ${q}s`:j>0?`${j}m ${q}s`:`${q}s`}function N(R,h){if(!R||!h)return"";try{let k=Math.max(0,Math.round((new Date(R)-new Date(h))/1e3)),j=Math.floor(k/60),q=k%60;return`+${String(j).padStart(2,"0")}:${String(q).padStart(2,"0")}`}catch{return""}}function D(R){let h=Number(R);return isNaN(h)?"\u2014":h.toLocaleString()}function _(R){if(!R)return"#64748b";let h=0;for(let j=0;j<R.length;j++)h=h*31+R.charCodeAt(j)>>>0;return`hsl(${h%360}, 60%, 60%)`}function y(){return`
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
          <div class="admin-sd-time"><span data-sd-meta-start></span> \xB7 <span data-sd-meta-duration></span></div>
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
    `}async function b(R){if(!R){S(ServerI18n.t("sessionDetailErrMissingId"));return}O(!0);try{let h=await fetch(`/admin/sessions/${encodeURIComponent(R)}`,{credentials:"same-origin"});if(h.status===404&&(h=await fetch(`/admin/session/archive/${encodeURIComponent(R)}`,{credentials:"same-origin"})),!h.ok)throw new Error(`HTTP ${h.status}`);let k=await h.json();f.session=k.session||null,f.records=k.records||[],f.density=k.density||[],O(!1),i(),P()}catch(h){O(!1),S(ServerI18n.t("sessionDetailErrLoadFailed",{msg:h.message||ServerI18n.t("sessionDetailUnknownError")}))}}async function P(){if(f.sessionId)try{let R=await fetch(`/admin/replay/annotations?session_id=${encodeURIComponent(f.sessionId)}`,{credentials:"same-origin"});if(!R.ok)return;let h=await R.json();f.annotations=Array.isArray(h.annotations)?h.annotations:[],e()}catch{}}function E(){let R=f.session;if(!R)return 0;if(R.duration_s)return Math.round(R.duration_s*1e3);if(R.duration)return Math.round(R.duration*1e3);let h=R.started_at||R.start_time,k=R.ended_at||R.end_time;if(h&&k)try{return Math.max(0,new Date(k)-new Date(h))}catch{return 0}return f.density&&f.density.length?f.density.length*60*1e3:0}function A(R){let h=Date.parse(R||0);if(Number.isNaN(h))return"\u2014";let k=new Date(h),j=q=>String(q).padStart(2,"0");return`${j(k.getHours())}:${j(k.getMinutes())}:${j(k.getSeconds())}`}function L(R){let h=Math.floor(R/1e3),k=Math.floor(h/3600),j=Math.floor(h%3600/60),q=h%60,K=Z=>String(Z).padStart(2,"0");return k>0?`${K(k)}:${K(j)}:${K(q)}`:`${K(j)}:${K(q)}`}function O(R){f.loading=R;let h=document.querySelector("[data-sd-loading]"),k=document.querySelector("[data-sd-error]");h&&(h.hidden=!R),k&&R&&(k.hidden=!0);let j=document.querySelector("[data-sd-timeline-wrap]");if(j&&window.AdminSkeletons){let q=j.querySelector("[data-sd-timeline-skel]");R?(j.hidden=!1,q||(q=window.AdminSkeletons.chart(),q.setAttribute("data-sd-timeline-skel","1"),j.appendChild(q))):q&&q.remove()}}function S(R){f.error=R;let h=document.querySelector("[data-sd-error]"),k=document.querySelector("[data-sd-error-msg]");h&&(h.hidden=!1),k&&(k.textContent=R),["data-sd-session-header","data-sd-kpis","data-sd-timeline-wrap","data-sd-msgs-wrap"].forEach(function(j){let q=document.querySelector(`[${j}]`);q&&(q.hidden=!0)})}function g(){return(f.session&&Array.isArray(f.session.questions)?f.session.questions.slice():[]).sort(function(h,k){return(k.votes||0)+(k.copies||0)-((h.votes||0)+(h.copies||0))})}function m(){let R=f.session||{},h=Array.isArray(R.polls)?R.polls:[],k=document.querySelector("[data-sd-polls]"),j=document.querySelector("[data-sd-polls-list]");k&&j&&(k.hidden=h.length===0,j.innerHTML=h.map(function(ie){return(ie.questions||[]).map(function(ce){let me=ce.total_votes||0,_e=Math.max.apply(null,(ce.options||[]).map(function(Ie){return Ie.count||0}).concat([0]));return'<div class="admin-sd-poll"><div class="admin-sd-poll-q">'+v(ce.text||"")+'<span class="admin-sd-poll-total">'+v(ServerI18n.t("sessionDetailPollVotes",{n:me}))+"</span></div>"+(ce.options||[]).map(function(Ie){let xe=me?Math.round((Ie.count||0)*100/me):0;return'<div class="admin-sd-poll-opt'+(me&&(Ie.count||0)===_e?" is-lead":"")+'"><span class="admin-sd-poll-key">'+v(Ie.key||"")+'</span><span class="admin-sd-poll-text">'+v(Ie.text||"")+'</span><span class="admin-sd-poll-bar" aria-hidden="true"><span style="width:'+xe+'%"></span></span><span class="admin-sd-poll-num">'+(Ie.count||0)+'<span class="admin-sd-poll-pct">'+xe+"%</span></span></div>"}).join("")+"</div>"}).join("")}).join(""));let q=g(),K=document.querySelector("[data-sd-questions]"),Z=document.querySelector("[data-sd-questions-list]"),te=document.querySelector("[data-sd-questions-title]");K&&Z&&(K.hidden=q.length===0,te&&(te.textContent=ServerI18n.t("sessionDetailQuestionsTitle",{n:q.length})),Z.innerHTML=q.map(function(ie){let ce=[ServerI18n.t("sessionDetailQuestionAsked",{n:ie.copies||1})];return ie.votes&&ce.push(ServerI18n.t("sessionDetailQuestionVotes",{n:ie.votes})),ie.state==="answered"&&ce.push(ServerI18n.t("sessionDetailQuestionAnswered")),'<li class="admin-sd-qa'+(ie.state==="answered"?" is-answered":"")+'"><span class="admin-sd-qa-text">'+v(ie.text||"")+'</span><span class="admin-sd-qa-meta">'+ce.map(function(me){return"<span>"+v(me)+"</span>"}).join("")+"</span></li>"}).join(""))}function w(R,h){let k=window.AdminUtils&&window.AdminUtils.csvCell||function(K){let Z=String(K??"");return/[",\n]/.test(Z)?'"'+Z.replace(/"/g,'""')+'"':Z},j="\uFEFF"+h.map(function(K){return K.map(k).join(",")}).join(`
`),q=document.createElement("a");q.href=URL.createObjectURL(new Blob([j],{type:"text/csv;charset=utf-8"})),q.download=R,document.body.appendChild(q),q.click(),q.remove(),setTimeout(function(){URL.revokeObjectURL(q.href)},1e3)}function d(){let R=f.session||{},h=[["poll","question","key","option","votes","percent"]];(R.polls||[]).forEach(function(k,j){(k.questions||[]).forEach(function(q){(q.options||[]).forEach(function(K){let Z=q.total_votes?Math.round((K.count||0)*100/q.total_votes):0;h.push([j+1,q.text,K.key,K.text,K.count||0,Z])})})}),w((R.id||"session")+"-polls.csv",h)}function l(){let R=f.session||{},h=[["question","asked","upvotes","state","source"]];g().forEach(function(k){h.push([k.text,k.copies||1,k.votes||0,k.state||"",k.source||""])}),w((R.id||"session")+"-questions.csv",h)}function i(){s(),n(),m(),o(),r(),e();let R=document.querySelector("[data-sd-error]");R&&(R.hidden=!0)}function s(){let R=f.session,h=document.querySelector("[data-sd-session-header]");if(!h)return;h.hidden=!1;let k=document.querySelector("[data-sd-session-id]"),j=document.querySelector("[data-sd-meta-start]"),q=document.querySelector("[data-sd-meta-duration]"),K=document.querySelector("[data-sd-title]"),Z=R&&(R.session_id||R.id)||f.sessionId||"\u2014";k&&(k.textContent=R&&R.name||Z),j&&(j.textContent=B(R&&(R.started_at||R.start_time))),q&&(q.textContent=$(R&&(R.duration_s||R.duration))),K&&(K.textContent=ServerI18n.t("sessionDetailTitleWithId",{id:String(Z).slice(-8)}))}function n(){let R=f.session;if(!R)return;let h=document.querySelector("[data-sd-kpis]");h&&(h.hidden=!1);let k=function(Z,te,ie){let ce=document.querySelector(`[data-sd-stat="${Z}"]`);ce&&(ce.textContent=te);let me=document.querySelector(`[data-sd-stat-sub="${Z}"]`);me&&(me.textContent=ie||"")};k("msg_count",D(R.msg_count)),k("viewer_count",D(R.viewer_count));let j=Array.isArray(f.density)?f.density:[];if(j.length){let Z=0,te=0;j.forEach(function(me,_e){me>Z&&(Z=me,te=_e)});let ie=Date.parse(R.started_at||R.start_time||0),ce="";if(!Number.isNaN(ie)){let me=new Date(ie+te*6e4),_e=Ie=>String(Ie).padStart(2,"0");ce=`${_e(me.getHours())}:${_e(me.getMinutes())}`}k("peak",D(Z),ce)}else k("peak","\u2014","");let q=Number(R.blocked_count)||0;k("blocked",D(q));let K=document.querySelector("[data-sd-blocked-btn]");K&&(K.textContent=ServerI18n.t("sessionDetailStatBlocked")+(q?" "+q:""),K.disabled=q===0)}function o(){let R=document.querySelector("[data-sd-timeline-wrap]"),h=document.querySelector("[data-sd-timeline]"),k=document.querySelector("[data-sd-timeline-axis]"),j=document.querySelector("[data-sd-peak-label]");if(!R||!h||!k)return;let q=f.density;if(!q||q.length===0){R.hidden=!0;return}R.hidden=!1;let K=Math.max(1,...q),Z=0;q.forEach(function(Ie,xe){Ie>q[Z]&&(Z=xe)});let te=q.map(function(Ie,xe){let Q=Math.max(2,Math.round(Ie/K*100));return`<div class="admin-sd-bar${xe===Z?" is-peak":""}" style="height:${Q}%" title="${ServerI18n.t("sessionDetailBarTitle",{count:Ie,minute:xe+1})}" aria-label="${ServerI18n.t("sessionDetailBarAriaLabel",{count:Ie})}"></div>`}).join("");h.innerHTML=te;let ie=f.session,ce=B(ie&&(ie.started_at||ie.start_time)).slice(11,16)||"00:00",me=B(ie&&(ie.ended_at||ie.end_time)).slice(11,16)||"",_e=q.length>2?`+${Math.round(q.length/2)}min`:"";k.innerHTML=`
      <span class="admin-sd-axis-label">${v(ce)}</span>
      <span class="admin-sd-axis-label" style="text-align:center">${v(_e)}</span>
      <span class="admin-sd-axis-label" style="text-align:right">${v(me)}</span>
    `,j&&(j.textContent=ServerI18n.t("sessionDetailPeakLabel",{count:q[Z],minute:Z}))}function u(){let R=(f.msgQuery||"").trim().toLowerCase();return f.records.filter(function(h){let k=(h.status||"shown")==="blocked";return f.msgFilter==="blocked"&&!k?!1:R?String(h.text||"").toLowerCase().indexOf(R)!==-1||String(h.nickname||"").toLowerCase().indexOf(R)!==-1:!0})}function r(){let R=document.querySelector("[data-sd-msgs-wrap]"),h=document.querySelector("[data-sd-msgs-list]");if(!R||!h)return;if(!f.records.length){R.hidden=!0;return}R.hidden=!1;let k=u().slice(0,300);if(!k.length){h.innerHTML='<div class="admin-sd-msgs-empty">'+v(ServerI18n.t("sessionDetailNoMatch"))+"</div>";return}h.innerHTML=k.map(function(j){let q=(j.status||"shown")==="blocked",K=_(j.fingerprint||j.fp||""),Z=A(j.timestamp||j.created_at),te=String(j.nickname||"").trim();return`
        <div class="admin-sd-msg-row${q?" is-blocked":""}">
          <span class="admin-sd-msg-time">${v(Z)}</span>
          <span class="admin-sd-msg-dot" style="background:${K}" aria-hidden="true"></span>
          <span class="admin-sd-msg-text">${v(j.text||"")}</span>
          <span class="admin-sd-msg-status">
            ${v(ServerI18n.t("deliveryStatus_"+(j.status||"shown")))}
            ${j.delivery_reason?`<span class="admin-sd-msg-rule">${v(ServerI18n.t("deliveryReason_"+j.delivery_reason))}</span>`:""}
            ${q&&j.blockedBy?`<span class="admin-sd-msg-rule">${v(ServerI18n.t("sessionDetailBlockedBy",{rule:j.blockedBy}))}</span>`:""}
          </span>
          <span class="admin-sd-msg-nick">${v(te||ServerI18n.t("audienceAnonymous"))}</span>
        </div>`}).join("")}function e(){let R=f.annotations||[],h=E(),k=document.querySelector("[data-sd-ann-count]");k&&(k.textContent=R.length?`${R.length} ANNOTATIONS`:"");let j=document.querySelector("[data-sd-ann-head]");j&&(j.textContent=R.length?`ANNOTATIONS \xB7 ${R.length}`:"ANNOTATIONS");let q=document.querySelector("[data-sd-ann-layer]");q&&(!h||R.length===0?q.innerHTML="":q.innerHTML=R.map(function(te){let ie=M[te.label]||M.note,ce=Math.min(100,Math.max(0,te.ts_ms/h*100)),me=te.id===f.activeAnnId;return`
            <button type="button"
              class="admin-sd-ann-marker is-shape-${ie.shape}${me?" is-active":""}"
              data-sd-ann-marker="${v(te.id)}"
              style="left:${ce.toFixed(2)}%;--ann-color:${ie.color}"
              title="${v(ie.label)} \xB7 ${L(te.ts_ms)}"
              aria-label="${v(ie.label)} at ${L(te.ts_ms)}: ${v(te.note||"")}">
              ${ie.shape==="square"?'<span class="admin-sd-ann-marker-glyph">!</span>':""}
              ${me?`<span class="admin-sd-ann-tip"><span style="color:${ie.color}">${ie.icon}</span> ${v((te.note||"").slice(0,40))}${(te.note||"").length>40?"\u2026":""}</span>`:""}
            </button>`}).join(""));let K=document.querySelector("[data-sd-ann-legend]");K&&(K.innerHTML=Object.keys(M).map(function(te){let ie=M[te],ce=ie.shape==="square"?"2px":ie.shape==="star"?"0":"50%";return`<span class="admin-sd-ann-legend-item">
          <span class="admin-sd-ann-legend-dot" style="background:${ie.color};border-radius:${ce}"></span>
          <span class="admin-sd-ann-legend-label">${ie.label}</span>
        </span>`}).join(""));let Z=document.querySelector("[data-sd-ann-list]");if(Z){if(R.length===0){Z.innerHTML="";let te=window.AdminEmpty.renderCustom({icon:"\u25C6",title:ServerI18n.t("sessionDetailAnnEmptyTitle"),desc:ServerI18n.t("sessionDetailAnnEmptyDesc")});te.dataset.emptyKind="session-annotations",Z.appendChild(te);return}Z.innerHTML=R.map(function(te){let ie=M[te.label]||M.note,ce=te.id===f.activeAnnId,_e=(te.note||"").length>80?(te.note||"").slice(0,80)+"\u2026":te.note||"";return`
        <div class="admin-sd-ann-row${ce?" is-active":""}" data-sd-ann-row="${v(te.id)}">
          <span class="admin-sd-ann-ts" style="color:${ie.color}">${L(te.ts_ms)}</span>
          <span class="admin-sd-ann-chip" style="--ann-color:${ie.color}">${ie.icon} ${ie.label}</span>
          <span class="admin-sd-ann-note">${v(_e)}</span>
          <button type="button" class="admin-sd-ann-del" data-sd-ann-del="${v(te.id)}" aria-label="${ServerI18n.t("sessionDetailAnnDeleteAria")}" title="${ServerI18n.t("sessionDetailAnnDeleteTitle")}">\u{1F5D1}</button>
        </div>`}).join("")}}function t(R){if(!f.sessionId)return;let h=window.HudConfirm;if(!h){let ie=window.prompt(ServerI18n.t("sessionDetailPromptFallback",{time:L(R)}),"");ie!=null&&ie.trim()&&a(R,"note",ie.trim());return}let j="highlight",q="",K=document.createElement("div");K.className="admin-sd-ann-modal-body",K.innerHTML=`
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlTime")}</div>
        <div class="admin-sd-ann-modal-time">${L(R)}</div>
        <div class="admin-sd-ann-modal-hint">${ServerI18n.t("sdAnnPrefilled")}</div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlLabel")}</div>
        <div class="admin-sd-ann-modal-labels" data-ann-modal-labels>
          ${Object.keys(M).map(function(ie){let ce=M[ie];return`
              <button type="button" class="admin-sd-ann-modal-lbl${ie==="highlight"?" is-active":""}"
                data-ann-label="${ie}" style="--ann-color:${ce.color}">
                <span class="admin-sd-ann-modal-lbl-icon">${ce.icon}</span>
                <span class="admin-sd-ann-modal-lbl-text">${ce.label}</span>
              </button>`}).join("")}
        </div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <!-- D-4 i18n: "NOTE \xB7 \u2264 280 \u5B57" is the same deferred EN\xB7\u4E2D\u6587
             bilingual monolabel pattern \u2014 left untouched (see PLAYBACK
             note in buildSection() above). -->
        <div class="admin-ui-monolabel">${ServerI18n.t("uiNote")} \xB7 ${ServerI18n.t("sessionDetailSecNote")}</div>
        <textarea class="admin-sd-ann-modal-note" data-ann-modal-note
          placeholder="${ServerI18n.t("sessionDetailNotePlaceholder")}" maxlength="280"></textarea>
        <div class="admin-sd-ann-modal-counter" data-ann-modal-counter>0 / 280</div>
      </div>`,K.addEventListener("click",function(ie){let ce=ie.target.closest("[data-ann-label]");ce&&(j=ce.dataset.annLabel,K.querySelectorAll(".admin-sd-ann-modal-lbl").forEach(function(me){me.classList.toggle("is-active",me===ce)}))});let Z=K.querySelector("[data-ann-modal-note]"),te=K.querySelector("[data-ann-modal-counter]");Z.addEventListener("input",function(){q=Z.value,te.textContent=`${q.length} / 280`}),setTimeout(function(){Z&&Z.focus()},50),h.open({icon:"\u25C6",title:ServerI18n.t("sessionDetailAddAnnotationModalTitle"),subtitle:ServerI18n.t("cfmSubAddAnnotation"),severity:"info",confirmLabel:ServerI18n.t("sessionDetailConfirmAdd"),cancelLabel:ServerI18n.t("cancel"),body:K,width:460}).then(function(ie){ie&&a(R,j,Z.value.trim())})}async function a(R,h,k){if(f.sessionId)try{let j=await(window.csrfFetch||fetch)("/admin/replay/annotations",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({session_id:f.sessionId,ts_ms:Math.max(0,Math.round(R)),label:h||"note",note:k||""})});if(!j.ok)throw new Error(`HTTP ${j.status}`);let q=await j.json();q.annotation&&(f.annotations.push(q.annotation),f.annotations.sort(function(K,Z){return K.ts_ms-Z.ts_ms}),f.activeAnnId=q.annotation.id,e(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastAdded"),!0))}catch(j){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrAddFailed",{msg:j.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}async function p(R){if(R)try{let h=await(window.csrfFetch||fetch)(`/admin/replay/annotations/${encodeURIComponent(R)}`,{method:"DELETE",credentials:"same-origin"});if(!h.ok)throw new Error(`HTTP ${h.status}`);f.annotations=f.annotations.filter(function(k){return k.id!==R}),f.activeAnnId===R&&(f.activeAnnId=null),e(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastDeleted"),!0)}catch(h){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrDeleteFailed",{msg:h.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}function C(R){let h=document.querySelector("[data-sd-timeline-inner]"),k=document.querySelector("[data-sd-ann-hover]");if(!h||!k)return;let j=h.getBoundingClientRect();if(!j.width)return;let q=R.clientX-j.left,K=Math.min(1,Math.max(0,q/j.width)),Z=E();if(!Z){k.hidden=!0;return}let te=Math.round(K*Z);f.hoverTsMs=te,k.hidden=!1,k.style.left=`${(K*100).toFixed(2)}%`,k.textContent=ServerI18n.t("sessionDetailHoverAddCta",{time:L(te)})}function I(){let R=document.querySelector("[data-sd-ann-hover]");R&&(R.hidden=!0),f.hoverTsMs=null}function F(R){if(R.target.closest("[data-sd-ann-marker]"))return;let h=document.querySelector("[data-sd-timeline-inner]");if(!h)return;let k=h.getBoundingClientRect();if(!k.width)return;let j=R.clientX-k.left,q=Math.min(1,Math.max(0,j/k.width)),K=E();K&&t(Math.round(q*K))}async function U(){if(f.sessionId)try{let R=f.records.slice(0,500);if(!R.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}let h=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:R,speedMultiplier:1})});if(h.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!h.ok)throw new Error("HTTP "+h.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function V(R,h){if(R==="export-polls")d();else if(R==="export-questions")l();else if(R==="back")window.location.hash="#/history/sessions";else if(R==="retry")f.sessionId&&b(f.sessionId);else if(R==="export"){if(!f.sessionId)return;let k=document.createElement("a");k.href="/admin/sessions/"+encodeURIComponent(f.sessionId)+"/export?format=csv",k.rel="noopener",document.body.appendChild(k),k.click(),k.remove()}else if(R==="replay")U();else if(R==="add-annotation"){let k=E(),j=f.hoverTsMs!=null?f.hoverTsMs:Math.round(k/2);t(j)}}function oe(){if((window.location.hash||"").indexOf("/session-detail")===-1)return;let h=x();if(!h){f.sessionId=null,S(ServerI18n.t("sessionDetailErrNoSessionSelected"));return}f.sessionId=h,b(h)}function W(){let R=document.getElementById("settings-grid");if(!R)return;let h=document.getElementById(c);h||(R.insertAdjacentHTML("beforeend",y()),h=document.getElementById(c),e()),h&&h.dataset.sdBound!=="1"&&(h.dataset.sdBound="1",h.addEventListener("click",function(k){let j=k.target.closest("[data-sd-ann-del]");if(j){k.stopPropagation(),p(j.dataset.sdAnnDel);return}let q=k.target.closest("[data-sd-ann-marker]");if(q){k.stopPropagation(),f.activeAnnId=q.dataset.sdAnnMarker,e();let ce=document.querySelector(`[data-sd-ann-row="${f.activeAnnId}"]`);ce&&ce.scrollIntoView&&ce.scrollIntoView({block:"nearest",behavior:"smooth"});return}let K=k.target.closest("[data-sd-ann-row]");if(K){f.activeAnnId=K.dataset.sdAnnRow,e();return}if(k.target.closest("[data-sd-timeline-inner]")){F(k);return}let te=k.target.closest("[data-sd-action]");if(te){k.preventDefault(),V(te.dataset.sdAction,te);return}let ie=k.target.closest("[data-sd-filter]");ie&&(f.msgFilter=ie.dataset.sdFilter,h.querySelectorAll("[data-sd-filter]").forEach(function(ce){ce.classList.toggle("is-active",ce===ie)}),r())}),h.addEventListener("input",function(k){let j=k.target.closest("[data-sd-search]");j&&(f.msgQuery=j.value||"",r())}),h.addEventListener("mousemove",function(k){k.target.closest("[data-sd-timeline-inner]")&&C(k)}),h.addEventListener("mouseleave",function(k){k.target.closest&&k.target.closest("[data-sd-timeline-inner]")&&I()},!0)),f.sessionId=x(),f.sessionId?b(f.sessionId):S(ServerI18n.t("sessionDetailErrNoSessionSelected")),T||(T=!0,window.addEventListener("hashchange",oe))}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&(window.location.hash||"").indexOf("/session-detail")!==-1&&W()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});let h=window.location.hash||"";document.getElementById("settings-grid")&&!document.getElementById(c)&&h.indexOf("/session-detail")!==-1&&W(),window.addEventListener("admin-route-changed",function(k){(k&&k.detail&&k.detail.route)==="session-detail"&&W()}),window.addEventListener("hashchange",function(){(window.location.hash||"").indexOf("/session-detail")!==-1&&W()})})})()});var yn=be(()=>{(function(){"use strict";let c="sec-search-overview";var v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(l){return String(l).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},f=20,T={query:"",scope:"session",blockedOnly:!1,who:"",shown:f,results:[],total:0,loading:!1,searched:!1},M=0;function x(){return'<div id="'+c+'" class="admin-search-page hud-page-stack lg:col-span-2"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("searchPageTitle")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("searchPageNote")+'</p></div><div class="admin-search-bar"><input id="admin-search-input" type="search" class="admin-ui-input admin-search-input" placeholder="'+v(ServerI18n.t("searchInputPlaceholder"))+'" autocomplete="off" spellcheck="false" /><span id="admin-search-count" class="admin-search-count"></span></div><div class="admin-search-filters"><button type="button" class="admin-ui-chip admin-search-chip is-active" data-search-scope="session">'+v(ServerI18n.t("searchScopeSession"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-scope="all">'+v(ServerI18n.t("searchScopeAll"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-blocked>'+v(ServerI18n.t("searchOnlyBlocked"))+'</button><select class="admin-ui-select admin-search-who" data-search-who aria-label="'+v(ServerI18n.t("searchWhoAria"))+'"><option value="">'+v(ServerI18n.t("searchWhoAnyone"))+'</option></select><span class="admin-ui-spacer"></span><button type="button" id="admin-search-export-btn" class="admin-ui-action" hidden>'+v(ServerI18n.t("searchExportCsv"))+'</button></div><div id="admin-search-results" class="admin-search-results"><div id="admin-search-empty-state" class="admin-search-empty">'+v(ServerI18n.t("searchPromptStart"))+"</div></div></div>"}function B(l){if(!l)return 200;for(var i=0,s=0;s<Math.min(l.length,6);s++)i=i*31+l.charCodeAt(s)&65535;return i%360}function $(l,i){if(!i||!l)return v(l||"");var s=v(l),n=v(i);try{var o=new RegExp("("+n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return s.replace(o,'<mark class="admin-search-hit">$1</mark>')}catch{return s}}function N(l){if(!l)return"\u2014";try{var i=new Date(l);return i.toLocaleString(ServerI18n.dateLocale(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return l}}function D(){var l=T.results;return T.blockedOnly&&(l=l.filter(function(i){return(i.status||"shown")==="blocked"})),T.who&&(l=l.filter(function(i){return(i.nickname||"")===T.who})),l}function _(){var l=document.getElementById("admin-search-count");if(l){if(!T.searched||!T.query.trim()){l.textContent="";return}l.textContent=ServerI18n.t("searchResultCount",{n:D().length})}}function y(){var l=document.querySelector("[data-search-who]");if(l){var i=[];T.results.forEach(function(n){var o=(n.nickname||"").trim();o&&i.indexOf(o)===-1&&i.push(o)}),i.sort();var s=T.who;l.innerHTML='<option value="">'+v(ServerI18n.t("searchWhoAnyone"))+"</option>"+i.map(function(n){return'<option value="'+v(n)+'"'+(n===s?" selected":"")+">"+v(n)+"</option>"}).join("")}}function b(){var l=document.getElementById("admin-search-results"),i=document.getElementById("admin-search-empty-state"),s=document.getElementById("admin-search-export-btn");if(l){l.querySelectorAll(".admin-search-row, .admin-search-more").forEach(function(t){t.remove()});var n=function(t){i&&(i.style.display="block",i.textContent=t),s&&(s.hidden=!0)};if(T.loading)return n(ServerI18n.t("searchSearching"));if(!T.searched)return n(ServerI18n.t("searchPromptStart"));var o=D();if(o.length===0)return n(ServerI18n.t("searchNoMatch"));i&&(i.style.display="none"),s&&(s.hidden=!1);var u=Math.min(o.length,T.shown),r=document.createDocumentFragment();if(o.slice(0,u).forEach(function(t){var a=document.createElement("div");a.className="admin-search-row",a.innerHTML='<span class="admin-search-row__ts">'+v(N(t.timestamp))+'</span><span class="admin-search-row__text">'+$(t.text||"",T.query)+'</span><span class="admin-search-row__nick">'+v((t.nickname||"").trim()||ServerI18n.t("audienceAnonymous"))+'<span class="admin-search-row__delivery">'+v(ServerI18n.t("deliveryStatus_"+(t.status||"shown")))+(t.delivery_reason?"<br>"+v(ServerI18n.t("deliveryReason_"+t.delivery_reason)):"")+"</span></span>",r.appendChild(a)}),l.appendChild(r),o.length>u){var e=document.createElement("button");e.type="button",e.className="admin-search-more",e.dataset.searchMore="1",e.textContent=ServerI18n.t("searchMoreLeft",{n:o.length-u}),l.appendChild(e)}}}function P(){_(),y(),b()}async function E(){var l=T.query.trim();if(!l){T.loading=!1,T.searched=!1,T.results=[],T.total=0,P();return}T.loading=!0,P();try{var i="/admin/search?q="+encodeURIComponent(l);if(T.scope==="session"){var s=await L();s&&(i+="&since="+encodeURIComponent(s))}var n=Date.now(),o=await fetch(i,{credentials:"same-origin"}),u=Date.now()-n;if(!o.ok)throw new Error("HTTP "+o.status);var r=await o.json();T.results=Array.isArray(r.results)?r.results:[],T.total=typeof r.total=="number"?r.total:T.results.length,T.shown=f}catch(e){console.error("[admin-search] fetch error:",e),T.results=[],T.total=0,window.showToast&&window.showToast(ServerI18n.t("searchToastFailed",{msg:e.message||""}),!1)}finally{T.loading=!1,T.searched=!0,P()}}var A=null;async function L(){if(A!==null)return A;try{var l=await fetch("/admin/session/current",{credentials:"same-origin"});if(l.ok){var i=await l.json();if(i.status==="live"&&i.started_at)return A=new Date(i.started_at*1e3).toISOString(),A}}catch{}return A="",""}function O(){clearTimeout(M),M=setTimeout(E,300)}function S(){if(T.results.length){var l=[["nickname","fingerprint","timestamp","status","text","delivery_reason"].join(",")];T.results.forEach(function(o){var u=[o.nickname||"",o.fingerprint||"",o.timestamp||"",o.status||"",o.text||"",o.delivery_reason||""].map(function(r){return'"'+window.AdminUtils.csvSafeText(r).replace(/"/g,'""')+'"'});l.push(u.join(","))});var i=new Blob(["\uFEFF"+l.join(`
`)],{type:"text/csv;charset=utf-8"}),s=URL.createObjectURL(i),n=document.createElement("a");n.href=s,n.download="danmu-search-"+(T.query||"export")+".csv",document.body.appendChild(n),n.click(),document.body.removeChild(n),URL.revokeObjectURL(s)}}function g(){var l=document.getElementById(c);if(l){var i=document.getElementById("admin-search-input");i&&(i.addEventListener("input",function(){T.query=i.value,O()}),i.addEventListener("keydown",function(n){n.key==="Enter"&&(clearTimeout(M),T.query=i.value,E())})),l.addEventListener("click",function(n){var o=n.target.closest("[data-search-scope]");if(o){T.scope=o.dataset.searchScope,l.querySelectorAll("[data-search-scope]").forEach(function(r){r.classList.toggle("is-active",r===o)}),T.query.trim()&&O();return}var u=n.target.closest("[data-search-blocked]");if(u){T.blockedOnly=!T.blockedOnly,u.classList.toggle("is-active",T.blockedOnly),T.shown=f,P();return}if(n.target.closest("[data-search-more]")){T.shown+=f,b();return}}),l.addEventListener("change",function(n){var o=n.target.closest("[data-search-who]");o&&(T.who=o.value||"",T.shown=f,P())});var s=document.getElementById("admin-search-export-btn");s&&s.addEventListener("click",S)}}function m(){var l=document.querySelector(".admin-dash-grid"),i=document.getElementById(c);if(!(!l||!i)){var s=l.dataset.activeLeaf||"live";i.style.display=s==="search"?"":"none"}}function w(){var l=document.getElementById("settings-grid");!l||document.getElementById(c)||(l.insertAdjacentHTML("beforeend",x()),g(),m())}function d(){if(window.DANMU_CONFIG?.session?.logged_in){var l=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&w(),m()});l.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",m),document.addEventListener("admin-panel-rendered",function(){w(),m()}),w()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d):d()})()});var wn=be(()=>{(function(){"use strict";let c="sec-api-tokens-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(t){return String(t).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},f=[{id:"read:history",labelKey:"apiTokensScopeReadHistory",badge:"green",badgeTxt:"read:history"},{id:"read:stats",labelKey:"apiTokensScopeReadStats",badge:"cyan",badgeTxt:"read:stats"},{id:"fire:danmu",labelKey:"apiTokensScopeFireDanmu",badge:"amber",badgeTxt:"fire:danmu"},{id:"admin:*",labelKey:"apiTokensScopeAdminAll",badge:"red",badgeTxt:"admin:*"}],T=[{labelKey:"apiTokensExpiry7d",days:7},{labelKey:"apiTokensExpiry30d",days:30},{labelKey:"apiTokensExpiry90d",days:90,default:!0},{labelKey:"apiTokensExpiryPermanent",days:null}],M={tokens:[],loading:!1,creating:!1,newTokenRaw:null,formError:null};function x(t){if(!t)return"\u2014";try{let a=new Date(t);if(isNaN(a.getTime()))return String(t);let p=C=>String(C).padStart(2,"0");return`${a.getFullYear()}-${p(a.getMonth()+1)}-${p(a.getDate())}`}catch{return String(t)}}function B(t){if(!t)return null;try{let a=new Date(t);if(isNaN(a.getTime()))return null;let p=C=>String(C).padStart(2,"0");return`${a.getFullYear()}-${p(a.getMonth()+1)}-${p(a.getDate())} ${p(a.getHours())}:${p(a.getMinutes())}`}catch{return null}}function $(t){let a=Number(t);return isNaN(a)?"0":a.toLocaleString()}function N(t){if(!t||t.enabled===!1)return"inactive";if(!t.expires_at)return"active";try{let a=new Date(t.expires_at).getTime(),p=Date.now();if(a<p)return"expired";if(a-p<168*3600*1e3)return"expiring"}catch{}return"active"}function D(t){if(!t)return 1/0;try{return Math.floor((Date.now()-new Date(t).getTime())/864e5)}catch{return 1/0}}function _(t){return!t||!t.length?'<span class="admin-ui-pill admin-at-scope-badge is-muted">\u2014</span>':t.map(function(a){let p="admin-ui-pill admin-at-scope-badge";return a==="admin:*"?p+=" is-danger":a.startsWith("fire:")?p+=" is-warn":a.startsWith("read:stats")?p+=" is-cyan":p+=" is-success",`<span class="${p}">${v(a)}</span>`}).join(" ")}function y(t){let a="admin-ui-dot admin-at-dot";return t==="active"?a+=" is-success":t==="expiring"?a+=" is-warn":t==="expired"?a+=" is-danger":a+=" is-muted",`<span class="${a}" aria-hidden="true"></span>`}function b(){let t=f.map(function(p){let C=p.id==="admin:*"?`<span class="admin-at-scope-warn" id="adminAtAdminWarn" hidden>${ServerI18n.t("apiTokensAdminScopeWarn")}</span>`:"",F=`admin-ui-pill admin-at-scope-badge is-${p.badge==="red"?"danger":p.badge==="amber"?"warn":p.badge==="green"?"success":p.badge}`;return`
        <label class="admin-ui-option-row admin-at-scope-row" for="adminAtScope_${p.id.replace(/[^a-z0-9]/g,"_")}">
          <input
            type="checkbox"
            id="adminAtScope_${p.id.replace(/[^a-z0-9]/g,"_")}"
            class="admin-ui-checkbox admin-at-scope-cb"
            value="${v(p.id)}"
          >
          <span class="${F}">${v(p.badgeTxt)}</span>
          <span class="admin-at-scope-label">${v(ServerI18n.t(p.labelKey))}</span>
          ${C}
        </label>
      `}).join(""),a=T.map(function(p){let C=p.default?"checked":"";return`
        <label class="admin-ui-choice admin-at-expiry-btn">
          <input type="radio" name="adminAtExpiry" value="${p.days!==null?String(p.days):"null"}" ${C} class="sr-only">
          <span>${v(ServerI18n.t(p.labelKey))}</span>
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
                    placeholder="e.g. OBS Widget \xB7 ci-bot \xB7 SlideSync"
                    maxlength="80"
                    required
                    autocomplete="off"
                  >
                </div>

                <!-- Scopes -->
                <div class="admin-at-field">
                  <div class="admin-ui-monolabel" style="margin-bottom:8px">${ServerI18n.t("uiScopes")} \xB7 ${ServerI18n.t("apiTokensScopesLabel")}</div>
                  <div class="admin-at-scopes" id="adminAtScopes">
                    ${t}
                  </div>
                </div>

                <!-- Expiry -->
                <div class="admin-at-field">
                  <div class="admin-ui-monolabel" style="margin-bottom:8px">${ServerI18n.t("uiExpiry")} \xB7 ${ServerI18n.t("apiTokensExpiryLabel")}</div>
                  <div class="admin-at-expiry-row" id="adminAtExpiryRow">
                    ${a}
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
    `}async function P(){O(!0);try{let t=await fetch("/admin/api-tokens",{credentials:"same-origin"});if(!t.ok)throw new Error(`HTTP ${t.status}`);let a=await t.json();M.tokens=a.tokens||a||[],g()}catch(t){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastLoadFailed",{msg:t.message||ServerI18n.t("apiTokensUnknownError")}),!1)}finally{O(!1)}}async function E(t){M.creating=!0,S(!0),i();try{let a=await csrfFetch("/admin/api-tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!a.ok){let I=await a.json().catch(()=>({}));throw new Error(I.error||I.message||`HTTP ${a.status}`)}let p=await a.json(),C=p.token||p.raw_token||p.access_token||null;M.newTokenRaw=C,m(C),d(),await P(),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreated"),!0)}catch(a){l(ServerI18n.t("apiTokensFormErrCreateFailed",{msg:a.message||ServerI18n.t("apiTokensUnknownError")})),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreateFailed",{msg:a.message||""}),!1)}finally{M.creating=!1,S(!1)}}async function A(t,a){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("apiTokensRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeUndone"),severity:"danger",body:`<div style="line-height:1.7">${ServerI18n.t("apiTokensRevokeBody")}</div><div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">${v(a||t)}</div>`,confirmLabel:ServerI18n.t("apiTokensRevoke")}))try{let C=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(t)}`,{method:"DELETE"});if(!C.ok){let I=await C.json().catch(()=>({}));throw new Error(I.error||I.message||`HTTP ${C.status}`)}window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevoked"),!0),await P()}catch(C){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevokeFailed",{msg:C.message||""}),!1)}}async function L(t,a){try{let p=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(t)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:a})});if(!p.ok){let C=await p.json().catch(()=>({}));throw new Error(C.error||C.message||`HTTP ${p.status}`)}window.showToast&&window.showToast(a?ServerI18n.t("apiTokensToastEnabled"):ServerI18n.t("apiTokensToastDisabled"),!0),await P()}catch(p){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastActionFailed",{msg:p.message||""}),!1)}}function O(t){let a=document.querySelector("[data-at-list-loading]");a&&(a.hidden=!t)}function S(t){let a=document.getElementById("adminAtSubmitBtn");a&&(a.disabled=t,a.textContent=t?ServerI18n.t("apiTokensGenerating"):ServerI18n.t("apiTokensGenerateBtn"))}function g(){let t=M.tokens,a=document.querySelector("[data-at-empty]"),p=document.querySelector("[data-at-table-wrap]"),C=document.querySelector("[data-at-tbody]");if(!(!a||!p||!C)){if(!t||t.length===0){if(!a.firstElementChild&&window.AdminEmpty){let I=window.AdminEmpty.renderCustom({icon:"\u26BF",title:ServerI18n.t("apiTokensEmptyTitle"),desc:ServerI18n.t("apiTokensEmptyDesc")});I.dataset.emptyKind="api-tokens",a.appendChild(I)}a.hidden=!1,p.hidden=!0;return}a.hidden=!0,p.hidden=!1,C.innerHTML=t.map(function(I){let F=N(I),U=y(F),V=I.scopes||I.scope||[],oe=Array.isArray(V)?V:String(V).split(",").map(q=>q.trim()).filter(Boolean),R=D(I.last_used_at)>=90?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensUnusedWarn")}</span>`:"",h=F==="expired"?`<span class="admin-ui-pill admin-at-badge is-danger">${ServerI18n.t("apiTokensExpiredBadge")}</span>`:"",k=F==="expiring"?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensExpiringBadge")}</span>`:"",j=I.last_used_at?`${B(I.last_used_at)||x(I.last_used_at)}<br><span class="admin-at-ip">${v(I.last_used_ip||"")}</span>`:ServerI18n.t("apiTokensNeverUsed");return`
        <tr class="admin-at-row" data-token-id="${v(I.id||I.token_id||"")}">
          <td class="admin-at-td-label">
            ${U}
            <span class="admin-at-label-text">${v(I.label||I.name||"\u2014")}</span>
            ${R}${h}${k}
          </td>
          <td class="admin-at-td-prefix">
            <span class="admin-at-prefix">${v(I.prefix||I.id_prefix||"\u2014")}</span>
            <div class="admin-at-scopes-cell">${_(oe)}</div>
          </td>
          <td class="admin-at-td-used">${j}</td>
          <td class="admin-at-td-usage">${$(I.usage_count||I.use_count)}</td>
          <td class="admin-at-td-created">${x(I.created_at)}</td>
          <td class="admin-at-td-actions">
            <button
              type="button"
              class="admin-ui-action admin-at-row-btn"
              data-at-action="toggle"
              data-token-id="${v(I.id||I.token_id||"")}"
              data-token-enabled="${I.enabled===!1?"0":"1"}"
              title="${I.enabled===!1?ServerI18n.t("apiTokensEnableTitle"):ServerI18n.t("apiTokensDisableTitle")}"
            >${I.enabled===!1?ServerI18n.t("apiTokensEnableLabel"):ServerI18n.t("apiTokensDisableLabel")}</button>
            <button
              type="button"
              class="admin-ui-action is-danger admin-at-row-btn"
              data-at-action="revoke"
              data-token-id="${v(I.id||I.token_id||"")}"
              data-token-label="${v(I.label||I.name||"")}"
            >${ServerI18n.t("apiTokensRevoke")}</button>
          </td>
        </tr>
      `}).join("")}}function m(t){let a=document.getElementById("adminAtSuccessBanner"),p=document.getElementById("adminAtTokenDisplay"),C=document.getElementById("adminAtCreateForm");a&&(a.hidden=!1),p&&t&&(p.value=t),C&&(C.style.opacity="0.5"),a&&a.scrollIntoView({behavior:"smooth",block:"nearest"})}function w(){let t=document.getElementById("adminAtSuccessBanner"),a=document.getElementById("adminAtCreateForm");t&&(t.hidden=!0),a&&(a.style.opacity=""),M.newTokenRaw=null}function d(){let t=document.getElementById("adminAtCreateForm");t&&t.reset(),document.querySelectorAll(".admin-at-expiry-btn").forEach(function(C){C.classList.remove("is-active")});let a=document.querySelector("input[name='adminAtExpiry'][value='90']");if(a){a.checked=!0;let C=a.closest(".admin-at-expiry-btn");C&&C.classList.add("is-active")}let p=document.getElementById("adminAtAdminWarn");p&&(p.hidden=!0),i()}function l(t){let a=document.getElementById("adminAtFormError");a&&(a.hidden=!1,a.textContent=t)}function i(){let t=document.getElementById("adminAtFormError");t&&(t.hidden=!0,t.textContent="")}function s(){let t=document.getElementById("adminAtLabel"),a=t?t.value.trim():"",p=[];document.querySelectorAll(".admin-at-scope-cb:checked").forEach(function(U){p.push(U.value)});let C=document.querySelector("input[name='adminAtExpiry']:checked"),I=C?C.value:"90",F=I==="null"?null:parseInt(I,10);return{label:a,scopes:p,expiry_days:F}}function n(t){return t.label?t.label.length>80?ServerI18n.t("apiTokensErrLabelTooLong"):!t.scopes||t.scopes.length===0?ServerI18n.t("apiTokensErrNeedScope"):null:ServerI18n.t("apiTokensErrNeedLabel")}function o(t){if(t.preventDefault(),M.creating)return;i();let a=s(),p=n(a);if(p){l(p);return}E(a)}function u(){let t=M.newTokenRaw;if(!t)return;let a=document.getElementById("adminAtCopyBtn");window.AdminUtils.copyText(t,ServerI18n.t("apiTokensToastCopied")).then(function(p){!p||!a||(a.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){a.textContent=ServerI18n.t("apiTokensCopyBtn")},2500))})}function r(){let t=document.getElementById(c);if(!t)return;t.addEventListener("click",function(I){let F=I.target.closest("[data-at-action]");if(F){let V=F.dataset.atAction;if(V==="revoke"){let oe=F.dataset.tokenId,W=F.dataset.tokenLabel;A(oe,W)}else if(V==="toggle"){let oe=F.dataset.tokenId,W=F.dataset.tokenEnabled==="1";L(oe,!W)}else V==="copy-token"&&u();return}let U=I.target.closest(".admin-at-expiry-btn");U&&(document.querySelectorAll(".admin-at-expiry-btn").forEach(function(V){V.classList.remove("is-active")}),U.classList.add("is-active"))});let a=document.getElementById("adminAtScope_admin__");a&&a.addEventListener("change",function(){let I=document.getElementById("adminAtAdminWarn");I&&(I.hidden=!a.checked)});let p=document.getElementById("adminAtCreateForm");p&&p.addEventListener("submit",o);let C=document.querySelector("input[name='adminAtExpiry'][value='90']");if(C){let I=C.closest(".admin-at-expiry-btn");I&&I.classList.add("is-active")}}function e(){let t=document.getElementById("settings-grid");if(!t||document.getElementById(c))return;t.insertAdjacentHTML("beforeend",b()),r();let a=document.getElementById(c);a.addEventListener("toggle",()=>{a.open&&P()})}document.addEventListener("admin-route-mount",({detail:t})=>{t.route==="system"&&t.leaf==="integrations"&&e()})})()});var Sn=be(()=>{(function(){"use strict";let c="sec-wcag-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(d){return String(d).replace(/[&<>"']/g,function(l){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[l]})};function f(d){let l=d.replace(/^#/,""),i=l.length===3?l.split("").map(function(s){return s+s}).join(""):l;return[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}function T(d){return d<=.04045?d/12.92:Math.pow((d+.055)/1.055,2.4)}function M(d){let l=f(d);return .2126*T(l[0])+.7152*T(l[1])+.0722*T(l[2])}function x(d,l){let i=M(d),s=M(l),n=Math.max(i,s),o=Math.min(i,s);return(n+.05)/(o+.05)}function B(d){return d>=7?"AAA":d>=4.5?"AA":d>=3?"AA-large":"fail"}function $(d,l){let i=M(l),s=[],n=f(d);for(let o=.05;o<=.6&&s.length<3;o+=.05){let r="#"+n.map(function(t){return Math.min(1,t+o)}).map(function(t){return Math.round(t*255).toString(16).padStart(2,"0")}).join("").toUpperCase(),e=x(r,l);e>=4.5&&s.push({hex:r,ratio:e})}return s}let N=[{nameKey:"wcagPairWhiteBlack",fg:"#FFFFFF",bg:"#000000"},{nameKey:"wcagPairCyanBlack",fg:"#38BDF8",bg:"#000000"},{nameKey:"wcagPairYellowBlack",fg:"#FBBF24",bg:"#000000"},{nameKey:"wcagPairRedBlack",fg:"#F87171",bg:"#000000"},{nameKey:"wcagPairSystemRedWhite",fg:"#DC2626",bg:"#FFFFFF"},{nameKey:"wcagPairGreenProjection",fg:"#86EFAC",bg:"#0F172A"},{nameKey:"wcagPairSystemMessagePanel",fg:"#94A3B8",bg:"#1E293B"},{nameKey:"wcagPairAuxGrayCard",fg:"#64748B",bg:"#1E293B"}],D={fg:"#FB7185",bg:"#000000"},_="minmax(0, 1.2fr) minmax(0, 1.6fr) 68px 88px",y={AAA:{mod:"is-pass",label:"\u2713 AAA"},AA:{mod:"is-pass",label:"\u2713 AA"},"AA-large":{mod:"is-large",labelKey:"wcagPillLevelAALarge"},fail:{mod:"is-fail",label:"\u2717 FAIL"}};function b(){let d=N.filter(function(s){return B(x(s.fg,s.bg))!=="fail"}).length,l=N.length-d,i=Math.round(d/N.length*100);return`
      <div id="${c}" class="admin-wcag-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("wcagPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("wcagPageNote")}</p>
        </div>

        <div class="hud-page-grid-2-wide">
          <!-- Left: pairs table -->
          <div class="hud-page-col-gap">
            <div class="hud-stats-strip">
              ${P("PASS AA+",d,ServerI18n.t("wcagStatPassLabel"))}
              ${P("BELOW AA",l,ServerI18n.t("wcagStatFailLabel"))}
              ${P("PAIRS",N.length,ServerI18n.t("wcagStatPairsLabel"))}
              ${P("PASS RATE",i+"%",ServerI18n.t("wcagStatRateLabel"))}
              <div class="admin-wcag-meter" role="img" aria-label="${ServerI18n.t("wcagMeterAriaLabel",{rate:i})}">
                <div class="admin-wcag-meter-fill" style="width:${i}%"></div>
              </div>
            </div>

            <div class="hud-table" data-wcag-pairs>
              <div class="hud-table-head" style="grid-template-columns:${_}">
                <span>${ServerI18n.t("wcagColHeadTheme")}</span>
                <span>${ServerI18n.t("wcagColHeadSample")}</span>
                <span class="admin-wcag-col-num">${ServerI18n.t("wcagColHeadContrast")}</span>
                <span>${ServerI18n.t("wcagColHeadLevel")}</span>
              </div>
              ${N.map(function(s,n){return E(s,n)}).join("")}
            </div>

            <div class="admin-wcag-guardrail">
              <span class="admin-ui-monolabel">${ServerI18n.t("mlBuiltInGuardrail")}</span>
              ${ServerI18n.t("wcagGuardrailNote")}
            </div>
          </div>

          <!-- Right: single-pair tester -->
          <div class="admin-ui-card hud-page-col-gap admin-wcag-tester" data-wcag-tester>
            ${A()}
          </div>
        </div>
      </div>`}function P(d,l,i){return`
      <div class="hud-stat-tile">
        <span class="hud-stat-tile-value">${v(String(l))}</span>
        <span class="hud-stat-tile-label">${v(i)}</span>
      </div>`}function E(d,l){let i=x(d.fg,d.bg),s=B(i),n=y[s],o=ServerI18n.t(d.nameKey),u=n.labelKey?ServerI18n.t(n.labelKey):n.label,r=s==="fail"?ServerI18n.t("wcagWarnFail"):s==="AA-large"?ServerI18n.t("wcagWarnLargeOnly"):"";return`
      <div class="hud-table-row admin-wcag-pair-row" style="grid-template-columns:${_}"
        data-wcag-pair-idx="${l}" role="button" tabindex="0"
        aria-label="${v(ServerI18n.t("wcagPairAriaLabel",{name:o,ratio:i.toFixed(2),level:u.slice(2)}))}">
        <span class="admin-wcag-pair-name">${v(o)}</span>
        <span class="admin-wcag-swatch" data-wcag-specimen style="background:${v(d.bg)}">
          <span class="admin-wcag-swatch-aa" style="color:${v(d.fg)}">${ServerI18n.t("wcagSwatchSample")}</span>
          <span class="admin-wcag-swatch-hex" style="color:${v(d.fg)}">${v(d.fg)} / ${v(d.bg)}</span>
        </span>
        <span class="admin-wcag-ratio">${i.toFixed(2)}<span class="unit">:1</span></span>
        <span class="hud-pill admin-wcag-pill ${n.mod}">${u}</span>
        ${r?`<span class="admin-wcag-warn">\u26A0 ${r}</span>`:""}
      </div>`}function A(){let d=x(D.fg,D.bg),l=B(d),i=y[l],s=i.labelKey?ServerI18n.t(i.labelKey):i.label,n=$(D.fg,D.bg);return`
      <div class="admin-ui-section-head">
        <span class="admin-ui-monolabel">${ServerI18n.t("wcagSinglePairTesterLabel")}</span>
      </div>

      <div class="admin-wcag-fields">
        ${L(ServerI18n.t("wcagForegroundLabel"),D.fg,"fg")}
        ${L(ServerI18n.t("wcagBackgroundLabel"),D.bg,"bg")}
      </div>

      <div class="admin-wcag-preview" data-wcag-specimen style="background:${v(D.bg)}">
        <div class="admin-wcag-preview-lg" style="color:${v(D.fg)}">${ServerI18n.t("wcagPreviewLarge")}</div>
        <div class="admin-wcag-preview-md" style="color:${v(D.fg)}">The quick brown fox jumps over</div>
        <div class="admin-wcag-preview-sm" style="color:${v(D.fg)}">${ServerI18n.t("wcagPreviewSmall")}</div>
      </div>

      <div class="admin-wcag-result">
        <div class="hud-stat-tile">
          <span class="hud-stat-tile-value">${d.toFixed(2)}<span class="admin-wcag-unit"> : 1</span></span>
        </div>
        <span class="hud-pill admin-wcag-pill ${i.mod}">${s}</span>
      </div>

      <div class="admin-wcag-levels">
        ${O(ServerI18n.t("wcagCheckAANormal"),d>=4.5)}
        ${O(ServerI18n.t("wcagCheckAALarge"),d>=3)}
        ${O(ServerI18n.t("wcagCheckAAANormal"),d>=7)}
        ${O(ServerI18n.t("wcagCheckAAALarge"),d>=4.5)}
      </div>

      ${n.length?`
        <div class="admin-wcag-sugg">
          <div class="admin-ui-monolabel">${ServerI18n.t("wcagSuggForegroundLabel")}</div>
          <div class="admin-wcag-sugg-chips">
            ${n.map(function(o){return`<button type="button" class="admin-wcag-sugg-chip" data-wcag-sugg="${v(o.hex)}"
                title="${v(ServerI18n.t("wcagSuggApplyTitle",{ratio:o.ratio.toFixed(2)}))}">
                <span class="admin-wcag-sugg-plate" data-wcag-specimen
                  style="background:${v(D.bg)};color:${v(o.hex)}">${v(o.hex)}</span>
                <span class="admin-wcag-sugg-ratio">${o.ratio.toFixed(1)}:1</span>
              </button>`}).join("")}
          </div>
        </div>`:""}`}function L(d,l,i){let s="wcag-tester-"+i;return`
      <div class="admin-wcag-field">
        <label class="admin-ui-monolabel" for="${s}">${v(d)}</label>
        <div class="admin-wcag-field-row">
          <span class="admin-wcag-dot" style="background:${v(l)}"></span>
          <input type="text" id="${s}" class="admin-ui-input" data-wcag-tester-${i}
            aria-label="${v(ServerI18n.t("wcagHexAria",{label:d}))}"
            value="${v(l)}" placeholder="#RRGGBB" maxlength="7" />
        </div>
      </div>`}function O(d,l){return`<div class="admin-wcag-level ${l?"is-pass":"is-fail"}">
      <span class="admin-wcag-level-icon">${l?"\u2713":"\u2717"}</span>
      <span>${v(d)}</span>
    </div>`}function S(){let d=document.getElementById(c);d&&(d.addEventListener("click",function(l){let i=l.target.closest("[data-wcag-pair-idx]");if(i){g(i);return}let s=l.target.closest("[data-wcag-sugg]");s&&(D.fg=s.dataset.wcagSugg,m())}),d.addEventListener("keydown",function(l){if(l.key!=="Enter"&&l.key!==" "&&l.key!=="Spacebar")return;let i=l.target.closest("[data-wcag-pair-idx]");i&&(l.preventDefault(),g(i))}),d.addEventListener("input",function(l){let i=l.target.closest("[data-wcag-tester-fg]"),s=l.target.closest("[data-wcag-tester-bg]");i&&/^#[0-9A-Fa-f]{6}$/.test(i.value)&&(D.fg=i.value.toUpperCase(),m()),s&&/^#[0-9A-Fa-f]{6}$/.test(s.value)&&(D.bg=s.value.toUpperCase(),m())}))}function g(d){let l=N[parseInt(d.dataset.wcagPairIdx,10)];l&&(D.fg=l.fg,D.bg=l.bg,m())}function m(){let d=document.querySelector("[data-wcag-tester]");d&&(d.innerHTML=A())}function w(){let d=document.getElementById("settings-grid");!d||document.getElementById(c)||(d.insertAdjacentHTML("beforeend",b()),S())}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&w()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(c)&&w()})})()});var kn=be(()=>{(function(){"use strict";let c="danmu.onboarding.done",v="admin-onboarding-root",M=[{titleKey:"obStep1Title",bodyKey:"obStep1Body",labelKey:"obStep1Label",target:".admin-cockpit-overlay",side:"bottom"},{titleKey:"obStep2Title",bodyKey:"obStep2Body",labelKey:"obStep2Label",target:".admin-cockpit-stats-actions",side:"bottom"},{titleKey:"obStep3Title",bodyKey:"obStep3Body",labelKey:"obStep3Label",target:"#sec-live-feed .admin-lf-v4__card, #sec-live-feed",side:"top"}],x=0,B=!1,$=null;window.AdminOnboarding={start:b,isDone:function(){try{return!!localStorage.getItem(c)}catch{return!1}},reset:function(){try{localStorage.removeItem(c)}catch{}}};let N=new Set(["live"]);function D(){if(B||window.AdminOnboarding.isDone()||!N.has(_()))return;let d=()=>!!document.querySelector(".admin-session-banner-live");d()||setTimeout(()=>{if(B||window.AdminOnboarding.isDone()||d()||!N.has(_())||document.activeElement?.matches("input, textarea, select, [contenteditable=true]")||document.querySelector("[data-sess-name]")?.value)return;let l=document.querySelectorAll('dialog[open], [role="dialog"]:not([aria-hidden="true"])');Array.from(l).some(i=>i.getClientRects().length)||b()},1200)}function _(){let d=document.querySelector(".admin-dash-grid");return d&&d.dataset.activeRoute||"live"}function y(){((window.location.hash.match(/^#\/(\S+)/)||[])[1]||"")==="onboarding-tour"&&b()}function b(){B||($=document.activeElement,B=!0,x=0,O())}function P(d){if(!B)return;B=!1,document.body.removeEventListener("click",A),document.removeEventListener("keydown",L),window.removeEventListener("resize",S);let l=document.getElementById(v);if(l&&l.remove(),$?.isConnected&&$.focus({preventScroll:!0}),$=null,d)try{localStorage.setItem(c,"1")}catch{}if(window.location.hash==="#/onboarding-tour"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function E(){x<M.length-1?(x++,S()):P(!0)}function A(d){let l=d.target.closest("[data-ob-action]");l&&(d.stopPropagation(),l.dataset.obAction==="next"?E():l.dataset.obAction==="skip"&&P(!1))}function L(d){B&&d.key==="Escape"&&(d.preventDefault(),P(!1))}function O(){let d=document.getElementById(v);d&&d.remove();let l=document.createElement("div");l.id=v,l.className="admin-ob-root",l.setAttribute("role","dialog"),l.setAttribute("aria-modal","false"),l.setAttribute("aria-label",ServerI18n.t("obAriaLabel")),document.body.appendChild(l),document.body.addEventListener("click",A),document.addEventListener("keydown",L),window.addEventListener("resize",S),S()}function S(){let d=document.getElementById(v);if(!d)return;let l=M[x],i=M.length,s=m(l.target),n=window.innerWidth,o=window.innerHeight,u=Math.min(360,n-32),r="";s?r='<div class="admin-ob-spot" style="left:'+(s.left-8)+"px;top:"+(s.top-8)+"px;width:"+(s.width+16)+"px;height:"+(s.height+16)+'px;"></div>':r='<div class="admin-ob-scrim"></div>';let e=(n-u)/2,t=o/2-110,a="none";if(s){let V=s.left+s.width/2;l.side==="top"?(e=V-u/2,t=s.top-16,a="bottom"):l.side==="right"?(e=s.right+16+8,t=s.top,a="left"):(e=V-u/2,t=s.bottom+16+8,a="top"),e=Math.max(16,Math.min(n-u-16,e))}let p=M.map(function(V,oe){return'<span class="admin-ob-progress-item'+(oe===x?" is-current":"")+'">'+(oe+1)+" "+w(ServerI18n.t(V.labelKey))+"</span>"+(oe<i-1?'<span class="admin-ob-progress-sep">\xB7</span>':"")}).join(""),C=d.contains(document.activeElement)?document.activeElement.dataset.obAction:null;d.innerHTML=r+'<div class="admin-ob-bubble" data-arrow="'+a+'" style="left:'+e+"px;top:"+t+'px"><div class="admin-ob-count">'+(x+1)+" / "+i+'</div><div class="admin-ob-title">'+w(ServerI18n.t(l.titleKey))+'</div><div class="admin-ob-body">'+w(ServerI18n.t(l.bodyKey))+'</div><div class="admin-ob-foot"><button type="button" class="admin-ob-skip" data-ob-action="skip">'+w(ServerI18n.t("obSkip"))+'</button><div class="admin-ob-foot-spacer"></div><button type="button" class="admin-ob-next" data-ob-action="next">'+w(ServerI18n.t(x===i-1?"obDone":"obNext"))+'</button></div><div class="admin-ob-progress">'+p+"</div></div>";let I=d.querySelector(".admin-ob-bubble");if(!I)return;I.querySelector(C==="skip"?".admin-ob-skip":".admin-ob-next")?.focus({preventScroll:!0}),I.scrollHeight>o-32&&(I.style.maxHeight=o-32+"px",I.style.overflowY="auto");let U=I.offsetHeight;if(!s){I.style.top=Math.max(16,(o-U)/2)+"px";return}if(l.side==="top")I.style.top=Math.max(16,Math.min(o-16-U,s.top-16-8-U))+"px";else if(t+U>o-16){let V=s.top-16-8-U;V>=16?(I.style.top=V+"px",I.setAttribute("data-arrow","bottom")):(I.style.top=Math.max(16,o-U-16)+"px",I.setAttribute("data-arrow","none"))}g(I,s)}function g(d,l){let i=d.getAttribute("data-arrow");if(i==="none")return;let s=d.getBoundingClientRect(),n=i==="top"||i==="bottom",o=n?l.left+l.width/2-s.left:l.top+l.height/2-s.top,u=n?s.width:s.height,r=Math.max(16,Math.min(u-32,o-8));d.style.setProperty("--ob-arrow",r+"px")}function m(d){if(!d)return null;let l=document.querySelector(d);if(!l)return null;let i=l.getBoundingClientRect();return i.width<8||i.height<8||i.bottom<0||i.top>window.innerHeight?null:i}function w(d){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(d):d==null?"":String(d).replace(/[&<>"']/g,function(l){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[l]})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(window.addEventListener("hashchange",y),y(),window.addEventListener("hashchange",function(){N.has(_())&&setTimeout(D,600)}),setTimeout(D,800))})})()});var Ln=be(()=>{var ps=ye(it()),fs=ye(st()),vs=ye(ot()),hs=ye(rt()),gs=ye(lt()),bs=ye(dt()),ys=ye(ct()),ws=ye(ut()),Ss=ye(mt()),ks=ye(pt()),Is=ye(ft()),_s=ye(vt()),Ts=ye(ht()),Es=ye(gt()),$s=ye(bt()),xs=ye(yt()),Ls=ye(wt()),As=ye(St()),Cs=ye(kt()),Bs=ye(It()),Fs=ye(_t()),Ds=ye(Tt()),Ms=ye(Et()),Ns=ye($t()),Ps=ye(xt()),Rs=ye(Lt()),qs=ye(At()),Os=ye(Ct()),Hs=ye(Bt()),js=ye(Ft()),Us=ye(Dt()),Ks=ye(Mt()),Ws=ye(Nt()),Gs=ye(Pt()),Vs=ye(Rt()),zs=ye(qt()),Js=ye(Ot()),Ys=ye(Ht()),Qs=ye(jt()),Xs=ye(Ut()),Zs=ye(Kt()),eo=ye(Wt()),to=ye(Gt()),no=ye(Vt()),ao=ye(zt()),io=ye(Jt()),so=ye(Yt()),oo=ye(Qt()),ro=ye(Xt()),lo=ye(Zt()),co=ye(en()),uo=ye(tn()),mo=ye(nn()),po=ye(an()),fo=ye(sn()),vo=ye(on()),ho=ye(rn()),go=ye(ln()),bo=ye(dn()),yo=ye(cn()),wo=ye(un()),So=ye(mn()),ko=ye(pn()),Io=ye(fn()),_o=ye(vn()),To=ye(hn()),Eo=ye(gn()),$o=ye(bn()),xo=ye(yn()),Lo=ye(wn()),Ao=ye(Sn()),Co=ye(kn())});Ln();})();
