/* AUTO-GENERATED — do NOT edit. Source: the <script> list in templates/admin.html
 * Regenerate: npm run build:admin-js  (see scripts/build-admin-bundle.mjs) */
(()=>{var In=Object.create;var at=Object.defineProperty;var _n=Object.getOwnPropertyDescriptor;var Tn=Object.getOwnPropertyNames;var En=Object.getPrototypeOf,$n=Object.prototype.hasOwnProperty;var ge=(c,f)=>()=>{try{return f||c((f={exports:{}}).exports,f),f.exports}catch(p){throw f=0,p}};var xn=(c,f,p,_)=>{if(f&&typeof f=="object"||typeof f=="function")for(let N of Tn(f))!$n.call(c,N)&&N!==p&&at(c,N,{get:()=>f[N],enumerable:!(_=_n(f,N))||_.enumerable});return c};var ye=(c,f,p)=>(p=c!=null?In(En(c)):{},xn(f||!c||!c.__esModule?at(p,"default",{value:c,enumerable:!0}):p,c));var it=ge(()=>{(function(){"use strict";var c=4,f=2500,p=3e3,_=Object.create(null);function N(){return Date.now()}function $(E,C){return(C?"ok:":"err:")+E}function L(E,C){return"var("+E+", "+C+")"}function A(E){return E?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>'}function M(E){for(var C=Array.prototype.slice.call(E.children);C.length>c;){var x=C.shift();x&&x.parentNode&&x.parentNode.removeChild(x)}}function D(E,C){E.remaining=C,E.startedAt=N(),E.timer=setTimeout(function(){g(E)},C)}function T(E){E.timer&&(clearTimeout(E.timer),E.timer=null,E.remaining=Math.max(600,E.remaining-(N()-E.startedAt)))}function y(E){E.timer||!E.el.parentNode||D(E,E.remaining)}function g(E){clearTimeout(E.timer),E.timer=null,E.key&&_[E.key]===E&&delete _[E.key];var C=E.el;!C||!C.parentNode||(C.style.opacity="0",C.style.transform="translateX(8px)",setTimeout(function(){C.parentNode&&C.parentNode.removeChild(C)},180))}function R(E,C){var x=document.getElementById("toast-container");if(x){C=C!==!1;var P=$(String(E),C),k=_[P];if(k&&k.el.parentNode&&N()-k.startedAt<f){k.count+=1,k.countEl&&(k.countEl.textContent="\xD7"+k.count,k.countEl.hidden=!1),T(k),y(k);return}var b=C?L("--color-ink-success","#639922"):L("--color-ink-error","#e24b4a"),d=L("--color-surface","#ffffff"),w=L("--color-text-primary","#1a1a1a"),v=L("--color-border-soft","rgba(0,0,0,.12)"),l=document.createElement("div");l.style.cssText=["display:flex","align-items:center","gap:10px","min-width:220px","max-width:340px","padding:10px 12px","background:"+d,"color:"+w,"border:1px solid "+v,"border-left:3px solid "+b,"border-radius:10px","box-shadow:0 8px 24px rgba(0,0,0,.18)","font-size:13px","line-height:1.45","opacity:0","transform:translateX(8px)","transition:opacity 180ms ease-out, transform 180ms ease-out","pointer-events:auto"].join(";");var i=document.createElement("span");i.style.cssText="display:inline-flex;color:"+b+";flex:0 0 auto",i.innerHTML=A(C);var s=document.createElement("span");s.style.cssText="flex:1 1 auto;min-width:0;overflow-wrap:anywhere",s.textContent=E;var t=document.createElement("span");t.hidden=!0,t.style.cssText="flex:0 0 auto;font-variant-numeric:tabular-nums;font-size:12px;opacity:.65",l.appendChild(i),l.appendChild(s),l.appendChild(t),x.appendChild(l),M(x),requestAnimationFrame(function(){l.style.opacity="1",l.style.transform="translateX(0)"});var o={key:P,el:l,countEl:t,count:1,timer:null,remaining:p,startedAt:N()};_[P]=o,D(o,p),l.addEventListener("mouseenter",function(){T(o)}),l.addEventListener("mouseleave",function(){y(o)}),l.addEventListener("focusin",function(){T(o)}),l.addEventListener("focusout",function(){y(o)})}}window.showToast=R})()});var st=ge(()=>{(function(){"use strict";var c="admin-details-open-state";function f(){try{return JSON.parse(localStorage.getItem(c))||{}}catch{return{}}}function p(k){try{localStorage.setItem(c,JSON.stringify(k))}catch{}}var _={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function N(k){return k==null?"":String(k).replace(/[&<>"']/g,function(b){return _[b]})}function $(){var k=document.querySelector("script[nonce]");return k&&k.nonce||""}function L(k,b){var d=$();return"<style"+(k?' id="'+N(k)+'"':"")+(d?' nonce="'+N(d)+'"':"")+">"+(b||"")+"</style>"}var A='<svg class="admin-icon-close" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:middle" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',M=[],D=null;function T(k){if(!k)return!1;for(var b=k,d=null;b&&b!==document.documentElement;d=b,b=b.parentElement)if(b.style&&b.style.display==="none"||b.tagName==="DETAILS"&&!b.open&&!(d&&d.tagName==="SUMMARY"))return!1;return!!(k.offsetParent||k.getClientRects().length)}function y(){var k=document.hidden;M.forEach(function(b){var d=typeof b.el=="function"?b.el():b.el,w=!k&&T(d);if(w&&!b.timer){if(b.immediate!==!1)try{b.tick()}catch{}b.timer=setInterval(b.tick,b.intervalMs)}else!w&&b.timer&&(clearInterval(b.timer),b.timer=0)})}function g(k){var b={el:k.el,intervalMs:k.intervalMs,tick:k.tick,immediate:k.immediate,timer:0};return M.push(b),D||(D=new MutationObserver(function(){y()}),D.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style","class","hidden","open"]}),window.addEventListener("hashchange",y),document.addEventListener("visibilitychange",y),document.addEventListener("admin-panel-rendered",y)),y(),function(){b.timer&&clearInterval(b.timer);var w=M.indexOf(b);w!==-1&&M.splice(w,1)}}function R(k){let b=document.createElement("textarea");b.value=k,b.setAttribute("readonly",""),b.style.position="fixed",b.style.opacity="0",document.body.appendChild(b),b.select();let d=!1;try{d=!!document.execCommand("copy")}catch{d=!1}return document.body.removeChild(b),d}function E(k,b){let d=l=>window.ServerI18n?window.ServerI18n.t(l):l,w=l=>(window.showToast&&window.showToast(l?b||d("sohCopied"):d("sohCopyFailed"),l),l);if(!k)return Promise.resolve(w(!1));let v=navigator.clipboard;return v&&typeof v.writeText=="function"?v.writeText(k).then(()=>w(!0),()=>w(R(k))):Promise.resolve(w(R(k)))}let C=/^[=+\-@\t\r\n]/;function x(k){let b=k==null?"":String(k);return typeof k=="string"&&C.test(b)?"'"+b:b}function P(k){let b=x(k);return/[",\r\n]/.test(b)?'"'+b.replace(/"/g,'""')+'"':b}window.AdminUtils={csvCell:P,csvSafeText:x,copyText:E,DETAILS_STATE_KEY:c,loadDetailsState:f,saveDetailsState:p,escapeHtml:N,cspNonce:$,styleTag:L,closeIcon:A,pollWhileVisible:g}})()});var ot=ge(()=>{(function(c){"use strict";let f={moderation:{defaultTab:"blacklist",tabs:[{slug:"queue",labelKey:"tabModQueue",en:"QUEUE",section:"sec-modqueue"},{slug:"blacklist",labelKey:"tabModBlockedWords",en:"WORDS",section:"sec-blacklist"},{slug:"bans",labelKey:"tabModBlockedViewers",en:"VIEWERS",sections:["sec-modbans-overview","sec-fingerprints"]},{slug:"ratelimit",labelKey:"tabModSendLimits",en:"LIMITS",section:"sec-ratelimit"}]},assets:{defaultTab:"emojis",tabs:[{slug:"emojis",labelKey:"tabAssetsEmojis",en:"EMOJIS",section:"sec-emojis"},{slug:"stickers",labelKey:"tabAssetsStickers",en:"STICKERS",section:"sec-stickers"},{slug:"fonts",labelKey:"tabAssetsFonts",en:"FONTS",section:"sec-fonts"},{slug:"sounds",labelKey:"tabAssetsSounds",en:"SOUNDS",section:"sec-sounds"}]},system:{defaultTab:"overview",tabs:[{slug:"overview",labelKey:"tabSystemOverview",en:"OVERVIEW",section:"sec-system-overview"},{slug:"security",labelKey:"tabSystemSecurity",en:"SECURITY",section:"admin-security-v2-page"},{slug:"backup",labelKey:"adminNavBackup",sections:["admin-backup-v2-page","sec-timeline-export"]},{slug:"integrations",labelKey:"adminNavIntegrations",sections:["sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler"],folds:{webhooks:"sec-webhooks",plugins:"sec-plugins","api-tokens":"sec-api-tokens-overview",scheduler:"sec-scheduler"}},{slug:"firetoken",label:"Fire Token",en:"FIRETOKEN",section:"sec-firetoken-overview"},{slug:"wcag",labelKey:"tabSystemWcag",en:"WCAG",section:"sec-wcag-overview"},{slug:"about",labelKey:"tabSystemAbout",en:"ABOUT",section:"sec-about-overview"}]},history:{defaultTab:"sessions",tabs:[{slug:"sessions",labelKey:"tabHistorySessions",en:"SESSIONS",section:"sec-sessions-overview"},{slug:"audience",labelKey:"tabHistoryAudience",en:"AUDIENCE",section:"sec-audience-overview"},{slug:"search",labelKey:"tabHistorySearch",en:"SEARCH",section:"sec-search-overview"},{slug:"audit",labelKey:"tabHistoryAudit",en:"AUDIT",section:"sec-audit-overview"}]}};function p(R){return Array.isArray(R.sections)?R.sections:R.section?[R.section]:[]}function _(R){return!!f[R]}function N(R){return f[R]||null}let $={moderation:{filters:"blacklist",fingerprints:"bans"}},L={viewer:{themes:"sec-themes",defaults:"sec-viewer-config-defaults",fields:"sec-viewer-config-defaults",page:"sec-viewer-theme",limits:"sec-viewer-config-limits"}};function A(R,E){if(!E)return null;let C=L[R]&&L[R][E];if(C)return{tab:null,section:C};let x=f[R];if(!x)return null;let P=x.tabs.find(k=>k.folds&&k.folds[E]);return P?{tab:P.slug,section:P.folds[E]}:null}function M(R,E){let C=f[R];if(!C)return null;let x=d=>C.tabs.some(w=>w.slug===d),P=A(R,E);if(P)return P.tab;let k=$[R]?.[E];if(k&&x(k))return k;if(E&&x(E))return E;let b=c.AdminRouter?.tabMemory?.get?.(R);return b&&x(b)?b:C.defaultTab}function D(R,E,C){let x=f[R];if(!x)return null;let P=document.createElement("div");return P.className="admin-tabs-strip",P.dataset.nav=R,P.setAttribute("role","tablist"),P.setAttribute("aria-label",ServerI18n.t("ariaTabsOf",{name:ServerI18n.t("adminRouteTitle_"+R)})),x.tabs.forEach(k=>{let b=document.createElement("button");b.type="button",b.className="admin-tabs-btn"+(k.slug===E?" is-active":""),b.dataset.nav=R,b.dataset.tab=k.slug,b.tabIndex=k.slug===E?0:-1,b.setAttribute("role","tab"),b.setAttribute("aria-selected",k.slug===E?"true":"false");let d=document.createElement("span");d.className="admin-tabs-btn-label",d.textContent=k.labelKey?ServerI18n.t(k.labelKey):k.label,b.appendChild(d);let w=document.createElement("span");w.className="admin-tabs-btn-count",w.dataset.tabCount=k.slug,w.textContent=T[R]&&T[R][k.slug]?T[R][k.slug]:"",b.appendChild(w),b.addEventListener("click",()=>{typeof C?.onSelect=="function"&&C.onSelect(k.slug)}),P.appendChild(b)}),P.addEventListener("keydown",k=>{let b=Array.from(P.querySelectorAll('[role="tab"]')),d=b.indexOf(k.target);if(d<0)return;let w={ArrowLeft:(d+b.length-1)%b.length,ArrowRight:(d+1)%b.length,Home:0,End:b.length-1}[k.key];Number.isInteger(w)&&(k.preventDefault(),b[w].click())}),P}let T={};function y(R,E,C){if(!f[R])return;T[R]=T[R]||{},T[R][E]=C==null?"":String(C);let x=document.querySelector('.admin-tabs-strip[data-nav="'+R+'"] [data-tab-count="'+E+'"]');x&&(x.textContent=T[R][E])}function g(R,E,C){let x=f[R];!x||!C||x.tabs.forEach(P=>{let k=P.slug===E,b=new Map;p(P).forEach(d=>{let w=C.querySelector("#"+d);if(!w)return;w.style.display=k?"":"none";let v=b.get(w.parentElement);k&&P.folds&&v&&v.nextElementSibling!==w&&v.after(w),b.set(w.parentElement,w)})})}c.AdminTabs={hasTabsFor:_,getConfig:N,foldFor:A,resolveActiveTab:M,renderTabStrip:D,applyTabSectionVisibility:g,setTabCount:y}})(window)});var rt=ge(()=>{(function(){"use strict";let c={live:{title:"\u63A7\u5236\u53F0",sections:["sec-live-feed"],showKpi:!0},viewer:{title:"\u5F48\u5E55\u6A23\u5F0F",sections:["sec-themes","sec-viewer-config-defaults","sec-viewer-theme","sec-viewer-config-limits"]},history:{title:"\u7D00\u9304\u8207\u532F\u51FA",sections:["sec-sessions-overview","sec-search-overview","sec-audit-overview","sec-audience-overview"]},polls:{title:"\u6295\u7968",sections:["sec-polls"]},widgets:{title:"\u5C0F\u5DE5\u5177",sections:["sec-widgets"]},assets:{title:"\u7D20\u6750",sections:["sec-emojis","sec-stickers","sec-sounds","sec-fonts"]},moderation:{title:"\u5BE9\u6838",sections:["sec-modqueue","sec-modbans-overview","sec-blacklist","sec-ratelimit","sec-fingerprints"]},effects:{title:"\u52D5\u756B\u6548\u679C",sections:["sec-effects","sec-effects-mgmt"]},system:{title:"\u7CFB\u7D71",sections:["sec-system-overview","admin-security-v2-page","admin-backup-v2-page","sec-timeline-export","sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler","sec-firetoken-overview","sec-wcag-overview","sec-about-overview"]},notifications:{title:"\u901A\u77E5",sections:[]},audience:{title:"\u89C0\u773E",sections:["sec-audience-overview"]},events:{title:"\u7CFB\u7D71\u4E8B\u4EF6",sections:["sec-events"]},about:{title:"\u95DC\u65BC",sections:["sec-about-overview"]},setup:{title:"\u8A2D\u5B9A\u7CBE\u9748",sections:[]},"poll-deepdive":{title:"\u6295\u7968\u6DF1\u5EA6\u5206\u6790",sections:["sec-poll-deepdive-overview"]},overlay:{title:"\u986F\u793A\u5C64",sections:["admin-broadcast-v2-page","sec-overlay-layout"]},sessions:{title:"\u5834\u6B21",sections:["sec-sessions-overview"]},"session-detail":{title:"\u5834\u6B21\u8A73\u60C5",sections:["sec-session-detail-overview"]},search:{title:"\u641C\u5C0B",sections:["sec-search-overview"]},wcag:{title:"WCAG \u5C0D\u6BD4\u5EA6",sections:["sec-wcag-overview"]},"onboarding-tour":{title:"\u65B0\u624B\u5C0E\u89BD",sections:[]}};window.ADMIN_ROUTES=c;let f={_key:$=>"admin:tab:"+$,get($){try{return sessionStorage.getItem(this._key($))||null}catch{return null}},set($,L){try{L?sessionStorage.setItem(this._key($),L):sessionStorage.removeItem(this._key($))}catch{}}};function p($){let L=($||"").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);return L?{nav:L[1],tab:L[2]||null}:null}function _($,L){return L?"#/"+$+"/"+L:"#/"+$}function N($,L){let A=c[$]?$:"live";A!==$&&(L=null);let M=window.AdminTabs,D=M?.hasTabsFor?.(A)?M.resolveActiveTab(A,L):null,T=M?.foldFor?M.foldFor(A,L):null;return{route:A,tab:D,fold:T?L:null,foldSection:T?T.section:null}}window.AdminRouter=window.AdminRouter||{},Object.assign(window.AdminRouter,{tabMemory:f,parseHash:p,buildHash:_,resolveRoute:N,resolve($){let L=p($);return L?N(L.nav,L.tab):null}})})()});var lt=ge(()=>{(function(){"use strict";let c=window.ADMIN_ROUTES,f=window.AdminRouter.parseHash,p=window.AdminRouter.buildHash,_=window.AdminRouter.resolveRoute,N=null,$=null,L={moderation:{containerId:"moderation-grid",orderedIds:["sec-live-feed","sec-modqueue","sec-modbans-overview","sec-blacklist","sec-polls","sec-security","sec-ws-auth"]},assets:{containerId:"assets-grid",orderedIds:["sec-emojis","sec-stickers","sec-sounds","sec-widgets"]}};function A(){Object.values(L).forEach(D=>{let T=document.getElementById(D.containerId);T&&D.orderedIds.forEach(y=>{let g=document.getElementById(y);g&&g.parentElement!==T&&T.appendChild(g)})})}function M(){let D=document.querySelector(".admin-dash-grid");if(!D)return;let T="live",y=null;function g(u){return L.moderation.orderedIds.indexOf(u)!==-1?"moderation-grid":L.assets.orderedIds.indexOf(u)!==-1?"assets-grid":"settings-grid"}function R(){let u=D.querySelector("[data-route-title]")?.textContent?.trim().replace(/\s+/g," "),r=D.querySelector("[data-route-note]"),e=D.querySelector("[data-route-action]"),n=e?Array.prototype.slice.call(e.children):[],a=G=>G.querySelector(".admin-ui-page-actions")||n.find(q=>q._adminHomeHead===G)||null,m=(G,q)=>{e&&(n.forEach(h=>{h!==G&&(h._adminHomeHead?h._adminHomeHead.appendChild(h):h.remove())}),G&&G.parentNode!==e&&(G._adminHomeHead=q,e.appendChild(G)))};if(!u){m(null,null);return}let B=!!(window.AdminTabs&&window.AdminTabs.hasTabsFor&&window.AdminTabs.hasTabsFor(T)),I=Array.prototype.slice.call(D.querySelectorAll(".admin-ui-page-head"));I.forEach(G=>G.classList.remove("is-merged-into-topbar"));let F=(c[T]?.title||"").trim().replace(/\s+/g," "),K=null,z=null,se=null;if(I.forEach(G=>{let q=G.querySelector(".admin-ui-page-title"),h=q&&q.textContent.trim().replace(/\s+/g," ");if(h&&(B||h===u||h===F)){if(G.offsetParent!==null){K===null&&(K=G.querySelector(".admin-ui-page-note")?.innerHTML||"");let U=a(G);U&&!z&&(z=U,se=G)}G.classList.add("is-merged-into-topbar")}}),m(z,se),r){let G=K||"";r.innerHTML!==G&&(r.innerHTML=G),r.toggleAttribute("hidden",!K)}}function E(){let u=c[T],r=new Set((u.sections||[]).map(g)),e=n=>Array.from(n.children).some(a=>getComputedStyle(a).display!=="none");D.querySelectorAll(".admin-route-sections").forEach(n=>{if(!r.has(n.id)){n.style.display="none";return}n.style.display="",n.style.display=e(n)?"":"none"})}let C=()=>{let u=c[T],r=new Set(u.sections);D.querySelectorAll('[id^="sec-"]').forEach(e=>{e.id&&(e.style.display=r.has(e.id)?"":"none")}),y&&window.AdminTabs?.hasTabsFor?.(T)&&window.AdminTabs.applyTabSectionVisibility(T,y,D),E(),R()},x=null,P=null;function k(){let u=P&&document.getElementById(P);!u||!u.getClientRects().length||(P=null,u.tagName==="DETAILS"&&(u.open=!0),u.scrollIntoView({block:"start"}))}function b(u){let r=window.location.hash||"",e=r.indexOf("?");if(e===-1)return"";let n=f(r);if(!n)return"";let a=_(n.nav,n.tab);return a.route===u.route&&(a.tab||null)===(u.tab||null)&&(a.fold||null)===(u.fold||null)?r.slice(e):""}let d=(u,r)=>{let e=_(u,r);T=e.route,D.dataset.activeRoute=T;let n=e.tab,a=(e.fold?p(T,e.fold):p(T,n))+b(e);if(window.location.hash!==a){try{history.replaceState(null,"",a)}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}let m=c[T];Array.from(D.querySelectorAll(".admin-dash-nav-row[data-route]")).forEach(G=>{let q=G.dataset.route===T;G.classList.toggle("is-active",q),G.setAttribute("aria-selected",q?"true":"false")});let I=D.querySelector("[data-route-title]");var F=window.ServerI18n?window.ServerI18n.t.bind(window.ServerI18n):function(G){return G},K="adminRouteTitle_"+T,z=F(K);I&&(I.textContent=z!==K?z:m.title);let se=T==="live";D.querySelectorAll('[data-route-view="dashboard"]').forEach(G=>{G.style.display=se?"":"none"}),y=n,n&&window.AdminRouter?.tabMemory?.set?.(T,n),D.dataset.activeLeaf=n||T,document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:T,leaf:n}})),C(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:T,leaf:n}})),E(),R(),w(T,n),e.fold!==x&&(x=e.fold,P=e.foldSection),k();try{history.replaceState(null,"",a)}catch{}};function w(u,r){let e=D.querySelector("[data-admin-tabs-host]");if(!e){let a=D.querySelector(".admin-dash-topbar");if(!a)return;e=document.createElement("div"),e.dataset.adminTabsHost="",a.insertAdjacentElement("afterend",e)}let n=e.contains(document.activeElement);if(e.innerHTML="",window.AdminTabs?.hasTabsFor?.(u)&&r){e.hidden=!1;let a=window.AdminTabs.renderTabStrip(u,r,{onSelect:m=>d(u,m)});if(a){e.appendChild(a);let m=a.querySelector('[aria-selected="true"]');if(m){n&&m.focus({preventScroll:!0});let B=m.getBoundingClientRect(),I=a.getBoundingClientRect();(B.right>I.right||B.left<I.left)&&(a.scrollLeft+=B.left-I.left-(I.width-B.width)/2)}}e.classList.remove("admin-tabs-host--accordion");return}e.classList.remove("admin-tabs-host--accordion"),e.hidden=!0}$&&window.removeEventListener("hashchange",$),$=()=>{if(!D.isConnected)return;let u=f(window.location.hash);u&&d(u.nav,u.tab)},window.addEventListener("hashchange",$),D.querySelectorAll("[data-route]").forEach(u=>{u.addEventListener("click",r=>{r.preventDefault(),d(u.dataset.route)})});let v=f(window.location.hash);d(v?.nav||"live",v?.tab||null),window._adminNavigateTo=()=>d(T,x||y);let l=!1,i=0,s=0;function t(){if(l)return;l=!0;let u=()=>{l&&(l=!1,i&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(i),clearTimeout(s),i=0,s=0,D.isConnected&&(C(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:T,leaf:y}})),k()))};typeof requestAnimationFrame=="function"&&document.visibilityState!=="hidden"?(i=requestAnimationFrame(u),s=setTimeout(u,100)):s=setTimeout(u,0)}let o=D.querySelector(".admin-dash-main");o&&typeof MutationObserver=="function"&&(N?.disconnect(),N=new MutationObserver(u=>{let r=u.some(({target:e})=>e.matches(".admin-route-sections"));r&&A(),(r||u.some(({target:e})=>e.closest(".admin-ui-page-head")||e.parentElement?.matches(".admin-route-sections")))&&t()}),N.observe(o,{childList:!0,subtree:!0}),t())}window.addEventListener("beforeunload",()=>{N&&(N.disconnect(),N=null)}),Object.assign(window.AdminRouter,{init:M,syncSectionLayout:A})})()});var dt=ge(()=>{(function(c,f){"use strict";let p="data-quick-action-host",_="admin-quick-action-bar";function N(D){if(D?.host instanceof HTMLElement)return D.host;let T=f.querySelector(".admin-dash-main");if(!T)return f.body;let y=T.querySelector(`[${p}]`);if(!y){y=f.createElement("div"),y.setAttribute(p,"");let g=T.querySelector(".admin-dash-topbar"),E=T.querySelector("[data-admin-tabs-host]")||g;E&&E.parentNode?E.insertAdjacentElement("afterend",y):T.prepend(y)}return y}function $(D,T){typeof c.showToast=="function"&&c.showToast(D,T!==!1)}function L({label:D,undoLabel:T,onUndo:y,windowMs:g}){let R=N(),E=R.querySelector("."+_);E&&E.remove();let C=f.createElement("div");C.className=_,C.setAttribute("role","status"),C.setAttribute("aria-live","polite");let x=f.createElement("span");x.className=_+"-text",x.textContent="\u2713 "+D,C.appendChild(x);let P=f.createElement("button");P.type="button",P.className=_+"-undo",P.textContent="\u21B6 "+(T||ServerI18n.t("qaUndoLabel")),C.appendChild(P);let k=()=>{C.classList.add("is-leaving"),setTimeout(()=>C.remove(),200)},b=setTimeout(k,g||5e3);return P.addEventListener("click",async()=>{clearTimeout(b),P.disabled=!0,P.textContent=ServerI18n.t("qaUndoing");try{await y(),$(ServerI18n.t("qaUndone"),!0)}catch(d){$(ServerI18n.t("qaUndoFailed",{msg:d?.message||String(d)}),!1)}finally{k()}}),R.appendChild(C),requestAnimationFrame(()=>C.classList.add("is-entering")),C}function A(D){if(!D||typeof D!="object")return;let T=D.label||ServerI18n.t("qaDone");D.toast!==!1&&$(T,!0),D.undo&&typeof D.undo.run=="function"&&L({label:T,undoLabel:D.undo.label,onUndo:D.undo.run,windowMs:D.undo.window})}function M(){f.querySelectorAll("."+_).forEach(D=>D.remove())}c.AdminQuickAction={fire:A,dismissAll:M}})(window,document)});var ct=ge(()=>{(function(){"use strict";let c="admin-hud-modal-root",f=null,p=null,_='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function N(){let M=document.getElementById(c);return M?Array.prototype.slice.call(M.querySelectorAll(_)).filter(D=>D.offsetParent!==null||D===document.activeElement):[]}function $(M){let D=document.getElementById(c);if(D&&D.remove(),f&&(f(M),f=null),document.removeEventListener("keydown",L),p&&typeof p.focus=="function")try{p.focus()}catch{}p=null}function L(M){if(M.key==="Escape"){M.preventDefault(),$(!1);return}if(M.key==="Tab"){let D=N();if(!D.length){M.preventDefault();return}let T=D[0],y=D[D.length-1],g=document.activeElement;M.shiftKey?(g===T||!D.includes(g))&&(M.preventDefault(),y.focus()):(g===y||!D.includes(g))&&(M.preventDefault(),T.focus())}}function A(M){return new Promise(D=>{f&&$(!1),f=D,p=document.activeElement;let{icon:T="\u26A0",title:y=ServerI18n.t("hudConfirmTitle"),subtitle:g="",severity:R="warn",body:E="",titleText:C,bodyText:x,confirmLabel:P=ServerI18n.t("hudConfirmLabel"),cancelLabel:k=ServerI18n.t("cancel"),width:b=480,defaultFocus:d}=M||{},w=document.createElement("div");w.id=c,w.className=`admin-hud-modal admin-hud-modal--${R}`,w.setAttribute("role","dialog"),w.setAttribute("aria-modal","true"),w.setAttribute("aria-labelledby","admin-hud-modal-title");let v=g?`<div class="admin-hud-modal__subtitle">${g}</div>`:"",l=typeof E=="string"?E:"",i=typeof E!="string"&&E&&E.nodeType;if(w.innerHTML=`
        <div class="admin-hud-modal__backdrop" data-modal-action="cancel"></div>
        <div class="admin-hud-modal__panel" style="width:${b}px;max-width:calc(100% - 32px)">
          <div class="admin-hud-modal__head">
            <span class="admin-hud-modal__icon">${T}</span>
            <div>
              <div class="admin-hud-modal__title" id="admin-hud-modal-title">${y}</div>
              ${v}
            </div>
          </div>
          <div class="admin-hud-modal__body" data-modal-body>${l}</div>
          <div class="admin-hud-modal__foot">
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--cancel" data-modal-action="cancel">${k}</button>
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--confirm" data-modal-action="confirm">${P}</button>
          </div>
        </div>`,C!=null){let t=w.querySelector(".admin-hud-modal__title");t&&(t.textContent=String(C))}if(x!=null){let t=w.querySelector("[data-modal-body]");t&&(t.textContent=String(x))}if(i){let t=w.querySelector("[data-modal-body]");t.innerHTML="",t.appendChild(E)}w.addEventListener("click",function(t){let o=t.target.closest("[data-modal-action]");o&&(t.stopPropagation(),$(o.dataset.modalAction==="confirm"))}),document.body.appendChild(w),document.addEventListener("keydown",L);let s=d==="cancel"||d==="confirm"?d:R==="danger"?"cancel":"confirm";requestAnimationFrame(()=>{w.querySelector(`.admin-hud-modal__btn--${s}`)?.focus({focusVisible:!0})})})}window.HudConfirm={open:A}})()});var ut=ge(()=>{(function(){"use strict";var c=8,f=30;function p(x,P){return window.ServerI18n?window.ServerI18n.t(x,P):x}function _(x,P){return x?x.length>P?x.slice(0,P)+"\u2026":x:""}function N(x){return p(x==="keyword"?"blockLabelKeyword":"blockLabelFingerprint")}function $(x,P){return x==="keyword"?_(P,f):P.slice(0,c)}async function L(x,P,k){if(!P)return{ok:!1,error:"empty-value"};try{var b={type:x==="keyword"?"keyword":"fingerprint",value:P};k&&(b.reason=k);var d=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});return d.ok?{ok:!0}:{ok:!1,error:"HTTP "+d.status}}catch(w){return{ok:!1,error:w&&w.message||"network"}}}async function A(x,P,k){if(!x)return{ok:!1,error:"empty-fingerprint"};var b=parseInt(P||0,10)||0;try{var d=await window.csrfFetch("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:x,duration_s:b,reason:k||"",kind:"ban"})});return d.ok?{ok:!0}:{ok:!1,error:"HTTP "+d.status}}catch(w){return{ok:!1,error:w&&w.message||"network"}}}async function M(x){if(!x)return{ok:!1,error:"empty-message-id"};try{var P=await window.csrfFetch("/admin/overlay/recall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:x})});return P.ok?{ok:!0}:{ok:!1,error:"HTTP "+P.status}}catch(k){return{ok:!1,error:k&&k.message||"network"}}}function D(x,P){return window.HudConfirm?window.HudConfirm.open({icon:"\u2298",title:p("lfBlockTitle"),subtitle:p("cfmSubBlockFuture"),severity:"danger",bodyText:p("blockConfirm").replace("{label}",N(x)).replace("{display}",$(x,P)),confirmLabel:p("lfBlockTitle")}):(window.showToast&&window.showToast(p("blockFailed"),!1),Promise.resolve(!1))}function T(x,P,k){window.showToast&&window.showToast(x?p(P,k||{}):p("blockFailed"),!!x)}async function y(x,P){if(!x||(P=P||{},!P.skipConfirm&&!await D("keyword",x)))return!1;var k=await L("keyword",x);return T(k.ok,"blockFallback",{label:N("keyword"),display:$("keyword",x)}),k.ok}async function g(x,P){if(!x||(P=P||{},!P.skipConfirm&&!await D("fingerprint",x)))return!1;var k=await L("fingerprint",x,P.reason);return T(k.ok,"blockFallback",{label:N("fingerprint"),display:$("fingerprint",x)}),k.ok}function R(x){var P=window.AdminUtils&&window.AdminUtils.escapeHtml;return P?P(x):String(x??"").replace(/[&<>"']/g,function(k){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[k]})}async function E(x){x=x||{};var P=x.fp;if(!P||P==="\u2014")return null;if(!window.HudConfirm)return window.showToast&&window.showToast(p("blockFailed"),!1),null;for(var k=x.nick||p("msgDrawerAnonymous"),b=0,d=0;d<P.length;d++)b=b*31+P.charCodeAt(d)&65535;b=b%360;var w=document.createElement("div");w.innerHTML='<div class="admin-bancfm-target"><span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 '+b+')">'+R(k.slice(0,2).toUpperCase())+'</span><div class="admin-bancfm-meta"><div class="nick">@'+R(k)+'</div><div class="fp">fp:'+R(P.slice(0,12))+"</div>"+(x.meta?'<div class="ip">'+R(x.meta)+"</div>":"")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+R(p("msgDrawerBanDurationLabel"))+'</div><div class="admin-bancfm-duration" role="radiogroup" aria-label="'+R(p("msgDrawerBanDurationLabel"))+'">'+[["3600","msgDrawerDurationHour1"],["86400","msgDrawerDurationHour24"],["604800","msgDrawerDurationDay7"],["0","msgDrawerPermanent"]].filter(function(s){return!x.permanentOnly||s[0]==="0"}).map(function(s){var t=s[0]==="0";return'<span class="admin-bancfm-dchip'+(t?" is-active":"")+'" role="radio" aria-checked="'+t+'" tabindex="0" data-ban-duration="'+s[0]+'">'+R(p(s[1]))+"</span>"}).join("")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+R(p("msgDrawerReasonLabel"))+'</div><input type="text" class="admin-bancfm-reason" data-ban-reason placeholder="'+R(p("msgDrawerReasonPlaceholder"))+'" maxlength="200" /></div><div class="admin-bancfm-warn">'+R(p("msgDrawerBanWarn"))+"</div>";function v(s){w.querySelectorAll(".admin-bancfm-dchip").forEach(function(t){t.classList.remove("is-active"),t.setAttribute("aria-checked","false")}),s.classList.add("is-active"),s.setAttribute("aria-checked","true")}w.addEventListener("click",function(s){var t=s.target.closest("[data-ban-duration]");t&&v(t)}),w.addEventListener("keydown",function(s){if(!(s.key!=="Enter"&&s.key!==" ")){var t=s.target.closest("[data-ban-duration]");t&&(s.preventDefault(),v(t))}});var l=await window.HudConfirm.open({icon:"\u2298",title:p("msgDrawerBanConfirmTitle"),subtitle:p("cfmSubBanConfirm"),severity:"danger",body:w,confirmLabel:p("msgDrawerConfirmBan"),cancelLabel:p("cancel"),width:480});if(!l)return null;var i=w.querySelector(".admin-bancfm-dchip.is-active");return{seconds:i&&parseInt(i.dataset.banDuration||"0",10)||0,label:i?i.textContent.trim():p("msgDrawerPermanent"),reason:((w.querySelector("[data-ban-reason]")||{}).value||"").trim()}}function C(x,P){return P.seconds>0?A(x,P.seconds,P.reason):L("fingerprint",x,P.reason)}window.AdminModeration={chooseFingerprintBan:E,applyFingerprintBan:C,callBlock:L,banFingerprint:A,recall:M,blockKeyword:y,blockFingerprint:g}})()});var mt=ge(()=>{(function(){"use strict";function f(A){let M=document.createElement("div");return M.className="admin-skel-slow",M.hidden=!0,M.textContent=window.ServerI18n&&ServerI18n.t("skeletonSlowHint")||"\u9023\u7DDA\u8F03\u6162\u2026",A.appendChild(M),setTimeout(function(){M.isConnected&&(M.hidden=!1)},3e3),A}function p(A,M){let D=document.createElement("div");if(D.className="admin-skel "+(A||""),M)for(let T in M)D.style[T]=M[T];return D}function _({rows:A=8}={}){let M=document.createElement("div");M.className="admin-skel-card admin-skel-list";let D=document.createElement("div");D.className="admin-skel-list__head",[60,80,140,200,80].forEach(T=>{D.appendChild(p("admin-skel-bar",{width:T+"px",height:"10px"}))}),M.appendChild(D);for(let T=0;T<A;T++){let y=document.createElement("div");y.className="admin-skel-list__row",y.appendChild(p("admin-skel-circle",{width:"24px",height:"24px"}));let g=document.createElement("div");g.className="admin-skel-list__col",g.appendChild(p("admin-skel-bar",{width:50+T*13%40+"%",height:"10px"})),g.appendChild(p("admin-skel-bar",{width:30+T*7%30+"%",height:"8px"})),y.appendChild(g),y.appendChild(p("admin-skel-bar",{width:"60px",height:"10px"})),M.appendChild(y)}return f(M)}function N({cols:A=4}={}){let M=document.createElement("div");M.className="admin-skel-stats",M.style.gridTemplateColumns=`repeat(${A}, 1fr)`;for(let D=0;D<A;D++){let T=document.createElement("div");T.className="admin-skel-card admin-skel-tile",T.appendChild(p("admin-skel-bar",{width:"60px",height:"8px"})),T.appendChild(p("admin-skel-bar",{width:"80px",height:"28px"})),T.appendChild(p("admin-skel-bar",{width:"100%",height:"18px"})),T.appendChild(p("admin-skel-bar",{width:"90px",height:"8px"})),M.appendChild(T)}return f(M)}function $(){let A=document.createElement("div");A.className="admin-skel-card admin-skel-chart";let M=document.createElement("div");M.className="admin-skel-chart__head",M.appendChild(p("admin-skel-bar",{width:"120px",height:"10px"}));let D=document.createElement("span");D.style.flex="1",M.appendChild(D),M.appendChild(p("admin-skel-bar",{width:"80px",height:"10px"})),A.appendChild(M);let T=document.createElement("div");T.className="admin-skel-chart__body";let y=document.createElement("div");y.className="admin-skel-chart__y",[100,75,50,25,0].forEach(()=>y.appendChild(p("admin-skel-bar",{width:"24px",height:"6px"}))),T.appendChild(y);let g=document.createElement("div");return g.className="admin-skel-chart__bars",[38,55,22,70,48,33,62,45,78,28,52,41,67,31,58,49,73,36,51,64,29,47,56,39].forEach(E=>g.appendChild(p("admin-skel-bar admin-skel-chart__bar",{height:E+"%"}))),T.appendChild(g),A.appendChild(T),f(A)}function L(A,M){let D={listRows:_,statsTiles:N,chart:$}[A];return D?D(M||{}).outerHTML:""}window.AdminSkeletons={listRows:_,statsTiles:N,chart:$,html:L}})()});var pt=ge(()=>{(function(){"use strict";let c={cyan:"var(--color-ink-accent)",amber:"var(--color-ink-warning)",lime:"var(--color-ink-success)",crimson:"var(--color-ink-error)",textDim:"var(--color-text-muted)"},f={sessions:{icon:"\u25F7",titleKey:"emptySessionsTitle",descKey:"emptySessionsDesc",actionLabelKey:"emptySessionsAction",action:()=>{location.hash="#/overlay"},accent:c.cyan},polls:{icon:"\u22B7",titleKey:"emptyPollsTitle",descKey:"emptyPollsDesc",actionLabelKey:"emptyPollsAction",action:()=>{location.hash="#/polls"},accent:c.amber},audience:{icon:"\u25C9",titleKey:"emptyAudienceTitle",descKey:"emptyAudienceDesc",accent:c.lime},events:{icon:"\u2299",titleKey:"emptyEventsTitle",descKey:"emptyEventsDesc",accent:c.lime},messages:{icon:"\u2261",titleKey:"emptyMessagesTitle",descKey:"emptyMessagesDesc",accent:c.cyan},blacklist:{icon:"\u2298",titleKey:"emptyBlacklistTitle",descKey:"emptyBlacklistDesc",actionLabelKey:"emptyBlacklistAction",action:()=>{location.hash="#/moderation/blacklist"},accent:c.crimson},filters:{icon:"\u26A1",titleKey:"emptyFiltersTitle",descKey:"emptyFiltersDesc",actionLabelKey:"emptyFiltersAction",action:()=>{location.hash="#/moderation"},accent:c.amber},scheduler:{icon:"\u25F7",titleKey:"emptySchedulerTitle",descKey:"emptySchedulerDesc",actionLabelKey:"emptySchedulerAction",action:()=>{location.hash="#/system/scheduler"},accent:c.cyan}};function p(N){let{icon:$="\xB7",title:L="",desc:A="",accent:M=c.cyan,ctaAccent:D,actionLabel:T,action:y,extra:g}=N||{},R=document.createElement("div");R.className="admin-empty",R.dataset.empty="1",R.style.setProperty("--admin-empty-accent",M),D&&R.style.setProperty("--admin-empty-cta",D);let E=document.createElement("div");if(E.className="admin-empty__icon",E.textContent=$,R.appendChild(E),L){let C=document.createElement("div");C.className="admin-empty__title",C.textContent=L,R.appendChild(C)}if(A){let C=document.createElement("div");C.className="admin-empty__desc",C.textContent=A,R.appendChild(C)}if(T){let C=document.createElement("button");C.type="button",C.className="admin-empty__btn",C.textContent=T,typeof y=="function"&&C.addEventListener("click",y),R.appendChild(C)}if(g){let C=document.createElement("div");C.className="admin-empty__extra",typeof g=="string"?C.innerHTML=g:C.appendChild(g),R.appendChild(C)}return R}function _(N){let $=f[N];if(!$)return p({title:ServerI18n.t("emptyNoData"),desc:""});let L=Object.assign({},$,{title:$.titleKey?ServerI18n.t($.titleKey):$.title,desc:$.descKey?ServerI18n.t($.descKey):$.desc,actionLabel:$.actionLabelKey?ServerI18n.t($.actionLabelKey):$.actionLabel});return p(L)}window.AdminEmpty={render:_,renderCustom:p,PRESETS:f}})()});var ft=ge(()=>{(function(){"use strict";var c=8;function f(L){return L?String(L).slice(0,c):""}function p(L){if(!L||typeof L!="object")return{nickname:"",fp:"",ip:""};var A=L.fingerprint||L.fp||L.hash||"",M=L.clientIp||L.client_ip||L.ip||"",D=L.nickname||L.nick||"";return{nickname:String(D||""),fp:String(A||""),ip:String(M||"")}}function _(L){if(!L||!window.crypto||!window.crypto.subtle||!window.TextEncoder)return Promise.resolve(null);try{var A=new TextEncoder().encode(String(L));return window.crypto.subtle.digest("SHA-256",A).then(function(M){var D=Array.from(new Uint8Array(M));return D.map(function(T){return T.toString(16).padStart(2,"0")}).join("").slice(0,12)}).catch(function(){return null})}catch{return Promise.resolve(null)}}function N(L){if(location.hash!=="#/system")try{location.hash="#/system"}catch{}var A=document.getElementById("sec-fingerprints");if(A&&!A.open&&(A.open=!0),A)try{A.scrollIntoView({behavior:"smooth",block:"start"})}catch{}_(L).then(function(M){if(M)var D=0,T=setInterval(function(){D+=1;var y=document.querySelector('[data-fp-hash="'+M+'"]');if(y){clearInterval(T),y.classList.add("admin-identity-flash"),setTimeout(function(){y.classList.remove("admin-identity-flash")},2e3);try{y.scrollIntoView({behavior:"smooth",block:"center"})}catch{}}else D>12&&clearInterval(T)},250)})}function $(L){L=L||{};var A=L.nickname||"",M=L.fp||"",D=L.ip||"",T=!!L.compact,y=typeof L.onNicknameClick=="function"?L.onNicknameClick:null,g=typeof L.onFpClick=="function"?L.onFpClick:N,R=document.createElement("span");R.className="admin-identity-row";var E;if(y?(E=document.createElement("button"),E.type="button",E.className="admin-identity-nick is-clickable",E.addEventListener("click",function(d){d.stopPropagation(),y(A)})):(E=document.createElement("span"),E.className="admin-identity-nick"),A)E.textContent="@"+A;else{var C="guest";try{if(typeof ServerI18n<"u"&&ServerI18n.t){var x=ServerI18n.t("anonymousPlaceholder");x&&x!=="anonymousPlaceholder"&&(C=x)}}catch{}E.textContent="@"+C,E.classList.add("is-guest")}if(A&&(E.title=A),R.appendChild(E),M){var P;if(g?(P=document.createElement("button"),P.type="button",P.className="admin-identity-fp is-clickable",P.addEventListener("click",function(d){d.stopPropagation(),g(M)})):(P=document.createElement("span"),P.className="admin-identity-fp"),M==="new"){var k=document.createElement("span");k.className="admin-identity-dot",P.appendChild(k),P.appendChild(document.createTextNode("fp:new"))}else P.textContent="fp:"+f(M);P.title=M,R.appendChild(P)}if(D&&!T){var b=document.createElement("span");b.className="admin-identity-ip",b.textContent=D,b.title=D,R.appendChild(b)}return R}window.AdminIdentity={render:$,parse:p,focusFingerprint:N,hashFp:_,FP_DISPLAY_LEN:c}})()});var vt=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function f(a,m){return window.csrfFetch(a,m)}function p(a,m){return window.showToast(a,m)}let _="default",N=[],$={},L=null,A=!1,M="sec-themes";function D(){let a=m=>c(ServerI18n.t(m));return`
      <div id="${M}" class="admin-style-themes lg:col-span-2">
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
              <span class="theme-pack-sample-nick">${c(C)}</span>${c(ServerI18n.t("viewerPreviewSample"))}
            </span>
          </div>
        </details>
      </div>`}function T(){if(document.getElementById(M))return!1;let a=document.getElementById("settings-grid");return a?(a.insertAdjacentHTML("beforeend",D()),!0):!1}function y(){document.dispatchEvent(new CustomEvent("admin-themes-changed",{detail:{active:_}}))}function g(){let a=document.getElementById("themesList");a&&window.AdminSkeletons&&(a.innerHTML="",a.appendChild(window.AdminSkeletons.listRows({rows:4})))}async function R(a){a&&A||g();try{let m=await f("/admin/themes");if(!m.ok)return!1;let B=await m.json();return _=B.active||"default",N=B.themes||[],$=B.overrides||{},L=B.style_defaults||null,A=!0,w(N,_),i(),y(),!0}catch(m){return console.warn("[Themes] Failed to fetch themes:",m),!1}}async function E(a){let m;try{m=await f("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a})})}catch{return{ok:!1,error:""}}return m.ok?(_=a,await R(!0)||(L=null,w(N,a),i(),y()),{ok:!0,error:""}):{ok:!1,error:(await m.json().catch(()=>({}))).error||""}}var C="guest";function x(a,m){var B=String(a||"").trim();return/^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\))$/.test(B)?B:m}function P(a){var m=String(a||"").trim(),B=m.match(/^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/);return B&&(m="#"+B[1]+B[1]+B[2]+B[2]+B[3]+B[3]),/^[0-9a-fA-F]{6}$/.test(m)&&(m="#"+m),/^#[0-9a-fA-F]{6}$/.test(m)?m.toLowerCase():null}function k(a){var m=$[a.name]||{},B=L&&L.Color&&L.Color.global;return P(m.color)||P(B)||"#ffffff"}function b(a){var m=a.styles||{},B=k(a),I=["color:"+B];if(m.textStroke){var F=Math.max(0,Math.min(6,Number(m.strokeWidth)||0));I.push("-webkit-text-stroke:"+F+"px "+x(m.strokeColor,"#000000")),I.push("paint-order:stroke fill")}if(m.textShadow){var K=Math.max(0,Math.min(40,Number(m.shadowBlur)||0));I.push("text-shadow:0 0 "+K+"px "+B)}var z=($[a.name]||{}).font_family||L&&L.FontFamily&&L.FontFamily.global;return z&&/^[\w\s-]{1,40}$/.test(z)&&I.push("font-family:'"+z+"', var(--font-sans)"),a.font&&Number(a.font.weight)&&I.push("font-weight:"+Math.max(100,Math.min(900,Number(a.font.weight)))),I.join(";")}function d(a){var m=a.bg&&a.bg.gradient;return m&&/^linear-gradient\([^;"'<>]{1,200}\)$/.test(String(m).trim())?"background:"+String(m).trim():""}function w(a,m){let B=document.getElementById("themesList");if(B){if(B.innerHTML="",a.length===0){B.innerHTML='<span class="theme-pack-muted" style="padding:14px">'+ServerI18n.t("noThemesFound")+"</span>";return}a.forEach(I=>{let F=I.name===m,K=c(ServerI18n.t("theme_"+I.name)!=="theme_"+I.name?ServerI18n.t("theme_"+I.name):I.label||I.name),z=document.createElement("div");z.className=`theme-pack-card${F?" is-active":""}`,z.innerHTML=`
        <div class="theme-pack-name">${K}</div>
        <div class="theme-pack-sample" style="${c(d(I))}">
          <span class="theme-pack-sample-label">${ServerI18n.t("themesSampleLabel")}</span>
          <span class="theme-pack-sample-line" style="${c(b(I))}">
            <span class="theme-pack-sample-nick">${c(C)}</span>
            ${c(ServerI18n.t("viewerPreviewSample"))}
          </span>
        </div>
        <div class="theme-pack-actions">
          ${I.custom?`<button class="admin-ui-action theme-delete-btn" data-theme="${c(I.name)}">${ServerI18n.t("themesDeleteBtn")}</button>`:""}
          ${F?'<span class="admin-ui-chip admin-theme-pack-status is-active">'+ServerI18n.t("themesActiveChip")+"</span>":`<button class="admin-ui-action is-primary admin-theme-pack-action theme-activate-btn" data-theme="${c(I.name)}">${ServerI18n.t("themesActivateBtn")}</button>`}
        </div>
      `,B.appendChild(z)}),B.querySelectorAll(".theme-delete-btn").forEach(I=>{I.addEventListener("click",async()=>{let F=I.dataset.theme;if(await window.HudConfirm.open({title:ServerI18n.t("themesDeleteBtn"),severity:"danger",body:ServerI18n.t("themesDeleteConfirm"),confirmLabel:ServerI18n.t("themesDeleteBtn"),cancelLabel:ServerI18n.t("cancel")}))try{let z=await f("/admin/themes/"+encodeURIComponent(F),{method:"DELETE"});if(!z.ok)throw new Error("HTTP "+z.status);p(ServerI18n.t("themeDeleted"),!0),R()}catch{p(ServerI18n.t("themesDeleteFailed"),!1)}})}),B.querySelectorAll(".theme-activate-btn").forEach(I=>{I.addEventListener("click",async()=>{let F=await E(I.dataset.theme);F.ok?p(ServerI18n.t("themeActivated"),!0):p(F.error||ServerI18n.t("setThemeFailed"),!1)})})}}function v(){return N.find(a=>a.name===_)||null}function l(a,m){let B=$[_]||{};if(B[a])return B[a];let I=m&&m.styles||{};return a==="stroke"?I.textStroke?Number(I.strokeWidth)>=3?"thick":"thin":"none":I.textShadow?Number(I.shadowBlur)>=10?"strong":"soft":"none"}function i(){let a=document.getElementById("themeDetail"),m=document.getElementById("themeDetailLabel");if(!a||!m)return;let B=v();if(!B)return;let I=ServerI18n.t("theme_"+B.name)!=="theme_"+B.name?ServerI18n.t("theme_"+B.name):B.label||B.name;m.textContent=ServerI18n.t("themeDetailGroup",{name:I});let F=$[_]||{},K=a.querySelector('[data-theme-ov="color"]');K&&(K.value=P(F.color)||k(B));let z=a.querySelector('[data-theme-ov-clear="color"]');z&&(z.hidden=!F.color),t(),o(B)}var s=[];function t(){let a=document.getElementById("themeOvFont");if(!a)return;let B=($[_]||{}).font_family||"";a.innerHTML=`<option value="">${c(ServerI18n.t("themeDetailFontInherit"))}</option>`+s.map(I=>{let F=String(I.name||I);return`<option value="${c(F)}"${F===B?" selected":""}>${c(F)}</option>`}).join("")}function o(a){let m=document.querySelector("[data-theme-preview-line]");m&&m.setAttribute("style",b(a))}async function u(a){try{let m=await f("/admin/themes/"+encodeURIComponent(_)+"/overrides",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)});if(!m.ok)throw new Error("HTTP "+m.status);p(ServerI18n.t("themeDetailSaved"),!0),await R(!0)}catch{p(ServerI18n.t("themeDetailSaveFailed"),!1)}}function r(){let a=document.getElementById("themeDetail");a&&(a.addEventListener("change",m=>{let B=m.target.closest("[data-theme-ov]");B&&u({[B.getAttribute("data-theme-ov")]:B.value})}),a.addEventListener("click",m=>{let B=m.target.closest("[data-theme-ov-clear]");B&&u({[B.getAttribute("data-theme-ov-clear")]:""})}))}function e(){let a=document.getElementById("themeNewBtn");a&&a.addEventListener("click",async()=>{let m=window.prompt(ServerI18n.t("themesNewPrompt"),"");if(!(!m||!m.trim()))try{let B=await f("/admin/themes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:m.trim(),base:_})});if(!B.ok)throw new Error("HTTP "+B.status);p(ServerI18n.t("themeCreated"),!0),R()}catch{p(ServerI18n.t("themesNewFailed"),!1)}})}function n(){let a=T();if(R(),!a)return;r(),e();let m=document.getElementById("themeReloadBtn");m&&m.addEventListener("click",async()=>{try{(await f("/admin/themes/reload",{method:"POST",headers:{"Content-Type":"application/json"}})).ok?(p(ServerI18n.t("themesReloaded")),R()):p(ServerI18n.t("themesReloadFailed"),!1)}catch{p(ServerI18n.t("themesReloadFailed"),!1)}})}window.AdminThemes={init:n,setFontOptions(a){s=a,t()},segOf(a){let m=v();return A&&m?l(a,m):null},activeStyles(){let a=v();return a&&a.styles||{}},styleDefaults(){return L},activate:E,refresh(){return R(!0)},setSeg(a,m){return a!=="stroke"&&a!=="shadow"?Promise.resolve():u({[a]:m})}}})()});var ht=ge(()=>{(function(){"use strict";function c(h,S){return window.csrfFetch(h,S)}function f(h,S){return window.showToast(h,S)}var p=window.ServerI18n;function _(h,S){return window.AdminUtils.styleTag(h,S)}let N=null;function $(){let h=document.getElementById("effectEditModal");return h?Array.from(h.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(S=>!S.hasAttribute("disabled")&&S.getAttribute("aria-hidden")!=="true"):[]}function L(h){let S=document.getElementById("effectEditModal");if(!S||S.classList.contains("hidden"))return;if(h.key==="Escape"){h.preventDefault(),A();return}if(h.key!=="Tab")return;let U=$();if(U.length===0){h.preventDefault();return}let H=U[0],W=U[U.length-1],Z=document.activeElement;h.shiftKey&&Z===H?(h.preventDefault(),W.focus()):!h.shiftKey&&Z===W&&(h.preventDefault(),H.focus())}function A(){let h=document.getElementById("effectEditModal");h&&(h.classList.add("hidden"),h.classList.remove("flex"),h.removeEventListener("keydown",L),N&&(N.focus(),N=null))}let M={blink:"dme-blink 0.6s step-start infinite",bounce:"dme-bounce 0.6s ease-in-out infinite",glow:"dme-glow-medium 1.2s ease-in-out infinite",rainbow:"dme-rainbow 2s linear infinite",shake:"dme-shake 0.25s ease-in-out infinite",spin:"dme-spin 1.5s linear infinite normal",wave:"dme-wave 0.5s ease-in-out infinite",zoom:"dme-zoom 0.8s ease-in-out infinite"};window.AdminEffectsMeta={isBuiltin:function(h){return!!M[h]}};let D=new Map,T=new Map;function y(h){if(!h||!h.styleId||!h.keyframes)return;let S="dme-user-"+h.styleId;if(document.getElementById(S))return;let U=document.createElement("style");U.id=S,U.textContent=h.keyframes,document.head.appendChild(U)}async function g(h){if(D.has(h))return D.get(h);if(T.has(h))return T.get(h);let S=(async()=>{try{let U=await c(`/admin/effects/${encodeURIComponent(h)}/content`);if(!U.ok)throw new Error("content fetch failed");let H=await U.json(),W=H&&H.content||"";if(!W)throw new Error("empty content");let Z=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:W,params:{}})});if(!Z.ok)throw new Error("preview failed");let ee=await Z.json();if(!ee||!ee.animation)throw new Error("no animation");return y(ee),D.set(h,ee),ee}catch{return D.set(h,"failed"),null}finally{T.delete(h)}})();return T.set(h,S),S}function R(h,S){let U=h.querySelector(".effect-demo-text");if(!U)return;U.style.animation=S.animation||"",S.animationComposition&&(U.style.animationComposition=S.animationComposition),U.style.animationPlayState="paused";let H=C();H&&H.observe(h)}let E=null;function C(){return E||(typeof IntersectionObserver>"u"?null:(E=new IntersectionObserver(h=>{h.forEach(S=>{let U=S.target.querySelector(".effect-demo-text");U&&(U.style.animationPlayState=S.intersectionRatio>=.5?"running":"paused")})},{threshold:[0,.5,1]}),E))}let x=null;function P(h){let S=document.getElementById("effectPreviewParams");if(!S)return{};let U;try{let W=h.split(`
`),Z=!1,ee=0,ae=null,le=0,ue={};for(let Ie of W){let ke=Ie.trimStart(),xe=Ie.length-ke.length;if(ke.startsWith("params:")){Z=!0,ee=xe;continue}if(!Z||ke===""||ke.startsWith("#"))continue;if(xe<=ee&&!ke.startsWith("params:")){Z=!1;continue}let X=ke.match(/^([a-zA-Z0-9_]+):\s*$/);if(X&&xe===ee+2){ae=X[1],le=xe,ue[ae]={};continue}if(ae&&xe>le){let te=ke.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);if(te){let re=te[1],oe=te[2].trim();if((oe.startsWith('"')&&oe.endsWith('"')||oe.startsWith("'")&&oe.endsWith("'"))&&(oe=oe.slice(1,-1)),re!=="options"){let me=Number(oe);ue[ae][re]=isNaN(me)?oe:me}}if(ke.startsWith("- value:")){ue[ae].options||(ue[ae].options=[]);let re=ke.match(/^- value:\s*(.+)$/);if(re){let oe=re[1].trim();(oe.startsWith('"')&&oe.endsWith('"')||oe.startsWith("'")&&oe.endsWith("'"))&&(oe=oe.slice(1,-1)),ue[ae].options.push({value:oe,label:oe})}}if(ke.startsWith("label:")&&ue[ae].options&&ue[ae].options.length>0){let re=ke.match(/^label:\s*(.+)$/);if(re){let oe=re[1].trim();(oe.startsWith('"')&&oe.endsWith('"')||oe.startsWith("'")&&oe.endsWith("'"))&&(oe=oe.slice(1,-1)),ue[ae].options[ue[ae].options.length-1].label=oe}}}}U=ue}catch{U={}}S.innerHTML="";let H={};for(let[W,Z]of Object.entries(U||{})){let ee=Z.type||"float",ae=document.createElement("div");ae.className="flex flex-col gap-0.5";let le=document.createElement("label");if(le.className="font-mono",le.style.cssText="font-size:0.65rem;color:var(--color-text-muted)",le.textContent=`${W} (${ee})`,ae.appendChild(le),ee==="select"&&Array.isArray(Z.options)){let ue=document.createElement("select");ue.className="admin-ui-select",ue.style.cssText="font-size:13px;padding:4px 8px",ue.dataset.paramKey=W;for(let Ie of Z.options){let ke=document.createElement("option");ke.value=Ie.value,ke.textContent=Ie.label||Ie.value,Ie.value===String(Z.default)&&(ke.selected=!0),ue.appendChild(ke)}H[W]=String(Z.default||Z.options[0]&&Z.options[0].value||""),ue.addEventListener("change",()=>{d()}),ae.appendChild(ue)}else{let ue=Z.min!=null?Z.min:0,Ie=Z.max!=null?Z.max:10,ke=Z.step!=null?Z.step:ee==="int"?1:.1,xe=Z.default!=null?Z.default:ue,X=document.createElement("div");X.className="flex items-center gap-2";let te=document.createElement("input");te.type="range",te.min=ue,te.max=Ie,te.step=ke,te.value=xe,te.dataset.paramKey=W,te.className="flex-1",te.style.accentColor="var(--color-primary)";let re=document.createElement("span");re.className="font-mono",re.style.cssText="font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right",re.textContent=String(xe),te.addEventListener("input",()=>{re.textContent=te.value,d()}),X.appendChild(te),X.appendChild(re),ae.appendChild(X),H[W]=xe}S.appendChild(ae)}return H}function k(){let h=document.getElementById("effectPreviewParams");if(!h)return{};let S={};return h.querySelectorAll("[data-param-key]").forEach(U=>{S[U.dataset.paramKey]=U.type==="range"?Number(U.value):U.value}),S}async function b(){let h=document.getElementById("effectEditModalTextarea"),S=document.getElementById("effectPreviewText"),U=document.getElementById("effectPreviewStyle"),H=document.getElementById("effectPreviewError");if(!h||!S||!U)return;let W=h.value;if(!W||W===p.t("effectLoadContent")||W===p.t("effectsNetworkError"))return;let Z=k();H?.classList.add("hidden");try{let ee=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:W,params:Z})}),ae=await ee.json().catch(()=>({}));ee.ok?(U.textContent=ae.keyframes||"",S.style.animation=ae.animation||"none",S.style.animationComposition=ae.animationComposition||""):(S.style.animation="none",U.textContent="",H&&(H.textContent=ae.error||p.t("previewFailed"),H.classList.remove("hidden")))}catch{S.style.animation="none",U.textContent="",H&&(H.textContent=p.t("effectsNetworkError"),H.classList.remove("hidden"))}}function d(){clearTimeout(x),x=setTimeout(()=>b(),500)}async function w(){document.getElementById("effectEditModal")||(document.body.insertAdjacentHTML("beforeend",`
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
                  <p class="text-xs font-semibold m-0" style="color:var(--color-text-muted)">${p.t("livePreviewLabel")}</p>
                  <button id="effectPreviewRefreshBtn" class="admin-ui-action admin-fx-preview-refresh">${p.t("refresh")}</button>
                </div>
                <div id="effectPreviewBox" style="background:var(--color-bg-elevated);padding:20px;border-radius:8px;display:flex;align-items:center;justify-content:center;min-height:80px;">
                  <span id="effectPreviewText" style="font-size:34px;color:var(--color-text-strong);display:inline-block;">${p.t("previewText")}</span>
                </div>
                ${_("effectPreviewStyle","")}
                <div id="effectPreviewParams" class="flex flex-col gap-2"></div>
                <p id="effectPreviewError" class="text-xs m-0 hidden" style="color: var(--color-ink-error)"></p>
              </div>
            </div>
            <div class="flex justify-end gap-2 px-5 py-3 shrink-0" style="border-top:1px solid var(--admin-line)">
              <button id="effectEditModalCancel" class="admin-ui-action admin-fx-modal-action">${p.t("cancel")}</button>
              <button id="effectEditModalSave" class="admin-ui-action is-primary admin-fx-modal-action">${p.t("saveChanges")}</button>
            </div>
          </div>
        </div>
      `),document.getElementById("effectEditModalClose").addEventListener("click",A),document.getElementById("effectEditModalCancel").addEventListener("click",A),document.getElementById("effectEditModal").addEventListener("click",W=>{W.target===W.currentTarget&&A()}),document.getElementById("effectEditModalTextarea").addEventListener("input",()=>{let W=document.getElementById("effectEditModalTextarea");W&&(P(W.value),d())}),document.getElementById("effectPreviewRefreshBtn").addEventListener("click",()=>{b()}),document.getElementById("effectEditModalSave").addEventListener("click",async()=>{let W=document.getElementById("effectEditModal"),Z=document.getElementById("effectEditModalTextarea"),ee=document.getElementById("effectEditModalSave"),ae=W?.dataset.effectName;if(!(!ae||!Z)){ee.disabled=!0;try{let le=await c("/admin/effects/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:ae,content:Z.value})}),ue=await le.json().catch(()=>({}));le.ok?(f(ue.message||p.t("effectSaveFallback"),!0),A(),await i()):f(ue.error||p.t("saveFailed"),!1)}catch{f(p.t("effectsNetworkError"),!1)}finally{ee.disabled=!1}}})),await i(),document.getElementById("effectReloadBtn")?.addEventListener("click",async()=>{let W=document.getElementById("effectReloadBtn");W&&(W.disabled=!0);try{let Z=await c("/admin/effects/reload",{method:"POST"}),ee=await Z.json().catch(()=>({}));Z.ok?(f(ee.message||p.t("effectsReloadFallback")),await i()):f(ee.error||p.t("reloadFailed"),!1)}catch{f(p.t("effectsNetworkError"),!1)}finally{W&&(W.disabled=!1)}});async function h(W){if(!W)return;let Z=new FormData;Z.append("effectfile",W);try{let ee=await c("/admin/effects/upload",{method:"POST",body:Z}),ae=await ee.json().catch(()=>({}));ee.ok?(f(ae.message||p.t("effectUploadFallback")),await i()):f(ae.error||p.t("uploadFailed"),!1)}catch{f(p.t("effectsNetworkError"),!1)}}let S=document.getElementById("effectUploadInput"),U=S&&!S.dataset.uploadWired;U&&(S.dataset.uploadWired="1"),(U?S:null)?.addEventListener("change",async W=>{await h(W.target.files?.[0]),W.target.value=""});let H=document.getElementById("sec-effects-mgmt");if(H){let W=0,Z=ue=>{ue.preventDefault(),W++,H.classList.add("is-drag")},ee=ue=>{ue.preventDefault()},ae=ue=>{ue.preventDefault(),W=Math.max(0,W-1),W===0&&H.classList.remove("is-drag")},le=async ue=>{ue.preventDefault(),W=0,H.classList.remove("is-drag");let Ie=ue.dataTransfer?.files?.[0];if(Ie){if(!/\.(dme|dme\.zip)$/i.test(Ie.name)){f(p.t("fxToastBadExt"),!1);return}await h(Ie)}};H.addEventListener("dragenter",Z),H.addEventListener("dragover",ee),H.addEventListener("dragleave",ae),H.addEventListener("drop",le)}}function v(h){let S=(h||"").toLowerCase();return S.startsWith("glow")||S.includes("neon")?"GLOW":S.startsWith("shake")?"SHAKE":S.startsWith("wave")||S.startsWith("spin")||S.startsWith("bounce")||S.startsWith("zoom")||S.startsWith("fire")||S.includes("motion")?"MOTION":S.startsWith("rainbow")||S.startsWith("blink")||S.includes("color")?"COLOR":S.startsWith("type")||S.includes("text")?"TEXT":"MISC"}let l={all:[],filter:"ALL",selected:null};async function i(){let h=document.getElementById("effectsList");if(h)try{let S=await c("/admin/effects");if(!S.ok){h.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+p.t("effectsLoadFailed")+"</span>";return}let U=await S.json();l.all=U.effects||[],s(),o()}catch{h.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+p.t("effectsNetworkError")+"</span>"}}function s(){let h=document.getElementById("effectsFilterRow");if(!h)return;let S={GLOW:0,MOTION:0,COLOR:0,SHAKE:0,TEXT:0,MISC:0};l.all.forEach(ee=>{S[v(ee.name)]+=1});let U=l.all.length,H=[["ALL",p.t("fxChipAll"),U],["GLOW",p.t("fxCatGlow"),S.GLOW],["MOTION",p.t("fxCatMotion"),S.MOTION],["COLOR",p.t("fxCatColor"),S.COLOR],["SHAKE",p.t("fxCatShake"),S.SHAKE],["TEXT",p.t("fxCatText"),S.TEXT]];S.MISC>0&&H.push(["MISC",p.t("fxCatMisc"),S.MISC]);let W=H.map(([ee,ae,le])=>`<span class="hud-filter-chip ${l.filter===ee?"is-active":""}" data-effect-filter="${ee}">${ae} ${le}</span>`).join(""),Z=h.querySelector("[data-toolbar-spacer]");Z?(h.querySelectorAll("[data-effect-filter]").forEach(ee=>ee.remove()),Z.insertAdjacentHTML("beforebegin",W)):h.innerHTML=W,h.querySelectorAll("[data-effect-filter]").forEach(ee=>{ee.addEventListener("click",()=>{l.filter=ee.dataset.effectFilter,s(),o()})})}function t(h){let S=(ee,ae)=>{let le=document.querySelector(ee);le&&(le.textContent=ae==null?"\u2014":String(ae))},U=h.length,H=h.filter(ee=>ee.enabled!==!1).length,W=new Set(h.map(ee=>v(ee.name))),Z=h.filter(ee=>!M[ee.name]).length;S("[data-eflib-total]",U),S("[data-eflib-active]",H),S("[data-eflib-cats]",W.size),S("[data-eflib-user]",Z)}function o(){let h=document.getElementById("effectsList");if(!h)return;let S=l.all;t(S);let U=l.filter==="ALL"?S:S.filter(H=>v(H.name)===l.filter);if(!U.length){h.innerHTML='<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">'+(S.length?p.t("fxNoFilterMatch"):p.t("noEffectsLoaded"))+"</span>";return}E&&E.disconnect(),h.innerHTML="",U.forEach(H=>{let W=v(H.name),Z=W==="GLOW"?"is-glow":W==="COLOR"?"is-color":W==="TEXT"?"is-text":"",ee=M[H.name]||"",ae=!!ee,le=document.createElement("div");le.className="hud-effect-card"+(l.selected===H.name?" is-selected":""),le.dataset.effectName=H.name,le.title=[H.description,p.t("fxFileTitle",{name:H.filename})].filter(Boolean).join(`
`);var ue="effect_"+H.name;let Ie=p.t(ue)!==ue?p.t(ue):H.label||H.name,ke=p.t(ae?"fxAuthorBuiltin":"fxAuthorUser"),xe=ee?`animation:${ee};animation-play-state:paused;`:"";if(le.innerHTML=`
        <div class="hud-effect-card-preview effect-card-preview ${Z}"><span class="effect-demo-text" style="${xe}">ABC</span></div>
        <div>
          <div class="hud-effect-card-name">${u(Ie)}</div>
          <div class="hud-effect-card-meta">${u(p.t("fxCardMeta",{cat:p.t("fxCat"+W.charAt(0)+W.slice(1).toLowerCase())||W,author:ke}))}</div>
        </div>
        <div class="hud-effect-card-actions">
          <span class="hud-effect-chip is-on" data-role="on">${p.t("enabled")}</span>
          <button type="button" class="admin-ui-action" data-role="fire">${p.t("effectBroadcastNow")}</button>
          <button type="button" class="admin-ui-action" data-role="edit">${p.t("lbEdit")}</button>
          <button type="button" class="admin-ui-action is-danger" data-role="delete" style="margin-left:auto">${p.t("lbDelete")}</button>
        </div>
      `,h.appendChild(le),ee){let oe=C();oe&&oe.observe(le)}else{let oe=D.get(H.name);oe&&oe!=="failed"?(y(oe),R(le,oe)):oe!=="failed"&&g(H.name).then(me=>{if(!me)return;let de=h.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(H.name)}"]`);de&&R(de,me)})}le.addEventListener("click",oe=>{oe.target.closest("[data-role]")||B(H)});let X=le.querySelector('[data-role="fire"]');X.addEventListener("click",async()=>{if(!X.disabled){X.disabled=!0;try{let oe=await c("/admin/effects/"+encodeURIComponent(H.name)+"/fire",{method:"POST"}),me=await oe.json();if(!oe.ok||!me.fired)throw new Error(me.error||p.t("updateFailed"));f(p.t("effectBroadcastSent"),!0)}catch(oe){f(oe.message||p.t("effectsNetworkError"),!1)}finally{X.disabled=!1}}});let te=le.querySelector('[data-role="edit"]'),re=le.querySelector('[data-role="delete"]');te.addEventListener("click",async()=>{let oe=document.getElementById("effectEditModal"),me=document.getElementById("effectEditModalTitle"),de=document.getElementById("effectEditModalFile"),he=document.getElementById("effectEditModalTextarea"),Te=document.getElementById("effectEditModalSave");if(!oe)return;N=document.activeElement instanceof HTMLElement?document.activeElement:null,me.textContent=H.label||H.name,de.textContent=H.filename,he.value=p.t("effectLoadContent"),he.disabled=!0,Te.disabled=!0,oe.dataset.effectName=H.name,oe.classList.remove("hidden"),oe.classList.add("flex"),oe.addEventListener("keydown",L),he.focus();let Le=document.getElementById("effectPreviewText"),Be=document.getElementById("effectPreviewStyle"),Ne=document.getElementById("effectPreviewError"),Ae=document.getElementById("effectPreviewParams");Le&&(Le.style.animation="none"),Be&&(Be.textContent=""),Ne&&Ne.classList.add("hidden"),Ae&&(Ae.innerHTML="");try{let Me=await c(`/admin/effects/${encodeURIComponent(H.name)}/content`),Re=await Me.json().catch(()=>({}));Me.ok?(he.value=Re.content||"",he.disabled=!1,Te.disabled=!1,he.focus(),P(he.value),b()):(he.value=Re.error||p.t("effectLoadContentFailed"),f(Re.error||p.t("effectLoadContentFailed"),!1))}catch{he.value=p.t("effectsNetworkError"),f(p.t("effectsNetworkError"),!1)}}),re.addEventListener("click",async()=>{let oe=H.label||H.name;if(await window.HudConfirm?.open({icon:"\u2297",title:p.t("fxDeleteTitle"),subtitle:p.t("cfmSubDeleteUndone"),severity:"danger",body:`
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${p.t("fxDeleteBody",{name:`<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${oe}.dme</span>`})}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${p.t("fxDeleteWarn")}
                </div>`,confirmLabel:p.t("fxDeleteConfirm"),cancelLabel:p.t("cancel"),width:400}))try{let de=await c("/admin/effects/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:H.name})}),he=await de.json().catch(()=>({}));de.ok?(f(he.message||p.t("effectDeleteFallback"),!0),await i()):f(he.error||p.t("deleteFailed"),!1)}catch{f(p.t("effectsNetworkError"),!1)}})})}function u(h){return String(h??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function r(h){let S={name:"",label:"",description:"",params:[]};if(!h)return S;let U=h.split(`
`),H="top",W=null;for(let Z of U){let ee=Z.replace(/\r$/,""),ae=ee.trimStart();if(!ae||ae.startsWith("#"))continue;let le=ee.length-ae.length;if(le===0){if(H="top",W&&(S.params.push(W),W=null),ae==="params:"){H="params";continue}let ue=ae.match(/^([a-z_]+):\s*(.+)$/);ue&&(ue[1]==="name"?S.name=ue[2].trim():ue[1]==="label"?S.label=ue[2].trim():ue[1]==="description"&&(S.description=ue[2].trim()));continue}if(!(H!=="params"&&H!=="param-fields"&&H!=="options")){if(le===2&&(H==="params"||H==="param-fields"||H==="options")){W&&(S.params.push(W),W=null);let ue=ae.match(/^(\w+):$/);ue&&(W={key:ue[1]},H="param-fields");continue}if(le===4&&H==="param-fields"&&W){let ue=ae.match(/^(\w+):\s*(.*)$/);if(ue){let Ie=ue[1],ke=ue[2].trim();Ie==="label"?W.label=ke:Ie==="type"?W.type=ke:Ie==="default"?W.default=ke:Ie==="min"?W.min=parseFloat(ke):Ie==="max"?W.max=parseFloat(ke):Ie==="step"?W.step=parseFloat(ke):Ie==="options"&&(W.options=[],H="options")}continue}if(H==="options"&&W&&le>=6){let ue=ae.match(/^-\s*value:\s*(.+)$/);ue&&(W.options||(W.options=[]),W.options.push({value:ue[1].trim(),label:ue[1].trim()}));let Ie=ae.match(/^label:\s*(.+)$/);Ie&&W.options&&W.options.length>0&&(W.options[W.options.length-1].label=Ie[1].trim())}}}return W&&S.params.push(W),S}function e(h,S){let U=h.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms),H=U?U[1]:"",W=h.match(/^animation:\s*["']?(.+?)["']?\s*$/m),Z=W?W[1].trim():"";for(let ee of S.params){let ae=ee.default!==void 0?ee.default:"",le=new RegExp(`\\{${ee.key}\\}`,"g");H=H.replace(le,ae),Z=Z.replace(le,ae)}return{keyframes:H,animation:Z}}function n(h,S){if(h==="COLOR"){let U=S.find(H=>H.key==="duration");if(U&&U.default){let H=parseFloat(U.default);if(H<.25)return"crimson";if(H<.33)return"amber"}}if(h==="MOTION"){let U=S.find(H=>H.key==="height");if(U&&U.default){let H=parseFloat(U.default);if(H>30)return"crimson";if(H>24)return"amber"}}return"lime"}function a(h,S){return h==="COLOR"?S==="crimson"?p.t("fxHintFlashBlock"):S==="amber"?p.t("fxHintFlashWarn"):p.t("fxHintFlashOk"):S==="crimson"?p.t("fxHintAmpBlock"):S==="amber"?p.t("fxHintAmpWarn"):p.t("fxHintAmpOk")}function m(h,S){let U=r(S),{keyframes:H,animation:W}=e(S,U),Z=v(h.name),ee=U.params.filter(de=>de.type!=="select"),ae=U.params.filter(de=>de.type==="select"),le=n(Z,U.params),ue=le==="crimson"?"BLOCK":le==="amber"?"WARN":"OK",Ie=a(Z,le),ke="fx-anim-"+h.name.replace(/[^a-z0-9]/gi,"-"),xe=H&&W?_(ke,H):"",X=W?`animation:${W};animation-play-state:running;`:"",te=ee.map(de=>{let he=parseFloat(de.default)||0,Te=de.min??0,Le=de.max??100,Be=Math.max(0,Math.min(100,(he-Te)/(Le-Te)*100)),Ne=(de.label||"").match(/\(([^)]+)\)$/),Ae=Ne?Ne[1]:"",Me=de.label||de.key;return`<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${u(Me)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${he}<span style="color:var(--color-text-muted);margin-left:2px">${u(Ae)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${Be}%"></div>
          <div class="fx-slider-knob" style="left:${Be}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${Te}${u(Ae)}</span><span>${Le}${u(Ae)}</span>
        </div>
      </div>`}).join("")||`<span style="font-size:11px;color:var(--color-text-muted)">${p.t("fxNoNumericParams")}</span>`,re=ae.map(de=>{let he=de.options||[],Te=String(de.default||""),Le=he.map(Be=>`<span class="fx-radio-btn${Be.value===Te||Be.label===Te?" is-active":""}">${u(Be.label)}</span>`).join("");return`<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${u(de.label||de.key)}</div>
        <div class="fx-radio-group">${Le||"<span>\u2014</span>"}</div>
      </div>`}).join(""),oe=["dark","light","photo"].map(de=>{let he=de==="light"?"#0F172A":"#ffffff";return`<div class="fx-preview-cell is-${de}">
        <span class="fx-preview-bg-label">${de.toUpperCase()}</span>
        <span class="fx-preview-text" style="${X}color:${he}">ABC</span>
      </div>`}).join(""),me=`${xe}<div class="fx-param-body">
      <div>
        <div class="fx-section-head">${p.t("fxSectionParams")}</div>
        <div style="display:flex;flex-direction:column;gap:14px">${te}</div>
      </div>`;return re&&(me+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${p.t("fxSectionControls")}</div>
        <div style="display:flex;flex-direction:column;gap:12px">${re}</div>
      </div>`),me+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${p.t("uiLivePreview")}</div>
        <div class="fx-preview-3">${oe}</div>
      </div>
      <div class="fx-warn-box${le!=="lime"?" is-"+le:""}">
        <span class="fx-warn-chip${le!=="lime"?" is-"+le:""}">${ue}</span>
        <span class="fx-warn-text">${u(Ie)}</span>
      </div>
    </div>`,me}async function B(h){l.selected=h.name;let S=document.getElementById("effectsInspector"),U=document.getElementById("effectsInspectorTitle"),H=document.getElementById("effectsInspectorKicker"),W=document.getElementById("effectsInspectorBody");if(S){document.getElementById("effectsInspectorReload")?.removeAttribute("disabled"),document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled"),U&&(U.textContent=h.label||h.name),H&&(H.textContent="LOADING"),W&&(W.className="hud-inspector-body",W.textContent="# "+p.t("fxYamlLoading")),document.querySelectorAll(".hud-effect-card").forEach(Z=>{Z.classList.toggle("is-selected",Z.dataset.effectName===h.name)});try{let Z=await c(`/admin/effects/${encodeURIComponent(h.name)}/content`),ee=await Z.json().catch(()=>({}));if(Z.ok){let ae=ee.content||"";W&&(W.className="hud-inspector-body has-param-panel",W.innerHTML=m(h,ae)),H&&(H.textContent=v(h.name))}else W&&(W.className="hud-inspector-body",W.textContent="# "+(ee.error||p.t("effectLoadContentFailed"))),H&&(H.textContent="ERROR")}catch{W&&(W.className="hud-inspector-body",W.textContent="# "+p.t("effectsNetworkError")),H&&(H.textContent="NETWORK")}}}function I(){let h=document.getElementById("effectsInspectorReload"),S=document.getElementById("effectsInspectorEdit");h?.addEventListener("click",async()=>{if(!l.selected){f(p.t("fxSelectFirst"),!1);return}let U=l.all.find(H=>H.name===l.selected);U&&await B(U)}),S?.addEventListener("click",()=>{if(!l.selected){f(p.t("fxSelectFirst"),!1);return}document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(l.selected)}"]`)?.querySelector('[data-role="edit"]')?.click()})}new MutationObserver(()=>{document.getElementById("effectsInspector")&&!document.getElementById("effectsInspector").dataset.wired&&(document.getElementById("effectsInspector").dataset.wired="1",I())}).observe(document.body,{childList:!0,subtree:!0});function K(h){let S=U=>p.t(U);return`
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
      </div>`}function z(){let h=S=>p.t(S);return`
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
      </div>`}function se(h,S){h.checked=S,h.setAttribute("aria-checked",String(S));let U=document.querySelector("#sec-effects .admin-master-toggle__state");U&&(U.dataset.on=String(S),U.textContent=p.t(S?"effectsEnabledMsg":"effectsDisabledMsg"))}document.addEventListener("admin-undo-applied",async({detail:h})=>{let S=document.getElementById("toggle-Effects");if(!(!S||!h||h.area!=="style"))try{let U=await(await fetch("/get_settings",{credentials:"same-origin"})).json();Array.isArray(U.Effects)&&se(S,U.Effects[0]!==!1)}catch{}});function G(h){let S=document.getElementById("toggle-Effects");S&&S.addEventListener("change",async()=>{let U=S.checked,H=p.t("settingsUpdated");try{let W=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:"Effects",enabled:U})}),Z=await W.json().catch(()=>({}));if(!W.ok){se(S,!U),window.showToast(Z.error||p.t("updateFailed"),!1);return}h&&(Array.isArray(h.Effects)||(h.Effects=[!1,"","",""]),h.Effects[0]=U),se(S,U),window.showToast(H,!0)}catch(W){console.error("Effects toggle failed:",W),se(S,!U),window.showToast(p.t("updateFailed"),!1)}})}function q(h,S){if(!h)return;let U=S&&S.Effects?S.Effects[0]!==!1:!0;h.insertAdjacentHTML("beforeend",K(U)),h.insertAdjacentHTML("beforeend",z()),G(S)}window.AdminEffects={init:w,renderPage:q}})()});var gt=ge(()=>{(function(){"use strict";var c={};window.DanmuEvents={on:function(f,p){c[f]||(c[f]=[]),c[f].push(p)},off:function(f,p){c[f]=(c[f]||[]).filter(function(_){return _!==p})},emit:function(f,p){(c[f]||[]).forEach(function(_){_(p)})}}})()});var yt=ge(()=>{(function(){"use strict";let c="sec-events",f="/admin/audit?limit=200",_=window.AdminUtils&&window.AdminUtils.escapeHtml||function(k){return String(k).replace(/[&<>"']/g,function(b){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[b]})},N={events:[],filterSev:"all",filterCat:"all",timer:0};function $(k){let b=(k.source||k.kind||"").toLowerCase(),d=(k.action||"").toLowerCase();return b.includes("plugin")||d.includes("plugin")?"plugin":b.includes("webhook")||d.includes("webhook")?"webhook":b.includes("rate")||d.includes("rate")||d.includes("limit")?"rate":b.includes("filter")||d.includes("filter")?"filter":b.includes("overlay")||d.includes("overlay")||b==="broadcast"?"overlay":b.includes("backup")||d.includes("backup")?"backup":b.includes("msg")||b==="messaging"?"msg":b.includes("ws")||b==="websocket"?"ws":"system"}let L=/(fail|error|revoke|ban|kill|denied|reject|oom)/i,A=/(warn|timeout|degraded|retry|slow|throttle|standby)/i;function M(k){let b=(k.action||k.kind||"").toLowerCase();return k.severity?k.severity:L.test(b)?"error":A.test(b)?"warn":"info"}function D(k){let b=k.source||"system",d=k.action||k.kind||"";return d?`${b.toUpperCase()}_${d.toUpperCase()}`:b.toUpperCase()}function T(k){if(!k)return"\u2014";let b=new Date(k*1e3),d=w=>String(w).padStart(2,"0");return`${d(b.getHours())}:${d(b.getMinutes())}:${d(b.getSeconds())}`}function y(k){if(k.message)return k.message;let b=k.meta||{},d=[];if(b.from&&b.to)d.push(`${b.from} \u2192 ${b.to}`);else if(b.text_preview)d.push(`"${b.text_preview.slice(0,60)}"`);else if(Object.keys(b).length){let w=Object.keys(b).slice(0,3);for(let v of w)d.push(`${v}=${JSON.stringify(b[v]).slice(0,30)}`)}return d.length?d.join(" \xB7 "):`${k.source||"system"}.${k.action||k.kind||"?"}`}function g(){return`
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
      </div>`}function R(){let k=document.querySelector("[data-ev-rows]");if(!k)return;let b=N.events,d=b.filter(l=>!(N.filterSev!=="all"&&M(l)!==N.filterSev||N.filterCat!=="all"&&$(l)!==N.filterCat));d.length===0?(k.innerHTML="",window.AdminEmpty?k.appendChild(window.AdminEmpty.render("events")):k.innerHTML='<div class="admin-ev-v4__empty">'+ServerI18n.t("evNoEvents")+"</div>"):k.innerHTML=d.map(l=>{let i=M(l);return`
          <div class="admin-ev-v4__row" data-sev="${i}">
            <span class="admin-ev-v4__cell admin-ev-v4__time">${_(T(l.ts))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__sev">
              <span class="admin-ev-v4__sev-dot" data-sev="${i}"></span>
            </span>
            <span class="admin-ev-v4__cell admin-ev-v4__type" data-sev="${i}">${_(D(l))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__actor">${_(l.actor||"system")}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__msg">${_(y(l))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__link"></span>
          </div>`}).join("");let w={all:b.length,info:0,warn:0,error:0};for(let l of b)w[M(l)]+=1;Object.keys(w).forEach(l=>{let i=document.querySelector(`[data-ev-cnt="${l}"]`);i&&(i.textContent=String(w[l]))});let v=document.querySelector("[data-ev-total]");v&&(v.textContent=`${d.length} / ${b.length}`)}async function E(){try{let k=await fetch(f,{credentials:"same-origin"});if(!k.ok)return;let b=await k.json();N.events=Array.isArray(b.events)?b.events:[],R()}catch{}}function C(){let k=document.getElementById(c);k&&k.addEventListener("click",b=>{let d=b.target.closest("[data-ev-sev]");if(d){k.querySelectorAll("[data-ev-sev]").forEach(l=>l.classList.toggle("is-active",l===d)),N.filterSev=d.dataset.evSev,R();return}let w=b.target.closest("[data-ev-cat]");if(w){k.querySelectorAll("[data-ev-cat]").forEach(l=>l.classList.toggle("is-active",l===w)),N.filterCat=w.dataset.evCat,R();return}let v=b.target.closest("[data-ev-action]");if(v){if(v.dataset.evAction==="refresh")E();else if(v.dataset.evAction==="export"){let l=new Blob([JSON.stringify(N.events,null,2)],{type:"application/json"}),i=URL.createObjectURL(l),s=document.createElement("a");s.href=i,s.download=`events-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"")}.json`,document.body.appendChild(s),s.click(),s.remove(),URL.revokeObjectURL(i),window.showToast?.(ServerI18n.t("evToastDownloaded"),!0)}}})}function x(){let k=document.querySelector(".admin-dash-grid"),b=document.getElementById(c);if(!b)return;let w=(k?.dataset.activeLeaf||(location.hash||"").replace("#/","")||"")==="events";b.style.display=w?"":"none",w?(E(),N.timer||(N.timer=setInterval(E,15e3))):N.timer&&(clearInterval(N.timer),N.timer=0)}function P(){let k=document.getElementById("settings-grid");!k||document.getElementById(c)||(k.insertAdjacentHTML("beforeend",g()),C(),x())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&P(),x()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",x),document.addEventListener("admin-panel-rendered",()=>{P(),x()}),P()})})()});var bt=ge(()=>{(function(){"use strict";let c="sec-modqueue",f="/admin/modqueue/list",N=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},$=new Set,L={pending:[],approved:[],rejected:[],stats:{throughput:0,avg_review_sec:0,auto_reject_pct:0},timer:0,countdownTimer:0,lastUpdated:null,readFailed:!1,autoRejectSec:30},A={high:"var(--color-danger, #ff4d4f)",medium:"var(--color-warning, #fbbf24)",low:"var(--color-text-muted, #94a3b8)"},M={high:"modqueueSevHigh",medium:"modqueueSevMedium",low:"modqueueSevLow"};function D(i){let s=0,t=String(i||"");for(let o=0;o<t.length;o++)s=s*31+t.charCodeAt(o)&65535;return s%360}function T(i){let s=i.created_at_ms??i.created_at*1e3;if(!Number.isFinite(s))return null;let t=(Date.now()-s)/1e3,o=Math.max(0,L.autoRejectSec-t);return Math.ceil(o)}function y(i,s){let t=(i.severity||"low").toLowerCase(),o=A[t]||A.low,u=D(i.fp),r=String(i.fp||"\u2014").slice(0,8),e=i.nick||i.nickname||ServerI18n.t("audienceAnonymous"),n=(e||"?").slice(0,2).toUpperCase(),a=s==="pending"?T(i):null,m=s==="pending"?`
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${N(i.id||"")}">${N(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${N(i.id||"")}">${N(ServerI18n.t("modqueueRejectBtn"))}</button>

      </div>`:"",B=s==="approved"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${N(ServerI18n.t("modqueueStampApproved"))} \xB7 ${N(i.resolved_by||"admin")} \xB7 ${N(i.resolved_ago||"")}
        </div>`:s==="rejected"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${i.auto_rejected?`${N(ServerI18n.t("modqueueStampAutoRejected"))} \xB7 ${N(ServerI18n.t("modqueueAutoRejectTimeout",{n:L.autoRejectSec}))}`:`${N(ServerI18n.t("modqueueStampRejected"))} \xB7 ${N(i.resolved_by||"admin")} \xB7 ${N(i.resolved_ago||"")}`}
        </div>`:"",I=s==="pending"&&a!=null?`
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span><span data-mq-seconds>${a}s</span>
      </span>`:"";return`
      <div class="admin-mq-card" data-mq-id="${N(i.id||"")}" data-mq-sev="${N(t)}" style="--mq-sev:${o}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${u})">${N(n)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${N(e)}</div>
            ${i.fp?`<div class="admin-mq-card__fp">fp:${N(r)}</div>`:""}
          </div>
          <div class="admin-mq-card__time">${N(i.time||"")}</div>
        </div>
        <div class="admin-mq-card__body">${N(i.content||i.text||"")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${o}">${N(ServerI18n.t(M[t]||M.low))}</span>
          <span class="admin-mq-card__rule">${N(ServerI18n.t("modqueueRuleLabel"))}: ${N(i.rule||i.matched_rule||"?")}</span>
          ${I}
        </div>
        ${m}
        ${B}
      </div>`}function g(i,s,t){if(!i)return;let o=JSON.stringify([document.documentElement.lang,L.autoRejectSec,s]);i._snapshot!==o&&(i._snapshot=o,i.innerHTML=s.map(u=>y(u,t)).join(""))}function R(){let i=document.querySelector("[data-mq-col-pending]");i&&L.pending.forEach((s,t)=>{let o=i.children[t]?.querySelector("[data-mq-seconds]");if(o){let u=T(s)+"s";o.textContent!==u&&(o.textContent=u)}})}function E(){let i=document.getElementById(c);if(!i)return;i.querySelectorAll("[data-mq-bulk]").forEach(t=>{t.disabled=!0}),i.querySelector(".admin-mq__body").hidden=!0;let s=i.querySelector("[data-mq-empty]");s&&window.AdminEmpty&&(s.hidden||!s.childElementCount)&&(s.hidden=!1,s.innerHTML="",s.appendChild(window.AdminEmpty.renderCustom({icon:"\u2713",title:ServerI18n.t("modqueueEmptyTitle"),desc:ServerI18n.t("modqueueEmptyDesc"),accent:"var(--color-ink-success)",actionLabel:ServerI18n.t("modqueueEmptyAction"),action:function(){location.hash="#/live"},extra:'<a href="#/history/audit" style="color: var(--color-ink-accent); text-decoration:underline">'+ServerI18n.t("modqueueEmptyAuditLink")+"</a>"})))}function C(){let i=document.getElementById(c);if(!i)return;let s=L.pending.length+L.approved.length+L.rejected.length,t=i.querySelector("[data-mq-status]"),o=L.readFailed?L.lastUpdated?ServerI18n.t("mqReadStale",{time:L.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.())}):ServerI18n.t("mqReadFailed"):ServerI18n.t(L.lastUpdated?"mqQueueHealthy":"loading");if(t.textContent!==o&&(t.textContent=o),t.classList.toggle("is-stale",L.readFailed),s===0&&(L.readFailed||!L.lastUpdated)){L.lastUpdated||i.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(n=>{n.textContent!=="\u2014"&&(n.textContent="\u2014")}),i.querySelector("[data-mq-empty]").hidden=!0,i.querySelector(".admin-mq__body").hidden=!0,i.querySelectorAll("[data-mq-bulk]").forEach(n=>{n.disabled=!0});return}i.querySelector(".admin-mq__body").hidden=!1;let u=i.querySelector("[data-mq-empty]");u&&s&&(u.hidden=!0),g(i.querySelector("[data-mq-col-pending]"),L.pending,"pending"),g(i.querySelector("[data-mq-col-approved]"),L.approved,"approved"),g(i.querySelector("[data-mq-col-rejected]"),L.rejected,"rejected");let r=(n,a)=>{i.querySelectorAll(n).forEach(m=>{m.textContent=String(a)})};r("[data-mq-cnt-pending]",L.pending.length),r("[data-mq-cnt-approved]",L.approved.length),r("[data-mq-cnt-rejected]",L.rejected.length);let e=L.readFailed||L.pending.length===0;r("[data-mq-autoreject]",L.autoRejectSec+"s"),i.querySelectorAll("[data-mq-action]").forEach(n=>{n.disabled=L.readFailed||$.has(n.dataset.mqId)}),i.querySelectorAll("[data-mq-bulk]").forEach(n=>{n.disabled=e}),r("[data-mq-throughput]",L.stats.throughput.toFixed?L.stats.throughput.toFixed(1):L.stats.throughput),r("[data-mq-avg-review]",L.stats.avg_review_sec.toFixed?L.stats.avg_review_sec.toFixed(1):L.stats.avg_review_sec),r("[data-mq-auto-rate]",Math.round(L.stats.auto_reject_pct||0)+"%"),s===0&&E()}let x=0,P=0;async function k(){let i=++x;try{let s=await fetch(f,{credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status);let t=await s.json();if(![t.pending,t.approved,t.rejected].every(Array.isArray))throw new Error("Invalid queue");if(i<P)return;L.version=t.control_version,L.pending=t.pending,L.approved=t.approved,L.rejected=t.rejected,L.lastUpdated=new Date,L.readFailed=!1,Object.assign(L.stats,t.stats),typeof t.auto_reject_sec=="number"&&(L.autoRejectSec=t.auto_reject_sec)}catch{if(i<P)return;L.readFailed=!0}P=i,!L.readFailed&&L.timer&&window.AdminLiveFeed?.updatePending?.(L.pending.length),C()}async function b(i,s,t){if(window.csrfFetch)try{let o=await window.csrfFetch("/admin/modqueue/"+s,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:i,...t||{}})});if(o.ok){let u=(t?.action||s)==="approve",r=s==="bulk"?ServerI18n.t(u?"mqBulkApproved":"mqBulkRejected",{n:(await o.json()).applied}):ServerI18n.t(u?"modqueueToastApproved":"modqueueToastRejected");return window.showToast?.(r,!0),k()}else{if(o.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),k();let u=await o.json().catch(()=>({}));window.showToast&&window.showToast(ServerI18n.t("modqueueToastActionFailed",{msg:u.error||""}),!1)}}catch{window.showToast&&window.showToast(ServerI18n.t("modqueueToastNetworkError"),!1)}}function d(){return`
      <div id="${c}" class="admin-mq hud-page-stack lg:col-span-2" data-tpl="B" style="display:none">
        <!-- Toolbar: stats chips + bulk + auto-reject config -->
        <div class="admin-mq__toolbar">
          <span class="admin-mq__chip admin-mq__chip--pending">
            <span class="admin-mq__dot admin-mq__dot--amber"></span>
            ${N(ServerI18n.t("mqStatePending"))} \xB7 <span data-mq-cnt-pending>0</span>
          </span>
          <span class="admin-mq__counter admin-mq__counter--ok">
            <span data-mq-cnt-approved>0</span> ${N(ServerI18n.t("mqStateApproved"))}
          </span>
          <span class="admin-mq__counter admin-mq__counter--rej">
            <span data-mq-cnt-rejected>0</span> ${N(ServerI18n.t("mqStateRejected"))}
          </span>
          <span class="admin-mq__spacer"></span>
          <button type="button" class="admin-mq__bulk admin-mq__bulk--ok" data-mq-bulk="approve-low">${N(ServerI18n.t("modqueueBulkApproveConfirm"))}</button>
          <button type="button" class="admin-mq__bulk admin-mq__bulk--rej" data-mq-bulk="reject-high">${N(ServerI18n.t("modqueueBulkRejectConfirm"))}</button>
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
          <span>${ServerI18n.t("mqStatThroughput")} \xB7 <span data-mq-throughput>0</span> ${ServerI18n.t("mqPerMinute")}</span>
          <span>${ServerI18n.t("mqStatAvgReview")} \xB7 <span data-mq-avg-review>0</span>s</span>
          <span>${ServerI18n.t("mqStatAutoRejectRate")} \xB7 <span data-mq-auto-rate>0%</span></span>
          <span class="admin-mq__spacer"></span>
          <span class="admin-mq__health" role="status" data-mq-status></span>
        </div>
      </div>`}function w(){let i=document.getElementById(c);i&&i.addEventListener("click",async s=>{let t=s.target.closest("[data-mq-action]");if(t){let u=t.dataset.mqId,r=t.dataset.mqAction;if(L.readFailed||$.has(u))return;$.add(u),t.parentNode.querySelectorAll("button").forEach(e=>{e.disabled=!0});try{await b(u,r)}finally{$.delete(u),i.querySelectorAll("[data-mq-action]").forEach(e=>{e.dataset.mqId===u&&(e.disabled=L.readFailed)})}return}let o=s.target.closest("[data-mq-bulk]");if(o){let u=L.version??null,r=o.dataset.mqBulk,e=r==="approve-low";if(!await window.HudConfirm?.open({icon:e?"\u2713":"\u2298",title:e?ServerI18n.t("modqueueBulkApproveTitle"):ServerI18n.t("modqueueBulkRejectTitle"),subtitle:ServerI18n.t("cfmSubBulkModeration"),severity:e?"warn":"danger",body:e?ServerI18n.t("modqueueBulkApproveBody"):ServerI18n.t("modqueueBulkRejectBody"),confirmLabel:e?ServerI18n.t("modqueueBulkApproveConfirm"):ServerI18n.t("modqueueBulkRejectConfirm")})||L.readFailed)return;let a=r.startsWith("approve")?"approve":"reject",m=r.endsWith("low")?"low":"high";b(null,"bulk",{action:a,severity:m,expected_version:u})}})}function v(){let i=document.querySelector(".admin-dash-grid"),s=document.getElementById(c);if(!s)return;let t=(location.hash||"").replace("#/","").split("/"),o=i?.dataset.activeRoute||t[0]||"",u=i?.dataset.activeLeaf||t[1]||"",r=o==="modqueue"||o==="moderation"&&(u==="queue"||u===""||u==="moderation");s.style.display=r?"":"none",r&&!document.hidden?(L.timer||(k(),L.timer=setInterval(k,4e3)),L.countdownTimer||(L.countdownTimer=setInterval(R,1e3))):(L.timer&&(clearInterval(L.timer),L.timer=0),L.countdownTimer&&(clearInterval(L.countdownTimer),L.countdownTimer=0))}function l(){let i=document.getElementById("moderation-grid")||document.getElementById("settings-grid");!i||document.getElementById(c)||(i.insertAdjacentHTML("beforeend",d()),w(),C(),v())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){(document.getElementById("moderation-grid")||document.getElementById("settings-grid"))&&!document.getElementById(c)&&l(),v()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",v),document.addEventListener("visibilitychange",v),document.addEventListener("admin-panel-rendered",()=>{l(),v()}),l()})})()});var wt=ge(()=>{(function(){"use strict";let c="sec-modbans-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(C){return String(C).replace(/[&<>"']/g,function(x){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]})},p=[{label:"1h",val:3600},{label:"6h",val:21600},{label:"24h",val:86400,defaultPick:!0},{label:"7d",val:604800},{labelKey:"modbansPermanent",val:0,permanent:!0}],_={fingerprint:"\u25C9",ip:"\u2299",nick:"@"},N={fingerprint:"FP",ip:"IP",nick:"NICK"};async function $(){try{let C=await fetch("/admin/mod/bans/list",{credentials:"same-origin"});if(!C.ok)return;let x=await C.json();M(Array.isArray(x.bans)?x.bans:[])}catch{}}function L(C){if(!C||C<=0)return"\u2014";let x=Math.floor(C/86400),P=Math.floor(C%86400/3600),k=Math.floor(C%3600/60);return x>0?`${x}d ${P}h`:P>0?`${P}h ${k}m`:`${k}m`}function A(C){let x=C.target_kind;return x==="fingerprint"?`fp:${(C.target||"").slice(0,8)}`:x==="nick"?`@${C.target}`:C.target||"\u2014"}function M(C){let x=document.querySelector("[data-modbans-list]");if(!x)return;let P=document.querySelector("[data-modbans-count]");if(P&&(P.textContent=String(C.length)),C.length===0){x.innerHTML="";let k=window.AdminEmpty.render("blacklist");k.dataset.emptyKind="modbans",x.appendChild(k);return}x.innerHTML=C.map(function(k){let b=k.status==="expired",d=k.status==="permanent",w="admin-modbans-chip is-"+k.status,v=d?ServerI18n.t("modbansPermanent"):b?ServerI18n.t("modbansExpiredAuto"):ServerI18n.t("modbansRemaining",{time:L(k.remaining_s)}),l=encodeURIComponent(k.target_kind)+"|"+encodeURIComponent(k.target);return`
        <div class="admin-modbans-row ${b?"is-expired":""}">
          <span class="admin-modbans-target">${f(A(k))}</span>
          <span class="admin-modbans-kind">${f(N[k.target_kind]||k.target_kind)}</span>
          <span class="admin-modbans-reason">${f(k.reason||"\u2014")}</span>
          <span class="${w}">
            ${k.status==="active"?'<span class="admin-modbans-chip-pulse"></span>':""}
            ${f(v)}
          </span>
          <button type="button" class="admin-modbans-unban" data-modbans-unban="${l}"
            ${b?"disabled":""}
            title="${b?ServerI18n.t("modbansAutoUnbanned"):ServerI18n.t("modbansUnbanTitle")}">
            ${b?"\u2014":ServerI18n.t("modbansUnban")}
          </button>
        </div>`}).join("")}function D(C){let x=C||{},P=x.kind||"ban",k=window.HudConfirm,b=!x.target,d=x.target_kind||"fingerprint",w=x.target||"";return new Promise(function(v){if(!k){v(!1);return}let l=86400,i=!1,s=12,t="hour",o=document.createElement("div");o.className="admin-modbans-modal-body",o.innerHTML=`
        <div class="admin-modbans-modal-target">
          <span class="admin-modbans-modal-target-icon" data-modbans-target-icon>${f(_[d]||"?")}</span>
          <div>
            <div class="admin-ui-monolabel" data-modbans-target-label>${f(N[d]||"?")} ${f((P||"ban").toUpperCase())}</div>
            <div class="admin-modbans-modal-target-val" data-modbans-target-val>${f(w?A({target_kind:d,target:w}):"\u2014")}</div>
          </div>
        </div>
        ${b?`
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansTargetLabel")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-kinds>
            ${["fingerprint","ip","nick"].map(function(H){return`<button type="button" class="admin-modbans-modal-preset${H===d?" is-active":""}"
                data-modbans-target-kind="${H}">${f(_[H])} ${f(N[H])}</button>`}).join("")}
          </div>
          <input type="text" class="admin-modbans-modal-target-input" data-modbans-target
            placeholder="${ServerI18n.t("modbansTargetPlaceholder")}" maxlength="120" autocomplete="off" />
        </div>`:""}
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("mlBanDuration")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-presets>
            ${p.map(function(H){return`<button type="button" class="${"admin-modbans-modal-preset"+(H.defaultPick?" is-active":"")+(H.permanent?" is-permanent":"")}" data-modbans-duration="${H.val}">${H.labelKey?ServerI18n.t(H.labelKey):H.label}</button>`}).join("")}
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
        <div class="admin-modbans-modal-hint">${ServerI18n.t("modbansHint")}</div>`;let u=o.querySelector("[data-modbans-custom-row]"),r=o.querySelector("[data-modbans-custom-input]"),e=o.querySelector("[data-modbans-custom-seconds]"),n=o.querySelector("[data-modbans-when]"),a=o.querySelector("[data-modbans-custom]"),m=o.querySelector("[data-modbans-target]"),B=o.querySelector("[data-modbans-target-icon]"),I=o.querySelector("[data-modbans-target-label]"),F=o.querySelector("[data-modbans-target-val]"),K=function(){B.textContent=_[d]||"?",I.textContent=`${N[d]||"?"} ${(P||"ban").toUpperCase()}`,F.textContent=w?A({target_kind:d,target:w}):"\u2014"},z=function(){return Math.max(1,parseInt(r.value,10)||1)*(t==="day"?86400:3600)},se=function(){if(l===0){n.textContent=ServerI18n.t("modbansWhenPermanent"),n.classList.remove("is-custom");return}let H=new Date(Date.now()+l*1e3),W=ee=>String(ee).padStart(2,"0"),Z=`${H.getFullYear()}-${W(H.getMonth()+1)}-${W(H.getDate())} ${W(H.getHours())}:${W(H.getMinutes())}`;i?(n.textContent=ServerI18n.t("modbansWhenCustom",{n:s,unit:ServerI18n.t(t==="day"?"modbansDay":"modbansHour"),stamp:Z}),n.classList.add("is-custom")):(n.textContent=ServerI18n.t("modbansWhenPreset",{dur:L(l),stamp:Z}),n.classList.remove("is-custom"))},G=function(){let H=z();e.textContent=`= ${H.toLocaleString()}s`,i&&(s=Math.max(1,parseInt(r.value,10)||1),l=H,se())},q=o.querySelector("[data-modbans-presets]"),h=function(){i=!0,u.hidden=!1,q.querySelectorAll(".admin-modbans-modal-preset").forEach(function(H){H.classList.toggle("is-active",H===a)}),G()},S=function(H){i=!1,u.hidden=!0,q.querySelectorAll(".admin-modbans-modal-preset").forEach(function(W){W.classList.toggle("is-active",W===H)})};K(),se(),G(),o.addEventListener("click",function(H){let W=H.target.closest("[data-modbans-target-kind]");if(W){d=W.dataset.modbansTargetKind,W.parentElement.querySelectorAll("[data-modbans-target-kind]").forEach(function(ae){ae.classList.toggle("is-active",ae===W)}),K();return}if(H.target.closest("[data-modbans-custom]")){h();return}let Z=H.target.closest("[data-modbans-custom-unit]");if(Z){t=Z.dataset.modbansCustomUnit||"hour",o.querySelectorAll("[data-modbans-custom-unit]").forEach(function(ae){ae.classList.toggle("is-active",ae===Z)}),G();return}let ee=H.target.closest("[data-modbans-duration]");ee&&(l=parseInt(ee.dataset.modbansDuration,10)||0,S(ee),se())}),r.addEventListener("input",G),m&&m.addEventListener("input",function(){w=m.value.trim(),K()});let U=o.querySelector("[data-modbans-reason]");k.open({icon:"\u2298",title:ServerI18n.t("modbansModalTitle"),subtitle:ServerI18n.t("cfmSubBanTimed"),severity:"danger",confirmLabel:ServerI18n.t("modbansConfirmBan"),cancelLabel:ServerI18n.t("cancel"),body:o,width:480}).then(function(H){if(!H){v(!1);return}if(!w){window.showToast&&window.showToast(ServerI18n.t("modbansToastNeedTarget"),!1),v(!1);return}l===0?k.open({icon:"\u26A0",title:ServerI18n.t("modbansConfirmPermTitle"),subtitle:ServerI18n.t("cfmSubBanPermanent"),severity:"warn",confirmLabel:ServerI18n.t("modbansConfirmPermLabel"),cancelLabel:ServerI18n.t("modbansBack"),body:ServerI18n.t("modbansConfirmPermBody",{target:`<b>${f(A({target_kind:d,target:w}))}</b>`})}).then(function(W){if(!W){v(!1);return}T(d,w,l,U.value.trim(),P).then(v)}):T(d,w,l,U.value.trim(),P).then(v)})})}async function T(C,x,P,k,b){try{let d=await(window.csrfFetch||fetch)("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:C,target:x,duration_s:P,reason:k||"",kind:b||"ban"})});if(!d.ok)throw new Error(`HTTP ${d.status}`);return window.showToast&&window.showToast(P===0?ServerI18n.t("modbansToastPermBanned"):ServerI18n.t("modbansToastBanned",{dur:L(P)}),!0),$(),!0}catch(d){return window.showToast&&window.showToast(ServerI18n.t("modbansToastBanFailed",{msg:d.message||ServerI18n.t("modbansUnknownError")}),!1),!1}}async function y(C){let x=(C||"").split("|");if(x.length!==2)return;let P=decodeURIComponent(x[0]),k=decodeURIComponent(x[1]);try{let b=await(window.csrfFetch||fetch)("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:P,target:k})});if(!b.ok)throw new Error(`HTTP ${b.status}`);window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanned"),!0),$()}catch(b){window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanFailed",{msg:b.message||ServerI18n.t("modbansUnknownError")}),!1)}}function g(){return`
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
      </div>`}function R(){let C=document.getElementById(c);if(!C||C.dataset.modbansBound==="1")return;C.dataset.modbansBound="1",C.addEventListener("click",function(P){if(P.target.closest("[data-modbans-add]")){D({kind:"ban"});return}let k=P.target.closest("[data-modbans-unban]");k&&!k.disabled&&y(k.dataset.modbansUnban)});let x=C.querySelector("[data-modbans-list]");x&&window.AdminSkeletons&&!x.children.length&&x.appendChild(window.AdminSkeletons.listRows({rows:4}))}function E(){let C=document.getElementById("settings-grid");!C||document.getElementById(c)||(C.insertAdjacentHTML("beforeend",g()),R())}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",E),E(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:$}))}),window.ModBans={openPicker:D,refreshList:$,formatTarget:A,formatRemaining:L}})()});var St=ge(()=>{(function(){"use strict";let c="admin-mobile-nav-root",f=[{id:"live",route:"live",icon:"\u25B6",label:"Live"},{id:"moderation",route:"moderation",icon:"\u2298",labelKey:"adminRouteTitle_moderation",badgeKey:"pending"},{id:"polls",route:"polls",icon:"\u22B7",labelKey:"adminRouteTitle_polls"},{id:"assets",route:"assets",icon:"\u229E",labelKey:"mnavTabAssets"},{id:"more",route:null,icon:"\u22EF",labelKey:"mnavMore"}],p=[{route:"overlay",icon:"\u25A3",labelKey:"adminRouteTitle_overlay",descKey:"mnavDescOverlay"},{route:"viewer",icon:"\u25D0",labelKey:"adminRouteTitle_viewer",descKey:"mnavDescViewer"},{route:"effects",icon:"\u2726",labelKey:"mnavEffects",descKey:"mnavDescEffects"},{route:"widgets",icon:"\u25A5",labelKey:"adminNavWidgets"},{route:"history",icon:"\u25F7",labelKey:"adminRouteTitle_history",descKey:"mnavDescHistory"},{route:"system",icon:"\u25EB",labelKey:"adminNavSystem",descKey:"mnavDescSystem"}],_=!1;function N(){return`
      <nav id="${c}" class="admin-mobile-nav" data-overflow="closed" aria-label="Mobile navigation">
        <div class="admin-mobile-nav__backdrop" data-mn-backdrop hidden></div>
        <div class="admin-mobile-nav__overflow" data-mn-overflow id="admin-mobile-more-menu" hidden>
          ${p.map(y=>`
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
          ${f.map(y=>`
            <button type="button" class="admin-mobile-nav__tab" data-mn-tab="${y.id}" data-mn-route="${y.route||""}" ${y.id==="more"?'aria-expanded="false" aria-controls="admin-mobile-more-menu"':'aria-current="false"'}>
              <span class="admin-mobile-nav__icon">${y.icon}</span>
              <span class="admin-mobile-nav__label" ${y.labelKey?`data-i18n="${y.labelKey}"`:""}>${y.labelKey?ServerI18n.t(y.labelKey):y.label}</span>
              ${y.badgeKey?`<span class="admin-mobile-nav__badge" data-mn-badge="${y.badgeKey}" hidden>0</span>`:""}
              <span class="admin-mobile-nav__active-line"></span>
            </button>`).join("")}
        </div>
      </nav>`}function $(){let y=(location.hash||"").replace(/^#\//,"").split(/[/?]/)[0]||"";return f.some(g=>g.id===y)?y:p.some(g=>g.route===y)?"more":""}function L(){let y=document.getElementById(c);if(!y)return;let g=$();y.querySelectorAll("[data-mn-tab]").forEach(R=>{R.classList.toggle("is-active",R.dataset.mnTab===g),R.dataset.mnTab!=="more"&&R.setAttribute("aria-current",R.dataset.mnTab===g?"page":"false")})}function A(y){let g=document.getElementById(c);if(!g)return;_=y,g.dataset.overflow=y?"open":"closed",g.querySelector("[data-mn-overflow]").hidden=!y,g.querySelector("[data-mn-backdrop]").hidden=!y;let R=g.querySelector("[data-mn-tab='more']");R?.classList.toggle("is-active",y),R?.setAttribute("aria-expanded",y?"true":"false")}function M(y){if(y.target.closest("[data-mn-backdrop]")){A(!1);return}if(y.target.closest("[data-mn-logout]")){A(!1);let E=document.getElementById("logoutButton");E&&E.click();return}let g=y.target.closest("[data-mn-tab]");if(g){if(g.dataset.mnTab==="more"){A(!_);return}if(A(!1),g.dataset.mnRoute){let C=g.querySelector('[data-mn-badge="pending"]:not([hidden])');location.hash="#/"+(C?"moderation/queue":g.dataset.mnRoute)}return}let R=y.target.closest("[data-mn-route]");R&&R.classList.contains("admin-mobile-nav__o-row")&&(A(!1),location.hash="#/"+R.dataset.mnRoute)}function D(){let y=0;function g(){let R=document.activeElement,E=R&&!R.readOnly&&(R.isContentEditable||R.tagName==="TEXTAREA"||R.tagName==="INPUT"&&/^(text|search|tel|email|url|password|number)$/.test(R.type));document.body.classList.toggle("admin-mobile-nav--hidden",!!E)}document.addEventListener("focusin",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(g)}),document.addEventListener("focusout",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(()=>setTimeout(g,50))})}function T(){document.getElementById(c)||window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&(document.body.insertAdjacentHTML("beforeend",N()),document.addEventListener("click",M),window.addEventListener("hashchange",()=>{A(!1),L()}),L(),D())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",T):T()})()});var kt=ge(()=>{(function(){"use strict";var c="admin-session-expired-root",f=!1,p=null;function _(M,D){try{var T=window.ServerI18n&&ServerI18n.t(M);return T&&T!==M?T:D}catch{return D}}function N(){var M=document.getElementById(c);if(M&&M.remove(),document.body.classList.remove("is-session-expired"),f=!1,p&&p.focus)try{p.focus()}catch{}p=null}function $(M){if(M.key==="Tab"){var D=document.getElementById(c);if(D){var T=D.querySelectorAll("input, button");if(T.length){var y=T[0],g=T[T.length-1];M.shiftKey&&document.activeElement===y?(M.preventDefault(),g.focus()):!M.shiftKey&&document.activeElement===g&&(M.preventDefault(),y.focus())}}}}function L(){if(!(f||document.getElementById(c))){f=!0,p=document.activeElement,document.body.classList.add("is-session-expired");var M=document.createElement("div");M.id=c,M.className="admin-sx",M.setAttribute("role","alertdialog"),M.setAttribute("aria-modal","true"),M.setAttribute("aria-labelledby","admin-sx-title"),M.setAttribute("aria-describedby","admin-sx-body"),M.innerHTML='<div class="admin-sx__backdrop"></div><div class="admin-sx__panel"><h2 class="admin-sx__title" id="admin-sx-title" data-i18n="sxTitle">'+_("sxTitle","\u767B\u5165\u5DF2\u904E\u671F")+'</h2><p class="admin-sx__body" id="admin-sx-body" data-i18n="sxBody">'+_("sxBody","\u8ACB\u91CD\u65B0\u767B\u5165\u3002\u5927\u87A2\u5E55\u8207\u89C0\u773E\u4E0D\u53D7\u5F71\u97FF\uFF0C\u91CD\u65B0\u8F38\u5165\u5BC6\u78BC\u5373\u53EF\u56DE\u5230\u525B\u624D\u7684\u9801\u9762\u3002")+'</p><form class="admin-sx__form" data-sx-form><label class="admin-sx__label" for="admin-sx-password" data-i18n="sxPasswordLabel">'+_("sxPasswordLabel","\u7BA1\u7406\u5BC6\u78BC")+'</label><input class="admin-sx__input" type="password" id="admin-sx-password" name="password" autocomplete="current-password" required /><label class="admin-login-remember" for="admin-sx-remember"><input type="checkbox" id="admin-sx-remember" name="remember" value="1" /><span data-i18n="adminLoginRemember">'+_("adminLoginRemember","\u5728\u9019\u53F0\u88DD\u7F6E\u4FDD\u6301\u767B\u5165 30 \u5929")+'</span></label><p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">'+_("adminLoginRememberNote","\u53EA\u5728\u81EA\u5DF1\u7684\u88DD\u7F6E\u52FE\u9078\uFF1B\u5171\u7528\u88DD\u7F6E\u8ACB\u4FDD\u6301\u672A\u52FE\u9078\u3002")+'</p><p class="admin-sx__error" data-sx-error role="alert" hidden></p><button type="submit" class="admin-sx__submit" data-i18n="sxSubmit">'+_("sxSubmit","\u91CD\u65B0\u767B\u5165")+"</button></form></div>",document.body.appendChild(M),document.addEventListener("keydown",$,!0);var D=M.querySelector("#admin-sx-password");setTimeout(function(){try{D.focus()}catch{}},30),M.querySelector("[data-sx-form]").addEventListener("submit",function(T){T.preventDefault(),A(M,D)})}}function A(M,D){var T=M.querySelector("[data-sx-error]"),y=M.querySelector(".admin-sx__submit");T.hidden=!0,y.disabled=!0;var g=new URLSearchParams;g.set("password",D.value),M.querySelector("#admin-sx-remember").checked&&g.set("remember","1");var R=window.__adminRawFetch||window.fetch;R.call(window,"/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"fetch",Accept:"application/json"},body:g.toString()}).then(function(E){return E.json().then(function(C){return{status:E.status,data:C}},function(){return{status:E.status,data:{}}})}).then(function(E){if(y.disabled=!1,E.status===200&&E.data&&E.data.ok){var C=document.querySelector('meta[name="csrf-token"]');C&&E.data.csrf_token&&(C.content=E.data.csrf_token),document.removeEventListener("keydown",$,!0),N(),document.dispatchEvent(new CustomEvent("admin:session-restored")),window.showToast&&window.showToast(_("sxToastBack","\u5DF2\u91CD\u65B0\u767B\u5165"),!0);return}E.status===429?T.textContent=_("sxLockedOut","\u5617\u8A66\u592A\u591A\u6B21\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u518D\u8A66\u3002"):T.textContent=_("sxWrongPassword","\u5BC6\u78BC\u4E0D\u6B63\u78BA\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),T.hidden=!1,D.select()}).catch(function(){y.disabled=!1,T.textContent=_("sxNetworkError","\u9023\u4E0D\u4E0A\u4F3A\u670D\u5668\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002"),T.hidden=!1})}window.AdminSessionExpired={open:L,close:N,isOpen:function(){return f}}})()});var It=ge(()=>{(function(){"use strict";let c="admin-reconnect-banner",N=0,$=0,L="ok",A=0,M=5e3,D=!1,T=0;function y(v){if(L!==v){if(L=v,v==="ok"||v==="dismissed"){R(),v==="ok"&&(N=0,$=0,M=5e3);return}g()}}function g(){let v=document.getElementById(c);v||(v=document.createElement("div"),v.id=c,v.className="admin-rcb",v.setAttribute("role","status"),v.setAttribute("aria-live","polite"),document.body.insertBefore(v,document.body.firstChild)),v.dataset.state=L;let l=L==="exhausted",i=l?"admin-rcb--crimson":"admin-rcb--amber";v.className=`admin-rcb ${i}`,v.innerHTML=l?C():E(),v.querySelector("[data-rcb-action='retry']")?.addEventListener("click",P),v.querySelector("[data-rcb-action='dismiss']")?.addEventListener("click",()=>y("dismissed")),document.body.classList.toggle("admin-rcb-active",!0),document.body.classList.toggle("admin-rcb-exhausted",l),T||(T=setInterval(x,250))}function R(){let v=document.getElementById(c);v&&v.remove(),document.body.classList.remove("admin-rcb-active","admin-rcb-exhausted"),T&&(clearInterval(T),T=0)}function E(){let v=Math.max(0,(A-Date.now())/1e3),l=M/1e3,i=Math.min(100,(l-v)/l*100);return`
      <span class="admin-rcb__dot"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbReconnectingTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbReconnectingBody",{n:$})}</span>
      <div class="admin-rcb__progress"><div class="admin-rcb__progress-fill" style="width:${i}%"></div></div>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function C(){return`
      <span class="admin-rcb__dot admin-rcb__dot--static"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbLostTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbLostBody")}</span>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function x(){if(L!=="reconnecting")return;let v=document.getElementById(c);if(!v)return;let l=Math.max(0,(A-Date.now())/1e3),i=M/1e3,s=Math.min(100,(i-l)/i*100),t=v.querySelector(".admin-rcb__progress-fill");t&&(t.style.width=s+"%")}function P(){$=0,N=0,M=5e3,y("reconnecting"),k()}async function k(){try{let v=await fetch("/admin/bootstrap",{credentials:"same-origin"});v.ok?b():v.status===401||v.status===403?y("ok"):d()}catch{d()}}function b(){y("ok")}function d(){if(N+=1,$+=1,$>=10){y("exhausted");return}N>=3&&(M=Math.min(3e4,5e3*Math.pow(1.5,Math.max(0,$-1))),A=Date.now()+M,y("reconnecting"),setTimeout(k,M))}function w(){if(!window.DANMU_CONFIG?.session?.logged_in||!document.body.classList.contains("admin-body"))return;let v=window.csrfFetch,l=window.fetch;window.__adminRawFetch=l,document.addEventListener("admin:session-restored",()=>{D=!1,b()});async function i(s){try{let t=await s;return t&&t.ok?L!=="ok"&&L!=="dismissed"&&b():t&&t.status===401&&!D?(D=!0,window.AdminSessionExpired?window.AdminSessionExpired.open():location.reload()):t&&t.status>=500&&d(),t}catch(t){throw d(),t}}typeof v=="function"&&(window.csrfFetch=function(){return i(v.apply(this,arguments))}),window.fetch=function(s,t){let o=typeof s=="string"?s:s&&s.url||"",u=l.call(this,s,t);return o.startsWith("/admin/")||o.indexOf("//")===-1&&o.startsWith("admin/")?i(u):u}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",w):w()})()});var _t=ge(()=>{(function(){"use strict";let c="admin-help-drawer-root",f={_default:{title:"Danmu Fire",tipKeys:["helpDrawerDefaultTip1","helpDrawerDefaultTip2","helpDrawerDefaultTip3"]},live:{titleKey:"helpDrawerLiveTitle",tipKeys:["helpDrawerLiveTip1","helpDrawerLiveTip2","helpDrawerLiveTip3"]},polls:{titleKey:"helpDrawerPollsTitle",tipKeys:["helpDrawerPollsTip1","helpDrawerPollsTip2","helpDrawerPollsTip3","helpDrawerPollsTip4"]},widgets:{titleKey:"adminNavWidgets",tipKeys:["helpDrawerWidgetsTip1","helpDrawerWidgetsTip2","helpDrawerWidgetsTip3"]},moderation:{titleKey:"helpDrawerModerationTitle",fieldTipKey:"helpDrawerModerationFieldTip",tipKeys:["helpDrawerModerationTip1","helpDrawerModerationTip2","helpDrawerModerationTip3"]},webhooks:{title:"Webhooks",tipKeys:["helpDrawerWebhooksTip1","helpDrawerWebhooksTip2","helpDrawerWebhooksTip3"]},"api-tokens":{title:"API Tokens",tipKeys:["helpDrawerApiTokensTip1","helpDrawerApiTokensTip2","helpDrawerApiTokensTip3"]},plugins:{titleKey:"helpDrawerPluginsTitle",tipKeys:["helpDrawerPluginsTip1","helpDrawerPluginsTip2","helpDrawerPluginsTip3"]},overlay:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},broadcast:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},viewer:{titleKey:"helpDrawerViewerTitle",tipKeys:["helpDrawerViewerTip1","helpDrawerViewerTip2","helpDrawerViewerTip3"]},modqueue:{titleKey:"helpDrawerModqueueTitle",tipKeys:["helpDrawerModqueueTip1","helpDrawerModqueueTip2","helpDrawerModqueueTip3","helpDrawerModqueueTip4"]},sessions:{titleKey:"helpDrawerSessionsTitle",tipKeys:["helpDrawerSessionsTip1","helpDrawerSessionsTip2","helpDrawerSessionsTip3"]},system:{titleKey:"helpDrawerSystemTitle",tipKeys:["helpDrawerSystemTip1","helpDrawerSystemTip2","helpDrawerSystemTip3","helpDrawerSystemTip4"]}},p=[{termKey:"helpDrawerGlossaryDesktopTerm",defKey:"helpDrawerGlossaryDesktopDef"},{termKey:"helpDrawerGlossarySessionTerm",defKey:"helpDrawerGlossarySessionDef"},{term:"Fire Token",defKey:"helpDrawerGlossaryFireTokenDef"},{termKey:"helpDrawerGlossaryFingerprintTerm",defKey:"helpDrawerGlossaryFingerprintDef"},{term:".dme",defKey:"helpDrawerGlossaryDmeDef"}],_=[{label:"GitHub Repo",url:"https://github.com/guan4tou2/danmu-desktop"},{labelKey:"helpDrawerResIssues",url:"https://github.com/guan4tou2/danmu-desktop/issues"},{labelKey:"helpDrawerResChangelog",url:"https://github.com/guan4tou2/danmu-desktop/blob/main/CHANGELOG.md"},{labelKey:"helpDrawerResPluginSdk",url:"https://github.com/guan4tou2/danmu-desktop/tree/main/server/plugins"}];function N(E){return E==null?"":String(E).replace(/[&<>"']/g,function(C){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[C]})}function $(){let E=(location.hash||"").replace("#/","").split("/")[0]||"";return f[E]?E:"_default"}function L(){return`
      <div id="${c}" class="admin-help" role="complementary" aria-labelledby="admin-help-title">
        <aside class="admin-help__drawer" data-help-body></aside>
      </div>`}function A(){let E=f[$()],C=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",x=E.titleKey?ServerI18n.t(E.titleKey):E.title,P=E.tipKeys.map(w=>`
      <div class="admin-help__tip">
        <span class="admin-help__tip-arrow">\u2192</span>
        <span>${N(typeof w=="string"?ServerI18n.t(w):w.literal)}</span>
      </div>`).join(""),k=E.fieldTipKey?`
      <div class="admin-help__fieldtip">
        <span class="admin-help__fieldtip-label">${ServerI18n.t("helpDrawerFieldTipLabel")}</span>
        <span>${N(ServerI18n.t(E.fieldTipKey))}</span>
      </div>`:"",b=p.map(w=>`
      <div class="admin-help__glossary-row">
        <div class="admin-help__glossary-term">${N(w.termKey?ServerI18n.t(w.termKey):w.term)}</div>
        <div class="admin-help__glossary-def">${N(ServerI18n.t(w.defKey))}</div>
      </div>`).join(""),d=_.map(w=>`
      <a class="admin-help__resource" href="${N(w.url)}" target="_blank" rel="noopener noreferrer">
        <span class="admin-help__resource-label">${N(w.labelKey?ServerI18n.t(w.labelKey):w.label)}</span>
        <span class="admin-help__resource-url">${N(w.url.replace(/^https?:\/\//,""))}</span>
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
            <span class="admin-help__route-title">${N(x)}</span>
            <span class="admin-help__route-tag">${ServerI18n.t("helpDrawerCurrentPageTag")}</span>
          </div>
          <div class="admin-help__tips">${P}</div>
          ${k}
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerShortcutsLabel")}</div>
          <button type="button" class="admin-help__shortcut" data-help-shortcuts>
            <div class="admin-help__keys"><kbd class="admin-help__kbd">?</kbd></div>
            <span class="admin-help__shortcut-desc">${N(ServerI18n.t("ksTitle"))}</span>
          </button>
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerGlossaryLabel")}</div>
          <div class="admin-help__glossary">${b}</div>
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerResourcesLabel")}</div>
          <div class="admin-help__resources">${d}</div>
        </section>

      </div>
      <footer class="admin-help__foot">
        Danmu Fire ${C?"v"+N(C):""} \xB7 ${ServerI18n.t("helpDrawerFooterHint")}
      </footer>`}function M(){let E=document.getElementById(c);E||(document.body.insertAdjacentHTML("beforeend",L()),E=document.getElementById(c),E.addEventListener("click",C=>{if(C.target.closest("[data-help-close]")){D();return}C.target.closest("[data-help-shortcuts]")&&(D(),window.AdminShortcuts&&window.AdminShortcuts.open())})),E.querySelector("[data-help-body]").innerHTML=A(),document.body.classList.add("is-help-open"),document.addEventListener("keydown",y)}function D(){let E=document.getElementById(c);E&&E.remove(),document.body.classList.remove("is-help-open"),document.removeEventListener("keydown",y)}function T(){document.getElementById(c)?D():M()}function y(E){E.key==="Escape"&&(E.preventDefault(),D())}function g(E){let C=E.target;C&&(C.tagName==="INPUT"||C.tagName==="TEXTAREA"||C.isContentEditable)||E.key==="F1"&&(E.preventDefault(),T())}function R(){window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&document.addEventListener("keydown",g)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",R):R(),window.AdminHelp={open:M,close:D,toggle:T}})()});var Tt=ge(()=>{(function(){"use strict";var c="admin-shortcuts-root",f=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||"");function p(d,w){try{var v=window.ServerI18n&&ServerI18n.t(d);return v&&v!==d?v:w}catch{return w}}function _(d,w){window.showToast&&window.showToast(d,w!==!1)}function N(d,w){return(window.csrfFetch||window.fetch)(d,w||{})}function $(){window.AdminCommandPalette&&window.AdminCommandPalette.toggle()}function L(){window.AdminOverlayControl&&window.AdminOverlayControl.toggleDisplay()}function A(){window.AdminOverlayControl&&window.AdminOverlayControl.clearScreen()}async function M(){var d="idle";try{var w=await fetch("/admin/poll/status",{credentials:"same-origin"});w.ok&&(d=(await w.json()).state||"idle")}catch{}if(d==="idle"){location.hash="#/polls",_(p("ksToastNoPoll","\u9084\u6C92\u6709\u6295\u7968\uFF0C\u5148\u5EFA\u7ACB\u4E00\u500B"),!1);return}var v=d==="active";try{var l=await N(v?"/admin/poll/end":"/admin/poll/start",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);_(p(v?"ksToastPollEnded":"ksToastPollStarted",v?"\u5DF2\u7D50\u675F":"\u5DF2\u958B\u59CB"))}catch{_(p("ksToastPollFailed","\u6295\u7968\u64CD\u4F5C\u5931\u6557"),!1)}}function D(d){return f?d.metaKey:d.ctrlKey}var T=f?"\u2318":"Ctrl",y=[{group:"global",keys:[T,"K"],labelKey:"ksOpenPalette",fallback:"\u958B\u555F\u547D\u4EE4\u9762\u677F",match:function(d){return D(d)&&(d.key==="k"||d.key==="K")},run:$},{group:"global",keys:["?"],labelKey:"ksThisSheet",fallback:"\u9019\u4EFD\u5FEB\u901F\u9375",match:function(d){return d.key==="?"&&!D(d)&&!d.altKey||d.key==="/"&&D(d)},run:function(){P()}},{group:"global",keys:[T,"\u21E7","D"],labelKey:"ksToggleDisplay",fallback:"\u66AB\u505C\u986F\u793A\uFF0F\u7E7C\u7E8C\u986F\u793A",match:function(d){return D(d)&&d.shiftKey&&(d.key==="d"||d.key==="D")},run:L},{group:"global",keys:[T,"\u21E7","\u232B"],labelKey:"ksClearScreen",fallback:"\u6E05\u7A7A\u756B\u9762",match:function(d){return D(d)&&d.shiftKey&&d.key==="Backspace"},run:A},{group:"feed",keys:["J","/","K"],labelKey:"ksFeedMove",fallback:"\u4E0A\uFF0F\u4E0B\u4E00\u5247",match:function(d){return!D(d)&&"jkJK".indexOf(d.key)>=0},run:function(d){window.AdminLiveFeed.moveFocus(d.key==="j"||d.key==="J"?1:-1)}},{group:"feed",keys:["B","/","\u21E7B"],labelKey:"ksFeedBlock",fallback:"\u5C01\u9396\u9019\u5247\u7684\u5B57\uFF0F\u4EBA",match:function(d){return!D(d)&&(d.key==="b"||d.key==="B")},run:function(d){window.AdminLiveFeed.blockFocused(d.shiftKey?"fingerprint":"keyword")}},{group:"feed",keys:["Space"],labelKey:"ksFeedPause",fallback:"\u66AB\u505C\uFF0F\u7E7C\u7E8C\u6372\u52D5",match:function(d){return!D(d)&&d.key===" "},run:function(){window.AdminLiveFeed.togglePause()}},{group:"feed",keys:["P"],labelKey:"ksFeedPoll",fallback:"\u958B\u59CB\uFF0F\u7D50\u675F\u6295\u7968",match:function(d){return!D(d)&&(d.key==="p"||d.key==="P")},run:M}];function g(d){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(d):d==null?"":String(d).replace(/[&<>"']/g,function(w){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[w]})}function R(d){return y.filter(function(w){return w.group===d}).map(function(w){var v=w.keys.map(function(l){return l==="/"?'<span class="admin-ks__sep">/</span>':'<kbd class="admin-ks__key">'+g(l)+"</kbd>"}).join("");return'<div class="admin-ks__row"><span class="admin-ks__desc">'+g(p(w.labelKey,w.fallback))+'</span><span class="admin-ks__keys">'+v+"</span></div>"}).join("")}function E(){var d=document.getElementById(c);d&&d.remove(),document.removeEventListener("keydown",C,!0)}function C(d){(d.key==="Escape"||d.key==="?")&&(d.preventDefault(),E())}function x(){if(!document.getElementById(c)){var d=document.createElement("div");d.id=c,d.className="admin-ks",d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.setAttribute("aria-labelledby","admin-ks-title"),d.innerHTML='<div class="admin-ks__backdrop" data-ks-close></div><div class="admin-ks__panel"><h2 class="admin-ks__title" id="admin-ks-title">'+g(p("ksTitle","\u9375\u76E4\u5FEB\u901F\u9375"))+'</h2><div class="admin-ks__group-label">'+g(p("ksGroupGlobal","\u5168\u57DF"))+'</div><div class="admin-ks__group">'+R("global")+'</div><div class="admin-ks__group-label">'+g(p("ksGroupFeed","\u63A7\u5236\u53F0\u8A0A\u606F\u6D41"))+'</div><div class="admin-ks__group">'+R("feed")+'</div><p class="admin-ks__note">'+g(p("ksNote","Windows \u4EE5 Ctrl \u53D6\u4EE3 \u2318\u3002"))+'</p><button type="button" class="admin-ks__close" data-ks-close>'+g(p("closeBtn","\u95DC\u9589"))+"</button></div>",document.body.appendChild(d),d.addEventListener("click",function(v){v.target.closest("[data-ks-close]")&&E()}),document.addEventListener("keydown",C,!0);var w=d.querySelector(".admin-ks__close");w&&setTimeout(function(){try{w.focus()}catch{}},30)}}function P(){document.getElementById(c)?E():x()}function k(d){if(!d)return!1;if(d.isContentEditable)return!0;var w=(d.tagName||"").toLowerCase();return w==="input"||w==="textarea"||w==="select"}function b(){return!(!(window.AdminLiveFeed&&window.AdminLiveFeed.isVisible&&window.AdminLiveFeed.isVisible())||document.body.dataset.messageDrawerOpen==="1"||document.getElementById("admin-hud-modal-root"))}document.addEventListener("keydown",function(d){if(document.body.classList.contains("admin-body")&&window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&!document.getElementById("admin-session-expired-root"))for(var w=k(document.activeElement),v=0;v<y.length;v++){var l=y[v];if(l.group==="feed"){if(w||!b())continue}else if(w&&!D(d))continue;if(l.match(d)){d.preventDefault(),l.run(d);return}}}),window.AdminShortcuts={open:x,close:E,toggle:P,list:function(){return y.slice()}}})()});var Et=ge(()=>{(function(){"use strict";let c="theme-mode",f="admin-theme-mode",p="admin-theme-toggle";(function(){try{if(localStorage.getItem(c)!=null)return;let g=localStorage.getItem(f);(g==="light"||g==="dark"||g==="auto")&&(localStorage.setItem(c,g),localStorage.removeItem(f))}catch{}})();function N(){try{let y=localStorage.getItem(c);if(y==="light"||y==="dark"||y==="auto")return y}catch{}return"auto"}function $(y){try{localStorage.setItem(c,y)}catch{}}function L(y){let g=document.documentElement;y==="auto"?g.removeAttribute("data-theme"):g.setAttribute("data-theme",y),M(y)}function A(y){return y==="light"||y==="dark"?y:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function M(y){let g=document.getElementById(p);if(!g)return;let R=A(y);g.dataset.mode=y,g.dataset.effective=R,g.textContent=y==="auto"?"\u25D0":R==="light"?"\u2600":"\u263E",g.title=y==="auto"?ServerI18n.t("themeModeFollowSystem",{mode:R==="light"?ServerI18n.t("themeModeLightShort"):ServerI18n.t("themeModeDarkShort")}):y==="light"?ServerI18n.t("themeModeLight"):ServerI18n.t("themeModeDark")}function D(){let y=N(),g=y==="auto"?"light":y==="light"?"dark":"auto";$(g),L(g)}function T(){if(!document.body.classList.contains("admin-body")||!window.DANMU_CONFIG?.session?.logged_in)return;let y=document.querySelector(".admin-dash-broadcast")||document.querySelector("#logoutButton")||null,g=document.getElementById(p);if(g){y&&g.classList.contains("admin-theme-toggle--floating")&&y.parentNode&&!y.parentNode.contains(g)&&(g.classList.remove("admin-theme-toggle--floating"),y.parentNode.insertBefore(g,y));return}let R=document.createElement("button");R.id=p,R.type="button",R.className="admin-theme-toggle",R.addEventListener("click",D),y&&y.parentNode?y.parentNode.insertBefore(R,y):(R.classList.add("admin-theme-toggle--floating"),document.body.appendChild(R)),M(N())}if(L(N()),window.matchMedia)try{window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{N()==="auto"&&M("auto")})}catch{}window.addEventListener("storage",y=>{y.key===c&&L(N())}),window.AdminThemeSwitcher={getMode:N,setMode:function(y){y!=="auto"&&y!=="light"&&y!=="dark"||($(y),L(y),M(y),document.dispatchEvent(new CustomEvent("admin:theme-mode",{detail:{mode:y}})))}},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{T(),new MutationObserver(T).observe(document.body,{childList:!0,subtree:!0})}):(T(),new MutationObserver(T).observe(document.body,{childList:!0,subtree:!0}))})()});var $t=ge(()=>{(function(){"use strict";var c={csrfToken:null,settings:{},session:{logged_in:!1},fontCache:[],wsConnected:!1},f=[];window.DanmuStore={get:function(p){return c[p]},set:function(p,_){c[p]=_,f.forEach(function(N){N(p,_)}),window.DanmuEvents&&window.DanmuEvents.emit("store:"+p,_)},subscribe:function(p){f.push(p)},getAll:function(){return Object.assign({},c)}}})()});var xt=ge(()=>{(function(){"use strict";let c=window.DANMU_CONFIG||{},f=Number(c.loginLimit)>0?Number(c.loginLimit):5,p=Number(c.loginWindow)>0?Number(c.loginWindow):300,_=0;function N(){return window.__adminCtx||{}}function $(){let M=N();return typeof M.getSettings=="function"?M.getSettings()||{}:{}}function L(){let M=N().appContainer||document.getElementById("app-container");if(!M)return;let D=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"";M.innerHTML=`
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
    `;let T=M.querySelector("[data-login-reveal]");T&&T.addEventListener("click",()=>{let E=document.getElementById("password");if(!E)return;let C=E.type==="text";E.type=C?"password":"text",T.textContent=ServerI18n.t(C?"adminLoginReveal":"adminLoginHide");try{E.focus()}catch{}});let y=document.getElementById("loginForm"),g=document.getElementById("password"),R=document.getElementById("loginAttemptsHint");if(y){try{let E=parseInt(sessionStorage.getItem("admin_login_attempts")||"0",10);if(Number.isFinite(E)&&E>0){_=E;let C=Math.max(0,f-_);if(R&&_>0&&C>0){R.hidden=!1;let x=document.getElementById("password");x&&x.classList.add("is-error"),R.textContent=ServerI18n.t("loginAttemptsRemaining",{n:C,min:Math.max(1,Math.ceil(p/60))})}}}catch{}y.addEventListener("submit",async E=>{if(E.preventDefault(),!g)return;let C=new URLSearchParams;C.set("password",g.value),document.getElementById("admin-login-remember")?.checked&&C.set("remember","1");try{let x=await fetch("/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:C.toString(),redirect:"manual"});if(x.status===429){let P=x.headers.get("Retry-After"),k=parseInt(P,10),b=Number.isFinite(k)&&k>0?k:p;A(b);return}_+=1;try{sessionStorage.setItem("admin_login_attempts",String(_))}catch{}window.location.reload()}catch(x){console.error("Login submit failed:",x),R&&(R.hidden=!1,R.textContent=ServerI18n.t("networkError"))}})}}function A(M){let D=document.getElementById("adminLoginCard");if(!D)return;D.classList.add("admin-lockout-card"),D.innerHTML=`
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
    `;let T=document.getElementById("lockoutCountdown"),y=M,g=E=>{let C=Math.floor(E/60),x=E%60;return`${String(C).padStart(2,"0")}:${String(x).padStart(2,"0")}`};T&&(T.textContent=g(y));let R=setInterval(()=>{y-=1,T&&(T.textContent=g(Math.max(0,y))),y<=0&&(clearInterval(R),_=0,L(),ServerI18n.updateUI())},1e3)}window.AdminLogin={render:L,renderLockout:A}})()});var Lt=ge(()=>{(function(){"use strict";function c(){return window.__danmuAdminBootstrap||{prime:()=>Promise.resolve(null),get:()=>null}}function f(F){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(F):String(F??"").replace(/[&<>"']/g,K=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[K])}async function p(){let F=document.querySelector('[data-kpi="peak"]');if(!(!F||F.dataset.loaded)){F.dataset.loaded="1";try{let K=c();await K.prime();let z=K.get("history_stats"),[se,G]=await Promise.all([z?null:fetch("/admin/history?hours=24&limit=200",{credentials:"same-origin"}),fetch("/admin/stats/hourly?hours=24",{credentials:"same-origin"})]);if(!G.ok){delete F.dataset.loaded;return}let q=z||(se&&se.ok?await se.json():null);if(!q){delete F.dataset.loaded;return}let S=((await G.json()).distribution||[]).reduce((W,Z)=>Z.count>(W?.count||-1)?Z:W,null),U=S?S.count:0;F.querySelector("[data-kpi-value]").textContent=U.toLocaleString();let H=document.querySelector('[data-kpi="unique-fp"]');if(H){let W=new Set;(q.records||[]).forEach(Z=>{let ee=Z.fingerprint||Z.fp||Z.user_fingerprint;ee&&W.add(ee)}),H.querySelector("[data-kpi-value]").textContent=W.size.toLocaleString()}}catch{delete F.dataset.loaded}}}let _=null,N=null,$=0;function L(){return++$}function A(F){return F===$}function M(){let F=_?E(_):"\u2014";for(let K of document.querySelectorAll('[data-kpi="session"] [data-kpi-value], [data-sess-timer]'))K.textContent!==F&&(K.textContent=F)}function D(F){let K=!!(F&&F.status==="live"&&F.started_at),z=document.querySelector('[data-kpi="messages"] [data-kpi-value]');if(z){let se=K&&typeof F.message_count=="number"?F.message_count.toLocaleString():"\u2014";z.textContent!==se&&(z.textContent=se)}_=K?F.started_at:null,M(),K&&!document.hidden&&!N?N=setInterval(M,1e3):!K&&N&&(clearInterval(N),N=null)}function T(F,K){let z=document.querySelector(F);if(z){if(typeof K!="number"||K<=0){z.hidden=!0;return}z.hidden=!1,z.textContent=K>999?"999+":String(K)}}async function y(){try{let F=c();await F.prime();let K=F.get("blacklist"),z=F.get("history_stats"),se=F.get("effects");T("[data-count-blacklist]",Array.isArray(K)?K.length:0),T("[data-count-messages]",z?.stats?.last_24h||0),T("[data-count-effects]",Array.isArray(se?.effects)?se.effects.length:0)}catch{}}let g=null,R=null;function E(F){let K=Math.max(0,Math.floor(Date.now()/1e3-F)),z=Math.floor(K/3600),se=Math.floor(K%3600/60),G=K%60;return z>0?`${z}:${String(se).padStart(2,"0")}:${String(G).padStart(2,"0")}`:`${String(se).padStart(2,"0")}:${String(G).padStart(2,"0")}`}function C(F){let K=document.getElementById("admin-session-banner"),z=document.getElementById("sec-live-feed");if(z&&z.classList.toggle("is-idle-collapsed",!(F&&F.status==="live")),K&&K.classList.toggle("is-hero",!(F&&F.status==="live")),!K)return;let se=F&&F.status==="live",G=g;g=F,!(!se&&K.querySelector("[data-sess-name]"))&&(se&&G?.status==="live"&&G.id===F.id&&G.started_at===F.started_at&&G.name===F.name&&G.viewer_end_behavior===F.viewer_end_behavior&&K.querySelector("[data-sess-timer]")||(se?(K.hidden=!1,K.innerHTML=`
        <div class="admin-session-banner-live">
          <div class="admin-ui-dot is-success admin-session-live-dot"></div>
          <div class="admin-session-live-info">
            <span class="admin-session-live-name">${f(F.name||ServerI18n.t("dashSessFallbackName"))}</span>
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
        </div>`):(K.hidden=!1,K.innerHTML=`
        <div class="admin-session-banner-idle">
          <span class="admin-session-banner-idle-label">${ServerI18n.t("dashSessIdleLabel")}</span>
          <div class="admin-session-open-row">
            <input type="text" class="admin-ui-input admin-ui-grow admin-session-name-input" aria-label="${ServerI18n.t("dashSessNamePlaceholder")}" placeholder="${ServerI18n.t("dashSessNamePlaceholder")}" maxlength="120" data-sess-name />
            <button type="button" class="admin-ui-action is-primary admin-ui-nowrap admin-session-open-btn" data-sess-action="open">${ServerI18n.t("dashSessOpenBtn")}</button>
          </div>
          <div class="admin-session-banner-idle-hint">${ServerI18n.t("dashSessIdleHint")}</div>
        </div>`),K.dataset.bound||(K.dataset.bound="1",K.addEventListener("click",x),K.addEventListener("keydown",q=>{q.key!=="Enter"||q.isComposing||q.keyCode===229||!q.target.matches("[data-sess-name]")||(q.preventDefault(),K.querySelector('[data-sess-action="open"]')?.click())}))))}async function x(F){let K=F.target.closest("[data-sess-action]");if(!K)return;let z=K.dataset.sessAction;if(z==="open"){let se=document.querySelector("[data-sess-name]"),G=(se?se.value:"").trim();if(!G){se&&se.focus(),window.showToast&&window.showToast(ServerI18n.t("dashToastNeedName"),!1);return}K.disabled=!0;try{let q=await window.csrfFetch("/admin/session/open",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:G})}),h=await q.json();if(!q.ok){window.showToast&&window.showToast(h.error||ServerI18n.t("dashToastOpenFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessOpened",{name:G}),!0),L(),C(h.session),t(),D(Object.assign({message_count:0},h.session))}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastOpenSessFailed"),!1)}finally{K.disabled=!1}}else if(z==="close"){let se=g?.id,G=K.closest("[data-current-behavior]")?.dataset.currentBehavior||"continue",q=(U,H)=>`<option value="${U}"${U===G?" selected":""}>${H}</option>`,h=window.HudConfirm?.open({icon:"\u25A0",title:ServerI18n.t("dashCloseTitle"),subtitle:ServerI18n.t("cfmSubCloseSession"),severity:"danger",body:`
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
          </label>`,confirmLabel:ServerI18n.t("dashCloseTitle")}),S=document.getElementById("sessCloseBehavior");if(!await h)return;K.disabled=!0;try{let U=await window.csrfFetch("/admin/session/close",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_id:se,viewer_end_behavior:S?.value})}),H=await U.json();if(!U.ok){window.showToast&&window.showToast(H.error||ServerI18n.t("dashToastCloseFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessClosed"),!0),L(),C({status:"idle",viewer_end_behavior:H.archived&&H.archived.viewer_end_behavior||"continue"}),D(null),t()}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastCloseSessFailed"),!1)}finally{K.disabled=!1}}}async function P(){try{let F=L(),K=await fetch("/admin/session/current",{credentials:"same-origin"});if(!K.ok)return;let z=await K.json();if(!A(F))return;C(z),D(z)}catch{}}function k(){R||(P(),R=setInterval(P,1e4))}function b(){L(),clearInterval(R),clearInterval(N),R=N=null}let d=null,w=null,v=0;function l(){let F=document.querySelector("[data-overlay-pill]"),K=w;if(!F||!K)return;let z=K.live&&K.count>0;F.classList.toggle("is-on",!!z),F.classList.toggle("is-off",!z);let se=F.querySelector("[data-overlay-pill-state]");if(se){let G=K.live==null?"uiDisplayUnavailable":K.live?K.count===0?"uiDisplayDisconnected":"statusOn":"statePaused",q=ServerI18n.t(G);se.dataset.i18n=G,se.textContent!==q&&(se.textContent=q)}}async function i(){document.querySelector("[data-overlay-pill]")&&await n(!1)}function s(){l();let F=document.querySelector("[data-cockpit-overlay]"),K=window.AdminOverlayControl,z=w;if(!F||!K||!z)return;F.classList.toggle("is-on",z.live&&z.count>0);let se=(S,U)=>{S.textContent!==U&&(S.textContent=U)},G=F.querySelector("[data-cockpit-status]");G&&se(G,K.statusText(z.live,z.count));let q=F.querySelector("[data-cockpit-lost]");q&&(q.hidden=!z.lost,z.lost&&se(q.querySelector("[data-cockpit-lost-text]"),ServerI18n.t("stageLost",{n:z.lost})));let h=F.querySelector('[data-cockpit-action="toggle"]');h&&(h.disabled=z.live==null,h.dataset.i18n=h.disabled?"uiDisplayRetrying":K.toggleKey(z.live),se(h,ServerI18n.t(h.dataset.i18n)),h.dataset.next=h.disabled?"":z.live?"standby":"live")}async function t(){let F=document.querySelector("[data-cockpit-overlay]");!F||F.offsetParent===null||await n()}let o=0,u=35e3;function r(){Date.now()-o<u||t()}let e=0;async function n(F=!0){let K=v,z=++e,se=null,G;try{let h=await fetch("/overlay_status",{credentials:"same-origin"});if(h.ok){let S=await h.json();Number.isInteger(S.overlay_count)&&S.overlay_count>=0&&(se=S.overlay_count),G=S.mode}}catch{}if(F&&G!=="live"&&G!=="standby")try{let h=await fetch("/admin/broadcast/status",{credentials:"same-origin"});h.ok&&(G=(await h.json()).mode)}catch{}if(K!==v||z!==e)return;let q=G==="live"||G==="standby";w={live:q?G==="live":w?.live??null,count:q?se:se??w?.count??null,lost:w?.lost??0},s()}document.addEventListener("admin-overlay-state",F=>{o=Date.now();let K=F&&F.detail||{};K.session&&K.session.id!==g?.id&&(L(),C(K.session),P()),v+=1,w={live:K.live??null,count:K.count===void 0?w?.count??null:K.count,lost:K.lost===void 0||K.lost===null?w?.lost??0:K.lost},s()});let a=null;function m(F){if(F!==a&&(a=F,b(),clearInterval(d),d=null,!!F)){if(F!=="live"){F!=="overlay"&&i();return}B(),p(),document.getElementById("admin-session-banner")&&k(),t(),d=setInterval(r,5e3)}}document.addEventListener("admin-panel-rendered",()=>m(null)),document.addEventListener("admin-route-applied",F=>{m(document.hidden?null:F.detail.route),F.detail.route==="live"&&s()}),document.addEventListener("visibilitychange",()=>{let F=document.querySelector(".admin-dash-grid")?.dataset.activeRoute;m(document.hidden?null:F)});function B(){let F=document.querySelector("[data-cockpit-overlay]");if(!F||F.dataset.bound)return;F.dataset.bound="1",F.addEventListener("click",async se=>{let G=se.target.closest("[data-cockpit-action]");if(!G)return;let q=G.dataset.cockpitAction;if(q==="clear"){window.AdminOverlayControl?.clearScreen();return}q==="toggle"&&(await window.AdminOverlayControl?.setDisplay(G.dataset.next==="live"),t())});let K=F.parentElement&&F.parentElement.querySelector('[data-cockpit-action="idle-qr"]');K&&K.addEventListener("click",I);let z=F.parentElement&&F.parentElement.querySelector('[data-cockpit-action="poll"]');z&&z.addEventListener("click",()=>{location.hash="#/polls"})}async function I(){let F;try{let G=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!G.ok)throw new Error("HTTP "+G.status);F=await G.json()}catch{window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1);return}let K=document.createElement("div"),z=document.createElement("div");if(z.className="admin-soh-qr",z.innerHTML=F.svg,K.appendChild(z),F.source==="unavailable"){let G=document.createElement("p");G.className="admin-soh-urlwarn",G.textContent=F.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:F.blocked_host}):ServerI18n.t("joinUrlLocalOnly"),K.appendChild(G)}await window.HudConfirm?.open({icon:"\u25A6",titleText:F.url,body:K,severity:"info",confirmLabel:ServerI18n.t("copyBtn"),cancelLabel:ServerI18n.t("close"),width:360})&&window.AdminUtils.copyText(F.url)}window.AdminDashboard={refreshSidebarBadges:y,refreshSessionBanner:P,startSessionPolling:k,stopSessionPolling:b,refreshCockpitOverlay:t,renderCockpitOverlay:s}})()});var At=ge(()=>{(function(){"use strict";let c="sec-viewer-config-defaults",f="sec-overlay-layout",p="sec-viewer-config-limits",_=["sec-themes",c,"sec-viewer-theme",p],N=["sec-color","sec-opacity","sec-fontsize","sec-speed","sec-fontfamily","sec-layout"],$=window.AdminUtils&&window.AdminUtils.escapeHtml||function(j){return String(j).replace(/[&<>"']/g,function(J){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[J]})},L=window.DANMU_CONFIG?.settingRanges||{},A=Object.fromEntries(Object.entries({Opacity:{min:20,max:100,step:1,unit:"%"},FontSize:{min:16,max:64,step:2,unit:"px"},Speed:{min:.5,max:3,step:.1,unit:"\xD7"}}).map(([j,J])=>{let Y=L[j]||{};return[j,{...J,min:Number.isFinite(Number(Y.min))?Number(Y.min):J.min,max:Number.isFinite(Number(Y.max))?Number(Y.max):J.max}]})),M=[16,20,32,44,64],D=window.DANMU_CONFIG?.defaultColorPalette||[],T=[{value:"scroll",labelKey:"layoutPresetScroll",icon:"\u2192"},{value:"top_fixed",labelKey:"layoutPresetTop",icon:"\u2580"},{value:"bottom_fixed",labelKey:"layoutPresetBottom",icon:"\u2584"},{value:"float",labelKey:"layoutPresetCenter",icon:"\u25A0"},{value:"rise",labelKey:"layoutPresetSide",icon:"\u258C"}],y={stroke:[{value:"none",labelKey:"themeStrokeNone"},{value:"thin",labelKey:"themeStrokeThin"},{value:"thick",labelKey:"themeStrokeThick"}],shadow:[{value:"none",labelKey:"themeShadowNone"},{value:"soft",labelKey:"themeShadowSoft"},{value:"strong",labelKey:"themeShadowStrong"}]};function g(j,J){if(window.ServerI18n&&typeof window.ServerI18n.t=="function"){let Y=window.ServerI18n.t(j,J);if(Y&&Y!==j)return Y}return j}let R={};function E(j){if(R[j]!=null)return R[j];let J=A[j];return J?J.step:1}function C(j,J){R[j]=Number(J)||E(j)}let x={options:null,fonts:[],allowlistEdit:{},paletteBusy:!1,paletteDraft:"#38BDF8",paletteInvalid:!1,palettePreview:null,paletteNotice:null},P=[{value:"png",label:"PNG"},{value:"jpg",label:"JPG"},{value:"gif",label:"GIF"},{value:"webp",label:"WebP"}],k=["Color","FontFamily","Layout"];function b(j){return k.indexOf(j)!==-1}function d(j){let J=x.options&&x.options[j],Y=J&&J[1];return Array.isArray(Y)?Y.slice():[]}function w(j){return j==="Color"?D.map(J=>J.replace(/^#/,"").toUpperCase()):j==="Layout"?T.map(J=>J.value):j==="FontFamily"?(x.fonts&&x.fonts.length?x.fonts:["NotoSansTC","Inter"]).map(Y=>typeof Y=="string"?Y:Y.name||Y.family||"").filter(Boolean):[]}function v(j,J){return j==="Color"?String(J||"").replace(/^#/,"").toUpperCase():String(J||"")}function l(){return`
      <div id="${c}" class="admin-dsp2-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-dsp2-grid">
          <div class="admin-dsp2-list" id="dsp2-list">
            <div class="admin-dsp2-list-head" aria-hidden="true">
              <span>${$(g("displayColParam"))}</span>
              <span>${$(g("displayColValue"))}</span>
              <span class="admin-dsp2-list-head-right">${$(g("displayColAudience"))}</span>
            </div>
            <div id="dsp2-rows">
              ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):$(g("loading"))}
            </div>
          </div>

          <div class="admin-dsp2-rail">
            <div class="admin-dsp2-card admin-dsp2-preview" id="dsp2-preview">
              <div class="admin-dsp2-preview-head">
                <span class="admin-ui-monolabel">${$(g("mlLivePreview"))}</span>
              </div>
              <div class="admin-dsp2-preview-stage" data-preview-stage>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-1" data-preview-pill="1">
                  <span class="admin-dsp2-preview-tag">@guest1</span>
                  <span data-preview-text>${$(g("displayPreviewSample1"))}</span>
                </div>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-2" data-preview-pill="2">
                  <span class="admin-dsp2-preview-tag">@guest2</span>
                  <span>${$(g("displayPreviewSample2"))}</span>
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
                \u21BA ${$(g("displayDeployRevert"))}
              </button>
              <button type="button" class="admin-dsp2-btn admin-dsp2-btn-ghost" id="dsp2-export">
                \u2197 ${$(g("displayExportJson"))}
              </button>
            </div>
          </div>
        </div>

        <!-- \u89C0\u773E\u5916\u90E8\u5716\u7247\uFF085.8.0\uFF09\u3002\u9810\u8A2D\u95DC\u9589\uFF1B\u5224\u65B7\u5728\u4F3A\u670D\u5668\uFF08/fire\uFF09\uFF0C\u9019\u88E1\u53EA\u8B80\u5BEB
             /admin/viewer-images\u3002\u95DC\u9589\u6642\u7DB2\u7AD9\u8207\u683C\u5F0F\u5169\u5217\u6536\u8D77\u4F86\u3002 -->
        <div id="viewer-images-group">
          <div class="admin-ui-group-label">${$(g("viGroupLabel"))}</div>
          <div class="admin-ui-group">
            <label class="admin-ui-group-row" for="viewer-images-enabled">
              <span class="lbl">${$(g("viAllowExternal"))}</span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" id="viewer-images-enabled" data-vi-toggle />
              </span>
            </label>
            <div class="admin-ui-group-row is-tall admin-vi-row" data-vi-row style="display:none">
              <label class="lbl" for="viewer-images-hosts">${$(g("viHosts"))}</label>
              <span class="val admin-vi-hosts">
                <textarea id="viewer-images-hosts" class="admin-ui-input" rows="3" spellcheck="false"
                  autocapitalize="off" autocomplete="off"
                  placeholder="${$(g("viHostsPlaceholder"))}"></textarea>
              </span>
            </div>
            <div class="admin-ui-group-row admin-vi-row" data-vi-row style="display:none" role="group"
                 aria-labelledby="viewer-images-ext-label">
              <span class="lbl" id="viewer-images-ext-label">${$(g("viExtensions"))}</span>
              <span class="val admin-vi-exts" id="viewer-images-extensions">
                ${P.map(j=>`
                <label class="admin-vi-ext">
                  <input type="checkbox" class="admin-ui-checkbox" data-vi-ext="${j.value}" />
                  <span>${j.label}</span>
                </label>`).join("")}
              </span>
            </div>
          </div>
        </div>
      </div>`}function i(){return`
      <details id="${f}" class="admin-dsp2-fold lg:col-span-2" data-dsp-fold data-tpl="C">
        <summary class="admin-ui-page-title">${$(g("overlayLayoutFoldTitle"))}</summary>
        <div class="admin-dsp2-page hud-page-stack">
          <div class="admin-ui-group-label">${$(g("dlGroupLayout"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${$(g("dlMaxTracks"))}
                <span class="sub">${$(g("dlMaxTracksHint"))}</span>
              </span>
              <span class="val admin-ui-stepper" data-dl-stepper="max_tracks">
                <button type="button" data-dl-step="-1">\u2212</button>
                <span class="stepper-val" data-dl-value="max_tracks">\u2014</span>
                <button type="button" data-dl-step="1">+</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${$(g("dlAvoidOverlap"))}
                <span class="sub">${$(g("dlAvoidOverlapHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="avoid_overlap" />
              </span>
            </div>
          </div>

          <div class="admin-ui-group-label">${$(g("dlGroupArea"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${$(g("dlAreaTop"))}</span>
              <span class="val">
                <input type="range" min="0" max="90" step="5" data-dl-range="area_top" />
                <span class="stepper-val" data-dl-value="area_top">\u2014</span>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${$(g("dlAreaHeight"))}</span>
              <span class="val">
                <input type="range" min="10" max="100" step="5" data-dl-range="area_height" />
                <span class="stepper-val" data-dl-value="area_height">\u2014</span>
              </span>
            </div>
          </div>

          <!-- \u6295\u5F71\u5B89\u5168\u5340\u8207\u6DFA\u5E95\u63CF\u908A\uFF08\u8A2D\u8A08\u7A3F 16 \xB7 OS1\uFF0FOS2\uFF09\u3002 -->
          <div class="admin-ui-group-label">${$(g("dlGroupStage"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${$(g("dlSafeArea"))}
                <span class="sub">${$(g("dlSafeAreaHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="safe_area">
                <button type="button" data-dl-opt="0">0%</button>
                <button type="button" data-dl-opt="5">5%</button>
                <button type="button" data-dl-opt="8">8%</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${$(g("dlStrokeMode"))}
                <span class="sub">${$(g("dlStrokeModeHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="stroke_mode">
                <button type="button" data-dl-opt="auto">${$(g("dlStrokeAuto"))}</button>
                <button type="button" data-dl-opt="always">${$(g("dlStrokeAlways"))}</button>
                <button type="button" data-dl-opt="never">${$(g("dlStrokeNever"))}</button>
              </span>
            </div>
            <!-- 2026-09-08\uFF1A\u6253\u5B57\u6295\u7968\u6703\u8B93\u5927\u87A2\u5E55\u51FA\u73FE\u4E00\u6574\u7247 A / B / C / D\u3002\u4E0D\u85CF\u8D77\u4F86\uFF0C
                 \u800C\u662F\u8ABF\u6697\u3002\u4E00\u6B21\u6309\u4E0B\u5373\u6295\u7968\uFF08POST /poll/vote\uFF09\u4E0D\u7522\u751F\u5F48\u5E55\uFF0C\u4E0D\u53D7\u5F71\u97FF\u3002 -->
            <div class="admin-ui-group-row">
              <span class="lbl">${$(g("dlDimPollVotes"))}
                <span class="sub">${$(g("dlDimPollVotesHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="dim_poll_votes" />
              </span>
            </div>
            <div class="admin-ui-group-row is-tall" data-dl-row="poll_vote_opacity">
              <span class="lbl">${$(g("dlPollVoteOpacity"))}
                <span class="sub">${$(g("dlPollVoteOpacityHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="poll_vote_opacity">
                <button type="button" data-dl-opt="15">15%</button>
                <button type="button" data-dl-opt="25">25%</button>
                <button type="button" data-dl-opt="40">40%</button>
              </span>
            </div>
          </div>
        </div>
      </details>`}let s=[{key:"Opacity",labelKey:"displayLabelOpacity",kind:"slider",fmt:j=>`${Math.round(j)}%`},{key:"FontSize",labelKey:"displayLabelFontSize",kind:"size",fmt:j=>`${j}px`},{key:"Speed",labelKey:"displayLabelSpeed",kind:"slider",fmt:j=>`${(+j).toFixed(1)}\xD7`},{key:"Color",labelKey:"displayLabelColor",kind:"color",fmt:j=>`#${String(j||"").replace(/^#/,"").toUpperCase()||"\u2014"}`},{key:"FontFamily",labelKey:"displayLabelFontFamily",kind:"pick",fmt:j=>j||"\u2014"},{key:"Layout",labelKey:"displayLabelLayout",kind:"pick",fmt:j=>t(j)},{key:"Effects",labelKey:"displayLabelEffect",kind:"effects",fixed:!0},{key:"stroke",labelKey:"themeDetailStroke",kind:"theme",fixed:!0},{key:"shadow",labelKey:"themeDetailShadow",kind:"theme",fixed:!0}];function t(j){let J=T.find(Y=>Y.value===j);return J?g(J.labelKey):j||"\u2014"}function o(j){let J=window.AdminThemes;return J&&typeof J.segOf=="function"?J.segOf(j):null}function u(j){let J=x.options||{};if(j.kind==="theme")return!1;if(j.kind==="effects")return!J.Effects||J.Effects[0]!==!1;let Y=J[j.key];return!!(Y&&Y[0]!==!1)}function r(j){let J=window.AdminThemes,Y=J&&typeof J.styleDefaults=="function"?J.styleDefaults():null;return Y&&Y[j]||null}function e(j){let J=r(j);return J&&J.source==="theme"?J.value:(x.options&&x.options[j]||[])[3]}function n(j){if(j.key!=="Color"&&j.key!=="FontFamily")return"";let J=r(j.key);return J?J.source==="theme"?`<span class="admin-ui-chip" data-source-chip="theme">${$(g("styleFromTheme"))}</span>`:J.rejected?`<span class="admin-ui-chip is-warn" data-source-chip="rejected"
        title="${$(String(J.theme_value||""))}">${$(g("styleThemeValueUnused"))}</span>`:"":""}function a(j){let J=u(j),Y=m(j);return(Y?`<div class="admin-dsp2-value-badge ${J?"is-on":""}" data-value-badge>${$(Y)}</div>`:"")+n(j)}function m(j){if(j.key==="Color"||j.key==="FontFamily")return j.fmt(e(j.key));if(j.kind==="theme"){let ie=o(j.key),pe=y[j.key].find(fe=>fe.value===ie);return pe?g(pe.labelKey):"\u2014"}if(j.kind==="effects")return"";let Y=(x.options&&x.options[j.key]||[])[3];return j.fmt?j.fmt(Y):Y!=null?String(Y):"\u2014"}function B(j,J){let Y=J[3],ie=A[j.key],pe=u(j);if(j.kind==="slider"){let fe=ie,ve=Y!=null?Number(Y):fe.min,be=isFinite(ve)?ve:fe.min,Ee=(be-fe.min)/Math.max(1e-6,fe.max-fe.min)*100,_e=$(g(j.labelKey));return`
        <div class="admin-dsp2-track" data-track="${j.key}">
          <input type="number" class="admin-dsp2-num" data-num-key="${j.key}" data-num-index="3"
            aria-label="${_e}"
            min="${fe.min}" max="${fe.max}" step="${E(j.key)}" value="${$(String(be))}" />
          <div class="admin-dsp2-slider">
            <div class="admin-dsp2-slider-track">
              <div class="admin-dsp2-slider-fill" style="width:${Ee.toFixed(2)}%"></div>
              <div class="admin-dsp2-slider-thumb" style="left:calc(${Ee.toFixed(2)}% - 8px)"></div>
            </div>
            <input type="range" class="admin-dsp2-range" data-range-key="${j.key}" aria-label="${_e}"
              min="${fe.min}" max="${fe.max}" step="${E(j.key)}" value="${$(String(be))}" />
            <div class="admin-dsp2-slider-axis">
              <span>${fe.min}${fe.unit}</span><span>${fe.max}${fe.unit}</span>
            </div>
          </div>
        </div>`}if(j.kind==="size"){let fe=Number(Y);return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${M.map(ve=>{let be=fe===ve;return`<button type="button" class="admin-dsp2-fchip ${be?"is-active":""}"
              data-chip-key="FontSize" data-chip-value="${ve}" aria-pressed="${be}">${ve}</button>`}).join("")}
        </div>`}if(j.kind==="color"){let fe="#"+String(Y||"FFFFFF").replace(/^#/,"").toUpperCase();return`
        <div class="admin-dsp2-swatches">
          ${q().map(ve=>{let be=ve.slice(1),Ee=ve.toUpperCase()===fe;return`<button type="button" class="admin-dsp2-swatch ${Ee?"is-active":""}"
              data-chip-key="Color" data-chip-value="${be}"
              style="background:${ve}" aria-label="${ve}" aria-pressed="${Ee}"></button>`}).join("")}
          <label class="admin-dsp2-swatch-custom" title="${$(g("specificColor"))}">
            <span class="sr-only">${$(g("specificColor"))}</span>
            <input type="color" data-num-key="Color" data-num-index="3"
              value="${$(fe)}" />
          </label>
        </div>
      `}if(j.key==="FontFamily"){let fe=(x.fonts&&x.fonts.length?x.fonts:["NotoSansTC","Inter"]).map(we=>{let Fe=typeof we=="string"?we:we.name||we.family||"",Oe=typeof we=="string"?we:we.label||we.name||we.family||"";return{value:Fe,label:Oe}}).filter(we=>we.value),ve=String(Y||""),be=pe&&!!x.allowlistEdit.FontFamily,Ee=be?x.allowlistEdit.FontFamily:new Set(d("FontFamily").map(we=>v("FontFamily",we))),_e=!be&&Ee.size===0;return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${fe.map(we=>{let Fe=we.value===ve,Oe=be?Ee.has(we.value):_e||Ee.has(we.value),He=["admin-dsp2-tchip",Fe?"is-active":"",be?"is-editing":"",pe&&!Oe?"is-blocked":""].filter(Boolean).join(" "),Ge=be?`data-allow-key="FontFamily" data-allow-value="${$(we.value)}"`:`data-chip-key="FontFamily" data-chip-value="${$(we.value)}"`;return`<button type="button" class="${He}" ${Ge}
              aria-pressed="${be?Oe?"true":"false":Fe?"true":"false"}">
              ${be?`<span class="admin-dsp2-allow-mark">${Oe?"\u2713 ":""}</span>`:""}${$(we.label)}
            </button>`}).join("")}
          <a class="admin-dsp2-link" href="#/assets/fonts">${$(g("adminRouteTitle_fonts"))} \u203A</a>
        </div>
        ${I(j)}
      `}if(j.key==="Layout"){let fe=String(Y||"scroll"),ve=pe&&!!x.allowlistEdit.Layout,be=ve?x.allowlistEdit.Layout:new Set(d("Layout").map(_e=>v("Layout",_e))),Ee=!ve&&be.size===0;return`
        <div class="admin-dsp2-tiles">
          ${T.map(_e=>{let we=_e.value===fe,Fe=ve?be.has(_e.value):Ee||be.has(_e.value),Oe=["admin-dsp2-tile",we?"is-active":"",ve?"is-editing":"",pe&&!Fe?"is-blocked":""].filter(Boolean).join(" "),He=ve?`data-allow-key="Layout" data-allow-value="${_e.value}"`:`data-chip-key="Layout" data-chip-value="${_e.value}"`;return`<button type="button" class="${Oe}" ${He}
              aria-pressed="${ve?Fe?"true":"false":we?"true":"false"}">
              <span class="admin-dsp2-tile-icon" aria-hidden="true">${_e.icon}</span>
              <span class="admin-dsp2-tile-label">${g(_e.labelKey)}</span>
              ${ve?`<span class="admin-dsp2-allow-mark">${Fe?"\u2713":""}</span>`:""}
            </button>`}).join("")}
        </div>
        ${I(j)}
      `}if(j.kind==="effects")return`<a class="admin-dsp2-link" href="#/effects">${$(g("adminNavEffects"))} \u203A</a>`;if(j.kind==="theme"){let fe=o(j.key);return`
        <span class="admin-ui-seg admin-dsp2-seg" data-theme-seg="${j.key}" role="group"
              aria-label="${$(g(j.labelKey))}">
          ${y[j.key].map(ve=>{let be=ve.value===fe;return`<button type="button" data-theme-opt="${ve.value}" class="${be?"is-active":""}"
              aria-pressed="${be?"true":"false"}">${$(g(ve.labelKey))}</button>`}).join("")}
        </span>`}return""}function I(j){if(!b(j.key)||!u(j))return"";let J=!!x.allowlistEdit[j.key],Y=d(j.key),ie=w(j.key).length||0,pe=Y.length>0?g("displayAllowSummaryPartial",{n:Y.length,total:ie,label:F(j.key)}):g("displayAllowSummaryAll",{total:ie});return`
      <div class="admin-dsp2-allow-controls" data-allow-controls="${j.key}">
        <span class="admin-dsp2-allow-summary" data-allow-summary="${j.key}">${$(pe)}</span>
        ${J?`
          <button type="button" class="admin-dsp2-allow-btn is-apply" data-allow-action="apply" data-allow-key="${j.key}">${$(g("displayApply"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-cancel" data-allow-action="cancel" data-allow-key="${j.key}">${$(g("cancel"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-clear" data-allow-action="clear" data-allow-key="${j.key}">${$(g("displayAllowAllBtn"))}</button>
        `:`
          <button type="button" class="admin-dsp2-allow-btn" data-allow-action="edit" data-allow-key="${j.key}">${$(g("displayEditAllowlistTitle"))}</button>
        `}
      </div>`}function F(j){return g(j==="Color"?"displayLabelColor":j==="FontFamily"?"displayLabelFontFamily":j==="Layout"?"displayLabelLayout":"displayLabelOption")}function K(j,J){if(j.kind!=="slider"&&j.kind!=="size"||!u(j))return"";let Y=A[j.key],ie=J[1]!=null?J[1]:Y.min,pe=J[2]!=null?J[2]:Y.max,fe=E(j.key),ve=(be,Ee,_e,we)=>`
        <label class="admin-dsp2-band-cell">
          <span class="admin-ui-monolabel">${$(g(be))}</span>
          <span class="admin-dsp2-band-input">
            <input type="number" data-num-key="${j.key}" data-num-index="${Ee}" ${we}
              value="${$(String(_e))}" />
            ${Y.unit?`<span>${Y.unit}</span>`:""}
          </span>
        </label>`;return`
      <div class="admin-dsp2-band">
        ${ve("displayMinAudience",1,ie,`min="${Y.min}" max="${Y.max}" step="${fe}"`)}
        ${ve("displayMaxAudience",2,pe,`min="${Y.min}" max="${Y.max}" step="${fe}"`)}
        ${j.kind==="size"?`<p class="admin-dsp2-band-note">${$(g("displaySizeBandNote"))}</p>`:ve("mlStep","step",fe,'min="0.1" step="0.1"')}
      </div>`}function z(j){let J=u(j),Y=$(g(j.labelKey)+" \xB7 "+g("displayColAudience")),ie=$(g(J?"displayCustomizable":"displayLocked")),pe=j.fixed?`disabled aria-disabled="true" data-fixed-toggle="${j.key}"`:`data-toggle-key="${j.key}"`;return`
      <button type="button" class="admin-dsp2-pill ${J?"is-on":""}" ${pe}
        aria-pressed="${J?"true":"false"}" aria-label="${Y}">
        <span class="admin-dsp2-pill-track" aria-hidden="true"><span class="admin-dsp2-pill-thumb"></span></span>
        <span class="admin-dsp2-pill-label">${ie}</span>
      </button>`}function se(j){let J=x.options&&x.options[j.key]||[!1,"","",""],Y=u(j),ie=j.kind==="color"&&Y?'<div class="admin-dsp2-row-ext admin-color-palette" data-row-ext="Color" data-admin-color-palette></div>':"";return`
      <div class="admin-dsp2-row ${Y?"is-on":"is-off"} ${j.fixed?"is-fixed":""}" data-row-key="${j.key}">
        <div class="admin-dsp2-cell-label">
          <div class="admin-dsp2-cell-label-name">${$(g(j.labelKey))}</div>
          <div class="admin-dsp2-cell-badges" data-row-badges>${a(j)}</div>
        </div>
        <div class="admin-dsp2-cell-center">
          <div class="admin-dsp2-picker" data-picker-host>${B(j,J)}</div>
          <div class="admin-dsp2-band-host" data-band-host>${K(j,J)}</div>
        </div>
        <div class="admin-dsp2-cell-toggle">${z(j)}</div>
      </div>${ie}`}function G(){let j=document.getElementById("dsp2-rows");if(j){if(!x.options){j.innerHTML=`${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):$(g("loading"))}`;return}j.innerHTML=s.map(se).join(""),H(),ee()}}function q(){let j=d("Color");return[...new Set((j.length?j:D).map(J=>"#"+String(J).replace(/^#/,"").toUpperCase()).filter(J=>/^#[0-9A-F]{6}$/.test(J)))]}function h(j){let J=j.slice(1).match(/.{2}/g).map(Y=>{let ie=parseInt(Y,16)/255;return ie<=.04045?ie/12.92:((ie+.055)/1.055)**2.4});return J[0]*.2126+J[1]*.7152+J[2]*.0722>.179?"var(--slate-950)":"var(--color-white)"}function S(j,J="error"){x.paletteNotice={message:j,type:J};let Y=document.querySelector("[data-palette-feedback]");Y&&(Y.textContent=j,Y.classList.toggle("is-error",J==="error"))}function U(j,J=!0){let Y=document.querySelector("[data-admin-color-palette]"),ie=Y?.querySelector("[data-palette-preview-text]");!ie||!/^#[0-9A-F]{6}$/i.test(j)||(x.palettePreview=j.toUpperCase(),ie.style.color=j,Y.querySelector("[data-palette-preview-code]").textContent=j.toUpperCase(),Y.querySelectorAll("[data-palette-preview]").forEach(pe=>{let fe=pe.dataset.palettePreview===j.toUpperCase();pe.setAttribute("aria-pressed",String(fe)),pe.closest(".admin-color-palette-chip").classList.toggle("is-previewing",fe)}),J&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(ie.getAnimations().forEach(pe=>pe.cancel()),ie.animate([{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.7,.2,1)"})))}function H(){let j=document.querySelector("[data-admin-color-palette]");if(!j||!x.options)return;let J=q(),Y=(x.options.ViewerColorPicker||[!0])[0]!==!1,ie=x.paletteBusy?"disabled":"",pe=x.palettePreview||J[0],fe=$(x.paletteDraft),ve=x.paletteNotice;j.setAttribute("aria-busy",String(x.paletteBusy)),j.innerHTML=`
      <div class="admin-color-palette-head">
        <div>
          <h3 class="admin-color-palette-title">${$(g("viewerPaletteTitle"))}</h3>
          <p class="admin-color-palette-note">${$(g("viewerPaletteHint"))}</p>
        </div>
        <span class="admin-color-palette-count"><strong data-palette-count>${J.length}</strong><span>${$(g("viewerPaletteCountUnit"))}</span></span>
      </div>
      <div class="admin-color-palette-body">
        <div class="admin-color-palette-editor">
          <div class="admin-color-palette-list">
            ${J.map((be,Ee)=>`<div class="admin-color-palette-chip" style="--palette-color:${be};--palette-ink:${h(be)}">
              <button type="button" class="admin-color-palette-sample" data-palette-preview="${be}"
                aria-label="${$(g("viewerPalettePreviewColor",{color:be}))}" aria-pressed="${be===pe}" ${ie}>
                <span class="admin-color-palette-number" aria-hidden="true">${String(Ee+1).padStart(2,"0")}</span>
                <span class="admin-color-palette-tick" aria-hidden="true">\u2713</span>
              </button>
              <code>${be}</code>
              <button type="button" class="admin-color-palette-remove" data-palette-remove="${be}" ${J.length<=1?"disabled":ie}
                aria-label="${$(g("viewerPaletteRemove",{color:be}))}"><span aria-hidden="true">\xD7</span></button>
            </div>`).join("")}
          </div>
          <div class="admin-color-palette-compose">
            <label class="admin-color-palette-compose-label" for="adminPaletteHex">${$(g("viewerPaletteAdd"))}</label>
            <div class="admin-color-palette-add">
              <label class="admin-color-palette-picker">
                <span class="sr-only">${$(g("viewerCustomColor"))}</span>
                <input type="color" value="${/^#[0-9A-F]{6}$/i.test(x.paletteDraft)?fe:"#38bdf8"}" data-palette-picker ${ie} />
              </label>
              <input id="adminPaletteHex" class="admin-color-palette-code" type="text" data-palette-hex value="${fe}"
                ${x.paletteInvalid?'aria-invalid="true"':""}
                placeholder="#RRGGBB" maxlength="7" spellcheck="false" autocomplete="off" ${ie} />
              <button type="button" class="admin-color-palette-add-btn" data-palette-add ${J.length>=64?"disabled":ie}>
                <span aria-hidden="true">\uFF0B</span> ${$(g("viewerPaletteAdd"))}
              </button>
            </div>
            <p class="admin-color-palette-note">${$(g(J.length>=64?"viewerPaletteLimit":"viewerPaletteMinimum"))}</p>
            <p class="admin-color-palette-feedback ${ve?.type==="error"?"is-error":""}" data-palette-feedback role="status" aria-live="polite">${ve?$(ve.message):""}</p>
          </div>
        </div>
        <aside class="admin-color-palette-aside">
          <div class="admin-color-palette-stage">
            <div class="admin-color-palette-stage-head"><span>${$(g("viewerPalettePreview"))}</span><span class="admin-color-palette-stage-dot" aria-hidden="true"></span></div>
            <div class="admin-color-palette-stage-content"><span data-palette-preview-text>${$(g("viewerPreviewSample"))}</span></div>
            <div class="admin-color-palette-stage-foot"><span data-palette-preview-code>${pe}</span><span aria-hidden="true">\u2192</span></div>
          </div>
          <p class="admin-color-palette-note admin-color-palette-preview-hint">${$(g("viewerPalettePreviewHint"))}</p>
          <label class="admin-color-palette-policy">
            <span><strong>${$(g("viewerPaletteAllowPicker"))}</strong>
              <span class="admin-color-palette-note">${$(g("viewerPaletteAllowPickerHint"))}</span></span>
            <span class="admin-color-palette-switch">
              <input type="checkbox" data-viewer-color-picker ${Y?"checked":""} ${ie} />
              <span class="admin-color-palette-switch-track" aria-hidden="true"></span>
            </span>
          </label>
          <div class="admin-color-palette-sync" role="status"><span aria-hidden="true"></span><span data-palette-sync-status>${$(g("viewerPaletteSync"))}</span></div>
        </aside>
      </div>`,U(pe,!1)}async function W(j,J){if(x.paletteBusy)return;let Y=document.querySelector("[data-admin-color-palette]");x.paletteBusy=!0,Y.setAttribute("aria-busy","true"),Y.querySelector("[data-palette-sync-status]").textContent=g("viewerPaletteSaving"),Y.querySelectorAll("input, button").forEach(fe=>{fe.disabled=!0});let ie=await ke("Color",j);x.paletteBusy=!1,x.paletteNotice={type:ie?"success":"error",message:g(ie?"viewerPaletteSaved":"updateFailed")},ie&&J&&(x.palettePreview=J),H(),(J&&ie?Y.querySelector(`[data-palette-preview="${J}"]`):Y.querySelector("[data-palette-hex]"))?.focus({preventScroll:!0})}function Z(j,J){let Y=x.options&&x.options[j];return Y&&Y[3]!=null?Y[3]:J}function ee(){let j=document.querySelector("[data-preview-stage]"),J=document.querySelector("[data-preview-pill='1']"),Y=document.querySelector("[data-preview-pill='2']"),ie=document.querySelector("[data-preview-foot-l]"),pe=document.querySelector("[data-preview-foot-r]");if(!j||!J||!Y||!x.options)return;let fe=Number(Z("FontSize",32)),ve=Number(Z("Opacity",92)),be=Number(Z("Speed",1)),Ee="#"+String(e("Color")||Z("Color","7DD3FC")).replace(/^#/,""),_e=String(e("FontFamily")||Z("FontFamily","NotoSansTC")),we=String(Z("Layout","scroll")),Fe=Math.min(fe,36),Oe=Math.max(0,Math.min(100,ve))/100,He=window.AdminThemes&&window.AdminThemes.activeStyles&&window.AdminThemes.activeStyles()||{},Ge=He.textStroke?Math.max(0,Math.min(6,Number(He.strokeWidth)||0)):0,Ze=/^#[0-9a-fA-F]{3,8}$/.test(String(He.strokeColor||""))?He.strokeColor:"#000000",nt=He.textShadow?Math.max(0,Math.min(40,Number(He.shadowBlur)||0)):0;J.style.fontSize=Fe+"px",J.style.color=Ee,J.style.opacity=Oe.toFixed(2),J.style.fontFamily=_e+", system-ui, sans-serif",J.style.webkitTextStroke=Ge?`${Ge}px ${Ze}`:"",J.style.paintOrder=Ge?"stroke fill":"",J.style.textShadow=nt?`0 0 ${nt}px ${Ee}`:"none",Y.style.fontSize=(Fe*.78).toFixed(0)+"px",Y.style.opacity=(Oe*.9).toFixed(2),Y.style.fontFamily=_e+", system-ui, sans-serif",j.dataset.layout=we,ie&&(ie.textContent=`${t(we)} \xB7 ${fe}px \xB7 ${(+be).toFixed(1)}\xD7`),pe&&(pe.textContent=g("displayOpacitySuffix",{n:Math.round(ve)}))}let ae=["Color","ViewerColorPicker","FontFamily"];function le(j){ae.includes(j)&&window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh()}async function ue(j,J){try{let Y=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:j,enabled:!!J})});if(!Y.ok)throw new Error("toggle "+Y.status);Array.isArray(x.options[j])||(x.options[j]=[!1,"","",""]),x.options[j][0]=!!J,J||delete x.allowlistEdit[j],G(),le(j),j==="ViewerColorPicker"?document.querySelector("[data-viewer-color-picker]")?.focus({preventScroll:!0}):document.querySelector(`[data-toggle-key="${j}"]`)?.focus({preventScroll:!0});let ie=s.find(fe=>fe.key===j),pe=j==="ViewerColorPicker"?g("viewerPaletteAllowPicker"):ie?g(ie.labelKey):j;window.showToast&&window.showToast(`${pe} ${g("settingsUpdated")}`,!0)}catch(Y){console.warn("[admin-display] toggle failed:",Y),window.showToast&&window.showToast(g("updateFailed"),!1),await X(),G()}}async function Ie(j,J,Y){try{let ie=Y;if(j==="Color"){let fe=String(ie).replace(/^#/,"");if(!/^[0-9A-Fa-f]{6}$/.test(fe)){window.showToast&&window.showToast(g("colorFormatError"),!1);return}ie=fe.toUpperCase()}else if(j==="Opacity"||j==="FontSize"||j==="Speed"){ie=j==="Speed"?parseFloat(ie):parseInt(ie,10);let fe=A[j];if(Number.isNaN(ie)||fe&&(ie<fe.min||ie>fe.max)){window.showToast&&window.showToast(`${j} ${fe.min}\u2013${fe.max}`,!1);return}}let pe=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:j,value:ie,index:J})});if(!pe.ok)throw new Error("update "+pe.status);Array.isArray(x.options[j])||(x.options[j]=[!1,"","",""]),x.options[j][J]=ie,xe(j),ee(),le(j)}catch(ie){console.warn("[admin-display] update failed:",ie),window.showToast&&window.showToast(g("updateFailed"),!1)}}async function ke(j,J){try{let Y=await window.csrfFetch(`/admin/options/${encodeURIComponent(j)}/allowlist`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({allowlist:J})});if(!Y.ok)throw new Error("allowlist "+Y.status);let ie=await Y.json().catch(()=>({}));ie&&Array.isArray(ie.option)?x.options[j]=ie.option:Array.isArray(x.options[j])&&(x.options[j][1]=J.slice()),xe(j),ee(),le(j);let pe=w(j).length||0,fe=j==="Color"?g("settingsUpdated"):J.length>0?g("displayAllowlistToastPartial",{key:j,n:J.length,total:pe}):g("displayAllowlistToastAll",{key:j});return j!=="Color"&&window.showToast&&window.showToast(fe,!0),!0}catch(Y){return console.warn("[admin-display] allowlist failed:",Y),j!=="Color"&&window.showToast&&window.showToast(g("updateFailed"),!1),!1}}function xe(j){let J=document.querySelector(`#${c} [data-row-key="${j}"]`);if(!J||!x.options)return;let Y=s.find(ve=>ve.key===j);if(!Y)return;let ie=x.options[j]||[!1,"","",""],pe=ie[3],fe=J.querySelector("[data-row-badges]");if(fe&&(fe.innerHTML=a(Y)),b(j)||Y.kind==="theme"){let ve=J.querySelector("[data-picker-host]");ve&&(ve.innerHTML=B(Y,ie));return}if(j==="FontSize"){J.querySelectorAll(`[data-chip-key="${j}"]`).forEach(be=>{let Ee=String(be.getAttribute("data-chip-value"))===String(pe??"");be.classList.toggle("is-active",Ee),be.setAttribute("aria-pressed",Ee?"true":"false")});let ve=J.querySelector("[data-band-host]");ve&&!ve.contains(document.activeElement)&&(ve.innerHTML=K(Y,ie))}if(Y.kind==="slider"){let ve=A[j],be=Number(pe??ve.min),Ee=(be-ve.min)/Math.max(1e-6,ve.max-ve.min)*100,_e=J.querySelector(".admin-dsp2-slider-fill"),we=J.querySelector(".admin-dsp2-slider-thumb");_e&&(_e.style.width=Ee.toFixed(2)+"%"),we&&(we.style.left=`calc(${Ee.toFixed(2)}% - 8px)`);let Fe=J.querySelector(".admin-dsp2-range");Fe&&document.activeElement!==Fe&&(Fe.value=String(be));let Oe=J.querySelector(".admin-dsp2-num");Oe&&document.activeElement!==Oe&&(Oe.value=String(be));let He=J.querySelector("[data-band-host]");He&&!He.contains(document.activeElement)&&(He.innerHTML=K(Y,ie))}}async function X(){try{let j=await fetch("/get_settings",{credentials:"same-origin"});if(!j.ok)throw new Error(j.status);x.options=await j.json()}catch(j){console.warn("[admin-display] /get_settings failed:",j),x.options=x.options||{}}}async function te(){try{let j=await fetch("/fonts",{credentials:"same-origin"});if(!j.ok)throw new Error(j.status);let J=await j.json();x.fonts=Array.isArray(J)?J:J.fonts||[],window.AdminThemes?.setFontOptions?.(x.fonts)}catch{x.fonts=["NotoSansTC","Inter"]}}function re(){if(!x.options){window.showToast&&window.showToast(g("loading"),!1);return}let j={exported_at:new Date().toISOString(),app_version:window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",options:x.options},J=new Blob([JSON.stringify(j,null,2)],{type:"application/json"}),Y=URL.createObjectURL(J),ie=document.createElement("a");ie.href=Y,ie.download=`danmu-display-settings-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(ie),ie.click(),document.body.removeChild(ie),URL.revokeObjectURL(Y),window.showToast&&window.showToast(g("displayExportDone"),!0)}let oe=["Opacity","FontSize","Speed","Color","FontFamily","Layout"],me=["Color","FontFamily","Layout"];function de(){let j=window.DANMU_CONFIG?.settingDefaults||{},J=window.DANMU_CONFIG?.settingRanges||{},Y=[];for(let ie of oe){let pe=j[ie];if(!Array.isArray(pe)||pe.length<4)return null;if(Y.push({url:"/admin/Set",body:{key:ie,enabled:!!pe[0]}}),me.includes(ie)){if(pe[3]!==""&&pe[3]!=null){let fe=ie==="Color"?String(pe[3]).replace(/^#/,"").toUpperCase():pe[3];Y.push({url:"/admin/update",body:{type:ie,value:fe,index:3}})}}else{let fe=J[ie];if(!fe)return null;let ve=be=>Math.min(fe.max,Math.max(fe.min,Number(be)));Y.push({url:"/admin/update",body:{type:ie,value:fe.min,index:1}}),Y.push({url:"/admin/update",body:{type:ie,value:fe.max,index:2}}),Y.push({url:"/admin/update",body:{type:ie,value:ve(pe[3]),index:3}})}}return Y}async function he(){if(!await window.HudConfirm?.open({icon:"\u21A9",title:g("displayRevertConfirmTitle"),subtitle:g("cfmSubRevertDefaults"),severity:"danger",body:g("displayRevertConfirm"),confirmLabel:g("displayDeployRevert")}))return;let J=!1;try{let Y=de();if(!Y)throw new Error("server defaults unavailable");for(let ie of Y){let pe=await window.csrfFetch(ie.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ie.body)});if(!pe||!pe.ok)throw new Error(`${ie.url} ${pe?pe.status:"?"}`)}}catch(Y){J=!0,console.warn("[admin-display] revert failed:",Y)}await X(),G(),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh(),window.showToast&&window.showToast(g(J?"updateFailed":"displayRevertDone"),!J)}function Te(j){j.addEventListener("click",J=>{let Y=J.target.closest("[data-palette-preview]");if(Y){U(Y.dataset.palettePreview);return}let ie=J.target.closest("[data-palette-remove]");if(ie){let _e=q();if(_e.length>1){let we=_e.filter(Fe=>Fe!==ie.dataset.paletteRemove);W(we,we.includes(x.palettePreview)?x.palettePreview:we[0])}return}if(J.target.closest("[data-palette-add]")){let _e=j.querySelector("[data-palette-hex]"),we=String(_e.value).trim().replace(/^#/,"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(we)){x.paletteInvalid=!0,_e.setAttribute("aria-invalid","true"),S(g("colorFormatError"));return}let Fe=q();if(Fe.includes("#"+we)){S(g("viewerPaletteDuplicate"));return}Fe.length<64&&W([...Fe,"#"+we],"#"+we);return}let pe=J.target.closest("[data-toggle-key]");if(pe){let _e=pe.getAttribute("data-toggle-key"),we=!!(x.options[_e]||[])[0];ue(_e,!we);return}let fe=J.target.closest("[data-theme-opt]");if(fe){let _e=fe.closest("[data-theme-seg]");_e&&window.AdminThemes&&window.AdminThemes.setSeg&&window.AdminThemes.setSeg(_e.getAttribute("data-theme-seg"),fe.getAttribute("data-theme-opt"));return}let ve=J.target.closest("[data-allow-action]");if(ve){let _e=ve.getAttribute("data-allow-action"),we=ve.getAttribute("data-allow-key");if(!we)return;if(_e==="edit"){let Fe=d(we).map(Oe=>v(we,Oe));x.allowlistEdit[we]=new Set(Fe.length?Fe:w(we)),xe(we);return}if(_e==="cancel"){delete x.allowlistEdit[we],xe(we);return}if(_e==="clear"){delete x.allowlistEdit[we],ke(we,[]);return}if(_e==="apply"){let Fe=x.allowlistEdit[we]||new Set,Oe=w(we),He=Array.from(Fe),Ge=Oe.length>0&&He.length===Oe.length&&Oe.every(Ze=>Fe.has(Ze));delete x.allowlistEdit[we],ke(we,Ge?[]:He);return}}let be=J.target.closest("[data-allow-key][data-allow-value]");if(be){let _e=be.getAttribute("data-allow-key"),we=x.allowlistEdit[_e];if(we){let Fe=v(_e,be.getAttribute("data-allow-value"));we.has(Fe)?we.delete(Fe):we.add(Fe),xe(_e)}return}let Ee=J.target.closest("[data-chip-key]");if(Ee){let _e=Ee.getAttribute("data-chip-key"),we=Ee.getAttribute("data-chip-value");j.querySelectorAll(`[data-chip-key="${_e}"]`).forEach(Fe=>Fe.classList.remove("is-active")),Ee.classList.add("is-active"),Ie(_e,3,we);return}if(J.target.closest("#dsp2-revert")){he();return}if(J.target.closest("#dsp2-export")){re();return}}),j.addEventListener("keydown",J=>{J.key==="Enter"&&J.target.matches("[data-palette-hex]")&&!J.isComposing&&(J.preventDefault(),j.querySelector("[data-palette-add]")?.click())}),j.addEventListener("change",J=>{let Y=J.target;if(!Y)return;if(Y.matches("[data-viewer-color-picker]")){Y.disabled=!0,ue("ViewerColorPicker",Y.checked);return}if(Y.closest("[data-vi-toggle]")){Ce({enabled:Y.checked});return}if(Y.closest("[data-vi-ext]")){let be=Array.from(j.querySelectorAll("[data-vi-ext]")).filter(Ee=>Ee.checked).map(Ee=>Ee.getAttribute("data-vi-ext"));Ce({extensions:be});return}if(Y.id==="viewer-images-hosts"){Ce({hosts:Y.value.split(/[\s,]+/).filter(Boolean)});return}if(Y.classList&&Y.classList.contains("admin-dsp2-range")){Ie(Y.getAttribute("data-range-key"),3,Y.value);return}let ie=Y.getAttribute("data-num-key");if(!ie)return;let pe=Y.getAttribute("data-num-index");if(pe==="step"){C(ie,Y.value);let be=Y.closest("[data-row-key]"),Ee=s.find(we=>we.key===ie),_e=be&&be.querySelector("[data-band-host]");_e&&Ee&&(_e.innerHTML=K(Ee,x.options[ie]||[])),xe(ie);return}let fe=parseInt(pe,10);if(Number.isNaN(fe))return;let ve=Y.value;ie==="Color"&&(ve=String(ve).replace(/^#/,"").toUpperCase()),Ie(ie,fe,ve)}),j.addEventListener("input",J=>{let Y=J.target;if(Y){if(Y.matches("[data-palette-picker]")){x.paletteDraft=Y.value.toUpperCase(),x.paletteInvalid=!1;let ie=j.querySelector("[data-palette-hex]");ie.value=x.paletteDraft,ie.removeAttribute("aria-invalid"),S("","success"),U(x.paletteDraft);return}if(Y.matches("[data-palette-hex]")){x.paletteDraft=Y.value,x.paletteInvalid=!1;let ie=Y.value.replace(/^#/,"");Y.removeAttribute("aria-invalid"),S("","success"),/^[0-9a-fA-F]{6}$/.test(ie)&&(j.querySelector("[data-palette-picker]").value="#"+ie,U("#"+ie));return}if(Y.classList&&Y.classList.contains("admin-dsp2-range")){let ie=Y.getAttribute("data-range-key"),pe=A[ie],fe=Number(Y.value),ve=(fe-pe.min)/Math.max(1e-6,pe.max-pe.min)*100,be=Y.closest("[data-row-key]");if(be){let Ee=be.querySelector(".admin-dsp2-slider-fill"),_e=be.querySelector(".admin-dsp2-slider-thumb");Ee&&(Ee.style.width=ve.toFixed(2)+"%"),_e&&(_e.style.left=`calc(${ve.toFixed(2)}% - 8px)`);let we=be.querySelector(".admin-dsp2-num");we&&(we.value=String(fe))}Array.isArray(x.options[ie])&&(x.options[ie][3]=fe),ee();return}if(Y.classList&&Y.classList.contains("admin-dsp2-num")){let ie=Y.getAttribute("data-num-key"),pe=parseInt(Y.getAttribute("data-num-index"),10);if(Number.isNaN(pe)||!Array.isArray(x.options[ie]))return;x.options[ie][pe]=Y.type==="number"?Number(Y.value):Y.value,ee()}}})}function Le(j){j.addEventListener("click",J=>{let Y=J.target.closest("[data-dl-step]");if(Y){let pe=Y.closest("[data-dl-stepper]");if(!pe)return;let fe=pe.getAttribute("data-dl-stepper"),ve=Number(De[fe]??0);je(fe,ve+Number(Y.getAttribute("data-dl-step")));return}let ie=J.target.closest("[data-dl-opt]");if(ie){let pe=ie.closest("[data-dl-seg]");if(!pe)return;let fe=pe.getAttribute("data-dl-seg"),ve=ie.getAttribute("data-dl-opt");je(fe,["safe_area","poll_vote_opacity"].indexOf(fe)!==-1?Number(ve):ve)}}),j.addEventListener("change",J=>{let Y=J.target.closest("[data-dl-toggle]");if(Y){je(Y.getAttribute("data-dl-toggle"),Y.checked);return}let ie=J.target.closest("[data-dl-range]");ie&&je(ie.getAttribute("data-dl-range"),Number(ie.value))}),j.addEventListener("input",J=>{let Y=J.target.closest("[data-dl-range]");if(!Y)return;let ie=Y.getAttribute("data-dl-range"),pe=j.querySelector(`[data-dl-value="${ie}"]`);pe&&(pe.textContent=Y.value+"%")})}let Be=null,Ne=null,Ae={},Me=0,Re="",Pe=j=>(j&&j.hosts||[]).join(`
`);function O(){return Object.assign({},Be||{},Ne||{},Ae)}function V(){let j=document.getElementById(c);if(!j||!Be)return;let J=O(),Y=j.querySelector("[data-vi-toggle]");Y&&(Y.checked=!!J.enabled),Q(j,!!J.enabled);let ie=j.querySelector("#viewer-images-hosts"),pe=Ne&&"hosts"in Ne||"hosts"in Ae;ie&&!pe&&document.activeElement!==ie&&ie.value===Re&&(ie.value=Pe(Be),Re=ie.value);let fe=J.extensions||[];j.querySelectorAll("[data-vi-ext]").forEach(ve=>{ve.checked=fe.indexOf(ve.getAttribute("data-vi-ext"))!==-1})}function Q(j,J){j.querySelectorAll("[data-vi-row]").forEach(Y=>{Y.style.display=J?"":"none"})}async function ne(j){try{let J=await j(),Y=null;try{Y=await J.json()}catch{Y=null}return{ok:!!(J.ok&&Y),body:Y}}catch(J){return console.warn("[admin-display] viewer-images request failed:",J),{ok:!1,body:null}}}async function ce(){let j=Me,J=await ne(()=>fetch("/admin/viewer-images",{credentials:"same-origin"})),Y=!Ne&&!Object.keys(Ae).length;J.ok&&Y&&j===Me&&(Be=J.body,V())}function Se(j){let J=j&&j.code;return J==="invalid_host"?g("viErrInvalidHost",{host:String(j.detail||"")}):J==="too_many_hosts"?g("viErrTooManyHosts",{max:j.max}):g("updateFailed")}function Ce(j){Me+=1;let J=document.getElementById("viewer-images-hosts");if("hosts"in j&&J&&(Re=J.value),"enabled"in j){let Y=document.getElementById(c);Y&&Q(Y,!!j.enabled)}Object.assign(Ae,j),Ne||Ue()}async function Ue(){if(Ne||!Object.keys(Ae).length)return;let j=Ae;Ae={},Ne=j;let J=await ne(()=>window.csrfFetch("/admin/viewer-images",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(j)}));if(Ne=null,J.ok){Be=J.body,V(),Ue();return}let Y=Ae;Ae={},window.showToast&&window.showToast(Se(J.body),!1),("hosts"in j||"hosts"in Y)&&(Re=null),V(),ce()}let De={};function qe(){let j=document.getElementById(f);j&&Object.entries(De).forEach(([J,Y])=>{let ie=j.querySelector(`[data-dl-value="${J}"]`);ie&&(ie.textContent=J==="max_tracks"?Number(Y)===0?g("dlMaxTracksAuto"):String(Y):String(Y)+"%");let pe=j.querySelector(`[data-dl-range="${J}"]`);pe&&document.activeElement!==pe&&(pe.value=String(Y));let fe=j.querySelector(`[data-dl-toggle="${J}"]`);fe&&(fe.checked=!!Y);let ve=j.querySelector(`[data-dl-seg="${J}"]`);ve&&ve.querySelectorAll("[data-dl-opt]").forEach(be=>{let Ee=be.getAttribute("data-dl-opt")===String(Y);be.classList.toggle("is-active",Ee),be.setAttribute("aria-pressed",Ee?"true":"false")})})}async function $e(){try{let j=await fetch("/admin/display-layer",{credentials:"same-origin"});if(!j.ok)throw new Error("HTTP "+j.status);De=await j.json(),qe()}catch(j){let J=document.getElementById(f);J&&delete J.dataset.loaded,console.warn("[admin-display] display-layer fetch failed:",j)}}async function je(j,J){let Y=De[j];De[j]=J,qe();try{let ie=await window.csrfFetch("/admin/display-layer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[j]:J})});if(!ie.ok)throw new Error("display-layer "+ie.status);De=await ie.json(),qe()}catch(ie){De[j]=Y,qe(),console.warn("[admin-display] display-layer update failed:",ie),window.showToast&&window.showToast(g("updateFailed"),!1)}}let Ke=!1;async function Ve(){let j=document.getElementById("sec-viewer-config-limits");if(!j||Ke)return;Ke=!0;let J=(Y,ie)=>{let pe=j.querySelector(Y);pe&&(pe.textContent=ie==null?"\u2014":String(ie))};try{let Y=await fetch("/admin/metrics",{credentials:"same-origin"});if(!Y.ok)return;let ie=await Y.json(),pe=ie.rate_limits&&ie.rate_limits.fire||{},fe=ie.rate_limits&&ie.rate_limits.totals||{},ve=Math.max(1,(ie.server_time||0)-(ie.server_started_at||0)),be=(pe.hits||0)/ve;J("[data-vc-avg-rate]",be.toFixed(2)+"/s"),J("[data-vc-throttled]",pe.violations||0),J("[data-vc-blocked]",fe.locked_sources||0)}catch{}finally{Ke=!1}}function ze(){N.forEach(j=>{let J=document.getElementById(j);J&&J.setAttribute("data-admin-ui-replaced","1")})}function Je(){let j=null;_.forEach(J=>{let Y=document.getElementById(J);Y&&(j&&j.parentElement===Y.parentElement&&j.nextElementSibling!==Y&&j.after(Y),j=Y)})}let We=null;function Ye(){let j=window.ServerI18n&&window.ServerI18n.currentLang;if(!j||j===We)return;let J=We===null;if(We=j,J)return;let Y=document.createElement("div"),ie=document.getElementById(c);ie&&(Y.innerHTML=l(),ie.replaceChildren(...Y.firstElementChild.childNodes),G(),Re="",V());let pe=document.getElementById(f);if(pe){let fe=pe.open;Y.innerHTML=i(),pe.replaceChildren(...Y.firstElementChild.childNodes),pe.open=fe,qe()}}function Qe(){if(document.getElementById(p))return;let j=document.getElementById("settings-grid");if(!j)return;function J(ie,pe,fe,ve,be,Ee){let _e=Ee?"var(--color-crimson, #f87171)":"var(--color-text-strong)";return'<div class="admin-vc-limit-row"><div class="admin-vc-limit-row__label"><div class="admin-vc-limit-row__zh">'+ie+'</div></div><div class="admin-vc-limit-row__value" style="color:'+_e+'">'+fe+'<span class="admin-vc-limit-row__unit">'+(ve||"")+"</span></div>"+(be?'<div class="admin-vc-limit-row__hint">'+be+"</div>":"")+"</div>"}let Y=document.createElement("details");Y.id=p,Y.className="admin-dsp2-fold lg:col-span-2",Y.innerHTML='<summary class="admin-ui-page-title">'+$(g("displayContentLimitsTitle"))+'</summary><div class="admin-vc-limits-grid"><div class="admin-vc-limit-card">'+J($(g("displayMsgLenLabel")),"","<span data-vc-msg-len>100</span>",$(g("displayMsgLenUnit")),$(g("displayMsgLenHint")))+J($(g("displayNickLenLabel")),"","<span data-vc-nick-len>12</span>",$(g("displayNickLenUnit")),$(g("displayNickLenHint")))+J($(g("displayDedupLabel")),"",$(g("displayDedupValue")),"",$(g("displayDedupHint")))+J($(g("displayProfanityLabel")),"",$(g("displayProfanityDefaultValue")),"",$(g("displayProfanityHint")))+'</div><div class="admin-vc-limit-status"><span class="admin-vc-limit-status__label">'+$(g("displayStatSinceStart"))+'</span><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+$(g("displayStatAvgRate"))+'</span><span class="admin-vc-limit-status__metric-val" data-vc-avg-rate>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+$(g("displayStatThrottled"))+'</span><span class="admin-vc-limit-status__metric-val is-amber" data-vc-throttled>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+$(g("displayStatLockedNow"))+'</span><span class="admin-vc-limit-status__metric-val is-crimson" data-vc-blocked>\u2014</span></div><span class="admin-vc-limit-status__spacer"></span><a href="#/history/audit" class="admin-vc-limit-status__detail">'+$(g("displayAuditLogLink"))+"</a></div></div>",j.appendChild(Y),Je()}let Xe=!1;function et(j){let J=document.getElementById("settings-grid");if(!J)return;let Y=j==="viewer"&&!Xe;if(Xe=j==="viewer",!(!Xe&&j!=="overlay")){if(Ye(),document.getElementById(f)||(J.insertAdjacentHTML("beforeend",i()),Le(document.getElementById(f))),j==="overlay"){let ie=document.getElementById(f);ie.dataset.loaded||(ie.dataset.loaded="1",$e());return}!Y&&document.getElementById(c)||(document.getElementById(c)||(J.insertAdjacentHTML("beforeend",l()),Te(document.getElementById(c)),Qe(),ze(),ce()),document.getElementById("sec-themes")?window.AdminThemes?.refresh():window.AdminThemes?.init(),Je(),Ve(),Promise.all([X(),te()]).then(G))}}function tt(){if(!window.DANMU_CONFIG?.session?.logged_in)return;document.addEventListener("admin-route-mount",({detail:J})=>et(J.route)),document.addEventListener("admin-undo-applied",({detail:J})=>{let Y=J&&J.area;Y==="style"?Promise.all([X(),te()]).then(G):Y==="viewer-images"?ce():Y==="display-layer"&&$e()}),document.addEventListener("admin-themes-changed",()=>{xe("stroke"),xe("shadow"),xe("Color"),xe("FontFamily"),ee()});let j=document.querySelector(".admin-dash-grid");document.getElementById("settings-grid")&&et(j?.dataset.activeRoute||"viewer")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",tt):tt()})()});var Ct=ge(()=>{(function(){"use strict";let c=window.AdminUtils.escapeHtml;function f(){return`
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
                `}window.AdminShell={html:f}})()});var Bt=ge(()=>{document.addEventListener("DOMContentLoaded",()=>{function c(){let b=document.querySelector('meta[name="csrf-token"]');return b&&b.content||""}let p=(window.DANMU_CONFIG||{}).session||{logged_in:!1};function _(b,d={}){let w={credentials:"same-origin",...d},v=new Headers(d.headers||{});return v.set("X-CSRF-Token",c()),w.headers=v,fetch(b,w)}window.csrfFetch=_;let N=5e3,$={at:0,data:null,promise:null};function L(){return $.data&&Date.now()-$.at<N}function A(){return L()?Promise.resolve($.data):($.promise||($.promise=fetch("/admin/bootstrap",{credentials:"same-origin"}).then(b=>b.ok?b.json():null).then(b=>(b&&($.data=b,$.at=Date.now()),$.promise=null,b)).catch(()=>($.promise=null,null))),$.promise)}function M(b){if(!L())return null;let d=$.data[b];return d&&typeof d=="object"&&"_error"in d?null:d}window.__danmuAdminBootstrap={prime:A,get:M},A();let D={};var T=window.AdminUtils.escapeHtml;window.AdminBootstrap={primeBootstrap:A,bootstrapSection:M};async function y(){try{let b=await fetch("/get_settings",{method:"GET",credentials:"same-origin"});if(!b.ok)throw new Error("get_settings "+b.status);D=await b.json()}catch(b){console.error("Get settings failed:",b),showToast(ServerI18n.t("getSettingsFailed"),!1)}}let g=document.getElementById("app-container"),R=(b,d=500)=>"requestIdleCallback"in window?window.requestIdleCallback(b,{timeout:d}):setTimeout(b,d);window.__adminCtx=window.__adminCtx||{},window.__adminCtx.appContainer=g,window.__adminCtx.getSettings=()=>D;function E(){g&&(g.innerHTML=`
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">${T(ServerI18n.t("adminLoginSignIn"))}</button>
        </form>
      </div></div>`)}function C(){window.AdminLogin&&typeof window.AdminLogin.render=="function"?window.AdminLogin.render():E()}function x(){g.innerHTML=window.AdminShell.html(),window.AdminEffects?.renderPage(document.getElementById("settings-grid"),D),P(),R(()=>window.AdminEffects?.init()),document.dispatchEvent(new CustomEvent("admin-panel-rendered")),window.AdminRouter.syncSectionLayout(),window.AdminRouter.init(),setTimeout(()=>{window.AdminDashboard?.refreshSidebarBadges?.()},3e3)}function P(){window.ServerI18n&&typeof window.ServerI18n.bindLanguageSelector=="function"&&window.ServerI18n.bindLanguageSelector();let b=document.querySelector("[data-open-help]");b&&b.addEventListener("click",()=>{window.AdminHelp&&window.AdminHelp.toggle()});let d=document.querySelector("[data-open-palette]");if(d){let v=()=>{window.AdminCommandPalette&&window.AdminCommandPalette.open()};d.addEventListener("click",v),d.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),v())})}let w=document.getElementById("logoutButton");w&&w.addEventListener("click",async()=>{try{let v=await _("/logout",{method:"POST"});v.redirected&&(window.location.href=v.url),showToast(ServerI18n.t("logoutSuccess"))}catch(v){console.error("Logout Failed:",v),showToast(ServerI18n.t("logoutFailed"),!1)}})}async function k(){if(p.logged_in){try{sessionStorage.removeItem("admin_login_attempts")}catch{}await y(),x()}else C();window.ServerI18n&&typeof ServerI18n.updateUI=="function"&&ServerI18n.updateUI()}k()},{once:!0})});var Ft=ge(()=>{(function(){"use strict";let _=s=>s.ok?s.json():Promise.reject(new Error("HTTP "+s.status)),N=s=>fetch(s,{credentials:"same-origin"}).then(_),$=[{id:"style",labelKey:"undoAreaStyle",match:(s,t)=>s==="POST"&&(t==="/admin/Set"||t==="/admin/update"||/^\/admin\/options\/[^/]+\/allowlist$/.test(t)),snapshot:()=>N("/get_settings"),changedKeys:(s,t)=>Object.keys(s).filter(o=>JSON.stringify(s[o])!==JSON.stringify(t[o])),restore:(s,t,o)=>{let u={};return(o||Object.keys(s)).forEach(r=>{r in s&&(u[r]=s[r])}),t("/admin/settings/restore","POST",u)},remount:!0},{id:"viewer-images",labelKey:"undoAreaViewerImages",match:(s,t)=>s==="PATCH"&&t==="/admin/viewer-images",snapshot:()=>N("/admin/viewer-images").then(s=>({enabled:s.enabled,hosts:s.hosts,extensions:s.extensions})),restore:(s,t)=>t("/admin/viewer-images","PATCH",s)},{id:"display-layer",labelKey:"undoAreaDisplayLayer",match:(s,t)=>s==="PATCH"&&t==="/admin/display-layer",snapshot:()=>N("/admin/display-layer"),restore:(s,t)=>t("/admin/display-layer","PATCH",s)},{id:"theme",labelKey:"undoAreaTheme",match:(s,t)=>s==="POST"&&t==="/admin/themes/active",snapshot:()=>N("/admin/themes").then(s=>({name:s.active})),restore:(s,t)=>t("/admin/themes/active","POST",s),after:()=>window.AdminThemes?.refresh?.()}],L=[],A=!1,M=Promise.resolve(),D=null,T=null,y=0;function g(s){try{return new URL(s,window.location.origin).pathname}catch{return""}}function R(s,t){let o=String(s||"GET").toUpperCase(),u=g(t);return $.find(r=>r.match(o,u))||null}function E(s,t,o){return!!s&&s.domain.id===t&&o-s.at<2e3}function C(s,t,o){let u=Date.now(),r=L[L.length-1];E(r,s.id,u)?(r.at=u,r.keys&&o?o.forEach(e=>{r.keys.includes(e)||r.keys.push(e)}):r.keys=null):(L.push({domain:s,snapshot:t,keys:o,at:u}),L.length>20&&L.shift()),b(ServerI18n.t("undoChanged",{area:ServerI18n.t(s.labelKey)}))}function x(s,t,o){return D(s,{method:t,headers:{"Content-Type":"application/json"},body:JSON.stringify(o)}).then(u=>{if(!u.ok){let r=new Error("HTTP "+u.status);throw r.status=u.status,r}return u})}function P(s){if(document.dispatchEvent(new CustomEvent("admin-undo-applied",{detail:{area:s.id}})),s.remount){let t=document.querySelector(".admin-dash-grid"),o=t?.dataset.activeRoute;o&&document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:o,leaf:t.dataset.activeLeaf||null}}))}s.after?.()}async function k(){if(A)return!1;let s=L.pop();if(!s)return window.showToast?.(ServerI18n.t("undoNothing"),!0),!1;let t=ServerI18n.t(s.domain.labelKey);A=!0;let o=M.then(()=>s.domain.restore(s.snapshot,x,s.keys));M=o.catch(()=>{});try{return await o,P(s.domain),d(),window.showToast?.(ServerI18n.t("undoDone",{area:t}),!0),!0}catch(u){return u&&u.status>=400&&u.status<500||L.push(s),window.showToast?.(ServerI18n.t("undoFailed",{area:t}),!1),!1}finally{A=!1}}function b(s){if(!T){T=document.createElement("div"),T.className="admin-undo-bar",T.setAttribute("role","status"),T.setAttribute("aria-live","polite"),T.innerHTML='<span class="admin-undo-bar-text"></span><button type="button" class="admin-undo-bar-btn"></button>',T.querySelector("button").addEventListener("click",()=>k());let o=()=>clearTimeout(y),u=()=>{clearTimeout(y),y=setTimeout(d,6e3)};T.addEventListener("mouseenter",o),T.addEventListener("focusin",o),T.addEventListener("mouseleave",u),T.addEventListener("focusout",u),document.body.appendChild(T)}T.querySelector(".admin-undo-bar-text").textContent=s;let t=T.querySelector("button");t.textContent=ServerI18n.t("undoAction"),t.setAttribute("aria-keyshortcuts","Meta+Z Control+Z"),T.hidden=!1,clearTimeout(y),y=setTimeout(d,6e3)}function d(){clearTimeout(y),T&&(T.hidden=!0)}function w(s){if(!s)return!1;if(s.isContentEditable)return!0;let t=s.tagName;return t==="TEXTAREA"||t==="SELECT"?!0:t!=="INPUT"?!1:!["checkbox","radio","button","submit","range","color"].includes(s.type)}function v(){return[...document.querySelectorAll('.admin-hud-modal[role="dialog"], [role="dialog"][aria-modal="true"]')].some(s=>s.getClientRects().length>0)}function l(s){s.key!=="z"&&s.key!=="Z"||!(s.metaKey||s.ctrlKey)||s.shiftKey||s.altKey||w(s.target)||v()||(s.preventDefault(),k())}function i(){D||typeof window.csrfFetch!="function"||(D=window.csrfFetch,window.csrfFetch=function(s,t){let o=R(t&&t.method,s);if(!o)return D.apply(this,arguments);let u=this,r=arguments,e=M.then(async()=>{let n=null;try{n=await o.snapshot()}catch{}let a=await D.apply(u,r);if(a&&a.ok&&n){let m=null;if(o.changedKeys)try{m=o.changedKeys(n,await o.snapshot())}catch{m=null}(!m||m.length)&&C(o,n,m)}return a});return M=e.catch(()=>{}),e},document.addEventListener("keydown",l))}window.AdminUndo={undo:k,domainFor:R,shouldCoalesce:E,size:()=>L.length},document.readyState==="complete"?i():(document.addEventListener("DOMContentLoaded",i),window.addEventListener("load",i))})()});var Dt=ge(()=>{(function(){"use strict";var c=null,f=null;function p(T){return window.csrfFetch("/admin/poll/"+T,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:f})})}async function _(){var T=(document.getElementById("pollQuestion")?.value||"").trim(),y=document.querySelectorAll(".poll-option-input"),g=Array.from(y).map(function(C){return C.value.trim()}).filter(Boolean);if(!T){window.showToast(ServerI18n.t("pollEnterQuestion"),!1);return}if(g.length<2){window.showToast(ServerI18n.t("pollMinOptions"),!1);return}try{var R=await window.csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:T,options:g})}),E=await R.json();if(!R.ok){window.showToast(E.error||ServerI18n.t("pollCreateFailed"),!1);return}window.showToast(ServerI18n.t("pollCreated"),!0),M(E),L()}catch{window.showToast(ServerI18n.t("pollCreateFailed"),!1)}}async function N(){try{var T=await p("end"),y=await T.json();if(!T.ok){window.showToast(y.error||ServerI18n.t("pollEndFailed"),!1);return}window.showToast(ServerI18n.t("pollEnded"),!0),M(y),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollEndFailed"),!1)}}async function $(){try{var T=await p("reset"),y=await T.json();if(!T.ok){window.showToast(y.error||ServerI18n.t("pollResetFailed"),!1);return}window.showToast(ServerI18n.t("pollResetDone"),!0),M(y),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollResetFailed"),!1)}}function L(){c&&(clearInterval(c),c=null);var T=async function(){try{var y=await fetch("/admin/poll/status",{credentials:"same-origin"});if(y.ok){var g=await y.json(),R=document.getElementById("sec-polls");g.active&&R&&R.dispatchEvent(new CustomEvent("admin-poll-active",{detail:g})),R?.dataset.pollView==="builder"&&M(g),(g.state!=="active"||R?.dataset.pollView==="live")&&c&&(clearInterval(c),c=null)}}catch{}};T(),c=setInterval(T,2e3)}function A(){var T=window.AdminEmpty.renderCustom({icon:"\u22B7",title:ServerI18n.t("pollEmptyTitle"),desc:ServerI18n.t("pollEmptyDesc"),actionLabel:ServerI18n.t("pollEmptyAction"),action:function(){var y=document.querySelector('#sec-polls [data-poll-action="add"]');y&&y.click()},extra:`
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
      </div>`});return T.dataset.emptyKind="poll",T}function M(T){f=T?.poll_id??null;var y=document.getElementById("pollStatusDisplay");if(y){if(y.textContent="",!T||T.state==="idle"){y.appendChild(A());return}var g=T.total_votes||0,R=Math.max(1,...T.options.map(function(d){return d.count})),E=document.createElement("div");E.className="admin-poll-status-card";var C=document.createElement("div");C.className="admin-poll-status-header";var x=document.createElement("span");x.className="admin-poll-status-dot"+(T.state==="active"?" is-active":" is-ended"),C.appendChild(x);var P=document.createElement("span");P.className="admin-poll-status-question",P.textContent=T.question||"",C.appendChild(P);var k=document.createElement("span");k.className="admin-poll-status-state",k.textContent=T.state,C.appendChild(k),E.appendChild(C),T.options.forEach(function(d){var w=document.createElement("div");w.className="admin-poll-status-row";var v=document.createElement("div");v.className="admin-poll-status-label";var l=document.createElement("span"),i=document.createElement("b");i.textContent=d.key+".",l.appendChild(i),l.appendChild(document.createTextNode(" "+d.text));var s=document.createElement("span");s.textContent=d.count+" ("+d.percentage+"%)",v.appendChild(l),v.appendChild(s);var t=document.createElement("div");t.className="admin-poll-status-bar";var o=document.createElement("div");o.className="admin-poll-status-bar-fill",o.style.width=d.count/R*100+"%",t.appendChild(o),w.appendChild(v),w.appendChild(t),E.appendChild(w)});var b=document.createElement("div");b.className="admin-poll-status-footer",b.textContent=ServerI18n.t("pollTotalVotes").replace("{0}",g),E.appendChild(b),y.appendChild(E)}}function D(){var T=document.getElementById("sec-polls");if(T&&T.dataset.pollLegacyBound!=="1"){T.dataset.pollLegacyBound="1";var y=document.getElementById("pollCreateBtn");y&&y.addEventListener("click",_);var g=document.getElementById("pollEndBtn");g&&g.addEventListener("click",N);var R=document.getElementById("pollResetBtn");R&&R.addEventListener("click",$);var E=document.getElementById("pollAddOptionBtn");E&&E.addEventListener("click",function(){var P=document.getElementById("pollOptionsContainer");if(P){var k=P.querySelectorAll(".poll-option-input").length;if(k>=6){window.showToast(ServerI18n.t("maxPollOptions"),!1);return}var b=document.createElement("input");b.type="text",b.className="poll-option-input admin-ui-input",b.placeholder=String.fromCharCode(65+k)+". Option "+(k+1),b.maxLength=100,P.appendChild(b)}});var C=document.getElementById("pollRemoveOptionBtn");C&&C.addEventListener("click",function(){var P=document.getElementById("pollOptionsContainer");if(P){var k=P.querySelectorAll(".poll-option-input");if(k.length<=2){window.showToast(ServerI18n.t("minPollOptions"),!1);return}k[k.length-1].remove()}});var x=T;x&&(x.addEventListener("toggle",function(){x.open&&L()}),L()),window.addEventListener("beforeunload",function(){c&&(clearInterval(c),c=null)})}}document.addEventListener("admin-poll-ready",D),document.addEventListener("admin-panel-rendered",function(){D()}),document.addEventListener("DOMContentLoaded",function(){D()}),window.addEventListener("hashchange",function(){var T=window.location.hash||"";T.indexOf("/polls")!==-1&&D()})})()});var Mt=ge(()=>{(function(){"use strict";var c="sec-timeline-export",f="danmu.adminHistoryExports.v1",p=10,_={rawText:!0,polls:!0,masked:!1,metadata:!1},N=[{k:"live",labelKey:"historyV2RangeLive",hours:null},{k:"1h",labelKey:"historyV2Range1h",hours:1},{k:"24h",labelKey:"historyV2Range24h",hours:24},{k:"today",labelKey:"sessionsBucketToday",hours:null},{k:"yest",labelKey:"sessionsBucketYesterday",hours:null},{k:"7d",labelKey:"historyV2Range7d",hours:168},{k:"custom",labelKey:"historyV2RangeCustom",hours:null}],$=[{k:"JSON",descKey:"historyV2FormatJsonDesc"},{k:"CSV",descKey:"historyV2FormatCsvDesc"},{k:"SRT",descKey:"historyV2FormatSrtDesc",badgeKey:"historyV2FormatSrtBadge"}],L={range:"24h",filters:Object.assign({},_),format:"JSON"};function A(){return document.getElementById(c)}function M(){try{return JSON.parse(localStorage.getItem(f)||"[]")}catch{return[]}}function D(e){try{localStorage.setItem(f,JSON.stringify(e.slice(0,p)))}catch{}}function T(e){var n=M();n.unshift(e),D(n)}function y(e){return e?e<1024?e+" B":e<1024*1024?(e/1024).toFixed(1)+" KB":(e/1024/1024).toFixed(1)+" MB":"0 B"}function g(e){try{var n=new Date(e),a=new Date,m=n.toDateString()===a.toDateString();if(m)return ServerI18n.t("historyV2TodayAt",{time:String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")});var B=new Date(a);return B.setDate(a.getDate()-1),n.toDateString()===B.toDateString()?ServerI18n.t("historyV2YesterdayAt",{time:String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")}):n.getMonth()+1+"-"+String(n.getDate()).padStart(2,"0")+" "+String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")}catch{return e||""}}function R(){var e=new URLSearchParams({format:L.format.toLowerCase()});if(Object.entries(L.filters).forEach(function([B,I]){e.set(B,I?"1":"0")}),L.range==="live")return e.set("range","live"),e;var n=new Date,a;if(L.range==="custom"){if(a=new Date(document.getElementById("histv2-from").value),n=new Date(document.getElementById("histv2-until").value),!(a<n))throw new Error(ServerI18n.t("historyV2InvalidRange"))}else if(L.range==="today"||L.range==="yest")a=new Date(n.getFullYear(),n.getMonth(),n.getDate()),L.range==="yest"&&(n=new Date(a),a.setDate(a.getDate()-1));else{var m=N.find(function(B){return B.k===L.range});a=new Date(n.getTime()-m.hours*36e5)}return e.set("since",a.toISOString()),e.set("until",n.toISOString()),e}async function E(e){var n=await fetch("/admin/history/selection?"+e,{credentials:"same-origin",cache:"no-store"});if(!n.ok){var a=await n.json().catch(function(){return{}});throw new Error(a.error&&a.error.startsWith("historyV2")?ServerI18n.t(a.error):"HTTP "+n.status)}return n}function C(e,n){var a=URL.createObjectURL(e),m=document.createElement("a");m.href=a,m.download=n,m.click(),URL.revokeObjectURL(a)}async function x(){var e=document.getElementById("histv2-go"),n=L.format;e.disabled=!0;try{var a=await E(R()),m=await a.blob(),B=Number(a.headers.get("X-Record-Count")),I="danmu-history-"+new Date().toISOString().replace(/[:.]/g,"-")+"."+n.toLowerCase();C(m,I),T({name:I,fmt:n,size:m.size,when:new Date().toISOString(),count:B}),P(),window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExported",{n:B}),!0)}catch(F){window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExportFailed",{msg:F.message}),!1)}finally{e.disabled=!1}}function P(){var e=document.getElementById("histv2-recent-list");if(e){var n=M();if(n.length===0){e.innerHTML='<div class="histv2-recent-empty">'+ServerI18n.t("historyV2RecentEmpty")+"</div>";return}e.innerHTML=n.map(function(a){return'<div class="histv2-recent-row"><span class="histv2-recent-fmt">'+a.fmt+'</span><div class="histv2-recent-meta"><div class="histv2-recent-name">'+k(a.name)+'</div><div class="histv2-recent-sub">admin \xB7 '+k(g(a.when))+" \xB7 "+y(a.size)+"</div></div></div>"}).join("")}}function k(e){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(e):e==null?"":String(e).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})}function b(){return N.map(function(e){var n=L.range===e.k;return'<button type="button" class="histv2-chip'+(n?" is-active":"")+'" data-histv2-range="'+e.k+'">'+k(ServerI18n.t(e.labelKey))+"</button>"}).join("")}function d(){var e=[{k:"rawText",labelKey:"historyV2ToggleRawText"},{k:"polls",labelKey:"historyV2TogglePolls"},{k:"masked",labelKey:"historyV2ToggleMasked"},{k:"metadata",labelKey:"historyV2ToggleMetadata"}];return e.map(function(n){var a=!!L.filters[n.k];return'<button type="button" class="histv2-toggle'+(a?" is-on":"")+'" aria-pressed="'+a+'" data-histv2-toggle="'+n.k+'"><span class="histv2-toggle-mark">'+(a?"\u2713":"\u25CB")+"</span><span>"+k(ServerI18n.t(n.labelKey))+"</span></button>"}).join("")}function w(){return $.map(function(e){var n=L.format===e.k;return'<button type="button" class="histv2-fmt'+(n?" is-selected":"")+'" data-histv2-fmt="'+e.k+'">'+(n?'<span class="histv2-fmt-check">\u2713</span>':"")+(e.badgeKey?'<span class="histv2-fmt-badge">'+k(ServerI18n.t(e.badgeKey))+"</span>":"")+'<div class="histv2-fmt-ext">'+e.k+'</div><div class="histv2-fmt-desc">'+k(ServerI18n.t(e.descKey))+"</div></button>"}).join("")}function v(){var e=A();e&&(e.innerHTML='<div class="histv2-grid"><div class="histv2-pane histv2-picker"><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepTime")+'</div><div class="histv2-chips" id="histv2-chips">'+b()+'</div><div id="histv2-custom" hidden><label>'+k(ServerI18n.t("historyV2From"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-from"></label> <label>'+k(ServerI18n.t("historyV2Until"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-until"></label></div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFilter")+'</div><div class="histv2-toggles" id="histv2-toggles">'+d()+'</div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFormat")+'</div><div class="histv2-formats" id="histv2-formats">'+w()+'</div><div class="histv2-actions"><button type="button" id="histv2-go" class="histv2-go">'+ServerI18n.t("historyV2GoButton")+'</button><span id="histv2-estimate" class="histv2-estimate" role="status"></span></div></div><div class="histv2-pane histv2-recent"><div class="histv2-recent-hd"><span class="histv2-recent-label">'+ServerI18n.t("historyV2RecentLabel")+'</span><span class="histv2-recent-period">'+ServerI18n.t("historyV2RecentPeriod")+'</span></div><div id="histv2-recent-list" class="histv2-recent-list"></div><div class="histv2-privacy"><div class="histv2-privacy-hd">'+ServerI18n.t("historyV2PrivacyTitle")+"</div>"+ServerI18n.t("historyV2PrivacyBody")+"</div></div></div>",e.addEventListener("click",l),e.addEventListener("input",r),document.getElementById("histv2-custom").hidden=L.range!=="custom",P(),r())}function l(e){var n=e.target.closest("[data-histv2-range]");if(n){L.range=n.dataset.histv2Range,document.getElementById("histv2-custom").hidden=L.range!=="custom",i(),r();return}var a=e.target.closest("[data-histv2-toggle]");if(a){var m=a.dataset.histv2Toggle;L.filters[m]=!L.filters[m],s(),r();return}var B=e.target.closest("[data-histv2-fmt]");if(B){L.format=B.dataset.histv2Fmt,t(),r();return}var I=e.target.closest("#histv2-go");if(I&&!I.disabled){x();return}}function i(){var e=document.getElementById("histv2-chips");e&&(e.innerHTML=b())}function s(){var e=document.getElementById("histv2-toggles");e&&(e.innerHTML=d())}function t(){var e=document.getElementById("histv2-formats");e&&(e.innerHTML=w())}var o=0,u;function r(){var e=++o,n=document.getElementById("histv2-estimate");n&&(clearTimeout(u),n.textContent="",u=setTimeout(async function(){try{var a=R();a.set("preview","1");var m=await E(a),B=await m.json();if(e!==o)return;n.textContent=B.count?ServerI18n.t("historyV2Coverage",{count:B.count,first:new Date(B.first).toLocaleString(),last:new Date(B.last).toLocaleString()}):ServerI18n.t("historyV2NoMatchingRecords")}catch(I){e===o&&(n.textContent=I.message)}},250))}document.addEventListener("admin-route-mount",({detail:e})=>{if(e.route!=="system"||e.leaf!=="backup"||A())return;let n=document.getElementById("admin-backup-v2-page");if(!n)return;let a=document.createElement("div");a.id=c,a.className="admin-ui-card lg:col-span-2 history-v2-section",n.after(a),v()}),window.AdminHistoryV2={refresh:r,state:L}})()});var Nt=ge(()=>{(function(){"use strict";let c="admin-replay-bar";function f(){let _=document.getElementById(c);return _||(document.body?(_=document.createElement("div"),_.id=c,_.className="admin-replay-bar",_.hidden=!0,_.setAttribute("role","status"),_.setAttribute("aria-live","polite"),_.innerHTML='<span class="admin-replay-bar__dot" aria-hidden="true"></span><span class="admin-replay-bar__label">'+ServerI18n.t("replayBarLabel")+'</span><span id="replayProgress" class="admin-replay-bar__progress hidden"></span><span class="admin-replay-bar__spacer"></span><button type="button" id="replayPauseBtn" class="admin-ui-action admin-replay-control-action hidden">'+ServerI18n.t("pause")+'</button><button type="button" id="replayResumeBtn" class="admin-ui-action is-primary admin-replay-control-action hidden">'+ServerI18n.t("resume")+'</button><button type="button" id="replayStopBtn" class="admin-ui-action is-danger admin-replay-control-action hidden">'+ServerI18n.t("stop")+"</button>",document.body.insertBefore(_,document.body.firstChild),_):null)}function p(_){let N=f();N&&(N.hidden=!_)}window.AdminReplayBar={ensure:f,setActive:p},document.addEventListener("admin-panel-rendered",f)})()});var Pt=ge(()=>{(function(){"use strict";let c=null;function f(g){window.AdminReplayBar&&window.AdminReplayBar.ensure();let R=document.getElementById("replayPauseBtn"),E=document.getElementById("replayResumeBtn"),C=document.getElementById("replayStopBtn"),x=document.getElementById("replayProgress"),P=(d,w)=>{d&&d.classList.toggle("hidden",!w)},k=g==="playing",b=g==="paused";P(R,k),P(E,b),P(C,k||b),P(x,k||b),!k&&!b&&x&&(x.textContent=""),window.AdminReplayBar&&window.AdminReplayBar.setActive(k||b)}function p(){c&&clearInterval(c),c=setInterval(async()=>{try{let g=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!g.ok)return;let R=await g.json(),E=document.getElementById("replayProgress");E&&(E.textContent=ServerI18n.t("replayingProgress").replace("{sent}",R.sent).replace("{total}",R.total)),f(R.state),R.state==="stopped"&&(clearInterval(c),c=null)}catch{}},500)}async function _(){try{await window.csrfFetch("/admin/replay/pause",{method:"POST"}),f("paused")}catch{window.showToast(window.ServerI18n.t("replayPauseFailed"),!1)}}async function N(){try{await window.csrfFetch("/admin/replay/resume",{method:"POST"}),f("playing")}catch{window.showToast(window.ServerI18n.t("replayResumeFailed"),!1)}}async function $(){try{await window.csrfFetch("/admin/replay/stop",{method:"POST"}),f("stopped"),c&&(clearInterval(c),c=null)}catch{window.showToast(window.ServerI18n.t("replayStopFailed"),!1)}}let L=null,A=null,M=0,D=null;function T(){[["replayPauseBtn",_],["replayResumeBtn",N],["replayStopBtn",$]].forEach(function([R,E]){let C=document.getElementById(R);C&&!C.dataset.replayCtrlsBound&&(C.addEventListener("click",E),C.dataset.replayCtrlsBound="1")})}async function y(){try{let g=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!g.ok)return;let R=await g.json();(R.state==="playing"||R.state==="paused")&&(f(R.state),p())}catch{}}window.AdminReplayControls={notifyStarted:function(){f("playing"),p()}},document.addEventListener("admin-panel-rendered",function(){T(),y()}),document.addEventListener("DOMContentLoaded",function(){setTimeout(T,800)})})()});var Rt=ge(()=>{(function(){"use strict";let c="sec-ratelimit",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(y){return String(y).replace(/[&<>"']/g,function(g){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[g]})},p=(y,g)=>ServerI18n.t(y,g),_=(y,g)=>{typeof showToast=="function"&&showToast(y,g)},N={viewer:{targets:["fire","fire_fingerprint","fire_global"],unitKey:"rlMaxMessages"},other:{targets:["api","admin","login","fire_admin"],unitKey:"rlMaxRequests"}},$={fire:"rlTargetViewer",fire_fingerprint:"rlTargetDevice",fire_global:"rlTargetRoom",api:"ratelimitScopeApiDesc",admin:"ratelimitScopeAdminDesc",login:"ratelimitScopeLoginDesc",fire_admin:"rlTargetTokenLane"},L=[10,30,60,300,3600];function A(y){return y>=3600&&y%3600===0?p("rlHours",{n:y/3600}):y>60&&y%60===0?p("rlMinutes",{n:y/60}):p("rlSeconds",{n:y})}function M(y){let g=N[y];return`
            <div class="admin-ratelimit-form" data-rl-form="${y}">
              <div class="admin-ratelimit-row-body admin-ratelimit-row-body--form">
                <label class="admin-ratelimit-field">
                  <span>${p("rlTargetLabel")}</span>
                  <select data-rl-target>
                    ${g.targets.map(R=>`<option value="${R}">${f(p($[R]))}</option>`).join("")}
                  </select>
                </label>
                <label class="admin-ratelimit-field">
                  <span>${p(g.unitKey)}</span>
                  <input type="number" step="1" inputmode="numeric" data-rl-limit />
                </label>
                <label class="admin-ratelimit-field">
                  <span>${p("rlPer")}</span>
                  <select data-rl-window>
                    ${L.map(R=>`<option value="${R}">${f(A(R))}</option>`).join("")}
                  </select>
                </label>
                <div class="admin-ratelimit-field admin-ratelimit-save-field">
                  <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save">${p("ratelimitSaveBtn")}</button>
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
            ${M("viewer")}
            <div class="admin-ratelimit-row-body admin-ratelimit-row-body--pace admin-ratelimit-row-body--next">
              <label class="admin-ratelimit-field">
                <span>${p("ratelimitCooldownLabel")}</span>
                <input type="number" min="0" max="10" step="0.5" inputmode="decimal" data-rl-cooldown />
              </label>
              <div class="admin-ratelimit-field admin-ratelimit-save-field">
                <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save-cooldown">${p("ratelimitSaveBtn")}</button>
              </div>
            </div>
            <div class="admin-ratelimit-row-body admin-ratelimit-row-body--pace admin-ratelimit-row-body--next">
              <label class="admin-ratelimit-field">
                <span>${p("ratelimitOnscreenMaxLabel")}</span>
                <input type="number" min="0" max="200" step="1" inputmode="numeric" data-rl-onscreen-max />
              </label>
              <label class="admin-ratelimit-field">
                <span>${p("ratelimitOnscreenModeLabel")}</span>
                <select data-rl-onscreen-mode>
                  <option value="drop">${p("ratelimitOnscreenModeDrop")}</option>
                  <option value="queue">${p("ratelimitOnscreenModeQueue")}</option>
                </select>
              </label>
              <div class="admin-ratelimit-field admin-ratelimit-save-field">
                <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save-onscreen">${p("ratelimitSaveBtn")}</button>
              </div>
            </div>
          </div>
        </div>

        <div class="hud-stats-strip">
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value" data-rl-sum-hits>\u2014</span>
            <span class="hud-stat-tile-label" data-rl-sum-hits-delta>${p("ratelimitCalculatingLabel")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-amber" data-rl-sum-viol>\u2014</span>
            <span class="hud-stat-tile-label" data-rl-sum-viol-rate>${p("ratelimitBlockRateLabel")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-crimson" data-rl-sum-locked>\u2014</span>
            <span class="hud-stat-tile-label">${p("ratelimitLoginLabel")} \xB7 ${p("ratelimitLockedHint")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-cyan" data-rl-sum-black>\u2014</span>
            <span class="hud-stat-tile-label">${p("ratelimitBlacklistHint")}</span>
          </div>
        </div>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="other">
          <summary class="admin-ui-page-title">${p("rlFoldOther")}</summary>
          <div class="admin-ratelimit-row">
            ${M("other")}
          </div>
        </details>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="ip">
          <summary class="admin-ui-page-title">
            <span>${p("rlFoldIp")}</span>
            <span class="admin-ratelimit-fold-count" data-rl-ip-summary></span>
          </summary>
          <div class="admin-ratelimit-ip-policy">
            <div class="admin-ratelimit-ip-form">
              <input type="text" data-rl-ip-input placeholder="${p("ratelimitIpInputPlaceholder")}" maxlength="43" autocomplete="off" spellcheck="false" />
              <select data-rl-ip-select aria-label="${p("ratelimitIpSelectAriaLabel")}">
                <option value="allowlist">${p("ratelimitAllowlistOption")}</option>
                <option value="denylist">${p("ratelimitDenylistOption")}</option>
              </select>
              <button type="button" class="admin-ui-action is-primary" data-rl-ip-add>${p("ratelimitIpAddBtn")}</button>
            </div>
            <div class="admin-ratelimit-ip-error" data-rl-ip-error hidden></div>
            <div class="admin-ratelimit-ip-lists">
              <div class="admin-ratelimit-ip-col" data-rl-ip-col="allowlist">
                <div class="admin-ratelimit-ip-col-head">
                  <span class="lbl">${p("ratelimitAllowlistOption")}</span>
                  <span class="cnt" data-rl-ip-allow-count>0</span>
                </div>
                <div class="admin-ratelimit-ip-col-body" data-rl-ip-body="allowlist">
                  <div class="admin-ratelimit-vfeed-empty">${p("ratelimitNoEntriesYet",{list:p("ratelimitAllowlistName")})}</div>
                </div>
              </div>
              <div class="admin-ratelimit-ip-col" data-rl-ip-col="denylist">
                <div class="admin-ratelimit-ip-col-head">
                  <span class="lbl">${p("ratelimitDenylistOption")}</span>
                  <span class="cnt" data-rl-ip-deny-count>0</span>
                </div>
                <div class="admin-ratelimit-ip-col-body" data-rl-ip-body="denylist">
                  <div class="admin-ratelimit-vfeed-empty">${p("ratelimitNoEntriesYet",{list:p("ratelimitDenylistName")})}</div>
                </div>
              </div>
            </div>
          </div>
        </details>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="blocked">
          <summary class="admin-ui-page-title">
            <span>${p("rlFoldBlocked")}</span>
            <span class="admin-ratelimit-fold-count" data-rl-vcount></span>
          </summary>
          <div class="admin-ratelimit-suggestions" data-rl-suggestions></div>
          <div class="admin-ratelimit-violations">
            <div class="admin-ratelimit-vfeed-table">
              <div class="admin-ratelimit-vfeed-row is-head">
                <span>${p("uiColTime")}</span><span>${p("rlTargetLabel")}</span><span>IP</span>
              </div>
              <div class="admin-ratelimit-vfeed-body" data-rl-vbody>
                <div class="admin-ratelimit-vfeed-empty">${p("ratelimitNoViolationsYet")}</div>
              </div>
            </div>
          </div>
        </details>

        <div class="admin-ratelimit-footer">
          <button type="button" class="admin-ui-action admin-rl-footer-action" data-rl-action="reset">${p("ratelimitResetBtn")}</button>
        </div>
      </div>`}function T(y){let g={},R={},E=!1,C=0,x=Array.from(y.querySelectorAll("[data-rl-form]")),P=h=>({target:h.querySelector("[data-rl-target]"),limit:h.querySelector("[data-rl-limit]"),window:h.querySelector("[data-rl-window]"),current:h.querySelector("[data-rl-current]"),barWrap:h.querySelector("[data-rl-bar-wrap]"),bar:h.querySelector("[data-rl-bar]"),spark:h.querySelector("[data-rl-spark]")}),k=h=>p($[h]||h);function b(h){let S=P(h);S.window.disabled=S.limit.value.trim()!==""&&Number(S.limit.value)===0}function d(h){let S=P(h),U=g[S.target.value];if(U){if(S.limit.min=U.min,S.limit.max=U.max,S.limit.value=U.limit,S.window.querySelectorAll("option[data-rl-custom]").forEach(H=>H.remove()),!S.window.querySelector(`option[value="${U.window}"]`)){let H=document.createElement("option");H.value=String(U.window),H.textContent=A(U.window),H.dataset.rlCustom="1",S.window.appendChild(H)}S.window.value=String(U.window),b(h)}}function w(h){let S=P(h),U=R[S.target.value],H=U&&U.hits||0,W=U&&U.violations||0;S.current.textContent=U?p("ratelimitHitsViolations",{hits:H.toLocaleString(),viol:W.toLocaleString()}):"\u2014",S.barWrap.hidden=H+W===0,S.bar.style.width=H+W===0?"0":(W/(H+W)*100).toFixed(1)+"%",v(S.spark,U&&(U.bucket_history||U.history))}function v(h,S){if(!h)return;let U=96,H=24,W=Array.isArray(S)&&S.length?S.slice(-24):new Array(24).fill(0),Z=Math.max(1,...W),ee=U/Math.max(1,W.length-1),ae=W.map((ue,Ie)=>`${(Ie*ee).toFixed(1)},${(H-2-ue/Z*(H-4)).toFixed(1)}`).join(" "),le=h.querySelector("polyline");le&&le.setAttribute("points",ae)}async function l(){let h=C;try{let S=await fetch("/admin/ratelimit/config",{credentials:"same-origin"});if(!S.ok)return;let U=await S.json();if(h!==C){await l();return}g=U&&U.scopes||{},x.forEach(d)}catch{}}let i=!1;async function s(){if(i)return;i=!0;let h=null;try{let Z=await fetch("/admin/metrics",{credentials:"same-origin"});Z.ok&&(h=await Z.json())}catch{}finally{i=!1}let S=h&&h.rate_limits;if(R=S||{},x.forEach(w),!h)return;u(),o(h.recent_violations);let U=y.querySelector("[data-rl-sum-viol]"),H=y.querySelector("[data-rl-sum-viol-rate]"),W=y.querySelector("[data-rl-sum-locked]");if(S&&S.totals){let Z=S.totals.hits||0,ee=S.totals.violations||0;U&&(U.textContent=ee.toLocaleString()),H&&(H.textContent=Z+ee>0?p("ratelimitBlockRateValue",{rate:(ee/(Z+ee)*100).toFixed(1)}):"\u2014"),W&&(W.textContent=p("ratelimitLockedSources",{n:(S.totals.locked_sources||0).toLocaleString()}))}else U&&(U.textContent="\u2014"),H&&(H.textContent="\u2014"),W&&(W.textContent="\u2014")}async function t(){try{let h=window.AdminBootstrap;h&&typeof h.primeBootstrap=="function"&&await h.primeBootstrap();let S=h&&h.bootstrapSection?h.bootstrapSection("history_stats"):null,U=h&&h.bootstrapSection?h.bootstrapSection("blacklist"):null,[H,W]=await Promise.all([S?null:fetch("/admin/history?hours=24&limit=1",{credentials:"same-origin"}),U?null:fetch("/admin/blacklist/get",{credentials:"same-origin"})]),Z=S||(H&&H.ok?await H.json():null);if(Z){let ae=y.querySelector("[data-rl-sum-hits]"),le=y.querySelector("[data-rl-sum-hits-delta]");ae&&(ae.textContent=(Z.stats&&Z.stats.last_24h||0).toLocaleString()),le&&(le.textContent=p("ratelimitSumTotal",{n:(Z.stats&&Z.stats.total||0).toLocaleString()}))}let ee=U||(W&&W.ok?await W.json():null);if(ee){let ae=Array.isArray(ee)?ee:ee.entries||ee.keywords||[],le=y.querySelector("[data-rl-sum-black]");le&&(le.textContent=ae.length?p("ratelimitCountUnit",{n:ae.length}):"0")}}catch{}}function o(h){let S=y.querySelector("[data-rl-vbody]"),U=y.querySelector("[data-rl-vcount]");if(!S)return;let H=Array.isArray(h)?h:[];if(U&&(U.textContent=H.length?String(H.length):""),H.length===0){S.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${p("ratelimitNoViolationsYet")}</div>`;return}let W=ee=>String(ee).padStart(2,"0"),Z=ee=>{let ae=new Date(ee*1e3);return`${W(ae.getHours())}:${W(ae.getMinutes())}:${W(ae.getSeconds())}`};S.innerHTML=H.slice(0,30).map(ee=>`
        <div class="admin-ratelimit-vfeed-row">
          <span class="admin-ratelimit-vfeed-time">${Z(ee.ts)}</span>
          <span class="admin-ratelimit-vfeed-scope">${f(k(ee.scope||""))}</span>
          <span class="admin-ratelimit-vfeed-ip">${f(ee.ip||"")}</span>
        </div>
      `).join("")}function u(){let h=y.querySelector("[data-rl-suggestions]");if(h&&(h.innerHTML=Object.keys($).map(S=>{let U=R[S],H=U&&U.suggestion;if(!H)return"";let W=p("ratelimitSuggestDetail",{p95:Number(H.p95_per_second||0).toFixed(2),limit:U.limit||"\u2014",window:U.window||"\u2014",suggLimit:H.suggested_limit,suggWindow:H.suggested_window});return`
          <div class="admin-ratelimit-suggest" data-rl-suggest="${S}">
            <span class="admin-ratelimit-suggest-icon" aria-hidden="true">\u25B2</span>
            <span class="admin-ratelimit-suggest-body">
              <span class="admin-ratelimit-suggest-title">${f(k(S))}</span>
              <span class="admin-ratelimit-suggest-detail">${f(W)}</span>
            </span>
            <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="apply-suggest" data-rl-apply="${S}" data-rl-suggest-limit="${Number(H.suggested_limit)}" data-rl-suggest-window="${Number(H.suggested_window)}">${p("ratelimitApplySuggestBtn")}</button>
          </div>`}).join(""),h.children.length&&!E)){E=!0;let S=h.closest("details");S&&(S.open=!0)}}async function r(h,S,U,H){h.disabled=!0;try{let W=await window.csrfFetch("/admin/ratelimit/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scope:S,limit:U,window:H})});if(W.ok){let ee=await W.json();return C+=1,g[S]=Object.assign({},g[S],{limit:ee.limit,window:ee.window,saved:!0}),ee.persisted===!1?_(p("rlNotPersisted"),!1):_(p("ratelimitPaceSavedToast"),!0),!0}let Z=await W.clone().json().catch(()=>({}));_(p("ratelimitApplyFailedToast",{msg:Z&&Z.error||`HTTP ${W.status}`}),!1)}catch{_(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{h.disabled=!1}return!1}let e={cooldown:y.querySelector("[data-rl-cooldown]"),max:y.querySelector("[data-rl-onscreen-max]"),mode:y.querySelector("[data-rl-onscreen-mode]")};async function n(){try{let h=await fetch("/get_settings",{credentials:"same-origin"});if(h.ok){let S=(await h.json()).ViewerFireCooldownSec;e.cooldown&&Array.isArray(S)&&(e.cooldown.value=S[1])}}catch{}try{let h=await fetch("/admin/api/onscreen-limits",{credentials:"same-origin"});if(h.ok){let S=await h.json();e.max&&(e.max.value=S.max_onscreen_danmu),e.mode&&(e.mode.value=S.overflow_mode),a()}}catch{}}function a(){!e.max||!e.mode||(e.mode.disabled=Number(e.max.value)===0)}e.max&&e.max.addEventListener("input",a);async function m(h,S,U){h.disabled=!0;try{let H=await window.csrfFetch(S,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(U)});if(H.ok)_(p("ratelimitPaceSavedToast"),!0);else{let W=await H.clone().json().catch(()=>({}));_(p("ratelimitApplyFailedToast",{msg:W&&W.error||`HTTP ${H.status}`}),!1)}}catch{_(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{h.disabled=!1}}y.addEventListener("click",async h=>{let S=h.target.closest("[data-rl-action]");if(!S)return;let U=S.dataset.rlAction;if(U==="save"){let H=S.closest("[data-rl-form]"),W=P(H),Z=W.limit.value.trim(),ee=Number(Z),ae=parseInt(W.window.value,10);if(Z===""||!Number.isInteger(ee)||ee<0||!Number.isFinite(ae)){_(p("ratelimitInvalidInputToast"),!1);return}let le=g[W.target.value];if(le&&(ee<le.min||ee>le.max)){_(p("rlOutOfRange",{min:le.min,max:le.max}),!1);return}await r(S,W.target.value,ee,ae)&&(d(H),s());return}if(U==="apply-suggest"){let H=S.dataset.rlApply,W=parseInt(S.dataset.rlSuggestLimit,10),Z=parseInt(S.dataset.rlSuggestWindow,10);if(!H||!Number.isFinite(W)||!Number.isFinite(Z))return;let ee=g[H];if(ee&&(W<ee.min||W>ee.max)){_(p("rlOutOfRange",{min:ee.min,max:ee.max}),!1);return}await r(S,H,W,Z)&&(x.forEach(ae=>{P(ae).target.value===H&&d(ae)}),s());return}if(U==="save-cooldown"){let H=parseFloat(e.cooldown&&e.cooldown.value);if(!Number.isFinite(H)||H<0||H>10){_(p("ratelimitInvalidInputToast"),!1);return}await m(S,"/admin/update",{type:"ViewerFireCooldownSec",value:H,index:1});return}if(U==="save-onscreen"){let H=e.max?e.max.value.trim():"",W=Number(H);if(H===""||!Number.isInteger(W)||W<0||W>200){_(p("ratelimitInvalidInputToast"),!1);return}await m(S,"/admin/api/onscreen-limits",{max_onscreen_danmu:W,overflow_mode:e.mode&&e.mode.value==="queue"?"queue":"drop"});return}if(U==="reset"){S.disabled=!0;try{let H=await window.csrfFetch("/admin/ratelimit/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(H.ok){let W=await H.json();C+=1,g=W&&W.scopes||g,x.forEach(d),s(),W&&W.persisted===!1?_(p("rlNotPersisted"),!1):_(p("ratelimitResetDoneToast"),!0)}else _(p("ratelimitApplyFailedToast",{msg:`HTTP ${H.status}`}),!1)}catch{_(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{S.disabled=!1}}}),y.addEventListener("change",h=>{let S=h.target.closest&&h.target.closest("[data-rl-form]");!S||!h.target.matches("[data-rl-target]")||(d(S),w(S),s())}),y.addEventListener("input",h=>{let S=h.target.closest&&h.target.closest("[data-rl-form]");S&&h.target.matches("[data-rl-limit]")&&b(S)});let B=/^([0-9a-f:.]+)(\/\d{1,3})?$/i,I={allowlist:[],denylist:[]},F={input:y.querySelector("[data-rl-ip-input]"),select:y.querySelector("[data-rl-ip-select]"),addBtn:y.querySelector("[data-rl-ip-add]"),summary:y.querySelector("[data-rl-ip-summary]"),error:y.querySelector("[data-rl-ip-error]"),allowCount:y.querySelector("[data-rl-ip-allow-count]"),denyCount:y.querySelector("[data-rl-ip-deny-count]"),allowBody:y.querySelector('[data-rl-ip-body="allowlist"]'),denyBody:y.querySelector('[data-rl-ip-body="denylist"]')};function K(h){if(F.error){if(!h){F.error.hidden=!0,F.error.textContent="";return}F.error.hidden=!1,F.error.textContent=h}}function z(h){let S=h==="allowlist"?F.allowBody:F.denyBody,U=h==="allowlist"?F.allowCount:F.denyCount;if(!S||!U)return;let H=Array.isArray(I[h])?I[h]:[];if(U.textContent=String(H.length),H.length===0){let W=ServerI18n.t(h==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName");S.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${ServerI18n.t("ratelimitNoEntriesYet",{list:W})}</div>`;return}S.innerHTML=H.map(W=>{let Z=ServerI18n.t("ratelimitRemoveEntryTitle",{entry:f(W)});return`
        <div class="admin-ratelimit-ip-chip" data-rl-ip-entry="${f(W)}">
          <span class="admin-ratelimit-ip-chip-cidr">${f(W)}</span>
          <button type="button" class="admin-ratelimit-ip-chip-remove" data-rl-ip-remove="${f(W)}" data-rl-ip-remove-kind="${h}" title="${Z}" aria-label="${Z}">\xD7</button>
        </div>
      `}).join("")}function se(){if(z("allowlist"),z("denylist"),F.summary){let h=(I.allowlist||[]).length,S=(I.denylist||[]).length;F.summary.textContent=ServerI18n.t("ratelimitIpCounts",{allow:h,deny:S})}}async function G(){try{let h=await fetch("/admin/ratelimit/ip-rules",{credentials:"same-origin"});if(!h.ok){F.summary&&(F.summary.textContent=ServerI18n.t("ratelimitLoadFailedStatus",{status:h.status}));return}let S=await h.json();S&&typeof S=="object"&&(I={allowlist:Array.isArray(S.allowlist)?S.allowlist:[],denylist:Array.isArray(S.denylist)?S.denylist:[]},se())}catch{F.summary&&(F.summary.textContent=ServerI18n.t("ratelimitNetworkError"))}}async function q(h,{toastLabel:S}={}){try{let U=await window.csrfFetch("/admin/ratelimit/ip-rules",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(h)});if(U.ok){let Z=await U.json();return I={allowlist:Array.isArray(Z.allowlist)?Z.allowlist:[],denylist:Array.isArray(Z.denylist)?Z.denylist:[]},se(),K(""),S&&typeof showToast=="function"&&showToast(S,!0),!0}let H=await U.json().catch(()=>({})),W=H&&H.error||`HTTP ${U.status}`;return K(W),!1}catch{return K(ServerI18n.t("ratelimitNetworkError")),!1}}F.addBtn&&F.addBtn.addEventListener("click",async()=>{if(!F.input||!F.select)return;let h=(F.input.value||"").trim();if(!h){K(ServerI18n.t("ratelimitIpRequiredError"));return}if(!B.test(h)){K(ServerI18n.t("ratelimitIpFormatError"));return}let S=F.select.value==="denylist"?"denylist":"allowlist",U=Array.from(new Set([...I[S]||[],h]));await q({[S]:U},{toastLabel:ServerI18n.t("ratelimitToastAdded",{list:ServerI18n.t(S==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:h})})&&(F.input.value="")}),F.input&&(F.input.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),F.addBtn&&F.addBtn.click())}),F.input.addEventListener("input",()=>{F.error&&!F.error.hidden&&K("")})),y.addEventListener("click",async h=>{let S=h.target.closest("[data-rl-ip-remove]");if(!S)return;let U=S.dataset.rlIpRemove,H=S.dataset.rlIpRemoveKind==="denylist"?"denylist":"allowlist",W=(I[H]||[]).filter(Z=>Z!==U);await q({[H]:W},{toastLabel:ServerI18n.t("ratelimitToastRemoved",{list:ServerI18n.t(H==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:U})})}),G(),l(),n(),document.addEventListener("admin-undo-applied",({detail:h})=>{h&&h.area==="style"&&document.body.contains(y)&&n()}),s(),t()}document.addEventListener("admin-panel-rendered",()=>{let y=document.getElementById("settings-grid");y&&!document.getElementById(c)&&y.insertAdjacentHTML("beforeend",D())}),document.addEventListener("admin-route-applied",({detail:y})=>{if(y.route!=="moderation"||y.leaf!=="ratelimit")return;let g=document.getElementById(c);!g||g.dataset.bound||(g.dataset.bound="1",T(g))})})()});var qt=ge(()=>{(function(){"use strict";let c="sec-viewer-theme",f="danmu.viewerTheme.v1",p=[{id:"default",nameKey:"viewerThemePresetDefaultName",bg:"#050910",primary:"#7DD3FC",hero:"#FCD34D",mode:"dark",font:"Zen Kaku Gothic New"},{id:"daylight",nameKey:"viewerThemePresetDaylightName",bg:"#F8FAFC",primary:"#0284C7",hero:"#D97706",mode:"light",font:"Zen Kaku Gothic New"},{id:"cinema",nameKey:"viewerThemePresetCinemaName",bg:"#0A0A0F",primary:"#FBBF24",hero:"#FCD34D",mode:"dark",font:"Chakra Petch"},{id:"retro",nameKey:"viewerThemePresetRetroName",bg:"#1A1511",primary:"#FB923C",hero:"#FDE68A",mode:"dark",font:"Bebas Neue"}];function _(){return`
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
      </details>`}let N=/^#[0-9a-f]{6}$/i,$=/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i;function L(T){return String(T??"").replace(/[&<>"']/g,y=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[y])}function A(T){let y={};return!T||typeof T!="object"||(["bg","primary","hero"].forEach(g=>{typeof T[g]=="string"&&N.test(T[g])&&(y[g]=T[g])}),(T.mode==="dark"||T.mode==="light")&&(y.mode=T.mode),typeof T.font=="string"&&/^[\w .-]{1,64}$/.test(T.font)&&(y.font=T.font),(T.logo===null||typeof T.logo=="string"&&$.test(T.logo))&&(y.logo=T.logo)),y}function M(T){let y={...p[0],logo:null};try{let m=localStorage.getItem(f);m&&(y={...y,...A(JSON.parse(m))})}catch{}let g=window.DANMU_CONFIG?.hasEventLogo?"/admin/logo":null,R=!1,E="default";function C(){try{localStorage.setItem(f,JSON.stringify(y))}catch{}}function x(m){let B=/^#?([0-9a-f]{6})$/i.exec(m);if(!B)return[0,0,0];let I=parseInt(B[1],16);return[I>>16&255,I>>8&255,I&255]}function P([m,B,I]){let F=[m,B,I].map(K=>(K/=255,K<=.03928?K/12.92:Math.pow((K+.055)/1.055,2.4)));return .2126*F[0]+.7152*F[1]+.0722*F[2]}function k(m,B){let I=P(x(m)),F=P(x(B)),[K,z]=I>F?[I,F]:[F,I];return(K+.05)/(z+.05)}function b(m){return m>=7?{label:"AAA",cls:"is-good"}:m>=4.5?{label:"AA",cls:"is-ok"}:m>=3?{label:"AA/LG",cls:"is-meh"}:{label:"FAIL",cls:"is-fail"}}function d(){let m=T.querySelector("[data-vt-presets]");m.innerHTML="",p.forEach(B=>{let I=document.createElement("button");I.type="button",I.className="admin-vt-preset"+(E===B.id?" is-active":""),I.innerHTML=`
          <div class="swatch" style="background:${B.bg}">
            <span style="background:${B.primary}"></span>
            <span style="background:${B.hero}"></span>
          </div>
          <div class="name">${ServerI18n.t(B.nameKey)}</div>
          <div class="mode">${ServerI18n.t(B.mode==="dark"?"lbDark":"lbLight")}</div>
        `,I.addEventListener("click",()=>{y={...y,...B},E=B.id,C(),a()}),m.appendChild(I)})}function w(){T.querySelectorAll("[data-vt-mode-btn]").forEach(m=>{m.classList.toggle("is-active",y.mode===m.dataset.vtModeBtn)})}function v(){let m=T.querySelector("[data-vt-colors]"),B=y.mode==="dark"?"#F8FAFC":"#0F172A",I=[{key:"bg",label:ServerI18n.t("viewerThemeColorLabelBg"),en:"BG",vs:B,vsLbl:ServerI18n.t("viewerThemeColorLabelText")},{key:"primary",label:ServerI18n.t("viewerThemeColorLabelPrimary"),en:"PRIMARY",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")},{key:"hero",label:ServerI18n.t("viewerThemeColorLabelHero"),en:"HERO",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")}];m.innerHTML=I.map(F=>{let K=k(y[F.key],F.vs),z=b(K),se=L(y[F.key]);return`
          <div class="admin-vt-color-row">
            <div class="swatch" style="background:${se}"></div>
            <div class="meta">
              <div class="top">
                <span class="label">${F.label}</span>
                <span class="grade ${z.cls}">${z.label} ${K.toFixed(1)}</span>
              </div>
              <div class="bottom">
                <input type="color" value="${se}" data-vt-color="${F.key}" />
                <input type="text" value="${se}" data-vt-hex="${F.key}" spellcheck="false" />
                <span class="vs">${ServerI18n.t("vtVs",{name:F.vsLbl})}</span>
              </div>
            </div>
          </div>`}).join("")}function l(){let m=T.querySelector("[data-vt-logo-preview]"),B=T.querySelector(".hint-empty"),I=T.querySelector("[data-vt-logo-actions]");T.querySelector("[data-vt-logo-publish]").hidden=!y.logo,T.querySelector("[data-vt-logo-input]").disabled=R,I.querySelector("[data-vt-logo-remove]").textContent=ServerI18n.t(y.logo?"eventLogoDiscard":"viewerThemeLogoRemove"),I.querySelectorAll("button").forEach(F=>{F.disabled=R}),y.logo||g?(m.src=y.logo||g,m.hidden=!1,B.style.display="none",I.hidden=!1):(m.hidden=!0,B.style.display="",I.hidden=!0)}function i(){let m=T.querySelector("[data-vt-font]");m.value=y.font;let B=T.querySelector("[data-vt-font-specimen]");B.style.fontFamily=y.font}function s(){let m=y.mode==="dark"?"#F8FAFC":"#0F172A",B=F=>ServerI18n.t("vtContrastPair",{a:ServerI18n.t(F),b:ServerI18n.t("viewerThemeColorLabelBg")}),I=[{lbl:B("viewerThemeColorLabelText"),ratio:k(m,y.bg)},{lbl:B("viewerThemeColorLabelPrimary"),ratio:k(y.primary,y.bg)},{lbl:B("viewerThemeColorLabelHero"),ratio:k(y.hero,y.bg)}];T.querySelector("[data-vt-contrast]").innerHTML=I.map(F=>{let K=b(F.ratio);return`<span class="vt-contrast-chip ${K.cls}">${F.lbl}\uFF1A${K.label} ${F.ratio.toFixed(1)}</span>`}).join("")}function t(){let m=T.querySelector("[data-vt-stage]"),B=y.mode==="dark"?"#F8FAFC":"#0F172A";m.style.setProperty("--vt-bg",y.bg),m.style.setProperty("--vt-primary",y.primary),m.style.setProperty("--vt-hero",y.hero),m.style.setProperty("--vt-fg",B),m.style.fontFamily=y.font;let I=T.querySelector("[data-vt-preview-logo]");if(y.logo||g){let F=document.createElement("img");F.src=y.logo||g,F.style.maxHeight="40px",I.replaceChildren(F)}else I.textContent="Danmu Fire"}let o=window.__adminCtx?.getSettings?.(),u=o?.ViewerThemeMode?.[1]||"auto",r=o?.ViewerLangMode?.[1]||"auto";document.addEventListener("admin-undo-applied",async({detail:m})=>{if(!(!m||m.area!=="style"||!document.body.contains(T)))try{let B=await(await fetch("/get_settings",{credentials:"same-origin"})).json();u=B?.ViewerThemeMode?.[1]||"auto",r=B?.ViewerLangMode?.[1]||"auto",e()}catch{}});function e(){T.querySelectorAll("[data-vt-theme-btn]").forEach(m=>{m.classList.toggle("is-active",m.dataset.vtThemeBtn===u)}),T.querySelectorAll("[data-vt-lang-btn]").forEach(m=>{m.classList.toggle("is-active",m.dataset.vtLangBtn===r)})}async function n(m,B){if(window.csrfFetch)try{let I=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:m,value:B,index:1})});if(!I.ok)throw new Error(I.status);window.showToast&&window.showToast(`${m} = ${B}`,!0)}catch(I){console.warn("[admin-viewer-theme] force-mode update failed:",I),window.showToast&&window.showToast(ServerI18n.t("viewerThemeForceUpdateFailed",{field:m}),!1)}}function a(){d(),w(),v(),l(),i(),s(),t(),e()}T.addEventListener("input",m=>{if(m.target.matches("[data-vt-color]")){let B=m.target.dataset.vtColor;N.test(m.target.value)&&(y[B]=m.target.value,E="custom",C(),a())}else if(m.target.matches("[data-vt-hex]")){let B=m.target.dataset.vtHex;/^#[0-9a-f]{6}$/i.test(m.target.value)&&(y[B]=m.target.value,E="custom",C(),a())}else m.target.matches("[data-vt-font]")&&(y.font=m.target.value,C(),a())}),T.addEventListener("change",m=>{if(m.target.matches("[data-vt-logo-input]")){let B=m.target.files&&m.target.files[0];if(!B)return;if(B.size>500*1024){typeof showToast=="function"&&showToast("Logo \u2264 500 KB",!1);return}let I=new FileReader;I.onload=()=>{m.target.files?.[0]===B&&(y.logo=String(I.result||""),C(),a())},I.readAsDataURL(B)}}),T.addEventListener("click",async m=>{let B=m.target.closest("[data-vt-mode-btn]");if(B){y.mode=B.dataset.vtModeBtn,E="custom",C(),a();return}let I=m.target.closest("[data-vt-theme-btn]");if(I){u=I.dataset.vtThemeBtn,e(),n("ViewerThemeMode",u);return}let F=m.target.closest("[data-vt-lang-btn]");if(F){r=F.dataset.vtLangBtn,e(),n("ViewerLangMode",r);return}let K=m.target.closest("[data-vt-logo-remove], [data-vt-logo-publish]");if(K){if(R)return;let G=K.hasAttribute("data-vt-logo-publish");if(!G&&y.logo){y.logo=null,T.querySelector("[data-vt-logo-input]").value="",C(),a();return}R=!0,l();try{let q={method:G?"POST":"DELETE"};if(G){let[U,H]=y.logo.split(","),W=U.slice(5,U.indexOf(";")),Z=Uint8Array.from(atob(H),ee=>ee.charCodeAt(0));q.body=new FormData,q.body.append("logo",new Blob([Z],{type:W}),"logo")}let h=await window.csrfFetch("/admin/logo",q),S=await h.json();if(!h.ok)throw new Error(S.error||ServerI18n.t("updateFailed"));g=G?"/admin/logo?v="+Date.now():null,window.DANMU_CONFIG.hasEventLogo=G,y.logo=null,T.querySelector("[data-vt-logo-input]").value="",C(),window.showToast(ServerI18n.t(G?"eventLogoPublished":"viewerThemeLogoRemoved"))}catch(q){window.showToast(q.message||ServerI18n.t("updateFailed"),!1)}finally{R=!1,a()}return}let z=m.target.closest("[data-vt-device-btn]");if(z){T.querySelectorAll("[data-vt-device-btn]").forEach(G=>G.classList.toggle("is-active",G===z)),T.querySelector("[data-vt-frame]").dataset.device=z.dataset.vtDeviceBtn;return}let se=m.target.closest("[data-vt-action]");se&&se.dataset.vtAction==="reset"&&(y={...p[0],logo:null},E="default",C(),a())}),a()}document.addEventListener("click",function(T){let y=T.target.closest("[data-vt-jump]");if(!y)return;let g=y.dataset.vtJump;if(g){T.preventDefault();try{location.hash="#/"+g}catch{}}});function D(){let T=document.getElementById("settings-grid");if(!T||document.getElementById(c))return;T.insertAdjacentHTML("beforeend",_());let y=document.getElementById(c);y&&M(y)}document.addEventListener("admin-route-mount",({detail:T})=>{T.route==="viewer"&&D()})})()});var Ot=ge(()=>{(function(){"use strict";let c="sec-system-overview";function f(){return`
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
      </div>`}function p(D){let T=Math.floor(D/86400),y=Math.floor(D%86400/3600),g=Math.floor(D%3600/60);return T>0?`${T}d ${String(y).padStart(2,"0")}h ${String(g).padStart(2,"0")}m`:y>0?`${y}h ${String(g).padStart(2,"0")}m`:`${g}m ${String(D%60).padStart(2,"0")}s`}function _(D,T,y){let g=document.querySelector(`[data-m="${D}"]`);if(!g)return;let R=g.querySelector("[data-m-v]");R&&(R.textContent=T);let E=g.querySelector("[data-m-sub]");E&&(E.textContent=y||"")}function N(D){let T=document.querySelector("[data-soh-banner-dot]"),y=document.querySelector("[data-soh-banner-title]"),g=document.querySelector("[data-soh-chip]"),E=!(D.queue_size!=null&&D.queue_capacity!=null&&D.queue_size>=D.queue_capacity);g&&g.classList.toggle("is-warn",!E),T&&T.classList.toggle("is-warn",!E),y&&(y.textContent=E?ServerI18n.t("sohAllHealthy"):ServerI18n.t("sohOneUnhealthy"))}function $(){(async()=>{try{let y=await window.csrfFetch("/admin/metrics");if(!y.ok)return;let g=await y.json(),R=d=>Array.isArray(d)&&d.length?d[d.length-1]:null,E=g.server_started_at?Math.max(0,Math.floor(Date.now()/1e3-g.server_started_at)):0;_("uptime",E>0?p(E):"\u2014","");let C=null;try{let d=await fetch("/admin/audience/stats",{credentials:"same-origin"});d.ok&&(C=(await d.json()).total_live)}catch{}let x=g.ws_clients??0;_("conn",String(x+(C||0)),C==null?ServerI18n.t("sohConnOverlaysOnly",{n:x}):ServerI18n.t("sohConnBreakdown",{overlays:x,viewers:C}));let P=R(g.mem_series||[]),k=g.mem_total_mb?(g.mem_total_mb/1024).toFixed(0):null;_("ram",P!=null?`${Number(P).toFixed(0)}%`:"\u2014",k?ServerI18n.t("sohMemorySub",{total:k}):"");let b=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"?";_("ver",`v${b}`,ServerI18n.t("sohVersionSub")),N(g)}catch{}})();let D=document.getElementById(c);if(!D)return;let T=()=>{let y=window.AdminThemeSwitcher&&window.AdminThemeSwitcher.getMode()||"auto";D.querySelectorAll("[data-soh-mode]").forEach(g=>{let R=g.dataset.sohMode===y;g.classList.toggle("is-active",R),g.setAttribute("aria-pressed",R?"true":"false")})};T(),document.addEventListener("admin:theme-mode",T),D.addEventListener("click",function(y){let g=y.target.closest("[data-soh-mode]");if(g){window.AdminThemeSwitcher&&window.AdminThemeSwitcher.setMode(g.dataset.sohMode),T();return}let R=y.target.closest("[data-soh-action]");if(!(!R||R.disabled)){if(R.dataset.sohAction==="copy-url"){let E=document.getElementById("sysoPublicUrl")?.textContent||"";window.AdminUtils.copyText(E);return}if(R.dataset.sohAction==="show-qr"){let E=D.querySelector("[data-soh-qr]");if(!E)return;if(!E.hidden){E.hidden=!0;return}fetch("/admin/qr/public",{credentials:"same-origin"}).then(C=>C.ok?C.json():Promise.reject(C)).then(C=>{L(D,C),E.innerHTML=C.svg,E.hidden=!1}).catch(()=>window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1))}}}),A(D)}function L(D,T){let y=D.querySelector("#sysoPublicUrl"),g=D.querySelector("[data-soh-urlwarn]");y&&T&&T.url&&(y.textContent=T.url),g&&(g.hidden=!(T&&T.source==="unavailable"),g.textContent=T&&T.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:T.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}function A(D){fetch("/admin/qr/public",{credentials:"same-origin"}).then(T=>T.ok?T.json():null).then(T=>{T&&L(D,T)}).catch(()=>{})}function M(){let D=document.getElementById("settings-grid");!D||document.getElementById(c)||(D.insertAdjacentHTML("beforeend",f()),window.ServerI18n.bindLanguageSelector(),$())}document.addEventListener("admin-route-applied",({detail:D})=>{D.route==="system"&&D.leaf==="overview"&&M()})})()});var Ht=ge(()=>{(function(){"use strict";let c="sec-polls",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function($){return String($).replace(/[&<>"']/g,function(L){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[L]})};function p(){return`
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
  `}function _(){let $=document.getElementById("sec-polls");if(!$)return;let L=$.querySelector("[data-poll-queue]"),A=$.querySelector("[data-poll-editor]"),M=$.querySelector("[data-poll-view-builder]"),D=$.querySelector("[data-poll-view-live]"),T=$.querySelector("[data-poll-view-results]"),y="danmu.adminPollQueue.v2";function g(){return"q_"+Math.random().toString(36).slice(2,8)}function R(){return"o_"+Math.random().toString(36).slice(2,6)}function E(X){return{id:R(),label:""}}function C(){return{id:g(),text:"",timer:90,image_url:"",server_q_id:"",options:[E("A"),E("B")]}}let x=null,P="builder",k=null,b=0,d=!1,w="danmu.poll.autoAdvance";function v(X){d=X;try{X?sessionStorage.setItem(w,e.pollId):sessionStorage.removeItem(w)}catch{}}let l=!1,i=null,s=[];try{let X=localStorage.getItem(y);if(X){let te=JSON.parse(X);Array.isArray(te)?s=te:te&&Array.isArray(te.queue)&&(s=te.queue)}}catch{}(!Array.isArray(s)||s.length===0)&&(s=[C()]),s.forEach(X=>{typeof X.image_url!="string"&&(X.image_url=""),typeof X.server_q_id!="string"&&(X.server_q_id="")});let t=s[0].id,o="manual",u=null,r=null,e={pollId:"",active:!1,currentIndex:-1,statusTimer:null};function n(){try{localStorage.setItem(y,JSON.stringify({queue:s,activeId:t,mode:o}))}catch{}}function a(X){return s.find(te=>te.id===X)}function m(X,te){let re=a(X);re&&Object.assign(re,te)}function B(X,te,re){let oe=X.slice(),[me]=oe.splice(te,1);return oe.splice(re,0,me),oe}function I(){L.innerHTML="",s.forEach((X,te)=>{let re=document.createElement("div");re.className="admin-poll-qrow",X.id===t&&re.classList.add("is-active");let oe=e.active&&e.currentIndex===te;oe&&re.classList.add("is-running"),re.dataset.qid=X.id,re.draggable=!0;let me=!!X.image_url;re.innerHTML=`
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">\u22EE\u22EE</span>
            <span class="idx">${te+1}</span>
            <div class="info">
              <div class="text">${f(X.text||ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount",{n:X.options.length})} \xB7 ${X.timer===0?ServerI18n.t("pollBuilderNoTimeLimit"):X.timer+"s"} \xB7 ${me?ServerI18n.t("pollBuilderHasImage"):ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${oe?'<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">\u25CF '+ServerI18n.t("uiLive")+"</span>":X.id===t?`<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>`:""}
          `,L.appendChild(re)})}function F(){let X=a(t)||s[0];if(!X){A.innerHTML="";return}let te=s.indexOf(X);A.innerHTML=`
          <div class="admin-poll-edit-head">
            <span class="idx">${te+1}</span>
            <div class="head-info">
              <span class="title">${ServerI18n.t("pollBuilderEditQuestionTitle",{n:te+1})}</span>
            </div>
            <span class="progress">Q${te+1} / ${s.length}</span>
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
            ${X.options.map((re,oe)=>`
              <div class="admin-poll-opt" data-oid="${re.id}" draggable="true">
                <span class="drag-handle">\u22EE\u22EE</span>
                <span class="opt-tag">${String.fromCharCode(65+oe)}</span>
                <!-- 2026-10-29\uFF1A\u9078\u9805\u5716\u7247\u9215\u79FB\u9664\u3002\u5B83\u53EA\u628A opt.img \u8A2D\u6210\u5B57\u4E32
                     "placeholder"\uFF0C\u6C92\u6709\u4E0A\u50B3\u3001\u6C92\u6709\u9001\u51FA\u3001\u5F8C\u7AEF schema \u4E5F\u53EA\u6536
                     options \u5B57\u4E32\u9663\u5217\u2014\u2014\u662F\u4E00\u9846\u770B\u8D77\u4F86\u80FD\u7528\u7684\u5047\u6309\u9215\u3002 -->
                <input type="text" data-ed-opt-text="${re.id}" value="${f(re.label||"")}" placeholder="${ServerI18n.t("pollBuilderOptionPlaceholder",{letter:String.fromCharCode(65+oe)})}" maxlength="100" />
                ${X.options.length>2?`<button type="button" class="opt-remove" data-ed-opt-remove="${re.id}" title="${ServerI18n.t("pollBuilderDeleteTitle")}">${window.AdminUtils.closeIcon}</button>`:""}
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
        `}function K(){x&&x.active?P="live":k?P="results":P="builder",$.dataset.pollView=P;let X=$.querySelector("#pollStatusDisplay");X&&(X.hidden=P!=="builder"),M.hidden=P!=="builder",D.hidden=P!=="live",T.hidden=P!=="results",I(),F(),ee(),P==="live"?S():P==="results"&&H(),P==="live"?z():se()}function z(){i||(i=setInterval(()=>{P!=="live"||!x||!x.active||U()},1e3))}function se(){i&&(clearInterval(i),i=null)}function G(X,te){if(!X||!X.time_limit_seconds)return null;if(!te)return X.time_limit_seconds;let re=Date.now()/1e3-te;return Math.max(0,Math.ceil(X.time_limit_seconds-Math.max(0,re)))}function q(X){if(X==null)return"\u221E";let te=String(Math.floor(X/60)).padStart(2,"0"),re=String(X%60).padStart(2,"0");return`${te}:${re}`}function h(X,te){return X==null?ServerI18n.t("pollBuilderNoTimeLimit"):te>0&&X===0?ServerI18n.t("pollBuilderTimeUp"):q(X)}function S(){if(!x||!x.questions||x.questions.length===0){D.innerHTML="";return}let X=x.current_index>=0?x.current_index:0,te=x.questions.length,re=x.questions[X],oe=G(re,x.question_started_at??x.started_at),me=re.time_limit_seconds||0,de=me>0&&oe!=null?Math.max(0,Math.min(1,oe/me)):1,he=me>0&&oe!=null&&oe<=Math.max(5,me*.15),Te=re.options.reduce((O,V)=>O+(V.count||0),0),Le=[...re.options].sort((O,V)=>(V.count||0)-(O.count||0)),Be=Le[0]?Le[0].count:0,Ne=x.questions[X+1],Ae=110,Me=Ae/2-6,Re=2*Math.PI*Me,Pe=Re*de;D.innerHTML=`
          <div class="admin-polls-live-grid">
            <!-- LEFT \xB7 big HUD -->
            <div class="admin-polls-live-card">
              <div class="admin-polls-live-strip">
                <span class="admin-polls-live-chip">
                  <span class="dot"></span>${ServerI18n.t("uiLive")} \xB7 #${f((x.poll_id||"").slice(-6))}
                </span>
                <span class="admin-polls-live-progress">
                  ${ServerI18n.t("pollBuilderLiveQuestionProgress",{idx:`<strong>${X+1}</strong>`,total:te})}
                </span>
                <div class="admin-polls-live-time" data-live-time>
                  <div class="admin-polls-live-ring">
                    <svg viewBox="0 0 ${Ae} ${Ae}" width="56" height="56">
                      <circle cx="${Ae/2}" cy="${Ae/2}" r="${Me}" fill="none"
                        stroke="rgba(148,163,184,0.25)" stroke-width="4" />
                      <circle data-live-ring cx="${Ae/2}" cy="${Ae/2}" r="${Me}" fill="none"
                        stroke="${he?"var(--hud-crimson)":"var(--color-primary)"}" stroke-width="5"
                        stroke-dasharray="${Pe} ${Re}" stroke-linecap="round"
                        transform="rotate(-90 ${Ae/2} ${Ae/2})"
                        style="filter: drop-shadow(0 0 4px ${he?"var(--hud-crimson)":"var(--color-primary)"})" />
                    </svg>
                  </div>
                  <div>
                    <div class="poll-caption">${ServerI18n.t("pollBuilderRemainingLabel")}</div>
                    <div class="mmss ${he?"is-low":""}" data-live-mmss>${f(h(oe,me))}</div>
                  </div>
                </div>
              </div>

              <div class="admin-polls-live-question">
                <div class="text">${f(re.text||"")}</div>
              </div>

              <div class="admin-polls-live-bars">
                ${Le.map(O=>{let V=Te>0?O.count/Te*100:0,Q=(O.count||0)>0&&O.count===Be;return`
                    <div class="admin-polls-live-bar ${Q?"is-leader":""}">
                      <div class="row">
                        <span class="tag">${f(O.key)}</span>
                        <span class="lbl">${f(O.text||"")}</span>
                        ${Q?`<span class="lead">${ServerI18n.t("pollBuilderLeadingBadge")}</span>`:""}
                        <span class="pct">${V.toFixed(0)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:O.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${V.toFixed(1)}%"></div></div>
                    </div>
                  `}).join("")}
              </div>

              <div class="admin-polls-live-foot">
                <span class="meta">${ServerI18n.t("pollBuilderTotalVotesLabel",{total:`<strong data-live-total>${Te}</strong>`})}</span>
                ${Ne?`<span class="sep"></span><span class="meta">${ServerI18n.t("pollBuilderNextQuestionLabel",{text:`<em>${f(Ne.text||"")}</em>`})}</span>`:""}
                <div class="actions">
                  <button type="button" class="admin-polls-live-btn" data-live-action="advance" ${X>=te-1?"disabled":""}>${ServerI18n.t("pollBuilderLiveAdvanceBtn")}</button>
                  <button type="button" class="admin-polls-live-btn is-danger" data-live-action="end">${ServerI18n.t("pollBuilderLiveEndBtn")}</button>
                </div>
              </div>
            </div>

            <!-- RIGHT \xB7 queue mini + broadcast -->
            <aside class="admin-polls-live-rail">
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderQuestionProgressTitle")}</span>
                  <span class="poll-caption">${X+1}/${te}</span>
                </div>
                <div class="admin-polls-live-queue">
                  ${x.questions.map((O,V)=>{let Q=V<X?"done":V===X?"active":"queued";return`
                      <div class="admin-polls-live-qmini is-${Q}">
                        <span class="idx">${Q==="done"?"\u2713":V+1}</span>
                        <span class="t">${f(O.text||ServerI18n.t("pollBuilderEmptyShort"))}</span>
                        ${Q==="active"?'<span class="dot"></span>':""}
                      </div>
                    `}).join("")}
                </div>
              </div>
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderPlayModeLabel")}</span>
                </div>
                <div class="admin-polls-live-toggles">
                  <button type="button" role="switch" aria-checked="${d}"
                    class="admin-polls-live-toggle ${d?"is-on":""}" data-live-toggle="autoAdvance">
                    <span class="lbl">${ServerI18n.t("pollBuilderAutoAdvanceDesc")}</span>
                    <span class="sw"><span class="knob"></span></span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        `}function U(){if(!x||!x.active)return;let X=x.current_index>=0?x.current_index:0,te=x.questions[X];if(!te)return;let re=G(te,x.question_started_at??x.started_at),oe=te.time_limit_seconds||0,me=D.querySelector("[data-live-mmss]"),de=D.querySelector("[data-live-ring]");if(me&&(me.textContent=h(re,oe),me.classList.toggle("is-low",oe>0&&re!=null&&re<=Math.max(5,oe*.15))),de&&oe>0&&re!=null){let he=+de.getAttribute("r"),Te=2*Math.PI*he,Le=Math.max(0,Math.min(1,re/oe));de.setAttribute("stroke-dasharray",`${Te*Le} ${Te}`);let Be=re<=Math.max(5,oe*.15);de.setAttribute("stroke",Be?"var(--hud-crimson)":"var(--color-primary)")}d&&oe>0&&re===0&&(X>=x.questions.length-1?ke():Ie())}function H(){let X=k;if(!X||!X.questions||X.questions.length===0){T.innerHTML="";return}let te=X.questions.length,re=Math.max(0,Math.min(b,te-1)),oe=X.questions[re],me=oe.options.reduce((Pe,O)=>Pe+(O.count||0),0),de=[...oe.options].sort((Pe,O)=>(O.count||0)-(Pe.count||0)),he=de[0]||{key:"-",text:"\u2014",count:0},Te=de.filter(Pe=>Pe.count>0&&Pe.count===he.count),Le=de[1],Be=me>0?he.count/me*100:0,Ne=Le?Math.max(0,he.count-Le.count):he.count,Ae=X.started_at||0,Me=X.ended_at||Date.now()/1e3,Re=Math.max(0,Math.round(Me-Ae));T.innerHTML=`
          <div class="admin-polls-results-grid">
            <div class="admin-polls-results-main">
              <!-- Tabs for per-question pagination -->
              ${te>1?`
                <div class="admin-polls-results-tabs" role="group">
                  ${X.questions.map((Pe,O)=>`
                    <button type="button" aria-pressed="${O===re}" class="${O===re?"is-active":""}" data-results-tab="${O}">
                      Q${O+1}<span class="t">${f((Pe.text||"").slice(0,24))}</span>
                    </button>
                  `).join("")}
                </div>`:""}

              <div class="admin-polls-results-head">
                <div class="meta">
                  <span class="admin-ui-chip admin-poll-result-state">${ServerI18n.t("pollStateEnded")}</span>
                  <span>Q${re+1}/${te} \xB7 ${ServerI18n.t("pollBuilderResultsMetaLine",{dur:q(Re),n:me})}</span>
                </div>
                <div class="text">${f(oe.text||"")}</div>
              </div>

              <div class="admin-polls-results-winner">
                ${Te.length===1?`<div class="badge">${f(he.key)}</div>
                <div class="info">
                  <div class="lbl">${f(he.text||"\u2014")}</div>
                  <div class="sub">${ServerI18n.t("pollBuilderVoteCount",{n:he.count})} \xB7 ${Be.toFixed(1)}% ${Le?ServerI18n.t("pollBuilderLeadOverRunnerUp",{lead:Ne}):""}</div>
                </div>
                <div class="pct">${Be.toFixed(0)}<span>%</span></div>`:`
                <div class="info">
                  <div class="lbl">${ServerI18n.t(Te.length?"pollResultsTie":"pollResultsEmpty")}</div>
                  ${Te.length?`<div class="sub">${Te.map(Pe=>f(Pe.key)).join(" \xB7 ")}</div>`:""}
                </div>`}
              </div>

              <div class="admin-polls-results-list">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderFullResultsTitle")}</span>
                  <span class="poll-caption">${ServerI18n.t("uiResults")} \xB7 ${ServerI18n.t("pollBuilderVoteCount",{n:me})}</span>
                </div>
                ${de.map(Pe=>{let O=me>0?Pe.count/me*100:0,V=Te.includes(Pe),Q=de.findIndex(ne=>ne.count===Pe.count)+1;return`
                    <div class="admin-polls-results-bar ${V?"is-winner":""}">
                      <div class="row">
                        <span class="rank">${me?"#"+Q:"\u2014"}</span>
                        <span class="tag">${f(Pe.key)}</span>
                        <span class="lbl">${f(Pe.text||"")}</span>
                        <span class="pct">${O.toFixed(1)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:Pe.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${O.toFixed(1)}%"></div></div>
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
                  <span class="big">${me}</span>
                  <span class="unit">${ServerI18n.t("pollBuilderVotesThisQuestion")}</span>
                </div>
                <div class="admin-polls-results-meta-row">
                  <span>${ServerI18n.t("pollBuilderOptionsCountLabel",{n:oe.options.length})}</span>
                  <span>${ServerI18n.t("pollBuilderTimeLimitLabel")} ${oe.time_limit_seconds?q(oe.time_limit_seconds):ServerI18n.t("pollBuilderNone")}</span>
                </div>
              </div>

              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderTimelineTitle")}</span>
                </div>
                <div class="admin-polls-results-timeline">
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderStartedLabel")}</span><span class="v">${X.started_at?new Date(X.started_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderEndedLabel")}</span><span class="v">${X.ended_at?new Date(X.ended_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderDurationLabel")}</span><span class="v">${q(Re)}</span></div>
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
        `}function W(X){let te=[["question_index","question","option_key","option_text","count","percentage"]];return X.questions.forEach((re,oe)=>{let me=re.options.reduce((de,he)=>de+(he.count||0),0);re.options.forEach(de=>{let he=me>0?(de.count/me*100).toFixed(1):"0";te.push([oe+1,re.text,de.key,de.text,de.count,he])})}),te.map(re=>re.map(window.AdminUtils.csvCell).join(",")).join(`
`)}function Z(X,te,re){let oe=new Blob([re],{type:te}),me=document.createElement("a");me.href=URL.createObjectURL(oe),me.download=X,document.body.appendChild(me),me.click(),setTimeout(()=>{URL.revokeObjectURL(me.href),me.remove()},0)}$.addEventListener("click",X=>{let te=X.target.closest("[data-live-action]");if(te){let de=te.dataset.liveAction;de==="advance"?Ie():de==="end"?ke():de==="pause"&&(v(!1),S());return}let re=X.target.closest("[data-live-toggle]");if(re){v(!d),re.classList.toggle("is-on",d),re.setAttribute("aria-checked",String(d));return}let oe=X.target.closest("[data-results-tab]");if(oe){b=+oe.dataset.resultsTab||0,H(),T.querySelector(`[data-results-tab="${b}"]`)?.focus({preventScroll:!0});return}let me=X.target.closest("[data-results-action]");if(me){let de=me.dataset.resultsAction,he=k;if(!he)return;if(de==="copy"){let Te=he.questions.map((Le,Be)=>{let Ne=Le.options.reduce((Me,Re)=>Me+(Re.count||0),0),Ae=Le.options.map(Me=>{let Re=Ne>0?(Me.count/Ne*100).toFixed(1):"0.0";return`  ${Me.key}. ${Me.text} \u2014 ${ServerI18n.t("pollBuilderVoteCount",{n:Me.count})} (${Re}%)`});return`Q${Be+1}: ${Le.text}
${Ae.join(`
`)}`}).join(`

`);window.AdminUtils.copyText(Te,ServerI18n.t("pollBuilderToastResultsCopied"))}else de==="csv"?Z(`poll_${(he.poll_id||"results").slice(-8)}.csv`,"text/csv;charset=utf-8",W(he)):de==="json"?Z(`poll_${(he.poll_id||"results").slice(-8)}.json`,"application/json",JSON.stringify(he,null,2)):de==="reset"&&(k=null,b=0,K());return}}),L.addEventListener("dragstart",X=>{let te=X.target.closest(".admin-poll-qrow");te&&(u=te.dataset.qid,te.classList.add("is-dragging"))}),L.addEventListener("dragend",X=>{let te=X.target.closest(".admin-poll-qrow");te&&te.classList.remove("is-dragging"),u=null,L.querySelectorAll(".is-drag-over").forEach(re=>re.classList.remove("is-drag-over"))}),L.addEventListener("dragover",X=>{X.preventDefault();let te=X.target.closest(".admin-poll-qrow");!te||!u||te.dataset.qid===u||(L.querySelectorAll(".is-drag-over").forEach(re=>re.classList.remove("is-drag-over")),te.classList.add("is-drag-over"))}),L.addEventListener("drop",X=>{X.preventDefault();let te=X.target.closest(".admin-poll-qrow");if(!te||!u)return;let re=s.findIndex(me=>me.id===u),oe=s.findIndex(me=>me.id===te.dataset.qid);re<0||oe<0||re===oe||(s=B(s,re,oe),n(),K())}),L.addEventListener("click",X=>{let te=X.target.closest(".admin-poll-qrow");te&&(t=te.dataset.qid,n(),K())}),A.addEventListener("input",X=>{let te=a(t);if(te){if(X.target.matches("[data-ed-text]")){te.text=X.target.value,n(),I();return}if(X.target.matches("[data-ed-opt-text]")){let re=X.target.dataset.edOptText,oe=te.options.find(me=>me.id===re);oe&&(oe.label=X.target.value,n(),I())}}}),A.addEventListener("change",X=>{let te=a(t);te&&X.target.matches("[data-ed-timer]")&&(te.timer=+X.target.value,n(),I())}),A.addEventListener("click",async X=>{let te=a(t);if(!te)return;let re=X.target.closest("[data-ed-opt-remove]");if(re){let me=re.dataset.edOptRemove;te.options.length>2&&(te.options=te.options.filter(de=>de.id!==me),n(),F(),I());return}if(X.target.closest("[data-ed-opt-add]")){te.options.length<6&&(te.options.push(E()),n(),F(),I());return}let oe=X.target.closest("[data-ed-action]");if(oe)if(oe.dataset.edAction==="remove-q"){if(s.length>1&&await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("pollBuilderRemoveQConfirmTitle"),subtitle:ServerI18n.t("cfmSubRemoveQuestion"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("pollBuilderRemoveQConfirmBody"),confirmLabel:ServerI18n.t("pollBuilderRemoveQConfirmTitle")})){let de=s.findIndex(he=>he.id===t);s=s.filter(he=>he.id!==t),t=s[Math.min(de,s.length-1)].id,n(),K()}}else if(oe.dataset.edAction==="upload-q-image"){let me=A.querySelector("[data-ed-q-image-input]");me&&me.click()}else oe.dataset.edAction==="remove-q-image"&&(te.image_url="",n(),F(),I())}),A.addEventListener("change",async X=>{if(!X.target.matches("[data-ed-q-image-input]"))return;let te=X.target.files&&X.target.files[0];if(!te)return;let re=a(t);if(!re)return;if(!e.pollId){showToast&&showToast(ServerI18n.t("pollBuilderToastNeedSession"),!1),X.target.value="";return}if(!re.server_q_id){showToast&&showToast(ServerI18n.t("pollBuilderToastNotSynced"),!1),X.target.value="";return}if(te.size>2*1024*1024){showToast&&showToast(ServerI18n.t("pollBuilderToastImageTooLarge"),!1),X.target.value="";return}let oe=new FormData;oe.append("file",te);try{let me=await csrfFetch(`/admin/poll/${encodeURIComponent(e.pollId)}/upload-image/${encodeURIComponent(re.server_q_id)}`,{method:"POST",body:oe}),de=await me.json().catch(()=>({}));if(!me.ok)throw new Error(de.error||"upload failed");re.image_url=de.image_url,n(),F(),I(),showToast&&showToast(ServerI18n.t("pollBuilderToastImageUploaded"),!0)}catch(me){showToast&&showToast(String(me.message||me),!1)}finally{X.target.value=""}}),A.addEventListener("dragstart",X=>{let te=X.target.closest(".admin-poll-opt");te&&(r=te.dataset.oid,te.classList.add("is-dragging"))}),A.addEventListener("dragend",X=>{A.querySelectorAll(".is-dragging, .is-drag-over").forEach(te=>te.classList.remove("is-dragging","is-drag-over")),r=null}),A.addEventListener("dragover",X=>{let te=X.target.closest(".admin-poll-opt");!te||!r||te.dataset.oid===r||(X.preventDefault(),A.querySelectorAll(".is-drag-over").forEach(re=>re.classList.remove("is-drag-over")),te.classList.add("is-drag-over"))}),A.addEventListener("drop",X=>{X.preventDefault();let te=X.target.closest(".admin-poll-opt"),re=a(t);if(!te||!r||!re)return;let oe=re.options.findIndex(de=>de.id===r),me=re.options.findIndex(de=>de.id===te.dataset.oid);oe<0||me<0||oe===me||(re.options=B(re.options,oe,me),n(),F())}),$.addEventListener("click",X=>{if(X.target.closest("[data-poll-action='add']")){let de=C();s.push(de),t=de.id,n(),K();return}let re=X.target.closest("[data-poll-template]");if(re){let de=C(),he=re.dataset.pollTemplate,Te=["A","B","C","D","E"],Le=Be=>Be.map((Ne,Ae)=>{let Me=E(Te[Ae]);return Me.label=Ne,Me});he==="yesno"?(de.text="",de.options=Le([ServerI18n.t("pollTemplateYes"),ServerI18n.t("pollTemplateNo")])):he==="stars"?(de.timer=60,de.options=Le(["1","2","3","4","5"])):he==="four"&&(de.options=Le(["","","",""])),s.push(de),t=de.id,n(),K();return}let oe=X.target.closest("[data-poll-mode]");oe&&(o=oe.dataset.pollMode,$.querySelectorAll("[data-poll-mode]").forEach(de=>de.classList.toggle("is-active",de===oe)),n());let me=X.target.closest("[data-poll-session-action]");if(me){let de=me.dataset.pollSessionAction;de==="start"?ue():de==="advance"?Ie():de==="end"&&ke()}});function ee(){let X=$.querySelector("[data-poll-session]");if(!X)return;let te=X.querySelector("[data-poll-session-status]"),re=X.querySelector("[data-poll-session-action='start']"),oe=X.querySelector("[data-poll-session-action='advance']"),me=X.querySelector("[data-poll-session-action='end']");if(!e.pollId||!e.active){te.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`,re.hidden=!1,oe.hidden=!0,me.hidden=!0;return}let de=x?.questions.length??s.length,he=e.currentIndex+1,Te=e.currentIndex>=de-1;te.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${he} / ${de}</span>`,re.hidden=!0,oe.hidden=Te,me.hidden=!1}function ae(X,te){e.pollId=X.poll_id,e.active=!0,e.currentIndex=X.current_index,x=X,k=null,v(te),K(),xe()}$.addEventListener("admin-poll-active",({detail:X})=>{if(l||e.active||k||!X.poll_id||!X.questions?.[X.current_index])return;let te=!1;try{te=sessionStorage.getItem(w)===X.poll_id}catch{}ae(X,te)});function le(X){return csrfFetch("/admin/poll/"+X,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:e.pollId})})}async function ue(){if(!l){l=!0;try{let X=s.map((he,Te)=>{let Le=(he.text||"").trim(),Be=he.options.map(Ne=>(Ne.label||"").trim()).filter(Boolean);if(!Le)throw new Error(ServerI18n.t("pollBuilderErrMissingText",{n:Te+1}));if(Be.length<2)throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions",{n:Te+1}));return{text:Le,options:Be,time_limit_seconds:he.timer&&he.timer>0?he.timer:null}});if(!X.length)throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));let te=(()=>{let he=s.map(Te=>Number(Te.timer)||0).filter(Te=>Te>0);return he.length?Math.round(he.reduce((Te,Le)=>Te+Le,0)/he.length):null})(),re=await csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questions:X,mode:o||"manual",default_duration_s:te})}),oe=await re.json().catch(()=>({}));if(!re.ok)throw new Error(oe.error||ServerI18n.t("pollBuilderErrCreateFailed"));e.pollId=oe.poll_id,(oe.questions||[]).forEach((he,Te)=>{s[Te]&&(s[Te].server_q_id=he.id)}),n();let me=await le("start"),de=await me.json().catch(()=>({}));if(!me.ok)throw new Error(de.error||ServerI18n.t("pollBuilderErrStartFailed"));ae(de,de.mode==="auto"),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionStarted"),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{l=!1}}}async function Ie(){if(!l){l=!0;try{let X=await le("advance"),te=await X.json().catch(()=>({}));if(!X.ok)throw new Error(te.error||ServerI18n.t("pollBuilderErrAdvanceFailed"));e.currentIndex=te.current_index,e.active=!!te.active,x=te,K(),showToast&&showToast(ServerI18n.t("pollBuilderToastAdvanced",{n:e.currentIndex+1}),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{l=!1}}}async function ke(){if(!l){l=!0;try{let X=await le("end"),te=await X.json();if(!X.ok)throw new Error(te.error||ServerI18n.t("pollBuilderErrEndFailed"));te.questions&&(k=te,b=Math.max(0,te.current_index??0)),v(!1),e.active=!1,e.pollId="",e.currentIndex=-1,x=null,e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),K(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionEnded"),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{l=!1}}}function xe(){e.statusTimer&&clearInterval(e.statusTimer),e.statusTimer=setInterval(async()=>{if(e.pollId)try{let X=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!X.ok)return;let te=await X.json();if(!e.active||l)return;if(te.state==="idle"){clearInterval(e.statusTimer),e.statusTimer=null,v(!1),e.active=!1,e.pollId="",e.currentIndex=-1,x=null,K();return}if(te.poll_id!==e.pollId||te.current_index<e.currentIndex)return;e.active=!!te.active,e.currentIndex=te.current_index??-1;let re=x,oe=!!re?.active;if(x=te,te.active||(v(!1),clearInterval(e.statusTimer),e.statusTimer=null,oe&&te.questions&&!k&&(k=te,b=te.current_index>=0?te.current_index:0),x=null),P==="live"&&te.active){if(re?.current_index===te.current_index&&re?.total_votes===te.total_votes)return;let me=D.contains(document.activeElement)?document.activeElement:null;S(),me?.dataset.liveToggle&&D.querySelector("[data-live-toggle]")?.focus({preventScroll:!0}),me?.dataset.liveAction&&D.querySelector(`[data-live-action="${me.dataset.liveAction}"]`)?.focus({preventScroll:!0})}else K()}catch{}},2e3)}window.addEventListener("beforeunload",()=>{e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),se()}),K(),document.dispatchEvent(new Event("admin-poll-ready"))}function N(){let $=document.getElementById("settings-grid");!$||document.getElementById(c)||($.insertAdjacentHTML("beforeend",p()),document.getElementById(c)&&_())}document.addEventListener("admin-panel-rendered",N),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&N()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),N()})})()});var jt=ge(()=>{(function(){"use strict";let _="sec-live-feed",N={slido:"Slido",discord:"Discord",obs:"OBS",bookmarklet:"Bookmarklet"},$=[],L=[],A=!1,M="",D="all",T=0,y=0,g=null,R=null,E=null;function C(O){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(O):String(O??"").replace(/[&<>"']/g,function(V){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[V]})}function x(O,V){return O?O.length>V?O.slice(0,V)+"\u2026":O:""}function P(O){let V=new Date(O),Q=ne=>String(ne).padStart(2,"0");return`${Q(V.getHours())}:${Q(V.getMinutes())}:${Q(V.getSeconds())}`}function k(O){if(!M)return!0;let V=M.toLowerCase(),Q=O.data;return Q.text&&Q.text.toLowerCase().includes(V)||Q.nickname&&Q.nickname.toLowerCase().includes(V)||Q.fingerprint&&Q.fingerprint.toLowerCase().includes(V)||Q.layout&&Q.layout.toLowerCase().includes(V)}function b(O){return D==="muted"?!!O.muted:!0}function d(){D="all",document.querySelectorAll(".admin-live-feed-tab").forEach(O=>O.classList.toggle("is-active",O.dataset.tab==="all"))}function w(){M="",E&&(E.value=""),d()}function v(O,V){if(window.AdminEmpty&&typeof window.AdminEmpty.renderCustom=="function"){let ne;return O==="paused"?ne=window.AdminEmpty.renderCustom({icon:"\u23F8",title:ServerI18n.t("lfPausedTitle"),desc:V||ServerI18n.t("lfPausedDesc"),accent:"var(--color-ink-warning)"}):O==="no-result"?ne=window.AdminEmpty.renderCustom({icon:"\u25CB",title:ServerI18n.t("lfNoMatchTitle"),desc:V||ServerI18n.t("lfNoMatchDesc")}):ne=window.AdminEmpty.render("messages"),ne.classList.add("admin-proto-placeholder-box","admin-live-feed-empty-placeholder"),ne.setAttribute("data-empty-kind","live-feed"),ne}let Q=document.createElement("div");return Q.className="admin-proto-placeholder-box admin-live-feed-empty-placeholder",Q.setAttribute("data-empty-kind","live-feed"),Q.innerHTML=`<div class="admin-proto-placeholder-title">${C(O)}</div><div class="admin-proto-placeholder-body">${C(V||"")}</div>`,Q}function l(O){let V=O.data,Q=document.createElement("div");Q.className="admin-live-feed-row"+(O.muted?" is-muted":""),Q.dataset.id=O.id,Q.tabIndex=-1;let ne=document.createElement("span");ne.className="admin-live-feed-time",ne.textContent=P(O.ts),Q.appendChild(ne);let ce=[N[V.integration]];V.layout&&V.layout.toLowerCase()!=="scroll"&&ce.push(V.layout);let Se=ce.filter(Boolean).join(" \xB7 ");if(Se){let $e=document.createElement("span");$e.className="admin-ui-chip admin-live-feed-tag",$e.textContent=Se,Q.appendChild($e)}let Ce=document.createElement("span");Ce.className="admin-live-feed-text",Ce.textContent=x(V.text||"",80),Ce.title=V.text||"",Q.appendChild(Ce);let Ue=document.createElement("span");Ue.className="admin-live-feed-identity",window.AdminIdentity&&Ue.appendChild(AdminIdentity.render({nickname:V.nickname||"",fp:"",onNicknameClick:function($e){!$e||!E||(E.value=$e,E.dispatchEvent(new Event("input",{bubbles:!0})),E.focus())}})),Q.appendChild(Ue);let De=document.createElement("span");if(De.className="admin-live-feed-actions is-hover-reveal",V.message_id){let $e=document.createElement("button");$e.type="button",$e.className="admin-ui-chip admin-live-feed-action",$e.textContent=ServerI18n.t("lfRecallBtn"),$e.title=ServerI18n.t("lfRecallTitle"),$e.addEventListener("click",je=>{je.stopPropagation(),s(O)}),De.appendChild($e)}let qe=document.createElement("button");if(qe.type="button",qe.className="admin-ui-chip is-danger admin-live-feed-action",qe.textContent=ServerI18n.t("blockKeywordBtn"),qe.title=ServerI18n.t("blockKeywordTitle"),qe.addEventListener("click",$e=>{$e.stopPropagation(),t("keyword",V.text,O.id)}),De.appendChild(qe),V.fingerprint){let $e=document.createElement("button");$e.type="button",$e.className="admin-ui-chip is-warn admin-live-feed-action",$e.textContent=ServerI18n.t("blockFpBtn"),$e.title=ServerI18n.t("blockFpTitle").replace("{fp}",V.fingerprint),$e.addEventListener("click",je=>{je.stopPropagation(),t("fingerprint",V.fingerprint,O.id)}),De.appendChild($e)}return Q.appendChild(De),Q.classList.add("is-clickable"),Q.addEventListener("click",$e=>{$e.target.closest(".admin-live-feed-actions")||i(O)}),Q.addEventListener("keydown",$e=>{$e.key!=="Enter"||$e.target.closest("button")||($e.preventDefault(),i(O))}),Q}function i(O){window.AdminMessageDrawer&&typeof window.AdminMessageDrawer.open=="function"&&window.AdminMessageDrawer.open(O)}async function s(O){let V=O&&O.data&&O.data.message_id;if(!V)return;let Q=await window.AdminModeration.recall(V);if(!Q.ok){console.error("[LiveFeed] Recall failed:",Q.error),showToast(ServerI18n.t("lfRecallFailed"),!1);return}O.recalled=!0;let ne=o(O.id);ne&&ne.classList.add("is-recalled"),showToast(ServerI18n.t("lfRecallDone"))}async function t(O,V,Q){if(!(!V||!await(O==="keyword"?window.AdminModeration.blockKeyword:window.AdminModeration.blockFingerprint).call(window.AdminModeration,V))){if(Q){let Se=$.find(Ce=>Ce.id===Q);Se&&(Se.muted=!0)}else $.forEach(Se=>{O==="keyword"&&Se.data.text===V&&(Se.muted=!0),O==="fingerprint"&&Se.data.fingerprint===V&&(Se.muted=!0)});e()}}function o(O){if(!g||!O)return null;let V=g.children;for(let Q=0;Q<V.length;Q++)if(V[Q].dataset&&V[Q].dataset.id===O)return V[Q];return null}function u(){let O=document.activeElement,V=O&&O.closest?O.closest(".admin-live-feed-row"):null;return V?V.dataset.id:null}function r(O){if(!O)return;let V=o(O);V&&document.activeElement!==V&&V.focus({preventScroll:!0})}function e(){if(!g)return;let O=u(),V=document.createDocumentFragment(),Q=$.filter(ne=>k(ne)&&b(ne));for(let ne=Q.length-1;ne>=0;ne--)V.appendChild(l(Q[ne]));if(g.textContent="",V.childNodes.length===0){let ne=A?v("paused"):$.length===0?v("empty"):v("no-result");g.appendChild(ne)}else g.appendChild(V);m(),r(O)}function n(O){if(!g||!k(O)||!b(O))return null;let V=g.querySelector("[data-empty-kind='live-feed']");V&&V.remove();let Q=g.scrollTop<=8,ne=l(O);if(Q)g.insertBefore(ne,g.firstChild);else{let ce=g.scrollHeight;g.insertBefore(ne,g.firstChild),g.scrollTop+=g.scrollHeight-ce,y+=1}return ne}function a(){let O=$.length-200;if(O<=0)return;$.splice(0,O).forEach(Q=>{let ne=o(Q.id);ne&&ne.remove()})}function m(){K(),z(),I()}function B(O,V){let Q={ts:typeof V=="number"&&V>0?V*1e3:Date.now(),data:O,id:O&&O.message_id?"m"+O.message_id:"e"+ ++T};if(O&&O.status==="blocked"&&(Q.muted=!0),A){L.push(Q),z(),I();return}$.push(Q),n(Q),a(),m()}function I(){let O=document.querySelector("[data-lf-jump]"),V=document.querySelector("[data-lf-jump-n]");if(!O||!V)return;let Q=L.length,ne=Q>0?Q:y;ne>0?(O.hidden=!1,V.textContent=String(ne)):O.hidden=!0}function F(){A&&se(),y=0,g&&(g.scrollTop=0),I()}function K(){let O=document.querySelector("[data-lf-state]");O&&(O.className=A?"ui-status is-warning":"ui-status is-success",O.textContent=A?ServerI18n.t("lfAutoScrollPaused"):ServerI18n.t("lfAutoScrollOn"))}function z(){let O=document.getElementById(_)||document,V=(Q,ne)=>{let ce=O.querySelector(Q);ce&&(ce.textContent=String(ne))};V("[data-cnt-all]",$.length),V("[data-cnt-mut]",$.filter(Q=>Q.muted).length)}function se(){if(A=!A,g&&g.setAttribute("aria-live",A?"off":"polite"),R&&(R.textContent=A?ServerI18n.t("resumeBtn"):ServerI18n.t("pauseBtn"),R.classList.toggle("is-primary",A),R.classList.toggle("is-ghost",!A)),A)z(),I();else{for(let O of L)$.push(O);L=[],$.length>200&&$.splice(0,$.length-200),y=0,e()}}function G(){let O=document.getElementById("settings-grid");if(!O)return!1;let V=`
      <div id="${_}" class="admin-live-feed-page admin-lf-v4 hud-page-stack lg:col-span-2" data-tpl="A">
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
      </div>`;return O.insertAdjacentHTML("beforeend",V),!0}let q=!1,h=null,S=0,U=1500,H=15e3,W=null,Z=!1,ee=3e4,ae=null,le=!1,ue=0;function Ie(){return!!(ae&&window.EventSource&&ae.readyState===window.EventSource.OPEN)}function ke(){Ie()&&Date.now()-ue<ee||xe()}async function xe(){if(Z){le=!0;return}Z=!0,ue=Date.now();try{let O=await fetch("/admin/live-feed/recent?since="+encodeURIComponent(S),{credentials:"same-origin"});if(!O.ok)return;let V=await O.json();if(Array.isArray(V.entries)){for(let Q of V.entries)if(!(!Q||!Q.data)){if(typeof Q.seq=="number"){if(Q.seq<=S)continue;S=Q.seq}B(Q.data,Q.ts)}}typeof V.next_since=="number"&&V.next_since>S&&(S=V.next_since)}catch{}finally{Z=!1,le&&(le=!1,xe())}}function X(){let O=W&&!document.hidden&&window.EventSource;O&&!ae?(ae=new EventSource("/admin/live-feed/events"),ae.onmessage=V=>{let Q=Number(V.data);(!Number.isFinite(Q)||Q>S)&&xe()}):!O&&ae&&(ae.close(),ae=null)}function te(){let O=document.getElementById("admin-mobile-nav-root");return O&&getComputedStyle(O).display!=="none"}let re=null,oe=!1;function me(){return!!document.querySelector('.admin-dash-grid[data-active-leaf="queue"]')}function de(O){let V=document.querySelector("[data-mn-badge='pending']");V&&(V.textContent!==String(O)&&(V.textContent=String(O)),V.toggleAttribute("hidden",O===0));let Q=document.getElementById(_);if(!Q)return;let ne=Q.querySelector("[data-cnt-q]");ne&&ne.textContent!==String(O)&&(ne.textContent=String(O));let ce=Q.querySelector("[data-lf-pending-link]");ce&&ce.classList.toggle("has-pending",O>0)}async function he(){if(!(oe||me()||document.hidden||!(W||te()))){oe=!0;try{let O=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!O.ok)return;let V=await O.json(),Q=Array.isArray(V.pending)?V.pending.length:0;me()||de(Q)}catch{}finally{oe=!1}}}function Te(){if(q)return;q=!0;function O(){clearInterval(h),clearInterval(re),X()}function V(){clearInterval(re),!(document.hidden||!(W||te()))&&(he(),re=setInterval(he,W?5e3:8e3))}function Q(ce=!1){O(),!document.hidden&&((W||ce)&&xe(),X(),h=setInterval(ke,W?U:H),V())}function ne(ce){if(W===ce)return;let Se=W===null;W=ce,Q(Se)}document.addEventListener("admin-route-applied",({detail:ce})=>{ne(ce.route==="live")}),queueMicrotask(()=>{W===null&&ne(!0)}),document.addEventListener("visibilitychange",()=>Q()),window.matchMedia?.("(max-width: 768px)")?.addEventListener?.("change",V),window.addEventListener("beforeunload",O)}function Le(){window.DANMU_CONFIG?.session?.logged_in&&!document.getElementById(_)&&G()&&(Be(),e())}function Be(){g=document.getElementById("liveFeedList"),R=document.getElementById("liveFeedPauseBtn"),E=document.getElementById("liveFeedSearch");let O=document.getElementById("liveFeedClearBtn"),V=document.querySelectorAll(".admin-live-feed-tab");R&&R.addEventListener("click",se),O&&O.addEventListener("click",()=>{$=[],L=[],y=0,e()});let Q=document.querySelector("[data-lf-jump-btn]");if(Q&&Q.addEventListener("click",F),g&&g.addEventListener("scroll",()=>{g.scrollTop<=8&&y>0&&(y=0,I())},{passive:!0}),V.forEach(ne=>{ne.addEventListener("click",()=>{V.forEach(ce=>ce.classList.remove("is-active")),ne.classList.add("is-active"),D=ne.dataset.tab||"all",e()})}),E){let ne=null;E.addEventListener("input",()=>{clearTimeout(ne),ne=setTimeout(()=>{M=E.value.trim(),e()},200)})}Te()}function Ne(O){if(!("ontouchstart"in window))return;let V=0,Q=0,ne=0,ce=null,Se=null,Ce=!1;function Ue(De){if(De.querySelector(".admin-live-feed-row__swipe-actions"))return;let qe=De.dataset.id,$e=$.find(Ve=>Ve.id===qe),je=!!($e&&$e.data&&$e.data.message_id),Ke=document.createElement("div");Ke.className="admin-live-feed-row__swipe-actions",Ke.innerHTML=`
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--mask" data-swipe-act="recall" ${je?"":"disabled"}>
          <span class="admin-live-feed-row__swipe-btn-icon">\u25CC</span>${ServerI18n.t("lfRecallBtn")}
        </button>
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--ban" data-swipe-act="ban">
          <span class="admin-live-feed-row__swipe-btn-icon">\u2298</span>${ServerI18n.t("lfSwipeBan")}
        </button>`,Ke.addEventListener("click",function(Ve){let ze=Ve.target.closest("[data-swipe-act]");if(!ze||ze.disabled)return;let Je=De.dataset.id,We=$.find(Qe=>Qe.id===Je);if(!We||!We.data)return;let Ye=ze.dataset.swipeAct;Ye==="ban"?We.data.fingerprint&&t("fingerprint",We.data.fingerprint,Je):Ye==="recall"&&s(We),De.classList.remove("is-swiped")}),De.appendChild(Ke)}O.addEventListener("touchstart",function(De){let qe=De.target.closest(".admin-live-feed-row");qe&&(De.target.closest(".admin-live-feed-row__swipe-actions")||(ce=qe,Ce=!1,V=De.touches[0].clientX,Q=De.touches[0].clientY,ne=0))},{passive:!0}),O.addEventListener("touchmove",function(De){if(!ce||Ce)return;let qe=De.touches[0],$e=qe.clientX-V,je=qe.clientY-Q;if(Math.abs(je)>Math.abs($e)&&Math.abs(je)>12){Ce=!0;return}if(ne=$e,$e<-10){Ue(ce),Se=ce,ce.classList.add("is-swiping");let Ke=Math.max(-180,$e);ce.style.transform=`translateX(${Ke}px)`}else $e>10&&ce.classList.contains("is-swiped")&&(ce.style.transform="")},{passive:!0}),O.addEventListener("touchend",function(){ce&&(ce.classList.remove("is-swiping"),ce.style.transform="",ne<=-60?ce.classList.add("is-swiped"):ce.classList.remove("is-swiped"),ce=null,Se=null,ne=0)},{passive:!0})}function Ae(){return g?Array.from(g.querySelectorAll(".admin-live-feed-row")):[]}function Me(){let O=Ae(),V=document.activeElement;for(let Q of O)if(Q===V||Q.contains(V))return Q;return null}function Re(O){let V=Ae();if(!V.length)return!1;let Q=Me(),ne=Q?V.indexOf(Q)+O:O>0?0:V.length-1;return ne=Math.max(0,Math.min(V.length-1,ne)),V[ne].focus(),V[ne].scrollIntoView({block:"nearest"}),!0}function Pe(O){let V=Me();if(!V)return!1;let Q=$.find(ce=>ce.id===V.dataset.id);if(!Q)return!1;let ne=O==="keyword"?Q.data.text:Q.data.fingerprint;return ne?(t(O,ne,Q.id),!0):!1}window.AdminLiveFeed={updatePending:de,getEntries:function(){return $.slice()},isVisible:function(){return!!(g&&g.offsetParent!==null)},isPaused:function(){return A},moveFocus:Re,blockFocused:Pe,togglePause:function(){se()}},document.addEventListener("admin-panel-rendered",Le),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Le):Le()})()});var Ut=ge(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;document.addEventListener("admin-route-mount",({detail:i})=>{if(i.route!=="system"||i.leaf!=="integrations")return;let s=document.getElementById("settings-grid");s&&!document.getElementById("sec-plugins")&&f(s)});function f(i){let s=`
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
      `;i.insertAdjacentHTML("beforeend",s);let t=document.querySelector("[data-console-filters]");t&&t.addEventListener("click",u=>{let r=u.target.closest("[data-console-filter]");r&&(t.querySelectorAll("[data-console-filter]").forEach(e=>e.classList.toggle("is-active",e===r)),N=r.dataset.consoleFilter,D())}),document.getElementById("pluginsReloadBtn").addEventListener("click",l);let o=document.getElementById("sec-plugins");o.addEventListener("toggle",()=>{o.open&&g()}),y()}let p=0,_=0,N="all",$=[],L=80;function A(i){let s=(i||"INFO").toUpperCase();return s==="ERROR"?"is-error":s==="WARN"?"is-warn":s==="DEBUG"?"is-debug":"is-info"}function M(i){let s=new Date(i*1e3),t=o=>String(o).padStart(2,"0");return`${t(s.getHours())}:${t(s.getMinutes())}:${t(s.getSeconds())}`}function D(){let i=document.getElementById("pluginsConsoleBody");if(!i)return;let s=N==="all"?$:$.filter(t=>(t.level||"INFO").toUpperCase()===N);if(s.length===0){let t=N==="all"?"Console stream becomes live when plugins emit stdout/stderr.":`No ${N} lines yet \xB7 waiting\u2026`;i.innerHTML=`
          <div class="admin-plugins-console-line">
            <span class="ts">\u2014</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${t}</span>
          </div>`;return}i.innerHTML=s.map(t=>{let o=M(t.ts),u=(t.msg||"").replace(/[<>&"]/g,n=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[n]),r=(t.plugin||"\u2014").replace(/[<>&"]/g,n=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[n]),e=(t.level||"INFO").toUpperCase();return`<div class="admin-plugins-console-line">
          <span class="ts">${o}</span>
          <span class="lv ${A(t.level)}">${e}</span>
          <span class="plg">${r}</span>
          <span class="msg">${u}</span>
        </div>`}).join("")}async function T(){try{let i=await fetch(`/admin/plugins/console?since=${p}`,{credentials:"same-origin"});if(!i.ok)return;let s=await i.json();if(!Array.isArray(s.events)||s.events.length===0)return;for($.unshift(...s.events);$.length>L;)$.pop();p=s.latest_seq||p,D()}catch{}}function y(){_||(_=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById("sec-plugins")},intervalMs:5e3,tick:T}))}async function g(){let i=document.getElementById("pluginsList");if(i)try{let s=await csrfFetch("/admin/plugins/list");if(!s.ok)throw new Error(`HTTP ${s.status}`);let t=await s.json(),o=t.plugins||[];if(R(t.upload_allowed!==!1),o.length===0){i.innerHTML='<div class="admin-plugins-row admin-plugins-empty"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("noPluginsFound")+"</span></div>",E([]);return}i.innerHTML=o.map(C).join(""),w(i),E(o)}catch(s){console.error("Failed to load plugins:",s),i.innerHTML='<div class="admin-plugins-row admin-plugins-empty is-error"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("loadPluginsFailed")+"</span></div>"}}function R(i){let s=document.getElementById("pluginsUploadBtn");s&&(s.disabled=!i,s.toggleAttribute("data-upload-disabled",!i),s.textContent=ServerI18n.t(i?"pluginsUploadBtnLabel":"pluginsUploadDisabled"),i?s.removeAttribute("title"):s.title="ALLOW_PLUGIN_UPLOAD")}function E(i){let s=i.length,t=i.filter(n=>n.enabled).length,o=s-t,u=i.map(n=>n.priority).filter(n=>typeof n=="number"),r=u.length?Math.round(u.reduce((n,a)=>n+a,0)/u.length):null,e=(n,a)=>{document.querySelectorAll(`[data-plugins-stat="${n}"]`).forEach(m=>{m.textContent=a})};e("loaded",s),e("running",t),e("paused",o),e("priority",r??"\u2014"),document.querySelectorAll("[data-plugins-count]").forEach(n=>{n.textContent=s})}function C(i){let{name:s,version:t,description:o,priority:u,enabled:r,is_user:e,file:n}=i,a=`plugin-toggle-${s}`,m=k(u),B=d(u),I=P(i),F=e&&n?`<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${c(n)}"
            data-plugin-name="${c(s)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${c(s)}">\u2298</button>`:"";return`
        <div class="admin-plugins-row" data-plugin="${c(s)}">
          <span class="admin-plugins-dot ${r?"is-running":"is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${c(s)}</div>
            ${o?`<div class="desc">${c(o)}</div>`:""}
          </div>
          <span class="admin-plugins-ver">${t?"v"+c(t):"\u2014"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${m}">${u??"\u2014"}${B?" \xB7 "+B:""}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${b(I)}">${I}</span>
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
      `}async function x(i,s){if(await window.HudConfirm?.open({icon:"\u2298",titleText:ServerI18n.t("pluginsRemoveModalTitle",{name:i}),subtitle:ServerI18n.t("cfmSubUninstallPlugin"),severity:"danger",bodyText:ServerI18n.t("pluginsRemoveBody",{filename:s}),confirmLabel:ServerI18n.t("pluginsRemoveConfirm")}))try{let o=await csrfFetch("/admin/plugins/uninstall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:s})}),u=await o.json().catch(()=>({}));if(!o.ok){showToast(u.error||ServerI18n.t("pluginsToastRemoveFailed",{status:o.status}),!1);return}showToast(ServerI18n.t("pluginsToastRemoved",{name:i}),!0),await g()}catch(o){showToast(ServerI18n.t("pluginsToastNetError",{msg:o.message||""}),!1)}}function P(i){let s=i.file||i.path||i.source||"";if(typeof s=="string"){if(s.endsWith(".py"))return"PY";if(s.endsWith(".js"))return"JS"}return(i.language||"PY").toUpperCase()}function k(i){return i==null?"is-muted":i<=10?"is-danger":i<=50?"is-warn":"is-cyan"}function b(i){return i==="JS"?"is-cyan":i==="PY"?"is-warn":"is-muted"}function d(i){return i==null?"":i<=10?"CRITICAL":i<=50?"HIGH":"NORMAL"}function w(i){i.querySelectorAll(".plugin-toggle").forEach(s=>{s.addEventListener("change",async function(){let t=this.dataset.pluginName,o=this.checked;await v(t,o,this)})}),i.querySelectorAll(".plugin-uninstall").forEach(s=>{s.addEventListener("click",function(){x(this.dataset.pluginName,this.dataset.pluginFilename)})})}async function v(i,s,t){let o=s?"/admin/plugins/enable":"/admin/plugins/disable";try{let u=await csrfFetch(o,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i})});if(!u.ok){let r=await u.json().catch(()=>({}));throw new Error(r.error||`HTTP ${u.status}`)}showToast(s?ServerI18n.t("pluginEnabled").replace("{name}",i):ServerI18n.t("pluginDisabled").replace("{name}",i),!0)}catch(u){console.error(`Failed to ${s?"enable":"disable"} plugin:`,u),showToast(u.message||ServerI18n.t("operationFailed"),!1),t&&(t.checked=!s)}}async function l(){let i=document.getElementById("pluginsReloadBtn");i&&(i.disabled=!0);try{let s=await csrfFetch("/admin/plugins/reload",{method:"POST"});if(!s.ok){let t=await s.json().catch(()=>({}));throw new Error(t.error||`HTTP ${s.status}`)}showToast(ServerI18n.t("pluginsReloaded"),!0),await g()}catch(s){console.error("Failed to reload plugins:",s),showToast(s.message||ServerI18n.t("reloadFailed"),!1)}finally{i&&(i.disabled=!1)}}})})()});var Kt=ge(()=>{(function(){"use strict";let c=window.AdminUtils&&window.AdminUtils.escapeHtml||function(l){return String(l).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},f={"messages.read":"pluginsUploadPermMessagesRead","messages.block":"pluginsUploadPermMessagesBlock","filters.add":"pluginsUploadPermFiltersAdd","session.read":"pluginsUploadPermSessionRead","overlay.write":"pluginsUploadPermOverlayWrite"},p=null,_=null;function N(){return p||(p=document.createElement("div"),p.className="admin-pu-backdrop",p.hidden=!0,p.innerHTML=`
      <div class="admin-pu-modal" role="dialog" aria-label="${ServerI18n.t("pluginsUploadTitle")}">
        <header class="admin-pu-head">
          <span class="admin-ui-monolabel" style="color: var(--color-ink-accent)">${ServerI18n.t("pluginsUploadTitle")}</span>
          <button type="button" class="admin-pu-close" aria-label="${ServerI18n.t("pluginsUploadCloseAriaLabel")}" data-pu-close>${window.AdminUtils.closeIcon}</button>
        </header>
        <nav class="admin-pu-steps" data-pu-steps aria-label="${ServerI18n.t("pluginsUploadProgressAriaLabel")}"></nav>
        <div class="admin-pu-body" data-pu-body></div>
      </div>`,document.body.appendChild(p),p.addEventListener("click",l=>{(l.target.matches("[data-pu-close]")||l.target===p)&&v()}),p)}function $(l){return[ServerI18n.t("pluginsUploadStepPick"),ServerI18n.t("pluginsUploadStepValidate"),ServerI18n.t("pluginsUploadStepConfirm"),ServerI18n.t("pluginsUploadStepInstall")].map((s,t)=>{let o=t+1,u=o<l,e=u?"is-done":o===l?"is-active":"";return(t>0?`<span class="admin-pu-step-line ${u?"is-done":""}"></span>`:"")+`<div class="admin-pu-step ${e}">
          <span class="circle">${u?"\u2713":o}</span>
          <span class="label">${s}</span>
        </div>`}).join("")}function L(l,i){_.step=l;let s=p.querySelector("[data-pu-steps]");s&&(s.innerHTML=$(l));let t=p.querySelector("[data-pu-body]");t&&(t.innerHTML=i)}function A(l){let i=l==="error-type"?ServerI18n.t("pluginsUploadErrorType"):l==="error-size"?ServerI18n.t("pluginsUploadErrorSize"):l==="error-multi"?ServerI18n.t("pluginsUploadErrorMulti"):l==="dragover"?ServerI18n.t("pluginsUploadDragoverMsg"):ServerI18n.t("pluginsUploadDropzoneMsg"),s=(l||"").startsWith("error")?"\u2715":l==="dragover"?"\u2193":"\u2191";return`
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
      </div>`}function M(){let l=p.querySelector("[data-pu-dropzone]"),i=p.querySelector("[data-pu-file]"),s=p.querySelector("[data-pu-browse]");s&&s.addEventListener("click",()=>i&&i.click()),i&&i.addEventListener("change",()=>{i.files&&i.files[0]&&D(i.files[0])}),l&&(l.addEventListener("click",()=>i&&i.click()),l.addEventListener("dragover",t=>{t.preventDefault(),l.classList.add("is-over")}),l.addEventListener("dragleave",()=>l.classList.remove("is-over")),l.addEventListener("drop",t=>{t.preventDefault(),l.classList.remove("is-over");let o=t.dataTransfer&&t.dataTransfer.files;if(!(!o||o.length===0)){if(o.length>1){L(1,A("error-multi")),M();return}D(o[0])}}))}function D(l){if(!l.name.match(/\.py$/i)){L(1,A("error-type")),M();return}if(l.size>256*1024){L(1,A("error-size")),M();return}_.file=l,L(2,T(l.name)),y(l)}function T(l){return`
      <div class="admin-pu-step2-loading">
        <div class="admin-pu-spinner"></div>
        <div class="admin-pu-loading-msg">${ServerI18n.t("pluginsUploadAnalyzing")}</div>
        <div class="admin-pu-loading-hint">${c(l)}</div>
      </div>`}async function y(l){try{let i=new FormData;i.append("file",l);let s=await window.csrfFetch("/admin/plugins/upload?dry_run=true",{method:"POST",body:i}),t=await s.json().catch(()=>({}));if(!s.ok&&!t.validation){window.showToast?.(t.error||ServerI18n.t("pluginsUploadToastUploadFailed",{status:s.status}),!1),L(1,A()),M();return}_.manifest=t.manifest||{},_.validation=t.validation||{},_.filename=t.filename||l.name,g(_)}catch(i){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:i.message||""}),!1),L(1,A()),M()}}function g(l){let i=l.manifest||{},s=l.validation||{},t="";if(!s.syntax_ok)t=R(s.syntax_err,l);else if(Object.keys(i).length===0)t=E(l);else{let o=(s.deps||[]).some(u=>u.status==="missing");t=P(i,s,l,o)}L(2,`<div class="admin-pu-step2">${t}</div>`),k()}function R(l,i){let s=l&&l.line?l.line:"?",t=l&&l.msg?l.msg:"syntax error";return`
      <div class="admin-pu-syntax-card">
        <div class="admin-pu-syntax-head">
          <span class="dot"></span>
          <span>SyntaxError \xB7 Line ${s}</span>
        </div>
        <pre class="admin-pu-syntax-body">${c(`>>> ${i.filename}
${t}`)}</pre>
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
      </footer>`}function C(l){return l==null?"is-muted":l<=10?"is-danger":l<=50?"is-warn":"is-cyan"}function x(l){if(l==null)return'<span class="admin-ui-pill admin-pu-pill is-muted">\u2014</span>';let i=C(l),s=l<=10?"CRITICAL":l<=50?"HIGH":"NORMAL";return`<span class="admin-ui-pill admin-pu-pill ${i}">${l} \xB7 ${s}</span>`}function P(l,i,s,t){let o=l.name||s.filename.replace(/\.(py|js)$/i,""),u=l.version?`v${c(l.version)}`:"\u2014",r=l.author?`@${c(l.author.replace(/^@/,""))}`:"\u2014",e=l.description||ServerI18n.t("pluginsUploadNoDescription"),n="PY",a="is-warn",m=Array.isArray(l.permissions)?l.permissions:[],B=Object.keys(f).map(se=>{let G=m.includes(se);return`
        <div class="admin-pu-perm-row ${G?"is-req":"is-not"}">
          <span class="dot">${G?"\u25CF":"\u25CB"}</span>
          <span class="key">${c(se)}</span>
          <span class="label">${c(ServerI18n.t(f[se]))}</span>
        </div>`}).join(""),I=i.deps||[],F=I.map(se=>{let G=se.status==="ok"?"is-ok":se.status==="warn"?"is-warn":"is-err",q=se.status==="ok"?"\u2713":se.status==="warn"?"\u26A0":"\u2717";return`
        <div class="admin-pu-dep-row ${G}">
          <span class="dot">${q}</span>
          <span class="name">${c(se.name)}</span>
          <span class="note">${c(se.note||"")}</span>
        </div>`}).join(""),K=i.duplicate_name?`
      <div class="admin-pu-dup-banner">
        ${ServerI18n.t("pluginsUploadDupWarning",{name:`<span class="mono">${c(o)}</span>`})}
      </div>`:"",z=I.length===0?"":`
      <section class="admin-pu-section">
        <span class="admin-ui-monolabel">${ServerI18n.t("mlDependencies")}</span>
        <div class="admin-pu-dep-list">${F}</div>
      </section>`;return`
      ${K}
      <div class="admin-pu-manifest-card">
        <div class="admin-pu-manifest-head">
          <span class="name">${c(o)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${u}</span>
          <span class="author">${r}</span>
          <span class="admin-ui-pill admin-pu-pill ${a}" style="margin-left:auto">${n}</span>
        </div>
        <div class="admin-pu-manifest-desc">${c(e)}</div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPriority")}</span>
          ${x(l.priority)}
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPermissions")}</span>
          <div class="admin-pu-perm-list">${B}</div>
        </section>
        ${z}
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="${t?"admin-ui-action admin-pu-btn":"admin-ui-action is-warn admin-pu-btn"}" ${t?"disabled":""} data-pu-confirm>${t?ServerI18n.t("pluginsUploadFixDeps"):ServerI18n.t("pluginsUploadContinueInstall")}</button>
      </footer>`}function k(){let l=p.querySelector("[data-pu-back]");l&&l.addEventListener("click",()=>{_.file=null,_.manifest=null,_.validation=null,L(1,A()),M()});let i=p.querySelector("[data-pu-confirm]");i&&i.addEventListener("click",()=>b());let s=p.querySelector("[data-pu-no-manifest-ack]");s&&i&&s.addEventListener("change",()=>{i.disabled=!s.checked})}function b(){let l=_.manifest||{},i=l.name||(_.filename||"").replace(/\.(py|js)$/i,""),s=l.version?`v${c(l.version)}`:"\u2014",t=Array.isArray(l.permissions)?l.permissions:[],o=t.length===0?`<div class="admin-pu-confirm-empty">${ServerI18n.t("pluginsUploadNoPermsDeclared")}</div>`:t.map(e=>`<div class="admin-pu-confirm-perm">\u25CF <span class="mono">${c(e)}</span></div>`).join("");L(3,`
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
            <li>${ServerI18n.t("pluginsUploadStepWrite",{path:`server/user_plugins/${c(_.filename||"")}`})}</li>
            <li>${ServerI18n.t("pluginsUploadStepHotReload")}</li>
            <li>${ServerI18n.t("pluginsUploadStepDefaultEnable",{priority:l.priority!=null?l.priority:100})}</li>
          </ol>
        </section>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-warn admin-pu-btn" data-pu-install>${ServerI18n.t("pluginsUploadConfirmInstall")}</button>
        </footer>
      </div>`);let u=p.querySelector("[data-pu-install]");u&&u.addEventListener("click",d);let r=p.querySelector("[data-pu-back]");r&&r.addEventListener("click",()=>g(_))}async function d(){L(4,`
      <div class="admin-pu-installing">
        <div class="admin-pu-spinner is-large"></div>
        <div class="admin-pu-installing-title">${ServerI18n.t("pluginsUploadInstalling")}</div>
        <div class="admin-pu-installing-progress" data-pu-progress>${ServerI18n.t("pluginsUploadProgressSteps")}</div>
        <div class="admin-pu-installing-hint">${ServerI18n.t("pluginsUploadDontClose")}</div>
      </div>`);try{let l=new FormData;l.append("file",_.file);let i=await window.csrfFetch("/admin/plugins/upload",{method:"POST",body:l}),s=await i.json().catch(()=>({}));if(!i.ok){window.showToast?.(s.error||ServerI18n.t("pluginsUploadToastInstallFailed",{status:i.status}),!1),g(_);return}window.showToast?.(ServerI18n.t("pluginsUploadToastInstalled",{name:s.name||_.filename}),!0),v();let t=document.getElementById("pluginsReloadBtn");t&&t.click()}catch(l){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:l.message||""}),!1),g(_)}}function w(){N(),_={step:1,file:null,manifest:null,validation:null,filename:null},L(1,A()),M(),p.hidden=!1,document.body.classList.add("admin-pu-open")}function v(){p&&(p.hidden=!0,document.body.classList.remove("admin-pu-open"),_=null)}window.AdminPluginUpload={open:w,close:v},document.addEventListener("click",l=>{let i=l.target.closest("#pluginsUploadBtn");i&&!i.disabled&&(l.preventDefault(),w())})})()});var Wt=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let f="sec-webhooks",p=12e3,_=[{slug:"on_danmu",labelKey:"webhooksEvtOnDanmu"},{slug:"on_danmu_blocked",labelKey:"webhooksEvtOnDanmuBlocked"},{slug:"on_poll_create",labelKey:"webhooksEvtOnPollCreate"},{slug:"on_poll_vote",labelKey:"webhooksEvtOnPollVote"},{slug:"on_poll_end",labelKey:"webhooksEvtOnPollEnd"},{slug:"on_session_start",labelKey:"webhooksEvtOnSessionStart"},{slug:"on_session_end",labelKey:"webhooksEvtOnSessionEnd"},{slug:"on_overlay_clear",labelKey:"webhooksEvtOnOverlayClear"},{slug:"on_audit_alert",labelKey:"webhooksEvtOnAuditAlert"},{slug:"on_plugin_change",labelKey:"webhooksEvtOnPluginChange"}];function N(o,u){return o?o.length>u?o.slice(0,u)+"\u2026":o:""}function $(o){if(!o)return"\u2014";try{let u=new Date(o),r=Math.max(0,(Date.now()-u.getTime())/1e3);return r<60?ServerI18n.t("webhooksTimeAgoSeconds",{n:Math.floor(r)}):r<3600?ServerI18n.t("webhooksTimeAgoMinutes",{n:Math.floor(r/60)}):r<86400?ServerI18n.t("webhooksTimeAgoHours",{n:Math.floor(r/3600)}):ServerI18n.t("webhooksTimeAgoDays",{n:Math.floor(r/86400)})}catch{return"\u2014"}}function L(o){if(!o)return"\u2014";try{return new URL(o).hostname}catch{return N(o,30)}}function A(o){return o==="active"?"is-success":o==="degraded"?"is-warn":"is-muted"}let M={hooks:[],deliveries:[],stats:null,selectedHookId:null,deliveryFilter:"all",pollTimer:0,eventCatalog:_,eventCatalogLoaded:!1};function D(){let o=document.getElementById("settings-grid");!o||document.getElementById(f)||(o.insertAdjacentHTML("beforeend",`
      <details id="${f}" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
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
    `),T())}function T(){let o=document.getElementById(f);if(!o)return;let u=document.getElementById("wh-register-form");u&&u.addEventListener("submit",async e=>{e.preventDefault();let n=document.getElementById("wh-url").value.trim();if(!n)return;let a=Array.from(u.querySelectorAll('input[name="wh-event"]:checked')).map(F=>F.value);if(a.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let m=document.getElementById("wh-format").value,B=document.getElementById("wh-secret").value.trim(),I={url:n,events:a,format:m};B&&(I.secret=B);try{let F=await csrfFetch("/admin/webhooks/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(I)}),K=await F.json();F.ok&&K.hook_id?(showToast(ServerI18n.t("webhookRegistered")),u.reset(),x(),u.hidden=!0,await y()):showToast(K.error||ServerI18n.t("registrationFailed"),!1)}catch(F){console.error("Webhook register error:",F),showToast(ServerI18n.t("registrationFailed"),!1)}});async function r(e){let n=o.querySelector("[data-wh-try-result]"),a=document.getElementById("wh-url").value.trim(),m=Array.from(u.querySelectorAll('input[name="wh-event"]:checked')).map(F=>F.value);if(!a){document.getElementById("wh-url").focus();return}if(m.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let B={url:a,events:m,format:document.getElementById("wh-format").value},I=document.getElementById("wh-secret").value.trim();I&&(B.secret=I),e.disabled=!0,n.hidden=!1,n.dataset.state="pending",n.textContent=ServerI18n.t("webhooksTrySending");try{let F=await csrfFetch("/admin/webhooks/try",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(B)}),K=await F.json().catch(()=>({}));if(F.ok&&K.ok)n.dataset.state="ok",n.textContent=ServerI18n.t("webhooksTryOk",{status:K.status});else{n.dataset.state="fail";let z=K.error==="Validation failed"?ServerI18n.t("webhooksTryInvalid"):K.error||"";n.textContent=ServerI18n.t("webhooksTryFail",{reason:z})}}catch(F){n.dataset.state="fail",n.textContent=ServerI18n.t("webhooksTryFail",{reason:String(F&&F.message||F)})}finally{e.disabled=!1}}o.addEventListener("click",e=>{if(e.target.closest("[data-wh-action='show-add']")){u&&(u.hidden=!1);return}if(e.target.closest("[data-wh-action='hide-add']")){u&&(u.hidden=!0);return}let m=e.target.closest("[data-wh-action='try']");if(m){r(m);return}let B=e.target.closest("[data-wh-log-filter]");if(B){M.deliveryFilter=B.dataset.whLogFilter,o.querySelectorAll("[data-wh-log-filter]").forEach(h=>{h.classList.toggle("is-active",h.dataset.whLogFilter===M.deliveryFilter)}),w();return}let I=e.target.closest("[data-wh-action='test']");if(I){e.stopPropagation(),i(I.dataset.whHookId);return}let F=e.target.closest("[data-wh-action='settings']");if(F){e.stopPropagation(),v(F.dataset.whHookId);return}if(e.target.closest("[data-wh-action='close-detail']")){M.selectedHookId=null,l(),b();return}let z=e.target.closest("[data-wh-action='detail-ping']");if(z){i(z.dataset.whHookId);return}let se=e.target.closest("[data-wh-action='detail-toggle']");if(se){s(se.dataset.whHookId,se.dataset.whNextEnabled==="1");return}let G=e.target.closest("[data-wh-action='detail-delete']");if(G){t(G.dataset.whHookId);return}let q=e.target.closest("[data-wh-hook-row]");if(q&&!e.target.closest("button")){v(q.dataset.whHookId);return}}),M.stopPoll||(M.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(f)},intervalMs:p,tick:y}))}async function y(){await E(),await Promise.all([g(),R()]),P(),b(),w(),l()}async function g(){try{let u=await(await csrfFetch("/admin/webhooks/list")).json();M.hooks=Array.isArray(u.webhooks)?u.webhooks:[]}catch{M.hooks=[]}}async function R(){try{let o=await fetch("/admin/webhooks/deliveries?limit=50",{credentials:"same-origin"});if(!o.ok)return;let u=await o.json();M.deliveries=Array.isArray(u.deliveries)?u.deliveries:[],M.stats=u.stats||null}catch{}}async function E(){if(!M.eventCatalogLoaded)try{let o=await fetch("/admin/webhooks/events",{credentials:"same-origin"});if(o.ok){let u=await o.json(),r=Array.isArray(u.events)?u.events:[];r.length&&(M.eventCatalog=r)}}catch{}finally{M.eventCatalogLoaded=!0,x()}}function C(o){let u=o&&o.slug?String(o.slug):"";if(o&&o.labelKey){let m=ServerI18n.t(o.labelKey);return{slug:u,label:m?m+" \xB7 "+u:u,title:m}}let r=o&&o.zh?String(o.zh):"",e=o&&o.en?String(o.en):"",n=window.ServerI18n&&ServerI18n.currentLang||"zh",a=(o&&o[n]?String(o[n]):"")||e||r;return{slug:u,label:a?a+" \xB7 "+u:u,title:r&&e?r+" \xB7 "+e:r||e}}function x(){let o=document.querySelector("[data-wh-register-events]");o&&(o.innerHTML=M.eventCatalog.map(function(u){let r=C(u);if(!r.slug)return"";let e=r.slug==="on_danmu"?" checked":"";return'<label title="'+c(r.title)+'"><input type="checkbox" name="wh-event" value="'+c(r.slug)+'"'+e+" /> "+c(r.label)+"</label>"}).join(""))}function P(){let o=document.querySelector("[data-wh-stats]");if(!o)return;let u=M.stats||{endpoints_enabled:0,endpoints_total:0,deliveries_24h:0,failed_pending_retry:0,dropped_24h:0};o.innerHTML=`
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
        <div class="k">${ServerI18n.t("webhooksStatDroppedLabel",{n:k()})}</div>
        <div class="v" style="color:${u.dropped_24h>0?"var(--hud-crimson)":"var(--color-text-secondary)"}">${u.dropped_24h}</div>
      </div>`}function k(){return M.hooks.length&&M.hooks[0].retry_count||3}function b(){let o=document.getElementById("wh-list"),u=document.querySelector("[data-wh-count]");if(o){if(u&&(u.textContent=String(M.hooks.length)),M.hooks.length===0){o.innerHTML="";let r=window.AdminEmpty.renderCustom({icon:"\u21CC",title:ServerI18n.t("webhooksEmptyTitle"),desc:ServerI18n.t("webhooksEmptyDesc"),actionLabel:ServerI18n.t("webhooksEmptyActionLabel"),action:()=>{let e=document.getElementById("wh-register-form");e&&(e.hidden=!1),document.getElementById("wh-url")?.focus()}});r.dataset.emptyKind="webhooks",o.appendChild(r);return}o.innerHTML=M.hooks.map(d).join("")}}function d(o){let u=c(o.id||""),r=Number(o.success_count)||0,e=Number(o.fail_count)||0,n=r+e,a=n>0?Math.round(r/n*1e3)/10:100,m=o.enabled!==!1,B=Number(o.last_status)||null,I=m?B&&B>=400||o.last_error?"degraded":"active":"paused",F=I==="active"?"var(--hud-lime)":I==="degraded"?"var(--hud-amber)":"var(--color-text-secondary)",K=I==="active"?"ACTIVE":I==="degraded"?"DEGRADED":"PAUSED",z=M.selectedHookId===o.id?" is-selected":"",se=A(I),G=(o.events||[]).map(function(h){return'<span class="admin-ui-pill admin-wh-evt-chip">'+c(h)+"</span>"}).join(""),q=o.last_error?'<div class="admin-wh-card-warn">\u26A0 '+c(N(o.last_error,90))+"</div>":"";return`
      <article class="admin-wh-card${z}" data-wh-hook-row data-wh-hook-id="${u}">
        <div class="admin-wh-card-head">
          <span class="dot" style="background:${F};box-shadow:${m?"0 0 6px "+F:"none"}"></span>
          <span class="name">${c(L(o.url))}</span>
          <span class="admin-ui-pill admin-wh-status-pill ${se}">${K}</span>
          <span class="last">last \xB7 ${c($(o.last_delivery_at))}</span>
        </div>
        <div class="admin-wh-card-url">${c(o.url)}</div>
        <div class="admin-wh-card-events">${G}</div>
        ${q}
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
      </article>`}function w(){let o=document.getElementById("wh-log-list");if(!o)return;let u=M.deliveries.filter(function(r){return M.deliveryFilter==="all"?!0:M.deliveryFilter==="failed"?!r.ok:M.deliveryFilter==="2xx"?r.code&&r.code>=200&&r.code<300:M.deliveryFilter==="5xx"?r.code&&r.code>=500:!0});if(u.length===0){o.innerHTML=`<div class="admin-wh-empty">${ServerI18n.t("webhooksLogEmpty")}</div>`;return}o.innerHTML=u.map(function(r){let e=r.ts?new Date(r.ts).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014",n=r.code?String(r.code):"\u2014",a=r.ok?"var(--hud-lime)":"var(--hud-crimson)",m=r.duration_ms?r.duration_ms>=1e3?(r.duration_ms/1e3).toFixed(1)+"s":r.duration_ms+"ms":"\u2014",B=r.ok?"var(--color-text-strong)":"var(--hud-amber)",I=c(L(r.hook_url||"")),F=(r.retries||0)===0?"\u2014":"\xD7"+r.retries,K=(r.retries||0)>0?"var(--hud-amber)":"var(--color-text-muted)";return`
        <div class="admin-wh-log-row${r.dropped?" is-dropped":""}">
          <span class="time">${c(e)}</span>
          <span class="code" style="color:${a};border-color:${a}55;background:${a}15;">${n}</span>
          <span class="dur" style="color:${B}">${c(m)}</span>
          <span class="ep">${I}</span>
          <span class="evt">${c(r.event||"")}</span>
          <span class="retry" style="color:${K}">${F}</span>
        </div>`}).join("")}function v(o){M.selectedHookId=o,b(),l()}function l(){let o=document.querySelector("[data-wh-detail]");if(!o)return;let u=M.hooks.find(function(I){return I.id===M.selectedHookId});if(!u){o.hidden=!0,o.innerHTML="";return}o.hidden=!1;let r=u.enabled!==!1,e=Number(u.last_status)||null,n=r?e&&e>=400||u.last_error?"var(--hud-amber)":"var(--hud-lime)":"var(--color-text-secondary)",a=new Set(u.events||[]),m=M.eventCatalog.map(function(I){let F=C(I),K=a.has(F.slug);return'<label class="admin-ui-chip admin-wh-detail-evt '+(K?"is-active is-on":"")+'" title="'+c(F.title)+'"><span aria-hidden="true">'+(K?"\u2713":"\u25CB")+"</span><span>"+c(F.label)+"</span></label>"}).join(""),B={event:u.events&&u.events[0]||"on_danmu",ts:Math.floor(Date.now()/1e3),hook_id:u.id,data:{text:ServerI18n.t("webhooksSamplePayloadText"),color:"#ffffff",size:50}};o.innerHTML='<div class="admin-wh-detail-head"><span class="dot" style="background:'+n+";box-shadow:0 0 6px "+n+'"></span><span class="name">'+c(L(u.url))+'</span><span class="admin-ui-spacer" aria-hidden="true"></span><button type="button" class="admin-ui-action admin-wh-detail-close" data-wh-action="close-detail" aria-label="'+ServerI18n.t("webhooksCloseAriaLabel")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("webhooksEventSubscriptionsLabel")+'</div><div class="admin-wh-detail-events">'+m+'</div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whRetryPolicy")+'</div><div class="admin-wh-detail-policy"><div><span class="k">'+ServerI18n.t("whMaxRetries")+'</span><span class="v">'+(u.retry_count!=null?u.retry_count:3)+'</span></div><div><span class="k">'+ServerI18n.t("whBackoff")+'</span><span class="v">'+ServerI18n.t("whBackoffValue")+'</span></div><div><span class="k">'+ServerI18n.t("whTimeout")+'</span><span class="v">5,000 ms</span></div><div><span class="k">'+ServerI18n.t("whHmacSign")+'</span><span class="v" style="color: var(--color-ink-success)">'+(u.secret?"SHA-256 \xB7 X-Webhook-Signature":ServerI18n.t("webhooksSecretNotSet"))+'</span></div></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whPayloadSample")+'</div><pre class="admin-wh-detail-payload">'+c(JSON.stringify(B,null,2))+'</pre><div class="admin-wh-detail-actions"><button type="button" class="admin-ui-action is-primary admin-wh-detail-action" data-wh-action="detail-ping" data-wh-hook-id="'+c(u.id)+'">'+ServerI18n.t("webhooksDetailPingBtn")+'</button><button type="button" class="admin-ui-action is-warn admin-wh-detail-action" data-wh-action="detail-toggle" data-wh-hook-id="'+c(u.id)+'" data-wh-next-enabled="'+(r?"0":"1")+'">'+(r?ServerI18n.t("webhooksDetailPauseBtn"):ServerI18n.t("webhooksDetailEnableBtn"))+'</button><button type="button" class="admin-ui-action is-danger admin-wh-detail-action" data-wh-action="detail-delete" data-wh-hook-id="'+c(u.id)+'">'+ServerI18n.t("webhooksDetailDeleteBtn")+"</button></div>"}async function i(o){if(o)try{let u=await csrfFetch("/admin/webhooks/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:o})}),r=await u.json();u.ok?showToast(ServerI18n.t("testPayloadSent")):showToast(r.error||ServerI18n.t("testFailed"),!1),setTimeout(y,1500)}catch(u){console.error("Webhook test error:",u),showToast(ServerI18n.t("testFailed"),!1)}}async function s(o,u){if(o)try{let r=await csrfFetch("/admin/webhooks/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:o,enabled:u})}),e=await r.json();if(!r.ok){showToast(e.error||ServerI18n.t("webhooksToggleFailed"),!1);return}let n=M.hooks.find(function(a){return a.id===o});n&&(n.enabled=e.enabled),showToast(e.enabled?ServerI18n.t("webhooksEnabledToast"):ServerI18n.t("webhooksPausedToast")),P(),b(),l()}catch(r){console.error("Webhook toggle error:",r),showToast(ServerI18n.t("webhooksToggleFailed"),!1)}}async function t(o){if(!(!o||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("webhooksDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteWebhook"),severity:"danger",body:ServerI18n.t("deleteWebhookConfirm"),confirmLabel:ServerI18n.t("webhooksConfirmDeleteLabel")})))try{let r=await csrfFetch("/admin/webhooks/unregister",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:o})}),e=await r.json();r.ok?(showToast(ServerI18n.t("webhookDeleted")),M.selectedHookId===o&&(M.selectedHookId=null),y()):showToast(e.error||ServerI18n.t("deleteFailed"),!1)}catch(r){console.error("Webhook delete error:",r),showToast(ServerI18n.t("deleteFailed"),!1)}}document.addEventListener("admin-route-mount",({detail:o})=>{o.route==="system"&&o.leaf==="integrations"&&D()})})()});var Gt=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let f="sec-sounds",p=null,_=[],N=[];async function $(){try{let d=await window.csrfFetch("/admin/sounds/list",{method:"GET"});if(!d.ok)throw new Error(await d.text());let w=await d.json();_=w.sounds||[],N=w.rules||[],window.AdminTabs?.setTabCount?.("assets","sounds",_.length||"")}catch(d){console.error("Failed to fetch sounds:",d),window.showToast(ServerI18n.t("loadSoundsFailed"),!1),_=[],N=[]}}async function L(d,w){let v=new FormData;v.append("file",d),v.append("name",w);let l=await window.csrfFetch("/admin/sounds/upload",{method:"POST",body:v}),i=await l.json();if(!l.ok)throw new Error(i.error||"Upload failed");return i}async function A(d){let w=await window.csrfFetch("/admin/sounds/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:d})}),v=await w.json();if(!w.ok)throw new Error(v.error||"Delete failed");return v}async function M(d){let w=await window.csrfFetch("/admin/sounds/rules/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)}),v=await w.json();if(!w.ok)throw new Error(v.error||"Failed to add rule");return v}async function D(d){let w=await window.csrfFetch("/admin/sounds/rules/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:d})}),v=await w.json();if(!w.ok)throw new Error(v.error||"Failed to delete rule");return v}function T(){let d=document.getElementById("soundsList");if(d){if(_.length===0){d.innerHTML="";var w=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundsUploaded"),desc:ServerI18n.t("soundsEmptyDesc")});w.dataset.emptyKind="sounds",w.style.gridColumn="1 / -1",d.appendChild(w);return}d.innerHTML=_.map(function(l){var i=c(l.name),s=Math.round((l.volume!=null?l.volume:1)*100);return'<div class="admin-sounds-tile" data-sound-name="'+c(l.name)+'"><div class="name" title="'+i+'">'+i+'</div><div class="admin-sounds-tile-volume" style="display:flex;align-items:center;gap:6px;margin-top:6px"><span class="admin-ui-monolabel" style="font-size:11px">'+ServerI18n.t("mlVolume")+'</span><input type="range" class="sound-volume-slider" data-name="'+c(l.name)+'" min="0" max="100" step="1" value="'+s+'" style="flex:1;min-width:80px;max-width:120px;accent-color:var(--color-primary)" /><span class="admin-ui-monolabel sound-volume-label" data-name="'+c(l.name)+'" style="min-width:32px;text-align:right">'+s+'%</span></div><div class="actions" style="margin-top:6px"><button type="button" class="admin-ui-chip is-active sound-play-btn" data-name="'+c(l.name)+'">'+c(ServerI18n.t("previewBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sound-delete-btn" data-name="'+c(l.name)+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}).join(""),d.querySelectorAll(".sound-play-btn").forEach(function(l){l.addEventListener("click",function(){var i=l.dataset.name,s=_.find(function(t){return t.name===i});s&&(p&&(p.pause(),p=null),p=new Audio(s.url),p.volume=.5,p.play().catch(function(t){console.warn("Audio preview failed:",t)}))})}),d.querySelectorAll(".sound-delete-btn").forEach(function(l){l.addEventListener("click",async function(){var i=l.dataset.name;if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("soundsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSound"),severity:"danger",bodyText:ServerI18n.t("deleteSoundConfirm").replace("{name}",i),confirmLabel:ServerI18n.t("soundsDeleteConfirm")}))try{await A(i),window.showToast(ServerI18n.t("soundDeleted").replace("{name}",i),!0),await $(),T(),g()}catch(t){window.showToast(t.message,!1)}})});var v={};d.querySelectorAll(".sound-volume-slider").forEach(function(l){var i=l.dataset.name,s=d.querySelector('.sound-volume-label[data-name="'+CSS.escape(i)+'"]');l.addEventListener("input",function(){s&&(s.textContent=l.value+"%"),clearTimeout(v[i]),v[i]=setTimeout(function(){y(i,Number(l.value)/100)},300)}),l.addEventListener("change",function(){clearTimeout(v[i]),y(i,Number(l.value)/100)})})}}async function y(d,w){try{var v=await window.csrfFetch("/admin/sounds/"+encodeURIComponent(d)+"/volume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({volume:w})}),l=await v.json();if(!v.ok){window.showToast(l.error||"Volume update failed",!1);return}var i=_.find(function(s){return s.name===d});i&&(i.volume=w),window.showToast(ServerI18n.t("soundsToastVolumeSaved",{pct:Math.round(w*100)}),!0)}catch(s){console.warn("[admin-sounds] volume save failed:",s),window.showToast("Network error",!1)}}function g(){let d=document.getElementById("ruleSoundName");if(!d)return;let w=d.value;if(d.innerHTML="",_.length===0){let v=document.createElement("option");v.value="",v.textContent=ServerI18n.t("noSoundsAvailable"),v.disabled=!0,d.appendChild(v);return}_.forEach(v=>{let l=document.createElement("option");l.value=v.name,l.textContent=v.name,d.appendChild(l)}),w&&[...d.options].some(v=>v.value===w)&&(d.value=w)}function R(){let d=document.getElementById("rulesList");if(d){if(N.length===0){d.innerHTML="";var w=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundRules"),desc:ServerI18n.t("soundsRulesEmptyDesc")});w.dataset.emptyKind="sound-rules",d.appendChild(w);return}d.innerHTML=N.map(function(v){var l=v.trigger_type==="all"?ServerI18n.t("triggerAllMessages"):v.trigger_type==="keyword"?ServerI18n.t("triggerKeywordPrefix").replace("{value}",v.trigger_value):ServerI18n.t("triggerEffectPrefix").replace("{value}",v.trigger_value),i=Math.round((v.volume!=null?v.volume:1)*100),s=ServerI18n.t("soundDetailLine").replace("{sound}",v.sound_name).replace("{vol}",i).replace("{cd}",v.cooldown!=null?v.cooldown:0);return'<div class="admin-sounds-rule" data-rule-id="'+c(String(v.id))+'"><div class="admin-sounds-rule-body"><div class="admin-sounds-rule-trigger">'+c(l)+'</div><div class="admin-sounds-rule-detail">'+c(s)+'</div></div><button type="button" class="admin-ui-chip is-danger sound-rule-del-btn" data-rule-id="'+c(String(v.id))+'">'+window.AdminUtils.closeIcon+"</button></div>"}).join(""),d.querySelectorAll(".sound-rule-del-btn").forEach(function(v){v.addEventListener("click",async function(){try{await D(v.dataset.ruleId),window.showToast(ServerI18n.t("soundRuleDeleted"),!0),await $(),R()}catch(l){window.showToast(l.message,!1)}})})}}function E(){let d=document.getElementById("soundUploadBtn");d&&d.addEventListener("click",async()=>{let w=document.getElementById("soundFileInput"),v=document.getElementById("soundNameInput"),l=w.files[0];if(!l){window.showToast(ServerI18n.t("selectAudioFile"),!1);return}let i=v.value.trim();if(!i){window.showToast(ServerI18n.t("enterSoundName"),!1);return}d.disabled=!0,d.textContent=ServerI18n.t("uploadingStatus");try{await L(l,i),window.showToast(ServerI18n.t("soundUploaded").replace("{name}",i),!0),w.value="",v.value="",await $(),T(),g()}catch(s){window.showToast(s.message,!1)}finally{d.disabled=!1,d.textContent=ServerI18n.t("soundsUploadIdle")}})}function C(){let d=document.getElementById("addRuleBtn");d&&d.addEventListener("click",async()=>{let w=document.getElementById("ruleTriggerType").value,v=document.getElementById("ruleTriggerValue").value.trim(),l=document.getElementById("ruleSoundName").value,i=document.getElementById("ruleVolume"),s=document.getElementById("ruleCooldown");if(w!=="all"&&!v){window.showToast(ServerI18n.t("enterTriggerValue"),!1);return}if(!l){window.showToast(ServerI18n.t("selectSound"),!1);return}let t=parseInt(i.value,10)/100,o=parseInt(s.value,10)||0,u={trigger_type:w,trigger_value:w==="all"?"":v,sound_name:l,volume:Math.max(0,Math.min(1,t)),cooldown:Math.max(0,o)};d.disabled=!0;try{await M(u),window.showToast(ServerI18n.t("soundRuleAdded"),!0),document.getElementById("ruleTriggerValue").value="",await $(),R()}catch(r){window.showToast(r.message,!1)}finally{d.disabled=!1}})}function x(){let d=document.getElementById("ruleTriggerType"),w=document.getElementById("ruleTriggerValue");if(!d||!w)return;function v(){d.value==="all"?(w.disabled=!0,w.placeholder=ServerI18n.t("triggerValueAllPlaceholder"),w.value=""):d.value==="keyword"?(w.disabled=!1,w.placeholder=ServerI18n.t("triggerValueKeywordPlaceholder")):d.value==="effect"&&(w.disabled=!1,w.placeholder=ServerI18n.t("triggerValueEffectPlaceholder"))}d.addEventListener("change",v),v()}function P(){let d=document.getElementById("ruleVolume"),w=document.getElementById("ruleVolumeLabel");!d||!w||d.addEventListener("input",()=>{w.textContent=d.value+"%"})}function k(){return`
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
    `}async function b(){let d=document.getElementById("assets-grid");if(!(!d||document.getElementById(f))){if(d.insertAdjacentHTML("beforeend",k()),window.AdminSkeletons){let w=document.getElementById("soundsList");w&&(w.innerHTML="",w.appendChild(window.AdminSkeletons.listRows({rows:3})));let v=document.getElementById("rulesList");v&&(v.innerHTML="",v.appendChild(window.AdminSkeletons.listRows({rows:3})))}await $(),T(),g(),R(),E(),C(),x(),P()}}document.addEventListener("admin-route-mount",({detail:d})=>{d.route==="assets"&&b()})})()});var Vt=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let f=/^[a-zA-Z0-9_]{1,32}$/,p=".png,.gif,.webp",_="sec-emojis",N=[];function $(){return`
      <div id="${_}" class="admin-emojis-page admin-em-v4 hud-page-stack lg:col-span-2" data-tpl="B">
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
              <input id="emojiFileInput" type="file" accept="${p}" />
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
    `}function L(k){let b=":"+k.name+":",d=Number(k.used)||0,w=d>0?ServerI18n.t("emojisUsedCount",{n:d}):ServerI18n.t("emojisNeverUsed");return'<div class="admin-em-v4__tile" data-em-name="'+D(k.name)+'"><div class="admin-em-v4__tile-thumb"><img src="'+D(k.url)+'" alt="'+D(b)+'" loading="lazy" /></div><div class="admin-em-v4__tile-name">'+c(b)+'</div><div class="admin-em-v4__tile-meta">'+c(w)+'</div><span class="admin-em-v4__tile-dot" aria-label="'+ServerI18n.t("enabled")+'"></span><div class="admin-em-v4__tile-actions"><button type="button" class="emoji-copy-btn" data-label="'+D(b)+'" title="'+D(ServerI18n.t("copyToClipboard"))+'">'+ServerI18n.t("emojisCopyBtn")+'</button><button type="button" class="emoji-delete-btn" data-name="'+D(k.name)+'" title="'+D(ServerI18n.t("deleteEmoji"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function A(k){let b=document.querySelector("[data-em-quota-label]"),d=document.querySelector("[data-em-quota-fill]");if(!b||!d)return;let w=k.length,v=100;b.textContent=ServerI18n.t("emojisQuotaUsed",{n:w,max:v}),d.style.width=Math.min(100,w/v*100)+"%"}function M(k){let b=document.querySelector("[data-em-preview-body]");if(!b)return;if(!k||k.length===0){b.innerHTML='<span class="admin-em-v4__preview-empty">'+ServerI18n.t("emojisPreviewEmpty")+"</span>";return}let w=k.slice(0,3).map(v=>`<span class="admin-em-v4__preview-pair"><code>:${c(v.name)}:</code> \u2192 <img src="${D(v.url)}" alt=":${D(v.name)}:" /></span>`);b.innerHTML=ServerI18n.t("emojisPreviewTyping",{pairs:w.join(" \xB7 ")})}function D(k){return c(k)}function T(k){var b=document.getElementById("emojiGrid"),d=document.getElementById("emojiCount");b&&(!k||k.length===0?(window.AdminEmpty?(b.innerHTML="",b.appendChild(window.AdminEmpty.renderCustom({icon:"\u229E",title:ServerI18n.t("emojisEmptyTitle"),desc:ServerI18n.t("emojisEmptyDesc"),actionLabel:ServerI18n.t("emojisEmptyAction"),action:function(){var w=document.getElementById("emojiFileInput");w&&w.click()}}))):b.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("noEmojisUploaded"))+"</div>",d&&(d.textContent="0")):(b.innerHTML=k.map(L).join(""),d&&(d.textContent=String(k.length))),A(N),M(N))}function y(){var k=document.getElementById("emojiGrid");if(k)if(window.AdminSkeletons){k.innerHTML="";for(var b=0;b<8;b++){var d=document.createElement("div");d.className="admin-em-v4__tile admin-em-v4__tile--skel";var w=document.createElement("div");w.className="admin-em-v4__tile-thumb";var v=document.createElement("div");v.className="admin-skel",v.style.width="100%",v.style.height="100%",w.appendChild(v),d.appendChild(w);var l=document.createElement("div");l.className="admin-skel admin-skel-bar",l.style.width="60%",l.style.height="8px",l.style.margin="6px auto",d.appendChild(l),k.appendChild(d)}}else k.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadingEmojis"))+"</div>"}async function g(){try{var k=await fetch("/admin/emojis/list",{method:"GET",credentials:"same-origin"});if(!k.ok)throw new Error("HTTP "+k.status);var b=await k.json();N=b.emojis||[],window.AdminTabs?.setTabCount?.("assets","emojis",N.length||""),R()}catch(w){console.error("[admin-emojis] fetch failed:",w);var d=document.getElementById("emojiGrid");d&&(d.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadEmojiFailed"))+"</div>")}}function R(){var k=document.getElementById("emojiSearchInput"),b=(k&&k.value||"").trim().toLowerCase(),d=b?N.filter(function(w){return(w.name||"").toLowerCase().includes(b)}):N;T(d)}async function E(){var k=document.getElementById("emojiNameInput"),b=document.getElementById("emojiFileInput"),d=document.getElementById("emojiUploadBtn");if(!(!k||!b||!d)){var w=k.value.trim(),v=b.files&&b.files[0];if(!w){showToast(ServerI18n.t("emojiNameRequired"),!1),k.focus();return}if(!f.test(w)){showToast(ServerI18n.t("emojiNameInvalid"),!1),k.focus();return}if(!v){showToast(ServerI18n.t("emojiFileRequired"),!1);return}var l=v.name.split(".").pop().toLowerCase();if(!["png","gif","webp"].includes(l)){showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}d.disabled=!0,d.textContent=ServerI18n.t("uploadingStatus");try{var i=new FormData;i.append("name",w),i.append("emojifile",v);var s=await csrfFetch("/admin/emojis/upload",{method:"POST",body:i}),t=await s.json();s.ok?(showToast(t.message||ServerI18n.t("emojiUploadFallback")),k.value="",b.value="",await g()):showToast(t.error||ServerI18n.t("uploadFailed"),!1)}catch(o){console.error("[admin-emojis] upload error:",o),showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{d.disabled=!1,d.textContent=ServerI18n.t("emojisUploadBtnIdle")}}}async function C(k){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("emojisDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteEmoji"),severity:"danger",bodyText:ServerI18n.t("deleteEmojiConfirm").replace("{name}",k),confirmLabel:ServerI18n.t("emojisDeleteConfirm")}))try{var d=await csrfFetch("/admin/emojis/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:k})}),w=await d.json();d.ok?(showToast(w.message||ServerI18n.t("emojiDeleteFallback")),await g()):showToast(w.error||ServerI18n.t("deleteFailed"),!1)}catch(v){console.error("[admin-emojis] delete error:",v),showToast(ServerI18n.t("deleteNetworkError"),!1)}}function x(k){return window.AdminUtils.copyText(k,ServerI18n.t("copiedLabel").replace("{label}",k))}function P(){var k=document.getElementById("assets-grid");if(!(!k||document.getElementById(_))){k.insertAdjacentHTML("beforeend",$());var b=document.getElementById("emojiUploadBtn");b&&b.addEventListener("click",E);var d=document.getElementById("emojiNameInput");d&&d.addEventListener("keydown",function(s){s.key==="Enter"&&(s.preventDefault(),E())});var w=document.getElementById("emojiSearchInput");w&&w.addEventListener("input",R);var v=document.getElementById("emojiGrid");v&&v.addEventListener("click",function(s){var t=s.target.closest(".emoji-copy-btn");if(t){x(t.dataset.label);return}var o=s.target.closest(".emoji-delete-btn");o&&C(o.dataset.name)});var l=document.querySelector("[data-em-dropzone]"),i=document.getElementById("emojiFileInput");l&&i&&(["dragenter","dragover"].forEach(function(s){l.addEventListener(s,function(t){t.preventDefault(),l.classList.add("is-dragover")})}),["dragleave","drop"].forEach(function(s){l.addEventListener(s,function(t){t.preventDefault(),l.classList.remove("is-dragover")})}),l.addEventListener("drop",function(s){var t=s.dataTransfer&&s.dataTransfer.files&&s.dataTransfer.files[0];if(t){var o=new DataTransfer;o.items.add(t),i.files=o.files;var u=document.getElementById("emojiNameInput");if(u&&!u.value){var r=t.name.replace(/\.[a-z0-9]+$/i,"").replace(/[^a-zA-Z0-9_]/g,"_");u.value=r.slice(0,32),u.focus()}l.classList.add("is-dropping"),setTimeout(function(){l.classList.remove("is-dropping")},1200)}})),y(),g()}}document.addEventListener("admin-route-mount",({detail:k})=>{k.route==="assets"&&P()})})()});var zt=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml,f="sec-stickers",p=["png","gif","webp"],_=".gif,.png,.webp",N="__all__",$=[],L=[],A=N;function M(w){return c(w)}function D(){var w=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,v=w?`
          <div class="admin-ui-monolabel" style="margin-bottom:10px">${ServerI18n.t("stickersAddLabel")}</div>
          <div class="admin-stickers-upload">
            <label class="admin-stickers-field">
              <span class="admin-ui-monolabel">${ServerI18n.t("stickersFileHint")}</span>
              <input
                type="file"
                id="stickerFileInput"
                accept="${_}"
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
            ${w?`<div class="admin-ui-card">${v}</div>`:""}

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
    `}function T(w){return w===N?$.length:$.filter(function(v){return v.pack_id===w}).length}function y(){var w=document.getElementById("stickerPackList");if(w){var v='<button type="button" class="admin-stickers-pack'+(A===N?" is-active":"")+'" data-pack="'+N+'"><span class="admin-ui-dot is-success"></span><span class="admin-stickers-pack-name">'+ServerI18n.t("stickersAllPacks")+'</span><span class="admin-stickers-pack-count">'+T(N)+"</span></button>";L.forEach(function(l){var i=l.enabled?"is-success":"is-muted",s="admin-stickers-pack"+(l.id===A?" is-active":""),t=l.id==="default",o=t?"":'<div class="admin-stickers-pack-actions" style="display:flex;gap:4px;flex-wrap:wrap;padding-left:14px"><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="rename" data-pack-id="'+M(l.id)+'" title="'+ServerI18n.t("stickersRenameTitle")+'">\u270E</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="up" data-pack-id="'+M(l.id)+'" title="'+ServerI18n.t("stickersMoveUp")+'">\u2191</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="down" data-pack-id="'+M(l.id)+'" title="'+ServerI18n.t("stickersMoveDown")+'">\u2193</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="toggle" data-pack-id="'+M(l.id)+'" title="'+(l.enabled?ServerI18n.t("stickersDisable"):ServerI18n.t("stickersEnable"))+'">'+ServerI18n.t(l.enabled?"uiOn":"uiOff")+'</button><button type="button" class="admin-ui-chip is-danger admin-sticker-pack-action" data-pack-action="delete" data-pack-id="'+M(l.id)+'" title="'+ServerI18n.t("stickersDeletePackTitle")+'">'+window.AdminUtils.closeIcon+"</button></div>";v+='<div class="'+s+'" data-pack="'+M(l.id)+'" style="display:flex;flex-direction:column;gap:4px"><button type="button" class="admin-stickers-pack-row" data-pack-action="select" data-pack-id="'+M(l.id)+'" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:inherit;text-align:left;padding:0;cursor:pointer;width:100%"><span class="admin-ui-dot '+i+'"></span><span class="admin-stickers-pack-name" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+c(l.name)+'</span><span class="admin-stickers-pack-count">'+T(l.id)+"</span></button>"+o+"</div>"}),w.innerHTML=v}}function g(w){var v=":"+w.name+":";return'<div class="admin-stickers-tile"><img src="'+M(w.url)+'" alt="'+M(v)+'" width="56" height="56" loading="lazy" /><span class="label" title="'+M(v)+'">'+c(v)+"</span>"+(L.length>1?"<label>"+c(ServerI18n.t("stickerMovePack"))+'<select class="admin-ui-input" data-move-sticker="'+M(w.name)+'">'+L.map(l=>'<option value="'+M(l.id)+'"'+(l.id===w.pack_id?" selected":"")+">"+c(l.name)+"</option>").join("")+"</select></label>":"")+'<div class="actions"><button type="button" class="admin-ui-chip sticker-copy-btn" data-label="'+M(v)+'" title="'+M(ServerI18n.t("copyToClipboard"))+'">'+c(ServerI18n.t("copyBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sticker-delete-btn" data-name="'+M(w.name)+'" title="'+M(ServerI18n.t("deleteSticker"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function R(){var w=document.getElementById("stickerGrid"),v=document.getElementById("stickerCount");if(w){var l=document.getElementById("stickerSearchInput"),i=(l&&l.value||"").trim().toLowerCase(),s=$.filter(function(o){return!(A!==N&&o.pack_id!==A||i&&!(o.name||"").toLowerCase().includes(i))});if(s.length===0){w.innerHTML="";var t=window.AdminEmpty.renderCustom({icon:"\u25A6",title:ServerI18n.t("noStickersUploaded"),desc:ServerI18n.t("stickersEmptyDesc")});t.dataset.emptyKind="stickers",t.style.gridColumn="1 / -1",w.appendChild(t),v&&(v.textContent=ServerI18n.t("stickersItemCount",{n:0}));return}w.innerHTML=s.map(g).join(""),v&&(v.textContent=ServerI18n.t("stickersItemCount",{n:s.length}))}}async function E(){var w=document.getElementById("stickerGrid");if(w)try{var[v,l]=await Promise.all([fetch("/stickers",{method:"GET",credentials:"same-origin"}),window.csrfFetch("/admin/stickers/packs",{method:"GET"})]);if(!v.ok)throw new Error("HTTP "+v.status);$=(await v.json()).stickers||[],L=l.ok?(await l.json()).packs||[]:[],A!==N&&!L.some(function(i){return i.id===A})&&(A=N),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("assets","stickers",L.length?ServerI18n.t("tabCountPacks",{n:L.length}):""),y(),R()}catch(i){console.error("[admin-stickers] fetch failed:",i),w.innerHTML='<div class="admin-stickers-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadStickersFailed"))+"</div>"}}async function C(w,v){if(w==="select"){A=v,y(),R();return}if(w==="rename"){var l=L.find(function(I){return I.id===v}),i=prompt(ServerI18n.t("stickersPackNamePrompt"),l?l.name:"");if(!i)return;try{var s=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(v)+"/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i})}),t=await s.json();s.ok?(window.showToast(ServerI18n.t("stickersToastRenamed")),await E()):window.showToast(t.error||ServerI18n.t("stickersToastRenameFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(w==="toggle"){try{var o=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(v)+"/toggle",{method:"POST"});o.ok&&await E()}catch{}return}if(w==="delete"){if(!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeletePackTitle"),subtitle:ServerI18n.t("cfmSubDeletePack"),severity:"danger",body:ServerI18n.t("stickersDeletePackBody"),confirmLabel:ServerI18n.t("stickersDeletePackTitle")}))return;try{var u=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(v),{method:"DELETE"}),r=await u.json();u.ok?(window.showToast(ServerI18n.t("stickersToastPackDeleted")),A===v&&(A=N),await E()):window.showToast(r.error||ServerI18n.t("stickersToastDeleteFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(w==="up"||w==="down"){var e=L.slice().sort(function(I,F){return(I.order||0)-(F.order||0)}),n=e.findIndex(function(I){return I.id===v});if(n<0)return;var a=w==="up"?n-1:n+1;if(a<0||a>=e.length)return;var m=e[n],B=e[a];try{await Promise.all([window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(m.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:B.order||0})}),window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(B.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:m.order||0})})]),await E()}catch{}}}async function x(){var w=prompt(ServerI18n.t("stickersNewPackPrompt"));if(w)try{var v=await window.csrfFetch("/admin/stickers/packs/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:w})}),l=await v.json();v.ok?(window.showToast(ServerI18n.t("stickersToastPackCreated")),A=l.pack&&l.pack.id?l.pack.id:A,await E()):window.showToast(l.error||ServerI18n.t("stickersToastCreateFailed"),!1)}catch{window.showToast("Network error",!1)}}async function P(){var w=document.getElementById("stickerFileInput"),v=document.getElementById("stickerUploadBtn");if(!(!w||!v)){var l=w.files&&w.files[0];if(!l){window.showToast(ServerI18n.t("stickerFileRequired"),!1);return}var i=l.name.split(".").pop().toLowerCase();if(p.indexOf(i)===-1){window.showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}v.disabled=!0;var s=v.textContent;v.textContent=ServerI18n.t("uploadingStatus");try{var t=new FormData;t.append("file",l),A&&A!==N&&t.append("pack_id",A);var o=await window.csrfFetch("/admin/upload_sticker",{method:"POST",body:t}),u=await o.json();o.ok?(window.showToast(u.message||ServerI18n.t("stickerUploadFallback")),w.value="",await E()):window.showToast(u.error||ServerI18n.t("uploadFailed"),!1)}catch(r){console.error("[admin-stickers] upload error:",r),window.showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{v.disabled=!1,v.textContent=s}}}async function k(w){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSticker"),severity:"danger",bodyText:ServerI18n.t("deleteStickerConfirm").replace("{name}",w),confirmLabel:ServerI18n.t("stickersDeleteConfirm")}))try{var l=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(w),{method:"DELETE"}),i=await l.json();l.ok?(window.showToast(i.message||ServerI18n.t("stickerDeleteFallback")),await E()):window.showToast(i.error||ServerI18n.t("deleteFailed"),!1)}catch(s){console.error("[admin-stickers] delete error:",s),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function b(w){return window.AdminUtils.copyText(w,ServerI18n.t("copiedLabel").replace("{label}",w))}function d(){var w=document.getElementById("assets-grid");if(!(!w||document.getElementById(f))){w.insertAdjacentHTML("beforeend",D());var v=document.getElementById("stickerUploadBtn");v&&v.addEventListener("click",P);var l=document.getElementById("stickerPackAddBtn");l&&l.addEventListener("click",x);var i=document.getElementById("stickerSearchInput");i&&i.addEventListener("input",R);var s=document.getElementById("stickerPackList");s&&s.addEventListener("click",function(o){var u=o.target.closest("[data-pack-action]");if(!u){var r=o.target.closest("[data-pack]");r&&C("select",r.dataset.pack);return}var e=u.dataset.packAction,n=u.dataset.packId;e==="select"&&!n&&(n=u.closest("[data-pack]")&&u.closest("[data-pack]").dataset.pack),C(e,n)});var t=document.getElementById("stickerGrid");t&&(t.addEventListener("change",async o=>{let u=o.target.closest("[data-move-sticker]");if(!u||u.disabled)return;u.disabled=!0;let r=u.dataset.moveSticker;try{let e=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(r)+"/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack_id:u.value})});if(!e.ok)throw new Error((await e.json()).error||ServerI18n.t("updateFailed"));window.showToast(ServerI18n.t("stickerPackMoved")),await E()}catch(e){u.value=$.find(n=>n.name===r)?.pack_id||"default",window.showToast(e.message||ServerI18n.t("updateFailed"),!1)}finally{u.disabled=!1}}),t.addEventListener("click",function(o){var u=o.target.closest(".sticker-copy-btn");if(u){b(u.dataset.label);return}var r=o.target.closest(".sticker-delete-btn");r&&k(r.dataset.name)})),E()}}document.addEventListener("admin-route-mount",({detail:w})=>{w.route==="assets"&&d()})})()});var Jt=ge(()=>{(function(){"use strict";let c="sec-extensions-overview",f=window.AdminUtils.escapeHtml,p=15e3,_=[{id:"slido",nameKey:"extSlidoName",version:"\u2014",descKey:"extSlidoDesc",sourceMatch:"slido",install:{steps:[{kind:"download",labelKey:"extSlidoStepDownload"},{kind:"config",labelKey:"extSlidoStepConfig",showOrigin:!0}]},hasLiveStatus:!0},{id:"obs",nameKey:"extObsName",descKey:"extObsDesc",sourceMatch:"obs",install:{steps:[{kind:"download",labelKey:"extObsStepDownload",href:"/static/extensions/danmu_obs_hotkeys.py"},{kind:"text",labelKey:"extObsStepAdd"},{kind:"config",labelKey:"extObsStepConfig",showOrigin:!0},{kind:"text",labelKey:"extObsStepHotkeys"}]}},{id:"discord",nameKey:"extDiscordName",descKey:"extDiscordDesc",sourceMatch:"discord",install:{steps:[{kind:"download",labelKey:"extDiscordStepDownload",href:"/static/extensions/danmu_discord_bridge.py"},{kind:"text",labelKey:"extDiscordStepBot"},{kind:"command",labelKey:"extDiscordStepRun",command:N},{kind:"text",labelKey:"extDiscordStepApprove"}]}},{id:"link",nameKey:"extLinkName",descKey:"extLinkDesc",hasLinkBuilder:!0}];function N(t){return`pip install "discord.py>=2.3"
DISCORD_BOT_TOKEN=\u2026 DANMU_FIRE_TOKEN=\u2026 python danmu_discord_bridge.py --server `+t+" --channel CHANNEL_ID"}let $={fireToken:null,plainToken:null,sources:[],sourcesTimer:0,slidoStatus:null,joinUrl:null},L=["rate_limited","screen_full","no_overlay","rejected","captcha_required","token_invalid","feed_unrecognized","tracking_full","server_unreachable"];function A(t){let o=t&&!t.stale?t.report:null;if(!o&&t&&t.token_rejected)return{tone:"is-error",text:ServerI18n.t("extSlidoErr_token_invalid")};if(!o)return{tone:"",text:ServerI18n.t("extSlidoStatusNone")};if(o.state==="error"){let u=L.includes(o.error)?o.error:"rejected";return{tone:"is-error",text:ServerI18n.t("extSlidoErr_"+u)}}return{tone:"is-live",text:ServerI18n.t("extSlidoStatusWatching",{sent:o.sent||0,queued:o.queued||0,held:o.held||0,blocked:o.blocked||0,skipped:o.late_skipped||0})}}function M(){return`
      <div id="${c}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${y()}
          ${_.map(g).join("")}
        </div>
      </div>`}function D(t){let o=f(ServerI18n.t(t.labelKey));if(t.kind==="download"&&t.href)return`<li><a class="admin-ext-step-link" href="${f(t.href)}" download>${o}</a></li>`;if(t.kind==="download")return`<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${o}</a></li>`;if(t.kind==="command")return`<li>${o}<pre class="admin-ext-step-code admin-ext-step-cmd">${f(t.command(window.location.origin))}</pre></li>`;let u=t.showOrigin?` <code class="admin-ext-step-code">${f(window.location.origin)}</code>`:"";return`<li>${o}${u}</li>`}function T(){return`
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
        </div>`}function y(){return`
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
      </article>`}function g(t){let o=t.install?`<div class="admin-ext-install">
          <ol class="admin-ext-install-steps">
            ${t.install.steps.map(D).join("")}
          </ol>
        </div>`:"",u=t.sourceMatch?'<span class="admin-ext-status-dot is-cold" data-ext-dot></span>':"";return`
      <article class="admin-ext-card is-ready" data-ext="${t.id}">
        <div class="admin-ext-head">
          ${u}
          <div class="admin-ext-title">
            <div class="name">${f(ServerI18n.t(t.nameKey))}</div>
            ${t.version?`<span class="meta" data-ext-version>${f(t.version)}</span>`:""}
          </div>
        </div>
        <p class="admin-ext-desc">${f(ServerI18n.t(t.descKey))}</p>
        ${t.hasLiveStatus?`<p class="admin-ext-live-status" data-slido-status role="status" aria-live="polite">${f(ServerI18n.t("extSlidoStatusNone"))}</p>`:""}
        ${o}
        ${t.hasLinkBuilder?T():""}
      </article>`}function R(t,o,u){let r=new URL(t||window.location.origin+"/"),e=String(o||"").trim().slice(0,12);e&&r.searchParams.set("nick",e);let n=String(u||"").replace(/^#/,"");return/^[0-9a-fA-F]{6}$/.test(n)&&r.searchParams.set("color",n.toLowerCase()),r.toString()}function E(){let t=document.querySelector("[data-ext-link]");if(!t)return;let o=t.querySelector("[data-ext-link-use-color]"),u=t.querySelector("[data-ext-link-color]");u.disabled=!o.checked;let r=$.joinUrl,e=R(r&&r.url,t.querySelector("[data-ext-link-nick]").value,o.checked?u.value:"");t.querySelector("[data-ext-link-url]").textContent=e;let n=t.querySelector("[data-ext-link-warn]"),a=r&&r.source==="unavailable";n.hidden=!a,a&&(n.textContent=r.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:r.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}async function C(){try{let t=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!t.ok)return;let o=await t.json();$.joinUrl={url:o.url,source:o.source,blocked_host:o.blocked_host}}catch{}E()}async function x(){try{let t=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!t.ok)return;$.fireToken=await t.json(),v()}catch{}}async function P(){try{let t=await fetch("/admin/integrations/sources/recent",{credentials:"same-origin"});if(!t.ok)return;let o=await t.json();$.sources=Array.isArray(o.sources)?o.sources:[],l()}catch{}}async function k(){try{let t=await fetch("/admin/integrations/slido/status",{credentials:"same-origin"});if(!t.ok)return;$.slidoStatus=await t.json(),i()}catch{}}function b(){P(),k()}async function d(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let o=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!o.ok)throw new Error("HTTP "+o.status);let u=await o.json();$.fireToken={enabled:u.enabled,prefix:u.prefix,has_token:!0,rotated_at:u.rotated_at},$.plainToken=u.token,v(),window.AdminUtils.copyText(u.token,ServerI18n.t("extToastTokenGenerated"))}catch(o){console.warn("[ext] regen failed:",o),window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function w(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let o=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!o.ok)throw new Error("HTTP "+o.status);$.fireToken=await o.json(),$.plainToken=null,v(),window.showToast&&window.showToast(ServerI18n.t("extToastTokenRevoked"),!0)}catch(o){console.warn("[ext] revoke failed:",o),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function v(){let t=document.querySelector("[data-fire-token-display]"),o=document.querySelector('[data-fire-token-action="copy"]'),u=document.querySelector('[data-fire-token-action="regen"]'),r=document.querySelector('[data-fire-token-action="revoke"]');if(!t)return;let e=$.fireToken;$.plainToken?(t.textContent=$.plainToken,t.classList.add("is-plain")):e&&e.has_token?(t.textContent=ServerI18n.t("extTokenPrefixHint",{prefix:e.prefix||""}),t.classList.remove("is-plain")):(t.textContent=ServerI18n.t("extTokenNotSetHint"),t.classList.remove("is-plain")),o&&(o.disabled=!$.plainToken),u&&(u.textContent=e&&e.has_token?ServerI18n.t("extTokenRegenerateLabel"):ServerI18n.t("firetokenGenerateBtn")),r&&(r.disabled=!(e&&e.has_token))}function l(){let t=new Set($.sources.map(o=>o.source));document.querySelectorAll(".admin-ext-card").forEach(o=>{let u=_.find(n=>n.id===o.dataset.ext);if(!u)return;let r=o.querySelector("[data-ext-dot]");if(!r)return;let e=u.sourceMatch&&t.has(u.sourceMatch);r.classList.toggle("is-live",!!e),r.classList.toggle("is-cold",!e)})}function i(){let t=document.querySelector("[data-slido-status]");if(!t)return;let o=A($.slidoStatus);t.textContent!==o.text&&(t.textContent=o.text),t.classList.toggle("is-live",o.tone==="is-live"),t.classList.toggle("is-error",o.tone==="is-error");let u=$.slidoStatus&&$.slidoStatus.extension,r=t.closest(".admin-ext-card"),e=r&&r.querySelector("[data-ext-download-step]"),n=r&&r.querySelector("[data-ext-download]"),a=r&&r.querySelector("[data-ext-version]");u&&u.download_url&&u.version?(n&&n.getAttribute("href")!==u.download_url&&n.setAttribute("href",u.download_url),e&&e.hidden&&(e.hidden=!1),a&&a.textContent!=="v"+u.version&&(a.textContent="v"+u.version)):e&&!e.hidden&&(e.hidden=!0)}function s(){let t=document.getElementById("settings-grid");if(!t||document.getElementById(c))return;t.insertAdjacentHTML("beforeend",M());let o=document.getElementById(c);o&&o.addEventListener("click",r=>{let e=r.target.closest("[data-fire-token-action]");if(!e)return;let n=e.dataset.fireTokenAction;n==="regen"?d():n==="revoke"?w():n==="copy"&&$.plainToken&&window.AdminUtils.copyText($.plainToken,ServerI18n.t("firetokenToastCopied"))});let u=o&&o.querySelector("[data-ext-link]");u&&(u.addEventListener("input",E),u.addEventListener("change",E),u.querySelector("[data-ext-link-copy]").addEventListener("click",()=>{let r=u.querySelector("[data-ext-link-url]").textContent;window.AdminUtils.copyText(r,ServerI18n.t("extLinkCopied"))}),E(),C()),x(),$.stopPoll||($.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(c)},intervalMs:p,tick:b}))}window.AdminExtensions={slidoStatusView:A,buildViewerLink:R},document.addEventListener("admin-route-mount",({detail:t})=>{t.route==="system"&&t.leaf==="integrations"&&s()})})()});var Yt=ge(()=>{(function(){"use strict";let c="sec-firetoken-overview",f=window.AdminUtils.escapeHtml,p=15e3,_={token:null,plainToken:null,usage24h:[],ceilingPerMin:0,ips:[],audit:[],pollTimer:0};function N(){return`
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
    `}async function $(){await Promise.all([L(),A(),M()])}async function L(){try{let b=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!b.ok)return;_.token=await b.json(),R()}catch{}}async function A(){try{let b=await fetch("/admin/integrations/fire-token/usage",{credentials:"same-origin"});if(!b.ok)return;let d=await b.json();_.usage24h=Array.isArray(d.usage_24h)?d.usage_24h:[],_.ceilingPerMin=Number(d.ceiling_per_min)||0;let w=document.querySelector("[data-ft-ceiling]");w&&(w.textContent=_.ceilingPerMin>0?" \xB7 "+ServerI18n.t("firetokenCeilingPerMin",{n:_.ceilingPerMin}):""),_.ips=Array.isArray(d.ips)?d.ips:[],C(),x(),E()}catch{}}async function M(){try{let b=await fetch("/admin/integrations/fire-token/audit?limit=20",{credentials:"same-origin"});if(!b.ok)return;let d=await b.json();_.audit=Array.isArray(d.events)?d.events:[],P()}catch{}}async function D(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let d=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!d.ok)throw new Error("HTTP "+d.status);let w=await d.json();_.token={enabled:w.enabled,prefix:w.prefix,has_token:!0,rotated_at:w.rotated_at,created_at:w.created_at||w.rotated_at},_.plainToken=w.token,R(),window.AdminUtils.copyText(w.token,ServerI18n.t("firetokenToastGenerated")),M()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function T(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let d=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!d.ok)throw new Error("HTTP "+d.status);_.token=await d.json(),_.plainToken=null,R(),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevoked"),!0),M()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function y(b){if(!b)return"\u2014";let d=Date.now()/1e3-b;return d<60?ServerI18n.t("firetokenJustNow"):d<3600?ServerI18n.t("firetokenMinutesAgo",{n:Math.floor(d/60)}):d<86400?ServerI18n.t("firetokenHoursAgo",{n:Math.floor(d/3600)}):ServerI18n.t("firetokenDaysAgo",{n:Math.floor(d/86400)})}function g(b){if(!b)return"\u2014";try{return new Date(b*1e3).toISOString().replace("T"," ").slice(0,16)}catch{return"\u2014"}}function R(){let b=_.token,d=document.querySelector("[data-ft-token-display]"),w=document.querySelector("[data-ft-status]"),v=document.querySelector('[data-ft-action="copy"]'),l=document.querySelector('[data-ft-action="regen"]'),i=document.querySelector('[data-ft-action="revoke"]'),s=document.querySelector('[data-ft-stat="created"]'),t=document.querySelector('[data-ft-stat="rotated"]'),o=document.getElementById("adminFtCurl");if(d&&(_.plainToken?(d.textContent=_.plainToken,d.classList.add("is-plain")):b&&b.has_token?(d.textContent=(b.prefix||"")+" \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",d.classList.remove("is-plain")):(d.textContent=ServerI18n.t("firetokenNotSetHint"),d.classList.remove("is-plain")),w&&(b&&b.enabled&&b.has_token?(w.textContent=ServerI18n.t("firetokenStatusHealthy"),w.className="admin-ft-status is-good"):b&&b.has_token?(w.textContent=ServerI18n.t("firetokenStatusDisabled"),w.className="admin-ft-status is-warn"):(w.textContent=ServerI18n.t("firetokenStatusUnset"),w.className="admin-ft-status is-muted")),v&&(v.disabled=!_.plainToken),i&&(i.disabled=!(b&&b.has_token)),l&&(l.textContent=b&&b.has_token?ServerI18n.t("firetokenRegenBtn"):ServerI18n.t("firetokenGenerateBtn")),s&&(s.textContent=b?g(b.created_at):"\u2014"),t&&(t.textContent=b?y(b.rotated_at):"\u2014"),o)){let u=_.plainToken?_.plainToken:b&&b.prefix?b.prefix.replace("\u2026","\u2026<full token>"):"<your-token>";o.textContent=`curl -X POST https://${location.host}/fire \\
  -H 'Content-Type: application/json' \\
  -H 'X-Fire-Source: slido' \\
  -H 'X-Fire-Token: ${u}' \\
  -d '{"text":"${ServerI18n.t("firetokenCurlSampleText")}","color":"#7dd3fc","size":48}'`}}function E(){let b=_.usage24h.map(s=>Number(s)||0),d=b.reduce((s,t)=>s+t,0),w=b.length?Math.max(...b):0,v=document.querySelector('[data-ft-stat="hits"]'),l=document.querySelector('[data-ft-stat="peak"]'),i=document.querySelector("[data-ft-peak-meta]");v&&(v.textContent=d.toLocaleString()),l&&(l.textContent=w.toLocaleString()),i&&(i.textContent=ServerI18n.t("firetokenPeakMeta",{peak:w.toLocaleString()}))}function C(){let b=document.getElementById("adminFtChart24h");if(!b)return;let d=_.usage24h.map(i=>Number(i)||0);if(!d.length){b.innerHTML=`<div class="admin-ft-chart-empty">${ServerI18n.t("firetokenNoChartData")}</div>`;return}let w=Math.max(...d),v=(_.ceilingPerMin||0)*60,l=w>0?Math.min(100,v/Math.max(w,v)*100):100;b.innerHTML=`
      <div class="admin-ft-chart-bars">
        ${d.map((i,s)=>{let t=w>0?Math.max(2,i/w*100):2;return`<div class="bar ${w>0&&i===w?"is-peak":""}" style="height:${t}%" title="${s.toString().padStart(2,"0")}:00 \u2014 ${i}"></div>`}).join("")}
      </div>
      <div class="admin-ft-chart-axis">
        ${[0,4,8,12,16,20].map(i=>`<span>${String(i).padStart(2,"0")}:00</span>`).join("")}
      </div>`}function x(){let b=document.getElementById("adminFtIps"),d=document.querySelector("[data-ft-ip-count]");if(!b)return;let w=_.ips||[];if(d&&(d.textContent=w.length?`${w.length} IP`:"\u2014"),!w.length){b.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>`;return}let v=w[0]?.ip;b.innerHTML=w.map((l,i)=>{let s=i===0,t=l.source==="web"&&(l.ua||"").length<8;return`
        <div class="admin-ft-ip-row ${s?"is-top":""}">
          <span class="ip">${f(l.ip||"?")}</span>
          ${s?`<span class="tag is-top">${ServerI18n.t("uiTop")}</span>`:""}
          ${t?'<span class="tag is-warn">\u26A0 UA</span>':""}
          <span class="src">${f(l.source||"\u2014")}</span>
          <span class="cnt">${l.count||0} hits</span>
          <span class="when">${y(l.last_seen)}</span>
        </div>`}).join("")}function P(){let b=document.getElementById("adminFtAudit");if(!b)return;let d=_.audit||[];if(!d.length){b.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>`;return}let w={rotated:ServerI18n.t("firetokenKindRotated"),revoked:ServerI18n.t("firetokenKindRevoked"),toggled:ServerI18n.t("firetokenKindToggled")},v={rotated:"is-rotated",revoked:"is-revoked",toggled:"is-toggled"};b.innerHTML=d.map(l=>{let i=v[l.kind]||"is-info",s=w[l.kind]||l.kind,t=l.meta||{},o=t.prefix?` \xB7 prefix=${f(t.prefix)}`:t.enabled!=null?` \xB7 enabled=${t.enabled}`:"";return`
        <div class="admin-ft-audit-row ${i}">
          <span class="ts">${g(l.ts)}</span>
          <span class="kind">${f(s)}</span>
          <span class="detail">${o}</span>
        </div>`}).join("")}function k(){let b=document.getElementById("settings-grid");if(!b||document.getElementById(c))return;b.insertAdjacentHTML("beforeend",N());let d=document.getElementById(c);d&&d.addEventListener("click",w=>{let v=w.target.closest("[data-ft-action]");if(!v)return;let l=v.dataset.ftAction;l==="regen"?D():l==="revoke"?T():l==="copy"&&_.plainToken&&window.AdminUtils.copyText(_.plainToken,ServerI18n.t("firetokenToastCopied"))}),_.stopPoll||(_.stopPoll=window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:p,tick:$}))}document.addEventListener("admin-route-mount",({detail:b})=>{b.route==="system"&&b.leaf==="firetoken"&&k()})})()});var Qt=ge(()=>{(function(){"use strict";let c="sec-about-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(P){return String(P).replace(/[&<>"']/g,function(k){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[k]})},p="Danmu Fire",_="https://github.com/guan4tou2/danmu-desktop",N=[{n:"Flask",v:"3.x",l:"BSD-3"},{n:"Electron",v:"32.x",l:"MIT"},{n:"Tailwind CSS",v:"3.x",l:"MIT"},{n:"Playwright",v:"1.x",l:"Apache-2.0"},{n:"Werkzeug",v:"3.x",l:"BSD-3"},{n:"websockets",v:"12.x",l:"BSD-3"},{n:"marshmallow",v:"3.x",l:"MIT"}],$="danmu.about.lastUpdateCheck",L={serverStartedAt:0,serverTime:0,appVersion:"\u2014",latestVersion:null,lastCheckedAt:0,isLatest:null};function A(){return`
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
                <div class="admin-about-version-name">${p}</div>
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
              <a class="admin-about-changelog-more" href="${_}/releases" target="_blank" rel="noopener noreferrer">${ServerI18n.t("aboutFullChangelog")}</a>
            </div>
            <p class="admin-ui-page-note">${ServerI18n.t("aboutChangelogNote")}</p>
          </article>

          <article class="admin-about-oss" data-about-license style="grid-column:1 / -1">
            <div class="admin-ui-monolabel">${ServerI18n.t("uiSectionLicense")}</div>
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:12px">
              <span style="font-size:13px;color:var(--color-text-strong)">MIT License \xB7 \xA9 2026 Danmu Fire Contributors</span>
              <span style="margin-left:auto;font-family:var(--font-mono);font-size:11px;color: var(--color-ink-accent)">GitHub</span>
            </div>
            <div class="admin-about-oss-list" style="margin-top:12px">
              ${N.slice(0,6).map(P=>`
                <div class="admin-about-oss-row">
                  <span class="n">${f(P.n)}</span>
                  <span class="v">${f(P.v)}</span>
                  <span class="l">${f(P.l)}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </div>`}function M(P){if(!P||P<0)return"\u2014";let k=Math.floor(P/86400),b=Math.floor(P%86400/3600),d=Math.floor(P%3600/60);return k>0?`${k}d ${b}h`:b>0?`${b}h ${d}m`:`${d}m`}function D(){let P=document.querySelector("[data-about-tag]"),k=document.querySelector("[data-about-build]"),b=document.querySelector("[data-about-uptime]"),d=document.querySelector("[data-about-update]"),w=document.querySelector("[data-about-checked]"),v=document.querySelector("[data-about-env]"),l=document.querySelector("[data-about-ws-path]");if(P&&(P.textContent=`v${L.appVersion}`),k){let i=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",s="aboutEnv_"+i,t=ServerI18n.t(s);k.textContent=ServerI18n.t("aboutBuildLine",{env:t!==s?t:i}),v&&(v.textContent=t!==s?t:i)}if(b){let i=L.serverStartedAt?L.serverTime-L.serverStartedAt:0;b.textContent=M(i)}if(d&&(L.isLatest===!0?d.textContent=ServerI18n.t("aboutIsLatestYes"):L.isLatest===!1?d.textContent=ServerI18n.t("aboutHasNewVersion",{v:L.latestVersion||""}):d.textContent="\u2014",d.style.color=L.isLatest===!0?"var(--hud-lime)":L.isLatest===!1?"var(--hud-amber)":""),w&&(w.textContent=L.lastCheckedAt?ServerI18n.t("aboutCheckedAgo",{t:T(L.lastCheckedAt)}):ServerI18n.t("aboutNeverChecked")),l){let i=window.DANMU_CONFIG||{};l.textContent=i.wsPath||"/ws"}}function T(P){let k=Number(P)||0;if(!k)return"\u2014";let b=String(k).length>12?k:k*1e3,d=(Date.now()-b)/1e3;return d<60?ServerI18n.t("aboutDeltaSec",{n:Math.floor(d)}):d<3600?ServerI18n.t("aboutDeltaMin",{n:Math.floor(d/60)}):d<86400?ServerI18n.t("aboutDeltaHour",{n:Math.floor(d/3600)}):ServerI18n.t("aboutDeltaDay",{n:Math.floor(d/86400)})}function y(P,k){let b=l=>String(l||"").replace(/^v/i,"").split("-")[0].split(".").map(function(i){return parseInt(i,10)||0}),d=b(P),w=b(k),v=Math.max(d.length,w.length);for(let l=0;l<v;l++){let i=d[l]||0,s=w[l]||0;if(i>s)return!0;if(i<s)return!1}return!1}async function g({silent:P}={}){P||window.showToast&&window.showToast(ServerI18n.t("aboutToastChecking"),!0);try{let k=await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(!k.ok)throw new Error("HTTP "+k.status);let d=((await k.json()).tag_name||"").replace(/^v/i,"");L.latestVersion=d,L.lastCheckedAt=Date.now(),L.isLatest=!y(d,L.appVersion);try{localStorage.setItem($,JSON.stringify({ts:L.lastCheckedAt,latest:d,isLatest:L.isLatest}))}catch{}D(),P||window.showToast&&window.showToast(L.isLatest?ServerI18n.t("aboutToastLatest",{v:L.appVersion}):ServerI18n.t("aboutToastNewVersion",{tag:d}),!0)}catch(k){P||window.showToast&&window.showToast(ServerI18n.t("aboutToastCheckFailed",{msg:k.message||""}),!1)}}function R(){try{let P=localStorage.getItem($);if(!P)return;let k=JSON.parse(P);L.latestVersion=k.latest,L.lastCheckedAt=Number(k.ts)||0,L.isLatest=!!k.isLatest}catch{}}async function E(){try{let P=await fetch("/admin/metrics",{credentials:"same-origin"});if(!P.ok)return;let k=await P.json();L.serverStartedAt=Number(k.server_started_at)||0,L.serverTime=Number(k.server_time)||Date.now()/1e3,D()}catch{}}function C(){let P=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",k=L.serverStartedAt?L.serverTime-L.serverStartedAt:0,b=(navigator.userAgent||"").slice(0,200),d=[`${p} v${L.appVersion}`,`Channel: ${P}`,`Uptime: ${M(k)}`,`User-Agent: ${b}`,`URL: ${location.origin}`].join(`
`);window.AdminUtils.copyText(d,ServerI18n.t("aboutToastCopied"))}function x(){let P=document.getElementById("settings-grid");if(!P||document.getElementById(c))return;P.insertAdjacentHTML("beforeend",A()),L.appVersion=window.DANMU_CONFIG&&(window.DANMU_CONFIG.appVersion||window.DANMU_CONFIG.app_version)||"\u2014",R(),D();let k=document.getElementById(c);k&&k.addEventListener("click",function(b){let d=b.target.closest("[data-about-action]");if(!d)return;let w=d.dataset.aboutAction;w==="copy"?C():w==="check-update"?g({silent:!1}):w==="setup-wizard"?window.AdminSetupWizard&&typeof window.AdminSetupWizard.open=="function"&&window.AdminSetupWizard.open():w==="onboarding"&&window.AdminOnboarding&&typeof window.AdminOnboarding.start=="function"&&(window.AdminOnboarding.reset(),window.AdminOnboarding.start())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",x),x(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:E}))})})()});var Xt=ge(()=>{(function(){"use strict";let c="admin-setup-wizard-root",f="danmu.setupWizard.completed",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(r){return String(r).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},_=[{id:"server",labelKey:"setupWizardStepServer"},{id:"theme",labelKey:"setupWizardStepTheme"},{id:"moderation",labelKey:"setupWizardStepModeration"},{id:"done",labelKey:"setupWizardStepDone"}],N=[{name:"default",labelKey:"setupWizardThemeDefaultLabel",descriptionKey:"setupWizardThemeDefaultDesc",colors:["#7dd3fc","#e2e8f0","#fbbf24","#86efac"]},{name:"neon",labelKey:"setupWizardThemeNeonLabel",descriptionKey:"setupWizardThemeNeonDesc",colors:["#38bdf8","#fbbf24","#86efac","#f87171"]},{name:"retro",labelKey:"setupWizardThemeRetroLabel",descriptionKey:"setupWizardThemeRetroDesc",colors:["#f97316","#facc15","#fb7185","#60a5fa"]},{name:"cinema",labelKey:"setupWizardThemeCinemaLabel",descriptionKey:"setupWizardThemeCinemaDesc",colors:["#f5d08a","#fef3c7","#94a3b8","#e5e7eb"]}];function $(r){return r?r.label?r.label:r.labelKey?ServerI18n.t(r.labelKey):r.name||r.id||"\u2014":"\u2014"}function L(r){return r?r.descriptionKey?ServerI18n.t(r.descriptionKey):r.description||"":""}let A={open:!1,step:0,themes:N.slice(),activeTheme:N[0].name,selectedTheme:N[0].name,publicUrl:"",publicUrlWarning:"",moderationRules:[{id:"ratelimit",labelKey:"setupWizardModRateLimitLabel",descKey:"setupWizardModRateLimitDesc",route:"moderation/ratelimit"},{id:"words",labelKey:"setupWizardModSensitiveLabel",descKey:"setupWizardModSensitiveDesc",route:"moderation/blacklist"},{id:"bans",labelKey:"setupWizardModFingerprintLabel",descKey:"setupWizardModFingerprintDesc",route:"moderation/bans"}],readiness:null};function M(){A.publicUrl||(A.publicUrl=window.location.origin+"/"),fetch("/admin/qr/public",{credentials:"same-origin"}).then(r=>r.ok?r.json():null).then(r=>{if(!r||!r.url)return;let e=r.url+"/",n="";r.source==="unavailable"&&(n=r.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:r.blocked_host}):ServerI18n.t("joinUrlLocalOnly")),!(e===A.publicUrl&&n===A.publicUrlWarning)&&(A.publicUrl=e,A.publicUrlWarning=n,A.open&&E())}).catch(()=>{})}function D(){let r=(window.location.hash.match(/^#\/(\w[\w-]*)/)||[])[1]||"";r==="setup"&&!A.open?y():r!=="setup"&&A.open&&g({silent:!0})}let T;function y(){A.open||(T=document.activeElement),A.open=!0,A.step=0,M(),document.body.dataset.setupWizardOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",R()),v()),i(),x(),E(),document.querySelector(".admin-setup-close")?.focus({preventScroll:!0})}function g(r){let e=r&&r.silent;A.open=!1,document.body.dataset.setupWizardOpen="";let n=document.getElementById(c);if(n&&n.remove(),T?.isConnected&&T.focus({preventScroll:!0}),T=null,!e&&window.location.hash==="#/setup"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function R(){return`
      <div id="${c}" class="admin-setup-overlay" role="dialog" aria-modal="true" aria-labelledby="setup-wiz-title">
        <div class="admin-setup-modal">
          <header class="admin-setup-head">
            <div class="admin-setup-brand">
              <div class="admin-setup-brand-name">Danmu Fire</div>
              <!-- \u300CSETUP WIZARD \xB7 v5 YELLOW\u300D\u662F\u5167\u90E8\u7248\u672C\u4EE3\u865F\uFF0C\u5C0D\u7B2C\u4E00\u6B21
                   \u6253\u958B\u9019\u500B\u7522\u54C1\u7684\u4EBA\u6C92\u6709\u4EFB\u4F55\u610F\u7FA9\uFF08\u8A2D\u8A08\u7A3F 14\uFF09\u3002 -->
              <div class="admin-setup-brand-sub" id="setup-wiz-title">${ServerI18n.t("setupWizardTitle")}</div>
            </div>
            <button type="button" class="admin-setup-close" data-setup-action="close" aria-label="${p(ServerI18n.t("close"))}">${window.AdminUtils.closeIcon}</button>
          </header>

          <div class="admin-setup-stepbar" data-setup-stepbar>
            ${_.map(function(r,e){return`
                <div class="admin-setup-step" data-step-index="${e}">
                  <span class="bullet">${e+1}</span>
                  <span class="lbl">${p(ServerI18n.t(r.labelKey))}</span>
                </div>
                ${e<_.length-1?'<span class="admin-setup-step-sep"></span>':""}
              `}).join("")}
          </div>

          <div class="admin-setup-content" data-setup-content></div>

          <footer class="admin-setup-foot" data-setup-foot>
            <button type="button" class="admin-ui-action admin-setup-foot-action" data-setup-action="close">${ServerI18n.t("setupWizardSkip")}</button>
            <span class="admin-setup-foot-meta" data-setup-meta>${ServerI18n.t("setupWizardStepMeta",{current:1,total:_.length})}</span>
            <span class="admin-setup-foot-spacer"></span>
            <button type="button" class="admin-ui-action admin-setup-foot-action" data-setup-action="prev" disabled>${ServerI18n.t("setupWizardBack")}</button>
            <button type="button" class="admin-ui-action is-primary admin-setup-foot-action" data-setup-action="next">${ServerI18n.t("setupWizardNext")}</button>
          </footer>
        </div>
      </div>`}function E(){let r=document.getElementById(c);if(!r)return;r.querySelectorAll(".admin-setup-step").forEach(function(K,z){K.classList.toggle("is-done",z<A.step),K.classList.toggle("is-active",z===A.step),z===A.step?K.setAttribute("aria-current","step"):K.removeAttribute("aria-current")}),r.querySelectorAll(".admin-setup-step-sep").forEach(function(K,z){K.classList.toggle("is-done",z<A.step)});let e=r.querySelector("[data-setup-meta]");e&&(e.textContent=ServerI18n.t("setupWizardStepMeta",{current:A.step+1,total:_.length}));let n=r.querySelector('[data-setup-action="prev"]');n&&(n.disabled=A.step===0);let a=r.querySelector('[data-setup-action="next"]');if(a){let K=_[A.step].id;a.textContent=ServerI18n.t("setupWizardNext")}let m=r.querySelector("[data-setup-foot]");m&&(m.hidden=_[A.step].id==="done");let B=r.querySelector("[data-setup-content]");if(!B)return;let I=_[A.step].id,F=B.contains(document.activeElement)&&document.activeElement.matches("[data-setup-theme]");I==="server"?B.innerHTML=C():I==="moderation"?B.innerHTML=P():I==="theme"?B.innerHTML=d():B.innerHTML=w(),l(I),F&&B.querySelector("[data-setup-theme].is-selected")?.focus({preventScroll:!0}),I==="done"&&B.querySelector("[data-setup-complete-cta]")?.focus()}function C(){let r=A.readiness,e=r?Number(r.overlay_count)||0:null,n=e!==null&&e>0,m=[{ok:!A.publicUrlWarning,title:ServerI18n.t("setupWizardReadyServer"),value:A.publicUrlWarning||A.publicUrl},{ok:n,unknown:e===null,title:ServerI18n.t("setupWizardReadyDisplay"),value:n?ServerI18n.t("setupWizardReadyDisplayOk",{n:e}):ServerI18n.t("setupWizardReadyDisplayNone"),goto:"#/overlay"},{ok:!!(A.activeTheme||A.selectedTheme),title:ServerI18n.t("setupWizardReadyTheme"),value:$(A.themes.filter(function(B){return(B.name||B.id)===(A.selectedTheme||A.activeTheme)})[0]||A.themes[0])},{ok:!1,title:ServerI18n.t("setupWizardReadyViewerTest"),value:ServerI18n.t("setupWizardReadyViewerTestDesc"),goto:"#/viewer"}].map(function(B){let I=B.unknown?"is-unknown":B.ok?"is-done":"is-pending",F=B.unknown?"?":B.ok?"\u2713":"!",K='<span class="admin-setup-ready-title">'+p(B.title)+'</span><span class="admin-setup-ready-value">'+p(B.value||"")+"</span>",z=B.goto?'<a class="admin-setup-ready-go" href="'+B.goto+'" data-setup-goto="'+B.goto+'">'+p(ServerI18n.t("setupWizardModGo"))+'<span aria-hidden="true">\u203A</span></a>':"";return'<div class="admin-setup-ready-row '+I+'"><span class="admin-setup-ready-mark" aria-hidden="true">'+F+"</span>"+K+z+"</div>"}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${p(ServerI18n.t("setupWizardStepServer"))}</h2>
        <p class="admin-setup-step-desc">${p(ServerI18n.t("setupWizardServerDesc"))}</p>
        <div class="admin-setup-ready-list">${m}</div>
      </div>`}async function x(){try{let r=await fetch("/overlay_status",{credentials:"same-origin"});if(!r.ok)throw new Error("HTTP "+r.status);let e=await r.json();A.readiness={overlay_count:Number(e.overlay_count)||0,mode:e.mode||""}}catch{A.readiness=null}A.open&&_[A.step].id==="server"&&E()}function P(){let r=A.moderationRules.map(function(e){return`
        <a class="admin-setup-mod-row" href="#/${e.route}" data-setup-goto="#/${e.route}">
          <span class="admin-setup-mod-body">
            <span class="admin-setup-mod-title">${p(ServerI18n.t(e.labelKey))}</span>
            <span class="admin-setup-mod-desc">${p(ServerI18n.t(e.descKey))}</span>
          </span>
          <span class="admin-setup-mod-go">${p(ServerI18n.t("setupWizardModGo"))}<span aria-hidden="true">\u203A</span></span>
        </a>`}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${p(ServerI18n.t("setupWizardStepModeration"))}</h2>
        <p class="admin-setup-step-desc">${p(ServerI18n.t("setupWizardModerationDesc"))}</p>
        <div class="admin-setup-mod-list">${r}</div>
      </div>`}let k=["default","neon","retro","cinema"];function b(){let r={};return(A.themes||[]).forEach(function(e){r[e.name||e.id]=e}),k.map(function(e){let n=N.filter(function(m){return m.name===e})[0],a=r[e];return n?{name:e,label:a&&a.label,labelKey:n.labelKey,descriptionKey:n.descriptionKey,colors:n.colors}:a}).filter(Boolean)}function d(){let r=b();return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardThemeStepTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardThemeDesc")}</p>
        <div class="admin-setup-theme-grid">
          ${r.map(function(e){let n=e.name||e.id||"",a=(A.selectedTheme||A.activeTheme)===n,m=(e.colors||[]).slice(0,4);return`
              <button type="button" class="admin-setup-theme-card${a?" is-selected":""}" aria-pressed="${a}" data-setup-theme="${p(n)}">
                ${a?'<span class="admin-setup-theme-check">\u2713</span>':""}
                <div class="admin-setup-theme-swatch">
                  ${m.map(function(B,I){let F=["+1",ServerI18n.t("setupWizardThemeSwatchLaugh"),"\u{1F525}","\u2728"];return`<span class="admin-setup-theme-swatch-token" style="color:${p(B)};font-size:${10+I*2}px;text-shadow:0 0 6px ${p(B)}66;">${F[I]||"\xB7"}</span>`}).join("")}
                </div>
                <div class="admin-setup-theme-name">${p($(e))}</div>
                <div class="admin-setup-theme-sub">${p(L(e))}</div>
              </button>`}).join("")}
        </div>
      </div>`}function w(){let r=(function(){for(let e=0;e<A.themes.length;e+=1){let n=A.themes[e];if((n.name||n.id)===(A.selectedTheme||A.activeTheme))return $(n)}return A.selectedTheme||A.activeTheme||"\u2014"})();return`
      <div class="admin-setup-step-pad admin-setup-done">
        <div class="admin-setup-done-icon">\u2713</div>
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardDoneTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardDoneDesc")}</p>
        <div class="admin-setup-done-summary">
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepServer")}</span><span class="v">${p(A.publicUrlWarning||A.publicUrl)}</span></div>
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepTheme")}</span><span class="v">${p(r)}</span></div>
        </div>
        <div class="admin-setup-done-next">
          <a class="admin-setup-done-link" href="#/moderation" data-setup-goto="#/moderation">${p(ServerI18n.t("setupWizardStepModeration"))}<span aria-hidden="true">\u203A</span></a>
          <a class="admin-setup-done-link" href="#/overlay" data-setup-goto="#/overlay">${p(ServerI18n.t("adminRouteTitle_overlay"))}<span aria-hidden="true">\u203A</span></a>
        </div>
        <button type="button" class="admin-setup-done-cta" data-setup-complete-cta>${ServerI18n.t("setupWizardEnterConsole")}</button>
      </div>`}function v(){let r=document.getElementById(c);r&&(r.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),g();return}if(e.key!=="Tab")return;let n=[...r.querySelectorAll("button:enabled, a[href], input:enabled, select:enabled")].filter(B=>B.getClientRects().length&&B.tabIndex>=0),a=n[0],m=n[n.length-1];(e.shiftKey&&e.target===a||!e.shiftKey&&e.target===m)&&(e.preventDefault(),(e.shiftKey?m:a).focus())}),r.addEventListener("click",function(e){if(e.target===r){g();return}let n=e.target.closest("[data-setup-action]");if(n){if(n.dataset.setupAction==="close"){g();return}if(n.dataset.setupAction==="prev"&&A.step>0){A.step-=1,E();return}n.dataset.setupAction==="next"&&t()}}))}function l(r){let e=document.getElementById(c);if(e){if(r==="moderation"||r==="done"||r==="server"){if(e.querySelectorAll("[data-setup-goto]").forEach(function(n){n.addEventListener("click",function(){g();let a=n.dataset.setupGoto;a&&(window.location.hash=a)})}),r==="done"){let n=e.querySelector("[data-setup-complete-cta]");n&&n.addEventListener("click",o)}return}if(r==="theme"){e.querySelectorAll("[data-setup-theme]").forEach(function(n){n.addEventListener("click",function(){A.selectedTheme=n.dataset.setupTheme||A.selectedTheme,E()})});return}}}async function i(){try{let r=await fetch("/admin/themes",{credentials:"same-origin"});if(!r.ok)return;let e=await r.json(),n=Array.isArray(e.themes)?e.themes:[];if(!n.length)return;A.themes=n.map(function(a){return{name:a.name||a.id||"",label:a.label||a.display_name||a.name||"",description:a.description||"",colors:a.preview_colors||a.colors||a.palette||N[0].colors}}),A.activeTheme=e.active||A.themes[0]&&A.themes[0].name||A.activeTheme,A.selectedTheme||(A.selectedTheme=A.activeTheme),A.open&&_[A.step].id==="theme"&&E()}catch{}}async function s(){if(!A.selectedTheme||A.selectedTheme===A.activeTheme)return!0;try{let r=await window.csrfFetch("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:A.selectedTheme})});if(!r.ok)throw new Error("HTTP "+r.status);return A.activeTheme=A.selectedTheme,window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplied"),!0),!0}catch{return window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplyFailed"),!1),!1}}async function t(){if(!(_[A.step].id==="theme"&&!await s())){if(A.step<_.length-1){A.step+=1,E();return}o()}}function o(){try{localStorage.setItem(f,"1")}catch{}window.showToast&&window.showToast(ServerI18n.t("setupWizardToastComplete"),!0),g()}window.AdminSetupWizard={open:function(){try{history.replaceState(null,"","#/setup")}catch{}y()},close:function(){g()},isCompleted:function(){try{return!!localStorage.getItem(f)}catch{return!1}},__setCapabilityForTest:function(){}};function u(){window.addEventListener("hashchange",D),D()}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&u()})})()});var Zt=ge(()=>{(function(){"use strict";let c="sec-poll-deepdive-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(E){return String(E).replace(/[&<>"']/g,function(C){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[C]})},p=null;function _(){return`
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
      </div>`}function N(E){if(E.innerHTML="",!window.AdminEmpty){E.innerHTML='<div class="admin-pdd-loading">'+ServerI18n.t("pollDeepdiveEmptyTitle")+"</div>";return}let C=window.AdminEmpty.renderCustom({icon:"\u25CC",title:ServerI18n.t("pollDeepdiveEmptyTitle"),desc:ServerI18n.t("pollDeepdiveEmptyDesc"),actionLabel:ServerI18n.t("pollDeepdiveEmptyActionLabel"),action:()=>{location.hash="#/polls"}});C.classList.add("lg:col-span-2"),C.dataset.emptyKind="poll-deepdive",E.appendChild(C)}let $=["var(--color-ink-success)","var(--color-ink-accent)","var(--color-ink-warning)","var(--color-danger)"];function L(E){return E?new Date(E*1e3).toLocaleTimeString(window.ServerI18n&&ServerI18n.dateLocale&&ServerI18n.dateLocale()||void 0,{hour:"2-digit",minute:"2-digit"}):""}function A(E){if(!E||E.length<2)return"";let C=Math.max.apply(null,E.map(function(d){return d.n}).concat([1])),x=100,P=32,k=x/(E.length-1),b=E.map(function(d,w){let v=(w*k).toFixed(2),l=(P-d.n/C*(P-2)-1).toFixed(2);return v+","+l});return'<svg class="admin-pdd-timeline-svg" viewBox="0 0 '+x+" "+P+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+b.join(" ")+'" /></svg>'}function M(E){let C=E.state||(E.active?"active":"ended"),x=E.question||"\u2014",P=Array.isArray(E.options)?E.options:[],k=function(r){return Number(r.votes!=null?r.votes:r.count)||0},b=P.reduce(function(r,e){return r+k(e)},0),d=C==="active"?ServerI18n.t("pollDeepdiveStateActive"):ServerI18n.t("pollDeepdiveStateEnded",{time:L(E.ended_at)}),w=(function(){let r=Number(E.started_at)||0;if(!r)return"\u2014";let e=C==="active"?Date.now()/1e3:Number(E.ended_at)||r,n=Math.max(0,Math.floor(e-r));return Math.floor(n/60)+":"+String(n%60).padStart(2,"0")})(),v=Number(window._lastOverlayCount)||0,l=v>0?Math.round(b/v*100)+"%":"\u2014",i=v>0?ServerI18n.t("pollDeepdiveParticipationSub",{total:b,audience:v}):ServerI18n.t("pollDeepdiveParticipationUnknown"),s=(function(){let r=Array.isArray(E.questions)?E.questions:[],e=0;for(let n of r)e+=Number(n.duplicate_attempts)||0;return r.length||(e=Number(E.duplicate_attempts)||0),e})(),t=P.map(function(r,e){let n=k(r),a=b>0?n/b*100:0,m=$[e%$.length];return`
        <div class="admin-pdd-row">
          <div class="admin-pdd-row-head">
            <span class="lbl">${f(r.label||r.text||r.key||ServerI18n.t("pollDeepdiveOptionFallbackLabel",{n:e+1}))}</span>
            <span class="votes">${n} \xB7 ${a.toFixed(0)}%</span>
          </div>
          <div class="admin-pdd-row-bar">
            <div class="admin-pdd-row-fill" style="width:${a.toFixed(2)}%;background:${m}"></div>
          </div>
        </div>`}).join(""),o=Array.isArray(E.vote_timeline)?E.vote_timeline:[],u=o.length>=2?A(o):'<div class="admin-pdd-timeline-empty">'+ServerI18n.t("pollDeepdiveTimelineTooShort")+"</div>";return`
      <div class="admin-pdd-main">
        <article class="admin-pdd-card admin-pdd-header">
          <a class="admin-pdd-back" href="#/polls">\u2039 ${ServerI18n.t("adminNavPolls")}</a>
          <div class="admin-pdd-question">${f(x)}</div>
          <div class="admin-pdd-state">${f(d)}</div>
          <div class="admin-pdd-headactions">
            <button type="button" class="admin-ui-action" data-pdd-action="export-csv">${ServerI18n.t("pollDeepdiveExportCsvBtn")}</button>
            <button type="button" class="admin-ui-action is-primary" data-pdd-action="push">${ServerI18n.t("pollDeepdivePushBtn")}</button>
          </div>
        </article>

        <div class="admin-pdd-kpis">
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiTotalVotes")}</div><div class="v">${b}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiParticipation")}</div><div class="v">${l}</div><div class="sub">${f(i)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuration")}</div><div class="v">${f(w)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuplicates")}</div><div class="v">${s}</div><div class="sub">${ServerI18n.t("pollDeepdiveKpiDuplicatesSub")}</div></div>
        </div>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecDistribution")}</div>
          <div class="admin-pdd-rows">
            ${P.length?t:'<div class="admin-pdd-empty-rows">'+ServerI18n.t("pollDeepdiveNoOptions")+"</div>"}
          </div>
        </article>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecTimeline")}</div>
          <div class="admin-pdd-timeline">${u}</div>
        </article>
      </div>`}function D(){let E=document.querySelector("[data-pdd-grid]");if(E){if(!p||!p.poll_id){N(E);return}E.innerHTML=M(p)}}async function T(){try{let E=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!E.ok)return;p=await E.json(),D()}catch{}}function y(){if(!p||!Array.isArray(p.options)){window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastNoData"),!1);return}let E=[["option_label","votes","percentage"]],C=p.options.reduce(function(d,w){return d+(Number(w.votes!=null?w.votes:w.count)||0)},0);p.options.forEach(function(d,w){let v=Number(d.votes!=null?d.votes:d.count)||0,l=C>0?(v/C*100).toFixed(2):"0.00";E.push([d.label||"option_"+(w+1),v,l])});let x=E.map(function(d){return d.map(window.AdminUtils.csvCell).join(",")}).join(`
`),P=new Blob([x],{type:"text/csv;charset=utf-8"}),k=URL.createObjectURL(P),b=document.createElement("a");b.href=k,b.download="poll-"+(p.poll_id||"current")+".csv",document.body.appendChild(b),b.click(),document.body.removeChild(b),setTimeout(function(){URL.revokeObjectURL(k)},1e3),window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastCsvExported"),!0)}async function g(){try{let E=await window.csrfFetch("/admin/poll/broadcast",{method:"POST"});if(!E.ok)throw new Error("HTTP "+E.status);window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushDone"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushFailed"),!1)}}function R(){let E=document.getElementById("settings-grid");if(!E||document.getElementById(c))return;E.insertAdjacentHTML("beforeend",_());let C=document.getElementById(c);C&&C.addEventListener("click",function(x){let P=x.target.closest("[data-pdd-action]");P&&(P.dataset.pddAction==="export-csv"?y():P.dataset.pddAction==="push"&&g())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",R),R(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:5e3,tick:T}))})})()});var en=ge(()=>{(function(){"use strict";let c="admin-message-drawer-root",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},_={open:!1,entry:null,fingerprintRecord:null,sameFpEntries:[]},N=null;function $(i){let s=i.detail&&i.detail.entry;s&&(_.open||(N=document.activeElement),_.entry=s,L(),s.data&&s.data.fingerprint&&T(s.data.fingerprint),y(s))}function L(){_.open=!0,document.body.dataset.messageDrawerOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",g()),R()),E();let i=document.querySelector("#"+c+" .admin-msgd-v4__close")||document.querySelector("#"+c+" button");if(i)try{i.focus({preventScroll:!0})}catch{}}function A(){_.open=!1,document.body.dataset.messageDrawerOpen="";let i=document.getElementById(c);if(i&&i.remove(),N&&typeof N.focus=="function"&&document.contains(N))try{N.focus({preventScroll:!0})}catch{}N=null}function M(i){if(!_.open)return;if(i.key==="Escape"){A();return}let s=document.activeElement,t=s?(s.tagName||"").toLowerCase():"";if(!(s&&(s.isContentEditable||t==="input"||t==="textarea"||t==="select"))){if(i.key==="ArrowLeft"||i.key==="k"){D(-1),i.preventDefault();return}if(i.key==="ArrowRight"||i.key==="j"){D(1),i.preventDefault();return}}}function D(i){if(!_.entry)return;let s=[];if(window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(s=window.AdminLiveFeed.getEntries()),!s.length)return;let t=s.findIndex(function(r){return r.id===_.entry.id});if(t<0)return;let o=t+-i;if(o<0||o>=s.length){window.showToast&&window.showToast(i<0?ServerI18n.t("msgDrawerNavAtNewest"):ServerI18n.t("msgDrawerNavAtOldest"),!1);return}let u=s[o];_.entry=u,_.fingerprintRecord=null,y(u),E(),u.data&&u.data.fingerprint&&T(u.data.fingerprint)}async function T(i){try{let s=await fetch("/admin/fingerprints?limit=500",{credentials:"same-origin"});if(!s.ok)return;let t=await s.json(),u=(Array.isArray(t.records)?t.records:[]).find(function(r){return r.fingerprint===i});_.fingerprintRecord=u||null,E()}catch{}}function y(i){let s=i.data&&i.data.fingerprint;if(!s){_.sameFpEntries=[];return}let t=[];window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(t=window.AdminLiveFeed.getEntries()),_.sameFpEntries=t.filter(function(o){return(o.data&&o.data.fingerprint||o.fingerprint||"")===s}).slice(0,8)}function g(){return`
      <div id="${c}" class="admin-msgd-overlay" role="dialog" aria-modal="true" aria-labelledby="msgd-title">
        <div class="admin-msgd-backdrop" data-msgd-action="close"></div>
        <aside class="admin-msgd-drawer" data-msgd-body></aside>
      </div>`}function R(){let i=document.getElementById(c);i&&i.addEventListener("click",function(s){let t=s.target.closest("[data-msgd-action]");if(!t)return;s.stopPropagation();let o=t.dataset.msgdAction;o==="close"?A():o==="ban-fp"?b():o==="ban-fp-quick"?k():o==="recall-msg"?w():o==="blacklist-kw"?v():o==="reply"?l():o==="prev"?D(-1):o==="next"&&D(1)})}function E(){let i=document.getElementById(c);if(!i)return;let s=i.querySelector("[data-msgd-body]");s&&(s.innerHTML=C())}function C(){let i=_.entry;if(!i)return`<div class="admin-msgd-empty">${ServerI18n.t("msgDrawerEmptyState")}</div>`;let s=i.data||{},t=s.fingerprint||"\u2014",o=t==="\u2014"?"\u2014":t.slice(0,8),u=t==="\u2014"?"\u2014":t.slice(0,12),r=i.ts?x(i.ts):"\u2014",e=s.nickname||ServerI18n.t("msgDrawerAnonymous"),n=_.fingerprintRecord||{},a=Number(n.message_count)||0,m=Number(n.violation_count)||0,B=_.sameFpEntries||[],I=B.length?Math.round(B.reduce((K,z)=>K+((z.data||z).text||"").length,0)/B.length):(s.text||"").length,F=0;for(let K=0;K<t.length;K++)F=F*31+t.charCodeAt(K)&65535;return F=F%360,`
      <header class="admin-msgd-v4__topbar">
        <span class="admin-msgd-v4__spacer"></span>
        <button type="button" class="admin-msgd-v4__close" data-msgd-action="close" title="${ServerI18n.t("msgDrawerCloseTitle")}">${window.AdminUtils.closeIcon}</button>
      </header>

      <div class="admin-msgd-v4__header">
        <span class="admin-msgd-v4__avatar" style="background: oklch(0.65 0.18 ${F})">${p((e||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-msgd-v4__id">
          <div class="admin-msgd-v4__nick">@${p(e)}</div>
          <div class="admin-msgd-v4__fp">fp:${p(u)}</div>
        </div>
        <span class="admin-msgd-v4__ts">${p(r)}</span>
      </div>

      <div class="admin-msgd-v4__body">${p(s.text||"")}</div>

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
          <div><div class="k">${ServerI18n.t("msgDrawerStatTotalMessages")}</div><div class="v">${a||B.length}</div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatAvgLength")}</div><div class="v dim">${I}<span class="u">${ServerI18n.t("msgDrawerCharUnit")}</span></div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatSensitiveHits")}</div><div class="v ${m>0?"warn":"good"}">${m}</div></div>
        </div>
        <div class="admin-msgd-v4__sender-meta">
          IP \xB7 ${p(s.ip||"\u2014")}<br/>
          UA \xB7 ${p(s.user_agent||s.ua||"\u2014")}
        </div>
      </section>

      <section class="admin-msgd-v4__section">
        <!-- D-4 i18n: same deferred EN\xB7\u4E2D\u6587 bilingual monolabel pattern as
             SENDER PROFILE above \u2014 left untouched. -->
        <div class="admin-msgd-v4__seclabel">${ServerI18n.t("msgDrawerSecModeration")}</div>
        <div class="admin-msgd-v4__mod-buttons">
          <button type="button" class="admin-msgd-v4__modbtn is-ban" data-msgd-action="ban-fp" ${t==="\u2014"?"disabled":""}>${p(ServerI18n.t("msgdBanFpBtn"))}</button>
          <!-- 2026-10-29\uFF1A\u539F\u672C\u9019\u88E1\u662F\u300C\u975C\u97F3\u6307\u7D0B\u300D\uFF0B\u300C\u25D1 Mask\u300D\u5169\u9846\u3002
               \u975C\u97F3\u8207\u5C01\u7981\u6253\u7684\u662F\u540C\u4E00\u652F API\uFF08\u540C\u4E00\u500B\u6C38\u4E45\u6548\u679C\uFF09\uFF0C\u800C Mask \u5176\u5BE6\u662F
               \u628A\u6574\u53E5\u6587\u672C\u52A0\u9032\u9ED1\u540D\u55AE\u2014\u2014\u5169\u9846\u90FD\u5728\u627F\u8AFE\u4E00\u500B\u4E0D\u5B58\u5728\u7684\u9078\u9805\u3002
               \u63DB\u6210\u771F\u7684\u505A\u5F97\u5230\u7684\u4E8B\uFF1A\u628A\u9019\u4E00\u5247\u5F9E\u5927\u87A2\u5E55\u64A4\u4E0B\u3002 -->
          <button type="button" class="admin-msgd-v4__modbtn is-mask" data-msgd-action="recall-msg" ${s.message_id?"":"disabled"}>${p(ServerI18n.t("lfRecallBtn"))}</button>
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
    `}function x(i){try{let s=new Date(i),t=String(s.getHours()).padStart(2,"0"),o=String(s.getMinutes()).padStart(2,"0"),u=String(s.getSeconds()).padStart(2,"0");return t+":"+o+":"+u}catch{return"\u2014"}}function P(i){let s;if(typeof i=="number")s=i*1e3;else if(typeof i=="string")s=new Date(i).getTime();else return"\u2014";if(!s)return"\u2014";let t=(Date.now()-s)/1e3;return t<60?ServerI18n.t("msgDrawerSecAgo",{n:Math.floor(t)}):t<3600?ServerI18n.t("msgDrawerMinAgo",{n:Math.floor(t/60)}):t<86400?ServerI18n.t("msgDrawerHourAgo",{n:Math.floor(t/3600)}):ServerI18n.t("msgDrawerDayAgo",{n:Math.floor(t/86400)})}async function k(i,s,t){let o=_.entry&&_.entry.data&&_.entry.data.fingerprint;if(!o)return;let u=parseInt(s||0,10)||0,r=await window.AdminModeration.applyFingerprintBan(o,{seconds:u,reason:i});if(!r.ok){window.showToast&&window.showToast(ServerI18n.t("msgDrawerBanFailed",{msg:r.error||""}),!1);return}let e=t||(u>0?ServerI18n.t("msgDrawerSecondsLabel",{n:u}):ServerI18n.t("msgDrawerPermanent"));window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:o.slice(0,8),label:e}),!0),A()}async function b(){let i=_.entry&&_.entry.data||{},s=i.fingerprint||"\u2014";if(s==="\u2014")return;let t=await window.AdminModeration.chooseFingerprintBan({fp:s,nick:i.nickname||ServerI18n.t("msgDrawerAnonymous"),meta:"IP \xB7 "+(i.ip||"\u2014")+" \xB7 "+(i.user_agent||i.ua||"\u2014")});if(t)return k(t.reason,t.seconds,t.label)}function d(){}async function w(){let i=_.entry,s=i&&i.data&&i.data.message_id;if(!s)return;if(!(await window.AdminModeration.recall(s)).ok){window.showToast&&window.showToast(ServerI18n.t("lfRecallFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("lfRecallDone"),!0),A()}async function v(){let i=_.entry&&_.entry.data&&_.entry.data.text;if(!i)return;await window.AdminModeration.blockKeyword(i)&&A()}async function l(){let i=document.querySelector("[data-msgd-reply]"),s=i?i.value.trim():"";if(s)try{let t=await window.csrfFetch("/admin/broadcast/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:s})});if(!t.ok)throw new Error("HTTP "+t.status);window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplySent"),!0),i&&(i.value="")}catch(t){window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplyFailed",{msg:t.message||""}),!1)}}window.AdminMessageDrawer={open:function(i){document.dispatchEvent(new CustomEvent("admin:message-detail-open",{detail:{entry:i}}))},close:A},document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(document.addEventListener("admin:message-detail-open",$),document.addEventListener("keydown",M))})})()});var tn=ge(()=>{(function(){"use strict";let c="danmu.notifications.read",f="danmu.notifications.archived",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(r){return String(r).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},_={items:[],refreshTimer:0};function N(r){try{let e=localStorage.getItem(r);if(!e)return new Set;let n=JSON.parse(e);return new Set(Array.isArray(n)?n:[])}catch{return new Set}}function $(r,e){try{localStorage.setItem(r,JSON.stringify(Array.from(e)))}catch{}}function L(r){let e=N(c);e.add(r),$(c,e)}async function A(){let r=[M().catch(function(){return[]}),y().catch(function(){return[]}),g().catch(function(){return[]}),R().catch(function(){return[]})],n=(await Promise.all(r)).flat();n.sort(function(a,m){return(m.ts||0)-(a.ts||0)}),_.items=n,k(),w()&&b()}async function M(){let r=await fetch("/admin/integrations/fire-token/audit",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json();return(Array.isArray(e.events)?e.events:[]).map(function(a,m){let B=(Number(a.ts)||0)*1e3,I="tok-"+(a.ts||m)+"-"+(a.kind||"x"),F=a.kind||"?",K="info",z=ServerI18n.t("notifTitleFireTokenEvent");if(F==="rotated")K="info",z=ServerI18n.t("notifTitleFireTokenRotated");else if(F==="revoked")K="warn",z=ServerI18n.t("notifTitleFireTokenRevoked");else if(F==="toggled"){let se=a.meta&&a.meta.enabled;K=se?"good":"warn",z=ServerI18n.t("notifTitleFireTokenToggled",{state:se?ServerI18n.t("notifStateEnabled"):ServerI18n.t("notifStateDisabled")})}return{id:I,sev:K,src:"Fire Token",ts:B,title:z,desc:ServerI18n.t("notifDescEventType",{kind:F})+(a.meta?" \xB7 "+JSON.stringify(a.meta):""),raw:a}})}function D(r){let e=typeof r=="string"?r:JSON.stringify(r||""),n=5381;for(let a=0;a<e.length;a++)n=(n<<5)+n+e.charCodeAt(a)>>>0;return n.toString(36)}function T(r,e,n){return r+(e.id?String(e.id):n)}async function y(){let r=await fetch("/admin/filters/events",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json();return(Array.isArray(e.events)?e.events:[]).map(function(a,m){let B=(Number(a.ts)||0)*1e3,I="flt-"+(a.ts||0)+"-"+(a.seq!=null?"s"+a.seq:(a.action||"x")+"-"+D([a.rule_id,a.text_excerpt])),F=a.action||"match";return{id:I,sev:F==="drop"?"warn":"info",src:"Moderation",ts:B,title:ServerI18n.t("notifTitleFilterHit",{action:F}),desc:ServerI18n.t("notifDescFilterHit",{rule:a.rule_id||"?",text:(a.text_excerpt||"").slice(0,60)}),raw:a}})}async function g(){let r=await fetch("/admin/audit?source=webhooks&limit=100",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json();return(Array.isArray(e.events)?e.events:[]).map(function(a,m){let B=(Number(a.ts)||0)*1e3,I=String(a.kind||"?");return{id:T("wh-",a,(a.ts||0)+"-"+I+"-"+D([a.actor,a.meta])),sev:I==="unregister"?"warn":"info",src:"Webhooks",ts:B,title:ServerI18n.t("notifTitleWebhookEvent",{kind:I}),desc:ServerI18n.t("notifDescWebhookEvent",{actor:a.actor||"system"})+(a.meta?" \xB7 "+JSON.stringify(a.meta):""),raw:a}})}async function R(){let r=await fetch("/admin/audit?limit=120",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json(),n=Array.isArray(e.events)?e.events:[],a=new Set(["auth","broadcast","system","session","sessions"]);return n.filter(function(m){return a.has(String(m.source||""))?!(String(m.source)==="auth"&&(m.kind==="login"||m.kind==="logout")):!1}).map(function(m){let B=(Number(m.ts)||0)*1e3,I=String(m.kind||"?"),F=T("sys-",m,(m.ts||0)+"-"+(m.source||"x")+"-"+I+"-"+D([m.actor,m.meta])),K=I==="login_failed"?"warn":"info",z=m.source==="broadcast"&&I==="mode_changed"?m.meta?.to:null;return{id:F,sev:K,src:"System",ts:B,title:z==="live"?ServerI18n.t("uiDisplayEnabled"):z==="standby"?ServerI18n.t("uiDisplayOff"):ServerI18n.t("notifTitleSystemEvent",{kind:I}),desc:ServerI18n.t("notifDescSystemEvent",{source:m.source||"?",actor:m.actor||"system"}),raw:m}})}let E="admin-notif-panel",C={Moderation:{key:"adminNavModeration",hash:"#/moderation"},Webhooks:{key:"adminNavIntegrations",hash:"#/system/webhooks"},"Fire Token":{key:"adminNavIntegrations",hash:"#/system/integrations"},System:{key:"adminNavSystem",hash:"#/events"}};function x(r){let e=C[r];return e?ServerI18n.t(e.key):r}function P(){let r=N(c),e=N(f);return _.items.filter(n=>!r.has(n.id)&&!e.has(n.id))}function k(){let r=document.querySelector("[data-notif-badge]");if(!r)return;let e=P().length;r.textContent=e>99?"99+":String(e),r.hidden=e===0}function b(){let r=document.getElementById(E);if(!r)return;let e=r.contains(document.activeElement)?document.activeElement:null,n=P().slice(0,20),a=n.length?n.map(m=>{let B=C[m.src];return'<li class="admin-notif__item" data-sev="'+p(m.sev)+'"><div class="admin-notif__text">'+p(m.title)+'</div><div class="admin-notif__meta">'+p(x(m.src))+" \xB7 "+p(d(m.ts))+"</div>"+(B?'<button type="button" class="admin-notif__action" data-notif-go="'+p(B.hash)+'" data-notif-id="'+p(m.id)+'">'+p(ServerI18n.t("notifViewBtn"))+"</button>":"")+"</li>"}).join(""):'<li class="admin-notif__empty">'+p(ServerI18n.t("notifEmpty"))+"</li>";r.innerHTML='<div class="admin-notif__head"><span class="admin-notif__title">'+p(ServerI18n.t("adminRouteTitle_notifications"))+'</span><button type="button" class="admin-notif__readall" data-notif-readall>'+p(ServerI18n.t("notifMarkAllRead"))+'</button></div><ul class="admin-notif__list">'+a+"</ul>",e&&(Array.from(r.querySelectorAll("[data-notif-id]")).find(B=>B.dataset.notifId===e.dataset.notifId)||r.querySelector("[data-notif-readall]")).focus({preventScroll:!0})}function d(r){if(!r)return"\u2014";let e=(Date.now()-r)/1e3;return e<60?ServerI18n.t("notifTimeSecAgo",{n:Math.floor(e)}):e<3600?ServerI18n.t("notifTimeMinAgo",{n:Math.floor(e/60)}):e<86400?ServerI18n.t("notifTimeHourAgo",{n:Math.floor(e/3600)}):ServerI18n.t("notifTimeDayAgo",{n:Math.floor(e/86400)})}function w(){let r=document.getElementById(E);return!!r&&!r.hidden}function v(){let r=document.getElementById(E);r&&(b(),r.hidden=!1,document.getElementById("admin-notif-bell")?.setAttribute("aria-expanded","true"),r.querySelector("[data-notif-readall]").focus({preventScroll:!0}),_.refreshTimer||(_.refreshTimer=setInterval(A,3e4)))}function l(){(location.hash||"").replace(/^#\/?/,"").split("/")[0]==="notifications"&&v()}function i(){let r=document.getElementById(E),e=document.getElementById("admin-notif-bell");e?.setAttribute("aria-expanded","false"),r?.contains(document.activeElement)&&e?.focus({preventScroll:!0}),r&&(r.hidden=!0),_.refreshTimer&&(clearInterval(_.refreshTimer),_.refreshTimer=0)}function s(){w()?i():v()}function t(){let r=document.querySelector(".admin-dash-topbar-actions");if(!r||document.getElementById("admin-notif-bell"))return;let e=document.createElement("button");if(e.id="admin-notif-bell",e.type="button",e.className="admin-dash-search is-icon-only admin-notif-bell",e.setAttribute("aria-haspopup","dialog"),e.setAttribute("aria-controls",E),e.setAttribute("aria-expanded",String(w())),e.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),e.title=ServerI18n.t("adminRouteTitle_notifications"),e.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10a6.5 6.5 0 0 1 13 0c0 4 2 5 2 7h-17c0-2 2-3 2-7ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1.5"/></svg><span class="admin-notif-bell__badge" data-notif-badge hidden>0</span>',r.insertBefore(e,r.firstChild),!document.getElementById(E)){let n=document.createElement("div");n.id=E,n.className="admin-notif",n.setAttribute("role","dialog"),n.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),n.hidden=!0,document.body.appendChild(n)}k(),l()}function o(){document.addEventListener("click",r=>{if(r.target.closest("#admin-notif-bell")){r.preventDefault(),s();return}let e=r.target.closest("[data-notif-go]");if(e){L(e.dataset.notifId),i(),location.hash=e.dataset.notifGo,k();return}if(r.target.closest("[data-notif-readall]")){P().forEach(n=>L(n.id)),b(),k();return}w()&&!r.target.closest("#"+E)&&i()}),document.addEventListener("keydown",r=>{r.key==="Escape"&&w()&&i()}),window.addEventListener("hashchange",l),l()}function u(){t(),A()}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(t).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),o(),u()})})()});var nn=ge(()=>{(function(){"use strict";let c="sec-audit-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(l){return String(l).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},p={auth:{labelKey:"auditSrc_auth"},fire_token:{label:"Fire Token"},broadcast:{labelKey:"adminRouteTitle_overlay"},moderation:{labelKey:"adminRouteTitle_moderation"},session:{labelKey:"auditSrc_session"}},_={events:[],filterActor:"all",filterSeverity:"all"};function N(){return`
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
      </div>`}function $(l){if(!l)return"\u2014";try{let i=new Date(Number(l)*1e3),s=String(i.getHours()).padStart(2,"0"),t=String(i.getMinutes()).padStart(2,"0"),o=String(i.getSeconds()).padStart(2,"0");return`${s}:${t}:${o}`}catch{return"\u2014"}}function L(l){let i=String(l.action||l.kind||"").toLowerCase();return/(block|ban|revoke|delete|kick|reject|drop)/.test(i)?"danger":/(fail|error|timeout|warn|rate|deny|denied|limit)/.test(i)?"warn":"info"}function A(l){return l==="danger"?"var(--hud-crimson, #f87171)":l==="warn"?"var(--hud-amber, #fbbf24)":"var(--color-text-muted, #94a3b8)"}function M(l){return _.filterActor==="all"||String(l.actor||"").toLowerCase()===_.filterActor}function D(l){return _.filterSeverity==="all"||L(l)===_.filterSeverity}function T(){return _.events.filter(function(l){return M(l)&&D(l)})}function y(l){let i=l&&l.meta&&typeof l.meta=="object"?l.meta:{};return i.target||i.keyword||i.fp||i.fingerprint||i.name||i.mode||i.session||i.hook_id||l.target||""}function g(l,i){let s=l!=null,t=i!=null;if(!s&&!t)return"";let o=s?f(JSON.stringify(l)):"",u=t?f(JSON.stringify(i)):"";return s?`<span class="admin-audit-diff"><span class="admin-audit-diff-b">${o}</span> \u2192 <span class="admin-audit-diff-a">${u}</span></span>`:`<span class="admin-audit-diff"><span class="admin-audit-diff-a">${u}</span></span>`}function R(l){let i=l&&l.meta&&typeof l.meta=="object"?l.meta:{},s=[];l.detail&&s.push(`<span>${f(String(l.detail))}</span>`);let t=g(l.before,l.after);t&&s.push(t);let o=Object.assign({},i);if(["target","keyword","fp","fingerprint","name","mode","session","hook_id"].forEach(function(r){delete o[r]}),Object.keys(o).length&&s.push(`<code class="admin-ui-code admin-audit-meta-extra">${f(JSON.stringify(o))}</code>`),!s.length){let r=p[l.source],e=r&&(r.labelKey?ServerI18n.t(r.labelKey):r.label)||l.source||ServerI18n.t("auditActor_system");s.push(`<span>${f(String(e))}</span>`)}return s.join(" ")}function E(l){let i="auditActor_"+l,s=ServerI18n.t(i);return s!==i?s:l}function C(l){return l==="admin"?"admin-ui-pill admin-audit-row-pill is-admin":l==="system"?"admin-ui-pill admin-audit-row-pill":"admin-ui-pill admin-audit-row-pill is-generic"}function x(){let l=document.querySelector("[data-audit-rows]");if(!l)return;let i=T();if(!i.length){l.innerHTML=`<div class="admin-audit-empty">${ServerI18n.t("auditNoMatch")}</div>`;return}l.innerHTML=i.map(function(s){let t=L(s),o=A(t),u=String(s.actor||"system"),r=y(s);return`
        <div class="admin-ui-timeline-row admin-audit-timeline-row" data-severity="${t}">
          <div class="admin-ui-stamp admin-audit-cell-stamp">
            <span class="admin-ui-time admin-audit-ts">${f($(s.ts))}</span>
            <span class="admin-ui-dot admin-audit-sev-dot" style="background:${o};box-shadow:0 0 6px ${o}"></span>
          </div>
          <div class="admin-ui-row-body admin-audit-cell-body">
            <div class="admin-ui-row-head admin-audit-row-head">
              <span class="${C(u)}">${f(E(u))}</span>
              <span class="admin-ui-row-action admin-audit-event-action">${f(String(s.action||s.kind||"\u2014"))}</span>
              ${r?`<span class="admin-ui-target admin-audit-target">\u2192 ${f(String(r))}</span>`:""}
            </div>
            <div class="admin-ui-row-detail admin-audit-row-detail">${R(s)}</div>
          </div>
        </div>`}).join("")}function P(){let l=document.querySelector("[data-audit-summary]");if(!l)return;let i=T().length,s=_.filterActor==="all"?ServerI18n.t("auditAllRoles"):E(_.filterActor),t={info:"uiLevelInfo",warn:"uiLevelWarn",danger:"uiLevelDanger"},o=_.filterSeverity==="all"?ServerI18n.t("auditAllLevels"):ServerI18n.t(t[_.filterSeverity]||"auditAllLevels");l.textContent=ServerI18n.t("auditSummaryLine",{n:i,actor:s,sev:o})}function k(){document.querySelectorAll("[data-audit-actor-filter]").forEach(function(l){l.classList.toggle("is-active",l.dataset.auditActorFilter===_.filterActor)}),document.querySelectorAll("[data-audit-severity-filter]").forEach(function(l){l.classList.toggle("is-active",l.dataset.auditSeverityFilter===_.filterSeverity)})}async function b(){try{let l=await fetch("/admin/audit?limit=200",{credentials:"same-origin"});if(!l.ok)return;let i=await l.json(),s=Array.isArray(i.events)?i.events.slice():[];s.sort(function(t,o){return Number(o.ts||0)-Number(t.ts||0)}),_.events=s,k(),x(),P()}catch{}}function d(){let l=T();if(!l.length){window.showToast&&window.showToast(ServerI18n.t("auditNothingToExport"),!1);return}let i=new Blob([JSON.stringify(l,null,2)],{type:"application/json;charset=utf-8"}),s=URL.createObjectURL(i),t=document.createElement("a");t.href=s,t.download="audit-"+new Date().toISOString().slice(0,10)+".json",document.body.appendChild(t),t.click(),document.body.removeChild(t),setTimeout(function(){URL.revokeObjectURL(s)},1e3),window.showToast&&window.showToast(ServerI18n.t("auditToastExported",{n:l.length}),!0)}function w(){let l=document.getElementById(c);l&&l.addEventListener("click",function(i){let s=i.target.closest("[data-audit-actor-filter]");if(s){_.filterActor=s.dataset.auditActorFilter||"all",k(),x(),P();return}let t=i.target.closest("[data-audit-severity-filter]");if(t){let o=t.dataset.auditSeverityFilter||"all";_.filterSeverity=_.filterSeverity===o?"all":o,k(),x(),P();return}if(i.target.closest("[data-audit-export]")){d();return}i.target.closest("[data-audit-refresh]")&&b()})}function v(){let l=document.getElementById("settings-grid");!l||document.getElementById(c)||(l.insertAdjacentHTML("beforeend",N()),w())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",v),v(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:b}))})})()});var an=ge(()=>{(function(){"use strict";let c="sec-audience-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(e){return String(e).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},p=["#38bdf8","#fbbf24","#86efac","#f87171","#94a3b8","#64748b","#334155","#1e293b"],_=20,N={records:[],filter:"all",shown:_,search:"",sort:"msgs",selectedFp:null,detailMessages:[],detailLoading:!1};function $(e){if(!e)return p[0];let n=0;for(let a=0;a<e.length;a++)n=n*31+e.charCodeAt(a)>>>0;return p[n%p.length]}function L(e){if(!e)return"\u2014";let n=typeof e=="number"?e*1e3:new Date(e).getTime();if(!n)return"\u2014";let a=Math.max(0,(Date.now()-n)/1e3);return a<60?Math.floor(a)+"s":a<3600?Math.floor(a/60)+"m":a<86400?Math.floor(a/3600)+"h":Math.floor(a/86400)+"d"}function A(e){return e==="blocked"||e==="high"?"is-danger":e==="mid"?"is-warn":"is-success"}function M(){return`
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
      </div>`}function D(){let e=N.search.trim().toLowerCase(),n=N.records.slice();return e&&(n=n.filter(function(a){return String(a.nickname||"").toLowerCase().indexOf(e)!==-1||String(a.hash||"").toLowerCase().indexOf(e)!==-1})),n.sort(function(a,m){return N.sort==="last_seen"?(Number(m.last_seen)||0)-(Number(a.last_seen)||0):(Number(m.msgs)||0)-(Number(a.msgs)||0)}),N.filter==="all"?n:N.filter==="flagged"?n.filter(function(a){return a.state==="flagged"||a.state==="blocked"}):N.filter==="extension"?n.filter(function(a){return a.fingerprint&&(a.fingerprint.indexOf("slido")===0||a.fingerprint.indexOf("ext_")===0)}):n}function T(){let e=document.querySelector("[data-aud-stats]");if(!e)return;let n=N.records,a=n.length,m=n.filter(function(K){return K.state==="flagged"}).length,B=n.filter(function(K){return K.state==="blocked"}).length,I=n.reduce(function(K,z){return K+(Number(z.msgs)||0)},0),F=n.filter(function(K){let z=K.last_seen;if(!z)return!1;let se=typeof z=="number"?z*1e3:new Date(z).getTime();return(Date.now()-se)/1e3<300}).length;e.innerHTML=`
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatCurrentFp")}</div><div class="v">${a}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatActive5min")}</div><div class="v" style="color: var(--color-ink-success)">${F}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatTotalMsgs")}</div><div class="v" style="color: var(--color-ink-accent)">${I}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatFlagged")}</div><div class="v" style="color: var(--color-ink-warning)">${m}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatBlocked")}</div><div class="v" style="color: var(--color-ink-error)">${B}</div></div>`}function y(){let e=document.querySelector("[data-aud-filters]");if(!e)return;let n=N.records.length,a=N.records.filter(function(m){return m.state==="flagged"||m.state==="blocked"}).length;e.innerHTML=`
      <button type="button" class="admin-ui-chip admin-aud-filter ${N.filter==="all"?"is-active":""}" data-aud-filter="all">${ServerI18n.t("audienceFilterAll",{n})}</button>
      <button type="button" class="admin-ui-chip admin-aud-filter ${N.filter==="flagged"?"is-active":""}" data-aud-filter="flagged">${ServerI18n.t("audienceFilterFlagged",{n:a})}</button>`}let g="__anon__";function R(e){let n=(e.nickname||"").trim();return!n||n==="\u533F\u540D"}function E(e){let n=e.hash||e.fingerprint||"";return n?n.length>9?n.slice(0,4)+"\u2026"+n.slice(-4):n:"\u2014"}function C(){let e=[],n=[];return D().forEach(function(a){R(a)?n.push(a):e.push(a)}),n.length&&e.push({_anonGroup:!0,_count:n.length,fingerprint:g,msgs:n.reduce(function(a,m){return a+(Number(m.msgs)||0)},0),blocked:n.reduce(function(a,m){return a+(Number(m.blocked)||0)},0),last_seen:Math.max.apply(null,n.map(function(a){return a.last_seen||0})),state:n.some(function(a){return a.state==="blocked"})?"blocked":"active"}),e}function x(){let e=document.querySelector("[data-aud-list]"),n=document.querySelector("[data-aud-summary]");if(!e)return;let a=C(),m=Math.min(a.length,N.shown);if(n&&(n.textContent=ServerI18n.t("audienceShownOfTotal",{n:m,total:a.length})),a.length===0){e.innerHTML="";let K=window.AdminEmpty.render("audience");K.dataset.emptyKind="audience",e.appendChild(K);return}let B=`
      <div class="admin-aud-row admin-aud-row--head">
        <span class="col col-avatar"></span>
        <span class="col col-nick">${ServerI18n.t("audienceColViewer")}</span>
        <span class="col col-fp">${ServerI18n.t("audienceColDeviceId")}</span>
        <span class="col col-msgs">${ServerI18n.t("audienceColMsgs")}</span>
        <span class="col col-blocked">${ServerI18n.t("audienceColBlocked")}</span>
        <span class="col col-seen">${ServerI18n.t("audienceColLastSeen")}</span>
        <span class="col col-actions"></span>
      </div>`,I=a.slice(0,m).map(function(K){let z=K.fingerprint||"\u2014",se=K.state==="blocked",G=K._anonGroup?ServerI18n.t("audienceAnonymous"):(K.nickname||"").trim(),q=K._anonGroup?"?":G.slice(0,1),h=$(z);return`
        <div class="admin-aud-row${N.selectedFp===z?" is-selected":""}" data-aud-row data-aud-fp="${f(z)}">
          <span class="col col-avatar">
            <span class="avatar" style="background:${h}">${f(q)}</span>
          </span>
          <span class="col col-nick">
            <span class="nick">${f(G)}</span>
            ${K._anonGroup?`<span class="admin-aud-count">${ServerI18n.t("audienceAnonCount",{n:K._count})}</span>`:""}
            ${se&&!K._anonGroup?`<span class="admin-aud-blockedtag">${ServerI18n.t("audienceBlockedTag")}</span>`:""}
          </span>
          <span class="col col-fp">${K._anonGroup?"\u2014":f(E(K))}</span>
          <span class="col col-msgs">${Number(K.msgs)||0}</span>
          <span class="col col-blocked">${Number(K.blocked)||0}</span>
          <span class="col col-seen">${f(L(K.last_seen))}</span>
          <span class="col col-actions">
            ${K._anonGroup?"":`<button type="button" class="admin-ui-action is-danger admin-aud-action" data-aud-action="ban" data-aud-fp="${f(z)}">${ServerI18n.t("audienceBanBtn")}</button>`}
          </span>
        </div>`}).join(""),F=a.length>m?`<button type="button" class="admin-aud-more" data-aud-action="more">${ServerI18n.t("audienceLoadMore")}</button>`:"";e.innerHTML=B+I+F}function P(e){return e&&N.records.find(function(n){return n.fingerprint===e})||null}function k(e){if(!e)return{level:"normal",color:"var(--hud-lime)",label:"NORMAL",rules:[]};let n=[],a=Number(e.msgs)||0,m=e.fingerprint||"";e.state==="blocked"&&n.push(ServerI18n.t("audienceRuleBlocked")),e.state==="flagged"&&n.push(ServerI18n.t("audienceRuleFlagged")),a>=25?n.push(ServerI18n.t("audienceRuleMsgOver",{n:a})):a>=15&&n.push(ServerI18n.t("audienceRuleMsgNear",{n:a}));let B=N.records.filter(function(z){return z.ip&&e.ip&&z.ip===e.ip}).length;B>=3&&n.push(ServerI18n.t("audienceRuleSameIp",{n:B})),(m.indexOf("slido")===0||m.indexOf("ext_")===0)&&n.push(ServerI18n.t("audienceRuleBridge")),(e.nickname==="\u533F\u540D"||!e.nickname)&&n.push(ServerI18n.t("audienceRuleNoNick"));let I="normal",F="var(--hud-lime)",K="NORMAL";return e.state==="blocked"?(I="blocked",F="var(--hud-crimson)",K="BLOCKED"):e.state==="flagged"||a>=25?(I="high",F="var(--hud-crimson)",K="HIGH RISK"):(a>=15||B>=3)&&(I="mid",F="var(--hud-amber)",K="MID"),{level:I,color:F,label:K,rules:n}}async function b(e){N.detailLoading=!0;try{let n=await fetch("/admin/history?hours=1&limit=200",{credentials:"same-origin"});if(!n.ok){N.detailMessages=[];return}let a=await n.json(),m=Array.isArray(a.records)?a.records:[],B=Date.now()-300*1e3;N.detailMessages=m.filter(function(I){return(I.fingerprint||"")!==e?!1:(I.timestamp?new Date(I.timestamp).getTime():0)>=B}).slice(0,8)}catch{N.detailMessages=[]}finally{N.detailLoading=!1}}function d(){let e=document.querySelector("[data-aud-detail]");if(!e)return;let n=N.selectedFp;if(!n){e.hidden=!0,e.innerHTML="";return}let a=P(n);if(!a){N.selectedFp=null,e.hidden=!0;return}e.hidden=!1;let m=k(a);e.dataset.riskLevel=m.level;let B=$(n),I=!a.nickname||a.nickname==="\u533F\u540D",F=I?ServerI18n.t("audienceAnonymous"):a.nickname,K=I?"?":F.slice(0,1),z="fp:"+(n||"").slice(0,8),se=m.rules.length?m.rules.map(function(q){return"<li>"+f(q)+"</li>"}).join(""):'<li class="ok">'+ServerI18n.t("audienceNoFlags")+"</li>",G="";N.detailLoading?G='<div class="admin-aud-detail-loading">'+ServerI18n.t("audienceDetailLoadingMsgs")+"</div>":N.detailMessages.length===0?G='<div class="admin-aud-detail-empty">'+ServerI18n.t("audienceDetailNoMsgs")+"</div>":G=N.detailMessages.map(function(q){let h=q.muted?"MASKED":q.banned?"BLOCKED":"SHOWN",S=q.muted?"var(--hud-amber)":q.banned?"var(--hud-crimson)":"var(--hud-lime)",U=q.timestamp?new Date(q.timestamp).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014";return'<div class="admin-aud-detail-msg"><span class="ts">'+f(U)+'</span><span class="m">'+f(q.text||"")+'</span><span class="s" style="color:'+S+'">'+h+"</span></div>"}).join(""),e.innerHTML='<div class="admin-aud-detail-head"><span class="admin-ui-pill admin-aud-risk-pill '+A(m.level)+'">'+f(m.label)+'</span><button type="button" class="admin-ui-action admin-aud-detail-close" data-aud-action="close-detail" aria-label="'+ServerI18n.t("audienceCloseAria")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-aud-detail-id"><span class="avatar" style="background:'+B+'">'+f(K)+'</span><div><div class="nick">'+f(F)+'</div><div class="fp">'+f(z)+'</div></div></div><div class="admin-aud-detail-flag" data-risk="'+m.level+'"><div class="hd">'+ServerI18n.t("audienceFlagHeader",{n:m.rules.length})+"</div><ul>"+se+'</ul></div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailMsgsLabel")+'</div><div class="admin-aud-detail-messages">'+G+'</div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailActionsLabel")+'</div><div class="admin-aud-detail-actions"><button type="button" class="admin-ui-action is-danger is-block admin-aud-detail-action" data-aud-action="detail-ban" data-aud-fp="'+f(n)+'">'+ServerI18n.t("audienceActionBanFp")+"</button>"+(a.is_kicked?'<button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="unkick" data-aud-fp="'+f(n)+'">'+ServerI18n.t("audienceActionUnkick")+"</button>":'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="kick" data-aud-fp="'+f(n)+'">'+ServerI18n.t("audienceActionKick")+"</button>")+'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="flag" data-aud-fp="'+f(n)+'" data-aud-flagged="'+(a.is_flagged?"true":"false")+'">'+(a.is_flagged?ServerI18n.t("audienceActionUnflag"):ServerI18n.t("audienceActionFlag"))+'</button><button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="detail-safe" data-aud-fp="'+f(n)+'">'+ServerI18n.t("audienceActionSafe")+"</button></div>"}function w(e){N.selectedFp=e,N.detailMessages=[],d(),b(e).then(d)}async function v(){try{let e=await fetch("/admin/audience/list?limit=500",{credentials:"same-origin"});if(!e.ok)return;let n=await e.json();N.records=Array.isArray(n.entries)?n.entries:[],N.serverStats=n&&n.stats||null,T(),y(),x(),N.selectedFp&&d()}catch{}}async function l(e,n,a){if(e)try{let m=await window.csrfFetch("/admin/audience/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e,flagged:!!n,note:a||""})});if(!m.ok)throw new Error("HTTP "+m.status);window.showToast&&window.showToast(n?ServerI18n.t("audienceToastFlagged",{fp:e.slice(0,8)}):ServerI18n.t("audienceToastUnflagged",{fp:e.slice(0,8)}),!0),v()}catch(m){window.showToast&&window.showToast(ServerI18n.t("audienceToastFlagFailed",{msg:m.message||""}),!1)}}async function i(e,n){if(!e||e==="\u2014")return;let a=n??(window.prompt(ServerI18n.t("audienceKickPrompt",{fp:e.slice(0,8)}),"")||"");if(a!==null)try{let m=await window.csrfFetch("/admin/audience/kick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e,reason:a})});if(!m.ok)throw new Error("HTTP "+m.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastKicked",{fp:e.slice(0,8)}),!0),v()}catch(m){window.showToast&&window.showToast(ServerI18n.t("audienceToastKickFailed",{msg:m.message||""}),!1)}}async function s(e){if(!(!e||!await window.HudConfirm?.open({icon:"\u21A9",title:ServerI18n.t("audienceUnkickTitle"),subtitle:ServerI18n.t("cfmSubUnkick"),severity:"warn",body:ServerI18n.t("audienceUnkickBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+f(e.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceUnkickTitle")})))try{let a=await window.csrfFetch("/admin/audience/unkick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e})});if(!a.ok)throw new Error("HTTP "+a.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkicked"),!0),v()}catch(a){window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkickFailed",{msg:a.message||""}),!1)}}async function t(e){if(!(!e||e==="\u2014"))try{let n=await fetch("/admin/filters/list",{credentials:"same-origin"});if(!n.ok)throw new Error("HTTP "+n.status);let a=await n.json(),B=(Array.isArray(a.rules)?a.rules:[]).filter(function(z){return z&&z.type==="fingerprint"&&z.pattern===e}),I=P(e),F=0;if(I&&I.is_kicked||((await fetch("/admin/mod/bans/list",{credentials:"same-origin"}).then(function(G){return G.ok?G.json():{bans:[]}}).catch(function(){return{bans:[]}})).bans||[]).some(function(G){return G.target_kind==="fingerprint"&&G.target===e&&G.status==="active"})&&(await window.csrfFetch("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:e,reason:"marked safe"})}).catch(function(){return{ok:!1}})).ok&&(F=1),B.length===0&&!F){window.showToast&&window.showToast(ServerI18n.t("audienceToastNoRules"),!0);return}let K=0;for(let z of B)(await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:z.rule_id||z.id})}).catch(function(){return{ok:!1}})).ok&&(K+=1);window.showToast&&window.showToast(ServerI18n.t("audienceToastRulesCleared",{n:K+F,fp:e.slice(0,8)}),!0),v()}catch(n){window.showToast&&window.showToast(ServerI18n.t("audienceToastClearFailed",{msg:n.message||""}),!1)}}async function o(e){if(!e||e==="\u2014")return;let n=P(e),a=await window.AdminModeration.chooseFingerprintBan({fp:e,nick:n&&n.nickname?n.nickname:ServerI18n.t("audienceAnonymous"),permanentOnly:!!(n&&n.is_kicked)});if(!a)return;let m=await window.AdminModeration.applyFingerprintBan(e,a);if(!m.ok){window.showToast&&window.showToast(ServerI18n.t("audienceToastBanFailed",{msg:m.error||""}),!1);return}window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:e.slice(0,8),label:a.label}),!0),v()}function u(){let e=document.getElementById(c);e&&(e.addEventListener("input",function(n){let a=n.target.closest("[data-aud-search]");a&&(N.search=a.value||"",N.shown=_,x())}),e.addEventListener("change",function(n){let a=n.target.closest("[data-aud-sort]");a&&(N.sort=a.value,x())}),e.addEventListener("click",function(n){let a=n.target.closest("[data-aud-filter]");if(a){N.filter=a.dataset.audFilter,N.shown=_,y(),x();return}let m=n.target.closest("[data-aud-action='ban']");if(m){n.stopPropagation(),o(m.dataset.audFp);return}if(n.target.closest("[data-aud-action='refresh']")){v();return}if(n.target.closest("[data-aud-action='more']")){N.shown+=_,x();return}if(n.target.closest("[data-aud-action='close-detail']")){N.selectedFp=null,d();return}let K=n.target.closest("[data-aud-action='detail-ban']");if(K){o(K.dataset.audFp);return}let z=n.target.closest("[data-aud-action='detail-safe']");if(z){t(z.dataset.audFp);return}let se=n.target.closest("[data-aud-action='flag']");if(se){n.stopPropagation(),l(se.dataset.audFp,se.dataset.audFlagged!=="true");return}let G=n.target.closest("[data-aud-action='kick']");if(G){n.stopPropagation(),i(G.dataset.audFp);return}let q=n.target.closest("[data-aud-action='unkick']");if(q){n.stopPropagation(),s(q.dataset.audFp);return}let h=n.target.closest("[data-aud-row]");if(!(h&&h.dataset.audFp===g)&&h&&!n.target.closest("button")){w(h.dataset.audFp);return}}))}function r(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",M()),u())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",r),r(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:15e3,tick:v}))})})()});var sn=ge(()=>{(function(){"use strict";let c=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],f={ArrowUp:"\u25B2",ArrowDown:"\u25BC",ArrowLeft:"\u25C0",ArrowRight:"\u25B6",b:"B",a:"A"},p=2500,_=0,N=0,$=null;function L(){if($)return $;let y=document.createElement("div");return y.className="admin-konami-hud",y.setAttribute("aria-hidden","true"),y.innerHTML=`
      <div class="admin-konami-hud-label">Konami</div>
      <div class="admin-konami-hud-keys"></div>
      <div class="admin-konami-hud-progress"></div>
    `,document.body.appendChild(y),$=y,y}function A(){if(_===0){$&&$.classList.remove("is-on");return}let y=L();y.classList.add("is-on");let g=y.querySelector(".admin-konami-hud-keys");g&&(g.innerHTML=c.map((E,C)=>`<span class="admin-konami-hud-key ${C<_?"is-filled":""}">${f[E]}</span>`).join(""));let R=y.querySelector(".admin-konami-hud-progress");if(R){let E=Math.round(_/c.length*100);R.style.width=E+"%"}}function M(y){_=0,N&&(clearTimeout(N),N=0),y||A()}function D(){N&&clearTimeout(N),N=setTimeout(()=>M(),p)}async function T(){try{let y=await window.csrfFetch("/admin/konami/trigger",{method:"POST"});if(!y.ok)throw new Error("HTTP "+y.status);window.showToast&&window.showToast(ServerI18n.t("konamiToastFired"),!0)}catch(y){console.warn("[konami] trigger failed:",y&&y.message),window.showToast&&window.showToast(ServerI18n.t("konamiToastFailed"),!1)}}document.addEventListener("keydown",y=>{let g=y.target;if(g&&(g.tagName==="INPUT"||g.tagName==="TEXTAREA"||g.isContentEditable))return;let R=c[_];if(!(y.key===R||R==="b"&&y.key.toLowerCase()==="b"||R==="a"&&y.key.toLowerCase()==="a")){_=y.key===c[0]?1:0,A(),_>0?D():N&&(clearTimeout(N),N=0);return}if(_++,A(),_>=c.length){M(!0),T();return}D()}),window.AdminKonami={trigger:T}})()});var on=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function f(t){return t==="default"?`<span class="hud-pill is-default">${ServerI18n.t("fontTypeDefault")}</span>`:t==="enabled"?`<span class="hud-pill is-lime">${ServerI18n.t("fontsPillOn")}</span>`:t==="system"?`<span class="hud-pill">${ServerI18n.t("fontsPillSystem")}</span>`:`<span class="hud-pill">${ServerI18n.t("fontsPillOff")}</span>`}function p(){let t=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,o=t?'<input type="file" id="adminFontFileInput" accept=".ttf,.otf,.woff2" class="hidden" />':"";return`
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
                ${t?`<label for="adminFontFileInput" class="admin-ui-action admin-font-upload-action" style="cursor:pointer" title="${c(ServerI18n.t("uploadFont"))}">${ServerI18n.t("uploadFont")}</label>${o}`:""}
                <span id="fontsTotalSize" style="margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted);letter-spacing:0.12em">${ServerI18n.t("fontsTotalPlaceholder")}</span>
              </div>
            </div>
            <div id="adminFontEmptyStateHost"></div>
            ${t?`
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
    `}var _=null,N=[];function $(t,o){var u=document.getElementById("adminFontEmptyStateHost");if(!u)return;if((t||[]).some(n=>n.type==="uploaded")){u.innerHTML="";return}u.innerHTML="";var e=window.AdminEmpty.renderCustom({icon:"\u2302",title:ServerI18n.t("fontsEmptyTitle"),desc:ServerI18n.t("fontsEmptyDesc"),actionLabel:o?"\u21EA "+ServerI18n.t("uploadFont"):void 0,action:function(){var n=document.getElementById("adminFontFileInput");n&&n.click()},extra:ServerI18n.t("fontsSupportedFormats")+" \xB7 WOFF2 \xB7 WOFF \xB7 TTF \xB7 OTF"});e.dataset.emptyKind="fonts",u.appendChild(e)}function L(t,o){let u=t.weight||"\u2014",r=t.sizeLabel||"\u2014",e=t.foundry==="System"||!t.foundry&&t.type==="system"?ServerI18n.t("fontsFoundrySystem"):t.foundry||(t.type==="default"?"Google / Noto":ServerI18n.t("fontsFoundryUploaded")),n=String(t.format||"").toUpperCase()==="SYS"?ServerI18n.t("fontsFoundrySystem"):t.format||"\u2014",a=t.status||t.type,m=`font-family: "${c(t.name)}", sans-serif;`,B=f(a),I=[];if(o){if(a!=="default"&&I.push(`<button class="admin-font-default-btn admin-ui-action" data-name="${c(t.name)}">${ServerI18n.t("fontsSetDefaultBtn")}</button>`),a!=="default"){let F=a==="enabled"||a==="system",K=F?ServerI18n.t("fontsToggleOff"):ServerI18n.t("fontsToggleOn");I.push(`<button class="admin-font-toggle-btn admin-ui-action" data-name="${c(t.name)}" data-enabled="${F?"true":"false"}">${K}</button>`)}t.type==="uploaded"&&(I.push(`<button class="admin-font-subset-btn admin-ui-action" data-name="${c(t.name)}" title="${c(ServerI18n.t("fontsSubsetBtnTitle"))}">${ServerI18n.t("fontsSubsetBtn")}</button>`),I.push(`<button class="admin-font-delete-btn admin-ui-action is-danger" data-name="${c(t.name)}">${c(ServerI18n.t("deleteBtn"))}</button>`))}return`<div class="hud-table-row" data-font="${c(t.name)}"><div class="min-w-0"><div style="font-size:16px;color:var(--color-text-strong);${m}" class="truncate">${c(t.name)}</div><div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;font-family:var(--font-mono)">${ServerI18n.t("fontsRowSample")}</div>`+(I.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${I.join("")}</div>`:"")+`</div><span style="font-size:13px;color:var(--color-text-strong)">${c(e)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">${c(u)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong)">${c(r)}</span><span class="hud-pill" style="text-transform:uppercase;justify-self:start">${c(n)}</span><div style="text-align:right">${B}</div></div>`}let A=null,M={latin:{label:"Latin",glyphs:"224",estSize:"48 KB"},latin_ext:{label:"Latin Ext",glyphs:"608",estSize:"120 KB"},cjk_common:{labelKey:"fontsSubsetLabelCjkCommon",glyphs:"20,992",estSize:"1.8 MB"},cjk_full:{labelKey:"fontsSubsetLabelCjkFull",glyphs:"29,810",estSize:"2.6 MB"},kana:{labelKey:"fontsSubsetLabelKana",glyphs:"352",estSize:"84 KB"},hangul:{labelKey:"fontsSubsetLabelHangul",glyphs:"11,400",estSize:"1.4 MB"}};async function D(){if(A)return A;try{let t=await fetch("/admin/fonts/subset/presets",{credentials:"same-origin"});return t.ok?(A=(await t.json()).presets||{},A):{}}catch{return{}}}function T(t){return!t||!Number.isFinite(t)?"\u2014":t<1024?t+" B":t<1024*1024?(t/1024).toFixed(1)+" KB":(t/(1024*1024)).toFixed(2)+" MB"}async function y(t){if(!window.HudConfirm){window.showToast?.(ServerI18n.t("fontsToastNeedsModal"),!1);return}let o=await D();if(!Object.keys(o).length){window.showToast?.(ServerI18n.t("fontsToastNoPresets"),!1);return}let u=new Set(["cjk_common","latin"]),r="",e=document.createElement("div");e.className="admin-font-subset-modal-body";let n=()=>{let B=Object.keys(o).map(F=>{let K=M[F]||{label:F,glyphs:"\u2014",estSize:"\u2014"},z=K.labelKey?ServerI18n.t(K.labelKey):K.label,se=u.has(F);return`
          <label class="admin-font-subset-chip${se?" is-active":""}" data-subset-preset="${F}">
            <span class="admin-font-subset-chip-check">${se?"\u2713":""}</span>
            <span class="admin-font-subset-chip-label">${c(z)}</span>
            <span class="admin-font-subset-chip-range">${c(o[F])}</span>
            <span class="admin-font-subset-chip-meta">${K.glyphs} glyphs \xB7 ${K.estSize}</span>
          </label>`}).join("");e.innerHTML=`
        <div class="admin-font-subset-target">
          <span class="admin-font-subset-target-glyph">${ServerI18n.t("fontsSubsetTargetGlyph")}</span>
          <div>
            <div class="admin-ui-monolabel">${ServerI18n.t("mlFont")}</div>
            <div class="admin-font-subset-target-name">${c(t)}</div>
          </div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsSubsetPresetsLabel")} \xB7 ${ServerI18n.t("fontsSecPresets")}</div>
          <div class="admin-font-subset-chips">${B}</div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsCustomRangeLabel")}${ServerI18n.t("fontsSecUnicodeRange")}</div>
          <textarea class="admin-font-subset-custom" data-subset-custom
            placeholder="U+4E00-9FFF, U+FF00-FFEF">${c(r)}</textarea>
          <div class="admin-font-subset-hint">${ServerI18n.t("fontsSubsetCustomHint")}</div>
        </div>
        <div class="admin-font-subset-warn">${ServerI18n.t("fontsSubsetWarn")}</div>`,e.querySelectorAll("[data-subset-preset]").forEach(F=>{F.addEventListener("click",K=>{K.preventDefault();let z=F.dataset.subsetPreset;u.has(z)?u.delete(z):u.add(z),n()})});let I=e.querySelector("[data-subset-custom]");I&&I.addEventListener("input",()=>{r=I.value})};if(n(),!await window.HudConfirm.open({icon:"\u2297",title:ServerI18n.t("fontsSubsetModalTitle"),subtitle:ServerI18n.t("cfmSubFontSubset"),severity:"warn",defaultFocus:"cancel",confirmLabel:ServerI18n.t("fontsSubsetGenerateBtn"),cancelLabel:ServerI18n.t("cancel"),body:e,width:540}))return;let m=[];if(u.forEach(B=>{o[B]&&m.push(o[B])}),r.trim()&&m.push(r.trim()),!m.length){window.showToast?.(ServerI18n.t("fontsToastNeedPresetOrRange"),!1);return}await g(t,m.join(","))}async function g(t,o){try{window.showToast?.(ServerI18n.t("fontsToastSubsetting",{name:t}),!0);let u=await window.csrfFetch(`/admin/fonts/${encodeURIComponent(t)}/subset`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({unicode_range:o})}),r=await u.json().catch(()=>({}));if(u.status===503){window.showToast?.(ServerI18n.t("fontsToastMissingFontTools"),!1);return}if(!u.ok){window.showToast?.(r.error||ServerI18n.t("fontsToastSubsetFailedHttp",{status:u.status}),!1);return}let e=r.saved_bytes||0,n=Math.round((r.saved_ratio||0)*100);window.showToast?.(ServerI18n.t("fontsToastSubsetDone",{name:t,before:T(r.original_size),after:T(r.new_size),pct:n}),!0),C()}catch(u){window.showToast?.(ServerI18n.t("fontsToastSubsetFailed",{msg:u.message||ServerI18n.t("fontsUnknownError")}),!1)}}async function R(t){try{let o=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"FontFamily",index:3,value:t})});if(!o.ok)throw new Error("HTTP "+o.status);_=t,window.showToast(ServerI18n.t("fontsSetDefaultToast",{name:t}),!0),C()}catch(o){console.error("[admin-fonts] set default failed:",o),window.showToast(ServerI18n.t("fontsSetDefaultFailed"),!1)}}async function E(t,o){try{let u=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(t)+"/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!o})});if(!u.ok)throw new Error("HTTP "+u.status);window.showToast(ServerI18n.t(o?"fontsToggleOffToast":"fontsToggleOnToast",{name:t}),!0),C()}catch(u){console.error("[admin-fonts] toggle failed:",u),window.showToast(ServerI18n.t("fontsToggleFailed"),!1)}}async function C(){var t=document.getElementById("adminFontList");if(!t)return;let o=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in;try{var u=await window.csrfFetch("/admin/fonts",{method:"GET"});if(!u.ok)throw new Error("HTTP "+u.status);var r=await u.json(),e=r.fonts||[];if(N=e,window.AdminTabs?.setTabCount?.("assets","fonts",e.length||""),$(e,o),e.length===0){t.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("noFontsUploaded")}</span></div>`,d(e);return}t.innerHTML=e.map(n=>L(n,o)).join(""),d(e),w()}catch(n){console.error("[admin-fonts] fetch failed:",n),t.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color: var(--color-ink-error)">${ServerI18n.t("loadFontsFailed")}</span></div>`,$([],o)}}async function x(t){try{let o=await t.slice(0,4).arrayBuffer(),u=new Uint8Array(o);return u[0]===0&&u[1]===1&&u[2]===0&&u[3]===0?"TTF":u[0]===79&&u[1]===84&&u[2]===84&&u[3]===79?"OTF":u[0]===119&&u[1]===79&&u[2]===70&&u[3]===50?"WOFF2":u[0]===116&&u[1]===114&&u[2]===117&&u[3]===101?"TTF":u[0]===116&&u[1]===116&&u[2]===99&&u[3]===102?"TTC":null}catch{return null}}function P(t,o){let u=document.getElementById("adminFontDropStatus");if(u){if(!t){u.textContent="",u.hidden=!0,u.classList.remove("is-good","is-bad");return}u.hidden=!1,u.textContent=t,u.classList.toggle("is-good",o==="good"),u.classList.toggle("is-bad",o==="bad")}}function k(t){let o=document.getElementById("adminFontUploadError");if(!o)return;if(!t){o.hidden=!0,o.innerHTML="";return}o.hidden=!1,o.innerHTML=`
      <div class="admin-error-panel" data-error-kind="font-upload">
        <div class="admin-error-panel-title">${ServerI18n.t("fontsUploadErrorTitle")}</div>
        <div class="admin-error-panel-desc">${c(t)}</div>
        <button type="button" class="admin-error-panel-cta" data-font-error-retry>${ServerI18n.t("fontsRetrySelectFile")}</button>
      </div>
    `;let u=o.querySelector("[data-font-error-retry]");u&&u.addEventListener("click",function(){let r=document.getElementById("adminFontFileInput");r&&r.click()})}async function b(t){if(!t)return;k("");let o=t.name.toLowerCase();if(!/\.(ttf|otf|woff2)$/.test(o)){window.showToast(ServerI18n.t("invalidFileType"),!1),P(ServerI18n.t("fontsExtNotSupportedShort"),"bad"),k(ServerI18n.t("fontsExtNotSupportedFull"));return}if(t.size>5*1024*1024){window.showToast(ServerI18n.t("fontsFileTooLarge"),!1),P(ServerI18n.t("fontsFileTooLarge"),"bad"),k(ServerI18n.t("fontsFileTooLargeFull"));return}let u=await x(t);if(!u){window.showToast(ServerI18n.t("fontsInvalidFontToast"),!1),P(ServerI18n.t("fontsMagicInvalid"),"bad"),k(ServerI18n.t("fontsMagicValidationFailed"));return}P(ServerI18n.t("fontsUploadValidated",{magic:u,size:(t.size/1024).toFixed(1)}),"good");try{var r=new FormData;r.append("fontfile",t);var e=await window.csrfFetch("/admin/upload_font",{method:"POST",body:r}),n=await e.json();e.ok?(window.showToast(n.message||ServerI18n.t("fontUploadFallback")),P(ServerI18n.t("fontsUploadedStatus",{filename:t.name}),"good"),k(""),await C()):(window.showToast(n.error||ServerI18n.t("uploadFailed"),!1),P(n.error||ServerI18n.t("uploadFailed"),"bad"),k(n.error||ServerI18n.t("fontsUploadFailedRetry")))}catch(a){console.error("[admin-fonts] upload error:",a),window.showToast(ServerI18n.t("uploadNetworkError"),!1),P(ServerI18n.t("fontsNetworkErrorShort"),"bad"),k(ServerI18n.t("fontsNetworkDisconnected"))}}function d(t){let o=document.getElementById("fontsTotalSize");o&&(o.textContent=ServerI18n.t("fontsTotalCount",{n:t.length}))}function w(){document.querySelectorAll("#adminFontList .hud-table-row[data-font]").forEach(t=>{t.addEventListener("click",o=>{if(o.target.closest(".admin-font-delete-btn"))return;let u=t.dataset.font,r=document.getElementById("fontsPreviewFamily"),e=document.getElementById("fontsPreviewHeadline"),n=document.getElementById("fontsPreviewLatin"),a=document.getElementById("fontsPreviewCJK");r&&(r.textContent=u);let m=`"${u}", sans-serif`;e&&(e.style.fontFamily=m),n&&(n.style.fontFamily=m),a&&(a.style.fontFamily=m)})})}async function v(){var t=document.getElementById("adminFontFileInput");if(t){var o=t.files&&t.files[0];if(!o){window.showToast(ServerI18n.t("selectTTFFile"),!1);return}await b(o),t.value=""}}function l(){let t=document.getElementById("adminFontDrop"),o=document.getElementById("adminFontFileInput");!t||!o||(t.addEventListener("click",u=>{u.target!==o&&o.click()}),t.addEventListener("keydown",u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),o.click())}),["dragenter","dragover"].forEach(u=>{t.addEventListener(u,r=>{r.preventDefault(),r.stopPropagation(),t.classList.add("is-drag")})}),["dragleave","drop"].forEach(u=>{t.addEventListener(u,r=>{r.preventDefault(),r.stopPropagation(),t.classList.remove("is-drag")})}),t.addEventListener("drop",async u=>{let r=u.dataTransfer&&u.dataTransfer.files;r&&r[0]&&await b(r[0])}))}async function i(t){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("fontsDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteFont"),severity:"danger",bodyText:ServerI18n.t("deleteFontConfirm").replace("{name}",t),confirmLabel:ServerI18n.t("deleteBtn")}))try{var u=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(t),{method:"DELETE"}),r=await u.json();u.ok?(window.showToast(r.message||ServerI18n.t("fontDeleteFallback")),await C()):window.showToast(r.error||ServerI18n.t("deleteFailed"),!1)}catch(e){console.error("[admin-fonts] delete error:",e),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function s(){var t=document.getElementById("assets-grid");if(!(!t||document.getElementById("sec-fonts"))){t.insertAdjacentHTML("beforeend",p());var o=document.getElementById("adminFontFileInput");o&&o.addEventListener("change",v),l();var u=document.getElementById("adminFontList");u&&u.addEventListener("click",function(r){var e=r.target.closest(".admin-font-delete-btn");if(e){r.stopPropagation(),i(e.dataset.name);return}var n=r.target.closest(".admin-font-default-btn");if(n){r.stopPropagation(),R(n.dataset.name);return}var a=r.target.closest(".admin-font-toggle-btn");if(a){r.stopPropagation();let B=a.dataset.enabled==="true";E(a.dataset.name,B);return}var m=r.target.closest(".admin-font-subset-btn");m&&(r.stopPropagation(),y(m.dataset.name))}),fetch("/get_settings",{credentials:"same-origin"}).then(r=>r.ok?r.json():null).then(r=>{r&&Array.isArray(r.FontFamily)&&(_=r.FontFamily[3]||null)}).catch(()=>{}).finally(C)}}document.addEventListener("admin-route-mount",({detail:t})=>{t.route==="assets"&&s()}),document.addEventListener("admin-undo-applied",({detail:t})=>{!t||t.area!=="style"||!document.getElementById("sec-fonts")||fetch("/get_settings",{credentials:"same-origin"}).then(o=>o.ok?o.json():null).then(o=>{o&&Array.isArray(o.FontFamily)&&(_=o.FontFamily[3]||null)}).catch(()=>{}).finally(C)})})()});var rn=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let f="sec-scheduler",p=5e3,_=null;function N(v,l,i,s){return`
      <div class="admin-scheduler-msg-row" data-msg-index="${v}">
        <input type="text" placeholder="${A(ServerI18n.t("messageTextPlaceholder"))}"
          class="scheduler-msg-text admin-ui-input"
          value="${A(l)}" />
        <input type="color"
          class="scheduler-msg-color admin-ui-input"
          style="padding:2px;height:36px;cursor:pointer"
          value="${A(i||"#ffffff")}" title="Color" />
        <input type="number" min="12" max="200" placeholder="Size"
          class="scheduler-msg-size admin-ui-input"
          value="${s||48}" />
        <button type="button" class="admin-ui-action is-danger scheduler-remove-msg" title="${A(ServerI18n.t("remove"))}" aria-label="${A(ServerI18n.t("remove"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function $(v){var l=v==="active"?"is-success":v==="paused"?"is-warn":"is-muted";return'<span class="admin-ui-dot '+l+'" title="'+A(v)+'"></span>'}function L(v){let l=v.state==="paused",i=v.repeat_count===void 0?"\u2014":v.repeat_count===-1?"\u221E":String(v.repeat_count),s=v.repeat_count>0&&typeof v.remaining=="number"?String(v.repeat_count-v.remaining):"\u2014";return`
      <div class="admin-scheduler-job" data-job-id="${A(v.id)}">
        ${$(v.state)}
        <div>
          <div class="admin-scheduler-job-title">#${c(v.id)}</div>
          <div class="admin-scheduler-job-meta">${c(ServerI18n.t("schedulerMessages"))} ${v.messages?v.messages.length:"?"}</div>
        </div>
        <span class="admin-scheduler-job-val">${v.interval_sec??"?"}s</span>
        <span class="admin-scheduler-job-val">${c(s)}</span>
        <span class="admin-scheduler-job-val">${c(i)}</span>
        <div class="admin-scheduler-job-actions">
          <button type="button" class="admin-ui-action scheduler-job-toggle ${l?"is-primary":"is-warn"}"
            data-job-id="${A(v.id)}" data-action="${l?"resume":"pause"}">
            ${c(ServerI18n.t(l?"resumeJobBtn":"pauseJobBtn"))}
          </button>
          <button type="button" class="admin-ui-action is-danger scheduler-job-cancel"
            data-job-id="${A(v.id)}"
            title="${A(ServerI18n.t("cancelJobBtn"))}" aria-label="${A(ServerI18n.t("cancelJobBtn"))}">${window.AdminUtils.closeIcon}</button>
        </div>
      </div>`}function A(v){return c(v)}function M(){let v=document.querySelectorAll("#schedulerMessages [data-msg-index]"),l=[];return v.forEach(function(i){let s=i.querySelector(".scheduler-msg-text").value.trim(),t=i.querySelector(".scheduler-msg-color").value,o=parseInt(i.querySelector(".scheduler-msg-size").value,10)||48;s&&l.push({text:s,color:t,size:o})}),l}function D(v,l,i){let s=document.getElementById("schedulerMessages");if(!s)return;let t=s.children.length;s.insertAdjacentHTML("beforeend",N(t,v||"",l||"#ffffff",i||48))}function T(v){let l=v.closest("[data-msg-index]");l&&l.remove();let i=document.getElementById("schedulerMessages");i&&i.querySelectorAll("[data-msg-index]").forEach(function(s,t){s.dataset.msgIndex=t})}async function y(){let v=M();if(v.length===0){showToast(ServerI18n.t("schedulerNoMessages")||"Add at least one message",!1);return}let l=parseInt(document.getElementById("schedulerInterval").value,10);if(!l||l<1||l>3600){showToast(ServerI18n.t("schedulerBadInterval")||"Interval must be 1-3600 seconds",!1);return}let i=parseInt(document.getElementById("schedulerRepeat").value,10);if(isNaN(i)||i<-1||i>1e4){showToast(ServerI18n.t("schedulerBadRepeat")||"Repeat must be -1 to 10000",!1);return}let s=document.getElementById("schedulerCreateBtn");s&&(s.disabled=!0);try{let t=await csrfFetch("/admin/scheduler/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:v,interval_sec:l,repeat_count:i})}),o=await t.json();t.ok?(showToast(ServerI18n.t("schedulerCreated")||"Job created"),await k()):showToast(o.error||ServerI18n.t("schedulerCreateFailed"),!1)}catch(t){console.error("Scheduler create error:",t),showToast(ServerI18n.t("schedulerCreateFailed")||"Failed to create job",!1)}finally{s&&(s.disabled=!1)}}function g(v){return"msg"}function R(v){return{poll:"\u22B7",msg:"\u25C8",theme:"\u2756",mute:"\u2225",webhook:"\u21CC"}[v]||"\u25C8"}function E(v){return v.next_run_at?new Date(v.next_run_at*1e3).getHours():new Date().getHours()}function C(v){if(v.next_run_at){let l=new Date(v.next_run_at*1e3);return String(l.getHours()).padStart(2,"0")+":"+String(l.getMinutes()).padStart(2,"0")}return"--:--"}function x(v){let l=v.id||"job",i=Array.isArray(v.messages)?v.messages.length:null;return i!=null?ServerI18n.t("schJobDesc",{id:l,n:i}):"#"+l}function P(v){let l=document.querySelector("[data-sch-timeline]");if(!l)return;let i=[],s=new Date().getHours();for(let o=0;o<24;o++){let u=o>=Math.max(0,s-1)&&o<=Math.min(23,s+2);i.push('<div class="admin-sch-timeline-hour'+(u?" is-peak":"")+'">'+String(o).padStart(2,"0")+"</div>")}let t=(v||[]).map(function(o){let u=g(o),r=R(u),e=o.state!=="paused";return'<div class="admin-sch-timeline-row'+(e?"":" is-off")+'"><div class="admin-sch-timeline-row-time">'+c(C(o))+'</div><div class="admin-sch-timeline-row-body"><span class="admin-sch-evt-icon is-'+u+'">'+r+'</span><span class="admin-sch-evt-desc">'+c(x(o))+"</span>"+(!1?'<span class="admin-sch-evt-conflict">\u26A0 '+ServerI18n.t("schConflict")+"</span>":"")+'<span class="admin-sch-evt-state'+(e?" is-on":"")+'">'+ServerI18n.t(e?"uiOn":"uiOff")+"</span></div></div>"}).join("");l.innerHTML='<div class="admin-sch-timeline-head"><div class="admin-sch-timeline-head-label">'+ServerI18n.t("schHour")+'</div><div class="admin-sch-timeline-hours">'+i.join("")+"</div></div>"+t}async function k(){let v=document.getElementById("schedulerJobsList"),l=document.getElementById("schedulerJobsCount");if(v)try{let i=await csrfFetch("/admin/scheduler/list",{method:"GET"});if(!i.ok){v.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",l&&(l.textContent="\u2014");return}let s=await i.json();if(!Array.isArray(s.jobs)){v.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",l&&(l.textContent="\u2014");return}l&&(l.textContent=ServerI18n.t("schItemCount",{n:s.jobs.length})),P(s.jobs);let t=document.querySelector("[data-sch-meta]");if(t){let o=new Date().toISOString().slice(0,10);t.textContent=ServerI18n.t("schTodayMeta",{date:o,n:s.jobs.length})}if(s.jobs.length===0){v.innerHTML="";let o=window.AdminEmpty.render("scheduler");o.dataset.emptyKind="scheduler",v.appendChild(o);return}v.innerHTML='<div class="admin-scheduler-jobs-head"><span></span><span>'+c(ServerI18n.t("schJobsHeadMsg"))+"</span><span>"+c(ServerI18n.t("schColInterval"))+"</span><span>"+c(ServerI18n.t("schColSent"))+"</span><span>"+c(ServerI18n.t("schColRepeat"))+"</span><span></span></div>"+s.jobs.map(L).join("")}catch(i){console.error("Scheduler fetch error:",i),v.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadJobsError"))+"</div>"}}async function b(v,l){try{let i=await csrfFetch("/admin/scheduler/"+encodeURIComponent(l),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:v})}),s=await i.json();i.ok?(showToast(l==="pause"?ServerI18n.t("jobPaused"):ServerI18n.t("jobResumed")),await k()):showToast(s.error||ServerI18n.t("actionFailed"),!1)}catch(i){console.error("Scheduler toggle error:",i),showToast(ServerI18n.t("actionFailed"),!1)}}async function d(v){try{let l=await csrfFetch("/admin/scheduler/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:v})}),i=await l.json();l.ok?(showToast(ServerI18n.t("schedulerCancelled")||"Job cancelled"),await k()):showToast(i.error||ServerI18n.t("cancelFailed"),!1)}catch(l){console.error("Scheduler cancel error:",l),showToast(ServerI18n.t("cancelFailed"),!1)}}function w(){let v=document.getElementById("settings-grid");if(!v||document.getElementById(f))return;v.insertAdjacentHTML("beforeend",`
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
    `),D("","#ffffff",48);let l=document.getElementById("schedulerMessages");l&&l.addEventListener("click",function(o){let u=o.target.closest(".scheduler-remove-msg");u&&T(u)});let i=document.getElementById("schedulerAddMsg");i&&i.addEventListener("click",function(){D("","#ffffff",48)});let s=document.getElementById("schedulerCreateBtn");s&&s.addEventListener("click",y);let t=document.getElementById("schedulerJobsList");t&&t.addEventListener("click",function(o){let u=o.target.closest(".scheduler-job-toggle");if(u){b(u.dataset.jobId,u.dataset.action);return}let r=o.target.closest(".scheduler-job-cancel");r&&d(r.dataset.jobId)}),_||(_=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(f)},intervalMs:p,tick:k}),window.addEventListener("beforeunload",function(){_&&(_(),_=null)}))}document.addEventListener("admin-route-mount",({detail:v})=>{v.route==="system"&&v.leaf==="integrations"&&w()})})()});var ln=ge(()=>{(function(){"use strict";let c="admin-security-v2-page";var f=window.AdminUtils.escapeHtml;let p=null,_=!1,N=!1,$=0;function L(){let e=n=>ServerI18n.t(n);return`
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
      </div>`}function A(e){if(!e)return 0;let n=0;e.length>=8&&n++,e.length>=12&&n++;let a=(/[a-z]/.test(e)?1:0)+(/[A-Z]/.test(e)?1:0)+(/\d/.test(e)?1:0)+(/[^\w]/.test(e)?1:0);return a>=2&&n++,a>=3&&n++,Math.min(4,n)}function M(e){let n=document.getElementById("sec2-pw-meter"),a=document.getElementById("sec2-pw-label");if(!n||!a)return;let m=A(e),B=[0,25,50,75,100],I=["","is-bad","is-warn","is-warn","is-good"],F=["\u2014",ServerI18n.t("security2PwWeak"),ServerI18n.t("security2PwFair"),ServerI18n.t("security2PwGood"),ServerI18n.t("security2PwStrong")];n.style.width=B[m]+"%",n.className=I[m],a.textContent=F[m]}async function D(e){e.preventDefault();let n=document.getElementById("sec2-pw-current").value,a=document.getElementById("sec2-pw-new").value,m=document.getElementById("sec2-pw-confirm").value;if(!n||!a||!m){window.showToast&&showToast(ServerI18n.t("security2ToastFillAllFields"),!1);return}if(a.length<8){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMinLength"),!1);return}if(a!==m){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMismatch"),!1);return}try{let B=await window.csrfFetch("/admin/change_password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:n,new_password:a,confirm_password:m})}),I=await B.json().catch(()=>({}));B.ok?(window.showToast&&showToast(ServerI18n.t("security2ToastPasswordChanged"),!0),document.getElementById("sec2-pw-form").reset(),M(""),I.reauthenticate&&window.AdminSessionExpired?.open()):window.showToast&&showToast(I.error||ServerI18n.t("security2ToastChangeFailed"),!1)}catch(B){console.error("Password change error:",B),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function T(){let e=++$,n=document.getElementById("sec2-wsa-status");N=!0,y(!0),n.textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0;try{let a=await fetch("/admin/ws-auth",{credentials:"same-origin"});if(!a.ok)throw new Error(a.status);let m=await a.json();if(e!==$)return!1;p={require_token:!!m.require_token,token:m.token||""},document.getElementById("sec2-wsa-toggle").checked=!!m.require_token,document.getElementById("sec2-wsa-token").value=m.token||"",n.textContent=m.require_token?ServerI18n.t("security2StatusEnabled"):ServerI18n.t("security2StatusDisabled"),n.className="admin-ui-chip admin-sec-status-chip "+(m.require_token?"is-active":""),document.getElementById("sec2-wsa-load-error").hidden=!0,E();let B=localStorage.getItem("ws-auth-last-rotation");return document.getElementById("sec2-wsa-lastrot").textContent=B?new Date(parseInt(B,10)).toLocaleString():"\u2014",!0}catch{return e!==$||(p=null,y(!0),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-load-error").hidden=!1,n.textContent=ServerI18n.t("security2LoadFailed"),n.className="admin-ui-chip is-danger admin-sec-status-chip"),!1}finally{e===$&&(N=!1,y(_||!p),_||E())}}function y(e){["toggle","token","save","rotate","copy","reveal"].forEach(n=>{document.getElementById("sec2-wsa-"+n).disabled=e}),document.querySelector('[data-sec-danger="reset-ws"]')?.toggleAttribute("disabled",e)}function g(){return _||N||!p?!1:(_=!0,++$,y(!0),document.getElementById("sec2-wsa-status").textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-saving-hint").hidden=!1,!0)}function R(){if(_=!1,document.getElementById("sec2-wsa-saving-hint").hidden=!0,y(N||!p),p&&!N){let e=document.getElementById("sec2-wsa-status");e.textContent=ServerI18n.t(p.require_token?"security2StatusEnabled":"security2StatusDisabled"),e.className="admin-ui-chip admin-sec-status-chip "+(p.require_token?"is-active":""),E()}}function E(){if(_||N||!p)return;document.getElementById("sec2-wsa-disabled-warning").hidden=p.require_token;let e=document.getElementById("sec2-wsa-toggle").checked!==p.require_token||document.getElementById("sec2-wsa-token").value.trim()!==p.token;document.getElementById("sec2-wsa-draft-hint").hidden=!e}function C(e){return String(e||"").split(/\n+/).map(n=>n.trim()).filter(Boolean)}function x(e){return String(e||"").split(",").map(n=>n.trim().toUpperCase()).filter(Boolean)}function P(e,n){let a=document.getElementById(e);a&&(a.textContent=n==null||n===""?"\u2014":String(n))}async function k(){try{let e=await fetch("/admin/security/settings",{credentials:"same-origin"}),n=await e.json().catch(()=>({}));if(!e.ok)throw new Error(n.error||e.status);let a=n.ip_allowlist||{},m=n.cors||{},B=n.tls||{},I=!!a.enabled,F=Array.isArray(a.entries)?a.entries:[],K=document.getElementById("sec2-ip-dot"),z=document.getElementById("sec2-ip-status-chip"),se=document.getElementById("sec2-ip-toggle"),G=document.getElementById("sec2-ip-entries");K&&(K.classList.toggle("is-lime",I),K.classList.toggle("is-amber",!I)),z&&(z.textContent=I?ServerI18n.t("security2IpRestricted"):ServerI18n.t("security2StatusDisabled"),z.className="admin-ui-chip admin-sec-status-chip "+(I?"is-active":"is-warn")),se&&(se.checked=I),G&&(G.value=F.join(`
`)),P("sec2-ip-current",a.current_ip||"\u2014"),P("sec2-ip-status-line",I?ServerI18n.t("security2IpStatusEnabled",{n:F.length}):ServerI18n.t("security2IpStatusDisabled"));let q=Array.isArray(m.origins)?m.origins:["*"],h=Array.isArray(m.methods)?m.methods:[],S=document.getElementById("sec2-cors-origins"),U=document.getElementById("sec2-cors-credentials"),H=document.getElementById("sec2-cors-methods"),W=document.getElementById("sec2-cors-cred-dot");S&&(S.value=q.join(`
`)),U&&(U.checked=!!m.supports_credentials),H&&(H.value=h.join(", ")),W&&(W.classList.toggle("is-lime",!m.supports_credentials),W.classList.toggle("is-amber",!!m.supports_credentials)),P("sec2-cors-origins-line",q.join(", ")),P("sec2-cors-credentials-line",m.supports_credentials?"true":"false"),P("sec2-cors-methods-line",h.join(", "));let Z=B.hsts_enabled?ServerI18n.t("security2HstsConfigured",{header:B.hsts_header||"Strict-Transport-Security"}):ServerI18n.t("security2NotConfigured");P("sec2-hsts-status",Z)}catch(e){console.error("Security settings load error:",e);let n=document.getElementById("sec2-ip-status-chip");n&&(n.textContent=ServerI18n.t("security2LoadFailed"),n.className="admin-ui-chip is-danger admin-sec-status-chip")}}async function b(e){let n={};if(e==="ip")n.ip_allowlist={enabled:!!document.getElementById("sec2-ip-toggle")?.checked,entries:C(document.getElementById("sec2-ip-entries")?.value||"")};else if(e==="cors"){let a=C(document.getElementById("sec2-cors-origins")?.value||"");n.cors={origins:a.length?a:["*"],supports_credentials:!!document.getElementById("sec2-cors-credentials")?.checked,methods:x(document.getElementById("sec2-cors-methods")?.value||"")}}try{let a=await window.csrfFetch("/admin/security/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),m=await a.json().catch(()=>({}));if(!a.ok){window.showToast&&showToast(m.error||ServerI18n.t("security2ToastSaveFailed"),!1);return}window.showToast&&showToast(ServerI18n.t("security2ToastSecuritySettingsSaved"),!0),await k()}catch(a){console.error("Security settings save error:",a),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function d(){if(_||N||!p)return;let e=document.getElementById("sec2-wsa-toggle").checked,n=document.getElementById("sec2-wsa-token").value.trim();if(e&&!n){window.showToast&&showToast(ServerI18n.t("security2ToastTokenRequiredWhenEnabled"),!1);return}if(g())try{let a=await window.csrfFetch("/admin/ws-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({require_token:e,token:n})}),m=await a.json().catch(()=>({}));a.ok?await T()&&window.showToast&&showToast(ServerI18n.t("security2ToastWsAuthSaved"),!0):window.showToast&&showToast(m.error||ServerI18n.t("security2ToastSaveFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{R()}}async function w(){if(!(_||N||!p||!await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("security2ResetWsTokenTitle"),subtitle:ServerI18n.t("cfmSubRotateWsToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("security2RotateConfirmBody"),confirmLabel:ServerI18n.t("security2GenerateNewTokenLabel")}))&&g())try{let n=await window.csrfFetch("/admin/ws-auth/rotate",{method:"POST"}),a=await n.json().catch(()=>({}));if(n.ok){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}await T()&&window.showToast&&showToast(ServerI18n.t("security2ToastNewTokenGenerated"),!0)}else window.showToast&&showToast(a.error||ServerI18n.t("security2ToastRegenerateFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{R()}}function v(){let e=document.getElementById("sec2-wsa-token").value;if(!e){window.showToast&&showToast(ServerI18n.t("security2ToastTokenEmpty"),!1);return}window.AdminUtils.copyText(e,ServerI18n.t("security2ToastCopied"))}function l(){let e=document.getElementById("sec2-wsa-token");e.type=e.type==="password"?"text":"password";let n=e.type==="text",a=document.getElementById("sec2-wsa-reveal");a.setAttribute("aria-pressed",String(n)),a.textContent=ServerI18n.t(n?"security2WsAuthHideLabel":"security2WsAuthRevealLabel"),a.setAttribute("aria-label",a.textContent)}async function i(e){if(e==="reset-ws"&&(_||N||!p))return;let n={"revoke-tokens":{confirm:ServerI18n.t("security2ConfirmRevokeApiTokens"),url:"/admin/security/revoke-api-tokens",ok:m=>ServerI18n.t("security2ToastApiTokensRevoked",{n:m.revoked||0})},"revoke-firetoken":{confirm:ServerI18n.t("security2ConfirmRevokeFireToken"),url:"/admin/integrations/fire-token/revoke",ok:()=>ServerI18n.t("security2ToastFireTokenRevoked")},"reset-ws":{confirm:ServerI18n.t("security2ConfirmResetWsToken"),url:"/admin/ws-auth/rotate",ok:()=>ServerI18n.t("security2ToastWsTokenReset")}}[e];if(!(!n||!await window.HudConfirm?.open({icon:"\u26A0",title:n.title||ServerI18n.t("security2ConfirmDefaultTitle"),subtitle:n.subtitle||ServerI18n.t("cfmSubSecurityAction"),severity:n.severity||"warn",defaultFocus:"cancel",body:n.confirm,confirmLabel:n.confirmLabel||ServerI18n.t("security2ConfirmDefaultLabel")}))&&!(e==="reset-ws"&&!g()))try{let m=await window.csrfFetch(n.url,{method:"POST"}),B=await m.json().catch(()=>({}));if(!m.ok){window.showToast&&showToast(B.error||ServerI18n.t("security2ToastActionFailed"),!1);return}if(e==="reset-ws"){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}if(!await T())return}window.showToast&&showToast(n.ok(B),!0)}catch(m){console.error("Security danger action error:",m),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{e==="reset-ws"&&R()}}function s(){let e=document.getElementById("sec2-session-self-line");if(e){let m=(navigator.userAgent||"").match(/(Chrome|Firefox|Safari|Edg|Opera)\/[\d.]+/),B=navigator.platform||navigator.userAgentData?.platform||"",I=m?m[0].split("/")[0]:"Browser";e.textContent=ServerI18n.t("security2SessionSelfLine",{browser:I,platform:B})}let n=document.getElementById("sec2-tls-dot"),a=document.getElementById("sec2-tls-status");if(n&&a){let m=location.protocol==="https:";n.classList.add(m?"is-lime":"is-crimson"),a.textContent=m?ServerI18n.t("security2TlsEnabledHttps"):ServerI18n.t("security2TlsDisabledHttp")}}function t(){let e=document.getElementById("sec2-pw-form");e&&e.addEventListener("submit",D);let n=document.getElementById("sec2-pw-new");n&&n.addEventListener("input",a=>M(a.target.value)),document.getElementById("sec2-wsa-save")?.addEventListener("click",d),document.getElementById("sec2-wsa-rotate")?.addEventListener("click",w),document.getElementById("sec2-wsa-copy")?.addEventListener("click",v),document.getElementById("sec2-wsa-reveal")?.addEventListener("click",l),document.getElementById("sec2-wsa-toggle")?.addEventListener("change",E),document.getElementById("sec2-wsa-token")?.addEventListener("input",E),document.getElementById("sec2-ip-save")?.addEventListener("click",()=>b("ip")),document.getElementById("sec2-cors-save")?.addEventListener("click",()=>b("cors")),document.querySelectorAll("[data-sec-disclose]").forEach(a=>{a.addEventListener("click",()=>{let m=document.querySelector(`[data-sec-disclosure="${a.dataset.secDisclose}"]`);m&&(m.hidden=!m.hidden,a.setAttribute("aria-expanded",m.hidden?"false":"true"),m.hidden||document.getElementById("sec2-pw-current")?.focus())})}),document.querySelectorAll("[data-sec-danger]").forEach(a=>{a.dataset.secBound!=="1"&&(a.dataset.secBound="1",a.addEventListener("click",()=>i(a.dataset.secDanger)))}),s(),T(),k()}function o(){let e=document.querySelector(".admin-dash-grid"),n=document.getElementById(c);if(!e||!n)return;let a=(e.dataset.activeLeaf||e.dataset.activeRoute)==="security";n.style.display=a?"":"none",!(!a||n.dataset.bound)&&(n.dataset.bound="1",t())}function u(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",L()),o())}function r(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",u),document.addEventListener("admin-route-applied",o),u())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r):r()})()});var dn=ge(()=>{(function(){"use strict";let c="admin-backup-v2-page";var f=window.AdminUtils.escapeHtml;function p(){let r=e=>ServerI18n.t(e);return`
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
      </div>`}async function _(){try{let r=await fetch("/get_settings",{credentials:"same-origin"});if(!r.ok)throw new Error(r.status);let e=await r.json(),n=["password","token","secret","hash"],a={};Object.keys(e||{}).forEach(K=>{n.some(z=>K.toLowerCase().includes(z))||(a[K]=e[K])});let m=new Blob([JSON.stringify({exported_at:new Date().toISOString(),version:1,settings:a},null,2)],{type:"application/json"}),B=URL.createObjectURL(m),I=new Date().toISOString().replace(/[:.]/g,"-"),F=document.createElement("a");F.href=B,F.download="danmu-settings-"+I+".json",document.body.appendChild(F),F.click(),F.remove(),setTimeout(()=>URL.revokeObjectURL(B),4e3),window.showToast&&showToast(ServerI18n.t("backupSettingsSnapshotDownloaded"),!0)}catch(r){console.error("Settings snapshot error:",r),window.showToast&&showToast(ServerI18n.t("backupSnapshotFailed"),!1)}}let N=null;function $(){N=null;let r=document.getElementById("bk2-settings-apply");r&&(r.disabled=!0,r.title=ServerI18n.t("backupApplyDisabledTitle"))}async function L(){let r=document.getElementById("bk2-settings-upload"),e=document.getElementById("bk2-settings-diff"),n=document.getElementById("bk2-settings-apply"),a=r&&r.files&&r.files[0];if(!a){$(),window.showToast&&showToast(ServerI18n.t("backupSelectJsonFirst"),!1);return}try{let m=await a.text(),B=JSON.parse(m),I=B.settings||B;if(!I||typeof I!="object"||Array.isArray(I))throw new Error(ServerI18n.t("backupSettingsMustBeObject"));let F=await fetch("/get_settings",{credentials:"same-origin"}),K=F.ok?await F.json():{},z=[];new Set([...Object.keys(K),...Object.keys(I)]).forEach(G=>{let q=JSON.stringify(K[G]),h=JSON.stringify(I[G]);q!==h&&(q===void 0?z.push("+ "+G+": "+h):h===void 0?z.push("- "+G+": "+q):z.push("~ "+G+": "+q+" \u2192 "+h))}),e.textContent=z.length?z.join(`
`):ServerI18n.t("backupNoDiff"),e.hidden=!1,N=I,n&&(n.disabled=!1,n.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast&&showToast(ServerI18n.t("backupDiffCount",{n:z.length}),!0)}catch(m){console.error("Dry-run error:",m),$(),e.textContent=ServerI18n.t("backupParseFailedDetail",{msg:m&&m.message?m.message:String(m)}),e.hidden=!1,window.showToast&&showToast(ServerI18n.t("backupParseFailed"),!1)}}async function A(){let r=document.getElementById("bk2-settings-diff"),e=document.getElementById("bk2-settings-apply");if(!N){window.showToast&&showToast(ServerI18n.t("backupDryRunFirst"),!1);return}if(await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplySettingsConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreSettings"),severity:"danger",body:ServerI18n.t("backupApplySettingsConfirmBody"),confirmLabel:ServerI18n.t("backupApplyBtn")}))try{let a=await window.csrfFetch("/admin/settings/restore",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings:N})}),m=await a.json().catch(()=>({}));if(!a.ok){r&&(r.hidden=!1,r.textContent=ServerI18n.t("backupApplyFailedDetail",{details:JSON.stringify(m.details||m,null,2)})),window.showToast&&showToast(ServerI18n.t("backupSettingsApplyFailed"),!1);return}r&&(r.hidden=!1,r.textContent=ServerI18n.t("backupApplyCompleteHeader")+`
Applied `+(m.applied||[]).length+" settings"),N=null,e&&(e.disabled=!0,e.title=ServerI18n.t("backupApplyDisabledTitle")),window.showToast&&showToast(ServerI18n.t("backupSettingsApplied"),!0)}catch(a){r&&(r.hidden=!1,r.textContent=ServerI18n.t("backupApplyErrorDetail",{msg:a&&a.message?a.message:String(a)})),window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}async function M(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("backupClearHistoryConfirmTitle"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("backupClearHistoryConfirmBody"),confirmLabel:ServerI18n.t("backupClearHistoryConfirmLabel")}))try{(await window.csrfFetch("/admin/history/clear",{method:"POST"})).ok?window.showToast&&showToast(ServerI18n.t("backupHistoryCleared"),!0):window.showToast&&showToast(ServerI18n.t("backupClearFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}function D(){let r=document.getElementById("bk2-factory-confirm"),e=document.getElementById("bk2-factory-reset");!r||!e||(r.addEventListener("input",()=>{let n=r.value.trim()==="reset";e.classList.toggle("is-ready",n),e.disabled=!n}),e.addEventListener("click",T))}async function T(){let r=document.getElementById("bk2-factory-confirm"),e=document.getElementById("bk2-factory-reset");if((r?.value||"").trim()!=="reset"){window.showToast&&showToast(ServerI18n.t("backupEnterResetToConfirm"),!1);return}if(await window.HudConfirm?.open({icon:"\u2298",title:"Factory reset",subtitle:ServerI18n.t("cfmSubFactoryReset"),severity:"danger",body:ServerI18n.t("backupFactoryResetConfirmBody"),confirmLabel:ServerI18n.t("backupFactoryResetConfirmLabel")}))try{e&&(e.disabled=!0);let a=await window.csrfFetch("/admin/backup/factory-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:"reset"})}),m=await a.json().catch(()=>({}));if(!a.ok||!m.ok){window.showToast&&showToast(ServerI18n.t("backupFactoryResetFailed"),!1),e&&(e.disabled=!1);return}r&&(r.value=""),e&&(e.classList.remove("is-ready"),e.disabled=!0),window.showToast&&showToast(ServerI18n.t("backupFactoryResetDone"),!0),E()}catch{e&&(e.disabled=!1),window.showToast&&showToast(ServerI18n.t("backupFactoryResetNetworkError"),!1)}}function y(){document.getElementById("bk2-settings-download")?.addEventListener("click",_),document.getElementById("bk2-settings-dryrun")?.addEventListener("click",L),document.getElementById("bk2-settings-apply")?.addEventListener("click",A),document.getElementById("bk2-clear-history")?.addEventListener("click",M),document.getElementById("bk2-pack-export")?.addEventListener("click",C),document.getElementById("bk2-pack-dryrun")?.addEventListener("click",v),document.getElementById("bk2-pack-apply")?.addEventListener("click",l),document.getElementById("bk2-assets-export")?.addEventListener("click",P),document.getElementById("bk2-assets-dryrun")?.addEventListener("click",i),document.getElementById("bk2-assets-apply")?.addEventListener("click",s),D(),E(),x()}let g=null,R=null;async function E(){let r=document.getElementById("bk2-pack-summary");if(r)try{let e=await fetch("/admin/backup/manifest",{credentials:"same-origin"});if(!e.ok){r.textContent=ServerI18n.t("backupPreviewUnavailable");return}let n=await e.json(),a=(n.total_bytes/(1024*1024)).toFixed(2);r.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:n.file_count||0,mb:a})}catch{r.textContent=ServerI18n.t("backupPreviewFailedNetwork")}}function C(){let r=document.getElementById("bk2-pack-include-credentials")?.checked;window.location.href="/admin/backup/export"+(r?"?include_credentials=1":""),window.showToast?.(ServerI18n.t("backupDownloadingFullSnapshot"),!0)}async function x(){let r=document.getElementById("bk2-assets-summary");if(r)try{let e=await fetch("/admin/backup/assets/manifest",{credentials:"same-origin"});if(!e.ok){r.textContent=ServerI18n.t("backupAssetPreviewUnavailable");return}let n=await e.json(),a=(n.total_bytes/(1024*1024)).toFixed(2);r.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:n.file_count||0,mb:a})}catch{r.textContent=ServerI18n.t("backupAssetPreviewFailedNetwork")}}function P(){window.location.href="/admin/backup/assets/export",window.showToast?.(ServerI18n.t("backupDownloadingAssetPack"),!0)}let k={unsafe_path:"backupSkipUnsafePath",not_backup_file:"backupSkipNotBackupFile",admin_password:"backupSkipAdminPassword",read_failed:"backupSkipReadFailed",plugin_upload_disabled:"backupSkipPluginUploadDisabled",webhook_no_credentials:"backupSkipWebhookNoCredentials",webhook_invalid:"backupSkipWebhookInvalid",credential_invalid:"backupSkipCredentialInvalid",webhook_store_mismatch:"backupSkipWebhookStoreMismatch"},b={webhook_updated:"backupMergeWebhookUpdated",webhook_kept:"backupMergeWebhookKept",unreadable_file_kept:"backupMergeUnreadableKept",fire_token_legacy_ignored:"backupMergeFireTokenLegacy",ws_auth_turned_off:"backupMergeWsAuthOff"};function d(r){return!r||!r.length?[]:[""].concat(ServerI18n.t("backupMergedHeader")).concat(r.map(e=>{let n=e&&b[e.code];return"  "+e.path+" \u2014 "+(n?ServerI18n.t(n):e.reason)}))}function w(r){return(r||[]).map(e=>{let n=e&&k[e.code];return"  "+e.path+" \u2014 "+(n?ServerI18n.t(n):e.reason)})}async function v(){let e=document.getElementById("bk2-pack-upload")?.files?.[0];if(!e){window.showToast?.(ServerI18n.t("backupSelectTarGzFirst"),!1);return}if(e.size>16*1024*1024){window.showToast?.(ServerI18n.t("backupFileOver16MB"),!1);return}let n=new FormData;n.append("file",e);let a=document.getElementById("bk2-pack-diff"),m=document.getElementById("bk2-pack-apply");try{let B=await window.csrfFetch("/admin/backup/import?dry_run=true",{method:"POST",body:n}),I=await B.json().catch(()=>({}));if(!B.ok||!I.ok){a&&(a.hidden=!1,a.textContent=ServerI18n.t("backupValidateFailedDetail",{details:JSON.stringify(I.errors||I,null,2)})),window.showToast?.(ServerI18n.t("backupDryRunFailed"),!1),m&&(m.disabled=!0),g=null;return}if(a){a.hidden=!1;let F=[],K=I.manifest||{};F.push("manifest version: "+(K.version||"?")),F.push("generated_at: "+(K.generated_at?new Date(K.generated_at*1e3).toISOString():"\u2014")),I.credentials==="omitted"&&F.push(ServerI18n.t("backupCredentialsKept")),F.push(""),I.session_rules>0&&F.push(ServerI18n.t("backupSessionRulesNote",{n:I.session_rules})),F.push("Will write "+(I.members?.length||0)+" files:"),(I.members||[]).forEach(z=>{F.push("  "+z.label+"/"+z.path.split("/").slice(1).join("/")+" ("+(z.size||0)+" B)")}),I.skipped?.length&&(F.push(""),F.push("Skipped "+I.skipped.length+" entries:"),F.push(...w(I.skipped))),F.push(...d(I.merged)),a.textContent=F.join(`
`)}g=e,m&&(m.disabled=!1,m.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupDryRunPassedCount",{n:I.members?.length||0}),!0)}catch(B){window.showToast?.(ServerI18n.t("backupDryRunErrorDetail",{msg:B.message||""}),!1)}}async function l(){if(!g){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyFullPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestorePack"),severity:"danger",body:ServerI18n.t("backupApplyFullPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyPackConfirmLabel")}))return;let e=new FormData;e.append("file",g);try{let a=await(await window.csrfFetch("/admin/backup/import",{method:"POST",body:e})).json().catch(()=>({})),m=document.getElementById("bk2-pack-diff");if(m){m.hidden=!1;let B=[];a.ok?(B.push("\u2713 "+ServerI18n.t("backupApplyCompleteHeader")),B.push(""),B.push("Applied "+(a.applied||0)+" files"),a.restart_required&&B.push("\u26A0 "+ServerI18n.t("backupRestartRequired")),a.session_rules>0&&B.push(ServerI18n.t("backupSessionRulesNote",{n:a.session_rules})),a.skipped?.length&&(B.push("Skipped "+a.skipped.length+" entries:"),B.push(...w(a.skipped))),B.push(...d(a.merged))):(B.push("\u2717 "+ServerI18n.t("backupApplyFailedHeader")),a.restart_required&&B.push(ServerI18n.t("backupRestartRequired")),B.push(JSON.stringify(a.errors||a,null,2))),m.textContent=B.join(`
`)}if(a.ok){let B=a.restart_required?"backupPackAppliedRestartHint":"backupPackApplied";window.showToast?.(ServerI18n.t(B,{n:a.applied}),!0),g=null;let I=document.getElementById("bk2-pack-apply");I&&(I.disabled=!0)}else window.showToast?.(ServerI18n.t("backupApplyFailedHeader"),!1)}catch(n){window.showToast?.(ServerI18n.t("backupApplyErrorToast",{msg:n.message||""}),!1)}}async function i(){let e=document.getElementById("bk2-assets-upload")?.files?.[0];if(!e){window.showToast?.(ServerI18n.t("backupSelectAssetTarGzFirst"),!1);return}if(e.size>64*1024*1024){window.showToast?.(ServerI18n.t("backupAssetPackOver64MB"),!1);return}let n=new FormData;n.append("file",e);let a=document.getElementById("bk2-assets-diff"),m=document.getElementById("bk2-assets-apply");try{let B=await window.csrfFetch("/admin/backup/assets/import?dry_run=true",{method:"POST",body:n}),I=await B.json().catch(()=>({}));if(!B.ok||!I.ok){a&&(a.hidden=!1,a.textContent=ServerI18n.t("backupAssetValidateFailedDetail",{details:JSON.stringify(I.errors||I,null,2)})),window.showToast?.(ServerI18n.t("backupAssetDryRunFailed"),!1),m&&(m.disabled=!0),R=null;return}if(a){a.hidden=!1;let F=[],K=I.manifest||{};F.push("manifest version: "+(K.version||"?")),F.push("generated_at: "+(K.generated_at?new Date(K.generated_at*1e3).toISOString():"\u2014")),F.push(""),F.push("Will write "+(I.members?.length||0)+" asset files:"),(I.members||[]).forEach(z=>{F.push("  "+z.path+" ("+(z.size||0)+" B)")}),I.skipped?.length&&(F.push(""),F.push("Skipped "+I.skipped.length+" entries:"),I.skipped.forEach(z=>F.push("  "+z.path+" \u2014 "+z.reason))),a.textContent=F.join(`
`)}R=e,m&&(m.disabled=!1,m.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupAssetDryRunPassedCount",{n:I.members?.length||0}),!0)}catch(B){window.showToast?.(ServerI18n.t("backupAssetDryRunErrorDetail",{msg:B.message||""}),!1)}}async function s(){if(!R){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyAssetPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreAssets"),severity:"danger",body:ServerI18n.t("backupApplyAssetPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyAssetPackConfirmTitle")}))return;let e=new FormData;e.append("file",R);try{let a=await(await window.csrfFetch("/admin/backup/assets/import",{method:"POST",body:e})).json().catch(()=>({})),m=document.getElementById("bk2-assets-diff");if(m){m.hidden=!1;let B=[];a.ok?(B.push("\u2713 "+ServerI18n.t("backupAssetApplyCompleteHeader")),B.push(""),B.push("Applied "+(a.applied||0)+" files"),a.skipped?.length&&B.push("Skipped "+a.skipped.length+" (see above)")):(B.push("\u2717 "+ServerI18n.t("backupAssetApplyFailedHeader")),B.push(JSON.stringify(a.errors||a,null,2))),m.textContent=B.join(`
`)}if(a.ok){window.showToast?.(ServerI18n.t("backupAssetPackApplied",{n:a.applied}),!0),R=null;let B=document.getElementById("bk2-assets-apply");B&&(B.disabled=!0),x()}else window.showToast?.(ServerI18n.t("backupAssetApplyFailedHeader"),!1)}catch(n){window.showToast?.(ServerI18n.t("backupAssetApplyErrorToast",{msg:n.message||""}),!1)}}function t(){let r=document.querySelector(".admin-dash-grid"),e=document.getElementById(c);if(!r||!e)return;let n=(r.dataset.activeLeaf||r.dataset.activeRoute)==="backup";e.style.display=n?"":"none",!(!n||e.dataset.bound)&&(e.dataset.bound="1",y())}function o(){let r=document.getElementById("settings-grid");!r||document.getElementById(c)||(r.insertAdjacentHTML("beforeend",p()),t())}function u(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",o),document.addEventListener("admin-route-applied",t),o())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",u):u()})()});var cn=ge(()=>{(function(){let c=p=>ServerI18n.t(p);function f(p,_,{act:N,order:$="votes",spotlight:L,liked:A=new Set,find:M="",unanswered:D=!1}){let T=L!==void 0,y=JSON.stringify([_,$,L,[...A],M,D,document.documentElement.lang]);if(p._snapshot===y)return;let g=p.contains(document.activeElement)&&document.activeElement.dataset.control;p._snapshot=y,p.replaceChildren();let R=_.filter(C=>T&&C.id===L||(!D||C.state!=="answered")&&(!M||C.text.toLowerCase().includes(M)));R.length||(p.textContent=_.length?ServerI18n.t("liveFeedNoMatches"):c("stageEmpty")),R.sort((C,x)=>T&&(x.id===L)-(C.id===L)||x.pinned-C.pinned||(C.state==="answered")-(x.state==="answered")||($==="votes"?x.votes-C.votes:0)||x.created-C.created);for(let C of R){let d=function(w,v,l=!1){let i=document.createElement("button");i.type="button",i.dataset.control=C.id+v,i.textContent=w,i.disabled=l,i.onclick=()=>N(C.id,v,_),b.appendChild(i)};var E=d;let x=document.createElement("article"),P=document.createElement("strong");P.textContent=C.text;let k=document.createElement("small");T&&C.id===L&&(x.className="is-projected"),k.textContent=[T&&C.id===L&&c("stageOnAir"),C.pinned&&c("stagePinned"),C.source==="slido"&&"Slido",C.state!=="open"&&c("stage"+C.state),C.copies>1&&"\xD7 "+C.copies].filter(Boolean).join(" \xB7 "),x.append(P,k);let b=document.createElement("div");b.className="stage-line",T?(b.append(c("stageLikes")+" "+C.votes),d(c(C.pinned?"stageUnpin":"stagePin"),"pin"),d(c(L===C.id?"stageHide":"stageProject"),"project"),C.state!=="answered"&&d(c("stageanswered"),"answered"),C.state!=="later"&&d(c("stagelater"),"later"),C.state!=="open"&&d(c("stageReopen"),"open"),_.length>1&&d(c("stageMerge"),"merge")):d(c(A.has(C.id)?"stageLiked":"stageLike")+" \xB7 "+C.votes,"vote",A.has(C.id)||C.state==="answered"),x.append(b),p.append(x)}g&&Array.from(p.querySelectorAll("button")).find(C=>C.dataset.control===g)?.focus({preventScroll:!0})}window.StageBoard={render:f}})()});var un=ge(()=>{(function(){let c=$=>ServerI18n.t($),f=($,L,A=!1)=>`<button type="button" data-stage="${$}" class="admin-ui-action${A?" is-danger":""}">${c("stage"+L)}</button>`,p=($,L)=>`<details><summary><span>${c("stage"+$)}</span><small data-summary="${$}"></small></summary>${L}</details>`;function _(){return`<div class="stage-tools" id="stage-tools">
      <div class="stage-line admin-bc-v4__secondary">
        <button type="button" class="admin-ui-action" data-bc-clear data-i18n="broadcastClearScreenBtn">${ServerI18n.t("broadcastClearScreenBtn")}</button>
        ${f("discard","Discard")}${f("stop","Stop",!0)}
      </div>
      ${p("Rehearsal",`<p data-practice-note>${c("stagePracticeNote")}</p>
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
      ${p("Announce",`<p data-notice-note hidden></p><textarea data-notice maxlength="500" rows="2" aria-label="${c("stageAnnounce")}"></textarea>
        <div class="stage-line">
          <select data-kind aria-label="${c("stageMode")}"><option value="scroll">${c("stageFollow")}</option>
            <option value="local">${c("stageLocal")}</option><option value="top_fixed">${c("stageFixed")}</option></select>
          <span data-length>0 / 500</span>${f("notice","SendNow")}
        </div>`)}
      ${p("Board",`<label><input type="checkbox" data-stage="questions"> ${c("stageCollect")}</label>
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
      ${p("Density",`<label><input type="checkbox" data-auto> ${c("stageAdaptive")}</label>
        <p>${c("stageDensityNote")}</p>
        <div class="stage-line"><label>${c("stageExpiry")} <input data-age type="number" min="5" max="60" value="60"></label>
        ${f("density","Apply")}</div>`)}
    </div>`}function N($,L){let A=b=>$.querySelector(b),M=A("[data-notice]"),D=A('[data-stage="notice"]'),T=$.closest(".admin-broadcast-page").querySelector("[data-pressure]"),y,g=!1;function R(){A("[data-length]").textContent=M.value.length+" / 500",D.disabled=g||!y||y.stopped||y.stage.rehearsing||!M.value.trim()}M.addEventListener("input",R),R();async function E(b,d="control"){try{let w=await window.csrfFetch("/admin/broadcast/"+d,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});if(w.status===409)return window.showToast?.(c("stageChanged"),!1),L();if(!w.ok)throw new Error;d==="send"?(M.value.trim()===b.text&&(M.value=""),window.showToast?.(c("stageSent"),!0)):b.action==="density"&&window.showToast?.(c("stageDone"),!0)}catch{window.showToast?.(c("stageFailed"),!1)}await L()}async function C(b,d,w){let v=y?.control_version??null,l;if(d==="merge"){let i=document.createElement("select");if(i.className="admin-ui-select",i.setAttribute("aria-label",c("stageMergeInto")),w.filter(s=>s.id!==b).forEach(s=>i.add(new Option(s.text,s.id))),!await window.HudConfirm.open({title:c("stageMergeInto"),body:i,confirmLabel:c("stageMerge"),defaultFocus:"cancel"}))return;l=i.value}return E({action:"question",id:b,operation:d,target:l,expected_version:v})}$.addEventListener("click",async b=>{let d=b.target.closest("[data-stage]");if(!d||!y)return;let w=d.dataset.stage,v=y?.control_version??null;if((w==="stop"||w==="discard")&&!await window.HudConfirm.open({titleText:d.textContent,severity:"danger",bodyText:c(w==="stop"?"stageStopNote":"stageDiscardNote"),confirmLabel:d.textContent}))return;let l={action:w,expected_version:v};if(w==="notice"){let i=M.value.trim();if(!i||g)return;let s=A("[data-kind]").value;g=!0,R();try{await E({text:i,expected_version:v,layout:s==="local"?"scroll":s,localOnly:s==="local"},"send")}finally{g=!1,R()}return}w==="sample"&&Object.assign(l,{count:Number(A("[data-count]").value),size:Number(A("[data-size]").value),text:A("[data-sample-text]").value||c("stageSample"),color:A("[data-color]").value,effect:A("[data-effect]").checked}),w==="questions"&&(l.enabled=d.checked),w==="density"&&Object.assign(l,{enabled:A("[data-auto]").checked,seconds:Number(A("[data-age]").value)}),d.disabled=!0;try{await E(l)}finally{d.disabled=!1,y&&k(y)}});function x(){if(!y)return;let b=y.stage;window.StageBoard.render(A(".stage-list"),b.questions,{act:C,order:A("[data-sort]").value,spotlight:b.spotlight,find:A("[data-find]").value.trim().toLowerCase(),unanswered:A("[data-unanswered]").checked})}A("[data-sort]").onchange=x,A("[data-find]").oninput=x,A("[data-unanswered]").onchange=x;let P;function k(b){if(!b?.stage)return;y=b;let d=b.stage,w=d.pending,v=b.queue_size+w.count;T.textContent=[b.stopped?c("stageStopped"):d.rehearsing?c("stageRehearsal"):"",d.confirmed!=null?c("stageConfirmed")+" "+d.confirmed+" / "+b.overlay_count:"",c("stageWaiting")+" "+v,w.count>(w.expiring||0)?c("stageEstimate")+" "+w.seconds+" s":"",w.expiring?c("stageExpiring")+" "+w.expiring:"",c("stageActive")+" "+w.active+" / "+(w.cap||"\u221E")].filter(Boolean).join(" \xB7 ");let l=T.closest(".admin-broadcast-page")?.querySelector("[data-bc-lost]");l&&(l.hidden=!w.lost,w.lost&&(l.querySelector("[data-bc-lost-text]").textContent=ServerI18n.t("stageLost",{n:w.lost}))),A('[data-stage="discard"]').disabled=!v,A('[data-stage="stop"]').disabled=!!b.stopped,A('[data-stage="rehearse"]').hidden=d.rehearsing,A('[data-stage="rehearse"]').disabled=!!b.stopped||!b.overlay_count||b.session?.status==="live",A('[data-stage="finish"]').hidden=!d.rehearsing,A("[data-samples]").hidden=!d.rehearsing,R();let i=b.stopped?c("stageStopped"):b.session?.status==="live"?c("stageLiveNote"):b.overlay_count?"":ServerI18n.t("uiDisplayNoClients");A("[data-practice-note]").textContent=!d.rehearsing&&i||c("stagePracticeNote");let s=b.stopped?c("stageStopped"):d.rehearsing?c("stageRehearsal"):b.mode==="standby"?c("stageStandbyNotice"):"";A("[data-notice-note]").hidden=!s,A("[data-notice-note]").textContent=s,A('[data-summary="Board"]').textContent=d.questions_enabled?(d.spotlight?c("stageOnAir")+" \xB7 ":"")+d.questions.length:ServerI18n.t("notifStateDisabled"),A('[data-summary="Density"]').textContent=d.adaptive?d.max_age+" s":ServerI18n.t("notifStateDisabled"),A('[data-stage="questions"]').checked=d.questions_enabled,A("[data-questions]").hidden=!d.questions_enabled;let t=A("[data-board-full]");if(t){let o=Number(d.questions_dropped)||0,u=(d.questions||[]).length>=(d.questions_max||200);t.hidden=!(d.questions_enabled&&o>0&&u),t.hidden||(t.textContent=ServerI18n.t("stageBoardFull",{max:d.questions_max||200,n:o}))}P!==String(d.adaptive)+d.max_age&&(A("[data-auto]").checked=d.adaptive,A("[data-age]").value=d.max_age,P=String(d.adaptive)+d.max_age),x()}return k}window.AdminStage={template:_,bind:N}})()});var mn=ge(()=>{(function(){"use strict";let c="admin-broadcast-v2-page",f="/admin/broadcast/status",p="/admin/broadcast/toggle",_={mode:null},N=0,$=null,L,A,M;async function D(){let e=++N;try{let n=await fetch(f,{credentials:"same-origin"});if(!n.ok)return!1;let a=await n.json();return e!==N||!["live","standby"].includes(a.mode)?!1:($=a.session||null,_=a,L?.(a),Number.isInteger(a.overlay_count)&&a.overlay_count>=0?M=a.overlay_count:T(e),y(),s(),!0)}catch{return!1}}async function T(e){let n=null;try{let a=await fetch("/overlay_status",{credentials:"same-origin"});if(a.ok){let m=(await a.json()).overlay_count;Number.isInteger(m)&&m>=0&&(n=m)}}catch{}e===N&&(M=n,y(),s())}function y(){document.dispatchEvent(new CustomEvent("admin-overlay-state",{detail:{session:$,live:_.mode==null?null:_.mode==="live",count:M,lost:_.stage?.pending?.lost??null}}))}async function g(e,n){try{let a=await window.csrfFetch(p,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:e,...n})});if(!a.ok){if(a.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),!1;let m=await a.json().catch(()=>({}));throw new Error(m&&m.error?m.error:`HTTP ${a.status}`)}return _={..._,...await a.json(),stopped:!1},L?.(_),N+=1,y(),!0}catch(a){return console.warn("[admin-broadcast] toggle failed:",a),window.showToast&&window.showToast(ServerI18n.t("broadcastToastToggleFailed",{msg:a&&a.message||""}),!1),!1}}function R(e,n){let a=e==null?"uiDisplayUnknown":e?n>0?"uiDisplayOn":"uiDisplayEnabled":"uiDisplayOff",m=n==null?ServerI18n.t("uiDisplayCountUnknown"):n===0?ServerI18n.t("uiDisplayNoClients"):ServerI18n.t("setupWizardReadyDisplayOk",{n});return ServerI18n.t(a)+" \xB7 "+m}function E(e){return e?"broadcastBigPause":"broadcastBigResume"}async function C(e){let n=e?"standby":"live";if(!await D()||_.mode!==n||_.stage?.rehearsing)return window.showToast?.(ServerI18n.t("stageFailed"),!1),!1;let a={expected:n,expected_version:_.control_version},m=!!_.stopped,B=_.queue_size+(_.stage?.pending?.count||0);if(e&&(B||_.stopped)){let F=document.createElement("select");if(F.className="admin-ui-select",F.setAttribute("aria-label",ServerI18n.t("stageWaiting")),F.add(new Option(ServerI18n.t("stageKeep")+" \xB7 "+B,"play")),F.add(new Option(ServerI18n.t("stageDiscard"),"discard")),!await window.HudConfirm?.open({titleText:ServerI18n.t("stageResume"),body:B?F:ServerI18n.t("stageStopped"),confirmLabel:ServerI18n.t("stageResume")}))return!1;a.discard=F.value==="discard",a.resume=m}let I=await g(e?"live":"standby",a);return I||await D(),I&&window.showToast&&window.showToast(ServerI18n.t(e?"broadcastToastResumed":"broadcastToastPaused"),!0),s(),I}async function x(){return await D()?C(_.mode!=="live"):(window.showToast?.(ServerI18n.t("uiDisplayUnknown"),!1),!1)}async function P(){if(!_.control_version&&!await D()){window.showToast?.(ServerI18n.t("stageFailed"),!1);return}let e=_.control_version??null;if(await window.HudConfirm?.open({icon:"\u232B",title:ServerI18n.t("broadcastClearModalTitle"),subtitle:ServerI18n.t("cfmSubClearScreen"),severity:"danger",body:ServerI18n.t("broadcastClearModalBody"),confirmLabel:ServerI18n.t("broadcastClearScreenBtn")}))try{let a=await window.csrfFetch("/admin/overlay/clear",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_version:e})});if(a.status===409){window.showToast?.(ServerI18n.t("stageChanged"),!1),await D();return}a.ok?window.showToast&&showToast(ServerI18n.t("broadcastToastCleared"),!0):window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailedHttp",{status:a.status}),!1)}catch{window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailed"),!1)}}window.AdminOverlayControl={setDisplay:C,toggleDisplay:x,clearScreen:P,statusText:R,toggleKey:E};function k(){let e=n=>ServerI18n.t(n);return`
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
      </div>`}let b=0,d=!1,w=0,v=3e4;function l(){A&&window.EventSource&&A.readyState===window.EventSource.OPEN&&Date.now()-w<v||i()}async function i(){if(!d){d=!0,w=Date.now();try{!await D()&&_.mode==null&&(M=null,s())}finally{d=!1}}}function s(){let e=document.getElementById(c);if(!e)return;let n=_.mode==null?null:_.mode==="live",a=n&&M>0?"live":n===!1?"standby":"unavailable",m=(G,q)=>{G&&G.textContent!==q&&(G.textContent=q)};e.dataset.bcState=a;let B=e.querySelector("[data-bc-statedot]");B&&(B.dataset.state=a);let I=e.querySelector("[data-bc-statelabel]");I&&(m(I,R(n,M)),I.dataset.state=a);let F=e.querySelector("[data-bc-big]");F&&(F.disabled=n==null||!!_.stage?.rehearsing,F.dataset.i18n=F.disabled?M===void 0?"loading":"uiDisplayRetrying":E(n),_.stage?.rehearsing&&(F.dataset.i18n="stageRehearsal"),_.stopped&&(F.dataset.i18n="stageResume"),m(F,ServerI18n.t(F.dataset.i18n)));let K=$||{},z=!!(K.id||K.name),se=e.querySelector("[data-bc-session-ctx]");se&&(se.hidden=!z),z&&m(e.querySelector("[data-bc-session-id]"),String(K.name||K.id))}function t(){let e=document.getElementById(c);e&&(L=window.AdminStage?.bind(e.querySelector("#stage-tools"),D),e.querySelector("[data-bc-big]")?.addEventListener("click",()=>C(_.mode!=="live")),e.querySelector("[data-bc-clear]")?.addEventListener("click",P))}function o(){let e=document.getElementById(c),n=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf,a=n==="overlay"||n==="broadcast";if(!document.hidden&&e&&(a||n==="live")?!A&&window.EventSource&&(A=new EventSource("/admin/broadcast/events"),A.onmessage=i):A&&(A.close(),A=null),e&&(e.style.display=a?"":"none"),!a&&n!=="live"||!e||document.hidden){clearInterval(b),b=0;return}s(),!b&&(i(),b=setInterval(l,5e3))}function u(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("afterbegin",k()),t(),o())}function r(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",u),document.addEventListener("admin-route-applied",o),document.addEventListener("visibilitychange",o),u())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r):r()})()});var pn=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function f(O,V){return window.ServerI18n?window.ServerI18n.t(O,V):O}let p=["keyword","regex","rate_limit","fingerprint"],_={keyword:"ulWord",regex:"ulRegex",rate_limit:"ulRate",fingerprint:"blkMatchFingerprint"},N=["block","replace","allow","review"],$={block:"fltActBlock",replace:"fltActReplace",allow:"fltActAllow",review:"fltActReview"},L={keyword:["block","allow","review"],regex:["block","replace","allow","review"],rate_limit:["block"],fingerprint:["block"]},A={keyword:"modAddWordPlaceholder",regex:"blkPhRegex",rate_limit:"blkPhRate",fingerprint:"blkPhFingerprint"},M=[{value:"permanent",key:"msgDrawerPermanent"},{value:"session",key:"blkLifeSession"},{value:"3600",key:"msgDrawerDurationHour1"},{value:"86400",key:"msgDrawerDurationHour24"},{value:"604800",key:"msgDrawerDurationDay7"}];function D(O){switch(O.type){case"word":return{match:"keyword",action:"block"};case"keyword":return{match:"keyword",action:O.action};case"replace":return{match:"regex",action:"replace"};case"regex":return{match:"regex",action:O.action};case"rate_limit":return{match:"rate_limit",action:"block"};case"fingerprint":return{match:"fingerprint",action:"block"};default:return{match:"keyword",action:O.action||"block"}}}function T(O,V){return O==="keyword"?V==="block"?"word":"keyword":O==="regex"?V==="replace"?"replace":"regex":O}function y(O){return O==="permanent"||O==="session"?{lifetime:O}:O==="keep"?{lifetime:"timed"}:{lifetime:"timed",duration_sec:parseInt(O,10)}}function g(O){let V=new Date(O*1e3),Q=Se=>String(Se).padStart(2,"0"),ne=`${Q(V.getHours())}:${Q(V.getMinutes())}`,ce=new Date;return V.toDateString()===ce.toDateString()?ne:`${V.getMonth()+1}/${V.getDate()} ${ne}`}function R(O){return O.lifetime==="session"?f("blkLifeSession"):O.lifetime==="timed"&&O.expires_at?f("blkLifeUntil",{time:g(O.expires_at)}):f("msgDrawerPermanent")}function E(O){return O.type==="rate_limit"?f("blkRateSummary",{n:O.max_count||5,s:O.window_sec||60}):O.type==="replace"?`${O.pattern}  \u2192  ${O.replacement||""}`:O.pattern}let C=[{id:"url",key:"fltPresetUrl",pattern:"https?://[^\\s]+",action:"block"},{id:"allcaps",key:"fltPresetAllcaps",pattern:"^(?-i:(?!.*[a-z])(?=.*[A-Z][A-Z][A-Z])(?:.*?[A-Z]){8})",action:"review"},{id:"repeat",key:"fltPresetRepeat",pattern:"(.)\\1{6,}",action:"review"},{id:"emojionly",key:"blkPresetEmojiOnly",pattern:"^(?!\\s*$)(?:[\\U0001F000-\\U0001FAFF]\\uFE0F?|[\\u231A\\u231B\\u23E9-\\u23EC\\u23F0\\u23F3\\u25FD\\u25FE\\u2614\\u2615\\u2648-\\u2653\\u267F\\u2693\\u26A1\\u26AA\\u26AB\\u26BD\\u26BE\\u26C4\\u26C5\\u26CE\\u26D4\\u26EA\\u26F2\\u26F3\\u26F5\\u26FA\\u26FD\\u2705\\u270A\\u270B\\u2728\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2795-\\u2797\\u27B0\\u27BF\\u2B1B\\u2B1C\\u2B50\\u2B55]|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u21AA\\u2300-\\u23FF\\u25AA-\\u25FE\\u2600-\\u27BF\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299]\\uFE0F|[0-9#*]\\uFE0F?\\u20E3|\\u200D|\\s)+$",action:"block"}];function x(O,V){return V.find(Q=>Q.type==="regex"&&Q.pattern===O.pattern&&Q.action===O.action)}let P=[],k="all",b=null,d=!1,w=new Set,v=0,l=0,i=!0;function s(O,V,Q){return O.map(ne=>`<option value="${c(ne)}"${ne===Q?" selected":""}>${c(V(ne))}</option>`).join("")}function t(){return`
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
              ${s(p,O=>f(_[O]),"keyword")}
            </select>
            <select id="blockRuleAction" class="admin-ui-select" aria-label="${c(f("blkActionLabel"))}">
              ${s(N,O=>f($[O]),"block")}
            </select>
            <select id="blockRuleLifetime" class="admin-ui-select" aria-label="${c(f("blkLifetimeLabel"))}">
              ${M.map(O=>`<option value="${O.value}">${c(f(O.key))}</option>`).join("")}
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
          ${C.map(O=>`
            <button type="button" class="admin-flt-v4__qchip" data-flt-quick-id="${O.id}" aria-pressed="false">
              <span class="admin-flt-v4__qchip-toggle"><span class="admin-flt-v4__qchip-knob"></span></span>
              <span class="admin-flt-v4__qchip-label">${c(f(O.key))}</span>
            </button>`).join("")}
        </div>

        <div class="admin-block-listhead">
          <span class="admin-ui-seg" id="blockRuleScope" role="tablist">
            ${["all"].concat(p).map(O=>`
              <button type="button" class="seg-item${O==="all"?" is-active":""}" data-scope="${O}">
                ${c(f(O==="all"?"fltChipAll":_[O]))}
                <span class="admin-block-scope-count" data-scope-count="${O}">0</span>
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
              <span>${c(f("uiColPriority"))} \xB7 ${c(f("fltPriorityTail"))}</span>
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
      </div>`}function o(O){let V=D(O),Q=c(O.id);return`
      <div class="hud-rule-row admin-block-row${O.enabled?"":" is-off"}" data-rule-id="${Q}" data-rule-type="${c(O.type)}"
        style="${O.enabled?"":"opacity:0.45"}">
        <span class="admin-block-row__pattern">${c(E(O))}</span>
        <span class="admin-block-row__meta">
          <span>${c(f(_[V.match]))}</span>
          <span class="admin-block-row__action" data-action="${c(V.action)}">${c(f($[V.action]||"fltActBlock"))}</span>
          <span>${c(R(O))}</span>
          ${O.timeouts?`<span class="admin-block-row__warn" title="${c(f("blkTimedOutHint"))}">${c(f("blkTimedOut",{n:O.timeouts}))}</span>`:""}
        </span>
        <label class="admin-block-row__toggle" title="${c(O.enabled?f("enabled"):f("disabled"))}">
          <input type="checkbox" class="sr-only filter-toggle-cb" data-rule-id="${Q}" ${O.enabled?"checked":""} />
          <span class="admin-filter-toggle-dot ${O.enabled?"is-on":"is-off"}"></span>
        </label>
        <button class="admin-ui-chip block-rule-edit" type="button" data-rule-id="${Q}">${c(f("blkEdit"))}</button>
        <button class="filter-delete-btn" type="button" data-rule-id="${Q}" title="${c(f("deleteRule"))}" aria-label="${c(f("deleteRule"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function u(){let O=document.getElementById("blockRuleList");if(!O)return;let V={all:P.length,keyword:0,regex:0,rate_limit:0,fingerprint:0};P.forEach(Se=>{V[D(Se).match]+=1}),Object.keys(V).forEach(Se=>{let Ce=document.querySelector(`[data-scope-count="${Se}"]`);Ce&&(Ce.textContent=String(V[Se]))}),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("moderation","blacklist",P.length||"");let Q=P.filter(Se=>Se.lifetime==="session").length,ne=document.getElementById("blockRuleClearSession");ne&&(ne.hidden=Q===0);let ce=k==="all"?P:P.filter(Se=>D(Se).match===k);O.innerHTML=ce.map(o).join(""),r(ce.length===0),e()}function r(O){let V=document.querySelector("[data-block-list-group]"),Q=document.querySelector("[data-block-empty]");if(!(!V||!Q)&&(V.hidden=O,Q.hidden=!O,Q.innerHTML="",!!O))if(window.AdminEmpty){let ne=window.AdminEmpty.renderCustom({icon:"\u2298",title:f("blkEmpty"),accent:"var(--color-ink-error)"});ne.dataset.emptyKind="filters",Q.appendChild(ne)}else Q.innerHTML=`<div class="admin-block-empty" data-empty-kind="filters">${c(f("blkEmpty"))}</div>`}function e(){C.forEach(O=>{let V=document.querySelector(`[data-flt-quick-id="${O.id}"]`);if(!V)return;let Q=x(O,P),ne=!!Q&&Q.enabled!==!1;V.classList.toggle("is-active",ne),V.setAttribute("aria-pressed",ne?"true":"false")})}let n=0,a=new Map;async function m(){let O=++n;try{let V=await window.csrfFetch("/admin/filters/list");if(!V.ok)throw new Error("HTTP "+V.status);let Q=await V.json();if(O!==n)return;P=Array.isArray(Q.rules)?Q.rules:[],a.forEach((ne,ce)=>{O>=ne&&a.delete(ce)}),i=Q.session_live!==!1}catch(V){if(O!==n)return;console.error("Failed to fetch block rules:",V),window.showToast(f("fetchFiltersFailed"),!1)}u(),B()}function B(){let O=I("blockRuleLifetime");if(!O)return;let V=O.querySelector('option[value="session"]'),Q=i||!!(b&&b.lifetime==="session");V&&(V.hidden=!Q,V.disabled=!Q),!Q&&O.value==="session"&&(O.value="permanent")}function I(O){return document.getElementById(O)}function F(){let O=I("blockRuleMatch").value,V=I("blockRuleAction"),Q=L[O];Array.from(V.options).forEach(ne=>{ne.disabled=Q.indexOf(ne.value)===-1}),Q.indexOf(V.value)===-1&&(V.value=Q[0]),V.disabled=Q.length===1,I("blockRuleInput").placeholder=f(A[O]),I("blockRuleReplacement").hidden=V.value!=="replace",document.querySelectorAll("[data-block-rate]").forEach(ne=>{ne.hidden=O!=="rate_limit"})}function K(){let O=I("blockRuleMatch").value,V=I("blockRuleAction").value,Q=I("blockRuleInput").value||"",ne={type:T(O,V),pattern:O==="regex"?Q:Q.trim(),action:V,priority:parseInt(I("blockRulePriority").value,10)||0};return b&&b.type===ne.type&&(ne.type==="fingerprint"||ne.type==="rate_limit")&&(ne.action=b.action||V),ne.type==="replace"&&(ne.replacement=I("blockRuleReplacement").value||""),ne.type==="rate_limit"&&(ne.max_count=parseInt(I("blockRuleMaxCount").value,10)||5,ne.window_sec=parseFloat(I("blockRuleWindowSec").value)||60),Object.assign(ne,y(I("blockRuleLifetime").value))}function z(O,V){let Q=O&&O.code;return f(Q==="duplicate"?"blkErrDuplicate":Q==="invalid_regex"?"blkErrRegex":Q==="invalid_replacement"?"blkErrReplacement":Q==="unsafe_regex"?"blkErrUnsafe":Q==="regex_timeout"?"blkErrTimeout":Q==="no_session"?"blkErrNoSession":Q==="save_failed"?"blkErrNotSaved":Q==="conflict"?"blkErrConflict":Q==="regex_busy"?"blkErrBusy":V)}let se=0,G=0;function q(){let O=I("blockRulePreview");O&&(O.textContent="",O.dataset.state="")}function h(){clearTimeout(se),se=setTimeout(S,500)}async function S(){let O=I("blockRulePreview");if(!O)return;let V=I("blockRuleMatch").value,Q=K();if(!Q.pattern||V==="rate_limit"||V==="fingerprint"){q();return}let ne=++G;try{let ce=await window.csrfFetch("/admin/filters/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:Q})}),Se=await ce.json().catch(()=>({}));if(ne!==G)return;ce.ok?Se.timed_out?(O.dataset.state="fail",O.textContent=f("blkPreviewTimedOut")):Se.checked?(O.dataset.state=Se.matched?"hit":"",O.textContent=f("blkPreviewResult",{checked:Se.checked,matched:Se.matched})+(Se.samples&&Se.samples[0]?" "+f("blkPreviewExample",{text:Se.samples[0]}):"")):(O.dataset.state="",O.textContent=f("blkPreviewNoMessages")):(O.dataset.state="fail",O.textContent=z(Se,"testError"))}catch{ne===G&&q()}}function U(){v+=1,clearTimeout(se),G+=1,q(),b=null,I("blockRuleInput").value="",I("blockRuleReplacement").value="",I("blockRuleMatch").value="keyword",I("blockRuleAction").value="block";let O=I("blockRuleLifetime"),V=O.querySelector('option[value="keep"]');V&&V.remove(),O.value="permanent",I("blockRulePriority").value="0",I("blockRuleSubmit").textContent=f("modAddWordBtn"),I("blockRuleCancel").hidden=!0,F(),B()}function H(O){v+=1,b=O;let V=D(O);I("blockRuleMatch").value=V.match,F(),I("blockRuleAction").value=V.action,I("blockRuleInput").value=O.pattern||"",I("blockRuleReplacement").value=O.replacement||"",I("blockRuleMaxCount").value=String(O.max_count||5),I("blockRuleWindowSec").value=String(O.window_sec||60),I("blockRulePriority").value=String(O.priority||0);let Q=I("blockRuleLifetime"),ne=Q.querySelector('option[value="keep"]');if(ne&&ne.remove(),O.lifetime==="timed"&&O.expires_at){let ce=document.createElement("option");ce.value="keep",ce.textContent=R(O),Q.insertBefore(ce,Q.firstChild),Q.value="keep"}else Q.value=O.lifetime==="session"?"session":"permanent";F(),B(),I("blockRuleSubmit").textContent=f("blkSave"),I("blockRuleCancel").hidden=!1,I("blockRuleInput").focus()}async function W(){if(d)return;let O=K();if(!O.pattern&&O.type!=="rate_limit"){window.showToast(f("patternRequired"),!1),I("blockRuleInput").focus();return}let V=b,Q=v,ne=()=>Q===v,ce=V?"/admin/filters/update":"/admin/filters/add",Se=V?{rule_id:V.id,updates:O}:O,Ce=I("blockRuleSubmit"),Ue=++l;d=!0,V&&w.add(V.id),Ce&&(Ce.disabled=!0);try{let De=await window.csrfFetch(ce,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Se)}),qe=await De.json().catch(()=>({}));if(V&&De.status===404){ne()&&U(),await m(),window.showToast(f("blkErrGone"),!1);return}if(!De.ok){window.showToast(z(qe,V?"updateRuleFailed":"addRuleFailed"),!1);return}ne()&&U(),V&&a.set(V.id,n+1),await m(),V?window.showToast(f("blkUpdated"),!0):window.AdminQuickAction&&qe.rule_id?window.AdminQuickAction.fire({label:f("blkAdded",{pattern:O.pattern||E(O)}),undo:{label:f("histUndo"),run:async()=>{if(!await Z(qe.rule_id))throw new Error("remove failed")}}}):window.showToast(f("ruleAdded"),!0)}catch(De){console.error("Save block rule error:",De),window.showToast(f(V?"updateRuleFailed":"addRuleFailed"),!1)}finally{V&&w.delete(V.id),Ue===l&&(d=!1),Ce&&(Ce.disabled=!1)}}async function Z(O){let V=await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:O})});return V.ok&&await m(),V.ok}async function ee(O){let V=P.find(ne=>ne.id===O);if(await window.HudConfirm?.open({icon:"\u2298",title:f("filtersDeleteTitle"),severity:"danger",bodyText:V?E(V):"",confirmLabel:f("filtersDeleteConfirm")}))try{await Z(O)?(b&&b.id===O&&U(),window.showToast(f("ruleDeleted"),!0)):window.showToast(f("deleteRuleFailed"),!1)}catch(ne){console.error("Delete block rule error:",ne),window.showToast(f("deleteRuleFailed"),!1)}}let ae={};async function le(O,V){try{let Q=await window.csrfFetch("/admin/filters/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:O,updates:{enabled:V}})}),ne=await Q.json().catch(()=>({}));if(!Q.ok)return window.showToast(z(ne,"updateRuleFailed"),!1),!1;let ce=P.find(Se=>Se.id===O);return ce&&(ce.enabled=V),e(),!0}catch(Q){return console.error("Toggle block rule error:",Q),window.showToast(f("updateRuleFailed"),!1),!1}}function ue(O,V){let Q=Array.from(document.querySelectorAll("#blockRuleList .admin-block-row")).find(Se=>Se.dataset.ruleId===O);if(!Q)return;let ne=Q.querySelector(".filter-toggle-cb");ne&&(ne.checked=V);let ce=Q.querySelector(".admin-filter-toggle-dot");ce&&(ce.classList.toggle("is-on",V),ce.classList.toggle("is-off",!V)),Q.classList.toggle("is-off",!V),Q.style.opacity=V?"":"0.45"}async function Ie(O,V){let Q=ae[O]||(ae[O]={want:V,busy:!1});if(Q.want=V,Q.busy)return null;Q.busy=!0;try{let ne;do if(ne=Q.want,!await le(O,ne))return await m(),!1;while(Q.want!==ne);return ue(O,ne),!0}finally{delete ae[O]}}async function ke(){let O=P.filter(Q=>Q.lifetime==="session").length;if(await window.HudConfirm?.open({icon:"\u2298",title:f("blkClearSessionTitle"),severity:"danger",bodyText:f("blkClearSessionBody",{n:O}),confirmLabel:f("blkClearSession")}))try{let Q=await window.csrfFetch("/admin/filters/clear-session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),ne=await Q.json().catch(()=>({}));if(!Q.ok)throw new Error("HTTP "+Q.status);window.showToast(f("blkClearedSession",{n:ne.removed||0}),!0),await m()}catch(Q){console.error("Clear session rules error:",Q),window.showToast(f("deleteRuleFailed"),!1)}}async function xe(O){let V=C.find(ce=>ce.id===O);if(!V)return;let Q=f(V.key),ne=x(V,P);if(ne&&ne.enabled===!1){await Ie(ne.id,!0)&&(window.showToast(f("filtersToastEnabled",{label:Q}),!0),await m());return}if(ne){let ce=await Z(ne.id).catch(()=>!1);window.showToast(ce?f("filtersToastDisabled",{label:Q}):f("filtersToastDisableFailed"),ce);return}try{let ce=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"regex",pattern:V.pattern,action:V.action,priority:50,lifetime:i?"session":"permanent"})});if(!ce.ok){let Se=await ce.json().catch(()=>({}));window.showToast(f("filtersToastEnableFailed",{msg:z(Se,"addRuleFailed")}),!1);return}window.showToast(f("filtersToastEnabled",{label:Q}),!0),await m()}catch{window.showToast(f("filtersToastEnableFailed",{msg:""}),!1)}}async function X(){let O=I("filterTestText"),V=I("filterTestResult"),Q=(O.value||"").trim();if(!Q){window.showToast(f("sampleTextRequired"),!1),O.focus();return}let ne=K();if(!ne.pattern&&ne.type!=="rate_limit"){window.showToast(f("patternRequired"),!1),I("blockRuleInput").focus();return}V.textContent=f("testing");try{let ce=await window.csrfFetch("/admin/filters/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:ne,text:Q})}),Se=await ce.json().catch(()=>({}));if(!ce.ok){V.textContent=z(Se,"testError");return}let Ce={block:f("blocked"),replace:f("replaced"),allow:f("allowed"),review:f("fltActReview")}[Se.action]||f("noMatch");V.dataset.verdict=Se.action||"pass",V.textContent=Se.action==="replace"?`${Ce} \u2192 ${Se.text||""}`:Ce}catch(ce){console.error("Test block rule error:",ce),V.textContent=f("testError")}}let te=6,re=[],oe=0,me=null,de=null;function he(O){let V=new Date(O*1e3),Q=ne=>String(ne).padStart(2,"0");return`${Q(V.getHours())}:${Q(V.getMinutes())}:${Q(V.getSeconds())}`}let Te={BLOCK:"fltActBlock",REPLACE:"fltActReplace",MASK:"fltActReplace",ALLOW:"fltActAllow",REVIEW:"fltActReview"};function Le(){let O=I("filterLiveLog");if(O){if(re.length===0){O.innerHTML=`<div class="admin-block-empty">${c(f("fltNoEvents"))}</div>`;return}O.innerHTML=re.map(V=>{let Q=String(V.action||"").toUpperCase(),ne=Te[Q]?f(Te[Q]):Q,ce=String(V.source||"").slice(0,16);return`<div class="admin-filter-log-row" data-action="${c(Q)}">
        <span class="admin-filter-log-row__time">${c(he(V.ts))}</span>
        <span class="admin-filter-log-row__action">${c(ne)}</span>
        <span class="admin-filter-log-row__text">\u300C${c(V.text_excerpt||"")}\u300D<span class="admin-filter-log-row__rule"> \u2014 ${c(f("blkLogRule",{pattern:V.pattern||""}))}${ce?" \xB7 "+c(ce):""}</span></span>
      </div>`}).join("")}}async function Be(){try{let O=await fetch("/admin/session/current",{credentials:"same-origin"});if(!O.ok)return;let V=(await O.json()).status==="live";if(V===i)return;i=V,B(),m()}catch{}}async function Ne(){try{let O=await fetch(`/admin/filters/events?since=${oe}`,{credentials:"same-origin"});if(!O.ok)return;let V=await O.json();if(!Array.isArray(V.events)||V.events.length===0)return;for(re.unshift(...V.events);re.length>te;)re.pop();oe=V.latest_seq||oe,Le()}catch{}}function Ae(O){I("blockRuleMatch").addEventListener("change",F),I("blockRuleAction").addEventListener("change",F),I("blockRuleMatch").addEventListener("change",h),I("blockRuleAction").addEventListener("change",h),I("blockRuleInput").addEventListener("input",h),I("blockRuleSubmit").addEventListener("click",W),I("blockRuleCancel").addEventListener("click",U),I("blockRuleInput").addEventListener("keydown",ne=>{ne.key==="Enter"&&!ne.isComposing&&(ne.preventDefault(),W())}),I("filterTestBtn").addEventListener("click",X),I("filterTestText").addEventListener("keydown",ne=>{ne.key==="Enter"&&!ne.isComposing&&(ne.preventDefault(),X())}),I("blockRuleClearSession").addEventListener("click",ke),O.querySelector("[data-flt-quick]").addEventListener("click",ne=>{let ce=ne.target.closest("[data-flt-quick-id]");ce&&xe(ce.dataset.fltQuickId)});let V=I("blockRuleScope");V.addEventListener("click",ne=>{let ce=ne.target.closest("[data-scope]");ce&&(k=ce.dataset.scope,V.querySelectorAll("[data-scope]").forEach(Se=>Se.classList.toggle("is-active",Se===ce)),u())});let Q=I("blockRuleList");Q.addEventListener("change",ne=>{let ce=ne.target.closest(".filter-toggle-cb");if(!ce)return;Ie(ce.dataset.ruleId,ce.checked);let Se=ce.closest(".admin-block-row"),Ce=Se?.querySelector(".admin-filter-toggle-dot");Ce&&(Ce.classList.toggle("is-on",ce.checked),Ce.classList.toggle("is-off",!ce.checked)),Se&&(Se.style.opacity=ce.checked?"":"0.45")}),Q.addEventListener("click",ne=>{let ce=ne.target.closest(".filter-delete-btn");if(ce)return ee(ce.dataset.ruleId);let Se=ne.target.closest(".block-rule-edit");if(Se){let Ce=P.find(Ue=>Ue.id===Se.dataset.ruleId);Ce&&a.has(Ce.id)&&!w.has(Ce.id)?m():Ce&&!w.has(Ce.id)&&H(Ce)}}),me&&me(),me=window.AdminUtils.pollWhileVisible({el:()=>I("filterLiveLog"),intervalMs:4e3,tick:Ne}),de&&de(),de=window.AdminUtils.pollWhileVisible({el:()=>I("sec-blacklist"),intervalMs:1e4,tick:Be})}function Me(){let O=document.getElementById("settings-grid");if(!O)return;b=null,k="all",d=!1,l+=1,v+=1,O.insertAdjacentHTML("beforeend",t());let V=document.getElementById("sec-blacklist");Ae(V),F(),Le(),m()}let Re=!1;document.addEventListener("admin-route-applied",O=>{let V=!!(O.detail&&O.detail.route==="moderation"&&O.detail.leaf==="blacklist");V&&!Re&&document.getElementById("blockRuleList")&&m(),Re=V});function Pe(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let O=()=>document.getElementById("settings-grid")&&!document.getElementById("sec-blacklist");new MutationObserver(()=>{O()&&Me()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),O()&&Me()}window.AdminBlockRules={viewOf:D,typeFor:T,lifetimePayload:y,ACTIONS_FOR_MATCH:L,QUICK:C,refresh:m},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Pe):Pe()})()});var fn=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function f(){return`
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
    `}function p(M){var D=ServerI18n.t("fingerprintState_"+M),T="";return M==="blocked"?T=" is-crimson":M==="flagged"?T=" is-amber":M==="active"?T=" is-cyan":T=" is-mute",'<span class="admin-fp-state'+T+'">'+c(D)+"</span>"}function _(M){if(!M)return"\u2014";try{var D=new Date(M*1e3);return D.toLocaleTimeString()}catch{return String(M)}}function N(M){var D=document.getElementById("adminFingerprintTableWrap");if(D){if(!M||M.length===0){D.innerHTML="";var T=window.AdminEmpty.render("audience");T.dataset.emptyKind="fingerprints",D.appendChild(T);return}var y='<div class="admin-fp-row admin-fp-row--head"><span>'+c(ServerI18n.t("fingerprintCol_hash"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ip"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ua"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_msgs"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_rate"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_blocked"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_state"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_lastSeen"))+"</span></div>",g=M.map(function(R){var E=R.blocked|0,C=R.hash||"",x=C.slice(0,8);return'<div class="admin-fp-row admin-fp-data" data-fp-hash="'+c(C)+'"><span class="admin-fp-hash admin-identity-fp" title="'+c(C)+'">fp:'+c(x)+'</span><span class="admin-fp-ip admin-identity-ip">'+c(R.ip||"\u2014")+'</span><span class="admin-fp-ua" title="'+c(R.ua||"")+'">'+c(R.ua||"\u2014")+'</span><span class="admin-fp-num">'+(R.msgs|0)+'</span><span class="admin-fp-num">'+(R.rate_per_min|0)+'/m</span><span class="admin-fp-num '+(E>0?"is-crimson":"is-mute")+'">'+E+"</span><span>"+p(R.state||"active")+'</span><span class="admin-fp-ts">'+c(_(R.last_seen))+"</span></div>"}).join("");D.innerHTML=y+g}}async function $(){var M=document.getElementById("adminFingerprintCount");try{var D=await fetch("/admin/fingerprints?limit=100",{method:"GET",credentials:"same-origin"});if(!D.ok)throw new Error("HTTP "+D.status);var T=await D.json(),y=T.records||[];if(N(y),M){var g=T.count||y.length,R=T.flagged!=null?T.flagged:y.filter(function(C){return C.state==="flagged"||C.state==="blocked"}).length;M.textContent=ServerI18n.t("fpCountSummary",{unique:g,flagged:R})}}catch(C){console.error("[admin-fingerprints] fetch failed:",C);var E=document.getElementById("adminFingerprintTableWrap");E&&(E.innerHTML='<span class="hud-pill is-danger">'+c(ServerI18n.t("loadFingerprintsFailed"))+"</span>")}}async function L(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("fpResetTitle"),subtitle:ServerI18n.t("cfmSubResetFingerprints"),severity:"danger",body:ServerI18n.t("fingerprintResetConfirm"),confirmLabel:ServerI18n.t("fpResetConfirm")}))try{var D=await window.csrfFetch("/admin/fingerprints/reset",{method:"POST"});if(D.ok)window.showToast(ServerI18n.t("fingerprintResetOk")),await $();else{var T=await D.json().catch(function(){return{}});window.showToast(T.error||ServerI18n.t("fingerprintResetFailed"),!1)}}catch(y){console.error("[admin-fingerprints] reset error:",y),window.showToast(ServerI18n.t("fingerprintResetFailed"),!1)}}function A(){var M=document.getElementById("moderation-grid")||document.getElementById("settings-grid");if(!(!M||document.getElementById("sec-fingerprints"))){M.insertAdjacentHTML("beforeend",f());var D=document.getElementById("adminFingerprintRefreshBtn");D&&D.addEventListener("click",$);var T=document.getElementById("adminFingerprintResetBtn");T&&T.addEventListener("click",L)}}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",A),A(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById("sec-fingerprints"),intervalMs:1e4,tick:$}))})})()});var vn=ge(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;let f=(t,o)=>{let u=window.ServerI18n?.t?.(t);return u&&u!==t?u:o||t};document.addEventListener("admin-route-mount",({detail:t})=>{if(t.route!=="widgets"||document.getElementById("sec-widgets"))return;let o=document.getElementById("assets-grid");o&&p(o)});function p(t){let o=document.createElement("div");o.id="sec-widgets",o.className="admin-widgets-page hud-page-stack lg:col-span-2";let u=location.origin+"/overlay";o.dataset.tpl="B",o.innerHTML=`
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
                <code class="admin-ow-url" data-ow-obs-url>${c(u)}</code>
                <button type="button" class="admin-ui-action admin-widget-toolbar-action" data-ow-copy>${c(f("widgetsCopyBtn"))}</button>
              </div>
              <div class="admin-ow-card-meta">
                <span>${c(f("widgetsResolutionHint"))}</span><code>1920 \xD7 1080</code>
              </div>
            </div>
          </aside>
        </div>`,t.appendChild(o);let r=document.getElementById("widget-add"),e=o.querySelector("[data-ow-addmenu]");r.addEventListener("click",n=>{n.stopPropagation(),e.hidden=!e.hidden}),e.addEventListener("click",n=>{let a=n.target.closest("[data-ow-add]")?.dataset.owAdd;a&&(e.hidden=!0,$(a))}),document.addEventListener("click",n=>{!e.hidden&&!n.target.closest(".admin-ui-page-actions")&&(e.hidden=!0)}),document.getElementById("widget-clear-all").addEventListener("click",D),o.querySelector("[data-ow-copy]")?.addEventListener("click",()=>{let n=o.querySelector("[data-ow-obs-url]")?.textContent||"";window.AdminUtils.copyText(n,ServerI18n.t("widgetsToastUrlCopied"))}),N()}async function _(t,o="GET",u=null){let r={method:o,headers:{"Content-Type":"application/json"},credentials:"same-origin"};if(u){let n=document.querySelector('meta[name="csrf-token"]');n&&(r.headers["X-CSRF-Token"]=n.content),r.body=JSON.stringify(u)}return(await fetch("/admin/widgets/"+t,r)).json()}async function N(){try{let t=await _("list");y(t.widgets||[])}catch(t){console.error("[admin-widgets] Load failed:",t)}}async function $(t){let o={scoreboard:{title:"Score",teams:[{name:"Team A",score:0,color:"#38bdf8"},{name:"Team B",score:0,color:"#fbbf24"}],position:"top-left"},ticker:{messages:["Welcome!","Subscribe for updates"],speed:60,position:"bottom-center"},label:{text:"Hello World",fontSize:28,position:"top-right"}};try{await _("create","POST",{type:t,config:o[t]||{}}),N()}catch(u){console.error("[admin-widgets] Create failed:",u)}}async function L(t){let o=ServerI18n.t("widgetDeleteConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteWidget"),severity:"danger",body:o,confirmLabel:ServerI18n.t("widgetsDeleteConfirmBtn")}))try{await _("delete","POST",{id:t}),N()}catch(r){console.error("[admin-widgets] Delete failed:",r)}}async function A(t,o){try{await _("update","POST",{id:t,config:o}),N()}catch(u){console.error("[admin-widgets] Update failed:",u)}}async function M(t,o,u){try{await _("score","POST",{id:t,team_index:o,delta:u}),N()}catch(r){console.error("[admin-widgets] Score update failed:",r)}}async function D(){let t=ServerI18n.t("widgetClearConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsClearTitle"),subtitle:ServerI18n.t("cfmSubClearWidgets"),severity:"danger",body:t,confirmLabel:ServerI18n.t("clearAll")}))try{await _("clear","POST",{}),N()}catch(u){console.error("[admin-widgets] Clear failed:",u)}}let T=["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right","center"];function y(t){let o=document.getElementById("widgets-list");if(o){if(o.innerHTML="",d(t),t.length===0){let u=window.AdminEmpty.renderCustom({icon:"\u2B1A",title:ServerI18n.t("widgetNone"),desc:ServerI18n.t("widgetsEmptyDesc"),actionLabel:ServerI18n.t("widgetsEmptyAction"),action:()=>document.getElementById("widget-add")?.click()});u.dataset.emptyKind="widgets",o.appendChild(u);return}t.forEach(u=>{o.appendChild(x(u))})}}let g={scoreboard:"\u25A6",ticker:"\u224B",label:"\u25AD"};function R(t){return f("widgetPos_"+String(t||"top-left").replace("-","_"),t||"")}function E(t){let o=t.config||{},u="";t.type==="scoreboard"?u=(o.teams||[]).map(e=>`${e.name} ${e.score}`).join(" \xB7 "):t.type==="ticker"?(u=(o.messages||[])[0]||"",u&&(u=`\u300C${u}\u300D`)):t.type==="label"&&(u=o.text?`\u300C${o.text}\u300D`:"");let r=R(t.position);return u?`${u} \xB7 ${r}`:r}function C(t){return t==="scoreboard"?f("widgetScoreboard"):t==="ticker"?f("widgetTicker"):t==="label"?f("widgetLabel"):t}function x(t){let o=document.createElement("div");o.className="admin-widget-card",t.visible!==!1&&o.classList.add("is-on");let u=document.createElement("button");u.type="button",u.className="admin-widget-summary",u.setAttribute("aria-expanded","false"),u.innerHTML='<span class="admin-widget-summary-icon" aria-hidden="true">'+c(g[t.type]||"\u25AB")+'</span><span class="admin-widget-summary-name">'+c(C(t.type))+'</span><span class="admin-widget-summary-text">'+c(E(t))+"</span>"+(t.visible===!1?'<span class="admin-widget-summary-off">'+c(f("widgetHiddenChip"))+"</span>":"")+'<span class="admin-widget-summary-chev" aria-hidden="true">\u203A</span>',o.appendChild(u);let r=document.createElement("div");r.className="admin-widget-card-body",r.hidden=!0,u.addEventListener("click",()=>{r.hidden=!r.hidden,u.setAttribute("aria-expanded",r.hidden?"false":"true"),o.classList.toggle("is-open",!r.hidden)});let e=s(f("widgetPosition"),T,t.position,B=>A(t.id,{position:B}));r.appendChild(e),t.type==="scoreboard"?w(r,t):t.type==="ticker"?v(r,t):t.type==="label"&&l(r,t);let n=document.createElement("div");n.className="admin-widget-card-actions";let a=document.createElement("button");a.type="button",a.className="admin-ui-action admin-widget-card-action",a.textContent=t.visible?f("widgetHide"):f("widgetShow"),a.addEventListener("click",()=>A(t.id,{visible:!t.visible})),n.appendChild(a);let m=document.createElement("button");return m.type="button",m.className="admin-ui-action is-danger admin-widget-card-action",m.textContent=f("remove"),m.addEventListener("click",()=>L(t.id)),n.appendChild(m),r.appendChild(n),o.appendChild(r),o}let P={"top-left":[0,0],"top-center":[1,0],"top-right":[2,0],center:[1,1],"bottom-left":[0,2],"bottom-center":[1,2],"bottom-right":[2,2]};function k(t,o){let u="top-left",r=1/0;for(let[e,[n,a]]of Object.entries(P)){let m=t-n/2,B=o-a/2,I=m*m+B*B;I<r&&(r=I,u=e)}return u}function b(t){let o=t.config||{};return t.type==="scoreboard"?(o.teams||[]).map(u=>`${u.name} ${u.score}`).join("  ")||f("widgetScoreboard"):t.type==="ticker"?(o.messages||[])[0]||f("widgetTicker"):t.type==="label"?o.text||f("widgetLabel"):t.type}function d(t){let o=document.querySelector("[data-ow-stage]");if(o){if(o.innerHTML="",!t.length){o.innerHTML='<span class="admin-ow-stage-empty">'+c(f("widgetsStageEmpty"))+"</span>";return}t.forEach(u=>{let r=document.createElement("div");r.className="admin-ow-box is-"+(u.position||"top-left"),u.visible===!1&&r.classList.add("is-off"),r.dataset.owBox=u.id,r.draggable=!0,r.textContent=b(u),r.title=C(u.type),r.addEventListener("dragend",e=>{let n=o.getBoundingClientRect();if(!n.width||!n.height)return;let a=(e.clientX-n.left)/n.width,m=(e.clientY-n.top)/n.height;if(a<0||a>1||m<0||m>1)return;let B=k(a,m);B!==u.position&&A(u.id,{position:B})}),o.appendChild(r)})}}function w(t,o){let u=o.config||{},r=i(window.ServerI18n?.t?.("widgetScoreboardTitle")||"TITLE",u.title||"",e=>A(o.id,{title:e}));t.appendChild(r),(u.teams||[]).forEach((e,n)=>{let a=document.createElement("div");a.className="admin-widget-team";let m=document.createElement("input");m.type="color",m.value=e.color||"#38bdf8",m.className="admin-widget-team-color",m.addEventListener("change",()=>{let z=[...u.teams];z[n]={...z[n],color:m.value},A(o.id,{teams:z})}),a.appendChild(m);let B=document.createElement("input");B.type="text",B.value=e.name,B.className="admin-widget-input",B.addEventListener("change",()=>{let z=[...u.teams];z[n]={...z[n],name:B.value},A(o.id,{teams:z})}),a.appendChild(B);let I=document.createElement("span");I.className="admin-widget-team-score",I.textContent=e.score,a.appendChild(I);let F=document.createElement("button");F.type="button",F.className="admin-widget-step",F.textContent="\u2212",F.addEventListener("click",()=>M(o.id,n,-1)),a.appendChild(F);let K=document.createElement("button");K.type="button",K.className="admin-widget-step",K.textContent="+",K.addEventListener("click",()=>M(o.id,n,1)),a.appendChild(K),t.appendChild(a)})}function v(t,o){let u=o.config||{},r=document.createElement("div");r.className="admin-widget-row";let e=document.createElement("span");e.className="lbl",e.textContent=window.ServerI18n?.t?.("speed")||"SPEED",r.appendChild(e);let n=document.createElement("input");n.type="range",n.min="10",n.max="200",n.value=u.speed||60,n.style.flex="1",n.addEventListener("change",()=>{A(o.id,{speed:parseInt(n.value)})}),r.appendChild(n);let a=document.createElement("span");a.style.cssText="min-width:38px;font-family:var(--font-mono);font-size:13px;color: var(--color-ink-accent);text-align:right",a.textContent=n.value,n.addEventListener("input",()=>{a.textContent=n.value}),r.appendChild(a),t.appendChild(r);let m=document.createElement("div");m.className="admin-widget-row",m.style.alignItems="flex-start";let B=document.createElement("span");B.className="lbl",B.textContent=window.ServerI18n?.t?.("widgetTickerMessages")||"MESSAGES",m.appendChild(B);let I=document.createElement("textarea");I.className="admin-widget-textarea",I.value=(u.messages||[]).join(`
`),I.rows=3,I.placeholder=ServerI18n.t("widgetTickerPlaceholder"),I.addEventListener("change",()=>{let F=I.value.split(`
`).filter(K=>K.trim());A(o.id,{messages:F})}),m.appendChild(I),t.appendChild(m)}function l(t,o){let u=o.config||{};t.appendChild(i(window.ServerI18n?.t?.("widgetLabelText")||"TEXT",u.text||"",r=>A(o.id,{text:r}))),t.appendChild(i(window.ServerI18n?.t?.("size")||"SIZE",String(u.fontSize||24),r=>A(o.id,{fontSize:parseInt(r)||24}),"number"))}function i(t,o,u,r="text"){let e=document.createElement("div");e.className="admin-widget-row";let n=document.createElement("span");n.className="lbl",n.textContent=t,e.appendChild(n);let a=document.createElement("input");return a.type=r,a.value=o,a.className="admin-widget-input",a.addEventListener("change",()=>u(a.value)),e.appendChild(a),e}function s(t,o,u,r){let e=document.createElement("div");e.className="admin-widget-row";let n=document.createElement("span");n.className="lbl",n.textContent=t,e.appendChild(n);let a=document.createElement("select");return a.className="admin-widget-select",o.forEach(m=>{let B=document.createElement("option");B.value=m,B.textContent=m,m===u&&(B.selected=!0),a.appendChild(B)}),a.addEventListener("change",()=>r(a.value)),e.appendChild(a),e}})})()});var hn=ge(()=>{(function(){"use strict";if(!document.body||!document.body.classList.contains("admin-body"))return;let c=["live","polls","moderation","viewer","widgets","effects","assets","system","history","notifications","audience","overlay","about"];function f(){let G=window.ADMIN_ROUTES||{},q={};return c.forEach(h=>{let S=G[h];S&&S.title&&(q[h]={title:S.title})}),q}let p=[{labelKey:"styleThemePacks",route:"viewer/themes",section:"sec-themes"},{labelKey:"cmdkSettingViewerDefaults",route:"viewer/defaults",section:"sec-viewer-config-defaults"},{labelKey:"cmdkSettingViewerTheme",route:"viewer/page",section:"sec-viewer-theme"},{labelKey:"cmdkSettingViewerLimits",route:"viewer/limits",section:"sec-viewer-config-limits"},{labelKey:"overlayLayoutFoldTitle",route:"overlay",section:"sec-overlay-layout"},{labelKey:"cmdkSettingBlacklist",route:"moderation/blacklist",section:"sec-blacklist"},{labelKey:"cmdkSettingRatelimit",route:"moderation/ratelimit",section:"sec-ratelimit"},{labelKey:"cmdkSettingEffects",route:"effects",section:"sec-effects"},{labelKey:"cmdkSettingEffectsMgmt",route:"effects",section:"sec-effects-mgmt"},{labelKey:"adminRouteTitle_security",route:"system/security",section:"admin-security-v2-page"},{labelKey:"adminRouteTitle_backup",route:"system/backup",section:"admin-backup-v2-page"},{labelKey:"adminRouteTitle_integrations",route:"system/integrations",section:"sec-extensions-overview"},{labelKey:"tabExtPlugins",route:"system/plugins",section:"sec-plugins"},{labelKey:"tabExtApiKeys",route:"system/api-tokens",section:"sec-api-tokens-overview"},{labelKey:"adminRouteTitle_firetoken",route:"system/firetoken",section:"sec-firetoken-overview"},{label:"Emoji",route:"assets/emojis",section:"sec-emojis"},{label:"Stickers",route:"assets/stickers",section:"sec-stickers"},{label:"Sounds",route:"assets/sounds",section:"sec-sounds"},{labelKey:"adminRouteTitle_fonts",route:"assets/fonts",section:"sec-fonts"},{labelKey:"tabExtWebhooks",route:"system/webhooks",section:"sec-webhooks"},{labelKey:"tabExtScheduler",route:"system/scheduler",section:"sec-scheduler"},{label:"Fingerprints",route:"moderation/bans",section:"sec-fingerprints"},{labelKey:"cmdkSettingSystemOverview",route:"system",section:"sec-system-overview"}],_=[{id:"actions",labelKey:"cmdkGroupActions",types:["action"]},{id:"pages",labelKey:"cmdkGroupPages",types:["route","setting","theme"]},{id:"messages",labelKey:"cmdkGroupMessages",types:["message","user"]}];function N(){let G=document.querySelector('meta[name="csrf-token"]');return G&&G.content||""}function $(G,q){if(typeof window.csrfFetch=="function")return window.csrfFetch(G,q);let h=Object.assign({credentials:"same-origin"},q||{}),S=new Headers(q&&q.headers||{});return S.set("X-CSRF-Token",N()),h.headers=S,fetch(G,h)}function L(G,q){typeof window.showToast=="function"&&window.showToast(G,q!==!1)}let A=[{id:"restart-effects",labelKey:"cmdkActionReloadEffects",subKey:"adminNavEffects",action:()=>$("/effects/reload",{method:"POST"}).then(G=>L(G.ok?ServerI18n.t("effectsReloadFallback"):ServerI18n.t("cmdkToastEffectsReloadFailed"),G.ok)).catch(()=>L(ServerI18n.t("cmdkToastEffectsReloadFailed"),!1))},{id:"overlay-off",labelKey:"broadcastBigPause",subKey:"adminNavOverlay",action:()=>window.AdminOverlayControl?.setDisplay(!1)},{id:"reset-poll",labelKey:"cmdkActionResetPoll",subKey:"adminNavPolls",action:()=>$("/admin/poll/reset",{method:"POST"}).then(G=>L(G.ok?ServerI18n.t("cmdkToastPollReset"):ServerI18n.t("cmdkToastPollResetFailed"),G.ok)).catch(()=>L(ServerI18n.t("cmdkToastPollResetFailed"),!1))},{id:"clear-history",labelKey:"cmdkActionClearHistory",subKey:"adminNavHistory",action:async()=>{if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("cmdkActionClearHistory"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("cmdkClearHistoryBody"),confirmLabel:ServerI18n.t("cmdkClearHistoryConfirm")}))return $("/admin/history/clear",{method:"POST"}).then(q=>L(q.ok?ServerI18n.t("cmdkToastHistoryCleared"):ServerI18n.t("cmdkToastHistoryClearFailed"),q.ok)).catch(()=>L(ServerI18n.t("cmdkToastHistoryClearFailed"),!1))}},{id:"logout",labelKey:"logout",sub:"",action:()=>fetch("/logout",{method:"POST",credentials:"same-origin"}).finally(()=>location.reload())},{id:"reload-page",labelKey:"cmdkActionReloadPage",sub:"",action:()=>location.reload()}],M=null,D=null,T=null,y="",g=[],R=[],E=0,C=null,x=null,P=null,k=15e3;function b(G){return String(G??"").replace(/[&<>"']/g,q=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[q])}function d(G,q){if(!q)return 0;let h=String(G||"").toLowerCase(),S=q.toLowerCase(),U=0,H=0,W=0,Z=0;for(;U<h.length&&H<S.length;)h[U]===S[H]?(H++,Z++,W+=2+Z):Z=0,U++;return H<S.length?-1:(h.startsWith(S)&&(W+=10),W)}function w(){let G=document.createElement("div");G.className="admin-cmdk",G.setAttribute("hidden",""),G.setAttribute("aria-hidden","true"),G.innerHTML=`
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
    `,document.body.appendChild(G),M=G,D=G.querySelector(".admin-cmdk-input"),T=G.querySelector(".admin-cmdk-list"),G.addEventListener("click",q=>{q.target.matches("[data-cmdk-close]")&&z()}),D.addEventListener("input",q=>{y=q.target.value,I()}),D.addEventListener("keydown",v),T.addEventListener("click",q=>{let h=q.target.closest("[data-cmdk-idx]");h&&(E=parseInt(h.dataset.cmdkIdx,10)||0,i())})}function v(G){if(G.key==="Escape"){G.preventDefault(),z();return}if(G.key==="ArrowDown"){G.preventDefault(),l(1);return}if(G.key==="ArrowUp"){G.preventDefault(),l(-1);return}if(G.key==="Enter"){G.preventDefault(),i();return}}function l(G){if(!g.length)return;E=(E+G+g.length)%g.length,F();let q=T.querySelector(`[data-cmdk-idx="${E}"]`);q&&q.scrollIntoView({block:"nearest"})}function i(){let G=g[E];if(G){if(G.type==="route")window.location.hash="#/"+G.route,z();else if(G.type==="setting")window.location.hash="#/"+G.route,setTimeout(()=>window.dispatchEvent(new Event("hashchange")),20),setTimeout(()=>{let q=document.getElementById(G.section);q&&(q.scrollIntoView({behavior:"smooth",block:"start"}),q.tagName==="DETAILS"&&!q.open&&(q.open=!0))},80),z();else if(G.type==="message")window.location.hash="#/live",z();else if(G.type==="user")window.location.hash="#/moderation/bans",setTimeout(()=>{let q=document.getElementById("sec-fingerprints");q&&q.scrollIntoView({behavior:"smooth",block:"start"})},80),z();else if(G.type==="theme"){let q=window.AdminThemes;(q&&q.activate?q.activate(G.id):Promise.resolve({ok:!1})).then(h=>{h.ok?(L(ServerI18n.t("cmdkThemeApplied",{name:G.label}),!0),P=null):L(ServerI18n.t("cmdkThemeApplyFailed"),!1)}).catch(()=>L(ServerI18n.t("cmdkThemeApplyFailed"),!1)),z()}else if(G.type==="action"){try{let q=G.action&&G.action();q&&typeof q.then=="function"&&q.catch(()=>{})}catch{}z()}}}let s={live:"adminNavGroupLive",overlay:"adminNavGroupLive",polls:"adminNavGroupLive",moderation:"adminNavGroupLive",viewer:"adminNavGroupAppearance",effects:"adminNavGroupAppearance",assets:"adminNavGroupAppearance",widgets:"adminNavGroupAppearance",system:"adminNavGroupSystem",history:"adminNavGroupSystem"};function t(G){return Object.entries(f()).map(([q,h])=>{let S=Math.max(d(h.title,G),d(q,G)),U=s[q];return{type:"route",route:q,label:h.title,sub:U?ServerI18n.t(U):"",score:S}}).filter(q=>q.score>=0)}function o(G){let q=f()[G];if(!q)return"";let h="adminRouteTitle_"+G,S=ServerI18n.t(h);return S!==h?S:q.title}function u(G){return p.map(q=>{let h=q.labelKey?ServerI18n.t(q.labelKey):q.label;return{type:"setting",route:q.route,tab:q.tab,section:q.section,label:o(q.route.split("/")[0])?`${o(q.route.split("/")[0])} \u203A ${h}`:h,sub:"",score:d(h,G)}}).filter(q=>q.score>=0)}function r(G){return C?(C.records||[]).map(h=>{let S=h.text||h.message||"",U=h.nickname||h.user||"guest",H=(h.timestamp||"").slice(11,19)||"\u2014",W=(h.fingerprint||h.fp||"").slice(0,8);return{type:"message",label:`${S}  \xB7  @${U}`,sub:W?`${H} \xB7 fp:${W}`:H,score:Math.max(d(S,G),d(U,G))}}).filter(h=>h.score>=0):[]}function e(G){if(!P)return[];let q=P.records||[],h=P.active||"";return q.map(S=>{let U=S.label||S.display_name||S.name||"",H=S.description||ServerI18n.t("cmdkThemeDefaultDesc"),W=S.name===h;return{type:"theme",id:S.name,label:W?ServerI18n.t("cmdkThemeActive",{name:U}):U,sub:H,score:Math.max(d(U,G),d(S.name||"",G),d(H,G))}}).filter(S=>S.score>=0)}function n(G){return A.map(q=>{let h=ServerI18n.t(q.labelKey),S=q.subKey?ServerI18n.t(q.subKey):q.sub;return{type:"action",id:q.id,label:h,sub:S,action:q.action,score:Math.max(d(h,G),d(q.id,G),d(S,G))}}).filter(q=>q.score>=0)}function a(G){return x?(x.records||[]).map(h=>{let S=h.fingerprint||h.fp||h.id||"",U=h.ip||h.last_ip||"",H=h.nickname||"";return{type:"user",label:H?`@${H}  \xB7  ${S.slice(0,12)}\u2026`:`${S.slice(0,12)}\u2026`,sub:`user \xB7 ${U||ServerI18n.t("cmdkIpUnknown")}`,score:Math.max(d(S,G),d(U,G),d(H,G))}}).filter(h=>h.score>=0):[]}async function m(){let G=Date.now(),q=[];(!C||G-C.at>k)&&q.push(fetch("/admin/history?hours=24&limit=50",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{C={at:G,records:h&&h.records||[]}}).catch(()=>{C={at:G,records:[]}})),(!x||G-x.at>k)&&q.push(fetch("/admin/fingerprints?limit=50",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{x={at:G,records:h&&h.records||[]}}).catch(()=>{x={at:G,records:[]}})),(!P||G-P.at>k)&&q.push(fetch("/admin/themes",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{P={at:G,records:h&&h.themes||[],active:h&&h.active||""}}).catch(()=>{P={at:G,records:[],active:""}})),q.length&&await Promise.all(q)}let B={actions:5,pages:5,messages:4};async function I(){await m();let G=y.trim(),q={action:n(G),route:t(G),setting:u(G),theme:e(G),message:r(G),user:a(G)};g=[],R=[],_.forEach(h=>{let S=h.types.reduce((U,H)=>U.concat(q[H]||[]),[]).sort((U,H)=>H.score-U.score).slice(0,B[h.id]||5);S.length&&(R.push({id:h.id,labelKey:h.labelKey,from:g.length,count:S.length}),g=g.concat(S))}),E=0,F()}function F(){if(!g.length){T.innerHTML=`<li class="admin-cmdk-empty">${ServerI18n.t("cmdkEmptyResults")}</li>`;return}let G=[];R.forEach(q=>{G.push(`<li class="admin-cmdk-group" role="presentation">${b(ServerI18n.t(q.labelKey))}</li>`);for(let h=q.from;h<q.from+q.count;h++){let S=g[h],U=h===E;G.push(`
        <li class="admin-cmdk-row ${U?"is-active":""}"
            data-cmdk-idx="${h}" role="option" aria-selected="${U}">
          <span class="admin-cmdk-label">${b(S.label)}</span>
          <span class="admin-cmdk-sub">${b(S.sub||"")}</span>
          <span class="admin-cmdk-shortcut" aria-hidden="true">${U?"\u21B5":""}</span>
        </li>`)}}),T.innerHTML=G.join("")}function K(){M||w(),M.removeAttribute("hidden"),M.setAttribute("aria-hidden","false"),M.classList.add("is-open"),y="",D.value="",I(),setTimeout(()=>D.focus(),20)}function z(){M&&(M.setAttribute("hidden",""),M.setAttribute("aria-hidden","true"),M.classList.remove("is-open"))}function se(){return!!(M&&!M.hasAttribute("hidden"))}window.AdminCommandPalette={open:K,close:z,isOpen:se,toggle:()=>se()?z():K()}})()});var gn=ge(()=>{(function(){"use strict";let c="sec-sessions-overview";var f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},p={sessions:[],total:0,exportId:null,exportFormat:"csv",exportPii:!1,loading:!0};function _(i){if(i=Number(i)||0,i<=0)return"\u2014";var s=Math.floor(i/3600),t=Math.floor(i%3600/60),o=i%60;return s>0?s+"h "+t+"m":t>0?t+"m":o+"s"}function N(i){if(!i)return"\u2014";try{var s=typeof i=="number"?new Date(i<1e12?i*1e3:i):new Date(i);return s.toLocaleString(ServerI18n.dateLocale(),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return String(i)}}function $(){return'<div id="'+c+'" class="admin-sessions-page hud-page-stack lg:col-span-2" data-tpl="B"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("adminRouteTitle_sessions")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("sessionsPageNote")+'</p></div><form action="/admin/history/export" method="get" class="admin-ui-card"><label>'+ServerI18n.t("historyExportHours")+' <input class="admin-ui-input" type="number" name="hours" min="1" max="168" value="24" required></label> <select class="admin-ui-input" name="format" aria-label="'+ServerI18n.t("historyFileFormat")+'"><option value="csv">CSV</option><option value="json">JSON</option><option value="srt">SRT</option></select> <button class="admin-ui-action" type="submit">'+ServerI18n.t("backupDownloadBtn")+'</button></form><div class="admin-sessions-table" id="admin-sessions-table-body"></div><div class="admin-sx-export" data-sessions-export hidden></div></div>'}function L(){return'<div class="admin-sessions-th"><span>'+f(ServerI18n.t("sessionsColSession"))+"</span><span>"+f(ServerI18n.t("sessionsColMessages"))+"</span><span>"+f(ServerI18n.t("sessionsColViewers"))+"</span><span>"+f(ServerI18n.t("sessionsLabelDuration"))+"</span><span></span></div>"}function A(i){return i.name||ServerI18n.t("sessionsFallbackName",{id:(i.id||"").slice(0,12)})}function M(){var i=document.getElementById("admin-sessions-table-body");if(i){if(p.loading){window.AdminSkeletons?(i.innerHTML="",i.appendChild(window.AdminSkeletons.listRows({rows:5}))):i.innerHTML='<div class="admin-sessions-loading">'+ServerI18n.t("sessionsLoadingText")+"</div>";return}if(!p.sessions.length){i.innerHTML="";var s=window.AdminEmpty.render("sessions");s.dataset.emptyKind="sessions",i.appendChild(s);return}var t=p.sessions.map(function(o){var u=f(o.id||"");return'<div class="admin-sessions-tr'+(o.is_live?" is-live":"")+'" data-session-id="'+u+'" role="button" tabindex="0"><span class="admin-sessions-td-name">'+(o.is_live?'<span class="admin-sessions-livedot" aria-hidden="true"></span>':"")+f(A(o))+'<span class="admin-sessions-td-sub">'+f(N(o.started_at))+'</span></span><span class="admin-sessions-td-num">'+E(o.msg_count)+'</span><span class="admin-sessions-td-num">'+E(o.viewer_count)+'</span><span class="admin-sessions-td-num">'+f(_(o.duration_s))+'</span><button type="button" class="admin-sessions-export-btn" data-sessions-export-open="'+u+'">'+f(ServerI18n.t("sessionsExportBtn"))+" \u203A</button></div>"}).join("");i.innerHTML=L()+t}}var D=[{id:"csv",labelKey:"sessionsExportFmtCsv"},{id:"json",labelKey:"sessionsExportFmtJson"},{id:"srt",labelKey:"sessionsExportFmtSrt"}];function T(){var i=document.querySelector("[data-sessions-export]");if(i){if(!p.exportId){i.hidden=!0,i.innerHTML="";return}var s=p.sessions.find(function(o){return o.id===p.exportId});if(!s){p.exportId=null,i.hidden=!0,i.innerHTML="";return}var t=D.map(function(o){return'<button type="button" class="admin-sx-export__seg'+(o.id===p.exportFormat?" is-active":"")+'" data-sessions-export-fmt="'+o.id+'" aria-pressed="'+(o.id===p.exportFormat?"true":"false")+'">'+f(ServerI18n.t(o.labelKey))+"</button>"}).join("");i.hidden=!1,i.innerHTML='<div class="admin-sx-export__head"><h3 class="admin-sx-export__title">'+f(ServerI18n.t("sessionsExportTitle",{name:A(s)}))+'</h3><button type="button" class="admin-sx-export__close" data-sessions-export-close aria-label="'+f(ServerI18n.t("close"))+'">\xD7</button></div><div class="admin-sx-export__segs" role="group">'+t+'</div><label class="admin-sx-export__pii"><input type="checkbox" data-sessions-export-pii'+(p.exportPii?" checked":"")+' /><span><span class="admin-sx-export__pii-label">'+f(ServerI18n.t("sessionsExportPii"))+'</span><span class="admin-sx-export__pii-warn">'+f(ServerI18n.t("sessionsExportPiiWarn"))+'</span></span></label><div class="admin-sx-export__actions"><button type="button" class="admin-sx-export__secondary" data-sessions-replay>'+f(ServerI18n.t("sessionsReplayBtn"))+'</button><button type="button" class="admin-sx-export__primary" data-sessions-download>'+f(ServerI18n.t("sessionsDownloadBtn",{fmt:p.exportFormat.toUpperCase()}))+"</button></div>"}}function y(){if(p.exportId){var i="/admin/sessions/"+encodeURIComponent(p.exportId)+"/export?format="+encodeURIComponent(p.exportFormat)+"&include_pii="+(p.exportPii?"1":"0"),s=document.createElement("a");s.href=i,s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}}async function g(){var i=p.exportId;if(i)try{var s=await fetch("/admin/sessions/"+encodeURIComponent(i)+"/export?format=json",{credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status);var t=await s.json(),o=(t.records||[]).slice(0,500);if(!o.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}var u=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:o,speedMultiplier:1})});if(u.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!u.ok)throw new Error("HTTP "+u.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0),window.AdminReplayControls&&window.AdminReplayControls.notifyStarted()}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function R(){M(),T()}function E(i){return i==null||i===""||!isFinite(Number(i))?"\u2014":Number(i).toLocaleString()}function C(i){return i==null||i===""?NaN:typeof i=="number"?i*1e3:Date.parse(i)}function x(i){var s=Date.now(),t=i.filter(function(o){return o._explicit&&o.msg_count!=null}).map(function(o){var u=C(o.started_at),r=o.ended_at==null?s:C(o.ended_at);return[u,isNaN(r)?s:r]}).filter(function(o){return!isNaN(o[0])});return i.filter(function(o){if(o._explicit)return!0;var u=C(o.started_at),r=C(o.ended_at);return isNaN(u)?!0:(isNaN(r)&&(r=u),!t.some(function(e){return u<=e[1]&&r>=e[0]}))})}async function P(){p.loading=!0,M();try{var[i,s]=await Promise.all([fetch("/admin/session/archive?limit=100",{credentials:"same-origin"}),fetch("/admin/sessions?hours=168",{credentials:"same-origin"})]),t=[],o=[];if(i.ok){var u=await i.json();t=Array.isArray(u.sessions)?u.sessions:[],t.forEach(function(I){I._explicit=!0})}if(s.ok){var r=await s.json();o=Array.isArray(r.sessions)?r.sessions:[]}var e=t.slice(),n=new Set(t.map(function(I){return I.id}));o.forEach(function(I){n.has(I.id)||e.push(I)}),e.sort(function(I,F){return(C(F.started_at)||0)-(C(I.started_at)||0)});try{var a=await fetch("/admin/session/current",{credentials:"same-origin"});if(a.ok){var m=await a.json();if(m.status==="live"){var B=Object.assign({},m,{id:m.id,ended_at:null,is_live:!0,msg_count:m.message_count,viewer_count:m.viewer_count,duration_s:m.started_at?Math.max(0,Math.floor(Date.now()/1e3-Number(m.started_at))):null,_explicit:!0});e.unshift(B)}}}catch{}e=x(e),p.sessions=e,p.total=e.length}catch(I){console.error("[admin-sessions] fetch error:",I),p.sessions=[],p.total=0,window.showToast&&window.showToast(ServerI18n.t("sessionsToastLoadFailed",{msg:I.message||""}),!1)}finally{p.loading=!1,R()}}function k(i){i&&(window.location.hash="#/session-detail?id="+encodeURIComponent(i))}function b(i){p.exportId=i,T();var s=document.querySelector("[data-sessions-export]");s&&s.scrollIntoView({block:"nearest"})}function d(){var i=document.getElementById(c);i&&(i.addEventListener("click",function(s){var t=s.target.closest("[data-sessions-export-open]");if(t){s.stopPropagation(),b(t.dataset.sessionsExportOpen);return}if(s.target.closest("[data-sessions-export-close]")){p.exportId=null,T();return}var o=s.target.closest("[data-sessions-export-fmt]");if(o){p.exportFormat=o.dataset.sessionsExportFmt,T();return}if(s.target.closest("[data-sessions-replay]")){g();return}if(s.target.closest("[data-sessions-download]")){y();return}var u=s.target.closest(".admin-sessions-tr");u&&k(u.dataset.sessionId||null)}),i.addEventListener("change",function(s){var t=s.target.closest("[data-sessions-export-pii]");t&&(p.exportPii=!!t.checked)}),i.addEventListener("keydown",function(s){if(!(s.key!=="Enter"&&s.key!==" ")){var t=s.target.closest(".admin-sessions-tr");t&&(s.preventDefault(),k(t.dataset.sessionId||null))}}))}function w(){let i=document.getElementById(c);if(!i)return;let s=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf==="sessions";i.style.display=s?"":"none",s&&!i.dataset.active&&P(),i.dataset.active=s?"1":""}function v(){let i=document.getElementById("settings-grid");!i||document.getElementById(c)||(i.insertAdjacentHTML("beforeend",$()),d(),w())}function l(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",v),document.addEventListener("admin-route-applied",w),v())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",l):l()})()});var yn=ge(()=>{(function(){"use strict";let c="sec-session-detail-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(q){return String(q).replace(/[&<>"']/g,function(h){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[h]})},p={sessionId:null,session:null,records:[],density:[],loading:!1,error:null,msgQuery:"",msgFilter:"all",annotations:[],activeAnnId:null,hoverTsMs:null},_=!1,N={highlight:{icon:"\u2605",color:"var(--color-primary)",label:"HIGHLIGHT",shape:"star"},vote:{icon:"\u22B7",color:"var(--hud-amber)",label:"VOTE",shape:"circle"},note:{icon:"\u25CF",color:"var(--color-text-muted)",label:"NOTE",shape:"circle"},warning:{icon:"!",color:"var(--hud-crimson)",label:"WARNING",shape:"square"}};function $(){let q=window.location.hash||"",h=q.indexOf("?");if(h===-1)return null;let S=q.slice(h+1);return new URLSearchParams(S).get("id")||null}function L(q){if(!q)return"\u2014";try{let h=new Date(typeof q=="number"&&q<1e12?q*1e3:q);if(isNaN(h.getTime()))return String(q);let S=U=>String(U).padStart(2,"0");return`${h.getFullYear()}-${S(h.getMonth()+1)}-${S(h.getDate())} ${S(h.getHours())}:${S(h.getMinutes())}:${S(h.getSeconds())}`}catch{return String(q)}}function A(q){if(!q||q<0)return"\u2014";let h=Math.round(Number(q)),S=Math.floor(h/3600),U=Math.floor(h%3600/60),H=h%60;return S>0?`${S}h ${U}m ${H}s`:U>0?`${U}m ${H}s`:`${H}s`}function M(q,h){if(!q||!h)return"";try{let S=Math.max(0,Math.round((new Date(q)-new Date(h))/1e3)),U=Math.floor(S/60),H=S%60;return`+${String(U).padStart(2,"0")}:${String(H).padStart(2,"0")}`}catch{return""}}function D(q){let h=Number(q);return isNaN(h)?"\u2014":h.toLocaleString()}function T(q){if(!q)return"#64748b";let h=0;for(let U=0;U<q.length;U++)h=h*31+q.charCodeAt(U)>>>0;return`hsl(${h%360}, 60%, 60%)`}function y(){return`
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
    `}async function g(q){if(!q){k(ServerI18n.t("sessionDetailErrMissingId"));return}P(!0);try{let h=await fetch(`/admin/sessions/${encodeURIComponent(q)}`,{credentials:"same-origin"});if(h.status===404&&(h=await fetch(`/admin/session/archive/${encodeURIComponent(q)}`,{credentials:"same-origin"})),!h.ok)throw new Error(`HTTP ${h.status}`);let S=await h.json();p.session=S.session||null,p.records=S.records||[],p.density=S.density||[],P(!1),i(),R()}catch(h){P(!1),k(ServerI18n.t("sessionDetailErrLoadFailed",{msg:h.message||ServerI18n.t("sessionDetailUnknownError")}))}}async function R(){if(p.sessionId)try{let q=await fetch(`/admin/replay/annotations?session_id=${encodeURIComponent(p.sessionId)}`,{credentials:"same-origin"});if(!q.ok)return;let h=await q.json();p.annotations=Array.isArray(h.annotations)?h.annotations:[],e()}catch{}}function E(){let q=p.session;if(!q)return 0;if(q.duration_s)return Math.round(q.duration_s*1e3);if(q.duration)return Math.round(q.duration*1e3);let h=q.started_at||q.start_time,S=q.ended_at||q.end_time;if(h&&S)try{return Math.max(0,new Date(S)-new Date(h))}catch{return 0}return p.density&&p.density.length?p.density.length*60*1e3:0}function C(q){let h=Date.parse(q||0);if(Number.isNaN(h))return"\u2014";let S=new Date(h),U=H=>String(H).padStart(2,"0");return`${U(S.getHours())}:${U(S.getMinutes())}:${U(S.getSeconds())}`}function x(q){let h=Math.floor(q/1e3),S=Math.floor(h/3600),U=Math.floor(h%3600/60),H=h%60,W=Z=>String(Z).padStart(2,"0");return S>0?`${W(S)}:${W(U)}:${W(H)}`:`${W(U)}:${W(H)}`}function P(q){p.loading=q;let h=document.querySelector("[data-sd-loading]"),S=document.querySelector("[data-sd-error]");h&&(h.hidden=!q),S&&q&&(S.hidden=!0);let U=document.querySelector("[data-sd-timeline-wrap]");if(U&&window.AdminSkeletons){let H=U.querySelector("[data-sd-timeline-skel]");q?(U.hidden=!1,H||(H=window.AdminSkeletons.chart(),H.setAttribute("data-sd-timeline-skel","1"),U.appendChild(H))):H&&H.remove()}}function k(q){p.error=q;let h=document.querySelector("[data-sd-error]"),S=document.querySelector("[data-sd-error-msg]");h&&(h.hidden=!1),S&&(S.textContent=q),["data-sd-session-header","data-sd-kpis","data-sd-timeline-wrap","data-sd-msgs-wrap"].forEach(function(U){let H=document.querySelector(`[${U}]`);H&&(H.hidden=!0)})}function b(){return(p.session&&Array.isArray(p.session.questions)?p.session.questions.slice():[]).sort(function(h,S){return(S.votes||0)+(S.copies||0)-((h.votes||0)+(h.copies||0))})}function d(){let q=p.session||{},h=Array.isArray(q.polls)?q.polls:[],S=document.querySelector("[data-sd-polls]"),U=document.querySelector("[data-sd-polls-list]");S&&U&&(S.hidden=h.length===0,U.innerHTML=h.map(function(ae){return(ae.questions||[]).map(function(le){let ue=le.total_votes||0,Ie=Math.max.apply(null,(le.options||[]).map(function(ke){return ke.count||0}).concat([0]));return'<div class="admin-sd-poll"><div class="admin-sd-poll-q">'+f(le.text||"")+'<span class="admin-sd-poll-total">'+f(ServerI18n.t("sessionDetailPollVotes",{n:ue}))+"</span></div>"+(le.options||[]).map(function(ke){let xe=ue?Math.round((ke.count||0)*100/ue):0;return'<div class="admin-sd-poll-opt'+(ue&&(ke.count||0)===Ie?" is-lead":"")+'"><span class="admin-sd-poll-key">'+f(ke.key||"")+'</span><span class="admin-sd-poll-text">'+f(ke.text||"")+'</span><span class="admin-sd-poll-bar" aria-hidden="true"><span style="width:'+xe+'%"></span></span><span class="admin-sd-poll-num">'+(ke.count||0)+'<span class="admin-sd-poll-pct">'+xe+"%</span></span></div>"}).join("")+"</div>"}).join("")}).join(""));let H=b(),W=document.querySelector("[data-sd-questions]"),Z=document.querySelector("[data-sd-questions-list]"),ee=document.querySelector("[data-sd-questions-title]");W&&Z&&(W.hidden=H.length===0,ee&&(ee.textContent=ServerI18n.t("sessionDetailQuestionsTitle",{n:H.length})),Z.innerHTML=H.map(function(ae){let le=[ServerI18n.t("sessionDetailQuestionAsked",{n:ae.copies||1})];return ae.votes&&le.push(ServerI18n.t("sessionDetailQuestionVotes",{n:ae.votes})),ae.state==="answered"&&le.push(ServerI18n.t("sessionDetailQuestionAnswered")),'<li class="admin-sd-qa'+(ae.state==="answered"?" is-answered":"")+'"><span class="admin-sd-qa-text">'+f(ae.text||"")+'</span><span class="admin-sd-qa-meta">'+le.map(function(ue){return"<span>"+f(ue)+"</span>"}).join("")+"</span></li>"}).join(""))}function w(q,h){let S=window.AdminUtils&&window.AdminUtils.csvCell||function(W){let Z=String(W??"");return/[",\n]/.test(Z)?'"'+Z.replace(/"/g,'""')+'"':Z},U="\uFEFF"+h.map(function(W){return W.map(S).join(",")}).join(`
`),H=document.createElement("a");H.href=URL.createObjectURL(new Blob([U],{type:"text/csv;charset=utf-8"})),H.download=q,document.body.appendChild(H),H.click(),H.remove(),setTimeout(function(){URL.revokeObjectURL(H.href)},1e3)}function v(){let q=p.session||{},h=[["poll","question","key","option","votes","percent"]];(q.polls||[]).forEach(function(S,U){(S.questions||[]).forEach(function(H){(H.options||[]).forEach(function(W){let Z=H.total_votes?Math.round((W.count||0)*100/H.total_votes):0;h.push([U+1,H.text,W.key,W.text,W.count||0,Z])})})}),w((q.id||"session")+"-polls.csv",h)}function l(){let q=p.session||{},h=[["question","asked","upvotes","state","source"]];b().forEach(function(S){h.push([S.text,S.copies||1,S.votes||0,S.state||"",S.source||""])}),w((q.id||"session")+"-questions.csv",h)}function i(){s(),t(),d(),o(),r(),e();let q=document.querySelector("[data-sd-error]");q&&(q.hidden=!0)}function s(){let q=p.session,h=document.querySelector("[data-sd-session-header]");if(!h)return;h.hidden=!1;let S=document.querySelector("[data-sd-session-id]"),U=document.querySelector("[data-sd-meta-start]"),H=document.querySelector("[data-sd-meta-duration]"),W=document.querySelector("[data-sd-title]"),Z=q&&(q.session_id||q.id)||p.sessionId||"\u2014";S&&(S.textContent=q&&q.name||Z),U&&(U.textContent=L(q&&(q.started_at||q.start_time))),H&&(H.textContent=A(q&&(q.duration_s||q.duration))),W&&(W.textContent=ServerI18n.t("sessionDetailTitleWithId",{id:String(Z).slice(-8)}))}function t(){let q=p.session;if(!q)return;let h=document.querySelector("[data-sd-kpis]");h&&(h.hidden=!1);let S=function(Z,ee,ae){let le=document.querySelector(`[data-sd-stat="${Z}"]`);le&&(le.textContent=ee);let ue=document.querySelector(`[data-sd-stat-sub="${Z}"]`);ue&&(ue.textContent=ae||"")};S("msg_count",D(q.msg_count)),S("viewer_count",D(q.viewer_count));let U=Array.isArray(p.density)?p.density:[];if(U.length){let Z=0,ee=0;U.forEach(function(ue,Ie){ue>Z&&(Z=ue,ee=Ie)});let ae=Date.parse(q.started_at||q.start_time||0),le="";if(!Number.isNaN(ae)){let ue=new Date(ae+ee*6e4),Ie=ke=>String(ke).padStart(2,"0");le=`${Ie(ue.getHours())}:${Ie(ue.getMinutes())}`}S("peak",D(Z),le)}else S("peak","\u2014","");let H=Number(q.blocked_count)||0;S("blocked",D(H));let W=document.querySelector("[data-sd-blocked-btn]");W&&(W.textContent=ServerI18n.t("sessionDetailStatBlocked")+(H?" "+H:""),W.disabled=H===0)}function o(){let q=document.querySelector("[data-sd-timeline-wrap]"),h=document.querySelector("[data-sd-timeline]"),S=document.querySelector("[data-sd-timeline-axis]"),U=document.querySelector("[data-sd-peak-label]");if(!q||!h||!S)return;let H=p.density;if(!H||H.length===0){q.hidden=!0;return}q.hidden=!1;let W=Math.max(1,...H),Z=0;H.forEach(function(ke,xe){ke>H[Z]&&(Z=xe)});let ee=H.map(function(ke,xe){let X=Math.max(2,Math.round(ke/W*100));return`<div class="admin-sd-bar${xe===Z?" is-peak":""}" style="height:${X}%" title="${ServerI18n.t("sessionDetailBarTitle",{count:ke,minute:xe+1})}" aria-label="${ServerI18n.t("sessionDetailBarAriaLabel",{count:ke})}"></div>`}).join("");h.innerHTML=ee;let ae=p.session,le=L(ae&&(ae.started_at||ae.start_time)).slice(11,16)||"00:00",ue=L(ae&&(ae.ended_at||ae.end_time)).slice(11,16)||"",Ie=H.length>2?`+${Math.round(H.length/2)}min`:"";S.innerHTML=`
      <span class="admin-sd-axis-label">${f(le)}</span>
      <span class="admin-sd-axis-label" style="text-align:center">${f(Ie)}</span>
      <span class="admin-sd-axis-label" style="text-align:right">${f(ue)}</span>
    `,U&&(U.textContent=ServerI18n.t("sessionDetailPeakLabel",{count:H[Z],minute:Z}))}function u(){let q=(p.msgQuery||"").trim().toLowerCase();return p.records.filter(function(h){let S=(h.status||"shown")==="blocked";return p.msgFilter==="blocked"&&!S?!1:q?String(h.text||"").toLowerCase().indexOf(q)!==-1||String(h.nickname||"").toLowerCase().indexOf(q)!==-1:!0})}function r(){let q=document.querySelector("[data-sd-msgs-wrap]"),h=document.querySelector("[data-sd-msgs-list]");if(!q||!h)return;if(!p.records.length){q.hidden=!0;return}q.hidden=!1;let S=u().slice(0,300);if(!S.length){h.innerHTML='<div class="admin-sd-msgs-empty">'+f(ServerI18n.t("sessionDetailNoMatch"))+"</div>";return}h.innerHTML=S.map(function(U){let H=(U.status||"shown")==="blocked",W=T(U.fingerprint||U.fp||""),Z=C(U.timestamp||U.created_at),ee=String(U.nickname||"").trim();return`
        <div class="admin-sd-msg-row${H?" is-blocked":""}">
          <span class="admin-sd-msg-time">${f(Z)}</span>
          <span class="admin-sd-msg-dot" style="background:${W}" aria-hidden="true"></span>
          <span class="admin-sd-msg-text">${f(U.text||"")}</span>
          <span class="admin-sd-msg-status">
            ${f(ServerI18n.t("deliveryStatus_"+(U.status||"shown")))}
            ${U.delivery_reason?`<span class="admin-sd-msg-rule">${f(ServerI18n.t("deliveryReason_"+U.delivery_reason))}</span>`:""}
            ${H&&U.blockedBy?`<span class="admin-sd-msg-rule">${f(ServerI18n.t("sessionDetailBlockedBy",{rule:U.blockedBy}))}</span>`:""}
          </span>
          <span class="admin-sd-msg-nick">${f(ee||ServerI18n.t("audienceAnonymous"))}</span>
        </div>`}).join("")}function e(){let q=p.annotations||[],h=E(),S=document.querySelector("[data-sd-ann-count]");S&&(S.textContent=q.length?`${q.length} ANNOTATIONS`:"");let U=document.querySelector("[data-sd-ann-head]");U&&(U.textContent=q.length?`ANNOTATIONS \xB7 ${q.length}`:"ANNOTATIONS");let H=document.querySelector("[data-sd-ann-layer]");H&&(!h||q.length===0?H.innerHTML="":H.innerHTML=q.map(function(ee){let ae=N[ee.label]||N.note,le=Math.min(100,Math.max(0,ee.ts_ms/h*100)),ue=ee.id===p.activeAnnId;return`
            <button type="button"
              class="admin-sd-ann-marker is-shape-${ae.shape}${ue?" is-active":""}"
              data-sd-ann-marker="${f(ee.id)}"
              style="left:${le.toFixed(2)}%;--ann-color:${ae.color}"
              title="${f(ae.label)} \xB7 ${x(ee.ts_ms)}"
              aria-label="${f(ae.label)} at ${x(ee.ts_ms)}: ${f(ee.note||"")}">
              ${ae.shape==="square"?'<span class="admin-sd-ann-marker-glyph">!</span>':""}
              ${ue?`<span class="admin-sd-ann-tip"><span style="color:${ae.color}">${ae.icon}</span> ${f((ee.note||"").slice(0,40))}${(ee.note||"").length>40?"\u2026":""}</span>`:""}
            </button>`}).join(""));let W=document.querySelector("[data-sd-ann-legend]");W&&(W.innerHTML=Object.keys(N).map(function(ee){let ae=N[ee],le=ae.shape==="square"?"2px":ae.shape==="star"?"0":"50%";return`<span class="admin-sd-ann-legend-item">
          <span class="admin-sd-ann-legend-dot" style="background:${ae.color};border-radius:${le}"></span>
          <span class="admin-sd-ann-legend-label">${ae.label}</span>
        </span>`}).join(""));let Z=document.querySelector("[data-sd-ann-list]");if(Z){if(q.length===0){Z.innerHTML="";let ee=window.AdminEmpty.renderCustom({icon:"\u25C6",title:ServerI18n.t("sessionDetailAnnEmptyTitle"),desc:ServerI18n.t("sessionDetailAnnEmptyDesc")});ee.dataset.emptyKind="session-annotations",Z.appendChild(ee);return}Z.innerHTML=q.map(function(ee){let ae=N[ee.label]||N.note,le=ee.id===p.activeAnnId,Ie=(ee.note||"").length>80?(ee.note||"").slice(0,80)+"\u2026":ee.note||"";return`
        <div class="admin-sd-ann-row${le?" is-active":""}" data-sd-ann-row="${f(ee.id)}">
          <span class="admin-sd-ann-ts" style="color:${ae.color}">${x(ee.ts_ms)}</span>
          <span class="admin-sd-ann-chip" style="--ann-color:${ae.color}">${ae.icon} ${ae.label}</span>
          <span class="admin-sd-ann-note">${f(Ie)}</span>
          <button type="button" class="admin-sd-ann-del" data-sd-ann-del="${f(ee.id)}" aria-label="${ServerI18n.t("sessionDetailAnnDeleteAria")}" title="${ServerI18n.t("sessionDetailAnnDeleteTitle")}">\u{1F5D1}</button>
        </div>`}).join("")}}function n(q){if(!p.sessionId)return;let h=window.HudConfirm;if(!h){let ae=window.prompt(ServerI18n.t("sessionDetailPromptFallback",{time:x(q)}),"");ae!=null&&ae.trim()&&a(q,"note",ae.trim());return}let U="highlight",H="",W=document.createElement("div");W.className="admin-sd-ann-modal-body",W.innerHTML=`
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlTime")}</div>
        <div class="admin-sd-ann-modal-time">${x(q)}</div>
        <div class="admin-sd-ann-modal-hint">${ServerI18n.t("sdAnnPrefilled")}</div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlLabel")}</div>
        <div class="admin-sd-ann-modal-labels" data-ann-modal-labels>
          ${Object.keys(N).map(function(ae){let le=N[ae];return`
              <button type="button" class="admin-sd-ann-modal-lbl${ae==="highlight"?" is-active":""}"
                data-ann-label="${ae}" style="--ann-color:${le.color}">
                <span class="admin-sd-ann-modal-lbl-icon">${le.icon}</span>
                <span class="admin-sd-ann-modal-lbl-text">${le.label}</span>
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
      </div>`,W.addEventListener("click",function(ae){let le=ae.target.closest("[data-ann-label]");le&&(U=le.dataset.annLabel,W.querySelectorAll(".admin-sd-ann-modal-lbl").forEach(function(ue){ue.classList.toggle("is-active",ue===le)}))});let Z=W.querySelector("[data-ann-modal-note]"),ee=W.querySelector("[data-ann-modal-counter]");Z.addEventListener("input",function(){H=Z.value,ee.textContent=`${H.length} / 280`}),setTimeout(function(){Z&&Z.focus()},50),h.open({icon:"\u25C6",title:ServerI18n.t("sessionDetailAddAnnotationModalTitle"),subtitle:ServerI18n.t("cfmSubAddAnnotation"),severity:"info",confirmLabel:ServerI18n.t("sessionDetailConfirmAdd"),cancelLabel:ServerI18n.t("cancel"),body:W,width:460}).then(function(ae){ae&&a(q,U,Z.value.trim())})}async function a(q,h,S){if(p.sessionId)try{let U=await(window.csrfFetch||fetch)("/admin/replay/annotations",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({session_id:p.sessionId,ts_ms:Math.max(0,Math.round(q)),label:h||"note",note:S||""})});if(!U.ok)throw new Error(`HTTP ${U.status}`);let H=await U.json();H.annotation&&(p.annotations.push(H.annotation),p.annotations.sort(function(W,Z){return W.ts_ms-Z.ts_ms}),p.activeAnnId=H.annotation.id,e(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastAdded"),!0))}catch(U){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrAddFailed",{msg:U.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}async function m(q){if(q)try{let h=await(window.csrfFetch||fetch)(`/admin/replay/annotations/${encodeURIComponent(q)}`,{method:"DELETE",credentials:"same-origin"});if(!h.ok)throw new Error(`HTTP ${h.status}`);p.annotations=p.annotations.filter(function(S){return S.id!==q}),p.activeAnnId===q&&(p.activeAnnId=null),e(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastDeleted"),!0)}catch(h){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrDeleteFailed",{msg:h.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}function B(q){let h=document.querySelector("[data-sd-timeline-inner]"),S=document.querySelector("[data-sd-ann-hover]");if(!h||!S)return;let U=h.getBoundingClientRect();if(!U.width)return;let H=q.clientX-U.left,W=Math.min(1,Math.max(0,H/U.width)),Z=E();if(!Z){S.hidden=!0;return}let ee=Math.round(W*Z);p.hoverTsMs=ee,S.hidden=!1,S.style.left=`${(W*100).toFixed(2)}%`,S.textContent=ServerI18n.t("sessionDetailHoverAddCta",{time:x(ee)})}function I(){let q=document.querySelector("[data-sd-ann-hover]");q&&(q.hidden=!0),p.hoverTsMs=null}function F(q){if(q.target.closest("[data-sd-ann-marker]"))return;let h=document.querySelector("[data-sd-timeline-inner]");if(!h)return;let S=h.getBoundingClientRect();if(!S.width)return;let U=q.clientX-S.left,H=Math.min(1,Math.max(0,U/S.width)),W=E();W&&n(Math.round(H*W))}async function K(){if(p.sessionId)try{let q=p.records.slice(0,500);if(!q.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}let h=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:q,speedMultiplier:1})});if(h.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!h.ok)throw new Error("HTTP "+h.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function z(q,h){if(q==="export-polls")v();else if(q==="export-questions")l();else if(q==="back")window.location.hash="#/history/sessions";else if(q==="retry")p.sessionId&&g(p.sessionId);else if(q==="export"){if(!p.sessionId)return;let S=document.createElement("a");S.href="/admin/sessions/"+encodeURIComponent(p.sessionId)+"/export?format=csv",S.rel="noopener",document.body.appendChild(S),S.click(),S.remove()}else if(q==="replay")K();else if(q==="add-annotation"){let S=E(),U=p.hoverTsMs!=null?p.hoverTsMs:Math.round(S/2);n(U)}}function se(){if((window.location.hash||"").indexOf("/session-detail")===-1)return;let h=$();if(!h){p.sessionId=null,k(ServerI18n.t("sessionDetailErrNoSessionSelected"));return}p.sessionId=h,g(h)}function G(){let q=document.getElementById("settings-grid");if(!q)return;let h=document.getElementById(c);h||(q.insertAdjacentHTML("beforeend",y()),h=document.getElementById(c),e()),h&&h.dataset.sdBound!=="1"&&(h.dataset.sdBound="1",h.addEventListener("click",function(S){let U=S.target.closest("[data-sd-ann-del]");if(U){S.stopPropagation(),m(U.dataset.sdAnnDel);return}let H=S.target.closest("[data-sd-ann-marker]");if(H){S.stopPropagation(),p.activeAnnId=H.dataset.sdAnnMarker,e();let le=document.querySelector(`[data-sd-ann-row="${p.activeAnnId}"]`);le&&le.scrollIntoView&&le.scrollIntoView({block:"nearest",behavior:"smooth"});return}let W=S.target.closest("[data-sd-ann-row]");if(W){p.activeAnnId=W.dataset.sdAnnRow,e();return}if(S.target.closest("[data-sd-timeline-inner]")){F(S);return}let ee=S.target.closest("[data-sd-action]");if(ee){S.preventDefault(),z(ee.dataset.sdAction,ee);return}let ae=S.target.closest("[data-sd-filter]");ae&&(p.msgFilter=ae.dataset.sdFilter,h.querySelectorAll("[data-sd-filter]").forEach(function(le){le.classList.toggle("is-active",le===ae)}),r())}),h.addEventListener("input",function(S){let U=S.target.closest("[data-sd-search]");U&&(p.msgQuery=U.value||"",r())}),h.addEventListener("mousemove",function(S){S.target.closest("[data-sd-timeline-inner]")&&B(S)}),h.addEventListener("mouseleave",function(S){S.target.closest&&S.target.closest("[data-sd-timeline-inner]")&&I()},!0)),p.sessionId=$(),p.sessionId?g(p.sessionId):k(ServerI18n.t("sessionDetailErrNoSessionSelected")),_||(_=!0,window.addEventListener("hashchange",se))}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&(window.location.hash||"").indexOf("/session-detail")!==-1&&G()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});let h=window.location.hash||"";document.getElementById("settings-grid")&&!document.getElementById(c)&&h.indexOf("/session-detail")!==-1&&G(),window.addEventListener("admin-route-changed",function(S){(S&&S.detail&&S.detail.route)==="session-detail"&&G()}),window.addEventListener("hashchange",function(){(window.location.hash||"").indexOf("/session-detail")!==-1&&G()})})})()});var bn=ge(()=>{(function(){"use strict";let c="sec-search-overview";var f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(l){return String(l).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},p=20,_={query:"",scope:"session",blockedOnly:!1,who:"",shown:p,results:[],total:0,loading:!1,searched:!1},N=0;function $(){return'<div id="'+c+'" class="admin-search-page hud-page-stack lg:col-span-2"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("searchPageTitle")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("searchPageNote")+'</p></div><div class="admin-search-bar"><input id="admin-search-input" type="search" class="admin-ui-input admin-search-input" placeholder="'+f(ServerI18n.t("searchInputPlaceholder"))+'" autocomplete="off" spellcheck="false" /><span id="admin-search-count" class="admin-search-count"></span></div><div class="admin-search-filters"><button type="button" class="admin-ui-chip admin-search-chip is-active" data-search-scope="session">'+f(ServerI18n.t("searchScopeSession"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-scope="all">'+f(ServerI18n.t("searchScopeAll"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-blocked>'+f(ServerI18n.t("searchOnlyBlocked"))+'</button><select class="admin-ui-select admin-search-who" data-search-who aria-label="'+f(ServerI18n.t("searchWhoAria"))+'"><option value="">'+f(ServerI18n.t("searchWhoAnyone"))+'</option></select><span class="admin-ui-spacer"></span><button type="button" id="admin-search-export-btn" class="admin-ui-action" hidden>'+f(ServerI18n.t("searchExportCsv"))+'</button></div><div id="admin-search-results" class="admin-search-results"><div id="admin-search-empty-state" class="admin-search-empty">'+f(ServerI18n.t("searchPromptStart"))+"</div></div></div>"}function L(l){if(!l)return 200;for(var i=0,s=0;s<Math.min(l.length,6);s++)i=i*31+l.charCodeAt(s)&65535;return i%360}function A(l,i){if(!i||!l)return f(l||"");var s=f(l),t=f(i);try{var o=new RegExp("("+t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return s.replace(o,'<mark class="admin-search-hit">$1</mark>')}catch{return s}}function M(l){if(!l)return"\u2014";try{var i=new Date(l);return i.toLocaleString(ServerI18n.dateLocale(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return l}}function D(){var l=_.results;return _.blockedOnly&&(l=l.filter(function(i){return(i.status||"shown")==="blocked"})),_.who&&(l=l.filter(function(i){return(i.nickname||"")===_.who})),l}function T(){var l=document.getElementById("admin-search-count");if(l){if(!_.searched||!_.query.trim()){l.textContent="";return}l.textContent=ServerI18n.t("searchResultCount",{n:D().length})}}function y(){var l=document.querySelector("[data-search-who]");if(l){var i=[];_.results.forEach(function(t){var o=(t.nickname||"").trim();o&&i.indexOf(o)===-1&&i.push(o)}),i.sort();var s=_.who;l.innerHTML='<option value="">'+f(ServerI18n.t("searchWhoAnyone"))+"</option>"+i.map(function(t){return'<option value="'+f(t)+'"'+(t===s?" selected":"")+">"+f(t)+"</option>"}).join("")}}function g(){var l=document.getElementById("admin-search-results"),i=document.getElementById("admin-search-empty-state"),s=document.getElementById("admin-search-export-btn");if(l){l.querySelectorAll(".admin-search-row, .admin-search-more").forEach(function(n){n.remove()});var t=function(n){i&&(i.style.display="block",i.textContent=n),s&&(s.hidden=!0)};if(_.loading)return t(ServerI18n.t("searchSearching"));if(!_.searched)return t(ServerI18n.t("searchPromptStart"));var o=D();if(o.length===0)return t(ServerI18n.t("searchNoMatch"));i&&(i.style.display="none"),s&&(s.hidden=!1);var u=Math.min(o.length,_.shown),r=document.createDocumentFragment();if(o.slice(0,u).forEach(function(n){var a=document.createElement("div");a.className="admin-search-row",a.innerHTML='<span class="admin-search-row__ts">'+f(M(n.timestamp))+'</span><span class="admin-search-row__text">'+A(n.text||"",_.query)+'</span><span class="admin-search-row__nick">'+f((n.nickname||"").trim()||ServerI18n.t("audienceAnonymous"))+'<span class="admin-search-row__delivery">'+f(ServerI18n.t("deliveryStatus_"+(n.status||"shown")))+(n.delivery_reason?"<br>"+f(ServerI18n.t("deliveryReason_"+n.delivery_reason)):"")+"</span></span>",r.appendChild(a)}),l.appendChild(r),o.length>u){var e=document.createElement("button");e.type="button",e.className="admin-search-more",e.dataset.searchMore="1",e.textContent=ServerI18n.t("searchMoreLeft",{n:o.length-u}),l.appendChild(e)}}}function R(){T(),y(),g()}async function E(){var l=_.query.trim();if(!l){_.loading=!1,_.searched=!1,_.results=[],_.total=0,R();return}_.loading=!0,R();try{var i="/admin/search?q="+encodeURIComponent(l);if(_.scope==="session"){var s=await x();s&&(i+="&since="+encodeURIComponent(s))}var t=Date.now(),o=await fetch(i,{credentials:"same-origin"}),u=Date.now()-t;if(!o.ok)throw new Error("HTTP "+o.status);var r=await o.json();_.results=Array.isArray(r.results)?r.results:[],_.total=typeof r.total=="number"?r.total:_.results.length,_.shown=p}catch(e){console.error("[admin-search] fetch error:",e),_.results=[],_.total=0,window.showToast&&window.showToast(ServerI18n.t("searchToastFailed",{msg:e.message||""}),!1)}finally{_.loading=!1,_.searched=!0,R()}}var C=null;async function x(){if(C!==null)return C;try{var l=await fetch("/admin/session/current",{credentials:"same-origin"});if(l.ok){var i=await l.json();if(i.status==="live"&&i.started_at)return C=new Date(i.started_at*1e3).toISOString(),C}}catch{}return C="",""}function P(){clearTimeout(N),N=setTimeout(E,300)}function k(){if(_.results.length){var l=[["nickname","fingerprint","timestamp","status","text","delivery_reason"].join(",")];_.results.forEach(function(o){var u=[o.nickname||"",o.fingerprint||"",o.timestamp||"",o.status||"",o.text||"",o.delivery_reason||""].map(function(r){return'"'+window.AdminUtils.csvSafeText(r).replace(/"/g,'""')+'"'});l.push(u.join(","))});var i=new Blob(["\uFEFF"+l.join(`
`)],{type:"text/csv;charset=utf-8"}),s=URL.createObjectURL(i),t=document.createElement("a");t.href=s,t.download="danmu-search-"+(_.query||"export")+".csv",document.body.appendChild(t),t.click(),document.body.removeChild(t),URL.revokeObjectURL(s)}}function b(){var l=document.getElementById(c);if(l){var i=document.getElementById("admin-search-input");i&&(i.addEventListener("input",function(){_.query=i.value,P()}),i.addEventListener("keydown",function(t){t.key==="Enter"&&(clearTimeout(N),_.query=i.value,E())})),l.addEventListener("click",function(t){var o=t.target.closest("[data-search-scope]");if(o){_.scope=o.dataset.searchScope,l.querySelectorAll("[data-search-scope]").forEach(function(r){r.classList.toggle("is-active",r===o)}),_.query.trim()&&P();return}var u=t.target.closest("[data-search-blocked]");if(u){_.blockedOnly=!_.blockedOnly,u.classList.toggle("is-active",_.blockedOnly),_.shown=p,R();return}if(t.target.closest("[data-search-more]")){_.shown+=p,g();return}}),l.addEventListener("change",function(t){var o=t.target.closest("[data-search-who]");o&&(_.who=o.value||"",_.shown=p,R())});var s=document.getElementById("admin-search-export-btn");s&&s.addEventListener("click",k)}}function d(){var l=document.querySelector(".admin-dash-grid"),i=document.getElementById(c);if(!(!l||!i)){var s=l.dataset.activeLeaf||"live";i.style.display=s==="search"?"":"none"}}function w(){var l=document.getElementById("settings-grid");!l||document.getElementById(c)||(l.insertAdjacentHTML("beforeend",$()),b(),d())}function v(){if(window.DANMU_CONFIG?.session?.logged_in){var l=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&w(),d()});l.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",d),document.addEventListener("admin-panel-rendered",function(){w(),d()}),w()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",v):v()})()});var wn=ge(()=>{(function(){"use strict";let c="sec-api-tokens-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(n){return String(n).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},p=[{id:"read:history",labelKey:"apiTokensScopeReadHistory",badge:"green",badgeTxt:"read:history"},{id:"read:stats",labelKey:"apiTokensScopeReadStats",badge:"cyan",badgeTxt:"read:stats"},{id:"fire:danmu",labelKey:"apiTokensScopeFireDanmu",badge:"amber",badgeTxt:"fire:danmu"},{id:"admin:*",labelKey:"apiTokensScopeAdminAll",badge:"red",badgeTxt:"admin:*"}],_=[{labelKey:"apiTokensExpiry7d",days:7},{labelKey:"apiTokensExpiry30d",days:30},{labelKey:"apiTokensExpiry90d",days:90,default:!0},{labelKey:"apiTokensExpiryPermanent",days:null}],N={tokens:[],loading:!1,creating:!1,newTokenRaw:null,formError:null};function $(n){if(!n)return"\u2014";try{let a=new Date(n);if(isNaN(a.getTime()))return String(n);let m=B=>String(B).padStart(2,"0");return`${a.getFullYear()}-${m(a.getMonth()+1)}-${m(a.getDate())}`}catch{return String(n)}}function L(n){if(!n)return null;try{let a=new Date(n);if(isNaN(a.getTime()))return null;let m=B=>String(B).padStart(2,"0");return`${a.getFullYear()}-${m(a.getMonth()+1)}-${m(a.getDate())} ${m(a.getHours())}:${m(a.getMinutes())}`}catch{return null}}function A(n){let a=Number(n);return isNaN(a)?"0":a.toLocaleString()}function M(n){if(!n||n.enabled===!1)return"inactive";if(!n.expires_at)return"active";try{let a=new Date(n.expires_at).getTime(),m=Date.now();if(a<m)return"expired";if(a-m<168*3600*1e3)return"expiring"}catch{}return"active"}function D(n){if(!n)return 1/0;try{return Math.floor((Date.now()-new Date(n).getTime())/864e5)}catch{return 1/0}}function T(n){return!n||!n.length?'<span class="admin-ui-pill admin-at-scope-badge is-muted">\u2014</span>':n.map(function(a){let m="admin-ui-pill admin-at-scope-badge";return a==="admin:*"?m+=" is-danger":a.startsWith("fire:")?m+=" is-warn":a.startsWith("read:stats")?m+=" is-cyan":m+=" is-success",`<span class="${m}">${f(a)}</span>`}).join(" ")}function y(n){let a="admin-ui-dot admin-at-dot";return n==="active"?a+=" is-success":n==="expiring"?a+=" is-warn":n==="expired"?a+=" is-danger":a+=" is-muted",`<span class="${a}" aria-hidden="true"></span>`}function g(){let n=p.map(function(m){let B=m.id==="admin:*"?`<span class="admin-at-scope-warn" id="adminAtAdminWarn" hidden>${ServerI18n.t("apiTokensAdminScopeWarn")}</span>`:"",F=`admin-ui-pill admin-at-scope-badge is-${m.badge==="red"?"danger":m.badge==="amber"?"warn":m.badge==="green"?"success":m.badge}`;return`
        <label class="admin-ui-option-row admin-at-scope-row" for="adminAtScope_${m.id.replace(/[^a-z0-9]/g,"_")}">
          <input
            type="checkbox"
            id="adminAtScope_${m.id.replace(/[^a-z0-9]/g,"_")}"
            class="admin-ui-checkbox admin-at-scope-cb"
            value="${f(m.id)}"
          >
          <span class="${F}">${f(m.badgeTxt)}</span>
          <span class="admin-at-scope-label">${f(ServerI18n.t(m.labelKey))}</span>
          ${B}
        </label>
      `}).join(""),a=_.map(function(m){let B=m.default?"checked":"";return`
        <label class="admin-ui-choice admin-at-expiry-btn">
          <input type="radio" name="adminAtExpiry" value="${m.days!==null?String(m.days):"null"}" ${B} class="sr-only">
          <span>${f(ServerI18n.t(m.labelKey))}</span>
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
                    ${n}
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
    `}async function R(){P(!0);try{let n=await fetch("/admin/api-tokens",{credentials:"same-origin"});if(!n.ok)throw new Error(`HTTP ${n.status}`);let a=await n.json();N.tokens=a.tokens||a||[],b()}catch(n){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastLoadFailed",{msg:n.message||ServerI18n.t("apiTokensUnknownError")}),!1)}finally{P(!1)}}async function E(n){N.creating=!0,k(!0),i();try{let a=await csrfFetch("/admin/api-tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!a.ok){let I=await a.json().catch(()=>({}));throw new Error(I.error||I.message||`HTTP ${a.status}`)}let m=await a.json(),B=m.token||m.raw_token||m.access_token||null;N.newTokenRaw=B,d(B),v(),await R(),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreated"),!0)}catch(a){l(ServerI18n.t("apiTokensFormErrCreateFailed",{msg:a.message||ServerI18n.t("apiTokensUnknownError")})),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreateFailed",{msg:a.message||""}),!1)}finally{N.creating=!1,k(!1)}}async function C(n,a){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("apiTokensRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeUndone"),severity:"danger",body:`<div style="line-height:1.7">${ServerI18n.t("apiTokensRevokeBody")}</div><div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">${f(a||n)}</div>`,confirmLabel:ServerI18n.t("apiTokensRevoke")}))try{let B=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(n)}`,{method:"DELETE"});if(!B.ok){let I=await B.json().catch(()=>({}));throw new Error(I.error||I.message||`HTTP ${B.status}`)}window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevoked"),!0),await R()}catch(B){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevokeFailed",{msg:B.message||""}),!1)}}async function x(n,a){try{let m=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(n)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:a})});if(!m.ok){let B=await m.json().catch(()=>({}));throw new Error(B.error||B.message||`HTTP ${m.status}`)}window.showToast&&window.showToast(a?ServerI18n.t("apiTokensToastEnabled"):ServerI18n.t("apiTokensToastDisabled"),!0),await R()}catch(m){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastActionFailed",{msg:m.message||""}),!1)}}function P(n){let a=document.querySelector("[data-at-list-loading]");a&&(a.hidden=!n)}function k(n){let a=document.getElementById("adminAtSubmitBtn");a&&(a.disabled=n,a.textContent=n?ServerI18n.t("apiTokensGenerating"):ServerI18n.t("apiTokensGenerateBtn"))}function b(){let n=N.tokens,a=document.querySelector("[data-at-empty]"),m=document.querySelector("[data-at-table-wrap]"),B=document.querySelector("[data-at-tbody]");if(!(!a||!m||!B)){if(!n||n.length===0){if(!a.firstElementChild&&window.AdminEmpty){let I=window.AdminEmpty.renderCustom({icon:"\u26BF",title:ServerI18n.t("apiTokensEmptyTitle"),desc:ServerI18n.t("apiTokensEmptyDesc")});I.dataset.emptyKind="api-tokens",a.appendChild(I)}a.hidden=!1,m.hidden=!0;return}a.hidden=!0,m.hidden=!1,B.innerHTML=n.map(function(I){let F=M(I),K=y(F),z=I.scopes||I.scope||[],se=Array.isArray(z)?z:String(z).split(",").map(H=>H.trim()).filter(Boolean),q=D(I.last_used_at)>=90?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensUnusedWarn")}</span>`:"",h=F==="expired"?`<span class="admin-ui-pill admin-at-badge is-danger">${ServerI18n.t("apiTokensExpiredBadge")}</span>`:"",S=F==="expiring"?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensExpiringBadge")}</span>`:"",U=I.last_used_at?`${L(I.last_used_at)||$(I.last_used_at)}<br><span class="admin-at-ip">${f(I.last_used_ip||"")}</span>`:ServerI18n.t("apiTokensNeverUsed");return`
        <tr class="admin-at-row" data-token-id="${f(I.id||I.token_id||"")}">
          <td class="admin-at-td-label">
            ${K}
            <span class="admin-at-label-text">${f(I.label||I.name||"\u2014")}</span>
            ${q}${h}${S}
          </td>
          <td class="admin-at-td-prefix">
            <span class="admin-at-prefix">${f(I.prefix||I.id_prefix||"\u2014")}</span>
            <div class="admin-at-scopes-cell">${T(se)}</div>
          </td>
          <td class="admin-at-td-used">${U}</td>
          <td class="admin-at-td-usage">${A(I.usage_count||I.use_count)}</td>
          <td class="admin-at-td-created">${$(I.created_at)}</td>
          <td class="admin-at-td-actions">
            <button
              type="button"
              class="admin-ui-action admin-at-row-btn"
              data-at-action="toggle"
              data-token-id="${f(I.id||I.token_id||"")}"
              data-token-enabled="${I.enabled===!1?"0":"1"}"
              title="${I.enabled===!1?ServerI18n.t("apiTokensEnableTitle"):ServerI18n.t("apiTokensDisableTitle")}"
            >${I.enabled===!1?ServerI18n.t("apiTokensEnableLabel"):ServerI18n.t("apiTokensDisableLabel")}</button>
            <button
              type="button"
              class="admin-ui-action is-danger admin-at-row-btn"
              data-at-action="revoke"
              data-token-id="${f(I.id||I.token_id||"")}"
              data-token-label="${f(I.label||I.name||"")}"
            >${ServerI18n.t("apiTokensRevoke")}</button>
          </td>
        </tr>
      `}).join("")}}function d(n){let a=document.getElementById("adminAtSuccessBanner"),m=document.getElementById("adminAtTokenDisplay"),B=document.getElementById("adminAtCreateForm");a&&(a.hidden=!1),m&&n&&(m.value=n),B&&(B.style.opacity="0.5"),a&&a.scrollIntoView({behavior:"smooth",block:"nearest"})}function w(){let n=document.getElementById("adminAtSuccessBanner"),a=document.getElementById("adminAtCreateForm");n&&(n.hidden=!0),a&&(a.style.opacity=""),N.newTokenRaw=null}function v(){let n=document.getElementById("adminAtCreateForm");n&&n.reset(),document.querySelectorAll(".admin-at-expiry-btn").forEach(function(B){B.classList.remove("is-active")});let a=document.querySelector("input[name='adminAtExpiry'][value='90']");if(a){a.checked=!0;let B=a.closest(".admin-at-expiry-btn");B&&B.classList.add("is-active")}let m=document.getElementById("adminAtAdminWarn");m&&(m.hidden=!0),i()}function l(n){let a=document.getElementById("adminAtFormError");a&&(a.hidden=!1,a.textContent=n)}function i(){let n=document.getElementById("adminAtFormError");n&&(n.hidden=!0,n.textContent="")}function s(){let n=document.getElementById("adminAtLabel"),a=n?n.value.trim():"",m=[];document.querySelectorAll(".admin-at-scope-cb:checked").forEach(function(K){m.push(K.value)});let B=document.querySelector("input[name='adminAtExpiry']:checked"),I=B?B.value:"90",F=I==="null"?null:parseInt(I,10);return{label:a,scopes:m,expiry_days:F}}function t(n){return n.label?n.label.length>80?ServerI18n.t("apiTokensErrLabelTooLong"):!n.scopes||n.scopes.length===0?ServerI18n.t("apiTokensErrNeedScope"):null:ServerI18n.t("apiTokensErrNeedLabel")}function o(n){if(n.preventDefault(),N.creating)return;i();let a=s(),m=t(a);if(m){l(m);return}E(a)}function u(){let n=N.newTokenRaw;if(!n)return;let a=document.getElementById("adminAtCopyBtn");window.AdminUtils.copyText(n,ServerI18n.t("apiTokensToastCopied")).then(function(m){!m||!a||(a.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){a.textContent=ServerI18n.t("apiTokensCopyBtn")},2500))})}function r(){let n=document.getElementById(c);if(!n)return;n.addEventListener("click",function(I){let F=I.target.closest("[data-at-action]");if(F){let z=F.dataset.atAction;if(z==="revoke"){let se=F.dataset.tokenId,G=F.dataset.tokenLabel;C(se,G)}else if(z==="toggle"){let se=F.dataset.tokenId,G=F.dataset.tokenEnabled==="1";x(se,!G)}else z==="copy-token"&&u();return}let K=I.target.closest(".admin-at-expiry-btn");K&&(document.querySelectorAll(".admin-at-expiry-btn").forEach(function(z){z.classList.remove("is-active")}),K.classList.add("is-active"))});let a=document.getElementById("adminAtScope_admin__");a&&a.addEventListener("change",function(){let I=document.getElementById("adminAtAdminWarn");I&&(I.hidden=!a.checked)});let m=document.getElementById("adminAtCreateForm");m&&m.addEventListener("submit",o);let B=document.querySelector("input[name='adminAtExpiry'][value='90']");if(B){let I=B.closest(".admin-at-expiry-btn");I&&I.classList.add("is-active")}}function e(){let n=document.getElementById("settings-grid");if(!n||document.getElementById(c))return;n.insertAdjacentHTML("beforeend",g()),r();let a=document.getElementById(c);a.addEventListener("toggle",()=>{a.open&&R()})}document.addEventListener("admin-route-mount",({detail:n})=>{n.route==="system"&&n.leaf==="integrations"&&e()})})()});var Sn=ge(()=>{(function(){"use strict";let c="sec-wcag-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(v){return String(v).replace(/[&<>"']/g,function(l){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[l]})};function p(v){let l=v.replace(/^#/,""),i=l.length===3?l.split("").map(function(s){return s+s}).join(""):l;return[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}function _(v){return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)}function N(v){let l=p(v);return .2126*_(l[0])+.7152*_(l[1])+.0722*_(l[2])}function $(v,l){let i=N(v),s=N(l),t=Math.max(i,s),o=Math.min(i,s);return(t+.05)/(o+.05)}function L(v){return v>=7?"AAA":v>=4.5?"AA":v>=3?"AA-large":"fail"}function A(v,l){let i=N(l),s=[],t=p(v);for(let o=.05;o<=.6&&s.length<3;o+=.05){let r="#"+t.map(function(n){return Math.min(1,n+o)}).map(function(n){return Math.round(n*255).toString(16).padStart(2,"0")}).join("").toUpperCase(),e=$(r,l);e>=4.5&&s.push({hex:r,ratio:e})}return s}let M=[{nameKey:"wcagPairWhiteBlack",fg:"#FFFFFF",bg:"#000000"},{nameKey:"wcagPairCyanBlack",fg:"#38BDF8",bg:"#000000"},{nameKey:"wcagPairYellowBlack",fg:"#FBBF24",bg:"#000000"},{nameKey:"wcagPairRedBlack",fg:"#F87171",bg:"#000000"},{nameKey:"wcagPairSystemRedWhite",fg:"#DC2626",bg:"#FFFFFF"},{nameKey:"wcagPairGreenProjection",fg:"#86EFAC",bg:"#0F172A"},{nameKey:"wcagPairSystemMessagePanel",fg:"#94A3B8",bg:"#1E293B"},{nameKey:"wcagPairAuxGrayCard",fg:"#64748B",bg:"#1E293B"}],D={fg:"#FB7185",bg:"#000000"},T="minmax(0, 1.2fr) minmax(0, 1.6fr) 68px 88px",y={AAA:{mod:"is-pass",label:"\u2713 AAA"},AA:{mod:"is-pass",label:"\u2713 AA"},"AA-large":{mod:"is-large",labelKey:"wcagPillLevelAALarge"},fail:{mod:"is-fail",label:"\u2717 FAIL"}};function g(){let v=M.filter(function(s){return L($(s.fg,s.bg))!=="fail"}).length,l=M.length-v,i=Math.round(v/M.length*100);return`
      <div id="${c}" class="admin-wcag-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("wcagPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("wcagPageNote")}</p>
        </div>

        <div class="hud-page-grid-2-wide">
          <!-- Left: pairs table -->
          <div class="hud-page-col-gap">
            <div class="hud-stats-strip">
              ${R("PASS AA+",v,ServerI18n.t("wcagStatPassLabel"))}
              ${R("BELOW AA",l,ServerI18n.t("wcagStatFailLabel"))}
              ${R("PAIRS",M.length,ServerI18n.t("wcagStatPairsLabel"))}
              ${R("PASS RATE",i+"%",ServerI18n.t("wcagStatRateLabel"))}
              <div class="admin-wcag-meter" role="img" aria-label="${ServerI18n.t("wcagMeterAriaLabel",{rate:i})}">
                <div class="admin-wcag-meter-fill" style="width:${i}%"></div>
              </div>
            </div>

            <div class="hud-table" data-wcag-pairs>
              <div class="hud-table-head" style="grid-template-columns:${T}">
                <span>${ServerI18n.t("wcagColHeadTheme")}</span>
                <span>${ServerI18n.t("wcagColHeadSample")}</span>
                <span class="admin-wcag-col-num">${ServerI18n.t("wcagColHeadContrast")}</span>
                <span>${ServerI18n.t("wcagColHeadLevel")}</span>
              </div>
              ${M.map(function(s,t){return E(s,t)}).join("")}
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
      </div>`}function R(v,l,i){return`
      <div class="hud-stat-tile">
        <span class="hud-stat-tile-value">${f(String(l))}</span>
        <span class="hud-stat-tile-label">${f(i)}</span>
      </div>`}function E(v,l){let i=$(v.fg,v.bg),s=L(i),t=y[s],o=ServerI18n.t(v.nameKey),u=t.labelKey?ServerI18n.t(t.labelKey):t.label,r=s==="fail"?ServerI18n.t("wcagWarnFail"):s==="AA-large"?ServerI18n.t("wcagWarnLargeOnly"):"";return`
      <div class="hud-table-row admin-wcag-pair-row" style="grid-template-columns:${T}"
        data-wcag-pair-idx="${l}" role="button" tabindex="0"
        aria-label="${f(ServerI18n.t("wcagPairAriaLabel",{name:o,ratio:i.toFixed(2),level:u.slice(2)}))}">
        <span class="admin-wcag-pair-name">${f(o)}</span>
        <span class="admin-wcag-swatch" data-wcag-specimen style="background:${f(v.bg)}">
          <span class="admin-wcag-swatch-aa" style="color:${f(v.fg)}">${ServerI18n.t("wcagSwatchSample")}</span>
          <span class="admin-wcag-swatch-hex" style="color:${f(v.fg)}">${f(v.fg)} / ${f(v.bg)}</span>
        </span>
        <span class="admin-wcag-ratio">${i.toFixed(2)}<span class="unit">:1</span></span>
        <span class="hud-pill admin-wcag-pill ${t.mod}">${u}</span>
        ${r?`<span class="admin-wcag-warn">\u26A0 ${r}</span>`:""}
      </div>`}function C(){let v=$(D.fg,D.bg),l=L(v),i=y[l],s=i.labelKey?ServerI18n.t(i.labelKey):i.label,t=A(D.fg,D.bg);return`
      <div class="admin-ui-section-head">
        <span class="admin-ui-monolabel">${ServerI18n.t("wcagSinglePairTesterLabel")}</span>
      </div>

      <div class="admin-wcag-fields">
        ${x(ServerI18n.t("wcagForegroundLabel"),D.fg,"fg")}
        ${x(ServerI18n.t("wcagBackgroundLabel"),D.bg,"bg")}
      </div>

      <div class="admin-wcag-preview" data-wcag-specimen style="background:${f(D.bg)}">
        <div class="admin-wcag-preview-lg" style="color:${f(D.fg)}">${ServerI18n.t("wcagPreviewLarge")}</div>
        <div class="admin-wcag-preview-md" style="color:${f(D.fg)}">The quick brown fox jumps over</div>
        <div class="admin-wcag-preview-sm" style="color:${f(D.fg)}">${ServerI18n.t("wcagPreviewSmall")}</div>
      </div>

      <div class="admin-wcag-result">
        <div class="hud-stat-tile">
          <span class="hud-stat-tile-value">${v.toFixed(2)}<span class="admin-wcag-unit"> : 1</span></span>
        </div>
        <span class="hud-pill admin-wcag-pill ${i.mod}">${s}</span>
      </div>

      <div class="admin-wcag-levels">
        ${P(ServerI18n.t("wcagCheckAANormal"),v>=4.5)}
        ${P(ServerI18n.t("wcagCheckAALarge"),v>=3)}
        ${P(ServerI18n.t("wcagCheckAAANormal"),v>=7)}
        ${P(ServerI18n.t("wcagCheckAAALarge"),v>=4.5)}
      </div>

      ${t.length?`
        <div class="admin-wcag-sugg">
          <div class="admin-ui-monolabel">${ServerI18n.t("wcagSuggForegroundLabel")}</div>
          <div class="admin-wcag-sugg-chips">
            ${t.map(function(o){return`<button type="button" class="admin-wcag-sugg-chip" data-wcag-sugg="${f(o.hex)}"
                title="${f(ServerI18n.t("wcagSuggApplyTitle",{ratio:o.ratio.toFixed(2)}))}">
                <span class="admin-wcag-sugg-plate" data-wcag-specimen
                  style="background:${f(D.bg)};color:${f(o.hex)}">${f(o.hex)}</span>
                <span class="admin-wcag-sugg-ratio">${o.ratio.toFixed(1)}:1</span>
              </button>`}).join("")}
          </div>
        </div>`:""}`}function x(v,l,i){let s="wcag-tester-"+i;return`
      <div class="admin-wcag-field">
        <label class="admin-ui-monolabel" for="${s}">${f(v)}</label>
        <div class="admin-wcag-field-row">
          <span class="admin-wcag-dot" style="background:${f(l)}"></span>
          <input type="text" id="${s}" class="admin-ui-input" data-wcag-tester-${i}
            aria-label="${f(ServerI18n.t("wcagHexAria",{label:v}))}"
            value="${f(l)}" placeholder="#RRGGBB" maxlength="7" />
        </div>
      </div>`}function P(v,l){return`<div class="admin-wcag-level ${l?"is-pass":"is-fail"}">
      <span class="admin-wcag-level-icon">${l?"\u2713":"\u2717"}</span>
      <span>${f(v)}</span>
    </div>`}function k(){let v=document.getElementById(c);v&&(v.addEventListener("click",function(l){let i=l.target.closest("[data-wcag-pair-idx]");if(i){b(i);return}let s=l.target.closest("[data-wcag-sugg]");s&&(D.fg=s.dataset.wcagSugg,d())}),v.addEventListener("keydown",function(l){if(l.key!=="Enter"&&l.key!==" "&&l.key!=="Spacebar")return;let i=l.target.closest("[data-wcag-pair-idx]");i&&(l.preventDefault(),b(i))}),v.addEventListener("input",function(l){let i=l.target.closest("[data-wcag-tester-fg]"),s=l.target.closest("[data-wcag-tester-bg]");i&&/^#[0-9A-Fa-f]{6}$/.test(i.value)&&(D.fg=i.value.toUpperCase(),d()),s&&/^#[0-9A-Fa-f]{6}$/.test(s.value)&&(D.bg=s.value.toUpperCase(),d())}))}function b(v){let l=M[parseInt(v.dataset.wcagPairIdx,10)];l&&(D.fg=l.fg,D.bg=l.bg,d())}function d(){let v=document.querySelector("[data-wcag-tester]");v&&(v.innerHTML=C())}function w(){let v=document.getElementById("settings-grid");!v||document.getElementById(c)||(v.insertAdjacentHTML("beforeend",g()),k())}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&w()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(c)&&w()})})()});var kn=ge(()=>{(function(){"use strict";let c="danmu.onboarding.done",f="admin-onboarding-root",N=[{titleKey:"obStep1Title",bodyKey:"obStep1Body",labelKey:"obStep1Label",target:".admin-cockpit-overlay",side:"bottom"},{titleKey:"obStep2Title",bodyKey:"obStep2Body",labelKey:"obStep2Label",target:".admin-cockpit-stats-actions",side:"bottom"},{titleKey:"obStep3Title",bodyKey:"obStep3Body",labelKey:"obStep3Label",target:"#sec-live-feed .admin-lf-v4__card, #sec-live-feed",side:"top"}],$=0,L=!1,A=null;window.AdminOnboarding={start:g,isDone:function(){try{return!!localStorage.getItem(c)}catch{return!1}},reset:function(){try{localStorage.removeItem(c)}catch{}}};let M=new Set(["live"]);function D(){if(L||window.AdminOnboarding.isDone()||!M.has(T()))return;let v=()=>!!document.querySelector(".admin-session-banner-live");v()||setTimeout(()=>{if(L||window.AdminOnboarding.isDone()||v()||!M.has(T())||document.activeElement?.matches("input, textarea, select, [contenteditable=true]")||document.querySelector("[data-sess-name]")?.value)return;let l=document.querySelectorAll('dialog[open], [role="dialog"]:not([aria-hidden="true"])');Array.from(l).some(i=>i.getClientRects().length)||g()},1200)}function T(){let v=document.querySelector(".admin-dash-grid");return v&&v.dataset.activeRoute||"live"}function y(){((window.location.hash.match(/^#\/(\S+)/)||[])[1]||"")==="onboarding-tour"&&g()}function g(){L||(A=document.activeElement,L=!0,$=0,P())}function R(v){if(!L)return;L=!1,document.body.removeEventListener("click",C),document.removeEventListener("keydown",x),window.removeEventListener("resize",k);let l=document.getElementById(f);if(l&&l.remove(),A?.isConnected&&A.focus({preventScroll:!0}),A=null,v)try{localStorage.setItem(c,"1")}catch{}if(window.location.hash==="#/onboarding-tour"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function E(){$<N.length-1?($++,k()):R(!0)}function C(v){let l=v.target.closest("[data-ob-action]");l&&(v.stopPropagation(),l.dataset.obAction==="next"?E():l.dataset.obAction==="skip"&&R(!1))}function x(v){L&&v.key==="Escape"&&(v.preventDefault(),R(!1))}function P(){let v=document.getElementById(f);v&&v.remove();let l=document.createElement("div");l.id=f,l.className="admin-ob-root",l.setAttribute("role","dialog"),l.setAttribute("aria-modal","false"),l.setAttribute("aria-label",ServerI18n.t("obAriaLabel")),document.body.appendChild(l),document.body.addEventListener("click",C),document.addEventListener("keydown",x),window.addEventListener("resize",k),k()}function k(){let v=document.getElementById(f);if(!v)return;let l=N[$],i=N.length,s=d(l.target),t=window.innerWidth,o=window.innerHeight,u=Math.min(360,t-32),r="";s?r='<div class="admin-ob-spot" style="left:'+(s.left-8)+"px;top:"+(s.top-8)+"px;width:"+(s.width+16)+"px;height:"+(s.height+16)+'px;"></div>':r='<div class="admin-ob-scrim"></div>';let e=(t-u)/2,n=o/2-110,a="none";if(s){let z=s.left+s.width/2;l.side==="top"?(e=z-u/2,n=s.top-16,a="bottom"):l.side==="right"?(e=s.right+16+8,n=s.top,a="left"):(e=z-u/2,n=s.bottom+16+8,a="top"),e=Math.max(16,Math.min(t-u-16,e))}let m=N.map(function(z,se){return'<span class="admin-ob-progress-item'+(se===$?" is-current":"")+'">'+(se+1)+" "+w(ServerI18n.t(z.labelKey))+"</span>"+(se<i-1?'<span class="admin-ob-progress-sep">\xB7</span>':"")}).join(""),B=v.contains(document.activeElement)?document.activeElement.dataset.obAction:null;v.innerHTML=r+'<div class="admin-ob-bubble" data-arrow="'+a+'" style="left:'+e+"px;top:"+n+'px"><div class="admin-ob-count">'+($+1)+" / "+i+'</div><div class="admin-ob-title">'+w(ServerI18n.t(l.titleKey))+'</div><div class="admin-ob-body">'+w(ServerI18n.t(l.bodyKey))+'</div><div class="admin-ob-foot"><button type="button" class="admin-ob-skip" data-ob-action="skip">'+w(ServerI18n.t("obSkip"))+'</button><div class="admin-ob-foot-spacer"></div><button type="button" class="admin-ob-next" data-ob-action="next">'+w(ServerI18n.t($===i-1?"obDone":"obNext"))+'</button></div><div class="admin-ob-progress">'+m+"</div></div>";let I=v.querySelector(".admin-ob-bubble");if(!I)return;I.querySelector(B==="skip"?".admin-ob-skip":".admin-ob-next")?.focus({preventScroll:!0}),I.scrollHeight>o-32&&(I.style.maxHeight=o-32+"px",I.style.overflowY="auto");let K=I.offsetHeight;if(!s){I.style.top=Math.max(16,(o-K)/2)+"px";return}if(l.side==="top")I.style.top=Math.max(16,Math.min(o-16-K,s.top-16-8-K))+"px";else if(n+K>o-16){let z=s.top-16-8-K;z>=16?(I.style.top=z+"px",I.setAttribute("data-arrow","bottom")):(I.style.top=Math.max(16,o-K-16)+"px",I.setAttribute("data-arrow","none"))}b(I,s)}function b(v,l){let i=v.getAttribute("data-arrow");if(i==="none")return;let s=v.getBoundingClientRect(),t=i==="top"||i==="bottom",o=t?l.left+l.width/2-s.left:l.top+l.height/2-s.top,u=t?s.width:s.height,r=Math.max(16,Math.min(u-32,o-8));v.style.setProperty("--ob-arrow",r+"px")}function d(v){if(!v)return null;let l=document.querySelector(v);if(!l)return null;let i=l.getBoundingClientRect();return i.width<8||i.height<8||i.bottom<0||i.top>window.innerHeight?null:i}function w(v){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(v):v==null?"":String(v).replace(/[&<>"']/g,function(l){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[l]})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(window.addEventListener("hashchange",y),y(),window.addEventListener("hashchange",function(){M.has(T())&&setTimeout(D,600)}),setTimeout(D,800))})})()});var Ln=ge(()=>{var ps=ye(it()),fs=ye(st()),vs=ye(ot()),hs=ye(rt()),gs=ye(lt()),ys=ye(dt()),bs=ye(ct()),ws=ye(ut()),Ss=ye(mt()),ks=ye(pt()),Is=ye(ft()),_s=ye(vt()),Ts=ye(ht()),Es=ye(gt()),$s=ye(yt()),xs=ye(bt()),Ls=ye(wt()),As=ye(St()),Cs=ye(kt()),Bs=ye(It()),Fs=ye(_t()),Ds=ye(Tt()),Ms=ye(Et()),Ns=ye($t()),Ps=ye(xt()),Rs=ye(Lt()),qs=ye(At()),Os=ye(Ct()),Hs=ye(Bt()),js=ye(Ft()),Us=ye(Dt()),Ks=ye(Mt()),Ws=ye(Nt()),Gs=ye(Pt()),Vs=ye(Rt()),zs=ye(qt()),Js=ye(Ot()),Ys=ye(Ht()),Qs=ye(jt()),Xs=ye(Ut()),Zs=ye(Kt()),eo=ye(Wt()),to=ye(Gt()),no=ye(Vt()),ao=ye(zt()),io=ye(Jt()),so=ye(Yt()),oo=ye(Qt()),ro=ye(Xt()),lo=ye(Zt()),co=ye(en()),uo=ye(tn()),mo=ye(nn()),po=ye(an()),fo=ye(sn()),vo=ye(on()),ho=ye(rn()),go=ye(ln()),yo=ye(dn()),bo=ye(cn()),wo=ye(un()),So=ye(mn()),ko=ye(pn()),Io=ye(fn()),_o=ye(vn()),To=ye(hn()),Eo=ye(gn()),$o=ye(yn()),xo=ye(bn()),Lo=ye(wn()),Ao=ye(Sn()),Co=ye(kn())});Ln();})();
