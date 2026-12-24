/* AUTO-GENERATED — do NOT edit. Source: the <script> list in templates/admin.html
 * Regenerate: npm run build:admin-js  (see scripts/build-admin-bundle.mjs) */
(()=>{var _n=Object.create;var at=Object.defineProperty;var Tn=Object.getOwnPropertyDescriptor;var En=Object.getOwnPropertyNames;var $n=Object.getPrototypeOf,xn=Object.prototype.hasOwnProperty;var ge=(c,f)=>()=>{try{return f||c((f={exports:{}}).exports,f),f.exports}catch(m){throw f=0,m}};var Ln=(c,f,m,_)=>{if(f&&typeof f=="object"||typeof f=="function")for(let M of En(f))!xn.call(c,M)&&M!==m&&at(c,M,{get:()=>f[M],enumerable:!(_=Tn(f,M))||_.enumerable});return c};var ye=(c,f,m)=>(m=c!=null?_n($n(c)):{},Ln(f||!c||!c.__esModule?at(m,"default",{value:c,enumerable:!0}):m,c));var it=ge(()=>{(function(){"use strict";var c=4,f=2500,m=3e3,_=Object.create(null);function M(){return Date.now()}function $(E,B){return(B?"ok:":"err:")+E}function A(E,B){return"var("+E+", "+B+")"}function C(E){return E?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>'}function q(E){for(var B=Array.prototype.slice.call(E.children);B.length>c;){var x=B.shift();x&&x.parentNode&&x.parentNode.removeChild(x)}}function L(E,B){E.remaining=B,E.startedAt=M(),E.timer=setTimeout(function(){g(E)},B)}function T(E){E.timer&&(clearTimeout(E.timer),E.timer=null,E.remaining=Math.max(600,E.remaining-(M()-E.startedAt)))}function y(E){E.timer||!E.el.parentNode||L(E,E.remaining)}function g(E){clearTimeout(E.timer),E.timer=null,E.key&&_[E.key]===E&&delete _[E.key];var B=E.el;!B||!B.parentNode||(B.style.opacity="0",B.style.transform="translateX(8px)",setTimeout(function(){B.parentNode&&B.parentNode.removeChild(B)},180))}function P(E,B){var x=document.getElementById("toast-container");if(x){B=B!==!1;var N=$(String(E),B),k=_[N];if(k&&k.el.parentNode&&M()-k.startedAt<f){k.count+=1,k.countEl&&(k.countEl.textContent="\xD7"+k.count,k.countEl.hidden=!1),T(k),y(k);return}var b=B?A("--color-ink-success","#639922"):A("--color-ink-error","#e24b4a"),u=A("--color-surface","#ffffff"),w=A("--color-text-primary","#1a1a1a"),v=A("--color-border-soft","rgba(0,0,0,.12)"),s=document.createElement("div");s.style.cssText=["display:flex","align-items:center","gap:10px","min-width:220px","max-width:340px","padding:10px 12px","background:"+u,"color:"+w,"border:1px solid "+v,"border-left:3px solid "+b,"border-radius:10px","box-shadow:0 8px 24px rgba(0,0,0,.18)","font-size:13px","line-height:1.45","opacity:0","transform:translateX(8px)","transition:opacity 180ms ease-out, transform 180ms ease-out","pointer-events:auto"].join(";");var a=document.createElement("span");a.style.cssText="display:inline-flex;color:"+b+";flex:0 0 auto",a.innerHTML=C(B);var i=document.createElement("span");i.style.cssText="flex:1 1 auto;min-width:0;overflow-wrap:anywhere",i.textContent=E;var t=document.createElement("span");t.hidden=!0,t.style.cssText="flex:0 0 auto;font-variant-numeric:tabular-nums;font-size:12px;opacity:.65",s.appendChild(a),s.appendChild(i),s.appendChild(t),x.appendChild(s),q(x),requestAnimationFrame(function(){s.style.opacity="1",s.style.transform="translateX(0)"});var l={key:N,el:s,countEl:t,count:1,timer:null,remaining:m,startedAt:M()};_[N]=l,L(l,m),s.addEventListener("mouseenter",function(){T(l)}),s.addEventListener("mouseleave",function(){y(l)}),s.addEventListener("focusin",function(){T(l)}),s.addEventListener("focusout",function(){y(l)})}}window.showToast=P})()});var st=ge(()=>{(function(){"use strict";var c="admin-details-open-state";function f(){try{return JSON.parse(localStorage.getItem(c))||{}}catch{return{}}}function m(k){try{localStorage.setItem(c,JSON.stringify(k))}catch{}}var _={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function M(k){return k==null?"":String(k).replace(/[&<>"']/g,function(b){return _[b]})}function $(){var k=document.querySelector("script[nonce]");return k&&k.nonce||""}function A(k,b){var u=$();return"<style"+(k?' id="'+M(k)+'"':"")+(u?' nonce="'+M(u)+'"':"")+">"+(b||"")+"</style>"}var C='<svg class="admin-icon-close" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:middle" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',q=[],L=null;function T(k){if(!k)return!1;for(var b=k,u=null;b&&b!==document.documentElement;u=b,b=b.parentElement)if(b.style&&b.style.display==="none"||b.tagName==="DETAILS"&&!b.open&&!(u&&u.tagName==="SUMMARY"))return!1;return!!(k.offsetParent||k.getClientRects().length)}function y(){var k=document.hidden;q.forEach(function(b){var u=typeof b.el=="function"?b.el():b.el,w=!k&&T(u);if(w&&!b.timer){if(b.immediate!==!1)try{b.tick()}catch{}b.timer=setInterval(b.tick,b.intervalMs)}else!w&&b.timer&&(clearInterval(b.timer),b.timer=0)})}function g(k){var b={el:k.el,intervalMs:k.intervalMs,tick:k.tick,immediate:k.immediate,timer:0};return q.push(b),L||(L=new MutationObserver(function(){y()}),L.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style","class","hidden","open"]}),window.addEventListener("hashchange",y),document.addEventListener("visibilitychange",y),document.addEventListener("admin-panel-rendered",y)),y(),function(){b.timer&&clearInterval(b.timer);var w=q.indexOf(b);w!==-1&&q.splice(w,1)}}function P(k){let b=document.createElement("textarea");b.value=k,b.setAttribute("readonly",""),b.style.position="fixed",b.style.opacity="0",document.body.appendChild(b),b.select();let u=!1;try{u=!!document.execCommand("copy")}catch{u=!1}return document.body.removeChild(b),u}function E(k,b){let u=s=>window.ServerI18n?window.ServerI18n.t(s):s,w=s=>(window.showToast&&window.showToast(s?b||u("sohCopied"):u("sohCopyFailed"),s),s);if(!k)return Promise.resolve(w(!1));let v=navigator.clipboard;return v&&typeof v.writeText=="function"?v.writeText(k).then(()=>w(!0),()=>w(P(k))):Promise.resolve(w(P(k)))}let B=/^[=+\-@\t\r\n]/;function x(k){let b=k==null?"":String(k);return typeof k=="string"&&B.test(b)?"'"+b:b}function N(k){let b=x(k);return/[",\r\n]/.test(b)?'"'+b.replace(/"/g,'""')+'"':b}window.AdminUtils={csvCell:N,csvSafeText:x,copyText:E,DETAILS_STATE_KEY:c,loadDetailsState:f,saveDetailsState:m,escapeHtml:M,cspNonce:$,styleTag:A,closeIcon:C,pollWhileVisible:g}})()});var ot=ge(()=>{(function(c){"use strict";let f={moderation:{defaultTab:"blacklist",tabs:[{slug:"queue",labelKey:"tabModQueue",en:"QUEUE",section:"sec-modqueue"},{slug:"blacklist",labelKey:"tabModBlockedWords",en:"WORDS",section:"sec-blacklist"},{slug:"bans",labelKey:"tabModBlockedViewers",en:"VIEWERS",sections:["sec-modbans-overview","sec-fingerprints"]},{slug:"ratelimit",labelKey:"tabModSendLimits",en:"LIMITS",section:"sec-ratelimit"}]},assets:{defaultTab:"emojis",tabs:[{slug:"emojis",labelKey:"tabAssetsEmojis",en:"EMOJIS",section:"sec-emojis"},{slug:"stickers",labelKey:"tabAssetsStickers",en:"STICKERS",section:"sec-stickers"},{slug:"fonts",labelKey:"tabAssetsFonts",en:"FONTS",section:"sec-fonts"},{slug:"sounds",labelKey:"tabAssetsSounds",en:"SOUNDS",section:"sec-sounds"}]},system:{defaultTab:"overview",tabs:[{slug:"overview",labelKey:"tabSystemOverview",en:"OVERVIEW",section:"sec-system-overview"},{slug:"security",labelKey:"tabSystemSecurity",en:"SECURITY",section:"admin-security-v2-page"},{slug:"backup",labelKey:"adminNavBackup",sections:["admin-backup-v2-page","sec-timeline-export"]},{slug:"integrations",labelKey:"adminNavIntegrations",sections:["sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler"],folds:{webhooks:"sec-webhooks",plugins:"sec-plugins","api-tokens":"sec-api-tokens-overview",scheduler:"sec-scheduler"}},{slug:"firetoken",label:"Fire Token",en:"FIRETOKEN",section:"sec-firetoken-overview"},{slug:"wcag",labelKey:"tabSystemWcag",en:"WCAG",section:"sec-wcag-overview"},{slug:"about",labelKey:"tabSystemAbout",en:"ABOUT",section:"sec-about-overview"}]},history:{defaultTab:"sessions",tabs:[{slug:"sessions",labelKey:"tabHistorySessions",en:"SESSIONS",section:"sec-sessions-overview"},{slug:"audience",labelKey:"tabHistoryAudience",en:"AUDIENCE",section:"sec-audience-overview"},{slug:"search",labelKey:"tabHistorySearch",en:"SEARCH",section:"sec-search-overview"},{slug:"audit",labelKey:"tabHistoryAudit",en:"AUDIT",section:"sec-audit-overview"}]}};function m(P){return Array.isArray(P.sections)?P.sections:P.section?[P.section]:[]}function _(P){return!!f[P]}function M(P){return f[P]||null}let $={moderation:{filters:"blacklist",fingerprints:"bans"}},A={viewer:{themes:"sec-themes",defaults:"sec-viewer-config-defaults",fields:"sec-viewer-config-defaults",page:"sec-viewer-theme",limits:"sec-viewer-config-limits"}};function C(P,E){if(!E)return null;let B=A[P]&&A[P][E];if(B)return{tab:null,section:B};let x=f[P];if(!x)return null;let N=x.tabs.find(k=>k.folds&&k.folds[E]);return N?{tab:N.slug,section:N.folds[E]}:null}function q(P,E){let B=f[P];if(!B)return null;let x=u=>B.tabs.some(w=>w.slug===u),N=C(P,E);if(N)return N.tab;let k=$[P]?.[E];if(k&&x(k))return k;if(E&&x(E))return E;let b=c.AdminRouter?.tabMemory?.get?.(P);return b&&x(b)?b:B.defaultTab}function L(P,E,B){let x=f[P];if(!x)return null;let N=document.createElement("div");return N.className="admin-tabs-strip",N.dataset.nav=P,N.setAttribute("role","tablist"),N.setAttribute("aria-label",ServerI18n.t("ariaTabsOf",{name:ServerI18n.t("adminRouteTitle_"+P)})),x.tabs.forEach(k=>{let b=document.createElement("button");b.type="button",b.className="admin-tabs-btn"+(k.slug===E?" is-active":""),b.dataset.nav=P,b.dataset.tab=k.slug,b.tabIndex=k.slug===E?0:-1,b.setAttribute("role","tab"),b.setAttribute("aria-selected",k.slug===E?"true":"false");let u=document.createElement("span");u.className="admin-tabs-btn-label",u.textContent=k.labelKey?ServerI18n.t(k.labelKey):k.label,b.appendChild(u);let w=document.createElement("span");w.className="admin-tabs-btn-count",w.dataset.tabCount=k.slug,w.textContent=T[P]&&T[P][k.slug]?T[P][k.slug]:"",b.appendChild(w),b.addEventListener("click",()=>{typeof B?.onSelect=="function"&&B.onSelect(k.slug)}),N.appendChild(b)}),N.addEventListener("keydown",k=>{let b=Array.from(N.querySelectorAll('[role="tab"]')),u=b.indexOf(k.target);if(u<0)return;let w={ArrowLeft:(u+b.length-1)%b.length,ArrowRight:(u+1)%b.length,Home:0,End:b.length-1}[k.key];Number.isInteger(w)&&(k.preventDefault(),b[w].click())}),N}let T={};function y(P,E,B){if(!f[P])return;T[P]=T[P]||{},T[P][E]=B==null?"":String(B);let x=document.querySelector('.admin-tabs-strip[data-nav="'+P+'"] [data-tab-count="'+E+'"]');x&&(x.textContent=T[P][E])}function g(P,E,B){let x=f[P];!x||!B||x.tabs.forEach(N=>{let k=N.slug===E,b=new Map;m(N).forEach(u=>{let w=B.querySelector("#"+u);if(!w)return;w.style.display=k?"":"none";let v=b.get(w.parentElement);k&&N.folds&&v&&v.nextElementSibling!==w&&v.after(w),b.set(w.parentElement,w)})})}c.AdminTabs={hasTabsFor:_,getConfig:M,foldFor:C,resolveActiveTab:q,renderTabStrip:L,applyTabSectionVisibility:g,setTabCount:y}})(window)});var rt=ge(()=>{(function(){"use strict";let c={live:{title:"\u63A7\u5236\u53F0",sections:["sec-live-feed"],showKpi:!0},viewer:{title:"\u5F48\u5E55\u6A23\u5F0F",sections:["sec-themes","sec-viewer-config-defaults","sec-viewer-theme","sec-viewer-config-limits"]},history:{title:"\u7D00\u9304\u8207\u532F\u51FA",sections:["sec-sessions-overview","sec-search-overview","sec-audit-overview","sec-audience-overview"]},polls:{title:"\u6295\u7968",sections:["sec-polls"]},widgets:{title:"\u5C0F\u5DE5\u5177",sections:["sec-widgets"]},assets:{title:"\u7D20\u6750",sections:["sec-emojis","sec-stickers","sec-sounds","sec-fonts"]},moderation:{title:"\u5BE9\u6838",sections:["sec-modqueue","sec-modbans-overview","sec-blacklist","sec-ratelimit","sec-fingerprints"]},effects:{title:"\u52D5\u756B\u6548\u679C",sections:["sec-effects","sec-effects-mgmt"]},system:{title:"\u7CFB\u7D71",sections:["sec-system-overview","admin-security-v2-page","admin-backup-v2-page","sec-timeline-export","sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler","sec-firetoken-overview","sec-wcag-overview","sec-about-overview"]},notifications:{title:"\u901A\u77E5",sections:[]},audience:{title:"\u89C0\u773E",sections:["sec-audience-overview"]},events:{title:"\u7CFB\u7D71\u4E8B\u4EF6",sections:["sec-events"]},about:{title:"\u95DC\u65BC",sections:["sec-about-overview"]},setup:{title:"\u8A2D\u5B9A\u7CBE\u9748",sections:[]},"poll-deepdive":{title:"\u6295\u7968\u6DF1\u5EA6\u5206\u6790",sections:["sec-poll-deepdive-overview"]},overlay:{title:"\u986F\u793A\u5C64",sections:["admin-broadcast-v2-page","sec-overlay-layout"]},sessions:{title:"\u5834\u6B21",sections:["sec-sessions-overview"]},"session-detail":{title:"\u5834\u6B21\u8A73\u60C5",sections:["sec-session-detail-overview"]},search:{title:"\u641C\u5C0B",sections:["sec-search-overview"]},wcag:{title:"WCAG \u5C0D\u6BD4\u5EA6",sections:["sec-wcag-overview"]},"onboarding-tour":{title:"\u65B0\u624B\u5C0E\u89BD",sections:[]}};window.ADMIN_ROUTES=c;let f={_key:$=>"admin:tab:"+$,get($){try{return sessionStorage.getItem(this._key($))||null}catch{return null}},set($,A){try{A?sessionStorage.setItem(this._key($),A):sessionStorage.removeItem(this._key($))}catch{}}};function m($){let A=($||"").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);return A?{nav:A[1],tab:A[2]||null}:null}function _($,A){return A?"#/"+$+"/"+A:"#/"+$}function M($,A){let C=c[$]?$:"live";C!==$&&(A=null);let q=window.AdminTabs,L=q?.hasTabsFor?.(C)?q.resolveActiveTab(C,A):null,T=q?.foldFor?q.foldFor(C,A):null;return{route:C,tab:L,fold:T?A:null,foldSection:T?T.section:null}}window.AdminRouter=window.AdminRouter||{},Object.assign(window.AdminRouter,{tabMemory:f,parseHash:m,buildHash:_,resolveRoute:M,resolve($){let A=m($);return A?M(A.nav,A.tab):null}})})()});var lt=ge(()=>{(function(){"use strict";let c=window.ADMIN_ROUTES,f=window.AdminRouter.parseHash,m=window.AdminRouter.buildHash,_=window.AdminRouter.resolveRoute,M=null,$=null,A={moderation:{containerId:"moderation-grid",orderedIds:["sec-live-feed","sec-modqueue","sec-modbans-overview","sec-blacklist","sec-polls","sec-security","sec-ws-auth"]},assets:{containerId:"assets-grid",orderedIds:["sec-emojis","sec-stickers","sec-sounds","sec-widgets"]}};function C(){Object.values(A).forEach(L=>{let T=document.getElementById(L.containerId);T&&L.orderedIds.forEach(y=>{let g=document.getElementById(y);g&&g.parentElement!==T&&T.appendChild(g)})})}function q(){let L=document.querySelector(".admin-dash-grid");if(!L)return;let T="live",y=null;function g(d){return A.moderation.orderedIds.indexOf(d)!==-1?"moderation-grid":A.assets.orderedIds.indexOf(d)!==-1?"assets-grid":"settings-grid"}function P(){let d=L.querySelector("[data-route-title]")?.textContent?.trim().replace(/\s+/g," "),r=L.querySelector("[data-route-note]"),e=L.querySelector("[data-route-action]"),n=e?Array.prototype.slice.call(e.children):[],o=G=>G.querySelector(".admin-ui-page-actions")||n.find(R=>R._adminHomeHead===G)||null,p=(G,R)=>{e&&(n.forEach(h=>{h!==G&&(h._adminHomeHead?h._adminHomeHead.appendChild(h):h.remove())}),G&&G.parentNode!==e&&(G._adminHomeHead=R,e.appendChild(G)))};if(!d){p(null,null);return}let F=!!(window.AdminTabs&&window.AdminTabs.hasTabsFor&&window.AdminTabs.hasTabsFor(T)),I=Array.prototype.slice.call(L.querySelectorAll(".admin-ui-page-head"));I.forEach(G=>G.classList.remove("is-merged-into-topbar"));let D=(c[T]?.title||"").trim().replace(/\s+/g," "),U=null,z=null,se=null;if(I.forEach(G=>{let R=G.querySelector(".admin-ui-page-title"),h=R&&R.textContent.trim().replace(/\s+/g," ");if(h&&(F||h===d||h===D)){if(G.offsetParent!==null){U===null&&(U=G.querySelector(".admin-ui-page-note")?.innerHTML||"");let K=o(G);K&&!z&&(z=K,se=G)}G.classList.add("is-merged-into-topbar")}}),p(z,se),r){let G=U||"";r.innerHTML!==G&&(r.innerHTML=G),r.toggleAttribute("hidden",!U)}}function E(){let d=c[T],r=new Set((d.sections||[]).map(g)),e=n=>Array.from(n.children).some(o=>getComputedStyle(o).display!=="none");L.querySelectorAll(".admin-route-sections").forEach(n=>{if(!r.has(n.id)){n.style.display="none";return}n.style.display="",n.style.display=e(n)?"":"none"})}let B=()=>{let d=c[T],r=new Set(d.sections);L.querySelectorAll('[id^="sec-"]').forEach(e=>{e.id&&(e.style.display=r.has(e.id)?"":"none")}),y&&window.AdminTabs?.hasTabsFor?.(T)&&window.AdminTabs.applyTabSectionVisibility(T,y,L),E(),P()},x=null,N=null;function k(){let d=N&&document.getElementById(N);!d||!d.getClientRects().length||(N=null,d.tagName==="DETAILS"&&(d.open=!0),d.scrollIntoView({block:"start"}))}function b(d){let r=window.location.hash||"",e=r.indexOf("?");if(e===-1)return"";let n=f(r);if(!n)return"";let o=_(n.nav,n.tab);return o.route===d.route&&(o.tab||null)===(d.tab||null)&&(o.fold||null)===(d.fold||null)?r.slice(e):""}let u=(d,r)=>{let e=_(d,r);T=e.route,L.dataset.activeRoute=T;let n=e.tab,o=(e.fold?m(T,e.fold):m(T,n))+b(e);if(window.location.hash!==o){try{history.replaceState(null,"",o)}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}let p=c[T];Array.from(L.querySelectorAll(".admin-dash-nav-row[data-route]")).forEach(G=>{let R=G.dataset.route===T;G.classList.toggle("is-active",R),G.setAttribute("aria-selected",R?"true":"false")});let I=L.querySelector("[data-route-title]");var D=window.ServerI18n?window.ServerI18n.t.bind(window.ServerI18n):function(G){return G},U="adminRouteTitle_"+T,z=D(U);I&&(I.textContent=z!==U?z:p.title);let se=T==="live";L.querySelectorAll('[data-route-view="dashboard"]').forEach(G=>{G.style.display=se?"":"none"}),y=n,n&&window.AdminRouter?.tabMemory?.set?.(T,n),L.dataset.activeLeaf=n||T,document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:T,leaf:n}})),B(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:T,leaf:n}})),E(),P(),w(T,n),e.fold!==x&&(x=e.fold,N=e.foldSection),k();try{history.replaceState(null,"",o)}catch{}};function w(d,r){let e=L.querySelector("[data-admin-tabs-host]");if(!e){let o=L.querySelector(".admin-dash-topbar");if(!o)return;e=document.createElement("div"),e.dataset.adminTabsHost="",o.insertAdjacentElement("afterend",e)}let n=e.contains(document.activeElement);if(e.innerHTML="",window.AdminTabs?.hasTabsFor?.(d)&&r){e.hidden=!1;let o=window.AdminTabs.renderTabStrip(d,r,{onSelect:p=>u(d,p)});if(o){e.appendChild(o);let p=o.querySelector('[aria-selected="true"]');if(p){n&&p.focus({preventScroll:!0});let F=p.getBoundingClientRect(),I=o.getBoundingClientRect();(F.right>I.right||F.left<I.left)&&(o.scrollLeft+=F.left-I.left-(I.width-F.width)/2)}}e.classList.remove("admin-tabs-host--accordion");return}e.classList.remove("admin-tabs-host--accordion"),e.hidden=!0}$&&window.removeEventListener("hashchange",$),$=()=>{if(!L.isConnected)return;let d=f(window.location.hash);d&&u(d.nav,d.tab)},window.addEventListener("hashchange",$),L.querySelectorAll("[data-route]").forEach(d=>{d.addEventListener("click",r=>{r.preventDefault(),u(d.dataset.route)})});let v=f(window.location.hash);u(v?.nav||"live",v?.tab||null),window._adminNavigateTo=()=>u(T,x||y);let s=!1,a=0,i=0;function t(){if(s)return;s=!0;let d=()=>{s&&(s=!1,a&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(a),clearTimeout(i),a=0,i=0,L.isConnected&&(B(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:T,leaf:y}})),k()))};typeof requestAnimationFrame=="function"&&document.visibilityState!=="hidden"?(a=requestAnimationFrame(d),i=setTimeout(d,100)):i=setTimeout(d,0)}let l=L.querySelector(".admin-dash-main");l&&typeof MutationObserver=="function"&&(M?.disconnect(),M=new MutationObserver(d=>{let r=d.some(({target:e})=>e.matches(".admin-route-sections"));r&&C(),(r||d.some(({target:e})=>e.closest(".admin-ui-page-head")||e.parentElement?.matches(".admin-route-sections")))&&t()}),M.observe(l,{childList:!0,subtree:!0}),t())}window.addEventListener("beforeunload",()=>{M&&(M.disconnect(),M=null)}),Object.assign(window.AdminRouter,{init:q,syncSectionLayout:C})})()});var dt=ge(()=>{(function(c,f){"use strict";let m="data-quick-action-host",_="admin-quick-action-bar";function M(L){if(L?.host instanceof HTMLElement)return L.host;let T=f.querySelector(".admin-dash-main");if(!T)return f.body;let y=T.querySelector(`[${m}]`);if(!y){y=f.createElement("div"),y.setAttribute(m,"");let g=T.querySelector(".admin-dash-topbar"),E=T.querySelector("[data-admin-tabs-host]")||g;E&&E.parentNode?E.insertAdjacentElement("afterend",y):T.prepend(y)}return y}function $(L,T){typeof c.showToast=="function"&&c.showToast(L,T!==!1)}function A({label:L,undoLabel:T,onUndo:y,windowMs:g}){let P=M(),E=P.querySelector("."+_);E&&E.remove();let B=f.createElement("div");B.className=_,B.setAttribute("role","status"),B.setAttribute("aria-live","polite");let x=f.createElement("span");x.className=_+"-text",x.textContent="\u2713 "+L,B.appendChild(x);let N=f.createElement("button");N.type="button",N.className=_+"-undo",N.textContent="\u21B6 "+(T||ServerI18n.t("qaUndoLabel")),B.appendChild(N);let k=()=>{B.classList.add("is-leaving"),setTimeout(()=>B.remove(),200)},b=setTimeout(k,g||5e3);return N.addEventListener("click",async()=>{clearTimeout(b),N.disabled=!0,N.textContent=ServerI18n.t("qaUndoing");try{await y(),$(ServerI18n.t("qaUndone"),!0)}catch(u){$(ServerI18n.t("qaUndoFailed",{msg:u?.message||String(u)}),!1)}finally{k()}}),P.appendChild(B),requestAnimationFrame(()=>B.classList.add("is-entering")),B}function C(L){if(!L||typeof L!="object")return;let T=L.label||ServerI18n.t("qaDone");L.toast!==!1&&$(T,!0),L.undo&&typeof L.undo.run=="function"&&A({label:T,undoLabel:L.undo.label,onUndo:L.undo.run,windowMs:L.undo.window})}function q(){f.querySelectorAll("."+_).forEach(L=>L.remove())}c.AdminQuickAction={fire:C,dismissAll:q}})(window,document)});var ct=ge(()=>{(function(){"use strict";let c="admin-hud-modal-root",f=null,m=null,_='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function M(){let q=document.getElementById(c);return q?Array.prototype.slice.call(q.querySelectorAll(_)).filter(L=>L.offsetParent!==null||L===document.activeElement):[]}function $(q){let L=document.getElementById(c);if(L&&L.remove(),f&&(f(q),f=null),document.removeEventListener("keydown",A),m&&typeof m.focus=="function")try{m.focus()}catch{}m=null}function A(q){if(q.key==="Escape"){q.preventDefault(),$(!1);return}if(q.key==="Tab"){let L=M();if(!L.length){q.preventDefault();return}let T=L[0],y=L[L.length-1],g=document.activeElement;q.shiftKey?(g===T||!L.includes(g))&&(q.preventDefault(),y.focus()):(g===y||!L.includes(g))&&(q.preventDefault(),T.focus())}}function C(q){return new Promise(L=>{f&&$(!1),f=L,m=document.activeElement;let{icon:T="\u26A0",title:y=ServerI18n.t("hudConfirmTitle"),subtitle:g="",severity:P="warn",body:E="",titleText:B,bodyText:x,confirmLabel:N=ServerI18n.t("hudConfirmLabel"),cancelLabel:k=ServerI18n.t("cancel"),width:b=480,defaultFocus:u}=q||{},w=document.createElement("div");w.id=c,w.className=`admin-hud-modal admin-hud-modal--${P}`,w.setAttribute("role","dialog"),w.setAttribute("aria-modal","true"),w.setAttribute("aria-labelledby","admin-hud-modal-title");let v=g?`<div class="admin-hud-modal__subtitle">${g}</div>`:"",s=typeof E=="string"?E:"",a=typeof E!="string"&&E&&E.nodeType;if(w.innerHTML=`
        <div class="admin-hud-modal__backdrop" data-modal-action="cancel"></div>
        <div class="admin-hud-modal__panel" style="width:${b}px;max-width:calc(100% - 32px)">
          <div class="admin-hud-modal__head">
            <span class="admin-hud-modal__icon">${T}</span>
            <div>
              <div class="admin-hud-modal__title" id="admin-hud-modal-title">${y}</div>
              ${v}
            </div>
          </div>
          <div class="admin-hud-modal__body" data-modal-body>${s}</div>
          <div class="admin-hud-modal__foot">
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--cancel" data-modal-action="cancel">${k}</button>
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--confirm" data-modal-action="confirm">${N}</button>
          </div>
        </div>`,B!=null){let t=w.querySelector(".admin-hud-modal__title");t&&(t.textContent=String(B))}if(x!=null){let t=w.querySelector("[data-modal-body]");t&&(t.textContent=String(x))}if(a){let t=w.querySelector("[data-modal-body]");t.innerHTML="",t.appendChild(E)}w.addEventListener("click",function(t){let l=t.target.closest("[data-modal-action]");l&&(t.stopPropagation(),$(l.dataset.modalAction==="confirm"))}),document.body.appendChild(w),document.addEventListener("keydown",A);let i=u==="cancel"||u==="confirm"?u:P==="danger"?"cancel":"confirm";requestAnimationFrame(()=>{w.querySelector(`.admin-hud-modal__btn--${i}`)?.focus({focusVisible:!0})})})}window.HudConfirm={open:C}})()});var ut=ge(()=>{(function(){"use strict";var c=8,f=30;function m(x,N){return window.ServerI18n?window.ServerI18n.t(x,N):x}function _(x,N){return x?x.length>N?x.slice(0,N)+"\u2026":x:""}function M(x){return m(x==="keyword"?"blockLabelKeyword":"blockLabelFingerprint")}function $(x,N){return x==="keyword"?_(N,f):N.slice(0,c)}async function A(x,N,k){if(!N)return{ok:!1,error:"empty-value"};try{var b={type:x==="keyword"?"keyword":"fingerprint",value:N};k&&(b.reason=k);var u=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});return u.ok?{ok:!0}:{ok:!1,error:"HTTP "+u.status}}catch(w){return{ok:!1,error:w&&w.message||"network"}}}async function C(x,N,k){if(!x)return{ok:!1,error:"empty-fingerprint"};var b=parseInt(N||0,10)||0;try{var u=await window.csrfFetch("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:x,duration_s:b,reason:k||"",kind:"ban"})});return u.ok?{ok:!0}:{ok:!1,error:"HTTP "+u.status}}catch(w){return{ok:!1,error:w&&w.message||"network"}}}async function q(x){if(!x)return{ok:!1,error:"empty-message-id"};try{var N=await window.csrfFetch("/admin/overlay/recall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:x})});return N.ok?{ok:!0}:{ok:!1,error:"HTTP "+N.status}}catch(k){return{ok:!1,error:k&&k.message||"network"}}}function L(x,N){return window.HudConfirm?window.HudConfirm.open({icon:"\u2298",title:m("lfBlockTitle"),subtitle:m("cfmSubBlockFuture"),severity:"danger",bodyText:m("blockConfirm").replace("{label}",M(x)).replace("{display}",$(x,N)),confirmLabel:m("lfBlockTitle")}):(window.showToast&&window.showToast(m("blockFailed"),!1),Promise.resolve(!1))}function T(x,N,k){window.showToast&&window.showToast(x?m(N,k||{}):m("blockFailed"),!!x)}async function y(x,N){if(!x||(N=N||{},!N.skipConfirm&&!await L("keyword",x)))return!1;var k=await A("keyword",x);return T(k.ok,"blockFallback",{label:M("keyword"),display:$("keyword",x)}),k.ok}async function g(x,N){if(!x||(N=N||{},!N.skipConfirm&&!await L("fingerprint",x)))return!1;var k=await A("fingerprint",x,N.reason);return T(k.ok,"blockFallback",{label:M("fingerprint"),display:$("fingerprint",x)}),k.ok}function P(x){var N=window.AdminUtils&&window.AdminUtils.escapeHtml;return N?N(x):String(x??"").replace(/[&<>"']/g,function(k){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[k]})}async function E(x){x=x||{};var N=x.fp;if(!N||N==="\u2014")return null;if(!window.HudConfirm)return window.showToast&&window.showToast(m("blockFailed"),!1),null;for(var k=x.nick||m("msgDrawerAnonymous"),b=0,u=0;u<N.length;u++)b=b*31+N.charCodeAt(u)&65535;b=b%360;var w=document.createElement("div");w.innerHTML='<div class="admin-bancfm-target"><span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 '+b+')">'+P(k.slice(0,2).toUpperCase())+'</span><div class="admin-bancfm-meta"><div class="nick">@'+P(k)+'</div><div class="fp">fp:'+P(N.slice(0,12))+"</div>"+(x.meta?'<div class="ip">'+P(x.meta)+"</div>":"")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+P(m("msgDrawerBanDurationLabel"))+'</div><div class="admin-bancfm-duration" role="radiogroup" aria-label="'+P(m("msgDrawerBanDurationLabel"))+'">'+[["3600","msgDrawerDurationHour1"],["86400","msgDrawerDurationHour24"],["604800","msgDrawerDurationDay7"],["0","msgDrawerPermanent"]].filter(function(i){return!x.permanentOnly||i[0]==="0"}).map(function(i){var t=i[0]==="0";return'<span class="admin-bancfm-dchip'+(t?" is-active":"")+'" role="radio" aria-checked="'+t+'" tabindex="0" data-ban-duration="'+i[0]+'">'+P(m(i[1]))+"</span>"}).join("")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+P(m("msgDrawerReasonLabel"))+'</div><input type="text" class="admin-bancfm-reason" data-ban-reason placeholder="'+P(m("msgDrawerReasonPlaceholder"))+'" maxlength="200" /></div><div class="admin-bancfm-warn">'+P(m("msgDrawerBanWarn"))+"</div>";function v(i){w.querySelectorAll(".admin-bancfm-dchip").forEach(function(t){t.classList.remove("is-active"),t.setAttribute("aria-checked","false")}),i.classList.add("is-active"),i.setAttribute("aria-checked","true")}w.addEventListener("click",function(i){var t=i.target.closest("[data-ban-duration]");t&&v(t)}),w.addEventListener("keydown",function(i){if(!(i.key!=="Enter"&&i.key!==" ")){var t=i.target.closest("[data-ban-duration]");t&&(i.preventDefault(),v(t))}});var s=await window.HudConfirm.open({icon:"\u2298",title:m("msgDrawerBanConfirmTitle"),subtitle:m("cfmSubBanConfirm"),severity:"danger",body:w,confirmLabel:m("msgDrawerConfirmBan"),cancelLabel:m("cancel"),width:480});if(!s)return null;var a=w.querySelector(".admin-bancfm-dchip.is-active");return{seconds:a&&parseInt(a.dataset.banDuration||"0",10)||0,label:a?a.textContent.trim():m("msgDrawerPermanent"),reason:((w.querySelector("[data-ban-reason]")||{}).value||"").trim()}}function B(x,N){return N.seconds>0?C(x,N.seconds,N.reason):A("fingerprint",x,N.reason)}window.AdminModeration={chooseFingerprintBan:E,applyFingerprintBan:B,callBlock:A,banFingerprint:C,recall:q,blockKeyword:y,blockFingerprint:g}})()});var mt=ge(()=>{(function(){"use strict";function f(C){let q=document.createElement("div");return q.className="admin-skel-slow",q.hidden=!0,q.textContent=window.ServerI18n&&ServerI18n.t("skeletonSlowHint")||"\u9023\u7DDA\u8F03\u6162\u2026",C.appendChild(q),setTimeout(function(){q.isConnected&&(q.hidden=!1)},3e3),C}function m(C,q){let L=document.createElement("div");if(L.className="admin-skel "+(C||""),q)for(let T in q)L.style[T]=q[T];return L}function _({rows:C=8}={}){let q=document.createElement("div");q.className="admin-skel-card admin-skel-list";let L=document.createElement("div");L.className="admin-skel-list__head",[60,80,140,200,80].forEach(T=>{L.appendChild(m("admin-skel-bar",{width:T+"px",height:"10px"}))}),q.appendChild(L);for(let T=0;T<C;T++){let y=document.createElement("div");y.className="admin-skel-list__row",y.appendChild(m("admin-skel-circle",{width:"24px",height:"24px"}));let g=document.createElement("div");g.className="admin-skel-list__col",g.appendChild(m("admin-skel-bar",{width:50+T*13%40+"%",height:"10px"})),g.appendChild(m("admin-skel-bar",{width:30+T*7%30+"%",height:"8px"})),y.appendChild(g),y.appendChild(m("admin-skel-bar",{width:"60px",height:"10px"})),q.appendChild(y)}return f(q)}function M({cols:C=4}={}){let q=document.createElement("div");q.className="admin-skel-stats",q.style.gridTemplateColumns=`repeat(${C}, 1fr)`;for(let L=0;L<C;L++){let T=document.createElement("div");T.className="admin-skel-card admin-skel-tile",T.appendChild(m("admin-skel-bar",{width:"60px",height:"8px"})),T.appendChild(m("admin-skel-bar",{width:"80px",height:"28px"})),T.appendChild(m("admin-skel-bar",{width:"100%",height:"18px"})),T.appendChild(m("admin-skel-bar",{width:"90px",height:"8px"})),q.appendChild(T)}return f(q)}function $(){let C=document.createElement("div");C.className="admin-skel-card admin-skel-chart";let q=document.createElement("div");q.className="admin-skel-chart__head",q.appendChild(m("admin-skel-bar",{width:"120px",height:"10px"}));let L=document.createElement("span");L.style.flex="1",q.appendChild(L),q.appendChild(m("admin-skel-bar",{width:"80px",height:"10px"})),C.appendChild(q);let T=document.createElement("div");T.className="admin-skel-chart__body";let y=document.createElement("div");y.className="admin-skel-chart__y",[100,75,50,25,0].forEach(()=>y.appendChild(m("admin-skel-bar",{width:"24px",height:"6px"}))),T.appendChild(y);let g=document.createElement("div");return g.className="admin-skel-chart__bars",[38,55,22,70,48,33,62,45,78,28,52,41,67,31,58,49,73,36,51,64,29,47,56,39].forEach(E=>g.appendChild(m("admin-skel-bar admin-skel-chart__bar",{height:E+"%"}))),T.appendChild(g),C.appendChild(T),f(C)}function A(C,q){let L={listRows:_,statsTiles:M,chart:$}[C];return L?L(q||{}).outerHTML:""}window.AdminSkeletons={listRows:_,statsTiles:M,chart:$,html:A}})()});var pt=ge(()=>{(function(){"use strict";let c={cyan:"var(--color-ink-accent)",amber:"var(--color-ink-warning)",lime:"var(--color-ink-success)",crimson:"var(--color-ink-error)",textDim:"var(--color-text-muted)"},f={sessions:{icon:"\u25F7",titleKey:"emptySessionsTitle",descKey:"emptySessionsDesc",actionLabelKey:"emptySessionsAction",action:()=>{location.hash="#/overlay"},accent:c.cyan},polls:{icon:"\u22B7",titleKey:"emptyPollsTitle",descKey:"emptyPollsDesc",actionLabelKey:"emptyPollsAction",action:()=>{location.hash="#/polls"},accent:c.amber},audience:{icon:"\u25C9",titleKey:"emptyAudienceTitle",descKey:"emptyAudienceDesc",accent:c.lime},events:{icon:"\u2299",titleKey:"emptyEventsTitle",descKey:"emptyEventsDesc",accent:c.lime},messages:{icon:"\u2261",titleKey:"emptyMessagesTitle",descKey:"emptyMessagesDesc",accent:c.cyan},blacklist:{icon:"\u2298",titleKey:"emptyBlacklistTitle",descKey:"emptyBlacklistDesc",actionLabelKey:"emptyBlacklistAction",action:()=>{location.hash="#/moderation/blacklist"},accent:c.crimson},filters:{icon:"\u26A1",titleKey:"emptyFiltersTitle",descKey:"emptyFiltersDesc",actionLabelKey:"emptyFiltersAction",action:()=>{location.hash="#/moderation"},accent:c.amber},scheduler:{icon:"\u25F7",titleKey:"emptySchedulerTitle",descKey:"emptySchedulerDesc",actionLabelKey:"emptySchedulerAction",action:()=>{location.hash="#/system/scheduler"},accent:c.cyan}};function m(M){let{icon:$="\xB7",title:A="",desc:C="",accent:q=c.cyan,ctaAccent:L,actionLabel:T,action:y,extra:g}=M||{},P=document.createElement("div");P.className="admin-empty",P.dataset.empty="1",P.style.setProperty("--admin-empty-accent",q),L&&P.style.setProperty("--admin-empty-cta",L);let E=document.createElement("div");if(E.className="admin-empty__icon",E.textContent=$,P.appendChild(E),A){let B=document.createElement("div");B.className="admin-empty__title",B.textContent=A,P.appendChild(B)}if(C){let B=document.createElement("div");B.className="admin-empty__desc",B.textContent=C,P.appendChild(B)}if(T){let B=document.createElement("button");B.type="button",B.className="admin-empty__btn",B.textContent=T,typeof y=="function"&&B.addEventListener("click",y),P.appendChild(B)}if(g){let B=document.createElement("div");B.className="admin-empty__extra",typeof g=="string"?B.innerHTML=g:B.appendChild(g),P.appendChild(B)}return P}function _(M){let $=f[M];if(!$)return m({title:ServerI18n.t("emptyNoData"),desc:""});let A=Object.assign({},$,{title:$.titleKey?ServerI18n.t($.titleKey):$.title,desc:$.descKey?ServerI18n.t($.descKey):$.desc,actionLabel:$.actionLabelKey?ServerI18n.t($.actionLabelKey):$.actionLabel});return m(A)}window.AdminEmpty={render:_,renderCustom:m,PRESETS:f}})()});var ft=ge(()=>{(function(){"use strict";var c=8;function f(A){return A?String(A).slice(0,c):""}function m(A){if(!A||typeof A!="object")return{nickname:"",fp:"",ip:""};var C=A.fingerprint||A.fp||A.hash||"",q=A.clientIp||A.client_ip||A.ip||"",L=A.nickname||A.nick||"";return{nickname:String(L||""),fp:String(C||""),ip:String(q||"")}}function _(A){if(!A||!window.crypto||!window.crypto.subtle||!window.TextEncoder)return Promise.resolve(null);try{var C=new TextEncoder().encode(String(A));return window.crypto.subtle.digest("SHA-256",C).then(function(q){var L=Array.from(new Uint8Array(q));return L.map(function(T){return T.toString(16).padStart(2,"0")}).join("").slice(0,12)}).catch(function(){return null})}catch{return Promise.resolve(null)}}function M(A){if(location.hash!=="#/system")try{location.hash="#/system"}catch{}var C=document.getElementById("sec-fingerprints");if(C&&!C.open&&(C.open=!0),C)try{C.scrollIntoView({behavior:"smooth",block:"start"})}catch{}_(A).then(function(q){if(q)var L=0,T=setInterval(function(){L+=1;var y=document.querySelector('[data-fp-hash="'+q+'"]');if(y){clearInterval(T),y.classList.add("admin-identity-flash"),setTimeout(function(){y.classList.remove("admin-identity-flash")},2e3);try{y.scrollIntoView({behavior:"smooth",block:"center"})}catch{}}else L>12&&clearInterval(T)},250)})}function $(A){A=A||{};var C=A.nickname||"",q=A.fp||"",L=A.ip||"",T=!!A.compact,y=typeof A.onNicknameClick=="function"?A.onNicknameClick:null,g=typeof A.onFpClick=="function"?A.onFpClick:M,P=document.createElement("span");P.className="admin-identity-row";var E;if(y?(E=document.createElement("button"),E.type="button",E.className="admin-identity-nick is-clickable",E.addEventListener("click",function(u){u.stopPropagation(),y(C)})):(E=document.createElement("span"),E.className="admin-identity-nick"),C)E.textContent="@"+C;else{var B="guest";try{if(typeof ServerI18n<"u"&&ServerI18n.t){var x=ServerI18n.t("anonymousPlaceholder");x&&x!=="anonymousPlaceholder"&&(B=x)}}catch{}E.textContent="@"+B,E.classList.add("is-guest")}if(C&&(E.title=C),P.appendChild(E),q){var N;if(g?(N=document.createElement("button"),N.type="button",N.className="admin-identity-fp is-clickable",N.addEventListener("click",function(u){u.stopPropagation(),g(q)})):(N=document.createElement("span"),N.className="admin-identity-fp"),q==="new"){var k=document.createElement("span");k.className="admin-identity-dot",N.appendChild(k),N.appendChild(document.createTextNode("fp:new"))}else N.textContent="fp:"+f(q);N.title=q,P.appendChild(N)}if(L&&!T){var b=document.createElement("span");b.className="admin-identity-ip",b.textContent=L,b.title=L,P.appendChild(b)}return P}window.AdminIdentity={render:$,parse:m,focusFingerprint:M,hashFp:_,FP_DISPLAY_LEN:c}})()});var vt=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function f(o,p){return window.csrfFetch(o,p)}function m(o,p){return window.showToast(o,p)}let _="default",M=[],$={},A=null,C=!1,q="sec-themes";function L(){let o=p=>c(ServerI18n.t(p));return`
      <div id="${q}" class="admin-style-themes lg:col-span-2">
        <div class="admin-style-themes-head">
          <span class="admin-ui-group-label" data-i18n="styleThemePacks">${o("styleThemePacks")}</span>
          <span class="admin-style-themes-actions">
            <button type="button" class="admin-ui-action" id="themeNewBtn">${o("themesNewBtn")}</button>
            <button type="button" id="themeReloadBtn" class="admin-ui-action admin-theme-reload-action">${o("themesReloadBtn")}</button>
          </span>
        </div>
        <div id="themesList">
          <span class="theme-pack-muted" style="padding:14px">${o("themesLoading")}</span>
        </div>
        <!-- \u300C<\u4E3B\u984C> \xB7 \u7D30\u90E8\u8A2D\u5B9A\u300D\uFF08\u8A2D\u8A08\u7A3F 08 \xB7 T1\uFF09\u3002\u4E3B\u984C\u6A94\u672C\u8EAB\u662F repo \u88E1\u7684
             YAML\uFF0C\u6539\u5B83\u7B49\u65BC\u6539\u7A0B\u5F0F\u78BC\uFF1B\u9019\u88E1\u8ABF\u7684\u503C\u5B58\u6210\u4E00\u5C64\u8986\u5BEB\uFF0C\u758A\u5728 YAML \u4E4B\u4E0A\u3002
             \u63CF\u908A\u8207\u9670\u5F71\u662F\u6A23\u5F0F\u8868\u7684\u5169\u5217\uFF0C\u9019\u88E1\u5269\u4E0B\u5C11\u7528\u7684\u5B57\u578B\u8207\u9810\u8A2D\u984F\u8272\u3002 -->
        <details class="admin-dsp2-fold admin-style-themes-detail" data-theme-detail-fold>
          <summary id="themeDetailLabel">\u2014</summary>
          <div class="admin-ui-group" id="themeDetail" data-theme-detail>
            <div class="admin-ui-group-row is-tall">
              <label class="lbl" for="themeOvFont">${o("themeDetailFont")}</label>
              <span class="val">
                <select class="admin-ui-input" data-theme-ov="font_family" id="themeOvFont"></select>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <label class="lbl" for="themeOvColor">${o("themeDetailColor")}
                <span class="sub">${o("themeDetailColorHint")}</span>
              </label>
              <span class="val">
                <input type="color" class="admin-ui-input" data-theme-ov="color" id="themeOvColor" />
                <button type="button" class="admin-ui-action" data-theme-ov-clear="color" hidden>${o("themeDetailFontInherit")}</button>
              </span>
            </div>
          </div>
          <div class="theme-pack-sample" id="themeDetailPreview">
            <span class="theme-pack-sample-label">${o("themesSampleLabel")}</span>
            <span class="theme-pack-sample-line" data-theme-preview-line>
              <span class="theme-pack-sample-nick">${c(B)}</span>${c(ServerI18n.t("viewerPreviewSample"))}
            </span>
          </div>
        </details>
      </div>`}function T(){if(document.getElementById(q))return!1;let o=document.getElementById("settings-grid");return o?(o.insertAdjacentHTML("beforeend",L()),!0):!1}function y(){document.dispatchEvent(new CustomEvent("admin-themes-changed",{detail:{active:_}}))}function g(){let o=document.getElementById("themesList");o&&window.AdminSkeletons&&(o.innerHTML="",o.appendChild(window.AdminSkeletons.listRows({rows:4})))}async function P(o){o&&C||g();try{let p=await f("/admin/themes");if(!p.ok)return!1;let F=await p.json();return _=F.active||"default",M=F.themes||[],$=F.overrides||{},A=F.style_defaults||null,C=!0,w(M,_),a(),y(),!0}catch(p){return console.warn("[Themes] Failed to fetch themes:",p),!1}}async function E(o){let p;try{p=await f("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:o})})}catch{return{ok:!1,error:""}}return p.ok?(_=o,await P(!0)||(A=null,w(M,o),a(),y()),{ok:!0,error:""}):{ok:!1,error:(await p.json().catch(()=>({}))).error||""}}var B="guest";function x(o,p){var F=String(o||"").trim();return/^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\))$/.test(F)?F:p}function N(o){var p=String(o||"").trim(),F=p.match(/^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/);return F&&(p="#"+F[1]+F[1]+F[2]+F[2]+F[3]+F[3]),/^[0-9a-fA-F]{6}$/.test(p)&&(p="#"+p),/^#[0-9a-fA-F]{6}$/.test(p)?p.toLowerCase():null}function k(o){var p=$[o.name]||{},F=A&&A.Color&&A.Color.global;return N(p.color)||N(F)||"#ffffff"}function b(o){var p=o.styles||{},F=k(o),I=["color:"+F];if(p.textStroke){var D=Math.max(0,Math.min(6,Number(p.strokeWidth)||0));I.push("-webkit-text-stroke:"+D+"px "+x(p.strokeColor,"#000000")),I.push("paint-order:stroke fill")}if(p.textShadow){var U=Math.max(0,Math.min(40,Number(p.shadowBlur)||0));I.push("text-shadow:0 0 "+U+"px "+F)}var z=($[o.name]||{}).font_family||A&&A.FontFamily&&A.FontFamily.global;return z&&/^[\w\s-]{1,40}$/.test(z)&&I.push("font-family:'"+z+"', var(--font-sans)"),o.font&&Number(o.font.weight)&&I.push("font-weight:"+Math.max(100,Math.min(900,Number(o.font.weight)))),I.join(";")}function u(o){var p=o.bg&&o.bg.gradient;return p&&/^linear-gradient\([^;"'<>]{1,200}\)$/.test(String(p).trim())?"background:"+String(p).trim():""}function w(o,p){let F=document.getElementById("themesList");if(F){if(F.innerHTML="",o.length===0){F.innerHTML='<span class="theme-pack-muted" style="padding:14px">'+ServerI18n.t("noThemesFound")+"</span>";return}o.forEach(I=>{let D=I.name===p,U=c(ServerI18n.t("theme_"+I.name)!=="theme_"+I.name?ServerI18n.t("theme_"+I.name):I.label||I.name),z=document.createElement("div");z.className=`theme-pack-card${D?" is-active":""}`,z.innerHTML=`
        <div class="theme-pack-name">${U}</div>
        <div class="theme-pack-sample" style="${c(u(I))}">
          <span class="theme-pack-sample-label">${ServerI18n.t("themesSampleLabel")}</span>
          <span class="theme-pack-sample-line" style="${c(b(I))}">
            <span class="theme-pack-sample-nick">${c(B)}</span>
            ${c(ServerI18n.t("viewerPreviewSample"))}
          </span>
        </div>
        <div class="theme-pack-actions">
          ${I.custom?`<button class="admin-ui-action theme-delete-btn" data-theme="${c(I.name)}">${ServerI18n.t("themesDeleteBtn")}</button>`:""}
          ${D?'<span class="admin-ui-chip admin-theme-pack-status is-active">'+ServerI18n.t("themesActiveChip")+"</span>":`<button class="admin-ui-action is-primary admin-theme-pack-action theme-activate-btn" data-theme="${c(I.name)}">${ServerI18n.t("themesActivateBtn")}</button>`}
        </div>
      `,F.appendChild(z)}),F.querySelectorAll(".theme-delete-btn").forEach(I=>{I.addEventListener("click",async()=>{let D=I.dataset.theme;if(await window.HudConfirm.open({title:ServerI18n.t("themesDeleteBtn"),severity:"danger",body:ServerI18n.t("themesDeleteConfirm"),confirmLabel:ServerI18n.t("themesDeleteBtn"),cancelLabel:ServerI18n.t("cancel")}))try{let z=await f("/admin/themes/"+encodeURIComponent(D),{method:"DELETE"});if(!z.ok)throw new Error("HTTP "+z.status);m(ServerI18n.t("themeDeleted"),!0),P()}catch{m(ServerI18n.t("themesDeleteFailed"),!1)}})}),F.querySelectorAll(".theme-activate-btn").forEach(I=>{I.addEventListener("click",async()=>{let D=await E(I.dataset.theme);D.ok?m(ServerI18n.t("themeActivated"),!0):m(D.error||ServerI18n.t("setThemeFailed"),!1)})})}}function v(){return M.find(o=>o.name===_)||null}function s(o,p){let F=$[_]||{};if(F[o])return F[o];let I=p&&p.styles||{};return o==="stroke"?I.textStroke?Number(I.strokeWidth)>=3?"thick":"thin":"none":I.textShadow?Number(I.shadowBlur)>=10?"strong":"soft":"none"}function a(){let o=document.getElementById("themeDetail"),p=document.getElementById("themeDetailLabel");if(!o||!p)return;let F=v();if(!F)return;let I=ServerI18n.t("theme_"+F.name)!=="theme_"+F.name?ServerI18n.t("theme_"+F.name):F.label||F.name;p.textContent=ServerI18n.t("themeDetailGroup",{name:I});let D=$[_]||{},U=o.querySelector('[data-theme-ov="color"]');U&&(U.value=N(D.color)||k(F));let z=o.querySelector('[data-theme-ov-clear="color"]');z&&(z.hidden=!D.color),t(),l(F)}var i=[];function t(){let o=document.getElementById("themeOvFont");if(!o)return;let F=($[_]||{}).font_family||"";o.innerHTML=`<option value="">${c(ServerI18n.t("themeDetailFontInherit"))}</option>`+i.map(I=>{let D=String(I.name||I);return`<option value="${c(D)}"${D===F?" selected":""}>${c(D)}</option>`}).join("")}function l(o){let p=document.querySelector("[data-theme-preview-line]");p&&p.setAttribute("style",b(o))}async function d(o){try{let p=await f("/admin/themes/"+encodeURIComponent(_)+"/overrides",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)});if(!p.ok)throw new Error("HTTP "+p.status);m(ServerI18n.t("themeDetailSaved"),!0),await P(!0)}catch{m(ServerI18n.t("themeDetailSaveFailed"),!1)}}function r(){let o=document.getElementById("themeDetail");o&&(o.addEventListener("change",p=>{let F=p.target.closest("[data-theme-ov]");F&&d({[F.getAttribute("data-theme-ov")]:F.value})}),o.addEventListener("click",p=>{let F=p.target.closest("[data-theme-ov-clear]");F&&d({[F.getAttribute("data-theme-ov-clear")]:""})}))}function e(){let o=document.getElementById("themeNewBtn");o&&o.addEventListener("click",async()=>{let p=window.prompt(ServerI18n.t("themesNewPrompt"),"");if(!(!p||!p.trim()))try{let F=await f("/admin/themes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:p.trim(),base:_})});if(!F.ok)throw new Error("HTTP "+F.status);m(ServerI18n.t("themeCreated"),!0),P()}catch{m(ServerI18n.t("themesNewFailed"),!1)}})}function n(){let o=T();if(P(),!o)return;r(),e();let p=document.getElementById("themeReloadBtn");p&&p.addEventListener("click",async()=>{try{(await f("/admin/themes/reload",{method:"POST",headers:{"Content-Type":"application/json"}})).ok?(m(ServerI18n.t("themesReloaded")),P()):m(ServerI18n.t("themesReloadFailed"),!1)}catch{m(ServerI18n.t("themesReloadFailed"),!1)}})}window.AdminThemes={init:n,setFontOptions(o){i=o,t()},segOf(o){let p=v();return C&&p?s(o,p):null},activeStyles(){let o=v();return o&&o.styles||{}},styleDefaults(){return A},activate:E,refresh(){return P(!0)},setSeg(o,p){return o!=="stroke"&&o!=="shadow"?Promise.resolve():d({[o]:p})}}})()});var ht=ge(()=>{(function(){"use strict";function c(h,S){return window.csrfFetch(h,S)}function f(h,S){return window.showToast(h,S)}var m=window.ServerI18n;function _(h,S){return window.AdminUtils.styleTag(h,S)}let M=null;function $(){let h=document.getElementById("effectEditModal");return h?Array.from(h.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(S=>!S.hasAttribute("disabled")&&S.getAttribute("aria-hidden")!=="true"):[]}function A(h){let S=document.getElementById("effectEditModal");if(!S||S.classList.contains("hidden"))return;if(h.key==="Escape"){h.preventDefault(),C();return}if(h.key!=="Tab")return;let K=$();if(K.length===0){h.preventDefault();return}let H=K[0],W=K[K.length-1],Z=document.activeElement;h.shiftKey&&Z===H?(h.preventDefault(),W.focus()):!h.shiftKey&&Z===W&&(h.preventDefault(),H.focus())}function C(){let h=document.getElementById("effectEditModal");h&&(h.classList.add("hidden"),h.classList.remove("flex"),h.removeEventListener("keydown",A),M&&(M.focus(),M=null))}let q={blink:"dme-blink 0.6s step-start infinite",bounce:"dme-bounce 0.6s ease-in-out infinite",glow:"dme-glow-medium 1.2s ease-in-out infinite",rainbow:"dme-rainbow 2s linear infinite",shake:"dme-shake 0.25s ease-in-out infinite",spin:"dme-spin 1.5s linear infinite normal",wave:"dme-wave 0.5s ease-in-out infinite",zoom:"dme-zoom 0.8s ease-in-out infinite"};window.AdminEffectsMeta={isBuiltin:function(h){return!!q[h]}};let L=new Map,T=new Map;function y(h){if(!h||!h.styleId||!h.keyframes)return;let S="dme-user-"+h.styleId;if(document.getElementById(S))return;let K=document.createElement("style");K.id=S,K.textContent=h.keyframes,document.head.appendChild(K)}async function g(h){if(L.has(h))return L.get(h);if(T.has(h))return T.get(h);let S=(async()=>{try{let K=await c(`/admin/effects/${encodeURIComponent(h)}/content`);if(!K.ok)throw new Error("content fetch failed");let H=await K.json(),W=H&&H.content||"";if(!W)throw new Error("empty content");let Z=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:W,params:{}})});if(!Z.ok)throw new Error("preview failed");let ee=await Z.json();if(!ee||!ee.animation)throw new Error("no animation");return y(ee),L.set(h,ee),ee}catch{return L.set(h,"failed"),null}finally{T.delete(h)}})();return T.set(h,S),S}function P(h,S){let K=h.querySelector(".effect-demo-text");if(!K)return;K.style.animation=S.animation||"",S.animationComposition&&(K.style.animationComposition=S.animationComposition),K.style.animationPlayState="paused";let H=B();H&&H.observe(h)}let E=null;function B(){return E||(typeof IntersectionObserver>"u"?null:(E=new IntersectionObserver(h=>{h.forEach(S=>{let K=S.target.querySelector(".effect-demo-text");K&&(K.style.animationPlayState=S.intersectionRatio>=.5?"running":"paused")})},{threshold:[0,.5,1]}),E))}let x=null;function N(h){let S=document.getElementById("effectPreviewParams");if(!S)return{};let K;try{let W=h.split(`
`),Z=!1,ee=0,ae=null,le=0,ue={};for(let Ie of W){let ke=Ie.trimStart(),xe=Ie.length-ke.length;if(ke.startsWith("params:")){Z=!0,ee=xe;continue}if(!Z||ke===""||ke.startsWith("#"))continue;if(xe<=ee&&!ke.startsWith("params:")){Z=!1;continue}let X=ke.match(/^([a-zA-Z0-9_]+):\s*$/);if(X&&xe===ee+2){ae=X[1],le=xe,ue[ae]={};continue}if(ae&&xe>le){let te=ke.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);if(te){let re=te[1],oe=te[2].trim();if((oe.startsWith('"')&&oe.endsWith('"')||oe.startsWith("'")&&oe.endsWith("'"))&&(oe=oe.slice(1,-1)),re!=="options"){let me=Number(oe);ue[ae][re]=isNaN(me)?oe:me}}if(ke.startsWith("- value:")){ue[ae].options||(ue[ae].options=[]);let re=ke.match(/^- value:\s*(.+)$/);if(re){let oe=re[1].trim();(oe.startsWith('"')&&oe.endsWith('"')||oe.startsWith("'")&&oe.endsWith("'"))&&(oe=oe.slice(1,-1)),ue[ae].options.push({value:oe,label:oe})}}if(ke.startsWith("label:")&&ue[ae].options&&ue[ae].options.length>0){let re=ke.match(/^label:\s*(.+)$/);if(re){let oe=re[1].trim();(oe.startsWith('"')&&oe.endsWith('"')||oe.startsWith("'")&&oe.endsWith("'"))&&(oe=oe.slice(1,-1)),ue[ae].options[ue[ae].options.length-1].label=oe}}}}K=ue}catch{K={}}S.innerHTML="";let H={};for(let[W,Z]of Object.entries(K||{})){let ee=Z.type||"float",ae=document.createElement("div");ae.className="flex flex-col gap-0.5";let le=document.createElement("label");if(le.className="font-mono",le.style.cssText="font-size:0.65rem;color:var(--color-text-muted)",le.textContent=`${W} (${ee})`,ae.appendChild(le),ee==="select"&&Array.isArray(Z.options)){let ue=document.createElement("select");ue.className="admin-ui-select",ue.style.cssText="font-size:13px;padding:4px 8px",ue.dataset.paramKey=W;for(let Ie of Z.options){let ke=document.createElement("option");ke.value=Ie.value,ke.textContent=Ie.label||Ie.value,Ie.value===String(Z.default)&&(ke.selected=!0),ue.appendChild(ke)}H[W]=String(Z.default||Z.options[0]&&Z.options[0].value||""),ue.addEventListener("change",()=>{u()}),ae.appendChild(ue)}else{let ue=Z.min!=null?Z.min:0,Ie=Z.max!=null?Z.max:10,ke=Z.step!=null?Z.step:ee==="int"?1:.1,xe=Z.default!=null?Z.default:ue,X=document.createElement("div");X.className="flex items-center gap-2";let te=document.createElement("input");te.type="range",te.min=ue,te.max=Ie,te.step=ke,te.value=xe,te.dataset.paramKey=W,te.className="flex-1",te.style.accentColor="var(--color-primary)";let re=document.createElement("span");re.className="font-mono",re.style.cssText="font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right",re.textContent=String(xe),te.addEventListener("input",()=>{re.textContent=te.value,u()}),X.appendChild(te),X.appendChild(re),ae.appendChild(X),H[W]=xe}S.appendChild(ae)}return H}function k(){let h=document.getElementById("effectPreviewParams");if(!h)return{};let S={};return h.querySelectorAll("[data-param-key]").forEach(K=>{S[K.dataset.paramKey]=K.type==="range"?Number(K.value):K.value}),S}async function b(){let h=document.getElementById("effectEditModalTextarea"),S=document.getElementById("effectPreviewText"),K=document.getElementById("effectPreviewStyle"),H=document.getElementById("effectPreviewError");if(!h||!S||!K)return;let W=h.value;if(!W||W===m.t("effectLoadContent")||W===m.t("effectsNetworkError"))return;let Z=k();H?.classList.add("hidden");try{let ee=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:W,params:Z})}),ae=await ee.json().catch(()=>({}));ee.ok?(K.textContent=ae.keyframes||"",S.style.animation=ae.animation||"none",S.style.animationComposition=ae.animationComposition||""):(S.style.animation="none",K.textContent="",H&&(H.textContent=ae.error||m.t("previewFailed"),H.classList.remove("hidden")))}catch{S.style.animation="none",K.textContent="",H&&(H.textContent=m.t("effectsNetworkError"),H.classList.remove("hidden"))}}function u(){clearTimeout(x),x=setTimeout(()=>b(),500)}async function w(){document.getElementById("effectEditModal")||(document.body.insertAdjacentHTML("beforeend",`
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
                  <p class="text-xs font-semibold m-0" style="color:var(--color-text-muted)">${m.t("livePreviewLabel")}</p>
                  <button id="effectPreviewRefreshBtn" class="admin-ui-action admin-fx-preview-refresh">${m.t("refresh")}</button>
                </div>
                <div id="effectPreviewBox" style="background:var(--color-bg-elevated);padding:20px;border-radius:8px;display:flex;align-items:center;justify-content:center;min-height:80px;">
                  <span id="effectPreviewText" style="font-size:34px;color:var(--color-text-strong);display:inline-block;">${m.t("previewText")}</span>
                </div>
                ${_("effectPreviewStyle","")}
                <div id="effectPreviewParams" class="flex flex-col gap-2"></div>
                <p id="effectPreviewError" class="text-xs m-0 hidden" style="color: var(--color-ink-error)"></p>
              </div>
            </div>
            <div class="flex justify-end gap-2 px-5 py-3 shrink-0" style="border-top:1px solid var(--admin-line)">
              <button id="effectEditModalCancel" class="admin-ui-action admin-fx-modal-action">${m.t("cancel")}</button>
              <button id="effectEditModalSave" class="admin-ui-action is-primary admin-fx-modal-action">${m.t("saveChanges")}</button>
            </div>
          </div>
        </div>
      `),document.getElementById("effectEditModalClose").addEventListener("click",C),document.getElementById("effectEditModalCancel").addEventListener("click",C),document.getElementById("effectEditModal").addEventListener("click",W=>{W.target===W.currentTarget&&C()}),document.getElementById("effectEditModalTextarea").addEventListener("input",()=>{let W=document.getElementById("effectEditModalTextarea");W&&(N(W.value),u())}),document.getElementById("effectPreviewRefreshBtn").addEventListener("click",()=>{b()}),document.getElementById("effectEditModalSave").addEventListener("click",async()=>{let W=document.getElementById("effectEditModal"),Z=document.getElementById("effectEditModalTextarea"),ee=document.getElementById("effectEditModalSave"),ae=W?.dataset.effectName;if(!(!ae||!Z)){ee.disabled=!0;try{let le=await c("/admin/effects/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:ae,content:Z.value})}),ue=await le.json().catch(()=>({}));le.ok?(f(ue.message||m.t("effectSaveFallback"),!0),C(),await a()):f(ue.error||m.t("saveFailed"),!1)}catch{f(m.t("effectsNetworkError"),!1)}finally{ee.disabled=!1}}})),await a(),document.getElementById("effectReloadBtn")?.addEventListener("click",async()=>{let W=document.getElementById("effectReloadBtn");W&&(W.disabled=!0);try{let Z=await c("/admin/effects/reload",{method:"POST"}),ee=await Z.json().catch(()=>({}));Z.ok?(f(ee.message||m.t("effectsReloadFallback")),await a()):f(ee.error||m.t("reloadFailed"),!1)}catch{f(m.t("effectsNetworkError"),!1)}finally{W&&(W.disabled=!1)}});async function h(W){if(!W)return;let Z=new FormData;Z.append("effectfile",W);try{let ee=await c("/admin/effects/upload",{method:"POST",body:Z}),ae=await ee.json().catch(()=>({}));ee.ok?(f(ae.message||m.t("effectUploadFallback")),await a()):f(ae.error||m.t("uploadFailed"),!1)}catch{f(m.t("effectsNetworkError"),!1)}}let S=document.getElementById("effectUploadInput"),K=S&&!S.dataset.uploadWired;K&&(S.dataset.uploadWired="1"),(K?S:null)?.addEventListener("change",async W=>{await h(W.target.files?.[0]),W.target.value=""});let H=document.getElementById("sec-effects-mgmt");if(H){let W=0,Z=ue=>{ue.preventDefault(),W++,H.classList.add("is-drag")},ee=ue=>{ue.preventDefault()},ae=ue=>{ue.preventDefault(),W=Math.max(0,W-1),W===0&&H.classList.remove("is-drag")},le=async ue=>{ue.preventDefault(),W=0,H.classList.remove("is-drag");let Ie=ue.dataTransfer?.files?.[0];if(Ie){if(!/\.(dme|dme\.zip)$/i.test(Ie.name)){f(m.t("fxToastBadExt"),!1);return}await h(Ie)}};H.addEventListener("dragenter",Z),H.addEventListener("dragover",ee),H.addEventListener("dragleave",ae),H.addEventListener("drop",le)}}function v(h){let S=(h||"").toLowerCase();return S.startsWith("glow")||S.includes("neon")?"GLOW":S.startsWith("shake")?"SHAKE":S.startsWith("wave")||S.startsWith("spin")||S.startsWith("bounce")||S.startsWith("zoom")||S.startsWith("fire")||S.includes("motion")?"MOTION":S.startsWith("rainbow")||S.startsWith("blink")||S.includes("color")?"COLOR":S.startsWith("type")||S.includes("text")?"TEXT":"MISC"}let s={all:[],filter:"ALL",selected:null};async function a(){let h=document.getElementById("effectsList");if(h)try{let S=await c("/admin/effects");if(!S.ok){h.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+m.t("effectsLoadFailed")+"</span>";return}let K=await S.json();s.all=K.effects||[],i(),l()}catch{h.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+m.t("effectsNetworkError")+"</span>"}}function i(){let h=document.getElementById("effectsFilterRow");if(!h)return;let S={GLOW:0,MOTION:0,COLOR:0,SHAKE:0,TEXT:0,MISC:0};s.all.forEach(ee=>{S[v(ee.name)]+=1});let K=s.all.length,H=[["ALL",m.t("fxChipAll"),K],["GLOW",m.t("fxCatGlow"),S.GLOW],["MOTION",m.t("fxCatMotion"),S.MOTION],["COLOR",m.t("fxCatColor"),S.COLOR],["SHAKE",m.t("fxCatShake"),S.SHAKE],["TEXT",m.t("fxCatText"),S.TEXT]];S.MISC>0&&H.push(["MISC",m.t("fxCatMisc"),S.MISC]);let W=H.map(([ee,ae,le])=>`<span class="hud-filter-chip ${s.filter===ee?"is-active":""}" data-effect-filter="${ee}">${ae} ${le}</span>`).join(""),Z=h.querySelector("[data-toolbar-spacer]");Z?(h.querySelectorAll("[data-effect-filter]").forEach(ee=>ee.remove()),Z.insertAdjacentHTML("beforebegin",W)):h.innerHTML=W,h.querySelectorAll("[data-effect-filter]").forEach(ee=>{ee.addEventListener("click",()=>{s.filter=ee.dataset.effectFilter,i(),l()})})}function t(h){let S=(ee,ae)=>{let le=document.querySelector(ee);le&&(le.textContent=ae==null?"\u2014":String(ae))},K=h.length,H=h.filter(ee=>ee.enabled!==!1).length,W=new Set(h.map(ee=>v(ee.name))),Z=h.filter(ee=>!q[ee.name]).length;S("[data-eflib-total]",K),S("[data-eflib-active]",H),S("[data-eflib-cats]",W.size),S("[data-eflib-user]",Z)}function l(){let h=document.getElementById("effectsList");if(!h)return;let S=s.all;t(S);let K=s.filter==="ALL"?S:S.filter(H=>v(H.name)===s.filter);if(!K.length){h.innerHTML='<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">'+(S.length?m.t("fxNoFilterMatch"):m.t("noEffectsLoaded"))+"</span>";return}E&&E.disconnect(),h.innerHTML="",K.forEach(H=>{let W=v(H.name),Z=W==="GLOW"?"is-glow":W==="COLOR"?"is-color":W==="TEXT"?"is-text":"",ee=q[H.name]||"",ae=!!ee,le=document.createElement("div");le.className="hud-effect-card"+(s.selected===H.name?" is-selected":""),le.dataset.effectName=H.name,le.title=[H.description,m.t("fxFileTitle",{name:H.filename})].filter(Boolean).join(`
`);var ue="effect_"+H.name;let Ie=m.t(ue)!==ue?m.t(ue):H.label||H.name,ke=m.t(ae?"fxAuthorBuiltin":"fxAuthorUser"),xe=ee?`animation:${ee};animation-play-state:paused;`:"";if(le.innerHTML=`
        <div class="hud-effect-card-preview effect-card-preview ${Z}"><span class="effect-demo-text" style="${xe}">ABC</span></div>
        <div>
          <div class="hud-effect-card-name">${d(Ie)}</div>
          <div class="hud-effect-card-meta">${d(m.t("fxCardMeta",{cat:m.t("fxCat"+W.charAt(0)+W.slice(1).toLowerCase())||W,author:ke}))}</div>
        </div>
        <div class="hud-effect-card-actions">
          <span class="hud-effect-chip is-on" data-role="on">${m.t("enabled")}</span>
          <button type="button" class="admin-ui-action" data-role="fire">${m.t("effectBroadcastNow")}</button>
          <button type="button" class="admin-ui-action" data-role="edit">${m.t("lbEdit")}</button>
          <button type="button" class="admin-ui-action is-danger" data-role="delete" style="margin-left:auto">${m.t("lbDelete")}</button>
        </div>
      `,h.appendChild(le),ee){let oe=B();oe&&oe.observe(le)}else{let oe=L.get(H.name);oe&&oe!=="failed"?(y(oe),P(le,oe)):oe!=="failed"&&g(H.name).then(me=>{if(!me)return;let de=h.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(H.name)}"]`);de&&P(de,me)})}le.addEventListener("click",oe=>{oe.target.closest("[data-role]")||F(H)});let X=le.querySelector('[data-role="fire"]');X.addEventListener("click",async()=>{if(!X.disabled){X.disabled=!0;try{let oe=await c("/admin/effects/"+encodeURIComponent(H.name)+"/fire",{method:"POST"}),me=await oe.json();if(!oe.ok||!me.fired)throw new Error(me.error||m.t("updateFailed"));f(m.t("effectBroadcastSent"),!0)}catch(oe){f(oe.message||m.t("effectsNetworkError"),!1)}finally{X.disabled=!1}}});let te=le.querySelector('[data-role="edit"]'),re=le.querySelector('[data-role="delete"]');te.addEventListener("click",async()=>{let oe=document.getElementById("effectEditModal"),me=document.getElementById("effectEditModalTitle"),de=document.getElementById("effectEditModalFile"),he=document.getElementById("effectEditModalTextarea"),Te=document.getElementById("effectEditModalSave");if(!oe)return;M=document.activeElement instanceof HTMLElement?document.activeElement:null,me.textContent=H.label||H.name,de.textContent=H.filename,he.value=m.t("effectLoadContent"),he.disabled=!0,Te.disabled=!0,oe.dataset.effectName=H.name,oe.classList.remove("hidden"),oe.classList.add("flex"),oe.addEventListener("keydown",A),he.focus();let Le=document.getElementById("effectPreviewText"),Be=document.getElementById("effectPreviewStyle"),Ne=document.getElementById("effectPreviewError"),Ae=document.getElementById("effectPreviewParams");Le&&(Le.style.animation="none"),Be&&(Be.textContent=""),Ne&&Ne.classList.add("hidden"),Ae&&(Ae.innerHTML="");try{let Me=await c(`/admin/effects/${encodeURIComponent(H.name)}/content`),Re=await Me.json().catch(()=>({}));Me.ok?(he.value=Re.content||"",he.disabled=!1,Te.disabled=!1,he.focus(),N(he.value),b()):(he.value=Re.error||m.t("effectLoadContentFailed"),f(Re.error||m.t("effectLoadContentFailed"),!1))}catch{he.value=m.t("effectsNetworkError"),f(m.t("effectsNetworkError"),!1)}}),re.addEventListener("click",async()=>{let oe=H.label||H.name;if(await window.HudConfirm?.open({icon:"\u2297",title:m.t("fxDeleteTitle"),subtitle:m.t("cfmSubDeleteUndone"),severity:"danger",body:`
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${m.t("fxDeleteBody",{name:`<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${oe}.dme</span>`})}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${m.t("fxDeleteWarn")}
                </div>`,confirmLabel:m.t("fxDeleteConfirm"),cancelLabel:m.t("cancel"),width:400}))try{let de=await c("/admin/effects/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:H.name})}),he=await de.json().catch(()=>({}));de.ok?(f(he.message||m.t("effectDeleteFallback"),!0),await a()):f(he.error||m.t("deleteFailed"),!1)}catch{f(m.t("effectsNetworkError"),!1)}})})}function d(h){return String(h??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function r(h){let S={name:"",label:"",description:"",params:[]};if(!h)return S;let K=h.split(`
`),H="top",W=null;for(let Z of K){let ee=Z.replace(/\r$/,""),ae=ee.trimStart();if(!ae||ae.startsWith("#"))continue;let le=ee.length-ae.length;if(le===0){if(H="top",W&&(S.params.push(W),W=null),ae==="params:"){H="params";continue}let ue=ae.match(/^([a-z_]+):\s*(.+)$/);ue&&(ue[1]==="name"?S.name=ue[2].trim():ue[1]==="label"?S.label=ue[2].trim():ue[1]==="description"&&(S.description=ue[2].trim()));continue}if(!(H!=="params"&&H!=="param-fields"&&H!=="options")){if(le===2&&(H==="params"||H==="param-fields"||H==="options")){W&&(S.params.push(W),W=null);let ue=ae.match(/^(\w+):$/);ue&&(W={key:ue[1]},H="param-fields");continue}if(le===4&&H==="param-fields"&&W){let ue=ae.match(/^(\w+):\s*(.*)$/);if(ue){let Ie=ue[1],ke=ue[2].trim();Ie==="label"?W.label=ke:Ie==="type"?W.type=ke:Ie==="default"?W.default=ke:Ie==="min"?W.min=parseFloat(ke):Ie==="max"?W.max=parseFloat(ke):Ie==="step"?W.step=parseFloat(ke):Ie==="options"&&(W.options=[],H="options")}continue}if(H==="options"&&W&&le>=6){let ue=ae.match(/^-\s*value:\s*(.+)$/);ue&&(W.options||(W.options=[]),W.options.push({value:ue[1].trim(),label:ue[1].trim()}));let Ie=ae.match(/^label:\s*(.+)$/);Ie&&W.options&&W.options.length>0&&(W.options[W.options.length-1].label=Ie[1].trim())}}}return W&&S.params.push(W),S}function e(h,S){let K=h.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms),H=K?K[1]:"",W=h.match(/^animation:\s*["']?(.+?)["']?\s*$/m),Z=W?W[1].trim():"";for(let ee of S.params){let ae=ee.default!==void 0?ee.default:"",le=new RegExp(`\\{${ee.key}\\}`,"g");H=H.replace(le,ae),Z=Z.replace(le,ae)}return{keyframes:H,animation:Z}}function n(h,S){if(h==="COLOR"){let K=S.find(H=>H.key==="duration");if(K&&K.default){let H=parseFloat(K.default);if(H<.25)return"crimson";if(H<.33)return"amber"}}if(h==="MOTION"){let K=S.find(H=>H.key==="height");if(K&&K.default){let H=parseFloat(K.default);if(H>30)return"crimson";if(H>24)return"amber"}}return"lime"}function o(h,S){return h==="COLOR"?S==="crimson"?m.t("fxHintFlashBlock"):S==="amber"?m.t("fxHintFlashWarn"):m.t("fxHintFlashOk"):S==="crimson"?m.t("fxHintAmpBlock"):S==="amber"?m.t("fxHintAmpWarn"):m.t("fxHintAmpOk")}function p(h,S){let K=r(S),{keyframes:H,animation:W}=e(S,K),Z=v(h.name),ee=K.params.filter(de=>de.type!=="select"),ae=K.params.filter(de=>de.type==="select"),le=n(Z,K.params),ue=le==="crimson"?"BLOCK":le==="amber"?"WARN":"OK",Ie=o(Z,le),ke="fx-anim-"+h.name.replace(/[^a-z0-9]/gi,"-"),xe=H&&W?_(ke,H):"",X=W?`animation:${W};animation-play-state:running;`:"",te=ee.map(de=>{let he=parseFloat(de.default)||0,Te=de.min??0,Le=de.max??100,Be=Math.max(0,Math.min(100,(he-Te)/(Le-Te)*100)),Ne=(de.label||"").match(/\(([^)]+)\)$/),Ae=Ne?Ne[1]:"",Me=de.label||de.key;return`<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${d(Me)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${he}<span style="color:var(--color-text-muted);margin-left:2px">${d(Ae)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${Be}%"></div>
          <div class="fx-slider-knob" style="left:${Be}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${Te}${d(Ae)}</span><span>${Le}${d(Ae)}</span>
        </div>
      </div>`}).join("")||`<span style="font-size:11px;color:var(--color-text-muted)">${m.t("fxNoNumericParams")}</span>`,re=ae.map(de=>{let he=de.options||[],Te=String(de.default||""),Le=he.map(Be=>`<span class="fx-radio-btn${Be.value===Te||Be.label===Te?" is-active":""}">${d(Be.label)}</span>`).join("");return`<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${d(de.label||de.key)}</div>
        <div class="fx-radio-group">${Le||"<span>\u2014</span>"}</div>
      </div>`}).join(""),oe=["dark","light","photo"].map(de=>{let he=de==="light"?"#0F172A":"#ffffff";return`<div class="fx-preview-cell is-${de}">
        <span class="fx-preview-bg-label">${de.toUpperCase()}</span>
        <span class="fx-preview-text" style="${X}color:${he}">ABC</span>
      </div>`}).join(""),me=`${xe}<div class="fx-param-body">
      <div>
        <div class="fx-section-head">${m.t("fxSectionParams")}</div>
        <div style="display:flex;flex-direction:column;gap:14px">${te}</div>
      </div>`;return re&&(me+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${m.t("fxSectionControls")}</div>
        <div style="display:flex;flex-direction:column;gap:12px">${re}</div>
      </div>`),me+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${m.t("uiLivePreview")}</div>
        <div class="fx-preview-3">${oe}</div>
      </div>
      <div class="fx-warn-box${le!=="lime"?" is-"+le:""}">
        <span class="fx-warn-chip${le!=="lime"?" is-"+le:""}">${ue}</span>
        <span class="fx-warn-text">${d(Ie)}</span>
      </div>
    </div>`,me}async function F(h){s.selected=h.name;let S=document.getElementById("effectsInspector"),K=document.getElementById("effectsInspectorTitle"),H=document.getElementById("effectsInspectorKicker"),W=document.getElementById("effectsInspectorBody");if(S){document.getElementById("effectsInspectorReload")?.removeAttribute("disabled"),document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled"),K&&(K.textContent=h.label||h.name),H&&(H.textContent="LOADING"),W&&(W.className="hud-inspector-body",W.textContent="# "+m.t("fxYamlLoading")),document.querySelectorAll(".hud-effect-card").forEach(Z=>{Z.classList.toggle("is-selected",Z.dataset.effectName===h.name)});try{let Z=await c(`/admin/effects/${encodeURIComponent(h.name)}/content`),ee=await Z.json().catch(()=>({}));if(Z.ok){let ae=ee.content||"";W&&(W.className="hud-inspector-body has-param-panel",W.innerHTML=p(h,ae)),H&&(H.textContent=v(h.name))}else W&&(W.className="hud-inspector-body",W.textContent="# "+(ee.error||m.t("effectLoadContentFailed"))),H&&(H.textContent="ERROR")}catch{W&&(W.className="hud-inspector-body",W.textContent="# "+m.t("effectsNetworkError")),H&&(H.textContent="NETWORK")}}}function I(){let h=document.getElementById("effectsInspectorReload"),S=document.getElementById("effectsInspectorEdit");h?.addEventListener("click",async()=>{if(!s.selected){f(m.t("fxSelectFirst"),!1);return}let K=s.all.find(H=>H.name===s.selected);K&&await F(K)}),S?.addEventListener("click",()=>{if(!s.selected){f(m.t("fxSelectFirst"),!1);return}document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(s.selected)}"]`)?.querySelector('[data-role="edit"]')?.click()})}new MutationObserver(()=>{document.getElementById("effectsInspector")&&!document.getElementById("effectsInspector").dataset.wired&&(document.getElementById("effectsInspector").dataset.wired="1",I())}).observe(document.body,{childList:!0,subtree:!0});function U(h){let S=K=>m.t(K);return`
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
      </div>`}function z(){let h=S=>m.t(S);return`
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
      </div>`}function se(h,S){h.checked=S,h.setAttribute("aria-checked",String(S));let K=document.querySelector("#sec-effects .admin-master-toggle__state");K&&(K.dataset.on=String(S),K.textContent=m.t(S?"effectsEnabledMsg":"effectsDisabledMsg"))}document.addEventListener("admin-undo-applied",async({detail:h})=>{let S=document.getElementById("toggle-Effects");if(!(!S||!h||h.area!=="style"))try{let K=await(await fetch("/get_settings",{credentials:"same-origin"})).json();Array.isArray(K.Effects)&&se(S,K.Effects[0]!==!1)}catch{}});function G(h){let S=document.getElementById("toggle-Effects");S&&S.addEventListener("change",async()=>{let K=S.checked,H=m.t("settingsUpdated");try{let W=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:"Effects",enabled:K})}),Z=await W.json().catch(()=>({}));if(!W.ok){se(S,!K),window.showToast(Z.error||m.t("updateFailed"),!1);return}h&&(Array.isArray(h.Effects)||(h.Effects=[!1,"","",""]),h.Effects[0]=K),se(S,K),window.showToast(H,!0)}catch(W){console.error("Effects toggle failed:",W),se(S,!K),window.showToast(m.t("updateFailed"),!1)}})}function R(h,S){if(!h)return;let K=S&&S.Effects?S.Effects[0]!==!1:!0;h.insertAdjacentHTML("beforeend",U(K)),h.insertAdjacentHTML("beforeend",z()),G(S)}window.AdminEffects={init:w,renderPage:R}})()});var gt=ge(()=>{(function(){"use strict";var c={};window.DanmuEvents={on:function(f,m){c[f]||(c[f]=[]),c[f].push(m)},off:function(f,m){c[f]=(c[f]||[]).filter(function(_){return _!==m})},emit:function(f,m){(c[f]||[]).forEach(function(_){_(m)})}}})()});var yt=ge(()=>{(function(){"use strict";let c="sec-events",f="/admin/audit?limit=200",_=window.AdminUtils&&window.AdminUtils.escapeHtml||function(k){return String(k).replace(/[&<>"']/g,function(b){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[b]})},M={events:[],filterSev:"all",filterCat:"all",timer:0};function $(k){let b=(k.source||k.kind||"").toLowerCase(),u=(k.action||"").toLowerCase();return b.includes("plugin")||u.includes("plugin")?"plugin":b.includes("webhook")||u.includes("webhook")?"webhook":b.includes("rate")||u.includes("rate")||u.includes("limit")?"rate":b.includes("filter")||u.includes("filter")?"filter":b.includes("overlay")||u.includes("overlay")||b==="broadcast"?"overlay":b.includes("backup")||u.includes("backup")?"backup":b.includes("msg")||b==="messaging"?"msg":b.includes("ws")||b==="websocket"?"ws":"system"}let A=/(fail|error|revoke|ban|kill|denied|reject|oom)/i,C=/(warn|timeout|degraded|retry|slow|throttle|standby)/i;function q(k){let b=(k.action||k.kind||"").toLowerCase();return k.severity?k.severity:A.test(b)?"error":C.test(b)?"warn":"info"}function L(k){let b=k.source||"system",u=k.action||k.kind||"";return u?`${b.toUpperCase()}_${u.toUpperCase()}`:b.toUpperCase()}function T(k){if(!k)return"\u2014";let b=new Date(k*1e3),u=w=>String(w).padStart(2,"0");return`${u(b.getHours())}:${u(b.getMinutes())}:${u(b.getSeconds())}`}function y(k){if(k.message)return k.message;let b=k.meta||{},u=[];if(b.from&&b.to)u.push(`${b.from} \u2192 ${b.to}`);else if(b.text_preview)u.push(`"${b.text_preview.slice(0,60)}"`);else if(Object.keys(b).length){let w=Object.keys(b).slice(0,3);for(let v of w)u.push(`${v}=${JSON.stringify(b[v]).slice(0,30)}`)}return u.length?u.join(" \xB7 "):`${k.source||"system"}.${k.action||k.kind||"?"}`}function g(){return`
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
      </div>`}function P(){let k=document.querySelector("[data-ev-rows]");if(!k)return;let b=M.events,u=b.filter(s=>!(M.filterSev!=="all"&&q(s)!==M.filterSev||M.filterCat!=="all"&&$(s)!==M.filterCat));u.length===0?(k.innerHTML="",window.AdminEmpty?k.appendChild(window.AdminEmpty.render("events")):k.innerHTML='<div class="admin-ev-v4__empty">'+ServerI18n.t("evNoEvents")+"</div>"):k.innerHTML=u.map(s=>{let a=q(s);return`
          <div class="admin-ev-v4__row" data-sev="${a}">
            <span class="admin-ev-v4__cell admin-ev-v4__time">${_(T(s.ts))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__sev">
              <span class="admin-ev-v4__sev-dot" data-sev="${a}"></span>
            </span>
            <span class="admin-ev-v4__cell admin-ev-v4__type" data-sev="${a}">${_(L(s))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__actor">${_(s.actor||"system")}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__msg">${_(y(s))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__link"></span>
          </div>`}).join("");let w={all:b.length,info:0,warn:0,error:0};for(let s of b)w[q(s)]+=1;Object.keys(w).forEach(s=>{let a=document.querySelector(`[data-ev-cnt="${s}"]`);a&&(a.textContent=String(w[s]))});let v=document.querySelector("[data-ev-total]");v&&(v.textContent=`${u.length} / ${b.length}`)}async function E(){try{let k=await fetch(f,{credentials:"same-origin"});if(!k.ok)return;let b=await k.json();M.events=Array.isArray(b.events)?b.events:[],P()}catch{}}function B(){let k=document.getElementById(c);k&&k.addEventListener("click",b=>{let u=b.target.closest("[data-ev-sev]");if(u){k.querySelectorAll("[data-ev-sev]").forEach(s=>s.classList.toggle("is-active",s===u)),M.filterSev=u.dataset.evSev,P();return}let w=b.target.closest("[data-ev-cat]");if(w){k.querySelectorAll("[data-ev-cat]").forEach(s=>s.classList.toggle("is-active",s===w)),M.filterCat=w.dataset.evCat,P();return}let v=b.target.closest("[data-ev-action]");if(v){if(v.dataset.evAction==="refresh")E();else if(v.dataset.evAction==="export"){let s=new Blob([JSON.stringify(M.events,null,2)],{type:"application/json"}),a=URL.createObjectURL(s),i=document.createElement("a");i.href=a,i.download=`events-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"")}.json`,document.body.appendChild(i),i.click(),i.remove(),URL.revokeObjectURL(a),window.showToast?.(ServerI18n.t("evToastDownloaded"),!0)}}})}function x(){let k=document.querySelector(".admin-dash-grid"),b=document.getElementById(c);if(!b)return;let w=(k?.dataset.activeLeaf||(location.hash||"").replace("#/","")||"")==="events";b.style.display=w?"":"none",w?(E(),M.timer||(M.timer=setInterval(E,15e3))):M.timer&&(clearInterval(M.timer),M.timer=0)}function N(){let k=document.getElementById("settings-grid");!k||document.getElementById(c)||(k.insertAdjacentHTML("beforeend",g()),B(),x())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&N(),x()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",x),document.addEventListener("admin-panel-rendered",()=>{N(),x()}),N()})})()});var bt=ge(()=>{(function(){"use strict";let c="sec-modqueue",f="/admin/modqueue/list",M=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},$=new Set,A={pending:[],approved:[],rejected:[],stats:{throughput:0,avg_review_sec:0,auto_reject_pct:0},timer:0,countdownTimer:0,lastUpdated:null,readFailed:!1,autoRejectSec:30},C={high:"var(--color-danger, #ff4d4f)",medium:"var(--color-warning, #fbbf24)",low:"var(--color-text-muted, #94a3b8)"},q={high:"modqueueSevHigh",medium:"modqueueSevMedium",low:"modqueueSevLow"};function L(a){let i=0,t=String(a||"");for(let l=0;l<t.length;l++)i=i*31+t.charCodeAt(l)&65535;return i%360}function T(a){let i=a.created_at_ms??a.created_at*1e3;if(!Number.isFinite(i))return null;let t=(Date.now()-i)/1e3,l=Math.max(0,A.autoRejectSec-t);return Math.ceil(l)}function y(a,i){let t=(a.severity||"low").toLowerCase(),l=C[t]||C.low,d=L(a.fp),r=String(a.fp||"\u2014").slice(0,8),e=a.nick||a.nickname||ServerI18n.t("audienceAnonymous"),n=(e||"?").slice(0,2).toUpperCase(),o=i==="pending"?T(a):null,p=i==="pending"?`
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${M(a.id||"")}">${M(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${M(a.id||"")}">${M(ServerI18n.t("modqueueRejectBtn"))}</button>

      </div>`:"",F=i==="approved"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${M(ServerI18n.t("modqueueStampApproved"))} \xB7 ${M(a.resolved_by||"admin")} \xB7 ${M(a.resolved_ago||"")}
        </div>`:i==="rejected"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${a.auto_rejected?`${M(ServerI18n.t("modqueueStampAutoRejected"))} \xB7 ${M(ServerI18n.t("modqueueAutoRejectTimeout",{n:A.autoRejectSec}))}`:`${M(ServerI18n.t("modqueueStampRejected"))} \xB7 ${M(a.resolved_by||"admin")} \xB7 ${M(a.resolved_ago||"")}`}
        </div>`:"",I=i==="pending"&&o!=null?`
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span><span data-mq-seconds>${o}s</span>
      </span>`:"";return`
      <div class="admin-mq-card" data-mq-id="${M(a.id||"")}" data-mq-sev="${M(t)}" style="--mq-sev:${l}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${d})">${M(n)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${M(e)}</div>
            ${a.fp?`<div class="admin-mq-card__fp">fp:${M(r)}</div>`:""}
          </div>
          <div class="admin-mq-card__time">${M(a.time||"")}</div>
        </div>
        <div class="admin-mq-card__body">${M(a.content||a.text||"")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${l}">${M(ServerI18n.t(q[t]||q.low))}</span>
          <span class="admin-mq-card__rule">${M(ServerI18n.t("modqueueRuleLabel"))}: ${M(a.rule||a.matched_rule||"?")}</span>
          ${I}
        </div>
        ${p}
        ${F}
      </div>`}function g(a,i,t){if(!a)return;let l=JSON.stringify([document.documentElement.lang,A.autoRejectSec,i]);a._snapshot!==l&&(a._snapshot=l,a.innerHTML=i.map(d=>y(d,t)).join(""))}function P(){let a=document.querySelector("[data-mq-col-pending]");a&&A.pending.forEach((i,t)=>{let l=a.children[t]?.querySelector("[data-mq-seconds]");if(l){let d=T(i)+"s";l.textContent!==d&&(l.textContent=d)}})}function E(){let a=document.getElementById(c);if(!a)return;a.querySelectorAll("[data-mq-bulk]").forEach(t=>{t.disabled=!0}),a.querySelector(".admin-mq__body").hidden=!0;let i=a.querySelector("[data-mq-empty]");i&&window.AdminEmpty&&(i.hidden||!i.childElementCount)&&(i.hidden=!1,i.innerHTML="",i.appendChild(window.AdminEmpty.renderCustom({icon:"\u2713",title:ServerI18n.t("modqueueEmptyTitle"),desc:ServerI18n.t("modqueueEmptyDesc"),accent:"var(--color-ink-success)",actionLabel:ServerI18n.t("modqueueEmptyAction"),action:function(){location.hash="#/live"},extra:'<a href="#/history/audit" style="color: var(--color-ink-accent); text-decoration:underline">'+ServerI18n.t("modqueueEmptyAuditLink")+"</a>"})))}function B(){let a=document.getElementById(c);if(!a)return;let i=A.pending.length+A.approved.length+A.rejected.length,t=a.querySelector("[data-mq-status]"),l=A.readFailed?A.lastUpdated?ServerI18n.t("mqReadStale",{time:A.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.())}):ServerI18n.t("mqReadFailed"):ServerI18n.t(A.lastUpdated?"mqQueueHealthy":"loading");if(t.textContent!==l&&(t.textContent=l),t.classList.toggle("is-stale",A.readFailed),i===0&&(A.readFailed||!A.lastUpdated)){A.lastUpdated||a.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(n=>{n.textContent!=="\u2014"&&(n.textContent="\u2014")}),a.querySelector("[data-mq-empty]").hidden=!0,a.querySelector(".admin-mq__body").hidden=!0,a.querySelectorAll("[data-mq-bulk]").forEach(n=>{n.disabled=!0});return}a.querySelector(".admin-mq__body").hidden=!1;let d=a.querySelector("[data-mq-empty]");d&&i&&(d.hidden=!0),g(a.querySelector("[data-mq-col-pending]"),A.pending,"pending"),g(a.querySelector("[data-mq-col-approved]"),A.approved,"approved"),g(a.querySelector("[data-mq-col-rejected]"),A.rejected,"rejected");let r=(n,o)=>{a.querySelectorAll(n).forEach(p=>{p.textContent=String(o)})};r("[data-mq-cnt-pending]",A.pending.length),r("[data-mq-cnt-approved]",A.approved.length),r("[data-mq-cnt-rejected]",A.rejected.length);let e=A.readFailed||A.pending.length===0;r("[data-mq-autoreject]",A.autoRejectSec+"s"),a.querySelectorAll("[data-mq-action]").forEach(n=>{n.disabled=A.readFailed||$.has(n.dataset.mqId)}),a.querySelectorAll("[data-mq-bulk]").forEach(n=>{n.disabled=e}),r("[data-mq-throughput]",A.stats.throughput.toFixed?A.stats.throughput.toFixed(1):A.stats.throughput),r("[data-mq-avg-review]",A.stats.avg_review_sec.toFixed?A.stats.avg_review_sec.toFixed(1):A.stats.avg_review_sec),r("[data-mq-auto-rate]",Math.round(A.stats.auto_reject_pct||0)+"%"),i===0&&E()}let x=0,N=0;async function k(){let a=++x;try{let i=await fetch(f,{credentials:"same-origin"});if(!i.ok)throw new Error("HTTP "+i.status);let t=await i.json();if(![t.pending,t.approved,t.rejected].every(Array.isArray))throw new Error("Invalid queue");if(a<N)return;A.version=t.control_version,A.pending=t.pending,A.approved=t.approved,A.rejected=t.rejected,A.lastUpdated=new Date,A.readFailed=!1,Object.assign(A.stats,t.stats),typeof t.auto_reject_sec=="number"&&(A.autoRejectSec=t.auto_reject_sec)}catch{if(a<N)return;A.readFailed=!0}N=a,!A.readFailed&&A.timer&&window.AdminLiveFeed?.updatePending?.(A.pending.length),B()}async function b(a,i,t){if(window.csrfFetch)try{let l=await window.csrfFetch("/admin/modqueue/"+i,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:a,...t||{}})});if(l.ok){let d=(t?.action||i)==="approve",r=i==="bulk"?ServerI18n.t(d?"mqBulkApproved":"mqBulkRejected",{n:(await l.json()).applied}):ServerI18n.t(d?"modqueueToastApproved":"modqueueToastRejected");return window.showToast?.(r,!0),k()}else{if(l.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),k();let d=await l.json().catch(()=>({}));window.showToast&&window.showToast(ServerI18n.t("modqueueToastActionFailed",{msg:d.error||""}),!1)}}catch{window.showToast&&window.showToast(ServerI18n.t("modqueueToastNetworkError"),!1)}}function u(){return`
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
          <span>${ServerI18n.t("mqStatThroughput")} \xB7 <span data-mq-throughput>0</span> ${ServerI18n.t("mqPerMinute")}</span>
          <span>${ServerI18n.t("mqStatAvgReview")} \xB7 <span data-mq-avg-review>0</span>s</span>
          <span>${ServerI18n.t("mqStatAutoRejectRate")} \xB7 <span data-mq-auto-rate>0%</span></span>
          <span class="admin-mq__spacer"></span>
          <span class="admin-mq__health" role="status" data-mq-status></span>
        </div>
      </div>`}function w(){let a=document.getElementById(c);a&&a.addEventListener("click",async i=>{let t=i.target.closest("[data-mq-action]");if(t){let d=t.dataset.mqId,r=t.dataset.mqAction;if(A.readFailed||$.has(d))return;$.add(d),t.parentNode.querySelectorAll("button").forEach(e=>{e.disabled=!0});try{await b(d,r)}finally{$.delete(d),a.querySelectorAll("[data-mq-action]").forEach(e=>{e.dataset.mqId===d&&(e.disabled=A.readFailed)})}return}let l=i.target.closest("[data-mq-bulk]");if(l){let d=A.version??null,r=l.dataset.mqBulk,e=r==="approve-low";if(!await window.HudConfirm?.open({icon:e?"\u2713":"\u2298",title:e?ServerI18n.t("modqueueBulkApproveTitle"):ServerI18n.t("modqueueBulkRejectTitle"),subtitle:ServerI18n.t("cfmSubBulkModeration"),severity:e?"warn":"danger",body:e?ServerI18n.t("modqueueBulkApproveBody"):ServerI18n.t("modqueueBulkRejectBody"),confirmLabel:e?ServerI18n.t("modqueueBulkApproveConfirm"):ServerI18n.t("modqueueBulkRejectConfirm")})||A.readFailed)return;let o=r.startsWith("approve")?"approve":"reject",p=r.endsWith("low")?"low":"high";b(null,"bulk",{action:o,severity:p,expected_version:d})}})}function v(){let a=document.querySelector(".admin-dash-grid"),i=document.getElementById(c);if(!i)return;let t=(location.hash||"").replace("#/","").split("/"),l=a?.dataset.activeRoute||t[0]||"",d=a?.dataset.activeLeaf||t[1]||"",r=l==="modqueue"||l==="moderation"&&(d==="queue"||d===""||d==="moderation");i.style.display=r?"":"none",r&&!document.hidden?(A.timer||(k(),A.timer=setInterval(k,4e3)),A.countdownTimer||(A.countdownTimer=setInterval(P,1e3))):(A.timer&&(clearInterval(A.timer),A.timer=0),A.countdownTimer&&(clearInterval(A.countdownTimer),A.countdownTimer=0))}function s(){let a=document.getElementById("moderation-grid")||document.getElementById("settings-grid");!a||document.getElementById(c)||(a.insertAdjacentHTML("beforeend",u()),w(),B(),v())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){(document.getElementById("moderation-grid")||document.getElementById("settings-grid"))&&!document.getElementById(c)&&s(),v()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",v),document.addEventListener("visibilitychange",v),document.addEventListener("admin-panel-rendered",()=>{s(),v()}),s()})})()});var wt=ge(()=>{(function(){"use strict";let c="sec-modbans-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(B){return String(B).replace(/[&<>"']/g,function(x){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]})},m=[{label:"1h",val:3600},{label:"6h",val:21600},{label:"24h",val:86400,defaultPick:!0},{label:"7d",val:604800},{labelKey:"modbansPermanent",val:0,permanent:!0}],_={fingerprint:"\u25C9",ip:"\u2299",nick:"@"},M={fingerprint:"FP",ip:"IP",nick:"NICK"};async function $(){try{let B=await fetch("/admin/mod/bans/list",{credentials:"same-origin"});if(!B.ok)return;let x=await B.json();q(Array.isArray(x.bans)?x.bans:[])}catch{}}function A(B){if(!B||B<=0)return"\u2014";let x=Math.floor(B/86400),N=Math.floor(B%86400/3600),k=Math.floor(B%3600/60);return x>0?`${x}d ${N}h`:N>0?`${N}h ${k}m`:`${k}m`}function C(B){let x=B.target_kind;return x==="fingerprint"?`fp:${(B.target||"").slice(0,8)}`:x==="nick"?`@${B.target}`:B.target||"\u2014"}function q(B){let x=document.querySelector("[data-modbans-list]");if(!x)return;let N=document.querySelector("[data-modbans-count]");if(N&&(N.textContent=String(B.length)),B.length===0){x.innerHTML="";let k=window.AdminEmpty.render("blacklist");k.dataset.emptyKind="modbans",x.appendChild(k);return}x.innerHTML=B.map(function(k){let b=k.status==="expired",u=k.status==="permanent",w="admin-modbans-chip is-"+k.status,v=u?ServerI18n.t("modbansPermanent"):b?ServerI18n.t("modbansExpiredAuto"):ServerI18n.t("modbansRemaining",{time:A(k.remaining_s)}),s=encodeURIComponent(k.target_kind)+"|"+encodeURIComponent(k.target);return`
        <div class="admin-modbans-row ${b?"is-expired":""}">
          <span class="admin-modbans-target">${f(C(k))}</span>
          <span class="admin-modbans-kind">${f(M[k.target_kind]||k.target_kind)}</span>
          <span class="admin-modbans-reason">${f(k.reason||"\u2014")}</span>
          <span class="${w}">
            ${k.status==="active"?'<span class="admin-modbans-chip-pulse"></span>':""}
            ${f(v)}
          </span>
          <button type="button" class="admin-modbans-unban" data-modbans-unban="${s}"
            ${b?"disabled":""}
            title="${b?ServerI18n.t("modbansAutoUnbanned"):ServerI18n.t("modbansUnbanTitle")}">
            ${b?"\u2014":ServerI18n.t("modbansUnban")}
          </button>
        </div>`}).join("")}function L(B){let x=B||{},N=x.kind||"ban",k=window.HudConfirm,b=!x.target,u=x.target_kind||"fingerprint",w=x.target||"";return new Promise(function(v){if(!k){v(!1);return}let s=86400,a=!1,i=12,t="hour",l=document.createElement("div");l.className="admin-modbans-modal-body",l.innerHTML=`
        <div class="admin-modbans-modal-target">
          <span class="admin-modbans-modal-target-icon" data-modbans-target-icon>${f(_[u]||"?")}</span>
          <div>
            <div class="admin-ui-monolabel" data-modbans-target-label>${f(M[u]||"?")} ${f((N||"ban").toUpperCase())}</div>
            <div class="admin-modbans-modal-target-val" data-modbans-target-val>${f(w?C({target_kind:u,target:w}):"\u2014")}</div>
          </div>
        </div>
        ${b?`
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansTargetLabel")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-kinds>
            ${["fingerprint","ip","nick"].map(function(H){return`<button type="button" class="admin-modbans-modal-preset${H===u?" is-active":""}"
                data-modbans-target-kind="${H}">${f(_[H])} ${f(M[H])}</button>`}).join("")}
          </div>
          <input type="text" class="admin-modbans-modal-target-input" data-modbans-target
            placeholder="${ServerI18n.t("modbansTargetPlaceholder")}" maxlength="120" autocomplete="off" />
        </div>`:""}
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("mlBanDuration")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-presets>
            ${m.map(function(H){return`<button type="button" class="${"admin-modbans-modal-preset"+(H.defaultPick?" is-active":"")+(H.permanent?" is-permanent":"")}" data-modbans-duration="${H.val}">${H.labelKey?ServerI18n.t(H.labelKey):H.label}</button>`}).join("")}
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
        <div class="admin-modbans-modal-hint">${ServerI18n.t("modbansHint")}</div>`;let d=l.querySelector("[data-modbans-custom-row]"),r=l.querySelector("[data-modbans-custom-input]"),e=l.querySelector("[data-modbans-custom-seconds]"),n=l.querySelector("[data-modbans-when]"),o=l.querySelector("[data-modbans-custom]"),p=l.querySelector("[data-modbans-target]"),F=l.querySelector("[data-modbans-target-icon]"),I=l.querySelector("[data-modbans-target-label]"),D=l.querySelector("[data-modbans-target-val]"),U=function(){F.textContent=_[u]||"?",I.textContent=`${M[u]||"?"} ${(N||"ban").toUpperCase()}`,D.textContent=w?C({target_kind:u,target:w}):"\u2014"},z=function(){return Math.max(1,parseInt(r.value,10)||1)*(t==="day"?86400:3600)},se=function(){if(s===0){n.textContent=ServerI18n.t("modbansWhenPermanent"),n.classList.remove("is-custom");return}let H=new Date(Date.now()+s*1e3),W=ee=>String(ee).padStart(2,"0"),Z=`${H.getFullYear()}-${W(H.getMonth()+1)}-${W(H.getDate())} ${W(H.getHours())}:${W(H.getMinutes())}`;a?(n.textContent=ServerI18n.t("modbansWhenCustom",{n:i,unit:ServerI18n.t(t==="day"?"modbansDay":"modbansHour"),stamp:Z}),n.classList.add("is-custom")):(n.textContent=ServerI18n.t("modbansWhenPreset",{dur:A(s),stamp:Z}),n.classList.remove("is-custom"))},G=function(){let H=z();e.textContent=`= ${H.toLocaleString()}s`,a&&(i=Math.max(1,parseInt(r.value,10)||1),s=H,se())},R=l.querySelector("[data-modbans-presets]"),h=function(){a=!0,d.hidden=!1,R.querySelectorAll(".admin-modbans-modal-preset").forEach(function(H){H.classList.toggle("is-active",H===o)}),G()},S=function(H){a=!1,d.hidden=!0,R.querySelectorAll(".admin-modbans-modal-preset").forEach(function(W){W.classList.toggle("is-active",W===H)})};U(),se(),G(),l.addEventListener("click",function(H){let W=H.target.closest("[data-modbans-target-kind]");if(W){u=W.dataset.modbansTargetKind,W.parentElement.querySelectorAll("[data-modbans-target-kind]").forEach(function(ae){ae.classList.toggle("is-active",ae===W)}),U();return}if(H.target.closest("[data-modbans-custom]")){h();return}let Z=H.target.closest("[data-modbans-custom-unit]");if(Z){t=Z.dataset.modbansCustomUnit||"hour",l.querySelectorAll("[data-modbans-custom-unit]").forEach(function(ae){ae.classList.toggle("is-active",ae===Z)}),G();return}let ee=H.target.closest("[data-modbans-duration]");ee&&(s=parseInt(ee.dataset.modbansDuration,10)||0,S(ee),se())}),r.addEventListener("input",G),p&&p.addEventListener("input",function(){w=p.value.trim(),U()});let K=l.querySelector("[data-modbans-reason]");k.open({icon:"\u2298",title:ServerI18n.t("modbansModalTitle"),subtitle:ServerI18n.t("cfmSubBanTimed"),severity:"danger",confirmLabel:ServerI18n.t("modbansConfirmBan"),cancelLabel:ServerI18n.t("cancel"),body:l,width:480}).then(function(H){if(!H){v(!1);return}if(!w){window.showToast&&window.showToast(ServerI18n.t("modbansToastNeedTarget"),!1),v(!1);return}s===0?k.open({icon:"\u26A0",title:ServerI18n.t("modbansConfirmPermTitle"),subtitle:ServerI18n.t("cfmSubBanPermanent"),severity:"warn",confirmLabel:ServerI18n.t("modbansConfirmPermLabel"),cancelLabel:ServerI18n.t("modbansBack"),body:ServerI18n.t("modbansConfirmPermBody",{target:`<b>${f(C({target_kind:u,target:w}))}</b>`})}).then(function(W){if(!W){v(!1);return}T(u,w,s,K.value.trim(),N).then(v)}):T(u,w,s,K.value.trim(),N).then(v)})})}async function T(B,x,N,k,b){try{let u=await(window.csrfFetch||fetch)("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:B,target:x,duration_s:N,reason:k||"",kind:b||"ban"})});if(!u.ok)throw new Error(`HTTP ${u.status}`);return window.showToast&&window.showToast(N===0?ServerI18n.t("modbansToastPermBanned"):ServerI18n.t("modbansToastBanned",{dur:A(N)}),!0),$(),!0}catch(u){return window.showToast&&window.showToast(ServerI18n.t("modbansToastBanFailed",{msg:u.message||ServerI18n.t("modbansUnknownError")}),!1),!1}}async function y(B){let x=(B||"").split("|");if(x.length!==2)return;let N=decodeURIComponent(x[0]),k=decodeURIComponent(x[1]);try{let b=await(window.csrfFetch||fetch)("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:N,target:k})});if(!b.ok)throw new Error(`HTTP ${b.status}`);window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanned"),!0),$()}catch(b){window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanFailed",{msg:b.message||ServerI18n.t("modbansUnknownError")}),!1)}}function g(){return`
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
      </div>`}function P(){let B=document.getElementById(c);if(!B||B.dataset.modbansBound==="1")return;B.dataset.modbansBound="1",B.addEventListener("click",function(N){if(N.target.closest("[data-modbans-add]")){L({kind:"ban"});return}let k=N.target.closest("[data-modbans-unban]");k&&!k.disabled&&y(k.dataset.modbansUnban)});let x=B.querySelector("[data-modbans-list]");x&&window.AdminSkeletons&&!x.children.length&&x.appendChild(window.AdminSkeletons.listRows({rows:4}))}function E(){let B=document.getElementById("settings-grid");!B||document.getElementById(c)||(B.insertAdjacentHTML("beforeend",g()),P())}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",E),E(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:$}))}),window.ModBans={openPicker:L,refreshList:$,formatTarget:C,formatRemaining:A}})()});var St=ge(()=>{(function(){"use strict";let c="admin-mobile-nav-root",f=[{id:"live",route:"live",icon:"\u25B6",label:"Live"},{id:"moderation",route:"moderation",icon:"\u2298",labelKey:"adminRouteTitle_moderation",badgeKey:"pending"},{id:"polls",route:"polls",icon:"\u22B7",labelKey:"adminRouteTitle_polls"},{id:"assets",route:"assets",icon:"\u229E",labelKey:"mnavTabAssets"},{id:"more",route:null,icon:"\u22EF",labelKey:"mnavMore"}],m=[{route:"overlay",icon:"\u25A3",labelKey:"adminRouteTitle_overlay",descKey:"mnavDescOverlay"},{route:"viewer",icon:"\u25D0",labelKey:"adminRouteTitle_viewer",descKey:"mnavDescViewer"},{route:"effects",icon:"\u2726",labelKey:"mnavEffects",descKey:"mnavDescEffects"},{route:"widgets",icon:"\u25A5",labelKey:"adminNavWidgets"},{route:"history",icon:"\u25F7",labelKey:"adminRouteTitle_history",descKey:"mnavDescHistory"},{route:"system",icon:"\u25EB",labelKey:"adminNavSystem",descKey:"mnavDescSystem"}],_=!1;function M(){return`
      <nav id="${c}" class="admin-mobile-nav" data-overflow="closed" aria-label="Mobile navigation">
        <div class="admin-mobile-nav__backdrop" data-mn-backdrop hidden></div>
        <div class="admin-mobile-nav__overflow" data-mn-overflow id="admin-mobile-more-menu" hidden>
          ${m.map(y=>`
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
      </nav>`}function $(){let y=(location.hash||"").replace(/^#\//,"").split(/[/?]/)[0]||"";return f.some(g=>g.id===y)?y:m.some(g=>g.route===y)?"more":""}function A(){let y=document.getElementById(c);if(!y)return;let g=$();y.querySelectorAll("[data-mn-tab]").forEach(P=>{P.classList.toggle("is-active",P.dataset.mnTab===g),P.dataset.mnTab!=="more"&&P.setAttribute("aria-current",P.dataset.mnTab===g?"page":"false")})}function C(y){let g=document.getElementById(c);if(!g)return;_=y,g.dataset.overflow=y?"open":"closed",g.querySelector("[data-mn-overflow]").hidden=!y,g.querySelector("[data-mn-backdrop]").hidden=!y;let P=g.querySelector("[data-mn-tab='more']");P?.classList.toggle("is-active",y),P?.setAttribute("aria-expanded",y?"true":"false")}function q(y){if(y.target.closest("[data-mn-backdrop]")){C(!1);return}if(y.target.closest("[data-mn-logout]")){C(!1);let E=document.getElementById("logoutButton");E&&E.click();return}let g=y.target.closest("[data-mn-tab]");if(g){if(g.dataset.mnTab==="more"){C(!_);return}if(C(!1),g.dataset.mnRoute){let B=g.querySelector('[data-mn-badge="pending"]:not([hidden])');location.hash="#/"+(B?"moderation/queue":g.dataset.mnRoute)}return}let P=y.target.closest("[data-mn-route]");P&&P.classList.contains("admin-mobile-nav__o-row")&&(C(!1),location.hash="#/"+P.dataset.mnRoute)}function L(){let y=0;function g(){let P=document.activeElement,E=P&&!P.readOnly&&(P.isContentEditable||P.tagName==="TEXTAREA"||P.tagName==="INPUT"&&/^(text|search|tel|email|url|password|number)$/.test(P.type));document.body.classList.toggle("admin-mobile-nav--hidden",!!E)}document.addEventListener("focusin",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(g)}),document.addEventListener("focusout",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(()=>setTimeout(g,50))})}function T(){document.getElementById(c)||window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&(document.body.insertAdjacentHTML("beforeend",M()),document.addEventListener("click",q),window.addEventListener("hashchange",()=>{C(!1),A()}),A(),L())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",T):T()})()});var kt=ge(()=>{(function(){"use strict";var c="admin-session-expired-root",f=!1,m=null;function _(q,L){try{var T=window.ServerI18n&&ServerI18n.t(q);return T&&T!==q?T:L}catch{return L}}function M(){var q=document.getElementById(c);if(q&&q.remove(),document.body.classList.remove("is-session-expired"),f=!1,m&&m.focus)try{m.focus()}catch{}m=null}function $(q){if(q.key==="Tab"){var L=document.getElementById(c);if(L){var T=L.querySelectorAll("input, button");if(T.length){var y=T[0],g=T[T.length-1];q.shiftKey&&document.activeElement===y?(q.preventDefault(),g.focus()):!q.shiftKey&&document.activeElement===g&&(q.preventDefault(),y.focus())}}}}function A(){if(!(f||document.getElementById(c))){f=!0,m=document.activeElement,document.body.classList.add("is-session-expired");var q=document.createElement("div");q.id=c,q.className="admin-sx",q.setAttribute("role","alertdialog"),q.setAttribute("aria-modal","true"),q.setAttribute("aria-labelledby","admin-sx-title"),q.setAttribute("aria-describedby","admin-sx-body"),q.innerHTML='<div class="admin-sx__backdrop"></div><div class="admin-sx__panel"><h2 class="admin-sx__title" id="admin-sx-title" data-i18n="sxTitle">'+_("sxTitle","\u767B\u5165\u5DF2\u904E\u671F")+'</h2><p class="admin-sx__body" id="admin-sx-body" data-i18n="sxBody">'+_("sxBody","\u8ACB\u91CD\u65B0\u767B\u5165\u3002\u5927\u87A2\u5E55\u8207\u89C0\u773E\u4E0D\u53D7\u5F71\u97FF\uFF0C\u91CD\u65B0\u8F38\u5165\u5BC6\u78BC\u5373\u53EF\u56DE\u5230\u525B\u624D\u7684\u9801\u9762\u3002")+'</p><form class="admin-sx__form" data-sx-form><label class="admin-sx__label" for="admin-sx-password" data-i18n="sxPasswordLabel">'+_("sxPasswordLabel","\u7BA1\u7406\u5BC6\u78BC")+'</label><input class="admin-sx__input" type="password" id="admin-sx-password" name="password" autocomplete="current-password" required /><label class="admin-login-remember" for="admin-sx-remember"><input type="checkbox" id="admin-sx-remember" name="remember" value="1" /><span data-i18n="adminLoginRemember">'+_("adminLoginRemember","\u5728\u9019\u53F0\u88DD\u7F6E\u4FDD\u6301\u767B\u5165 30 \u5929")+'</span></label><p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">'+_("adminLoginRememberNote","\u53EA\u5728\u81EA\u5DF1\u7684\u88DD\u7F6E\u52FE\u9078\uFF1B\u5171\u7528\u88DD\u7F6E\u8ACB\u4FDD\u6301\u672A\u52FE\u9078\u3002")+'</p><p class="admin-sx__error" data-sx-error role="alert" hidden></p><button type="submit" class="admin-sx__submit" data-i18n="sxSubmit">'+_("sxSubmit","\u91CD\u65B0\u767B\u5165")+"</button></form></div>",document.body.appendChild(q),document.addEventListener("keydown",$,!0);var L=q.querySelector("#admin-sx-password");setTimeout(function(){try{L.focus()}catch{}},30),q.querySelector("[data-sx-form]").addEventListener("submit",function(T){T.preventDefault(),C(q,L)})}}function C(q,L){var T=q.querySelector("[data-sx-error]"),y=q.querySelector(".admin-sx__submit");T.hidden=!0,y.disabled=!0;var g=new URLSearchParams;g.set("password",L.value),q.querySelector("#admin-sx-remember").checked&&g.set("remember","1");var P=window.__adminRawFetch||window.fetch;P.call(window,"/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"fetch",Accept:"application/json"},body:g.toString()}).then(function(E){return E.json().then(function(B){return{status:E.status,data:B}},function(){return{status:E.status,data:{}}})}).then(function(E){if(y.disabled=!1,E.status===200&&E.data&&E.data.ok){var B=document.querySelector('meta[name="csrf-token"]');B&&E.data.csrf_token&&(B.content=E.data.csrf_token),document.removeEventListener("keydown",$,!0),M(),document.dispatchEvent(new CustomEvent("admin:session-restored")),window.showToast&&window.showToast(_("sxToastBack","\u5DF2\u91CD\u65B0\u767B\u5165"),!0);return}E.status===429?T.textContent=_("sxLockedOut","\u5617\u8A66\u592A\u591A\u6B21\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u518D\u8A66\u3002"):T.textContent=_("sxWrongPassword","\u5BC6\u78BC\u4E0D\u6B63\u78BA\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),T.hidden=!1,L.select()}).catch(function(){y.disabled=!1,T.textContent=_("sxNetworkError","\u9023\u4E0D\u4E0A\u4F3A\u670D\u5668\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002"),T.hidden=!1})}window.AdminSessionExpired={open:A,close:M,isOpen:function(){return f}}})()});var It=ge(()=>{(function(){"use strict";let c="admin-reconnect-banner",M=0,$=0,A="ok",C=0,q=5e3,L=!1,T=0;function y(v){if(A!==v){if(A=v,v==="ok"||v==="dismissed"){P(),v==="ok"&&(M=0,$=0,q=5e3);return}g()}}function g(){let v=document.getElementById(c);v||(v=document.createElement("div"),v.id=c,v.className="admin-rcb",v.setAttribute("role","status"),v.setAttribute("aria-live","polite"),document.body.insertBefore(v,document.body.firstChild)),v.dataset.state=A;let s=A==="exhausted",a=s?"admin-rcb--crimson":"admin-rcb--amber";v.className=`admin-rcb ${a}`,v.innerHTML=s?B():E(),v.querySelector("[data-rcb-action='retry']")?.addEventListener("click",N),v.querySelector("[data-rcb-action='dismiss']")?.addEventListener("click",()=>y("dismissed")),document.body.classList.toggle("admin-rcb-active",!0),document.body.classList.toggle("admin-rcb-exhausted",s),T||(T=setInterval(x,250))}function P(){let v=document.getElementById(c);v&&v.remove(),document.body.classList.remove("admin-rcb-active","admin-rcb-exhausted"),T&&(clearInterval(T),T=0)}function E(){let v=Math.max(0,(C-Date.now())/1e3),s=q/1e3,a=Math.min(100,(s-v)/s*100);return`
      <span class="admin-rcb__dot"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbReconnectingTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbReconnectingBody",{n:$})}</span>
      <div class="admin-rcb__progress"><div class="admin-rcb__progress-fill" style="width:${a}%"></div></div>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function B(){return`
      <span class="admin-rcb__dot admin-rcb__dot--static"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbLostTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbLostBody")}</span>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function x(){if(A!=="reconnecting")return;let v=document.getElementById(c);if(!v)return;let s=Math.max(0,(C-Date.now())/1e3),a=q/1e3,i=Math.min(100,(a-s)/a*100),t=v.querySelector(".admin-rcb__progress-fill");t&&(t.style.width=i+"%")}function N(){$=0,M=0,q=5e3,y("reconnecting"),k()}async function k(){try{let v=await fetch("/admin/bootstrap",{credentials:"same-origin"});v.ok?b():v.status===401||v.status===403?y("ok"):u()}catch{u()}}function b(){y("ok")}function u(){if(M+=1,$+=1,$>=10){y("exhausted");return}M>=3&&(q=Math.min(3e4,5e3*Math.pow(1.5,Math.max(0,$-1))),C=Date.now()+q,y("reconnecting"),setTimeout(k,q))}function w(){if(!window.DANMU_CONFIG?.session?.logged_in||!document.body.classList.contains("admin-body"))return;let v=window.csrfFetch,s=window.fetch;window.__adminRawFetch=s,document.addEventListener("admin:session-restored",()=>{L=!1,b()});async function a(i){try{let t=await i;return t&&t.ok?A!=="ok"&&A!=="dismissed"&&b():t&&t.status===401&&!L?(L=!0,window.AdminSessionExpired?window.AdminSessionExpired.open():location.reload()):t&&t.status>=500&&u(),t}catch(t){throw u(),t}}typeof v=="function"&&(window.csrfFetch=function(){return a(v.apply(this,arguments))}),window.fetch=function(i,t){let l=typeof i=="string"?i:i&&i.url||"",d=s.call(this,i,t);return l.startsWith("/admin/")||l.indexOf("//")===-1&&l.startsWith("admin/")?a(d):d}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",w):w()})()});var _t=ge(()=>{(function(){"use strict";let c="admin-help-drawer-root",f={_default:{title:"Danmu Fire",tipKeys:["helpDrawerDefaultTip1","helpDrawerDefaultTip2","helpDrawerDefaultTip3"]},live:{titleKey:"helpDrawerLiveTitle",tipKeys:["helpDrawerLiveTip1","helpDrawerLiveTip2","helpDrawerLiveTip3"]},polls:{titleKey:"helpDrawerPollsTitle",tipKeys:["helpDrawerPollsTip1","helpDrawerPollsTip2","helpDrawerPollsTip3","helpDrawerPollsTip4"]},widgets:{titleKey:"adminNavWidgets",tipKeys:["helpDrawerWidgetsTip1","helpDrawerWidgetsTip2","helpDrawerWidgetsTip3"]},moderation:{titleKey:"helpDrawerModerationTitle",fieldTipKey:"helpDrawerModerationFieldTip",tipKeys:["helpDrawerModerationTip1","helpDrawerModerationTip2","helpDrawerModerationTip3"]},webhooks:{title:"Webhooks",tipKeys:["helpDrawerWebhooksTip1","helpDrawerWebhooksTip2","helpDrawerWebhooksTip3"]},"api-tokens":{title:"API Tokens",tipKeys:["helpDrawerApiTokensTip1","helpDrawerApiTokensTip2","helpDrawerApiTokensTip3"]},plugins:{titleKey:"helpDrawerPluginsTitle",tipKeys:["helpDrawerPluginsTip1","helpDrawerPluginsTip2","helpDrawerPluginsTip3"]},overlay:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},broadcast:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},viewer:{titleKey:"helpDrawerViewerTitle",tipKeys:["helpDrawerViewerTip1","helpDrawerViewerTip2","helpDrawerViewerTip3"]},modqueue:{titleKey:"helpDrawerModqueueTitle",tipKeys:["helpDrawerModqueueTip1","helpDrawerModqueueTip2","helpDrawerModqueueTip3","helpDrawerModqueueTip4"]},sessions:{titleKey:"helpDrawerSessionsTitle",tipKeys:["helpDrawerSessionsTip1","helpDrawerSessionsTip2","helpDrawerSessionsTip3"]},system:{titleKey:"helpDrawerSystemTitle",tipKeys:["helpDrawerSystemTip1","helpDrawerSystemTip2","helpDrawerSystemTip3","helpDrawerSystemTip4"]}},m=[{termKey:"helpDrawerGlossaryDesktopTerm",defKey:"helpDrawerGlossaryDesktopDef"},{termKey:"helpDrawerGlossarySessionTerm",defKey:"helpDrawerGlossarySessionDef"},{term:"Fire Token",defKey:"helpDrawerGlossaryFireTokenDef"},{termKey:"helpDrawerGlossaryFingerprintTerm",defKey:"helpDrawerGlossaryFingerprintDef"},{term:".dme",defKey:"helpDrawerGlossaryDmeDef"}],_=[{labelKey:"helpDrawerResRepo",url:"https://github.com/guan4tou2/danmu-desktop"},{labelKey:"helpDrawerResIssues",url:"https://github.com/guan4tou2/danmu-desktop/issues"},{labelKey:"helpDrawerResChangelog",url:"https://github.com/guan4tou2/danmu-desktop/blob/main/CHANGELOG.md"},{labelKey:"helpDrawerResPluginSdk",url:"https://github.com/guan4tou2/danmu-desktop/tree/main/server/plugins"}];function M(E){return E==null?"":String(E).replace(/[&<>"']/g,function(B){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[B]})}function $(){let E=(location.hash||"").replace("#/","").split("/")[0]||"";return f[E]?E:"_default"}function A(){return`
      <div id="${c}" class="admin-help" role="complementary" aria-labelledby="admin-help-title">
        <aside class="admin-help__drawer" data-help-body></aside>
      </div>`}function C(){let E=f[$()],B=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",x=E.titleKey?ServerI18n.t(E.titleKey):E.title,N=E.tipKeys.map(w=>`
      <div class="admin-help__tip">
        <span class="admin-help__tip-arrow">\u2192</span>
        <span>${M(typeof w=="string"?ServerI18n.t(w):w.literal)}</span>
      </div>`).join(""),k=E.fieldTipKey?`
      <div class="admin-help__fieldtip">
        <span class="admin-help__fieldtip-label">${ServerI18n.t("helpDrawerFieldTipLabel")}</span>
        <span>${M(ServerI18n.t(E.fieldTipKey))}</span>
      </div>`:"",b=m.map(w=>`
      <div class="admin-help__glossary-row">
        <div class="admin-help__glossary-term">${M(w.termKey?ServerI18n.t(w.termKey):w.term)}</div>
        <div class="admin-help__glossary-def">${M(ServerI18n.t(w.defKey))}</div>
      </div>`).join(""),u=_.map(w=>`
      <a class="admin-help__resource" href="${M(w.url)}" target="_blank" rel="noopener noreferrer">
        <span class="admin-help__resource-label">${M(w.labelKey?ServerI18n.t(w.labelKey):w.label)}</span>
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
            <span class="admin-help__route-title">${M(x)}</span>
            <span class="admin-help__route-tag">${ServerI18n.t("helpDrawerCurrentPageTag")}</span>
          </div>
          <div class="admin-help__tips">${N}</div>
          ${k}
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
          <div class="admin-help__glossary">${b}</div>
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerResourcesLabel")}</div>
          <div class="admin-help__resources">${u}</div>
        </section>

      </div>
      <footer class="admin-help__foot">
        Danmu Fire ${B?"v"+M(B):""} \xB7 ${ServerI18n.t("helpDrawerFooterHint")}
      </footer>`}function q(){let E=document.getElementById(c);E||(document.body.insertAdjacentHTML("beforeend",A()),E=document.getElementById(c),E.addEventListener("click",B=>{if(B.target.closest("[data-help-close]")){L();return}B.target.closest("[data-help-shortcuts]")&&(L(),window.AdminShortcuts&&window.AdminShortcuts.open())})),E.querySelector("[data-help-body]").innerHTML=C(),document.body.classList.add("is-help-open"),document.addEventListener("keydown",y)}function L(){let E=document.getElementById(c);E&&E.remove(),document.body.classList.remove("is-help-open"),document.removeEventListener("keydown",y)}function T(){document.getElementById(c)?L():q()}function y(E){E.key==="Escape"&&(E.preventDefault(),L())}function g(E){let B=E.target;B&&(B.tagName==="INPUT"||B.tagName==="TEXTAREA"||B.isContentEditable)||E.key==="F1"&&(E.preventDefault(),T())}function P(){window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&document.addEventListener("keydown",g)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",P):P(),window.AdminHelp={open:q,close:L,toggle:T}})()});var Tt=ge(()=>{(function(){"use strict";var c="admin-shortcuts-root",f=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||"");function m(u,w){try{var v=window.ServerI18n&&ServerI18n.t(u);return v&&v!==u?v:w}catch{return w}}function _(u,w){window.showToast&&window.showToast(u,w!==!1)}function M(u,w){return(window.csrfFetch||window.fetch)(u,w||{})}function $(){window.AdminCommandPalette&&window.AdminCommandPalette.toggle()}function A(){window.AdminOverlayControl&&window.AdminOverlayControl.toggleDisplay()}function C(){window.AdminOverlayControl&&window.AdminOverlayControl.clearScreen()}async function q(){var u="idle";try{var w=await fetch("/admin/poll/status",{credentials:"same-origin"});w.ok&&(u=(await w.json()).state||"idle")}catch{}if(u==="idle"){location.hash="#/polls",_(m("ksToastNoPoll","\u9084\u6C92\u6709\u6295\u7968\uFF0C\u5148\u5EFA\u7ACB\u4E00\u500B"),!1);return}var v=u==="active";try{var s=await M(v?"/admin/poll/end":"/admin/poll/start",{method:"POST"});if(!s.ok)throw new Error("HTTP "+s.status);_(m(v?"ksToastPollEnded":"ksToastPollStarted",v?"\u5DF2\u7D50\u675F":"\u5DF2\u958B\u59CB"))}catch{_(m("ksToastPollFailed","\u6295\u7968\u64CD\u4F5C\u5931\u6557"),!1)}}function L(u){return f?u.metaKey:u.ctrlKey}var T=f?"\u2318":"Ctrl",y=[{group:"global",keys:[T,"K"],labelKey:"ksOpenPalette",fallback:"\u958B\u555F\u547D\u4EE4\u9762\u677F",match:function(u){return L(u)&&(u.key==="k"||u.key==="K")},run:$},{group:"global",keys:["?"],labelKey:"ksThisSheet",fallback:"\u9019\u4EFD\u5FEB\u901F\u9375",match:function(u){return u.key==="?"&&!L(u)&&!u.altKey||u.key==="/"&&L(u)},run:function(){N()}},{group:"global",keys:[T,"\u21E7","D"],labelKey:"ksToggleDisplay",fallback:"\u66AB\u505C\u986F\u793A\uFF0F\u7E7C\u7E8C\u986F\u793A",match:function(u){return L(u)&&u.shiftKey&&(u.key==="d"||u.key==="D")},run:A},{group:"global",keys:[T,"\u21E7","\u232B"],labelKey:"ksClearScreen",fallback:"\u6E05\u7A7A\u756B\u9762",match:function(u){return L(u)&&u.shiftKey&&u.key==="Backspace"},run:C},{group:"feed",keys:["J","/","K"],labelKey:"ksFeedMove",fallback:"\u4E0A\uFF0F\u4E0B\u4E00\u5247",match:function(u){return!L(u)&&"jkJK".indexOf(u.key)>=0},run:function(u){window.AdminLiveFeed.moveFocus(u.key==="j"||u.key==="J"?1:-1)}},{group:"feed",keys:["B","/","\u21E7B"],labelKey:"ksFeedBlock",fallback:"\u5C01\u9396\u9019\u5247\u7684\u5B57\uFF0F\u4EBA",match:function(u){return!L(u)&&(u.key==="b"||u.key==="B")},run:function(u){window.AdminLiveFeed.blockFocused(u.shiftKey?"fingerprint":"keyword")}},{group:"feed",keys:["Space"],labelKey:"ksFeedPause",fallback:"\u66AB\u505C\uFF0F\u7E7C\u7E8C\u6372\u52D5",match:function(u){return!L(u)&&u.key===" "},run:function(){window.AdminLiveFeed.togglePause()}},{group:"feed",keys:["P"],labelKey:"ksFeedPoll",fallback:"\u958B\u59CB\uFF0F\u7D50\u675F\u6295\u7968",match:function(u){return!L(u)&&(u.key==="p"||u.key==="P")},run:q}];function g(u){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(u):u==null?"":String(u).replace(/[&<>"']/g,function(w){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[w]})}function P(u){return y.filter(function(w){return w.group===u}).map(function(w){var v=w.keys.map(function(s){return s==="/"?'<span class="admin-ks__sep">/</span>':'<kbd class="admin-ks__key">'+g(s)+"</kbd>"}).join("");return'<div class="admin-ks__row"><span class="admin-ks__desc">'+g(m(w.labelKey,w.fallback))+'</span><span class="admin-ks__keys">'+v+"</span></div>"}).join("")}function E(){var u=document.getElementById(c);u&&u.remove(),document.removeEventListener("keydown",B,!0)}function B(u){(u.key==="Escape"||u.key==="?")&&(u.preventDefault(),E())}function x(){if(!document.getElementById(c)){var u=document.createElement("div");u.id=c,u.className="admin-ks",u.setAttribute("role","dialog"),u.setAttribute("aria-modal","true"),u.setAttribute("aria-labelledby","admin-ks-title"),u.innerHTML='<div class="admin-ks__backdrop" data-ks-close></div><div class="admin-ks__panel"><h2 class="admin-ks__title" id="admin-ks-title">'+g(m("ksTitle","\u9375\u76E4\u5FEB\u901F\u9375"))+'</h2><div class="admin-ks__group-label">'+g(m("ksGroupGlobal","\u5168\u57DF"))+'</div><div class="admin-ks__group">'+P("global")+'</div><div class="admin-ks__group-label">'+g(m("ksGroupFeed","\u63A7\u5236\u53F0\u8A0A\u606F\u6D41"))+'</div><div class="admin-ks__group">'+P("feed")+'</div><p class="admin-ks__note">'+g(m("ksNote","Windows \u4EE5 Ctrl \u53D6\u4EE3 \u2318\u3002"))+'</p><button type="button" class="admin-ks__close" data-ks-close>'+g(m("closeBtn","\u95DC\u9589"))+"</button></div>",document.body.appendChild(u),u.addEventListener("click",function(v){v.target.closest("[data-ks-close]")&&E()}),document.addEventListener("keydown",B,!0);var w=u.querySelector(".admin-ks__close");w&&setTimeout(function(){try{w.focus()}catch{}},30)}}function N(){document.getElementById(c)?E():x()}function k(u){if(!u)return!1;if(u.isContentEditable)return!0;var w=(u.tagName||"").toLowerCase();return w==="input"||w==="textarea"||w==="select"}function b(){return!(!(window.AdminLiveFeed&&window.AdminLiveFeed.isVisible&&window.AdminLiveFeed.isVisible())||document.body.dataset.messageDrawerOpen==="1"||document.getElementById("admin-hud-modal-root"))}document.addEventListener("keydown",function(u){if(document.body.classList.contains("admin-body")&&window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&!document.getElementById("admin-session-expired-root"))for(var w=k(document.activeElement),v=0;v<y.length;v++){var s=y[v];if(s.group==="feed"){if(w||!b())continue}else if(w&&!L(u))continue;if(s.match(u)){u.preventDefault(),s.run(u);return}}}),window.AdminShortcuts={open:x,close:E,toggle:N,list:function(){return y.slice()}}})()});var Et=ge(()=>{(function(){"use strict";let c="theme-mode",f="admin-theme-mode",m="admin-theme-toggle";(function(){try{if(localStorage.getItem(c)!=null)return;let g=localStorage.getItem(f);(g==="light"||g==="dark"||g==="auto")&&(localStorage.setItem(c,g),localStorage.removeItem(f))}catch{}})();function M(){try{let y=localStorage.getItem(c);if(y==="light"||y==="dark"||y==="auto")return y}catch{}return"auto"}function $(y){try{localStorage.setItem(c,y)}catch{}}function A(y){let g=document.documentElement;y==="auto"?g.removeAttribute("data-theme"):g.setAttribute("data-theme",y),q(y)}function C(y){return y==="light"||y==="dark"?y:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function q(y){let g=document.getElementById(m);if(!g)return;let P=C(y);g.dataset.mode=y,g.dataset.effective=P,g.textContent=y==="auto"?"\u25D0":P==="light"?"\u2600":"\u263E",g.title=y==="auto"?ServerI18n.t("themeModeFollowSystem",{mode:P==="light"?ServerI18n.t("themeModeLightShort"):ServerI18n.t("themeModeDarkShort")}):y==="light"?ServerI18n.t("themeModeLight"):ServerI18n.t("themeModeDark")}function L(){let y=M(),g=y==="auto"?"light":y==="light"?"dark":"auto";$(g),A(g)}function T(){if(!document.body.classList.contains("admin-body")||!window.DANMU_CONFIG?.session?.logged_in)return;let y=document.querySelector(".admin-dash-broadcast")||document.querySelector("#logoutButton")||null,g=document.getElementById(m);if(g){y&&g.classList.contains("admin-theme-toggle--floating")&&y.parentNode&&!y.parentNode.contains(g)&&(g.classList.remove("admin-theme-toggle--floating"),y.parentNode.insertBefore(g,y));return}let P=document.createElement("button");P.id=m,P.type="button",P.className="admin-theme-toggle",P.addEventListener("click",L),y&&y.parentNode?y.parentNode.insertBefore(P,y):(P.classList.add("admin-theme-toggle--floating"),document.body.appendChild(P)),q(M())}if(A(M()),window.matchMedia)try{window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{M()==="auto"&&q("auto")})}catch{}window.addEventListener("storage",y=>{y.key===c&&A(M())}),window.AdminThemeSwitcher={getMode:M,setMode:function(y){y!=="auto"&&y!=="light"&&y!=="dark"||($(y),A(y),q(y),document.dispatchEvent(new CustomEvent("admin:theme-mode",{detail:{mode:y}})))}},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{T(),new MutationObserver(T).observe(document.body,{childList:!0,subtree:!0})}):(T(),new MutationObserver(T).observe(document.body,{childList:!0,subtree:!0}))})()});var $t=ge(()=>{(function(){"use strict";var c={csrfToken:null,settings:{},session:{logged_in:!1},fontCache:[],wsConnected:!1},f=[];window.DanmuStore={get:function(m){return c[m]},set:function(m,_){c[m]=_,f.forEach(function(M){M(m,_)}),window.DanmuEvents&&window.DanmuEvents.emit("store:"+m,_)},subscribe:function(m){f.push(m)},getAll:function(){return Object.assign({},c)}}})()});var xt=ge(()=>{(function(){"use strict";let c=window.DANMU_CONFIG||{},f=Number(c.loginLimit)>0?Number(c.loginLimit):5,m=Number(c.loginWindow)>0?Number(c.loginWindow):300,_=0;function M(){return window.__adminCtx||{}}function $(){let q=M();return typeof q.getSettings=="function"?q.getSettings()||{}:{}}function A(){let q=M().appContainer||document.getElementById("app-container");if(!q)return;let L=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"";q.innerHTML=`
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
              <span data-i18n="adminLoginServerOnline">${ServerI18n.t("adminLoginServerOnline")}</span>${L?` \xB7 v${L}`:""}
            </span>
          </div>
        </div>
      </div>
    `;let T=q.querySelector("[data-login-reveal]");T&&T.addEventListener("click",()=>{let E=document.getElementById("password");if(!E)return;let B=E.type==="text";E.type=B?"password":"text",T.textContent=ServerI18n.t(B?"adminLoginReveal":"adminLoginHide");try{E.focus()}catch{}});let y=document.getElementById("loginForm"),g=document.getElementById("password"),P=document.getElementById("loginAttemptsHint");if(y){try{let E=parseInt(sessionStorage.getItem("admin_login_attempts")||"0",10);if(Number.isFinite(E)&&E>0){_=E;let B=Math.max(0,f-_);if(P&&_>0&&B>0){P.hidden=!1;let x=document.getElementById("password");x&&x.classList.add("is-error"),P.textContent=ServerI18n.t("loginAttemptsRemaining",{n:B,min:Math.max(1,Math.ceil(m/60))})}}}catch{}y.addEventListener("submit",async E=>{if(E.preventDefault(),!g)return;let B=new URLSearchParams;B.set("password",g.value),document.getElementById("admin-login-remember")?.checked&&B.set("remember","1");try{let x=await fetch("/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:B.toString(),redirect:"manual"});if(x.status===429){let N=x.headers.get("Retry-After"),k=parseInt(N,10),b=Number.isFinite(k)&&k>0?k:m;C(b);return}_+=1;try{sessionStorage.setItem("admin_login_attempts",String(_))}catch{}window.location.reload()}catch(x){console.error("Login submit failed:",x),P&&(P.hidden=!1,P.textContent=ServerI18n.t("networkError"))}})}}function C(q){let L=document.getElementById("adminLoginCard");if(!L)return;L.classList.add("admin-lockout-card"),L.innerHTML=`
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
    `;let T=document.getElementById("lockoutCountdown"),y=q,g=E=>{let B=Math.floor(E/60),x=E%60;return`${String(B).padStart(2,"0")}:${String(x).padStart(2,"0")}`};T&&(T.textContent=g(y));let P=setInterval(()=>{y-=1,T&&(T.textContent=g(Math.max(0,y))),y<=0&&(clearInterval(P),_=0,A(),ServerI18n.updateUI())},1e3)}window.AdminLogin={render:A,renderLockout:C}})()});var Lt=ge(()=>{(function(){"use strict";function c(){return window.__danmuAdminBootstrap||{prime:()=>Promise.resolve(null),get:()=>null}}function f(D){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(D):String(D??"").replace(/[&<>"']/g,U=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[U])}async function m(){let D=document.querySelector('[data-kpi="peak"]');if(!(!D||D.dataset.loaded)){D.dataset.loaded="1";try{let U=c();await U.prime();let z=U.get("history_stats"),[se,G]=await Promise.all([z?null:fetch("/admin/history?hours=24&limit=200",{credentials:"same-origin"}),fetch("/admin/stats/hourly?hours=24",{credentials:"same-origin"})]);if(!G.ok){delete D.dataset.loaded;return}let R=z||(se&&se.ok?await se.json():null);if(!R){delete D.dataset.loaded;return}let S=((await G.json()).distribution||[]).reduce((W,Z)=>Z.count>(W?.count||-1)?Z:W,null),K=S?S.count:0;D.querySelector("[data-kpi-value]").textContent=K.toLocaleString();let H=document.querySelector('[data-kpi="unique-fp"]');if(H){let W=new Set;(R.records||[]).forEach(Z=>{let ee=Z.fingerprint||Z.fp||Z.user_fingerprint;ee&&W.add(ee)}),H.querySelector("[data-kpi-value]").textContent=W.size.toLocaleString()}}catch{delete D.dataset.loaded}}}let _=null,M=null,$=0;function A(){return++$}function C(D){return D===$}function q(){let D=_?E(_):"\u2014";for(let U of document.querySelectorAll('[data-kpi="session"] [data-kpi-value], [data-sess-timer]'))U.textContent!==D&&(U.textContent=D)}function L(D){let U=!!(D&&D.status==="live"&&D.started_at),z=document.querySelector('[data-kpi="messages"] [data-kpi-value]');if(z){let se=U&&typeof D.message_count=="number"?D.message_count.toLocaleString():"\u2014";z.textContent!==se&&(z.textContent=se)}_=U?D.started_at:null,q(),U&&!document.hidden&&!M?M=setInterval(q,1e3):!U&&M&&(clearInterval(M),M=null)}function T(D,U){let z=document.querySelector(D);if(z){if(typeof U!="number"||U<=0){z.hidden=!0;return}z.hidden=!1,z.textContent=U>999?"999+":String(U)}}async function y(){try{let D=c();await D.prime();let U=D.get("blacklist"),z=D.get("history_stats"),se=D.get("effects");T("[data-count-blacklist]",Array.isArray(U)?U.length:0),T("[data-count-messages]",z?.stats?.last_24h||0),T("[data-count-effects]",Array.isArray(se?.effects)?se.effects.length:0)}catch{}}let g=null,P=null;function E(D){let U=Math.max(0,Math.floor(Date.now()/1e3-D)),z=Math.floor(U/3600),se=Math.floor(U%3600/60),G=U%60;return z>0?`${z}:${String(se).padStart(2,"0")}:${String(G).padStart(2,"0")}`:`${String(se).padStart(2,"0")}:${String(G).padStart(2,"0")}`}function B(D){let U=document.getElementById("admin-session-banner"),z=document.getElementById("sec-live-feed");if(z&&z.classList.toggle("is-idle-collapsed",!(D&&D.status==="live")),U&&U.classList.toggle("is-hero",!(D&&D.status==="live")),!U)return;let se=D&&D.status==="live",G=g;g=D,!(!se&&U.querySelector("[data-sess-name]"))&&(se&&G?.status==="live"&&G.id===D.id&&G.started_at===D.started_at&&G.name===D.name&&G.viewer_end_behavior===D.viewer_end_behavior&&U.querySelector("[data-sess-timer]")||(se?(U.hidden=!1,U.innerHTML=`
        <div class="admin-session-banner-live">
          <div class="admin-ui-dot is-success admin-session-live-dot"></div>
          <div class="admin-session-live-info">
            <span class="admin-session-live-name">${f(D.name||ServerI18n.t("dashSessFallbackName"))}</span>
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
          <div class="admin-session-live-actions" data-current-behavior="${D.viewer_end_behavior||"continue"}">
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
        </div>`),U.dataset.bound||(U.dataset.bound="1",U.addEventListener("click",x),U.addEventListener("keydown",R=>{R.key!=="Enter"||R.isComposing||R.keyCode===229||!R.target.matches("[data-sess-name]")||(R.preventDefault(),U.querySelector('[data-sess-action="open"]')?.click())}))))}async function x(D){let U=D.target.closest("[data-sess-action]");if(!U)return;let z=U.dataset.sessAction;if(z==="open"){let se=document.querySelector("[data-sess-name]"),G=(se?se.value:"").trim();if(!G){se&&se.focus(),window.showToast&&window.showToast(ServerI18n.t("dashToastNeedName"),!1);return}U.disabled=!0;try{let R=await window.csrfFetch("/admin/session/open",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:G})}),h=await R.json();if(!R.ok){window.showToast&&window.showToast(h.error||ServerI18n.t("dashToastOpenFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessOpened",{name:G}),!0),A(),B(h.session),t(),L(Object.assign({message_count:0},h.session))}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastOpenSessFailed"),!1)}finally{U.disabled=!1}}else if(z==="close"){let se=g?.id,G=U.closest("[data-current-behavior]")?.dataset.currentBehavior||"continue",R=(K,H)=>`<option value="${K}"${K===G?" selected":""}>${H}</option>`,h=window.HudConfirm?.open({icon:"\u25A0",title:ServerI18n.t("dashCloseTitle"),subtitle:ServerI18n.t("cfmSubCloseSession"),severity:"danger",body:`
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
          </label>`,confirmLabel:ServerI18n.t("dashCloseTitle")}),S=document.getElementById("sessCloseBehavior");if(!await h)return;U.disabled=!0;try{let K=await window.csrfFetch("/admin/session/close",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_id:se,viewer_end_behavior:S?.value})}),H=await K.json();if(!K.ok){window.showToast&&window.showToast(H.error||ServerI18n.t("dashToastCloseFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessClosed"),!0),A(),B({status:"idle",viewer_end_behavior:H.archived&&H.archived.viewer_end_behavior||"continue"}),L(null),t()}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastCloseSessFailed"),!1)}finally{U.disabled=!1}}}async function N(){try{let D=A(),U=await fetch("/admin/session/current",{credentials:"same-origin"});if(!U.ok)return;let z=await U.json();if(!C(D))return;B(z),L(z)}catch{}}function k(){P||(N(),P=setInterval(N,1e4))}function b(){A(),clearInterval(P),clearInterval(M),P=M=null}let u=null,w=null,v=0;function s(){let D=document.querySelector("[data-overlay-pill]"),U=w;if(!D||!U)return;let z=U.live&&U.count>0;D.classList.toggle("is-on",!!z),D.classList.toggle("is-off",!z);let se=D.querySelector("[data-overlay-pill-state]");if(se){let G=U.live==null?"uiDisplayUnavailable":U.live?U.count===0?"uiDisplayDisconnected":"statusOn":"statePaused",R=ServerI18n.t(G);se.dataset.i18n=G,se.textContent!==R&&(se.textContent=R)}}async function a(){document.querySelector("[data-overlay-pill]")&&await n(!1)}function i(){s();let D=document.querySelector("[data-cockpit-overlay]"),U=window.AdminOverlayControl,z=w;if(!D||!U||!z)return;D.classList.toggle("is-on",z.live&&z.count>0);let se=(S,K)=>{S.textContent!==K&&(S.textContent=K)},G=D.querySelector("[data-cockpit-status]");G&&se(G,U.statusText(z.live,z.count));let R=D.querySelector("[data-cockpit-lost]");R&&(R.hidden=!z.lost,z.lost&&se(R.querySelector("[data-cockpit-lost-text]"),ServerI18n.t("stageLost",{n:z.lost})));let h=D.querySelector('[data-cockpit-action="toggle"]');h&&(h.disabled=z.live==null,h.dataset.i18n=h.disabled?"uiDisplayRetrying":U.toggleKey(z.live),se(h,ServerI18n.t(h.dataset.i18n)),h.dataset.next=h.disabled?"":z.live?"standby":"live")}async function t(){let D=document.querySelector("[data-cockpit-overlay]");!D||D.offsetParent===null||await n()}let l=0,d=35e3;function r(){Date.now()-l<d||t()}let e=0;async function n(D=!0){let U=v,z=++e,se=null,G;try{let h=await fetch("/overlay_status",{credentials:"same-origin"});if(h.ok){let S=await h.json();Number.isInteger(S.overlay_count)&&S.overlay_count>=0&&(se=S.overlay_count),G=S.mode}}catch{}if(D&&G!=="live"&&G!=="standby")try{let h=await fetch("/admin/broadcast/status",{credentials:"same-origin"});h.ok&&(G=(await h.json()).mode)}catch{}if(U!==v||z!==e)return;let R=G==="live"||G==="standby";w={live:R?G==="live":w?.live??null,count:R?se:se??w?.count??null,lost:w?.lost??0},i()}document.addEventListener("admin-overlay-state",D=>{l=Date.now();let U=D&&D.detail||{};U.session&&U.session.id!==g?.id&&(A(),B(U.session),N()),v+=1,w={live:U.live??null,count:U.count===void 0?w?.count??null:U.count,lost:U.lost===void 0||U.lost===null?w?.lost??0:U.lost},i()});let o=null;function p(D){if(D!==o&&(o=D,b(),clearInterval(u),u=null,!!D)){if(D!=="live"){D!=="overlay"&&a();return}F(),m(),document.getElementById("admin-session-banner")&&k(),t(),u=setInterval(r,5e3)}}document.addEventListener("admin-panel-rendered",()=>p(null)),document.addEventListener("admin-route-applied",D=>{p(document.hidden?null:D.detail.route),D.detail.route==="live"&&i()}),document.addEventListener("visibilitychange",()=>{let D=document.querySelector(".admin-dash-grid")?.dataset.activeRoute;p(document.hidden?null:D)});function F(){let D=document.querySelector("[data-cockpit-overlay]");if(!D||D.dataset.bound)return;D.dataset.bound="1",D.addEventListener("click",async se=>{let G=se.target.closest("[data-cockpit-action]");if(!G)return;let R=G.dataset.cockpitAction;if(R==="clear"){window.AdminOverlayControl?.clearScreen();return}R==="toggle"&&(await window.AdminOverlayControl?.setDisplay(G.dataset.next==="live"),t())});let U=D.parentElement&&D.parentElement.querySelector('[data-cockpit-action="idle-qr"]');U&&U.addEventListener("click",I);let z=D.parentElement&&D.parentElement.querySelector('[data-cockpit-action="poll"]');z&&z.addEventListener("click",()=>{location.hash="#/polls"})}async function I(){let D;try{let G=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!G.ok)throw new Error("HTTP "+G.status);D=await G.json()}catch{window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1);return}let U=document.createElement("div"),z=document.createElement("div");if(z.className="admin-soh-qr",z.innerHTML=D.svg,U.appendChild(z),D.source==="unavailable"){let G=document.createElement("p");G.className="admin-soh-urlwarn",G.textContent=D.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:D.blocked_host}):ServerI18n.t("joinUrlLocalOnly"),U.appendChild(G)}await window.HudConfirm?.open({icon:"\u25A6",titleText:D.url,body:U,severity:"info",confirmLabel:ServerI18n.t("copyBtn"),cancelLabel:ServerI18n.t("close"),width:360})&&window.AdminUtils.copyText(D.url)}window.AdminDashboard={refreshSidebarBadges:y,refreshSessionBanner:N,startSessionPolling:k,stopSessionPolling:b,refreshCockpitOverlay:t,renderCockpitOverlay:i}})()});var At=ge(()=>{(function(){"use strict";let c="sec-viewer-config-defaults",f="sec-overlay-layout",m="sec-viewer-config-limits",_=["sec-themes",c,"sec-viewer-theme",m],M=["sec-color","sec-opacity","sec-fontsize","sec-speed","sec-fontfamily","sec-layout"],$=window.AdminUtils&&window.AdminUtils.escapeHtml||function(j){return String(j).replace(/[&<>"']/g,function(J){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[J]})},A=window.DANMU_CONFIG?.settingRanges||{},C=Object.fromEntries(Object.entries({Opacity:{min:20,max:100,step:1,unit:"%"},FontSize:{min:16,max:64,step:2,unit:"px"},Speed:{min:.5,max:3,step:.1,unit:"\xD7"}}).map(([j,J])=>{let Y=A[j]||{};return[j,{...J,min:Number.isFinite(Number(Y.min))?Number(Y.min):J.min,max:Number.isFinite(Number(Y.max))?Number(Y.max):J.max}]})),q=[16,20,32,44,64],L=window.DANMU_CONFIG?.defaultColorPalette||[],T=[{value:"scroll",labelKey:"layoutPresetScroll",icon:"\u2192"},{value:"top_fixed",labelKey:"layoutPresetTop",icon:"\u2580"},{value:"bottom_fixed",labelKey:"layoutPresetBottom",icon:"\u2584"},{value:"float",labelKey:"layoutPresetCenter",icon:"\u25A0"},{value:"rise",labelKey:"layoutPresetSide",icon:"\u258C"}],y={stroke:[{value:"none",labelKey:"themeStrokeNone"},{value:"thin",labelKey:"themeStrokeThin"},{value:"thick",labelKey:"themeStrokeThick"}],shadow:[{value:"none",labelKey:"themeShadowNone"},{value:"soft",labelKey:"themeShadowSoft"},{value:"strong",labelKey:"themeShadowStrong"}]};function g(j,J){if(window.ServerI18n&&typeof window.ServerI18n.t=="function"){let Y=window.ServerI18n.t(j,J);if(Y&&Y!==j)return Y}return j}let P={};function E(j){if(P[j]!=null)return P[j];let J=C[j];return J?J.step:1}function B(j,J){P[j]=Number(J)||E(j)}let x={options:null,fonts:[],allowlistEdit:{},paletteBusy:!1,paletteDraft:"#38BDF8",paletteInvalid:!1,palettePreview:null,paletteNotice:null},N=[{value:"png",label:"PNG"},{value:"jpg",label:"JPG"},{value:"gif",label:"GIF"},{value:"webp",label:"WebP"}],k=["Color","FontFamily","Layout"];function b(j){return k.indexOf(j)!==-1}function u(j){let J=x.options&&x.options[j],Y=J&&J[1];return Array.isArray(Y)?Y.slice():[]}function w(j){return j==="Color"?L.map(J=>J.replace(/^#/,"").toUpperCase()):j==="Layout"?T.map(J=>J.value):j==="FontFamily"?(x.fonts&&x.fonts.length?x.fonts:["NotoSansTC","Inter"]).map(Y=>typeof Y=="string"?Y:Y.name||Y.family||"").filter(Boolean):[]}function v(j,J){return j==="Color"?String(J||"").replace(/^#/,"").toUpperCase():String(J||"")}function s(){return`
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
                ${N.map(j=>`
                <label class="admin-vi-ext">
                  <input type="checkbox" class="admin-ui-checkbox" data-vi-ext="${j.value}" />
                  <span>${j.label}</span>
                </label>`).join("")}
              </span>
            </div>
          </div>
        </div>
      </div>`}function a(){return`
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
      </details>`}let i=[{key:"Opacity",labelKey:"displayLabelOpacity",kind:"slider",fmt:j=>`${Math.round(j)}%`},{key:"FontSize",labelKey:"displayLabelFontSize",kind:"size",fmt:j=>`${j}px`},{key:"Speed",labelKey:"displayLabelSpeed",kind:"slider",fmt:j=>`${(+j).toFixed(1)}\xD7`},{key:"Color",labelKey:"displayLabelColor",kind:"color",fmt:j=>`#${String(j||"").replace(/^#/,"").toUpperCase()||"\u2014"}`},{key:"FontFamily",labelKey:"displayLabelFontFamily",kind:"pick",fmt:j=>j||"\u2014"},{key:"Layout",labelKey:"displayLabelLayout",kind:"pick",fmt:j=>t(j)},{key:"Effects",labelKey:"displayLabelEffect",kind:"effects",fixed:!0},{key:"stroke",labelKey:"themeDetailStroke",kind:"theme",fixed:!0},{key:"shadow",labelKey:"themeDetailShadow",kind:"theme",fixed:!0}];function t(j){let J=T.find(Y=>Y.value===j);return J?g(J.labelKey):j||"\u2014"}function l(j){let J=window.AdminThemes;return J&&typeof J.segOf=="function"?J.segOf(j):null}function d(j){let J=x.options||{};if(j.kind==="theme")return!1;if(j.kind==="effects")return!J.Effects||J.Effects[0]!==!1;let Y=J[j.key];return!!(Y&&Y[0]!==!1)}function r(j){let J=window.AdminThemes,Y=J&&typeof J.styleDefaults=="function"?J.styleDefaults():null;return Y&&Y[j]||null}function e(j){let J=r(j);return J&&J.source==="theme"?J.value:(x.options&&x.options[j]||[])[3]}function n(j){if(j.key!=="Color"&&j.key!=="FontFamily")return"";let J=r(j.key);return J?J.source==="theme"?`<span class="admin-ui-chip" data-source-chip="theme">${$(g("styleFromTheme"))}</span>`:J.rejected?`<span class="admin-ui-chip is-warn" data-source-chip="rejected"
        title="${$(String(J.theme_value||""))}">${$(g("styleThemeValueUnused"))}</span>`:"":""}function o(j){let J=d(j),Y=p(j);return(Y?`<div class="admin-dsp2-value-badge ${J?"is-on":""}" data-value-badge>${$(Y)}</div>`:"")+n(j)}function p(j){if(j.key==="Color"||j.key==="FontFamily")return j.fmt(e(j.key));if(j.kind==="theme"){let ie=l(j.key),pe=y[j.key].find(fe=>fe.value===ie);return pe?g(pe.labelKey):"\u2014"}if(j.kind==="effects")return"";let Y=(x.options&&x.options[j.key]||[])[3];return j.fmt?j.fmt(Y):Y!=null?String(Y):"\u2014"}function F(j,J){let Y=J[3],ie=C[j.key],pe=d(j);if(j.kind==="slider"){let fe=ie,ve=Y!=null?Number(Y):fe.min,be=isFinite(ve)?ve:fe.min,Ee=(be-fe.min)/Math.max(1e-6,fe.max-fe.min)*100,_e=$(g(j.labelKey));return`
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
          ${q.map(ve=>{let be=fe===ve;return`<button type="button" class="admin-dsp2-fchip ${be?"is-active":""}"
              data-chip-key="FontSize" data-chip-value="${ve}" aria-pressed="${be}">${ve}</button>`}).join("")}
        </div>`}if(j.kind==="color"){let fe="#"+String(Y||"FFFFFF").replace(/^#/,"").toUpperCase();return`
        <div class="admin-dsp2-swatches">
          ${R().map(ve=>{let be=ve.slice(1),Ee=ve.toUpperCase()===fe;return`<button type="button" class="admin-dsp2-swatch ${Ee?"is-active":""}"
              data-chip-key="Color" data-chip-value="${be}"
              style="background:${ve}" aria-label="${ve}" aria-pressed="${Ee}"></button>`}).join("")}
          <label class="admin-dsp2-swatch-custom" title="${$(g("specificColor"))}">
            <span class="sr-only">${$(g("specificColor"))}</span>
            <input type="color" data-num-key="Color" data-num-index="3"
              value="${$(fe)}" />
          </label>
        </div>
      `}if(j.key==="FontFamily"){let fe=(x.fonts&&x.fonts.length?x.fonts:["NotoSansTC","Inter"]).map(we=>{let Fe=typeof we=="string"?we:we.name||we.family||"",Oe=typeof we=="string"?we:we.label||we.name||we.family||"";return{value:Fe,label:Oe}}).filter(we=>we.value),ve=String(Y||""),be=pe&&!!x.allowlistEdit.FontFamily,Ee=be?x.allowlistEdit.FontFamily:new Set(u("FontFamily").map(we=>v("FontFamily",we))),_e=!be&&Ee.size===0;return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${fe.map(we=>{let Fe=we.value===ve,Oe=be?Ee.has(we.value):_e||Ee.has(we.value),He=["admin-dsp2-tchip",Fe?"is-active":"",be?"is-editing":"",pe&&!Oe?"is-blocked":""].filter(Boolean).join(" "),Ge=be?`data-allow-key="FontFamily" data-allow-value="${$(we.value)}"`:`data-chip-key="FontFamily" data-chip-value="${$(we.value)}"`;return`<button type="button" class="${He}" ${Ge}
              aria-pressed="${be?Oe?"true":"false":Fe?"true":"false"}">
              ${be?`<span class="admin-dsp2-allow-mark">${Oe?"\u2713 ":""}</span>`:""}${$(we.label)}
            </button>`}).join("")}
          <a class="admin-dsp2-link" href="#/assets/fonts">${$(g("adminRouteTitle_fonts"))} \u203A</a>
        </div>
        ${I(j)}
      `}if(j.key==="Layout"){let fe=String(Y||"scroll"),ve=pe&&!!x.allowlistEdit.Layout,be=ve?x.allowlistEdit.Layout:new Set(u("Layout").map(_e=>v("Layout",_e))),Ee=!ve&&be.size===0;return`
        <div class="admin-dsp2-tiles">
          ${T.map(_e=>{let we=_e.value===fe,Fe=ve?be.has(_e.value):Ee||be.has(_e.value),Oe=["admin-dsp2-tile",we?"is-active":"",ve?"is-editing":"",pe&&!Fe?"is-blocked":""].filter(Boolean).join(" "),He=ve?`data-allow-key="Layout" data-allow-value="${_e.value}"`:`data-chip-key="Layout" data-chip-value="${_e.value}"`;return`<button type="button" class="${Oe}" ${He}
              aria-pressed="${ve?Fe?"true":"false":we?"true":"false"}">
              <span class="admin-dsp2-tile-icon" aria-hidden="true">${_e.icon}</span>
              <span class="admin-dsp2-tile-label">${g(_e.labelKey)}</span>
              ${ve?`<span class="admin-dsp2-allow-mark">${Fe?"\u2713":""}</span>`:""}
            </button>`}).join("")}
        </div>
        ${I(j)}
      `}if(j.kind==="effects")return`<a class="admin-dsp2-link" href="#/effects">${$(g("adminNavEffects"))} \u203A</a>`;if(j.kind==="theme"){let fe=l(j.key);return`
        <span class="admin-ui-seg admin-dsp2-seg" data-theme-seg="${j.key}" role="group"
              aria-label="${$(g(j.labelKey))}">
          ${y[j.key].map(ve=>{let be=ve.value===fe;return`<button type="button" data-theme-opt="${ve.value}" class="${be?"is-active":""}"
              aria-pressed="${be?"true":"false"}">${$(g(ve.labelKey))}</button>`}).join("")}
        </span>`}return""}function I(j){if(!b(j.key)||!d(j))return"";let J=!!x.allowlistEdit[j.key],Y=u(j.key),ie=w(j.key).length||0,pe=Y.length>0?g("displayAllowSummaryPartial",{n:Y.length,total:ie,label:D(j.key)}):g("displayAllowSummaryAll",{total:ie});return`
      <div class="admin-dsp2-allow-controls" data-allow-controls="${j.key}">
        <span class="admin-dsp2-allow-summary" data-allow-summary="${j.key}">${$(pe)}</span>
        ${J?`
          <button type="button" class="admin-dsp2-allow-btn is-apply" data-allow-action="apply" data-allow-key="${j.key}">${$(g("displayApply"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-cancel" data-allow-action="cancel" data-allow-key="${j.key}">${$(g("cancel"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-clear" data-allow-action="clear" data-allow-key="${j.key}">${$(g("displayAllowAllBtn"))}</button>
        `:`
          <button type="button" class="admin-dsp2-allow-btn" data-allow-action="edit" data-allow-key="${j.key}">${$(g("displayEditAllowlistTitle"))}</button>
        `}
      </div>`}function D(j){return g(j==="Color"?"displayLabelColor":j==="FontFamily"?"displayLabelFontFamily":j==="Layout"?"displayLabelLayout":"displayLabelOption")}function U(j,J){if(j.kind!=="slider"&&j.kind!=="size"||!d(j))return"";let Y=C[j.key],ie=J[1]!=null?J[1]:Y.min,pe=J[2]!=null?J[2]:Y.max,fe=E(j.key),ve=(be,Ee,_e,we)=>`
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
      </div>`}function z(j){let J=d(j),Y=$(g(j.labelKey)+" \xB7 "+g("displayColAudience")),ie=$(g(J?"displayCustomizable":"displayLocked")),pe=j.fixed?`disabled aria-disabled="true" data-fixed-toggle="${j.key}"`:`data-toggle-key="${j.key}"`;return`
      <button type="button" class="admin-dsp2-pill ${J?"is-on":""}" ${pe}
        aria-pressed="${J?"true":"false"}" aria-label="${Y}">
        <span class="admin-dsp2-pill-track" aria-hidden="true"><span class="admin-dsp2-pill-thumb"></span></span>
        <span class="admin-dsp2-pill-label">${ie}</span>
      </button>`}function se(j){let J=x.options&&x.options[j.key]||[!1,"","",""],Y=d(j),ie=j.kind==="color"&&Y?'<div class="admin-dsp2-row-ext admin-color-palette" data-row-ext="Color" data-admin-color-palette></div>':"";return`
      <div class="admin-dsp2-row ${Y?"is-on":"is-off"} ${j.fixed?"is-fixed":""}" data-row-key="${j.key}">
        <div class="admin-dsp2-cell-label">
          <div class="admin-dsp2-cell-label-name">${$(g(j.labelKey))}</div>
          <div class="admin-dsp2-cell-badges" data-row-badges>${o(j)}</div>
        </div>
        <div class="admin-dsp2-cell-center">
          <div class="admin-dsp2-picker" data-picker-host>${F(j,J)}</div>
          <div class="admin-dsp2-band-host" data-band-host>${U(j,J)}</div>
        </div>
        <div class="admin-dsp2-cell-toggle">${z(j)}</div>
      </div>${ie}`}function G(){let j=document.getElementById("dsp2-rows");if(j){if(!x.options){j.innerHTML=`${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):$(g("loading"))}`;return}j.innerHTML=i.map(se).join(""),H(),ee()}}function R(){let j=u("Color");return[...new Set((j.length?j:L).map(J=>"#"+String(J).replace(/^#/,"").toUpperCase()).filter(J=>/^#[0-9A-F]{6}$/.test(J)))]}function h(j){let J=j.slice(1).match(/.{2}/g).map(Y=>{let ie=parseInt(Y,16)/255;return ie<=.04045?ie/12.92:((ie+.055)/1.055)**2.4});return J[0]*.2126+J[1]*.7152+J[2]*.0722>.179?"var(--slate-950)":"var(--color-white)"}function S(j,J="error"){x.paletteNotice={message:j,type:J};let Y=document.querySelector("[data-palette-feedback]");Y&&(Y.textContent=j,Y.classList.toggle("is-error",J==="error"))}function K(j,J=!0){let Y=document.querySelector("[data-admin-color-palette]"),ie=Y?.querySelector("[data-palette-preview-text]");!ie||!/^#[0-9A-F]{6}$/i.test(j)||(x.palettePreview=j.toUpperCase(),ie.style.color=j,Y.querySelector("[data-palette-preview-code]").textContent=j.toUpperCase(),Y.querySelectorAll("[data-palette-preview]").forEach(pe=>{let fe=pe.dataset.palettePreview===j.toUpperCase();pe.setAttribute("aria-pressed",String(fe)),pe.closest(".admin-color-palette-chip").classList.toggle("is-previewing",fe)}),J&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(ie.getAnimations().forEach(pe=>pe.cancel()),ie.animate([{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.7,.2,1)"})))}function H(){let j=document.querySelector("[data-admin-color-palette]");if(!j||!x.options)return;let J=R(),Y=(x.options.ViewerColorPicker||[!0])[0]!==!1,ie=x.paletteBusy?"disabled":"",pe=x.palettePreview||J[0],fe=$(x.paletteDraft),ve=x.paletteNotice;j.setAttribute("aria-busy",String(x.paletteBusy)),j.innerHTML=`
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
      </div>`,K(pe,!1)}async function W(j,J){if(x.paletteBusy)return;let Y=document.querySelector("[data-admin-color-palette]");x.paletteBusy=!0,Y.setAttribute("aria-busy","true"),Y.querySelector("[data-palette-sync-status]").textContent=g("viewerPaletteSaving"),Y.querySelectorAll("input, button").forEach(fe=>{fe.disabled=!0});let ie=await ke("Color",j);x.paletteBusy=!1,x.paletteNotice={type:ie?"success":"error",message:g(ie?"viewerPaletteSaved":"updateFailed")},ie&&J&&(x.palettePreview=J),H(),(J&&ie?Y.querySelector(`[data-palette-preview="${J}"]`):Y.querySelector("[data-palette-hex]"))?.focus({preventScroll:!0})}function Z(j,J){let Y=x.options&&x.options[j];return Y&&Y[3]!=null?Y[3]:J}function ee(){let j=document.querySelector("[data-preview-stage]"),J=document.querySelector("[data-preview-pill='1']"),Y=document.querySelector("[data-preview-pill='2']"),ie=document.querySelector("[data-preview-foot-l]"),pe=document.querySelector("[data-preview-foot-r]");if(!j||!J||!Y||!x.options)return;let fe=Number(Z("FontSize",32)),ve=Number(Z("Opacity",92)),be=Number(Z("Speed",1)),Ee="#"+String(e("Color")||Z("Color","7DD3FC")).replace(/^#/,""),_e=String(e("FontFamily")||Z("FontFamily","NotoSansTC")),we=String(Z("Layout","scroll")),Fe=Math.min(fe,36),Oe=Math.max(0,Math.min(100,ve))/100,He=window.AdminThemes&&window.AdminThemes.activeStyles&&window.AdminThemes.activeStyles()||{},Ge=He.textStroke?Math.max(0,Math.min(6,Number(He.strokeWidth)||0)):0,Ze=/^#[0-9a-fA-F]{3,8}$/.test(String(He.strokeColor||""))?He.strokeColor:"#000000",nt=He.textShadow?Math.max(0,Math.min(40,Number(He.shadowBlur)||0)):0;J.style.fontSize=Fe+"px",J.style.color=Ee,J.style.opacity=Oe.toFixed(2),J.style.fontFamily=_e+", system-ui, sans-serif",J.style.webkitTextStroke=Ge?`${Ge}px ${Ze}`:"",J.style.paintOrder=Ge?"stroke fill":"",J.style.textShadow=nt?`0 0 ${nt}px ${Ee}`:"none",Y.style.fontSize=(Fe*.78).toFixed(0)+"px",Y.style.opacity=(Oe*.9).toFixed(2),Y.style.fontFamily=_e+", system-ui, sans-serif",j.dataset.layout=we,ie&&(ie.textContent=`${t(we)} \xB7 ${fe}px \xB7 ${(+be).toFixed(1)}\xD7`),pe&&(pe.textContent=g("displayOpacitySuffix",{n:Math.round(ve)}))}let ae=["Color","ViewerColorPicker","FontFamily"];function le(j){ae.includes(j)&&window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh()}async function ue(j,J){try{let Y=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:j,enabled:!!J})});if(!Y.ok)throw new Error("toggle "+Y.status);Array.isArray(x.options[j])||(x.options[j]=[!1,"","",""]),x.options[j][0]=!!J,J||delete x.allowlistEdit[j],G(),le(j),j==="ViewerColorPicker"?document.querySelector("[data-viewer-color-picker]")?.focus({preventScroll:!0}):document.querySelector(`[data-toggle-key="${j}"]`)?.focus({preventScroll:!0});let ie=i.find(fe=>fe.key===j),pe=j==="ViewerColorPicker"?g("viewerPaletteAllowPicker"):ie?g(ie.labelKey):j;window.showToast&&window.showToast(`${pe} ${g("settingsUpdated")}`,!0)}catch(Y){console.warn("[admin-display] toggle failed:",Y),window.showToast&&window.showToast(g("updateFailed"),!1),await X(),G()}}async function Ie(j,J,Y){try{let ie=Y;if(j==="Color"){let fe=String(ie).replace(/^#/,"");if(!/^[0-9A-Fa-f]{6}$/.test(fe)){window.showToast&&window.showToast(g("colorFormatError"),!1);return}ie=fe.toUpperCase()}else if(j==="Opacity"||j==="FontSize"||j==="Speed"){ie=j==="Speed"?parseFloat(ie):parseInt(ie,10);let fe=C[j];if(Number.isNaN(ie)||fe&&(ie<fe.min||ie>fe.max)){window.showToast&&window.showToast(`${j} ${fe.min}\u2013${fe.max}`,!1);return}}let pe=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:j,value:ie,index:J})});if(!pe.ok)throw new Error("update "+pe.status);Array.isArray(x.options[j])||(x.options[j]=[!1,"","",""]),x.options[j][J]=ie,xe(j),ee(),le(j)}catch(ie){console.warn("[admin-display] update failed:",ie),window.showToast&&window.showToast(g("updateFailed"),!1)}}async function ke(j,J){try{let Y=await window.csrfFetch(`/admin/options/${encodeURIComponent(j)}/allowlist`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({allowlist:J})});if(!Y.ok)throw new Error("allowlist "+Y.status);let ie=await Y.json().catch(()=>({}));ie&&Array.isArray(ie.option)?x.options[j]=ie.option:Array.isArray(x.options[j])&&(x.options[j][1]=J.slice()),xe(j),ee(),le(j);let pe=w(j).length||0,fe=j==="Color"?g("settingsUpdated"):J.length>0?g("displayAllowlistToastPartial",{key:j,n:J.length,total:pe}):g("displayAllowlistToastAll",{key:j});return j!=="Color"&&window.showToast&&window.showToast(fe,!0),!0}catch(Y){return console.warn("[admin-display] allowlist failed:",Y),j!=="Color"&&window.showToast&&window.showToast(g("updateFailed"),!1),!1}}function xe(j){let J=document.querySelector(`#${c} [data-row-key="${j}"]`);if(!J||!x.options)return;let Y=i.find(ve=>ve.key===j);if(!Y)return;let ie=x.options[j]||[!1,"","",""],pe=ie[3],fe=J.querySelector("[data-row-badges]");if(fe&&(fe.innerHTML=o(Y)),b(j)||Y.kind==="theme"){let ve=J.querySelector("[data-picker-host]");ve&&(ve.innerHTML=F(Y,ie));return}if(j==="FontSize"){J.querySelectorAll(`[data-chip-key="${j}"]`).forEach(be=>{let Ee=String(be.getAttribute("data-chip-value"))===String(pe??"");be.classList.toggle("is-active",Ee),be.setAttribute("aria-pressed",Ee?"true":"false")});let ve=J.querySelector("[data-band-host]");ve&&!ve.contains(document.activeElement)&&(ve.innerHTML=U(Y,ie))}if(Y.kind==="slider"){let ve=C[j],be=Number(pe??ve.min),Ee=(be-ve.min)/Math.max(1e-6,ve.max-ve.min)*100,_e=J.querySelector(".admin-dsp2-slider-fill"),we=J.querySelector(".admin-dsp2-slider-thumb");_e&&(_e.style.width=Ee.toFixed(2)+"%"),we&&(we.style.left=`calc(${Ee.toFixed(2)}% - 8px)`);let Fe=J.querySelector(".admin-dsp2-range");Fe&&document.activeElement!==Fe&&(Fe.value=String(be));let Oe=J.querySelector(".admin-dsp2-num");Oe&&document.activeElement!==Oe&&(Oe.value=String(be));let He=J.querySelector("[data-band-host]");He&&!He.contains(document.activeElement)&&(He.innerHTML=U(Y,ie))}}async function X(){try{let j=await fetch("/get_settings",{credentials:"same-origin"});if(!j.ok)throw new Error(j.status);x.options=await j.json()}catch(j){console.warn("[admin-display] /get_settings failed:",j),x.options=x.options||{}}}async function te(){try{let j=await fetch("/fonts",{credentials:"same-origin"});if(!j.ok)throw new Error(j.status);let J=await j.json();x.fonts=Array.isArray(J)?J:J.fonts||[],window.AdminThemes?.setFontOptions?.(x.fonts)}catch{x.fonts=["NotoSansTC","Inter"]}}function re(){if(!x.options){window.showToast&&window.showToast(g("loading"),!1);return}let j={exported_at:new Date().toISOString(),app_version:window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",options:x.options},J=new Blob([JSON.stringify(j,null,2)],{type:"application/json"}),Y=URL.createObjectURL(J),ie=document.createElement("a");ie.href=Y,ie.download=`danmu-display-settings-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(ie),ie.click(),document.body.removeChild(ie),URL.revokeObjectURL(Y),window.showToast&&window.showToast(g("displayExportDone"),!0)}let oe=["Opacity","FontSize","Speed","Color","FontFamily","Layout"],me=["Color","FontFamily","Layout"];function de(){let j=window.DANMU_CONFIG?.settingDefaults||{},J=window.DANMU_CONFIG?.settingRanges||{},Y=[];for(let ie of oe){let pe=j[ie];if(!Array.isArray(pe)||pe.length<4)return null;if(Y.push({url:"/admin/Set",body:{key:ie,enabled:!!pe[0]}}),me.includes(ie)){if(pe[3]!==""&&pe[3]!=null){let fe=ie==="Color"?String(pe[3]).replace(/^#/,"").toUpperCase():pe[3];Y.push({url:"/admin/update",body:{type:ie,value:fe,index:3}})}}else{let fe=J[ie];if(!fe)return null;let ve=be=>Math.min(fe.max,Math.max(fe.min,Number(be)));Y.push({url:"/admin/update",body:{type:ie,value:fe.min,index:1}}),Y.push({url:"/admin/update",body:{type:ie,value:fe.max,index:2}}),Y.push({url:"/admin/update",body:{type:ie,value:ve(pe[3]),index:3}})}}return Y}async function he(){if(!await window.HudConfirm?.open({icon:"\u21A9",title:g("displayRevertConfirmTitle"),subtitle:g("cfmSubRevertDefaults"),severity:"danger",body:g("displayRevertConfirm"),confirmLabel:g("displayDeployRevert")}))return;let J=!1;try{let Y=de();if(!Y)throw new Error("server defaults unavailable");for(let ie of Y){let pe=await window.csrfFetch(ie.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ie.body)});if(!pe||!pe.ok)throw new Error(`${ie.url} ${pe?pe.status:"?"}`)}}catch(Y){J=!0,console.warn("[admin-display] revert failed:",Y)}await X(),G(),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh(),window.showToast&&window.showToast(g(J?"updateFailed":"displayRevertDone"),!J)}function Te(j){j.addEventListener("click",J=>{let Y=J.target.closest("[data-palette-preview]");if(Y){K(Y.dataset.palettePreview);return}let ie=J.target.closest("[data-palette-remove]");if(ie){let _e=R();if(_e.length>1){let we=_e.filter(Fe=>Fe!==ie.dataset.paletteRemove);W(we,we.includes(x.palettePreview)?x.palettePreview:we[0])}return}if(J.target.closest("[data-palette-add]")){let _e=j.querySelector("[data-palette-hex]"),we=String(_e.value).trim().replace(/^#/,"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(we)){x.paletteInvalid=!0,_e.setAttribute("aria-invalid","true"),S(g("colorFormatError"));return}let Fe=R();if(Fe.includes("#"+we)){S(g("viewerPaletteDuplicate"));return}Fe.length<64&&W([...Fe,"#"+we],"#"+we);return}let pe=J.target.closest("[data-toggle-key]");if(pe){let _e=pe.getAttribute("data-toggle-key"),we=!!(x.options[_e]||[])[0];ue(_e,!we);return}let fe=J.target.closest("[data-theme-opt]");if(fe){let _e=fe.closest("[data-theme-seg]");_e&&window.AdminThemes&&window.AdminThemes.setSeg&&window.AdminThemes.setSeg(_e.getAttribute("data-theme-seg"),fe.getAttribute("data-theme-opt"));return}let ve=J.target.closest("[data-allow-action]");if(ve){let _e=ve.getAttribute("data-allow-action"),we=ve.getAttribute("data-allow-key");if(!we)return;if(_e==="edit"){let Fe=u(we).map(Oe=>v(we,Oe));x.allowlistEdit[we]=new Set(Fe.length?Fe:w(we)),xe(we);return}if(_e==="cancel"){delete x.allowlistEdit[we],xe(we);return}if(_e==="clear"){delete x.allowlistEdit[we],ke(we,[]);return}if(_e==="apply"){let Fe=x.allowlistEdit[we]||new Set,Oe=w(we),He=Array.from(Fe),Ge=Oe.length>0&&He.length===Oe.length&&Oe.every(Ze=>Fe.has(Ze));delete x.allowlistEdit[we],ke(we,Ge?[]:He);return}}let be=J.target.closest("[data-allow-key][data-allow-value]");if(be){let _e=be.getAttribute("data-allow-key"),we=x.allowlistEdit[_e];if(we){let Fe=v(_e,be.getAttribute("data-allow-value"));we.has(Fe)?we.delete(Fe):we.add(Fe),xe(_e)}return}let Ee=J.target.closest("[data-chip-key]");if(Ee){let _e=Ee.getAttribute("data-chip-key"),we=Ee.getAttribute("data-chip-value");j.querySelectorAll(`[data-chip-key="${_e}"]`).forEach(Fe=>Fe.classList.remove("is-active")),Ee.classList.add("is-active"),Ie(_e,3,we);return}if(J.target.closest("#dsp2-revert")){he();return}if(J.target.closest("#dsp2-export")){re();return}}),j.addEventListener("keydown",J=>{J.key==="Enter"&&J.target.matches("[data-palette-hex]")&&!J.isComposing&&(J.preventDefault(),j.querySelector("[data-palette-add]")?.click())}),j.addEventListener("change",J=>{let Y=J.target;if(!Y)return;if(Y.matches("[data-viewer-color-picker]")){Y.disabled=!0,ue("ViewerColorPicker",Y.checked);return}if(Y.closest("[data-vi-toggle]")){Ce({enabled:Y.checked});return}if(Y.closest("[data-vi-ext]")){let be=Array.from(j.querySelectorAll("[data-vi-ext]")).filter(Ee=>Ee.checked).map(Ee=>Ee.getAttribute("data-vi-ext"));Ce({extensions:be});return}if(Y.id==="viewer-images-hosts"){Ce({hosts:Y.value.split(/[\s,]+/).filter(Boolean)});return}if(Y.classList&&Y.classList.contains("admin-dsp2-range")){Ie(Y.getAttribute("data-range-key"),3,Y.value);return}let ie=Y.getAttribute("data-num-key");if(!ie)return;let pe=Y.getAttribute("data-num-index");if(pe==="step"){B(ie,Y.value);let be=Y.closest("[data-row-key]"),Ee=i.find(we=>we.key===ie),_e=be&&be.querySelector("[data-band-host]");_e&&Ee&&(_e.innerHTML=U(Ee,x.options[ie]||[])),xe(ie);return}let fe=parseInt(pe,10);if(Number.isNaN(fe))return;let ve=Y.value;ie==="Color"&&(ve=String(ve).replace(/^#/,"").toUpperCase()),Ie(ie,fe,ve)}),j.addEventListener("input",J=>{let Y=J.target;if(Y){if(Y.matches("[data-palette-picker]")){x.paletteDraft=Y.value.toUpperCase(),x.paletteInvalid=!1;let ie=j.querySelector("[data-palette-hex]");ie.value=x.paletteDraft,ie.removeAttribute("aria-invalid"),S("","success"),K(x.paletteDraft);return}if(Y.matches("[data-palette-hex]")){x.paletteDraft=Y.value,x.paletteInvalid=!1;let ie=Y.value.replace(/^#/,"");Y.removeAttribute("aria-invalid"),S("","success"),/^[0-9a-fA-F]{6}$/.test(ie)&&(j.querySelector("[data-palette-picker]").value="#"+ie,K("#"+ie));return}if(Y.classList&&Y.classList.contains("admin-dsp2-range")){let ie=Y.getAttribute("data-range-key"),pe=C[ie],fe=Number(Y.value),ve=(fe-pe.min)/Math.max(1e-6,pe.max-pe.min)*100,be=Y.closest("[data-row-key]");if(be){let Ee=be.querySelector(".admin-dsp2-slider-fill"),_e=be.querySelector(".admin-dsp2-slider-thumb");Ee&&(Ee.style.width=ve.toFixed(2)+"%"),_e&&(_e.style.left=`calc(${ve.toFixed(2)}% - 8px)`);let we=be.querySelector(".admin-dsp2-num");we&&(we.value=String(fe))}Array.isArray(x.options[ie])&&(x.options[ie][3]=fe),ee();return}if(Y.classList&&Y.classList.contains("admin-dsp2-num")){let ie=Y.getAttribute("data-num-key"),pe=parseInt(Y.getAttribute("data-num-index"),10);if(Number.isNaN(pe)||!Array.isArray(x.options[ie]))return;x.options[ie][pe]=Y.type==="number"?Number(Y.value):Y.value,ee()}}})}function Le(j){j.addEventListener("click",J=>{let Y=J.target.closest("[data-dl-step]");if(Y){let pe=Y.closest("[data-dl-stepper]");if(!pe)return;let fe=pe.getAttribute("data-dl-stepper"),ve=Number(De[fe]??0);je(fe,ve+Number(Y.getAttribute("data-dl-step")));return}let ie=J.target.closest("[data-dl-opt]");if(ie){let pe=ie.closest("[data-dl-seg]");if(!pe)return;let fe=pe.getAttribute("data-dl-seg"),ve=ie.getAttribute("data-dl-opt");je(fe,["safe_area","poll_vote_opacity"].indexOf(fe)!==-1?Number(ve):ve)}}),j.addEventListener("change",J=>{let Y=J.target.closest("[data-dl-toggle]");if(Y){je(Y.getAttribute("data-dl-toggle"),Y.checked);return}let ie=J.target.closest("[data-dl-range]");ie&&je(ie.getAttribute("data-dl-range"),Number(ie.value))}),j.addEventListener("input",J=>{let Y=J.target.closest("[data-dl-range]");if(!Y)return;let ie=Y.getAttribute("data-dl-range"),pe=j.querySelector(`[data-dl-value="${ie}"]`);pe&&(pe.textContent=Y.value+"%")})}let Be=null,Ne=null,Ae={},Me=0,Re="",Pe=j=>(j&&j.hosts||[]).join(`
`);function O(){return Object.assign({},Be||{},Ne||{},Ae)}function V(){let j=document.getElementById(c);if(!j||!Be)return;let J=O(),Y=j.querySelector("[data-vi-toggle]");Y&&(Y.checked=!!J.enabled),Q(j,!!J.enabled);let ie=j.querySelector("#viewer-images-hosts"),pe=Ne&&"hosts"in Ne||"hosts"in Ae;ie&&!pe&&document.activeElement!==ie&&ie.value===Re&&(ie.value=Pe(Be),Re=ie.value);let fe=J.extensions||[];j.querySelectorAll("[data-vi-ext]").forEach(ve=>{ve.checked=fe.indexOf(ve.getAttribute("data-vi-ext"))!==-1})}function Q(j,J){j.querySelectorAll("[data-vi-row]").forEach(Y=>{Y.style.display=J?"":"none"})}async function ne(j){try{let J=await j(),Y=null;try{Y=await J.json()}catch{Y=null}return{ok:!!(J.ok&&Y),body:Y}}catch(J){return console.warn("[admin-display] viewer-images request failed:",J),{ok:!1,body:null}}}async function ce(){let j=Me,J=await ne(()=>fetch("/admin/viewer-images",{credentials:"same-origin"})),Y=!Ne&&!Object.keys(Ae).length;J.ok&&Y&&j===Me&&(Be=J.body,V())}function Se(j){let J=j&&j.code;return J==="invalid_host"?g("viErrInvalidHost",{host:String(j.detail||"")}):J==="too_many_hosts"?g("viErrTooManyHosts",{max:j.max}):g("updateFailed")}function Ce(j){Me+=1;let J=document.getElementById("viewer-images-hosts");if("hosts"in j&&J&&(Re=J.value),"enabled"in j){let Y=document.getElementById(c);Y&&Q(Y,!!j.enabled)}Object.assign(Ae,j),Ne||Ue()}async function Ue(){if(Ne||!Object.keys(Ae).length)return;let j=Ae;Ae={},Ne=j;let J=await ne(()=>window.csrfFetch("/admin/viewer-images",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(j)}));if(Ne=null,J.ok){Be=J.body,V(),Ue();return}let Y=Ae;Ae={},window.showToast&&window.showToast(Se(J.body),!1),("hosts"in j||"hosts"in Y)&&(Re=null),V(),ce()}let De={};function qe(){let j=document.getElementById(f);j&&Object.entries(De).forEach(([J,Y])=>{let ie=j.querySelector(`[data-dl-value="${J}"]`);ie&&(ie.textContent=J==="max_tracks"?Number(Y)===0?g("dlMaxTracksAuto"):String(Y):String(Y)+"%");let pe=j.querySelector(`[data-dl-range="${J}"]`);pe&&document.activeElement!==pe&&(pe.value=String(Y));let fe=j.querySelector(`[data-dl-toggle="${J}"]`);fe&&(fe.checked=!!Y);let ve=j.querySelector(`[data-dl-seg="${J}"]`);ve&&ve.querySelectorAll("[data-dl-opt]").forEach(be=>{let Ee=be.getAttribute("data-dl-opt")===String(Y);be.classList.toggle("is-active",Ee),be.setAttribute("aria-pressed",Ee?"true":"false")})})}async function $e(){try{let j=await fetch("/admin/display-layer",{credentials:"same-origin"});if(!j.ok)throw new Error("HTTP "+j.status);De=await j.json(),qe()}catch(j){let J=document.getElementById(f);J&&delete J.dataset.loaded,console.warn("[admin-display] display-layer fetch failed:",j)}}async function je(j,J){let Y=De[j];De[j]=J,qe();try{let ie=await window.csrfFetch("/admin/display-layer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[j]:J})});if(!ie.ok)throw new Error("display-layer "+ie.status);De=await ie.json(),qe()}catch(ie){De[j]=Y,qe(),console.warn("[admin-display] display-layer update failed:",ie),window.showToast&&window.showToast(g("updateFailed"),!1)}}let Ke=!1;async function Ve(){let j=document.getElementById("sec-viewer-config-limits");if(!j||Ke)return;Ke=!0;let J=(Y,ie)=>{let pe=j.querySelector(Y);pe&&(pe.textContent=ie==null?"\u2014":String(ie))};try{let Y=await fetch("/admin/metrics",{credentials:"same-origin"});if(!Y.ok)return;let ie=await Y.json(),pe=ie.rate_limits&&ie.rate_limits.fire||{},fe=ie.rate_limits&&ie.rate_limits.totals||{},ve=Math.max(1,(ie.server_time||0)-(ie.server_started_at||0)),be=(pe.hits||0)/ve;J("[data-vc-avg-rate]",be.toFixed(2)+"/s"),J("[data-vc-throttled]",pe.violations||0),J("[data-vc-blocked]",fe.locked_sources||0)}catch{}finally{Ke=!1}}function ze(){M.forEach(j=>{let J=document.getElementById(j);J&&J.setAttribute("data-admin-ui-replaced","1")})}function Je(){let j=null;_.forEach(J=>{let Y=document.getElementById(J);Y&&(j&&j.parentElement===Y.parentElement&&j.nextElementSibling!==Y&&j.after(Y),j=Y)})}let We=null;function Ye(){let j=window.ServerI18n&&window.ServerI18n.currentLang;if(!j||j===We)return;let J=We===null;if(We=j,J)return;let Y=document.createElement("div"),ie=document.getElementById(c);ie&&(Y.innerHTML=s(),ie.replaceChildren(...Y.firstElementChild.childNodes),G(),Re="",V());let pe=document.getElementById(f);if(pe){let fe=pe.open;Y.innerHTML=a(),pe.replaceChildren(...Y.firstElementChild.childNodes),pe.open=fe,qe()}}function Qe(){if(document.getElementById(m))return;let j=document.getElementById("settings-grid");if(!j)return;function J(ie,pe,fe,ve,be,Ee){let _e=Ee?"var(--color-crimson, #f87171)":"var(--color-text-strong)";return'<div class="admin-vc-limit-row"><div class="admin-vc-limit-row__label"><div class="admin-vc-limit-row__zh">'+ie+'</div></div><div class="admin-vc-limit-row__value" style="color:'+_e+'">'+fe+'<span class="admin-vc-limit-row__unit">'+(ve||"")+"</span></div>"+(be?'<div class="admin-vc-limit-row__hint">'+be+"</div>":"")+"</div>"}let Y=document.createElement("details");Y.id=m,Y.className="admin-dsp2-fold lg:col-span-2",Y.innerHTML='<summary class="admin-ui-page-title">'+$(g("displayContentLimitsTitle"))+'</summary><div class="admin-vc-limits-grid"><div class="admin-vc-limit-card">'+J($(g("displayMsgLenLabel")),"","<span data-vc-msg-len>100</span>",$(g("displayMsgLenUnit")),$(g("displayMsgLenHint")))+J($(g("displayNickLenLabel")),"","<span data-vc-nick-len>12</span>",$(g("displayNickLenUnit")),$(g("displayNickLenHint")))+J($(g("displayDedupLabel")),"",$(g("displayDedupValue")),"",$(g("displayDedupHint")))+J($(g("displayProfanityLabel")),"",$(g("displayProfanityDefaultValue")),"",$(g("displayProfanityHint")))+'</div><div class="admin-vc-limit-status"><span class="admin-vc-limit-status__label">'+$(g("displayStatSinceStart"))+'</span><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+$(g("displayStatAvgRate"))+'</span><span class="admin-vc-limit-status__metric-val" data-vc-avg-rate>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+$(g("displayStatThrottled"))+'</span><span class="admin-vc-limit-status__metric-val is-amber" data-vc-throttled>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+$(g("displayStatLockedNow"))+'</span><span class="admin-vc-limit-status__metric-val is-crimson" data-vc-blocked>\u2014</span></div><span class="admin-vc-limit-status__spacer"></span><a href="#/history/audit" class="admin-vc-limit-status__detail">'+$(g("displayAuditLogLink"))+"</a></div></div>",j.appendChild(Y),Je()}let Xe=!1;function et(j){let J=document.getElementById("settings-grid");if(!J)return;let Y=j==="viewer"&&!Xe;if(Xe=j==="viewer",!(!Xe&&j!=="overlay")){if(Ye(),document.getElementById(f)||(J.insertAdjacentHTML("beforeend",a()),Le(document.getElementById(f))),j==="overlay"){let ie=document.getElementById(f);ie.dataset.loaded||(ie.dataset.loaded="1",$e());return}!Y&&document.getElementById(c)||(document.getElementById(c)||(J.insertAdjacentHTML("beforeend",s()),Te(document.getElementById(c)),Qe(),ze(),ce()),document.getElementById("sec-themes")?window.AdminThemes?.refresh():window.AdminThemes?.init(),Je(),Ve(),Promise.all([X(),te()]).then(G))}}function tt(){if(!window.DANMU_CONFIG?.session?.logged_in)return;document.addEventListener("admin-route-mount",({detail:J})=>et(J.route)),document.addEventListener("admin-undo-applied",({detail:J})=>{let Y=J&&J.area;Y==="style"?Promise.all([X(),te()]).then(G):Y==="viewer-images"?ce():Y==="display-layer"&&$e()}),document.addEventListener("admin-themes-changed",()=>{xe("stroke"),xe("shadow"),xe("Color"),xe("FontFamily"),ee()});let j=document.querySelector(".admin-dash-grid");document.getElementById("settings-grid")&&et(j?.dataset.activeRoute||"viewer")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",tt):tt()})()});var Ct=ge(()=>{(function(){"use strict";let c=window.AdminUtils.escapeHtml;function f(){return`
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
                `}window.AdminShell={html:f}})()});var Bt=ge(()=>{document.addEventListener("DOMContentLoaded",()=>{function c(){let b=document.querySelector('meta[name="csrf-token"]');return b&&b.content||""}let m=(window.DANMU_CONFIG||{}).session||{logged_in:!1};function _(b,u={}){let w={credentials:"same-origin",...u},v=new Headers(u.headers||{});return v.set("X-CSRF-Token",c()),w.headers=v,fetch(b,w)}window.csrfFetch=_;let M=5e3,$={at:0,data:null,promise:null};function A(){return $.data&&Date.now()-$.at<M}function C(){return A()?Promise.resolve($.data):($.promise||($.promise=fetch("/admin/bootstrap",{credentials:"same-origin"}).then(b=>b.ok?b.json():null).then(b=>(b&&($.data=b,$.at=Date.now()),$.promise=null,b)).catch(()=>($.promise=null,null))),$.promise)}function q(b){if(!A())return null;let u=$.data[b];return u&&typeof u=="object"&&"_error"in u?null:u}window.__danmuAdminBootstrap={prime:C,get:q},C();let L={};var T=window.AdminUtils.escapeHtml;window.AdminBootstrap={primeBootstrap:C,bootstrapSection:q};async function y(){try{let b=await fetch("/get_settings",{method:"GET",credentials:"same-origin"});if(!b.ok)throw new Error("get_settings "+b.status);L=await b.json()}catch(b){console.error("Get settings failed:",b),showToast(ServerI18n.t("getSettingsFailed"),!1)}}let g=document.getElementById("app-container"),P=(b,u=500)=>"requestIdleCallback"in window?window.requestIdleCallback(b,{timeout:u}):setTimeout(b,u);window.__adminCtx=window.__adminCtx||{},window.__adminCtx.appContainer=g,window.__adminCtx.getSettings=()=>L;function E(){g&&(g.innerHTML=`
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">${T(ServerI18n.t("adminLoginSignIn"))}</button>
        </form>
      </div></div>`)}function B(){window.AdminLogin&&typeof window.AdminLogin.render=="function"?window.AdminLogin.render():E()}function x(){g.innerHTML=window.AdminShell.html(),window.AdminEffects?.renderPage(document.getElementById("settings-grid"),L),N(),P(()=>window.AdminEffects?.init()),document.dispatchEvent(new CustomEvent("admin-panel-rendered")),window.AdminRouter.syncSectionLayout(),window.AdminRouter.init(),setTimeout(()=>{window.AdminDashboard?.refreshSidebarBadges?.()},3e3)}function N(){window.ServerI18n&&typeof window.ServerI18n.bindLanguageSelector=="function"&&window.ServerI18n.bindLanguageSelector();let b=document.querySelector("[data-open-help]");b&&b.addEventListener("click",()=>{window.AdminHelp&&window.AdminHelp.toggle()});let u=document.querySelector("[data-open-palette]");if(u){let v=()=>{window.AdminCommandPalette&&window.AdminCommandPalette.open()};u.addEventListener("click",v),u.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),v())})}let w=document.getElementById("logoutButton");w&&w.addEventListener("click",async()=>{try{let v=await _("/logout",{method:"POST"});v.redirected&&(window.location.href=v.url),showToast(ServerI18n.t("logoutSuccess"))}catch(v){console.error("Logout Failed:",v),showToast(ServerI18n.t("logoutFailed"),!1)}})}async function k(){if(m.logged_in){try{sessionStorage.removeItem("admin_login_attempts")}catch{}await y(),x()}else B();window.ServerI18n&&typeof ServerI18n.updateUI=="function"&&ServerI18n.updateUI()}k()},{once:!0})});var Ft=ge(()=>{(function(){"use strict";let _=i=>i.ok?i.json():Promise.reject(new Error("HTTP "+i.status)),M=i=>fetch(i,{credentials:"same-origin"}).then(_),$=[{id:"style",labelKey:"undoAreaStyle",match:(i,t)=>i==="POST"&&(t==="/admin/Set"||t==="/admin/update"||/^\/admin\/options\/[^/]+\/allowlist$/.test(t)),snapshot:()=>M("/get_settings"),changedKeys:(i,t)=>Object.keys(i).filter(l=>JSON.stringify(i[l])!==JSON.stringify(t[l])),restore:(i,t,l)=>{let d={};return(l||Object.keys(i)).forEach(r=>{r in i&&(d[r]=i[r])}),t("/admin/settings/restore","POST",d)},remount:!0},{id:"viewer-images",labelKey:"undoAreaViewerImages",match:(i,t)=>i==="PATCH"&&t==="/admin/viewer-images",snapshot:()=>M("/admin/viewer-images").then(i=>({enabled:i.enabled,hosts:i.hosts,extensions:i.extensions})),restore:(i,t)=>t("/admin/viewer-images","PATCH",i)},{id:"display-layer",labelKey:"undoAreaDisplayLayer",match:(i,t)=>i==="PATCH"&&t==="/admin/display-layer",snapshot:()=>M("/admin/display-layer"),restore:(i,t)=>t("/admin/display-layer","PATCH",i)},{id:"theme",labelKey:"undoAreaTheme",match:(i,t)=>i==="POST"&&t==="/admin/themes/active",snapshot:()=>M("/admin/themes").then(i=>({name:i.active})),restore:(i,t)=>t("/admin/themes/active","POST",i),after:()=>window.AdminThemes?.refresh?.()},{id:"plugin-settings",labelKey:"undoAreaPluginSettings",match:(i,t)=>i==="POST"&&/^\/admin\/plugins\/[^/]+\/settings$/.test(t),snapshot:i=>M(i).then(t=>({url:i,values:t.values})),scope:i=>i.url,changedKeys:(i,t)=>Object.keys(i.values||{}).filter(l=>JSON.stringify(i.values[l])!==JSON.stringify((t.values||{})[l])),restore:(i,t)=>t(i.url,"POST",{values:i.values})}],A=[],C=!1,q=Promise.resolve(),L=null,T=null,y=0;function g(i){try{return new URL(i,window.location.origin).pathname}catch{return""}}function P(i,t){let l=String(i||"GET").toUpperCase(),d=g(t);return $.find(r=>r.match(l,d))||null}function E(i,t,l,d){return!!i&&i.domain.id===t&&(i.scope||"")===(d||"")&&l-i.at<2e3}function B(i,t,l){let d=Date.now(),r=A[A.length-1],e=i.scope?i.scope(t):"";E(r,i.id,d,e)?(r.at=d,r.keys&&l?l.forEach(n=>{r.keys.includes(n)||r.keys.push(n)}):r.keys=null):(A.push({domain:i,snapshot:t,keys:l,scope:e,at:d}),A.length>20&&A.shift()),b(ServerI18n.t("undoChanged",{area:ServerI18n.t(i.labelKey)}))}function x(i,t,l){return L(i,{method:t,headers:{"Content-Type":"application/json"},body:JSON.stringify(l)}).then(d=>{if(!d.ok){let r=new Error("HTTP "+d.status);throw r.status=d.status,r}return d})}function N(i){if(document.dispatchEvent(new CustomEvent("admin-undo-applied",{detail:{area:i.id}})),i.remount){let t=document.querySelector(".admin-dash-grid"),l=t?.dataset.activeRoute;l&&document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:l,leaf:t.dataset.activeLeaf||null}}))}i.after?.()}async function k(){if(C)return!1;let i=A.pop();if(!i)return window.showToast?.(ServerI18n.t("undoNothing"),!0),!1;let t=ServerI18n.t(i.domain.labelKey);C=!0;let l=q.then(()=>i.domain.restore(i.snapshot,x,i.keys));q=l.catch(()=>{});try{return await l,N(i.domain),u(),window.showToast?.(ServerI18n.t("undoDone",{area:t}),!0),!0}catch(d){return d&&d.status>=400&&d.status<500||A.push(i),window.showToast?.(ServerI18n.t("undoFailed",{area:t}),!1),!1}finally{C=!1}}function b(i){if(!T){T=document.createElement("div"),T.className="admin-undo-bar",T.setAttribute("role","status"),T.setAttribute("aria-live","polite"),T.innerHTML='<span class="admin-undo-bar-text"></span><button type="button" class="admin-undo-bar-btn"></button>',T.querySelector("button").addEventListener("click",()=>k());let l=()=>clearTimeout(y),d=()=>{clearTimeout(y),y=setTimeout(u,6e3)};T.addEventListener("mouseenter",l),T.addEventListener("focusin",l),T.addEventListener("mouseleave",d),T.addEventListener("focusout",d),document.body.appendChild(T)}T.querySelector(".admin-undo-bar-text").textContent=i;let t=T.querySelector("button");t.textContent=ServerI18n.t("undoAction"),t.setAttribute("aria-keyshortcuts","Meta+Z Control+Z"),T.hidden=!1,clearTimeout(y),y=setTimeout(u,6e3)}function u(){clearTimeout(y),T&&(T.hidden=!0)}function w(i){if(!i)return!1;if(i.isContentEditable)return!0;let t=i.tagName;return t==="TEXTAREA"||t==="SELECT"?!0:t!=="INPUT"?!1:!["checkbox","radio","button","submit","range","color"].includes(i.type)}function v(){return[...document.querySelectorAll('.admin-hud-modal[role="dialog"], [role="dialog"][aria-modal="true"]')].some(i=>i.getClientRects().length>0)}function s(i){i.key!=="z"&&i.key!=="Z"||!(i.metaKey||i.ctrlKey)||i.shiftKey||i.altKey||w(i.target)||v()||(i.preventDefault(),k())}function a(){L||typeof window.csrfFetch!="function"||(L=window.csrfFetch,window.csrfFetch=function(i,t){let l=P(t&&t.method,i);if(!l)return L.apply(this,arguments);let d=this,r=arguments,e=q.then(async()=>{let n=null;try{n=await l.snapshot(i)}catch{}let o=await L.apply(d,r);if(o&&o.ok&&n){let p=null;if(l.changedKeys)try{p=l.changedKeys(n,await l.snapshot(i))}catch{p=null}(!p||p.length)&&B(l,n,p)}return o});return q=e.catch(()=>{}),e},document.addEventListener("keydown",s))}window.AdminUndo={undo:k,domainFor:P,shouldCoalesce:E,size:()=>A.length},document.readyState==="complete"?a():(document.addEventListener("DOMContentLoaded",a),window.addEventListener("load",a))})()});var Dt=ge(()=>{(function(){"use strict";var c=null,f=null;function m(T){return window.csrfFetch("/admin/poll/"+T,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:f})})}async function _(){var T=(document.getElementById("pollQuestion")?.value||"").trim(),y=document.querySelectorAll(".poll-option-input"),g=Array.from(y).map(function(B){return B.value.trim()}).filter(Boolean);if(!T){window.showToast(ServerI18n.t("pollEnterQuestion"),!1);return}if(g.length<2){window.showToast(ServerI18n.t("pollMinOptions"),!1);return}try{var P=await window.csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:T,options:g})}),E=await P.json();if(!P.ok){window.showToast(E.error||ServerI18n.t("pollCreateFailed"),!1);return}window.showToast(ServerI18n.t("pollCreated"),!0),q(E),A()}catch{window.showToast(ServerI18n.t("pollCreateFailed"),!1)}}async function M(){try{var T=await m("end"),y=await T.json();if(!T.ok){window.showToast(y.error||ServerI18n.t("pollEndFailed"),!1);return}window.showToast(ServerI18n.t("pollEnded"),!0),q(y),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollEndFailed"),!1)}}async function $(){try{var T=await m("reset"),y=await T.json();if(!T.ok){window.showToast(y.error||ServerI18n.t("pollResetFailed"),!1);return}window.showToast(ServerI18n.t("pollResetDone"),!0),q(y),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollResetFailed"),!1)}}function A(){c&&(clearInterval(c),c=null);var T=async function(){try{var y=await fetch("/admin/poll/status",{credentials:"same-origin"});if(y.ok){var g=await y.json(),P=document.getElementById("sec-polls");g.active&&P&&P.dispatchEvent(new CustomEvent("admin-poll-active",{detail:g})),P?.dataset.pollView==="builder"&&q(g),(g.state!=="active"||P?.dataset.pollView==="live")&&c&&(clearInterval(c),c=null)}}catch{}};T(),c=setInterval(T,2e3)}function C(){var T=window.AdminEmpty.renderCustom({icon:"\u22B7",title:ServerI18n.t("pollEmptyTitle"),desc:ServerI18n.t("pollEmptyDesc"),actionLabel:ServerI18n.t("pollEmptyAction"),action:function(){var y=document.querySelector('#sec-polls [data-poll-action="add"]');y&&y.click()},extra:`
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
      </div>`});return T.dataset.emptyKind="poll",T}function q(T){f=T?.poll_id??null;var y=document.getElementById("pollStatusDisplay");if(y){if(y.textContent="",!T||T.state==="idle"){y.appendChild(C());return}var g=T.total_votes||0,P=Math.max(1,...T.options.map(function(u){return u.count})),E=document.createElement("div");E.className="admin-poll-status-card";var B=document.createElement("div");B.className="admin-poll-status-header";var x=document.createElement("span");x.className="admin-poll-status-dot"+(T.state==="active"?" is-active":" is-ended"),B.appendChild(x);var N=document.createElement("span");N.className="admin-poll-status-question",N.textContent=T.question||"",B.appendChild(N);var k=document.createElement("span");k.className="admin-poll-status-state",k.textContent=T.state,B.appendChild(k),E.appendChild(B),T.options.forEach(function(u){var w=document.createElement("div");w.className="admin-poll-status-row";var v=document.createElement("div");v.className="admin-poll-status-label";var s=document.createElement("span"),a=document.createElement("b");a.textContent=u.key+".",s.appendChild(a),s.appendChild(document.createTextNode(" "+u.text));var i=document.createElement("span");i.textContent=u.count+" ("+u.percentage+"%)",v.appendChild(s),v.appendChild(i);var t=document.createElement("div");t.className="admin-poll-status-bar";var l=document.createElement("div");l.className="admin-poll-status-bar-fill",l.style.width=u.count/P*100+"%",t.appendChild(l),w.appendChild(v),w.appendChild(t),E.appendChild(w)});var b=document.createElement("div");b.className="admin-poll-status-footer",b.textContent=ServerI18n.t("pollTotalVotes").replace("{0}",g),E.appendChild(b),y.appendChild(E)}}function L(){var T=document.getElementById("sec-polls");if(T&&T.dataset.pollLegacyBound!=="1"){T.dataset.pollLegacyBound="1";var y=document.getElementById("pollCreateBtn");y&&y.addEventListener("click",_);var g=document.getElementById("pollEndBtn");g&&g.addEventListener("click",M);var P=document.getElementById("pollResetBtn");P&&P.addEventListener("click",$);var E=document.getElementById("pollAddOptionBtn");E&&E.addEventListener("click",function(){var N=document.getElementById("pollOptionsContainer");if(N){var k=N.querySelectorAll(".poll-option-input").length;if(k>=6){window.showToast(ServerI18n.t("maxPollOptions"),!1);return}var b=document.createElement("input");b.type="text",b.className="poll-option-input admin-ui-input",b.placeholder=String.fromCharCode(65+k)+". Option "+(k+1),b.maxLength=100,N.appendChild(b)}});var B=document.getElementById("pollRemoveOptionBtn");B&&B.addEventListener("click",function(){var N=document.getElementById("pollOptionsContainer");if(N){var k=N.querySelectorAll(".poll-option-input");if(k.length<=2){window.showToast(ServerI18n.t("minPollOptions"),!1);return}k[k.length-1].remove()}});var x=T;x&&(x.addEventListener("toggle",function(){x.open&&A()}),A()),window.addEventListener("beforeunload",function(){c&&(clearInterval(c),c=null)})}}document.addEventListener("admin-poll-ready",L),document.addEventListener("admin-panel-rendered",function(){L()}),document.addEventListener("DOMContentLoaded",function(){L()}),window.addEventListener("hashchange",function(){var T=window.location.hash||"";T.indexOf("/polls")!==-1&&L()})})()});var Mt=ge(()=>{(function(){"use strict";var c="sec-timeline-export",f="danmu.adminHistoryExports.v1",m=10,_={rawText:!0,polls:!0,masked:!1,metadata:!1},M=[{k:"live",labelKey:"historyV2RangeLive",hours:null},{k:"1h",labelKey:"historyV2Range1h",hours:1},{k:"24h",labelKey:"historyV2Range24h",hours:24},{k:"today",labelKey:"sessionsBucketToday",hours:null},{k:"yest",labelKey:"sessionsBucketYesterday",hours:null},{k:"7d",labelKey:"historyV2Range7d",hours:168},{k:"custom",labelKey:"historyV2RangeCustom",hours:null}],$=[{k:"JSON",descKey:"historyV2FormatJsonDesc"},{k:"CSV",descKey:"historyV2FormatCsvDesc"},{k:"SRT",descKey:"historyV2FormatSrtDesc",badgeKey:"historyV2FormatSrtBadge"}],A={range:"24h",filters:Object.assign({},_),format:"JSON"};function C(){return document.getElementById(c)}function q(){try{return JSON.parse(localStorage.getItem(f)||"[]")}catch{return[]}}function L(e){try{localStorage.setItem(f,JSON.stringify(e.slice(0,m)))}catch{}}function T(e){var n=q();n.unshift(e),L(n)}function y(e){return e?e<1024?e+" B":e<1024*1024?(e/1024).toFixed(1)+" KB":(e/1024/1024).toFixed(1)+" MB":"0 B"}function g(e){try{var n=new Date(e),o=new Date,p=n.toDateString()===o.toDateString();if(p)return ServerI18n.t("historyV2TodayAt",{time:String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")});var F=new Date(o);return F.setDate(o.getDate()-1),n.toDateString()===F.toDateString()?ServerI18n.t("historyV2YesterdayAt",{time:String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")}):n.getMonth()+1+"-"+String(n.getDate()).padStart(2,"0")+" "+String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")}catch{return e||""}}function P(){var e=new URLSearchParams({format:A.format.toLowerCase()});if(Object.entries(A.filters).forEach(function([F,I]){e.set(F,I?"1":"0")}),A.range==="live")return e.set("range","live"),e;var n=new Date,o;if(A.range==="custom"){if(o=new Date(document.getElementById("histv2-from").value),n=new Date(document.getElementById("histv2-until").value),!(o<n))throw new Error(ServerI18n.t("historyV2InvalidRange"))}else if(A.range==="today"||A.range==="yest")o=new Date(n.getFullYear(),n.getMonth(),n.getDate()),A.range==="yest"&&(n=new Date(o),o.setDate(o.getDate()-1));else{var p=M.find(function(F){return F.k===A.range});o=new Date(n.getTime()-p.hours*36e5)}return e.set("since",o.toISOString()),e.set("until",n.toISOString()),e}async function E(e){var n=await fetch("/admin/history/selection?"+e,{credentials:"same-origin",cache:"no-store"});if(!n.ok){var o=await n.json().catch(function(){return{}});throw new Error(o.error&&o.error.startsWith("historyV2")?ServerI18n.t(o.error):"HTTP "+n.status)}return n}function B(e,n){var o=URL.createObjectURL(e),p=document.createElement("a");p.href=o,p.download=n,p.click(),URL.revokeObjectURL(o)}async function x(){var e=document.getElementById("histv2-go"),n=A.format;e.disabled=!0;try{var o=await E(P()),p=await o.blob(),F=Number(o.headers.get("X-Record-Count")),I="danmu-history-"+new Date().toISOString().replace(/[:.]/g,"-")+"."+n.toLowerCase();B(p,I),T({name:I,fmt:n,size:p.size,when:new Date().toISOString(),count:F}),N(),window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExported",{n:F}),!0)}catch(D){window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExportFailed",{msg:D.message}),!1)}finally{e.disabled=!1}}function N(){var e=document.getElementById("histv2-recent-list");if(e){var n=q();if(n.length===0){e.innerHTML='<div class="histv2-recent-empty">'+ServerI18n.t("historyV2RecentEmpty")+"</div>";return}e.innerHTML=n.map(function(o){return'<div class="histv2-recent-row"><span class="histv2-recent-fmt">'+o.fmt+'</span><div class="histv2-recent-meta"><div class="histv2-recent-name">'+k(o.name)+'</div><div class="histv2-recent-sub">admin \xB7 '+k(g(o.when))+" \xB7 "+y(o.size)+"</div></div></div>"}).join("")}}function k(e){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(e):e==null?"":String(e).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})}function b(){return M.map(function(e){var n=A.range===e.k;return'<button type="button" class="histv2-chip'+(n?" is-active":"")+'" data-histv2-range="'+e.k+'">'+k(ServerI18n.t(e.labelKey))+"</button>"}).join("")}function u(){var e=[{k:"rawText",labelKey:"historyV2ToggleRawText"},{k:"polls",labelKey:"historyV2TogglePolls"},{k:"masked",labelKey:"historyV2ToggleMasked"},{k:"metadata",labelKey:"historyV2ToggleMetadata"}];return e.map(function(n){var o=!!A.filters[n.k];return'<button type="button" class="histv2-toggle'+(o?" is-on":"")+'" aria-pressed="'+o+'" data-histv2-toggle="'+n.k+'"><span class="histv2-toggle-mark">'+(o?"\u2713":"\u25CB")+"</span><span>"+k(ServerI18n.t(n.labelKey))+"</span></button>"}).join("")}function w(){return $.map(function(e){var n=A.format===e.k;return'<button type="button" class="histv2-fmt'+(n?" is-selected":"")+'" data-histv2-fmt="'+e.k+'">'+(n?'<span class="histv2-fmt-check">\u2713</span>':"")+(e.badgeKey?'<span class="histv2-fmt-badge">'+k(ServerI18n.t(e.badgeKey))+"</span>":"")+'<div class="histv2-fmt-ext">'+e.k+'</div><div class="histv2-fmt-desc">'+k(ServerI18n.t(e.descKey))+"</div></button>"}).join("")}function v(){var e=C();e&&(e.innerHTML='<div class="histv2-grid"><div class="histv2-pane histv2-picker"><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepTime")+'</div><div class="histv2-chips" id="histv2-chips">'+b()+'</div><div id="histv2-custom" hidden><label>'+k(ServerI18n.t("historyV2From"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-from"></label> <label>'+k(ServerI18n.t("historyV2Until"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-until"></label></div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFilter")+'</div><div class="histv2-toggles" id="histv2-toggles">'+u()+'</div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFormat")+'</div><div class="histv2-formats" id="histv2-formats">'+w()+'</div><div class="histv2-actions"><button type="button" id="histv2-go" class="histv2-go">'+ServerI18n.t("historyV2GoButton")+'</button><span id="histv2-estimate" class="histv2-estimate" role="status"></span></div></div><div class="histv2-pane histv2-recent"><div class="histv2-recent-hd"><span class="histv2-recent-label">'+ServerI18n.t("historyV2RecentLabel")+'</span><span class="histv2-recent-period">'+ServerI18n.t("historyV2RecentPeriod")+'</span></div><div id="histv2-recent-list" class="histv2-recent-list"></div><div class="histv2-privacy"><div class="histv2-privacy-hd">'+ServerI18n.t("historyV2PrivacyTitle")+"</div>"+ServerI18n.t("historyV2PrivacyBody")+"</div></div></div>",e.addEventListener("click",s),e.addEventListener("input",r),document.getElementById("histv2-custom").hidden=A.range!=="custom",N(),r())}function s(e){var n=e.target.closest("[data-histv2-range]");if(n){A.range=n.dataset.histv2Range,document.getElementById("histv2-custom").hidden=A.range!=="custom",a(),r();return}var o=e.target.closest("[data-histv2-toggle]");if(o){var p=o.dataset.histv2Toggle;A.filters[p]=!A.filters[p],i(),r();return}var F=e.target.closest("[data-histv2-fmt]");if(F){A.format=F.dataset.histv2Fmt,t(),r();return}var I=e.target.closest("#histv2-go");if(I&&!I.disabled){x();return}}function a(){var e=document.getElementById("histv2-chips");e&&(e.innerHTML=b())}function i(){var e=document.getElementById("histv2-toggles");e&&(e.innerHTML=u())}function t(){var e=document.getElementById("histv2-formats");e&&(e.innerHTML=w())}var l=0,d;function r(){var e=++l,n=document.getElementById("histv2-estimate");n&&(clearTimeout(d),n.textContent="",d=setTimeout(async function(){try{var o=P();o.set("preview","1");var p=await E(o),F=await p.json();if(e!==l)return;n.textContent=F.count?ServerI18n.t("historyV2Coverage",{count:F.count,first:new Date(F.first).toLocaleString(),last:new Date(F.last).toLocaleString()}):ServerI18n.t("historyV2NoMatchingRecords")}catch(I){e===l&&(n.textContent=I.message)}},250))}document.addEventListener("admin-route-mount",({detail:e})=>{if(e.route!=="system"||e.leaf!=="backup"||C())return;let n=document.getElementById("admin-backup-v2-page");if(!n)return;let o=document.createElement("div");o.id=c,o.className="admin-ui-card lg:col-span-2 history-v2-section",n.after(o),v()}),window.AdminHistoryV2={refresh:r,state:A}})()});var Nt=ge(()=>{(function(){"use strict";let c="admin-replay-bar";function f(){let _=document.getElementById(c);return _||(document.body?(_=document.createElement("div"),_.id=c,_.className="admin-replay-bar",_.hidden=!0,_.setAttribute("role","status"),_.setAttribute("aria-live","polite"),_.innerHTML='<span class="admin-replay-bar__dot" aria-hidden="true"></span><span class="admin-replay-bar__label">'+ServerI18n.t("replayBarLabel")+'</span><span id="replayProgress" class="admin-replay-bar__progress hidden"></span><span class="admin-replay-bar__spacer"></span><button type="button" id="replayPauseBtn" class="admin-ui-action admin-replay-control-action hidden">'+ServerI18n.t("pause")+'</button><button type="button" id="replayResumeBtn" class="admin-ui-action is-primary admin-replay-control-action hidden">'+ServerI18n.t("resume")+'</button><button type="button" id="replayStopBtn" class="admin-ui-action is-danger admin-replay-control-action hidden">'+ServerI18n.t("stop")+"</button>",document.body.insertBefore(_,document.body.firstChild),_):null)}function m(_){let M=f();M&&(M.hidden=!_)}window.AdminReplayBar={ensure:f,setActive:m},document.addEventListener("admin-panel-rendered",f)})()});var Pt=ge(()=>{(function(){"use strict";let c=null;function f(g){window.AdminReplayBar&&window.AdminReplayBar.ensure();let P=document.getElementById("replayPauseBtn"),E=document.getElementById("replayResumeBtn"),B=document.getElementById("replayStopBtn"),x=document.getElementById("replayProgress"),N=(u,w)=>{u&&u.classList.toggle("hidden",!w)},k=g==="playing",b=g==="paused";N(P,k),N(E,b),N(B,k||b),N(x,k||b),!k&&!b&&x&&(x.textContent=""),window.AdminReplayBar&&window.AdminReplayBar.setActive(k||b)}function m(){c&&clearInterval(c),c=setInterval(async()=>{try{let g=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!g.ok)return;let P=await g.json(),E=document.getElementById("replayProgress");E&&(E.textContent=ServerI18n.t("replayingProgress").replace("{sent}",P.sent).replace("{total}",P.total)),f(P.state),P.state==="stopped"&&(clearInterval(c),c=null)}catch{}},500)}async function _(){try{await window.csrfFetch("/admin/replay/pause",{method:"POST"}),f("paused")}catch{window.showToast(window.ServerI18n.t("replayPauseFailed"),!1)}}async function M(){try{await window.csrfFetch("/admin/replay/resume",{method:"POST"}),f("playing")}catch{window.showToast(window.ServerI18n.t("replayResumeFailed"),!1)}}async function $(){try{await window.csrfFetch("/admin/replay/stop",{method:"POST"}),f("stopped"),c&&(clearInterval(c),c=null)}catch{window.showToast(window.ServerI18n.t("replayStopFailed"),!1)}}let A=null,C=null,q=0,L=null;function T(){[["replayPauseBtn",_],["replayResumeBtn",M],["replayStopBtn",$]].forEach(function([P,E]){let B=document.getElementById(P);B&&!B.dataset.replayCtrlsBound&&(B.addEventListener("click",E),B.dataset.replayCtrlsBound="1")})}async function y(){try{let g=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!g.ok)return;let P=await g.json();(P.state==="playing"||P.state==="paused")&&(f(P.state),m())}catch{}}window.AdminReplayControls={notifyStarted:function(){f("playing"),m()}},document.addEventListener("admin-panel-rendered",function(){T(),y()}),document.addEventListener("DOMContentLoaded",function(){setTimeout(T,800)})})()});var Rt=ge(()=>{(function(){"use strict";let c="sec-ratelimit",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(y){return String(y).replace(/[&<>"']/g,function(g){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[g]})},m=(y,g)=>ServerI18n.t(y,g),_=(y,g)=>{typeof showToast=="function"&&showToast(y,g)},M={viewer:{targets:["fire","fire_fingerprint","fire_global"],unitKey:"rlMaxMessages"},other:{targets:["api","admin","login","fire_admin"],unitKey:"rlMaxRequests"}},$={fire:"rlTargetViewer",fire_fingerprint:"rlTargetDevice",fire_global:"rlTargetRoom",api:"ratelimitScopeApiDesc",admin:"ratelimitScopeAdminDesc",login:"ratelimitScopeLoginDesc",fire_admin:"rlTargetTokenLane"},A=[10,30,60,300,3600];function C(y){return y>=3600&&y%3600===0?m("rlHours",{n:y/3600}):y>60&&y%60===0?m("rlMinutes",{n:y/60}):m("rlSeconds",{n:y})}function q(y){let g=M[y];return`
            <div class="admin-ratelimit-form" data-rl-form="${y}">
              <div class="admin-ratelimit-row-body admin-ratelimit-row-body--form">
                <label class="admin-ratelimit-field">
                  <span>${m("rlTargetLabel")}</span>
                  <select data-rl-target>
                    ${g.targets.map(P=>`<option value="${P}">${f(m($[P]))}</option>`).join("")}
                  </select>
                </label>
                <label class="admin-ratelimit-field">
                  <span>${m(g.unitKey)}</span>
                  <input type="number" step="1" inputmode="numeric" data-rl-limit />
                </label>
                <label class="admin-ratelimit-field">
                  <span>${m("rlPer")}</span>
                  <select data-rl-window>
                    ${A.map(P=>`<option value="${P}">${f(C(P))}</option>`).join("")}
                  </select>
                </label>
                <div class="admin-ratelimit-field admin-ratelimit-save-field">
                  <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save">${m("ratelimitSaveBtn")}</button>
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
            </div>`}function L(){return`
      <div id="${c}" class="admin-ratelimit-page hud-page-stack lg:col-span-2">
        <div class="admin-ratelimit-rows">
          <div class="admin-ratelimit-row" data-rl-pace>
            ${q("viewer")}
            <div class="admin-ratelimit-row-body admin-ratelimit-row-body--pace admin-ratelimit-row-body--next">
              <label class="admin-ratelimit-field">
                <span>${m("ratelimitCooldownLabel")}</span>
                <input type="number" min="0" max="10" step="0.5" inputmode="decimal" data-rl-cooldown />
              </label>
              <div class="admin-ratelimit-field admin-ratelimit-save-field">
                <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save-cooldown">${m("ratelimitSaveBtn")}</button>
              </div>
            </div>
            <div class="admin-ratelimit-row-body admin-ratelimit-row-body--pace admin-ratelimit-row-body--next">
              <label class="admin-ratelimit-field">
                <span>${m("ratelimitOnscreenMaxLabel")}</span>
                <input type="number" min="0" max="200" step="1" inputmode="numeric" data-rl-onscreen-max />
              </label>
              <label class="admin-ratelimit-field">
                <span>${m("ratelimitOnscreenModeLabel")}</span>
                <select data-rl-onscreen-mode>
                  <option value="drop">${m("ratelimitOnscreenModeDrop")}</option>
                  <option value="queue">${m("ratelimitOnscreenModeQueue")}</option>
                </select>
              </label>
              <div class="admin-ratelimit-field admin-ratelimit-save-field">
                <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save-onscreen">${m("ratelimitSaveBtn")}</button>
              </div>
            </div>
          </div>
        </div>

        <div class="hud-stats-strip">
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value" data-rl-sum-hits>\u2014</span>
            <span class="hud-stat-tile-label" data-rl-sum-hits-delta>${m("ratelimitCalculatingLabel")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-amber" data-rl-sum-viol>\u2014</span>
            <span class="hud-stat-tile-label" data-rl-sum-viol-rate>${m("ratelimitBlockRateLabel")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-crimson" data-rl-sum-locked>\u2014</span>
            <span class="hud-stat-tile-label">${m("ratelimitLoginLabel")} \xB7 ${m("ratelimitLockedHint")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-cyan" data-rl-sum-black>\u2014</span>
            <span class="hud-stat-tile-label">${m("ratelimitBlacklistHint")}</span>
          </div>
        </div>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="other">
          <summary class="admin-ui-page-title">${m("rlFoldOther")}</summary>
          <div class="admin-ratelimit-row">
            ${q("other")}
          </div>
        </details>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="ip">
          <summary class="admin-ui-page-title">
            <span>${m("rlFoldIp")}</span>
            <span class="admin-ratelimit-fold-count" data-rl-ip-summary></span>
          </summary>
          <div class="admin-ratelimit-ip-policy">
            <div class="admin-ratelimit-ip-form">
              <input type="text" data-rl-ip-input placeholder="${m("ratelimitIpInputPlaceholder")}" maxlength="43" autocomplete="off" spellcheck="false" />
              <select data-rl-ip-select aria-label="${m("ratelimitIpSelectAriaLabel")}">
                <option value="allowlist">${m("ratelimitAllowlistOption")}</option>
                <option value="denylist">${m("ratelimitDenylistOption")}</option>
              </select>
              <button type="button" class="admin-ui-action is-primary" data-rl-ip-add>${m("ratelimitIpAddBtn")}</button>
            </div>
            <div class="admin-ratelimit-ip-error" data-rl-ip-error hidden></div>
            <div class="admin-ratelimit-ip-lists">
              <div class="admin-ratelimit-ip-col" data-rl-ip-col="allowlist">
                <div class="admin-ratelimit-ip-col-head">
                  <span class="lbl">${m("ratelimitAllowlistOption")}</span>
                  <span class="cnt" data-rl-ip-allow-count>0</span>
                </div>
                <div class="admin-ratelimit-ip-col-body" data-rl-ip-body="allowlist">
                  <div class="admin-ratelimit-vfeed-empty">${m("ratelimitNoEntriesYet",{list:m("ratelimitAllowlistName")})}</div>
                </div>
              </div>
              <div class="admin-ratelimit-ip-col" data-rl-ip-col="denylist">
                <div class="admin-ratelimit-ip-col-head">
                  <span class="lbl">${m("ratelimitDenylistOption")}</span>
                  <span class="cnt" data-rl-ip-deny-count>0</span>
                </div>
                <div class="admin-ratelimit-ip-col-body" data-rl-ip-body="denylist">
                  <div class="admin-ratelimit-vfeed-empty">${m("ratelimitNoEntriesYet",{list:m("ratelimitDenylistName")})}</div>
                </div>
              </div>
            </div>
          </div>
        </details>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="blocked">
          <summary class="admin-ui-page-title">
            <span>${m("rlFoldBlocked")}</span>
            <span class="admin-ratelimit-fold-count" data-rl-vcount></span>
          </summary>
          <div class="admin-ratelimit-suggestions" data-rl-suggestions></div>
          <div class="admin-ratelimit-violations">
            <div class="admin-ratelimit-vfeed-table">
              <div class="admin-ratelimit-vfeed-row is-head">
                <span>${m("uiColTime")}</span><span>${m("rlTargetLabel")}</span><span>IP</span>
              </div>
              <div class="admin-ratelimit-vfeed-body" data-rl-vbody>
                <div class="admin-ratelimit-vfeed-empty">${m("ratelimitNoViolationsYet")}</div>
              </div>
            </div>
          </div>
        </details>

        <div class="admin-ratelimit-footer">
          <button type="button" class="admin-ui-action admin-rl-footer-action" data-rl-action="reset">${m("ratelimitResetBtn")}</button>
        </div>
      </div>`}function T(y){let g={},P={},E=!1,B=0,x=Array.from(y.querySelectorAll("[data-rl-form]")),N=h=>({target:h.querySelector("[data-rl-target]"),limit:h.querySelector("[data-rl-limit]"),window:h.querySelector("[data-rl-window]"),current:h.querySelector("[data-rl-current]"),barWrap:h.querySelector("[data-rl-bar-wrap]"),bar:h.querySelector("[data-rl-bar]"),spark:h.querySelector("[data-rl-spark]")}),k=h=>m($[h]||h);function b(h){let S=N(h);S.window.disabled=S.limit.value.trim()!==""&&Number(S.limit.value)===0}function u(h){let S=N(h),K=g[S.target.value];if(K){if(S.limit.min=K.min,S.limit.max=K.max,S.limit.value=K.limit,S.window.querySelectorAll("option[data-rl-custom]").forEach(H=>H.remove()),!S.window.querySelector(`option[value="${K.window}"]`)){let H=document.createElement("option");H.value=String(K.window),H.textContent=C(K.window),H.dataset.rlCustom="1",S.window.appendChild(H)}S.window.value=String(K.window),b(h)}}function w(h){let S=N(h),K=P[S.target.value],H=K&&K.hits||0,W=K&&K.violations||0;S.current.textContent=K?m("ratelimitHitsViolations",{hits:H.toLocaleString(),viol:W.toLocaleString()}):"\u2014",S.barWrap.hidden=H+W===0,S.bar.style.width=H+W===0?"0":(W/(H+W)*100).toFixed(1)+"%",v(S.spark,K&&(K.bucket_history||K.history))}function v(h,S){if(!h)return;let K=96,H=24,W=Array.isArray(S)&&S.length?S.slice(-24):new Array(24).fill(0),Z=Math.max(1,...W),ee=K/Math.max(1,W.length-1),ae=W.map((ue,Ie)=>`${(Ie*ee).toFixed(1)},${(H-2-ue/Z*(H-4)).toFixed(1)}`).join(" "),le=h.querySelector("polyline");le&&le.setAttribute("points",ae)}async function s(){let h=B;try{let S=await fetch("/admin/ratelimit/config",{credentials:"same-origin"});if(!S.ok)return;let K=await S.json();if(h!==B){await s();return}g=K&&K.scopes||{},x.forEach(u)}catch{}}let a=!1;async function i(){if(a)return;a=!0;let h=null;try{let Z=await fetch("/admin/metrics",{credentials:"same-origin"});Z.ok&&(h=await Z.json())}catch{}finally{a=!1}let S=h&&h.rate_limits;if(P=S||{},x.forEach(w),!h)return;d(),l(h.recent_violations);let K=y.querySelector("[data-rl-sum-viol]"),H=y.querySelector("[data-rl-sum-viol-rate]"),W=y.querySelector("[data-rl-sum-locked]");if(S&&S.totals){let Z=S.totals.hits||0,ee=S.totals.violations||0;K&&(K.textContent=ee.toLocaleString()),H&&(H.textContent=Z+ee>0?m("ratelimitBlockRateValue",{rate:(ee/(Z+ee)*100).toFixed(1)}):"\u2014"),W&&(W.textContent=m("ratelimitLockedSources",{n:(S.totals.locked_sources||0).toLocaleString()}))}else K&&(K.textContent="\u2014"),H&&(H.textContent="\u2014"),W&&(W.textContent="\u2014")}async function t(){try{let h=window.AdminBootstrap;h&&typeof h.primeBootstrap=="function"&&await h.primeBootstrap();let S=h&&h.bootstrapSection?h.bootstrapSection("history_stats"):null,K=h&&h.bootstrapSection?h.bootstrapSection("blacklist"):null,[H,W]=await Promise.all([S?null:fetch("/admin/history?hours=24&limit=1",{credentials:"same-origin"}),K?null:fetch("/admin/blacklist/get",{credentials:"same-origin"})]),Z=S||(H&&H.ok?await H.json():null);if(Z){let ae=y.querySelector("[data-rl-sum-hits]"),le=y.querySelector("[data-rl-sum-hits-delta]");ae&&(ae.textContent=(Z.stats&&Z.stats.last_24h||0).toLocaleString()),le&&(le.textContent=m("ratelimitSumTotal",{n:(Z.stats&&Z.stats.total||0).toLocaleString()}))}let ee=K||(W&&W.ok?await W.json():null);if(ee){let ae=Array.isArray(ee)?ee:ee.entries||ee.keywords||[],le=y.querySelector("[data-rl-sum-black]");le&&(le.textContent=ae.length?m("ratelimitCountUnit",{n:ae.length}):"0")}}catch{}}function l(h){let S=y.querySelector("[data-rl-vbody]"),K=y.querySelector("[data-rl-vcount]");if(!S)return;let H=Array.isArray(h)?h:[];if(K&&(K.textContent=H.length?String(H.length):""),H.length===0){S.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${m("ratelimitNoViolationsYet")}</div>`;return}let W=ee=>String(ee).padStart(2,"0"),Z=ee=>{let ae=new Date(ee*1e3);return`${W(ae.getHours())}:${W(ae.getMinutes())}:${W(ae.getSeconds())}`};S.innerHTML=H.slice(0,30).map(ee=>`
        <div class="admin-ratelimit-vfeed-row">
          <span class="admin-ratelimit-vfeed-time">${Z(ee.ts)}</span>
          <span class="admin-ratelimit-vfeed-scope">${f(k(ee.scope||""))}</span>
          <span class="admin-ratelimit-vfeed-ip">${f(ee.ip||"")}</span>
        </div>
      `).join("")}function d(){let h=y.querySelector("[data-rl-suggestions]");if(h&&(h.innerHTML=Object.keys($).map(S=>{let K=P[S],H=K&&K.suggestion;if(!H)return"";let W=m("ratelimitSuggestDetail",{p95:Number(H.p95_per_second||0).toFixed(2),limit:K.limit||"\u2014",window:K.window||"\u2014",suggLimit:H.suggested_limit,suggWindow:H.suggested_window});return`
          <div class="admin-ratelimit-suggest" data-rl-suggest="${S}">
            <span class="admin-ratelimit-suggest-icon" aria-hidden="true">\u25B2</span>
            <span class="admin-ratelimit-suggest-body">
              <span class="admin-ratelimit-suggest-title">${f(k(S))}</span>
              <span class="admin-ratelimit-suggest-detail">${f(W)}</span>
            </span>
            <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="apply-suggest" data-rl-apply="${S}" data-rl-suggest-limit="${Number(H.suggested_limit)}" data-rl-suggest-window="${Number(H.suggested_window)}">${m("ratelimitApplySuggestBtn")}</button>
          </div>`}).join(""),h.children.length&&!E)){E=!0;let S=h.closest("details");S&&(S.open=!0)}}async function r(h,S,K,H){h.disabled=!0;try{let W=await window.csrfFetch("/admin/ratelimit/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scope:S,limit:K,window:H})});if(W.ok){let ee=await W.json();return B+=1,g[S]=Object.assign({},g[S],{limit:ee.limit,window:ee.window,saved:!0}),ee.persisted===!1?_(m("rlNotPersisted"),!1):_(m("ratelimitPaceSavedToast"),!0),!0}let Z=await W.clone().json().catch(()=>({}));_(m("ratelimitApplyFailedToast",{msg:Z&&Z.error||`HTTP ${W.status}`}),!1)}catch{_(m("ratelimitApplyFailedToast",{msg:m("ratelimitNetworkError")}),!1)}finally{h.disabled=!1}return!1}let e={cooldown:y.querySelector("[data-rl-cooldown]"),max:y.querySelector("[data-rl-onscreen-max]"),mode:y.querySelector("[data-rl-onscreen-mode]")};async function n(){try{let h=await fetch("/get_settings",{credentials:"same-origin"});if(h.ok){let S=(await h.json()).ViewerFireCooldownSec;e.cooldown&&Array.isArray(S)&&(e.cooldown.value=S[1])}}catch{}try{let h=await fetch("/admin/api/onscreen-limits",{credentials:"same-origin"});if(h.ok){let S=await h.json();e.max&&(e.max.value=S.max_onscreen_danmu),e.mode&&(e.mode.value=S.overflow_mode),o()}}catch{}}function o(){!e.max||!e.mode||(e.mode.disabled=Number(e.max.value)===0)}e.max&&e.max.addEventListener("input",o);async function p(h,S,K){h.disabled=!0;try{let H=await window.csrfFetch(S,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(K)});if(H.ok)_(m("ratelimitPaceSavedToast"),!0);else{let W=await H.clone().json().catch(()=>({}));_(m("ratelimitApplyFailedToast",{msg:W&&W.error||`HTTP ${H.status}`}),!1)}}catch{_(m("ratelimitApplyFailedToast",{msg:m("ratelimitNetworkError")}),!1)}finally{h.disabled=!1}}y.addEventListener("click",async h=>{let S=h.target.closest("[data-rl-action]");if(!S)return;let K=S.dataset.rlAction;if(K==="save"){let H=S.closest("[data-rl-form]"),W=N(H),Z=W.limit.value.trim(),ee=Number(Z),ae=parseInt(W.window.value,10);if(Z===""||!Number.isInteger(ee)||ee<0||!Number.isFinite(ae)){_(m("ratelimitInvalidInputToast"),!1);return}let le=g[W.target.value];if(le&&(ee<le.min||ee>le.max)){_(m("rlOutOfRange",{min:le.min,max:le.max}),!1);return}await r(S,W.target.value,ee,ae)&&(u(H),i());return}if(K==="apply-suggest"){let H=S.dataset.rlApply,W=parseInt(S.dataset.rlSuggestLimit,10),Z=parseInt(S.dataset.rlSuggestWindow,10);if(!H||!Number.isFinite(W)||!Number.isFinite(Z))return;let ee=g[H];if(ee&&(W<ee.min||W>ee.max)){_(m("rlOutOfRange",{min:ee.min,max:ee.max}),!1);return}await r(S,H,W,Z)&&(x.forEach(ae=>{N(ae).target.value===H&&u(ae)}),i());return}if(K==="save-cooldown"){let H=parseFloat(e.cooldown&&e.cooldown.value);if(!Number.isFinite(H)||H<0||H>10){_(m("ratelimitInvalidInputToast"),!1);return}await p(S,"/admin/update",{type:"ViewerFireCooldownSec",value:H,index:1});return}if(K==="save-onscreen"){let H=e.max?e.max.value.trim():"",W=Number(H);if(H===""||!Number.isInteger(W)||W<0||W>200){_(m("ratelimitInvalidInputToast"),!1);return}await p(S,"/admin/api/onscreen-limits",{max_onscreen_danmu:W,overflow_mode:e.mode&&e.mode.value==="queue"?"queue":"drop"});return}if(K==="reset"){S.disabled=!0;try{let H=await window.csrfFetch("/admin/ratelimit/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(H.ok){let W=await H.json();B+=1,g=W&&W.scopes||g,x.forEach(u),i(),W&&W.persisted===!1?_(m("rlNotPersisted"),!1):_(m("ratelimitResetDoneToast"),!0)}else _(m("ratelimitApplyFailedToast",{msg:`HTTP ${H.status}`}),!1)}catch{_(m("ratelimitApplyFailedToast",{msg:m("ratelimitNetworkError")}),!1)}finally{S.disabled=!1}}}),y.addEventListener("change",h=>{let S=h.target.closest&&h.target.closest("[data-rl-form]");!S||!h.target.matches("[data-rl-target]")||(u(S),w(S),i())}),y.addEventListener("input",h=>{let S=h.target.closest&&h.target.closest("[data-rl-form]");S&&h.target.matches("[data-rl-limit]")&&b(S)});let F=/^([0-9a-f:.]+)(\/\d{1,3})?$/i,I={allowlist:[],denylist:[]},D={input:y.querySelector("[data-rl-ip-input]"),select:y.querySelector("[data-rl-ip-select]"),addBtn:y.querySelector("[data-rl-ip-add]"),summary:y.querySelector("[data-rl-ip-summary]"),error:y.querySelector("[data-rl-ip-error]"),allowCount:y.querySelector("[data-rl-ip-allow-count]"),denyCount:y.querySelector("[data-rl-ip-deny-count]"),allowBody:y.querySelector('[data-rl-ip-body="allowlist"]'),denyBody:y.querySelector('[data-rl-ip-body="denylist"]')};function U(h){if(D.error){if(!h){D.error.hidden=!0,D.error.textContent="";return}D.error.hidden=!1,D.error.textContent=h}}function z(h){let S=h==="allowlist"?D.allowBody:D.denyBody,K=h==="allowlist"?D.allowCount:D.denyCount;if(!S||!K)return;let H=Array.isArray(I[h])?I[h]:[];if(K.textContent=String(H.length),H.length===0){let W=ServerI18n.t(h==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName");S.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${ServerI18n.t("ratelimitNoEntriesYet",{list:W})}</div>`;return}S.innerHTML=H.map(W=>{let Z=ServerI18n.t("ratelimitRemoveEntryTitle",{entry:f(W)});return`
        <div class="admin-ratelimit-ip-chip" data-rl-ip-entry="${f(W)}">
          <span class="admin-ratelimit-ip-chip-cidr">${f(W)}</span>
          <button type="button" class="admin-ratelimit-ip-chip-remove" data-rl-ip-remove="${f(W)}" data-rl-ip-remove-kind="${h}" title="${Z}" aria-label="${Z}">\xD7</button>
        </div>
      `}).join("")}function se(){if(z("allowlist"),z("denylist"),D.summary){let h=(I.allowlist||[]).length,S=(I.denylist||[]).length;D.summary.textContent=ServerI18n.t("ratelimitIpCounts",{allow:h,deny:S})}}async function G(){try{let h=await fetch("/admin/ratelimit/ip-rules",{credentials:"same-origin"});if(!h.ok){D.summary&&(D.summary.textContent=ServerI18n.t("ratelimitLoadFailedStatus",{status:h.status}));return}let S=await h.json();S&&typeof S=="object"&&(I={allowlist:Array.isArray(S.allowlist)?S.allowlist:[],denylist:Array.isArray(S.denylist)?S.denylist:[]},se())}catch{D.summary&&(D.summary.textContent=ServerI18n.t("ratelimitNetworkError"))}}async function R(h,{toastLabel:S}={}){try{let K=await window.csrfFetch("/admin/ratelimit/ip-rules",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(h)});if(K.ok){let Z=await K.json();return I={allowlist:Array.isArray(Z.allowlist)?Z.allowlist:[],denylist:Array.isArray(Z.denylist)?Z.denylist:[]},se(),U(""),S&&typeof showToast=="function"&&showToast(S,!0),!0}let H=await K.json().catch(()=>({})),W=H&&H.error||`HTTP ${K.status}`;return U(W),!1}catch{return U(ServerI18n.t("ratelimitNetworkError")),!1}}D.addBtn&&D.addBtn.addEventListener("click",async()=>{if(!D.input||!D.select)return;let h=(D.input.value||"").trim();if(!h){U(ServerI18n.t("ratelimitIpRequiredError"));return}if(!F.test(h)){U(ServerI18n.t("ratelimitIpFormatError"));return}let S=D.select.value==="denylist"?"denylist":"allowlist",K=Array.from(new Set([...I[S]||[],h]));await R({[S]:K},{toastLabel:ServerI18n.t("ratelimitToastAdded",{list:ServerI18n.t(S==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:h})})&&(D.input.value="")}),D.input&&(D.input.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),D.addBtn&&D.addBtn.click())}),D.input.addEventListener("input",()=>{D.error&&!D.error.hidden&&U("")})),y.addEventListener("click",async h=>{let S=h.target.closest("[data-rl-ip-remove]");if(!S)return;let K=S.dataset.rlIpRemove,H=S.dataset.rlIpRemoveKind==="denylist"?"denylist":"allowlist",W=(I[H]||[]).filter(Z=>Z!==K);await R({[H]:W},{toastLabel:ServerI18n.t("ratelimitToastRemoved",{list:ServerI18n.t(H==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:K})})}),G(),s(),n(),document.addEventListener("admin-undo-applied",({detail:h})=>{h&&h.area==="style"&&document.body.contains(y)&&n()}),i(),t()}document.addEventListener("admin-panel-rendered",()=>{let y=document.getElementById("settings-grid");y&&!document.getElementById(c)&&y.insertAdjacentHTML("beforeend",L())}),document.addEventListener("admin-route-applied",({detail:y})=>{if(y.route!=="moderation"||y.leaf!=="ratelimit")return;let g=document.getElementById(c);!g||g.dataset.bound||(g.dataset.bound="1",T(g))})})()});var qt=ge(()=>{(function(){"use strict";let c="sec-viewer-theme",f="danmu.viewerTheme.v1",m=[{id:"default",nameKey:"viewerThemePresetDefaultName",bg:"#050910",primary:"#7DD3FC",hero:"#FCD34D",mode:"dark",font:"Zen Kaku Gothic New"},{id:"daylight",nameKey:"viewerThemePresetDaylightName",bg:"#F8FAFC",primary:"#0284C7",hero:"#D97706",mode:"light",font:"Zen Kaku Gothic New"},{id:"cinema",nameKey:"viewerThemePresetCinemaName",bg:"#0A0A0F",primary:"#FBBF24",hero:"#FCD34D",mode:"dark",font:"Chakra Petch"},{id:"retro",nameKey:"viewerThemePresetRetroName",bg:"#1A1511",primary:"#FB923C",hero:"#FDE68A",mode:"dark",font:"Bebas Neue"}];function _(){return`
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
      </details>`}let M=/^#[0-9a-f]{6}$/i,$=/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i;function A(T){return String(T??"").replace(/[&<>"']/g,y=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[y])}function C(T){let y={};return!T||typeof T!="object"||(["bg","primary","hero"].forEach(g=>{typeof T[g]=="string"&&M.test(T[g])&&(y[g]=T[g])}),(T.mode==="dark"||T.mode==="light")&&(y.mode=T.mode),typeof T.font=="string"&&/^[\w .-]{1,64}$/.test(T.font)&&(y.font=T.font),(T.logo===null||typeof T.logo=="string"&&$.test(T.logo))&&(y.logo=T.logo)),y}function q(T){let y={...m[0],logo:null};try{let p=localStorage.getItem(f);p&&(y={...y,...C(JSON.parse(p))})}catch{}let g=window.DANMU_CONFIG?.hasEventLogo?"/admin/logo":null,P=!1,E="default";function B(){try{localStorage.setItem(f,JSON.stringify(y))}catch{}}function x(p){let F=/^#?([0-9a-f]{6})$/i.exec(p);if(!F)return[0,0,0];let I=parseInt(F[1],16);return[I>>16&255,I>>8&255,I&255]}function N([p,F,I]){let D=[p,F,I].map(U=>(U/=255,U<=.03928?U/12.92:Math.pow((U+.055)/1.055,2.4)));return .2126*D[0]+.7152*D[1]+.0722*D[2]}function k(p,F){let I=N(x(p)),D=N(x(F)),[U,z]=I>D?[I,D]:[D,I];return(U+.05)/(z+.05)}function b(p){return p>=7?{label:"AAA",cls:"is-good"}:p>=4.5?{label:"AA",cls:"is-ok"}:p>=3?{label:ServerI18n.t("vtGradeAaLarge"),cls:"is-meh"}:{label:ServerI18n.t("vtGradeFail"),cls:"is-fail"}}function u(){let p=T.querySelector("[data-vt-presets]");p.innerHTML="",m.forEach(F=>{let I=document.createElement("button");I.type="button",I.className="admin-vt-preset"+(E===F.id?" is-active":""),I.innerHTML=`
          <div class="swatch" style="background:${F.bg}">
            <span style="background:${F.primary}"></span>
            <span style="background:${F.hero}"></span>
          </div>
          <div class="name">${ServerI18n.t(F.nameKey)}</div>
          <div class="mode">${ServerI18n.t(F.mode==="dark"?"lbDark":"lbLight")}</div>
        `,I.addEventListener("click",()=>{y={...y,...F},E=F.id,B(),o()}),p.appendChild(I)})}function w(){T.querySelectorAll("[data-vt-mode-btn]").forEach(p=>{p.classList.toggle("is-active",y.mode===p.dataset.vtModeBtn)})}function v(){let p=T.querySelector("[data-vt-colors]"),F=y.mode==="dark"?"#F8FAFC":"#0F172A",I=[{key:"bg",label:ServerI18n.t("viewerThemeColorLabelBg"),en:"BG",vs:F,vsLbl:ServerI18n.t("viewerThemeColorLabelText")},{key:"primary",label:ServerI18n.t("viewerThemeColorLabelPrimary"),en:"PRIMARY",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")},{key:"hero",label:ServerI18n.t("viewerThemeColorLabelHero"),en:"HERO",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")}];p.innerHTML=I.map(D=>{let U=k(y[D.key],D.vs),z=b(U),se=A(y[D.key]);return`
          <div class="admin-vt-color-row">
            <div class="swatch" style="background:${se}"></div>
            <div class="meta">
              <div class="top">
                <span class="label">${D.label}</span>
                <span class="grade ${z.cls}">${z.label} ${U.toFixed(1)}</span>
              </div>
              <div class="bottom">
                <input type="color" value="${se}" data-vt-color="${D.key}" />
                <input type="text" value="${se}" data-vt-hex="${D.key}" spellcheck="false" />
                <span class="vs">${ServerI18n.t("vtVs",{name:D.vsLbl})}</span>
              </div>
            </div>
          </div>`}).join("")}function s(){let p=T.querySelector("[data-vt-logo-preview]"),F=T.querySelector(".hint-empty"),I=T.querySelector("[data-vt-logo-actions]");T.querySelector("[data-vt-logo-publish]").hidden=!y.logo,T.querySelector("[data-vt-logo-input]").disabled=P,I.querySelector("[data-vt-logo-remove]").textContent=ServerI18n.t(y.logo?"eventLogoDiscard":"viewerThemeLogoRemove"),I.querySelectorAll("button").forEach(D=>{D.disabled=P}),y.logo||g?(p.src=y.logo||g,p.hidden=!1,F.style.display="none",I.hidden=!1):(p.hidden=!0,F.style.display="",I.hidden=!0)}function a(){let p=T.querySelector("[data-vt-font]");p.value=y.font;let F=T.querySelector("[data-vt-font-specimen]");F.style.fontFamily=y.font}function i(){let p=y.mode==="dark"?"#F8FAFC":"#0F172A",F=D=>ServerI18n.t("vtContrastPair",{a:ServerI18n.t(D),b:ServerI18n.t("viewerThemeColorLabelBg")}),I=[{lbl:F("viewerThemeColorLabelText"),ratio:k(p,y.bg)},{lbl:F("viewerThemeColorLabelPrimary"),ratio:k(y.primary,y.bg)},{lbl:F("viewerThemeColorLabelHero"),ratio:k(y.hero,y.bg)}];T.querySelector("[data-vt-contrast]").innerHTML=I.map(D=>{let U=b(D.ratio);return`<span class="vt-contrast-chip ${U.cls}">${ServerI18n.t("vtContrastChip",{pair:D.lbl,grade:`${U.label} ${D.ratio.toFixed(1)}`})}</span>`}).join("")}function t(){let p=T.querySelector("[data-vt-stage]"),F=y.mode==="dark"?"#F8FAFC":"#0F172A";p.style.setProperty("--vt-bg",y.bg),p.style.setProperty("--vt-primary",y.primary),p.style.setProperty("--vt-hero",y.hero),p.style.setProperty("--vt-fg",F),p.style.fontFamily=y.font;let I=T.querySelector("[data-vt-preview-logo]");if(y.logo||g){let D=document.createElement("img");D.src=y.logo||g,D.style.maxHeight="40px",I.replaceChildren(D)}else I.textContent="Danmu Fire"}let l=window.__adminCtx?.getSettings?.(),d=l?.ViewerThemeMode?.[1]||"auto",r=l?.ViewerLangMode?.[1]||"auto";document.addEventListener("admin-undo-applied",async({detail:p})=>{if(!(!p||p.area!=="style"||!document.body.contains(T)))try{let F=await(await fetch("/get_settings",{credentials:"same-origin"})).json();d=F?.ViewerThemeMode?.[1]||"auto",r=F?.ViewerLangMode?.[1]||"auto",e()}catch{}});function e(){T.querySelectorAll("[data-vt-theme-btn]").forEach(p=>{p.classList.toggle("is-active",p.dataset.vtThemeBtn===d)}),T.querySelectorAll("[data-vt-lang-btn]").forEach(p=>{p.classList.toggle("is-active",p.dataset.vtLangBtn===r)})}async function n(p,F){if(window.csrfFetch)try{let I=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:p,value:F,index:1})});if(!I.ok)throw new Error(I.status);window.showToast&&window.showToast(`${p} = ${F}`,!0)}catch(I){console.warn("[admin-viewer-theme] force-mode update failed:",I),window.showToast&&window.showToast(ServerI18n.t("viewerThemeForceUpdateFailed",{field:p}),!1)}}function o(){u(),w(),v(),s(),a(),i(),t(),e()}T.addEventListener("input",p=>{if(p.target.matches("[data-vt-color]")){let F=p.target.dataset.vtColor;M.test(p.target.value)&&(y[F]=p.target.value,E="custom",B(),o())}else if(p.target.matches("[data-vt-hex]")){let F=p.target.dataset.vtHex;/^#[0-9a-f]{6}$/i.test(p.target.value)&&(y[F]=p.target.value,E="custom",B(),o())}else p.target.matches("[data-vt-font]")&&(y.font=p.target.value,B(),o())}),T.addEventListener("change",p=>{if(p.target.matches("[data-vt-logo-input]")){let F=p.target.files&&p.target.files[0];if(!F)return;if(F.size>500*1024){typeof showToast=="function"&&showToast("Logo \u2264 500 KB",!1);return}let I=new FileReader;I.onload=()=>{p.target.files?.[0]===F&&(y.logo=String(I.result||""),B(),o())},I.readAsDataURL(F)}}),T.addEventListener("click",async p=>{let F=p.target.closest("[data-vt-mode-btn]");if(F){y.mode=F.dataset.vtModeBtn,E="custom",B(),o();return}let I=p.target.closest("[data-vt-theme-btn]");if(I){d=I.dataset.vtThemeBtn,e(),n("ViewerThemeMode",d);return}let D=p.target.closest("[data-vt-lang-btn]");if(D){r=D.dataset.vtLangBtn,e(),n("ViewerLangMode",r);return}let U=p.target.closest("[data-vt-logo-remove], [data-vt-logo-publish]");if(U){if(P)return;let G=U.hasAttribute("data-vt-logo-publish");if(!G&&y.logo){y.logo=null,T.querySelector("[data-vt-logo-input]").value="",B(),o();return}P=!0,s();try{let R={method:G?"POST":"DELETE"};if(G){let[K,H]=y.logo.split(","),W=K.slice(5,K.indexOf(";")),Z=Uint8Array.from(atob(H),ee=>ee.charCodeAt(0));R.body=new FormData,R.body.append("logo",new Blob([Z],{type:W}),"logo")}let h=await window.csrfFetch("/admin/logo",R),S=await h.json();if(!h.ok)throw new Error(S.error||ServerI18n.t("updateFailed"));g=G?"/admin/logo?v="+Date.now():null,window.DANMU_CONFIG.hasEventLogo=G,y.logo=null,T.querySelector("[data-vt-logo-input]").value="",B(),window.showToast(ServerI18n.t(G?"eventLogoPublished":"viewerThemeLogoRemoved"))}catch(R){window.showToast(R.message||ServerI18n.t("updateFailed"),!1)}finally{P=!1,o()}return}let z=p.target.closest("[data-vt-device-btn]");if(z){T.querySelectorAll("[data-vt-device-btn]").forEach(G=>G.classList.toggle("is-active",G===z)),T.querySelector("[data-vt-frame]").dataset.device=z.dataset.vtDeviceBtn;return}let se=p.target.closest("[data-vt-action]");se&&se.dataset.vtAction==="reset"&&(y={...m[0],logo:null},E="default",B(),o())}),o()}document.addEventListener("click",function(T){let y=T.target.closest("[data-vt-jump]");if(!y)return;let g=y.dataset.vtJump;if(g){T.preventDefault();try{location.hash="#/"+g}catch{}}});function L(){let T=document.getElementById("settings-grid");if(!T||document.getElementById(c))return;T.insertAdjacentHTML("beforeend",_());let y=document.getElementById(c);y&&q(y)}document.addEventListener("admin-route-mount",({detail:T})=>{T.route==="viewer"&&L()})})()});var Ot=ge(()=>{(function(){"use strict";let c="sec-system-overview";function f(){return`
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
          ${[{id:"uptime",label:ServerI18n.t("sohMetricUptime")},{id:"conn",label:ServerI18n.t("sohMetricConnected")},{id:"ram",label:ServerI18n.t("sohMetricMemory")},{id:"ver",label:ServerI18n.t("sohMetricVersion")}].map(L=>`
            <div class="admin-soh-kpi" data-m="${L.id}">
              <div class="admin-soh-kpi__label">${L.label}</div>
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
      </div>`}function m(L){let T=Math.floor(L/86400),y=Math.floor(L%86400/3600),g=Math.floor(L%3600/60);return T>0?`${T}d ${String(y).padStart(2,"0")}h ${String(g).padStart(2,"0")}m`:y>0?`${y}h ${String(g).padStart(2,"0")}m`:`${g}m ${String(L%60).padStart(2,"0")}s`}function _(L,T,y){let g=document.querySelector(`[data-m="${L}"]`);if(!g)return;let P=g.querySelector("[data-m-v]");P&&(P.textContent=T);let E=g.querySelector("[data-m-sub]");E&&(E.textContent=y||"")}function M(L){let T=document.querySelector("[data-soh-banner-dot]"),y=document.querySelector("[data-soh-banner-title]"),g=document.querySelector("[data-soh-chip]"),E=!(L.queue_size!=null&&L.queue_capacity!=null&&L.queue_size>=L.queue_capacity);g&&g.classList.toggle("is-warn",!E),T&&T.classList.toggle("is-warn",!E),y&&(y.textContent=E?ServerI18n.t("sohAllHealthy"):ServerI18n.t("sohOneUnhealthy"))}function $(){(async()=>{try{let y=await window.csrfFetch("/admin/metrics");if(!y.ok)return;let g=await y.json(),P=u=>Array.isArray(u)&&u.length?u[u.length-1]:null,E=g.server_started_at?Math.max(0,Math.floor(Date.now()/1e3-g.server_started_at)):0;_("uptime",E>0?m(E):"\u2014","");let B=null;try{let u=await fetch("/admin/audience/stats",{credentials:"same-origin"});u.ok&&(B=(await u.json()).total_live)}catch{}let x=g.ws_clients??0;_("conn",String(x+(B||0)),B==null?ServerI18n.t("sohConnOverlaysOnly",{n:x}):ServerI18n.t("sohConnBreakdown",{overlays:x,viewers:B}));let N=P(g.mem_series||[]),k=g.mem_total_mb?(g.mem_total_mb/1024).toFixed(0):null;_("ram",N!=null?`${Number(N).toFixed(0)}%`:"\u2014",k?ServerI18n.t("sohMemorySub",{total:k}):"");let b=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"?";_("ver",`v${b}`,ServerI18n.t("sohVersionSub")),M(g)}catch{}})();let L=document.getElementById(c);if(!L)return;let T=()=>{let y=window.AdminThemeSwitcher&&window.AdminThemeSwitcher.getMode()||"auto";L.querySelectorAll("[data-soh-mode]").forEach(g=>{let P=g.dataset.sohMode===y;g.classList.toggle("is-active",P),g.setAttribute("aria-pressed",P?"true":"false")})};T(),document.addEventListener("admin:theme-mode",T),L.addEventListener("click",function(y){let g=y.target.closest("[data-soh-mode]");if(g){window.AdminThemeSwitcher&&window.AdminThemeSwitcher.setMode(g.dataset.sohMode),T();return}let P=y.target.closest("[data-soh-action]");if(!(!P||P.disabled)){if(P.dataset.sohAction==="copy-url"){let E=document.getElementById("sysoPublicUrl")?.textContent||"";window.AdminUtils.copyText(E);return}if(P.dataset.sohAction==="show-qr"){let E=L.querySelector("[data-soh-qr]");if(!E)return;if(!E.hidden){E.hidden=!0;return}fetch("/admin/qr/public",{credentials:"same-origin"}).then(B=>B.ok?B.json():Promise.reject(B)).then(B=>{A(L,B),E.innerHTML=B.svg,E.hidden=!1}).catch(()=>window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1))}}}),C(L)}function A(L,T){let y=L.querySelector("#sysoPublicUrl"),g=L.querySelector("[data-soh-urlwarn]");y&&T&&T.url&&(y.textContent=T.url),g&&(g.hidden=!(T&&T.source==="unavailable"),g.textContent=T&&T.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:T.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}function C(L){fetch("/admin/qr/public",{credentials:"same-origin"}).then(T=>T.ok?T.json():null).then(T=>{T&&A(L,T)}).catch(()=>{})}function q(){let L=document.getElementById("settings-grid");!L||document.getElementById(c)||(L.insertAdjacentHTML("beforeend",f()),window.ServerI18n.bindLanguageSelector(),$())}document.addEventListener("admin-route-applied",({detail:L})=>{L.route==="system"&&L.leaf==="overview"&&q()})})()});var Ht=ge(()=>{(function(){"use strict";let c="sec-polls",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function($){return String($).replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})};function m(){return`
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
  `}function _(){let $=document.getElementById("sec-polls");if(!$)return;let A=$.querySelector("[data-poll-queue]"),C=$.querySelector("[data-poll-editor]"),q=$.querySelector("[data-poll-view-builder]"),L=$.querySelector("[data-poll-view-live]"),T=$.querySelector("[data-poll-view-results]"),y="danmu.adminPollQueue.v2";function g(){return"q_"+Math.random().toString(36).slice(2,8)}function P(){return"o_"+Math.random().toString(36).slice(2,6)}function E(X){return{id:P(),label:""}}function B(){return{id:g(),text:"",timer:90,image_url:"",server_q_id:"",options:[E("A"),E("B")]}}let x=null,N="builder",k=null,b=0,u=!1,w="danmu.poll.autoAdvance";function v(X){u=X;try{X?sessionStorage.setItem(w,e.pollId):sessionStorage.removeItem(w)}catch{}}let s=!1,a=null,i=[];try{let X=localStorage.getItem(y);if(X){let te=JSON.parse(X);Array.isArray(te)?i=te:te&&Array.isArray(te.queue)&&(i=te.queue)}}catch{}(!Array.isArray(i)||i.length===0)&&(i=[B()]),i.forEach(X=>{typeof X.image_url!="string"&&(X.image_url=""),typeof X.server_q_id!="string"&&(X.server_q_id="")});let t=i[0].id,l="manual",d=null,r=null,e={pollId:"",active:!1,currentIndex:-1,statusTimer:null};function n(){try{localStorage.setItem(y,JSON.stringify({queue:i,activeId:t,mode:l}))}catch{}}function o(X){return i.find(te=>te.id===X)}function p(X,te){let re=o(X);re&&Object.assign(re,te)}function F(X,te,re){let oe=X.slice(),[me]=oe.splice(te,1);return oe.splice(re,0,me),oe}function I(){A.innerHTML="",i.forEach((X,te)=>{let re=document.createElement("div");re.className="admin-poll-qrow",X.id===t&&re.classList.add("is-active");let oe=e.active&&e.currentIndex===te;oe&&re.classList.add("is-running"),re.dataset.qid=X.id,re.draggable=!0;let me=!!X.image_url;re.innerHTML=`
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">\u22EE\u22EE</span>
            <span class="idx">${te+1}</span>
            <div class="info">
              <div class="text">${f(X.text||ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount",{n:X.options.length})} \xB7 ${X.timer===0?ServerI18n.t("pollBuilderNoTimeLimit"):X.timer+"s"} \xB7 ${me?ServerI18n.t("pollBuilderHasImage"):ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${oe?'<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">\u25CF '+ServerI18n.t("uiLive")+"</span>":X.id===t?`<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>`:""}
          `,A.appendChild(re)})}function D(){let X=o(t)||i[0];if(!X){C.innerHTML="";return}let te=i.indexOf(X);C.innerHTML=`
          <div class="admin-poll-edit-head">
            <span class="idx">${te+1}</span>
            <div class="head-info">
              <span class="title">${ServerI18n.t("pollBuilderEditQuestionTitle",{n:te+1})}</span>
            </div>
            <span class="progress">Q${te+1} / ${i.length}</span>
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
        `}function U(){x&&x.active?N="live":k?N="results":N="builder",$.dataset.pollView=N;let X=$.querySelector("#pollStatusDisplay");X&&(X.hidden=N!=="builder"),q.hidden=N!=="builder",L.hidden=N!=="live",T.hidden=N!=="results",I(),D(),ee(),N==="live"?S():N==="results"&&H(),N==="live"?z():se()}function z(){a||(a=setInterval(()=>{N!=="live"||!x||!x.active||K()},1e3))}function se(){a&&(clearInterval(a),a=null)}function G(X,te){if(!X||!X.time_limit_seconds)return null;if(!te)return X.time_limit_seconds;let re=Date.now()/1e3-te;return Math.max(0,Math.ceil(X.time_limit_seconds-Math.max(0,re)))}function R(X){if(X==null)return"\u221E";let te=String(Math.floor(X/60)).padStart(2,"0"),re=String(X%60).padStart(2,"0");return`${te}:${re}`}function h(X,te){return X==null?ServerI18n.t("pollBuilderNoTimeLimit"):te>0&&X===0?ServerI18n.t("pollBuilderTimeUp"):R(X)}function S(){if(!x||!x.questions||x.questions.length===0){L.innerHTML="";return}let X=x.current_index>=0?x.current_index:0,te=x.questions.length,re=x.questions[X],oe=G(re,x.question_started_at??x.started_at),me=re.time_limit_seconds||0,de=me>0&&oe!=null?Math.max(0,Math.min(1,oe/me)):1,he=me>0&&oe!=null&&oe<=Math.max(5,me*.15),Te=re.options.reduce((O,V)=>O+(V.count||0),0),Le=[...re.options].sort((O,V)=>(V.count||0)-(O.count||0)),Be=Le[0]?Le[0].count:0,Ne=x.questions[X+1],Ae=110,Me=Ae/2-6,Re=2*Math.PI*Me,Pe=Re*de;L.innerHTML=`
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
                  <button type="button" role="switch" aria-checked="${u}"
                    class="admin-polls-live-toggle ${u?"is-on":""}" data-live-toggle="autoAdvance">
                    <span class="lbl">${ServerI18n.t("pollBuilderAutoAdvanceDesc")}</span>
                    <span class="sw"><span class="knob"></span></span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        `}function K(){if(!x||!x.active)return;let X=x.current_index>=0?x.current_index:0,te=x.questions[X];if(!te)return;let re=G(te,x.question_started_at??x.started_at),oe=te.time_limit_seconds||0,me=L.querySelector("[data-live-mmss]"),de=L.querySelector("[data-live-ring]");if(me&&(me.textContent=h(re,oe),me.classList.toggle("is-low",oe>0&&re!=null&&re<=Math.max(5,oe*.15))),de&&oe>0&&re!=null){let he=+de.getAttribute("r"),Te=2*Math.PI*he,Le=Math.max(0,Math.min(1,re/oe));de.setAttribute("stroke-dasharray",`${Te*Le} ${Te}`);let Be=re<=Math.max(5,oe*.15);de.setAttribute("stroke",Be?"var(--hud-crimson)":"var(--color-primary)")}u&&oe>0&&re===0&&(X>=x.questions.length-1?ke():Ie())}function H(){let X=k;if(!X||!X.questions||X.questions.length===0){T.innerHTML="";return}let te=X.questions.length,re=Math.max(0,Math.min(b,te-1)),oe=X.questions[re],me=oe.options.reduce((Pe,O)=>Pe+(O.count||0),0),de=[...oe.options].sort((Pe,O)=>(O.count||0)-(Pe.count||0)),he=de[0]||{key:"-",text:"\u2014",count:0},Te=de.filter(Pe=>Pe.count>0&&Pe.count===he.count),Le=de[1],Be=me>0?he.count/me*100:0,Ne=Le?Math.max(0,he.count-Le.count):he.count,Ae=X.started_at||0,Me=X.ended_at||Date.now()/1e3,Re=Math.max(0,Math.round(Me-Ae));T.innerHTML=`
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
                  <span>Q${re+1}/${te} \xB7 ${ServerI18n.t("pollBuilderResultsMetaLine",{dur:R(Re),n:me})}</span>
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
                  <span>${ServerI18n.t("pollBuilderTimeLimitLabel")} ${oe.time_limit_seconds?R(oe.time_limit_seconds):ServerI18n.t("pollBuilderNone")}</span>
                </div>
              </div>

              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderTimelineTitle")}</span>
                </div>
                <div class="admin-polls-results-timeline">
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderStartedLabel")}</span><span class="v">${X.started_at?new Date(X.started_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderEndedLabel")}</span><span class="v">${X.ended_at?new Date(X.ended_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderDurationLabel")}</span><span class="v">${R(Re)}</span></div>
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
`)}function Z(X,te,re){let oe=new Blob([re],{type:te}),me=document.createElement("a");me.href=URL.createObjectURL(oe),me.download=X,document.body.appendChild(me),me.click(),setTimeout(()=>{URL.revokeObjectURL(me.href),me.remove()},0)}$.addEventListener("click",X=>{let te=X.target.closest("[data-live-action]");if(te){let de=te.dataset.liveAction;de==="advance"?Ie():de==="end"?ke():de==="pause"&&(v(!1),S());return}let re=X.target.closest("[data-live-toggle]");if(re){v(!u),re.classList.toggle("is-on",u),re.setAttribute("aria-checked",String(u));return}let oe=X.target.closest("[data-results-tab]");if(oe){b=+oe.dataset.resultsTab||0,H(),T.querySelector(`[data-results-tab="${b}"]`)?.focus({preventScroll:!0});return}let me=X.target.closest("[data-results-action]");if(me){let de=me.dataset.resultsAction,he=k;if(!he)return;if(de==="copy"){let Te=he.questions.map((Le,Be)=>{let Ne=Le.options.reduce((Me,Re)=>Me+(Re.count||0),0),Ae=Le.options.map(Me=>{let Re=Ne>0?(Me.count/Ne*100).toFixed(1):"0.0";return`  ${Me.key}. ${Me.text} \u2014 ${ServerI18n.t("pollBuilderVoteCount",{n:Me.count})} (${Re}%)`});return`Q${Be+1}: ${Le.text}
${Ae.join(`
`)}`}).join(`

`);window.AdminUtils.copyText(Te,ServerI18n.t("pollBuilderToastResultsCopied"))}else de==="csv"?Z(`poll_${(he.poll_id||"results").slice(-8)}.csv`,"text/csv;charset=utf-8",W(he)):de==="json"?Z(`poll_${(he.poll_id||"results").slice(-8)}.json`,"application/json",JSON.stringify(he,null,2)):de==="reset"&&(k=null,b=0,U());return}}),A.addEventListener("dragstart",X=>{let te=X.target.closest(".admin-poll-qrow");te&&(d=te.dataset.qid,te.classList.add("is-dragging"))}),A.addEventListener("dragend",X=>{let te=X.target.closest(".admin-poll-qrow");te&&te.classList.remove("is-dragging"),d=null,A.querySelectorAll(".is-drag-over").forEach(re=>re.classList.remove("is-drag-over"))}),A.addEventListener("dragover",X=>{X.preventDefault();let te=X.target.closest(".admin-poll-qrow");!te||!d||te.dataset.qid===d||(A.querySelectorAll(".is-drag-over").forEach(re=>re.classList.remove("is-drag-over")),te.classList.add("is-drag-over"))}),A.addEventListener("drop",X=>{X.preventDefault();let te=X.target.closest(".admin-poll-qrow");if(!te||!d)return;let re=i.findIndex(me=>me.id===d),oe=i.findIndex(me=>me.id===te.dataset.qid);re<0||oe<0||re===oe||(i=F(i,re,oe),n(),U())}),A.addEventListener("click",X=>{let te=X.target.closest(".admin-poll-qrow");te&&(t=te.dataset.qid,n(),U())}),C.addEventListener("input",X=>{let te=o(t);if(te){if(X.target.matches("[data-ed-text]")){te.text=X.target.value,n(),I();return}if(X.target.matches("[data-ed-opt-text]")){let re=X.target.dataset.edOptText,oe=te.options.find(me=>me.id===re);oe&&(oe.label=X.target.value,n(),I())}}}),C.addEventListener("change",X=>{let te=o(t);te&&X.target.matches("[data-ed-timer]")&&(te.timer=+X.target.value,n(),I())}),C.addEventListener("click",async X=>{let te=o(t);if(!te)return;let re=X.target.closest("[data-ed-opt-remove]");if(re){let me=re.dataset.edOptRemove;te.options.length>2&&(te.options=te.options.filter(de=>de.id!==me),n(),D(),I());return}if(X.target.closest("[data-ed-opt-add]")){te.options.length<6&&(te.options.push(E()),n(),D(),I());return}let oe=X.target.closest("[data-ed-action]");if(oe)if(oe.dataset.edAction==="remove-q"){if(i.length>1&&await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("pollBuilderRemoveQConfirmTitle"),subtitle:ServerI18n.t("cfmSubRemoveQuestion"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("pollBuilderRemoveQConfirmBody"),confirmLabel:ServerI18n.t("pollBuilderRemoveQConfirmTitle")})){let de=i.findIndex(he=>he.id===t);i=i.filter(he=>he.id!==t),t=i[Math.min(de,i.length-1)].id,n(),U()}}else if(oe.dataset.edAction==="upload-q-image"){let me=C.querySelector("[data-ed-q-image-input]");me&&me.click()}else oe.dataset.edAction==="remove-q-image"&&(te.image_url="",n(),D(),I())}),C.addEventListener("change",async X=>{if(!X.target.matches("[data-ed-q-image-input]"))return;let te=X.target.files&&X.target.files[0];if(!te)return;let re=o(t);if(!re)return;if(!e.pollId){showToast&&showToast(ServerI18n.t("pollBuilderToastNeedSession"),!1),X.target.value="";return}if(!re.server_q_id){showToast&&showToast(ServerI18n.t("pollBuilderToastNotSynced"),!1),X.target.value="";return}if(te.size>2*1024*1024){showToast&&showToast(ServerI18n.t("pollBuilderToastImageTooLarge"),!1),X.target.value="";return}let oe=new FormData;oe.append("file",te);try{let me=await csrfFetch(`/admin/poll/${encodeURIComponent(e.pollId)}/upload-image/${encodeURIComponent(re.server_q_id)}`,{method:"POST",body:oe}),de=await me.json().catch(()=>({}));if(!me.ok)throw new Error(de.error||"upload failed");re.image_url=de.image_url,n(),D(),I(),showToast&&showToast(ServerI18n.t("pollBuilderToastImageUploaded"),!0)}catch(me){showToast&&showToast(String(me.message||me),!1)}finally{X.target.value=""}}),C.addEventListener("dragstart",X=>{let te=X.target.closest(".admin-poll-opt");te&&(r=te.dataset.oid,te.classList.add("is-dragging"))}),C.addEventListener("dragend",X=>{C.querySelectorAll(".is-dragging, .is-drag-over").forEach(te=>te.classList.remove("is-dragging","is-drag-over")),r=null}),C.addEventListener("dragover",X=>{let te=X.target.closest(".admin-poll-opt");!te||!r||te.dataset.oid===r||(X.preventDefault(),C.querySelectorAll(".is-drag-over").forEach(re=>re.classList.remove("is-drag-over")),te.classList.add("is-drag-over"))}),C.addEventListener("drop",X=>{X.preventDefault();let te=X.target.closest(".admin-poll-opt"),re=o(t);if(!te||!r||!re)return;let oe=re.options.findIndex(de=>de.id===r),me=re.options.findIndex(de=>de.id===te.dataset.oid);oe<0||me<0||oe===me||(re.options=F(re.options,oe,me),n(),D())}),$.addEventListener("click",X=>{if(X.target.closest("[data-poll-action='add']")){let de=B();i.push(de),t=de.id,n(),U();return}let re=X.target.closest("[data-poll-template]");if(re){let de=B(),he=re.dataset.pollTemplate,Te=["A","B","C","D","E"],Le=Be=>Be.map((Ne,Ae)=>{let Me=E(Te[Ae]);return Me.label=Ne,Me});he==="yesno"?(de.text="",de.options=Le([ServerI18n.t("pollTemplateYes"),ServerI18n.t("pollTemplateNo")])):he==="stars"?(de.timer=60,de.options=Le(["1","2","3","4","5"])):he==="four"&&(de.options=Le(["","","",""])),i.push(de),t=de.id,n(),U();return}let oe=X.target.closest("[data-poll-mode]");oe&&(l=oe.dataset.pollMode,$.querySelectorAll("[data-poll-mode]").forEach(de=>de.classList.toggle("is-active",de===oe)),n());let me=X.target.closest("[data-poll-session-action]");if(me){let de=me.dataset.pollSessionAction;de==="start"?ue():de==="advance"?Ie():de==="end"&&ke()}});function ee(){let X=$.querySelector("[data-poll-session]");if(!X)return;let te=X.querySelector("[data-poll-session-status]"),re=X.querySelector("[data-poll-session-action='start']"),oe=X.querySelector("[data-poll-session-action='advance']"),me=X.querySelector("[data-poll-session-action='end']");if(!e.pollId||!e.active){te.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`,re.hidden=!1,oe.hidden=!0,me.hidden=!0;return}let de=x?.questions.length??i.length,he=e.currentIndex+1,Te=e.currentIndex>=de-1;te.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${he} / ${de}</span>`,re.hidden=!0,oe.hidden=Te,me.hidden=!1}function ae(X,te){e.pollId=X.poll_id,e.active=!0,e.currentIndex=X.current_index,x=X,k=null,v(te),U(),xe()}$.addEventListener("admin-poll-active",({detail:X})=>{if(s||e.active||k||!X.poll_id||!X.questions?.[X.current_index])return;let te=!1;try{te=sessionStorage.getItem(w)===X.poll_id}catch{}ae(X,te)});function le(X){return csrfFetch("/admin/poll/"+X,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:e.pollId})})}async function ue(){if(!s){s=!0;try{let X=i.map((he,Te)=>{let Le=(he.text||"").trim(),Be=he.options.map(Ne=>(Ne.label||"").trim()).filter(Boolean);if(!Le)throw new Error(ServerI18n.t("pollBuilderErrMissingText",{n:Te+1}));if(Be.length<2)throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions",{n:Te+1}));return{text:Le,options:Be,time_limit_seconds:he.timer&&he.timer>0?he.timer:null}});if(!X.length)throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));let te=(()=>{let he=i.map(Te=>Number(Te.timer)||0).filter(Te=>Te>0);return he.length?Math.round(he.reduce((Te,Le)=>Te+Le,0)/he.length):null})(),re=await csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questions:X,mode:l||"manual",default_duration_s:te})}),oe=await re.json().catch(()=>({}));if(!re.ok)throw new Error(oe.error||ServerI18n.t("pollBuilderErrCreateFailed"));e.pollId=oe.poll_id,(oe.questions||[]).forEach((he,Te)=>{i[Te]&&(i[Te].server_q_id=he.id)}),n();let me=await le("start"),de=await me.json().catch(()=>({}));if(!me.ok)throw new Error(de.error||ServerI18n.t("pollBuilderErrStartFailed"));ae(de,de.mode==="auto"),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionStarted"),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{s=!1}}}async function Ie(){if(!s){s=!0;try{let X=await le("advance"),te=await X.json().catch(()=>({}));if(!X.ok)throw new Error(te.error||ServerI18n.t("pollBuilderErrAdvanceFailed"));e.currentIndex=te.current_index,e.active=!!te.active,x=te,U(),showToast&&showToast(ServerI18n.t("pollBuilderToastAdvanced",{n:e.currentIndex+1}),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{s=!1}}}async function ke(){if(!s){s=!0;try{let X=await le("end"),te=await X.json();if(!X.ok)throw new Error(te.error||ServerI18n.t("pollBuilderErrEndFailed"));te.questions&&(k=te,b=Math.max(0,te.current_index??0)),v(!1),e.active=!1,e.pollId="",e.currentIndex=-1,x=null,e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),U(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionEnded"),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{s=!1}}}function xe(){e.statusTimer&&clearInterval(e.statusTimer),e.statusTimer=setInterval(async()=>{if(e.pollId)try{let X=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!X.ok)return;let te=await X.json();if(!e.active||s)return;if(te.state==="idle"){clearInterval(e.statusTimer),e.statusTimer=null,v(!1),e.active=!1,e.pollId="",e.currentIndex=-1,x=null,U();return}if(te.poll_id!==e.pollId||te.current_index<e.currentIndex)return;e.active=!!te.active,e.currentIndex=te.current_index??-1;let re=x,oe=!!re?.active;if(x=te,te.active||(v(!1),clearInterval(e.statusTimer),e.statusTimer=null,oe&&te.questions&&!k&&(k=te,b=te.current_index>=0?te.current_index:0),x=null),N==="live"&&te.active){if(re?.current_index===te.current_index&&re?.total_votes===te.total_votes)return;let me=L.contains(document.activeElement)?document.activeElement:null;S(),me?.dataset.liveToggle&&L.querySelector("[data-live-toggle]")?.focus({preventScroll:!0}),me?.dataset.liveAction&&L.querySelector(`[data-live-action="${me.dataset.liveAction}"]`)?.focus({preventScroll:!0})}else U()}catch{}},2e3)}window.addEventListener("beforeunload",()=>{e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),se()}),U(),document.dispatchEvent(new Event("admin-poll-ready"))}function M(){let $=document.getElementById("settings-grid");!$||document.getElementById(c)||($.insertAdjacentHTML("beforeend",m()),document.getElementById(c)&&_())}document.addEventListener("admin-panel-rendered",M),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&M()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),M()})})()});var jt=ge(()=>{(function(){"use strict";let _="sec-live-feed",M={slido:"Slido",discord:"Discord",obs:"OBS",bookmarklet:"Bookmarklet"},$=[],A=[],C=!1,q="",L="all",T=0,y=0,g=null,P=null,E=null;function B(O){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(O):String(O??"").replace(/[&<>"']/g,function(V){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[V]})}function x(O,V){return O?O.length>V?O.slice(0,V)+"\u2026":O:""}function N(O){let V=new Date(O),Q=ne=>String(ne).padStart(2,"0");return`${Q(V.getHours())}:${Q(V.getMinutes())}:${Q(V.getSeconds())}`}function k(O){if(!q)return!0;let V=q.toLowerCase(),Q=O.data;return Q.text&&Q.text.toLowerCase().includes(V)||Q.nickname&&Q.nickname.toLowerCase().includes(V)||Q.fingerprint&&Q.fingerprint.toLowerCase().includes(V)||Q.layout&&Q.layout.toLowerCase().includes(V)}function b(O){return L==="muted"?!!O.muted:!0}function u(){L="all",document.querySelectorAll(".admin-live-feed-tab").forEach(O=>O.classList.toggle("is-active",O.dataset.tab==="all"))}function w(){q="",E&&(E.value=""),u()}function v(O,V){if(window.AdminEmpty&&typeof window.AdminEmpty.renderCustom=="function"){let ne;return O==="paused"?ne=window.AdminEmpty.renderCustom({icon:"\u23F8",title:ServerI18n.t("lfPausedTitle"),desc:V||ServerI18n.t("lfPausedDesc"),accent:"var(--color-ink-warning)"}):O==="no-result"?ne=window.AdminEmpty.renderCustom({icon:"\u25CB",title:ServerI18n.t("lfNoMatchTitle"),desc:V||ServerI18n.t("lfNoMatchDesc")}):ne=window.AdminEmpty.render("messages"),ne.classList.add("admin-proto-placeholder-box","admin-live-feed-empty-placeholder"),ne.setAttribute("data-empty-kind","live-feed"),ne}let Q=document.createElement("div");return Q.className="admin-proto-placeholder-box admin-live-feed-empty-placeholder",Q.setAttribute("data-empty-kind","live-feed"),Q.innerHTML=`<div class="admin-proto-placeholder-title">${B(O)}</div><div class="admin-proto-placeholder-body">${B(V||"")}</div>`,Q}function s(O){let V=O.data,Q=document.createElement("div");Q.className="admin-live-feed-row"+(O.muted?" is-muted":""),Q.dataset.id=O.id,Q.tabIndex=-1;let ne=document.createElement("span");ne.className="admin-live-feed-time",ne.textContent=N(O.ts),Q.appendChild(ne);let ce=[M[V.integration]];V.layout&&V.layout.toLowerCase()!=="scroll"&&ce.push(V.layout);let Se=ce.filter(Boolean).join(" \xB7 ");if(Se){let $e=document.createElement("span");$e.className="admin-ui-chip admin-live-feed-tag",$e.textContent=Se,Q.appendChild($e)}let Ce=document.createElement("span");Ce.className="admin-live-feed-text",Ce.textContent=x(V.text||"",80),Ce.title=V.text||"",Q.appendChild(Ce);let Ue=document.createElement("span");Ue.className="admin-live-feed-identity",window.AdminIdentity&&Ue.appendChild(AdminIdentity.render({nickname:V.nickname||"",fp:"",onNicknameClick:function($e){!$e||!E||(E.value=$e,E.dispatchEvent(new Event("input",{bubbles:!0})),E.focus())}})),Q.appendChild(Ue);let De=document.createElement("span");if(De.className="admin-live-feed-actions is-hover-reveal",V.message_id){let $e=document.createElement("button");$e.type="button",$e.className="admin-ui-chip admin-live-feed-action",$e.textContent=ServerI18n.t("lfRecallBtn"),$e.title=ServerI18n.t("lfRecallTitle"),$e.addEventListener("click",je=>{je.stopPropagation(),i(O)}),De.appendChild($e)}let qe=document.createElement("button");if(qe.type="button",qe.className="admin-ui-chip is-danger admin-live-feed-action",qe.textContent=ServerI18n.t("blockKeywordBtn"),qe.title=ServerI18n.t("blockKeywordTitle"),qe.addEventListener("click",$e=>{$e.stopPropagation(),t("keyword",V.text,O.id)}),De.appendChild(qe),V.fingerprint){let $e=document.createElement("button");$e.type="button",$e.className="admin-ui-chip is-warn admin-live-feed-action",$e.textContent=ServerI18n.t("blockFpBtn"),$e.title=ServerI18n.t("blockFpTitle").replace("{fp}",V.fingerprint),$e.addEventListener("click",je=>{je.stopPropagation(),t("fingerprint",V.fingerprint,O.id)}),De.appendChild($e)}return Q.appendChild(De),Q.classList.add("is-clickable"),Q.addEventListener("click",$e=>{$e.target.closest(".admin-live-feed-actions")||a(O)}),Q.addEventListener("keydown",$e=>{$e.key!=="Enter"||$e.target.closest("button")||($e.preventDefault(),a(O))}),Q}function a(O){window.AdminMessageDrawer&&typeof window.AdminMessageDrawer.open=="function"&&window.AdminMessageDrawer.open(O)}async function i(O){let V=O&&O.data&&O.data.message_id;if(!V)return;let Q=await window.AdminModeration.recall(V);if(!Q.ok){console.error("[LiveFeed] Recall failed:",Q.error),showToast(ServerI18n.t("lfRecallFailed"),!1);return}O.recalled=!0;let ne=l(O.id);ne&&ne.classList.add("is-recalled"),showToast(ServerI18n.t("lfRecallDone"))}async function t(O,V,Q){if(!(!V||!await(O==="keyword"?window.AdminModeration.blockKeyword:window.AdminModeration.blockFingerprint).call(window.AdminModeration,V))){if(Q){let Se=$.find(Ce=>Ce.id===Q);Se&&(Se.muted=!0)}else $.forEach(Se=>{O==="keyword"&&Se.data.text===V&&(Se.muted=!0),O==="fingerprint"&&Se.data.fingerprint===V&&(Se.muted=!0)});e()}}function l(O){if(!g||!O)return null;let V=g.children;for(let Q=0;Q<V.length;Q++)if(V[Q].dataset&&V[Q].dataset.id===O)return V[Q];return null}function d(){let O=document.activeElement,V=O&&O.closest?O.closest(".admin-live-feed-row"):null;return V?V.dataset.id:null}function r(O){if(!O)return;let V=l(O);V&&document.activeElement!==V&&V.focus({preventScroll:!0})}function e(){if(!g)return;let O=d(),V=document.createDocumentFragment(),Q=$.filter(ne=>k(ne)&&b(ne));for(let ne=Q.length-1;ne>=0;ne--)V.appendChild(s(Q[ne]));if(g.textContent="",V.childNodes.length===0){let ne=C?v("paused"):$.length===0?v("empty"):v("no-result");g.appendChild(ne)}else g.appendChild(V);p(),r(O)}function n(O){if(!g||!k(O)||!b(O))return null;let V=g.querySelector("[data-empty-kind='live-feed']");V&&V.remove();let Q=g.scrollTop<=8,ne=s(O);if(Q)g.insertBefore(ne,g.firstChild);else{let ce=g.scrollHeight;g.insertBefore(ne,g.firstChild),g.scrollTop+=g.scrollHeight-ce,y+=1}return ne}function o(){let O=$.length-200;if(O<=0)return;$.splice(0,O).forEach(Q=>{let ne=l(Q.id);ne&&ne.remove()})}function p(){U(),z(),I()}function F(O,V){let Q={ts:typeof V=="number"&&V>0?V*1e3:Date.now(),data:O,id:O&&O.message_id?"m"+O.message_id:"e"+ ++T};if(O&&O.status==="blocked"&&(Q.muted=!0),C){A.push(Q),z(),I();return}$.push(Q),n(Q),o(),p()}function I(){let O=document.querySelector("[data-lf-jump]"),V=document.querySelector("[data-lf-jump-n]");if(!O||!V)return;let Q=A.length,ne=Q>0?Q:y;ne>0?(O.hidden=!1,V.textContent=String(ne)):O.hidden=!0}function D(){C&&se(),y=0,g&&(g.scrollTop=0),I()}function U(){let O=document.querySelector("[data-lf-state]");O&&(O.className=C?"ui-status is-warning":"ui-status is-success",O.textContent=C?ServerI18n.t("lfAutoScrollPaused"):ServerI18n.t("lfAutoScrollOn"))}function z(){let O=document.getElementById(_)||document,V=(Q,ne)=>{let ce=O.querySelector(Q);ce&&(ce.textContent=String(ne))};V("[data-cnt-all]",$.length),V("[data-cnt-mut]",$.filter(Q=>Q.muted).length)}function se(){if(C=!C,g&&g.setAttribute("aria-live",C?"off":"polite"),P&&(P.textContent=C?ServerI18n.t("resumeBtn"):ServerI18n.t("pauseBtn"),P.classList.toggle("is-primary",C),P.classList.toggle("is-ghost",!C)),C)z(),I();else{for(let O of A)$.push(O);A=[],$.length>200&&$.splice(0,$.length-200),y=0,e()}}function G(){let O=document.getElementById("settings-grid");if(!O)return!1;let V=`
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
              placeholder="${B(ServerI18n.t("liveFeedSearchPlaceholder"))}"
              class="admin-lf-v4__search" />
            <button id="liveFeedPauseBtn" type="button" class="admin-lf-v4__pausebtn">${B(ServerI18n.t("pauseBtn"))}</button>
            <button id="liveFeedClearBtn" type="button" class="admin-lf-v4__pausebtn">${B(ServerI18n.t("clearBtn"))}</button>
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
      </div>`;return O.insertAdjacentHTML("beforeend",V),!0}let R=!1,h=null,S=0,K=1500,H=15e3,W=null,Z=!1,ee=3e4,ae=null,le=!1,ue=0;function Ie(){return!!(ae&&window.EventSource&&ae.readyState===window.EventSource.OPEN)}function ke(){Ie()&&Date.now()-ue<ee||xe()}async function xe(){if(Z){le=!0;return}Z=!0,ue=Date.now();try{let O=await fetch("/admin/live-feed/recent?since="+encodeURIComponent(S),{credentials:"same-origin"});if(!O.ok)return;let V=await O.json();if(Array.isArray(V.entries)){for(let Q of V.entries)if(!(!Q||!Q.data)){if(typeof Q.seq=="number"){if(Q.seq<=S)continue;S=Q.seq}F(Q.data,Q.ts)}}typeof V.next_since=="number"&&V.next_since>S&&(S=V.next_since)}catch{}finally{Z=!1,le&&(le=!1,xe())}}function X(){let O=W&&!document.hidden&&window.EventSource;O&&!ae?(ae=new EventSource("/admin/live-feed/events"),ae.onmessage=V=>{let Q=Number(V.data);(!Number.isFinite(Q)||Q>S)&&xe()}):!O&&ae&&(ae.close(),ae=null)}function te(){let O=document.getElementById("admin-mobile-nav-root");return O&&getComputedStyle(O).display!=="none"}let re=null,oe=!1;function me(){return!!document.querySelector('.admin-dash-grid[data-active-leaf="queue"]')}function de(O){let V=document.querySelector("[data-mn-badge='pending']");V&&(V.textContent!==String(O)&&(V.textContent=String(O)),V.toggleAttribute("hidden",O===0));let Q=document.getElementById(_);if(!Q)return;let ne=Q.querySelector("[data-cnt-q]");ne&&ne.textContent!==String(O)&&(ne.textContent=String(O));let ce=Q.querySelector("[data-lf-pending-link]");ce&&ce.classList.toggle("has-pending",O>0)}async function he(){if(!(oe||me()||document.hidden||!(W||te()))){oe=!0;try{let O=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!O.ok)return;let V=await O.json(),Q=Array.isArray(V.pending)?V.pending.length:0;me()||de(Q)}catch{}finally{oe=!1}}}function Te(){if(R)return;R=!0;function O(){clearInterval(h),clearInterval(re),X()}function V(){clearInterval(re),!(document.hidden||!(W||te()))&&(he(),re=setInterval(he,W?5e3:8e3))}function Q(ce=!1){O(),!document.hidden&&((W||ce)&&xe(),X(),h=setInterval(ke,W?K:H),V())}function ne(ce){if(W===ce)return;let Se=W===null;W=ce,Q(Se)}document.addEventListener("admin-route-applied",({detail:ce})=>{ne(ce.route==="live")}),queueMicrotask(()=>{W===null&&ne(!0)}),document.addEventListener("visibilitychange",()=>Q()),window.matchMedia?.("(max-width: 768px)")?.addEventListener?.("change",V),window.addEventListener("beforeunload",O)}function Le(){window.DANMU_CONFIG?.session?.logged_in&&!document.getElementById(_)&&G()&&(Be(),e())}function Be(){g=document.getElementById("liveFeedList"),P=document.getElementById("liveFeedPauseBtn"),E=document.getElementById("liveFeedSearch");let O=document.getElementById("liveFeedClearBtn"),V=document.querySelectorAll(".admin-live-feed-tab");P&&P.addEventListener("click",se),O&&O.addEventListener("click",()=>{$=[],A=[],y=0,e()});let Q=document.querySelector("[data-lf-jump-btn]");if(Q&&Q.addEventListener("click",D),g&&g.addEventListener("scroll",()=>{g.scrollTop<=8&&y>0&&(y=0,I())},{passive:!0}),V.forEach(ne=>{ne.addEventListener("click",()=>{V.forEach(ce=>ce.classList.remove("is-active")),ne.classList.add("is-active"),L=ne.dataset.tab||"all",e()})}),E){let ne=null;E.addEventListener("input",()=>{clearTimeout(ne),ne=setTimeout(()=>{q=E.value.trim(),e()},200)})}Te()}function Ne(O){if(!("ontouchstart"in window))return;let V=0,Q=0,ne=0,ce=null,Se=null,Ce=!1;function Ue(De){if(De.querySelector(".admin-live-feed-row__swipe-actions"))return;let qe=De.dataset.id,$e=$.find(Ve=>Ve.id===qe),je=!!($e&&$e.data&&$e.data.message_id),Ke=document.createElement("div");Ke.className="admin-live-feed-row__swipe-actions",Ke.innerHTML=`
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--mask" data-swipe-act="recall" ${je?"":"disabled"}>
          <span class="admin-live-feed-row__swipe-btn-icon">\u25CC</span>${ServerI18n.t("lfRecallBtn")}
        </button>
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--ban" data-swipe-act="ban">
          <span class="admin-live-feed-row__swipe-btn-icon">\u2298</span>${ServerI18n.t("lfSwipeBan")}
        </button>`,Ke.addEventListener("click",function(Ve){let ze=Ve.target.closest("[data-swipe-act]");if(!ze||ze.disabled)return;let Je=De.dataset.id,We=$.find(Qe=>Qe.id===Je);if(!We||!We.data)return;let Ye=ze.dataset.swipeAct;Ye==="ban"?We.data.fingerprint&&t("fingerprint",We.data.fingerprint,Je):Ye==="recall"&&i(We),De.classList.remove("is-swiped")}),De.appendChild(Ke)}O.addEventListener("touchstart",function(De){let qe=De.target.closest(".admin-live-feed-row");qe&&(De.target.closest(".admin-live-feed-row__swipe-actions")||(ce=qe,Ce=!1,V=De.touches[0].clientX,Q=De.touches[0].clientY,ne=0))},{passive:!0}),O.addEventListener("touchmove",function(De){if(!ce||Ce)return;let qe=De.touches[0],$e=qe.clientX-V,je=qe.clientY-Q;if(Math.abs(je)>Math.abs($e)&&Math.abs(je)>12){Ce=!0;return}if(ne=$e,$e<-10){Ue(ce),Se=ce,ce.classList.add("is-swiping");let Ke=Math.max(-180,$e);ce.style.transform=`translateX(${Ke}px)`}else $e>10&&ce.classList.contains("is-swiped")&&(ce.style.transform="")},{passive:!0}),O.addEventListener("touchend",function(){ce&&(ce.classList.remove("is-swiping"),ce.style.transform="",ne<=-60?ce.classList.add("is-swiped"):ce.classList.remove("is-swiped"),ce=null,Se=null,ne=0)},{passive:!0})}function Ae(){return g?Array.from(g.querySelectorAll(".admin-live-feed-row")):[]}function Me(){let O=Ae(),V=document.activeElement;for(let Q of O)if(Q===V||Q.contains(V))return Q;return null}function Re(O){let V=Ae();if(!V.length)return!1;let Q=Me(),ne=Q?V.indexOf(Q)+O:O>0?0:V.length-1;return ne=Math.max(0,Math.min(V.length-1,ne)),V[ne].focus(),V[ne].scrollIntoView({block:"nearest"}),!0}function Pe(O){let V=Me();if(!V)return!1;let Q=$.find(ce=>ce.id===V.dataset.id);if(!Q)return!1;let ne=O==="keyword"?Q.data.text:Q.data.fingerprint;return ne?(t(O,ne,Q.id),!0):!1}window.AdminLiveFeed={updatePending:de,getEntries:function(){return $.slice()},isVisible:function(){return!!(g&&g.offsetParent!==null)},isPaused:function(){return C},moveFocus:Re,blockFocused:Pe,togglePause:function(){se()}},document.addEventListener("admin-panel-rendered",Le),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Le):Le()})()});var Ut=ge(()=>{(function(){"use strict";let c=s=>window.AdminUtils.escapeHtml(String(s??"")),f=(s,a)=>ServerI18n.t(s,a);function m(s,a){if(s==null)return"";if(typeof s=="string")return s;if(typeof s!="object")return"";if(s[a])return s[a];if(s.en)return s.en;let i=Object.keys(s).find(t=>typeof s[t]=="string"&&s[t]);return i?s[i]:""}function _(){return window.ServerI18n&&ServerI18n.currentLang||"en"}function M(s){return"/admin/plugins/"+encodeURIComponent(s)+"/settings"}function $(s){let a=/^#?([0-9a-fA-F]{6})$/.exec(String(s||""));return a?"#"+a[1].toLowerCase():"#ffffff"}function A(s,a){return s+"-f-"+a}function C(s,a,i,t){let l=`id="${c(i)}" name="${c(s.key)}" data-ps-key="${c(s.key)}" aria-describedby="${c(t)}"`;switch(s.type){case"textarea":return`<textarea ${l} class="admin-ui-input admin-ps-textarea" rows="3" maxlength="${s.max_length}">${c(a)}</textarea>`;case"number":{let d=[s.min!=null?`min="${s.min}"`:"",s.max!=null?`max="${s.max}"`:"",`step="${s.step!=null?s.step:s.integer?1:"any"}"`].join(" ");return`<input ${l} type="number" class="admin-ui-input admin-ps-number" value="${c(a)}" ${d} />`}case"bool":return`<input ${l} type="checkbox" class="admin-ui-checkbox admin-ps-check" ${a?"checked":""} />`;case"select":return`<select ${l} class="admin-ui-select">${s.options.map(d=>`<option value="${c(d.value)}" ${d.value===a?"selected":""}>${c(m(d.label,_()))}</option>`).join("")}</select>`;case"color":return`<input ${l} type="color" class="admin-ps-color" value="${$(a)}" />`;default:return`<input ${l} type="text" class="admin-ui-input" maxlength="${s.max_length}" value="${c(a)}" />`}}function q(s,a,i){let t=A(i,s.key),l=t+"-err",d=t+"-help",r=c(m(s.label,_())||s.key),e=m(s.help,_());return`
      <div class="admin-ps-field${s.type==="bool"?" is-bool":""}" data-ps-field="${c(s.key)}">
        <label class="admin-ps-label" for="${c(t)}">${r}</label>
        <div class="admin-ps-control">${C(s,a,t,e?d+" "+l:l)}</div>
        ${e?`<p class="admin-ps-help" id="${c(d)}">${c(e)}</p>`:""}
        <p class="admin-ps-err" id="${c(l)}" aria-live="polite"></p>
      </div>`}function L(s,a,i){let t=(a.schema||[]).map(l=>q(l,(a.values||{})[l.key],i)).join("");return`
      <form class="admin-ps-form" data-ps-plugin="${c(s)}" novalidate>
        ${t}
        <div class="admin-ps-actions">
          <button type="submit" class="admin-ui-action is-primary">${c(f("pluginsSettingsSave"))}</button>
          <button type="button" class="admin-ui-action" data-ps-reset>${c(f("pluginsSettingsReset"))}</button>
          <span class="admin-ps-status" data-ps-status role="status"></span>
        </div>
      </form>`}function T(s,a){let i={};return a.forEach(t=>{let l=g(s,t.key);l&&(t.type==="bool"?i[t.key]=!!l.checked:t.type==="number"?i[t.key]=l.value.trim()===""?null:Number(l.value):t.type==="color"?i[t.key]=String(l.value||"").replace(/^#/,"").toUpperCase():i[t.key]=l.value)}),i}function y(s,a){switch(a){case"too_long":return f("pluginsSettingErrTooLong",{n:s?s.max_length:""});case"min":return f("pluginsSettingErrMin",{n:s?s.min:""});case"max":return f("pluginsSettingErrMax",{n:s?s.max:""});case"integer":return f("pluginsSettingErrInteger");case"option":return f("pluginsSettingErrOption");case"color":return f("pluginsSettingErrColor");case"control_chars":return f("pluginsSettingErrControl");default:return f("pluginsSettingErrType")}}function g(s,a){return[...s.querySelectorAll("[data-ps-key]")].find(i=>i.dataset.psKey===a)||null}function P(s,a){let i=[...s.querySelectorAll("[data-ps-field]")].find(t=>t.dataset.psField===a);return i?i.querySelector(".admin-ps-err"):null}function E(s){s.querySelectorAll(".admin-ps-err").forEach(a=>{a.textContent=""}),s.querySelectorAll("[aria-invalid]").forEach(a=>a.removeAttribute("aria-invalid"))}function B(s,a,i){let t=s.querySelector("[data-ps-status]");t&&(t.textContent=a,t.classList.toggle("is-error",i===!1))}async function x(s,a){let i=await window.csrfFetch(M(s),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}),t=await i.json().catch(()=>({}));return{ok:i.ok,status:i.status,data:t}}function N(s,a,i){let t=s.querySelector("form"),l=i.schema||[],d=e=>t.querySelectorAll("button").forEach(n=>{n.disabled=e});async function r(e){E(t),B(t,"",null),d(!0);try{let n=await x(a,e);if(n.ok){await k(s,a,e.reset?f("pluginsSettingsResetDone"):f("pluginsSettingsSaved"),e.reset?"[data-ps-reset]":'button[type="submit"]');return}if(n.data&&n.data.code==="invalid_setting"&&n.data.field){let o=l.find(I=>I.key===n.data.field),p=g(t,n.data.field),F=P(t,n.data.field);F&&(F.textContent=y(o,n.data.reason)),p&&(p.setAttribute("aria-invalid","true"),p.focus()),B(t,f("pluginsSettingsFixField"),!1)}else n.status===404?B(t,f("pluginsSettingsGone"),!1):B(t,f("pluginsSettingsSaveFailed"),!1)}catch{B(t,f("pluginsSettingsSaveFailed"),!1)}finally{d(!1)}}t.addEventListener("submit",e=>{e.preventDefault(),r({values:T(t,l)})}),t.querySelector("[data-ps-reset]").addEventListener("click",()=>r({reset:!0}))}async function k(s,a,i,t){let l=s.id||"ps";try{let d=await fetch(M(a),{credentials:"same-origin"});if(!d.ok)throw new Error("HTTP "+d.status);let r=await d.json();s.innerHTML=L(a,r,l),N(s,a,r);let e=s.querySelector("form");if(t){let n=e.querySelector(t);n&&n.focus()}i&&setTimeout(()=>B(e,i,!0),50)}catch{s.innerHTML=`<p class="admin-ps-loadfail" role="alert">${c(f("pluginsSettingsLoadFailed"))}</p>`}}function b(s){let a=document.getElementById(s.getAttribute("aria-controls"));if(!a)return;let i=s.getAttribute("aria-expanded")==="true";s.setAttribute("aria-expanded",i?"false":"true"),a.hidden=i,i||(a.innerHTML=`<p class="admin-ps-loading">${c(f("pluginsSettingsLoading"))}</p>`,k(a,s.dataset.pluginName))}document.addEventListener("admin-undo-applied",s=>{!s.detail||s.detail.area!=="plugin-settings"||document.querySelectorAll(".admin-plugins-settings:not([hidden])").forEach(a=>{let i=a.dataset.pluginName;i&&k(a,i)})});function u(s){return"plugin-settings-"+Array.from(String(s)).map(a=>a.codePointAt(0).toString(16)).join("-")}function w(s){return[...s.querySelectorAll(".admin-plugins-settings:not([hidden])")].map(a=>a.dataset.pluginName)}function v(s,a){(a||[]).forEach(i=>{let t=[...s.querySelectorAll(".admin-plugins-settings-btn")].find(l=>l.dataset.pluginName===i);t&&t.getAttribute("aria-expanded")!=="true"&&b(t)})}window.AdminPluginSettings={pickText:m,readForm:T,errorText:y,renderField:q,settingsUrl:M,toggle:b,toColorInput:$,panelId:u,openPanels:w,reopen:v}})()});var Kt=ge(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;document.addEventListener("admin-route-mount",({detail:a})=>{if(a.route!=="system"||a.leaf!=="integrations")return;let i=document.getElementById("settings-grid");i&&!document.getElementById("sec-plugins")&&f(i)});function f(a){let i=`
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
      `;a.insertAdjacentHTML("beforeend",i);let t=document.querySelector("[data-console-filters]");t&&t.addEventListener("click",d=>{let r=d.target.closest("[data-console-filter]");r&&(t.querySelectorAll("[data-console-filter]").forEach(e=>e.classList.toggle("is-active",e===r)),M=r.dataset.consoleFilter,L())}),document.getElementById("pluginsReloadBtn").addEventListener("click",s);let l=document.getElementById("sec-plugins");l.addEventListener("toggle",()=>{l.open&&g()}),y()}let m=0,_=0,M="all",$=[],A=80;function C(a){let i=(a||"INFO").toUpperCase();return i==="ERROR"?"is-error":i==="WARN"?"is-warn":i==="DEBUG"?"is-debug":"is-info"}function q(a){let i=new Date(a*1e3),t=l=>String(l).padStart(2,"0");return`${t(i.getHours())}:${t(i.getMinutes())}:${t(i.getSeconds())}`}function L(){let a=document.getElementById("pluginsConsoleBody");if(!a)return;let i=M==="all"?$:$.filter(t=>(t.level||"INFO").toUpperCase()===M);if(i.length===0){let t=M==="all"?"Console stream becomes live when plugins emit stdout/stderr.":`No ${M} lines yet \xB7 waiting\u2026`;a.innerHTML=`
          <div class="admin-plugins-console-line">
            <span class="ts">\u2014</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${t}</span>
          </div>`;return}a.innerHTML=i.map(t=>{let l=q(t.ts),d=(t.msg||"").replace(/[<>&"]/g,n=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[n]),r=(t.plugin||"\u2014").replace(/[<>&"]/g,n=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[n]),e=(t.level||"INFO").toUpperCase();return`<div class="admin-plugins-console-line">
          <span class="ts">${l}</span>
          <span class="lv ${C(t.level)}">${e}</span>
          <span class="plg">${r}</span>
          <span class="msg">${d}</span>
        </div>`}).join("")}async function T(){try{let a=await fetch(`/admin/plugins/console?since=${m}`,{credentials:"same-origin"});if(!a.ok)return;let i=await a.json();if(!Array.isArray(i.events)||i.events.length===0)return;for($.unshift(...i.events);$.length>A;)$.pop();m=i.latest_seq||m,L()}catch{}}function y(){_||(_=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById("sec-plugins")},intervalMs:5e3,tick:T}))}async function g(){let a=document.getElementById("pluginsList");if(a)try{let i=await csrfFetch("/admin/plugins/list");if(!i.ok)throw new Error(`HTTP ${i.status}`);let t=await i.json(),l=t.plugins||[];if(P(t.upload_allowed!==!1),l.length===0){a.innerHTML='<div class="admin-plugins-row admin-plugins-empty"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("noPluginsFound")+"</span></div>",E([]);return}let d=window.AdminPluginSettings.openPanels(a);a.innerHTML=l.map(B).join(""),w(a),window.AdminPluginSettings.reopen(a,d),E(l)}catch(i){console.error("Failed to load plugins:",i),a.innerHTML='<div class="admin-plugins-row admin-plugins-empty is-error"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("loadPluginsFailed")+"</span></div>"}}function P(a){let i=document.getElementById("pluginsUploadBtn");i&&(i.disabled=!a,i.toggleAttribute("data-upload-disabled",!a),i.textContent=ServerI18n.t(a?"pluginsUploadBtnLabel":"pluginsUploadDisabled"),a?i.removeAttribute("title"):i.title="ALLOW_PLUGIN_UPLOAD")}function E(a){let i=a.length,t=a.filter(n=>n.enabled).length,l=i-t,d=a.map(n=>n.priority).filter(n=>typeof n=="number"),r=d.length?Math.round(d.reduce((n,o)=>n+o,0)/d.length):null,e=(n,o)=>{document.querySelectorAll(`[data-plugins-stat="${n}"]`).forEach(p=>{p.textContent=o})};e("loaded",i),e("running",t),e("paused",l),e("priority",r??"\u2014"),document.querySelectorAll("[data-plugins-count]").forEach(n=>{n.textContent=i})}function B(a){let{name:i,version:t,description:l,priority:d,enabled:r,is_user:e,file:n,has_settings:o}=a,p=window.AdminPluginSettings.panelId(i),F=o?`<button type="button" class="admin-ui-action admin-plugins-settings-btn"
            data-plugin-name="${c(i)}" aria-expanded="false" aria-controls="${c(p)}">${ServerI18n.t("pluginsSettingsBtn")}</button>`:"",I=o?`<div class="admin-plugins-settings" id="${c(p)}" data-plugin-name="${c(i)}" hidden></div>`:"",D=`plugin-toggle-${i}`,U=k(d),z=u(d),se=N(a),G=e&&n?`<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${c(n)}"
            data-plugin-name="${c(i)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${c(i)}">\u2298</button>`:"";return`
        <div class="admin-plugins-row" data-plugin="${c(i)}">
          <span class="admin-plugins-dot ${r?"is-running":"is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${c(i)}</div>
            ${l?`<div class="desc">${c(l)}</div>`:""}
            ${F}
          </div>
          <span class="admin-plugins-ver">${t?"v"+c(t):"\u2014"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${U}">${d??"\u2014"}${z?" \xB7 "+z:""}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${b(se)}">${se}</span>
          <div class="admin-plugins-toggle-cell">
            ${G}
            <label class="admin-plugins-switch" for="${D}">
              <input type="checkbox" id="${D}" role="switch"
                aria-checked="${!!r}" aria-label="Toggle plugin ${c(i)}"
                class="plugin-toggle admin-plugins-switch-input"
                data-plugin-name="${c(i)}"
                ${r?"checked":""} />
              <span class="admin-plugins-switch-track">
                <span class="admin-plugins-switch-thumb"></span>
              </span>
            </label>
          </div>
        </div>
        ${I}
      `}async function x(a,i){if(await window.HudConfirm?.open({icon:"\u2298",titleText:ServerI18n.t("pluginsRemoveModalTitle",{name:a}),subtitle:ServerI18n.t("cfmSubUninstallPlugin"),severity:"danger",bodyText:ServerI18n.t("pluginsRemoveBody",{filename:i}),confirmLabel:ServerI18n.t("pluginsRemoveConfirm")}))try{let l=await csrfFetch("/admin/plugins/uninstall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:i})}),d=await l.json().catch(()=>({}));if(!l.ok){showToast(d.error||ServerI18n.t("pluginsToastRemoveFailed",{status:l.status}),!1);return}showToast(ServerI18n.t("pluginsToastRemoved",{name:a}),!0),await g()}catch(l){showToast(ServerI18n.t("pluginsToastNetError",{msg:l.message||""}),!1)}}function N(a){let i=a.file||a.path||a.source||"";if(typeof i=="string"){if(i.endsWith(".py"))return"PY";if(i.endsWith(".js"))return"JS"}return(a.language||"PY").toUpperCase()}function k(a){return a==null?"is-muted":a<=10?"is-danger":a<=50?"is-warn":"is-cyan"}function b(a){return a==="JS"?"is-cyan":a==="PY"?"is-warn":"is-muted"}function u(a){return a==null?"":a<=10?"CRITICAL":a<=50?"HIGH":"NORMAL"}function w(a){a.querySelectorAll(".plugin-toggle").forEach(i=>{i.addEventListener("change",async function(){let t=this.dataset.pluginName,l=this.checked;await v(t,l,this)})}),a.querySelectorAll(".admin-plugins-settings-btn").forEach(i=>{i.addEventListener("click",function(){window.AdminPluginSettings.toggle(this)})}),a.querySelectorAll(".plugin-uninstall").forEach(i=>{i.addEventListener("click",function(){x(this.dataset.pluginName,this.dataset.pluginFilename)})})}async function v(a,i,t){let l=i?"/admin/plugins/enable":"/admin/plugins/disable";try{let d=await csrfFetch(l,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a})});if(!d.ok){let r=await d.json().catch(()=>({}));throw new Error(r.error||`HTTP ${d.status}`)}showToast(i?ServerI18n.t("pluginEnabled").replace("{name}",a):ServerI18n.t("pluginDisabled").replace("{name}",a),!0)}catch(d){console.error(`Failed to ${i?"enable":"disable"} plugin:`,d),showToast(d.message||ServerI18n.t("operationFailed"),!1),t&&(t.checked=!i)}}async function s(){let a=document.getElementById("pluginsReloadBtn");a&&(a.disabled=!0);try{let i=await csrfFetch("/admin/plugins/reload",{method:"POST"});if(!i.ok){let t=await i.json().catch(()=>({}));throw new Error(t.error||`HTTP ${i.status}`)}showToast(ServerI18n.t("pluginsReloaded"),!0),await g()}catch(i){console.error("Failed to reload plugins:",i),showToast(i.message||ServerI18n.t("reloadFailed"),!1)}finally{a&&(a.disabled=!1)}}})})()});var Wt=ge(()=>{(function(){"use strict";let c=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},f={"messages.read":"pluginsUploadPermMessagesRead","messages.block":"pluginsUploadPermMessagesBlock","filters.add":"pluginsUploadPermFiltersAdd","session.read":"pluginsUploadPermSessionRead","overlay.write":"pluginsUploadPermOverlayWrite"},m=null,_=null;function M(){return m||(m=document.createElement("div"),m.className="admin-pu-backdrop",m.hidden=!0,m.innerHTML=`
      <div class="admin-pu-modal" role="dialog" aria-label="${ServerI18n.t("pluginsUploadTitle")}">
        <header class="admin-pu-head">
          <span class="admin-ui-monolabel" style="color: var(--color-ink-accent)">${ServerI18n.t("pluginsUploadTitle")}</span>
          <button type="button" class="admin-pu-close" aria-label="${ServerI18n.t("pluginsUploadCloseAriaLabel")}" data-pu-close>${window.AdminUtils.closeIcon}</button>
        </header>
        <nav class="admin-pu-steps" data-pu-steps aria-label="${ServerI18n.t("pluginsUploadProgressAriaLabel")}"></nav>
        <div class="admin-pu-body" data-pu-body></div>
      </div>`,document.body.appendChild(m),m.addEventListener("click",s=>{(s.target.matches("[data-pu-close]")||s.target===m)&&v()}),m)}function $(s){return[ServerI18n.t("pluginsUploadStepPick"),ServerI18n.t("pluginsUploadStepValidate"),ServerI18n.t("pluginsUploadStepConfirm"),ServerI18n.t("pluginsUploadStepInstall")].map((i,t)=>{let l=t+1,d=l<s,e=d?"is-done":l===s?"is-active":"";return(t>0?`<span class="admin-pu-step-line ${d?"is-done":""}"></span>`:"")+`<div class="admin-pu-step ${e}">
          <span class="circle">${d?"\u2713":l}</span>
          <span class="label">${i}</span>
        </div>`}).join("")}function A(s,a){_.step=s;let i=m.querySelector("[data-pu-steps]");i&&(i.innerHTML=$(s));let t=m.querySelector("[data-pu-body]");t&&(t.innerHTML=a)}function C(s){let a=s==="error-type"?ServerI18n.t("pluginsUploadErrorType"):s==="error-size"?ServerI18n.t("pluginsUploadErrorSize"):s==="error-multi"?ServerI18n.t("pluginsUploadErrorMulti"):s==="dragover"?ServerI18n.t("pluginsUploadDragoverMsg"):ServerI18n.t("pluginsUploadDropzoneMsg"),i=(s||"").startsWith("error")?"\u2715":s==="dragover"?"\u2193":"\u2191";return`
      <div class="admin-pu-step1">
        <div class="admin-pu-dropzone ${(s||"").startsWith("error")?"is-error":s==="dragover"?"is-over":""}" data-pu-dropzone>
          <div class="admin-pu-dropzone-icon">${i}</div>
          <div class="admin-pu-dropzone-msg">${c(a)}</div>
          <div class="admin-pu-dropzone-hint">${ServerI18n.t("pluginsUploadDropzoneHint")}</div>
          <input type="file" accept=".py" data-pu-file hidden />
        </div>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-close>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-primary admin-pu-btn" data-pu-browse>${ServerI18n.t("pluginsUploadBrowseFile")}</button>
        </footer>
      </div>`}function q(){let s=m.querySelector("[data-pu-dropzone]"),a=m.querySelector("[data-pu-file]"),i=m.querySelector("[data-pu-browse]");i&&i.addEventListener("click",()=>a&&a.click()),a&&a.addEventListener("change",()=>{a.files&&a.files[0]&&L(a.files[0])}),s&&(s.addEventListener("click",()=>a&&a.click()),s.addEventListener("dragover",t=>{t.preventDefault(),s.classList.add("is-over")}),s.addEventListener("dragleave",()=>s.classList.remove("is-over")),s.addEventListener("drop",t=>{t.preventDefault(),s.classList.remove("is-over");let l=t.dataTransfer&&t.dataTransfer.files;if(!(!l||l.length===0)){if(l.length>1){A(1,C("error-multi")),q();return}L(l[0])}}))}function L(s){if(!s.name.match(/\.py$/i)){A(1,C("error-type")),q();return}if(s.size>256*1024){A(1,C("error-size")),q();return}_.file=s,A(2,T(s.name)),y(s)}function T(s){return`
      <div class="admin-pu-step2-loading">
        <div class="admin-pu-spinner"></div>
        <div class="admin-pu-loading-msg">${ServerI18n.t("pluginsUploadAnalyzing")}</div>
        <div class="admin-pu-loading-hint">${c(s)}</div>
      </div>`}async function y(s){try{let a=new FormData;a.append("file",s);let i=await window.csrfFetch("/admin/plugins/upload?dry_run=true",{method:"POST",body:a}),t=await i.json().catch(()=>({}));if(!i.ok&&!t.validation){window.showToast?.(t.error||ServerI18n.t("pluginsUploadToastUploadFailed",{status:i.status}),!1),A(1,C()),q();return}_.manifest=t.manifest||{},_.validation=t.validation||{},_.filename=t.filename||s.name,g(_)}catch(a){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:a.message||""}),!1),A(1,C()),q()}}function g(s){let a=s.manifest||{},i=s.validation||{},t="";if(!i.syntax_ok)t=P(i.syntax_err,s);else if(Object.keys(a).length===0)t=E(s);else{let l=(i.deps||[]).some(d=>d.status==="missing");t=N(a,i,s,l)}A(2,`<div class="admin-pu-step2">${t}</div>`),k()}function P(s,a){let i=s&&s.line?s.line:"?",t=s&&s.msg?s.msg:"syntax error";return`
      <div class="admin-pu-syntax-card">
        <div class="admin-pu-syntax-head">
          <span class="dot"></span>
          <span>SyntaxError \xB7 Line ${i}</span>
        </div>
        <pre class="admin-pu-syntax-body">${c(`>>> ${a.filename}
${t}`)}</pre>
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="admin-ui-action admin-pu-btn" disabled>${ServerI18n.t("pluginsUploadCannotContinue")}</button>
      </footer>`}function E(s){return`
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
      </footer>`}function B(s){return s==null?"is-muted":s<=10?"is-danger":s<=50?"is-warn":"is-cyan"}function x(s){if(s==null)return'<span class="admin-ui-pill admin-pu-pill is-muted">\u2014</span>';let a=B(s),i=s<=10?"CRITICAL":s<=50?"HIGH":"NORMAL";return`<span class="admin-ui-pill admin-pu-pill ${a}">${s} \xB7 ${i}</span>`}function N(s,a,i,t){let l=s.name||i.filename.replace(/\.(py|js)$/i,""),d=s.version?`v${c(s.version)}`:"\u2014",r=s.author?`@${c(s.author.replace(/^@/,""))}`:"\u2014",e=s.description||ServerI18n.t("pluginsUploadNoDescription"),n="PY",o="is-warn",p=Array.isArray(s.permissions)?s.permissions:[],F=Object.keys(f).map(se=>{let G=p.includes(se);return`
        <div class="admin-pu-perm-row ${G?"is-req":"is-not"}">
          <span class="dot">${G?"\u25CF":"\u25CB"}</span>
          <span class="key">${c(se)}</span>
          <span class="label">${c(ServerI18n.t(f[se]))}</span>
        </div>`}).join(""),I=a.deps||[],D=I.map(se=>{let G=se.status==="ok"?"is-ok":se.status==="warn"?"is-warn":"is-err",R=se.status==="ok"?"\u2713":se.status==="warn"?"\u26A0":"\u2717";return`
        <div class="admin-pu-dep-row ${G}">
          <span class="dot">${R}</span>
          <span class="name">${c(se.name)}</span>
          <span class="note">${c(se.note||"")}</span>
        </div>`}).join(""),U=a.duplicate_name?`
      <div class="admin-pu-dup-banner">
        ${ServerI18n.t("pluginsUploadDupWarning",{name:`<span class="mono">${c(l)}</span>`})}
      </div>`:"",z=I.length===0?"":`
      <section class="admin-pu-section">
        <span class="admin-ui-monolabel">${ServerI18n.t("mlDependencies")}</span>
        <div class="admin-pu-dep-list">${D}</div>
      </section>`;return`
      ${U}
      <div class="admin-pu-manifest-card">
        <div class="admin-pu-manifest-head">
          <span class="name">${c(l)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${d}</span>
          <span class="author">${r}</span>
          <span class="admin-ui-pill admin-pu-pill ${o}" style="margin-left:auto">${n}</span>
        </div>
        <div class="admin-pu-manifest-desc">${c(e)}</div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPriority")}</span>
          ${x(s.priority)}
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPermissions")}</span>
          <div class="admin-pu-perm-list">${F}</div>
        </section>
        ${z}
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="${t?"admin-ui-action admin-pu-btn":"admin-ui-action is-warn admin-pu-btn"}" ${t?"disabled":""} data-pu-confirm>${t?ServerI18n.t("pluginsUploadFixDeps"):ServerI18n.t("pluginsUploadContinueInstall")}</button>
      </footer>`}function k(){let s=m.querySelector("[data-pu-back]");s&&s.addEventListener("click",()=>{_.file=null,_.manifest=null,_.validation=null,A(1,C()),q()});let a=m.querySelector("[data-pu-confirm]");a&&a.addEventListener("click",()=>b());let i=m.querySelector("[data-pu-no-manifest-ack]");i&&a&&i.addEventListener("change",()=>{a.disabled=!i.checked})}function b(){let s=_.manifest||{},a=s.name||(_.filename||"").replace(/\.(py|js)$/i,""),i=s.version?`v${c(s.version)}`:"\u2014",t=Array.isArray(s.permissions)?s.permissions:[],l=t.length===0?`<div class="admin-pu-confirm-empty">${ServerI18n.t("pluginsUploadNoPermsDeclared")}</div>`:t.map(e=>`<div class="admin-pu-confirm-perm">\u25CF <span class="mono">${c(e)}</span></div>`).join("");A(3,`
      <div class="admin-pu-confirm">
        <div class="admin-pu-confirm-icon">\u26A0</div>
        <div class="admin-pu-confirm-title">${ServerI18n.t("pluginsUploadConfirmTitle")}</div>
        <div class="admin-pu-confirm-hint">${ServerI18n.t("pluginsUploadConfirmHint")}</div>
        <div class="admin-pu-confirm-target">
          <span class="name">${c(a)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${i}</span>
        </div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadWillAccess")}</span>
          <div class="admin-pu-confirm-perms">${l}</div>
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadInstallSteps")}</span>
          <ol class="admin-pu-confirm-steps">
            <li>${ServerI18n.t("pluginsUploadStepWrite",{path:`server/user_plugins/${c(_.filename||"")}`})}</li>
            <li>${ServerI18n.t("pluginsUploadStepHotReload")}</li>
            <li>${ServerI18n.t("pluginsUploadStepDefaultEnable",{priority:s.priority!=null?s.priority:100})}</li>
          </ol>
        </section>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-warn admin-pu-btn" data-pu-install>${ServerI18n.t("pluginsUploadConfirmInstall")}</button>
        </footer>
      </div>`);let d=m.querySelector("[data-pu-install]");d&&d.addEventListener("click",u);let r=m.querySelector("[data-pu-back]");r&&r.addEventListener("click",()=>g(_))}async function u(){A(4,`
      <div class="admin-pu-installing">
        <div class="admin-pu-spinner is-large"></div>
        <div class="admin-pu-installing-title">${ServerI18n.t("pluginsUploadInstalling")}</div>
        <div class="admin-pu-installing-progress" data-pu-progress>${ServerI18n.t("pluginsUploadProgressSteps")}</div>
        <div class="admin-pu-installing-hint">${ServerI18n.t("pluginsUploadDontClose")}</div>
      </div>`);try{let s=new FormData;s.append("file",_.file);let a=await window.csrfFetch("/admin/plugins/upload",{method:"POST",body:s}),i=await a.json().catch(()=>({}));if(!a.ok){window.showToast?.(i.error||ServerI18n.t("pluginsUploadToastInstallFailed",{status:a.status}),!1),g(_);return}window.showToast?.(ServerI18n.t("pluginsUploadToastInstalled",{name:i.name||_.filename}),!0),v();let t=document.getElementById("pluginsReloadBtn");t&&t.click()}catch(s){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:s.message||""}),!1),g(_)}}function w(){M(),_={step:1,file:null,manifest:null,validation:null,filename:null},A(1,C()),q(),m.hidden=!1,document.body.classList.add("admin-pu-open")}function v(){m&&(m.hidden=!0,document.body.classList.remove("admin-pu-open"),_=null)}window.AdminPluginUpload={open:w,close:v},document.addEventListener("click",s=>{let a=s.target.closest("#pluginsUploadBtn");a&&!a.disabled&&(s.preventDefault(),w())})})()});var Gt=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function f(d){var r=Math.max(0,Math.min(10,Number(d)||0));if(r===0)return ServerI18n.t("whBackoffNone");for(var e=[],n=0;n<r;n++)e.push(String(Math.pow(2,n)));return ServerI18n.t("whBackoffValue",{list:e.join(ServerI18n.t("whListSep"))})}let m="sec-webhooks",_=12e3,M=[{slug:"on_danmu",labelKey:"webhooksEvtOnDanmu"},{slug:"on_danmu_blocked",labelKey:"webhooksEvtOnDanmuBlocked"},{slug:"on_poll_create",labelKey:"webhooksEvtOnPollCreate"},{slug:"on_poll_vote",labelKey:"webhooksEvtOnPollVote"},{slug:"on_poll_end",labelKey:"webhooksEvtOnPollEnd"},{slug:"on_session_start",labelKey:"webhooksEvtOnSessionStart"},{slug:"on_session_end",labelKey:"webhooksEvtOnSessionEnd"},{slug:"on_overlay_clear",labelKey:"webhooksEvtOnOverlayClear"},{slug:"on_audit_alert",labelKey:"webhooksEvtOnAuditAlert"},{slug:"on_plugin_change",labelKey:"webhooksEvtOnPluginChange"}];function $(d,r){return d?d.length>r?d.slice(0,r)+"\u2026":d:""}function A(d){if(!d)return"\u2014";try{let r=new Date(d),e=Math.max(0,(Date.now()-r.getTime())/1e3);return e<60?ServerI18n.t("webhooksTimeAgoSeconds",{n:Math.floor(e)}):e<3600?ServerI18n.t("webhooksTimeAgoMinutes",{n:Math.floor(e/60)}):e<86400?ServerI18n.t("webhooksTimeAgoHours",{n:Math.floor(e/3600)}):ServerI18n.t("webhooksTimeAgoDays",{n:Math.floor(e/86400)})}catch{return"\u2014"}}function C(d){if(!d)return"\u2014";try{return new URL(d).hostname}catch{return $(d,30)}}function q(d){return d==="active"?"is-success":d==="degraded"?"is-warn":"is-muted"}let L={hooks:[],deliveries:[],stats:null,selectedHookId:null,deliveryFilter:"all",pollTimer:0,eventCatalog:M,eventCatalogLoaded:!1};function T(){let d=document.getElementById("settings-grid");!d||document.getElementById(m)||(d.insertAdjacentHTML("beforeend",`
      <details id="${m}" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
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
    `),y())}function y(){let d=document.getElementById(m);if(!d)return;let r=document.getElementById("wh-register-form");r&&r.addEventListener("submit",async n=>{n.preventDefault();let o=document.getElementById("wh-url").value.trim();if(!o)return;let p=Array.from(r.querySelectorAll('input[name="wh-event"]:checked')).map(U=>U.value);if(p.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let F=document.getElementById("wh-format").value,I=document.getElementById("wh-secret").value.trim(),D={url:o,events:p,format:F};I&&(D.secret=I);try{let U=await csrfFetch("/admin/webhooks/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(D)}),z=await U.json();U.ok&&z.hook_id?(showToast(ServerI18n.t("webhookRegistered")),r.reset(),N(),r.hidden=!0,await g()):showToast(z.error||ServerI18n.t("registrationFailed"),!1)}catch(U){console.error("Webhook register error:",U),showToast(ServerI18n.t("registrationFailed"),!1)}});async function e(n){let o=d.querySelector("[data-wh-try-result]"),p=document.getElementById("wh-url").value.trim(),F=Array.from(r.querySelectorAll('input[name="wh-event"]:checked')).map(U=>U.value);if(!p){document.getElementById("wh-url").focus();return}if(F.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let I={url:p,events:F,format:document.getElementById("wh-format").value},D=document.getElementById("wh-secret").value.trim();D&&(I.secret=D),n.disabled=!0,o.hidden=!1,o.dataset.state="pending",o.textContent=ServerI18n.t("webhooksTrySending");try{let U=await csrfFetch("/admin/webhooks/try",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(I)}),z=await U.json().catch(()=>({}));if(U.ok&&z.ok)o.dataset.state="ok",o.textContent=ServerI18n.t("webhooksTryOk",{status:z.status});else{o.dataset.state="fail";let se=z.error==="Validation failed"?ServerI18n.t("webhooksTryInvalid"):z.error||"";o.textContent=ServerI18n.t("webhooksTryFail",{reason:se})}}catch(U){o.dataset.state="fail",o.textContent=ServerI18n.t("webhooksTryFail",{reason:String(U&&U.message||U)})}finally{n.disabled=!1}}d.addEventListener("click",n=>{if(n.target.closest("[data-wh-action='show-add']")){r&&(r.hidden=!1);return}if(n.target.closest("[data-wh-action='hide-add']")){r&&(r.hidden=!0);return}let F=n.target.closest("[data-wh-action='try']");if(F){e(F);return}let I=n.target.closest("[data-wh-log-filter]");if(I){L.deliveryFilter=I.dataset.whLogFilter,d.querySelectorAll("[data-wh-log-filter]").forEach(S=>{S.classList.toggle("is-active",S.dataset.whLogFilter===L.deliveryFilter)}),v();return}let D=n.target.closest("[data-wh-action='test']");if(D){n.stopPropagation(),i(D.dataset.whHookId);return}let U=n.target.closest("[data-wh-action='settings']");if(U){n.stopPropagation(),s(U.dataset.whHookId);return}if(n.target.closest("[data-wh-action='close-detail']")){L.selectedHookId=null,a(),u();return}let se=n.target.closest("[data-wh-action='detail-ping']");if(se){i(se.dataset.whHookId);return}let G=n.target.closest("[data-wh-action='detail-toggle']");if(G){t(G.dataset.whHookId,G.dataset.whNextEnabled==="1");return}let R=n.target.closest("[data-wh-action='detail-delete']");if(R){l(R.dataset.whHookId);return}let h=n.target.closest("[data-wh-hook-row]");if(h&&!n.target.closest("button")){s(h.dataset.whHookId);return}}),L.stopPoll||(L.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(m)},intervalMs:_,tick:g}))}async function g(){await B(),await Promise.all([P(),E()]),k(),u(),v(),a()}async function P(){try{let r=await(await csrfFetch("/admin/webhooks/list")).json();L.hooks=Array.isArray(r.webhooks)?r.webhooks:[]}catch{L.hooks=[]}}async function E(){try{let d=await fetch("/admin/webhooks/deliveries?limit=50",{credentials:"same-origin"});if(!d.ok)return;let r=await d.json();L.deliveries=Array.isArray(r.deliveries)?r.deliveries:[],L.stats=r.stats||null}catch{}}async function B(){if(!L.eventCatalogLoaded)try{let d=await fetch("/admin/webhooks/events",{credentials:"same-origin"});if(d.ok){let r=await d.json(),e=Array.isArray(r.events)?r.events:[];e.length&&(L.eventCatalog=e)}}catch{}finally{L.eventCatalogLoaded=!0,N()}}function x(d){let r=d&&d.slug?String(d.slug):"";if(d&&d.labelKey){let F=ServerI18n.t(d.labelKey);return{slug:r,label:F?F+" \xB7 "+r:r,title:F}}let e=d&&d.zh?String(d.zh):"",n=d&&d.en?String(d.en):"",o=window.ServerI18n&&ServerI18n.currentLang||"zh",p=(d&&d[o]?String(d[o]):"")||n||e;return{slug:r,label:p?p+" \xB7 "+r:r,title:e&&n?e+" \xB7 "+n:e||n}}function N(){let d=document.querySelector("[data-wh-register-events]");d&&(d.innerHTML=L.eventCatalog.map(function(r){let e=x(r);if(!e.slug)return"";let n=e.slug==="on_danmu"?" checked":"";return'<label title="'+c(e.title)+'"><input type="checkbox" name="wh-event" value="'+c(e.slug)+'"'+n+" /> "+c(e.label)+"</label>"}).join(""))}function k(){let d=document.querySelector("[data-wh-stats]");if(!d)return;let r=L.stats||{endpoints_enabled:0,endpoints_total:0,deliveries_24h:0,failed_pending_retry:0,dropped_24h:0};d.innerHTML=`
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatEnabledLabel")}</div>
        <div class="v">${r.endpoints_enabled} / ${r.endpoints_total}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDeliveries24hLabel")}</div>
        <div class="v" style="color: var(--color-ink-success)">${r.deliveries_24h.toLocaleString?r.deliveries_24h.toLocaleString():r.deliveries_24h}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatFailedLabel")}</div>
        <div class="v" style="color:${r.failed_pending_retry>0?"var(--hud-amber)":"var(--color-text-secondary)"}">${r.failed_pending_retry}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDroppedLabel",{n:b()})}</div>
        <div class="v" style="color:${r.dropped_24h>0?"var(--hud-crimson)":"var(--color-text-secondary)"}">${r.dropped_24h}</div>
      </div>`}function b(){return L.hooks.length&&L.hooks[0].retry_count||3}function u(){let d=document.getElementById("wh-list"),r=document.querySelector("[data-wh-count]");if(d){if(r&&(r.textContent=String(L.hooks.length)),L.hooks.length===0){d.innerHTML="";let e=window.AdminEmpty.renderCustom({icon:"\u21CC",title:ServerI18n.t("webhooksEmptyTitle"),desc:ServerI18n.t("webhooksEmptyDesc"),actionLabel:ServerI18n.t("webhooksEmptyActionLabel"),action:()=>{let n=document.getElementById("wh-register-form");n&&(n.hidden=!1),document.getElementById("wh-url")?.focus()}});e.dataset.emptyKind="webhooks",d.appendChild(e);return}d.innerHTML=L.hooks.map(w).join("")}}function w(d){let r=c(d.id||""),e=Number(d.success_count)||0,n=Number(d.fail_count)||0,o=e+n,p=o>0?Math.round(e/o*1e3)/10:100,F=d.enabled!==!1,I=Number(d.last_status)||null,D=F?I&&I>=400||d.last_error?"degraded":"active":"paused",U=D==="active"?"var(--hud-lime)":D==="degraded"?"var(--hud-amber)":"var(--color-text-secondary)",z=D==="active"?"ACTIVE":D==="degraded"?"DEGRADED":"PAUSED",se=L.selectedHookId===d.id?" is-selected":"",G=q(D),R=(d.events||[]).map(function(S){return'<span class="admin-ui-pill admin-wh-evt-chip">'+c(S)+"</span>"}).join(""),h=d.last_error?'<div class="admin-wh-card-warn">\u26A0 '+c($(d.last_error,90))+"</div>":"";return`
      <article class="admin-wh-card${se}" data-wh-hook-row data-wh-hook-id="${r}">
        <div class="admin-wh-card-head">
          <span class="dot" style="background:${U};box-shadow:${F?"0 0 6px "+U:"none"}"></span>
          <span class="name">${c(C(d.url))}</span>
          <span class="admin-ui-pill admin-wh-status-pill ${G}">${z}</span>
          <span class="last">last \xB7 ${c(A(d.last_delivery_at))}</span>
        </div>
        <div class="admin-wh-card-url">${c(d.url)}</div>
        <div class="admin-wh-card-events">${R}</div>
        ${h}
        <div class="admin-wh-card-foot">
          <div class="admin-wh-card-rate">
            <span class="lbl">${ServerI18n.t("whSuccessRate")}</span>
            <div class="bar"><div class="fill" style="width:${p}%;background:${U}"></div></div>
            <span class="pct" style="color:${U}">${p}%</span>
          </div>
          <span class="counter ok">\u2713 ${e.toLocaleString()}</span>
          <span class="counter ${n>0?"fail":"fail-zero"}">\u2717 ${n}</span>
          <button type="button" class="admin-ui-action admin-wh-card-btn" data-wh-action="test" data-wh-hook-id="${r}">${ServerI18n.t("webhooksCardTestBtn")}</button>
          <button type="button" class="admin-ui-action is-primary admin-wh-card-btn" data-wh-action="settings" data-wh-hook-id="${r}">${ServerI18n.t("webhooksCardSettingsBtn")}</button>
        </div>
      </article>`}function v(){let d=document.getElementById("wh-log-list");if(!d)return;let r=L.deliveries.filter(function(e){return L.deliveryFilter==="all"?!0:L.deliveryFilter==="failed"?!e.ok:L.deliveryFilter==="2xx"?e.code&&e.code>=200&&e.code<300:L.deliveryFilter==="5xx"?e.code&&e.code>=500:!0});if(r.length===0){d.innerHTML=`<div class="admin-wh-empty">${ServerI18n.t("webhooksLogEmpty")}</div>`;return}d.innerHTML=r.map(function(e){let n=e.ts?new Date(e.ts).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014",o=e.code?String(e.code):"\u2014",p=e.ok?"var(--hud-lime)":"var(--hud-crimson)",F=e.duration_ms?e.duration_ms>=1e3?(e.duration_ms/1e3).toFixed(1)+"s":e.duration_ms+"ms":"\u2014",I=e.ok?"var(--color-text-strong)":"var(--hud-amber)",D=c(C(e.hook_url||"")),U=(e.retries||0)===0?"\u2014":"\xD7"+e.retries,z=(e.retries||0)>0?"var(--hud-amber)":"var(--color-text-muted)";return`
        <div class="admin-wh-log-row${e.dropped?" is-dropped":""}">
          <span class="time">${c(n)}</span>
          <span class="code" style="color:${p};border-color:${p}55;background:${p}15;">${o}</span>
          <span class="dur" style="color:${I}">${c(F)}</span>
          <span class="ep">${D}</span>
          <span class="evt">${c(e.event||"")}</span>
          <span class="retry" style="color:${z}">${U}</span>
        </div>`}).join("")}function s(d){L.selectedHookId=d,u(),a()}function a(){let d=document.querySelector("[data-wh-detail]");if(!d)return;let r=L.hooks.find(function(D){return D.id===L.selectedHookId});if(!r){d.hidden=!0,d.innerHTML="";return}d.hidden=!1;let e=r.enabled!==!1,n=Number(r.last_status)||null,o=e?n&&n>=400||r.last_error?"var(--hud-amber)":"var(--hud-lime)":"var(--color-text-secondary)",p=new Set(r.events||[]),F=L.eventCatalog.map(function(D){let U=x(D),z=p.has(U.slug);return'<label class="admin-ui-chip admin-wh-detail-evt '+(z?"is-active is-on":"")+'" title="'+c(U.title)+'"><span aria-hidden="true">'+(z?"\u2713":"\u25CB")+"</span><span>"+c(U.label)+"</span></label>"}).join(""),I={event:r.events&&r.events[0]||"on_danmu",ts:Math.floor(Date.now()/1e3),hook_id:r.id,data:{text:ServerI18n.t("webhooksSamplePayloadText"),color:"#ffffff",size:50}};d.innerHTML='<div class="admin-wh-detail-head"><span class="dot" style="background:'+o+";box-shadow:0 0 6px "+o+'"></span><span class="name">'+c(C(r.url))+'</span><span class="admin-ui-spacer" aria-hidden="true"></span><button type="button" class="admin-ui-action admin-wh-detail-close" data-wh-action="close-detail" aria-label="'+ServerI18n.t("webhooksCloseAriaLabel")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("webhooksEventSubscriptionsLabel")+'</div><div class="admin-wh-detail-events">'+F+'</div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whRetryPolicy")+'</div><div class="admin-wh-detail-policy"><div><span class="k">'+ServerI18n.t("whMaxRetries")+'</span><span class="v">'+(r.retry_count!=null?r.retry_count:3)+'</span></div><div><span class="k">'+ServerI18n.t("whBackoff")+'</span><span class="v">'+f(r.retry_count!=null?r.retry_count:3)+'</span></div><div><span class="k">'+ServerI18n.t("whTimeout")+'</span><span class="v">'+ServerI18n.t("whTimeoutValue",{n:10})+'</span></div><div><span class="k">'+ServerI18n.t("whHmacSign")+'</span><span class="v" style="color: var(--color-ink-success)">'+(r.secret?"SHA-256 \xB7 X-Webhook-Signature":ServerI18n.t("webhooksSecretNotSet"))+'</span></div></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whPayloadSample")+'</div><pre class="admin-wh-detail-payload">'+c(JSON.stringify(I,null,2))+'</pre><div class="admin-wh-detail-actions"><button type="button" class="admin-ui-action is-primary admin-wh-detail-action" data-wh-action="detail-ping" data-wh-hook-id="'+c(r.id)+'">'+ServerI18n.t("webhooksDetailPingBtn")+'</button><button type="button" class="admin-ui-action is-warn admin-wh-detail-action" data-wh-action="detail-toggle" data-wh-hook-id="'+c(r.id)+'" data-wh-next-enabled="'+(e?"0":"1")+'">'+(e?ServerI18n.t("webhooksDetailPauseBtn"):ServerI18n.t("webhooksDetailEnableBtn"))+'</button><button type="button" class="admin-ui-action is-danger admin-wh-detail-action" data-wh-action="detail-delete" data-wh-hook-id="'+c(r.id)+'">'+ServerI18n.t("webhooksDetailDeleteBtn")+"</button></div>"}async function i(d){if(d)try{let r=await csrfFetch("/admin/webhooks/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:d})}),e=await r.json();r.ok?showToast(ServerI18n.t("testPayloadSent")):showToast(e.error||ServerI18n.t("testFailed"),!1),setTimeout(g,1500)}catch(r){console.error("Webhook test error:",r),showToast(ServerI18n.t("testFailed"),!1)}}async function t(d,r){if(d)try{let e=await csrfFetch("/admin/webhooks/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:d,enabled:r})}),n=await e.json();if(!e.ok){showToast(n.error||ServerI18n.t("webhooksToggleFailed"),!1);return}let o=L.hooks.find(function(p){return p.id===d});o&&(o.enabled=n.enabled),showToast(n.enabled?ServerI18n.t("webhooksEnabledToast"):ServerI18n.t("webhooksPausedToast")),k(),u(),a()}catch(e){console.error("Webhook toggle error:",e),showToast(ServerI18n.t("webhooksToggleFailed"),!1)}}async function l(d){if(!(!d||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("webhooksDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteWebhook"),severity:"danger",body:ServerI18n.t("deleteWebhookConfirm"),confirmLabel:ServerI18n.t("webhooksConfirmDeleteLabel")})))try{let e=await csrfFetch("/admin/webhooks/unregister",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:d})}),n=await e.json();e.ok?(showToast(ServerI18n.t("webhookDeleted")),L.selectedHookId===d&&(L.selectedHookId=null),g()):showToast(n.error||ServerI18n.t("deleteFailed"),!1)}catch(e){console.error("Webhook delete error:",e),showToast(ServerI18n.t("deleteFailed"),!1)}}document.addEventListener("admin-route-mount",({detail:d})=>{d.route==="system"&&d.leaf==="integrations"&&T()})})()});var Vt=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let f="sec-sounds",m=null,_=[],M=[];async function $(){try{let u=await window.csrfFetch("/admin/sounds/list",{method:"GET"});if(!u.ok)throw new Error(await u.text());let w=await u.json();_=w.sounds||[],M=w.rules||[],window.AdminTabs?.setTabCount?.("assets","sounds",_.length||"")}catch(u){console.error("Failed to fetch sounds:",u),window.showToast(ServerI18n.t("loadSoundsFailed"),!1),_=[],M=[]}}async function A(u,w){let v=new FormData;v.append("file",u),v.append("name",w);let s=await window.csrfFetch("/admin/sounds/upload",{method:"POST",body:v}),a=await s.json();if(!s.ok)throw new Error(a.error||"Upload failed");return a}async function C(u){let w=await window.csrfFetch("/admin/sounds/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:u})}),v=await w.json();if(!w.ok)throw new Error(v.error||"Delete failed");return v}async function q(u){let w=await window.csrfFetch("/admin/sounds/rules/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),v=await w.json();if(!w.ok)throw new Error(v.error||"Failed to add rule");return v}async function L(u){let w=await window.csrfFetch("/admin/sounds/rules/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:u})}),v=await w.json();if(!w.ok)throw new Error(v.error||"Failed to delete rule");return v}function T(){let u=document.getElementById("soundsList");if(u){if(_.length===0){u.innerHTML="";var w=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundsUploaded"),desc:ServerI18n.t("soundsEmptyDesc")});w.dataset.emptyKind="sounds",w.style.gridColumn="1 / -1",u.appendChild(w);return}u.innerHTML=_.map(function(s){var a=c(s.name),i=Math.round((s.volume!=null?s.volume:1)*100);return'<div class="admin-sounds-tile" data-sound-name="'+c(s.name)+'"><div class="name" title="'+a+'">'+a+'</div><div class="admin-sounds-tile-volume" style="display:flex;align-items:center;gap:6px;margin-top:6px"><span class="admin-ui-monolabel" style="font-size:11px">'+ServerI18n.t("mlVolume")+'</span><input type="range" class="sound-volume-slider" data-name="'+c(s.name)+'" min="0" max="100" step="1" value="'+i+'" style="flex:1;min-width:80px;max-width:120px;accent-color:var(--color-primary)" /><span class="admin-ui-monolabel sound-volume-label" data-name="'+c(s.name)+'" style="min-width:32px;text-align:right">'+i+'%</span></div><div class="actions" style="margin-top:6px"><button type="button" class="admin-ui-chip is-active sound-play-btn" data-name="'+c(s.name)+'">'+c(ServerI18n.t("previewBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sound-delete-btn" data-name="'+c(s.name)+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}).join(""),u.querySelectorAll(".sound-play-btn").forEach(function(s){s.addEventListener("click",function(){var a=s.dataset.name,i=_.find(function(t){return t.name===a});i&&(m&&(m.pause(),m=null),m=new Audio(i.url),m.volume=.5,m.play().catch(function(t){console.warn("Audio preview failed:",t)}))})}),u.querySelectorAll(".sound-delete-btn").forEach(function(s){s.addEventListener("click",async function(){var a=s.dataset.name;if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("soundsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSound"),severity:"danger",bodyText:ServerI18n.t("deleteSoundConfirm").replace("{name}",a),confirmLabel:ServerI18n.t("soundsDeleteConfirm")}))try{await C(a),window.showToast(ServerI18n.t("soundDeleted").replace("{name}",a),!0),await $(),T(),g()}catch(t){window.showToast(t.message,!1)}})});var v={};u.querySelectorAll(".sound-volume-slider").forEach(function(s){var a=s.dataset.name,i=u.querySelector('.sound-volume-label[data-name="'+CSS.escape(a)+'"]');s.addEventListener("input",function(){i&&(i.textContent=s.value+"%"),clearTimeout(v[a]),v[a]=setTimeout(function(){y(a,Number(s.value)/100)},300)}),s.addEventListener("change",function(){clearTimeout(v[a]),y(a,Number(s.value)/100)})})}}async function y(u,w){try{var v=await window.csrfFetch("/admin/sounds/"+encodeURIComponent(u)+"/volume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({volume:w})}),s=await v.json();if(!v.ok){window.showToast(s.error||"Volume update failed",!1);return}var a=_.find(function(i){return i.name===u});a&&(a.volume=w),window.showToast(ServerI18n.t("soundsToastVolumeSaved",{pct:Math.round(w*100)}),!0)}catch(i){console.warn("[admin-sounds] volume save failed:",i),window.showToast("Network error",!1)}}function g(){let u=document.getElementById("ruleSoundName");if(!u)return;let w=u.value;if(u.innerHTML="",_.length===0){let v=document.createElement("option");v.value="",v.textContent=ServerI18n.t("noSoundsAvailable"),v.disabled=!0,u.appendChild(v);return}_.forEach(v=>{let s=document.createElement("option");s.value=v.name,s.textContent=v.name,u.appendChild(s)}),w&&[...u.options].some(v=>v.value===w)&&(u.value=w)}function P(){let u=document.getElementById("rulesList");if(u){if(M.length===0){u.innerHTML="";var w=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundRules"),desc:ServerI18n.t("soundsRulesEmptyDesc")});w.dataset.emptyKind="sound-rules",u.appendChild(w);return}u.innerHTML=M.map(function(v){var s=v.trigger_type==="all"?ServerI18n.t("triggerAllMessages"):v.trigger_type==="keyword"?ServerI18n.t("triggerKeywordPrefix").replace("{value}",v.trigger_value):ServerI18n.t("triggerEffectPrefix").replace("{value}",v.trigger_value),a=Math.round((v.volume!=null?v.volume:1)*100),i=ServerI18n.t("soundDetailLine").replace("{sound}",v.sound_name).replace("{vol}",a).replace("{cd}",v.cooldown!=null?v.cooldown:0);return'<div class="admin-sounds-rule" data-rule-id="'+c(String(v.id))+'"><div class="admin-sounds-rule-body"><div class="admin-sounds-rule-trigger">'+c(s)+'</div><div class="admin-sounds-rule-detail">'+c(i)+'</div></div><button type="button" class="admin-ui-chip is-danger sound-rule-del-btn" data-rule-id="'+c(String(v.id))+'">'+window.AdminUtils.closeIcon+"</button></div>"}).join(""),u.querySelectorAll(".sound-rule-del-btn").forEach(function(v){v.addEventListener("click",async function(){try{await L(v.dataset.ruleId),window.showToast(ServerI18n.t("soundRuleDeleted"),!0),await $(),P()}catch(s){window.showToast(s.message,!1)}})})}}function E(){let u=document.getElementById("soundUploadBtn");u&&u.addEventListener("click",async()=>{let w=document.getElementById("soundFileInput"),v=document.getElementById("soundNameInput"),s=w.files[0];if(!s){window.showToast(ServerI18n.t("selectAudioFile"),!1);return}let a=v.value.trim();if(!a){window.showToast(ServerI18n.t("enterSoundName"),!1);return}u.disabled=!0,u.textContent=ServerI18n.t("uploadingStatus");try{await A(s,a),window.showToast(ServerI18n.t("soundUploaded").replace("{name}",a),!0),w.value="",v.value="",await $(),T(),g()}catch(i){window.showToast(i.message,!1)}finally{u.disabled=!1,u.textContent=ServerI18n.t("soundsUploadIdle")}})}function B(){let u=document.getElementById("addRuleBtn");u&&u.addEventListener("click",async()=>{let w=document.getElementById("ruleTriggerType").value,v=document.getElementById("ruleTriggerValue").value.trim(),s=document.getElementById("ruleSoundName").value,a=document.getElementById("ruleVolume"),i=document.getElementById("ruleCooldown");if(w!=="all"&&!v){window.showToast(ServerI18n.t("enterTriggerValue"),!1);return}if(!s){window.showToast(ServerI18n.t("selectSound"),!1);return}let t=parseInt(a.value,10)/100,l=parseInt(i.value,10)||0,d={trigger_type:w,trigger_value:w==="all"?"":v,sound_name:s,volume:Math.max(0,Math.min(1,t)),cooldown:Math.max(0,l)};u.disabled=!0;try{await q(d),window.showToast(ServerI18n.t("soundRuleAdded"),!0),document.getElementById("ruleTriggerValue").value="",await $(),P()}catch(r){window.showToast(r.message,!1)}finally{u.disabled=!1}})}function x(){let u=document.getElementById("ruleTriggerType"),w=document.getElementById("ruleTriggerValue");if(!u||!w)return;function v(){u.value==="all"?(w.disabled=!0,w.placeholder=ServerI18n.t("triggerValueAllPlaceholder"),w.value=""):u.value==="keyword"?(w.disabled=!1,w.placeholder=ServerI18n.t("triggerValueKeywordPlaceholder")):u.value==="effect"&&(w.disabled=!1,w.placeholder=ServerI18n.t("triggerValueEffectPlaceholder"))}u.addEventListener("change",v),v()}function N(){let u=document.getElementById("ruleVolume"),w=document.getElementById("ruleVolumeLabel");!u||!w||u.addEventListener("input",()=>{w.textContent=u.value+"%"})}function k(){return`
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
    `}async function b(){let u=document.getElementById("assets-grid");if(!(!u||document.getElementById(f))){if(u.insertAdjacentHTML("beforeend",k()),window.AdminSkeletons){let w=document.getElementById("soundsList");w&&(w.innerHTML="",w.appendChild(window.AdminSkeletons.listRows({rows:3})));let v=document.getElementById("rulesList");v&&(v.innerHTML="",v.appendChild(window.AdminSkeletons.listRows({rows:3})))}await $(),T(),g(),P(),E(),B(),x(),N()}}document.addEventListener("admin-route-mount",({detail:u})=>{u.route==="assets"&&b()})})()});var zt=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let f=/^[a-zA-Z0-9_]{1,32}$/,m=".png,.gif,.webp",_="sec-emojis",M=[];function $(){return`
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
              <input id="emojiFileInput" type="file" accept="${m}" />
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
    `}function A(k){let b=":"+k.name+":",u=Number(k.used)||0,w=u>0?ServerI18n.t("emojisUsedCount",{n:u}):ServerI18n.t("emojisNeverUsed");return'<div class="admin-em-v4__tile" data-em-name="'+L(k.name)+'"><div class="admin-em-v4__tile-thumb"><img src="'+L(k.url)+'" alt="'+L(b)+'" loading="lazy" /></div><div class="admin-em-v4__tile-name">'+c(b)+'</div><div class="admin-em-v4__tile-meta">'+c(w)+'</div><span class="admin-em-v4__tile-dot" aria-label="'+ServerI18n.t("enabled")+'"></span><div class="admin-em-v4__tile-actions"><button type="button" class="emoji-copy-btn" data-label="'+L(b)+'" title="'+L(ServerI18n.t("copyToClipboard"))+'">'+ServerI18n.t("emojisCopyBtn")+'</button><button type="button" class="emoji-delete-btn" data-name="'+L(k.name)+'" title="'+L(ServerI18n.t("deleteEmoji"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function C(k){let b=document.querySelector("[data-em-quota-label]"),u=document.querySelector("[data-em-quota-fill]");if(!b||!u)return;let w=k.length,v=100;b.textContent=ServerI18n.t("emojisQuotaUsed",{n:w,max:v}),u.style.width=Math.min(100,w/v*100)+"%"}function q(k){let b=document.querySelector("[data-em-preview-body]");if(!b)return;if(!k||k.length===0){b.innerHTML='<span class="admin-em-v4__preview-empty">'+ServerI18n.t("emojisPreviewEmpty")+"</span>";return}let w=k.slice(0,3).map(v=>`<span class="admin-em-v4__preview-pair"><code>:${c(v.name)}:</code> \u2192 <img src="${L(v.url)}" alt=":${L(v.name)}:" /></span>`);b.innerHTML=ServerI18n.t("emojisPreviewTyping",{pairs:w.join(" \xB7 ")})}function L(k){return c(k)}function T(k){var b=document.getElementById("emojiGrid"),u=document.getElementById("emojiCount");b&&(!k||k.length===0?(window.AdminEmpty?(b.innerHTML="",b.appendChild(window.AdminEmpty.renderCustom({icon:"\u229E",title:ServerI18n.t("emojisEmptyTitle"),desc:ServerI18n.t("emojisEmptyDesc"),actionLabel:ServerI18n.t("emojisEmptyAction"),action:function(){var w=document.getElementById("emojiFileInput");w&&w.click()}}))):b.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("noEmojisUploaded"))+"</div>",u&&(u.textContent="0")):(b.innerHTML=k.map(A).join(""),u&&(u.textContent=String(k.length))),C(M),q(M))}function y(){var k=document.getElementById("emojiGrid");if(k)if(window.AdminSkeletons){k.innerHTML="";for(var b=0;b<8;b++){var u=document.createElement("div");u.className="admin-em-v4__tile admin-em-v4__tile--skel";var w=document.createElement("div");w.className="admin-em-v4__tile-thumb";var v=document.createElement("div");v.className="admin-skel",v.style.width="100%",v.style.height="100%",w.appendChild(v),u.appendChild(w);var s=document.createElement("div");s.className="admin-skel admin-skel-bar",s.style.width="60%",s.style.height="8px",s.style.margin="6px auto",u.appendChild(s),k.appendChild(u)}}else k.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadingEmojis"))+"</div>"}async function g(){try{var k=await fetch("/admin/emojis/list",{method:"GET",credentials:"same-origin"});if(!k.ok)throw new Error("HTTP "+k.status);var b=await k.json();M=b.emojis||[],window.AdminTabs?.setTabCount?.("assets","emojis",M.length||""),P()}catch(w){console.error("[admin-emojis] fetch failed:",w);var u=document.getElementById("emojiGrid");u&&(u.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadEmojiFailed"))+"</div>")}}function P(){var k=document.getElementById("emojiSearchInput"),b=(k&&k.value||"").trim().toLowerCase(),u=b?M.filter(function(w){return(w.name||"").toLowerCase().includes(b)}):M;T(u)}async function E(){var k=document.getElementById("emojiNameInput"),b=document.getElementById("emojiFileInput"),u=document.getElementById("emojiUploadBtn");if(!(!k||!b||!u)){var w=k.value.trim(),v=b.files&&b.files[0];if(!w){showToast(ServerI18n.t("emojiNameRequired"),!1),k.focus();return}if(!f.test(w)){showToast(ServerI18n.t("emojiNameInvalid"),!1),k.focus();return}if(!v){showToast(ServerI18n.t("emojiFileRequired"),!1);return}var s=v.name.split(".").pop().toLowerCase();if(!["png","gif","webp"].includes(s)){showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}u.disabled=!0,u.textContent=ServerI18n.t("uploadingStatus");try{var a=new FormData;a.append("name",w),a.append("emojifile",v);var i=await csrfFetch("/admin/emojis/upload",{method:"POST",body:a}),t=await i.json();i.ok?(showToast(t.message||ServerI18n.t("emojiUploadFallback")),k.value="",b.value="",await g()):showToast(t.error||ServerI18n.t("uploadFailed"),!1)}catch(l){console.error("[admin-emojis] upload error:",l),showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{u.disabled=!1,u.textContent=ServerI18n.t("emojisUploadBtnIdle")}}}async function B(k){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("emojisDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteEmoji"),severity:"danger",bodyText:ServerI18n.t("deleteEmojiConfirm").replace("{name}",k),confirmLabel:ServerI18n.t("emojisDeleteConfirm")}))try{var u=await csrfFetch("/admin/emojis/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:k})}),w=await u.json();u.ok?(showToast(w.message||ServerI18n.t("emojiDeleteFallback")),await g()):showToast(w.error||ServerI18n.t("deleteFailed"),!1)}catch(v){console.error("[admin-emojis] delete error:",v),showToast(ServerI18n.t("deleteNetworkError"),!1)}}function x(k){return window.AdminUtils.copyText(k,ServerI18n.t("copiedLabel").replace("{label}",k))}function N(){var k=document.getElementById("assets-grid");if(!(!k||document.getElementById(_))){k.insertAdjacentHTML("beforeend",$());var b=document.getElementById("emojiUploadBtn");b&&b.addEventListener("click",E);var u=document.getElementById("emojiNameInput");u&&u.addEventListener("keydown",function(i){i.key==="Enter"&&(i.preventDefault(),E())});var w=document.getElementById("emojiSearchInput");w&&w.addEventListener("input",P);var v=document.getElementById("emojiGrid");v&&v.addEventListener("click",function(i){var t=i.target.closest(".emoji-copy-btn");if(t){x(t.dataset.label);return}var l=i.target.closest(".emoji-delete-btn");l&&B(l.dataset.name)});var s=document.querySelector("[data-em-dropzone]"),a=document.getElementById("emojiFileInput");s&&a&&(["dragenter","dragover"].forEach(function(i){s.addEventListener(i,function(t){t.preventDefault(),s.classList.add("is-dragover")})}),["dragleave","drop"].forEach(function(i){s.addEventListener(i,function(t){t.preventDefault(),s.classList.remove("is-dragover")})}),s.addEventListener("drop",function(i){var t=i.dataTransfer&&i.dataTransfer.files&&i.dataTransfer.files[0];if(t){var l=new DataTransfer;l.items.add(t),a.files=l.files;var d=document.getElementById("emojiNameInput");if(d&&!d.value){var r=t.name.replace(/\.[a-z0-9]+$/i,"").replace(/[^a-zA-Z0-9_]/g,"_");d.value=r.slice(0,32),d.focus()}s.classList.add("is-dropping"),setTimeout(function(){s.classList.remove("is-dropping")},1200)}})),y(),g()}}document.addEventListener("admin-route-mount",({detail:k})=>{k.route==="assets"&&N()})})()});var Jt=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml,f="sec-stickers",m=["png","gif","webp"],_=".gif,.png,.webp",M="__all__",$=[],A=[],C=M;function q(w){return c(w)}function L(){var w=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,v=w?`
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
    `}function T(w){return w===M?$.length:$.filter(function(v){return v.pack_id===w}).length}function y(){var w=document.getElementById("stickerPackList");if(w){var v='<button type="button" class="admin-stickers-pack'+(C===M?" is-active":"")+'" data-pack="'+M+'"><span class="admin-ui-dot is-success"></span><span class="admin-stickers-pack-name">'+ServerI18n.t("stickersAllPacks")+'</span><span class="admin-stickers-pack-count">'+T(M)+"</span></button>";A.forEach(function(s){var a=s.enabled?"is-success":"is-muted",i="admin-stickers-pack"+(s.id===C?" is-active":""),t=s.id==="default",l=t?"":'<div class="admin-stickers-pack-actions" style="display:flex;gap:4px;flex-wrap:wrap;padding-left:14px"><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="rename" data-pack-id="'+q(s.id)+'" title="'+ServerI18n.t("stickersRenameTitle")+'">\u270E</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="up" data-pack-id="'+q(s.id)+'" title="'+ServerI18n.t("stickersMoveUp")+'">\u2191</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="down" data-pack-id="'+q(s.id)+'" title="'+ServerI18n.t("stickersMoveDown")+'">\u2193</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="toggle" data-pack-id="'+q(s.id)+'" title="'+(s.enabled?ServerI18n.t("stickersDisable"):ServerI18n.t("stickersEnable"))+'">'+ServerI18n.t(s.enabled?"uiOn":"uiOff")+'</button><button type="button" class="admin-ui-chip is-danger admin-sticker-pack-action" data-pack-action="delete" data-pack-id="'+q(s.id)+'" title="'+ServerI18n.t("stickersDeletePackTitle")+'">'+window.AdminUtils.closeIcon+"</button></div>";v+='<div class="'+i+'" data-pack="'+q(s.id)+'" style="display:flex;flex-direction:column;gap:4px"><button type="button" class="admin-stickers-pack-row" data-pack-action="select" data-pack-id="'+q(s.id)+'" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:inherit;text-align:left;padding:0;cursor:pointer;width:100%"><span class="admin-ui-dot '+a+'"></span><span class="admin-stickers-pack-name" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+c(s.name)+'</span><span class="admin-stickers-pack-count">'+T(s.id)+"</span></button>"+l+"</div>"}),w.innerHTML=v}}function g(w){var v=":"+w.name+":";return'<div class="admin-stickers-tile"><img src="'+q(w.url)+'" alt="'+q(v)+'" width="56" height="56" loading="lazy" /><span class="label" title="'+q(v)+'">'+c(v)+"</span>"+(A.length>1?"<label>"+c(ServerI18n.t("stickerMovePack"))+'<select class="admin-ui-input" data-move-sticker="'+q(w.name)+'">'+A.map(s=>'<option value="'+q(s.id)+'"'+(s.id===w.pack_id?" selected":"")+">"+c(s.name)+"</option>").join("")+"</select></label>":"")+'<div class="actions"><button type="button" class="admin-ui-chip sticker-copy-btn" data-label="'+q(v)+'" title="'+q(ServerI18n.t("copyToClipboard"))+'">'+c(ServerI18n.t("copyBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sticker-delete-btn" data-name="'+q(w.name)+'" title="'+q(ServerI18n.t("deleteSticker"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function P(){var w=document.getElementById("stickerGrid"),v=document.getElementById("stickerCount");if(w){var s=document.getElementById("stickerSearchInput"),a=(s&&s.value||"").trim().toLowerCase(),i=$.filter(function(l){return!(C!==M&&l.pack_id!==C||a&&!(l.name||"").toLowerCase().includes(a))});if(i.length===0){w.innerHTML="";var t=window.AdminEmpty.renderCustom({icon:"\u25A6",title:ServerI18n.t("noStickersUploaded"),desc:ServerI18n.t("stickersEmptyDesc")});t.dataset.emptyKind="stickers",t.style.gridColumn="1 / -1",w.appendChild(t),v&&(v.textContent=ServerI18n.t("stickersItemCount",{n:0}));return}w.innerHTML=i.map(g).join(""),v&&(v.textContent=ServerI18n.t("stickersItemCount",{n:i.length}))}}async function E(){var w=document.getElementById("stickerGrid");if(w)try{var[v,s]=await Promise.all([fetch("/stickers",{method:"GET",credentials:"same-origin"}),window.csrfFetch("/admin/stickers/packs",{method:"GET"})]);if(!v.ok)throw new Error("HTTP "+v.status);$=(await v.json()).stickers||[],A=s.ok?(await s.json()).packs||[]:[],C!==M&&!A.some(function(a){return a.id===C})&&(C=M),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("assets","stickers",A.length?ServerI18n.t("tabCountPacks",{n:A.length}):""),y(),P()}catch(a){console.error("[admin-stickers] fetch failed:",a),w.innerHTML='<div class="admin-stickers-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadStickersFailed"))+"</div>"}}async function B(w,v){if(w==="select"){C=v,y(),P();return}if(w==="rename"){var s=A.find(function(I){return I.id===v}),a=prompt(ServerI18n.t("stickersPackNamePrompt"),s?s.name:"");if(!a)return;try{var i=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(v)+"/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a})}),t=await i.json();i.ok?(window.showToast(ServerI18n.t("stickersToastRenamed")),await E()):window.showToast(t.error||ServerI18n.t("stickersToastRenameFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(w==="toggle"){try{var l=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(v)+"/toggle",{method:"POST"});l.ok&&await E()}catch{}return}if(w==="delete"){if(!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeletePackTitle"),subtitle:ServerI18n.t("cfmSubDeletePack"),severity:"danger",body:ServerI18n.t("stickersDeletePackBody"),confirmLabel:ServerI18n.t("stickersDeletePackTitle")}))return;try{var d=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(v),{method:"DELETE"}),r=await d.json();d.ok?(window.showToast(ServerI18n.t("stickersToastPackDeleted")),C===v&&(C=M),await E()):window.showToast(r.error||ServerI18n.t("stickersToastDeleteFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(w==="up"||w==="down"){var e=A.slice().sort(function(I,D){return(I.order||0)-(D.order||0)}),n=e.findIndex(function(I){return I.id===v});if(n<0)return;var o=w==="up"?n-1:n+1;if(o<0||o>=e.length)return;var p=e[n],F=e[o];try{await Promise.all([window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(p.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:F.order||0})}),window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(F.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:p.order||0})})]),await E()}catch{}}}async function x(){var w=prompt(ServerI18n.t("stickersNewPackPrompt"));if(w)try{var v=await window.csrfFetch("/admin/stickers/packs/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:w})}),s=await v.json();v.ok?(window.showToast(ServerI18n.t("stickersToastPackCreated")),C=s.pack&&s.pack.id?s.pack.id:C,await E()):window.showToast(s.error||ServerI18n.t("stickersToastCreateFailed"),!1)}catch{window.showToast("Network error",!1)}}async function N(){var w=document.getElementById("stickerFileInput"),v=document.getElementById("stickerUploadBtn");if(!(!w||!v)){var s=w.files&&w.files[0];if(!s){window.showToast(ServerI18n.t("stickerFileRequired"),!1);return}var a=s.name.split(".").pop().toLowerCase();if(m.indexOf(a)===-1){window.showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}v.disabled=!0;var i=v.textContent;v.textContent=ServerI18n.t("uploadingStatus");try{var t=new FormData;t.append("file",s),C&&C!==M&&t.append("pack_id",C);var l=await window.csrfFetch("/admin/upload_sticker",{method:"POST",body:t}),d=await l.json();l.ok?(window.showToast(d.message||ServerI18n.t("stickerUploadFallback")),w.value="",await E()):window.showToast(d.error||ServerI18n.t("uploadFailed"),!1)}catch(r){console.error("[admin-stickers] upload error:",r),window.showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{v.disabled=!1,v.textContent=i}}}async function k(w){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSticker"),severity:"danger",bodyText:ServerI18n.t("deleteStickerConfirm").replace("{name}",w),confirmLabel:ServerI18n.t("stickersDeleteConfirm")}))try{var s=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(w),{method:"DELETE"}),a=await s.json();s.ok?(window.showToast(a.message||ServerI18n.t("stickerDeleteFallback")),await E()):window.showToast(a.error||ServerI18n.t("deleteFailed"),!1)}catch(i){console.error("[admin-stickers] delete error:",i),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function b(w){return window.AdminUtils.copyText(w,ServerI18n.t("copiedLabel").replace("{label}",w))}function u(){var w=document.getElementById("assets-grid");if(!(!w||document.getElementById(f))){w.insertAdjacentHTML("beforeend",L());var v=document.getElementById("stickerUploadBtn");v&&v.addEventListener("click",N);var s=document.getElementById("stickerPackAddBtn");s&&s.addEventListener("click",x);var a=document.getElementById("stickerSearchInput");a&&a.addEventListener("input",P);var i=document.getElementById("stickerPackList");i&&i.addEventListener("click",function(l){var d=l.target.closest("[data-pack-action]");if(!d){var r=l.target.closest("[data-pack]");r&&B("select",r.dataset.pack);return}var e=d.dataset.packAction,n=d.dataset.packId;e==="select"&&!n&&(n=d.closest("[data-pack]")&&d.closest("[data-pack]").dataset.pack),B(e,n)});var t=document.getElementById("stickerGrid");t&&(t.addEventListener("change",async l=>{let d=l.target.closest("[data-move-sticker]");if(!d||d.disabled)return;d.disabled=!0;let r=d.dataset.moveSticker;try{let e=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(r)+"/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack_id:d.value})});if(!e.ok)throw new Error((await e.json()).error||ServerI18n.t("updateFailed"));window.showToast(ServerI18n.t("stickerPackMoved")),await E()}catch(e){d.value=$.find(n=>n.name===r)?.pack_id||"default",window.showToast(e.message||ServerI18n.t("updateFailed"),!1)}finally{d.disabled=!1}}),t.addEventListener("click",function(l){var d=l.target.closest(".sticker-copy-btn");if(d){b(d.dataset.label);return}var r=l.target.closest(".sticker-delete-btn");r&&k(r.dataset.name)})),E()}}document.addEventListener("admin-route-mount",({detail:w})=>{w.route==="assets"&&u()})})()});var Yt=ge(()=>{(function(){"use strict";let c="sec-extensions-overview",f=window.AdminUtils.escapeHtml,m=15e3,_=[{id:"slido",nameKey:"extSlidoName",version:"\u2014",descKey:"extSlidoDesc",sourceMatch:"slido",install:{steps:[{kind:"download",labelKey:"extSlidoStepDownload"},{kind:"config",labelKey:"extSlidoStepConfig",showOrigin:!0}]},hasLiveStatus:!0},{id:"obs",nameKey:"extObsName",descKey:"extObsDesc",sourceMatch:"obs",install:{steps:[{kind:"download",labelKey:"extObsStepDownload",href:"/static/extensions/danmu_obs_hotkeys.py"},{kind:"text",labelKey:"extObsStepAdd"},{kind:"config",labelKey:"extObsStepConfig",showOrigin:!0},{kind:"text",labelKey:"extObsStepHotkeys"}]}},{id:"discord",nameKey:"extDiscordName",descKey:"extDiscordDesc",sourceMatch:"discord",install:{steps:[{kind:"download",labelKey:"extDiscordStepDownload",href:"/static/extensions/danmu_discord_bridge.py"},{kind:"text",labelKey:"extDiscordStepBot"},{kind:"command",labelKey:"extDiscordStepRun",command:M},{kind:"text",labelKey:"extDiscordStepApprove"}]}},{id:"link",nameKey:"extLinkName",descKey:"extLinkDesc",hasLinkBuilder:!0}];function M(t){return`pip install "discord.py>=2.3"
DISCORD_BOT_TOKEN=\u2026 DANMU_FIRE_TOKEN=\u2026 python danmu_discord_bridge.py --server `+t+" --channel CHANNEL_ID"}let $={fireToken:null,plainToken:null,sources:[],sourcesTimer:0,slidoStatus:null,joinUrl:null},A=["rate_limited","screen_full","no_overlay","rejected","captcha_required","token_invalid","feed_unrecognized","tracking_full","server_unreachable"];function C(t){let l=t&&!t.stale?t.report:null;if(!l&&t&&t.token_rejected)return{tone:"is-error",text:ServerI18n.t("extSlidoErr_token_invalid")};if(!l)return{tone:"",text:ServerI18n.t("extSlidoStatusNone")};if(l.state==="error"){let d=A.includes(l.error)?l.error:"rejected";return{tone:"is-error",text:ServerI18n.t("extSlidoErr_"+d)}}return{tone:"is-live",text:ServerI18n.t("extSlidoStatusWatching",{sent:l.sent||0,queued:l.queued||0,held:l.held||0,blocked:l.blocked||0,skipped:l.late_skipped||0})}}function q(){return`
      <div id="${c}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${y()}
          ${_.map(g).join("")}
        </div>
      </div>`}function L(t){let l=f(ServerI18n.t(t.labelKey));if(t.kind==="download"&&t.href)return`<li><a class="admin-ext-step-link" href="${f(t.href)}" download>${l}</a></li>`;if(t.kind==="download")return`<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${l}</a></li>`;if(t.kind==="command")return`<li>${l}<pre class="admin-ext-step-code admin-ext-step-cmd">${f(t.command(window.location.origin))}</pre></li>`;let d=t.showOrigin?` <code class="admin-ext-step-code">${f(window.location.origin)}</code>`:"";return`<li>${l}${d}</li>`}function T(){return`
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
      </article>`}function g(t){let l=t.install?`<div class="admin-ext-install">
          <ol class="admin-ext-install-steps">
            ${t.install.steps.map(L).join("")}
          </ol>
        </div>`:"",d=t.sourceMatch?'<span class="admin-ext-status-dot is-cold" data-ext-dot></span>':"";return`
      <article class="admin-ext-card is-ready" data-ext="${t.id}">
        <div class="admin-ext-head">
          ${d}
          <div class="admin-ext-title">
            <div class="name">${f(ServerI18n.t(t.nameKey))}</div>
            ${t.version?`<span class="meta" data-ext-version>${f(t.version)}</span>`:""}
          </div>
        </div>
        <p class="admin-ext-desc">${f(ServerI18n.t(t.descKey))}</p>
        ${t.hasLiveStatus?`<p class="admin-ext-live-status" data-slido-status role="status" aria-live="polite">${f(ServerI18n.t("extSlidoStatusNone"))}</p>`:""}
        ${l}
        ${t.hasLinkBuilder?T():""}
      </article>`}function P(t,l,d){let r=new URL(t||window.location.origin+"/"),e=String(l||"").trim().slice(0,12);e&&r.searchParams.set("nick",e);let n=String(d||"").replace(/^#/,"");return/^[0-9a-fA-F]{6}$/.test(n)&&r.searchParams.set("color",n.toLowerCase()),r.toString()}function E(){let t=document.querySelector("[data-ext-link]");if(!t)return;let l=t.querySelector("[data-ext-link-use-color]"),d=t.querySelector("[data-ext-link-color]");d.disabled=!l.checked;let r=$.joinUrl,e=P(r&&r.url,t.querySelector("[data-ext-link-nick]").value,l.checked?d.value:"");t.querySelector("[data-ext-link-url]").textContent=e;let n=t.querySelector("[data-ext-link-warn]"),o=r&&r.source==="unavailable";n.hidden=!o,o&&(n.textContent=r.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:r.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}async function B(){try{let t=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!t.ok)return;let l=await t.json();$.joinUrl={url:l.url,source:l.source,blocked_host:l.blocked_host}}catch{}E()}async function x(){try{let t=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!t.ok)return;$.fireToken=await t.json(),v()}catch{}}async function N(){try{let t=await fetch("/admin/integrations/sources/recent",{credentials:"same-origin"});if(!t.ok)return;let l=await t.json();$.sources=Array.isArray(l.sources)?l.sources:[],s()}catch{}}async function k(){try{let t=await fetch("/admin/integrations/slido/status",{credentials:"same-origin"});if(!t.ok)return;$.slidoStatus=await t.json(),a()}catch{}}function b(){N(),k()}async function u(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let l=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);let d=await l.json();$.fireToken={enabled:d.enabled,prefix:d.prefix,has_token:!0,rotated_at:d.rotated_at},$.plainToken=d.token,v(),window.AdminUtils.copyText(d.token,ServerI18n.t("extToastTokenGenerated"))}catch(l){console.warn("[ext] regen failed:",l),window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function w(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let l=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);$.fireToken=await l.json(),$.plainToken=null,v(),window.showToast&&window.showToast(ServerI18n.t("extToastTokenRevoked"),!0)}catch(l){console.warn("[ext] revoke failed:",l),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function v(){let t=document.querySelector("[data-fire-token-display]"),l=document.querySelector('[data-fire-token-action="copy"]'),d=document.querySelector('[data-fire-token-action="regen"]'),r=document.querySelector('[data-fire-token-action="revoke"]');if(!t)return;let e=$.fireToken;$.plainToken?(t.textContent=$.plainToken,t.classList.add("is-plain")):e&&e.has_token?(t.textContent=ServerI18n.t("extTokenPrefixHint",{prefix:e.prefix||""}),t.classList.remove("is-plain")):(t.textContent=ServerI18n.t("extTokenNotSetHint"),t.classList.remove("is-plain")),l&&(l.disabled=!$.plainToken),d&&(d.textContent=e&&e.has_token?ServerI18n.t("extTokenRegenerateLabel"):ServerI18n.t("firetokenGenerateBtn")),r&&(r.disabled=!(e&&e.has_token))}function s(){let t=new Set($.sources.map(l=>l.source));document.querySelectorAll(".admin-ext-card").forEach(l=>{let d=_.find(n=>n.id===l.dataset.ext);if(!d)return;let r=l.querySelector("[data-ext-dot]");if(!r)return;let e=d.sourceMatch&&t.has(d.sourceMatch);r.classList.toggle("is-live",!!e),r.classList.toggle("is-cold",!e)})}function a(){let t=document.querySelector("[data-slido-status]");if(!t)return;let l=C($.slidoStatus);t.textContent!==l.text&&(t.textContent=l.text),t.classList.toggle("is-live",l.tone==="is-live"),t.classList.toggle("is-error",l.tone==="is-error");let d=$.slidoStatus&&$.slidoStatus.extension,r=t.closest(".admin-ext-card"),e=r&&r.querySelector("[data-ext-download-step]"),n=r&&r.querySelector("[data-ext-download]"),o=r&&r.querySelector("[data-ext-version]");d&&d.download_url&&d.version?(n&&n.getAttribute("href")!==d.download_url&&n.setAttribute("href",d.download_url),e&&e.hidden&&(e.hidden=!1),o&&o.textContent!=="v"+d.version&&(o.textContent="v"+d.version)):e&&!e.hidden&&(e.hidden=!0)}function i(){let t=document.getElementById("settings-grid");if(!t||document.getElementById(c))return;t.insertAdjacentHTML("beforeend",q());let l=document.getElementById(c);l&&l.addEventListener("click",r=>{let e=r.target.closest("[data-fire-token-action]");if(!e)return;let n=e.dataset.fireTokenAction;n==="regen"?u():n==="revoke"?w():n==="copy"&&$.plainToken&&window.AdminUtils.copyText($.plainToken,ServerI18n.t("firetokenToastCopied"))});let d=l&&l.querySelector("[data-ext-link]");d&&(d.addEventListener("input",E),d.addEventListener("change",E),d.querySelector("[data-ext-link-copy]").addEventListener("click",()=>{let r=d.querySelector("[data-ext-link-url]").textContent;window.AdminUtils.copyText(r,ServerI18n.t("extLinkCopied"))}),E(),B()),x(),$.stopPoll||($.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(c)},intervalMs:m,tick:b}))}window.AdminExtensions={slidoStatusView:C,buildViewerLink:P},document.addEventListener("admin-route-mount",({detail:t})=>{t.route==="system"&&t.leaf==="integrations"&&i()})})()});var Qt=ge(()=>{(function(){"use strict";let c="sec-firetoken-overview",f=window.AdminUtils.escapeHtml,m=15e3,_={token:null,plainToken:null,usage24h:[],ceilingPerMin:0,ips:[],audit:[],pollTimer:0};function M(){return`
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
    `}async function $(){await Promise.all([A(),C(),q()])}async function A(){try{let b=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!b.ok)return;_.token=await b.json(),P()}catch{}}async function C(){try{let b=await fetch("/admin/integrations/fire-token/usage",{credentials:"same-origin"});if(!b.ok)return;let u=await b.json();_.usage24h=Array.isArray(u.usage_24h)?u.usage_24h:[],_.ceilingPerMin=Number(u.ceiling_per_min)||0;let w=document.querySelector("[data-ft-ceiling]");w&&(w.textContent=_.ceilingPerMin>0?" \xB7 "+ServerI18n.t("firetokenCeilingPerMin",{n:_.ceilingPerMin}):""),_.ips=Array.isArray(u.ips)?u.ips:[],B(),x(),E()}catch{}}async function q(){try{let b=await fetch("/admin/integrations/fire-token/audit?limit=20",{credentials:"same-origin"});if(!b.ok)return;let u=await b.json();_.audit=Array.isArray(u.events)?u.events:[],N()}catch{}}async function L(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let u=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!u.ok)throw new Error("HTTP "+u.status);let w=await u.json();_.token={enabled:w.enabled,prefix:w.prefix,has_token:!0,rotated_at:w.rotated_at,created_at:w.created_at||w.rotated_at},_.plainToken=w.token,P(),window.AdminUtils.copyText(w.token,ServerI18n.t("firetokenToastGenerated")),q()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function T(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let u=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!u.ok)throw new Error("HTTP "+u.status);_.token=await u.json(),_.plainToken=null,P(),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevoked"),!0),q()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function y(b){if(!b)return"\u2014";let u=Date.now()/1e3-b;return u<60?ServerI18n.t("firetokenJustNow"):u<3600?ServerI18n.t("firetokenMinutesAgo",{n:Math.floor(u/60)}):u<86400?ServerI18n.t("firetokenHoursAgo",{n:Math.floor(u/3600)}):ServerI18n.t("firetokenDaysAgo",{n:Math.floor(u/86400)})}function g(b){if(!b)return"\u2014";try{return new Date(b*1e3).toISOString().replace("T"," ").slice(0,16)}catch{return"\u2014"}}function P(){let b=_.token,u=document.querySelector("[data-ft-token-display]"),w=document.querySelector("[data-ft-status]"),v=document.querySelector('[data-ft-action="copy"]'),s=document.querySelector('[data-ft-action="regen"]'),a=document.querySelector('[data-ft-action="revoke"]'),i=document.querySelector('[data-ft-stat="created"]'),t=document.querySelector('[data-ft-stat="rotated"]'),l=document.getElementById("adminFtCurl");if(u&&(_.plainToken?(u.textContent=_.plainToken,u.classList.add("is-plain")):b&&b.has_token?(u.textContent=(b.prefix||"")+" \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",u.classList.remove("is-plain")):(u.textContent=ServerI18n.t("firetokenNotSetHint"),u.classList.remove("is-plain")),w&&(b&&b.enabled&&b.has_token?(w.textContent=ServerI18n.t("firetokenStatusHealthy"),w.className="admin-ft-status is-good"):b&&b.has_token?(w.textContent=ServerI18n.t("firetokenStatusDisabled"),w.className="admin-ft-status is-warn"):(w.textContent=ServerI18n.t("firetokenStatusUnset"),w.className="admin-ft-status is-muted")),v&&(v.disabled=!_.plainToken),a&&(a.disabled=!(b&&b.has_token)),s&&(s.textContent=b&&b.has_token?ServerI18n.t("firetokenRegenBtn"):ServerI18n.t("firetokenGenerateBtn")),i&&(i.textContent=b?g(b.created_at):"\u2014"),t&&(t.textContent=b?y(b.rotated_at):"\u2014"),l)){let d=_.plainToken?_.plainToken:b&&b.prefix?b.prefix.replace("\u2026","\u2026<full token>"):"<your-token>";l.textContent=`curl -X POST https://${location.host}/fire \\
  -H 'Content-Type: application/json' \\
  -H 'X-Fire-Source: slido' \\
  -H 'X-Fire-Token: ${d}' \\
  -d '{"text":"${ServerI18n.t("firetokenCurlSampleText")}","color":"#7dd3fc","size":48}'`}}function E(){let b=_.usage24h.map(i=>Number(i)||0),u=b.reduce((i,t)=>i+t,0),w=b.length?Math.max(...b):0,v=document.querySelector('[data-ft-stat="hits"]'),s=document.querySelector('[data-ft-stat="peak"]'),a=document.querySelector("[data-ft-peak-meta]");v&&(v.textContent=u.toLocaleString()),s&&(s.textContent=w.toLocaleString()),a&&(a.textContent=ServerI18n.t("firetokenPeakMeta",{peak:w.toLocaleString()}))}function B(){let b=document.getElementById("adminFtChart24h");if(!b)return;let u=_.usage24h.map(a=>Number(a)||0);if(!u.length){b.innerHTML=`<div class="admin-ft-chart-empty">${ServerI18n.t("firetokenNoChartData")}</div>`;return}let w=Math.max(...u),v=(_.ceilingPerMin||0)*60,s=w>0?Math.min(100,v/Math.max(w,v)*100):100;b.innerHTML=`
      <div class="admin-ft-chart-bars">
        ${u.map((a,i)=>{let t=w>0?Math.max(2,a/w*100):2;return`<div class="bar ${w>0&&a===w?"is-peak":""}" style="height:${t}%" title="${i.toString().padStart(2,"0")}:00 \u2014 ${a}"></div>`}).join("")}
      </div>
      <div class="admin-ft-chart-axis">
        ${[0,4,8,12,16,20].map(a=>`<span>${String(a).padStart(2,"0")}:00</span>`).join("")}
      </div>`}function x(){let b=document.getElementById("adminFtIps"),u=document.querySelector("[data-ft-ip-count]");if(!b)return;let w=_.ips||[];if(u&&(u.textContent=w.length?`${w.length} IP`:"\u2014"),!w.length){b.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>`;return}let v=w[0]?.ip;b.innerHTML=w.map((s,a)=>{let i=a===0,t=s.source==="web"&&(s.ua||"").length<8;return`
        <div class="admin-ft-ip-row ${i?"is-top":""}">
          <span class="ip">${f(s.ip||"?")}</span>
          ${i?`<span class="tag is-top">${ServerI18n.t("uiTop")}</span>`:""}
          ${t?'<span class="tag is-warn">\u26A0 UA</span>':""}
          <span class="src">${f(s.source||"\u2014")}</span>
          <span class="cnt">${s.count||0} hits</span>
          <span class="when">${y(s.last_seen)}</span>
        </div>`}).join("")}function N(){let b=document.getElementById("adminFtAudit");if(!b)return;let u=_.audit||[];if(!u.length){b.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>`;return}let w={rotated:ServerI18n.t("firetokenKindRotated"),revoked:ServerI18n.t("firetokenKindRevoked"),toggled:ServerI18n.t("firetokenKindToggled")},v={rotated:"is-rotated",revoked:"is-revoked",toggled:"is-toggled"};b.innerHTML=u.map(s=>{let a=v[s.kind]||"is-info",i=w[s.kind]||s.kind,t=s.meta||{},l=t.prefix?` \xB7 prefix=${f(t.prefix)}`:t.enabled!=null?` \xB7 enabled=${t.enabled}`:"";return`
        <div class="admin-ft-audit-row ${a}">
          <span class="ts">${g(s.ts)}</span>
          <span class="kind">${f(i)}</span>
          <span class="detail">${l}</span>
        </div>`}).join("")}function k(){let b=document.getElementById("settings-grid");if(!b||document.getElementById(c))return;b.insertAdjacentHTML("beforeend",M());let u=document.getElementById(c);u&&u.addEventListener("click",w=>{let v=w.target.closest("[data-ft-action]");if(!v)return;let s=v.dataset.ftAction;s==="regen"?L():s==="revoke"?T():s==="copy"&&_.plainToken&&window.AdminUtils.copyText(_.plainToken,ServerI18n.t("firetokenToastCopied"))}),_.stopPoll||(_.stopPoll=window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:m,tick:$}))}document.addEventListener("admin-route-mount",({detail:b})=>{b.route==="system"&&b.leaf==="firetoken"&&k()})})()});var Xt=ge(()=>{(function(){"use strict";let c="sec-about-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(N){return String(N).replace(/[&<>"']/g,function(k){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[k]})},m="Danmu Fire",_="https://github.com/guan4tou2/danmu-desktop",M=[{n:"Flask",v:"3.x",l:"BSD-3"},{n:"Electron",v:"32.x",l:"MIT"},{n:"Tailwind CSS",v:"3.x",l:"MIT"},{n:"Playwright",v:"1.x",l:"Apache-2.0"},{n:"Werkzeug",v:"3.x",l:"BSD-3"},{n:"websockets",v:"12.x",l:"BSD-3"},{n:"marshmallow",v:"3.x",l:"MIT"}],$="danmu.about.lastUpdateCheck",A={serverStartedAt:0,serverTime:0,appVersion:"\u2014",latestVersion:null,lastCheckedAt:0,isLatest:null};function C(){return`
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
                <div class="admin-about-version-name">${m}</div>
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
              ${M.slice(0,6).map(N=>`
                <div class="admin-about-oss-row">
                  <span class="n">${f(N.n)}</span>
                  <span class="v">${f(N.v)}</span>
                  <span class="l">${f(N.l)}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </div>`}function q(N){if(!N||N<0)return"\u2014";let k=Math.floor(N/86400),b=Math.floor(N%86400/3600),u=Math.floor(N%3600/60);return k>0?`${k}d ${b}h`:b>0?`${b}h ${u}m`:`${u}m`}function L(){let N=document.querySelector("[data-about-tag]"),k=document.querySelector("[data-about-build]"),b=document.querySelector("[data-about-uptime]"),u=document.querySelector("[data-about-update]"),w=document.querySelector("[data-about-checked]"),v=document.querySelector("[data-about-env]"),s=document.querySelector("[data-about-ws-path]");if(N&&(N.textContent=`v${A.appVersion}`),k){let a=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",i="aboutEnv_"+a,t=ServerI18n.t(i);k.textContent=ServerI18n.t("aboutBuildLine",{env:t!==i?t:a}),v&&(v.textContent=t!==i?t:a)}if(b){let a=A.serverStartedAt?A.serverTime-A.serverStartedAt:0;b.textContent=q(a)}if(u&&(A.isLatest===!0?u.textContent=ServerI18n.t("aboutIsLatestYes"):A.isLatest===!1?u.textContent=ServerI18n.t("aboutHasNewVersion",{v:A.latestVersion||""}):u.textContent="\u2014",u.style.color=A.isLatest===!0?"var(--hud-lime)":A.isLatest===!1?"var(--hud-amber)":""),w&&(w.textContent=A.lastCheckedAt?ServerI18n.t("aboutCheckedAgo",{t:T(A.lastCheckedAt)}):ServerI18n.t("aboutNeverChecked")),s){let a=window.DANMU_CONFIG||{};s.textContent=a.wsPath||"/ws"}}function T(N){let k=Number(N)||0;if(!k)return"\u2014";let b=String(k).length>12?k:k*1e3,u=(Date.now()-b)/1e3;return u<60?ServerI18n.t("aboutDeltaSec",{n:Math.floor(u)}):u<3600?ServerI18n.t("aboutDeltaMin",{n:Math.floor(u/60)}):u<86400?ServerI18n.t("aboutDeltaHour",{n:Math.floor(u/3600)}):ServerI18n.t("aboutDeltaDay",{n:Math.floor(u/86400)})}function y(N,k){let b=s=>String(s||"").replace(/^v/i,"").split("-")[0].split(".").map(function(a){return parseInt(a,10)||0}),u=b(N),w=b(k),v=Math.max(u.length,w.length);for(let s=0;s<v;s++){let a=u[s]||0,i=w[s]||0;if(a>i)return!0;if(a<i)return!1}return!1}async function g({silent:N}={}){N||window.showToast&&window.showToast(ServerI18n.t("aboutToastChecking"),!0);try{let k=await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(!k.ok)throw new Error("HTTP "+k.status);let u=((await k.json()).tag_name||"").replace(/^v/i,"");A.latestVersion=u,A.lastCheckedAt=Date.now(),A.isLatest=!y(u,A.appVersion);try{localStorage.setItem($,JSON.stringify({ts:A.lastCheckedAt,latest:u,isLatest:A.isLatest}))}catch{}L(),N||window.showToast&&window.showToast(A.isLatest?ServerI18n.t("aboutToastLatest",{v:A.appVersion}):ServerI18n.t("aboutToastNewVersion",{tag:u}),!0)}catch(k){N||window.showToast&&window.showToast(ServerI18n.t("aboutToastCheckFailed",{msg:k.message||""}),!1)}}function P(){try{let N=localStorage.getItem($);if(!N)return;let k=JSON.parse(N);A.latestVersion=k.latest,A.lastCheckedAt=Number(k.ts)||0,A.isLatest=!!k.isLatest}catch{}}async function E(){try{let N=await fetch("/admin/metrics",{credentials:"same-origin"});if(!N.ok)return;let k=await N.json();A.serverStartedAt=Number(k.server_started_at)||0,A.serverTime=Number(k.server_time)||Date.now()/1e3,L()}catch{}}function B(){let N=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",k=A.serverStartedAt?A.serverTime-A.serverStartedAt:0,b=(navigator.userAgent||"").slice(0,200),u=[`${m} v${A.appVersion}`,`Channel: ${N}`,`Uptime: ${q(k)}`,`User-Agent: ${b}`,`URL: ${location.origin}`].join(`
`);window.AdminUtils.copyText(u,ServerI18n.t("aboutToastCopied"))}function x(){let N=document.getElementById("settings-grid");if(!N||document.getElementById(c))return;N.insertAdjacentHTML("beforeend",C()),A.appVersion=window.DANMU_CONFIG&&(window.DANMU_CONFIG.appVersion||window.DANMU_CONFIG.app_version)||"\u2014",P(),L();let k=document.getElementById(c);k&&k.addEventListener("click",function(b){let u=b.target.closest("[data-about-action]");if(!u)return;let w=u.dataset.aboutAction;w==="copy"?B():w==="check-update"?g({silent:!1}):w==="setup-wizard"?window.AdminSetupWizard&&typeof window.AdminSetupWizard.open=="function"&&window.AdminSetupWizard.open():w==="onboarding"&&window.AdminOnboarding&&typeof window.AdminOnboarding.start=="function"&&(window.AdminOnboarding.reset(),window.AdminOnboarding.start())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",x),x(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:E}))})})()});var Zt=ge(()=>{(function(){"use strict";let c="admin-setup-wizard-root",f="danmu.setupWizard.completed",m=window.AdminUtils&&window.AdminUtils.escapeHtml||function(r){return String(r).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},_=[{id:"server",labelKey:"setupWizardStepServer"},{id:"theme",labelKey:"setupWizardStepTheme"},{id:"moderation",labelKey:"setupWizardStepModeration"},{id:"done",labelKey:"setupWizardStepDone"}],M=[{name:"default",labelKey:"setupWizardThemeDefaultLabel",descriptionKey:"setupWizardThemeDefaultDesc",colors:["#7dd3fc","#e2e8f0","#fbbf24","#86efac"]},{name:"neon",labelKey:"setupWizardThemeNeonLabel",descriptionKey:"setupWizardThemeNeonDesc",colors:["#38bdf8","#fbbf24","#86efac","#f87171"]},{name:"retro",labelKey:"setupWizardThemeRetroLabel",descriptionKey:"setupWizardThemeRetroDesc",colors:["#f97316","#facc15","#fb7185","#60a5fa"]},{name:"cinema",labelKey:"setupWizardThemeCinemaLabel",descriptionKey:"setupWizardThemeCinemaDesc",colors:["#f5d08a","#fef3c7","#94a3b8","#e5e7eb"]}];function $(r){return r?r.label?r.label:r.labelKey?ServerI18n.t(r.labelKey):r.name||r.id||"\u2014":"\u2014"}function A(r){return r?r.descriptionKey?ServerI18n.t(r.descriptionKey):r.description||"":""}let C={open:!1,step:0,themes:M.slice(),activeTheme:M[0].name,selectedTheme:M[0].name,publicUrl:"",publicUrlWarning:"",moderationRules:[{id:"ratelimit",labelKey:"setupWizardModRateLimitLabel",descKey:"setupWizardModRateLimitDesc",route:"moderation/ratelimit"},{id:"words",labelKey:"setupWizardModSensitiveLabel",descKey:"setupWizardModSensitiveDesc",route:"moderation/blacklist"},{id:"bans",labelKey:"setupWizardModFingerprintLabel",descKey:"setupWizardModFingerprintDesc",route:"moderation/bans"}],readiness:null};function q(){C.publicUrl||(C.publicUrl=window.location.origin+"/"),fetch("/admin/qr/public",{credentials:"same-origin"}).then(r=>r.ok?r.json():null).then(r=>{if(!r||!r.url)return;let e=r.url+"/",n="";r.source==="unavailable"&&(n=r.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:r.blocked_host}):ServerI18n.t("joinUrlLocalOnly")),!(e===C.publicUrl&&n===C.publicUrlWarning)&&(C.publicUrl=e,C.publicUrlWarning=n,C.open&&E())}).catch(()=>{})}function L(){let r=(window.location.hash.match(/^#\/(\w[\w-]*)/)||[])[1]||"";r==="setup"&&!C.open?y():r!=="setup"&&C.open&&g({silent:!0})}let T;function y(){C.open||(T=document.activeElement),C.open=!0,C.step=0,q(),document.body.dataset.setupWizardOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",P()),v()),a(),x(),E(),document.querySelector(".admin-setup-close")?.focus({preventScroll:!0})}function g(r){let e=r&&r.silent;C.open=!1,document.body.dataset.setupWizardOpen="";let n=document.getElementById(c);if(n&&n.remove(),T?.isConnected&&T.focus({preventScroll:!0}),T=null,!e&&window.location.hash==="#/setup"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function P(){return`
      <div id="${c}" class="admin-setup-overlay" role="dialog" aria-modal="true" aria-labelledby="setup-wiz-title">
        <div class="admin-setup-modal">
          <header class="admin-setup-head">
            <div class="admin-setup-brand">
              <div class="admin-setup-brand-name">Danmu Fire</div>
              <!-- \u300CSETUP WIZARD \xB7 v5 YELLOW\u300D\u662F\u5167\u90E8\u7248\u672C\u4EE3\u865F\uFF0C\u5C0D\u7B2C\u4E00\u6B21
                   \u6253\u958B\u9019\u500B\u7522\u54C1\u7684\u4EBA\u6C92\u6709\u4EFB\u4F55\u610F\u7FA9\uFF08\u8A2D\u8A08\u7A3F 14\uFF09\u3002 -->
              <div class="admin-setup-brand-sub" id="setup-wiz-title">${ServerI18n.t("setupWizardTitle")}</div>
            </div>
            <button type="button" class="admin-setup-close" data-setup-action="close" aria-label="${m(ServerI18n.t("close"))}">${window.AdminUtils.closeIcon}</button>
          </header>

          <div class="admin-setup-stepbar" data-setup-stepbar>
            ${_.map(function(r,e){return`
                <div class="admin-setup-step" data-step-index="${e}">
                  <span class="bullet">${e+1}</span>
                  <span class="lbl">${m(ServerI18n.t(r.labelKey))}</span>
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
      </div>`}function E(){let r=document.getElementById(c);if(!r)return;r.querySelectorAll(".admin-setup-step").forEach(function(U,z){U.classList.toggle("is-done",z<C.step),U.classList.toggle("is-active",z===C.step),z===C.step?U.setAttribute("aria-current","step"):U.removeAttribute("aria-current")}),r.querySelectorAll(".admin-setup-step-sep").forEach(function(U,z){U.classList.toggle("is-done",z<C.step)});let e=r.querySelector("[data-setup-meta]");e&&(e.textContent=ServerI18n.t("setupWizardStepMeta",{current:C.step+1,total:_.length}));let n=r.querySelector('[data-setup-action="prev"]');n&&(n.disabled=C.step===0);let o=r.querySelector('[data-setup-action="next"]');if(o){let U=_[C.step].id;o.textContent=ServerI18n.t("setupWizardNext")}let p=r.querySelector("[data-setup-foot]");p&&(p.hidden=_[C.step].id==="done");let F=r.querySelector("[data-setup-content]");if(!F)return;let I=_[C.step].id,D=F.contains(document.activeElement)&&document.activeElement.matches("[data-setup-theme]");I==="server"?F.innerHTML=B():I==="moderation"?F.innerHTML=N():I==="theme"?F.innerHTML=u():F.innerHTML=w(),s(I),D&&F.querySelector("[data-setup-theme].is-selected")?.focus({preventScroll:!0}),I==="done"&&F.querySelector("[data-setup-complete-cta]")?.focus()}function B(){let r=C.readiness,e=r?Number(r.overlay_count)||0:null,n=e!==null&&e>0,p=[{ok:!C.publicUrlWarning,title:ServerI18n.t("setupWizardReadyServer"),value:C.publicUrlWarning||C.publicUrl},{ok:n,unknown:e===null,title:ServerI18n.t("setupWizardReadyDisplay"),value:n?ServerI18n.t("setupWizardReadyDisplayOk",{n:e}):ServerI18n.t("setupWizardReadyDisplayNone"),goto:"#/overlay"},{ok:!!(C.activeTheme||C.selectedTheme),title:ServerI18n.t("setupWizardReadyTheme"),value:$(C.themes.filter(function(F){return(F.name||F.id)===(C.selectedTheme||C.activeTheme)})[0]||C.themes[0])},{ok:!1,title:ServerI18n.t("setupWizardReadyViewerTest"),value:ServerI18n.t("setupWizardReadyViewerTestDesc"),goto:"#/viewer"}].map(function(F){let I=F.unknown?"is-unknown":F.ok?"is-done":"is-pending",D=F.unknown?"?":F.ok?"\u2713":"!",U='<span class="admin-setup-ready-title">'+m(F.title)+'</span><span class="admin-setup-ready-value">'+m(F.value||"")+"</span>",z=F.goto?'<a class="admin-setup-ready-go" href="'+F.goto+'" data-setup-goto="'+F.goto+'">'+m(ServerI18n.t("setupWizardModGo"))+'<span aria-hidden="true">\u203A</span></a>':"";return'<div class="admin-setup-ready-row '+I+'"><span class="admin-setup-ready-mark" aria-hidden="true">'+D+"</span>"+U+z+"</div>"}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${m(ServerI18n.t("setupWizardStepServer"))}</h2>
        <p class="admin-setup-step-desc">${m(ServerI18n.t("setupWizardServerDesc"))}</p>
        <div class="admin-setup-ready-list">${p}</div>
      </div>`}async function x(){try{let r=await fetch("/overlay_status",{credentials:"same-origin"});if(!r.ok)throw new Error("HTTP "+r.status);let e=await r.json();C.readiness={overlay_count:Number(e.overlay_count)||0,mode:e.mode||""}}catch{C.readiness=null}C.open&&_[C.step].id==="server"&&E()}function N(){let r=C.moderationRules.map(function(e){return`
        <a class="admin-setup-mod-row" href="#/${e.route}" data-setup-goto="#/${e.route}">
          <span class="admin-setup-mod-body">
            <span class="admin-setup-mod-title">${m(ServerI18n.t(e.labelKey))}</span>
            <span class="admin-setup-mod-desc">${m(ServerI18n.t(e.descKey))}</span>
          </span>
          <span class="admin-setup-mod-go">${m(ServerI18n.t("setupWizardModGo"))}<span aria-hidden="true">\u203A</span></span>
        </a>`}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${m(ServerI18n.t("setupWizardStepModeration"))}</h2>
        <p class="admin-setup-step-desc">${m(ServerI18n.t("setupWizardModerationDesc"))}</p>
        <div class="admin-setup-mod-list">${r}</div>
      </div>`}let k=["default","neon","retro","cinema"];function b(){let r={};return(C.themes||[]).forEach(function(e){r[e.name||e.id]=e}),k.map(function(e){let n=M.filter(function(p){return p.name===e})[0],o=r[e];return n?{name:e,label:o&&o.label,labelKey:n.labelKey,descriptionKey:n.descriptionKey,colors:n.colors}:o}).filter(Boolean)}function u(){let r=b();return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardThemeStepTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardThemeDesc")}</p>
        <div class="admin-setup-theme-grid">
          ${r.map(function(e){let n=e.name||e.id||"",o=(C.selectedTheme||C.activeTheme)===n,p=(e.colors||[]).slice(0,4);return`
              <button type="button" class="admin-setup-theme-card${o?" is-selected":""}" aria-pressed="${o}" data-setup-theme="${m(n)}">
                ${o?'<span class="admin-setup-theme-check">\u2713</span>':""}
                <div class="admin-setup-theme-swatch">
                  ${p.map(function(F,I){let D=["+1",ServerI18n.t("setupWizardThemeSwatchLaugh"),"\u{1F525}","\u2728"];return`<span class="admin-setup-theme-swatch-token" style="color:${m(F)};font-size:${10+I*2}px;text-shadow:0 0 6px ${m(F)}66;">${D[I]||"\xB7"}</span>`}).join("")}
                </div>
                <div class="admin-setup-theme-name">${m($(e))}</div>
                <div class="admin-setup-theme-sub">${m(A(e))}</div>
              </button>`}).join("")}
        </div>
      </div>`}function w(){let r=(function(){for(let e=0;e<C.themes.length;e+=1){let n=C.themes[e];if((n.name||n.id)===(C.selectedTheme||C.activeTheme))return $(n)}return C.selectedTheme||C.activeTheme||"\u2014"})();return`
      <div class="admin-setup-step-pad admin-setup-done">
        <div class="admin-setup-done-icon">\u2713</div>
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardDoneTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardDoneDesc")}</p>
        <div class="admin-setup-done-summary">
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepServer")}</span><span class="v">${m(C.publicUrlWarning||C.publicUrl)}</span></div>
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepTheme")}</span><span class="v">${m(r)}</span></div>
        </div>
        <div class="admin-setup-done-next">
          <a class="admin-setup-done-link" href="#/moderation" data-setup-goto="#/moderation">${m(ServerI18n.t("setupWizardStepModeration"))}<span aria-hidden="true">\u203A</span></a>
          <a class="admin-setup-done-link" href="#/overlay" data-setup-goto="#/overlay">${m(ServerI18n.t("adminRouteTitle_overlay"))}<span aria-hidden="true">\u203A</span></a>
        </div>
        <button type="button" class="admin-setup-done-cta" data-setup-complete-cta>${ServerI18n.t("setupWizardEnterConsole")}</button>
      </div>`}function v(){let r=document.getElementById(c);r&&(r.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),g();return}if(e.key!=="Tab")return;let n=[...r.querySelectorAll("button:enabled, a[href], input:enabled, select:enabled")].filter(F=>F.getClientRects().length&&F.tabIndex>=0),o=n[0],p=n[n.length-1];(e.shiftKey&&e.target===o||!e.shiftKey&&e.target===p)&&(e.preventDefault(),(e.shiftKey?p:o).focus())}),r.addEventListener("click",function(e){if(e.target===r){g();return}let n=e.target.closest("[data-setup-action]");if(n){if(n.dataset.setupAction==="close"){g();return}if(n.dataset.setupAction==="prev"&&C.step>0){C.step-=1,E();return}n.dataset.setupAction==="next"&&t()}}))}function s(r){let e=document.getElementById(c);if(e){if(r==="moderation"||r==="done"||r==="server"){if(e.querySelectorAll("[data-setup-goto]").forEach(function(n){n.addEventListener("click",function(){g();let o=n.dataset.setupGoto;o&&(window.location.hash=o)})}),r==="done"){let n=e.querySelector("[data-setup-complete-cta]");n&&n.addEventListener("click",l)}return}if(r==="theme"){e.querySelectorAll("[data-setup-theme]").forEach(function(n){n.addEventListener("click",function(){C.selectedTheme=n.dataset.setupTheme||C.selectedTheme,E()})});return}}}async function a(){try{let r=await fetch("/admin/themes",{credentials:"same-origin"});if(!r.ok)return;let e=await r.json(),n=Array.isArray(e.themes)?e.themes:[];if(!n.length)return;C.themes=n.map(function(o){return{name:o.name||o.id||"",label:o.label||o.display_name||o.name||"",description:o.description||"",colors:o.preview_colors||o.colors||o.palette||M[0].colors}}),C.activeTheme=e.active||C.themes[0]&&C.themes[0].name||C.activeTheme,C.selectedTheme||(C.selectedTheme=C.activeTheme),C.open&&_[C.step].id==="theme"&&E()}catch{}}async function i(){if(!C.selectedTheme||C.selectedTheme===C.activeTheme)return!0;try{let r=await window.csrfFetch("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:C.selectedTheme})});if(!r.ok)throw new Error("HTTP "+r.status);return C.activeTheme=C.selectedTheme,window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplied"),!0),!0}catch{return window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplyFailed"),!1),!1}}async function t(){if(!(_[C.step].id==="theme"&&!await i())){if(C.step<_.length-1){C.step+=1,E();return}l()}}function l(){try{localStorage.setItem(f,"1")}catch{}window.showToast&&window.showToast(ServerI18n.t("setupWizardToastComplete"),!0),g()}window.AdminSetupWizard={open:function(){try{history.replaceState(null,"","#/setup")}catch{}y()},close:function(){g()},isCompleted:function(){try{return!!localStorage.getItem(f)}catch{return!1}},__setCapabilityForTest:function(){}};function d(){window.addEventListener("hashchange",L),L()}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&d()})})()});var en=ge(()=>{(function(){"use strict";let c="sec-poll-deepdive-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(E){return String(E).replace(/[&<>"']/g,function(B){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[B]})},m=null;function _(){return`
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
      </div>`}function M(E){if(E.innerHTML="",!window.AdminEmpty){E.innerHTML='<div class="admin-pdd-loading">'+ServerI18n.t("pollDeepdiveEmptyTitle")+"</div>";return}let B=window.AdminEmpty.renderCustom({icon:"\u25CC",title:ServerI18n.t("pollDeepdiveEmptyTitle"),desc:ServerI18n.t("pollDeepdiveEmptyDesc"),actionLabel:ServerI18n.t("pollDeepdiveEmptyActionLabel"),action:()=>{location.hash="#/polls"}});B.classList.add("lg:col-span-2"),B.dataset.emptyKind="poll-deepdive",E.appendChild(B)}let $=["var(--color-ink-success)","var(--color-ink-accent)","var(--color-ink-warning)","var(--color-danger)"];function A(E){return E?new Date(E*1e3).toLocaleTimeString(window.ServerI18n&&ServerI18n.dateLocale&&ServerI18n.dateLocale()||void 0,{hour:"2-digit",minute:"2-digit"}):""}function C(E){if(!E||E.length<2)return"";let B=Math.max.apply(null,E.map(function(u){return u.n}).concat([1])),x=100,N=32,k=x/(E.length-1),b=E.map(function(u,w){let v=(w*k).toFixed(2),s=(N-u.n/B*(N-2)-1).toFixed(2);return v+","+s});return'<svg class="admin-pdd-timeline-svg" viewBox="0 0 '+x+" "+N+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+b.join(" ")+'" /></svg>'}function q(E){let B=E.state||(E.active?"active":"ended"),x=E.question||"\u2014",N=Array.isArray(E.options)?E.options:[],k=function(r){return Number(r.votes!=null?r.votes:r.count)||0},b=N.reduce(function(r,e){return r+k(e)},0),u=B==="active"?ServerI18n.t("pollDeepdiveStateActive"):ServerI18n.t("pollDeepdiveStateEnded",{time:A(E.ended_at)}),w=(function(){let r=Number(E.started_at)||0;if(!r)return"\u2014";let e=B==="active"?Date.now()/1e3:Number(E.ended_at)||r,n=Math.max(0,Math.floor(e-r));return Math.floor(n/60)+":"+String(n%60).padStart(2,"0")})(),v=Number(window._lastOverlayCount)||0,s=v>0?Math.round(b/v*100)+"%":"\u2014",a=v>0?ServerI18n.t("pollDeepdiveParticipationSub",{total:b,audience:v}):ServerI18n.t("pollDeepdiveParticipationUnknown"),i=(function(){let r=Array.isArray(E.questions)?E.questions:[],e=0;for(let n of r)e+=Number(n.duplicate_attempts)||0;return r.length||(e=Number(E.duplicate_attempts)||0),e})(),t=N.map(function(r,e){let n=k(r),o=b>0?n/b*100:0,p=$[e%$.length];return`
        <div class="admin-pdd-row">
          <div class="admin-pdd-row-head">
            <span class="lbl">${f(r.label||r.text||r.key||ServerI18n.t("pollDeepdiveOptionFallbackLabel",{n:e+1}))}</span>
            <span class="votes">${n} \xB7 ${o.toFixed(0)}%</span>
          </div>
          <div class="admin-pdd-row-bar">
            <div class="admin-pdd-row-fill" style="width:${o.toFixed(2)}%;background:${p}"></div>
          </div>
        </div>`}).join(""),l=Array.isArray(E.vote_timeline)?E.vote_timeline:[],d=l.length>=2?C(l):'<div class="admin-pdd-timeline-empty">'+ServerI18n.t("pollDeepdiveTimelineTooShort")+"</div>";return`
      <div class="admin-pdd-main">
        <article class="admin-pdd-card admin-pdd-header">
          <a class="admin-pdd-back" href="#/polls">\u2039 ${ServerI18n.t("adminNavPolls")}</a>
          <div class="admin-pdd-question">${f(x)}</div>
          <div class="admin-pdd-state">${f(u)}</div>
          <div class="admin-pdd-headactions">
            <button type="button" class="admin-ui-action" data-pdd-action="export-csv">${ServerI18n.t("pollDeepdiveExportCsvBtn")}</button>
            <button type="button" class="admin-ui-action is-primary" data-pdd-action="push">${ServerI18n.t("pollDeepdivePushBtn")}</button>
          </div>
        </article>

        <div class="admin-pdd-kpis">
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiTotalVotes")}</div><div class="v">${b}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiParticipation")}</div><div class="v">${s}</div><div class="sub">${f(a)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuration")}</div><div class="v">${f(w)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuplicates")}</div><div class="v">${i}</div><div class="sub">${ServerI18n.t("pollDeepdiveKpiDuplicatesSub")}</div></div>
        </div>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecDistribution")}</div>
          <div class="admin-pdd-rows">
            ${N.length?t:'<div class="admin-pdd-empty-rows">'+ServerI18n.t("pollDeepdiveNoOptions")+"</div>"}
          </div>
        </article>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecTimeline")}</div>
          <div class="admin-pdd-timeline">${d}</div>
        </article>
      </div>`}function L(){let E=document.querySelector("[data-pdd-grid]");if(E){if(!m||!m.poll_id){M(E);return}E.innerHTML=q(m)}}async function T(){try{let E=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!E.ok)return;m=await E.json(),L()}catch{}}function y(){if(!m||!Array.isArray(m.options)){window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastNoData"),!1);return}let E=[["option_label","votes","percentage"]],B=m.options.reduce(function(u,w){return u+(Number(w.votes!=null?w.votes:w.count)||0)},0);m.options.forEach(function(u,w){let v=Number(u.votes!=null?u.votes:u.count)||0,s=B>0?(v/B*100).toFixed(2):"0.00";E.push([u.label||"option_"+(w+1),v,s])});let x=E.map(function(u){return u.map(window.AdminUtils.csvCell).join(",")}).join(`
`),N=new Blob([x],{type:"text/csv;charset=utf-8"}),k=URL.createObjectURL(N),b=document.createElement("a");b.href=k,b.download="poll-"+(m.poll_id||"current")+".csv",document.body.appendChild(b),b.click(),document.body.removeChild(b),setTimeout(function(){URL.revokeObjectURL(k)},1e3),window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastCsvExported"),!0)}async function g(){try{let E=await window.csrfFetch("/admin/poll/broadcast",{method:"POST"});if(!E.ok)throw new Error("HTTP "+E.status);window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushDone"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushFailed"),!1)}}function P(){let E=document.getElementById("settings-grid");if(!E||document.getElementById(c))return;E.insertAdjacentHTML("beforeend",_());let B=document.getElementById(c);B&&B.addEventListener("click",function(x){let N=x.target.closest("[data-pdd-action]");N&&(N.dataset.pddAction==="export-csv"?y():N.dataset.pddAction==="push"&&g())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",P),P(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:5e3,tick:T}))})})()});var tn=ge(()=>{(function(){"use strict";let c="admin-message-drawer-root",m=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},_={open:!1,entry:null,fingerprintRecord:null,sameFpEntries:[]},M=null;function $(a){let i=a.detail&&a.detail.entry;i&&(_.open||(M=document.activeElement),_.entry=i,A(),i.data&&i.data.fingerprint&&T(i.data.fingerprint),y(i))}function A(){_.open=!0,document.body.dataset.messageDrawerOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",g()),P()),E();let a=document.querySelector("#"+c+" .admin-msgd-v4__close")||document.querySelector("#"+c+" button");if(a)try{a.focus({preventScroll:!0})}catch{}}function C(){_.open=!1,document.body.dataset.messageDrawerOpen="";let a=document.getElementById(c);if(a&&a.remove(),M&&typeof M.focus=="function"&&document.contains(M))try{M.focus({preventScroll:!0})}catch{}M=null}function q(a){if(!_.open)return;if(a.key==="Escape"){C();return}let i=document.activeElement,t=i?(i.tagName||"").toLowerCase():"";if(!(i&&(i.isContentEditable||t==="input"||t==="textarea"||t==="select"))){if(a.key==="ArrowLeft"||a.key==="k"){L(-1),a.preventDefault();return}if(a.key==="ArrowRight"||a.key==="j"){L(1),a.preventDefault();return}}}function L(a){if(!_.entry)return;let i=[];if(window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(i=window.AdminLiveFeed.getEntries()),!i.length)return;let t=i.findIndex(function(r){return r.id===_.entry.id});if(t<0)return;let l=t+-a;if(l<0||l>=i.length){window.showToast&&window.showToast(a<0?ServerI18n.t("msgDrawerNavAtNewest"):ServerI18n.t("msgDrawerNavAtOldest"),!1);return}let d=i[l];_.entry=d,_.fingerprintRecord=null,y(d),E(),d.data&&d.data.fingerprint&&T(d.data.fingerprint)}async function T(a){try{let i=await fetch("/admin/fingerprints?limit=500",{credentials:"same-origin"});if(!i.ok)return;let t=await i.json(),d=(Array.isArray(t.records)?t.records:[]).find(function(r){return r.fingerprint===a});_.fingerprintRecord=d||null,E()}catch{}}function y(a){let i=a.data&&a.data.fingerprint;if(!i){_.sameFpEntries=[];return}let t=[];window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(t=window.AdminLiveFeed.getEntries()),_.sameFpEntries=t.filter(function(l){return(l.data&&l.data.fingerprint||l.fingerprint||"")===i}).slice(0,8)}function g(){return`
      <div id="${c}" class="admin-msgd-overlay" role="dialog" aria-modal="true" aria-labelledby="msgd-title">
        <div class="admin-msgd-backdrop" data-msgd-action="close"></div>
        <aside class="admin-msgd-drawer" data-msgd-body></aside>
      </div>`}function P(){let a=document.getElementById(c);a&&a.addEventListener("click",function(i){let t=i.target.closest("[data-msgd-action]");if(!t)return;i.stopPropagation();let l=t.dataset.msgdAction;l==="close"?C():l==="ban-fp"?b():l==="ban-fp-quick"?k():l==="recall-msg"?w():l==="blacklist-kw"?v():l==="reply"?s():l==="prev"?L(-1):l==="next"&&L(1)})}function E(){let a=document.getElementById(c);if(!a)return;let i=a.querySelector("[data-msgd-body]");i&&(i.innerHTML=B())}function B(){let a=_.entry;if(!a)return`<div class="admin-msgd-empty">${ServerI18n.t("msgDrawerEmptyState")}</div>`;let i=a.data||{},t=i.fingerprint||"\u2014",l=t==="\u2014"?"\u2014":t.slice(0,8),d=t==="\u2014"?"\u2014":t.slice(0,12),r=a.ts?x(a.ts):"\u2014",e=i.nickname||ServerI18n.t("msgDrawerAnonymous"),n=_.fingerprintRecord||{},o=Number(n.message_count)||0,p=Number(n.violation_count)||0,F=_.sameFpEntries||[],I=F.length?Math.round(F.reduce((U,z)=>U+((z.data||z).text||"").length,0)/F.length):(i.text||"").length,D=0;for(let U=0;U<t.length;U++)D=D*31+t.charCodeAt(U)&65535;return D=D%360,`
      <header class="admin-msgd-v4__topbar">
        <span class="admin-msgd-v4__spacer"></span>
        <button type="button" class="admin-msgd-v4__close" data-msgd-action="close" title="${ServerI18n.t("msgDrawerCloseTitle")}">${window.AdminUtils.closeIcon}</button>
      </header>

      <div class="admin-msgd-v4__header">
        <span class="admin-msgd-v4__avatar" style="background: oklch(0.65 0.18 ${D})">${m((e||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-msgd-v4__id">
          <div class="admin-msgd-v4__nick">@${m(e)}</div>
          <div class="admin-msgd-v4__fp">fp:${m(d)}</div>
        </div>
        <span class="admin-msgd-v4__ts">${m(r)}</span>
      </div>

      <div class="admin-msgd-v4__body">${m(i.text||"")}</div>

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
          <div><div class="k">${ServerI18n.t("msgDrawerStatTotalMessages")}</div><div class="v">${o||F.length}</div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatAvgLength")}</div><div class="v dim">${I}<span class="u">${ServerI18n.t("msgDrawerCharUnit")}</span></div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatSensitiveHits")}</div><div class="v ${p>0?"warn":"good"}">${p}</div></div>
        </div>
        <div class="admin-msgd-v4__sender-meta">
          IP \xB7 ${m(i.ip||"\u2014")}<br/>
          UA \xB7 ${m(i.user_agent||i.ua||"\u2014")}
        </div>
      </section>

      <section class="admin-msgd-v4__section">
        <!-- D-4 i18n: same deferred EN\xB7\u4E2D\u6587 bilingual monolabel pattern as
             SENDER PROFILE above \u2014 left untouched. -->
        <div class="admin-msgd-v4__seclabel">${ServerI18n.t("msgDrawerSecModeration")}</div>
        <div class="admin-msgd-v4__mod-buttons">
          <button type="button" class="admin-msgd-v4__modbtn is-ban" data-msgd-action="ban-fp" ${t==="\u2014"?"disabled":""}>${m(ServerI18n.t("msgdBanFpBtn"))}</button>
          <!-- 2026-10-29\uFF1A\u539F\u672C\u9019\u88E1\u662F\u300C\u975C\u97F3\u6307\u7D0B\u300D\uFF0B\u300C\u25D1 Mask\u300D\u5169\u9846\u3002
               \u975C\u97F3\u8207\u5C01\u7981\u6253\u7684\u662F\u540C\u4E00\u652F API\uFF08\u540C\u4E00\u500B\u6C38\u4E45\u6548\u679C\uFF09\uFF0C\u800C Mask \u5176\u5BE6\u662F
               \u628A\u6574\u53E5\u6587\u672C\u52A0\u9032\u9ED1\u540D\u55AE\u2014\u2014\u5169\u9846\u90FD\u5728\u627F\u8AFE\u4E00\u500B\u4E0D\u5B58\u5728\u7684\u9078\u9805\u3002
               \u63DB\u6210\u771F\u7684\u505A\u5F97\u5230\u7684\u4E8B\uFF1A\u628A\u9019\u4E00\u5247\u5F9E\u5927\u87A2\u5E55\u64A4\u4E0B\u3002 -->
          <button type="button" class="admin-msgd-v4__modbtn is-mask" data-msgd-action="recall-msg" ${i.message_id?"":"disabled"}>${m(ServerI18n.t("lfRecallBtn"))}</button>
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
    `}function x(a){try{let i=new Date(a),t=String(i.getHours()).padStart(2,"0"),l=String(i.getMinutes()).padStart(2,"0"),d=String(i.getSeconds()).padStart(2,"0");return t+":"+l+":"+d}catch{return"\u2014"}}function N(a){let i;if(typeof a=="number")i=a*1e3;else if(typeof a=="string")i=new Date(a).getTime();else return"\u2014";if(!i)return"\u2014";let t=(Date.now()-i)/1e3;return t<60?ServerI18n.t("msgDrawerSecAgo",{n:Math.floor(t)}):t<3600?ServerI18n.t("msgDrawerMinAgo",{n:Math.floor(t/60)}):t<86400?ServerI18n.t("msgDrawerHourAgo",{n:Math.floor(t/3600)}):ServerI18n.t("msgDrawerDayAgo",{n:Math.floor(t/86400)})}async function k(a,i,t){let l=_.entry&&_.entry.data&&_.entry.data.fingerprint;if(!l)return;let d=parseInt(i||0,10)||0,r=await window.AdminModeration.applyFingerprintBan(l,{seconds:d,reason:a});if(!r.ok){window.showToast&&window.showToast(ServerI18n.t("msgDrawerBanFailed",{msg:r.error||""}),!1);return}let e=t||(d>0?ServerI18n.t("msgDrawerSecondsLabel",{n:d}):ServerI18n.t("msgDrawerPermanent"));window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:l.slice(0,8),label:e}),!0),C()}async function b(){let a=_.entry&&_.entry.data||{},i=a.fingerprint||"\u2014";if(i==="\u2014")return;let t=await window.AdminModeration.chooseFingerprintBan({fp:i,nick:a.nickname||ServerI18n.t("msgDrawerAnonymous"),meta:"IP \xB7 "+(a.ip||"\u2014")+" \xB7 "+(a.user_agent||a.ua||"\u2014")});if(t)return k(t.reason,t.seconds,t.label)}function u(){}async function w(){let a=_.entry,i=a&&a.data&&a.data.message_id;if(!i)return;if(!(await window.AdminModeration.recall(i)).ok){window.showToast&&window.showToast(ServerI18n.t("lfRecallFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("lfRecallDone"),!0),C()}async function v(){let a=_.entry&&_.entry.data&&_.entry.data.text;if(!a)return;await window.AdminModeration.blockKeyword(a)&&C()}async function s(){let a=document.querySelector("[data-msgd-reply]"),i=a?a.value.trim():"";if(i)try{let t=await window.csrfFetch("/admin/broadcast/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:i})});if(!t.ok)throw new Error("HTTP "+t.status);window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplySent"),!0),a&&(a.value="")}catch(t){window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplyFailed",{msg:t.message||""}),!1)}}window.AdminMessageDrawer={open:function(a){document.dispatchEvent(new CustomEvent("admin:message-detail-open",{detail:{entry:a}}))},close:C},document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(document.addEventListener("admin:message-detail-open",$),document.addEventListener("keydown",q))})})()});var nn=ge(()=>{(function(){"use strict";let c="danmu.notifications.read",f="danmu.notifications.archived",m=window.AdminUtils&&window.AdminUtils.escapeHtml||function(r){return String(r).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},_={items:[],refreshTimer:0};function M(r){try{let e=localStorage.getItem(r);if(!e)return new Set;let n=JSON.parse(e);return new Set(Array.isArray(n)?n:[])}catch{return new Set}}function $(r,e){try{localStorage.setItem(r,JSON.stringify(Array.from(e)))}catch{}}function A(r){let e=M(c);e.add(r),$(c,e)}async function C(){let r=[q().catch(function(){return[]}),y().catch(function(){return[]}),g().catch(function(){return[]}),P().catch(function(){return[]})],n=(await Promise.all(r)).flat();n.sort(function(o,p){return(p.ts||0)-(o.ts||0)}),_.items=n,k(),w()&&b()}async function q(){let r=await fetch("/admin/integrations/fire-token/audit",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json();return(Array.isArray(e.events)?e.events:[]).map(function(o,p){let F=(Number(o.ts)||0)*1e3,I="tok-"+(o.ts||p)+"-"+(o.kind||"x"),D=o.kind||"?",U="info",z=ServerI18n.t("notifTitleFireTokenEvent");if(D==="rotated")U="info",z=ServerI18n.t("notifTitleFireTokenRotated");else if(D==="revoked")U="warn",z=ServerI18n.t("notifTitleFireTokenRevoked");else if(D==="toggled"){let se=o.meta&&o.meta.enabled;U=se?"good":"warn",z=ServerI18n.t("notifTitleFireTokenToggled",{state:se?ServerI18n.t("notifStateEnabled"):ServerI18n.t("notifStateDisabled")})}return{id:I,sev:U,src:"Fire Token",ts:F,title:z,desc:ServerI18n.t("notifDescEventType",{kind:D})+(o.meta?" \xB7 "+JSON.stringify(o.meta):""),raw:o}})}function L(r){let e=typeof r=="string"?r:JSON.stringify(r||""),n=5381;for(let o=0;o<e.length;o++)n=(n<<5)+n+e.charCodeAt(o)>>>0;return n.toString(36)}function T(r,e,n){return r+(e.id?String(e.id):n)}async function y(){let r=await fetch("/admin/filters/events",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json();return(Array.isArray(e.events)?e.events:[]).map(function(o,p){let F=(Number(o.ts)||0)*1e3,I="flt-"+(o.ts||0)+"-"+(o.seq!=null?"s"+o.seq:(o.action||"x")+"-"+L([o.rule_id,o.text_excerpt])),D=o.action||"match";return{id:I,sev:D==="drop"?"warn":"info",src:"Moderation",ts:F,title:ServerI18n.t("notifTitleFilterHit",{action:D}),desc:ServerI18n.t("notifDescFilterHit",{rule:o.rule_id||"?",text:(o.text_excerpt||"").slice(0,60)}),raw:o}})}async function g(){let r=await fetch("/admin/audit?source=webhooks&limit=100",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json();return(Array.isArray(e.events)?e.events:[]).map(function(o,p){let F=(Number(o.ts)||0)*1e3,I=String(o.kind||"?");return{id:T("wh-",o,(o.ts||0)+"-"+I+"-"+L([o.actor,o.meta])),sev:I==="unregister"?"warn":"info",src:"Webhooks",ts:F,title:ServerI18n.t("notifTitleWebhookEvent",{kind:I}),desc:ServerI18n.t("notifDescWebhookEvent",{actor:o.actor||"system"})+(o.meta?" \xB7 "+JSON.stringify(o.meta):""),raw:o}})}async function P(){let r=await fetch("/admin/audit?limit=120",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json(),n=Array.isArray(e.events)?e.events:[],o=new Set(["auth","broadcast","system","session","sessions"]);return n.filter(function(p){return o.has(String(p.source||""))?!(String(p.source)==="auth"&&(p.kind==="login"||p.kind==="logout")):!1}).map(function(p){let F=(Number(p.ts)||0)*1e3,I=String(p.kind||"?"),D=T("sys-",p,(p.ts||0)+"-"+(p.source||"x")+"-"+I+"-"+L([p.actor,p.meta])),U=I==="login_failed"?"warn":"info",z=p.source==="broadcast"&&I==="mode_changed"?p.meta?.to:null;return{id:D,sev:U,src:"System",ts:F,title:z==="live"?ServerI18n.t("uiDisplayEnabled"):z==="standby"?ServerI18n.t("uiDisplayOff"):ServerI18n.t("notifTitleSystemEvent",{kind:I}),desc:ServerI18n.t("notifDescSystemEvent",{source:p.source||"?",actor:p.actor||"system"}),raw:p}})}let E="admin-notif-panel",B={Moderation:{key:"adminNavModeration",hash:"#/moderation"},Webhooks:{key:"adminNavIntegrations",hash:"#/system/webhooks"},"Fire Token":{key:"adminNavIntegrations",hash:"#/system/integrations"},System:{key:"adminNavSystem",hash:"#/events"}};function x(r){let e=B[r];return e?ServerI18n.t(e.key):r}function N(){let r=M(c),e=M(f);return _.items.filter(n=>!r.has(n.id)&&!e.has(n.id))}function k(){let r=document.querySelector("[data-notif-badge]");if(!r)return;let e=N().length;r.textContent=e>99?"99+":String(e),r.hidden=e===0}function b(){let r=document.getElementById(E);if(!r)return;let e=r.contains(document.activeElement)?document.activeElement:null,n=N().slice(0,20),o=n.length?n.map(p=>{let F=B[p.src];return'<li class="admin-notif__item" data-sev="'+m(p.sev)+'"><div class="admin-notif__text">'+m(p.title)+'</div><div class="admin-notif__meta">'+m(x(p.src))+" \xB7 "+m(u(p.ts))+"</div>"+(F?'<button type="button" class="admin-notif__action" data-notif-go="'+m(F.hash)+'" data-notif-id="'+m(p.id)+'">'+m(ServerI18n.t("notifViewBtn"))+"</button>":"")+"</li>"}).join(""):'<li class="admin-notif__empty">'+m(ServerI18n.t("notifEmpty"))+"</li>";r.innerHTML='<div class="admin-notif__head"><span class="admin-notif__title">'+m(ServerI18n.t("adminRouteTitle_notifications"))+'</span><button type="button" class="admin-notif__readall" data-notif-readall>'+m(ServerI18n.t("notifMarkAllRead"))+'</button></div><ul class="admin-notif__list">'+o+"</ul>",e&&(Array.from(r.querySelectorAll("[data-notif-id]")).find(F=>F.dataset.notifId===e.dataset.notifId)||r.querySelector("[data-notif-readall]")).focus({preventScroll:!0})}function u(r){if(!r)return"\u2014";let e=(Date.now()-r)/1e3;return e<60?ServerI18n.t("notifTimeSecAgo",{n:Math.floor(e)}):e<3600?ServerI18n.t("notifTimeMinAgo",{n:Math.floor(e/60)}):e<86400?ServerI18n.t("notifTimeHourAgo",{n:Math.floor(e/3600)}):ServerI18n.t("notifTimeDayAgo",{n:Math.floor(e/86400)})}function w(){let r=document.getElementById(E);return!!r&&!r.hidden}function v(){let r=document.getElementById(E);r&&(b(),r.hidden=!1,document.getElementById("admin-notif-bell")?.setAttribute("aria-expanded","true"),r.querySelector("[data-notif-readall]").focus({preventScroll:!0}),_.refreshTimer||(_.refreshTimer=setInterval(C,3e4)))}function s(){(location.hash||"").replace(/^#\/?/,"").split("/")[0]==="notifications"&&v()}function a(){let r=document.getElementById(E),e=document.getElementById("admin-notif-bell");e?.setAttribute("aria-expanded","false"),r?.contains(document.activeElement)&&e?.focus({preventScroll:!0}),r&&(r.hidden=!0),_.refreshTimer&&(clearInterval(_.refreshTimer),_.refreshTimer=0)}function i(){w()?a():v()}function t(){let r=document.querySelector(".admin-dash-topbar-actions");if(!r||document.getElementById("admin-notif-bell"))return;let e=document.createElement("button");if(e.id="admin-notif-bell",e.type="button",e.className="admin-dash-search is-icon-only admin-notif-bell",e.setAttribute("aria-haspopup","dialog"),e.setAttribute("aria-controls",E),e.setAttribute("aria-expanded",String(w())),e.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),e.title=ServerI18n.t("adminRouteTitle_notifications"),e.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10a6.5 6.5 0 0 1 13 0c0 4 2 5 2 7h-17c0-2 2-3 2-7ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1.5"/></svg><span class="admin-notif-bell__badge" data-notif-badge hidden>0</span>',r.insertBefore(e,r.firstChild),!document.getElementById(E)){let n=document.createElement("div");n.id=E,n.className="admin-notif",n.setAttribute("role","dialog"),n.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),n.hidden=!0,document.body.appendChild(n)}k(),s()}function l(){document.addEventListener("click",r=>{if(r.target.closest("#admin-notif-bell")){r.preventDefault(),i();return}let e=r.target.closest("[data-notif-go]");if(e){A(e.dataset.notifId),a(),location.hash=e.dataset.notifGo,k();return}if(r.target.closest("[data-notif-readall]")){N().forEach(n=>A(n.id)),b(),k();return}w()&&!r.target.closest("#"+E)&&a()}),document.addEventListener("keydown",r=>{r.key==="Escape"&&w()&&a()}),window.addEventListener("hashchange",s),s()}function d(){t(),C()}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(t).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),l(),d()})})()});var an=ge(()=>{(function(){"use strict";let c="sec-audit-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},m={auth:{labelKey:"auditSrc_auth"},fire_token:{label:"Fire Token"},broadcast:{labelKey:"adminRouteTitle_overlay"},moderation:{labelKey:"adminRouteTitle_moderation"},session:{labelKey:"auditSrc_session"}},_={events:[],filterActor:"all",filterSeverity:"all"};function M(){return`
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
      </div>`}function $(s){if(!s)return"\u2014";try{let a=new Date(Number(s)*1e3),i=String(a.getHours()).padStart(2,"0"),t=String(a.getMinutes()).padStart(2,"0"),l=String(a.getSeconds()).padStart(2,"0");return`${i}:${t}:${l}`}catch{return"\u2014"}}function A(s){let a=String(s.action||s.kind||"").toLowerCase();return/(block|ban|revoke|delete|kick|reject|drop)/.test(a)?"danger":/(fail|error|timeout|warn|rate|deny|denied|limit)/.test(a)?"warn":"info"}function C(s){return s==="danger"?"var(--hud-crimson, #f87171)":s==="warn"?"var(--hud-amber, #fbbf24)":"var(--color-text-muted, #94a3b8)"}function q(s){return _.filterActor==="all"||String(s.actor||"").toLowerCase()===_.filterActor}function L(s){return _.filterSeverity==="all"||A(s)===_.filterSeverity}function T(){return _.events.filter(function(s){return q(s)&&L(s)})}function y(s){let a=s&&s.meta&&typeof s.meta=="object"?s.meta:{};return a.target||a.keyword||a.fp||a.fingerprint||a.name||a.mode||a.session||a.hook_id||s.target||""}function g(s,a){let i=s!=null,t=a!=null;if(!i&&!t)return"";let l=i?f(JSON.stringify(s)):"",d=t?f(JSON.stringify(a)):"";return i?`<span class="admin-audit-diff"><span class="admin-audit-diff-b">${l}</span> \u2192 <span class="admin-audit-diff-a">${d}</span></span>`:`<span class="admin-audit-diff"><span class="admin-audit-diff-a">${d}</span></span>`}function P(s){let a=s&&s.meta&&typeof s.meta=="object"?s.meta:{},i=[];s.detail&&i.push(`<span>${f(String(s.detail))}</span>`);let t=g(s.before,s.after);t&&i.push(t);let l=Object.assign({},a);if(["target","keyword","fp","fingerprint","name","mode","session","hook_id"].forEach(function(r){delete l[r]}),Object.keys(l).length&&i.push(`<code class="admin-ui-code admin-audit-meta-extra">${f(JSON.stringify(l))}</code>`),!i.length){let r=m[s.source],e=r&&(r.labelKey?ServerI18n.t(r.labelKey):r.label)||s.source||ServerI18n.t("auditActor_system");i.push(`<span>${f(String(e))}</span>`)}return i.join(" ")}function E(s){let a="auditActor_"+s,i=ServerI18n.t(a);return i!==a?i:s}function B(s){return s==="admin"?"admin-ui-pill admin-audit-row-pill is-admin":s==="system"?"admin-ui-pill admin-audit-row-pill":"admin-ui-pill admin-audit-row-pill is-generic"}function x(){let s=document.querySelector("[data-audit-rows]");if(!s)return;let a=T();if(!a.length){s.innerHTML=`<div class="admin-audit-empty">${ServerI18n.t("auditNoMatch")}</div>`;return}s.innerHTML=a.map(function(i){let t=A(i),l=C(t),d=String(i.actor||"system"),r=y(i);return`
        <div class="admin-ui-timeline-row admin-audit-timeline-row" data-severity="${t}">
          <div class="admin-ui-stamp admin-audit-cell-stamp">
            <span class="admin-ui-time admin-audit-ts">${f($(i.ts))}</span>
            <span class="admin-ui-dot admin-audit-sev-dot" style="background:${l};box-shadow:0 0 6px ${l}"></span>
          </div>
          <div class="admin-ui-row-body admin-audit-cell-body">
            <div class="admin-ui-row-head admin-audit-row-head">
              <span class="${B(d)}">${f(E(d))}</span>
              <span class="admin-ui-row-action admin-audit-event-action">${f(String(i.action||i.kind||"\u2014"))}</span>
              ${r?`<span class="admin-ui-target admin-audit-target">\u2192 ${f(String(r))}</span>`:""}
            </div>
            <div class="admin-ui-row-detail admin-audit-row-detail">${P(i)}</div>
          </div>
        </div>`}).join("")}function N(){let s=document.querySelector("[data-audit-summary]");if(!s)return;let a=T().length,i=_.filterActor==="all"?ServerI18n.t("auditAllRoles"):E(_.filterActor),t={info:"uiLevelInfo",warn:"uiLevelWarn",danger:"uiLevelDanger"},l=_.filterSeverity==="all"?ServerI18n.t("auditAllLevels"):ServerI18n.t(t[_.filterSeverity]||"auditAllLevels");s.textContent=ServerI18n.t("auditSummaryLine",{n:a,actor:i,sev:l})}function k(){document.querySelectorAll("[data-audit-actor-filter]").forEach(function(s){s.classList.toggle("is-active",s.dataset.auditActorFilter===_.filterActor)}),document.querySelectorAll("[data-audit-severity-filter]").forEach(function(s){s.classList.toggle("is-active",s.dataset.auditSeverityFilter===_.filterSeverity)})}async function b(){try{let s=await fetch("/admin/audit?limit=200",{credentials:"same-origin"});if(!s.ok)return;let a=await s.json(),i=Array.isArray(a.events)?a.events.slice():[];i.sort(function(t,l){return Number(l.ts||0)-Number(t.ts||0)}),_.events=i,k(),x(),N()}catch{}}function u(){let s=T();if(!s.length){window.showToast&&window.showToast(ServerI18n.t("auditNothingToExport"),!1);return}let a=new Blob([JSON.stringify(s,null,2)],{type:"application/json;charset=utf-8"}),i=URL.createObjectURL(a),t=document.createElement("a");t.href=i,t.download="audit-"+new Date().toISOString().slice(0,10)+".json",document.body.appendChild(t),t.click(),document.body.removeChild(t),setTimeout(function(){URL.revokeObjectURL(i)},1e3),window.showToast&&window.showToast(ServerI18n.t("auditToastExported",{n:s.length}),!0)}function w(){let s=document.getElementById(c);s&&s.addEventListener("click",function(a){let i=a.target.closest("[data-audit-actor-filter]");if(i){_.filterActor=i.dataset.auditActorFilter||"all",k(),x(),N();return}let t=a.target.closest("[data-audit-severity-filter]");if(t){let l=t.dataset.auditSeverityFilter||"all";_.filterSeverity=_.filterSeverity===l?"all":l,k(),x(),N();return}if(a.target.closest("[data-audit-export]")){u();return}a.target.closest("[data-audit-refresh]")&&b()})}function v(){let s=document.getElementById("settings-grid");!s||document.getElementById(c)||(s.insertAdjacentHTML("beforeend",M()),w())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",v),v(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:b}))})})()});var sn=ge(()=>{(function(){"use strict";let c="sec-audience-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(e){return String(e).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},m=["#38bdf8","#fbbf24","#86efac","#f87171","#94a3b8","#64748b","#334155","#1e293b"],_=20,M={records:[],filter:"all",shown:_,search:"",sort:"msgs",selectedFp:null,detailMessages:[],detailLoading:!1};function $(e){if(!e)return m[0];let n=0;for(let o=0;o<e.length;o++)n=n*31+e.charCodeAt(o)>>>0;return m[n%m.length]}function A(e){if(!e)return"\u2014";let n=typeof e=="number"?e*1e3:new Date(e).getTime();if(!n)return"\u2014";let o=Math.max(0,(Date.now()-n)/1e3);return o<60?Math.floor(o)+"s":o<3600?Math.floor(o/60)+"m":o<86400?Math.floor(o/3600)+"h":Math.floor(o/86400)+"d"}function C(e){return e==="blocked"||e==="high"?"is-danger":e==="mid"?"is-warn":"is-success"}function q(){return`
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
      </div>`}function L(){let e=M.search.trim().toLowerCase(),n=M.records.slice();return e&&(n=n.filter(function(o){return String(o.nickname||"").toLowerCase().indexOf(e)!==-1||String(o.hash||"").toLowerCase().indexOf(e)!==-1})),n.sort(function(o,p){return M.sort==="last_seen"?(Number(p.last_seen)||0)-(Number(o.last_seen)||0):(Number(p.msgs)||0)-(Number(o.msgs)||0)}),M.filter==="all"?n:M.filter==="flagged"?n.filter(function(o){return o.state==="flagged"||o.state==="blocked"}):M.filter==="extension"?n.filter(function(o){return o.fingerprint&&(o.fingerprint.indexOf("slido")===0||o.fingerprint.indexOf("ext_")===0)}):n}function T(){let e=document.querySelector("[data-aud-stats]");if(!e)return;let n=M.records,o=n.length,p=n.filter(function(U){return U.state==="flagged"}).length,F=n.filter(function(U){return U.state==="blocked"}).length,I=n.reduce(function(U,z){return U+(Number(z.msgs)||0)},0),D=n.filter(function(U){let z=U.last_seen;if(!z)return!1;let se=typeof z=="number"?z*1e3:new Date(z).getTime();return(Date.now()-se)/1e3<300}).length;e.innerHTML=`
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatCurrentFp")}</div><div class="v">${o}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatActive5min")}</div><div class="v" style="color: var(--color-ink-success)">${D}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatTotalMsgs")}</div><div class="v" style="color: var(--color-ink-accent)">${I}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatFlagged")}</div><div class="v" style="color: var(--color-ink-warning)">${p}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatBlocked")}</div><div class="v" style="color: var(--color-ink-error)">${F}</div></div>`}function y(){let e=document.querySelector("[data-aud-filters]");if(!e)return;let n=M.records.length,o=M.records.filter(function(p){return p.state==="flagged"||p.state==="blocked"}).length;e.innerHTML=`
      <button type="button" class="admin-ui-chip admin-aud-filter ${M.filter==="all"?"is-active":""}" data-aud-filter="all">${ServerI18n.t("audienceFilterAll",{n})}</button>
      <button type="button" class="admin-ui-chip admin-aud-filter ${M.filter==="flagged"?"is-active":""}" data-aud-filter="flagged">${ServerI18n.t("audienceFilterFlagged",{n:o})}</button>`}let g="__anon__";function P(e){let n=(e.nickname||"").trim();return!n||n==="\u533F\u540D"}function E(e){let n=e.hash||e.fingerprint||"";return n?n.length>9?n.slice(0,4)+"\u2026"+n.slice(-4):n:"\u2014"}function B(){let e=[],n=[];return L().forEach(function(o){P(o)?n.push(o):e.push(o)}),n.length&&e.push({_anonGroup:!0,_count:n.length,fingerprint:g,msgs:n.reduce(function(o,p){return o+(Number(p.msgs)||0)},0),blocked:n.reduce(function(o,p){return o+(Number(p.blocked)||0)},0),last_seen:Math.max.apply(null,n.map(function(o){return o.last_seen||0})),state:n.some(function(o){return o.state==="blocked"})?"blocked":"active"}),e}function x(){let e=document.querySelector("[data-aud-list]"),n=document.querySelector("[data-aud-summary]");if(!e)return;let o=B(),p=Math.min(o.length,M.shown);if(n&&(n.textContent=ServerI18n.t("audienceShownOfTotal",{n:p,total:o.length})),o.length===0){e.innerHTML="";let U=window.AdminEmpty.render("audience");U.dataset.emptyKind="audience",e.appendChild(U);return}let F=`
      <div class="admin-aud-row admin-aud-row--head">
        <span class="col col-avatar"></span>
        <span class="col col-nick">${ServerI18n.t("audienceColViewer")}</span>
        <span class="col col-fp">${ServerI18n.t("audienceColDeviceId")}</span>
        <span class="col col-msgs">${ServerI18n.t("audienceColMsgs")}</span>
        <span class="col col-blocked">${ServerI18n.t("audienceColBlocked")}</span>
        <span class="col col-seen">${ServerI18n.t("audienceColLastSeen")}</span>
        <span class="col col-actions"></span>
      </div>`,I=o.slice(0,p).map(function(U){let z=U.fingerprint||"\u2014",se=U.state==="blocked",G=U._anonGroup?ServerI18n.t("audienceAnonymous"):(U.nickname||"").trim(),R=U._anonGroup?"?":G.slice(0,1),h=$(z);return`
        <div class="admin-aud-row${M.selectedFp===z?" is-selected":""}" data-aud-row data-aud-fp="${f(z)}">
          <span class="col col-avatar">
            <span class="avatar" style="background:${h}">${f(R)}</span>
          </span>
          <span class="col col-nick">
            <span class="nick">${f(G)}</span>
            ${U._anonGroup?`<span class="admin-aud-count">${ServerI18n.t("audienceAnonCount",{n:U._count})}</span>`:""}
            ${se&&!U._anonGroup?`<span class="admin-aud-blockedtag">${ServerI18n.t("audienceBlockedTag")}</span>`:""}
          </span>
          <span class="col col-fp">${U._anonGroup?"\u2014":f(E(U))}</span>
          <span class="col col-msgs">${Number(U.msgs)||0}</span>
          <span class="col col-blocked">${Number(U.blocked)||0}</span>
          <span class="col col-seen">${f(A(U.last_seen))}</span>
          <span class="col col-actions">
            ${U._anonGroup?"":`<button type="button" class="admin-ui-action is-danger admin-aud-action" data-aud-action="ban" data-aud-fp="${f(z)}">${ServerI18n.t("audienceBanBtn")}</button>`}
          </span>
        </div>`}).join(""),D=o.length>p?`<button type="button" class="admin-aud-more" data-aud-action="more">${ServerI18n.t("audienceLoadMore")}</button>`:"";e.innerHTML=F+I+D}function N(e){return e&&M.records.find(function(n){return n.fingerprint===e})||null}function k(e){if(!e)return{level:"normal",color:"var(--hud-lime)",label:"NORMAL",rules:[]};let n=[],o=Number(e.msgs)||0,p=e.fingerprint||"";e.state==="blocked"&&n.push(ServerI18n.t("audienceRuleBlocked")),e.state==="flagged"&&n.push(ServerI18n.t("audienceRuleFlagged")),o>=25?n.push(ServerI18n.t("audienceRuleMsgOver",{n:o})):o>=15&&n.push(ServerI18n.t("audienceRuleMsgNear",{n:o}));let F=M.records.filter(function(z){return z.ip&&e.ip&&z.ip===e.ip}).length;F>=3&&n.push(ServerI18n.t("audienceRuleSameIp",{n:F})),(p.indexOf("slido")===0||p.indexOf("ext_")===0)&&n.push(ServerI18n.t("audienceRuleBridge")),(e.nickname==="\u533F\u540D"||!e.nickname)&&n.push(ServerI18n.t("audienceRuleNoNick"));let I="normal",D="var(--hud-lime)",U="NORMAL";return e.state==="blocked"?(I="blocked",D="var(--hud-crimson)",U="BLOCKED"):e.state==="flagged"||o>=25?(I="high",D="var(--hud-crimson)",U="HIGH RISK"):(o>=15||F>=3)&&(I="mid",D="var(--hud-amber)",U="MID"),{level:I,color:D,label:U,rules:n}}async function b(e){M.detailLoading=!0;try{let n=await fetch("/admin/history?hours=1&limit=200",{credentials:"same-origin"});if(!n.ok){M.detailMessages=[];return}let o=await n.json(),p=Array.isArray(o.records)?o.records:[],F=Date.now()-300*1e3;M.detailMessages=p.filter(function(I){return(I.fingerprint||"")!==e?!1:(I.timestamp?new Date(I.timestamp).getTime():0)>=F}).slice(0,8)}catch{M.detailMessages=[]}finally{M.detailLoading=!1}}function u(){let e=document.querySelector("[data-aud-detail]");if(!e)return;let n=M.selectedFp;if(!n){e.hidden=!0,e.innerHTML="";return}let o=N(n);if(!o){M.selectedFp=null,e.hidden=!0;return}e.hidden=!1;let p=k(o);e.dataset.riskLevel=p.level;let F=$(n),I=!o.nickname||o.nickname==="\u533F\u540D",D=I?ServerI18n.t("audienceAnonymous"):o.nickname,U=I?"?":D.slice(0,1),z="fp:"+(n||"").slice(0,8),se=p.rules.length?p.rules.map(function(R){return"<li>"+f(R)+"</li>"}).join(""):'<li class="ok">'+ServerI18n.t("audienceNoFlags")+"</li>",G="";M.detailLoading?G='<div class="admin-aud-detail-loading">'+ServerI18n.t("audienceDetailLoadingMsgs")+"</div>":M.detailMessages.length===0?G='<div class="admin-aud-detail-empty">'+ServerI18n.t("audienceDetailNoMsgs")+"</div>":G=M.detailMessages.map(function(R){let h=R.muted?"MASKED":R.banned?"BLOCKED":"SHOWN",S=R.muted?"var(--hud-amber)":R.banned?"var(--hud-crimson)":"var(--hud-lime)",K=R.timestamp?new Date(R.timestamp).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014";return'<div class="admin-aud-detail-msg"><span class="ts">'+f(K)+'</span><span class="m">'+f(R.text||"")+'</span><span class="s" style="color:'+S+'">'+h+"</span></div>"}).join(""),e.innerHTML='<div class="admin-aud-detail-head"><span class="admin-ui-pill admin-aud-risk-pill '+C(p.level)+'">'+f(p.label)+'</span><button type="button" class="admin-ui-action admin-aud-detail-close" data-aud-action="close-detail" aria-label="'+ServerI18n.t("audienceCloseAria")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-aud-detail-id"><span class="avatar" style="background:'+F+'">'+f(U)+'</span><div><div class="nick">'+f(D)+'</div><div class="fp">'+f(z)+'</div></div></div><div class="admin-aud-detail-flag" data-risk="'+p.level+'"><div class="hd">'+ServerI18n.t("audienceFlagHeader",{n:p.rules.length})+"</div><ul>"+se+'</ul></div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailMsgsLabel")+'</div><div class="admin-aud-detail-messages">'+G+'</div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailActionsLabel")+'</div><div class="admin-aud-detail-actions"><button type="button" class="admin-ui-action is-danger is-block admin-aud-detail-action" data-aud-action="detail-ban" data-aud-fp="'+f(n)+'">'+ServerI18n.t("audienceActionBanFp")+"</button>"+(o.is_kicked?'<button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="unkick" data-aud-fp="'+f(n)+'">'+ServerI18n.t("audienceActionUnkick")+"</button>":'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="kick" data-aud-fp="'+f(n)+'">'+ServerI18n.t("audienceActionKick")+"</button>")+'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="flag" data-aud-fp="'+f(n)+'" data-aud-flagged="'+(o.is_flagged?"true":"false")+'">'+(o.is_flagged?ServerI18n.t("audienceActionUnflag"):ServerI18n.t("audienceActionFlag"))+'</button><button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="detail-safe" data-aud-fp="'+f(n)+'">'+ServerI18n.t("audienceActionSafe")+"</button></div>"}function w(e){M.selectedFp=e,M.detailMessages=[],u(),b(e).then(u)}async function v(){try{let e=await fetch("/admin/audience/list?limit=500",{credentials:"same-origin"});if(!e.ok)return;let n=await e.json();M.records=Array.isArray(n.entries)?n.entries:[],M.serverStats=n&&n.stats||null,T(),y(),x(),M.selectedFp&&u()}catch{}}async function s(e,n,o){if(e)try{let p=await window.csrfFetch("/admin/audience/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e,flagged:!!n,note:o||""})});if(!p.ok)throw new Error("HTTP "+p.status);window.showToast&&window.showToast(n?ServerI18n.t("audienceToastFlagged",{fp:e.slice(0,8)}):ServerI18n.t("audienceToastUnflagged",{fp:e.slice(0,8)}),!0),v()}catch(p){window.showToast&&window.showToast(ServerI18n.t("audienceToastFlagFailed",{msg:p.message||""}),!1)}}async function a(e,n){if(!e||e==="\u2014")return;let o=n??(window.prompt(ServerI18n.t("audienceKickPrompt",{fp:e.slice(0,8)}),"")||"");if(o!==null)try{let p=await window.csrfFetch("/admin/audience/kick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e,reason:o})});if(!p.ok)throw new Error("HTTP "+p.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastKicked",{fp:e.slice(0,8)}),!0),v()}catch(p){window.showToast&&window.showToast(ServerI18n.t("audienceToastKickFailed",{msg:p.message||""}),!1)}}async function i(e){if(!(!e||!await window.HudConfirm?.open({icon:"\u21A9",title:ServerI18n.t("audienceUnkickTitle"),subtitle:ServerI18n.t("cfmSubUnkick"),severity:"warn",body:ServerI18n.t("audienceUnkickBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+f(e.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceUnkickTitle")})))try{let o=await window.csrfFetch("/admin/audience/unkick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e})});if(!o.ok)throw new Error("HTTP "+o.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkicked"),!0),v()}catch(o){window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkickFailed",{msg:o.message||""}),!1)}}async function t(e){if(!(!e||e==="\u2014"))try{let n=await fetch("/admin/filters/list",{credentials:"same-origin"});if(!n.ok)throw new Error("HTTP "+n.status);let o=await n.json(),F=(Array.isArray(o.rules)?o.rules:[]).filter(function(z){return z&&z.type==="fingerprint"&&z.pattern===e}),I=N(e),D=0;if(I&&I.is_kicked||((await fetch("/admin/mod/bans/list",{credentials:"same-origin"}).then(function(G){return G.ok?G.json():{bans:[]}}).catch(function(){return{bans:[]}})).bans||[]).some(function(G){return G.target_kind==="fingerprint"&&G.target===e&&G.status==="active"})&&(await window.csrfFetch("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:e,reason:"marked safe"})}).catch(function(){return{ok:!1}})).ok&&(D=1),F.length===0&&!D){window.showToast&&window.showToast(ServerI18n.t("audienceToastNoRules"),!0);return}let U=0;for(let z of F)(await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:z.rule_id||z.id})}).catch(function(){return{ok:!1}})).ok&&(U+=1);window.showToast&&window.showToast(ServerI18n.t("audienceToastRulesCleared",{n:U+D,fp:e.slice(0,8)}),!0),v()}catch(n){window.showToast&&window.showToast(ServerI18n.t("audienceToastClearFailed",{msg:n.message||""}),!1)}}async function l(e){if(!e||e==="\u2014")return;let n=N(e),o=await window.AdminModeration.chooseFingerprintBan({fp:e,nick:n&&n.nickname?n.nickname:ServerI18n.t("audienceAnonymous"),permanentOnly:!!(n&&n.is_kicked)});if(!o)return;let p=await window.AdminModeration.applyFingerprintBan(e,o);if(!p.ok){window.showToast&&window.showToast(ServerI18n.t("audienceToastBanFailed",{msg:p.error||""}),!1);return}window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:e.slice(0,8),label:o.label}),!0),v()}function d(){let e=document.getElementById(c);e&&(e.addEventListener("input",function(n){let o=n.target.closest("[data-aud-search]");o&&(M.search=o.value||"",M.shown=_,x())}),e.addEventListener("change",function(n){let o=n.target.closest("[data-aud-sort]");o&&(M.sort=o.value,x())}),e.addEventListener("click",function(n){let o=n.target.closest("[data-aud-filter]");if(o){M.filter=o.dataset.audFilter,M.shown=_,y(),x();return}let p=n.target.closest("[data-aud-action='ban']");if(p){n.stopPropagation(),l(p.dataset.audFp);return}if(n.target.closest("[data-aud-action='refresh']")){v();return}if(n.target.closest("[data-aud-action='more']")){M.shown+=_,x();return}if(n.target.closest("[data-aud-action='close-detail']")){M.selectedFp=null,u();return}let U=n.target.closest("[data-aud-action='detail-ban']");if(U){l(U.dataset.audFp);return}let z=n.target.closest("[data-aud-action='detail-safe']");if(z){t(z.dataset.audFp);return}let se=n.target.closest("[data-aud-action='flag']");if(se){n.stopPropagation(),s(se.dataset.audFp,se.dataset.audFlagged!=="true");return}let G=n.target.closest("[data-aud-action='kick']");if(G){n.stopPropagation(),a(G.dataset.audFp);return}let R=n.target.closest("[data-aud-action='unkick']");if(R){n.stopPropagation(),i(R.dataset.audFp);return}let h=n.target.closest("[data-aud-row]");if(!(h&&h.dataset.audFp===g)&&h&&!n.target.closest("button")){w(h.dataset.audFp);return}}))}function r(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",q()),d())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",r),r(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:15e3,tick:v}))})})()});var on=ge(()=>{(function(){"use strict";let c=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],f={ArrowUp:"\u25B2",ArrowDown:"\u25BC",ArrowLeft:"\u25C0",ArrowRight:"\u25B6",b:"B",a:"A"},m=2500,_=0,M=0,$=null;function A(){if($)return $;let y=document.createElement("div");return y.className="admin-konami-hud",y.setAttribute("aria-hidden","true"),y.innerHTML=`
      <div class="admin-konami-hud-label">Konami</div>
      <div class="admin-konami-hud-keys"></div>
      <div class="admin-konami-hud-progress"></div>
    `,document.body.appendChild(y),$=y,y}function C(){if(_===0){$&&$.classList.remove("is-on");return}let y=A();y.classList.add("is-on");let g=y.querySelector(".admin-konami-hud-keys");g&&(g.innerHTML=c.map((E,B)=>`<span class="admin-konami-hud-key ${B<_?"is-filled":""}">${f[E]}</span>`).join(""));let P=y.querySelector(".admin-konami-hud-progress");if(P){let E=Math.round(_/c.length*100);P.style.width=E+"%"}}function q(y){_=0,M&&(clearTimeout(M),M=0),y||C()}function L(){M&&clearTimeout(M),M=setTimeout(()=>q(),m)}async function T(){try{let y=await window.csrfFetch("/admin/konami/trigger",{method:"POST"});if(!y.ok)throw new Error("HTTP "+y.status);window.showToast&&window.showToast(ServerI18n.t("konamiToastFired"),!0)}catch(y){console.warn("[konami] trigger failed:",y&&y.message),window.showToast&&window.showToast(ServerI18n.t("konamiToastFailed"),!1)}}document.addEventListener("keydown",y=>{let g=y.target;if(g&&(g.tagName==="INPUT"||g.tagName==="TEXTAREA"||g.isContentEditable))return;let P=c[_];if(!(y.key===P||P==="b"&&y.key.toLowerCase()==="b"||P==="a"&&y.key.toLowerCase()==="a")){_=y.key===c[0]?1:0,C(),_>0?L():M&&(clearTimeout(M),M=0);return}if(_++,C(),_>=c.length){q(!0),T();return}L()}),window.AdminKonami={trigger:T}})()});var rn=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function f(t){return t==="default"?`<span class="hud-pill is-default">${ServerI18n.t("fontTypeDefault")}</span>`:t==="enabled"?`<span class="hud-pill is-lime">${ServerI18n.t("fontsPillOn")}</span>`:t==="system"?`<span class="hud-pill">${ServerI18n.t("fontsPillSystem")}</span>`:`<span class="hud-pill">${ServerI18n.t("fontsPillOff")}</span>`}function m(){let t=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,l=t?'<input type="file" id="adminFontFileInput" accept=".ttf,.otf,.woff2" class="hidden" />':"";return`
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
                ${t?`<label for="adminFontFileInput" class="admin-ui-action admin-font-upload-action" style="cursor:pointer" title="${c(ServerI18n.t("uploadFont"))}">${ServerI18n.t("uploadFont")}</label>${l}`:""}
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
    `}var _=null,M=[];function $(t,l){var d=document.getElementById("adminFontEmptyStateHost");if(!d)return;if((t||[]).some(n=>n.type==="uploaded")){d.innerHTML="";return}d.innerHTML="";var e=window.AdminEmpty.renderCustom({icon:"\u2302",title:ServerI18n.t("fontsEmptyTitle"),desc:ServerI18n.t("fontsEmptyDesc"),actionLabel:l?"\u21EA "+ServerI18n.t("uploadFont"):void 0,action:function(){var n=document.getElementById("adminFontFileInput");n&&n.click()},extra:ServerI18n.t("fontsSupportedFormats")+" \xB7 WOFF2 \xB7 WOFF \xB7 TTF \xB7 OTF"});e.dataset.emptyKind="fonts",d.appendChild(e)}function A(t,l){let d=t.weight||"\u2014",r=t.sizeLabel||"\u2014",e=t.foundry==="System"||!t.foundry&&t.type==="system"?ServerI18n.t("fontsFoundrySystem"):t.foundry||(t.type==="default"?"Google / Noto":ServerI18n.t("fontsFoundryUploaded")),n=String(t.format||"").toUpperCase()==="SYS"?ServerI18n.t("fontsFoundrySystem"):t.format||"\u2014",o=t.status||t.type,p=`font-family: "${c(t.name)}", sans-serif;`,F=f(o),I=[];if(l){if(o!=="default"&&I.push(`<button class="admin-font-default-btn admin-ui-action" data-name="${c(t.name)}">${ServerI18n.t("fontsSetDefaultBtn")}</button>`),o!=="default"){let D=o==="enabled"||o==="system",U=D?ServerI18n.t("fontsToggleOff"):ServerI18n.t("fontsToggleOn");I.push(`<button class="admin-font-toggle-btn admin-ui-action" data-name="${c(t.name)}" data-enabled="${D?"true":"false"}">${U}</button>`)}t.type==="uploaded"&&(I.push(`<button class="admin-font-subset-btn admin-ui-action" data-name="${c(t.name)}" title="${c(ServerI18n.t("fontsSubsetBtnTitle"))}">${ServerI18n.t("fontsSubsetBtn")}</button>`),I.push(`<button class="admin-font-delete-btn admin-ui-action is-danger" data-name="${c(t.name)}">${c(ServerI18n.t("deleteBtn"))}</button>`))}return`<div class="hud-table-row" data-font="${c(t.name)}"><div class="min-w-0"><div style="font-size:16px;color:var(--color-text-strong);${p}" class="truncate">${c(t.name)}</div><div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;font-family:var(--font-mono)">${ServerI18n.t("fontsRowSample")}</div>`+(I.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${I.join("")}</div>`:"")+`</div><span style="font-size:13px;color:var(--color-text-strong)">${c(e)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">${c(d)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong)">${c(r)}</span><span class="hud-pill" style="text-transform:uppercase;justify-self:start">${c(n)}</span><div style="text-align:right">${F}</div></div>`}let C=null,q={latin:{label:"Latin",glyphs:"224",estSize:"48 KB"},latin_ext:{label:"Latin Ext",glyphs:"608",estSize:"120 KB"},cjk_common:{labelKey:"fontsSubsetLabelCjkCommon",glyphs:"20,992",estSize:"1.8 MB"},cjk_full:{labelKey:"fontsSubsetLabelCjkFull",glyphs:"29,810",estSize:"2.6 MB"},kana:{labelKey:"fontsSubsetLabelKana",glyphs:"352",estSize:"84 KB"},hangul:{labelKey:"fontsSubsetLabelHangul",glyphs:"11,400",estSize:"1.4 MB"}};async function L(){if(C)return C;try{let t=await fetch("/admin/fonts/subset/presets",{credentials:"same-origin"});return t.ok?(C=(await t.json()).presets||{},C):{}}catch{return{}}}function T(t){return!t||!Number.isFinite(t)?"\u2014":t<1024?t+" B":t<1024*1024?(t/1024).toFixed(1)+" KB":(t/(1024*1024)).toFixed(2)+" MB"}async function y(t){if(!window.HudConfirm){window.showToast?.(ServerI18n.t("fontsToastNeedsModal"),!1);return}let l=await L();if(!Object.keys(l).length){window.showToast?.(ServerI18n.t("fontsToastNoPresets"),!1);return}let d=new Set(["cjk_common","latin"]),r="",e=document.createElement("div");e.className="admin-font-subset-modal-body";let n=()=>{let F=Object.keys(l).map(D=>{let U=q[D]||{label:D,glyphs:"\u2014",estSize:"\u2014"},z=U.labelKey?ServerI18n.t(U.labelKey):U.label,se=d.has(D);return`
          <label class="admin-font-subset-chip${se?" is-active":""}" data-subset-preset="${D}">
            <span class="admin-font-subset-chip-check">${se?"\u2713":""}</span>
            <span class="admin-font-subset-chip-label">${c(z)}</span>
            <span class="admin-font-subset-chip-range">${c(l[D])}</span>
            <span class="admin-font-subset-chip-meta">${U.glyphs} glyphs \xB7 ${U.estSize}</span>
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
          <div class="admin-font-subset-chips">${F}</div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsCustomRangeLabel")}${ServerI18n.t("fontsSecUnicodeRange")}</div>
          <textarea class="admin-font-subset-custom" data-subset-custom
            placeholder="U+4E00-9FFF, U+FF00-FFEF">${c(r)}</textarea>
          <div class="admin-font-subset-hint">${ServerI18n.t("fontsSubsetCustomHint")}</div>
        </div>
        <div class="admin-font-subset-warn">${ServerI18n.t("fontsSubsetWarn")}</div>`,e.querySelectorAll("[data-subset-preset]").forEach(D=>{D.addEventListener("click",U=>{U.preventDefault();let z=D.dataset.subsetPreset;d.has(z)?d.delete(z):d.add(z),n()})});let I=e.querySelector("[data-subset-custom]");I&&I.addEventListener("input",()=>{r=I.value})};if(n(),!await window.HudConfirm.open({icon:"\u2297",title:ServerI18n.t("fontsSubsetModalTitle"),subtitle:ServerI18n.t("cfmSubFontSubset"),severity:"warn",defaultFocus:"cancel",confirmLabel:ServerI18n.t("fontsSubsetGenerateBtn"),cancelLabel:ServerI18n.t("cancel"),body:e,width:540}))return;let p=[];if(d.forEach(F=>{l[F]&&p.push(l[F])}),r.trim()&&p.push(r.trim()),!p.length){window.showToast?.(ServerI18n.t("fontsToastNeedPresetOrRange"),!1);return}await g(t,p.join(","))}async function g(t,l){try{window.showToast?.(ServerI18n.t("fontsToastSubsetting",{name:t}),!0);let d=await window.csrfFetch(`/admin/fonts/${encodeURIComponent(t)}/subset`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({unicode_range:l})}),r=await d.json().catch(()=>({}));if(d.status===503){window.showToast?.(ServerI18n.t("fontsToastMissingFontTools"),!1);return}if(!d.ok){window.showToast?.(r.error||ServerI18n.t("fontsToastSubsetFailedHttp",{status:d.status}),!1);return}let e=r.saved_bytes||0,n=Math.round((r.saved_ratio||0)*100);window.showToast?.(ServerI18n.t("fontsToastSubsetDone",{name:t,before:T(r.original_size),after:T(r.new_size),pct:n}),!0),B()}catch(d){window.showToast?.(ServerI18n.t("fontsToastSubsetFailed",{msg:d.message||ServerI18n.t("fontsUnknownError")}),!1)}}async function P(t){try{let l=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"FontFamily",index:3,value:t})});if(!l.ok)throw new Error("HTTP "+l.status);_=t,window.showToast(ServerI18n.t("fontsSetDefaultToast",{name:t}),!0),B()}catch(l){console.error("[admin-fonts] set default failed:",l),window.showToast(ServerI18n.t("fontsSetDefaultFailed"),!1)}}async function E(t,l){try{let d=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(t)+"/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!l})});if(!d.ok)throw new Error("HTTP "+d.status);window.showToast(ServerI18n.t(l?"fontsToggleOffToast":"fontsToggleOnToast",{name:t}),!0),B()}catch(d){console.error("[admin-fonts] toggle failed:",d),window.showToast(ServerI18n.t("fontsToggleFailed"),!1)}}async function B(){var t=document.getElementById("adminFontList");if(!t)return;let l=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in;try{var d=await window.csrfFetch("/admin/fonts",{method:"GET"});if(!d.ok)throw new Error("HTTP "+d.status);var r=await d.json(),e=r.fonts||[];if(M=e,window.AdminTabs?.setTabCount?.("assets","fonts",e.length||""),$(e,l),e.length===0){t.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("noFontsUploaded")}</span></div>`,u(e);return}t.innerHTML=e.map(n=>A(n,l)).join(""),u(e),w()}catch(n){console.error("[admin-fonts] fetch failed:",n),t.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color: var(--color-ink-error)">${ServerI18n.t("loadFontsFailed")}</span></div>`,$([],l)}}async function x(t){try{let l=await t.slice(0,4).arrayBuffer(),d=new Uint8Array(l);return d[0]===0&&d[1]===1&&d[2]===0&&d[3]===0?"TTF":d[0]===79&&d[1]===84&&d[2]===84&&d[3]===79?"OTF":d[0]===119&&d[1]===79&&d[2]===70&&d[3]===50?"WOFF2":d[0]===116&&d[1]===114&&d[2]===117&&d[3]===101?"TTF":d[0]===116&&d[1]===116&&d[2]===99&&d[3]===102?"TTC":null}catch{return null}}function N(t,l){let d=document.getElementById("adminFontDropStatus");if(d){if(!t){d.textContent="",d.hidden=!0,d.classList.remove("is-good","is-bad");return}d.hidden=!1,d.textContent=t,d.classList.toggle("is-good",l==="good"),d.classList.toggle("is-bad",l==="bad")}}function k(t){let l=document.getElementById("adminFontUploadError");if(!l)return;if(!t){l.hidden=!0,l.innerHTML="";return}l.hidden=!1,l.innerHTML=`
      <div class="admin-error-panel" data-error-kind="font-upload">
        <div class="admin-error-panel-title">${ServerI18n.t("fontsUploadErrorTitle")}</div>
        <div class="admin-error-panel-desc">${c(t)}</div>
        <button type="button" class="admin-error-panel-cta" data-font-error-retry>${ServerI18n.t("fontsRetrySelectFile")}</button>
      </div>
    `;let d=l.querySelector("[data-font-error-retry]");d&&d.addEventListener("click",function(){let r=document.getElementById("adminFontFileInput");r&&r.click()})}async function b(t){if(!t)return;k("");let l=t.name.toLowerCase();if(!/\.(ttf|otf|woff2)$/.test(l)){window.showToast(ServerI18n.t("invalidFileType"),!1),N(ServerI18n.t("fontsExtNotSupportedShort"),"bad"),k(ServerI18n.t("fontsExtNotSupportedFull"));return}if(t.size>5*1024*1024){window.showToast(ServerI18n.t("fontsFileTooLarge"),!1),N(ServerI18n.t("fontsFileTooLarge"),"bad"),k(ServerI18n.t("fontsFileTooLargeFull"));return}let d=await x(t);if(!d){window.showToast(ServerI18n.t("fontsInvalidFontToast"),!1),N(ServerI18n.t("fontsMagicInvalid"),"bad"),k(ServerI18n.t("fontsMagicValidationFailed"));return}N(ServerI18n.t("fontsUploadValidated",{magic:d,size:(t.size/1024).toFixed(1)}),"good");try{var r=new FormData;r.append("fontfile",t);var e=await window.csrfFetch("/admin/upload_font",{method:"POST",body:r}),n=await e.json();e.ok?(window.showToast(n.message||ServerI18n.t("fontUploadFallback")),N(ServerI18n.t("fontsUploadedStatus",{filename:t.name}),"good"),k(""),await B()):(window.showToast(n.error||ServerI18n.t("uploadFailed"),!1),N(n.error||ServerI18n.t("uploadFailed"),"bad"),k(n.error||ServerI18n.t("fontsUploadFailedRetry")))}catch(o){console.error("[admin-fonts] upload error:",o),window.showToast(ServerI18n.t("uploadNetworkError"),!1),N(ServerI18n.t("fontsNetworkErrorShort"),"bad"),k(ServerI18n.t("fontsNetworkDisconnected"))}}function u(t){let l=document.getElementById("fontsTotalSize");l&&(l.textContent=ServerI18n.t("fontsTotalCount",{n:t.length}))}function w(){document.querySelectorAll("#adminFontList .hud-table-row[data-font]").forEach(t=>{t.addEventListener("click",l=>{if(l.target.closest(".admin-font-delete-btn"))return;let d=t.dataset.font,r=document.getElementById("fontsPreviewFamily"),e=document.getElementById("fontsPreviewHeadline"),n=document.getElementById("fontsPreviewLatin"),o=document.getElementById("fontsPreviewCJK");r&&(r.textContent=d);let p=`"${d}", sans-serif`;e&&(e.style.fontFamily=p),n&&(n.style.fontFamily=p),o&&(o.style.fontFamily=p)})})}async function v(){var t=document.getElementById("adminFontFileInput");if(t){var l=t.files&&t.files[0];if(!l){window.showToast(ServerI18n.t("selectTTFFile"),!1);return}await b(l),t.value=""}}function s(){let t=document.getElementById("adminFontDrop"),l=document.getElementById("adminFontFileInput");!t||!l||(t.addEventListener("click",d=>{d.target!==l&&l.click()}),t.addEventListener("keydown",d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),l.click())}),["dragenter","dragover"].forEach(d=>{t.addEventListener(d,r=>{r.preventDefault(),r.stopPropagation(),t.classList.add("is-drag")})}),["dragleave","drop"].forEach(d=>{t.addEventListener(d,r=>{r.preventDefault(),r.stopPropagation(),t.classList.remove("is-drag")})}),t.addEventListener("drop",async d=>{let r=d.dataTransfer&&d.dataTransfer.files;r&&r[0]&&await b(r[0])}))}async function a(t){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("fontsDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteFont"),severity:"danger",bodyText:ServerI18n.t("deleteFontConfirm").replace("{name}",t),confirmLabel:ServerI18n.t("deleteBtn")}))try{var d=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(t),{method:"DELETE"}),r=await d.json();d.ok?(window.showToast(r.message||ServerI18n.t("fontDeleteFallback")),await B()):window.showToast(r.error||ServerI18n.t("deleteFailed"),!1)}catch(e){console.error("[admin-fonts] delete error:",e),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function i(){var t=document.getElementById("assets-grid");if(!(!t||document.getElementById("sec-fonts"))){t.insertAdjacentHTML("beforeend",m());var l=document.getElementById("adminFontFileInput");l&&l.addEventListener("change",v),s();var d=document.getElementById("adminFontList");d&&d.addEventListener("click",function(r){var e=r.target.closest(".admin-font-delete-btn");if(e){r.stopPropagation(),a(e.dataset.name);return}var n=r.target.closest(".admin-font-default-btn");if(n){r.stopPropagation(),P(n.dataset.name);return}var o=r.target.closest(".admin-font-toggle-btn");if(o){r.stopPropagation();let F=o.dataset.enabled==="true";E(o.dataset.name,F);return}var p=r.target.closest(".admin-font-subset-btn");p&&(r.stopPropagation(),y(p.dataset.name))}),fetch("/get_settings",{credentials:"same-origin"}).then(r=>r.ok?r.json():null).then(r=>{r&&Array.isArray(r.FontFamily)&&(_=r.FontFamily[3]||null)}).catch(()=>{}).finally(B)}}document.addEventListener("admin-route-mount",({detail:t})=>{t.route==="assets"&&i()}),document.addEventListener("admin-undo-applied",({detail:t})=>{!t||t.area!=="style"||!document.getElementById("sec-fonts")||fetch("/get_settings",{credentials:"same-origin"}).then(l=>l.ok?l.json():null).then(l=>{l&&Array.isArray(l.FontFamily)&&(_=l.FontFamily[3]||null)}).catch(()=>{}).finally(B)})})()});var ln=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let f="sec-scheduler",m=5e3,_=null;function M(v,s,a,i){return`
      <div class="admin-scheduler-msg-row" data-msg-index="${v}">
        <input type="text" placeholder="${C(ServerI18n.t("messageTextPlaceholder"))}"
          class="scheduler-msg-text admin-ui-input"
          value="${C(s)}" />
        <input type="color"
          class="scheduler-msg-color admin-ui-input"
          style="padding:2px;height:36px;cursor:pointer"
          value="${C(a||"#ffffff")}" title="Color" />
        <input type="number" min="12" max="200" placeholder="Size"
          class="scheduler-msg-size admin-ui-input"
          value="${i||48}" />
        <button type="button" class="admin-ui-action is-danger scheduler-remove-msg" title="${C(ServerI18n.t("remove"))}" aria-label="${C(ServerI18n.t("remove"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function $(v){var s=v==="active"?"is-success":v==="paused"?"is-warn":"is-muted";return'<span class="admin-ui-dot '+s+'" title="'+C(v)+'"></span>'}function A(v){let s=v.state==="paused",a=v.repeat_count===void 0?"\u2014":v.repeat_count===-1?"\u221E":String(v.repeat_count),i=v.repeat_count>0&&typeof v.remaining=="number"?String(v.repeat_count-v.remaining):"\u2014";return`
      <div class="admin-scheduler-job" data-job-id="${C(v.id)}">
        ${$(v.state)}
        <div>
          <div class="admin-scheduler-job-title">#${c(v.id)}</div>
          <div class="admin-scheduler-job-meta">${c(ServerI18n.t("schedulerMessages"))} ${v.messages?v.messages.length:"?"}</div>
        </div>
        <span class="admin-scheduler-job-val">${v.interval_sec??"?"}s</span>
        <span class="admin-scheduler-job-val">${c(i)}</span>
        <span class="admin-scheduler-job-val">${c(a)}</span>
        <div class="admin-scheduler-job-actions">
          <button type="button" class="admin-ui-action scheduler-job-toggle ${s?"is-primary":"is-warn"}"
            data-job-id="${C(v.id)}" data-action="${s?"resume":"pause"}">
            ${c(ServerI18n.t(s?"resumeJobBtn":"pauseJobBtn"))}
          </button>
          <button type="button" class="admin-ui-action is-danger scheduler-job-cancel"
            data-job-id="${C(v.id)}"
            title="${C(ServerI18n.t("cancelJobBtn"))}" aria-label="${C(ServerI18n.t("cancelJobBtn"))}">${window.AdminUtils.closeIcon}</button>
        </div>
      </div>`}function C(v){return c(v)}function q(){let v=document.querySelectorAll("#schedulerMessages [data-msg-index]"),s=[];return v.forEach(function(a){let i=a.querySelector(".scheduler-msg-text").value.trim(),t=a.querySelector(".scheduler-msg-color").value,l=parseInt(a.querySelector(".scheduler-msg-size").value,10)||48;i&&s.push({text:i,color:t,size:l})}),s}function L(v,s,a){let i=document.getElementById("schedulerMessages");if(!i)return;let t=i.children.length;i.insertAdjacentHTML("beforeend",M(t,v||"",s||"#ffffff",a||48))}function T(v){let s=v.closest("[data-msg-index]");s&&s.remove();let a=document.getElementById("schedulerMessages");a&&a.querySelectorAll("[data-msg-index]").forEach(function(i,t){i.dataset.msgIndex=t})}async function y(){let v=q();if(v.length===0){showToast(ServerI18n.t("schedulerNoMessages")||"Add at least one message",!1);return}let s=parseInt(document.getElementById("schedulerInterval").value,10);if(!s||s<1||s>3600){showToast(ServerI18n.t("schedulerBadInterval")||"Interval must be 1-3600 seconds",!1);return}let a=parseInt(document.getElementById("schedulerRepeat").value,10);if(isNaN(a)||a<-1||a>1e4){showToast(ServerI18n.t("schedulerBadRepeat")||"Repeat must be -1 to 10000",!1);return}let i=document.getElementById("schedulerCreateBtn");i&&(i.disabled=!0);try{let t=await csrfFetch("/admin/scheduler/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:v,interval_sec:s,repeat_count:a})}),l=await t.json();t.ok?(showToast(ServerI18n.t("schedulerCreated")||"Job created"),await k()):showToast(l.error||ServerI18n.t("schedulerCreateFailed"),!1)}catch(t){console.error("Scheduler create error:",t),showToast(ServerI18n.t("schedulerCreateFailed")||"Failed to create job",!1)}finally{i&&(i.disabled=!1)}}function g(v){return"msg"}function P(v){return{poll:"\u22B7",msg:"\u25C8",theme:"\u2756",mute:"\u2225",webhook:"\u21CC"}[v]||"\u25C8"}function E(v){return v.next_run_at?new Date(v.next_run_at*1e3).getHours():new Date().getHours()}function B(v){if(v.next_run_at){let s=new Date(v.next_run_at*1e3);return String(s.getHours()).padStart(2,"0")+":"+String(s.getMinutes()).padStart(2,"0")}return"--:--"}function x(v){let s=v.id||"job",a=Array.isArray(v.messages)?v.messages.length:null;return a!=null?ServerI18n.t("schJobDesc",{id:s,n:a}):"#"+s}function N(v){let s=document.querySelector("[data-sch-timeline]");if(!s)return;let a=[],i=new Date().getHours();for(let l=0;l<24;l++){let d=l>=Math.max(0,i-1)&&l<=Math.min(23,i+2);a.push('<div class="admin-sch-timeline-hour'+(d?" is-peak":"")+'">'+String(l).padStart(2,"0")+"</div>")}let t=(v||[]).map(function(l){let d=g(l),r=P(d),e=l.state!=="paused";return'<div class="admin-sch-timeline-row'+(e?"":" is-off")+'"><div class="admin-sch-timeline-row-time">'+c(B(l))+'</div><div class="admin-sch-timeline-row-body"><span class="admin-sch-evt-icon is-'+d+'">'+r+'</span><span class="admin-sch-evt-desc">'+c(x(l))+"</span>"+(!1?'<span class="admin-sch-evt-conflict">\u26A0 '+ServerI18n.t("schConflict")+"</span>":"")+'<span class="admin-sch-evt-state'+(e?" is-on":"")+'">'+ServerI18n.t(e?"uiOn":"uiOff")+"</span></div></div>"}).join("");s.innerHTML='<div class="admin-sch-timeline-head"><div class="admin-sch-timeline-head-label">'+ServerI18n.t("schHour")+'</div><div class="admin-sch-timeline-hours">'+a.join("")+"</div></div>"+t}async function k(){let v=document.getElementById("schedulerJobsList"),s=document.getElementById("schedulerJobsCount");if(v)try{let a=await csrfFetch("/admin/scheduler/list",{method:"GET"});if(!a.ok){v.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",s&&(s.textContent="\u2014");return}let i=await a.json();if(!Array.isArray(i.jobs)){v.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",s&&(s.textContent="\u2014");return}s&&(s.textContent=ServerI18n.t("schItemCount",{n:i.jobs.length})),N(i.jobs);let t=document.querySelector("[data-sch-meta]");if(t){let l=new Date().toISOString().slice(0,10);t.textContent=ServerI18n.t("schTodayMeta",{date:l,n:i.jobs.length})}if(i.jobs.length===0){v.innerHTML="";let l=window.AdminEmpty.render("scheduler");l.dataset.emptyKind="scheduler",v.appendChild(l);return}v.innerHTML='<div class="admin-scheduler-jobs-head"><span></span><span>'+c(ServerI18n.t("schJobsHeadMsg"))+"</span><span>"+c(ServerI18n.t("schColInterval"))+"</span><span>"+c(ServerI18n.t("schColSent"))+"</span><span>"+c(ServerI18n.t("schColRepeat"))+"</span><span></span></div>"+i.jobs.map(A).join("")}catch(a){console.error("Scheduler fetch error:",a),v.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadJobsError"))+"</div>"}}async function b(v,s){try{let a=await csrfFetch("/admin/scheduler/"+encodeURIComponent(s),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:v})}),i=await a.json();a.ok?(showToast(s==="pause"?ServerI18n.t("jobPaused"):ServerI18n.t("jobResumed")),await k()):showToast(i.error||ServerI18n.t("actionFailed"),!1)}catch(a){console.error("Scheduler toggle error:",a),showToast(ServerI18n.t("actionFailed"),!1)}}async function u(v){try{let s=await csrfFetch("/admin/scheduler/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:v})}),a=await s.json();s.ok?(showToast(ServerI18n.t("schedulerCancelled")||"Job cancelled"),await k()):showToast(a.error||ServerI18n.t("cancelFailed"),!1)}catch(s){console.error("Scheduler cancel error:",s),showToast(ServerI18n.t("cancelFailed"),!1)}}function w(){let v=document.getElementById("settings-grid");if(!v||document.getElementById(f))return;v.insertAdjacentHTML("beforeend",`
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
    `),L("","#ffffff",48);let s=document.getElementById("schedulerMessages");s&&s.addEventListener("click",function(l){let d=l.target.closest(".scheduler-remove-msg");d&&T(d)});let a=document.getElementById("schedulerAddMsg");a&&a.addEventListener("click",function(){L("","#ffffff",48)});let i=document.getElementById("schedulerCreateBtn");i&&i.addEventListener("click",y);let t=document.getElementById("schedulerJobsList");t&&t.addEventListener("click",function(l){let d=l.target.closest(".scheduler-job-toggle");if(d){b(d.dataset.jobId,d.dataset.action);return}let r=l.target.closest(".scheduler-job-cancel");r&&u(r.dataset.jobId)}),_||(_=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(f)},intervalMs:m,tick:k}),window.addEventListener("beforeunload",function(){_&&(_(),_=null)}))}document.addEventListener("admin-route-mount",({detail:v})=>{v.route==="system"&&v.leaf==="integrations"&&w()})})()});var dn=ge(()=>{(function(){"use strict";let c="admin-security-v2-page";var f=window.AdminUtils.escapeHtml;let m=null,_=!1,M=!1,$=0;function A(){let e=n=>ServerI18n.t(n);return`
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
      </div>`}function C(e){if(!e)return 0;let n=0;e.length>=8&&n++,e.length>=12&&n++;let o=(/[a-z]/.test(e)?1:0)+(/[A-Z]/.test(e)?1:0)+(/\d/.test(e)?1:0)+(/[^\w]/.test(e)?1:0);return o>=2&&n++,o>=3&&n++,Math.min(4,n)}function q(e){let n=document.getElementById("sec2-pw-meter"),o=document.getElementById("sec2-pw-label");if(!n||!o)return;let p=C(e),F=[0,25,50,75,100],I=["","is-bad","is-warn","is-warn","is-good"],D=["\u2014",ServerI18n.t("security2PwWeak"),ServerI18n.t("security2PwFair"),ServerI18n.t("security2PwGood"),ServerI18n.t("security2PwStrong")];n.style.width=F[p]+"%",n.className=I[p],o.textContent=D[p]}async function L(e){e.preventDefault();let n=document.getElementById("sec2-pw-current").value,o=document.getElementById("sec2-pw-new").value,p=document.getElementById("sec2-pw-confirm").value;if(!n||!o||!p){window.showToast&&showToast(ServerI18n.t("security2ToastFillAllFields"),!1);return}if(o.length<8){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMinLength"),!1);return}if(o!==p){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMismatch"),!1);return}try{let F=await window.csrfFetch("/admin/change_password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:n,new_password:o,confirm_password:p})}),I=await F.json().catch(()=>({}));F.ok?(window.showToast&&showToast(ServerI18n.t("security2ToastPasswordChanged"),!0),document.getElementById("sec2-pw-form").reset(),q(""),I.reauthenticate&&window.AdminSessionExpired?.open()):window.showToast&&showToast(I.error||ServerI18n.t("security2ToastChangeFailed"),!1)}catch(F){console.error("Password change error:",F),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function T(){let e=++$,n=document.getElementById("sec2-wsa-status");M=!0,y(!0),n.textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0;try{let o=await fetch("/admin/ws-auth",{credentials:"same-origin"});if(!o.ok)throw new Error(o.status);let p=await o.json();if(e!==$)return!1;m={require_token:!!p.require_token,token:p.token||""},document.getElementById("sec2-wsa-toggle").checked=!!p.require_token,document.getElementById("sec2-wsa-token").value=p.token||"",n.textContent=p.require_token?ServerI18n.t("security2StatusEnabled"):ServerI18n.t("security2StatusDisabled"),n.className="admin-ui-chip admin-sec-status-chip "+(p.require_token?"is-active":""),document.getElementById("sec2-wsa-load-error").hidden=!0,E();let F=localStorage.getItem("ws-auth-last-rotation");return document.getElementById("sec2-wsa-lastrot").textContent=F?new Date(parseInt(F,10)).toLocaleString():"\u2014",!0}catch{return e!==$||(m=null,y(!0),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-load-error").hidden=!1,n.textContent=ServerI18n.t("security2LoadFailed"),n.className="admin-ui-chip is-danger admin-sec-status-chip"),!1}finally{e===$&&(M=!1,y(_||!m),_||E())}}function y(e){["toggle","token","save","rotate","copy","reveal"].forEach(n=>{document.getElementById("sec2-wsa-"+n).disabled=e}),document.querySelector('[data-sec-danger="reset-ws"]')?.toggleAttribute("disabled",e)}function g(){return _||M||!m?!1:(_=!0,++$,y(!0),document.getElementById("sec2-wsa-status").textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-saving-hint").hidden=!1,!0)}function P(){if(_=!1,document.getElementById("sec2-wsa-saving-hint").hidden=!0,y(M||!m),m&&!M){let e=document.getElementById("sec2-wsa-status");e.textContent=ServerI18n.t(m.require_token?"security2StatusEnabled":"security2StatusDisabled"),e.className="admin-ui-chip admin-sec-status-chip "+(m.require_token?"is-active":""),E()}}function E(){if(_||M||!m)return;document.getElementById("sec2-wsa-disabled-warning").hidden=m.require_token;let e=document.getElementById("sec2-wsa-toggle").checked!==m.require_token||document.getElementById("sec2-wsa-token").value.trim()!==m.token;document.getElementById("sec2-wsa-draft-hint").hidden=!e}function B(e){return String(e||"").split(/\n+/).map(n=>n.trim()).filter(Boolean)}function x(e){return String(e||"").split(",").map(n=>n.trim().toUpperCase()).filter(Boolean)}function N(e,n){let o=document.getElementById(e);o&&(o.textContent=n==null||n===""?"\u2014":String(n))}async function k(){try{let e=await fetch("/admin/security/settings",{credentials:"same-origin"}),n=await e.json().catch(()=>({}));if(!e.ok)throw new Error(n.error||e.status);let o=n.ip_allowlist||{},p=n.cors||{},F=n.tls||{},I=!!o.enabled,D=Array.isArray(o.entries)?o.entries:[],U=document.getElementById("sec2-ip-dot"),z=document.getElementById("sec2-ip-status-chip"),se=document.getElementById("sec2-ip-toggle"),G=document.getElementById("sec2-ip-entries");U&&(U.classList.toggle("is-lime",I),U.classList.toggle("is-amber",!I)),z&&(z.textContent=I?ServerI18n.t("security2IpRestricted"):ServerI18n.t("security2StatusDisabled"),z.className="admin-ui-chip admin-sec-status-chip "+(I?"is-active":"is-warn")),se&&(se.checked=I),G&&(G.value=D.join(`
`)),N("sec2-ip-current",o.current_ip||"\u2014"),N("sec2-ip-status-line",I?ServerI18n.t("security2IpStatusEnabled",{n:D.length}):ServerI18n.t("security2IpStatusDisabled"));let R=Array.isArray(p.origins)?p.origins:["*"],h=Array.isArray(p.methods)?p.methods:[],S=document.getElementById("sec2-cors-origins"),K=document.getElementById("sec2-cors-credentials"),H=document.getElementById("sec2-cors-methods"),W=document.getElementById("sec2-cors-cred-dot");S&&(S.value=R.join(`
`)),K&&(K.checked=!!p.supports_credentials),H&&(H.value=h.join(", ")),W&&(W.classList.toggle("is-lime",!p.supports_credentials),W.classList.toggle("is-amber",!!p.supports_credentials)),N("sec2-cors-origins-line",R.join(", ")),N("sec2-cors-credentials-line",p.supports_credentials?"true":"false"),N("sec2-cors-methods-line",h.join(", "));let Z=F.hsts_enabled?ServerI18n.t("security2HstsConfigured",{header:F.hsts_header||"Strict-Transport-Security"}):ServerI18n.t("security2NotConfigured");N("sec2-hsts-status",Z)}catch(e){console.error("Security settings load error:",e);let n=document.getElementById("sec2-ip-status-chip");n&&(n.textContent=ServerI18n.t("security2LoadFailed"),n.className="admin-ui-chip is-danger admin-sec-status-chip")}}async function b(e){let n={};if(e==="ip")n.ip_allowlist={enabled:!!document.getElementById("sec2-ip-toggle")?.checked,entries:B(document.getElementById("sec2-ip-entries")?.value||"")};else if(e==="cors"){let o=B(document.getElementById("sec2-cors-origins")?.value||"");n.cors={origins:o.length?o:["*"],supports_credentials:!!document.getElementById("sec2-cors-credentials")?.checked,methods:x(document.getElementById("sec2-cors-methods")?.value||"")}}try{let o=await window.csrfFetch("/admin/security/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),p=await o.json().catch(()=>({}));if(!o.ok){window.showToast&&showToast(p.error||ServerI18n.t("security2ToastSaveFailed"),!1);return}window.showToast&&showToast(ServerI18n.t("security2ToastSecuritySettingsSaved"),!0),await k()}catch(o){console.error("Security settings save error:",o),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function u(){if(_||M||!m)return;let e=document.getElementById("sec2-wsa-toggle").checked,n=document.getElementById("sec2-wsa-token").value.trim();if(e&&!n){window.showToast&&showToast(ServerI18n.t("security2ToastTokenRequiredWhenEnabled"),!1);return}if(g())try{let o=await window.csrfFetch("/admin/ws-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({require_token:e,token:n})}),p=await o.json().catch(()=>({}));o.ok?await T()&&window.showToast&&showToast(ServerI18n.t("security2ToastWsAuthSaved"),!0):window.showToast&&showToast(p.error||ServerI18n.t("security2ToastSaveFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{P()}}async function w(){if(!(_||M||!m||!await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("security2ResetWsTokenTitle"),subtitle:ServerI18n.t("cfmSubRotateWsToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("security2RotateConfirmBody"),confirmLabel:ServerI18n.t("security2GenerateNewTokenLabel")}))&&g())try{let n=await window.csrfFetch("/admin/ws-auth/rotate",{method:"POST"}),o=await n.json().catch(()=>({}));if(n.ok){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}await T()&&window.showToast&&showToast(ServerI18n.t("security2ToastNewTokenGenerated"),!0)}else window.showToast&&showToast(o.error||ServerI18n.t("security2ToastRegenerateFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{P()}}function v(){let e=document.getElementById("sec2-wsa-token").value;if(!e){window.showToast&&showToast(ServerI18n.t("security2ToastTokenEmpty"),!1);return}window.AdminUtils.copyText(e,ServerI18n.t("security2ToastCopied"))}function s(){let e=document.getElementById("sec2-wsa-token");e.type=e.type==="password"?"text":"password";let n=e.type==="text",o=document.getElementById("sec2-wsa-reveal");o.setAttribute("aria-pressed",String(n)),o.textContent=ServerI18n.t(n?"security2WsAuthHideLabel":"security2WsAuthRevealLabel"),o.setAttribute("aria-label",o.textContent)}async function a(e){if(e==="reset-ws"&&(_||M||!m))return;let n={"revoke-tokens":{confirm:ServerI18n.t("security2ConfirmRevokeApiTokens"),url:"/admin/security/revoke-api-tokens",ok:p=>ServerI18n.t("security2ToastApiTokensRevoked",{n:p.revoked||0})},"revoke-firetoken":{confirm:ServerI18n.t("security2ConfirmRevokeFireToken"),url:"/admin/integrations/fire-token/revoke",ok:()=>ServerI18n.t("security2ToastFireTokenRevoked")},"reset-ws":{confirm:ServerI18n.t("security2ConfirmResetWsToken"),url:"/admin/ws-auth/rotate",ok:()=>ServerI18n.t("security2ToastWsTokenReset")}}[e];if(!(!n||!await window.HudConfirm?.open({icon:"\u26A0",title:n.title||ServerI18n.t("security2ConfirmDefaultTitle"),subtitle:n.subtitle||ServerI18n.t("cfmSubSecurityAction"),severity:n.severity||"warn",defaultFocus:"cancel",body:n.confirm,confirmLabel:n.confirmLabel||ServerI18n.t("security2ConfirmDefaultLabel")}))&&!(e==="reset-ws"&&!g()))try{let p=await window.csrfFetch(n.url,{method:"POST"}),F=await p.json().catch(()=>({}));if(!p.ok){window.showToast&&showToast(F.error||ServerI18n.t("security2ToastActionFailed"),!1);return}if(e==="reset-ws"){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}if(!await T())return}window.showToast&&showToast(n.ok(F),!0)}catch(p){console.error("Security danger action error:",p),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{e==="reset-ws"&&P()}}function i(){let e=document.getElementById("sec2-session-self-line");if(e){let p=(navigator.userAgent||"").match(/(Chrome|Firefox|Safari|Edg|Opera)\/[\d.]+/),F=navigator.platform||navigator.userAgentData?.platform||"",I=p?p[0].split("/")[0]:"Browser";e.textContent=ServerI18n.t("security2SessionSelfLine",{browser:I,platform:F})}let n=document.getElementById("sec2-tls-dot"),o=document.getElementById("sec2-tls-status");if(n&&o){let p=location.protocol==="https:";n.classList.add(p?"is-lime":"is-crimson"),o.textContent=p?ServerI18n.t("security2TlsEnabledHttps"):ServerI18n.t("security2TlsDisabledHttp")}}function t(){let e=document.getElementById("sec2-pw-form");e&&e.addEventListener("submit",L);let n=document.getElementById("sec2-pw-new");n&&n.addEventListener("input",o=>q(o.target.value)),document.getElementById("sec2-wsa-save")?.addEventListener("click",u),document.getElementById("sec2-wsa-rotate")?.addEventListener("click",w),document.getElementById("sec2-wsa-copy")?.addEventListener("click",v),document.getElementById("sec2-wsa-reveal")?.addEventListener("click",s),document.getElementById("sec2-wsa-toggle")?.addEventListener("change",E),document.getElementById("sec2-wsa-token")?.addEventListener("input",E),document.getElementById("sec2-ip-save")?.addEventListener("click",()=>b("ip")),document.getElementById("sec2-cors-save")?.addEventListener("click",()=>b("cors")),document.querySelectorAll("[data-sec-disclose]").forEach(o=>{o.addEventListener("click",()=>{let p=document.querySelector(`[data-sec-disclosure="${o.dataset.secDisclose}"]`);p&&(p.hidden=!p.hidden,o.setAttribute("aria-expanded",p.hidden?"false":"true"),p.hidden||document.getElementById("sec2-pw-current")?.focus())})}),document.querySelectorAll("[data-sec-danger]").forEach(o=>{o.dataset.secBound!=="1"&&(o.dataset.secBound="1",o.addEventListener("click",()=>a(o.dataset.secDanger)))}),i(),T(),k()}function l(){let e=document.querySelector(".admin-dash-grid"),n=document.getElementById(c);if(!e||!n)return;let o=(e.dataset.activeLeaf||e.dataset.activeRoute)==="security";n.style.display=o?"":"none",!(!o||n.dataset.bound)&&(n.dataset.bound="1",t())}function d(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",A()),l())}function r(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",d),document.addEventListener("admin-route-applied",l),d())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r):r()})()});var cn=ge(()=>{(function(){"use strict";let c="admin-backup-v2-page";var f=window.AdminUtils.escapeHtml;function m(){let r=e=>ServerI18n.t(e);return`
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
      </div>`}async function _(){try{let r=await fetch("/get_settings",{credentials:"same-origin"});if(!r.ok)throw new Error(r.status);let e=await r.json(),n=["password","token","secret","hash"],o={};Object.keys(e||{}).forEach(U=>{n.some(z=>U.toLowerCase().includes(z))||(o[U]=e[U])});let p=new Blob([JSON.stringify({exported_at:new Date().toISOString(),version:1,settings:o},null,2)],{type:"application/json"}),F=URL.createObjectURL(p),I=new Date().toISOString().replace(/[:.]/g,"-"),D=document.createElement("a");D.href=F,D.download="danmu-settings-"+I+".json",document.body.appendChild(D),D.click(),D.remove(),setTimeout(()=>URL.revokeObjectURL(F),4e3),window.showToast&&showToast(ServerI18n.t("backupSettingsSnapshotDownloaded"),!0)}catch(r){console.error("Settings snapshot error:",r),window.showToast&&showToast(ServerI18n.t("backupSnapshotFailed"),!1)}}let M=null;function $(){M=null;let r=document.getElementById("bk2-settings-apply");r&&(r.disabled=!0,r.title=ServerI18n.t("backupApplyDisabledTitle"))}async function A(){let r=document.getElementById("bk2-settings-upload"),e=document.getElementById("bk2-settings-diff"),n=document.getElementById("bk2-settings-apply"),o=r&&r.files&&r.files[0];if(!o){$(),window.showToast&&showToast(ServerI18n.t("backupSelectJsonFirst"),!1);return}try{let p=await o.text(),F=JSON.parse(p),I=F.settings||F;if(!I||typeof I!="object"||Array.isArray(I))throw new Error(ServerI18n.t("backupSettingsMustBeObject"));let D=await fetch("/get_settings",{credentials:"same-origin"}),U=D.ok?await D.json():{},z=[];new Set([...Object.keys(U),...Object.keys(I)]).forEach(G=>{let R=JSON.stringify(U[G]),h=JSON.stringify(I[G]);R!==h&&(R===void 0?z.push("+ "+G+": "+h):h===void 0?z.push("- "+G+": "+R):z.push("~ "+G+": "+R+" \u2192 "+h))}),e.textContent=z.length?z.join(`
`):ServerI18n.t("backupNoDiff"),e.hidden=!1,M=I,n&&(n.disabled=!1,n.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast&&showToast(ServerI18n.t("backupDiffCount",{n:z.length}),!0)}catch(p){console.error("Dry-run error:",p),$(),e.textContent=ServerI18n.t("backupParseFailedDetail",{msg:p&&p.message?p.message:String(p)}),e.hidden=!1,window.showToast&&showToast(ServerI18n.t("backupParseFailed"),!1)}}async function C(){let r=document.getElementById("bk2-settings-diff"),e=document.getElementById("bk2-settings-apply");if(!M){window.showToast&&showToast(ServerI18n.t("backupDryRunFirst"),!1);return}if(await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplySettingsConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreSettings"),severity:"danger",body:ServerI18n.t("backupApplySettingsConfirmBody"),confirmLabel:ServerI18n.t("backupApplyBtn")}))try{let o=await window.csrfFetch("/admin/settings/restore",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings:M})}),p=await o.json().catch(()=>({}));if(!o.ok){r&&(r.hidden=!1,r.textContent=ServerI18n.t("backupApplyFailedDetail",{details:JSON.stringify(p.details||p,null,2)})),window.showToast&&showToast(ServerI18n.t("backupSettingsApplyFailed"),!1);return}r&&(r.hidden=!1,r.textContent=ServerI18n.t("backupApplyCompleteHeader")+`
Applied `+(p.applied||[]).length+" settings"),M=null,e&&(e.disabled=!0,e.title=ServerI18n.t("backupApplyDisabledTitle")),window.showToast&&showToast(ServerI18n.t("backupSettingsApplied"),!0)}catch(o){r&&(r.hidden=!1,r.textContent=ServerI18n.t("backupApplyErrorDetail",{msg:o&&o.message?o.message:String(o)})),window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}async function q(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("backupClearHistoryConfirmTitle"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("backupClearHistoryConfirmBody"),confirmLabel:ServerI18n.t("backupClearHistoryConfirmLabel")}))try{(await window.csrfFetch("/admin/history/clear",{method:"POST"})).ok?window.showToast&&showToast(ServerI18n.t("backupHistoryCleared"),!0):window.showToast&&showToast(ServerI18n.t("backupClearFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}function L(){let r=document.getElementById("bk2-factory-confirm"),e=document.getElementById("bk2-factory-reset");!r||!e||(r.addEventListener("input",()=>{let n=r.value.trim()==="reset";e.classList.toggle("is-ready",n),e.disabled=!n}),e.addEventListener("click",T))}async function T(){let r=document.getElementById("bk2-factory-confirm"),e=document.getElementById("bk2-factory-reset");if((r?.value||"").trim()!=="reset"){window.showToast&&showToast(ServerI18n.t("backupEnterResetToConfirm"),!1);return}if(await window.HudConfirm?.open({icon:"\u2298",title:"Factory reset",subtitle:ServerI18n.t("cfmSubFactoryReset"),severity:"danger",body:ServerI18n.t("backupFactoryResetConfirmBody"),confirmLabel:ServerI18n.t("backupFactoryResetConfirmLabel")}))try{e&&(e.disabled=!0);let o=await window.csrfFetch("/admin/backup/factory-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:"reset"})}),p=await o.json().catch(()=>({}));if(!o.ok||!p.ok){window.showToast&&showToast(ServerI18n.t("backupFactoryResetFailed"),!1),e&&(e.disabled=!1);return}r&&(r.value=""),e&&(e.classList.remove("is-ready"),e.disabled=!0),window.showToast&&showToast(ServerI18n.t("backupFactoryResetDone"),!0),E()}catch{e&&(e.disabled=!1),window.showToast&&showToast(ServerI18n.t("backupFactoryResetNetworkError"),!1)}}function y(){document.getElementById("bk2-settings-download")?.addEventListener("click",_),document.getElementById("bk2-settings-dryrun")?.addEventListener("click",A),document.getElementById("bk2-settings-apply")?.addEventListener("click",C),document.getElementById("bk2-clear-history")?.addEventListener("click",q),document.getElementById("bk2-pack-export")?.addEventListener("click",B),document.getElementById("bk2-pack-dryrun")?.addEventListener("click",v),document.getElementById("bk2-pack-apply")?.addEventListener("click",s),document.getElementById("bk2-assets-export")?.addEventListener("click",N),document.getElementById("bk2-assets-dryrun")?.addEventListener("click",a),document.getElementById("bk2-assets-apply")?.addEventListener("click",i),L(),E(),x()}let g=null,P=null;async function E(){let r=document.getElementById("bk2-pack-summary");if(r)try{let e=await fetch("/admin/backup/manifest",{credentials:"same-origin"});if(!e.ok){r.textContent=ServerI18n.t("backupPreviewUnavailable");return}let n=await e.json(),o=(n.total_bytes/(1024*1024)).toFixed(2);r.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:n.file_count||0,mb:o})}catch{r.textContent=ServerI18n.t("backupPreviewFailedNetwork")}}function B(){let r=document.getElementById("bk2-pack-include-credentials")?.checked;window.location.href="/admin/backup/export"+(r?"?include_credentials=1":""),window.showToast?.(ServerI18n.t("backupDownloadingFullSnapshot"),!0)}async function x(){let r=document.getElementById("bk2-assets-summary");if(r)try{let e=await fetch("/admin/backup/assets/manifest",{credentials:"same-origin"});if(!e.ok){r.textContent=ServerI18n.t("backupAssetPreviewUnavailable");return}let n=await e.json(),o=(n.total_bytes/(1024*1024)).toFixed(2);r.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:n.file_count||0,mb:o})}catch{r.textContent=ServerI18n.t("backupAssetPreviewFailedNetwork")}}function N(){window.location.href="/admin/backup/assets/export",window.showToast?.(ServerI18n.t("backupDownloadingAssetPack"),!0)}let k={unsafe_path:"backupSkipUnsafePath",not_backup_file:"backupSkipNotBackupFile",admin_password:"backupSkipAdminPassword",read_failed:"backupSkipReadFailed",plugin_upload_disabled:"backupSkipPluginUploadDisabled",webhook_no_credentials:"backupSkipWebhookNoCredentials",webhook_invalid:"backupSkipWebhookInvalid",credential_invalid:"backupSkipCredentialInvalid",webhook_store_mismatch:"backupSkipWebhookStoreMismatch"},b={webhook_updated:"backupMergeWebhookUpdated",webhook_kept:"backupMergeWebhookKept",unreadable_file_kept:"backupMergeUnreadableKept",fire_token_legacy_ignored:"backupMergeFireTokenLegacy",ws_auth_turned_off:"backupMergeWsAuthOff"};function u(r){return!r||!r.length?[]:[""].concat(ServerI18n.t("backupMergedHeader")).concat(r.map(e=>{let n=e&&b[e.code];return"  "+e.path+" \u2014 "+(n?ServerI18n.t(n):e.reason)}))}function w(r){return(r||[]).map(e=>{let n=e&&k[e.code];return"  "+e.path+" \u2014 "+(n?ServerI18n.t(n):e.reason)})}async function v(){let e=document.getElementById("bk2-pack-upload")?.files?.[0];if(!e){window.showToast?.(ServerI18n.t("backupSelectTarGzFirst"),!1);return}if(e.size>16*1024*1024){window.showToast?.(ServerI18n.t("backupFileOver16MB"),!1);return}let n=new FormData;n.append("file",e);let o=document.getElementById("bk2-pack-diff"),p=document.getElementById("bk2-pack-apply");try{let F=await window.csrfFetch("/admin/backup/import?dry_run=true",{method:"POST",body:n}),I=await F.json().catch(()=>({}));if(!F.ok||!I.ok){o&&(o.hidden=!1,o.textContent=ServerI18n.t("backupValidateFailedDetail",{details:JSON.stringify(I.errors||I,null,2)})),window.showToast?.(ServerI18n.t("backupDryRunFailed"),!1),p&&(p.disabled=!0),g=null;return}if(o){o.hidden=!1;let D=[],U=I.manifest||{};D.push("manifest version: "+(U.version||"?")),D.push("generated_at: "+(U.generated_at?new Date(U.generated_at*1e3).toISOString():"\u2014")),I.credentials==="omitted"&&D.push(ServerI18n.t("backupCredentialsKept")),D.push(""),I.session_rules>0&&D.push(ServerI18n.t("backupSessionRulesNote",{n:I.session_rules})),D.push("Will write "+(I.members?.length||0)+" files:"),(I.members||[]).forEach(z=>{D.push("  "+z.label+"/"+z.path.split("/").slice(1).join("/")+" ("+(z.size||0)+" B)")}),I.skipped?.length&&(D.push(""),D.push("Skipped "+I.skipped.length+" entries:"),D.push(...w(I.skipped))),D.push(...u(I.merged)),o.textContent=D.join(`
`)}g=e,p&&(p.disabled=!1,p.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupDryRunPassedCount",{n:I.members?.length||0}),!0)}catch(F){window.showToast?.(ServerI18n.t("backupDryRunErrorDetail",{msg:F.message||""}),!1)}}async function s(){if(!g){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyFullPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestorePack"),severity:"danger",body:ServerI18n.t("backupApplyFullPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyPackConfirmLabel")}))return;let e=new FormData;e.append("file",g);try{let o=await(await window.csrfFetch("/admin/backup/import",{method:"POST",body:e})).json().catch(()=>({})),p=document.getElementById("bk2-pack-diff");if(p){p.hidden=!1;let F=[];o.ok?(F.push("\u2713 "+ServerI18n.t("backupApplyCompleteHeader")),F.push(""),F.push("Applied "+(o.applied||0)+" files"),o.restart_required&&F.push("\u26A0 "+ServerI18n.t("backupRestartRequired")),o.session_rules>0&&F.push(ServerI18n.t("backupSessionRulesNote",{n:o.session_rules})),o.skipped?.length&&(F.push("Skipped "+o.skipped.length+" entries:"),F.push(...w(o.skipped))),F.push(...u(o.merged))):(F.push("\u2717 "+ServerI18n.t("backupApplyFailedHeader")),o.restart_required&&F.push(ServerI18n.t("backupRestartRequired")),F.push(JSON.stringify(o.errors||o,null,2))),p.textContent=F.join(`
`)}if(o.ok){let F=o.restart_required?"backupPackAppliedRestartHint":"backupPackApplied";window.showToast?.(ServerI18n.t(F,{n:o.applied}),!0),g=null;let I=document.getElementById("bk2-pack-apply");I&&(I.disabled=!0)}else window.showToast?.(ServerI18n.t("backupApplyFailedHeader"),!1)}catch(n){window.showToast?.(ServerI18n.t("backupApplyErrorToast",{msg:n.message||""}),!1)}}async function a(){let e=document.getElementById("bk2-assets-upload")?.files?.[0];if(!e){window.showToast?.(ServerI18n.t("backupSelectAssetTarGzFirst"),!1);return}if(e.size>64*1024*1024){window.showToast?.(ServerI18n.t("backupAssetPackOver64MB"),!1);return}let n=new FormData;n.append("file",e);let o=document.getElementById("bk2-assets-diff"),p=document.getElementById("bk2-assets-apply");try{let F=await window.csrfFetch("/admin/backup/assets/import?dry_run=true",{method:"POST",body:n}),I=await F.json().catch(()=>({}));if(!F.ok||!I.ok){o&&(o.hidden=!1,o.textContent=ServerI18n.t("backupAssetValidateFailedDetail",{details:JSON.stringify(I.errors||I,null,2)})),window.showToast?.(ServerI18n.t("backupAssetDryRunFailed"),!1),p&&(p.disabled=!0),P=null;return}if(o){o.hidden=!1;let D=[],U=I.manifest||{};D.push("manifest version: "+(U.version||"?")),D.push("generated_at: "+(U.generated_at?new Date(U.generated_at*1e3).toISOString():"\u2014")),D.push(""),D.push("Will write "+(I.members?.length||0)+" asset files:"),(I.members||[]).forEach(z=>{D.push("  "+z.path+" ("+(z.size||0)+" B)")}),I.skipped?.length&&(D.push(""),D.push("Skipped "+I.skipped.length+" entries:"),I.skipped.forEach(z=>D.push("  "+z.path+" \u2014 "+z.reason))),o.textContent=D.join(`
`)}P=e,p&&(p.disabled=!1,p.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupAssetDryRunPassedCount",{n:I.members?.length||0}),!0)}catch(F){window.showToast?.(ServerI18n.t("backupAssetDryRunErrorDetail",{msg:F.message||""}),!1)}}async function i(){if(!P){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyAssetPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreAssets"),severity:"danger",body:ServerI18n.t("backupApplyAssetPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyAssetPackConfirmTitle")}))return;let e=new FormData;e.append("file",P);try{let o=await(await window.csrfFetch("/admin/backup/assets/import",{method:"POST",body:e})).json().catch(()=>({})),p=document.getElementById("bk2-assets-diff");if(p){p.hidden=!1;let F=[];o.ok?(F.push("\u2713 "+ServerI18n.t("backupAssetApplyCompleteHeader")),F.push(""),F.push("Applied "+(o.applied||0)+" files"),o.skipped?.length&&F.push("Skipped "+o.skipped.length+" (see above)")):(F.push("\u2717 "+ServerI18n.t("backupAssetApplyFailedHeader")),F.push(JSON.stringify(o.errors||o,null,2))),p.textContent=F.join(`
`)}if(o.ok){window.showToast?.(ServerI18n.t("backupAssetPackApplied",{n:o.applied}),!0),P=null;let F=document.getElementById("bk2-assets-apply");F&&(F.disabled=!0),x()}else window.showToast?.(ServerI18n.t("backupAssetApplyFailedHeader"),!1)}catch(n){window.showToast?.(ServerI18n.t("backupAssetApplyErrorToast",{msg:n.message||""}),!1)}}function t(){let r=document.querySelector(".admin-dash-grid"),e=document.getElementById(c);if(!r||!e)return;let n=(r.dataset.activeLeaf||r.dataset.activeRoute)==="backup";e.style.display=n?"":"none",!(!n||e.dataset.bound)&&(e.dataset.bound="1",y())}function l(){let r=document.getElementById("settings-grid");!r||document.getElementById(c)||(r.insertAdjacentHTML("beforeend",m()),t())}function d(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",l),document.addEventListener("admin-route-applied",t),l())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d):d()})()});var un=ge(()=>{(function(){let c=m=>ServerI18n.t(m);function f(m,_,{act:M,order:$="votes",spotlight:A,liked:C=new Set,find:q="",unanswered:L=!1}){let T=A!==void 0,y=JSON.stringify([_,$,A,[...C],q,L,document.documentElement.lang]);if(m._snapshot===y)return;let g=m.contains(document.activeElement)&&document.activeElement.dataset.control;m._snapshot=y,m.replaceChildren();let P=_.filter(B=>T&&B.id===A||(!L||B.state!=="answered")&&(!q||B.text.toLowerCase().includes(q)));P.length||(m.textContent=_.length?ServerI18n.t("liveFeedNoMatches"):c("stageEmpty")),P.sort((B,x)=>T&&(x.id===A)-(B.id===A)||x.pinned-B.pinned||(B.state==="answered")-(x.state==="answered")||($==="votes"?x.votes-B.votes:0)||x.created-B.created);for(let B of P){let u=function(w,v,s=!1){let a=document.createElement("button");a.type="button",a.dataset.control=B.id+v,a.textContent=w,a.disabled=s,a.onclick=()=>M(B.id,v,_),b.appendChild(a)};var E=u;let x=document.createElement("article"),N=document.createElement("strong");N.textContent=B.text;let k=document.createElement("small");T&&B.id===A&&(x.className="is-projected"),k.textContent=[T&&B.id===A&&c("stageOnAir"),B.pinned&&c("stagePinned"),B.source==="slido"&&"Slido",B.state!=="open"&&c("stage"+B.state),B.copies>1&&"\xD7 "+B.copies].filter(Boolean).join(" \xB7 "),x.append(N,k);let b=document.createElement("div");b.className="stage-line",T?(b.append(c("stageLikes")+" "+B.votes),u(c(B.pinned?"stageUnpin":"stagePin"),"pin"),u(c(A===B.id?"stageHide":"stageProject"),"project"),B.state!=="answered"&&u(c("stageanswered"),"answered"),B.state!=="later"&&u(c("stagelater"),"later"),B.state!=="open"&&u(c("stageReopen"),"open"),_.length>1&&u(c("stageMerge"),"merge")):u(c(C.has(B.id)?"stageLiked":"stageLike")+" \xB7 "+B.votes,"vote",C.has(B.id)||B.state==="answered"),x.append(b),m.append(x)}g&&Array.from(m.querySelectorAll("button")).find(B=>B.dataset.control===g)?.focus({preventScroll:!0})}window.StageBoard={render:f}})()});var mn=ge(()=>{(function(){let c=$=>ServerI18n.t($),f=($,A,C=!1)=>`<button type="button" data-stage="${$}" class="admin-ui-action${C?" is-danger":""}">${c("stage"+A)}</button>`,m=($,A)=>`<details><summary><span>${c("stage"+$)}</span><small data-summary="${$}"></small></summary>${A}</details>`;function _(){return`<div class="stage-tools" id="stage-tools">
      <div class="stage-line admin-bc-v4__secondary">
        <button type="button" class="admin-ui-action" data-bc-clear data-i18n="broadcastClearScreenBtn">${ServerI18n.t("broadcastClearScreenBtn")}</button>
        ${f("discard","Discard")}${f("stop","Stop",!0)}
      </div>
      ${m("Rehearsal",`<p data-practice-note>${c("stagePracticeNote")}</p>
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
      ${m("Announce",`<p data-notice-note hidden></p><textarea data-notice maxlength="500" rows="2" aria-label="${c("stageAnnounce")}"></textarea>
        <div class="stage-line">
          <select data-kind aria-label="${c("stageMode")}"><option value="scroll">${c("stageFollow")}</option>
            <option value="local">${c("stageLocal")}</option><option value="top_fixed">${c("stageFixed")}</option></select>
          <span data-length>0 / 500</span>${f("notice","SendNow")}
        </div>`)}
      ${m("Board",`<label><input type="checkbox" data-stage="questions"> ${c("stageCollect")}</label>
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
      ${m("Density",`<label><input type="checkbox" data-auto> ${c("stageAdaptive")}</label>
        <p>${c("stageDensityNote")}</p>
        <div class="stage-line"><label>${c("stageExpiry")} <input data-age type="number" min="5" max="60" value="60"></label>
        ${f("density","Apply")}</div>`)}
    </div>`}function M($,A){let C=b=>$.querySelector(b),q=C("[data-notice]"),L=C('[data-stage="notice"]'),T=$.closest(".admin-broadcast-page").querySelector("[data-pressure]"),y,g=!1;function P(){C("[data-length]").textContent=q.value.length+" / 500",L.disabled=g||!y||y.stopped||y.stage.rehearsing||!q.value.trim()}q.addEventListener("input",P),P();async function E(b,u="control"){try{let w=await window.csrfFetch("/admin/broadcast/"+u,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});if(w.status===409)return window.showToast?.(c("stageChanged"),!1),A();if(!w.ok)throw new Error;u==="send"?(q.value.trim()===b.text&&(q.value=""),window.showToast?.(c("stageSent"),!0)):b.action==="density"&&window.showToast?.(c("stageDone"),!0)}catch{window.showToast?.(c("stageFailed"),!1)}await A()}async function B(b,u,w){let v=y?.control_version??null,s;if(u==="merge"){let a=document.createElement("select");if(a.className="admin-ui-select",a.setAttribute("aria-label",c("stageMergeInto")),w.filter(i=>i.id!==b).forEach(i=>a.add(new Option(i.text,i.id))),!await window.HudConfirm.open({title:c("stageMergeInto"),body:a,confirmLabel:c("stageMerge"),defaultFocus:"cancel"}))return;s=a.value}return E({action:"question",id:b,operation:u,target:s,expected_version:v})}$.addEventListener("click",async b=>{let u=b.target.closest("[data-stage]");if(!u||!y)return;let w=u.dataset.stage,v=y?.control_version??null;if((w==="stop"||w==="discard")&&!await window.HudConfirm.open({titleText:u.textContent,severity:"danger",bodyText:c(w==="stop"?"stageStopNote":"stageDiscardNote"),confirmLabel:u.textContent}))return;let s={action:w,expected_version:v};if(w==="notice"){let a=q.value.trim();if(!a||g)return;let i=C("[data-kind]").value;g=!0,P();try{await E({text:a,expected_version:v,layout:i==="local"?"scroll":i,localOnly:i==="local"},"send")}finally{g=!1,P()}return}w==="sample"&&Object.assign(s,{count:Number(C("[data-count]").value),size:Number(C("[data-size]").value),text:C("[data-sample-text]").value||c("stageSample"),color:C("[data-color]").value,effect:C("[data-effect]").checked}),w==="questions"&&(s.enabled=u.checked),w==="density"&&Object.assign(s,{enabled:C("[data-auto]").checked,seconds:Number(C("[data-age]").value)}),u.disabled=!0;try{await E(s)}finally{u.disabled=!1,y&&k(y)}});function x(){if(!y)return;let b=y.stage;window.StageBoard.render(C(".stage-list"),b.questions,{act:B,order:C("[data-sort]").value,spotlight:b.spotlight,find:C("[data-find]").value.trim().toLowerCase(),unanswered:C("[data-unanswered]").checked})}C("[data-sort]").onchange=x,C("[data-find]").oninput=x,C("[data-unanswered]").onchange=x;let N;function k(b){if(!b?.stage)return;y=b;let u=b.stage,w=u.pending,v=b.queue_size+w.count;T.textContent=[b.stopped?c("stageStopped"):u.rehearsing?c("stageRehearsal"):"",u.confirmed!=null?c("stageConfirmed")+" "+u.confirmed+" / "+b.overlay_count:"",c("stageWaiting")+" "+v,w.count>(w.expiring||0)?c("stageEstimate")+" "+w.seconds+" s":"",w.expiring?c("stageExpiring")+" "+w.expiring:"",c("stageActive")+" "+w.active+" / "+(w.cap||"\u221E")].filter(Boolean).join(" \xB7 ");let s=T.closest(".admin-broadcast-page")?.querySelector("[data-bc-lost]");s&&(s.hidden=!w.lost,w.lost&&(s.querySelector("[data-bc-lost-text]").textContent=ServerI18n.t("stageLost",{n:w.lost}))),C('[data-stage="discard"]').disabled=!v,C('[data-stage="stop"]').disabled=!!b.stopped,C('[data-stage="rehearse"]').hidden=u.rehearsing,C('[data-stage="rehearse"]').disabled=!!b.stopped||!b.overlay_count||b.session?.status==="live",C('[data-stage="finish"]').hidden=!u.rehearsing,C("[data-samples]").hidden=!u.rehearsing,P();let a=b.stopped?c("stageStopped"):b.session?.status==="live"?c("stageLiveNote"):b.overlay_count?"":ServerI18n.t("uiDisplayNoClients");C("[data-practice-note]").textContent=!u.rehearsing&&a||c("stagePracticeNote");let i=b.stopped?c("stageStopped"):u.rehearsing?c("stageRehearsal"):b.mode==="standby"?c("stageStandbyNotice"):"";C("[data-notice-note]").hidden=!i,C("[data-notice-note]").textContent=i,C('[data-summary="Board"]').textContent=u.questions_enabled?(u.spotlight?c("stageOnAir")+" \xB7 ":"")+u.questions.length:ServerI18n.t("notifStateDisabled"),C('[data-summary="Density"]').textContent=u.adaptive?u.max_age+" s":ServerI18n.t("notifStateDisabled"),C('[data-stage="questions"]').checked=u.questions_enabled,C("[data-questions]").hidden=!u.questions_enabled;let t=C("[data-board-full]");if(t){let l=Number(u.questions_dropped)||0,d=(u.questions||[]).length>=(u.questions_max||200);t.hidden=!(u.questions_enabled&&l>0&&d),t.hidden||(t.textContent=ServerI18n.t("stageBoardFull",{max:u.questions_max||200,n:l}))}N!==String(u.adaptive)+u.max_age&&(C("[data-auto]").checked=u.adaptive,C("[data-age]").value=u.max_age,N=String(u.adaptive)+u.max_age),x()}return k}window.AdminStage={template:_,bind:M}})()});var pn=ge(()=>{(function(){"use strict";let c="admin-broadcast-v2-page",f="/admin/broadcast/status",m="/admin/broadcast/toggle",_={mode:null},M=0,$=null,A,C,q;async function L(){let e=++M;try{let n=await fetch(f,{credentials:"same-origin"});if(!n.ok)return!1;let o=await n.json();return e!==M||!["live","standby"].includes(o.mode)?!1:($=o.session||null,_=o,A?.(o),Number.isInteger(o.overlay_count)&&o.overlay_count>=0?q=o.overlay_count:T(e),y(),i(),!0)}catch{return!1}}async function T(e){let n=null;try{let o=await fetch("/overlay_status",{credentials:"same-origin"});if(o.ok){let p=(await o.json()).overlay_count;Number.isInteger(p)&&p>=0&&(n=p)}}catch{}e===M&&(q=n,y(),i())}function y(){document.dispatchEvent(new CustomEvent("admin-overlay-state",{detail:{session:$,live:_.mode==null?null:_.mode==="live",count:q,lost:_.stage?.pending?.lost??null}}))}async function g(e,n){try{let o=await window.csrfFetch(m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:e,...n})});if(!o.ok){if(o.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),!1;let p=await o.json().catch(()=>({}));throw new Error(p&&p.error?p.error:`HTTP ${o.status}`)}return _={..._,...await o.json(),stopped:!1},A?.(_),M+=1,y(),!0}catch(o){return console.warn("[admin-broadcast] toggle failed:",o),window.showToast&&window.showToast(ServerI18n.t("broadcastToastToggleFailed",{msg:o&&o.message||""}),!1),!1}}function P(e,n){let o=e==null?"uiDisplayUnknown":e?n>0?"uiDisplayOn":"uiDisplayEnabled":"uiDisplayOff",p=n==null?ServerI18n.t("uiDisplayCountUnknown"):n===0?ServerI18n.t("uiDisplayNoClients"):ServerI18n.t("setupWizardReadyDisplayOk",{n});return ServerI18n.t(o)+" \xB7 "+p}function E(e){return e?"broadcastBigPause":"broadcastBigResume"}async function B(e){let n=e?"standby":"live";if(!await L()||_.mode!==n||_.stage?.rehearsing)return window.showToast?.(ServerI18n.t("stageFailed"),!1),!1;let o={expected:n,expected_version:_.control_version},p=!!_.stopped,F=_.queue_size+(_.stage?.pending?.count||0);if(e&&(F||_.stopped)){let D=document.createElement("select");if(D.className="admin-ui-select",D.setAttribute("aria-label",ServerI18n.t("stageWaiting")),D.add(new Option(ServerI18n.t("stageKeep")+" \xB7 "+F,"play")),D.add(new Option(ServerI18n.t("stageDiscard"),"discard")),!await window.HudConfirm?.open({titleText:ServerI18n.t("stageResume"),body:F?D:ServerI18n.t("stageStopped"),confirmLabel:ServerI18n.t("stageResume")}))return!1;o.discard=D.value==="discard",o.resume=p}let I=await g(e?"live":"standby",o);return I||await L(),I&&window.showToast&&window.showToast(ServerI18n.t(e?"broadcastToastResumed":"broadcastToastPaused"),!0),i(),I}async function x(){return await L()?B(_.mode!=="live"):(window.showToast?.(ServerI18n.t("uiDisplayUnknown"),!1),!1)}async function N(){if(!_.control_version&&!await L()){window.showToast?.(ServerI18n.t("stageFailed"),!1);return}let e=_.control_version??null;if(await window.HudConfirm?.open({icon:"\u232B",title:ServerI18n.t("broadcastClearModalTitle"),subtitle:ServerI18n.t("cfmSubClearScreen"),severity:"danger",body:ServerI18n.t("broadcastClearModalBody"),confirmLabel:ServerI18n.t("broadcastClearScreenBtn")}))try{let o=await window.csrfFetch("/admin/overlay/clear",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_version:e})});if(o.status===409){window.showToast?.(ServerI18n.t("stageChanged"),!1),await L();return}o.ok?window.showToast&&showToast(ServerI18n.t("broadcastToastCleared"),!0):window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailedHttp",{status:o.status}),!1)}catch{window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailed"),!1)}}window.AdminOverlayControl={setDisplay:B,toggleDisplay:x,clearScreen:N,statusText:P,toggleKey:E};function k(){let e=n=>ServerI18n.t(n);return`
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
      </div>`}let b=0,u=!1,w=0,v=3e4;function s(){C&&window.EventSource&&C.readyState===window.EventSource.OPEN&&Date.now()-w<v||a()}async function a(){if(!u){u=!0,w=Date.now();try{!await L()&&_.mode==null&&(q=null,i())}finally{u=!1}}}function i(){let e=document.getElementById(c);if(!e)return;let n=_.mode==null?null:_.mode==="live",o=n&&q>0?"live":n===!1?"standby":"unavailable",p=(G,R)=>{G&&G.textContent!==R&&(G.textContent=R)};e.dataset.bcState=o;let F=e.querySelector("[data-bc-statedot]");F&&(F.dataset.state=o);let I=e.querySelector("[data-bc-statelabel]");I&&(p(I,P(n,q)),I.dataset.state=o);let D=e.querySelector("[data-bc-big]");D&&(D.disabled=n==null||!!_.stage?.rehearsing,D.dataset.i18n=D.disabled?q===void 0?"loading":"uiDisplayRetrying":E(n),_.stage?.rehearsing&&(D.dataset.i18n="stageRehearsal"),_.stopped&&(D.dataset.i18n="stageResume"),p(D,ServerI18n.t(D.dataset.i18n)));let U=$||{},z=!!(U.id||U.name),se=e.querySelector("[data-bc-session-ctx]");se&&(se.hidden=!z),z&&p(e.querySelector("[data-bc-session-id]"),String(U.name||U.id))}function t(){let e=document.getElementById(c);e&&(A=window.AdminStage?.bind(e.querySelector("#stage-tools"),L),e.querySelector("[data-bc-big]")?.addEventListener("click",()=>B(_.mode!=="live")),e.querySelector("[data-bc-clear]")?.addEventListener("click",N))}function l(){let e=document.getElementById(c),n=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf,o=n==="overlay"||n==="broadcast";if(!document.hidden&&e&&(o||n==="live")?!C&&window.EventSource&&(C=new EventSource("/admin/broadcast/events"),C.onmessage=a):C&&(C.close(),C=null),e&&(e.style.display=o?"":"none"),!o&&n!=="live"||!e||document.hidden){clearInterval(b),b=0;return}i(),!b&&(a(),b=setInterval(s,5e3))}function d(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("afterbegin",k()),t(),l())}function r(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",d),document.addEventListener("admin-route-applied",l),document.addEventListener("visibilitychange",l),d())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r):r()})()});var fn=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function f(O,V){return window.ServerI18n?window.ServerI18n.t(O,V):O}let m=["keyword","regex","rate_limit","fingerprint"],_={keyword:"ulWord",regex:"ulRegex",rate_limit:"ulRate",fingerprint:"blkMatchFingerprint"},M=["block","replace","allow","review"],$={block:"fltActBlock",replace:"fltActReplace",allow:"fltActAllow",review:"fltActReview"},A={keyword:["block","allow","review"],regex:["block","replace","allow","review"],rate_limit:["block"],fingerprint:["block"]},C={keyword:"modAddWordPlaceholder",regex:"blkPhRegex",rate_limit:"blkPhRate",fingerprint:"blkPhFingerprint"},q=[{value:"permanent",key:"msgDrawerPermanent"},{value:"session",key:"blkLifeSession"},{value:"3600",key:"msgDrawerDurationHour1"},{value:"86400",key:"msgDrawerDurationHour24"},{value:"604800",key:"msgDrawerDurationDay7"}];function L(O){switch(O.type){case"word":return{match:"keyword",action:"block"};case"keyword":return{match:"keyword",action:O.action};case"replace":return{match:"regex",action:"replace"};case"regex":return{match:"regex",action:O.action};case"rate_limit":return{match:"rate_limit",action:"block"};case"fingerprint":return{match:"fingerprint",action:"block"};default:return{match:"keyword",action:O.action||"block"}}}function T(O,V){return O==="keyword"?V==="block"?"word":"keyword":O==="regex"?V==="replace"?"replace":"regex":O}function y(O){return O==="permanent"||O==="session"?{lifetime:O}:O==="keep"?{lifetime:"timed"}:{lifetime:"timed",duration_sec:parseInt(O,10)}}function g(O){let V=new Date(O*1e3),Q=Se=>String(Se).padStart(2,"0"),ne=`${Q(V.getHours())}:${Q(V.getMinutes())}`,ce=new Date;return V.toDateString()===ce.toDateString()?ne:`${V.getMonth()+1}/${V.getDate()} ${ne}`}function P(O){return O.lifetime==="session"?f("blkLifeSession"):O.lifetime==="timed"&&O.expires_at?f("blkLifeUntil",{time:g(O.expires_at)}):f("msgDrawerPermanent")}function E(O){return O.type==="rate_limit"?f("blkRateSummary",{n:O.max_count||5,s:O.window_sec||60}):O.type==="replace"?`${O.pattern}  \u2192  ${O.replacement||""}`:O.pattern}let B=[{id:"url",key:"fltPresetUrl",pattern:"https?://[^\\s]+",action:"block"},{id:"allcaps",key:"fltPresetAllcaps",pattern:"^(?-i:(?!.*[a-z])(?=.*[A-Z][A-Z][A-Z])(?:.*?[A-Z]){8})",action:"review"},{id:"repeat",key:"fltPresetRepeat",pattern:"(.)\\1{6,}",action:"review"},{id:"emojionly",key:"blkPresetEmojiOnly",pattern:"^(?!\\s*$)(?:[\\U0001F000-\\U0001FAFF]\\uFE0F?|[\\u231A\\u231B\\u23E9-\\u23EC\\u23F0\\u23F3\\u25FD\\u25FE\\u2614\\u2615\\u2648-\\u2653\\u267F\\u2693\\u26A1\\u26AA\\u26AB\\u26BD\\u26BE\\u26C4\\u26C5\\u26CE\\u26D4\\u26EA\\u26F2\\u26F3\\u26F5\\u26FA\\u26FD\\u2705\\u270A\\u270B\\u2728\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2795-\\u2797\\u27B0\\u27BF\\u2B1B\\u2B1C\\u2B50\\u2B55]|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u21AA\\u2300-\\u23FF\\u25AA-\\u25FE\\u2600-\\u27BF\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299]\\uFE0F|[0-9#*]\\uFE0F?\\u20E3|\\u200D|\\s)+$",action:"block"}];function x(O,V){return V.find(Q=>Q.type==="regex"&&Q.pattern===O.pattern&&Q.action===O.action)}let N=[],k="all",b=null,u=!1,w=new Set,v=0,s=0,a=!0;function i(O,V,Q){return O.map(ne=>`<option value="${c(ne)}"${ne===Q?" selected":""}>${c(V(ne))}</option>`).join("")}function t(){return`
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
              ${i(m,O=>f(_[O]),"keyword")}
            </select>
            <select id="blockRuleAction" class="admin-ui-select" aria-label="${c(f("blkActionLabel"))}">
              ${i(M,O=>f($[O]),"block")}
            </select>
            <select id="blockRuleLifetime" class="admin-ui-select" aria-label="${c(f("blkLifetimeLabel"))}">
              ${q.map(O=>`<option value="${O.value}">${c(f(O.key))}</option>`).join("")}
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
          ${B.map(O=>`
            <button type="button" class="admin-flt-v4__qchip" data-flt-quick-id="${O.id}" aria-pressed="false">
              <span class="admin-flt-v4__qchip-toggle"><span class="admin-flt-v4__qchip-knob"></span></span>
              <span class="admin-flt-v4__qchip-label">${c(f(O.key))}</span>
            </button>`).join("")}
        </div>

        <div class="admin-block-listhead">
          <span class="admin-ui-seg" id="blockRuleScope" role="tablist">
            ${["all"].concat(m).map(O=>`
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
      </div>`}function l(O){let V=L(O),Q=c(O.id);return`
      <div class="hud-rule-row admin-block-row${O.enabled?"":" is-off"}" data-rule-id="${Q}" data-rule-type="${c(O.type)}"
        style="${O.enabled?"":"opacity:0.45"}">
        <span class="admin-block-row__pattern">${c(E(O))}</span>
        <span class="admin-block-row__meta">
          <span>${c(f(_[V.match]))}</span>
          <span class="admin-block-row__action" data-action="${c(V.action)}">${c(f($[V.action]||"fltActBlock"))}</span>
          <span>${c(P(O))}</span>
          ${O.timeouts?`<span class="admin-block-row__warn" title="${c(f("blkTimedOutHint"))}">${c(f("blkTimedOut",{n:O.timeouts}))}</span>`:""}
        </span>
        <label class="admin-block-row__toggle" title="${c(O.enabled?f("enabled"):f("disabled"))}">
          <input type="checkbox" class="sr-only filter-toggle-cb" data-rule-id="${Q}" ${O.enabled?"checked":""} />
          <span class="admin-filter-toggle-dot ${O.enabled?"is-on":"is-off"}"></span>
        </label>
        <button class="admin-ui-chip block-rule-edit" type="button" data-rule-id="${Q}">${c(f("blkEdit"))}</button>
        <button class="filter-delete-btn" type="button" data-rule-id="${Q}" title="${c(f("deleteRule"))}" aria-label="${c(f("deleteRule"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function d(){let O=document.getElementById("blockRuleList");if(!O)return;let V={all:N.length,keyword:0,regex:0,rate_limit:0,fingerprint:0};N.forEach(Se=>{V[L(Se).match]+=1}),Object.keys(V).forEach(Se=>{let Ce=document.querySelector(`[data-scope-count="${Se}"]`);Ce&&(Ce.textContent=String(V[Se]))}),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("moderation","blacklist",N.length||"");let Q=N.filter(Se=>Se.lifetime==="session").length,ne=document.getElementById("blockRuleClearSession");ne&&(ne.hidden=Q===0);let ce=k==="all"?N:N.filter(Se=>L(Se).match===k);O.innerHTML=ce.map(l).join(""),r(ce.length===0),e()}function r(O){let V=document.querySelector("[data-block-list-group]"),Q=document.querySelector("[data-block-empty]");if(!(!V||!Q)&&(V.hidden=O,Q.hidden=!O,Q.innerHTML="",!!O))if(window.AdminEmpty){let ne=window.AdminEmpty.renderCustom({icon:"\u2298",title:f("blkEmpty"),accent:"var(--color-ink-error)"});ne.dataset.emptyKind="filters",Q.appendChild(ne)}else Q.innerHTML=`<div class="admin-block-empty" data-empty-kind="filters">${c(f("blkEmpty"))}</div>`}function e(){B.forEach(O=>{let V=document.querySelector(`[data-flt-quick-id="${O.id}"]`);if(!V)return;let Q=x(O,N),ne=!!Q&&Q.enabled!==!1;V.classList.toggle("is-active",ne),V.setAttribute("aria-pressed",ne?"true":"false")})}let n=0,o=new Map;async function p(){let O=++n;try{let V=await window.csrfFetch("/admin/filters/list");if(!V.ok)throw new Error("HTTP "+V.status);let Q=await V.json();if(O!==n)return;N=Array.isArray(Q.rules)?Q.rules:[],o.forEach((ne,ce)=>{O>=ne&&o.delete(ce)}),a=Q.session_live!==!1}catch(V){if(O!==n)return;console.error("Failed to fetch block rules:",V),window.showToast(f("fetchFiltersFailed"),!1)}d(),F()}function F(){let O=I("blockRuleLifetime");if(!O)return;let V=O.querySelector('option[value="session"]'),Q=a||!!(b&&b.lifetime==="session");V&&(V.hidden=!Q,V.disabled=!Q),!Q&&O.value==="session"&&(O.value="permanent")}function I(O){return document.getElementById(O)}function D(){let O=I("blockRuleMatch").value,V=I("blockRuleAction"),Q=A[O];Array.from(V.options).forEach(ne=>{ne.disabled=Q.indexOf(ne.value)===-1}),Q.indexOf(V.value)===-1&&(V.value=Q[0]),V.disabled=Q.length===1,I("blockRuleInput").placeholder=f(C[O]),I("blockRuleReplacement").hidden=V.value!=="replace",document.querySelectorAll("[data-block-rate]").forEach(ne=>{ne.hidden=O!=="rate_limit"})}function U(){let O=I("blockRuleMatch").value,V=I("blockRuleAction").value,Q=I("blockRuleInput").value||"",ne={type:T(O,V),pattern:O==="regex"?Q:Q.trim(),action:V,priority:parseInt(I("blockRulePriority").value,10)||0};return b&&b.type===ne.type&&(ne.type==="fingerprint"||ne.type==="rate_limit")&&(ne.action=b.action||V),ne.type==="replace"&&(ne.replacement=I("blockRuleReplacement").value||""),ne.type==="rate_limit"&&(ne.max_count=parseInt(I("blockRuleMaxCount").value,10)||5,ne.window_sec=parseFloat(I("blockRuleWindowSec").value)||60),Object.assign(ne,y(I("blockRuleLifetime").value))}function z(O,V){let Q=O&&O.code;return f(Q==="duplicate"?"blkErrDuplicate":Q==="invalid_regex"?"blkErrRegex":Q==="invalid_replacement"?"blkErrReplacement":Q==="unsafe_regex"?"blkErrUnsafe":Q==="regex_timeout"?"blkErrTimeout":Q==="no_session"?"blkErrNoSession":Q==="save_failed"?"blkErrNotSaved":Q==="conflict"?"blkErrConflict":Q==="regex_busy"?"blkErrBusy":V)}let se=0,G=0;function R(){let O=I("blockRulePreview");O&&(O.textContent="",O.dataset.state="")}function h(){clearTimeout(se),se=setTimeout(S,500)}async function S(){let O=I("blockRulePreview");if(!O)return;let V=I("blockRuleMatch").value,Q=U();if(!Q.pattern||V==="rate_limit"||V==="fingerprint"){R();return}let ne=++G;try{let ce=await window.csrfFetch("/admin/filters/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:Q})}),Se=await ce.json().catch(()=>({}));if(ne!==G)return;ce.ok?Se.timed_out?(O.dataset.state="fail",O.textContent=f("blkPreviewTimedOut")):Se.checked?(O.dataset.state=Se.matched?"hit":"",O.textContent=f("blkPreviewResult",{checked:Se.checked,matched:Se.matched})+(Se.samples&&Se.samples[0]?" "+f("blkPreviewExample",{text:Se.samples[0]}):"")):(O.dataset.state="",O.textContent=f("blkPreviewNoMessages")):(O.dataset.state="fail",O.textContent=z(Se,"testError"))}catch{ne===G&&R()}}function K(){v+=1,clearTimeout(se),G+=1,R(),b=null,I("blockRuleInput").value="",I("blockRuleReplacement").value="",I("blockRuleMatch").value="keyword",I("blockRuleAction").value="block";let O=I("blockRuleLifetime"),V=O.querySelector('option[value="keep"]');V&&V.remove(),O.value="permanent",I("blockRulePriority").value="0",I("blockRuleSubmit").textContent=f("modAddWordBtn"),I("blockRuleCancel").hidden=!0,D(),F()}function H(O){v+=1,b=O;let V=L(O);I("blockRuleMatch").value=V.match,D(),I("blockRuleAction").value=V.action,I("blockRuleInput").value=O.pattern||"",I("blockRuleReplacement").value=O.replacement||"",I("blockRuleMaxCount").value=String(O.max_count||5),I("blockRuleWindowSec").value=String(O.window_sec||60),I("blockRulePriority").value=String(O.priority||0);let Q=I("blockRuleLifetime"),ne=Q.querySelector('option[value="keep"]');if(ne&&ne.remove(),O.lifetime==="timed"&&O.expires_at){let ce=document.createElement("option");ce.value="keep",ce.textContent=P(O),Q.insertBefore(ce,Q.firstChild),Q.value="keep"}else Q.value=O.lifetime==="session"?"session":"permanent";D(),F(),I("blockRuleSubmit").textContent=f("blkSave"),I("blockRuleCancel").hidden=!1,I("blockRuleInput").focus()}async function W(){if(u)return;let O=U();if(!O.pattern&&O.type!=="rate_limit"){window.showToast(f("patternRequired"),!1),I("blockRuleInput").focus();return}let V=b,Q=v,ne=()=>Q===v,ce=V?"/admin/filters/update":"/admin/filters/add",Se=V?{rule_id:V.id,updates:O}:O,Ce=I("blockRuleSubmit"),Ue=++s;u=!0,V&&w.add(V.id),Ce&&(Ce.disabled=!0);try{let De=await window.csrfFetch(ce,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Se)}),qe=await De.json().catch(()=>({}));if(V&&De.status===404){ne()&&K(),await p(),window.showToast(f("blkErrGone"),!1);return}if(!De.ok){window.showToast(z(qe,V?"updateRuleFailed":"addRuleFailed"),!1);return}ne()&&K(),V&&o.set(V.id,n+1),await p(),V?window.showToast(f("blkUpdated"),!0):window.AdminQuickAction&&qe.rule_id?window.AdminQuickAction.fire({label:f("blkAdded",{pattern:O.pattern||E(O)}),undo:{label:f("histUndo"),run:async()=>{if(!await Z(qe.rule_id))throw new Error("remove failed")}}}):window.showToast(f("ruleAdded"),!0)}catch(De){console.error("Save block rule error:",De),window.showToast(f(V?"updateRuleFailed":"addRuleFailed"),!1)}finally{V&&w.delete(V.id),Ue===s&&(u=!1),Ce&&(Ce.disabled=!1)}}async function Z(O){let V=await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:O})});return V.ok&&await p(),V.ok}async function ee(O){let V=N.find(ne=>ne.id===O);if(await window.HudConfirm?.open({icon:"\u2298",title:f("filtersDeleteTitle"),severity:"danger",bodyText:V?E(V):"",confirmLabel:f("filtersDeleteConfirm")}))try{await Z(O)?(b&&b.id===O&&K(),window.showToast(f("ruleDeleted"),!0)):window.showToast(f("deleteRuleFailed"),!1)}catch(ne){console.error("Delete block rule error:",ne),window.showToast(f("deleteRuleFailed"),!1)}}let ae={};async function le(O,V){try{let Q=await window.csrfFetch("/admin/filters/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:O,updates:{enabled:V}})}),ne=await Q.json().catch(()=>({}));if(!Q.ok)return window.showToast(z(ne,"updateRuleFailed"),!1),!1;let ce=N.find(Se=>Se.id===O);return ce&&(ce.enabled=V),e(),!0}catch(Q){return console.error("Toggle block rule error:",Q),window.showToast(f("updateRuleFailed"),!1),!1}}function ue(O,V){let Q=Array.from(document.querySelectorAll("#blockRuleList .admin-block-row")).find(Se=>Se.dataset.ruleId===O);if(!Q)return;let ne=Q.querySelector(".filter-toggle-cb");ne&&(ne.checked=V);let ce=Q.querySelector(".admin-filter-toggle-dot");ce&&(ce.classList.toggle("is-on",V),ce.classList.toggle("is-off",!V)),Q.classList.toggle("is-off",!V),Q.style.opacity=V?"":"0.45"}async function Ie(O,V){let Q=ae[O]||(ae[O]={want:V,busy:!1});if(Q.want=V,Q.busy)return null;Q.busy=!0;try{let ne;do if(ne=Q.want,!await le(O,ne))return await p(),!1;while(Q.want!==ne);return ue(O,ne),!0}finally{delete ae[O]}}async function ke(){let O=N.filter(Q=>Q.lifetime==="session").length;if(await window.HudConfirm?.open({icon:"\u2298",title:f("blkClearSessionTitle"),severity:"danger",bodyText:f("blkClearSessionBody",{n:O}),confirmLabel:f("blkClearSession")}))try{let Q=await window.csrfFetch("/admin/filters/clear-session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),ne=await Q.json().catch(()=>({}));if(!Q.ok)throw new Error("HTTP "+Q.status);window.showToast(f("blkClearedSession",{n:ne.removed||0}),!0),await p()}catch(Q){console.error("Clear session rules error:",Q),window.showToast(f("deleteRuleFailed"),!1)}}async function xe(O){let V=B.find(ce=>ce.id===O);if(!V)return;let Q=f(V.key),ne=x(V,N);if(ne&&ne.enabled===!1){await Ie(ne.id,!0)&&(window.showToast(f("filtersToastEnabled",{label:Q}),!0),await p());return}if(ne){let ce=await Z(ne.id).catch(()=>!1);window.showToast(ce?f("filtersToastDisabled",{label:Q}):f("filtersToastDisableFailed"),ce);return}try{let ce=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"regex",pattern:V.pattern,action:V.action,priority:50,lifetime:a?"session":"permanent"})});if(!ce.ok){let Se=await ce.json().catch(()=>({}));window.showToast(f("filtersToastEnableFailed",{msg:z(Se,"addRuleFailed")}),!1);return}window.showToast(f("filtersToastEnabled",{label:Q}),!0),await p()}catch{window.showToast(f("filtersToastEnableFailed",{msg:""}),!1)}}async function X(){let O=I("filterTestText"),V=I("filterTestResult"),Q=(O.value||"").trim();if(!Q){window.showToast(f("sampleTextRequired"),!1),O.focus();return}let ne=U();if(!ne.pattern&&ne.type!=="rate_limit"){window.showToast(f("patternRequired"),!1),I("blockRuleInput").focus();return}V.textContent=f("testing");try{let ce=await window.csrfFetch("/admin/filters/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:ne,text:Q})}),Se=await ce.json().catch(()=>({}));if(!ce.ok){V.textContent=z(Se,"testError");return}let Ce={block:f("blocked"),replace:f("replaced"),allow:f("allowed"),review:f("fltActReview")}[Se.action]||f("noMatch");V.dataset.verdict=Se.action||"pass",V.textContent=Se.action==="replace"?`${Ce} \u2192 ${Se.text||""}`:Ce}catch(ce){console.error("Test block rule error:",ce),V.textContent=f("testError")}}let te=6,re=[],oe=0,me=null,de=null;function he(O){let V=new Date(O*1e3),Q=ne=>String(ne).padStart(2,"0");return`${Q(V.getHours())}:${Q(V.getMinutes())}:${Q(V.getSeconds())}`}let Te={BLOCK:"fltActBlock",REPLACE:"fltActReplace",MASK:"fltActReplace",ALLOW:"fltActAllow",REVIEW:"fltActReview"};function Le(){let O=I("filterLiveLog");if(O){if(re.length===0){O.innerHTML=`<div class="admin-block-empty">${c(f("fltNoEvents"))}</div>`;return}O.innerHTML=re.map(V=>{let Q=String(V.action||"").toUpperCase(),ne=Te[Q]?f(Te[Q]):Q,ce=String(V.source||"").slice(0,16);return`<div class="admin-filter-log-row" data-action="${c(Q)}">
        <span class="admin-filter-log-row__time">${c(he(V.ts))}</span>
        <span class="admin-filter-log-row__action">${c(ne)}</span>
        <span class="admin-filter-log-row__text">\u300C${c(V.text_excerpt||"")}\u300D<span class="admin-filter-log-row__rule"> \u2014 ${c(f("blkLogRule",{pattern:V.pattern||""}))}${ce?" \xB7 "+c(ce):""}</span></span>
      </div>`}).join("")}}async function Be(){try{let O=await fetch("/admin/session/current",{credentials:"same-origin"});if(!O.ok)return;let V=(await O.json()).status==="live";if(V===a)return;a=V,F(),p()}catch{}}async function Ne(){try{let O=await fetch(`/admin/filters/events?since=${oe}`,{credentials:"same-origin"});if(!O.ok)return;let V=await O.json();if(!Array.isArray(V.events)||V.events.length===0)return;for(re.unshift(...V.events);re.length>te;)re.pop();oe=V.latest_seq||oe,Le()}catch{}}function Ae(O){I("blockRuleMatch").addEventListener("change",D),I("blockRuleAction").addEventListener("change",D),I("blockRuleMatch").addEventListener("change",h),I("blockRuleAction").addEventListener("change",h),I("blockRuleInput").addEventListener("input",h),I("blockRuleSubmit").addEventListener("click",W),I("blockRuleCancel").addEventListener("click",K),I("blockRuleInput").addEventListener("keydown",ne=>{ne.key==="Enter"&&!ne.isComposing&&(ne.preventDefault(),W())}),I("filterTestBtn").addEventListener("click",X),I("filterTestText").addEventListener("keydown",ne=>{ne.key==="Enter"&&!ne.isComposing&&(ne.preventDefault(),X())}),I("blockRuleClearSession").addEventListener("click",ke),O.querySelector("[data-flt-quick]").addEventListener("click",ne=>{let ce=ne.target.closest("[data-flt-quick-id]");ce&&xe(ce.dataset.fltQuickId)});let V=I("blockRuleScope");V.addEventListener("click",ne=>{let ce=ne.target.closest("[data-scope]");ce&&(k=ce.dataset.scope,V.querySelectorAll("[data-scope]").forEach(Se=>Se.classList.toggle("is-active",Se===ce)),d())});let Q=I("blockRuleList");Q.addEventListener("change",ne=>{let ce=ne.target.closest(".filter-toggle-cb");if(!ce)return;Ie(ce.dataset.ruleId,ce.checked);let Se=ce.closest(".admin-block-row"),Ce=Se?.querySelector(".admin-filter-toggle-dot");Ce&&(Ce.classList.toggle("is-on",ce.checked),Ce.classList.toggle("is-off",!ce.checked)),Se&&(Se.style.opacity=ce.checked?"":"0.45")}),Q.addEventListener("click",ne=>{let ce=ne.target.closest(".filter-delete-btn");if(ce)return ee(ce.dataset.ruleId);let Se=ne.target.closest(".block-rule-edit");if(Se){let Ce=N.find(Ue=>Ue.id===Se.dataset.ruleId);Ce&&o.has(Ce.id)&&!w.has(Ce.id)?p():Ce&&!w.has(Ce.id)&&H(Ce)}}),me&&me(),me=window.AdminUtils.pollWhileVisible({el:()=>I("filterLiveLog"),intervalMs:4e3,tick:Ne}),de&&de(),de=window.AdminUtils.pollWhileVisible({el:()=>I("sec-blacklist"),intervalMs:1e4,tick:Be})}function Me(){let O=document.getElementById("settings-grid");if(!O)return;b=null,k="all",u=!1,s+=1,v+=1,O.insertAdjacentHTML("beforeend",t());let V=document.getElementById("sec-blacklist");Ae(V),D(),Le(),p()}let Re=!1;document.addEventListener("admin-route-applied",O=>{let V=!!(O.detail&&O.detail.route==="moderation"&&O.detail.leaf==="blacklist");V&&!Re&&document.getElementById("blockRuleList")&&p(),Re=V});function Pe(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let O=()=>document.getElementById("settings-grid")&&!document.getElementById("sec-blacklist");new MutationObserver(()=>{O()&&Me()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),O()&&Me()}window.AdminBlockRules={viewOf:L,typeFor:T,lifetimePayload:y,ACTIONS_FOR_MATCH:A,QUICK:B,refresh:p},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Pe):Pe()})()});var vn=ge(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function f(){return`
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
    `}function m(q){var L=ServerI18n.t("fingerprintState_"+q),T="";return q==="blocked"?T=" is-crimson":q==="flagged"?T=" is-amber":q==="active"?T=" is-cyan":T=" is-mute",'<span class="admin-fp-state'+T+'">'+c(L)+"</span>"}function _(q){if(!q)return"\u2014";try{var L=new Date(q*1e3);return L.toLocaleTimeString()}catch{return String(q)}}function M(q){var L=document.getElementById("adminFingerprintTableWrap");if(L){if(!q||q.length===0){L.innerHTML="";var T=window.AdminEmpty.render("audience");T.dataset.emptyKind="fingerprints",L.appendChild(T);return}var y='<div class="admin-fp-row admin-fp-row--head"><span>'+c(ServerI18n.t("fingerprintCol_hash"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ip"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ua"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_msgs"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_rate"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_blocked"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_state"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_lastSeen"))+"</span></div>",g=q.map(function(P){var E=P.blocked|0,B=P.hash||"",x=B.slice(0,8);return'<div class="admin-fp-row admin-fp-data" data-fp-hash="'+c(B)+'"><span class="admin-fp-hash admin-identity-fp" title="'+c(B)+'">fp:'+c(x)+'</span><span class="admin-fp-ip admin-identity-ip">'+c(P.ip||"\u2014")+'</span><span class="admin-fp-ua" title="'+c(P.ua||"")+'">'+c(P.ua||"\u2014")+'</span><span class="admin-fp-num">'+(P.msgs|0)+'</span><span class="admin-fp-num">'+(P.rate_per_min|0)+'/m</span><span class="admin-fp-num '+(E>0?"is-crimson":"is-mute")+'">'+E+"</span><span>"+m(P.state||"active")+'</span><span class="admin-fp-ts">'+c(_(P.last_seen))+"</span></div>"}).join("");L.innerHTML=y+g}}async function $(){var q=document.getElementById("adminFingerprintCount");try{var L=await fetch("/admin/fingerprints?limit=100",{method:"GET",credentials:"same-origin"});if(!L.ok)throw new Error("HTTP "+L.status);var T=await L.json(),y=T.records||[];if(M(y),q){var g=T.count||y.length,P=T.flagged!=null?T.flagged:y.filter(function(B){return B.state==="flagged"||B.state==="blocked"}).length;q.textContent=ServerI18n.t("fpCountSummary",{unique:g,flagged:P})}}catch(B){console.error("[admin-fingerprints] fetch failed:",B);var E=document.getElementById("adminFingerprintTableWrap");E&&(E.innerHTML='<span class="hud-pill is-danger">'+c(ServerI18n.t("loadFingerprintsFailed"))+"</span>")}}async function A(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("fpResetTitle"),subtitle:ServerI18n.t("cfmSubResetFingerprints"),severity:"danger",body:ServerI18n.t("fingerprintResetConfirm"),confirmLabel:ServerI18n.t("fpResetConfirm")}))try{var L=await window.csrfFetch("/admin/fingerprints/reset",{method:"POST"});if(L.ok)window.showToast(ServerI18n.t("fingerprintResetOk")),await $();else{var T=await L.json().catch(function(){return{}});window.showToast(T.error||ServerI18n.t("fingerprintResetFailed"),!1)}}catch(y){console.error("[admin-fingerprints] reset error:",y),window.showToast(ServerI18n.t("fingerprintResetFailed"),!1)}}function C(){var q=document.getElementById("moderation-grid")||document.getElementById("settings-grid");if(!(!q||document.getElementById("sec-fingerprints"))){q.insertAdjacentHTML("beforeend",f());var L=document.getElementById("adminFingerprintRefreshBtn");L&&L.addEventListener("click",$);var T=document.getElementById("adminFingerprintResetBtn");T&&T.addEventListener("click",A)}}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",C),C(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById("sec-fingerprints"),intervalMs:1e4,tick:$}))})})()});var hn=ge(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;let f=(t,l)=>{let d=window.ServerI18n?.t?.(t);return d&&d!==t?d:l||t};document.addEventListener("admin-route-mount",({detail:t})=>{if(t.route!=="widgets"||document.getElementById("sec-widgets"))return;let l=document.getElementById("assets-grid");l&&m(l)});function m(t){let l=document.createElement("div");l.id="sec-widgets",l.className="admin-widgets-page hud-page-stack lg:col-span-2";let d=location.origin+"/overlay";l.dataset.tpl="B",l.innerHTML=`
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
                <code class="admin-ow-url" data-ow-obs-url>${c(d)}</code>
                <button type="button" class="admin-ui-action admin-widget-toolbar-action" data-ow-copy>${c(f("widgetsCopyBtn"))}</button>
              </div>
              <div class="admin-ow-card-meta">
                <span>${c(f("widgetsResolutionHint"))}</span><code>1920 \xD7 1080</code>
              </div>
            </div>
          </aside>
        </div>`,t.appendChild(l);let r=document.getElementById("widget-add"),e=l.querySelector("[data-ow-addmenu]");r.addEventListener("click",n=>{n.stopPropagation(),e.hidden=!e.hidden}),e.addEventListener("click",n=>{let o=n.target.closest("[data-ow-add]")?.dataset.owAdd;o&&(e.hidden=!0,$(o))}),document.addEventListener("click",n=>{!e.hidden&&!n.target.closest(".admin-ui-page-actions")&&(e.hidden=!0)}),document.getElementById("widget-clear-all").addEventListener("click",L),l.querySelector("[data-ow-copy]")?.addEventListener("click",()=>{let n=l.querySelector("[data-ow-obs-url]")?.textContent||"";window.AdminUtils.copyText(n,ServerI18n.t("widgetsToastUrlCopied"))}),M()}async function _(t,l="GET",d=null){let r={method:l,headers:{"Content-Type":"application/json"},credentials:"same-origin"};if(d){let n=document.querySelector('meta[name="csrf-token"]');n&&(r.headers["X-CSRF-Token"]=n.content),r.body=JSON.stringify(d)}return(await fetch("/admin/widgets/"+t,r)).json()}async function M(){try{let t=await _("list");y(t.widgets||[])}catch(t){console.error("[admin-widgets] Load failed:",t)}}async function $(t){let l={scoreboard:{title:"Score",teams:[{name:"Team A",score:0,color:"#38bdf8"},{name:"Team B",score:0,color:"#fbbf24"}],position:"top-left"},ticker:{messages:["Welcome!","Subscribe for updates"],speed:60,position:"bottom-center"},label:{text:"Hello World",fontSize:28,position:"top-right"}};try{await _("create","POST",{type:t,config:l[t]||{}}),M()}catch(d){console.error("[admin-widgets] Create failed:",d)}}async function A(t){let l=ServerI18n.t("widgetDeleteConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteWidget"),severity:"danger",body:l,confirmLabel:ServerI18n.t("widgetsDeleteConfirmBtn")}))try{await _("delete","POST",{id:t}),M()}catch(r){console.error("[admin-widgets] Delete failed:",r)}}async function C(t,l){try{await _("update","POST",{id:t,config:l}),M()}catch(d){console.error("[admin-widgets] Update failed:",d)}}async function q(t,l,d){try{await _("score","POST",{id:t,team_index:l,delta:d}),M()}catch(r){console.error("[admin-widgets] Score update failed:",r)}}async function L(){let t=ServerI18n.t("widgetClearConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsClearTitle"),subtitle:ServerI18n.t("cfmSubClearWidgets"),severity:"danger",body:t,confirmLabel:ServerI18n.t("clearAll")}))try{await _("clear","POST",{}),M()}catch(d){console.error("[admin-widgets] Clear failed:",d)}}let T=["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right","center"];function y(t){let l=document.getElementById("widgets-list");if(l){if(l.innerHTML="",u(t),t.length===0){let d=window.AdminEmpty.renderCustom({icon:"\u2B1A",title:ServerI18n.t("widgetNone"),desc:ServerI18n.t("widgetsEmptyDesc"),actionLabel:ServerI18n.t("widgetsEmptyAction"),action:()=>document.getElementById("widget-add")?.click()});d.dataset.emptyKind="widgets",l.appendChild(d);return}t.forEach(d=>{l.appendChild(x(d))})}}let g={scoreboard:"\u25A6",ticker:"\u224B",label:"\u25AD"};function P(t){return f("widgetPos_"+String(t||"top-left").replace("-","_"),t||"")}function E(t){let l=t.config||{},d="";t.type==="scoreboard"?d=(l.teams||[]).map(e=>`${e.name} ${e.score}`).join(" \xB7 "):t.type==="ticker"?(d=(l.messages||[])[0]||"",d&&(d=`\u300C${d}\u300D`)):t.type==="label"&&(d=l.text?`\u300C${l.text}\u300D`:"");let r=P(t.position);return d?`${d} \xB7 ${r}`:r}function B(t){return t==="scoreboard"?f("widgetScoreboard"):t==="ticker"?f("widgetTicker"):t==="label"?f("widgetLabel"):t}function x(t){let l=document.createElement("div");l.className="admin-widget-card",t.visible!==!1&&l.classList.add("is-on");let d=document.createElement("button");d.type="button",d.className="admin-widget-summary",d.setAttribute("aria-expanded","false"),d.innerHTML='<span class="admin-widget-summary-icon" aria-hidden="true">'+c(g[t.type]||"\u25AB")+'</span><span class="admin-widget-summary-name">'+c(B(t.type))+'</span><span class="admin-widget-summary-text">'+c(E(t))+"</span>"+(t.visible===!1?'<span class="admin-widget-summary-off">'+c(f("widgetHiddenChip"))+"</span>":"")+'<span class="admin-widget-summary-chev" aria-hidden="true">\u203A</span>',l.appendChild(d);let r=document.createElement("div");r.className="admin-widget-card-body",r.hidden=!0,d.addEventListener("click",()=>{r.hidden=!r.hidden,d.setAttribute("aria-expanded",r.hidden?"false":"true"),l.classList.toggle("is-open",!r.hidden)});let e=i(f("widgetPosition"),T,t.position,F=>C(t.id,{position:F}));r.appendChild(e),t.type==="scoreboard"?w(r,t):t.type==="ticker"?v(r,t):t.type==="label"&&s(r,t);let n=document.createElement("div");n.className="admin-widget-card-actions";let o=document.createElement("button");o.type="button",o.className="admin-ui-action admin-widget-card-action",o.textContent=t.visible?f("widgetHide"):f("widgetShow"),o.addEventListener("click",()=>C(t.id,{visible:!t.visible})),n.appendChild(o);let p=document.createElement("button");return p.type="button",p.className="admin-ui-action is-danger admin-widget-card-action",p.textContent=f("remove"),p.addEventListener("click",()=>A(t.id)),n.appendChild(p),r.appendChild(n),l.appendChild(r),l}let N={"top-left":[0,0],"top-center":[1,0],"top-right":[2,0],center:[1,1],"bottom-left":[0,2],"bottom-center":[1,2],"bottom-right":[2,2]};function k(t,l){let d="top-left",r=1/0;for(let[e,[n,o]]of Object.entries(N)){let p=t-n/2,F=l-o/2,I=p*p+F*F;I<r&&(r=I,d=e)}return d}function b(t){let l=t.config||{};return t.type==="scoreboard"?(l.teams||[]).map(d=>`${d.name} ${d.score}`).join("  ")||f("widgetScoreboard"):t.type==="ticker"?(l.messages||[])[0]||f("widgetTicker"):t.type==="label"?l.text||f("widgetLabel"):t.type}function u(t){let l=document.querySelector("[data-ow-stage]");if(l){if(l.innerHTML="",!t.length){l.innerHTML='<span class="admin-ow-stage-empty">'+c(f("widgetsStageEmpty"))+"</span>";return}t.forEach(d=>{let r=document.createElement("div");r.className="admin-ow-box is-"+(d.position||"top-left"),d.visible===!1&&r.classList.add("is-off"),r.dataset.owBox=d.id,r.draggable=!0,r.textContent=b(d),r.title=B(d.type),r.addEventListener("dragend",e=>{let n=l.getBoundingClientRect();if(!n.width||!n.height)return;let o=(e.clientX-n.left)/n.width,p=(e.clientY-n.top)/n.height;if(o<0||o>1||p<0||p>1)return;let F=k(o,p);F!==d.position&&C(d.id,{position:F})}),l.appendChild(r)})}}function w(t,l){let d=l.config||{},r=a(window.ServerI18n?.t?.("widgetScoreboardTitle")||"TITLE",d.title||"",e=>C(l.id,{title:e}));t.appendChild(r),(d.teams||[]).forEach((e,n)=>{let o=document.createElement("div");o.className="admin-widget-team";let p=document.createElement("input");p.type="color",p.value=e.color||"#38bdf8",p.className="admin-widget-team-color",p.addEventListener("change",()=>{let z=[...d.teams];z[n]={...z[n],color:p.value},C(l.id,{teams:z})}),o.appendChild(p);let F=document.createElement("input");F.type="text",F.value=e.name,F.className="admin-widget-input",F.addEventListener("change",()=>{let z=[...d.teams];z[n]={...z[n],name:F.value},C(l.id,{teams:z})}),o.appendChild(F);let I=document.createElement("span");I.className="admin-widget-team-score",I.textContent=e.score,o.appendChild(I);let D=document.createElement("button");D.type="button",D.className="admin-widget-step",D.textContent="\u2212",D.addEventListener("click",()=>q(l.id,n,-1)),o.appendChild(D);let U=document.createElement("button");U.type="button",U.className="admin-widget-step",U.textContent="+",U.addEventListener("click",()=>q(l.id,n,1)),o.appendChild(U),t.appendChild(o)})}function v(t,l){let d=l.config||{},r=document.createElement("div");r.className="admin-widget-row";let e=document.createElement("span");e.className="lbl",e.textContent=window.ServerI18n?.t?.("speed")||"SPEED",r.appendChild(e);let n=document.createElement("input");n.type="range",n.min="10",n.max="200",n.value=d.speed||60,n.style.flex="1",n.addEventListener("change",()=>{C(l.id,{speed:parseInt(n.value)})}),r.appendChild(n);let o=document.createElement("span");o.style.cssText="min-width:38px;font-family:var(--font-mono);font-size:13px;color: var(--color-ink-accent);text-align:right",o.textContent=n.value,n.addEventListener("input",()=>{o.textContent=n.value}),r.appendChild(o),t.appendChild(r);let p=document.createElement("div");p.className="admin-widget-row",p.style.alignItems="flex-start";let F=document.createElement("span");F.className="lbl",F.textContent=window.ServerI18n?.t?.("widgetTickerMessages")||"MESSAGES",p.appendChild(F);let I=document.createElement("textarea");I.className="admin-widget-textarea",I.value=(d.messages||[]).join(`
`),I.rows=3,I.placeholder=ServerI18n.t("widgetTickerPlaceholder"),I.addEventListener("change",()=>{let D=I.value.split(`
`).filter(U=>U.trim());C(l.id,{messages:D})}),p.appendChild(I),t.appendChild(p)}function s(t,l){let d=l.config||{};t.appendChild(a(window.ServerI18n?.t?.("widgetLabelText")||"TEXT",d.text||"",r=>C(l.id,{text:r}))),t.appendChild(a(window.ServerI18n?.t?.("size")||"SIZE",String(d.fontSize||24),r=>C(l.id,{fontSize:parseInt(r)||24}),"number"))}function a(t,l,d,r="text"){let e=document.createElement("div");e.className="admin-widget-row";let n=document.createElement("span");n.className="lbl",n.textContent=t,e.appendChild(n);let o=document.createElement("input");return o.type=r,o.value=l,o.className="admin-widget-input",o.addEventListener("change",()=>d(o.value)),e.appendChild(o),e}function i(t,l,d,r){let e=document.createElement("div");e.className="admin-widget-row";let n=document.createElement("span");n.className="lbl",n.textContent=t,e.appendChild(n);let o=document.createElement("select");return o.className="admin-widget-select",l.forEach(p=>{let F=document.createElement("option");F.value=p,F.textContent=p,p===d&&(F.selected=!0),o.appendChild(F)}),o.addEventListener("change",()=>r(o.value)),e.appendChild(o),e}})})()});var gn=ge(()=>{(function(){"use strict";if(!document.body||!document.body.classList.contains("admin-body"))return;let c=["live","polls","moderation","viewer","widgets","effects","assets","system","history","notifications","audience","overlay","about"];function f(){let G=window.ADMIN_ROUTES||{},R={};return c.forEach(h=>{let S=G[h];S&&S.title&&(R[h]={title:S.title})}),R}let m=[{labelKey:"styleThemePacks",route:"viewer/themes",section:"sec-themes"},{labelKey:"cmdkSettingViewerDefaults",route:"viewer/defaults",section:"sec-viewer-config-defaults"},{labelKey:"cmdkSettingViewerTheme",route:"viewer/page",section:"sec-viewer-theme"},{labelKey:"cmdkSettingViewerLimits",route:"viewer/limits",section:"sec-viewer-config-limits"},{labelKey:"overlayLayoutFoldTitle",route:"overlay",section:"sec-overlay-layout"},{labelKey:"cmdkSettingBlacklist",route:"moderation/blacklist",section:"sec-blacklist"},{labelKey:"cmdkSettingRatelimit",route:"moderation/ratelimit",section:"sec-ratelimit"},{labelKey:"cmdkSettingEffects",route:"effects",section:"sec-effects"},{labelKey:"cmdkSettingEffectsMgmt",route:"effects",section:"sec-effects-mgmt"},{labelKey:"adminRouteTitle_security",route:"system/security",section:"admin-security-v2-page"},{labelKey:"adminRouteTitle_backup",route:"system/backup",section:"admin-backup-v2-page"},{labelKey:"adminRouteTitle_integrations",route:"system/integrations",section:"sec-extensions-overview"},{labelKey:"tabExtPlugins",route:"system/plugins",section:"sec-plugins"},{labelKey:"tabExtApiKeys",route:"system/api-tokens",section:"sec-api-tokens-overview"},{labelKey:"adminRouteTitle_firetoken",route:"system/firetoken",section:"sec-firetoken-overview"},{label:"Emoji",route:"assets/emojis",section:"sec-emojis"},{label:"Stickers",route:"assets/stickers",section:"sec-stickers"},{label:"Sounds",route:"assets/sounds",section:"sec-sounds"},{labelKey:"adminRouteTitle_fonts",route:"assets/fonts",section:"sec-fonts"},{labelKey:"tabExtWebhooks",route:"system/webhooks",section:"sec-webhooks"},{labelKey:"tabExtScheduler",route:"system/scheduler",section:"sec-scheduler"},{label:"Fingerprints",route:"moderation/bans",section:"sec-fingerprints"},{labelKey:"cmdkSettingSystemOverview",route:"system",section:"sec-system-overview"}],_=[{id:"actions",labelKey:"cmdkGroupActions",types:["action"]},{id:"pages",labelKey:"cmdkGroupPages",types:["route","setting","theme"]},{id:"messages",labelKey:"cmdkGroupMessages",types:["message","user"]}];function M(){let G=document.querySelector('meta[name="csrf-token"]');return G&&G.content||""}function $(G,R){if(typeof window.csrfFetch=="function")return window.csrfFetch(G,R);let h=Object.assign({credentials:"same-origin"},R||{}),S=new Headers(R&&R.headers||{});return S.set("X-CSRF-Token",M()),h.headers=S,fetch(G,h)}function A(G,R){typeof window.showToast=="function"&&window.showToast(G,R!==!1)}let C=[{id:"restart-effects",labelKey:"cmdkActionReloadEffects",subKey:"adminNavEffects",action:()=>$("/effects/reload",{method:"POST"}).then(G=>A(G.ok?ServerI18n.t("effectsReloadFallback"):ServerI18n.t("cmdkToastEffectsReloadFailed"),G.ok)).catch(()=>A(ServerI18n.t("cmdkToastEffectsReloadFailed"),!1))},{id:"overlay-off",labelKey:"broadcastBigPause",subKey:"adminNavOverlay",action:()=>window.AdminOverlayControl?.setDisplay(!1)},{id:"reset-poll",labelKey:"cmdkActionResetPoll",subKey:"adminNavPolls",action:()=>$("/admin/poll/reset",{method:"POST"}).then(G=>A(G.ok?ServerI18n.t("cmdkToastPollReset"):ServerI18n.t("cmdkToastPollResetFailed"),G.ok)).catch(()=>A(ServerI18n.t("cmdkToastPollResetFailed"),!1))},{id:"clear-history",labelKey:"cmdkActionClearHistory",subKey:"adminNavHistory",action:async()=>{if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("cmdkActionClearHistory"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("cmdkClearHistoryBody"),confirmLabel:ServerI18n.t("cmdkClearHistoryConfirm")}))return $("/admin/history/clear",{method:"POST"}).then(R=>A(R.ok?ServerI18n.t("cmdkToastHistoryCleared"):ServerI18n.t("cmdkToastHistoryClearFailed"),R.ok)).catch(()=>A(ServerI18n.t("cmdkToastHistoryClearFailed"),!1))}},{id:"logout",labelKey:"logout",sub:"",action:()=>fetch("/logout",{method:"POST",credentials:"same-origin"}).finally(()=>location.reload())},{id:"reload-page",labelKey:"cmdkActionReloadPage",sub:"",action:()=>location.reload()}],q=null,L=null,T=null,y="",g=[],P=[],E=0,B=null,x=null,N=null,k=15e3;function b(G){return String(G??"").replace(/[&<>"']/g,R=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[R])}function u(G,R){if(!R)return 0;let h=String(G||"").toLowerCase(),S=R.toLowerCase(),K=0,H=0,W=0,Z=0;for(;K<h.length&&H<S.length;)h[K]===S[H]?(H++,Z++,W+=2+Z):Z=0,K++;return H<S.length?-1:(h.startsWith(S)&&(W+=10),W)}function w(){let G=document.createElement("div");G.className="admin-cmdk",G.setAttribute("hidden",""),G.setAttribute("aria-hidden","true"),G.innerHTML=`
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
    `,document.body.appendChild(G),q=G,L=G.querySelector(".admin-cmdk-input"),T=G.querySelector(".admin-cmdk-list"),G.addEventListener("click",R=>{R.target.matches("[data-cmdk-close]")&&z()}),L.addEventListener("input",R=>{y=R.target.value,I()}),L.addEventListener("keydown",v),T.addEventListener("click",R=>{let h=R.target.closest("[data-cmdk-idx]");h&&(E=parseInt(h.dataset.cmdkIdx,10)||0,a())})}function v(G){if(G.key==="Escape"){G.preventDefault(),z();return}if(G.key==="ArrowDown"){G.preventDefault(),s(1);return}if(G.key==="ArrowUp"){G.preventDefault(),s(-1);return}if(G.key==="Enter"){G.preventDefault(),a();return}}function s(G){if(!g.length)return;E=(E+G+g.length)%g.length,D();let R=T.querySelector(`[data-cmdk-idx="${E}"]`);R&&R.scrollIntoView({block:"nearest"})}function a(){let G=g[E];if(G){if(G.type==="route")window.location.hash="#/"+G.route,z();else if(G.type==="setting")window.location.hash="#/"+G.route,setTimeout(()=>window.dispatchEvent(new Event("hashchange")),20),setTimeout(()=>{let R=document.getElementById(G.section);R&&(R.scrollIntoView({behavior:"smooth",block:"start"}),R.tagName==="DETAILS"&&!R.open&&(R.open=!0))},80),z();else if(G.type==="message")window.location.hash="#/live",z();else if(G.type==="user")window.location.hash="#/moderation/bans",setTimeout(()=>{let R=document.getElementById("sec-fingerprints");R&&R.scrollIntoView({behavior:"smooth",block:"start"})},80),z();else if(G.type==="theme"){let R=window.AdminThemes;(R&&R.activate?R.activate(G.id):Promise.resolve({ok:!1})).then(h=>{h.ok?(A(ServerI18n.t("cmdkThemeApplied",{name:G.label}),!0),N=null):A(ServerI18n.t("cmdkThemeApplyFailed"),!1)}).catch(()=>A(ServerI18n.t("cmdkThemeApplyFailed"),!1)),z()}else if(G.type==="action"){try{let R=G.action&&G.action();R&&typeof R.then=="function"&&R.catch(()=>{})}catch{}z()}}}let i={live:"adminNavGroupLive",overlay:"adminNavGroupLive",polls:"adminNavGroupLive",moderation:"adminNavGroupLive",viewer:"adminNavGroupAppearance",effects:"adminNavGroupAppearance",assets:"adminNavGroupAppearance",widgets:"adminNavGroupAppearance",system:"adminNavGroupSystem",history:"adminNavGroupSystem"};function t(G){return Object.entries(f()).map(([R,h])=>{let S=Math.max(u(h.title,G),u(R,G)),K=i[R];return{type:"route",route:R,label:h.title,sub:K?ServerI18n.t(K):"",score:S}}).filter(R=>R.score>=0)}function l(G){let R=f()[G];if(!R)return"";let h="adminRouteTitle_"+G,S=ServerI18n.t(h);return S!==h?S:R.title}function d(G){return m.map(R=>{let h=R.labelKey?ServerI18n.t(R.labelKey):R.label;return{type:"setting",route:R.route,tab:R.tab,section:R.section,label:l(R.route.split("/")[0])?`${l(R.route.split("/")[0])} \u203A ${h}`:h,sub:"",score:u(h,G)}}).filter(R=>R.score>=0)}function r(G){return B?(B.records||[]).map(h=>{let S=h.text||h.message||"",K=h.nickname||h.user||"guest",H=(h.timestamp||"").slice(11,19)||"\u2014",W=(h.fingerprint||h.fp||"").slice(0,8);return{type:"message",label:`${S}  \xB7  @${K}`,sub:W?`${H} \xB7 fp:${W}`:H,score:Math.max(u(S,G),u(K,G))}}).filter(h=>h.score>=0):[]}function e(G){if(!N)return[];let R=N.records||[],h=N.active||"";return R.map(S=>{let K=S.label||S.display_name||S.name||"",H=S.description||ServerI18n.t("cmdkThemeDefaultDesc"),W=S.name===h;return{type:"theme",id:S.name,label:W?ServerI18n.t("cmdkThemeActive",{name:K}):K,sub:H,score:Math.max(u(K,G),u(S.name||"",G),u(H,G))}}).filter(S=>S.score>=0)}function n(G){return C.map(R=>{let h=ServerI18n.t(R.labelKey),S=R.subKey?ServerI18n.t(R.subKey):R.sub;return{type:"action",id:R.id,label:h,sub:S,action:R.action,score:Math.max(u(h,G),u(R.id,G),u(S,G))}}).filter(R=>R.score>=0)}function o(G){return x?(x.records||[]).map(h=>{let S=h.fingerprint||h.fp||h.id||"",K=h.ip||h.last_ip||"",H=h.nickname||"";return{type:"user",label:H?`@${H}  \xB7  ${S.slice(0,12)}\u2026`:`${S.slice(0,12)}\u2026`,sub:`user \xB7 ${K||ServerI18n.t("cmdkIpUnknown")}`,score:Math.max(u(S,G),u(K,G),u(H,G))}}).filter(h=>h.score>=0):[]}async function p(){let G=Date.now(),R=[];(!B||G-B.at>k)&&R.push(fetch("/admin/history?hours=24&limit=50",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{B={at:G,records:h&&h.records||[]}}).catch(()=>{B={at:G,records:[]}})),(!x||G-x.at>k)&&R.push(fetch("/admin/fingerprints?limit=50",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{x={at:G,records:h&&h.records||[]}}).catch(()=>{x={at:G,records:[]}})),(!N||G-N.at>k)&&R.push(fetch("/admin/themes",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{N={at:G,records:h&&h.themes||[],active:h&&h.active||""}}).catch(()=>{N={at:G,records:[],active:""}})),R.length&&await Promise.all(R)}let F={actions:5,pages:5,messages:4};async function I(){await p();let G=y.trim(),R={action:n(G),route:t(G),setting:d(G),theme:e(G),message:r(G),user:o(G)};g=[],P=[],_.forEach(h=>{let S=h.types.reduce((K,H)=>K.concat(R[H]||[]),[]).sort((K,H)=>H.score-K.score).slice(0,F[h.id]||5);S.length&&(P.push({id:h.id,labelKey:h.labelKey,from:g.length,count:S.length}),g=g.concat(S))}),E=0,D()}function D(){if(!g.length){T.innerHTML=`<li class="admin-cmdk-empty">${ServerI18n.t("cmdkEmptyResults")}</li>`;return}let G=[];P.forEach(R=>{G.push(`<li class="admin-cmdk-group" role="presentation">${b(ServerI18n.t(R.labelKey))}</li>`);for(let h=R.from;h<R.from+R.count;h++){let S=g[h],K=h===E;G.push(`
        <li class="admin-cmdk-row ${K?"is-active":""}"
            data-cmdk-idx="${h}" role="option" aria-selected="${K}">
          <span class="admin-cmdk-label">${b(S.label)}</span>
          <span class="admin-cmdk-sub">${b(S.sub||"")}</span>
          <span class="admin-cmdk-shortcut" aria-hidden="true">${K?"\u21B5":""}</span>
        </li>`)}}),T.innerHTML=G.join("")}function U(){q||w(),q.removeAttribute("hidden"),q.setAttribute("aria-hidden","false"),q.classList.add("is-open"),y="",L.value="",I(),setTimeout(()=>L.focus(),20)}function z(){q&&(q.setAttribute("hidden",""),q.setAttribute("aria-hidden","true"),q.classList.remove("is-open"))}function se(){return!!(q&&!q.hasAttribute("hidden"))}window.AdminCommandPalette={open:U,close:z,isOpen:se,toggle:()=>se()?z():U()}})()});var yn=ge(()=>{(function(){"use strict";let c="sec-sessions-overview";var f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},m={sessions:[],total:0,exportId:null,exportFormat:"csv",exportPii:!1,loading:!0};function _(a){if(a=Number(a)||0,a<=0)return"\u2014";var i=Math.floor(a/3600),t=Math.floor(a%3600/60),l=a%60;return i>0?i+"h "+t+"m":t>0?t+"m":l+"s"}function M(a){if(!a)return"\u2014";try{var i=typeof a=="number"?new Date(a<1e12?a*1e3:a):new Date(a);return i.toLocaleString(ServerI18n.dateLocale(),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return String(a)}}function $(){return'<div id="'+c+'" class="admin-sessions-page hud-page-stack lg:col-span-2" data-tpl="B"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("adminRouteTitle_sessions")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("sessionsPageNote")+'</p></div><form action="/admin/history/export" method="get" class="admin-ui-card"><label>'+ServerI18n.t("historyExportHours")+' <input class="admin-ui-input" type="number" name="hours" min="1" max="168" value="24" required></label> <select class="admin-ui-input" name="format" aria-label="'+ServerI18n.t("historyFileFormat")+'"><option value="csv">CSV</option><option value="json">JSON</option><option value="srt">SRT</option></select> <button class="admin-ui-action" type="submit">'+ServerI18n.t("backupDownloadBtn")+'</button></form><div class="admin-sessions-table" id="admin-sessions-table-body"></div><div class="admin-sx-export" data-sessions-export hidden></div></div>'}function A(){return'<div class="admin-sessions-th"><span>'+f(ServerI18n.t("sessionsColSession"))+"</span><span>"+f(ServerI18n.t("sessionsColMessages"))+"</span><span>"+f(ServerI18n.t("sessionsColViewers"))+"</span><span>"+f(ServerI18n.t("sessionsLabelDuration"))+"</span><span></span></div>"}function C(a){return a.name||ServerI18n.t("sessionsFallbackName",{id:(a.id||"").slice(0,12)})}function q(){var a=document.getElementById("admin-sessions-table-body");if(a){if(m.loading){window.AdminSkeletons?(a.innerHTML="",a.appendChild(window.AdminSkeletons.listRows({rows:5}))):a.innerHTML='<div class="admin-sessions-loading">'+ServerI18n.t("sessionsLoadingText")+"</div>";return}if(!m.sessions.length){a.innerHTML="";var i=window.AdminEmpty.render("sessions");i.dataset.emptyKind="sessions",a.appendChild(i);return}var t=m.sessions.map(function(l){var d=f(l.id||"");return'<div class="admin-sessions-tr'+(l.is_live?" is-live":"")+'" data-session-id="'+d+'" role="button" tabindex="0"><span class="admin-sessions-td-name">'+(l.is_live?'<span class="admin-sessions-livedot" aria-hidden="true"></span>':"")+f(C(l))+'<span class="admin-sessions-td-sub">'+f(M(l.started_at))+'</span></span><span class="admin-sessions-td-num">'+E(l.msg_count)+'</span><span class="admin-sessions-td-num">'+E(l.viewer_count)+'</span><span class="admin-sessions-td-num">'+f(_(l.duration_s))+'</span><button type="button" class="admin-sessions-export-btn" data-sessions-export-open="'+d+'">'+f(ServerI18n.t("sessionsExportBtn"))+" \u203A</button></div>"}).join("");a.innerHTML=A()+t}}var L=[{id:"csv",labelKey:"sessionsExportFmtCsv"},{id:"json",labelKey:"sessionsExportFmtJson"},{id:"srt",labelKey:"sessionsExportFmtSrt"}];function T(){var a=document.querySelector("[data-sessions-export]");if(a){if(!m.exportId){a.hidden=!0,a.innerHTML="";return}var i=m.sessions.find(function(l){return l.id===m.exportId});if(!i){m.exportId=null,a.hidden=!0,a.innerHTML="";return}var t=L.map(function(l){return'<button type="button" class="admin-sx-export__seg'+(l.id===m.exportFormat?" is-active":"")+'" data-sessions-export-fmt="'+l.id+'" aria-pressed="'+(l.id===m.exportFormat?"true":"false")+'">'+f(ServerI18n.t(l.labelKey))+"</button>"}).join("");a.hidden=!1,a.innerHTML='<div class="admin-sx-export__head"><h3 class="admin-sx-export__title">'+f(ServerI18n.t("sessionsExportTitle",{name:C(i)}))+'</h3><button type="button" class="admin-sx-export__close" data-sessions-export-close aria-label="'+f(ServerI18n.t("close"))+'">\xD7</button></div><div class="admin-sx-export__segs" role="group">'+t+'</div><label class="admin-sx-export__pii"><input type="checkbox" data-sessions-export-pii'+(m.exportPii?" checked":"")+' /><span><span class="admin-sx-export__pii-label">'+f(ServerI18n.t("sessionsExportPii"))+'</span><span class="admin-sx-export__pii-warn">'+f(ServerI18n.t("sessionsExportPiiWarn"))+'</span></span></label><div class="admin-sx-export__actions"><button type="button" class="admin-sx-export__secondary" data-sessions-replay>'+f(ServerI18n.t("sessionsReplayBtn"))+'</button><button type="button" class="admin-sx-export__primary" data-sessions-download>'+f(ServerI18n.t("sessionsDownloadBtn",{fmt:m.exportFormat.toUpperCase()}))+"</button></div>"}}function y(){if(m.exportId){var a="/admin/sessions/"+encodeURIComponent(m.exportId)+"/export?format="+encodeURIComponent(m.exportFormat)+"&include_pii="+(m.exportPii?"1":"0"),i=document.createElement("a");i.href=a,i.rel="noopener",document.body.appendChild(i),i.click(),i.remove()}}async function g(){var a=m.exportId;if(a)try{var i=await fetch("/admin/sessions/"+encodeURIComponent(a)+"/export?format=json",{credentials:"same-origin"});if(!i.ok)throw new Error("HTTP "+i.status);var t=await i.json(),l=(t.records||[]).slice(0,500);if(!l.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}var d=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:l,speedMultiplier:1})});if(d.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!d.ok)throw new Error("HTTP "+d.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0),window.AdminReplayControls&&window.AdminReplayControls.notifyStarted()}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function P(){q(),T()}function E(a){return a==null||a===""||!isFinite(Number(a))?"\u2014":Number(a).toLocaleString()}function B(a){return a==null||a===""?NaN:typeof a=="number"?a*1e3:Date.parse(a)}function x(a){var i=Date.now(),t=a.filter(function(l){return l._explicit&&l.msg_count!=null}).map(function(l){var d=B(l.started_at),r=l.ended_at==null?i:B(l.ended_at);return[d,isNaN(r)?i:r]}).filter(function(l){return!isNaN(l[0])});return a.filter(function(l){if(l._explicit)return!0;var d=B(l.started_at),r=B(l.ended_at);return isNaN(d)?!0:(isNaN(r)&&(r=d),!t.some(function(e){return d<=e[1]&&r>=e[0]}))})}async function N(){m.loading=!0,q();try{var[a,i]=await Promise.all([fetch("/admin/session/archive?limit=100",{credentials:"same-origin"}),fetch("/admin/sessions?hours=168",{credentials:"same-origin"})]),t=[],l=[];if(a.ok){var d=await a.json();t=Array.isArray(d.sessions)?d.sessions:[],t.forEach(function(I){I._explicit=!0})}if(i.ok){var r=await i.json();l=Array.isArray(r.sessions)?r.sessions:[]}var e=t.slice(),n=new Set(t.map(function(I){return I.id}));l.forEach(function(I){n.has(I.id)||e.push(I)}),e.sort(function(I,D){return(B(D.started_at)||0)-(B(I.started_at)||0)});try{var o=await fetch("/admin/session/current",{credentials:"same-origin"});if(o.ok){var p=await o.json();if(p.status==="live"){var F=Object.assign({},p,{id:p.id,ended_at:null,is_live:!0,msg_count:p.message_count,viewer_count:p.viewer_count,duration_s:p.started_at?Math.max(0,Math.floor(Date.now()/1e3-Number(p.started_at))):null,_explicit:!0});e.unshift(F)}}}catch{}e=x(e),m.sessions=e,m.total=e.length}catch(I){console.error("[admin-sessions] fetch error:",I),m.sessions=[],m.total=0,window.showToast&&window.showToast(ServerI18n.t("sessionsToastLoadFailed",{msg:I.message||""}),!1)}finally{m.loading=!1,P()}}function k(a){a&&(window.location.hash="#/session-detail?id="+encodeURIComponent(a))}function b(a){m.exportId=a,T();var i=document.querySelector("[data-sessions-export]");i&&i.scrollIntoView({block:"nearest"})}function u(){var a=document.getElementById(c);a&&(a.addEventListener("click",function(i){var t=i.target.closest("[data-sessions-export-open]");if(t){i.stopPropagation(),b(t.dataset.sessionsExportOpen);return}if(i.target.closest("[data-sessions-export-close]")){m.exportId=null,T();return}var l=i.target.closest("[data-sessions-export-fmt]");if(l){m.exportFormat=l.dataset.sessionsExportFmt,T();return}if(i.target.closest("[data-sessions-replay]")){g();return}if(i.target.closest("[data-sessions-download]")){y();return}var d=i.target.closest(".admin-sessions-tr");d&&k(d.dataset.sessionId||null)}),a.addEventListener("change",function(i){var t=i.target.closest("[data-sessions-export-pii]");t&&(m.exportPii=!!t.checked)}),a.addEventListener("keydown",function(i){if(!(i.key!=="Enter"&&i.key!==" ")){var t=i.target.closest(".admin-sessions-tr");t&&(i.preventDefault(),k(t.dataset.sessionId||null))}}))}function w(){let a=document.getElementById(c);if(!a)return;let i=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf==="sessions";a.style.display=i?"":"none",i&&!a.dataset.active&&N(),a.dataset.active=i?"1":""}function v(){let a=document.getElementById("settings-grid");!a||document.getElementById(c)||(a.insertAdjacentHTML("beforeend",$()),u(),w())}function s(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",v),document.addEventListener("admin-route-applied",w),v())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",s):s()})()});var bn=ge(()=>{(function(){"use strict";let c="sec-session-detail-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(R){return String(R).replace(/[&<>"']/g,function(h){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[h]})},m={sessionId:null,session:null,records:[],density:[],loading:!1,error:null,msgQuery:"",msgFilter:"all",annotations:[],activeAnnId:null,hoverTsMs:null},_=!1,M={highlight:{icon:"\u2605",color:"var(--color-primary)",label:"HIGHLIGHT",shape:"star"},vote:{icon:"\u22B7",color:"var(--hud-amber)",label:"VOTE",shape:"circle"},note:{icon:"\u25CF",color:"var(--color-text-muted)",label:"NOTE",shape:"circle"},warning:{icon:"!",color:"var(--hud-crimson)",label:"WARNING",shape:"square"}};function $(){let R=window.location.hash||"",h=R.indexOf("?");if(h===-1)return null;let S=R.slice(h+1);return new URLSearchParams(S).get("id")||null}function A(R){if(!R)return"\u2014";try{let h=new Date(typeof R=="number"&&R<1e12?R*1e3:R);if(isNaN(h.getTime()))return String(R);let S=K=>String(K).padStart(2,"0");return`${h.getFullYear()}-${S(h.getMonth()+1)}-${S(h.getDate())} ${S(h.getHours())}:${S(h.getMinutes())}:${S(h.getSeconds())}`}catch{return String(R)}}function C(R){if(!R||R<0)return"\u2014";let h=Math.round(Number(R)),S=Math.floor(h/3600),K=Math.floor(h%3600/60),H=h%60;return S>0?`${S}h ${K}m ${H}s`:K>0?`${K}m ${H}s`:`${H}s`}function q(R,h){if(!R||!h)return"";try{let S=Math.max(0,Math.round((new Date(R)-new Date(h))/1e3)),K=Math.floor(S/60),H=S%60;return`+${String(K).padStart(2,"0")}:${String(H).padStart(2,"0")}`}catch{return""}}function L(R){let h=Number(R);return isNaN(h)?"\u2014":h.toLocaleString()}function T(R){if(!R)return"#64748b";let h=0;for(let K=0;K<R.length;K++)h=h*31+R.charCodeAt(K)>>>0;return`hsl(${h%360}, 60%, 60%)`}function y(){return`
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
    `}async function g(R){if(!R){k(ServerI18n.t("sessionDetailErrMissingId"));return}N(!0);try{let h=await fetch(`/admin/sessions/${encodeURIComponent(R)}`,{credentials:"same-origin"});if(h.status===404&&(h=await fetch(`/admin/session/archive/${encodeURIComponent(R)}`,{credentials:"same-origin"})),!h.ok)throw new Error(`HTTP ${h.status}`);let S=await h.json();m.session=S.session||null,m.records=S.records||[],m.density=S.density||[],N(!1),a(),P()}catch(h){N(!1),k(ServerI18n.t("sessionDetailErrLoadFailed",{msg:h.message||ServerI18n.t("sessionDetailUnknownError")}))}}async function P(){if(m.sessionId)try{let R=await fetch(`/admin/replay/annotations?session_id=${encodeURIComponent(m.sessionId)}`,{credentials:"same-origin"});if(!R.ok)return;let h=await R.json();m.annotations=Array.isArray(h.annotations)?h.annotations:[],e()}catch{}}function E(){let R=m.session;if(!R)return 0;if(R.duration_s)return Math.round(R.duration_s*1e3);if(R.duration)return Math.round(R.duration*1e3);let h=R.started_at||R.start_time,S=R.ended_at||R.end_time;if(h&&S)try{return Math.max(0,new Date(S)-new Date(h))}catch{return 0}return m.density&&m.density.length?m.density.length*60*1e3:0}function B(R){let h=Date.parse(R||0);if(Number.isNaN(h))return"\u2014";let S=new Date(h),K=H=>String(H).padStart(2,"0");return`${K(S.getHours())}:${K(S.getMinutes())}:${K(S.getSeconds())}`}function x(R){let h=Math.floor(R/1e3),S=Math.floor(h/3600),K=Math.floor(h%3600/60),H=h%60,W=Z=>String(Z).padStart(2,"0");return S>0?`${W(S)}:${W(K)}:${W(H)}`:`${W(K)}:${W(H)}`}function N(R){m.loading=R;let h=document.querySelector("[data-sd-loading]"),S=document.querySelector("[data-sd-error]");h&&(h.hidden=!R),S&&R&&(S.hidden=!0);let K=document.querySelector("[data-sd-timeline-wrap]");if(K&&window.AdminSkeletons){let H=K.querySelector("[data-sd-timeline-skel]");R?(K.hidden=!1,H||(H=window.AdminSkeletons.chart(),H.setAttribute("data-sd-timeline-skel","1"),K.appendChild(H))):H&&H.remove()}}function k(R){m.error=R;let h=document.querySelector("[data-sd-error]"),S=document.querySelector("[data-sd-error-msg]");h&&(h.hidden=!1),S&&(S.textContent=R),["data-sd-session-header","data-sd-kpis","data-sd-timeline-wrap","data-sd-msgs-wrap"].forEach(function(K){let H=document.querySelector(`[${K}]`);H&&(H.hidden=!0)})}function b(){return(m.session&&Array.isArray(m.session.questions)?m.session.questions.slice():[]).sort(function(h,S){return(S.votes||0)+(S.copies||0)-((h.votes||0)+(h.copies||0))})}function u(){let R=m.session||{},h=Array.isArray(R.polls)?R.polls:[],S=document.querySelector("[data-sd-polls]"),K=document.querySelector("[data-sd-polls-list]");S&&K&&(S.hidden=h.length===0,K.innerHTML=h.map(function(ae){return(ae.questions||[]).map(function(le){let ue=le.total_votes||0,Ie=Math.max.apply(null,(le.options||[]).map(function(ke){return ke.count||0}).concat([0]));return'<div class="admin-sd-poll"><div class="admin-sd-poll-q">'+f(le.text||"")+'<span class="admin-sd-poll-total">'+f(ServerI18n.t("sessionDetailPollVotes",{n:ue}))+"</span></div>"+(le.options||[]).map(function(ke){let xe=ue?Math.round((ke.count||0)*100/ue):0;return'<div class="admin-sd-poll-opt'+(ue&&(ke.count||0)===Ie?" is-lead":"")+'"><span class="admin-sd-poll-key">'+f(ke.key||"")+'</span><span class="admin-sd-poll-text">'+f(ke.text||"")+'</span><span class="admin-sd-poll-bar" aria-hidden="true"><span style="width:'+xe+'%"></span></span><span class="admin-sd-poll-num">'+(ke.count||0)+'<span class="admin-sd-poll-pct">'+xe+"%</span></span></div>"}).join("")+"</div>"}).join("")}).join(""));let H=b(),W=document.querySelector("[data-sd-questions]"),Z=document.querySelector("[data-sd-questions-list]"),ee=document.querySelector("[data-sd-questions-title]");W&&Z&&(W.hidden=H.length===0,ee&&(ee.textContent=ServerI18n.t("sessionDetailQuestionsTitle",{n:H.length})),Z.innerHTML=H.map(function(ae){let le=[ServerI18n.t("sessionDetailQuestionAsked",{n:ae.copies||1})];return ae.votes&&le.push(ServerI18n.t("sessionDetailQuestionVotes",{n:ae.votes})),ae.state==="answered"&&le.push(ServerI18n.t("sessionDetailQuestionAnswered")),'<li class="admin-sd-qa'+(ae.state==="answered"?" is-answered":"")+'"><span class="admin-sd-qa-text">'+f(ae.text||"")+'</span><span class="admin-sd-qa-meta">'+le.map(function(ue){return"<span>"+f(ue)+"</span>"}).join("")+"</span></li>"}).join(""))}function w(R,h){let S=window.AdminUtils&&window.AdminUtils.csvCell||function(W){let Z=String(W??"");return/[",\n]/.test(Z)?'"'+Z.replace(/"/g,'""')+'"':Z},K="\uFEFF"+h.map(function(W){return W.map(S).join(",")}).join(`
`),H=document.createElement("a");H.href=URL.createObjectURL(new Blob([K],{type:"text/csv;charset=utf-8"})),H.download=R,document.body.appendChild(H),H.click(),H.remove(),setTimeout(function(){URL.revokeObjectURL(H.href)},1e3)}function v(){let R=m.session||{},h=[["poll","question","key","option","votes","percent"]];(R.polls||[]).forEach(function(S,K){(S.questions||[]).forEach(function(H){(H.options||[]).forEach(function(W){let Z=H.total_votes?Math.round((W.count||0)*100/H.total_votes):0;h.push([K+1,H.text,W.key,W.text,W.count||0,Z])})})}),w((R.id||"session")+"-polls.csv",h)}function s(){let R=m.session||{},h=[["question","asked","upvotes","state","source"]];b().forEach(function(S){h.push([S.text,S.copies||1,S.votes||0,S.state||"",S.source||""])}),w((R.id||"session")+"-questions.csv",h)}function a(){i(),t(),u(),l(),r(),e();let R=document.querySelector("[data-sd-error]");R&&(R.hidden=!0)}function i(){let R=m.session,h=document.querySelector("[data-sd-session-header]");if(!h)return;h.hidden=!1;let S=document.querySelector("[data-sd-session-id]"),K=document.querySelector("[data-sd-meta-start]"),H=document.querySelector("[data-sd-meta-duration]"),W=document.querySelector("[data-sd-title]"),Z=R&&(R.session_id||R.id)||m.sessionId||"\u2014";S&&(S.textContent=R&&R.name||Z),K&&(K.textContent=A(R&&(R.started_at||R.start_time))),H&&(H.textContent=C(R&&(R.duration_s||R.duration))),W&&(W.textContent=ServerI18n.t("sessionDetailTitleWithId",{id:String(Z).slice(-8)}))}function t(){let R=m.session;if(!R)return;let h=document.querySelector("[data-sd-kpis]");h&&(h.hidden=!1);let S=function(Z,ee,ae){let le=document.querySelector(`[data-sd-stat="${Z}"]`);le&&(le.textContent=ee);let ue=document.querySelector(`[data-sd-stat-sub="${Z}"]`);ue&&(ue.textContent=ae||"")};S("msg_count",L(R.msg_count)),S("viewer_count",L(R.viewer_count));let K=Array.isArray(m.density)?m.density:[];if(K.length){let Z=0,ee=0;K.forEach(function(ue,Ie){ue>Z&&(Z=ue,ee=Ie)});let ae=Date.parse(R.started_at||R.start_time||0),le="";if(!Number.isNaN(ae)){let ue=new Date(ae+ee*6e4),Ie=ke=>String(ke).padStart(2,"0");le=`${Ie(ue.getHours())}:${Ie(ue.getMinutes())}`}S("peak",L(Z),le)}else S("peak","\u2014","");let H=Number(R.blocked_count)||0;S("blocked",L(H));let W=document.querySelector("[data-sd-blocked-btn]");W&&(W.textContent=ServerI18n.t("sessionDetailStatBlocked")+(H?" "+H:""),W.disabled=H===0)}function l(){let R=document.querySelector("[data-sd-timeline-wrap]"),h=document.querySelector("[data-sd-timeline]"),S=document.querySelector("[data-sd-timeline-axis]"),K=document.querySelector("[data-sd-peak-label]");if(!R||!h||!S)return;let H=m.density;if(!H||H.length===0){R.hidden=!0;return}R.hidden=!1;let W=Math.max(1,...H),Z=0;H.forEach(function(ke,xe){ke>H[Z]&&(Z=xe)});let ee=H.map(function(ke,xe){let X=Math.max(2,Math.round(ke/W*100));return`<div class="admin-sd-bar${xe===Z?" is-peak":""}" style="height:${X}%" title="${ServerI18n.t("sessionDetailBarTitle",{count:ke,minute:xe+1})}" aria-label="${ServerI18n.t("sessionDetailBarAriaLabel",{count:ke})}"></div>`}).join("");h.innerHTML=ee;let ae=m.session,le=A(ae&&(ae.started_at||ae.start_time)).slice(11,16)||"00:00",ue=A(ae&&(ae.ended_at||ae.end_time)).slice(11,16)||"",Ie=H.length>2?`+${Math.round(H.length/2)}min`:"";S.innerHTML=`
      <span class="admin-sd-axis-label">${f(le)}</span>
      <span class="admin-sd-axis-label" style="text-align:center">${f(Ie)}</span>
      <span class="admin-sd-axis-label" style="text-align:right">${f(ue)}</span>
    `,K&&(K.textContent=ServerI18n.t("sessionDetailPeakLabel",{count:H[Z],minute:Z}))}function d(){let R=(m.msgQuery||"").trim().toLowerCase();return m.records.filter(function(h){let S=(h.status||"shown")==="blocked";return m.msgFilter==="blocked"&&!S?!1:R?String(h.text||"").toLowerCase().indexOf(R)!==-1||String(h.nickname||"").toLowerCase().indexOf(R)!==-1:!0})}function r(){let R=document.querySelector("[data-sd-msgs-wrap]"),h=document.querySelector("[data-sd-msgs-list]");if(!R||!h)return;if(!m.records.length){R.hidden=!0;return}R.hidden=!1;let S=d().slice(0,300);if(!S.length){h.innerHTML='<div class="admin-sd-msgs-empty">'+f(ServerI18n.t("sessionDetailNoMatch"))+"</div>";return}h.innerHTML=S.map(function(K){let H=(K.status||"shown")==="blocked",W=T(K.fingerprint||K.fp||""),Z=B(K.timestamp||K.created_at),ee=String(K.nickname||"").trim();return`
        <div class="admin-sd-msg-row${H?" is-blocked":""}">
          <span class="admin-sd-msg-time">${f(Z)}</span>
          <span class="admin-sd-msg-dot" style="background:${W}" aria-hidden="true"></span>
          <span class="admin-sd-msg-text">${f(K.text||"")}</span>
          <span class="admin-sd-msg-status">
            ${f(ServerI18n.t("deliveryStatus_"+(K.status||"shown")))}
            ${K.delivery_reason?`<span class="admin-sd-msg-rule">${f(ServerI18n.t("deliveryReason_"+K.delivery_reason))}</span>`:""}
            ${H&&K.blockedBy?`<span class="admin-sd-msg-rule">${f(ServerI18n.t("sessionDetailBlockedBy",{rule:K.blockedBy}))}</span>`:""}
          </span>
          <span class="admin-sd-msg-nick">${f(ee||ServerI18n.t("audienceAnonymous"))}</span>
        </div>`}).join("")}function e(){let R=m.annotations||[],h=E(),S=document.querySelector("[data-sd-ann-count]");S&&(S.textContent=R.length?`${R.length} ANNOTATIONS`:"");let K=document.querySelector("[data-sd-ann-head]");K&&(K.textContent=R.length?`ANNOTATIONS \xB7 ${R.length}`:"ANNOTATIONS");let H=document.querySelector("[data-sd-ann-layer]");H&&(!h||R.length===0?H.innerHTML="":H.innerHTML=R.map(function(ee){let ae=M[ee.label]||M.note,le=Math.min(100,Math.max(0,ee.ts_ms/h*100)),ue=ee.id===m.activeAnnId;return`
            <button type="button"
              class="admin-sd-ann-marker is-shape-${ae.shape}${ue?" is-active":""}"
              data-sd-ann-marker="${f(ee.id)}"
              style="left:${le.toFixed(2)}%;--ann-color:${ae.color}"
              title="${f(ae.label)} \xB7 ${x(ee.ts_ms)}"
              aria-label="${f(ae.label)} at ${x(ee.ts_ms)}: ${f(ee.note||"")}">
              ${ae.shape==="square"?'<span class="admin-sd-ann-marker-glyph">!</span>':""}
              ${ue?`<span class="admin-sd-ann-tip"><span style="color:${ae.color}">${ae.icon}</span> ${f((ee.note||"").slice(0,40))}${(ee.note||"").length>40?"\u2026":""}</span>`:""}
            </button>`}).join(""));let W=document.querySelector("[data-sd-ann-legend]");W&&(W.innerHTML=Object.keys(M).map(function(ee){let ae=M[ee],le=ae.shape==="square"?"2px":ae.shape==="star"?"0":"50%";return`<span class="admin-sd-ann-legend-item">
          <span class="admin-sd-ann-legend-dot" style="background:${ae.color};border-radius:${le}"></span>
          <span class="admin-sd-ann-legend-label">${ae.label}</span>
        </span>`}).join(""));let Z=document.querySelector("[data-sd-ann-list]");if(Z){if(R.length===0){Z.innerHTML="";let ee=window.AdminEmpty.renderCustom({icon:"\u25C6",title:ServerI18n.t("sessionDetailAnnEmptyTitle"),desc:ServerI18n.t("sessionDetailAnnEmptyDesc")});ee.dataset.emptyKind="session-annotations",Z.appendChild(ee);return}Z.innerHTML=R.map(function(ee){let ae=M[ee.label]||M.note,le=ee.id===m.activeAnnId,Ie=(ee.note||"").length>80?(ee.note||"").slice(0,80)+"\u2026":ee.note||"";return`
        <div class="admin-sd-ann-row${le?" is-active":""}" data-sd-ann-row="${f(ee.id)}">
          <span class="admin-sd-ann-ts" style="color:${ae.color}">${x(ee.ts_ms)}</span>
          <span class="admin-sd-ann-chip" style="--ann-color:${ae.color}">${ae.icon} ${ae.label}</span>
          <span class="admin-sd-ann-note">${f(Ie)}</span>
          <button type="button" class="admin-sd-ann-del" data-sd-ann-del="${f(ee.id)}" aria-label="${ServerI18n.t("sessionDetailAnnDeleteAria")}" title="${ServerI18n.t("sessionDetailAnnDeleteTitle")}">\u{1F5D1}</button>
        </div>`}).join("")}}function n(R){if(!m.sessionId)return;let h=window.HudConfirm;if(!h){let ae=window.prompt(ServerI18n.t("sessionDetailPromptFallback",{time:x(R)}),"");ae!=null&&ae.trim()&&o(R,"note",ae.trim());return}let K="highlight",H="",W=document.createElement("div");W.className="admin-sd-ann-modal-body",W.innerHTML=`
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlTime")}</div>
        <div class="admin-sd-ann-modal-time">${x(R)}</div>
        <div class="admin-sd-ann-modal-hint">${ServerI18n.t("sdAnnPrefilled")}</div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlLabel")}</div>
        <div class="admin-sd-ann-modal-labels" data-ann-modal-labels>
          ${Object.keys(M).map(function(ae){let le=M[ae];return`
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
      </div>`,W.addEventListener("click",function(ae){let le=ae.target.closest("[data-ann-label]");le&&(K=le.dataset.annLabel,W.querySelectorAll(".admin-sd-ann-modal-lbl").forEach(function(ue){ue.classList.toggle("is-active",ue===le)}))});let Z=W.querySelector("[data-ann-modal-note]"),ee=W.querySelector("[data-ann-modal-counter]");Z.addEventListener("input",function(){H=Z.value,ee.textContent=`${H.length} / 280`}),setTimeout(function(){Z&&Z.focus()},50),h.open({icon:"\u25C6",title:ServerI18n.t("sessionDetailAddAnnotationModalTitle"),subtitle:ServerI18n.t("cfmSubAddAnnotation"),severity:"info",confirmLabel:ServerI18n.t("sessionDetailConfirmAdd"),cancelLabel:ServerI18n.t("cancel"),body:W,width:460}).then(function(ae){ae&&o(R,K,Z.value.trim())})}async function o(R,h,S){if(m.sessionId)try{let K=await(window.csrfFetch||fetch)("/admin/replay/annotations",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({session_id:m.sessionId,ts_ms:Math.max(0,Math.round(R)),label:h||"note",note:S||""})});if(!K.ok)throw new Error(`HTTP ${K.status}`);let H=await K.json();H.annotation&&(m.annotations.push(H.annotation),m.annotations.sort(function(W,Z){return W.ts_ms-Z.ts_ms}),m.activeAnnId=H.annotation.id,e(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastAdded"),!0))}catch(K){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrAddFailed",{msg:K.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}async function p(R){if(R)try{let h=await(window.csrfFetch||fetch)(`/admin/replay/annotations/${encodeURIComponent(R)}`,{method:"DELETE",credentials:"same-origin"});if(!h.ok)throw new Error(`HTTP ${h.status}`);m.annotations=m.annotations.filter(function(S){return S.id!==R}),m.activeAnnId===R&&(m.activeAnnId=null),e(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastDeleted"),!0)}catch(h){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrDeleteFailed",{msg:h.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}function F(R){let h=document.querySelector("[data-sd-timeline-inner]"),S=document.querySelector("[data-sd-ann-hover]");if(!h||!S)return;let K=h.getBoundingClientRect();if(!K.width)return;let H=R.clientX-K.left,W=Math.min(1,Math.max(0,H/K.width)),Z=E();if(!Z){S.hidden=!0;return}let ee=Math.round(W*Z);m.hoverTsMs=ee,S.hidden=!1,S.style.left=`${(W*100).toFixed(2)}%`,S.textContent=ServerI18n.t("sessionDetailHoverAddCta",{time:x(ee)})}function I(){let R=document.querySelector("[data-sd-ann-hover]");R&&(R.hidden=!0),m.hoverTsMs=null}function D(R){if(R.target.closest("[data-sd-ann-marker]"))return;let h=document.querySelector("[data-sd-timeline-inner]");if(!h)return;let S=h.getBoundingClientRect();if(!S.width)return;let K=R.clientX-S.left,H=Math.min(1,Math.max(0,K/S.width)),W=E();W&&n(Math.round(H*W))}async function U(){if(m.sessionId)try{let R=m.records.slice(0,500);if(!R.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}let h=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:R,speedMultiplier:1})});if(h.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!h.ok)throw new Error("HTTP "+h.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function z(R,h){if(R==="export-polls")v();else if(R==="export-questions")s();else if(R==="back")window.location.hash="#/history/sessions";else if(R==="retry")m.sessionId&&g(m.sessionId);else if(R==="export"){if(!m.sessionId)return;let S=document.createElement("a");S.href="/admin/sessions/"+encodeURIComponent(m.sessionId)+"/export?format=csv",S.rel="noopener",document.body.appendChild(S),S.click(),S.remove()}else if(R==="replay")U();else if(R==="add-annotation"){let S=E(),K=m.hoverTsMs!=null?m.hoverTsMs:Math.round(S/2);n(K)}}function se(){if((window.location.hash||"").indexOf("/session-detail")===-1)return;let h=$();if(!h){m.sessionId=null,k(ServerI18n.t("sessionDetailErrNoSessionSelected"));return}m.sessionId=h,g(h)}function G(){let R=document.getElementById("settings-grid");if(!R)return;let h=document.getElementById(c);h||(R.insertAdjacentHTML("beforeend",y()),h=document.getElementById(c),e()),h&&h.dataset.sdBound!=="1"&&(h.dataset.sdBound="1",h.addEventListener("click",function(S){let K=S.target.closest("[data-sd-ann-del]");if(K){S.stopPropagation(),p(K.dataset.sdAnnDel);return}let H=S.target.closest("[data-sd-ann-marker]");if(H){S.stopPropagation(),m.activeAnnId=H.dataset.sdAnnMarker,e();let le=document.querySelector(`[data-sd-ann-row="${m.activeAnnId}"]`);le&&le.scrollIntoView&&le.scrollIntoView({block:"nearest",behavior:"smooth"});return}let W=S.target.closest("[data-sd-ann-row]");if(W){m.activeAnnId=W.dataset.sdAnnRow,e();return}if(S.target.closest("[data-sd-timeline-inner]")){D(S);return}let ee=S.target.closest("[data-sd-action]");if(ee){S.preventDefault(),z(ee.dataset.sdAction,ee);return}let ae=S.target.closest("[data-sd-filter]");ae&&(m.msgFilter=ae.dataset.sdFilter,h.querySelectorAll("[data-sd-filter]").forEach(function(le){le.classList.toggle("is-active",le===ae)}),r())}),h.addEventListener("input",function(S){let K=S.target.closest("[data-sd-search]");K&&(m.msgQuery=K.value||"",r())}),h.addEventListener("mousemove",function(S){S.target.closest("[data-sd-timeline-inner]")&&F(S)}),h.addEventListener("mouseleave",function(S){S.target.closest&&S.target.closest("[data-sd-timeline-inner]")&&I()},!0)),m.sessionId=$(),m.sessionId?g(m.sessionId):k(ServerI18n.t("sessionDetailErrNoSessionSelected")),_||(_=!0,window.addEventListener("hashchange",se))}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&(window.location.hash||"").indexOf("/session-detail")!==-1&&G()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});let h=window.location.hash||"";document.getElementById("settings-grid")&&!document.getElementById(c)&&h.indexOf("/session-detail")!==-1&&G(),window.addEventListener("admin-route-changed",function(S){(S&&S.detail&&S.detail.route)==="session-detail"&&G()}),window.addEventListener("hashchange",function(){(window.location.hash||"").indexOf("/session-detail")!==-1&&G()})})})()});var wn=ge(()=>{(function(){"use strict";let c="sec-search-overview";var f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},m=20,_={query:"",scope:"session",blockedOnly:!1,who:"",shown:m,results:[],total:0,loading:!1,searched:!1},M=0;function $(){return'<div id="'+c+'" class="admin-search-page hud-page-stack lg:col-span-2"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("searchPageTitle")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("searchPageNote")+'</p></div><div class="admin-search-bar"><input id="admin-search-input" type="search" class="admin-ui-input admin-search-input" placeholder="'+f(ServerI18n.t("searchInputPlaceholder"))+'" autocomplete="off" spellcheck="false" /><span id="admin-search-count" class="admin-search-count"></span></div><div class="admin-search-filters"><button type="button" class="admin-ui-chip admin-search-chip is-active" data-search-scope="session">'+f(ServerI18n.t("searchScopeSession"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-scope="all">'+f(ServerI18n.t("searchScopeAll"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-blocked>'+f(ServerI18n.t("searchOnlyBlocked"))+'</button><select class="admin-ui-select admin-search-who" data-search-who aria-label="'+f(ServerI18n.t("searchWhoAria"))+'"><option value="">'+f(ServerI18n.t("searchWhoAnyone"))+'</option></select><span class="admin-ui-spacer"></span><button type="button" id="admin-search-export-btn" class="admin-ui-action" hidden>'+f(ServerI18n.t("searchExportCsv"))+'</button></div><div id="admin-search-results" class="admin-search-results"><div id="admin-search-empty-state" class="admin-search-empty">'+f(ServerI18n.t("searchPromptStart"))+"</div></div></div>"}function A(s){if(!s)return 200;for(var a=0,i=0;i<Math.min(s.length,6);i++)a=a*31+s.charCodeAt(i)&65535;return a%360}function C(s,a){if(!a||!s)return f(s||"");var i=f(s),t=f(a);try{var l=new RegExp("("+t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return i.replace(l,'<mark class="admin-search-hit">$1</mark>')}catch{return i}}function q(s){if(!s)return"\u2014";try{var a=new Date(s);return a.toLocaleString(ServerI18n.dateLocale(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return s}}function L(){var s=_.results;return _.blockedOnly&&(s=s.filter(function(a){return(a.status||"shown")==="blocked"})),_.who&&(s=s.filter(function(a){return(a.nickname||"")===_.who})),s}function T(){var s=document.getElementById("admin-search-count");if(s){if(!_.searched||!_.query.trim()){s.textContent="";return}s.textContent=ServerI18n.t("searchResultCount",{n:L().length})}}function y(){var s=document.querySelector("[data-search-who]");if(s){var a=[];_.results.forEach(function(t){var l=(t.nickname||"").trim();l&&a.indexOf(l)===-1&&a.push(l)}),a.sort();var i=_.who;s.innerHTML='<option value="">'+f(ServerI18n.t("searchWhoAnyone"))+"</option>"+a.map(function(t){return'<option value="'+f(t)+'"'+(t===i?" selected":"")+">"+f(t)+"</option>"}).join("")}}function g(){var s=document.getElementById("admin-search-results"),a=document.getElementById("admin-search-empty-state"),i=document.getElementById("admin-search-export-btn");if(s){s.querySelectorAll(".admin-search-row, .admin-search-more").forEach(function(n){n.remove()});var t=function(n){a&&(a.style.display="block",a.textContent=n),i&&(i.hidden=!0)};if(_.loading)return t(ServerI18n.t("searchSearching"));if(!_.searched)return t(ServerI18n.t("searchPromptStart"));var l=L();if(l.length===0)return t(ServerI18n.t("searchNoMatch"));a&&(a.style.display="none"),i&&(i.hidden=!1);var d=Math.min(l.length,_.shown),r=document.createDocumentFragment();if(l.slice(0,d).forEach(function(n){var o=document.createElement("div");o.className="admin-search-row",o.innerHTML='<span class="admin-search-row__ts">'+f(q(n.timestamp))+'</span><span class="admin-search-row__text">'+C(n.text||"",_.query)+'</span><span class="admin-search-row__nick">'+f((n.nickname||"").trim()||ServerI18n.t("audienceAnonymous"))+'<span class="admin-search-row__delivery">'+f(ServerI18n.t("deliveryStatus_"+(n.status||"shown")))+(n.delivery_reason?"<br>"+f(ServerI18n.t("deliveryReason_"+n.delivery_reason)):"")+"</span></span>",r.appendChild(o)}),s.appendChild(r),l.length>d){var e=document.createElement("button");e.type="button",e.className="admin-search-more",e.dataset.searchMore="1",e.textContent=ServerI18n.t("searchMoreLeft",{n:l.length-d}),s.appendChild(e)}}}function P(){T(),y(),g()}async function E(){var s=_.query.trim();if(!s){_.loading=!1,_.searched=!1,_.results=[],_.total=0,P();return}_.loading=!0,P();try{var a="/admin/search?q="+encodeURIComponent(s);if(_.scope==="session"){var i=await x();i&&(a+="&since="+encodeURIComponent(i))}var t=Date.now(),l=await fetch(a,{credentials:"same-origin"}),d=Date.now()-t;if(!l.ok)throw new Error("HTTP "+l.status);var r=await l.json();_.results=Array.isArray(r.results)?r.results:[],_.total=typeof r.total=="number"?r.total:_.results.length,_.shown=m}catch(e){console.error("[admin-search] fetch error:",e),_.results=[],_.total=0,window.showToast&&window.showToast(ServerI18n.t("searchToastFailed",{msg:e.message||""}),!1)}finally{_.loading=!1,_.searched=!0,P()}}var B=null;async function x(){if(B!==null)return B;try{var s=await fetch("/admin/session/current",{credentials:"same-origin"});if(s.ok){var a=await s.json();if(a.status==="live"&&a.started_at)return B=new Date(a.started_at*1e3).toISOString(),B}}catch{}return B="",""}function N(){clearTimeout(M),M=setTimeout(E,300)}function k(){if(_.results.length){var s=[["nickname","fingerprint","timestamp","status","text","delivery_reason"].join(",")];_.results.forEach(function(l){var d=[l.nickname||"",l.fingerprint||"",l.timestamp||"",l.status||"",l.text||"",l.delivery_reason||""].map(function(r){return'"'+window.AdminUtils.csvSafeText(r).replace(/"/g,'""')+'"'});s.push(d.join(","))});var a=new Blob(["\uFEFF"+s.join(`
`)],{type:"text/csv;charset=utf-8"}),i=URL.createObjectURL(a),t=document.createElement("a");t.href=i,t.download="danmu-search-"+(_.query||"export")+".csv",document.body.appendChild(t),t.click(),document.body.removeChild(t),URL.revokeObjectURL(i)}}function b(){var s=document.getElementById(c);if(s){var a=document.getElementById("admin-search-input");a&&(a.addEventListener("input",function(){_.query=a.value,N()}),a.addEventListener("keydown",function(t){t.key==="Enter"&&(clearTimeout(M),_.query=a.value,E())})),s.addEventListener("click",function(t){var l=t.target.closest("[data-search-scope]");if(l){_.scope=l.dataset.searchScope,s.querySelectorAll("[data-search-scope]").forEach(function(r){r.classList.toggle("is-active",r===l)}),_.query.trim()&&N();return}var d=t.target.closest("[data-search-blocked]");if(d){_.blockedOnly=!_.blockedOnly,d.classList.toggle("is-active",_.blockedOnly),_.shown=m,P();return}if(t.target.closest("[data-search-more]")){_.shown+=m,g();return}}),s.addEventListener("change",function(t){var l=t.target.closest("[data-search-who]");l&&(_.who=l.value||"",_.shown=m,P())});var i=document.getElementById("admin-search-export-btn");i&&i.addEventListener("click",k)}}function u(){var s=document.querySelector(".admin-dash-grid"),a=document.getElementById(c);if(!(!s||!a)){var i=s.dataset.activeLeaf||"live";a.style.display=i==="search"?"":"none"}}function w(){var s=document.getElementById("settings-grid");!s||document.getElementById(c)||(s.insertAdjacentHTML("beforeend",$()),b(),u())}function v(){if(window.DANMU_CONFIG?.session?.logged_in){var s=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&w(),u()});s.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",u),document.addEventListener("admin-panel-rendered",function(){w(),u()}),w()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",v):v()})()});var Sn=ge(()=>{(function(){"use strict";let c="sec-api-tokens-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(n){return String(n).replace(/[&<>"']/g,function(o){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[o]})},m=[{id:"read:history",labelKey:"apiTokensScopeReadHistory",badge:"green",badgeTxt:"read:history"},{id:"read:stats",labelKey:"apiTokensScopeReadStats",badge:"cyan",badgeTxt:"read:stats"},{id:"fire:danmu",labelKey:"apiTokensScopeFireDanmu",badge:"amber",badgeTxt:"fire:danmu"},{id:"admin:*",labelKey:"apiTokensScopeAdminAll",badge:"red",badgeTxt:"admin:*"}],_=[{labelKey:"apiTokensExpiry7d",days:7},{labelKey:"apiTokensExpiry30d",days:30},{labelKey:"apiTokensExpiry90d",days:90,default:!0},{labelKey:"apiTokensExpiryPermanent",days:null}],M={tokens:[],loading:!1,creating:!1,newTokenRaw:null,formError:null};function $(n){if(!n)return"\u2014";try{let o=new Date(n);if(isNaN(o.getTime()))return String(n);let p=F=>String(F).padStart(2,"0");return`${o.getFullYear()}-${p(o.getMonth()+1)}-${p(o.getDate())}`}catch{return String(n)}}function A(n){if(!n)return null;try{let o=new Date(n);if(isNaN(o.getTime()))return null;let p=F=>String(F).padStart(2,"0");return`${o.getFullYear()}-${p(o.getMonth()+1)}-${p(o.getDate())} ${p(o.getHours())}:${p(o.getMinutes())}`}catch{return null}}function C(n){let o=Number(n);return isNaN(o)?"0":o.toLocaleString()}function q(n){if(!n||n.enabled===!1)return"inactive";if(!n.expires_at)return"active";try{let o=new Date(n.expires_at).getTime(),p=Date.now();if(o<p)return"expired";if(o-p<168*3600*1e3)return"expiring"}catch{}return"active"}function L(n){if(!n)return 1/0;try{return Math.floor((Date.now()-new Date(n).getTime())/864e5)}catch{return 1/0}}function T(n){return!n||!n.length?'<span class="admin-ui-pill admin-at-scope-badge is-muted">\u2014</span>':n.map(function(o){let p="admin-ui-pill admin-at-scope-badge";return o==="admin:*"?p+=" is-danger":o.startsWith("fire:")?p+=" is-warn":o.startsWith("read:stats")?p+=" is-cyan":p+=" is-success",`<span class="${p}">${f(o)}</span>`}).join(" ")}function y(n){let o="admin-ui-dot admin-at-dot";return n==="active"?o+=" is-success":n==="expiring"?o+=" is-warn":n==="expired"?o+=" is-danger":o+=" is-muted",`<span class="${o}" aria-hidden="true"></span>`}function g(){let n=m.map(function(p){let F=p.id==="admin:*"?`<span class="admin-at-scope-warn" id="adminAtAdminWarn" hidden>${ServerI18n.t("apiTokensAdminScopeWarn")}</span>`:"",D=`admin-ui-pill admin-at-scope-badge is-${p.badge==="red"?"danger":p.badge==="amber"?"warn":p.badge==="green"?"success":p.badge}`;return`
        <label class="admin-ui-option-row admin-at-scope-row" for="adminAtScope_${p.id.replace(/[^a-z0-9]/g,"_")}">
          <input
            type="checkbox"
            id="adminAtScope_${p.id.replace(/[^a-z0-9]/g,"_")}"
            class="admin-ui-checkbox admin-at-scope-cb"
            value="${f(p.id)}"
          >
          <span class="${D}">${f(p.badgeTxt)}</span>
          <span class="admin-at-scope-label">${f(ServerI18n.t(p.labelKey))}</span>
          ${F}
        </label>
      `}).join(""),o=_.map(function(p){let F=p.default?"checked":"";return`
        <label class="admin-ui-choice admin-at-expiry-btn">
          <input type="radio" name="adminAtExpiry" value="${p.days!==null?String(p.days):"null"}" ${F} class="sr-only">
          <span>${f(ServerI18n.t(p.labelKey))}</span>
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
                    ${o}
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
    `}async function P(){N(!0);try{let n=await fetch("/admin/api-tokens",{credentials:"same-origin"});if(!n.ok)throw new Error(`HTTP ${n.status}`);let o=await n.json();M.tokens=o.tokens||o||[],b()}catch(n){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastLoadFailed",{msg:n.message||ServerI18n.t("apiTokensUnknownError")}),!1)}finally{N(!1)}}async function E(n){M.creating=!0,k(!0),a();try{let o=await csrfFetch("/admin/api-tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!o.ok){let I=await o.json().catch(()=>({}));throw new Error(I.error||I.message||`HTTP ${o.status}`)}let p=await o.json(),F=p.token||p.raw_token||p.access_token||null;M.newTokenRaw=F,u(F),v(),await P(),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreated"),!0)}catch(o){s(ServerI18n.t("apiTokensFormErrCreateFailed",{msg:o.message||ServerI18n.t("apiTokensUnknownError")})),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreateFailed",{msg:o.message||""}),!1)}finally{M.creating=!1,k(!1)}}async function B(n,o){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("apiTokensRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeUndone"),severity:"danger",body:`<div style="line-height:1.7">${ServerI18n.t("apiTokensRevokeBody")}</div><div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">${f(o||n)}</div>`,confirmLabel:ServerI18n.t("apiTokensRevoke")}))try{let F=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(n)}`,{method:"DELETE"});if(!F.ok){let I=await F.json().catch(()=>({}));throw new Error(I.error||I.message||`HTTP ${F.status}`)}window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevoked"),!0),await P()}catch(F){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevokeFailed",{msg:F.message||""}),!1)}}async function x(n,o){try{let p=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(n)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:o})});if(!p.ok){let F=await p.json().catch(()=>({}));throw new Error(F.error||F.message||`HTTP ${p.status}`)}window.showToast&&window.showToast(o?ServerI18n.t("apiTokensToastEnabled"):ServerI18n.t("apiTokensToastDisabled"),!0),await P()}catch(p){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastActionFailed",{msg:p.message||""}),!1)}}function N(n){let o=document.querySelector("[data-at-list-loading]");o&&(o.hidden=!n)}function k(n){let o=document.getElementById("adminAtSubmitBtn");o&&(o.disabled=n,o.textContent=n?ServerI18n.t("apiTokensGenerating"):ServerI18n.t("apiTokensGenerateBtn"))}function b(){let n=M.tokens,o=document.querySelector("[data-at-empty]"),p=document.querySelector("[data-at-table-wrap]"),F=document.querySelector("[data-at-tbody]");if(!(!o||!p||!F)){if(!n||n.length===0){if(!o.firstElementChild&&window.AdminEmpty){let I=window.AdminEmpty.renderCustom({icon:"\u26BF",title:ServerI18n.t("apiTokensEmptyTitle"),desc:ServerI18n.t("apiTokensEmptyDesc")});I.dataset.emptyKind="api-tokens",o.appendChild(I)}o.hidden=!1,p.hidden=!0;return}o.hidden=!0,p.hidden=!1,F.innerHTML=n.map(function(I){let D=q(I),U=y(D),z=I.scopes||I.scope||[],se=Array.isArray(z)?z:String(z).split(",").map(H=>H.trim()).filter(Boolean),R=L(I.last_used_at)>=90?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensUnusedWarn")}</span>`:"",h=D==="expired"?`<span class="admin-ui-pill admin-at-badge is-danger">${ServerI18n.t("apiTokensExpiredBadge")}</span>`:"",S=D==="expiring"?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensExpiringBadge")}</span>`:"",K=I.last_used_at?`${A(I.last_used_at)||$(I.last_used_at)}<br><span class="admin-at-ip">${f(I.last_used_ip||"")}</span>`:ServerI18n.t("apiTokensNeverUsed");return`
        <tr class="admin-at-row" data-token-id="${f(I.id||I.token_id||"")}">
          <td class="admin-at-td-label">
            ${U}
            <span class="admin-at-label-text">${f(I.label||I.name||"\u2014")}</span>
            ${R}${h}${S}
          </td>
          <td class="admin-at-td-prefix">
            <span class="admin-at-prefix">${f(I.prefix||I.id_prefix||"\u2014")}</span>
            <div class="admin-at-scopes-cell">${T(se)}</div>
          </td>
          <td class="admin-at-td-used">${K}</td>
          <td class="admin-at-td-usage">${C(I.usage_count||I.use_count)}</td>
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
      `}).join("")}}function u(n){let o=document.getElementById("adminAtSuccessBanner"),p=document.getElementById("adminAtTokenDisplay"),F=document.getElementById("adminAtCreateForm");o&&(o.hidden=!1),p&&n&&(p.value=n),F&&(F.style.opacity="0.5"),o&&o.scrollIntoView({behavior:"smooth",block:"nearest"})}function w(){let n=document.getElementById("adminAtSuccessBanner"),o=document.getElementById("adminAtCreateForm");n&&(n.hidden=!0),o&&(o.style.opacity=""),M.newTokenRaw=null}function v(){let n=document.getElementById("adminAtCreateForm");n&&n.reset(),document.querySelectorAll(".admin-at-expiry-btn").forEach(function(F){F.classList.remove("is-active")});let o=document.querySelector("input[name='adminAtExpiry'][value='90']");if(o){o.checked=!0;let F=o.closest(".admin-at-expiry-btn");F&&F.classList.add("is-active")}let p=document.getElementById("adminAtAdminWarn");p&&(p.hidden=!0),a()}function s(n){let o=document.getElementById("adminAtFormError");o&&(o.hidden=!1,o.textContent=n)}function a(){let n=document.getElementById("adminAtFormError");n&&(n.hidden=!0,n.textContent="")}function i(){let n=document.getElementById("adminAtLabel"),o=n?n.value.trim():"",p=[];document.querySelectorAll(".admin-at-scope-cb:checked").forEach(function(U){p.push(U.value)});let F=document.querySelector("input[name='adminAtExpiry']:checked"),I=F?F.value:"90",D=I==="null"?null:parseInt(I,10);return{label:o,scopes:p,expiry_days:D}}function t(n){return n.label?n.label.length>80?ServerI18n.t("apiTokensErrLabelTooLong"):!n.scopes||n.scopes.length===0?ServerI18n.t("apiTokensErrNeedScope"):null:ServerI18n.t("apiTokensErrNeedLabel")}function l(n){if(n.preventDefault(),M.creating)return;a();let o=i(),p=t(o);if(p){s(p);return}E(o)}function d(){let n=M.newTokenRaw;if(!n)return;let o=document.getElementById("adminAtCopyBtn");window.AdminUtils.copyText(n,ServerI18n.t("apiTokensToastCopied")).then(function(p){!p||!o||(o.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){o.textContent=ServerI18n.t("apiTokensCopyBtn")},2500))})}function r(){let n=document.getElementById(c);if(!n)return;n.addEventListener("click",function(I){let D=I.target.closest("[data-at-action]");if(D){let z=D.dataset.atAction;if(z==="revoke"){let se=D.dataset.tokenId,G=D.dataset.tokenLabel;B(se,G)}else if(z==="toggle"){let se=D.dataset.tokenId,G=D.dataset.tokenEnabled==="1";x(se,!G)}else z==="copy-token"&&d();return}let U=I.target.closest(".admin-at-expiry-btn");U&&(document.querySelectorAll(".admin-at-expiry-btn").forEach(function(z){z.classList.remove("is-active")}),U.classList.add("is-active"))});let o=document.getElementById("adminAtScope_admin__");o&&o.addEventListener("change",function(){let I=document.getElementById("adminAtAdminWarn");I&&(I.hidden=!o.checked)});let p=document.getElementById("adminAtCreateForm");p&&p.addEventListener("submit",l);let F=document.querySelector("input[name='adminAtExpiry'][value='90']");if(F){let I=F.closest(".admin-at-expiry-btn");I&&I.classList.add("is-active")}}function e(){let n=document.getElementById("settings-grid");if(!n||document.getElementById(c))return;n.insertAdjacentHTML("beforeend",g()),r();let o=document.getElementById(c);o.addEventListener("toggle",()=>{o.open&&P()})}document.addEventListener("admin-route-mount",({detail:n})=>{n.route==="system"&&n.leaf==="integrations"&&e()})})()});var kn=ge(()=>{(function(){"use strict";let c="sec-wcag-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(v){return String(v).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})};function m(v){let s=v.replace(/^#/,""),a=s.length===3?s.split("").map(function(i){return i+i}).join(""):s;return[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}function _(v){return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)}function M(v){let s=m(v);return .2126*_(s[0])+.7152*_(s[1])+.0722*_(s[2])}function $(v,s){let a=M(v),i=M(s),t=Math.max(a,i),l=Math.min(a,i);return(t+.05)/(l+.05)}function A(v){return v>=7?"AAA":v>=4.5?"AA":v>=3?"AA-large":"fail"}function C(v,s){let a=M(s),i=[],t=m(v);for(let l=.05;l<=.6&&i.length<3;l+=.05){let r="#"+t.map(function(n){return Math.min(1,n+l)}).map(function(n){return Math.round(n*255).toString(16).padStart(2,"0")}).join("").toUpperCase(),e=$(r,s);e>=4.5&&i.push({hex:r,ratio:e})}return i}let q=[{nameKey:"wcagPairWhiteBlack",fg:"#FFFFFF",bg:"#000000"},{nameKey:"wcagPairCyanBlack",fg:"#38BDF8",bg:"#000000"},{nameKey:"wcagPairYellowBlack",fg:"#FBBF24",bg:"#000000"},{nameKey:"wcagPairRedBlack",fg:"#F87171",bg:"#000000"},{nameKey:"wcagPairSystemRedWhite",fg:"#DC2626",bg:"#FFFFFF"},{nameKey:"wcagPairGreenProjection",fg:"#86EFAC",bg:"#0F172A"},{nameKey:"wcagPairSystemMessagePanel",fg:"#94A3B8",bg:"#1E293B"},{nameKey:"wcagPairAuxGrayCard",fg:"#64748B",bg:"#1E293B"}],L={fg:"#FB7185",bg:"#000000"},T="minmax(0, 1.2fr) minmax(0, 1.6fr) 68px 88px",y={AAA:{mod:"is-pass",label:"\u2713 AAA"},AA:{mod:"is-pass",label:"\u2713 AA"},"AA-large":{mod:"is-large",labelKey:"wcagPillLevelAALarge"},fail:{mod:"is-fail",label:"\u2717 FAIL"}};function g(){let v=q.filter(function(i){return A($(i.fg,i.bg))!=="fail"}).length,s=q.length-v,a=Math.round(v/q.length*100);return`
      <div id="${c}" class="admin-wcag-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("wcagPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("wcagPageNote")}</p>
        </div>

        <div class="hud-page-grid-2-wide">
          <!-- Left: pairs table -->
          <div class="hud-page-col-gap">
            <div class="hud-stats-strip">
              ${P("PASS AA+",v,ServerI18n.t("wcagStatPassLabel"))}
              ${P("BELOW AA",s,ServerI18n.t("wcagStatFailLabel"))}
              ${P("PAIRS",q.length,ServerI18n.t("wcagStatPairsLabel"))}
              ${P("PASS RATE",a+"%",ServerI18n.t("wcagStatRateLabel"))}
              <div class="admin-wcag-meter" role="img" aria-label="${ServerI18n.t("wcagMeterAriaLabel",{rate:a})}">
                <div class="admin-wcag-meter-fill" style="width:${a}%"></div>
              </div>
            </div>

            <div class="hud-table" data-wcag-pairs>
              <div class="hud-table-head" style="grid-template-columns:${T}">
                <span>${ServerI18n.t("wcagColHeadTheme")}</span>
                <span>${ServerI18n.t("wcagColHeadSample")}</span>
                <span class="admin-wcag-col-num">${ServerI18n.t("wcagColHeadContrast")}</span>
                <span>${ServerI18n.t("wcagColHeadLevel")}</span>
              </div>
              ${q.map(function(i,t){return E(i,t)}).join("")}
            </div>

            <div class="admin-wcag-guardrail">
              <span class="admin-ui-monolabel">${ServerI18n.t("mlBuiltInGuardrail")}</span>
              ${ServerI18n.t("wcagGuardrailNote")}
            </div>
          </div>

          <!-- Right: single-pair tester -->
          <div class="admin-ui-card hud-page-col-gap admin-wcag-tester" data-wcag-tester>
            ${B()}
          </div>
        </div>
      </div>`}function P(v,s,a){return`
      <div class="hud-stat-tile">
        <span class="hud-stat-tile-value">${f(String(s))}</span>
        <span class="hud-stat-tile-label">${f(a)}</span>
      </div>`}function E(v,s){let a=$(v.fg,v.bg),i=A(a),t=y[i],l=ServerI18n.t(v.nameKey),d=t.labelKey?ServerI18n.t(t.labelKey):t.label,r=i==="fail"?ServerI18n.t("wcagWarnFail"):i==="AA-large"?ServerI18n.t("wcagWarnLargeOnly"):"";return`
      <div class="hud-table-row admin-wcag-pair-row" style="grid-template-columns:${T}"
        data-wcag-pair-idx="${s}" role="button" tabindex="0"
        aria-label="${f(ServerI18n.t("wcagPairAriaLabel",{name:l,ratio:a.toFixed(2),level:d.slice(2)}))}">
        <span class="admin-wcag-pair-name">${f(l)}</span>
        <span class="admin-wcag-swatch" data-wcag-specimen style="background:${f(v.bg)}">
          <span class="admin-wcag-swatch-aa" style="color:${f(v.fg)}">${ServerI18n.t("wcagSwatchSample")}</span>
          <span class="admin-wcag-swatch-hex" style="color:${f(v.fg)}">${f(v.fg)} / ${f(v.bg)}</span>
        </span>
        <span class="admin-wcag-ratio">${a.toFixed(2)}<span class="unit">:1</span></span>
        <span class="hud-pill admin-wcag-pill ${t.mod}">${d}</span>
        ${r?`<span class="admin-wcag-warn">\u26A0 ${r}</span>`:""}
      </div>`}function B(){let v=$(L.fg,L.bg),s=A(v),a=y[s],i=a.labelKey?ServerI18n.t(a.labelKey):a.label,t=C(L.fg,L.bg);return`
      <div class="admin-ui-section-head">
        <span class="admin-ui-monolabel">${ServerI18n.t("wcagSinglePairTesterLabel")}</span>
      </div>

      <div class="admin-wcag-fields">
        ${x(ServerI18n.t("wcagForegroundLabel"),L.fg,"fg")}
        ${x(ServerI18n.t("wcagBackgroundLabel"),L.bg,"bg")}
      </div>

      <div class="admin-wcag-preview" data-wcag-specimen style="background:${f(L.bg)}">
        <div class="admin-wcag-preview-lg" style="color:${f(L.fg)}">${ServerI18n.t("wcagPreviewLarge")}</div>
        <div class="admin-wcag-preview-md" style="color:${f(L.fg)}">The quick brown fox jumps over</div>
        <div class="admin-wcag-preview-sm" style="color:${f(L.fg)}">${ServerI18n.t("wcagPreviewSmall")}</div>
      </div>

      <div class="admin-wcag-result">
        <div class="hud-stat-tile">
          <span class="hud-stat-tile-value">${v.toFixed(2)}<span class="admin-wcag-unit"> : 1</span></span>
        </div>
        <span class="hud-pill admin-wcag-pill ${a.mod}">${i}</span>
      </div>

      <div class="admin-wcag-levels">
        ${N(ServerI18n.t("wcagCheckAANormal"),v>=4.5)}
        ${N(ServerI18n.t("wcagCheckAALarge"),v>=3)}
        ${N(ServerI18n.t("wcagCheckAAANormal"),v>=7)}
        ${N(ServerI18n.t("wcagCheckAAALarge"),v>=4.5)}
      </div>

      ${t.length?`
        <div class="admin-wcag-sugg">
          <div class="admin-ui-monolabel">${ServerI18n.t("wcagSuggForegroundLabel")}</div>
          <div class="admin-wcag-sugg-chips">
            ${t.map(function(l){return`<button type="button" class="admin-wcag-sugg-chip" data-wcag-sugg="${f(l.hex)}"
                title="${f(ServerI18n.t("wcagSuggApplyTitle",{ratio:l.ratio.toFixed(2)}))}">
                <span class="admin-wcag-sugg-plate" data-wcag-specimen
                  style="background:${f(L.bg)};color:${f(l.hex)}">${f(l.hex)}</span>
                <span class="admin-wcag-sugg-ratio">${l.ratio.toFixed(1)}:1</span>
              </button>`}).join("")}
          </div>
        </div>`:""}`}function x(v,s,a){let i="wcag-tester-"+a;return`
      <div class="admin-wcag-field">
        <label class="admin-ui-monolabel" for="${i}">${f(v)}</label>
        <div class="admin-wcag-field-row">
          <span class="admin-wcag-dot" style="background:${f(s)}"></span>
          <input type="text" id="${i}" class="admin-ui-input" data-wcag-tester-${a}
            aria-label="${f(ServerI18n.t("wcagHexAria",{label:v}))}"
            value="${f(s)}" placeholder="#RRGGBB" maxlength="7" />
        </div>
      </div>`}function N(v,s){return`<div class="admin-wcag-level ${s?"is-pass":"is-fail"}">
      <span class="admin-wcag-level-icon">${s?"\u2713":"\u2717"}</span>
      <span>${f(v)}</span>
    </div>`}function k(){let v=document.getElementById(c);v&&(v.addEventListener("click",function(s){let a=s.target.closest("[data-wcag-pair-idx]");if(a){b(a);return}let i=s.target.closest("[data-wcag-sugg]");i&&(L.fg=i.dataset.wcagSugg,u())}),v.addEventListener("keydown",function(s){if(s.key!=="Enter"&&s.key!==" "&&s.key!=="Spacebar")return;let a=s.target.closest("[data-wcag-pair-idx]");a&&(s.preventDefault(),b(a))}),v.addEventListener("input",function(s){let a=s.target.closest("[data-wcag-tester-fg]"),i=s.target.closest("[data-wcag-tester-bg]");a&&/^#[0-9A-Fa-f]{6}$/.test(a.value)&&(L.fg=a.value.toUpperCase(),u()),i&&/^#[0-9A-Fa-f]{6}$/.test(i.value)&&(L.bg=i.value.toUpperCase(),u())}))}function b(v){let s=q[parseInt(v.dataset.wcagPairIdx,10)];s&&(L.fg=s.fg,L.bg=s.bg,u())}function u(){let v=document.querySelector("[data-wcag-tester]");v&&(v.innerHTML=B())}function w(){let v=document.getElementById("settings-grid");!v||document.getElementById(c)||(v.insertAdjacentHTML("beforeend",g()),k())}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&w()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(c)&&w()})})()});var In=ge(()=>{(function(){"use strict";let c="danmu.onboarding.done",f="admin-onboarding-root",M=[{titleKey:"obStep1Title",bodyKey:"obStep1Body",labelKey:"obStep1Label",target:".admin-cockpit-overlay",side:"bottom"},{titleKey:"obStep2Title",bodyKey:"obStep2Body",labelKey:"obStep2Label",target:".admin-cockpit-stats-actions",side:"bottom"},{titleKey:"obStep3Title",bodyKey:"obStep3Body",labelKey:"obStep3Label",target:"#sec-live-feed .admin-lf-v4__card, #sec-live-feed",side:"top"}],$=0,A=!1,C=null;window.AdminOnboarding={start:g,isDone:function(){try{return!!localStorage.getItem(c)}catch{return!1}},reset:function(){try{localStorage.removeItem(c)}catch{}}};let q=new Set(["live"]);function L(){if(A||window.AdminOnboarding.isDone()||!q.has(T()))return;let v=()=>!!document.querySelector(".admin-session-banner-live");v()||setTimeout(()=>{if(A||window.AdminOnboarding.isDone()||v()||!q.has(T())||document.activeElement?.matches("input, textarea, select, [contenteditable=true]")||document.querySelector("[data-sess-name]")?.value)return;let s=document.querySelectorAll('dialog[open], [role="dialog"]:not([aria-hidden="true"])');Array.from(s).some(a=>a.getClientRects().length)||g()},1200)}function T(){let v=document.querySelector(".admin-dash-grid");return v&&v.dataset.activeRoute||"live"}function y(){((window.location.hash.match(/^#\/(\S+)/)||[])[1]||"")==="onboarding-tour"&&g()}function g(){A||(C=document.activeElement,A=!0,$=0,N())}function P(v){if(!A)return;A=!1,document.body.removeEventListener("click",B),document.removeEventListener("keydown",x),window.removeEventListener("resize",k);let s=document.getElementById(f);if(s&&s.remove(),C?.isConnected&&C.focus({preventScroll:!0}),C=null,v)try{localStorage.setItem(c,"1")}catch{}if(window.location.hash==="#/onboarding-tour"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function E(){$<M.length-1?($++,k()):P(!0)}function B(v){let s=v.target.closest("[data-ob-action]");s&&(v.stopPropagation(),s.dataset.obAction==="next"?E():s.dataset.obAction==="skip"&&P(!1))}function x(v){A&&v.key==="Escape"&&(v.preventDefault(),P(!1))}function N(){let v=document.getElementById(f);v&&v.remove();let s=document.createElement("div");s.id=f,s.className="admin-ob-root",s.setAttribute("role","dialog"),s.setAttribute("aria-modal","false"),s.setAttribute("aria-label",ServerI18n.t("obAriaLabel")),document.body.appendChild(s),document.body.addEventListener("click",B),document.addEventListener("keydown",x),window.addEventListener("resize",k),k()}function k(){let v=document.getElementById(f);if(!v)return;let s=M[$],a=M.length,i=u(s.target),t=window.innerWidth,l=window.innerHeight,d=Math.min(360,t-32),r="";i?r='<div class="admin-ob-spot" style="left:'+(i.left-8)+"px;top:"+(i.top-8)+"px;width:"+(i.width+16)+"px;height:"+(i.height+16)+'px;"></div>':r='<div class="admin-ob-scrim"></div>';let e=(t-d)/2,n=l/2-110,o="none";if(i){let z=i.left+i.width/2;s.side==="top"?(e=z-d/2,n=i.top-16,o="bottom"):s.side==="right"?(e=i.right+16+8,n=i.top,o="left"):(e=z-d/2,n=i.bottom+16+8,o="top"),e=Math.max(16,Math.min(t-d-16,e))}let p=M.map(function(z,se){return'<span class="admin-ob-progress-item'+(se===$?" is-current":"")+'">'+(se+1)+" "+w(ServerI18n.t(z.labelKey))+"</span>"+(se<a-1?'<span class="admin-ob-progress-sep">\xB7</span>':"")}).join(""),F=v.contains(document.activeElement)?document.activeElement.dataset.obAction:null;v.innerHTML=r+'<div class="admin-ob-bubble" data-arrow="'+o+'" style="left:'+e+"px;top:"+n+'px"><div class="admin-ob-count">'+($+1)+" / "+a+'</div><div class="admin-ob-title">'+w(ServerI18n.t(s.titleKey))+'</div><div class="admin-ob-body">'+w(ServerI18n.t(s.bodyKey))+'</div><div class="admin-ob-foot"><button type="button" class="admin-ob-skip" data-ob-action="skip">'+w(ServerI18n.t("obSkip"))+'</button><div class="admin-ob-foot-spacer"></div><button type="button" class="admin-ob-next" data-ob-action="next">'+w(ServerI18n.t($===a-1?"obDone":"obNext"))+'</button></div><div class="admin-ob-progress">'+p+"</div></div>";let I=v.querySelector(".admin-ob-bubble");if(!I)return;I.querySelector(F==="skip"?".admin-ob-skip":".admin-ob-next")?.focus({preventScroll:!0}),I.scrollHeight>l-32&&(I.style.maxHeight=l-32+"px",I.style.overflowY="auto");let U=I.offsetHeight;if(!i){I.style.top=Math.max(16,(l-U)/2)+"px";return}if(s.side==="top")I.style.top=Math.max(16,Math.min(l-16-U,i.top-16-8-U))+"px";else if(n+U>l-16){let z=i.top-16-8-U;z>=16?(I.style.top=z+"px",I.setAttribute("data-arrow","bottom")):(I.style.top=Math.max(16,l-U-16)+"px",I.setAttribute("data-arrow","none"))}b(I,i)}function b(v,s){let a=v.getAttribute("data-arrow");if(a==="none")return;let i=v.getBoundingClientRect(),t=a==="top"||a==="bottom",l=t?s.left+s.width/2-i.left:s.top+s.height/2-i.top,d=t?i.width:i.height,r=Math.max(16,Math.min(d-32,l-8));v.style.setProperty("--ob-arrow",r+"px")}function u(v){if(!v)return null;let s=document.querySelector(v);if(!s)return null;let a=s.getBoundingClientRect();return a.width<8||a.height<8||a.bottom<0||a.top>window.innerHeight?null:a}function w(v){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(v):v==null?"":String(v).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(window.addEventListener("hashchange",y),y(),window.addEventListener("hashchange",function(){q.has(T())&&setTimeout(L,600)}),setTimeout(L,800))})})()});var An=ge(()=>{var hs=ye(it()),gs=ye(st()),ys=ye(ot()),bs=ye(rt()),ws=ye(lt()),Ss=ye(dt()),ks=ye(ct()),Is=ye(ut()),_s=ye(mt()),Ts=ye(pt()),Es=ye(ft()),$s=ye(vt()),xs=ye(ht()),Ls=ye(gt()),As=ye(yt()),Cs=ye(bt()),Bs=ye(wt()),Fs=ye(St()),Ds=ye(kt()),Ms=ye(It()),Ns=ye(_t()),Ps=ye(Tt()),Rs=ye(Et()),qs=ye($t()),Os=ye(xt()),Hs=ye(Lt()),js=ye(At()),Us=ye(Ct()),Ks=ye(Bt()),Ws=ye(Ft()),Gs=ye(Dt()),Vs=ye(Mt()),zs=ye(Nt()),Js=ye(Pt()),Ys=ye(Rt()),Qs=ye(qt()),Xs=ye(Ot()),Zs=ye(Ht()),eo=ye(jt()),to=ye(Ut()),no=ye(Kt()),ao=ye(Wt()),io=ye(Gt()),so=ye(Vt()),oo=ye(zt()),ro=ye(Jt()),lo=ye(Yt()),co=ye(Qt()),uo=ye(Xt()),mo=ye(Zt()),po=ye(en()),fo=ye(tn()),vo=ye(nn()),ho=ye(an()),go=ye(sn()),yo=ye(on()),bo=ye(rn()),wo=ye(ln()),So=ye(dn()),ko=ye(cn()),Io=ye(un()),_o=ye(mn()),To=ye(pn()),Eo=ye(fn()),$o=ye(vn()),xo=ye(hn()),Lo=ye(gn()),Ao=ye(yn()),Co=ye(bn()),Bo=ye(wn()),Fo=ye(Sn()),Do=ye(kn()),Mo=ye(In())});An();})();
