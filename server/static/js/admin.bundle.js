/* AUTO-GENERATED — do NOT edit. Source: the <script> list in templates/admin.html
 * Regenerate: npm run build:admin-js  (see scripts/build-admin-bundle.mjs) */
(()=>{var In=Object.create;var at=Object.defineProperty;var _n=Object.getOwnPropertyDescriptor;var Tn=Object.getOwnPropertyNames;var En=Object.getPrototypeOf,$n=Object.prototype.hasOwnProperty;var we=(c,v)=>()=>{try{return v||c((v={exports:{}}).exports,v),v.exports}catch(p){throw v=0,p}};var xn=(c,v,p,_)=>{if(v&&typeof v=="object"||typeof v=="function")for(let N of Tn(v))!$n.call(c,N)&&N!==p&&at(c,N,{get:()=>v[N],enumerable:!(_=_n(v,N))||_.enumerable});return c};var ye=(c,v,p)=>(p=c!=null?In(En(c)):{},xn(v||!c||!c.__esModule?at(p,"default",{value:c,enumerable:!0}):p,c));var it=we(()=>{(function(){"use strict";var c=4,v=2500,p=3e3,_=Object.create(null);function N(){return Date.now()}function x(E,A){return(A?"ok:":"err:")+E}function F(E,A){return"var("+E+", "+A+")"}function T(E){return E?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>'}function M(E){for(var A=Array.prototype.slice.call(E.children);A.length>c;){var L=A.shift();L&&L.parentNode&&L.parentNode.removeChild(L)}}function B(E,A){E.remaining=A,E.startedAt=N(),E.timer=setTimeout(function(){b(E)},A)}function $(E){E.timer&&(clearTimeout(E.timer),E.timer=null,E.remaining=Math.max(600,E.remaining-(N()-E.startedAt)))}function w(E){E.timer||!E.el.parentNode||B(E,E.remaining)}function b(E){clearTimeout(E.timer),E.timer=null,E.key&&_[E.key]===E&&delete _[E.key];var A=E.el;!A||!A.parentNode||(A.style.opacity="0",A.style.transform="translateX(8px)",setTimeout(function(){A.parentNode&&A.parentNode.removeChild(A)},180))}function P(E,A){var L=document.getElementById("toast-container");if(L){A=A!==!1;var O=x(String(E),A),k=_[O];if(k&&k.el.parentNode&&N()-k.startedAt<v){k.count+=1,k.countEl&&(k.countEl.textContent="\xD7"+k.count,k.countEl.hidden=!1),$(k),w(k);return}var g=A?F("--color-ink-success","#639922"):F("--color-ink-error","#e24b4a"),u=F("--color-surface","#ffffff"),y=F("--color-text-primary","#1a1a1a"),d=F("--color-border-soft","rgba(0,0,0,.12)"),l=document.createElement("div");l.style.cssText=["display:flex","align-items:center","gap:10px","min-width:220px","max-width:340px","padding:10px 12px","background:"+u,"color:"+y,"border:1px solid "+d,"border-left:3px solid "+g,"border-radius:10px","box-shadow:0 8px 24px rgba(0,0,0,.18)","font-size:13px","line-height:1.45","opacity:0","transform:translateX(8px)","transition:opacity 180ms ease-out, transform 180ms ease-out","pointer-events:auto"].join(";");var t=document.createElement("span");t.style.cssText="display:inline-flex;color:"+g+";flex:0 0 auto",t.innerHTML=T(A);var s=document.createElement("span");s.style.cssText="flex:1 1 auto;min-width:0;overflow-wrap:anywhere",s.textContent=E;var i=document.createElement("span");i.hidden=!0,i.style.cssText="flex:0 0 auto;font-variant-numeric:tabular-nums;font-size:12px;opacity:.65",l.appendChild(t),l.appendChild(s),l.appendChild(i),L.appendChild(l),M(L),requestAnimationFrame(function(){l.style.opacity="1",l.style.transform="translateX(0)"});var r={key:O,el:l,countEl:i,count:1,timer:null,remaining:p,startedAt:N()};_[O]=r,B(r,p),l.addEventListener("mouseenter",function(){$(r)}),l.addEventListener("mouseleave",function(){w(r)}),l.addEventListener("focusin",function(){$(r)}),l.addEventListener("focusout",function(){w(r)})}}window.showToast=P})()});var st=we(()=>{(function(){"use strict";var c="admin-details-open-state";function v(){try{return JSON.parse(localStorage.getItem(c))||{}}catch{return{}}}function p(k){try{localStorage.setItem(c,JSON.stringify(k))}catch{}}var _={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function N(k){return k==null?"":String(k).replace(/[&<>"']/g,function(g){return _[g]})}function x(){var k=document.querySelector("script[nonce]");return k&&k.nonce||""}function F(k,g){var u=x();return"<style"+(k?' id="'+N(k)+'"':"")+(u?' nonce="'+N(u)+'"':"")+">"+(g||"")+"</style>"}var T='<svg class="admin-icon-close" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:middle" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',M=[],B=null;function $(k){if(!k)return!1;for(var g=k,u=null;g&&g!==document.documentElement;u=g,g=g.parentElement)if(g.style&&g.style.display==="none"||g.tagName==="DETAILS"&&!g.open&&!(u&&u.tagName==="SUMMARY"))return!1;return!!(k.offsetParent||k.getClientRects().length)}function w(){var k=document.hidden;M.forEach(function(g){var u=typeof g.el=="function"?g.el():g.el,y=!k&&$(u);if(y&&!g.timer){if(g.immediate!==!1)try{g.tick()}catch{}g.timer=setInterval(g.tick,g.intervalMs)}else!y&&g.timer&&(clearInterval(g.timer),g.timer=0)})}function b(k){var g={el:k.el,intervalMs:k.intervalMs,tick:k.tick,immediate:k.immediate,timer:0};return M.push(g),B||(B=new MutationObserver(function(){w()}),B.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style","class","hidden","open"]}),window.addEventListener("hashchange",w),document.addEventListener("visibilitychange",w),document.addEventListener("admin-panel-rendered",w)),w(),function(){g.timer&&clearInterval(g.timer);var y=M.indexOf(g);y!==-1&&M.splice(y,1)}}function P(k){let g=document.createElement("textarea");g.value=k,g.setAttribute("readonly",""),g.style.position="fixed",g.style.opacity="0",document.body.appendChild(g),g.select();let u=!1;try{u=!!document.execCommand("copy")}catch{u=!1}return document.body.removeChild(g),u}function E(k,g){let u=l=>window.ServerI18n?window.ServerI18n.t(l):l,y=l=>(window.showToast&&window.showToast(l?g||u("sohCopied"):u("sohCopyFailed"),l),l);if(!k)return Promise.resolve(y(!1));let d=navigator.clipboard;return d&&typeof d.writeText=="function"?d.writeText(k).then(()=>y(!0),()=>y(P(k))):Promise.resolve(y(P(k)))}let A=/^[=+\-@\t\r\n]/;function L(k){let g=k==null?"":String(k);return typeof k=="string"&&A.test(g)?"'"+g:g}function O(k){let g=L(k);return/[",\r\n]/.test(g)?'"'+g.replace(/"/g,'""')+'"':g}window.AdminUtils={csvCell:O,csvSafeText:L,copyText:E,DETAILS_STATE_KEY:c,loadDetailsState:v,saveDetailsState:p,escapeHtml:N,cspNonce:x,styleTag:F,closeIcon:T,pollWhileVisible:b}})()});var ot=we(()=>{(function(c){"use strict";let v={moderation:{defaultTab:"blacklist",tabs:[{slug:"queue",labelKey:"tabModQueue",en:"QUEUE",section:"sec-modqueue"},{slug:"blacklist",labelKey:"tabModBlockedWords",en:"WORDS",section:"sec-blacklist"},{slug:"bans",labelKey:"tabModBlockedViewers",en:"VIEWERS",sections:["sec-modbans-overview","sec-fingerprints"]},{slug:"ratelimit",labelKey:"tabModSendLimits",en:"LIMITS",section:"sec-ratelimit"}]},assets:{defaultTab:"emojis",tabs:[{slug:"emojis",labelKey:"tabAssetsEmojis",en:"EMOJIS",section:"sec-emojis"},{slug:"stickers",labelKey:"tabAssetsStickers",en:"STICKERS",section:"sec-stickers"},{slug:"fonts",labelKey:"tabAssetsFonts",en:"FONTS",section:"sec-fonts"},{slug:"sounds",labelKey:"tabAssetsSounds",en:"SOUNDS",section:"sec-sounds"}]},system:{defaultTab:"overview",tabs:[{slug:"overview",labelKey:"tabSystemOverview",en:"OVERVIEW",section:"sec-system-overview"},{slug:"security",labelKey:"tabSystemSecurity",en:"SECURITY",section:"admin-security-v2-page"},{slug:"backup",labelKey:"adminNavBackup",sections:["admin-backup-v2-page","sec-timeline-export"]},{slug:"integrations",labelKey:"adminNavIntegrations",sections:["sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler"],folds:{webhooks:"sec-webhooks",plugins:"sec-plugins","api-tokens":"sec-api-tokens-overview",scheduler:"sec-scheduler"}},{slug:"firetoken",label:"Fire Token",en:"FIRETOKEN",section:"sec-firetoken-overview"},{slug:"wcag",labelKey:"tabSystemWcag",en:"WCAG",section:"sec-wcag-overview"},{slug:"about",labelKey:"tabSystemAbout",en:"ABOUT",section:"sec-about-overview"}]},history:{defaultTab:"sessions",tabs:[{slug:"sessions",labelKey:"tabHistorySessions",en:"SESSIONS",section:"sec-sessions-overview"},{slug:"audience",labelKey:"tabHistoryAudience",en:"AUDIENCE",section:"sec-audience-overview"},{slug:"search",labelKey:"tabHistorySearch",en:"SEARCH",section:"sec-search-overview"},{slug:"audit",labelKey:"tabHistoryAudit",en:"AUDIT",section:"sec-audit-overview"}]}};function p(P){return Array.isArray(P.sections)?P.sections:P.section?[P.section]:[]}function _(P){return!!v[P]}function N(P){return v[P]||null}let x={moderation:{filters:"blacklist",fingerprints:"bans"}},F={viewer:{themes:"sec-themes",defaults:"sec-viewer-config-defaults",fields:"sec-viewer-config-defaults",page:"sec-viewer-theme",limits:"sec-viewer-config-limits"}};function T(P,E){if(!E)return null;let A=F[P]&&F[P][E];if(A)return{tab:null,section:A};let L=v[P];if(!L)return null;let O=L.tabs.find(k=>k.folds&&k.folds[E]);return O?{tab:O.slug,section:O.folds[E]}:null}function M(P,E){let A=v[P];if(!A)return null;let L=u=>A.tabs.some(y=>y.slug===u),O=T(P,E);if(O)return O.tab;let k=x[P]?.[E];if(k&&L(k))return k;if(E&&L(E))return E;let g=c.AdminRouter?.tabMemory?.get?.(P);return g&&L(g)?g:A.defaultTab}function B(P,E,A){let L=v[P];if(!L)return null;let O=document.createElement("div");return O.className="admin-tabs-strip",O.dataset.nav=P,O.setAttribute("role","tablist"),O.setAttribute("aria-label",P+" tabs"),L.tabs.forEach(k=>{let g=document.createElement("button");g.type="button",g.className="admin-tabs-btn"+(k.slug===E?" is-active":""),g.dataset.nav=P,g.dataset.tab=k.slug,g.tabIndex=k.slug===E?0:-1,g.setAttribute("role","tab"),g.setAttribute("aria-selected",k.slug===E?"true":"false");let u=document.createElement("span");u.className="admin-tabs-btn-label",u.textContent=k.labelKey?ServerI18n.t(k.labelKey):k.label,g.appendChild(u);let y=document.createElement("span");y.className="admin-tabs-btn-count",y.dataset.tabCount=k.slug,y.textContent=$[P]&&$[P][k.slug]?$[P][k.slug]:"",g.appendChild(y),g.addEventListener("click",()=>{typeof A?.onSelect=="function"&&A.onSelect(k.slug)}),O.appendChild(g)}),O.addEventListener("keydown",k=>{let g=Array.from(O.querySelectorAll('[role="tab"]')),u=g.indexOf(k.target);if(u<0)return;let y={ArrowLeft:(u+g.length-1)%g.length,ArrowRight:(u+1)%g.length,Home:0,End:g.length-1}[k.key];Number.isInteger(y)&&(k.preventDefault(),g[y].click())}),O}let $={};function w(P,E,A){if(!v[P])return;$[P]=$[P]||{},$[P][E]=A==null?"":String(A);let L=document.querySelector('.admin-tabs-strip[data-nav="'+P+'"] [data-tab-count="'+E+'"]');L&&(L.textContent=$[P][E])}function b(P,E,A){let L=v[P];!L||!A||L.tabs.forEach(O=>{let k=O.slug===E,g=new Map;p(O).forEach(u=>{let y=A.querySelector("#"+u);if(!y)return;y.style.display=k?"":"none";let d=g.get(y.parentElement);k&&O.folds&&d&&d.nextElementSibling!==y&&d.after(y),g.set(y.parentElement,y)})})}c.AdminTabs={hasTabsFor:_,getConfig:N,foldFor:T,resolveActiveTab:M,renderTabStrip:B,applyTabSectionVisibility:b,setTabCount:w}})(window)});var rt=we(()=>{(function(){"use strict";let c={live:{title:"\u63A7\u5236\u53F0",sections:["sec-live-feed"],showKpi:!0},viewer:{title:"\u5F48\u5E55\u6A23\u5F0F",sections:["sec-themes","sec-viewer-config-defaults","sec-viewer-theme","sec-viewer-config-limits"]},history:{title:"\u7D00\u9304\u8207\u532F\u51FA",sections:["sec-sessions-overview","sec-search-overview","sec-audit-overview","sec-audience-overview"]},polls:{title:"\u6295\u7968",sections:["sec-polls"]},widgets:{title:"\u5C0F\u5DE5\u5177",sections:["sec-widgets"]},assets:{title:"\u7D20\u6750",sections:["sec-emojis","sec-stickers","sec-sounds","sec-fonts"]},moderation:{title:"\u5BE9\u6838",sections:["sec-modqueue","sec-modbans-overview","sec-blacklist","sec-ratelimit","sec-fingerprints"]},effects:{title:"\u52D5\u756B\u6548\u679C",sections:["sec-effects","sec-effects-mgmt"]},system:{title:"\u7CFB\u7D71",sections:["sec-system-overview","admin-security-v2-page","admin-backup-v2-page","sec-timeline-export","sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler","sec-firetoken-overview","sec-wcag-overview","sec-about-overview"]},notifications:{title:"\u901A\u77E5",sections:[]},audience:{title:"\u89C0\u773E",sections:["sec-audience-overview"]},events:{title:"\u7CFB\u7D71\u4E8B\u4EF6",sections:["sec-events"]},about:{title:"\u95DC\u65BC",sections:["sec-about-overview"]},setup:{title:"\u8A2D\u5B9A\u7CBE\u9748",sections:[]},"poll-deepdive":{title:"\u6295\u7968\u6DF1\u5EA6\u5206\u6790",sections:["sec-poll-deepdive-overview"]},overlay:{title:"\u986F\u793A\u5C64",sections:["admin-broadcast-v2-page","sec-overlay-layout"]},sessions:{title:"\u5834\u6B21",sections:["sec-sessions-overview"]},"session-detail":{title:"\u5834\u6B21\u8A73\u60C5",sections:["sec-session-detail-overview"]},search:{title:"\u641C\u5C0B",sections:["sec-search-overview"]},wcag:{title:"WCAG \u5C0D\u6BD4\u5EA6",sections:["sec-wcag-overview"]},"onboarding-tour":{title:"\u65B0\u624B\u5C0E\u89BD",sections:[]}};window.ADMIN_ROUTES=c;let v={_key:x=>"admin:tab:"+x,get(x){try{return sessionStorage.getItem(this._key(x))||null}catch{return null}},set(x,F){try{F?sessionStorage.setItem(this._key(x),F):sessionStorage.removeItem(this._key(x))}catch{}}};function p(x){let F=(x||"").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);return F?{nav:F[1],tab:F[2]||null}:null}function _(x,F){return F?"#/"+x+"/"+F:"#/"+x}function N(x,F){let T=c[x]?x:"live";T!==x&&(F=null);let M=window.AdminTabs,B=M?.hasTabsFor?.(T)?M.resolveActiveTab(T,F):null,$=M?.foldFor?M.foldFor(T,F):null;return{route:T,tab:B,fold:$?F:null,foldSection:$?$.section:null}}window.AdminRouter=window.AdminRouter||{},Object.assign(window.AdminRouter,{tabMemory:v,parseHash:p,buildHash:_,resolveRoute:N,resolve(x){let F=p(x);return F?N(F.nav,F.tab):null}})})()});var lt=we(()=>{(function(){"use strict";let c=window.ADMIN_ROUTES,v=window.AdminRouter.parseHash,p=window.AdminRouter.buildHash,_=window.AdminRouter.resolveRoute,N=null,x=null,F={moderation:{containerId:"moderation-grid",orderedIds:["sec-live-feed","sec-modqueue","sec-modbans-overview","sec-blacklist","sec-polls","sec-security","sec-ws-auth"]},assets:{containerId:"assets-grid",orderedIds:["sec-emojis","sec-stickers","sec-sounds","sec-widgets"]}};function T(){Object.values(F).forEach(B=>{let $=document.getElementById(B.containerId);$&&B.orderedIds.forEach(w=>{let b=document.getElementById(w);b&&b.parentElement!==$&&$.appendChild(b)})})}function M(){let B=document.querySelector(".admin-dash-grid");if(!B)return;let $="live",w=null;function b(m){return F.moderation.orderedIds.indexOf(m)!==-1?"moderation-grid":F.assets.orderedIds.indexOf(m)!==-1?"assets-grid":"settings-grid"}function P(){let m=B.querySelector("[data-route-title]")?.textContent?.trim().replace(/\s+/g," "),o=B.querySelector("[data-route-note]"),e=B.querySelector("[data-route-action]"),n=e?Array.prototype.slice.call(e.children):[],a=W=>W.querySelector(".admin-ui-page-actions")||n.find(R=>R._adminHomeHead===W)||null,f=(W,R)=>{e&&(n.forEach(h=>{h!==W&&(h._adminHomeHead?h._adminHomeHead.appendChild(h):h.remove())}),W&&W.parentNode!==e&&(W._adminHomeHead=R,e.appendChild(W)))};if(!m){f(null,null);return}let I=!!(window.AdminTabs&&window.AdminTabs.hasTabsFor&&window.AdminTabs.hasTabsFor($)),C=Array.prototype.slice.call(B.querySelectorAll(".admin-ui-page-head"));C.forEach(W=>W.classList.remove("is-merged-into-topbar"));let D=(c[$]?.title||"").trim().replace(/\s+/g," "),U=null,V=null,oe=null;if(C.forEach(W=>{let R=W.querySelector(".admin-ui-page-title"),h=R&&R.textContent.trim().replace(/\s+/g," ");if(h&&(I||h===m||h===D)){if(W.offsetParent!==null){U===null&&(U=W.querySelector(".admin-ui-page-note")?.innerHTML||"");let j=a(W);j&&!V&&(V=j,oe=W)}W.classList.add("is-merged-into-topbar")}}),f(V,oe),o){let W=U||"";o.innerHTML!==W&&(o.innerHTML=W),o.toggleAttribute("hidden",!U)}}function E(){let m=c[$],o=new Set((m.sections||[]).map(b)),e=n=>Array.from(n.children).some(a=>getComputedStyle(a).display!=="none");B.querySelectorAll(".admin-route-sections").forEach(n=>{if(!o.has(n.id)){n.style.display="none";return}n.style.display="",n.style.display=e(n)?"":"none"})}let A=()=>{let m=c[$],o=new Set(m.sections);B.querySelectorAll('[id^="sec-"]').forEach(e=>{e.id&&(e.style.display=o.has(e.id)?"":"none")}),w&&window.AdminTabs?.hasTabsFor?.($)&&window.AdminTabs.applyTabSectionVisibility($,w,B),E(),P()},L=null,O=null;function k(){let m=O&&document.getElementById(O);!m||!m.getClientRects().length||(O=null,m.tagName==="DETAILS"&&(m.open=!0),m.scrollIntoView({block:"start"}))}function g(m){let o=window.location.hash||"",e=o.indexOf("?");if(e===-1)return"";let n=v(o);if(!n)return"";let a=_(n.nav,n.tab);return a.route===m.route&&(a.tab||null)===(m.tab||null)&&(a.fold||null)===(m.fold||null)?o.slice(e):""}let u=(m,o)=>{let e=_(m,o);$=e.route,B.dataset.activeRoute=$;let n=e.tab,a=(e.fold?p($,e.fold):p($,n))+g(e);if(window.location.hash!==a){try{history.replaceState(null,"",a)}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}let f=c[$];Array.from(B.querySelectorAll(".admin-dash-nav-row[data-route]")).forEach(W=>{let R=W.dataset.route===$;W.classList.toggle("is-active",R),W.setAttribute("aria-selected",R?"true":"false")});let C=B.querySelector("[data-route-title]");var D=window.ServerI18n?window.ServerI18n.t.bind(window.ServerI18n):function(W){return W},U="adminRouteTitle_"+$,V=D(U);C&&(C.textContent=V!==U?V:f.title);let oe=$==="live";B.querySelectorAll('[data-route-view="dashboard"]').forEach(W=>{W.style.display=oe?"":"none"}),w=n,n&&window.AdminRouter?.tabMemory?.set?.($,n),B.dataset.activeLeaf=n||$,document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:$,leaf:n}})),A(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:$,leaf:n}})),E(),P(),y($,n),e.fold!==L&&(L=e.fold,O=e.foldSection),k();try{history.replaceState(null,"",a)}catch{}};function y(m,o){let e=B.querySelector("[data-admin-tabs-host]");if(!e){let a=B.querySelector(".admin-dash-topbar");if(!a)return;e=document.createElement("div"),e.dataset.adminTabsHost="",a.insertAdjacentElement("afterend",e)}let n=e.contains(document.activeElement);if(e.innerHTML="",window.AdminTabs?.hasTabsFor?.(m)&&o){e.hidden=!1;let a=window.AdminTabs.renderTabStrip(m,o,{onSelect:f=>u(m,f)});if(a){e.appendChild(a);let f=a.querySelector('[aria-selected="true"]');if(f){n&&f.focus({preventScroll:!0});let I=f.getBoundingClientRect(),C=a.getBoundingClientRect();(I.right>C.right||I.left<C.left)&&(a.scrollLeft+=I.left-C.left-(C.width-I.width)/2)}}e.classList.remove("admin-tabs-host--accordion");return}e.classList.remove("admin-tabs-host--accordion"),e.hidden=!0}x&&window.removeEventListener("hashchange",x),x=()=>{if(!B.isConnected)return;let m=v(window.location.hash);m&&u(m.nav,m.tab)},window.addEventListener("hashchange",x),B.querySelectorAll("[data-route]").forEach(m=>{m.addEventListener("click",o=>{o.preventDefault(),u(m.dataset.route)})});let d=v(window.location.hash);u(d?.nav||"live",d?.tab||null),window._adminNavigateTo=()=>u($,L||w);let l=!1,t=0,s=0;function i(){if(l)return;l=!0;let m=()=>{l&&(l=!1,t&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(t),clearTimeout(s),t=0,s=0,B.isConnected&&(A(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:$,leaf:w}})),k()))};typeof requestAnimationFrame=="function"&&document.visibilityState!=="hidden"?(t=requestAnimationFrame(m),s=setTimeout(m,100)):s=setTimeout(m,0)}let r=B.querySelector(".admin-dash-main");r&&typeof MutationObserver=="function"&&(N?.disconnect(),N=new MutationObserver(m=>{let o=m.some(({target:e})=>e.matches(".admin-route-sections"));o&&T(),(o||m.some(({target:e})=>e.closest(".admin-ui-page-head")||e.parentElement?.matches(".admin-route-sections")))&&i()}),N.observe(r,{childList:!0,subtree:!0}),i())}window.addEventListener("beforeunload",()=>{N&&(N.disconnect(),N=null)}),Object.assign(window.AdminRouter,{init:M,syncSectionLayout:T})})()});var dt=we(()=>{(function(c,v){"use strict";let p="data-quick-action-host",_="admin-quick-action-bar";function N(B){if(B?.host instanceof HTMLElement)return B.host;let $=v.querySelector(".admin-dash-main");if(!$)return v.body;let w=$.querySelector(`[${p}]`);if(!w){w=v.createElement("div"),w.setAttribute(p,"");let b=$.querySelector(".admin-dash-topbar"),E=$.querySelector("[data-admin-tabs-host]")||b;E&&E.parentNode?E.insertAdjacentElement("afterend",w):$.prepend(w)}return w}function x(B,$){typeof c.showToast=="function"&&c.showToast(B,$!==!1)}function F({label:B,undoLabel:$,onUndo:w,windowMs:b}){let P=N(),E=P.querySelector("."+_);E&&E.remove();let A=v.createElement("div");A.className=_,A.setAttribute("role","status"),A.setAttribute("aria-live","polite");let L=v.createElement("span");L.className=_+"-text",L.textContent="\u2713 "+B,A.appendChild(L);let O=v.createElement("button");O.type="button",O.className=_+"-undo",O.textContent="\u21B6 "+($||ServerI18n.t("qaUndoLabel")),A.appendChild(O);let k=()=>{A.classList.add("is-leaving"),setTimeout(()=>A.remove(),200)},g=setTimeout(k,b||5e3);return O.addEventListener("click",async()=>{clearTimeout(g),O.disabled=!0,O.textContent=ServerI18n.t("qaUndoing");try{await w(),x(ServerI18n.t("qaUndone"),!0)}catch(u){x(ServerI18n.t("qaUndoFailed",{msg:u?.message||String(u)}),!1)}finally{k()}}),P.appendChild(A),requestAnimationFrame(()=>A.classList.add("is-entering")),A}function T(B){if(!B||typeof B!="object")return;let $=B.label||ServerI18n.t("qaDone");B.toast!==!1&&x($,!0),B.undo&&typeof B.undo.run=="function"&&F({label:$,undoLabel:B.undo.label,onUndo:B.undo.run,windowMs:B.undo.window})}function M(){v.querySelectorAll("."+_).forEach(B=>B.remove())}c.AdminQuickAction={fire:T,dismissAll:M}})(window,document)});var ct=we(()=>{(function(){"use strict";let c="admin-hud-modal-root",v=null,p=null,_='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function N(){let M=document.getElementById(c);return M?Array.prototype.slice.call(M.querySelectorAll(_)).filter(B=>B.offsetParent!==null||B===document.activeElement):[]}function x(M){let B=document.getElementById(c);if(B&&B.remove(),v&&(v(M),v=null),document.removeEventListener("keydown",F),p&&typeof p.focus=="function")try{p.focus()}catch{}p=null}function F(M){if(M.key==="Escape"){M.preventDefault(),x(!1);return}if(M.key==="Tab"){let B=N();if(!B.length){M.preventDefault();return}let $=B[0],w=B[B.length-1],b=document.activeElement;M.shiftKey?(b===$||!B.includes(b))&&(M.preventDefault(),w.focus()):(b===w||!B.includes(b))&&(M.preventDefault(),$.focus())}}function T(M){return new Promise(B=>{v&&x(!1),v=B,p=document.activeElement;let{icon:$="\u26A0",title:w=ServerI18n.t("hudConfirmTitle"),subtitle:b="",severity:P="warn",body:E="",titleText:A,bodyText:L,confirmLabel:O=ServerI18n.t("hudConfirmLabel"),cancelLabel:k=ServerI18n.t("cancel"),width:g=480,defaultFocus:u}=M||{},y=document.createElement("div");y.id=c,y.className=`admin-hud-modal admin-hud-modal--${P}`,y.setAttribute("role","dialog"),y.setAttribute("aria-modal","true"),y.setAttribute("aria-labelledby","admin-hud-modal-title");let d=b?`<div class="admin-hud-modal__subtitle">${b}</div>`:"",l=typeof E=="string"?E:"",t=typeof E!="string"&&E&&E.nodeType;if(y.innerHTML=`
        <div class="admin-hud-modal__backdrop" data-modal-action="cancel"></div>
        <div class="admin-hud-modal__panel" style="width:${g}px;max-width:calc(100% - 32px)">
          <div class="admin-hud-modal__head">
            <span class="admin-hud-modal__icon">${$}</span>
            <div>
              <div class="admin-hud-modal__title" id="admin-hud-modal-title">${w}</div>
              ${d}
            </div>
          </div>
          <div class="admin-hud-modal__body" data-modal-body>${l}</div>
          <div class="admin-hud-modal__foot">
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--cancel" data-modal-action="cancel">${k}</button>
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--confirm" data-modal-action="confirm">${O}</button>
          </div>
        </div>`,A!=null){let i=y.querySelector(".admin-hud-modal__title");i&&(i.textContent=String(A))}if(L!=null){let i=y.querySelector("[data-modal-body]");i&&(i.textContent=String(L))}if(t){let i=y.querySelector("[data-modal-body]");i.innerHTML="",i.appendChild(E)}y.addEventListener("click",function(i){let r=i.target.closest("[data-modal-action]");r&&(i.stopPropagation(),x(r.dataset.modalAction==="confirm"))}),document.body.appendChild(y),document.addEventListener("keydown",F);let s=u==="cancel"||u==="confirm"?u:P==="danger"?"cancel":"confirm";requestAnimationFrame(()=>{y.querySelector(`.admin-hud-modal__btn--${s}`)?.focus({focusVisible:!0})})})}window.HudConfirm={open:T}})()});var ut=we(()=>{(function(){"use strict";var c=8,v=30;function p(L,O){return window.ServerI18n?window.ServerI18n.t(L,O):L}function _(L,O){return L?L.length>O?L.slice(0,O)+"\u2026":L:""}function N(L){return p(L==="keyword"?"blockLabelKeyword":"blockLabelFingerprint")}function x(L,O){return L==="keyword"?_(O,v):O.slice(0,c)}async function F(L,O,k){if(!O)return{ok:!1,error:"empty-value"};try{var g={type:L==="keyword"?"keyword":"fingerprint",value:O};k&&(g.reason=k);var u=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(g)});return u.ok?{ok:!0}:{ok:!1,error:"HTTP "+u.status}}catch(y){return{ok:!1,error:y&&y.message||"network"}}}async function T(L,O,k){if(!L)return{ok:!1,error:"empty-fingerprint"};var g=parseInt(O||0,10)||0;try{var u=await window.csrfFetch("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:L,duration_s:g,reason:k||"",kind:"ban"})});return u.ok?{ok:!0}:{ok:!1,error:"HTTP "+u.status}}catch(y){return{ok:!1,error:y&&y.message||"network"}}}async function M(L){if(!L)return{ok:!1,error:"empty-message-id"};try{var O=await window.csrfFetch("/admin/overlay/recall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:L})});return O.ok?{ok:!0}:{ok:!1,error:"HTTP "+O.status}}catch(k){return{ok:!1,error:k&&k.message||"network"}}}function B(L,O){return window.HudConfirm?window.HudConfirm.open({icon:"\u2298",title:p("lfBlockTitle"),subtitle:p("cfmSubBlockFuture"),severity:"danger",bodyText:p("blockConfirm").replace("{label}",N(L)).replace("{display}",x(L,O)),confirmLabel:p("lfBlockTitle")}):(window.showToast&&window.showToast(p("blockFailed"),!1),Promise.resolve(!1))}function $(L,O,k){window.showToast&&window.showToast(L?p(O,k||{}):p("blockFailed"),!!L)}async function w(L,O){if(!L||(O=O||{},!O.skipConfirm&&!await B("keyword",L)))return!1;var k=await F("keyword",L);return $(k.ok,"blockFallback",{label:N("keyword"),display:x("keyword",L)}),k.ok}async function b(L,O){if(!L||(O=O||{},!O.skipConfirm&&!await B("fingerprint",L)))return!1;var k=await F("fingerprint",L,O.reason);return $(k.ok,"blockFallback",{label:N("fingerprint"),display:x("fingerprint",L)}),k.ok}function P(L){var O=window.AdminUtils&&window.AdminUtils.escapeHtml;return O?O(L):String(L??"").replace(/[&<>"']/g,function(k){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[k]})}async function E(L){L=L||{};var O=L.fp;if(!O||O==="\u2014")return null;if(!window.HudConfirm)return window.showToast&&window.showToast(p("blockFailed"),!1),null;for(var k=L.nick||p("msgDrawerAnonymous"),g=0,u=0;u<O.length;u++)g=g*31+O.charCodeAt(u)&65535;g=g%360;var y=document.createElement("div");y.innerHTML='<div class="admin-bancfm-target"><span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 '+g+')">'+P(k.slice(0,2).toUpperCase())+'</span><div class="admin-bancfm-meta"><div class="nick">@'+P(k)+'</div><div class="fp">fp:'+P(O.slice(0,12))+"</div>"+(L.meta?'<div class="ip">'+P(L.meta)+"</div>":"")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+P(p("msgDrawerBanDurationLabel"))+'</div><div class="admin-bancfm-duration" role="radiogroup" aria-label="'+P(p("msgDrawerBanDurationLabel"))+'">'+[["3600","msgDrawerDurationHour1"],["86400","msgDrawerDurationHour24"],["604800","msgDrawerDurationDay7"],["0","msgDrawerPermanent"]].filter(function(s){return!L.permanentOnly||s[0]==="0"}).map(function(s){var i=s[0]==="0";return'<span class="admin-bancfm-dchip'+(i?" is-active":"")+'" role="radio" aria-checked="'+i+'" tabindex="0" data-ban-duration="'+s[0]+'">'+P(p(s[1]))+"</span>"}).join("")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+P(p("msgDrawerReasonLabel"))+'</div><input type="text" class="admin-bancfm-reason" data-ban-reason placeholder="'+P(p("msgDrawerReasonPlaceholder"))+'" maxlength="200" /></div><div class="admin-bancfm-warn">'+P(p("msgDrawerBanWarn"))+"</div>";function d(s){y.querySelectorAll(".admin-bancfm-dchip").forEach(function(i){i.classList.remove("is-active"),i.setAttribute("aria-checked","false")}),s.classList.add("is-active"),s.setAttribute("aria-checked","true")}y.addEventListener("click",function(s){var i=s.target.closest("[data-ban-duration]");i&&d(i)}),y.addEventListener("keydown",function(s){if(!(s.key!=="Enter"&&s.key!==" ")){var i=s.target.closest("[data-ban-duration]");i&&(s.preventDefault(),d(i))}});var l=await window.HudConfirm.open({icon:"\u2298",title:p("msgDrawerBanConfirmTitle"),subtitle:p("cfmSubBanConfirm"),severity:"danger",body:y,confirmLabel:p("msgDrawerConfirmBan"),cancelLabel:p("cancel"),width:480});if(!l)return null;var t=y.querySelector(".admin-bancfm-dchip.is-active");return{seconds:t&&parseInt(t.dataset.banDuration||"0",10)||0,label:t?t.textContent.trim():p("msgDrawerPermanent"),reason:((y.querySelector("[data-ban-reason]")||{}).value||"").trim()}}function A(L,O){return O.seconds>0?T(L,O.seconds,O.reason):F("fingerprint",L,O.reason)}window.AdminModeration={chooseFingerprintBan:E,applyFingerprintBan:A,callBlock:F,banFingerprint:T,recall:M,blockKeyword:w,blockFingerprint:b}})()});var mt=we(()=>{(function(){"use strict";function v(T){let M=document.createElement("div");return M.className="admin-skel-slow",M.hidden=!0,M.textContent=window.ServerI18n&&ServerI18n.t("skeletonSlowHint")||"\u9023\u7DDA\u8F03\u6162\u2026",T.appendChild(M),setTimeout(function(){M.isConnected&&(M.hidden=!1)},3e3),T}function p(T,M){let B=document.createElement("div");if(B.className="admin-skel "+(T||""),M)for(let $ in M)B.style[$]=M[$];return B}function _({rows:T=8}={}){let M=document.createElement("div");M.className="admin-skel-card admin-skel-list";let B=document.createElement("div");B.className="admin-skel-list__head",[60,80,140,200,80].forEach($=>{B.appendChild(p("admin-skel-bar",{width:$+"px",height:"10px"}))}),M.appendChild(B);for(let $=0;$<T;$++){let w=document.createElement("div");w.className="admin-skel-list__row",w.appendChild(p("admin-skel-circle",{width:"24px",height:"24px"}));let b=document.createElement("div");b.className="admin-skel-list__col",b.appendChild(p("admin-skel-bar",{width:50+$*13%40+"%",height:"10px"})),b.appendChild(p("admin-skel-bar",{width:30+$*7%30+"%",height:"8px"})),w.appendChild(b),w.appendChild(p("admin-skel-bar",{width:"60px",height:"10px"})),M.appendChild(w)}return v(M)}function N({cols:T=4}={}){let M=document.createElement("div");M.className="admin-skel-stats",M.style.gridTemplateColumns=`repeat(${T}, 1fr)`;for(let B=0;B<T;B++){let $=document.createElement("div");$.className="admin-skel-card admin-skel-tile",$.appendChild(p("admin-skel-bar",{width:"60px",height:"8px"})),$.appendChild(p("admin-skel-bar",{width:"80px",height:"28px"})),$.appendChild(p("admin-skel-bar",{width:"100%",height:"18px"})),$.appendChild(p("admin-skel-bar",{width:"90px",height:"8px"})),M.appendChild($)}return v(M)}function x(){let T=document.createElement("div");T.className="admin-skel-card admin-skel-chart";let M=document.createElement("div");M.className="admin-skel-chart__head",M.appendChild(p("admin-skel-bar",{width:"120px",height:"10px"}));let B=document.createElement("span");B.style.flex="1",M.appendChild(B),M.appendChild(p("admin-skel-bar",{width:"80px",height:"10px"})),T.appendChild(M);let $=document.createElement("div");$.className="admin-skel-chart__body";let w=document.createElement("div");w.className="admin-skel-chart__y",[100,75,50,25,0].forEach(()=>w.appendChild(p("admin-skel-bar",{width:"24px",height:"6px"}))),$.appendChild(w);let b=document.createElement("div");return b.className="admin-skel-chart__bars",[38,55,22,70,48,33,62,45,78,28,52,41,67,31,58,49,73,36,51,64,29,47,56,39].forEach(E=>b.appendChild(p("admin-skel-bar admin-skel-chart__bar",{height:E+"%"}))),$.appendChild(b),T.appendChild($),v(T)}function F(T,M){let B={listRows:_,statsTiles:N,chart:x}[T];return B?B(M||{}).outerHTML:""}window.AdminSkeletons={listRows:_,statsTiles:N,chart:x,html:F}})()});var pt=we(()=>{(function(){"use strict";let c={cyan:"var(--color-ink-accent)",amber:"var(--color-ink-warning)",lime:"var(--color-ink-success)",crimson:"var(--color-ink-error)",textDim:"var(--color-text-muted)"},v={sessions:{icon:"\u25F7",titleKey:"emptySessionsTitle",descKey:"emptySessionsDesc",actionLabelKey:"emptySessionsAction",action:()=>{location.hash="#/overlay"},accent:c.cyan},polls:{icon:"\u22B7",titleKey:"emptyPollsTitle",descKey:"emptyPollsDesc",actionLabelKey:"emptyPollsAction",action:()=>{location.hash="#/polls"},accent:c.amber},audience:{icon:"\u25C9",titleKey:"emptyAudienceTitle",descKey:"emptyAudienceDesc",accent:c.lime},events:{icon:"\u2299",titleKey:"emptyEventsTitle",descKey:"emptyEventsDesc",accent:c.lime},messages:{icon:"\u2261",titleKey:"emptyMessagesTitle",descKey:"emptyMessagesDesc",accent:c.cyan},blacklist:{icon:"\u2298",titleKey:"emptyBlacklistTitle",descKey:"emptyBlacklistDesc",actionLabelKey:"emptyBlacklistAction",action:()=>{location.hash="#/moderation/blacklist"},accent:c.crimson},filters:{icon:"\u26A1",titleKey:"emptyFiltersTitle",descKey:"emptyFiltersDesc",actionLabelKey:"emptyFiltersAction",action:()=>{location.hash="#/moderation"},accent:c.amber},scheduler:{icon:"\u25F7",titleKey:"emptySchedulerTitle",descKey:"emptySchedulerDesc",actionLabelKey:"emptySchedulerAction",action:()=>{location.hash="#/system/scheduler"},accent:c.cyan}};function p(N){let{icon:x="\xB7",title:F="",desc:T="",accent:M=c.cyan,ctaAccent:B,actionLabel:$,action:w,extra:b}=N||{},P=document.createElement("div");P.className="admin-empty",P.dataset.empty="1",P.style.setProperty("--admin-empty-accent",M),B&&P.style.setProperty("--admin-empty-cta",B);let E=document.createElement("div");if(E.className="admin-empty__icon",E.textContent=x,P.appendChild(E),F){let A=document.createElement("div");A.className="admin-empty__title",A.textContent=F,P.appendChild(A)}if(T){let A=document.createElement("div");A.className="admin-empty__desc",A.textContent=T,P.appendChild(A)}if($){let A=document.createElement("button");A.type="button",A.className="admin-empty__btn",A.textContent=$,typeof w=="function"&&A.addEventListener("click",w),P.appendChild(A)}if(b){let A=document.createElement("div");A.className="admin-empty__extra",typeof b=="string"?A.innerHTML=b:A.appendChild(b),P.appendChild(A)}return P}function _(N){let x=v[N];if(!x)return p({title:ServerI18n.t("emptyNoData"),desc:""});let F=Object.assign({},x,{title:x.titleKey?ServerI18n.t(x.titleKey):x.title,desc:x.descKey?ServerI18n.t(x.descKey):x.desc,actionLabel:x.actionLabelKey?ServerI18n.t(x.actionLabelKey):x.actionLabel});return p(F)}window.AdminEmpty={render:_,renderCustom:p,PRESETS:v}})()});var ft=we(()=>{(function(){"use strict";var c=8;function v(F){return F?String(F).slice(0,c):""}function p(F){if(!F||typeof F!="object")return{nickname:"",fp:"",ip:""};var T=F.fingerprint||F.fp||F.hash||"",M=F.clientIp||F.client_ip||F.ip||"",B=F.nickname||F.nick||"";return{nickname:String(B||""),fp:String(T||""),ip:String(M||"")}}function _(F){if(!F||!window.crypto||!window.crypto.subtle||!window.TextEncoder)return Promise.resolve(null);try{var T=new TextEncoder().encode(String(F));return window.crypto.subtle.digest("SHA-256",T).then(function(M){var B=Array.from(new Uint8Array(M));return B.map(function($){return $.toString(16).padStart(2,"0")}).join("").slice(0,12)}).catch(function(){return null})}catch{return Promise.resolve(null)}}function N(F){if(location.hash!=="#/system")try{location.hash="#/system"}catch{}var T=document.getElementById("sec-fingerprints");if(T&&!T.open&&(T.open=!0),T)try{T.scrollIntoView({behavior:"smooth",block:"start"})}catch{}_(F).then(function(M){if(M)var B=0,$=setInterval(function(){B+=1;var w=document.querySelector('[data-fp-hash="'+M+'"]');if(w){clearInterval($),w.classList.add("admin-identity-flash"),setTimeout(function(){w.classList.remove("admin-identity-flash")},2e3);try{w.scrollIntoView({behavior:"smooth",block:"center"})}catch{}}else B>12&&clearInterval($)},250)})}function x(F){F=F||{};var T=F.nickname||"",M=F.fp||"",B=F.ip||"",$=!!F.compact,w=typeof F.onNicknameClick=="function"?F.onNicknameClick:null,b=typeof F.onFpClick=="function"?F.onFpClick:N,P=document.createElement("span");P.className="admin-identity-row";var E;if(w?(E=document.createElement("button"),E.type="button",E.className="admin-identity-nick is-clickable",E.addEventListener("click",function(u){u.stopPropagation(),w(T)})):(E=document.createElement("span"),E.className="admin-identity-nick"),T)E.textContent="@"+T;else{var A="guest";try{if(typeof ServerI18n<"u"&&ServerI18n.t){var L=ServerI18n.t("anonymousPlaceholder");L&&L!=="anonymousPlaceholder"&&(A=L)}}catch{}E.textContent="@"+A,E.classList.add("is-guest")}if(T&&(E.title=T),P.appendChild(E),M){var O;if(b?(O=document.createElement("button"),O.type="button",O.className="admin-identity-fp is-clickable",O.addEventListener("click",function(u){u.stopPropagation(),b(M)})):(O=document.createElement("span"),O.className="admin-identity-fp"),M==="new"){var k=document.createElement("span");k.className="admin-identity-dot",O.appendChild(k),O.appendChild(document.createTextNode("fp:new"))}else O.textContent="fp:"+v(M);O.title=M,P.appendChild(O)}if(B&&!$){var g=document.createElement("span");g.className="admin-identity-ip",g.textContent=B,g.title=B,P.appendChild(g)}return P}window.AdminIdentity={render:x,parse:p,focusFingerprint:N,hashFp:_,FP_DISPLAY_LEN:c}})()});var vt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(a,f){return window.csrfFetch(a,f)}function p(a,f){return window.showToast(a,f)}let _="default",N=[],x={},F=null,T=!1,M="sec-themes";function B(){let a=f=>c(ServerI18n.t(f));return`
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
              <span class="theme-pack-sample-nick">${c(A)}</span>${c(ServerI18n.t("viewerPreviewSample"))}
            </span>
          </div>
        </details>
      </div>`}function $(){if(document.getElementById(M))return!1;let a=document.getElementById("settings-grid");return a?(a.insertAdjacentHTML("beforeend",B()),!0):!1}function w(){document.dispatchEvent(new CustomEvent("admin-themes-changed",{detail:{active:_}}))}function b(){let a=document.getElementById("themesList");a&&window.AdminSkeletons&&(a.innerHTML="",a.appendChild(window.AdminSkeletons.listRows({rows:4})))}async function P(a){a&&T||b();try{let f=await v("/admin/themes");if(!f.ok)return!1;let I=await f.json();return _=I.active||"default",N=I.themes||[],x=I.overrides||{},F=I.style_defaults||null,T=!0,y(N,_),t(),w(),!0}catch(f){return console.warn("[Themes] Failed to fetch themes:",f),!1}}async function E(a){let f;try{f=await v("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a})})}catch{return{ok:!1,error:""}}return f.ok?(_=a,await P(!0)||(F=null,y(N,a),t(),w()),{ok:!0,error:""}):{ok:!1,error:(await f.json().catch(()=>({}))).error||""}}var A="guest";function L(a,f){var I=String(a||"").trim();return/^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\))$/.test(I)?I:f}function O(a){var f=String(a||"").trim(),I=f.match(/^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/);return I&&(f="#"+I[1]+I[1]+I[2]+I[2]+I[3]+I[3]),/^[0-9a-fA-F]{6}$/.test(f)&&(f="#"+f),/^#[0-9a-fA-F]{6}$/.test(f)?f.toLowerCase():null}function k(a){var f=x[a.name]||{},I=F&&F.Color&&F.Color.global;return O(f.color)||O(I)||"#ffffff"}function g(a){var f=a.styles||{},I=k(a),C=["color:"+I];if(f.textStroke){var D=Math.max(0,Math.min(6,Number(f.strokeWidth)||0));C.push("-webkit-text-stroke:"+D+"px "+L(f.strokeColor,"#000000")),C.push("paint-order:stroke fill")}if(f.textShadow){var U=Math.max(0,Math.min(40,Number(f.shadowBlur)||0));C.push("text-shadow:0 0 "+U+"px "+I)}var V=(x[a.name]||{}).font_family||F&&F.FontFamily&&F.FontFamily.global;return V&&/^[\w\s-]{1,40}$/.test(V)&&C.push("font-family:'"+V+"', var(--font-sans)"),a.font&&Number(a.font.weight)&&C.push("font-weight:"+Math.max(100,Math.min(900,Number(a.font.weight)))),C.join(";")}function u(a){var f=a.bg&&a.bg.gradient;return f&&/^linear-gradient\([^;"'<>]{1,200}\)$/.test(String(f).trim())?"background:"+String(f).trim():""}function y(a,f){let I=document.getElementById("themesList");if(I){if(I.innerHTML="",a.length===0){I.innerHTML='<span class="theme-pack-muted" style="padding:14px">'+ServerI18n.t("noThemesFound")+"</span>";return}a.forEach(C=>{let D=C.name===f,U=c(ServerI18n.t("theme_"+C.name)!=="theme_"+C.name?ServerI18n.t("theme_"+C.name):C.label||C.name),V=document.createElement("div");V.className=`theme-pack-card${D?" is-active":""}`,V.innerHTML=`
        <div class="theme-pack-name">${U}</div>
        <div class="theme-pack-sample" style="${c(u(C))}">
          <span class="theme-pack-sample-label">${ServerI18n.t("themesSampleLabel")}</span>
          <span class="theme-pack-sample-line" style="${c(g(C))}">
            <span class="theme-pack-sample-nick">${c(A)}</span>
            ${c(ServerI18n.t("viewerPreviewSample"))}
          </span>
        </div>
        <div class="theme-pack-actions">
          ${C.custom?`<button class="admin-ui-action theme-delete-btn" data-theme="${c(C.name)}">${ServerI18n.t("themesDeleteBtn")}</button>`:""}
          ${D?'<span class="admin-ui-chip admin-theme-pack-status is-active">'+ServerI18n.t("themesActiveChip")+"</span>":`<button class="admin-ui-action is-primary admin-theme-pack-action theme-activate-btn" data-theme="${c(C.name)}">${ServerI18n.t("themesActivateBtn")}</button>`}
        </div>
      `,I.appendChild(V)}),I.querySelectorAll(".theme-delete-btn").forEach(C=>{C.addEventListener("click",async()=>{let D=C.dataset.theme;if(await window.HudConfirm.open({title:ServerI18n.t("themesDeleteBtn"),severity:"danger",body:ServerI18n.t("themesDeleteConfirm"),confirmLabel:ServerI18n.t("themesDeleteBtn"),cancelLabel:ServerI18n.t("cancel")}))try{let V=await v("/admin/themes/"+encodeURIComponent(D),{method:"DELETE"});if(!V.ok)throw new Error("HTTP "+V.status);p(ServerI18n.t("themeDeleted"),!0),P()}catch{p(ServerI18n.t("themesDeleteFailed"),!1)}})}),I.querySelectorAll(".theme-activate-btn").forEach(C=>{C.addEventListener("click",async()=>{let D=await E(C.dataset.theme);D.ok?p(ServerI18n.t("themeActivated"),!0):p(D.error||ServerI18n.t("setThemeFailed"),!1)})})}}function d(){return N.find(a=>a.name===_)||null}function l(a,f){let I=x[_]||{};if(I[a])return I[a];let C=f&&f.styles||{};return a==="stroke"?C.textStroke?Number(C.strokeWidth)>=3?"thick":"thin":"none":C.textShadow?Number(C.shadowBlur)>=10?"strong":"soft":"none"}function t(){let a=document.getElementById("themeDetail"),f=document.getElementById("themeDetailLabel");if(!a||!f)return;let I=d();if(!I)return;let C=ServerI18n.t("theme_"+I.name)!=="theme_"+I.name?ServerI18n.t("theme_"+I.name):I.label||I.name;f.textContent=ServerI18n.t("themeDetailGroup",{name:C});let D=x[_]||{},U=a.querySelector('[data-theme-ov="color"]');U&&(U.value=O(D.color)||k(I));let V=a.querySelector('[data-theme-ov-clear="color"]');V&&(V.hidden=!D.color),i(),r(I)}var s=[];function i(){let a=document.getElementById("themeOvFont");if(!a)return;let I=(x[_]||{}).font_family||"";a.innerHTML=`<option value="">${c(ServerI18n.t("themeDetailFontInherit"))}</option>`+s.map(C=>{let D=String(C.name||C);return`<option value="${c(D)}"${D===I?" selected":""}>${c(D)}</option>`}).join("")}function r(a){let f=document.querySelector("[data-theme-preview-line]");f&&f.setAttribute("style",g(a))}async function m(a){try{let f=await v("/admin/themes/"+encodeURIComponent(_)+"/overrides",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)});if(!f.ok)throw new Error("HTTP "+f.status);p(ServerI18n.t("themeDetailSaved"),!0),await P(!0)}catch{p(ServerI18n.t("themeDetailSaveFailed"),!1)}}function o(){let a=document.getElementById("themeDetail");a&&(a.addEventListener("change",f=>{let I=f.target.closest("[data-theme-ov]");I&&m({[I.getAttribute("data-theme-ov")]:I.value})}),a.addEventListener("click",f=>{let I=f.target.closest("[data-theme-ov-clear]");I&&m({[I.getAttribute("data-theme-ov-clear")]:""})}))}function e(){let a=document.getElementById("themeNewBtn");a&&a.addEventListener("click",async()=>{let f=window.prompt(ServerI18n.t("themesNewPrompt"),"");if(!(!f||!f.trim()))try{let I=await v("/admin/themes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:f.trim(),base:_})});if(!I.ok)throw new Error("HTTP "+I.status);p(ServerI18n.t("themeCreated"),!0),P()}catch{p(ServerI18n.t("themesNewFailed"),!1)}})}function n(){let a=$();if(P(),!a)return;o(),e();let f=document.getElementById("themeReloadBtn");f&&f.addEventListener("click",async()=>{try{(await v("/admin/themes/reload",{method:"POST",headers:{"Content-Type":"application/json"}})).ok?(p(ServerI18n.t("themesReloaded")),P()):p(ServerI18n.t("themesReloadFailed"),!1)}catch{p(ServerI18n.t("themesReloadFailed"),!1)}})}window.AdminThemes={init:n,setFontOptions(a){s=a,i()},segOf(a){let f=d();return T&&f?l(a,f):null},activeStyles(){let a=d();return a&&a.styles||{}},styleDefaults(){return F},activate:E,refresh(){return P(!0)},setSeg(a,f){return a!=="stroke"&&a!=="shadow"?Promise.resolve():m({[a]:f})}}})()});var ht=we(()=>{(function(){"use strict";function c(h,S){return window.csrfFetch(h,S)}function v(h,S){return window.showToast(h,S)}var p=window.ServerI18n;function _(h,S){return window.AdminUtils.styleTag(h,S)}let N=null;function x(){let h=document.getElementById("effectEditModal");return h?Array.from(h.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(S=>!S.hasAttribute("disabled")&&S.getAttribute("aria-hidden")!=="true"):[]}function F(h){let S=document.getElementById("effectEditModal");if(!S||S.classList.contains("hidden"))return;if(h.key==="Escape"){h.preventDefault(),T();return}if(h.key!=="Tab")return;let j=x();if(j.length===0){h.preventDefault();return}let q=j[0],K=j[j.length-1],X=document.activeElement;h.shiftKey&&X===q?(h.preventDefault(),K.focus()):!h.shiftKey&&X===K&&(h.preventDefault(),q.focus())}function T(){let h=document.getElementById("effectEditModal");h&&(h.classList.add("hidden"),h.classList.remove("flex"),h.removeEventListener("keydown",F),N&&(N.focus(),N=null))}let M={blink:"dme-blink 0.6s step-start infinite",bounce:"dme-bounce 0.6s ease-in-out infinite",glow:"dme-glow-medium 1.2s ease-in-out infinite",rainbow:"dme-rainbow 2s linear infinite",shake:"dme-shake 0.25s ease-in-out infinite",spin:"dme-spin 1.5s linear infinite normal",wave:"dme-wave 0.5s ease-in-out infinite",zoom:"dme-zoom 0.8s ease-in-out infinite"};window.AdminEffectsMeta={isBuiltin:function(h){return!!M[h]}};let B=new Map,$=new Map;function w(h){if(!h||!h.styleId||!h.keyframes)return;let S="dme-user-"+h.styleId;if(document.getElementById(S))return;let j=document.createElement("style");j.id=S,j.textContent=h.keyframes,document.head.appendChild(j)}async function b(h){if(B.has(h))return B.get(h);if($.has(h))return $.get(h);let S=(async()=>{try{let j=await c(`/admin/effects/${encodeURIComponent(h)}/content`);if(!j.ok)throw new Error("content fetch failed");let q=await j.json(),K=q&&q.content||"";if(!K)throw new Error("empty content");let X=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:K,params:{}})});if(!X.ok)throw new Error("preview failed");let ee=await X.json();if(!ee||!ee.animation)throw new Error("no animation");return w(ee),B.set(h,ee),ee}catch{return B.set(h,"failed"),null}finally{$.delete(h)}})();return $.set(h,S),S}function P(h,S){let j=h.querySelector(".effect-demo-text");if(!j)return;j.style.animation=S.animation||"",S.animationComposition&&(j.style.animationComposition=S.animationComposition),j.style.animationPlayState="paused";let q=A();q&&q.observe(h)}let E=null;function A(){return E||(typeof IntersectionObserver>"u"?null:(E=new IntersectionObserver(h=>{h.forEach(S=>{let j=S.target.querySelector(".effect-demo-text");j&&(j.style.animationPlayState=S.intersectionRatio>=.5?"running":"paused")})},{threshold:[0,.5,1]}),E))}let L=null;function O(h){let S=document.getElementById("effectPreviewParams");if(!S)return{};let j;try{let K=h.split(`
`),X=!1,ee=0,ie=null,ce=0,me={};for(let Te of K){let Ie=Te.trimStart(),Le=Te.length-Ie.length;if(Ie.startsWith("params:")){X=!0,ee=Le;continue}if(!X||Ie===""||Ie.startsWith("#"))continue;if(Le<=ee&&!Ie.startsWith("params:")){X=!1;continue}let Y=Ie.match(/^([a-zA-Z0-9_]+):\s*$/);if(Y&&Le===ee+2){ie=Y[1],ce=Le,me[ie]={};continue}if(ie&&Le>ce){let te=Ie.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);if(te){let de=te[1],re=te[2].trim();if((re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),de!=="options"){let pe=Number(re);me[ie][de]=isNaN(pe)?re:pe}}if(Ie.startsWith("- value:")){me[ie].options||(me[ie].options=[]);let de=Ie.match(/^- value:\s*(.+)$/);if(de){let re=de[1].trim();(re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),me[ie].options.push({value:re,label:re})}}if(Ie.startsWith("label:")&&me[ie].options&&me[ie].options.length>0){let de=Ie.match(/^label:\s*(.+)$/);if(de){let re=de[1].trim();(re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),me[ie].options[me[ie].options.length-1].label=re}}}}j=me}catch{j={}}S.innerHTML="";let q={};for(let[K,X]of Object.entries(j||{})){let ee=X.type||"float",ie=document.createElement("div");ie.className="flex flex-col gap-0.5";let ce=document.createElement("label");if(ce.className="font-mono",ce.style.cssText="font-size:0.65rem;color:var(--color-text-muted)",ce.textContent=`${K} (${ee})`,ie.appendChild(ce),ee==="select"&&Array.isArray(X.options)){let me=document.createElement("select");me.className="admin-ui-select",me.style.cssText="font-size:13px;padding:4px 8px",me.dataset.paramKey=K;for(let Te of X.options){let Ie=document.createElement("option");Ie.value=Te.value,Ie.textContent=Te.label||Te.value,Te.value===String(X.default)&&(Ie.selected=!0),me.appendChild(Ie)}q[K]=String(X.default||X.options[0]&&X.options[0].value||""),me.addEventListener("change",()=>{u()}),ie.appendChild(me)}else{let me=X.min!=null?X.min:0,Te=X.max!=null?X.max:10,Ie=X.step!=null?X.step:ee==="int"?1:.1,Le=X.default!=null?X.default:me,Y=document.createElement("div");Y.className="flex items-center gap-2";let te=document.createElement("input");te.type="range",te.min=me,te.max=Te,te.step=Ie,te.value=Le,te.dataset.paramKey=K,te.className="flex-1",te.style.accentColor="var(--color-primary)";let de=document.createElement("span");de.className="font-mono",de.style.cssText="font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right",de.textContent=String(Le),te.addEventListener("input",()=>{de.textContent=te.value,u()}),Y.appendChild(te),Y.appendChild(de),ie.appendChild(Y),q[K]=Le}S.appendChild(ie)}return q}function k(){let h=document.getElementById("effectPreviewParams");if(!h)return{};let S={};return h.querySelectorAll("[data-param-key]").forEach(j=>{S[j.dataset.paramKey]=j.type==="range"?Number(j.value):j.value}),S}async function g(){let h=document.getElementById("effectEditModalTextarea"),S=document.getElementById("effectPreviewText"),j=document.getElementById("effectPreviewStyle"),q=document.getElementById("effectPreviewError");if(!h||!S||!j)return;let K=h.value;if(!K||K===p.t("effectLoadContent")||K===p.t("effectsNetworkError"))return;let X=k();q?.classList.add("hidden");try{let ee=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:K,params:X})}),ie=await ee.json().catch(()=>({}));ee.ok?(j.textContent=ie.keyframes||"",S.style.animation=ie.animation||"none",S.style.animationComposition=ie.animationComposition||""):(S.style.animation="none",j.textContent="",q&&(q.textContent=ie.error||p.t("previewFailed"),q.classList.remove("hidden")))}catch{S.style.animation="none",j.textContent="",q&&(q.textContent=p.t("effectsNetworkError"),q.classList.remove("hidden"))}}function u(){clearTimeout(L),L=setTimeout(()=>g(),500)}async function y(){document.getElementById("effectEditModal")||(document.body.insertAdjacentHTML("beforeend",`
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
      `),document.getElementById("effectEditModalClose").addEventListener("click",T),document.getElementById("effectEditModalCancel").addEventListener("click",T),document.getElementById("effectEditModal").addEventListener("click",K=>{K.target===K.currentTarget&&T()}),document.getElementById("effectEditModalTextarea").addEventListener("input",()=>{let K=document.getElementById("effectEditModalTextarea");K&&(O(K.value),u())}),document.getElementById("effectPreviewRefreshBtn").addEventListener("click",()=>{g()}),document.getElementById("effectEditModalSave").addEventListener("click",async()=>{let K=document.getElementById("effectEditModal"),X=document.getElementById("effectEditModalTextarea"),ee=document.getElementById("effectEditModalSave"),ie=K?.dataset.effectName;if(!(!ie||!X)){ee.disabled=!0;try{let ce=await c("/admin/effects/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:ie,content:X.value})}),me=await ce.json().catch(()=>({}));ce.ok?(v(me.message||p.t("effectSaveFallback"),!0),T(),await t()):v(me.error||p.t("saveFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}finally{ee.disabled=!1}}})),await t(),document.getElementById("effectReloadBtn")?.addEventListener("click",async()=>{let K=document.getElementById("effectReloadBtn");K&&(K.disabled=!0);try{let X=await c("/admin/effects/reload",{method:"POST"}),ee=await X.json().catch(()=>({}));X.ok?(v(ee.message||p.t("effectsReloadFallback")),await t()):v(ee.error||p.t("reloadFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}finally{K&&(K.disabled=!1)}});async function h(K){if(!K)return;let X=new FormData;X.append("effectfile",K);try{let ee=await c("/admin/effects/upload",{method:"POST",body:X}),ie=await ee.json().catch(()=>({}));ee.ok?(v(ie.message||p.t("effectUploadFallback")),await t()):v(ie.error||p.t("uploadFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}}let S=document.getElementById("effectUploadInput"),j=S&&!S.dataset.uploadWired;j&&(S.dataset.uploadWired="1"),(j?S:null)?.addEventListener("change",async K=>{await h(K.target.files?.[0]),K.target.value=""});let q=document.getElementById("sec-effects-mgmt");if(q){let K=0,X=me=>{me.preventDefault(),K++,q.classList.add("is-drag")},ee=me=>{me.preventDefault()},ie=me=>{me.preventDefault(),K=Math.max(0,K-1),K===0&&q.classList.remove("is-drag")},ce=async me=>{me.preventDefault(),K=0,q.classList.remove("is-drag");let Te=me.dataTransfer?.files?.[0];if(Te){if(!/\.(dme|dme\.zip)$/i.test(Te.name)){v(p.t("fxToastBadExt"),!1);return}await h(Te)}};q.addEventListener("dragenter",X),q.addEventListener("dragover",ee),q.addEventListener("dragleave",ie),q.addEventListener("drop",ce)}}function d(h){let S=(h||"").toLowerCase();return S.startsWith("glow")||S.includes("neon")?"GLOW":S.startsWith("shake")?"SHAKE":S.startsWith("wave")||S.startsWith("spin")||S.startsWith("bounce")||S.startsWith("zoom")||S.startsWith("fire")||S.includes("motion")?"MOTION":S.startsWith("rainbow")||S.startsWith("blink")||S.includes("color")?"COLOR":S.startsWith("type")||S.includes("text")?"TEXT":"MISC"}let l={all:[],filter:"ALL",selected:null};async function t(){let h=document.getElementById("effectsList");if(h)try{let S=await c("/admin/effects");if(!S.ok){h.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+p.t("effectsLoadFailed")+"</span>";return}let j=await S.json();l.all=j.effects||[],s(),r()}catch{h.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+p.t("effectsNetworkError")+"</span>"}}function s(){let h=document.getElementById("effectsFilterRow");if(!h)return;let S={GLOW:0,MOTION:0,COLOR:0,SHAKE:0,TEXT:0,MISC:0};l.all.forEach(ee=>{S[d(ee.name)]+=1});let j=l.all.length,q=[["ALL",p.t("fxChipAll"),j],["GLOW",p.t("fxCatGlow"),S.GLOW],["MOTION",p.t("fxCatMotion"),S.MOTION],["COLOR",p.t("fxCatColor"),S.COLOR],["SHAKE",p.t("fxCatShake"),S.SHAKE],["TEXT",p.t("fxCatText"),S.TEXT]];S.MISC>0&&q.push(["MISC",p.t("fxCatMisc"),S.MISC]);let K=q.map(([ee,ie,ce])=>`<span class="hud-filter-chip ${l.filter===ee?"is-active":""}" data-effect-filter="${ee}">${ie} ${ce}</span>`).join(""),X=h.querySelector("[data-toolbar-spacer]");X?(h.querySelectorAll("[data-effect-filter]").forEach(ee=>ee.remove()),X.insertAdjacentHTML("beforebegin",K)):h.innerHTML=K,h.querySelectorAll("[data-effect-filter]").forEach(ee=>{ee.addEventListener("click",()=>{l.filter=ee.dataset.effectFilter,s(),r()})})}function i(h){let S=(ee,ie)=>{let ce=document.querySelector(ee);ce&&(ce.textContent=ie==null?"\u2014":String(ie))},j=h.length,q=h.filter(ee=>ee.enabled!==!1).length,K=new Set(h.map(ee=>d(ee.name))),X=h.filter(ee=>!M[ee.name]).length;S("[data-eflib-total]",j),S("[data-eflib-active]",q),S("[data-eflib-cats]",K.size),S("[data-eflib-user]",X)}function r(){let h=document.getElementById("effectsList");if(!h)return;let S=l.all;i(S);let j=l.filter==="ALL"?S:S.filter(q=>d(q.name)===l.filter);if(!j.length){h.innerHTML='<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">'+(S.length?p.t("fxNoFilterMatch"):p.t("noEffectsLoaded"))+"</span>";return}E&&E.disconnect(),h.innerHTML="",j.forEach(q=>{let K=d(q.name),X=K==="GLOW"?"is-glow":K==="COLOR"?"is-color":K==="TEXT"?"is-text":"",ee=M[q.name]||"",ie=!!ee,ce=document.createElement("div");ce.className="hud-effect-card"+(l.selected===q.name?" is-selected":""),ce.dataset.effectName=q.name,ce.title=[q.description,`file: ${q.filename}`].filter(Boolean).join(`
`);var me="effect_"+q.name;let Te=p.t(me)!==me?p.t(me):q.label||q.name,Ie=ie?"built-in":"user",Le=ee?`animation:${ee};animation-play-state:paused;`:"";if(ce.innerHTML=`
        <div class="hud-effect-card-preview effect-card-preview ${X}"><span class="effect-demo-text" style="${Le}">ABC</span></div>
        <div>
          <div class="hud-effect-card-name">${m(Te)}</div>
          <div class="hud-effect-card-meta">${m(p.t("fxCat"+K.charAt(0)+K.slice(1).toLowerCase())||K)} \xB7 ${m(Ie)} \xB7 ${m(q.name)}</div>
        </div>
        <div class="hud-effect-card-actions">
          <span class="hud-effect-chip is-on" data-role="on">ON</span>
          <button type="button" class="admin-ui-action" data-role="fire">${p.t("effectBroadcastNow")}</button>
          <button type="button" class="admin-ui-action" data-role="edit">${p.t("lbEdit")}</button>
          <button type="button" class="admin-ui-action is-danger" data-role="delete" style="margin-left:auto">${p.t("lbDelete")}</button>
        </div>
      `,h.appendChild(ce),ee){let re=A();re&&re.observe(ce)}else{let re=B.get(q.name);re&&re!=="failed"?(w(re),P(ce,re)):re!=="failed"&&b(q.name).then(pe=>{if(!pe)return;let ue=h.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(q.name)}"]`);ue&&P(ue,pe)})}ce.addEventListener("click",re=>{re.target.closest("[data-role]")||I(q)});let Y=ce.querySelector('[data-role="fire"]');Y.addEventListener("click",async()=>{if(!Y.disabled){Y.disabled=!0;try{let re=await c("/admin/effects/"+encodeURIComponent(q.name)+"/fire",{method:"POST"}),pe=await re.json();if(!re.ok||!pe.fired)throw new Error(pe.error||p.t("updateFailed"));v(p.t("effectBroadcastSent"),!0)}catch(re){v(re.message||p.t("effectsNetworkError"),!1)}finally{Y.disabled=!1}}});let te=ce.querySelector('[data-role="edit"]'),de=ce.querySelector('[data-role="delete"]');te.addEventListener("click",async()=>{let re=document.getElementById("effectEditModal"),pe=document.getElementById("effectEditModalTitle"),ue=document.getElementById("effectEditModalFile"),be=document.getElementById("effectEditModalTextarea"),Ee=document.getElementById("effectEditModalSave");if(!re)return;N=document.activeElement instanceof HTMLElement?document.activeElement:null,pe.textContent=q.label||q.name,ue.textContent=q.filename,be.value=p.t("effectLoadContent"),be.disabled=!0,Ee.disabled=!0,re.dataset.effectName=q.name,re.classList.remove("hidden"),re.classList.add("flex"),re.addEventListener("keydown",F),be.focus();let Ce=document.getElementById("effectPreviewText"),Fe=document.getElementById("effectPreviewStyle"),Me=document.getElementById("effectPreviewError"),Be=document.getElementById("effectPreviewParams");Ce&&(Ce.style.animation="none"),Fe&&(Fe.textContent=""),Me&&Me.classList.add("hidden"),Be&&(Be.innerHTML="");try{let Q=await c(`/admin/effects/${encodeURIComponent(q.name)}/content`),se=await Q.json().catch(()=>({}));Q.ok?(be.value=se.content||"",be.disabled=!1,Ee.disabled=!1,be.focus(),O(be.value),g()):(be.value=se.error||p.t("effectLoadContentFailed"),v(se.error||p.t("effectLoadContentFailed"),!1))}catch{be.value=p.t("effectsNetworkError"),v(p.t("effectsNetworkError"),!1)}}),de.addEventListener("click",async()=>{let re=q.label||q.name;if(await window.HudConfirm?.open({icon:"\u2297",title:p.t("fxDeleteTitle"),subtitle:p.t("cfmSubDeleteUndone"),severity:"danger",body:`
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${p.t("fxDeleteBody",{name:`<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${re}.dme</span>`})}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${p.t("fxDeleteWarn")}
                </div>`,confirmLabel:p.t("fxDeleteConfirm"),cancelLabel:p.t("cancel"),width:400}))try{let ue=await c("/admin/effects/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:q.name})}),be=await ue.json().catch(()=>({}));ue.ok?(v(be.message||p.t("effectDeleteFallback"),!0),await t()):v(be.error||p.t("deleteFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}})})}function m(h){return String(h??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function o(h){let S={name:"",label:"",description:"",params:[]};if(!h)return S;let j=h.split(`
`),q="top",K=null;for(let X of j){let ee=X.replace(/\r$/,""),ie=ee.trimStart();if(!ie||ie.startsWith("#"))continue;let ce=ee.length-ie.length;if(ce===0){if(q="top",K&&(S.params.push(K),K=null),ie==="params:"){q="params";continue}let me=ie.match(/^([a-z_]+):\s*(.+)$/);me&&(me[1]==="name"?S.name=me[2].trim():me[1]==="label"?S.label=me[2].trim():me[1]==="description"&&(S.description=me[2].trim()));continue}if(!(q!=="params"&&q!=="param-fields"&&q!=="options")){if(ce===2&&(q==="params"||q==="param-fields"||q==="options")){K&&(S.params.push(K),K=null);let me=ie.match(/^(\w+):$/);me&&(K={key:me[1]},q="param-fields");continue}if(ce===4&&q==="param-fields"&&K){let me=ie.match(/^(\w+):\s*(.*)$/);if(me){let Te=me[1],Ie=me[2].trim();Te==="label"?K.label=Ie:Te==="type"?K.type=Ie:Te==="default"?K.default=Ie:Te==="min"?K.min=parseFloat(Ie):Te==="max"?K.max=parseFloat(Ie):Te==="step"?K.step=parseFloat(Ie):Te==="options"&&(K.options=[],q="options")}continue}if(q==="options"&&K&&ce>=6){let me=ie.match(/^-\s*value:\s*(.+)$/);me&&(K.options||(K.options=[]),K.options.push({value:me[1].trim(),label:me[1].trim()}));let Te=ie.match(/^label:\s*(.+)$/);Te&&K.options&&K.options.length>0&&(K.options[K.options.length-1].label=Te[1].trim())}}}return K&&S.params.push(K),S}function e(h,S){let j=h.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms),q=j?j[1]:"",K=h.match(/^animation:\s*["']?(.+?)["']?\s*$/m),X=K?K[1].trim():"";for(let ee of S.params){let ie=ee.default!==void 0?ee.default:"",ce=new RegExp(`\\{${ee.key}\\}`,"g");q=q.replace(ce,ie),X=X.replace(ce,ie)}return{keyframes:q,animation:X}}function n(h,S){if(h==="COLOR"){let j=S.find(q=>q.key==="duration");if(j&&j.default){let q=parseFloat(j.default);if(q<.25)return"crimson";if(q<.33)return"amber"}}if(h==="MOTION"){let j=S.find(q=>q.key==="height");if(j&&j.default){let q=parseFloat(j.default);if(q>30)return"crimson";if(q>24)return"amber"}}return"lime"}function a(h,S){return h==="COLOR"?S==="crimson"?p.t("fxHintFlashBlock"):S==="amber"?p.t("fxHintFlashWarn"):p.t("fxHintFlashOk"):S==="crimson"?p.t("fxHintAmpBlock"):S==="amber"?p.t("fxHintAmpWarn"):p.t("fxHintAmpOk")}function f(h,S){let j=o(S),{keyframes:q,animation:K}=e(S,j),X=d(h.name),ee=j.params.filter(ue=>ue.type!=="select"),ie=j.params.filter(ue=>ue.type==="select"),ce=n(X,j.params),me=ce==="crimson"?"BLOCK":ce==="amber"?"WARN":"OK",Te=a(X,ce),Ie="fx-anim-"+h.name.replace(/[^a-z0-9]/gi,"-"),Le=q&&K?_(Ie,q):"",Y=K?`animation:${K};animation-play-state:running;`:"",te=ee.map(ue=>{let be=parseFloat(ue.default)||0,Ee=ue.min??0,Ce=ue.max??100,Fe=Math.max(0,Math.min(100,(be-Ee)/(Ce-Ee)*100)),Me=(ue.label||"").match(/\(([^)]+)\)$/),Be=Me?Me[1]:"",Q=ue.label||ue.key;return`<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${m(Q)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${be}<span style="color:var(--color-text-muted);margin-left:2px">${m(Be)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${Fe}%"></div>
          <div class="fx-slider-knob" style="left:${Fe}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${Ee}${m(Be)}</span><span>${Ce}${m(Be)}</span>
        </div>
      </div>`}).join("")||`<span style="font-size:11px;color:var(--color-text-muted)">${p.t("fxNoNumericParams")}</span>`,de=ie.map(ue=>{let be=ue.options||[],Ee=String(ue.default||""),Ce=be.map(Fe=>`<span class="fx-radio-btn${Fe.value===Ee||Fe.label===Ee?" is-active":""}">${m(Fe.label)}</span>`).join("");return`<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${m(ue.label||ue.key)}</div>
        <div class="fx-radio-group">${Ce||"<span>\u2014</span>"}</div>
      </div>`}).join(""),re=["dark","light","photo"].map(ue=>{let be=ue==="light"?"#0F172A":"#ffffff";return`<div class="fx-preview-cell is-${ue}">
        <span class="fx-preview-bg-label">${ue.toUpperCase()}</span>
        <span class="fx-preview-text" style="${Y}color:${be}">ABC</span>
      </div>`}).join(""),pe=`${Le}<div class="fx-param-body">
      <div>
        <div class="fx-section-head">${p.t("fxSectionParams")}</div>
        <div style="display:flex;flex-direction:column;gap:14px">${te}</div>
      </div>`;return de&&(pe+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${p.t("fxSectionControls")}</div>
        <div style="display:flex;flex-direction:column;gap:12px">${de}</div>
      </div>`),pe+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${p.t("uiLivePreview")}</div>
        <div class="fx-preview-3">${re}</div>
      </div>
      <div class="fx-warn-box${ce!=="lime"?" is-"+ce:""}">
        <span class="fx-warn-chip${ce!=="lime"?" is-"+ce:""}">${me}</span>
        <span class="fx-warn-text">${m(Te)}</span>
      </div>
    </div>`,pe}async function I(h){l.selected=h.name;let S=document.getElementById("effectsInspector"),j=document.getElementById("effectsInspectorTitle"),q=document.getElementById("effectsInspectorKicker"),K=document.getElementById("effectsInspectorBody");if(S){document.getElementById("effectsInspectorReload")?.removeAttribute("disabled"),document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled"),j&&(j.textContent=h.label||h.name),q&&(q.textContent="LOADING"),K&&(K.className="hud-inspector-body",K.textContent="# "+p.t("fxYamlLoading")),document.querySelectorAll(".hud-effect-card").forEach(X=>{X.classList.toggle("is-selected",X.dataset.effectName===h.name)});try{let X=await c(`/admin/effects/${encodeURIComponent(h.name)}/content`),ee=await X.json().catch(()=>({}));if(X.ok){let ie=ee.content||"";K&&(K.className="hud-inspector-body has-param-panel",K.innerHTML=f(h,ie)),q&&(q.textContent=d(h.name))}else K&&(K.className="hud-inspector-body",K.textContent="# "+(ee.error||p.t("effectLoadContentFailed"))),q&&(q.textContent="ERROR")}catch{K&&(K.className="hud-inspector-body",K.textContent="# "+p.t("effectsNetworkError")),q&&(q.textContent="NETWORK")}}}function C(){let h=document.getElementById("effectsInspectorReload"),S=document.getElementById("effectsInspectorEdit");h?.addEventListener("click",async()=>{if(!l.selected){v(p.t("fxSelectFirst"),!1);return}let j=l.all.find(q=>q.name===l.selected);j&&await I(j)}),S?.addEventListener("click",()=>{if(!l.selected){v(p.t("fxSelectFirst"),!1);return}document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(l.selected)}"]`)?.querySelector('[data-role="edit"]')?.click()})}new MutationObserver(()=>{document.getElementById("effectsInspector")&&!document.getElementById("effectsInspector").dataset.wired&&(document.getElementById("effectsInspector").dataset.wired="1",C())}).observe(document.body,{childList:!0,subtree:!0});function U(h){let S=j=>p.t(j);return`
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
      </div>`}function V(){let h=S=>p.t(S);return`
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
      </div>`}function oe(h,S){h.checked=S,h.setAttribute("aria-checked",String(S));let j=document.querySelector("#sec-effects .admin-master-toggle__state");j&&(j.dataset.on=String(S),j.textContent=p.t(S?"effectsEnabledMsg":"effectsDisabledMsg"))}document.addEventListener("admin-undo-applied",async({detail:h})=>{let S=document.getElementById("toggle-Effects");if(!(!S||!h||h.area!=="style"))try{let j=await(await fetch("/get_settings",{credentials:"same-origin"})).json();Array.isArray(j.Effects)&&oe(S,j.Effects[0]!==!1)}catch{}});function W(h){let S=document.getElementById("toggle-Effects");S&&S.addEventListener("change",async()=>{let j=S.checked,q=p.t("settingsUpdated");try{let K=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:"Effects",enabled:j})}),X=await K.json().catch(()=>({}));if(!K.ok){oe(S,!j),window.showToast(X.error||p.t("updateFailed"),!1);return}h&&(Array.isArray(h.Effects)||(h.Effects=[!1,"","",""]),h.Effects[0]=j),oe(S,j),window.showToast(q,!0)}catch(K){console.error("Effects toggle failed:",K),oe(S,!j),window.showToast(p.t("updateFailed"),!1)}})}function R(h,S){if(!h)return;let j=S&&S.Effects?S.Effects[0]!==!1:!0;h.insertAdjacentHTML("beforeend",U(j)),h.insertAdjacentHTML("beforeend",V()),W(S)}window.AdminEffects={init:y,renderPage:R}})()});var gt=we(()=>{(function(){"use strict";var c={};window.DanmuEvents={on:function(v,p){c[v]||(c[v]=[]),c[v].push(p)},off:function(v,p){c[v]=(c[v]||[]).filter(function(_){return _!==p})},emit:function(v,p){(c[v]||[]).forEach(function(_){_(p)})}}})()});var bt=we(()=>{(function(){"use strict";let c="sec-events",v="/admin/audit?limit=200",_=window.AdminUtils&&window.AdminUtils.escapeHtml||function(k){return String(k).replace(/[&<>"']/g,function(g){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[g]})},N={events:[],filterSev:"all",filterCat:"all",timer:0};function x(k){let g=(k.source||k.kind||"").toLowerCase(),u=(k.action||"").toLowerCase();return g.includes("plugin")||u.includes("plugin")?"plugin":g.includes("webhook")||u.includes("webhook")?"webhook":g.includes("rate")||u.includes("rate")||u.includes("limit")?"rate":g.includes("filter")||u.includes("filter")?"filter":g.includes("overlay")||u.includes("overlay")||g==="broadcast"?"overlay":g.includes("backup")||u.includes("backup")?"backup":g.includes("msg")||g==="messaging"?"msg":g.includes("ws")||g==="websocket"?"ws":"system"}let F=/(fail|error|revoke|ban|kill|denied|reject|oom)/i,T=/(warn|timeout|degraded|retry|slow|throttle|standby)/i;function M(k){let g=(k.action||k.kind||"").toLowerCase();return k.severity?k.severity:F.test(g)?"error":T.test(g)?"warn":"info"}function B(k){let g=k.source||"system",u=k.action||k.kind||"";return u?`${g.toUpperCase()}_${u.toUpperCase()}`:g.toUpperCase()}function $(k){if(!k)return"\u2014";let g=new Date(k*1e3),u=y=>String(y).padStart(2,"0");return`${u(g.getHours())}:${u(g.getMinutes())}:${u(g.getSeconds())}`}function w(k){if(k.message)return k.message;let g=k.meta||{},u=[];if(g.from&&g.to)u.push(`${g.from} \u2192 ${g.to}`);else if(g.text_preview)u.push(`"${g.text_preview.slice(0,60)}"`);else if(Object.keys(g).length){let y=Object.keys(g).slice(0,3);for(let d of y)u.push(`${d}=${JSON.stringify(g[d]).slice(0,30)}`)}return u.length?u.join(" \xB7 "):`${k.source||"system"}.${k.action||k.kind||"?"}`}function b(){return`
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
      </div>`}function P(){let k=document.querySelector("[data-ev-rows]");if(!k)return;let g=N.events,u=g.filter(l=>!(N.filterSev!=="all"&&M(l)!==N.filterSev||N.filterCat!=="all"&&x(l)!==N.filterCat));u.length===0?(k.innerHTML="",window.AdminEmpty?k.appendChild(window.AdminEmpty.render("events")):k.innerHTML='<div class="admin-ev-v4__empty">'+ServerI18n.t("evNoEvents")+"</div>"):k.innerHTML=u.map(l=>{let t=M(l);return`
          <div class="admin-ev-v4__row" data-sev="${t}">
            <span class="admin-ev-v4__cell admin-ev-v4__time">${_($(l.ts))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__sev">
              <span class="admin-ev-v4__sev-dot" data-sev="${t}"></span>
            </span>
            <span class="admin-ev-v4__cell admin-ev-v4__type" data-sev="${t}">${_(B(l))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__actor">${_(l.actor||"system")}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__msg">${_(w(l))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__link"></span>
          </div>`}).join("");let y={all:g.length,info:0,warn:0,error:0};for(let l of g)y[M(l)]+=1;Object.keys(y).forEach(l=>{let t=document.querySelector(`[data-ev-cnt="${l}"]`);t&&(t.textContent=String(y[l]))});let d=document.querySelector("[data-ev-total]");d&&(d.textContent=`${u.length} / ${g.length}`)}async function E(){try{let k=await fetch(v,{credentials:"same-origin"});if(!k.ok)return;let g=await k.json();N.events=Array.isArray(g.events)?g.events:[],P()}catch{}}function A(){let k=document.getElementById(c);k&&k.addEventListener("click",g=>{let u=g.target.closest("[data-ev-sev]");if(u){k.querySelectorAll("[data-ev-sev]").forEach(l=>l.classList.toggle("is-active",l===u)),N.filterSev=u.dataset.evSev,P();return}let y=g.target.closest("[data-ev-cat]");if(y){k.querySelectorAll("[data-ev-cat]").forEach(l=>l.classList.toggle("is-active",l===y)),N.filterCat=y.dataset.evCat,P();return}let d=g.target.closest("[data-ev-action]");if(d){if(d.dataset.evAction==="refresh")E();else if(d.dataset.evAction==="export"){let l=new Blob([JSON.stringify(N.events,null,2)],{type:"application/json"}),t=URL.createObjectURL(l),s=document.createElement("a");s.href=t,s.download=`events-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"")}.json`,document.body.appendChild(s),s.click(),s.remove(),URL.revokeObjectURL(t),window.showToast?.(ServerI18n.t("evToastDownloaded"),!0)}}})}function L(){let k=document.querySelector(".admin-dash-grid"),g=document.getElementById(c);if(!g)return;let y=(k?.dataset.activeLeaf||(location.hash||"").replace("#/","")||"")==="events";g.style.display=y?"":"none",y?(E(),N.timer||(N.timer=setInterval(E,15e3))):N.timer&&(clearInterval(N.timer),N.timer=0)}function O(){let k=document.getElementById("settings-grid");!k||document.getElementById(c)||(k.insertAdjacentHTML("beforeend",b()),A(),L())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&O(),L()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",L),document.addEventListener("admin-panel-rendered",()=>{O(),L()}),O()})})()});var wt=we(()=>{(function(){"use strict";let c="sec-modqueue",v="/admin/modqueue/list",N=window.AdminUtils&&window.AdminUtils.escapeHtml||function(t){return String(t).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},x=new Set,F={pending:[],approved:[],rejected:[],stats:{throughput:0,avg_review_sec:0,auto_reject_pct:0},timer:0,countdownTimer:0,lastUpdated:null,readFailed:!1,autoRejectSec:30},T={high:"var(--color-danger, #ff4d4f)",medium:"var(--color-warning, #fbbf24)",low:"var(--color-text-muted, #94a3b8)"},M={high:"modqueueSevHigh",medium:"modqueueSevMedium",low:"modqueueSevLow"};function B(t){let s=0,i=String(t||"");for(let r=0;r<i.length;r++)s=s*31+i.charCodeAt(r)&65535;return s%360}function $(t){let s=t.created_at_ms??t.created_at*1e3;if(!Number.isFinite(s))return null;let i=(Date.now()-s)/1e3,r=Math.max(0,F.autoRejectSec-i);return Math.ceil(r)}function w(t,s){let i=(t.severity||"low").toLowerCase(),r=T[i]||T.low,m=B(t.fp),o=String(t.fp||"\u2014").slice(0,8),e=t.nick||t.nickname||ServerI18n.t("audienceAnonymous"),n=(e||"?").slice(0,2).toUpperCase(),a=s==="pending"?$(t):null,f=s==="pending"?`
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${N(t.id||"")}">${N(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${N(t.id||"")}">${N(ServerI18n.t("modqueueRejectBtn"))}</button>

      </div>`:"",I=s==="approved"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${N(ServerI18n.t("modqueueStampApproved"))} \xB7 ${N(t.resolved_by||"admin")} \xB7 ${N(t.resolved_ago||"")}
        </div>`:s==="rejected"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${t.auto_rejected?`${N(ServerI18n.t("modqueueStampAutoRejected"))} \xB7 ${N(ServerI18n.t("modqueueAutoRejectTimeout",{n:F.autoRejectSec}))}`:`${N(ServerI18n.t("modqueueStampRejected"))} \xB7 ${N(t.resolved_by||"admin")} \xB7 ${N(t.resolved_ago||"")}`}
        </div>`:"",C=s==="pending"&&a!=null?`
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span><span data-mq-seconds>${a}s</span>
      </span>`:"";return`
      <div class="admin-mq-card" data-mq-id="${N(t.id||"")}" data-mq-sev="${N(i)}" style="--mq-sev:${r}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${m})">${N(n)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${N(e)}</div>
            ${t.fp?`<div class="admin-mq-card__fp">fp:${N(o)}</div>`:""}
          </div>
          <div class="admin-mq-card__time">${N(t.time||"")}</div>
        </div>
        <div class="admin-mq-card__body">${N(t.content||t.text||"")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${r}">${N(ServerI18n.t(M[i]||M.low))}</span>
          <span class="admin-mq-card__rule">${N(ServerI18n.t("modqueueRuleLabel"))}: ${N(t.rule||t.matched_rule||"?")}</span>
          ${C}
        </div>
        ${f}
        ${I}
      </div>`}function b(t,s,i){if(!t)return;let r=JSON.stringify([document.documentElement.lang,F.autoRejectSec,s]);t._snapshot!==r&&(t._snapshot=r,t.innerHTML=s.map(m=>w(m,i)).join(""))}function P(){let t=document.querySelector("[data-mq-col-pending]");t&&F.pending.forEach((s,i)=>{let r=t.children[i]?.querySelector("[data-mq-seconds]");if(r){let m=$(s)+"s";r.textContent!==m&&(r.textContent=m)}})}function E(){let t=document.getElementById(c);if(!t)return;t.querySelectorAll("[data-mq-bulk]").forEach(i=>{i.disabled=!0}),t.querySelector(".admin-mq__body").hidden=!0;let s=t.querySelector("[data-mq-empty]");s&&window.AdminEmpty&&(s.hidden||!s.childElementCount)&&(s.hidden=!1,s.innerHTML="",s.appendChild(window.AdminEmpty.renderCustom({icon:"\u2713",title:ServerI18n.t("modqueueEmptyTitle"),desc:ServerI18n.t("modqueueEmptyDesc"),accent:"var(--color-ink-success)",actionLabel:ServerI18n.t("modqueueEmptyAction"),action:function(){location.hash="#/live"},extra:'<a href="#/history/audit" style="color: var(--color-ink-accent); text-decoration:underline">'+ServerI18n.t("modqueueEmptyAuditLink")+"</a>"})))}function A(){let t=document.getElementById(c);if(!t)return;let s=F.pending.length+F.approved.length+F.rejected.length,i=t.querySelector("[data-mq-status]"),r=F.readFailed?F.lastUpdated?ServerI18n.t("mqReadStale",{time:F.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.())}):ServerI18n.t("mqReadFailed"):ServerI18n.t(F.lastUpdated?"mqQueueHealthy":"loading");if(i.textContent!==r&&(i.textContent=r),i.classList.toggle("is-stale",F.readFailed),s===0&&(F.readFailed||!F.lastUpdated)){F.lastUpdated||t.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(n=>{n.textContent!=="\u2014"&&(n.textContent="\u2014")}),t.querySelector("[data-mq-empty]").hidden=!0,t.querySelector(".admin-mq__body").hidden=!0,t.querySelectorAll("[data-mq-bulk]").forEach(n=>{n.disabled=!0});return}t.querySelector(".admin-mq__body").hidden=!1;let m=t.querySelector("[data-mq-empty]");m&&s&&(m.hidden=!0),b(t.querySelector("[data-mq-col-pending]"),F.pending,"pending"),b(t.querySelector("[data-mq-col-approved]"),F.approved,"approved"),b(t.querySelector("[data-mq-col-rejected]"),F.rejected,"rejected");let o=(n,a)=>{t.querySelectorAll(n).forEach(f=>{f.textContent=String(a)})};o("[data-mq-cnt-pending]",F.pending.length),o("[data-mq-cnt-approved]",F.approved.length),o("[data-mq-cnt-rejected]",F.rejected.length);let e=F.readFailed||F.pending.length===0;o("[data-mq-autoreject]",F.autoRejectSec+"s"),t.querySelectorAll("[data-mq-action]").forEach(n=>{n.disabled=F.readFailed||x.has(n.dataset.mqId)}),t.querySelectorAll("[data-mq-bulk]").forEach(n=>{n.disabled=e}),o("[data-mq-throughput]",F.stats.throughput.toFixed?F.stats.throughput.toFixed(1):F.stats.throughput),o("[data-mq-avg-review]",F.stats.avg_review_sec.toFixed?F.stats.avg_review_sec.toFixed(1):F.stats.avg_review_sec),o("[data-mq-auto-rate]",Math.round(F.stats.auto_reject_pct||0)+"%"),s===0&&E()}let L=0,O=0;async function k(){let t=++L;try{let s=await fetch(v,{credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status);let i=await s.json();if(![i.pending,i.approved,i.rejected].every(Array.isArray))throw new Error("Invalid queue");if(t<O)return;F.version=i.control_version,F.pending=i.pending,F.approved=i.approved,F.rejected=i.rejected,F.lastUpdated=new Date,F.readFailed=!1,Object.assign(F.stats,i.stats),typeof i.auto_reject_sec=="number"&&(F.autoRejectSec=i.auto_reject_sec)}catch{if(t<O)return;F.readFailed=!0}O=t,!F.readFailed&&F.timer&&window.AdminLiveFeed?.updatePending?.(F.pending.length),A()}async function g(t,s,i){if(window.csrfFetch)try{let r=await window.csrfFetch("/admin/modqueue/"+s,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:t,...i||{}})});if(r.ok){let m=(i?.action||s)==="approve",o=s==="bulk"?ServerI18n.t(m?"mqBulkApproved":"mqBulkRejected",{n:(await r.json()).applied}):ServerI18n.t(m?"modqueueToastApproved":"modqueueToastRejected");return window.showToast?.(o,!0),k()}else{if(r.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),k();let m=await r.json().catch(()=>({}));window.showToast&&window.showToast(ServerI18n.t("modqueueToastActionFailed",{msg:m.error||""}),!1)}}catch{window.showToast&&window.showToast(ServerI18n.t("modqueueToastNetworkError"),!1)}}function u(){return`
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
          <span>${ServerI18n.t("mqStatThroughput")} \xB7 <span data-mq-throughput>0</span> decisions/min</span>
          <span>${ServerI18n.t("mqStatAvgReview")} \xB7 <span data-mq-avg-review>0</span>s</span>
          <span>${ServerI18n.t("mqStatAutoRejectRate")} \xB7 <span data-mq-auto-rate>0%</span></span>
          <span class="admin-mq__spacer"></span>
          <span class="admin-mq__health" role="status" data-mq-status></span>
        </div>
      </div>`}function y(){let t=document.getElementById(c);t&&t.addEventListener("click",async s=>{let i=s.target.closest("[data-mq-action]");if(i){let m=i.dataset.mqId,o=i.dataset.mqAction;if(F.readFailed||x.has(m))return;x.add(m),i.parentNode.querySelectorAll("button").forEach(e=>{e.disabled=!0});try{await g(m,o)}finally{x.delete(m),t.querySelectorAll("[data-mq-action]").forEach(e=>{e.dataset.mqId===m&&(e.disabled=F.readFailed)})}return}let r=s.target.closest("[data-mq-bulk]");if(r){let m=F.version??null,o=r.dataset.mqBulk,e=o==="approve-low";if(!await window.HudConfirm?.open({icon:e?"\u2713":"\u2298",title:e?ServerI18n.t("modqueueBulkApproveTitle"):ServerI18n.t("modqueueBulkRejectTitle"),subtitle:ServerI18n.t("cfmSubBulkModeration"),severity:e?"warn":"danger",body:e?ServerI18n.t("modqueueBulkApproveBody"):ServerI18n.t("modqueueBulkRejectBody"),confirmLabel:e?ServerI18n.t("modqueueBulkApproveConfirm"):ServerI18n.t("modqueueBulkRejectConfirm")})||F.readFailed)return;let a=o.startsWith("approve")?"approve":"reject",f=o.endsWith("low")?"low":"high";g(null,"bulk",{action:a,severity:f,expected_version:m})}})}function d(){let t=document.querySelector(".admin-dash-grid"),s=document.getElementById(c);if(!s)return;let i=(location.hash||"").replace("#/","").split("/"),r=t?.dataset.activeRoute||i[0]||"",m=t?.dataset.activeLeaf||i[1]||"",o=r==="modqueue"||r==="moderation"&&(m==="queue"||m===""||m==="moderation");s.style.display=o?"":"none",o&&!document.hidden?(F.timer||(k(),F.timer=setInterval(k,4e3)),F.countdownTimer||(F.countdownTimer=setInterval(P,1e3))):(F.timer&&(clearInterval(F.timer),F.timer=0),F.countdownTimer&&(clearInterval(F.countdownTimer),F.countdownTimer=0))}function l(){let t=document.getElementById("moderation-grid")||document.getElementById("settings-grid");!t||document.getElementById(c)||(t.insertAdjacentHTML("beforeend",u()),y(),A(),d())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){(document.getElementById("moderation-grid")||document.getElementById("settings-grid"))&&!document.getElementById(c)&&l(),d()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",d),document.addEventListener("visibilitychange",d),document.addEventListener("admin-panel-rendered",()=>{l(),d()}),l()})})()});var yt=we(()=>{(function(){"use strict";let c="sec-modbans-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(A){return String(A).replace(/[&<>"']/g,function(L){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[L]})},p=[{label:"1h",val:3600},{label:"6h",val:21600},{label:"24h",val:86400,defaultPick:!0},{label:"7d",val:604800},{labelKey:"modbansPermanent",val:0,permanent:!0}],_={fingerprint:"\u25C9",ip:"\u2299",nick:"@"},N={fingerprint:"FP",ip:"IP",nick:"NICK"};async function x(){try{let A=await fetch("/admin/mod/bans/list",{credentials:"same-origin"});if(!A.ok)return;let L=await A.json();M(Array.isArray(L.bans)?L.bans:[])}catch{}}function F(A){if(!A||A<=0)return"\u2014";let L=Math.floor(A/86400),O=Math.floor(A%86400/3600),k=Math.floor(A%3600/60);return L>0?`${L}d ${O}h`:O>0?`${O}h ${k}m`:`${k}m`}function T(A){let L=A.target_kind;return L==="fingerprint"?`fp:${(A.target||"").slice(0,8)}`:L==="nick"?`@${A.target}`:A.target||"\u2014"}function M(A){let L=document.querySelector("[data-modbans-list]");if(!L)return;let O=document.querySelector("[data-modbans-count]");if(O&&(O.textContent=String(A.length)),A.length===0){L.innerHTML="";let k=window.AdminEmpty.render("blacklist");k.dataset.emptyKind="modbans",L.appendChild(k);return}L.innerHTML=A.map(function(k){let g=k.status==="expired",u=k.status==="permanent",y="admin-modbans-chip is-"+k.status,d=u?ServerI18n.t("modbansPermanent"):g?ServerI18n.t("modbansExpiredAuto"):ServerI18n.t("modbansRemaining",{time:F(k.remaining_s)}),l=encodeURIComponent(k.target_kind)+"|"+encodeURIComponent(k.target);return`
        <div class="admin-modbans-row ${g?"is-expired":""}">
          <span class="admin-modbans-target">${v(T(k))}</span>
          <span class="admin-modbans-kind">${v(N[k.target_kind]||k.target_kind)}</span>
          <span class="admin-modbans-reason">${v(k.reason||"\u2014")}</span>
          <span class="${y}">
            ${k.status==="active"?'<span class="admin-modbans-chip-pulse"></span>':""}
            ${v(d)}
          </span>
          <button type="button" class="admin-modbans-unban" data-modbans-unban="${l}"
            ${g?"disabled":""}
            title="${g?ServerI18n.t("modbansAutoUnbanned"):ServerI18n.t("modbansUnbanTitle")}">
            ${g?"\u2014":ServerI18n.t("modbansUnban")}
          </button>
        </div>`}).join("")}function B(A){let L=A||{},O=L.kind||"ban",k=window.HudConfirm,g=!L.target,u=L.target_kind||"fingerprint",y=L.target||"";return new Promise(function(d){if(!k){d(!1);return}let l=86400,t=!1,s=12,i="hour",r=document.createElement("div");r.className="admin-modbans-modal-body",r.innerHTML=`
        <div class="admin-modbans-modal-target">
          <span class="admin-modbans-modal-target-icon" data-modbans-target-icon>${v(_[u]||"?")}</span>
          <div>
            <div class="admin-ui-monolabel" data-modbans-target-label>${v(N[u]||"?")} ${v((O||"ban").toUpperCase())}</div>
            <div class="admin-modbans-modal-target-val" data-modbans-target-val>${v(y?T({target_kind:u,target:y}):"\u2014")}</div>
          </div>
        </div>
        ${g?`
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansTargetLabel")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-kinds>
            ${["fingerprint","ip","nick"].map(function(q){return`<button type="button" class="admin-modbans-modal-preset${q===u?" is-active":""}"
                data-modbans-target-kind="${q}">${v(_[q])} ${v(N[q])}</button>`}).join("")}
          </div>
          <input type="text" class="admin-modbans-modal-target-input" data-modbans-target
            placeholder="${ServerI18n.t("modbansTargetPlaceholder")}" maxlength="120" autocomplete="off" />
        </div>`:""}
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("mlBanDuration")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-presets>
            ${p.map(function(q){return`<button type="button" class="${"admin-modbans-modal-preset"+(q.defaultPick?" is-active":"")+(q.permanent?" is-permanent":"")}" data-modbans-duration="${q.val}">${q.labelKey?ServerI18n.t(q.labelKey):q.label}</button>`}).join("")}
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
        <div class="admin-modbans-modal-hint">${ServerI18n.t("modbansHint")}</div>`;let m=r.querySelector("[data-modbans-custom-row]"),o=r.querySelector("[data-modbans-custom-input]"),e=r.querySelector("[data-modbans-custom-seconds]"),n=r.querySelector("[data-modbans-when]"),a=r.querySelector("[data-modbans-custom]"),f=r.querySelector("[data-modbans-target]"),I=r.querySelector("[data-modbans-target-icon]"),C=r.querySelector("[data-modbans-target-label]"),D=r.querySelector("[data-modbans-target-val]"),U=function(){I.textContent=_[u]||"?",C.textContent=`${N[u]||"?"} ${(O||"ban").toUpperCase()}`,D.textContent=y?T({target_kind:u,target:y}):"\u2014"},V=function(){return Math.max(1,parseInt(o.value,10)||1)*(i==="day"?86400:3600)},oe=function(){if(l===0){n.textContent=ServerI18n.t("modbansWhenPermanent"),n.classList.remove("is-custom");return}let q=new Date(Date.now()+l*1e3),K=ee=>String(ee).padStart(2,"0"),X=`${q.getFullYear()}-${K(q.getMonth()+1)}-${K(q.getDate())} ${K(q.getHours())}:${K(q.getMinutes())}`;t?(n.textContent=ServerI18n.t("modbansWhenCustom",{n:s,unit:ServerI18n.t(i==="day"?"modbansDay":"modbansHour"),stamp:X}),n.classList.add("is-custom")):(n.textContent=ServerI18n.t("modbansWhenPreset",{dur:F(l),stamp:X}),n.classList.remove("is-custom"))},W=function(){let q=V();e.textContent=`= ${q.toLocaleString()}s`,t&&(s=Math.max(1,parseInt(o.value,10)||1),l=q,oe())},R=r.querySelector("[data-modbans-presets]"),h=function(){t=!0,m.hidden=!1,R.querySelectorAll(".admin-modbans-modal-preset").forEach(function(q){q.classList.toggle("is-active",q===a)}),W()},S=function(q){t=!1,m.hidden=!0,R.querySelectorAll(".admin-modbans-modal-preset").forEach(function(K){K.classList.toggle("is-active",K===q)})};U(),oe(),W(),r.addEventListener("click",function(q){let K=q.target.closest("[data-modbans-target-kind]");if(K){u=K.dataset.modbansTargetKind,K.parentElement.querySelectorAll("[data-modbans-target-kind]").forEach(function(ie){ie.classList.toggle("is-active",ie===K)}),U();return}if(q.target.closest("[data-modbans-custom]")){h();return}let X=q.target.closest("[data-modbans-custom-unit]");if(X){i=X.dataset.modbansCustomUnit||"hour",r.querySelectorAll("[data-modbans-custom-unit]").forEach(function(ie){ie.classList.toggle("is-active",ie===X)}),W();return}let ee=q.target.closest("[data-modbans-duration]");ee&&(l=parseInt(ee.dataset.modbansDuration,10)||0,S(ee),oe())}),o.addEventListener("input",W),f&&f.addEventListener("input",function(){y=f.value.trim(),U()});let j=r.querySelector("[data-modbans-reason]");k.open({icon:"\u2298",title:ServerI18n.t("modbansModalTitle"),subtitle:ServerI18n.t("cfmSubBanTimed"),severity:"danger",confirmLabel:ServerI18n.t("modbansConfirmBan"),cancelLabel:ServerI18n.t("cancel"),body:r,width:480}).then(function(q){if(!q){d(!1);return}if(!y){window.showToast&&window.showToast(ServerI18n.t("modbansToastNeedTarget"),!1),d(!1);return}l===0?k.open({icon:"\u26A0",title:ServerI18n.t("modbansConfirmPermTitle"),subtitle:ServerI18n.t("cfmSubBanPermanent"),severity:"warn",confirmLabel:ServerI18n.t("modbansConfirmPermLabel"),cancelLabel:ServerI18n.t("modbansBack"),body:ServerI18n.t("modbansConfirmPermBody",{target:`<b>${v(T({target_kind:u,target:y}))}</b>`})}).then(function(K){if(!K){d(!1);return}$(u,y,l,j.value.trim(),O).then(d)}):$(u,y,l,j.value.trim(),O).then(d)})})}async function $(A,L,O,k,g){try{let u=await(window.csrfFetch||fetch)("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:A,target:L,duration_s:O,reason:k||"",kind:g||"ban"})});if(!u.ok)throw new Error(`HTTP ${u.status}`);return window.showToast&&window.showToast(O===0?ServerI18n.t("modbansToastPermBanned"):ServerI18n.t("modbansToastBanned",{dur:F(O)}),!0),x(),!0}catch(u){return window.showToast&&window.showToast(ServerI18n.t("modbansToastBanFailed",{msg:u.message||ServerI18n.t("modbansUnknownError")}),!1),!1}}async function w(A){let L=(A||"").split("|");if(L.length!==2)return;let O=decodeURIComponent(L[0]),k=decodeURIComponent(L[1]);try{let g=await(window.csrfFetch||fetch)("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:O,target:k})});if(!g.ok)throw new Error(`HTTP ${g.status}`);window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanned"),!0),x()}catch(g){window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanFailed",{msg:g.message||ServerI18n.t("modbansUnknownError")}),!1)}}function b(){return`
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
      </div>`}function P(){let A=document.getElementById(c);if(!A||A.dataset.modbansBound==="1")return;A.dataset.modbansBound="1",A.addEventListener("click",function(O){if(O.target.closest("[data-modbans-add]")){B({kind:"ban"});return}let k=O.target.closest("[data-modbans-unban]");k&&!k.disabled&&w(k.dataset.modbansUnban)});let L=A.querySelector("[data-modbans-list]");L&&window.AdminSkeletons&&!L.children.length&&L.appendChild(window.AdminSkeletons.listRows({rows:4}))}function E(){let A=document.getElementById("settings-grid");!A||document.getElementById(c)||(A.insertAdjacentHTML("beforeend",b()),P())}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",E),E(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:x}))}),window.ModBans={openPicker:B,refreshList:x,formatTarget:T,formatRemaining:F}})()});var St=we(()=>{(function(){"use strict";let c="admin-mobile-nav-root",v=[{id:"live",route:"live",icon:"\u25B6",label:"Live"},{id:"moderation",route:"moderation",icon:"\u2298",labelKey:"adminRouteTitle_moderation",badgeKey:"pending"},{id:"polls",route:"polls",icon:"\u22B7",labelKey:"adminRouteTitle_polls"},{id:"assets",route:"assets",icon:"\u229E",labelKey:"mnavTabAssets"},{id:"more",route:null,icon:"\u22EF",labelKey:"mnavMore"}],p=[{route:"overlay",icon:"\u25A3",labelKey:"adminRouteTitle_overlay",descKey:"mnavDescOverlay"},{route:"viewer",icon:"\u25D0",labelKey:"adminRouteTitle_viewer",descKey:"mnavDescViewer"},{route:"effects",icon:"\u2726",labelKey:"mnavEffects",descKey:"mnavDescEffects"},{route:"widgets",icon:"\u25A5",labelKey:"adminNavWidgets"},{route:"history",icon:"\u25F7",labelKey:"adminRouteTitle_history",descKey:"mnavDescHistory"},{route:"system",icon:"\u25EB",labelKey:"adminNavSystem",descKey:"mnavDescSystem"}],_=!1;function N(){return`
      <nav id="${c}" class="admin-mobile-nav" data-overflow="closed" aria-label="Mobile navigation">
        <div class="admin-mobile-nav__backdrop" data-mn-backdrop hidden></div>
        <div class="admin-mobile-nav__overflow" data-mn-overflow id="admin-mobile-more-menu" hidden>
          ${p.map(w=>`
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
          ${v.map(w=>`
            <button type="button" class="admin-mobile-nav__tab" data-mn-tab="${w.id}" data-mn-route="${w.route||""}" ${w.id==="more"?'aria-expanded="false" aria-controls="admin-mobile-more-menu"':'aria-current="false"'}>
              <span class="admin-mobile-nav__icon">${w.icon}</span>
              <span class="admin-mobile-nav__label" ${w.labelKey?`data-i18n="${w.labelKey}"`:""}>${w.labelKey?ServerI18n.t(w.labelKey):w.label}</span>
              ${w.badgeKey?`<span class="admin-mobile-nav__badge" data-mn-badge="${w.badgeKey}" hidden>0</span>`:""}
              <span class="admin-mobile-nav__active-line"></span>
            </button>`).join("")}
        </div>
      </nav>`}function x(){let w=(location.hash||"").replace(/^#\//,"").split(/[/?]/)[0]||"";return v.some(b=>b.id===w)?w:p.some(b=>b.route===w)?"more":""}function F(){let w=document.getElementById(c);if(!w)return;let b=x();w.querySelectorAll("[data-mn-tab]").forEach(P=>{P.classList.toggle("is-active",P.dataset.mnTab===b),P.dataset.mnTab!=="more"&&P.setAttribute("aria-current",P.dataset.mnTab===b?"page":"false")})}function T(w){let b=document.getElementById(c);if(!b)return;_=w,b.dataset.overflow=w?"open":"closed",b.querySelector("[data-mn-overflow]").hidden=!w,b.querySelector("[data-mn-backdrop]").hidden=!w;let P=b.querySelector("[data-mn-tab='more']");P?.classList.toggle("is-active",w),P?.setAttribute("aria-expanded",w?"true":"false")}function M(w){if(w.target.closest("[data-mn-backdrop]")){T(!1);return}if(w.target.closest("[data-mn-logout]")){T(!1);let E=document.getElementById("logoutButton");E&&E.click();return}let b=w.target.closest("[data-mn-tab]");if(b){if(b.dataset.mnTab==="more"){T(!_);return}if(T(!1),b.dataset.mnRoute){let A=b.querySelector('[data-mn-badge="pending"]:not([hidden])');location.hash="#/"+(A?"moderation/queue":b.dataset.mnRoute)}return}let P=w.target.closest("[data-mn-route]");P&&P.classList.contains("admin-mobile-nav__o-row")&&(T(!1),location.hash="#/"+P.dataset.mnRoute)}function B(){let w=0;function b(){let P=document.activeElement,E=P&&!P.readOnly&&(P.isContentEditable||P.tagName==="TEXTAREA"||P.tagName==="INPUT"&&/^(text|search|tel|email|url|password|number)$/.test(P.type));document.body.classList.toggle("admin-mobile-nav--hidden",!!E)}document.addEventListener("focusin",()=>{cancelAnimationFrame(w),w=requestAnimationFrame(b)}),document.addEventListener("focusout",()=>{cancelAnimationFrame(w),w=requestAnimationFrame(()=>setTimeout(b,50))})}function $(){document.getElementById(c)||window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&(document.body.insertAdjacentHTML("beforeend",N()),document.addEventListener("click",M),window.addEventListener("hashchange",()=>{T(!1),F()}),F(),B())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",$):$()})()});var kt=we(()=>{(function(){"use strict";var c="admin-session-expired-root",v=!1,p=null;function _(M,B){try{var $=window.ServerI18n&&ServerI18n.t(M);return $&&$!==M?$:B}catch{return B}}function N(){var M=document.getElementById(c);if(M&&M.remove(),document.body.classList.remove("is-session-expired"),v=!1,p&&p.focus)try{p.focus()}catch{}p=null}function x(M){if(M.key==="Tab"){var B=document.getElementById(c);if(B){var $=B.querySelectorAll("input, button");if($.length){var w=$[0],b=$[$.length-1];M.shiftKey&&document.activeElement===w?(M.preventDefault(),b.focus()):!M.shiftKey&&document.activeElement===b&&(M.preventDefault(),w.focus())}}}}function F(){if(!(v||document.getElementById(c))){v=!0,p=document.activeElement,document.body.classList.add("is-session-expired");var M=document.createElement("div");M.id=c,M.className="admin-sx",M.setAttribute("role","alertdialog"),M.setAttribute("aria-modal","true"),M.setAttribute("aria-labelledby","admin-sx-title"),M.setAttribute("aria-describedby","admin-sx-body"),M.innerHTML='<div class="admin-sx__backdrop"></div><div class="admin-sx__panel"><h2 class="admin-sx__title" id="admin-sx-title" data-i18n="sxTitle">'+_("sxTitle","\u767B\u5165\u5DF2\u904E\u671F")+'</h2><p class="admin-sx__body" id="admin-sx-body" data-i18n="sxBody">'+_("sxBody","\u8ACB\u91CD\u65B0\u767B\u5165\u3002\u5927\u87A2\u5E55\u8207\u89C0\u773E\u4E0D\u53D7\u5F71\u97FF\uFF0C\u91CD\u65B0\u8F38\u5165\u5BC6\u78BC\u5373\u53EF\u56DE\u5230\u525B\u624D\u7684\u9801\u9762\u3002")+'</p><form class="admin-sx__form" data-sx-form><label class="admin-sx__label" for="admin-sx-password" data-i18n="sxPasswordLabel">'+_("sxPasswordLabel","\u7BA1\u7406\u5BC6\u78BC")+'</label><input class="admin-sx__input" type="password" id="admin-sx-password" name="password" autocomplete="current-password" required /><label class="admin-login-remember" for="admin-sx-remember"><input type="checkbox" id="admin-sx-remember" name="remember" value="1" /><span data-i18n="adminLoginRemember">'+_("adminLoginRemember","\u5728\u9019\u53F0\u88DD\u7F6E\u4FDD\u6301\u767B\u5165 30 \u5929")+'</span></label><p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">'+_("adminLoginRememberNote","\u53EA\u5728\u81EA\u5DF1\u7684\u88DD\u7F6E\u52FE\u9078\uFF1B\u5171\u7528\u88DD\u7F6E\u8ACB\u4FDD\u6301\u672A\u52FE\u9078\u3002")+'</p><p class="admin-sx__error" data-sx-error role="alert" hidden></p><button type="submit" class="admin-sx__submit" data-i18n="sxSubmit">'+_("sxSubmit","\u91CD\u65B0\u767B\u5165")+"</button></form></div>",document.body.appendChild(M),document.addEventListener("keydown",x,!0);var B=M.querySelector("#admin-sx-password");setTimeout(function(){try{B.focus()}catch{}},30),M.querySelector("[data-sx-form]").addEventListener("submit",function($){$.preventDefault(),T(M,B)})}}function T(M,B){var $=M.querySelector("[data-sx-error]"),w=M.querySelector(".admin-sx__submit");$.hidden=!0,w.disabled=!0;var b=new URLSearchParams;b.set("password",B.value),M.querySelector("#admin-sx-remember").checked&&b.set("remember","1");var P=window.__adminRawFetch||window.fetch;P.call(window,"/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"fetch",Accept:"application/json"},body:b.toString()}).then(function(E){return E.json().then(function(A){return{status:E.status,data:A}},function(){return{status:E.status,data:{}}})}).then(function(E){if(w.disabled=!1,E.status===200&&E.data&&E.data.ok){var A=document.querySelector('meta[name="csrf-token"]');A&&E.data.csrf_token&&(A.content=E.data.csrf_token),document.removeEventListener("keydown",x,!0),N(),document.dispatchEvent(new CustomEvent("admin:session-restored")),window.showToast&&window.showToast(_("sxToastBack","\u5DF2\u91CD\u65B0\u767B\u5165"),!0);return}E.status===429?$.textContent=_("sxLockedOut","\u5617\u8A66\u592A\u591A\u6B21\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u518D\u8A66\u3002"):$.textContent=_("sxWrongPassword","\u5BC6\u78BC\u4E0D\u6B63\u78BA\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),$.hidden=!1,B.select()}).catch(function(){w.disabled=!1,$.textContent=_("sxNetworkError","\u9023\u4E0D\u4E0A\u4F3A\u670D\u5668\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002"),$.hidden=!1})}window.AdminSessionExpired={open:F,close:N,isOpen:function(){return v}}})()});var It=we(()=>{(function(){"use strict";let c="admin-reconnect-banner",N=0,x=0,F="ok",T=0,M=5e3,B=!1,$=0;function w(d){if(F!==d){if(F=d,d==="ok"||d==="dismissed"){P(),d==="ok"&&(N=0,x=0,M=5e3);return}b()}}function b(){let d=document.getElementById(c);d||(d=document.createElement("div"),d.id=c,d.className="admin-rcb",d.setAttribute("role","status"),d.setAttribute("aria-live","polite"),document.body.insertBefore(d,document.body.firstChild)),d.dataset.state=F;let l=F==="exhausted",t=l?"admin-rcb--crimson":"admin-rcb--amber";d.className=`admin-rcb ${t}`,d.innerHTML=l?A():E(),d.querySelector("[data-rcb-action='retry']")?.addEventListener("click",O),d.querySelector("[data-rcb-action='dismiss']")?.addEventListener("click",()=>w("dismissed")),document.body.classList.toggle("admin-rcb-active",!0),document.body.classList.toggle("admin-rcb-exhausted",l),$||($=setInterval(L,250))}function P(){let d=document.getElementById(c);d&&d.remove(),document.body.classList.remove("admin-rcb-active","admin-rcb-exhausted"),$&&(clearInterval($),$=0)}function E(){let d=Math.max(0,(T-Date.now())/1e3),l=M/1e3,t=Math.min(100,(l-d)/l*100);return`
      <span class="admin-rcb__dot"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbReconnectingTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbReconnectingBody",{n:x})}</span>
      <div class="admin-rcb__progress"><div class="admin-rcb__progress-fill" style="width:${t}%"></div></div>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function A(){return`
      <span class="admin-rcb__dot admin-rcb__dot--static"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbLostTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbLostBody")}</span>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function L(){if(F!=="reconnecting")return;let d=document.getElementById(c);if(!d)return;let l=Math.max(0,(T-Date.now())/1e3),t=M/1e3,s=Math.min(100,(t-l)/t*100),i=d.querySelector(".admin-rcb__progress-fill");i&&(i.style.width=s+"%")}function O(){x=0,N=0,M=5e3,w("reconnecting"),k()}async function k(){try{let d=await fetch("/admin/bootstrap",{credentials:"same-origin"});d.ok?g():d.status===401||d.status===403?w("ok"):u()}catch{u()}}function g(){w("ok")}function u(){if(N+=1,x+=1,x>=10){w("exhausted");return}N>=3&&(M=Math.min(3e4,5e3*Math.pow(1.5,Math.max(0,x-1))),T=Date.now()+M,w("reconnecting"),setTimeout(k,M))}function y(){if(!window.DANMU_CONFIG?.session?.logged_in||!document.body.classList.contains("admin-body"))return;let d=window.csrfFetch,l=window.fetch;window.__adminRawFetch=l,document.addEventListener("admin:session-restored",()=>{B=!1,g()});async function t(s){try{let i=await s;return i&&i.ok?F!=="ok"&&F!=="dismissed"&&g():i&&i.status===401&&!B?(B=!0,window.AdminSessionExpired?window.AdminSessionExpired.open():location.reload()):i&&i.status>=500&&u(),i}catch(i){throw u(),i}}typeof d=="function"&&(window.csrfFetch=function(){return t(d.apply(this,arguments))}),window.fetch=function(s,i){let r=typeof s=="string"?s:s&&s.url||"",m=l.call(this,s,i);return r.startsWith("/admin/")||r.indexOf("//")===-1&&r.startsWith("admin/")?t(m):m}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",y):y()})()});var _t=we(()=>{(function(){"use strict";let c="admin-help-drawer-root",v={_default:{title:"Danmu Fire",tipKeys:["helpDrawerDefaultTip1","helpDrawerDefaultTip2","helpDrawerDefaultTip3"]},live:{titleKey:"helpDrawerLiveTitle",tipKeys:["helpDrawerLiveTip1","helpDrawerLiveTip2","helpDrawerLiveTip3"]},polls:{titleKey:"helpDrawerPollsTitle",tipKeys:["helpDrawerPollsTip1","helpDrawerPollsTip2","helpDrawerPollsTip3","helpDrawerPollsTip4"]},widgets:{titleKey:"adminNavWidgets",tipKeys:["helpDrawerWidgetsTip1","helpDrawerWidgetsTip2","helpDrawerWidgetsTip3"]},moderation:{titleKey:"helpDrawerModerationTitle",fieldTipKey:"helpDrawerModerationFieldTip",tipKeys:["helpDrawerModerationTip1","helpDrawerModerationTip2","helpDrawerModerationTip3"]},webhooks:{title:"Webhooks",tipKeys:["helpDrawerWebhooksTip1","helpDrawerWebhooksTip2","helpDrawerWebhooksTip3"]},"api-tokens":{title:"API Tokens",tipKeys:["helpDrawerApiTokensTip1","helpDrawerApiTokensTip2","helpDrawerApiTokensTip3"]},plugins:{titleKey:"helpDrawerPluginsTitle",tipKeys:["helpDrawerPluginsTip1","helpDrawerPluginsTip2","helpDrawerPluginsTip3"]},overlay:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},broadcast:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},viewer:{titleKey:"helpDrawerViewerTitle",tipKeys:["helpDrawerViewerTip1","helpDrawerViewerTip2","helpDrawerViewerTip3"]},modqueue:{titleKey:"helpDrawerModqueueTitle",tipKeys:["helpDrawerModqueueTip1","helpDrawerModqueueTip2","helpDrawerModqueueTip3","helpDrawerModqueueTip4"]},sessions:{titleKey:"helpDrawerSessionsTitle",tipKeys:["helpDrawerSessionsTip1","helpDrawerSessionsTip2","helpDrawerSessionsTip3"]},system:{titleKey:"helpDrawerSystemTitle",tipKeys:["helpDrawerSystemTip1","helpDrawerSystemTip2","helpDrawerSystemTip3","helpDrawerSystemTip4"]}},p=[{term:"Desktop",defKey:"helpDrawerGlossaryDesktopDef"},{term:"Session",defKey:"helpDrawerGlossarySessionDef"},{term:"Fire Token",defKey:"helpDrawerGlossaryFireTokenDef"},{term:"Fingerprint (fp)",defKey:"helpDrawerGlossaryFingerprintDef"},{term:".dme",defKey:"helpDrawerGlossaryDmeDef"}],_=[{label:"GitHub Repo",url:"https://github.com/guan4tou2/danmu-desktop"},{label:"Issues",url:"https://github.com/guan4tou2/danmu-desktop/issues"},{label:"CHANGELOG",url:"https://github.com/guan4tou2/danmu-desktop/blob/main/CHANGELOG.md"},{label:"Plugin SDK",url:"https://github.com/guan4tou2/danmu-desktop/tree/main/server/plugins"}];function N(E){return E==null?"":String(E).replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})}function x(){let E=(location.hash||"").replace("#/","").split("/")[0]||"";return v[E]?E:"_default"}function F(){return`
      <div id="${c}" class="admin-help" role="complementary" aria-labelledby="admin-help-title">
        <aside class="admin-help__drawer" data-help-body></aside>
      </div>`}function T(){let E=v[x()],A=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",L=E.titleKey?ServerI18n.t(E.titleKey):E.title,O=E.tipKeys.map(y=>`
      <div class="admin-help__tip">
        <span class="admin-help__tip-arrow">\u2192</span>
        <span>${N(typeof y=="string"?ServerI18n.t(y):y.literal)}</span>
      </div>`).join(""),k=E.fieldTipKey?`
      <div class="admin-help__fieldtip">
        <span class="admin-help__fieldtip-label">${ServerI18n.t("helpDrawerFieldTipLabel")}</span>
        <span>${N(ServerI18n.t(E.fieldTipKey))}</span>
      </div>`:"",g=p.map(y=>`
      <div class="admin-help__glossary-row">
        <div class="admin-help__glossary-term">${N(y.term)}</div>
        <div class="admin-help__glossary-def">${N(ServerI18n.t(y.defKey))}</div>
      </div>`).join(""),u=_.map(y=>`
      <a class="admin-help__resource" href="${N(y.url)}" target="_blank" rel="noopener noreferrer">
        <span class="admin-help__resource-label">${N(y.label)}</span>
        <span class="admin-help__resource-url">${N(y.url.replace(/^https?:\/\//,""))}</span>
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
            <span class="admin-help__route-title">${N(L)}</span>
            <span class="admin-help__route-tag">${ServerI18n.t("helpDrawerCurrentPageTag")}</span>
          </div>
          <div class="admin-help__tips">${O}</div>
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
          <div class="admin-help__glossary">${g}</div>
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerResourcesLabel")}</div>
          <div class="admin-help__resources">${u}</div>
        </section>

      </div>
      <footer class="admin-help__foot">
        Danmu Fire ${A?"v"+N(A):""} \xB7 ${ServerI18n.t("helpDrawerFooterHint")}
      </footer>`}function M(){let E=document.getElementById(c);E||(document.body.insertAdjacentHTML("beforeend",F()),E=document.getElementById(c),E.addEventListener("click",A=>{if(A.target.closest("[data-help-close]")){B();return}A.target.closest("[data-help-shortcuts]")&&(B(),window.AdminShortcuts&&window.AdminShortcuts.open())})),E.querySelector("[data-help-body]").innerHTML=T(),document.body.classList.add("is-help-open"),document.addEventListener("keydown",w)}function B(){let E=document.getElementById(c);E&&E.remove(),document.body.classList.remove("is-help-open"),document.removeEventListener("keydown",w)}function $(){document.getElementById(c)?B():M()}function w(E){E.key==="Escape"&&(E.preventDefault(),B())}function b(E){let A=E.target;A&&(A.tagName==="INPUT"||A.tagName==="TEXTAREA"||A.isContentEditable)||E.key==="F1"&&(E.preventDefault(),$())}function P(){window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&document.addEventListener("keydown",b)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",P):P(),window.AdminHelp={open:M,close:B,toggle:$}})()});var Tt=we(()=>{(function(){"use strict";var c="admin-shortcuts-root",v=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||"");function p(u,y){try{var d=window.ServerI18n&&ServerI18n.t(u);return d&&d!==u?d:y}catch{return y}}function _(u,y){window.showToast&&window.showToast(u,y!==!1)}function N(u,y){return(window.csrfFetch||window.fetch)(u,y||{})}function x(){window.AdminCommandPalette&&window.AdminCommandPalette.toggle()}function F(){window.AdminOverlayControl&&window.AdminOverlayControl.toggleDisplay()}function T(){window.AdminOverlayControl&&window.AdminOverlayControl.clearScreen()}async function M(){var u="idle";try{var y=await fetch("/admin/poll/status",{credentials:"same-origin"});y.ok&&(u=(await y.json()).state||"idle")}catch{}if(u==="idle"){location.hash="#/polls",_(p("ksToastNoPoll","\u9084\u6C92\u6709\u6295\u7968\uFF0C\u5148\u5EFA\u7ACB\u4E00\u500B"),!1);return}var d=u==="active";try{var l=await N(d?"/admin/poll/end":"/admin/poll/start",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);_(p(d?"ksToastPollEnded":"ksToastPollStarted",d?"\u5DF2\u7D50\u675F":"\u5DF2\u958B\u59CB"))}catch{_(p("ksToastPollFailed","\u6295\u7968\u64CD\u4F5C\u5931\u6557"),!1)}}function B(u){return v?u.metaKey:u.ctrlKey}var $=v?"\u2318":"Ctrl",w=[{group:"global",keys:[$,"K"],labelKey:"ksOpenPalette",fallback:"\u958B\u555F\u547D\u4EE4\u9762\u677F",match:function(u){return B(u)&&(u.key==="k"||u.key==="K")},run:x},{group:"global",keys:["?"],labelKey:"ksThisSheet",fallback:"\u9019\u4EFD\u5FEB\u901F\u9375",match:function(u){return u.key==="?"&&!B(u)&&!u.altKey||u.key==="/"&&B(u)},run:function(){O()}},{group:"global",keys:[$,"\u21E7","D"],labelKey:"ksToggleDisplay",fallback:"\u66AB\u505C\u986F\u793A\uFF0F\u7E7C\u7E8C\u986F\u793A",match:function(u){return B(u)&&u.shiftKey&&(u.key==="d"||u.key==="D")},run:F},{group:"global",keys:[$,"\u21E7","\u232B"],labelKey:"ksClearScreen",fallback:"\u6E05\u7A7A\u756B\u9762",match:function(u){return B(u)&&u.shiftKey&&u.key==="Backspace"},run:T},{group:"feed",keys:["J","/","K"],labelKey:"ksFeedMove",fallback:"\u4E0A\uFF0F\u4E0B\u4E00\u5247",match:function(u){return!B(u)&&"jkJK".indexOf(u.key)>=0},run:function(u){window.AdminLiveFeed.moveFocus(u.key==="j"||u.key==="J"?1:-1)}},{group:"feed",keys:["B","/","\u21E7B"],labelKey:"ksFeedBlock",fallback:"\u5C01\u9396\u9019\u5247\u7684\u5B57\uFF0F\u4EBA",match:function(u){return!B(u)&&(u.key==="b"||u.key==="B")},run:function(u){window.AdminLiveFeed.blockFocused(u.shiftKey?"fingerprint":"keyword")}},{group:"feed",keys:["Space"],labelKey:"ksFeedPause",fallback:"\u66AB\u505C\uFF0F\u7E7C\u7E8C\u6372\u52D5",match:function(u){return!B(u)&&u.key===" "},run:function(){window.AdminLiveFeed.togglePause()}},{group:"feed",keys:["P"],labelKey:"ksFeedPoll",fallback:"\u958B\u59CB\uFF0F\u7D50\u675F\u6295\u7968",match:function(u){return!B(u)&&(u.key==="p"||u.key==="P")},run:M}];function b(u){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(u):u==null?"":String(u).replace(/[&<>"']/g,function(y){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[y]})}function P(u){return w.filter(function(y){return y.group===u}).map(function(y){var d=y.keys.map(function(l){return l==="/"?'<span class="admin-ks__sep">/</span>':'<kbd class="admin-ks__key">'+b(l)+"</kbd>"}).join("");return'<div class="admin-ks__row"><span class="admin-ks__desc">'+b(p(y.labelKey,y.fallback))+'</span><span class="admin-ks__keys">'+d+"</span></div>"}).join("")}function E(){var u=document.getElementById(c);u&&u.remove(),document.removeEventListener("keydown",A,!0)}function A(u){(u.key==="Escape"||u.key==="?")&&(u.preventDefault(),E())}function L(){if(!document.getElementById(c)){var u=document.createElement("div");u.id=c,u.className="admin-ks",u.setAttribute("role","dialog"),u.setAttribute("aria-modal","true"),u.setAttribute("aria-labelledby","admin-ks-title"),u.innerHTML='<div class="admin-ks__backdrop" data-ks-close></div><div class="admin-ks__panel"><h2 class="admin-ks__title" id="admin-ks-title">'+b(p("ksTitle","\u9375\u76E4\u5FEB\u901F\u9375"))+'</h2><div class="admin-ks__group-label">'+b(p("ksGroupGlobal","\u5168\u57DF"))+'</div><div class="admin-ks__group">'+P("global")+'</div><div class="admin-ks__group-label">'+b(p("ksGroupFeed","\u63A7\u5236\u53F0\u8A0A\u606F\u6D41"))+'</div><div class="admin-ks__group">'+P("feed")+'</div><p class="admin-ks__note">'+b(p("ksNote","Windows \u4EE5 Ctrl \u53D6\u4EE3 \u2318\u3002"))+'</p><button type="button" class="admin-ks__close" data-ks-close>'+b(p("closeBtn","\u95DC\u9589"))+"</button></div>",document.body.appendChild(u),u.addEventListener("click",function(d){d.target.closest("[data-ks-close]")&&E()}),document.addEventListener("keydown",A,!0);var y=u.querySelector(".admin-ks__close");y&&setTimeout(function(){try{y.focus()}catch{}},30)}}function O(){document.getElementById(c)?E():L()}function k(u){if(!u)return!1;if(u.isContentEditable)return!0;var y=(u.tagName||"").toLowerCase();return y==="input"||y==="textarea"||y==="select"}function g(){return!(!(window.AdminLiveFeed&&window.AdminLiveFeed.isVisible&&window.AdminLiveFeed.isVisible())||document.body.dataset.messageDrawerOpen==="1"||document.getElementById("admin-hud-modal-root"))}document.addEventListener("keydown",function(u){if(document.body.classList.contains("admin-body")&&window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&!document.getElementById("admin-session-expired-root"))for(var y=k(document.activeElement),d=0;d<w.length;d++){var l=w[d];if(l.group==="feed"){if(y||!g())continue}else if(y&&!B(u))continue;if(l.match(u)){u.preventDefault(),l.run(u);return}}}),window.AdminShortcuts={open:L,close:E,toggle:O,list:function(){return w.slice()}}})()});var Et=we(()=>{(function(){"use strict";let c="theme-mode",v="admin-theme-mode",p="admin-theme-toggle";(function(){try{if(localStorage.getItem(c)!=null)return;let b=localStorage.getItem(v);(b==="light"||b==="dark"||b==="auto")&&(localStorage.setItem(c,b),localStorage.removeItem(v))}catch{}})();function N(){try{let w=localStorage.getItem(c);if(w==="light"||w==="dark"||w==="auto")return w}catch{}return"auto"}function x(w){try{localStorage.setItem(c,w)}catch{}}function F(w){let b=document.documentElement;w==="auto"?b.removeAttribute("data-theme"):b.setAttribute("data-theme",w),M(w)}function T(w){return w==="light"||w==="dark"?w:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function M(w){let b=document.getElementById(p);if(!b)return;let P=T(w);b.dataset.mode=w,b.dataset.effective=P,b.textContent=w==="auto"?"\u25D0":P==="light"?"\u2600":"\u263E",b.title=w==="auto"?ServerI18n.t("themeModeFollowSystem",{mode:P==="light"?ServerI18n.t("themeModeLightShort"):ServerI18n.t("themeModeDarkShort")}):w==="light"?ServerI18n.t("themeModeLight"):ServerI18n.t("themeModeDark")}function B(){let w=N(),b=w==="auto"?"light":w==="light"?"dark":"auto";x(b),F(b)}function $(){if(!document.body.classList.contains("admin-body")||!window.DANMU_CONFIG?.session?.logged_in)return;let w=document.querySelector(".admin-dash-broadcast")||document.querySelector("#logoutButton")||null,b=document.getElementById(p);if(b){w&&b.classList.contains("admin-theme-toggle--floating")&&w.parentNode&&!w.parentNode.contains(b)&&(b.classList.remove("admin-theme-toggle--floating"),w.parentNode.insertBefore(b,w));return}let P=document.createElement("button");P.id=p,P.type="button",P.className="admin-theme-toggle",P.addEventListener("click",B),w&&w.parentNode?w.parentNode.insertBefore(P,w):(P.classList.add("admin-theme-toggle--floating"),document.body.appendChild(P)),M(N())}if(F(N()),window.matchMedia)try{window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{N()==="auto"&&M("auto")})}catch{}window.addEventListener("storage",w=>{w.key===c&&F(N())}),window.AdminThemeSwitcher={getMode:N,setMode:function(w){w!=="auto"&&w!=="light"&&w!=="dark"||(x(w),F(w),M(w),document.dispatchEvent(new CustomEvent("admin:theme-mode",{detail:{mode:w}})))}},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{$(),new MutationObserver($).observe(document.body,{childList:!0,subtree:!0})}):($(),new MutationObserver($).observe(document.body,{childList:!0,subtree:!0}))})()});var $t=we(()=>{(function(){"use strict";var c={csrfToken:null,settings:{},session:{logged_in:!1},fontCache:[],wsConnected:!1},v=[];window.DanmuStore={get:function(p){return c[p]},set:function(p,_){c[p]=_,v.forEach(function(N){N(p,_)}),window.DanmuEvents&&window.DanmuEvents.emit("store:"+p,_)},subscribe:function(p){v.push(p)},getAll:function(){return Object.assign({},c)}}})()});var xt=we(()=>{(function(){"use strict";let c=window.DANMU_CONFIG||{},v=Number(c.loginLimit)>0?Number(c.loginLimit):5,p=Number(c.loginWindow)>0?Number(c.loginWindow):300,_=0;function N(){return window.__adminCtx||{}}function x(){let M=N();return typeof M.getSettings=="function"?M.getSettings()||{}:{}}function F(){let M=N().appContainer||document.getElementById("app-container");if(!M)return;let B=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"";M.innerHTML=`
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
              <span data-i18n="adminLoginServerOnline">${ServerI18n.t("adminLoginServerOnline")}</span>${B?` \xB7 v${B}`:""}
            </span>
          </div>
        </div>
      </div>
    `;let $=M.querySelector("[data-login-reveal]");$&&$.addEventListener("click",()=>{let E=document.getElementById("password");if(!E)return;let A=E.type==="text";E.type=A?"password":"text",$.textContent=ServerI18n.t(A?"adminLoginReveal":"adminLoginHide");try{E.focus()}catch{}});let w=document.getElementById("loginForm"),b=document.getElementById("password"),P=document.getElementById("loginAttemptsHint");if(w){try{let E=parseInt(sessionStorage.getItem("admin_login_attempts")||"0",10);if(Number.isFinite(E)&&E>0){_=E;let A=Math.max(0,v-_);if(P&&_>0&&A>0){P.hidden=!1;let L=document.getElementById("password");L&&L.classList.add("is-error"),P.textContent=ServerI18n.t("loginAttemptsRemaining",{n:A,min:Math.max(1,Math.ceil(p/60))})}}}catch{}w.addEventListener("submit",async E=>{if(E.preventDefault(),!b)return;let A=new URLSearchParams;A.set("password",b.value),document.getElementById("admin-login-remember")?.checked&&A.set("remember","1");try{let L=await fetch("/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:A.toString(),redirect:"manual"});if(L.status===429){let O=L.headers.get("Retry-After"),k=parseInt(O,10),g=Number.isFinite(k)&&k>0?k:p;T(g);return}_+=1;try{sessionStorage.setItem("admin_login_attempts",String(_))}catch{}window.location.reload()}catch(L){console.error("Login submit failed:",L),P&&(P.hidden=!1,P.textContent=ServerI18n.t("networkError"))}})}}function T(M){let B=document.getElementById("adminLoginCard");if(!B)return;B.classList.add("admin-lockout-card"),B.innerHTML=`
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
    `;let $=document.getElementById("lockoutCountdown"),w=M,b=E=>{let A=Math.floor(E/60),L=E%60;return`${String(A).padStart(2,"0")}:${String(L).padStart(2,"0")}`};$&&($.textContent=b(w));let P=setInterval(()=>{w-=1,$&&($.textContent=b(Math.max(0,w))),w<=0&&(clearInterval(P),_=0,F(),ServerI18n.updateUI())},1e3)}window.AdminLogin={render:F,renderLockout:T}})()});var Lt=we(()=>{(function(){"use strict";function c(){return window.__danmuAdminBootstrap||{prime:()=>Promise.resolve(null),get:()=>null}}function v(D){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(D):String(D??"").replace(/[&<>"']/g,U=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[U])}async function p(){let D=document.querySelector('[data-kpi="peak"]');if(!(!D||D.dataset.loaded)){D.dataset.loaded="1";try{let U=c();await U.prime();let V=U.get("history_stats"),[oe,W]=await Promise.all([V?null:fetch("/admin/history?hours=24&limit=200",{credentials:"same-origin"}),fetch("/admin/stats/hourly?hours=24",{credentials:"same-origin"})]);if(!W.ok){delete D.dataset.loaded;return}let R=V||(oe&&oe.ok?await oe.json():null);if(!R){delete D.dataset.loaded;return}let S=((await W.json()).distribution||[]).reduce((K,X)=>X.count>(K?.count||-1)?X:K,null),j=S?S.count:0;D.querySelector("[data-kpi-value]").textContent=j.toLocaleString();let q=document.querySelector('[data-kpi="unique-fp"]');if(q){let K=new Set;(R.records||[]).forEach(X=>{let ee=X.fingerprint||X.fp||X.user_fingerprint;ee&&K.add(ee)}),q.querySelector("[data-kpi-value]").textContent=K.size.toLocaleString()}}catch{delete D.dataset.loaded}}}let _=null,N=null,x=0;function F(){return++x}function T(D){return D===x}function M(){let D=_?E(_):"\u2014";for(let U of document.querySelectorAll('[data-kpi="session"] [data-kpi-value], [data-sess-timer]'))U.textContent!==D&&(U.textContent=D)}function B(D){let U=!!(D&&D.status==="live"&&D.started_at),V=document.querySelector('[data-kpi="messages"] [data-kpi-value]');if(V){let oe=U&&typeof D.message_count=="number"?D.message_count.toLocaleString():"\u2014";V.textContent!==oe&&(V.textContent=oe)}_=U?D.started_at:null,M(),U&&!document.hidden&&!N?N=setInterval(M,1e3):!U&&N&&(clearInterval(N),N=null)}function $(D,U){let V=document.querySelector(D);if(V){if(typeof U!="number"||U<=0){V.hidden=!0;return}V.hidden=!1,V.textContent=U>999?"999+":String(U)}}async function w(){try{let D=c();await D.prime();let U=D.get("blacklist"),V=D.get("history_stats"),oe=D.get("effects");$("[data-count-blacklist]",Array.isArray(U)?U.length:0),$("[data-count-messages]",V?.stats?.last_24h||0),$("[data-count-effects]",Array.isArray(oe?.effects)?oe.effects.length:0)}catch{}}let b=null,P=null;function E(D){let U=Math.max(0,Math.floor(Date.now()/1e3-D)),V=Math.floor(U/3600),oe=Math.floor(U%3600/60),W=U%60;return V>0?`${V}:${String(oe).padStart(2,"0")}:${String(W).padStart(2,"0")}`:`${String(oe).padStart(2,"0")}:${String(W).padStart(2,"0")}`}function A(D){let U=document.getElementById("admin-session-banner"),V=document.getElementById("sec-live-feed");if(V&&V.classList.toggle("is-idle-collapsed",!(D&&D.status==="live")),U&&U.classList.toggle("is-hero",!(D&&D.status==="live")),!U)return;let oe=D&&D.status==="live",W=b;b=D,!(!oe&&U.querySelector("[data-sess-name]"))&&(oe&&W?.status==="live"&&W.id===D.id&&W.started_at===D.started_at&&W.name===D.name&&W.viewer_end_behavior===D.viewer_end_behavior&&U.querySelector("[data-sess-timer]")||(oe?(U.hidden=!1,U.innerHTML=`
        <div class="admin-session-banner-live">
          <div class="admin-ui-dot is-success admin-session-live-dot"></div>
          <div class="admin-session-live-info">
            <span class="admin-session-live-name">${v(D.name||ServerI18n.t("dashSessFallbackName"))}</span>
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
        </div>`),U.dataset.bound||(U.dataset.bound="1",U.addEventListener("click",L),U.addEventListener("keydown",R=>{R.key!=="Enter"||R.isComposing||R.keyCode===229||!R.target.matches("[data-sess-name]")||(R.preventDefault(),U.querySelector('[data-sess-action="open"]')?.click())}))))}async function L(D){let U=D.target.closest("[data-sess-action]");if(!U)return;let V=U.dataset.sessAction;if(V==="open"){let oe=document.querySelector("[data-sess-name]"),W=(oe?oe.value:"").trim();if(!W){oe&&oe.focus(),window.showToast&&window.showToast(ServerI18n.t("dashToastNeedName"),!1);return}U.disabled=!0;try{let R=await window.csrfFetch("/admin/session/open",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:W})}),h=await R.json();if(!R.ok){window.showToast&&window.showToast(h.error||ServerI18n.t("dashToastOpenFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessOpened",{name:W}),!0),F(),A(h.session),i(),B(Object.assign({message_count:0},h.session))}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastOpenSessFailed"),!1)}finally{U.disabled=!1}}else if(V==="close"){let oe=b?.id,W=U.closest("[data-current-behavior]")?.dataset.currentBehavior||"continue",R=(j,q)=>`<option value="${j}"${j===W?" selected":""}>${q}</option>`,h=window.HudConfirm?.open({icon:"\u25A0",title:ServerI18n.t("dashCloseTitle"),subtitle:ServerI18n.t("cfmSubCloseSession"),severity:"danger",body:`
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
          </label>`,confirmLabel:ServerI18n.t("dashCloseTitle")}),S=document.getElementById("sessCloseBehavior");if(!await h)return;U.disabled=!0;try{let j=await window.csrfFetch("/admin/session/close",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_id:oe,viewer_end_behavior:S?.value})}),q=await j.json();if(!j.ok){window.showToast&&window.showToast(q.error||ServerI18n.t("dashToastCloseFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessClosed"),!0),F(),A({status:"idle",viewer_end_behavior:q.archived&&q.archived.viewer_end_behavior||"continue"}),B(null),i()}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastCloseSessFailed"),!1)}finally{U.disabled=!1}}}async function O(){try{let D=F(),U=await fetch("/admin/session/current",{credentials:"same-origin"});if(!U.ok)return;let V=await U.json();if(!T(D))return;A(V),B(V)}catch{}}function k(){P||(O(),P=setInterval(O,1e4))}function g(){F(),clearInterval(P),clearInterval(N),P=N=null}let u=null,y=null,d=0;function l(){let D=document.querySelector("[data-overlay-pill]"),U=y;if(!D||!U)return;let V=U.live&&U.count>0;D.classList.toggle("is-on",!!V),D.classList.toggle("is-off",!V);let oe=D.querySelector("[data-overlay-pill-state]");if(oe){let W=U.live==null?"uiDisplayUnavailable":U.live?U.count===0?"uiDisplayDisconnected":"statusOn":"statePaused",R=ServerI18n.t(W);oe.dataset.i18n=W,oe.textContent!==R&&(oe.textContent=R)}}async function t(){document.querySelector("[data-overlay-pill]")&&await n(!1)}function s(){l();let D=document.querySelector("[data-cockpit-overlay]"),U=window.AdminOverlayControl,V=y;if(!D||!U||!V)return;D.classList.toggle("is-on",V.live&&V.count>0);let oe=(S,j)=>{S.textContent!==j&&(S.textContent=j)},W=D.querySelector("[data-cockpit-status]");W&&oe(W,U.statusText(V.live,V.count));let R=D.querySelector("[data-cockpit-lost]");R&&(R.hidden=!V.lost,V.lost&&oe(R.querySelector("[data-cockpit-lost-text]"),ServerI18n.t("stageLost",{n:V.lost})));let h=D.querySelector('[data-cockpit-action="toggle"]');h&&(h.disabled=V.live==null,h.dataset.i18n=h.disabled?"uiDisplayRetrying":U.toggleKey(V.live),oe(h,ServerI18n.t(h.dataset.i18n)),h.dataset.next=h.disabled?"":V.live?"standby":"live")}async function i(){let D=document.querySelector("[data-cockpit-overlay]");!D||D.offsetParent===null||await n()}let r=0,m=35e3;function o(){Date.now()-r<m||i()}let e=0;async function n(D=!0){let U=d,V=++e,oe=null,W;try{let h=await fetch("/overlay_status",{credentials:"same-origin"});if(h.ok){let S=await h.json();Number.isInteger(S.overlay_count)&&S.overlay_count>=0&&(oe=S.overlay_count),W=S.mode}}catch{}if(D&&W!=="live"&&W!=="standby")try{let h=await fetch("/admin/broadcast/status",{credentials:"same-origin"});h.ok&&(W=(await h.json()).mode)}catch{}if(U!==d||V!==e)return;let R=W==="live"||W==="standby";y={live:R?W==="live":y?.live??null,count:R?oe:oe??y?.count??null,lost:y?.lost??0},s()}document.addEventListener("admin-overlay-state",D=>{r=Date.now();let U=D&&D.detail||{};U.session&&U.session.id!==b?.id&&(F(),A(U.session),O()),d+=1,y={live:U.live??null,count:U.count===void 0?y?.count??null:U.count,lost:U.lost===void 0||U.lost===null?y?.lost??0:U.lost},s()});let a=null;function f(D){if(D!==a&&(a=D,g(),clearInterval(u),u=null,!!D)){if(D!=="live"){D!=="overlay"&&t();return}I(),p(),document.getElementById("admin-session-banner")&&k(),i(),u=setInterval(o,5e3)}}document.addEventListener("admin-panel-rendered",()=>f(null)),document.addEventListener("admin-route-applied",D=>{f(document.hidden?null:D.detail.route),D.detail.route==="live"&&s()}),document.addEventListener("visibilitychange",()=>{let D=document.querySelector(".admin-dash-grid")?.dataset.activeRoute;f(document.hidden?null:D)});function I(){let D=document.querySelector("[data-cockpit-overlay]");if(!D||D.dataset.bound)return;D.dataset.bound="1",D.addEventListener("click",async oe=>{let W=oe.target.closest("[data-cockpit-action]");if(!W)return;let R=W.dataset.cockpitAction;if(R==="clear"){window.AdminOverlayControl?.clearScreen();return}R==="toggle"&&(await window.AdminOverlayControl?.setDisplay(W.dataset.next==="live"),i())});let U=D.parentElement&&D.parentElement.querySelector('[data-cockpit-action="idle-qr"]');U&&U.addEventListener("click",C);let V=D.parentElement&&D.parentElement.querySelector('[data-cockpit-action="poll"]');V&&V.addEventListener("click",()=>{location.hash="#/polls"})}async function C(){let D;try{let W=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!W.ok)throw new Error("HTTP "+W.status);D=await W.json()}catch{window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1);return}let U=document.createElement("div"),V=document.createElement("div");if(V.className="admin-soh-qr",V.innerHTML=D.svg,U.appendChild(V),D.source==="unavailable"){let W=document.createElement("p");W.className="admin-soh-urlwarn",W.textContent=D.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:D.blocked_host}):ServerI18n.t("joinUrlLocalOnly"),U.appendChild(W)}await window.HudConfirm?.open({icon:"\u25A6",titleText:D.url,body:U,severity:"info",confirmLabel:ServerI18n.t("copyBtn"),cancelLabel:ServerI18n.t("close"),width:360})&&window.AdminUtils.copyText(D.url)}window.AdminDashboard={refreshSidebarBadges:w,refreshSessionBanner:O,startSessionPolling:k,stopSessionPolling:g,refreshCockpitOverlay:i,renderCockpitOverlay:s}})()});var At=we(()=>{(function(){"use strict";let c="sec-viewer-config-defaults",v="sec-overlay-layout",p="sec-viewer-config-limits",_=["sec-themes",c,"sec-viewer-theme",p],N=["sec-color","sec-opacity","sec-fontsize","sec-speed","sec-fontfamily","sec-layout"],x=window.AdminUtils&&window.AdminUtils.escapeHtml||function(H){return String(H).replace(/[&<>"']/g,function(z){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[z]})},F=window.DANMU_CONFIG?.settingRanges||{},T=Object.fromEntries(Object.entries({Opacity:{min:20,max:100,step:1,unit:"%"},FontSize:{min:16,max:64,step:2,unit:"px"},Speed:{min:.5,max:3,step:.1,unit:"\xD7"}}).map(([H,z])=>{let J=F[H]||{};return[H,{...z,min:Number.isFinite(Number(J.min))?Number(J.min):z.min,max:Number.isFinite(Number(J.max))?Number(J.max):z.max}]})),M=[16,20,32,44,64],B=window.DANMU_CONFIG?.defaultColorPalette||[],$=[{value:"scroll",labelKey:"layoutPresetScroll",icon:"\u2192"},{value:"top_fixed",labelKey:"layoutPresetTop",icon:"\u2580"},{value:"bottom_fixed",labelKey:"layoutPresetBottom",icon:"\u2584"},{value:"float",labelKey:"layoutPresetCenter",icon:"\u25A0"},{value:"rise",labelKey:"layoutPresetSide",icon:"\u258C"}],w={stroke:[{value:"none",labelKey:"themeStrokeNone"},{value:"thin",labelKey:"themeStrokeThin"},{value:"thick",labelKey:"themeStrokeThick"}],shadow:[{value:"none",labelKey:"themeShadowNone"},{value:"soft",labelKey:"themeShadowSoft"},{value:"strong",labelKey:"themeShadowStrong"}]};function b(H,z){if(window.ServerI18n&&typeof window.ServerI18n.t=="function"){let J=window.ServerI18n.t(H,z);if(J&&J!==H)return J}return H}let P={};function E(H){if(P[H]!=null)return P[H];let z=T[H];return z?z.step:1}function A(H,z){P[H]=Number(z)||E(H)}let L={options:null,fonts:[],allowlistEdit:{},paletteBusy:!1,paletteDraft:"#38BDF8",paletteInvalid:!1,palettePreview:null,paletteNotice:null},O=[{value:"png",label:"PNG"},{value:"jpg",label:"JPG"},{value:"gif",label:"GIF"},{value:"webp",label:"WebP"}],k=["Color","FontFamily","Layout"];function g(H){return k.indexOf(H)!==-1}function u(H){let z=L.options&&L.options[H],J=z&&z[1];return Array.isArray(J)?J.slice():[]}function y(H){return H==="Color"?B.map(z=>z.replace(/^#/,"").toUpperCase()):H==="Layout"?$.map(z=>z.value):H==="FontFamily"?(L.fonts&&L.fonts.length?L.fonts:["NotoSansTC","Inter"]).map(J=>typeof J=="string"?J:J.name||J.family||"").filter(Boolean):[]}function d(H,z){return H==="Color"?String(z||"").replace(/^#/,"").toUpperCase():String(z||"")}function l(){return`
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
      </div>`}function t(){return`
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
      </details>`}let s=[{key:"Opacity",labelKey:"displayLabelOpacity",kind:"slider",fmt:H=>`${Math.round(H)}%`},{key:"FontSize",labelKey:"displayLabelFontSize",kind:"size",fmt:H=>`${H}px`},{key:"Speed",labelKey:"displayLabelSpeed",kind:"slider",fmt:H=>`${(+H).toFixed(1)}\xD7`},{key:"Color",labelKey:"displayLabelColor",kind:"color",fmt:H=>`#${String(H||"").replace(/^#/,"").toUpperCase()||"\u2014"}`},{key:"FontFamily",labelKey:"displayLabelFontFamily",kind:"pick",fmt:H=>H||"\u2014"},{key:"Layout",labelKey:"displayLabelLayout",kind:"pick",fmt:H=>i(H)},{key:"Effects",labelKey:"displayLabelEffect",kind:"effects",fixed:!0},{key:"stroke",labelKey:"themeDetailStroke",kind:"theme",fixed:!0},{key:"shadow",labelKey:"themeDetailShadow",kind:"theme",fixed:!0}];function i(H){let z=$.find(J=>J.value===H);return z?b(z.labelKey):H||"\u2014"}function r(H){let z=window.AdminThemes;return z&&typeof z.segOf=="function"?z.segOf(H):null}function m(H){let z=L.options||{};if(H.kind==="theme")return!1;if(H.kind==="effects")return!z.Effects||z.Effects[0]!==!1;let J=z[H.key];return!!(J&&J[0]!==!1)}function o(H){let z=window.AdminThemes,J=z&&typeof z.styleDefaults=="function"?z.styleDefaults():null;return J&&J[H]||null}function e(H){let z=o(H);return z&&z.source==="theme"?z.value:(L.options&&L.options[H]||[])[3]}function n(H){if(H.key!=="Color"&&H.key!=="FontFamily")return"";let z=o(H.key);return z?z.source==="theme"?`<span class="admin-ui-chip" data-source-chip="theme">${x(b("styleFromTheme"))}</span>`:z.rejected?`<span class="admin-ui-chip is-warn" data-source-chip="rejected"
        title="${x(String(z.theme_value||""))}">${x(b("styleThemeValueUnused"))}</span>`:"":""}function a(H){let z=m(H),J=f(H);return(J?`<div class="admin-dsp2-value-badge ${z?"is-on":""}" data-value-badge>${x(J)}</div>`:"")+n(H)}function f(H){if(H.key==="Color"||H.key==="FontFamily")return H.fmt(e(H.key));if(H.kind==="theme"){let ae=r(H.key),fe=w[H.key].find(ve=>ve.value===ae);return fe?b(fe.labelKey):"\u2014"}if(H.kind==="effects")return"";let J=(L.options&&L.options[H.key]||[])[3];return H.fmt?H.fmt(J):J!=null?String(J):"\u2014"}function I(H,z){let J=z[3],ae=T[H.key],fe=m(H);if(H.kind==="slider"){let ve=ae,ge=J!=null?Number(J):ve.min,Se=isFinite(ge)?ge:ve.min,xe=(Se-ve.min)/Math.max(1e-6,ve.max-ve.min)*100,_e=x(b(H.labelKey));return`
        <div class="admin-dsp2-track" data-track="${H.key}">
          <input type="number" class="admin-dsp2-num" data-num-key="${H.key}" data-num-index="3"
            aria-label="${_e}"
            min="${ve.min}" max="${ve.max}" step="${E(H.key)}" value="${x(String(Se))}" />
          <div class="admin-dsp2-slider">
            <div class="admin-dsp2-slider-track">
              <div class="admin-dsp2-slider-fill" style="width:${xe.toFixed(2)}%"></div>
              <div class="admin-dsp2-slider-thumb" style="left:calc(${xe.toFixed(2)}% - 8px)"></div>
            </div>
            <input type="range" class="admin-dsp2-range" data-range-key="${H.key}" aria-label="${_e}"
              min="${ve.min}" max="${ve.max}" step="${E(H.key)}" value="${x(String(Se))}" />
            <div class="admin-dsp2-slider-axis">
              <span>${ve.min}${ve.unit}</span><span>${ve.max}${ve.unit}</span>
            </div>
          </div>
        </div>`}if(H.kind==="size"){let ve=Number(J);return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${M.map(ge=>{let Se=ve===ge;return`<button type="button" class="admin-dsp2-fchip ${Se?"is-active":""}"
              data-chip-key="FontSize" data-chip-value="${ge}" aria-pressed="${Se}">${ge}</button>`}).join("")}
        </div>`}if(H.kind==="color"){let ve="#"+String(J||"FFFFFF").replace(/^#/,"").toUpperCase();return`
        <div class="admin-dsp2-swatches">
          ${R().map(ge=>{let Se=ge.slice(1),xe=ge.toUpperCase()===ve;return`<button type="button" class="admin-dsp2-swatch ${xe?"is-active":""}"
              data-chip-key="Color" data-chip-value="${Se}"
              style="background:${ge}" aria-label="${ge}" aria-pressed="${xe}"></button>`}).join("")}
          <label class="admin-dsp2-swatch-custom" title="${x(b("specificColor"))}">
            <span class="sr-only">${x(b("specificColor"))}</span>
            <input type="color" data-num-key="Color" data-num-index="3"
              value="${x(ve)}" />
          </label>
        </div>
      `}if(H.key==="FontFamily"){let ve=(L.fonts&&L.fonts.length?L.fonts:["NotoSansTC","Inter"]).map(ke=>{let De=typeof ke=="string"?ke:ke.name||ke.family||"",qe=typeof ke=="string"?ke:ke.label||ke.name||ke.family||"";return{value:De,label:qe}}).filter(ke=>ke.value),ge=String(J||""),Se=fe&&!!L.allowlistEdit.FontFamily,xe=Se?L.allowlistEdit.FontFamily:new Set(u("FontFamily").map(ke=>d("FontFamily",ke))),_e=!Se&&xe.size===0;return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${ve.map(ke=>{let De=ke.value===ge,qe=Se?xe.has(ke.value):_e||xe.has(ke.value),He=["admin-dsp2-tchip",De?"is-active":"",Se?"is-editing":"",fe&&!qe?"is-blocked":""].filter(Boolean).join(" "),Ge=Se?`data-allow-key="FontFamily" data-allow-value="${x(ke.value)}"`:`data-chip-key="FontFamily" data-chip-value="${x(ke.value)}"`;return`<button type="button" class="${He}" ${Ge}
              aria-pressed="${Se?qe?"true":"false":De?"true":"false"}">
              ${Se?`<span class="admin-dsp2-allow-mark">${qe?"\u2713 ":""}</span>`:""}${x(ke.label)}
            </button>`}).join("")}
          <a class="admin-dsp2-link" href="#/assets/fonts">${x(b("adminRouteTitle_fonts"))} \u203A</a>
        </div>
        ${C(H)}
      `}if(H.key==="Layout"){let ve=String(J||"scroll"),ge=fe&&!!L.allowlistEdit.Layout,Se=ge?L.allowlistEdit.Layout:new Set(u("Layout").map(_e=>d("Layout",_e))),xe=!ge&&Se.size===0;return`
        <div class="admin-dsp2-tiles">
          ${$.map(_e=>{let ke=_e.value===ve,De=ge?Se.has(_e.value):xe||Se.has(_e.value),qe=["admin-dsp2-tile",ke?"is-active":"",ge?"is-editing":"",fe&&!De?"is-blocked":""].filter(Boolean).join(" "),He=ge?`data-allow-key="Layout" data-allow-value="${_e.value}"`:`data-chip-key="Layout" data-chip-value="${_e.value}"`;return`<button type="button" class="${qe}" ${He}
              aria-pressed="${ge?De?"true":"false":ke?"true":"false"}">
              <span class="admin-dsp2-tile-icon" aria-hidden="true">${_e.icon}</span>
              <span class="admin-dsp2-tile-label">${b(_e.labelKey)}</span>
              ${ge?`<span class="admin-dsp2-allow-mark">${De?"\u2713":""}</span>`:""}
            </button>`}).join("")}
        </div>
        ${C(H)}
      `}if(H.kind==="effects")return`<a class="admin-dsp2-link" href="#/effects">${x(b("adminNavEffects"))} \u203A</a>`;if(H.kind==="theme"){let ve=r(H.key);return`
        <span class="admin-ui-seg admin-dsp2-seg" data-theme-seg="${H.key}" role="group"
              aria-label="${x(b(H.labelKey))}">
          ${w[H.key].map(ge=>{let Se=ge.value===ve;return`<button type="button" data-theme-opt="${ge.value}" class="${Se?"is-active":""}"
              aria-pressed="${Se?"true":"false"}">${x(b(ge.labelKey))}</button>`}).join("")}
        </span>`}return""}function C(H){if(!g(H.key)||!m(H))return"";let z=!!L.allowlistEdit[H.key],J=u(H.key),ae=y(H.key).length||0,fe=J.length>0?b("displayAllowSummaryPartial",{n:J.length,total:ae,label:D(H.key)}):b("displayAllowSummaryAll",{total:ae});return`
      <div class="admin-dsp2-allow-controls" data-allow-controls="${H.key}">
        <span class="admin-dsp2-allow-summary" data-allow-summary="${H.key}">${x(fe)}</span>
        ${z?`
          <button type="button" class="admin-dsp2-allow-btn is-apply" data-allow-action="apply" data-allow-key="${H.key}">${x(b("displayApply"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-cancel" data-allow-action="cancel" data-allow-key="${H.key}">${x(b("cancel"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-clear" data-allow-action="clear" data-allow-key="${H.key}">${x(b("displayAllowAllBtn"))}</button>
        `:`
          <button type="button" class="admin-dsp2-allow-btn" data-allow-action="edit" data-allow-key="${H.key}">${x(b("displayEditAllowlistTitle"))}</button>
        `}
      </div>`}function D(H){return b(H==="Color"?"displayLabelColor":H==="FontFamily"?"displayLabelFontFamily":H==="Layout"?"displayLabelLayout":"displayLabelOption")}function U(H,z){if(H.kind!=="slider"&&H.kind!=="size"||!m(H))return"";let J=T[H.key],ae=z[1]!=null?z[1]:J.min,fe=z[2]!=null?z[2]:J.max,ve=E(H.key),ge=(Se,xe,_e,ke)=>`
        <label class="admin-dsp2-band-cell">
          <span class="admin-ui-monolabel">${x(b(Se))}</span>
          <span class="admin-dsp2-band-input">
            <input type="number" data-num-key="${H.key}" data-num-index="${xe}" ${ke}
              value="${x(String(_e))}" />
            ${J.unit?`<span>${J.unit}</span>`:""}
          </span>
        </label>`;return`
      <div class="admin-dsp2-band">
        ${ge("displayMinAudience",1,ae,`min="${J.min}" max="${J.max}" step="${ve}"`)}
        ${ge("displayMaxAudience",2,fe,`min="${J.min}" max="${J.max}" step="${ve}"`)}
        ${H.kind==="size"?`<p class="admin-dsp2-band-note">${x(b("displaySizeBandNote"))}</p>`:ge("mlStep","step",ve,'min="0.1" step="0.1"')}
      </div>`}function V(H){let z=m(H),J=x(b(H.labelKey)+" \xB7 "+b("displayColAudience")),ae=x(b(z?"displayCustomizable":"displayLocked")),fe=H.fixed?`disabled aria-disabled="true" data-fixed-toggle="${H.key}"`:`data-toggle-key="${H.key}"`;return`
      <button type="button" class="admin-dsp2-pill ${z?"is-on":""}" ${fe}
        aria-pressed="${z?"true":"false"}" aria-label="${J}">
        <span class="admin-dsp2-pill-track" aria-hidden="true"><span class="admin-dsp2-pill-thumb"></span></span>
        <span class="admin-dsp2-pill-label">${ae}</span>
      </button>`}function oe(H){let z=L.options&&L.options[H.key]||[!1,"","",""],J=m(H),ae=H.kind==="color"&&J?'<div class="admin-dsp2-row-ext admin-color-palette" data-row-ext="Color" data-admin-color-palette></div>':"";return`
      <div class="admin-dsp2-row ${J?"is-on":"is-off"} ${H.fixed?"is-fixed":""}" data-row-key="${H.key}">
        <div class="admin-dsp2-cell-label">
          <div class="admin-dsp2-cell-label-name">${x(b(H.labelKey))}</div>
          <div class="admin-dsp2-cell-badges" data-row-badges>${a(H)}</div>
        </div>
        <div class="admin-dsp2-cell-center">
          <div class="admin-dsp2-picker" data-picker-host>${I(H,z)}</div>
          <div class="admin-dsp2-band-host" data-band-host>${U(H,z)}</div>
        </div>
        <div class="admin-dsp2-cell-toggle">${V(H)}</div>
      </div>${ae}`}function W(){let H=document.getElementById("dsp2-rows");if(H){if(!L.options){H.innerHTML=`${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):x(b("loading"))}`;return}H.innerHTML=s.map(oe).join(""),q(),ee()}}function R(){let H=u("Color");return[...new Set((H.length?H:B).map(z=>"#"+String(z).replace(/^#/,"").toUpperCase()).filter(z=>/^#[0-9A-F]{6}$/.test(z)))]}function h(H){let z=H.slice(1).match(/.{2}/g).map(J=>{let ae=parseInt(J,16)/255;return ae<=.04045?ae/12.92:((ae+.055)/1.055)**2.4});return z[0]*.2126+z[1]*.7152+z[2]*.0722>.179?"var(--slate-950)":"var(--color-white)"}function S(H,z="error"){L.paletteNotice={message:H,type:z};let J=document.querySelector("[data-palette-feedback]");J&&(J.textContent=H,J.classList.toggle("is-error",z==="error"))}function j(H,z=!0){let J=document.querySelector("[data-admin-color-palette]"),ae=J?.querySelector("[data-palette-preview-text]");!ae||!/^#[0-9A-F]{6}$/i.test(H)||(L.palettePreview=H.toUpperCase(),ae.style.color=H,J.querySelector("[data-palette-preview-code]").textContent=H.toUpperCase(),J.querySelectorAll("[data-palette-preview]").forEach(fe=>{let ve=fe.dataset.palettePreview===H.toUpperCase();fe.setAttribute("aria-pressed",String(ve)),fe.closest(".admin-color-palette-chip").classList.toggle("is-previewing",ve)}),z&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(ae.getAnimations().forEach(fe=>fe.cancel()),ae.animate([{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.7,.2,1)"})))}function q(){let H=document.querySelector("[data-admin-color-palette]");if(!H||!L.options)return;let z=R(),J=(L.options.ViewerColorPicker||[!0])[0]!==!1,ae=L.paletteBusy?"disabled":"",fe=L.palettePreview||z[0],ve=x(L.paletteDraft),ge=L.paletteNotice;H.setAttribute("aria-busy",String(L.paletteBusy)),H.innerHTML=`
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
            ${z.map((Se,xe)=>`<div class="admin-color-palette-chip" style="--palette-color:${Se};--palette-ink:${h(Se)}">
              <button type="button" class="admin-color-palette-sample" data-palette-preview="${Se}"
                aria-label="${x(b("viewerPalettePreviewColor",{color:Se}))}" aria-pressed="${Se===fe}" ${ae}>
                <span class="admin-color-palette-number" aria-hidden="true">${String(xe+1).padStart(2,"0")}</span>
                <span class="admin-color-palette-tick" aria-hidden="true">\u2713</span>
              </button>
              <code>${Se}</code>
              <button type="button" class="admin-color-palette-remove" data-palette-remove="${Se}" ${z.length<=1?"disabled":ae}
                aria-label="${x(b("viewerPaletteRemove",{color:Se}))}"><span aria-hidden="true">\xD7</span></button>
            </div>`).join("")}
          </div>
          <div class="admin-color-palette-compose">
            <label class="admin-color-palette-compose-label" for="adminPaletteHex">${x(b("viewerPaletteAdd"))}</label>
            <div class="admin-color-palette-add">
              <label class="admin-color-palette-picker">
                <span class="sr-only">${x(b("viewerCustomColor"))}</span>
                <input type="color" value="${/^#[0-9A-F]{6}$/i.test(L.paletteDraft)?ve:"#38bdf8"}" data-palette-picker ${ae} />
              </label>
              <input id="adminPaletteHex" class="admin-color-palette-code" type="text" data-palette-hex value="${ve}"
                ${L.paletteInvalid?'aria-invalid="true"':""}
                placeholder="#RRGGBB" maxlength="7" spellcheck="false" autocomplete="off" ${ae} />
              <button type="button" class="admin-color-palette-add-btn" data-palette-add ${z.length>=64?"disabled":ae}>
                <span aria-hidden="true">\uFF0B</span> ${x(b("viewerPaletteAdd"))}
              </button>
            </div>
            <p class="admin-color-palette-note">${x(b(z.length>=64?"viewerPaletteLimit":"viewerPaletteMinimum"))}</p>
            <p class="admin-color-palette-feedback ${ge?.type==="error"?"is-error":""}" data-palette-feedback role="status" aria-live="polite">${ge?x(ge.message):""}</p>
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
              <input type="checkbox" data-viewer-color-picker ${J?"checked":""} ${ae} />
              <span class="admin-color-palette-switch-track" aria-hidden="true"></span>
            </span>
          </label>
          <div class="admin-color-palette-sync" role="status"><span aria-hidden="true"></span><span data-palette-sync-status>${x(b("viewerPaletteSync"))}</span></div>
        </aside>
      </div>`,j(fe,!1)}async function K(H,z){if(L.paletteBusy)return;let J=document.querySelector("[data-admin-color-palette]");L.paletteBusy=!0,J.setAttribute("aria-busy","true"),J.querySelector("[data-palette-sync-status]").textContent=b("viewerPaletteSaving"),J.querySelectorAll("input, button").forEach(ve=>{ve.disabled=!0});let ae=await Ie("Color",H);L.paletteBusy=!1,L.paletteNotice={type:ae?"success":"error",message:b(ae?"viewerPaletteSaved":"updateFailed")},ae&&z&&(L.palettePreview=z),q(),(z&&ae?J.querySelector(`[data-palette-preview="${z}"]`):J.querySelector("[data-palette-hex]"))?.focus({preventScroll:!0})}function X(H,z){let J=L.options&&L.options[H];return J&&J[3]!=null?J[3]:z}function ee(){let H=document.querySelector("[data-preview-stage]"),z=document.querySelector("[data-preview-pill='1']"),J=document.querySelector("[data-preview-pill='2']"),ae=document.querySelector("[data-preview-foot-l]"),fe=document.querySelector("[data-preview-foot-r]");if(!H||!z||!J||!L.options)return;let ve=Number(X("FontSize",32)),ge=Number(X("Opacity",92)),Se=Number(X("Speed",1)),xe="#"+String(e("Color")||X("Color","7DD3FC")).replace(/^#/,""),_e=String(e("FontFamily")||X("FontFamily","NotoSansTC")),ke=String(X("Layout","scroll")),De=Math.min(ve,36),qe=Math.max(0,Math.min(100,ge))/100,He=window.AdminThemes&&window.AdminThemes.activeStyles&&window.AdminThemes.activeStyles()||{},Ge=He.textStroke?Math.max(0,Math.min(6,Number(He.strokeWidth)||0)):0,Ze=/^#[0-9a-fA-F]{3,8}$/.test(String(He.strokeColor||""))?He.strokeColor:"#000000",nt=He.textShadow?Math.max(0,Math.min(40,Number(He.shadowBlur)||0)):0;z.style.fontSize=De+"px",z.style.color=xe,z.style.opacity=qe.toFixed(2),z.style.fontFamily=_e+", system-ui, sans-serif",z.style.webkitTextStroke=Ge?`${Ge}px ${Ze}`:"",z.style.paintOrder=Ge?"stroke fill":"",z.style.textShadow=nt?`0 0 ${nt}px ${xe}`:"none",J.style.fontSize=(De*.78).toFixed(0)+"px",J.style.opacity=(qe*.9).toFixed(2),J.style.fontFamily=_e+", system-ui, sans-serif",H.dataset.layout=ke,ae&&(ae.textContent=`${i(ke)} \xB7 ${ve}px \xB7 ${(+Se).toFixed(1)}\xD7`),fe&&(fe.textContent=b("displayOpacitySuffix",{n:Math.round(ge)}))}let ie=["Color","ViewerColorPicker","FontFamily"];function ce(H){ie.includes(H)&&window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh()}async function me(H,z){try{let J=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:H,enabled:!!z})});if(!J.ok)throw new Error("toggle "+J.status);Array.isArray(L.options[H])||(L.options[H]=[!1,"","",""]),L.options[H][0]=!!z,z||delete L.allowlistEdit[H],W(),ce(H),H==="ViewerColorPicker"?document.querySelector("[data-viewer-color-picker]")?.focus({preventScroll:!0}):document.querySelector(`[data-toggle-key="${H}"]`)?.focus({preventScroll:!0});let ae=s.find(ve=>ve.key===H),fe=H==="ViewerColorPicker"?b("viewerPaletteAllowPicker"):ae?b(ae.labelKey):H;window.showToast&&window.showToast(`${fe} ${b("settingsUpdated")}`,!0)}catch(J){console.warn("[admin-display] toggle failed:",J),window.showToast&&window.showToast(b("updateFailed"),!1),await Y(),W()}}async function Te(H,z,J){try{let ae=J;if(H==="Color"){let ve=String(ae).replace(/^#/,"");if(!/^[0-9A-Fa-f]{6}$/.test(ve)){window.showToast&&window.showToast(b("colorFormatError"),!1);return}ae=ve.toUpperCase()}else if(H==="Opacity"||H==="FontSize"||H==="Speed"){ae=H==="Speed"?parseFloat(ae):parseInt(ae,10);let ve=T[H];if(Number.isNaN(ae)||ve&&(ae<ve.min||ae>ve.max)){window.showToast&&window.showToast(`${H} ${ve.min}\u2013${ve.max}`,!1);return}}let fe=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:H,value:ae,index:z})});if(!fe.ok)throw new Error("update "+fe.status);Array.isArray(L.options[H])||(L.options[H]=[!1,"","",""]),L.options[H][z]=ae,Le(H),ee(),ce(H)}catch(ae){console.warn("[admin-display] update failed:",ae),window.showToast&&window.showToast(b("updateFailed"),!1)}}async function Ie(H,z){try{let J=await window.csrfFetch(`/admin/options/${encodeURIComponent(H)}/allowlist`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({allowlist:z})});if(!J.ok)throw new Error("allowlist "+J.status);let ae=await J.json().catch(()=>({}));ae&&Array.isArray(ae.option)?L.options[H]=ae.option:Array.isArray(L.options[H])&&(L.options[H][1]=z.slice()),Le(H),ee(),ce(H);let fe=y(H).length||0,ve=H==="Color"?b("settingsUpdated"):z.length>0?b("displayAllowlistToastPartial",{key:H,n:z.length,total:fe}):b("displayAllowlistToastAll",{key:H});return H!=="Color"&&window.showToast&&window.showToast(ve,!0),!0}catch(J){return console.warn("[admin-display] allowlist failed:",J),H!=="Color"&&window.showToast&&window.showToast(b("updateFailed"),!1),!1}}function Le(H){let z=document.querySelector(`#${c} [data-row-key="${H}"]`);if(!z||!L.options)return;let J=s.find(ge=>ge.key===H);if(!J)return;let ae=L.options[H]||[!1,"","",""],fe=ae[3],ve=z.querySelector("[data-row-badges]");if(ve&&(ve.innerHTML=a(J)),g(H)||J.kind==="theme"){let ge=z.querySelector("[data-picker-host]");ge&&(ge.innerHTML=I(J,ae));return}if(H==="FontSize"){z.querySelectorAll(`[data-chip-key="${H}"]`).forEach(Se=>{let xe=String(Se.getAttribute("data-chip-value"))===String(fe??"");Se.classList.toggle("is-active",xe),Se.setAttribute("aria-pressed",xe?"true":"false")});let ge=z.querySelector("[data-band-host]");ge&&!ge.contains(document.activeElement)&&(ge.innerHTML=U(J,ae))}if(J.kind==="slider"){let ge=T[H],Se=Number(fe??ge.min),xe=(Se-ge.min)/Math.max(1e-6,ge.max-ge.min)*100,_e=z.querySelector(".admin-dsp2-slider-fill"),ke=z.querySelector(".admin-dsp2-slider-thumb");_e&&(_e.style.width=xe.toFixed(2)+"%"),ke&&(ke.style.left=`calc(${xe.toFixed(2)}% - 8px)`);let De=z.querySelector(".admin-dsp2-range");De&&document.activeElement!==De&&(De.value=String(Se));let qe=z.querySelector(".admin-dsp2-num");qe&&document.activeElement!==qe&&(qe.value=String(Se));let He=z.querySelector("[data-band-host]");He&&!He.contains(document.activeElement)&&(He.innerHTML=U(J,ae))}}async function Y(){try{let H=await fetch("/get_settings",{credentials:"same-origin"});if(!H.ok)throw new Error(H.status);L.options=await H.json()}catch(H){console.warn("[admin-display] /get_settings failed:",H),L.options=L.options||{}}}async function te(){try{let H=await fetch("/fonts",{credentials:"same-origin"});if(!H.ok)throw new Error(H.status);let z=await H.json();L.fonts=Array.isArray(z)?z:z.fonts||[],window.AdminThemes?.setFontOptions?.(L.fonts)}catch{L.fonts=["NotoSansTC","Inter"]}}function de(){if(!L.options){window.showToast&&window.showToast(b("loading"),!1);return}let H={exported_at:new Date().toISOString(),app_version:window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",options:L.options},z=new Blob([JSON.stringify(H,null,2)],{type:"application/json"}),J=URL.createObjectURL(z),ae=document.createElement("a");ae.href=J,ae.download=`danmu-display-settings-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(ae),ae.click(),document.body.removeChild(ae),URL.revokeObjectURL(J),window.showToast&&window.showToast(b("displayExportDone"),!0)}let re=["Opacity","FontSize","Speed","Color","FontFamily","Layout"],pe=["Color","FontFamily","Layout"];function ue(){let H=window.DANMU_CONFIG?.settingDefaults||{},z=window.DANMU_CONFIG?.settingRanges||{},J=[];for(let ae of re){let fe=H[ae];if(!Array.isArray(fe)||fe.length<4)return null;if(J.push({url:"/admin/Set",body:{key:ae,enabled:!!fe[0]}}),pe.includes(ae)){if(fe[3]!==""&&fe[3]!=null){let ve=ae==="Color"?String(fe[3]).replace(/^#/,"").toUpperCase():fe[3];J.push({url:"/admin/update",body:{type:ae,value:ve,index:3}})}}else{let ve=z[ae];if(!ve)return null;let ge=Se=>Math.min(ve.max,Math.max(ve.min,Number(Se)));J.push({url:"/admin/update",body:{type:ae,value:ve.min,index:1}}),J.push({url:"/admin/update",body:{type:ae,value:ve.max,index:2}}),J.push({url:"/admin/update",body:{type:ae,value:ge(fe[3]),index:3}})}}return J}async function be(){if(!await window.HudConfirm?.open({icon:"\u21A9",title:b("displayRevertConfirmTitle"),subtitle:b("cfmSubRevertDefaults"),severity:"danger",body:b("displayRevertConfirm"),confirmLabel:b("displayDeployRevert")}))return;let z=!1;try{let J=ue();if(!J)throw new Error("server defaults unavailable");for(let ae of J){let fe=await window.csrfFetch(ae.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ae.body)});if(!fe||!fe.ok)throw new Error(`${ae.url} ${fe?fe.status:"?"}`)}}catch(J){z=!0,console.warn("[admin-display] revert failed:",J)}await Y(),W(),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh(),window.showToast&&window.showToast(b(z?"updateFailed":"displayRevertDone"),!z)}function Ee(H){H.addEventListener("click",z=>{let J=z.target.closest("[data-palette-preview]");if(J){j(J.dataset.palettePreview);return}let ae=z.target.closest("[data-palette-remove]");if(ae){let _e=R();if(_e.length>1){let ke=_e.filter(De=>De!==ae.dataset.paletteRemove);K(ke,ke.includes(L.palettePreview)?L.palettePreview:ke[0])}return}if(z.target.closest("[data-palette-add]")){let _e=H.querySelector("[data-palette-hex]"),ke=String(_e.value).trim().replace(/^#/,"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(ke)){L.paletteInvalid=!0,_e.setAttribute("aria-invalid","true"),S(b("colorFormatError"));return}let De=R();if(De.includes("#"+ke)){S(b("viewerPaletteDuplicate"));return}De.length<64&&K([...De,"#"+ke],"#"+ke);return}let fe=z.target.closest("[data-toggle-key]");if(fe){let _e=fe.getAttribute("data-toggle-key"),ke=!!(L.options[_e]||[])[0];me(_e,!ke);return}let ve=z.target.closest("[data-theme-opt]");if(ve){let _e=ve.closest("[data-theme-seg]");_e&&window.AdminThemes&&window.AdminThemes.setSeg&&window.AdminThemes.setSeg(_e.getAttribute("data-theme-seg"),ve.getAttribute("data-theme-opt"));return}let ge=z.target.closest("[data-allow-action]");if(ge){let _e=ge.getAttribute("data-allow-action"),ke=ge.getAttribute("data-allow-key");if(!ke)return;if(_e==="edit"){let De=u(ke).map(qe=>d(ke,qe));L.allowlistEdit[ke]=new Set(De.length?De:y(ke)),Le(ke);return}if(_e==="cancel"){delete L.allowlistEdit[ke],Le(ke);return}if(_e==="clear"){delete L.allowlistEdit[ke],Ie(ke,[]);return}if(_e==="apply"){let De=L.allowlistEdit[ke]||new Set,qe=y(ke),He=Array.from(De),Ge=qe.length>0&&He.length===qe.length&&qe.every(Ze=>De.has(Ze));delete L.allowlistEdit[ke],Ie(ke,Ge?[]:He);return}}let Se=z.target.closest("[data-allow-key][data-allow-value]");if(Se){let _e=Se.getAttribute("data-allow-key"),ke=L.allowlistEdit[_e];if(ke){let De=d(_e,Se.getAttribute("data-allow-value"));ke.has(De)?ke.delete(De):ke.add(De),Le(_e)}return}let xe=z.target.closest("[data-chip-key]");if(xe){let _e=xe.getAttribute("data-chip-key"),ke=xe.getAttribute("data-chip-value");H.querySelectorAll(`[data-chip-key="${_e}"]`).forEach(De=>De.classList.remove("is-active")),xe.classList.add("is-active"),Te(_e,3,ke);return}if(z.target.closest("#dsp2-revert")){be();return}if(z.target.closest("#dsp2-export")){de();return}}),H.addEventListener("keydown",z=>{z.key==="Enter"&&z.target.matches("[data-palette-hex]")&&!z.isComposing&&(z.preventDefault(),H.querySelector("[data-palette-add]")?.click())}),H.addEventListener("change",z=>{let J=z.target;if(!J)return;if(J.matches("[data-viewer-color-picker]")){J.disabled=!0,me("ViewerColorPicker",J.checked);return}if(J.closest("[data-vi-toggle]")){Oe({enabled:J.checked});return}if(J.closest("[data-vi-ext]")){let Se=Array.from(H.querySelectorAll("[data-vi-ext]")).filter(xe=>xe.checked).map(xe=>xe.getAttribute("data-vi-ext"));Oe({extensions:Se});return}if(J.id==="viewer-images-hosts"){Oe({hosts:J.value.split(/[\s,]+/).filter(Boolean)});return}if(J.classList&&J.classList.contains("admin-dsp2-range")){Te(J.getAttribute("data-range-key"),3,J.value);return}let ae=J.getAttribute("data-num-key");if(!ae)return;let fe=J.getAttribute("data-num-index");if(fe==="step"){A(ae,J.value);let Se=J.closest("[data-row-key]"),xe=s.find(ke=>ke.key===ae),_e=Se&&Se.querySelector("[data-band-host]");_e&&xe&&(_e.innerHTML=U(xe,L.options[ae]||[])),Le(ae);return}let ve=parseInt(fe,10);if(Number.isNaN(ve))return;let ge=J.value;ae==="Color"&&(ge=String(ge).replace(/^#/,"").toUpperCase()),Te(ae,ve,ge)}),H.addEventListener("input",z=>{let J=z.target;if(J){if(J.matches("[data-palette-picker]")){L.paletteDraft=J.value.toUpperCase(),L.paletteInvalid=!1;let ae=H.querySelector("[data-palette-hex]");ae.value=L.paletteDraft,ae.removeAttribute("aria-invalid"),S("","success"),j(L.paletteDraft);return}if(J.matches("[data-palette-hex]")){L.paletteDraft=J.value,L.paletteInvalid=!1;let ae=J.value.replace(/^#/,"");J.removeAttribute("aria-invalid"),S("","success"),/^[0-9a-fA-F]{6}$/.test(ae)&&(H.querySelector("[data-palette-picker]").value="#"+ae,j("#"+ae));return}if(J.classList&&J.classList.contains("admin-dsp2-range")){let ae=J.getAttribute("data-range-key"),fe=T[ae],ve=Number(J.value),ge=(ve-fe.min)/Math.max(1e-6,fe.max-fe.min)*100,Se=J.closest("[data-row-key]");if(Se){let xe=Se.querySelector(".admin-dsp2-slider-fill"),_e=Se.querySelector(".admin-dsp2-slider-thumb");xe&&(xe.style.width=ge.toFixed(2)+"%"),_e&&(_e.style.left=`calc(${ge.toFixed(2)}% - 8px)`);let ke=Se.querySelector(".admin-dsp2-num");ke&&(ke.value=String(ve))}Array.isArray(L.options[ae])&&(L.options[ae][3]=ve),ee();return}if(J.classList&&J.classList.contains("admin-dsp2-num")){let ae=J.getAttribute("data-num-key"),fe=parseInt(J.getAttribute("data-num-index"),10);if(Number.isNaN(fe)||!Array.isArray(L.options[ae]))return;L.options[ae][fe]=J.type==="number"?Number(J.value):J.value,ee()}}})}function Ce(H){H.addEventListener("click",z=>{let J=z.target.closest("[data-dl-step]");if(J){let fe=J.closest("[data-dl-stepper]");if(!fe)return;let ve=fe.getAttribute("data-dl-stepper"),ge=Number(Ne[ve]??0);je(ve,ge+Number(J.getAttribute("data-dl-step")));return}let ae=z.target.closest("[data-dl-opt]");if(ae){let fe=ae.closest("[data-dl-seg]");if(!fe)return;let ve=fe.getAttribute("data-dl-seg"),ge=ae.getAttribute("data-dl-opt");je(ve,["safe_area","poll_vote_opacity"].indexOf(ve)!==-1?Number(ge):ge)}}),H.addEventListener("change",z=>{let J=z.target.closest("[data-dl-toggle]");if(J){je(J.getAttribute("data-dl-toggle"),J.checked);return}let ae=z.target.closest("[data-dl-range]");ae&&je(ae.getAttribute("data-dl-range"),Number(ae.value))}),H.addEventListener("input",z=>{let J=z.target.closest("[data-dl-range]");if(!J)return;let ae=J.getAttribute("data-dl-range"),fe=H.querySelector(`[data-dl-value="${ae}"]`);fe&&(fe.textContent=J.value+"%")})}let Fe=null,Me=null,Be={},Q=0,se="",le=H=>(H&&H.hosts||[]).join(`
`);function G(){return Object.assign({},Fe||{},Me||{},Be)}function Z(){let H=document.getElementById(c);if(!H||!Fe)return;let z=G(),J=H.querySelector("[data-vi-toggle]");J&&(J.checked=!!z.enabled),ne(H,!!z.enabled);let ae=H.querySelector("#viewer-images-hosts"),fe=Me&&"hosts"in Me||"hosts"in Be;ae&&!fe&&document.activeElement!==ae&&ae.value===se&&(ae.value=le(Fe),se=ae.value);let ve=z.extensions||[];H.querySelectorAll("[data-vi-ext]").forEach(ge=>{ge.checked=ve.indexOf(ge.getAttribute("data-vi-ext"))!==-1})}function ne(H,z){H.querySelectorAll("[data-vi-row]").forEach(J=>{J.style.display=z?"":"none"})}async function he(H){try{let z=await H(),J=null;try{J=await z.json()}catch{J=null}return{ok:!!(z.ok&&J),body:J}}catch(z){return console.warn("[admin-display] viewer-images request failed:",z),{ok:!1,body:null}}}async function $e(){let H=Q,z=await he(()=>fetch("/admin/viewer-images",{credentials:"same-origin"})),J=!Me&&!Object.keys(Be).length;z.ok&&J&&H===Q&&(Fe=z.body,Z())}function Pe(H){let z=H&&H.code;return z==="invalid_host"?b("viErrInvalidHost",{host:String(H.detail||"")}):z==="too_many_hosts"?b("viErrTooManyHosts",{max:H.max}):b("updateFailed")}function Oe(H){Q+=1;let z=document.getElementById("viewer-images-hosts");if("hosts"in H&&z&&(se=z.value),"enabled"in H){let J=document.getElementById(c);J&&ne(J,!!H.enabled)}Object.assign(Be,H),Me||Ke()}async function Ke(){if(Me||!Object.keys(Be).length)return;let H=Be;Be={},Me=H;let z=await he(()=>window.csrfFetch("/admin/viewer-images",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(H)}));if(Me=null,z.ok){Fe=z.body,Z(),Ke();return}let J=Be;Be={},window.showToast&&window.showToast(Pe(z.body),!1),("hosts"in H||"hosts"in J)&&(se=null),Z(),$e()}let Ne={};function Re(){let H=document.getElementById(v);H&&Object.entries(Ne).forEach(([z,J])=>{let ae=H.querySelector(`[data-dl-value="${z}"]`);ae&&(ae.textContent=z==="max_tracks"?Number(J)===0?b("dlMaxTracksAuto"):String(J):String(J)+"%");let fe=H.querySelector(`[data-dl-range="${z}"]`);fe&&document.activeElement!==fe&&(fe.value=String(J));let ve=H.querySelector(`[data-dl-toggle="${z}"]`);ve&&(ve.checked=!!J);let ge=H.querySelector(`[data-dl-seg="${z}"]`);ge&&ge.querySelectorAll("[data-dl-opt]").forEach(Se=>{let xe=Se.getAttribute("data-dl-opt")===String(J);Se.classList.toggle("is-active",xe),Se.setAttribute("aria-pressed",xe?"true":"false")})})}async function Ae(){try{let H=await fetch("/admin/display-layer",{credentials:"same-origin"});if(!H.ok)throw new Error("HTTP "+H.status);Ne=await H.json(),Re()}catch(H){let z=document.getElementById(v);z&&delete z.dataset.loaded,console.warn("[admin-display] display-layer fetch failed:",H)}}async function je(H,z){let J=Ne[H];Ne[H]=z,Re();try{let ae=await window.csrfFetch("/admin/display-layer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[H]:z})});if(!ae.ok)throw new Error("display-layer "+ae.status);Ne=await ae.json(),Re()}catch(ae){Ne[H]=J,Re(),console.warn("[admin-display] display-layer update failed:",ae),window.showToast&&window.showToast(b("updateFailed"),!1)}}let Ue=!1;async function Ve(){let H=document.getElementById("sec-viewer-config-limits");if(!H||Ue)return;Ue=!0;let z=(J,ae)=>{let fe=H.querySelector(J);fe&&(fe.textContent=ae==null?"\u2014":String(ae))};try{let J=await fetch("/admin/metrics",{credentials:"same-origin"});if(!J.ok)return;let ae=await J.json(),fe=ae.rate_limits&&ae.rate_limits.fire||{},ve=ae.rate_limits&&ae.rate_limits.totals||{},ge=Math.max(1,(ae.server_time||0)-(ae.server_started_at||0)),Se=(fe.hits||0)/ge;z("[data-vc-avg-rate]",Se.toFixed(2)+"/s"),z("[data-vc-throttled]",fe.violations||0),z("[data-vc-blocked]",ve.locked_sources||0)}catch{}finally{Ue=!1}}function ze(){N.forEach(H=>{let z=document.getElementById(H);z&&z.setAttribute("data-admin-ui-replaced","1")})}function Je(){let H=null;_.forEach(z=>{let J=document.getElementById(z);J&&(H&&H.parentElement===J.parentElement&&H.nextElementSibling!==J&&H.after(J),H=J)})}let We=null;function Ye(){let H=window.ServerI18n&&window.ServerI18n.currentLang;if(!H||H===We)return;let z=We===null;if(We=H,z)return;let J=document.createElement("div"),ae=document.getElementById(c);ae&&(J.innerHTML=l(),ae.replaceChildren(...J.firstElementChild.childNodes),W(),se="",Z());let fe=document.getElementById(v);if(fe){let ve=fe.open;J.innerHTML=t(),fe.replaceChildren(...J.firstElementChild.childNodes),fe.open=ve,Re()}}function Qe(){if(document.getElementById(p))return;let H=document.getElementById("settings-grid");if(!H)return;function z(ae,fe,ve,ge,Se,xe){let _e=xe?"var(--color-crimson, #f87171)":"var(--color-text-strong)";return'<div class="admin-vc-limit-row"><div class="admin-vc-limit-row__label"><div class="admin-vc-limit-row__zh">'+ae+'</div></div><div class="admin-vc-limit-row__value" style="color:'+_e+'">'+ve+'<span class="admin-vc-limit-row__unit">'+(ge||"")+"</span></div>"+(Se?'<div class="admin-vc-limit-row__hint">'+Se+"</div>":"")+"</div>"}let J=document.createElement("details");J.id=p,J.className="admin-dsp2-fold lg:col-span-2",J.innerHTML='<summary class="admin-ui-page-title">'+x(b("displayContentLimitsTitle"))+'</summary><div class="admin-vc-limits-grid"><div class="admin-vc-limit-card">'+z(x(b("displayMsgLenLabel")),"","<span data-vc-msg-len>100</span>",x(b("displayMsgLenUnit")),x(b("displayMsgLenHint")))+z(x(b("displayNickLenLabel")),"","<span data-vc-nick-len>12</span>",x(b("displayNickLenUnit")),x(b("displayNickLenHint")))+z(x(b("displayDedupLabel")),"",x(b("displayDedupValue")),"",x(b("displayDedupHint")))+z(x(b("displayProfanityLabel")),"",x(b("displayProfanityDefaultValue")),"",x(b("displayProfanityHint")))+'</div><div class="admin-vc-limit-status"><span class="admin-vc-limit-status__label">'+x(b("displayStatSinceStart"))+'</span><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+x(b("displayStatAvgRate"))+'</span><span class="admin-vc-limit-status__metric-val" data-vc-avg-rate>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+x(b("displayStatThrottled"))+'</span><span class="admin-vc-limit-status__metric-val is-amber" data-vc-throttled>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+x(b("displayStatLockedNow"))+'</span><span class="admin-vc-limit-status__metric-val is-crimson" data-vc-blocked>\u2014</span></div><span class="admin-vc-limit-status__spacer"></span><a href="#/history/audit" class="admin-vc-limit-status__detail">'+x(b("displayAuditLogLink"))+"</a></div></div>",H.appendChild(J),Je()}let Xe=!1;function et(H){let z=document.getElementById("settings-grid");if(!z)return;let J=H==="viewer"&&!Xe;if(Xe=H==="viewer",!(!Xe&&H!=="overlay")){if(Ye(),document.getElementById(v)||(z.insertAdjacentHTML("beforeend",t()),Ce(document.getElementById(v))),H==="overlay"){let ae=document.getElementById(v);ae.dataset.loaded||(ae.dataset.loaded="1",Ae());return}!J&&document.getElementById(c)||(document.getElementById(c)||(z.insertAdjacentHTML("beforeend",l()),Ee(document.getElementById(c)),Qe(),ze(),$e()),document.getElementById("sec-themes")?window.AdminThemes?.refresh():window.AdminThemes?.init(),Je(),Ve(),Promise.all([Y(),te()]).then(W))}}function tt(){if(!window.DANMU_CONFIG?.session?.logged_in)return;document.addEventListener("admin-route-mount",({detail:z})=>et(z.route)),document.addEventListener("admin-undo-applied",({detail:z})=>{let J=z&&z.area;J==="style"?Promise.all([Y(),te()]).then(W):J==="viewer-images"?$e():J==="display-layer"&&Ae()}),document.addEventListener("admin-themes-changed",()=>{Le("stroke"),Le("shadow"),Le("Color"),Le("FontFamily"),ee()});let H=document.querySelector(".admin-dash-grid");document.getElementById("settings-grid")&&et(H?.dataset.activeRoute||"viewer")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",tt):tt()})()});var Ct=we(()=>{(function(){"use strict";let c=window.AdminUtils.escapeHtml;function v(){return`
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
                `}window.AdminShell={html:v}})()});var Bt=we(()=>{document.addEventListener("DOMContentLoaded",()=>{function c(){let g=document.querySelector('meta[name="csrf-token"]');return g&&g.content||""}let p=(window.DANMU_CONFIG||{}).session||{logged_in:!1};function _(g,u={}){let y={credentials:"same-origin",...u},d=new Headers(u.headers||{});return d.set("X-CSRF-Token",c()),y.headers=d,fetch(g,y)}window.csrfFetch=_;let N=5e3,x={at:0,data:null,promise:null};function F(){return x.data&&Date.now()-x.at<N}function T(){return F()?Promise.resolve(x.data):(x.promise||(x.promise=fetch("/admin/bootstrap",{credentials:"same-origin"}).then(g=>g.ok?g.json():null).then(g=>(g&&(x.data=g,x.at=Date.now()),x.promise=null,g)).catch(()=>(x.promise=null,null))),x.promise)}function M(g){if(!F())return null;let u=x.data[g];return u&&typeof u=="object"&&"_error"in u?null:u}window.__danmuAdminBootstrap={prime:T,get:M},T();let B={};var $=window.AdminUtils.escapeHtml;window.AdminBootstrap={primeBootstrap:T,bootstrapSection:M};async function w(){try{let g=await fetch("/get_settings",{method:"GET",credentials:"same-origin"});if(!g.ok)throw new Error("get_settings "+g.status);B=await g.json()}catch(g){console.error("Get settings failed:",g),showToast(ServerI18n.t("getSettingsFailed"),!1)}}let b=document.getElementById("app-container"),P=(g,u=500)=>"requestIdleCallback"in window?window.requestIdleCallback(g,{timeout:u}):setTimeout(g,u);window.__adminCtx=window.__adminCtx||{},window.__adminCtx.appContainer=b,window.__adminCtx.getSettings=()=>B;function E(){b&&(b.innerHTML=`
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">${$(ServerI18n.t("adminLoginSignIn"))}</button>
        </form>
      </div></div>`)}function A(){window.AdminLogin&&typeof window.AdminLogin.render=="function"?window.AdminLogin.render():E()}function L(){b.innerHTML=window.AdminShell.html(),window.AdminEffects?.renderPage(document.getElementById("settings-grid"),B),O(),P(()=>window.AdminEffects?.init()),document.dispatchEvent(new CustomEvent("admin-panel-rendered")),window.AdminRouter.syncSectionLayout(),window.AdminRouter.init(),setTimeout(()=>{window.AdminDashboard?.refreshSidebarBadges?.()},3e3)}function O(){window.ServerI18n&&typeof window.ServerI18n.bindLanguageSelector=="function"&&window.ServerI18n.bindLanguageSelector();let g=document.querySelector("[data-open-help]");g&&g.addEventListener("click",()=>{window.AdminHelp&&window.AdminHelp.toggle()});let u=document.querySelector("[data-open-palette]");if(u){let d=()=>{window.AdminCommandPalette&&window.AdminCommandPalette.open()};u.addEventListener("click",d),u.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),d())})}let y=document.getElementById("logoutButton");y&&y.addEventListener("click",async()=>{try{let d=await _("/logout",{method:"POST"});d.redirected&&(window.location.href=d.url),showToast(ServerI18n.t("logoutSuccess"))}catch(d){console.error("Logout Failed:",d),showToast(ServerI18n.t("logoutFailed"),!1)}})}async function k(){if(p.logged_in){try{sessionStorage.removeItem("admin_login_attempts")}catch{}await w(),L()}else A();window.ServerI18n&&typeof ServerI18n.updateUI=="function"&&ServerI18n.updateUI()}k()},{once:!0})});var Ft=we(()=>{(function(){"use strict";let _=t=>t.ok?t.json():Promise.reject(new Error("HTTP "+t.status)),N=t=>fetch(t,{credentials:"same-origin"}).then(_),x=[{id:"style",labelKey:"undoAreaStyle",match:(t,s)=>t==="POST"&&(s==="/admin/Set"||s==="/admin/update"||/^\/admin\/options\/[^/]+\/allowlist$/.test(s)),snapshot:()=>N("/get_settings"),restore:(t,s)=>s("/admin/settings/restore","POST",t)},{id:"viewer-images",labelKey:"undoAreaViewerImages",match:(t,s)=>t==="PATCH"&&s==="/admin/viewer-images",snapshot:()=>N("/admin/viewer-images").then(t=>({enabled:t.enabled,hosts:t.hosts,extensions:t.extensions})),restore:(t,s)=>s("/admin/viewer-images","PATCH",t)},{id:"display-layer",labelKey:"undoAreaDisplayLayer",match:(t,s)=>t==="PATCH"&&s==="/admin/display-layer",snapshot:()=>N("/admin/display-layer"),restore:(t,s)=>s("/admin/display-layer","PATCH",t)},{id:"theme",labelKey:"undoAreaTheme",match:(t,s)=>t==="POST"&&s==="/admin/themes/active",snapshot:()=>N("/admin/themes").then(t=>({name:t.active})),restore:(t,s)=>s("/admin/themes/active","POST",t),after:()=>document.dispatchEvent(new CustomEvent("admin-themes-changed"))}],F=[],T=!1,M=null,B=null,$=0;function w(t){try{return new URL(t,window.location.origin).pathname}catch{return""}}function b(t,s){let i=String(t||"GET").toUpperCase(),r=w(s);return x.find(m=>m.match(i,r))||null}function P(t,s,i){return!!t&&t.domain.id===s&&i-t.at<2e3}function E(t,s){let i=Date.now(),r=F[F.length-1];P(r,t.id,i)?r.at=i:(F.push({domain:t,snapshot:s,at:i}),F.length>20&&F.shift()),k(ServerI18n.t("undoChanged",{area:ServerI18n.t(t.labelKey)}))}function A(t,s,i){return M(t,{method:s,headers:{"Content-Type":"application/json"},body:JSON.stringify(i)}).then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r})}function L(t){document.dispatchEvent(new CustomEvent("admin-undo-applied",{detail:{area:t.id}})),t.after?.()}async function O(){let t=F.pop();if(!t)return window.showToast?.(ServerI18n.t("undoNothing"),!0),!1;let s=ServerI18n.t(t.domain.labelKey);T=!0;try{return await t.domain.restore(t.snapshot,A),L(t.domain),g(),window.showToast?.(ServerI18n.t("undoDone",{area:s}),!0),!0}catch{return F.push(t),window.showToast?.(ServerI18n.t("undoFailed",{area:s}),!1),!1}finally{T=!1}}function k(t){B||(B=document.createElement("div"),B.className="admin-undo-bar",B.setAttribute("role","status"),B.setAttribute("aria-live","polite"),B.innerHTML='<span class="admin-undo-bar-text"></span><button type="button" class="admin-undo-bar-btn"></button>',B.querySelector("button").addEventListener("click",()=>O()),document.body.appendChild(B)),B.querySelector(".admin-undo-bar-text").textContent=t;let s=B.querySelector("button");s.textContent=ServerI18n.t("undoAction"),s.setAttribute("aria-keyshortcuts","Meta+Z Control+Z"),B.hidden=!1,clearTimeout($),$=setTimeout(g,6e3)}function g(){clearTimeout($),B&&(B.hidden=!0)}function u(t){if(!t)return!1;if(t.isContentEditable)return!0;let s=t.tagName;return s==="TEXTAREA"||s==="SELECT"?!0:s!=="INPUT"?!1:!["checkbox","radio","button","submit","range","color"].includes(t.type)}function y(){return[...document.querySelectorAll('.admin-hud-modal[role="dialog"], [role="dialog"][aria-modal="true"]')].some(t=>t.getClientRects().length>0)}function d(t){t.key!=="z"&&t.key!=="Z"||!(t.metaKey||t.ctrlKey)||t.shiftKey||t.altKey||u(t.target)||y()||(t.preventDefault(),O())}function l(){M||typeof window.csrfFetch!="function"||(M=window.csrfFetch,window.csrfFetch=async function(t,s){let i=T?null:b(s&&s.method,t);if(!i)return M.apply(this,arguments);let r=null;try{r=await i.snapshot()}catch{}let m=await M.apply(this,arguments);return m&&m.ok&&r&&E(i,r),m},document.addEventListener("keydown",d))}window.AdminUndo={undo:O,domainFor:b,shouldCoalesce:P,size:()=>F.length},document.readyState==="complete"?l():(document.addEventListener("DOMContentLoaded",l),window.addEventListener("load",l))})()});var Dt=we(()=>{(function(){"use strict";var c=null,v=null;function p($){return window.csrfFetch("/admin/poll/"+$,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:v})})}async function _(){var $=(document.getElementById("pollQuestion")?.value||"").trim(),w=document.querySelectorAll(".poll-option-input"),b=Array.from(w).map(function(A){return A.value.trim()}).filter(Boolean);if(!$){window.showToast(ServerI18n.t("pollEnterQuestion"),!1);return}if(b.length<2){window.showToast(ServerI18n.t("pollMinOptions"),!1);return}try{var P=await window.csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:$,options:b})}),E=await P.json();if(!P.ok){window.showToast(E.error||ServerI18n.t("pollCreateFailed"),!1);return}window.showToast(ServerI18n.t("pollCreated"),!0),M(E),F()}catch{window.showToast(ServerI18n.t("pollCreateFailed"),!1)}}async function N(){try{var $=await p("end"),w=await $.json();if(!$.ok){window.showToast(w.error||ServerI18n.t("pollEndFailed"),!1);return}window.showToast(ServerI18n.t("pollEnded"),!0),M(w),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollEndFailed"),!1)}}async function x(){try{var $=await p("reset"),w=await $.json();if(!$.ok){window.showToast(w.error||ServerI18n.t("pollResetFailed"),!1);return}window.showToast(ServerI18n.t("pollResetDone"),!0),M(w),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollResetFailed"),!1)}}function F(){c&&(clearInterval(c),c=null);var $=async function(){try{var w=await fetch("/admin/poll/status",{credentials:"same-origin"});if(w.ok){var b=await w.json(),P=document.getElementById("sec-polls");b.active&&P&&P.dispatchEvent(new CustomEvent("admin-poll-active",{detail:b})),P?.dataset.pollView==="builder"&&M(b),(b.state!=="active"||P?.dataset.pollView==="live")&&c&&(clearInterval(c),c=null)}}catch{}};$(),c=setInterval($,2e3)}function T(){var $=window.AdminEmpty.renderCustom({icon:"\u22B7",title:ServerI18n.t("pollEmptyTitle"),desc:ServerI18n.t("pollEmptyDesc"),actionLabel:ServerI18n.t("pollEmptyAction"),action:function(){var w=document.querySelector('#sec-polls [data-poll-action="add"]');w&&w.click()},extra:`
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
      </div>`});return $.dataset.emptyKind="poll",$}function M($){v=$?.poll_id??null;var w=document.getElementById("pollStatusDisplay");if(w){if(w.textContent="",!$||$.state==="idle"){w.appendChild(T());return}var b=$.total_votes||0,P=Math.max(1,...$.options.map(function(u){return u.count})),E=document.createElement("div");E.className="admin-poll-status-card";var A=document.createElement("div");A.className="admin-poll-status-header";var L=document.createElement("span");L.className="admin-poll-status-dot"+($.state==="active"?" is-active":" is-ended"),A.appendChild(L);var O=document.createElement("span");O.className="admin-poll-status-question",O.textContent=$.question||"",A.appendChild(O);var k=document.createElement("span");k.className="admin-poll-status-state",k.textContent=$.state,A.appendChild(k),E.appendChild(A),$.options.forEach(function(u){var y=document.createElement("div");y.className="admin-poll-status-row";var d=document.createElement("div");d.className="admin-poll-status-label";var l=document.createElement("span"),t=document.createElement("b");t.textContent=u.key+".",l.appendChild(t),l.appendChild(document.createTextNode(" "+u.text));var s=document.createElement("span");s.textContent=u.count+" ("+u.percentage+"%)",d.appendChild(l),d.appendChild(s);var i=document.createElement("div");i.className="admin-poll-status-bar";var r=document.createElement("div");r.className="admin-poll-status-bar-fill",r.style.width=u.count/P*100+"%",i.appendChild(r),y.appendChild(d),y.appendChild(i),E.appendChild(y)});var g=document.createElement("div");g.className="admin-poll-status-footer",g.textContent=ServerI18n.t("pollTotalVotes").replace("{0}",b),E.appendChild(g),w.appendChild(E)}}function B(){var $=document.getElementById("sec-polls");if($&&$.dataset.pollLegacyBound!=="1"){$.dataset.pollLegacyBound="1";var w=document.getElementById("pollCreateBtn");w&&w.addEventListener("click",_);var b=document.getElementById("pollEndBtn");b&&b.addEventListener("click",N);var P=document.getElementById("pollResetBtn");P&&P.addEventListener("click",x);var E=document.getElementById("pollAddOptionBtn");E&&E.addEventListener("click",function(){var O=document.getElementById("pollOptionsContainer");if(O){var k=O.querySelectorAll(".poll-option-input").length;if(k>=6){window.showToast(ServerI18n.t("maxPollOptions"),!1);return}var g=document.createElement("input");g.type="text",g.className="poll-option-input admin-ui-input",g.placeholder=String.fromCharCode(65+k)+". Option "+(k+1),g.maxLength=100,O.appendChild(g)}});var A=document.getElementById("pollRemoveOptionBtn");A&&A.addEventListener("click",function(){var O=document.getElementById("pollOptionsContainer");if(O){var k=O.querySelectorAll(".poll-option-input");if(k.length<=2){window.showToast(ServerI18n.t("minPollOptions"),!1);return}k[k.length-1].remove()}});var L=$;L&&(L.addEventListener("toggle",function(){L.open&&F()}),F()),window.addEventListener("beforeunload",function(){c&&(clearInterval(c),c=null)})}}document.addEventListener("admin-poll-ready",B),document.addEventListener("admin-panel-rendered",function(){B()}),document.addEventListener("DOMContentLoaded",function(){B()}),window.addEventListener("hashchange",function(){var $=window.location.hash||"";$.indexOf("/polls")!==-1&&B()})})()});var Mt=we(()=>{(function(){"use strict";var c="sec-timeline-export",v="danmu.adminHistoryExports.v1",p=10,_={rawText:!0,polls:!0,masked:!1,metadata:!1},N=[{k:"live",labelKey:"historyV2RangeLive",hours:null},{k:"1h",labelKey:"historyV2Range1h",hours:1},{k:"24h",labelKey:"historyV2Range24h",hours:24},{k:"today",labelKey:"sessionsBucketToday",hours:null},{k:"yest",labelKey:"sessionsBucketYesterday",hours:null},{k:"7d",labelKey:"historyV2Range7d",hours:168},{k:"custom",labelKey:"historyV2RangeCustom",hours:null}],x=[{k:"JSON",descKey:"historyV2FormatJsonDesc"},{k:"CSV",descKey:"historyV2FormatCsvDesc"},{k:"SRT",descKey:"historyV2FormatSrtDesc",badgeKey:"historyV2FormatSrtBadge"}],F={range:"24h",filters:Object.assign({},_),format:"JSON"};function T(){return document.getElementById(c)}function M(){try{return JSON.parse(localStorage.getItem(v)||"[]")}catch{return[]}}function B(e){try{localStorage.setItem(v,JSON.stringify(e.slice(0,p)))}catch{}}function $(e){var n=M();n.unshift(e),B(n)}function w(e){return e?e<1024?e+" B":e<1024*1024?(e/1024).toFixed(1)+" KB":(e/1024/1024).toFixed(1)+" MB":"0 B"}function b(e){try{var n=new Date(e),a=new Date,f=n.toDateString()===a.toDateString();if(f)return ServerI18n.t("historyV2TodayAt",{time:String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")});var I=new Date(a);return I.setDate(a.getDate()-1),n.toDateString()===I.toDateString()?ServerI18n.t("historyV2YesterdayAt",{time:String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")}):n.getMonth()+1+"-"+String(n.getDate()).padStart(2,"0")+" "+String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")}catch{return e||""}}function P(){var e=new URLSearchParams({format:F.format.toLowerCase()});if(Object.entries(F.filters).forEach(function([I,C]){e.set(I,C?"1":"0")}),F.range==="live")return e.set("range","live"),e;var n=new Date,a;if(F.range==="custom"){if(a=new Date(document.getElementById("histv2-from").value),n=new Date(document.getElementById("histv2-until").value),!(a<n))throw new Error(ServerI18n.t("historyV2InvalidRange"))}else if(F.range==="today"||F.range==="yest")a=new Date(n.getFullYear(),n.getMonth(),n.getDate()),F.range==="yest"&&(n=new Date(a),a.setDate(a.getDate()-1));else{var f=N.find(function(I){return I.k===F.range});a=new Date(n.getTime()-f.hours*36e5)}return e.set("since",a.toISOString()),e.set("until",n.toISOString()),e}async function E(e){var n=await fetch("/admin/history/selection?"+e,{credentials:"same-origin",cache:"no-store"});if(!n.ok){var a=await n.json().catch(function(){return{}});throw new Error(a.error&&a.error.startsWith("historyV2")?ServerI18n.t(a.error):"HTTP "+n.status)}return n}function A(e,n){var a=URL.createObjectURL(e),f=document.createElement("a");f.href=a,f.download=n,f.click(),URL.revokeObjectURL(a)}async function L(){var e=document.getElementById("histv2-go"),n=F.format;e.disabled=!0;try{var a=await E(P()),f=await a.blob(),I=Number(a.headers.get("X-Record-Count")),C="danmu-history-"+new Date().toISOString().replace(/[:.]/g,"-")+"."+n.toLowerCase();A(f,C),$({name:C,fmt:n,size:f.size,when:new Date().toISOString(),count:I}),O(),window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExported",{n:I}),!0)}catch(D){window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExportFailed",{msg:D.message}),!1)}finally{e.disabled=!1}}function O(){var e=document.getElementById("histv2-recent-list");if(e){var n=M();if(n.length===0){e.innerHTML='<div class="histv2-recent-empty">'+ServerI18n.t("historyV2RecentEmpty")+"</div>";return}e.innerHTML=n.map(function(a){return'<div class="histv2-recent-row"><span class="histv2-recent-fmt">'+a.fmt+'</span><div class="histv2-recent-meta"><div class="histv2-recent-name">'+k(a.name)+'</div><div class="histv2-recent-sub">admin \xB7 '+k(b(a.when))+" \xB7 "+w(a.size)+"</div></div></div>"}).join("")}}function k(e){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(e):e==null?"":String(e).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})}function g(){return N.map(function(e){var n=F.range===e.k;return'<button type="button" class="histv2-chip'+(n?" is-active":"")+'" data-histv2-range="'+e.k+'">'+k(ServerI18n.t(e.labelKey))+"</button>"}).join("")}function u(){var e=[{k:"rawText",labelKey:"historyV2ToggleRawText"},{k:"polls",labelKey:"historyV2TogglePolls"},{k:"masked",labelKey:"historyV2ToggleMasked"},{k:"metadata",labelKey:"historyV2ToggleMetadata"}];return e.map(function(n){var a=!!F.filters[n.k];return'<button type="button" class="histv2-toggle'+(a?" is-on":"")+'" aria-pressed="'+a+'" data-histv2-toggle="'+n.k+'"><span class="histv2-toggle-mark">'+(a?"\u2713":"\u25CB")+"</span><span>"+k(ServerI18n.t(n.labelKey))+"</span></button>"}).join("")}function y(){return x.map(function(e){var n=F.format===e.k;return'<button type="button" class="histv2-fmt'+(n?" is-selected":"")+'" data-histv2-fmt="'+e.k+'">'+(n?'<span class="histv2-fmt-check">\u2713</span>':"")+(e.badgeKey?'<span class="histv2-fmt-badge">'+k(ServerI18n.t(e.badgeKey))+"</span>":"")+'<div class="histv2-fmt-ext">'+e.k+'</div><div class="histv2-fmt-desc">'+k(ServerI18n.t(e.descKey))+"</div></button>"}).join("")}function d(){var e=T();e&&(e.innerHTML='<div class="histv2-grid"><div class="histv2-pane histv2-picker"><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepTime")+'</div><div class="histv2-chips" id="histv2-chips">'+g()+'</div><div id="histv2-custom" hidden><label>'+k(ServerI18n.t("historyV2From"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-from"></label> <label>'+k(ServerI18n.t("historyV2Until"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-until"></label></div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFilter")+'</div><div class="histv2-toggles" id="histv2-toggles">'+u()+'</div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFormat")+'</div><div class="histv2-formats" id="histv2-formats">'+y()+'</div><div class="histv2-actions"><button type="button" id="histv2-go" class="histv2-go">'+ServerI18n.t("historyV2GoButton")+'</button><span id="histv2-estimate" class="histv2-estimate" role="status"></span></div></div><div class="histv2-pane histv2-recent"><div class="histv2-recent-hd"><span class="histv2-recent-label">'+ServerI18n.t("historyV2RecentLabel")+'</span><span class="histv2-recent-period">'+ServerI18n.t("historyV2RecentPeriod")+'</span></div><div id="histv2-recent-list" class="histv2-recent-list"></div><div class="histv2-privacy"><div class="histv2-privacy-hd">'+ServerI18n.t("historyV2PrivacyTitle")+"</div>"+ServerI18n.t("historyV2PrivacyBody")+"</div></div></div>",e.addEventListener("click",l),e.addEventListener("input",o),document.getElementById("histv2-custom").hidden=F.range!=="custom",O(),o())}function l(e){var n=e.target.closest("[data-histv2-range]");if(n){F.range=n.dataset.histv2Range,document.getElementById("histv2-custom").hidden=F.range!=="custom",t(),o();return}var a=e.target.closest("[data-histv2-toggle]");if(a){var f=a.dataset.histv2Toggle;F.filters[f]=!F.filters[f],s(),o();return}var I=e.target.closest("[data-histv2-fmt]");if(I){F.format=I.dataset.histv2Fmt,i(),o();return}var C=e.target.closest("#histv2-go");if(C&&!C.disabled){L();return}}function t(){var e=document.getElementById("histv2-chips");e&&(e.innerHTML=g())}function s(){var e=document.getElementById("histv2-toggles");e&&(e.innerHTML=u())}function i(){var e=document.getElementById("histv2-formats");e&&(e.innerHTML=y())}var r=0,m;function o(){var e=++r,n=document.getElementById("histv2-estimate");n&&(clearTimeout(m),n.textContent="",m=setTimeout(async function(){try{var a=P();a.set("preview","1");var f=await E(a),I=await f.json();if(e!==r)return;n.textContent=I.count?ServerI18n.t("historyV2Coverage",{count:I.count,first:new Date(I.first).toLocaleString(),last:new Date(I.last).toLocaleString()}):ServerI18n.t("historyV2NoMatchingRecords")}catch(C){e===r&&(n.textContent=C.message)}},250))}document.addEventListener("admin-route-mount",({detail:e})=>{if(e.route!=="system"||e.leaf!=="backup"||T())return;let n=document.getElementById("admin-backup-v2-page");if(!n)return;let a=document.createElement("div");a.id=c,a.className="admin-ui-card lg:col-span-2 history-v2-section",n.after(a),d()}),window.AdminHistoryV2={refresh:o,state:F}})()});var Nt=we(()=>{(function(){"use strict";let c="admin-replay-bar";function v(){let _=document.getElementById(c);return _||(document.body?(_=document.createElement("div"),_.id=c,_.className="admin-replay-bar",_.hidden=!0,_.setAttribute("role","status"),_.setAttribute("aria-live","polite"),_.innerHTML='<span class="admin-replay-bar__dot" aria-hidden="true"></span><span class="admin-replay-bar__label">'+ServerI18n.t("replayBarLabel")+'</span><span id="replayProgress" class="admin-replay-bar__progress hidden"></span><span class="admin-replay-bar__spacer"></span><button type="button" id="replayPauseBtn" class="admin-ui-action admin-replay-control-action hidden">'+ServerI18n.t("pause")+'</button><button type="button" id="replayResumeBtn" class="admin-ui-action is-primary admin-replay-control-action hidden">'+ServerI18n.t("resume")+'</button><button type="button" id="replayStopBtn" class="admin-ui-action is-danger admin-replay-control-action hidden">'+ServerI18n.t("stop")+"</button>",document.body.insertBefore(_,document.body.firstChild),_):null)}function p(_){let N=v();N&&(N.hidden=!_)}window.AdminReplayBar={ensure:v,setActive:p},document.addEventListener("admin-panel-rendered",v)})()});var Pt=we(()=>{(function(){"use strict";let c=null;function v(b){window.AdminReplayBar&&window.AdminReplayBar.ensure();let P=document.getElementById("replayPauseBtn"),E=document.getElementById("replayResumeBtn"),A=document.getElementById("replayStopBtn"),L=document.getElementById("replayProgress"),O=(u,y)=>{u&&u.classList.toggle("hidden",!y)},k=b==="playing",g=b==="paused";O(P,k),O(E,g),O(A,k||g),O(L,k||g),!k&&!g&&L&&(L.textContent=""),window.AdminReplayBar&&window.AdminReplayBar.setActive(k||g)}function p(){c&&clearInterval(c),c=setInterval(async()=>{try{let b=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!b.ok)return;let P=await b.json(),E=document.getElementById("replayProgress");E&&(E.textContent=ServerI18n.t("replayingProgress").replace("{sent}",P.sent).replace("{total}",P.total)),v(P.state),P.state==="stopped"&&(clearInterval(c),c=null)}catch{}},500)}async function _(){try{await window.csrfFetch("/admin/replay/pause",{method:"POST"}),v("paused")}catch{window.showToast(window.ServerI18n.t("replayPauseFailed"),!1)}}async function N(){try{await window.csrfFetch("/admin/replay/resume",{method:"POST"}),v("playing")}catch{window.showToast(window.ServerI18n.t("replayResumeFailed"),!1)}}async function x(){try{await window.csrfFetch("/admin/replay/stop",{method:"POST"}),v("stopped"),c&&(clearInterval(c),c=null)}catch{window.showToast(window.ServerI18n.t("replayStopFailed"),!1)}}let F=null,T=null,M=0,B=null;function $(){[["replayPauseBtn",_],["replayResumeBtn",N],["replayStopBtn",x]].forEach(function([P,E]){let A=document.getElementById(P);A&&!A.dataset.replayCtrlsBound&&(A.addEventListener("click",E),A.dataset.replayCtrlsBound="1")})}async function w(){try{let b=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!b.ok)return;let P=await b.json();(P.state==="playing"||P.state==="paused")&&(v(P.state),p())}catch{}}window.AdminReplayControls={notifyStarted:function(){v("playing"),p()}},document.addEventListener("admin-panel-rendered",function(){$(),w()}),document.addEventListener("DOMContentLoaded",function(){setTimeout($,800)})})()});var Rt=we(()=>{(function(){"use strict";let c="sec-ratelimit",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(w){return String(w).replace(/[&<>"']/g,function(b){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[b]})},p=(w,b)=>ServerI18n.t(w,b),_=(w,b)=>{typeof showToast=="function"&&showToast(w,b)},N={viewer:{targets:["fire","fire_fingerprint","fire_global"],unitKey:"rlMaxMessages"},other:{targets:["api","admin","login","fire_admin"],unitKey:"rlMaxRequests"}},x={fire:"rlTargetViewer",fire_fingerprint:"rlTargetDevice",fire_global:"rlTargetRoom",api:"ratelimitScopeApiDesc",admin:"ratelimitScopeAdminDesc",login:"ratelimitScopeLoginDesc",fire_admin:"rlTargetTokenLane"},F=[10,30,60,300,3600];function T(w){return w>=3600&&w%3600===0?p("rlHours",{n:w/3600}):w>60&&w%60===0?p("rlMinutes",{n:w/60}):p("rlSeconds",{n:w})}function M(w){let b=N[w];return`
            <div class="admin-ratelimit-form" data-rl-form="${w}">
              <div class="admin-ratelimit-row-body admin-ratelimit-row-body--form">
                <label class="admin-ratelimit-field">
                  <span>${p("rlTargetLabel")}</span>
                  <select data-rl-target>
                    ${b.targets.map(P=>`<option value="${P}">${v(p(x[P]))}</option>`).join("")}
                  </select>
                </label>
                <label class="admin-ratelimit-field">
                  <span>${p(b.unitKey)}</span>
                  <input type="number" step="1" inputmode="numeric" data-rl-limit />
                </label>
                <label class="admin-ratelimit-field">
                  <span>${p("rlPer")}</span>
                  <select data-rl-window>
                    ${F.map(P=>`<option value="${P}">${v(T(P))}</option>`).join("")}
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
            </div>`}function B(){return`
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
      </div>`}function $(w){let b={},P={},E=!1,A=0,L=Array.from(w.querySelectorAll("[data-rl-form]")),O=h=>({target:h.querySelector("[data-rl-target]"),limit:h.querySelector("[data-rl-limit]"),window:h.querySelector("[data-rl-window]"),current:h.querySelector("[data-rl-current]"),barWrap:h.querySelector("[data-rl-bar-wrap]"),bar:h.querySelector("[data-rl-bar]"),spark:h.querySelector("[data-rl-spark]")}),k=h=>p(x[h]||h);function g(h){let S=O(h);S.window.disabled=S.limit.value.trim()!==""&&Number(S.limit.value)===0}function u(h){let S=O(h),j=b[S.target.value];if(j){if(S.limit.min=j.min,S.limit.max=j.max,S.limit.value=j.limit,S.window.querySelectorAll("option[data-rl-custom]").forEach(q=>q.remove()),!S.window.querySelector(`option[value="${j.window}"]`)){let q=document.createElement("option");q.value=String(j.window),q.textContent=T(j.window),q.dataset.rlCustom="1",S.window.appendChild(q)}S.window.value=String(j.window),g(h)}}function y(h){let S=O(h),j=P[S.target.value],q=j&&j.hits||0,K=j&&j.violations||0;S.current.textContent=j?p("ratelimitHitsViolations",{hits:q.toLocaleString(),viol:K.toLocaleString()}):"\u2014",S.barWrap.hidden=q+K===0,S.bar.style.width=q+K===0?"0":(K/(q+K)*100).toFixed(1)+"%",d(S.spark,j&&(j.bucket_history||j.history))}function d(h,S){if(!h)return;let j=96,q=24,K=Array.isArray(S)&&S.length?S.slice(-24):new Array(24).fill(0),X=Math.max(1,...K),ee=j/Math.max(1,K.length-1),ie=K.map((me,Te)=>`${(Te*ee).toFixed(1)},${(q-2-me/X*(q-4)).toFixed(1)}`).join(" "),ce=h.querySelector("polyline");ce&&ce.setAttribute("points",ie)}async function l(){let h=A;try{let S=await fetch("/admin/ratelimit/config",{credentials:"same-origin"});if(!S.ok)return;let j=await S.json();if(h!==A){await l();return}b=j&&j.scopes||{},L.forEach(u)}catch{}}let t=!1;async function s(){if(t)return;t=!0;let h=null;try{let X=await fetch("/admin/metrics",{credentials:"same-origin"});X.ok&&(h=await X.json())}catch{}finally{t=!1}let S=h&&h.rate_limits;if(P=S||{},L.forEach(y),!h)return;m(),r(h.recent_violations);let j=w.querySelector("[data-rl-sum-viol]"),q=w.querySelector("[data-rl-sum-viol-rate]"),K=w.querySelector("[data-rl-sum-locked]");if(S&&S.totals){let X=S.totals.hits||0,ee=S.totals.violations||0;j&&(j.textContent=ee.toLocaleString()),q&&(q.textContent=X+ee>0?p("ratelimitBlockRateValue",{rate:(ee/(X+ee)*100).toFixed(1)}):"\u2014"),K&&(K.textContent=p("ratelimitLockedSources",{n:(S.totals.locked_sources||0).toLocaleString()}))}else j&&(j.textContent="\u2014"),q&&(q.textContent="\u2014"),K&&(K.textContent="\u2014")}async function i(){try{let h=window.AdminBootstrap;h&&typeof h.primeBootstrap=="function"&&await h.primeBootstrap();let S=h&&h.bootstrapSection?h.bootstrapSection("history_stats"):null,j=h&&h.bootstrapSection?h.bootstrapSection("blacklist"):null,[q,K]=await Promise.all([S?null:fetch("/admin/history?hours=24&limit=1",{credentials:"same-origin"}),j?null:fetch("/admin/blacklist/get",{credentials:"same-origin"})]),X=S||(q&&q.ok?await q.json():null);if(X){let ie=w.querySelector("[data-rl-sum-hits]"),ce=w.querySelector("[data-rl-sum-hits-delta]");ie&&(ie.textContent=(X.stats&&X.stats.last_24h||0).toLocaleString()),ce&&(ce.textContent=p("ratelimitSumTotal",{n:(X.stats&&X.stats.total||0).toLocaleString()}))}let ee=j||(K&&K.ok?await K.json():null);if(ee){let ie=Array.isArray(ee)?ee:ee.entries||ee.keywords||[],ce=w.querySelector("[data-rl-sum-black]");ce&&(ce.textContent=ie.length?p("ratelimitCountUnit",{n:ie.length}):"0")}}catch{}}function r(h){let S=w.querySelector("[data-rl-vbody]"),j=w.querySelector("[data-rl-vcount]");if(!S)return;let q=Array.isArray(h)?h:[];if(j&&(j.textContent=q.length?String(q.length):""),q.length===0){S.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${p("ratelimitNoViolationsYet")}</div>`;return}let K=ee=>String(ee).padStart(2,"0"),X=ee=>{let ie=new Date(ee*1e3);return`${K(ie.getHours())}:${K(ie.getMinutes())}:${K(ie.getSeconds())}`};S.innerHTML=q.slice(0,30).map(ee=>`
        <div class="admin-ratelimit-vfeed-row">
          <span class="admin-ratelimit-vfeed-time">${X(ee.ts)}</span>
          <span class="admin-ratelimit-vfeed-scope">${v(k(ee.scope||""))}</span>
          <span class="admin-ratelimit-vfeed-ip">${v(ee.ip||"")}</span>
        </div>
      `).join("")}function m(){let h=w.querySelector("[data-rl-suggestions]");if(h&&(h.innerHTML=Object.keys(x).map(S=>{let j=P[S],q=j&&j.suggestion;if(!q)return"";let K=p("ratelimitSuggestDetail",{p95:Number(q.p95_per_second||0).toFixed(2),limit:j.limit||"\u2014",window:j.window||"\u2014",suggLimit:q.suggested_limit,suggWindow:q.suggested_window});return`
          <div class="admin-ratelimit-suggest" data-rl-suggest="${S}">
            <span class="admin-ratelimit-suggest-icon" aria-hidden="true">\u25B2</span>
            <span class="admin-ratelimit-suggest-body">
              <span class="admin-ratelimit-suggest-title">${v(k(S))}</span>
              <span class="admin-ratelimit-suggest-detail">${v(K)}</span>
            </span>
            <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="apply-suggest" data-rl-apply="${S}" data-rl-suggest-limit="${Number(q.suggested_limit)}" data-rl-suggest-window="${Number(q.suggested_window)}">${p("ratelimitApplySuggestBtn")}</button>
          </div>`}).join(""),h.children.length&&!E)){E=!0;let S=h.closest("details");S&&(S.open=!0)}}async function o(h,S,j,q){h.disabled=!0;try{let K=await window.csrfFetch("/admin/ratelimit/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scope:S,limit:j,window:q})});if(K.ok){let ee=await K.json();return A+=1,b[S]=Object.assign({},b[S],{limit:ee.limit,window:ee.window,saved:!0}),ee.persisted===!1?_(p("rlNotPersisted"),!1):_(p("ratelimitPaceSavedToast"),!0),!0}let X=await K.clone().json().catch(()=>({}));_(p("ratelimitApplyFailedToast",{msg:X&&X.error||`HTTP ${K.status}`}),!1)}catch{_(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{h.disabled=!1}return!1}let e={cooldown:w.querySelector("[data-rl-cooldown]"),max:w.querySelector("[data-rl-onscreen-max]"),mode:w.querySelector("[data-rl-onscreen-mode]")};async function n(){try{let h=await fetch("/get_settings",{credentials:"same-origin"});if(h.ok){let S=(await h.json()).ViewerFireCooldownSec;e.cooldown&&Array.isArray(S)&&(e.cooldown.value=S[1])}}catch{}try{let h=await fetch("/admin/api/onscreen-limits",{credentials:"same-origin"});if(h.ok){let S=await h.json();e.max&&(e.max.value=S.max_onscreen_danmu),e.mode&&(e.mode.value=S.overflow_mode),a()}}catch{}}function a(){!e.max||!e.mode||(e.mode.disabled=Number(e.max.value)===0)}e.max&&e.max.addEventListener("input",a);async function f(h,S,j){h.disabled=!0;try{let q=await window.csrfFetch(S,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(j)});if(q.ok)_(p("ratelimitPaceSavedToast"),!0);else{let K=await q.clone().json().catch(()=>({}));_(p("ratelimitApplyFailedToast",{msg:K&&K.error||`HTTP ${q.status}`}),!1)}}catch{_(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{h.disabled=!1}}w.addEventListener("click",async h=>{let S=h.target.closest("[data-rl-action]");if(!S)return;let j=S.dataset.rlAction;if(j==="save"){let q=S.closest("[data-rl-form]"),K=O(q),X=K.limit.value.trim(),ee=Number(X),ie=parseInt(K.window.value,10);if(X===""||!Number.isInteger(ee)||ee<0||!Number.isFinite(ie)){_(p("ratelimitInvalidInputToast"),!1);return}let ce=b[K.target.value];if(ce&&(ee<ce.min||ee>ce.max)){_(p("rlOutOfRange",{min:ce.min,max:ce.max}),!1);return}await o(S,K.target.value,ee,ie)&&(u(q),s());return}if(j==="apply-suggest"){let q=S.dataset.rlApply,K=parseInt(S.dataset.rlSuggestLimit,10),X=parseInt(S.dataset.rlSuggestWindow,10);if(!q||!Number.isFinite(K)||!Number.isFinite(X))return;let ee=b[q];if(ee&&(K<ee.min||K>ee.max)){_(p("rlOutOfRange",{min:ee.min,max:ee.max}),!1);return}await o(S,q,K,X)&&(L.forEach(ie=>{O(ie).target.value===q&&u(ie)}),s());return}if(j==="save-cooldown"){let q=parseFloat(e.cooldown&&e.cooldown.value);if(!Number.isFinite(q)||q<0||q>10){_(p("ratelimitInvalidInputToast"),!1);return}await f(S,"/admin/update",{type:"ViewerFireCooldownSec",value:q,index:1});return}if(j==="save-onscreen"){let q=e.max?e.max.value.trim():"",K=Number(q);if(q===""||!Number.isInteger(K)||K<0||K>200){_(p("ratelimitInvalidInputToast"),!1);return}await f(S,"/admin/api/onscreen-limits",{max_onscreen_danmu:K,overflow_mode:e.mode&&e.mode.value==="queue"?"queue":"drop"});return}if(j==="reset"){S.disabled=!0;try{let q=await window.csrfFetch("/admin/ratelimit/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(q.ok){let K=await q.json();A+=1,b=K&&K.scopes||b,L.forEach(u),s(),K&&K.persisted===!1?_(p("rlNotPersisted"),!1):_(p("ratelimitResetDoneToast"),!0)}else _(p("ratelimitApplyFailedToast",{msg:`HTTP ${q.status}`}),!1)}catch{_(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{S.disabled=!1}}}),w.addEventListener("change",h=>{let S=h.target.closest&&h.target.closest("[data-rl-form]");!S||!h.target.matches("[data-rl-target]")||(u(S),y(S),s())}),w.addEventListener("input",h=>{let S=h.target.closest&&h.target.closest("[data-rl-form]");S&&h.target.matches("[data-rl-limit]")&&g(S)});let I=/^([0-9a-f:.]+)(\/\d{1,3})?$/i,C={allowlist:[],denylist:[]},D={input:w.querySelector("[data-rl-ip-input]"),select:w.querySelector("[data-rl-ip-select]"),addBtn:w.querySelector("[data-rl-ip-add]"),summary:w.querySelector("[data-rl-ip-summary]"),error:w.querySelector("[data-rl-ip-error]"),allowCount:w.querySelector("[data-rl-ip-allow-count]"),denyCount:w.querySelector("[data-rl-ip-deny-count]"),allowBody:w.querySelector('[data-rl-ip-body="allowlist"]'),denyBody:w.querySelector('[data-rl-ip-body="denylist"]')};function U(h){if(D.error){if(!h){D.error.hidden=!0,D.error.textContent="";return}D.error.hidden=!1,D.error.textContent=h}}function V(h){let S=h==="allowlist"?D.allowBody:D.denyBody,j=h==="allowlist"?D.allowCount:D.denyCount;if(!S||!j)return;let q=Array.isArray(C[h])?C[h]:[];if(j.textContent=String(q.length),q.length===0){let K=ServerI18n.t(h==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName");S.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${ServerI18n.t("ratelimitNoEntriesYet",{list:K})}</div>`;return}S.innerHTML=q.map(K=>{let X=ServerI18n.t("ratelimitRemoveEntryTitle",{entry:v(K)});return`
        <div class="admin-ratelimit-ip-chip" data-rl-ip-entry="${v(K)}">
          <span class="admin-ratelimit-ip-chip-cidr">${v(K)}</span>
          <button type="button" class="admin-ratelimit-ip-chip-remove" data-rl-ip-remove="${v(K)}" data-rl-ip-remove-kind="${h}" title="${X}" aria-label="${X}">\xD7</button>
        </div>
      `}).join("")}function oe(){if(V("allowlist"),V("denylist"),D.summary){let h=(C.allowlist||[]).length,S=(C.denylist||[]).length;D.summary.textContent=ServerI18n.t("ratelimitIpCounts",{allow:h,deny:S})}}async function W(){try{let h=await fetch("/admin/ratelimit/ip-rules",{credentials:"same-origin"});if(!h.ok){D.summary&&(D.summary.textContent=ServerI18n.t("ratelimitLoadFailedStatus",{status:h.status}));return}let S=await h.json();S&&typeof S=="object"&&(C={allowlist:Array.isArray(S.allowlist)?S.allowlist:[],denylist:Array.isArray(S.denylist)?S.denylist:[]},oe())}catch{D.summary&&(D.summary.textContent=ServerI18n.t("ratelimitNetworkError"))}}async function R(h,{toastLabel:S}={}){try{let j=await window.csrfFetch("/admin/ratelimit/ip-rules",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(h)});if(j.ok){let X=await j.json();return C={allowlist:Array.isArray(X.allowlist)?X.allowlist:[],denylist:Array.isArray(X.denylist)?X.denylist:[]},oe(),U(""),S&&typeof showToast=="function"&&showToast(S,!0),!0}let q=await j.json().catch(()=>({})),K=q&&q.error||`HTTP ${j.status}`;return U(K),!1}catch{return U(ServerI18n.t("ratelimitNetworkError")),!1}}D.addBtn&&D.addBtn.addEventListener("click",async()=>{if(!D.input||!D.select)return;let h=(D.input.value||"").trim();if(!h){U(ServerI18n.t("ratelimitIpRequiredError"));return}if(!I.test(h)){U(ServerI18n.t("ratelimitIpFormatError"));return}let S=D.select.value==="denylist"?"denylist":"allowlist",j=Array.from(new Set([...C[S]||[],h]));await R({[S]:j},{toastLabel:ServerI18n.t("ratelimitToastAdded",{list:ServerI18n.t(S==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:h})})&&(D.input.value="")}),D.input&&(D.input.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),D.addBtn&&D.addBtn.click())}),D.input.addEventListener("input",()=>{D.error&&!D.error.hidden&&U("")})),w.addEventListener("click",async h=>{let S=h.target.closest("[data-rl-ip-remove]");if(!S)return;let j=S.dataset.rlIpRemove,q=S.dataset.rlIpRemoveKind==="denylist"?"denylist":"allowlist",K=(C[q]||[]).filter(X=>X!==j);await R({[q]:K},{toastLabel:ServerI18n.t("ratelimitToastRemoved",{list:ServerI18n.t(q==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:j})})}),W(),l(),n(),s(),i()}document.addEventListener("admin-panel-rendered",()=>{let w=document.getElementById("settings-grid");w&&!document.getElementById(c)&&w.insertAdjacentHTML("beforeend",B())}),document.addEventListener("admin-route-applied",({detail:w})=>{if(w.route!=="moderation"||w.leaf!=="ratelimit")return;let b=document.getElementById(c);!b||b.dataset.bound||(b.dataset.bound="1",$(b))})})()});var qt=we(()=>{(function(){"use strict";let c="sec-viewer-theme",v="danmu.viewerTheme.v1",p=[{id:"default",nameKey:"viewerThemePresetDefaultName",bg:"#050910",primary:"#7DD3FC",hero:"#FCD34D",mode:"dark",font:"Zen Kaku Gothic New"},{id:"daylight",nameKey:"viewerThemePresetDaylightName",bg:"#F8FAFC",primary:"#0284C7",hero:"#D97706",mode:"light",font:"Zen Kaku Gothic New"},{id:"cinema",nameKey:"viewerThemePresetCinemaName",bg:"#0A0A0F",primary:"#FBBF24",hero:"#FCD34D",mode:"dark",font:"Chakra Petch"},{id:"retro",nameKey:"viewerThemePresetRetroName",bg:"#1A1511",primary:"#FB923C",hero:"#FDE68A",mode:"dark",font:"Bebas Neue"}];function _(){return`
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
      </details>`}let N=/^#[0-9a-f]{6}$/i,x=/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i;function F($){return String($??"").replace(/[&<>"']/g,w=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[w])}function T($){let w={};return!$||typeof $!="object"||(["bg","primary","hero"].forEach(b=>{typeof $[b]=="string"&&N.test($[b])&&(w[b]=$[b])}),($.mode==="dark"||$.mode==="light")&&(w.mode=$.mode),typeof $.font=="string"&&/^[\w .-]{1,64}$/.test($.font)&&(w.font=$.font),($.logo===null||typeof $.logo=="string"&&x.test($.logo))&&(w.logo=$.logo)),w}function M($){let w={...p[0],logo:null};try{let f=localStorage.getItem(v);f&&(w={...w,...T(JSON.parse(f))})}catch{}let b=window.DANMU_CONFIG?.hasEventLogo?"/admin/logo":null,P=!1,E="default";function A(){try{localStorage.setItem(v,JSON.stringify(w))}catch{}}function L(f){let I=/^#?([0-9a-f]{6})$/i.exec(f);if(!I)return[0,0,0];let C=parseInt(I[1],16);return[C>>16&255,C>>8&255,C&255]}function O([f,I,C]){let D=[f,I,C].map(U=>(U/=255,U<=.03928?U/12.92:Math.pow((U+.055)/1.055,2.4)));return .2126*D[0]+.7152*D[1]+.0722*D[2]}function k(f,I){let C=O(L(f)),D=O(L(I)),[U,V]=C>D?[C,D]:[D,C];return(U+.05)/(V+.05)}function g(f){return f>=7?{label:"AAA",cls:"is-good"}:f>=4.5?{label:"AA",cls:"is-ok"}:f>=3?{label:"AA/LG",cls:"is-meh"}:{label:"FAIL",cls:"is-fail"}}function u(){let f=$.querySelector("[data-vt-presets]");f.innerHTML="",p.forEach(I=>{let C=document.createElement("button");C.type="button",C.className="admin-vt-preset"+(E===I.id?" is-active":""),C.innerHTML=`
          <div class="swatch" style="background:${I.bg}">
            <span style="background:${I.primary}"></span>
            <span style="background:${I.hero}"></span>
          </div>
          <div class="name">${ServerI18n.t(I.nameKey)}</div>
          <div class="mode">${ServerI18n.t(I.mode==="dark"?"lbDark":"lbLight")}</div>
        `,C.addEventListener("click",()=>{w={...w,...I},E=I.id,A(),a()}),f.appendChild(C)})}function y(){$.querySelectorAll("[data-vt-mode-btn]").forEach(f=>{f.classList.toggle("is-active",w.mode===f.dataset.vtModeBtn)})}function d(){let f=$.querySelector("[data-vt-colors]"),I=w.mode==="dark"?"#F8FAFC":"#0F172A",C=[{key:"bg",label:ServerI18n.t("viewerThemeColorLabelBg"),en:"BG",vs:I,vsLbl:ServerI18n.t("viewerThemeColorLabelText")},{key:"primary",label:ServerI18n.t("viewerThemeColorLabelPrimary"),en:"PRIMARY",vs:w.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")},{key:"hero",label:ServerI18n.t("viewerThemeColorLabelHero"),en:"HERO",vs:w.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")}];f.innerHTML=C.map(D=>{let U=k(w[D.key],D.vs),V=g(U),oe=F(w[D.key]);return`
          <div class="admin-vt-color-row">
            <div class="swatch" style="background:${oe}"></div>
            <div class="meta">
              <div class="top">
                <span class="label">${D.label}</span>
                <span class="grade ${V.cls}">${V.label} \xB7 ${U.toFixed(1)}</span>
              </div>
              <div class="bottom">
                <input type="color" value="${oe}" data-vt-color="${D.key}" />
                <input type="text" value="${oe}" data-vt-hex="${D.key}" spellcheck="false" />
                <span class="vs">vs ${D.vsLbl}</span>
              </div>
            </div>
          </div>`}).join("")}function l(){let f=$.querySelector("[data-vt-logo-preview]"),I=$.querySelector(".hint-empty"),C=$.querySelector("[data-vt-logo-actions]");$.querySelector("[data-vt-logo-publish]").hidden=!w.logo,$.querySelector("[data-vt-logo-input]").disabled=P,C.querySelector("[data-vt-logo-remove]").textContent=ServerI18n.t(w.logo?"eventLogoDiscard":"viewerThemeLogoRemove"),C.querySelectorAll("button").forEach(D=>{D.disabled=P}),w.logo||b?(f.src=w.logo||b,f.hidden=!1,I.style.display="none",C.hidden=!1):(f.hidden=!0,I.style.display="",C.hidden=!0)}function t(){let f=$.querySelector("[data-vt-font]");f.value=w.font;let I=$.querySelector("[data-vt-font-specimen]");I.style.fontFamily=w.font}function s(){let f=w.mode==="dark"?"#F8FAFC":"#0F172A",I=[{lbl:ServerI18n.t("viewerThemeColorLabelText")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:k(f,w.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelPrimary")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:k(w.primary,w.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelHero")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:k(w.hero,w.bg)}];$.querySelector("[data-vt-contrast]").innerHTML=I.map(C=>{let D=g(C.ratio);return`<span class="vt-contrast-chip ${D.cls}">${C.lbl} \xB7 ${D.label} ${C.ratio.toFixed(1)}</span>`}).join("")}function i(){let f=$.querySelector("[data-vt-stage]"),I=w.mode==="dark"?"#F8FAFC":"#0F172A";f.style.setProperty("--vt-bg",w.bg),f.style.setProperty("--vt-primary",w.primary),f.style.setProperty("--vt-hero",w.hero),f.style.setProperty("--vt-fg",I),f.style.fontFamily=w.font;let C=$.querySelector("[data-vt-preview-logo]");if(w.logo||b){let D=document.createElement("img");D.src=w.logo||b,D.style.maxHeight="40px",C.replaceChildren(D)}else C.textContent="Danmu Fire"}let r=window.__adminCtx?.getSettings?.(),m=r?.ViewerThemeMode?.[1]||"auto",o=r?.ViewerLangMode?.[1]||"auto";function e(){$.querySelectorAll("[data-vt-theme-btn]").forEach(f=>{f.classList.toggle("is-active",f.dataset.vtThemeBtn===m)}),$.querySelectorAll("[data-vt-lang-btn]").forEach(f=>{f.classList.toggle("is-active",f.dataset.vtLangBtn===o)})}async function n(f,I){if(window.csrfFetch)try{let C=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:f,value:I,index:1})});if(!C.ok)throw new Error(C.status);window.showToast&&window.showToast(`${f} = ${I}`,!0)}catch(C){console.warn("[admin-viewer-theme] force-mode update failed:",C),window.showToast&&window.showToast(ServerI18n.t("viewerThemeForceUpdateFailed",{field:f}),!1)}}function a(){u(),y(),d(),l(),t(),s(),i(),e()}$.addEventListener("input",f=>{if(f.target.matches("[data-vt-color]")){let I=f.target.dataset.vtColor;N.test(f.target.value)&&(w[I]=f.target.value,E="custom",A(),a())}else if(f.target.matches("[data-vt-hex]")){let I=f.target.dataset.vtHex;/^#[0-9a-f]{6}$/i.test(f.target.value)&&(w[I]=f.target.value,E="custom",A(),a())}else f.target.matches("[data-vt-font]")&&(w.font=f.target.value,A(),a())}),$.addEventListener("change",f=>{if(f.target.matches("[data-vt-logo-input]")){let I=f.target.files&&f.target.files[0];if(!I)return;if(I.size>500*1024){typeof showToast=="function"&&showToast("Logo \u2264 500 KB",!1);return}let C=new FileReader;C.onload=()=>{f.target.files?.[0]===I&&(w.logo=String(C.result||""),A(),a())},C.readAsDataURL(I)}}),$.addEventListener("click",async f=>{let I=f.target.closest("[data-vt-mode-btn]");if(I){w.mode=I.dataset.vtModeBtn,E="custom",A(),a();return}let C=f.target.closest("[data-vt-theme-btn]");if(C){m=C.dataset.vtThemeBtn,e(),n("ViewerThemeMode",m);return}let D=f.target.closest("[data-vt-lang-btn]");if(D){o=D.dataset.vtLangBtn,e(),n("ViewerLangMode",o);return}let U=f.target.closest("[data-vt-logo-remove], [data-vt-logo-publish]");if(U){if(P)return;let W=U.hasAttribute("data-vt-logo-publish");if(!W&&w.logo){w.logo=null,$.querySelector("[data-vt-logo-input]").value="",A(),a();return}P=!0,l();try{let R={method:W?"POST":"DELETE"};if(W){let[j,q]=w.logo.split(","),K=j.slice(5,j.indexOf(";")),X=Uint8Array.from(atob(q),ee=>ee.charCodeAt(0));R.body=new FormData,R.body.append("logo",new Blob([X],{type:K}),"logo")}let h=await window.csrfFetch("/admin/logo",R),S=await h.json();if(!h.ok)throw new Error(S.error||ServerI18n.t("updateFailed"));b=W?"/admin/logo?v="+Date.now():null,window.DANMU_CONFIG.hasEventLogo=W,w.logo=null,$.querySelector("[data-vt-logo-input]").value="",A(),window.showToast(ServerI18n.t(W?"eventLogoPublished":"viewerThemeLogoRemoved"))}catch(R){window.showToast(R.message||ServerI18n.t("updateFailed"),!1)}finally{P=!1,a()}return}let V=f.target.closest("[data-vt-device-btn]");if(V){$.querySelectorAll("[data-vt-device-btn]").forEach(W=>W.classList.toggle("is-active",W===V)),$.querySelector("[data-vt-frame]").dataset.device=V.dataset.vtDeviceBtn;return}let oe=f.target.closest("[data-vt-action]");oe&&oe.dataset.vtAction==="reset"&&(w={...p[0],logo:null},E="default",A(),a())}),a()}document.addEventListener("click",function($){let w=$.target.closest("[data-vt-jump]");if(!w)return;let b=w.dataset.vtJump;if(b){$.preventDefault();try{location.hash="#/"+b}catch{}}});function B(){let $=document.getElementById("settings-grid");if(!$||document.getElementById(c))return;$.insertAdjacentHTML("beforeend",_());let w=document.getElementById(c);w&&M(w)}document.addEventListener("admin-route-mount",({detail:$})=>{$.route==="viewer"&&B()})})()});var Ot=we(()=>{(function(){"use strict";let c="sec-system-overview";function v(){return`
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
          ${[{id:"uptime",label:ServerI18n.t("sohMetricUptime")},{id:"conn",label:ServerI18n.t("sohMetricConnected")},{id:"ram",label:ServerI18n.t("sohMetricMemory")},{id:"ver",label:ServerI18n.t("sohMetricVersion")}].map(B=>`
            <div class="admin-soh-kpi" data-m="${B.id}">
              <div class="admin-soh-kpi__label">${B.label}</div>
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
      </div>`}function p(B){let $=Math.floor(B/86400),w=Math.floor(B%86400/3600),b=Math.floor(B%3600/60);return $>0?`${$}d ${String(w).padStart(2,"0")}h ${String(b).padStart(2,"0")}m`:w>0?`${w}h ${String(b).padStart(2,"0")}m`:`${b}m ${String(B%60).padStart(2,"0")}s`}function _(B,$,w){let b=document.querySelector(`[data-m="${B}"]`);if(!b)return;let P=b.querySelector("[data-m-v]");P&&(P.textContent=$);let E=b.querySelector("[data-m-sub]");E&&(E.textContent=w||"")}function N(B){let $=document.querySelector("[data-soh-banner-dot]"),w=document.querySelector("[data-soh-banner-title]"),b=document.querySelector("[data-soh-chip]"),E=!(B.queue_size!=null&&B.queue_capacity!=null&&B.queue_size>=B.queue_capacity);b&&b.classList.toggle("is-warn",!E),$&&$.classList.toggle("is-warn",!E),w&&(w.textContent=E?ServerI18n.t("sohAllHealthy"):ServerI18n.t("sohOneUnhealthy"))}function x(){(async()=>{try{let w=await window.csrfFetch("/admin/metrics");if(!w.ok)return;let b=await w.json(),P=u=>Array.isArray(u)&&u.length?u[u.length-1]:null,E=b.server_started_at?Math.max(0,Math.floor(Date.now()/1e3-b.server_started_at)):0;_("uptime",E>0?p(E):"\u2014","");let A=null;try{let u=await fetch("/admin/audience/stats",{credentials:"same-origin"});u.ok&&(A=(await u.json()).total_live)}catch{}let L=b.ws_clients??0;_("conn",String(L+(A||0)),A==null?ServerI18n.t("sohConnOverlaysOnly",{n:L}):ServerI18n.t("sohConnBreakdown",{overlays:L,viewers:A}));let O=P(b.mem_series||[]),k=b.mem_total_mb?(b.mem_total_mb/1024).toFixed(0):null;_("ram",O!=null?`${Number(O).toFixed(0)}%`:"\u2014",k?ServerI18n.t("sohMemorySub",{total:k}):"");let g=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"?";_("ver",`v${g}`,ServerI18n.t("sohVersionSub")),N(b)}catch{}})();let B=document.getElementById(c);if(!B)return;let $=()=>{let w=window.AdminThemeSwitcher&&window.AdminThemeSwitcher.getMode()||"auto";B.querySelectorAll("[data-soh-mode]").forEach(b=>{let P=b.dataset.sohMode===w;b.classList.toggle("is-active",P),b.setAttribute("aria-pressed",P?"true":"false")})};$(),document.addEventListener("admin:theme-mode",$),B.addEventListener("click",function(w){let b=w.target.closest("[data-soh-mode]");if(b){window.AdminThemeSwitcher&&window.AdminThemeSwitcher.setMode(b.dataset.sohMode),$();return}let P=w.target.closest("[data-soh-action]");if(!(!P||P.disabled)){if(P.dataset.sohAction==="copy-url"){let E=document.getElementById("sysoPublicUrl")?.textContent||"";window.AdminUtils.copyText(E);return}if(P.dataset.sohAction==="show-qr"){let E=B.querySelector("[data-soh-qr]");if(!E)return;if(!E.hidden){E.hidden=!0;return}fetch("/admin/qr/public",{credentials:"same-origin"}).then(A=>A.ok?A.json():Promise.reject(A)).then(A=>{F(B,A),E.innerHTML=A.svg,E.hidden=!1}).catch(()=>window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1))}}}),T(B)}function F(B,$){let w=B.querySelector("#sysoPublicUrl"),b=B.querySelector("[data-soh-urlwarn]");w&&$&&$.url&&(w.textContent=$.url),b&&(b.hidden=!($&&$.source==="unavailable"),b.textContent=$&&$.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:$.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}function T(B){fetch("/admin/qr/public",{credentials:"same-origin"}).then($=>$.ok?$.json():null).then($=>{$&&F(B,$)}).catch(()=>{})}function M(){let B=document.getElementById("settings-grid");!B||document.getElementById(c)||(B.insertAdjacentHTML("beforeend",v()),window.ServerI18n.bindLanguageSelector(),x())}document.addEventListener("admin-route-applied",({detail:B})=>{B.route==="system"&&B.leaf==="overview"&&M()})})()});var Ht=we(()=>{(function(){"use strict";let c="sec-polls",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(x){return String(x).replace(/[&<>"']/g,function(F){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[F]})};function p(){return`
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
  `}function _(){let x=document.getElementById("sec-polls");if(!x)return;let F=x.querySelector("[data-poll-queue]"),T=x.querySelector("[data-poll-editor]"),M=x.querySelector("[data-poll-view-builder]"),B=x.querySelector("[data-poll-view-live]"),$=x.querySelector("[data-poll-view-results]"),w="danmu.adminPollQueue.v2";function b(){return"q_"+Math.random().toString(36).slice(2,8)}function P(){return"o_"+Math.random().toString(36).slice(2,6)}function E(Y){return{id:P(),label:""}}function A(){return{id:b(),text:"",timer:90,image_url:"",server_q_id:"",options:[E("A"),E("B")]}}let L=null,O="builder",k=null,g=0,u=!1,y="danmu.poll.autoAdvance";function d(Y){u=Y;try{Y?sessionStorage.setItem(y,e.pollId):sessionStorage.removeItem(y)}catch{}}let l=!1,t=null,s=[];try{let Y=localStorage.getItem(w);if(Y){let te=JSON.parse(Y);Array.isArray(te)?s=te:te&&Array.isArray(te.queue)&&(s=te.queue)}}catch{}(!Array.isArray(s)||s.length===0)&&(s=[A()]),s.forEach(Y=>{typeof Y.image_url!="string"&&(Y.image_url=""),typeof Y.server_q_id!="string"&&(Y.server_q_id="")});let i=s[0].id,r="manual",m=null,o=null,e={pollId:"",active:!1,currentIndex:-1,statusTimer:null};function n(){try{localStorage.setItem(w,JSON.stringify({queue:s,activeId:i,mode:r}))}catch{}}function a(Y){return s.find(te=>te.id===Y)}function f(Y,te){let de=a(Y);de&&Object.assign(de,te)}function I(Y,te,de){let re=Y.slice(),[pe]=re.splice(te,1);return re.splice(de,0,pe),re}function C(){F.innerHTML="",s.forEach((Y,te)=>{let de=document.createElement("div");de.className="admin-poll-qrow",Y.id===i&&de.classList.add("is-active");let re=e.active&&e.currentIndex===te;re&&de.classList.add("is-running"),de.dataset.qid=Y.id,de.draggable=!0;let pe=!!Y.image_url;de.innerHTML=`
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">\u22EE\u22EE</span>
            <span class="idx">${te+1}</span>
            <div class="info">
              <div class="text">${v(Y.text||ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount",{n:Y.options.length})} \xB7 ${Y.timer===0?ServerI18n.t("pollBuilderNoTimeLimit"):Y.timer+"s"} \xB7 ${pe?ServerI18n.t("pollBuilderHasImage"):ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${re?'<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">\u25CF '+ServerI18n.t("uiLive")+"</span>":Y.id===i?`<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>`:""}
          `,F.appendChild(de)})}function D(){let Y=a(i)||s[0];if(!Y){T.innerHTML="";return}let te=s.indexOf(Y);T.innerHTML=`
          <div class="admin-poll-edit-head">
            <span class="idx">${te+1}</span>
            <div class="head-info">
              <span class="title">${ServerI18n.t("pollBuilderEditQuestionTitle",{n:te+1})}</span>
            </div>
            <span class="progress">Q${te+1} / ${s.length}</span>
          </div>

          <div class="admin-poll-field-label">${ServerI18n.t("pollQuestion")}</div>
          <input type="text" class="admin-poll-q-text" data-ed-text value="${v(Y.text||"")}" placeholder="${ServerI18n.t("pollBuilderQuestionPlaceholder")}" maxlength="200" />

          <div class="admin-poll-field-label">${ServerI18n.t("pollBuilderFieldQuestionImage")}</div>
          <div class="admin-poll-q-image">
            ${Y.image_url?`
              <img class="admin-poll-q-image-thumb" src="${v(Y.image_url)}" alt="" />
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
            ${Y.options.map((de,re)=>`
              <div class="admin-poll-opt" data-oid="${de.id}" draggable="true">
                <span class="drag-handle">\u22EE\u22EE</span>
                <span class="opt-tag">${String.fromCharCode(65+re)}</span>
                <!-- 2026-10-29\uFF1A\u9078\u9805\u5716\u7247\u9215\u79FB\u9664\u3002\u5B83\u53EA\u628A opt.img \u8A2D\u6210\u5B57\u4E32
                     "placeholder"\uFF0C\u6C92\u6709\u4E0A\u50B3\u3001\u6C92\u6709\u9001\u51FA\u3001\u5F8C\u7AEF schema \u4E5F\u53EA\u6536
                     options \u5B57\u4E32\u9663\u5217\u2014\u2014\u662F\u4E00\u9846\u770B\u8D77\u4F86\u80FD\u7528\u7684\u5047\u6309\u9215\u3002 -->
                <input type="text" data-ed-opt-text="${de.id}" value="${v(de.label||"")}" placeholder="${ServerI18n.t("pollBuilderOptionPlaceholder",{letter:String.fromCharCode(65+re)})}" maxlength="100" />
                ${Y.options.length>2?`<button type="button" class="opt-remove" data-ed-opt-remove="${de.id}" title="${ServerI18n.t("pollBuilderDeleteTitle")}">${window.AdminUtils.closeIcon}</button>`:""}
              </div>
            `).join("")}
            ${Y.options.length<6?`<button type="button" class="admin-poll-opt-add" data-ed-opt-add>${ServerI18n.t("pollBuilderAddOptionBtn",{n:Y.options.length})}</button>`:""}
          </div>

          <div class="admin-poll-edit-foot">
            <label class="foot-field">
              <span>${ServerI18n.t("pollBuilderTimeLimitLabel")}</span>
              <select data-ed-timer>
                <option value="30"${Y.timer===30?" selected":""}>30s</option>
                <option value="90"${Y.timer===90?" selected":""}>90s</option>
                <option value="180"${Y.timer===180?" selected":""}>${ServerI18n.t("pollBuilderTimer3Min")}</option>
                <option value="300"${Y.timer===300?" selected":""}>${ServerI18n.t("pollBuilderTimer5Min")}</option>
                <option value="0"${Y.timer===0?" selected":""}>${ServerI18n.t("pollBuilderNoTimeLimit")}</option>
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
        `}function U(){L&&L.active?O="live":k?O="results":O="builder",x.dataset.pollView=O;let Y=x.querySelector("#pollStatusDisplay");Y&&(Y.hidden=O!=="builder"),M.hidden=O!=="builder",B.hidden=O!=="live",$.hidden=O!=="results",C(),D(),ee(),O==="live"?S():O==="results"&&q(),O==="live"?V():oe()}function V(){t||(t=setInterval(()=>{O!=="live"||!L||!L.active||j()},1e3))}function oe(){t&&(clearInterval(t),t=null)}function W(Y,te){if(!Y||!Y.time_limit_seconds)return null;if(!te)return Y.time_limit_seconds;let de=Date.now()/1e3-te;return Math.max(0,Math.ceil(Y.time_limit_seconds-Math.max(0,de)))}function R(Y){if(Y==null)return"\u221E";let te=String(Math.floor(Y/60)).padStart(2,"0"),de=String(Y%60).padStart(2,"0");return`${te}:${de}`}function h(Y,te){return Y==null?ServerI18n.t("pollBuilderNoTimeLimit"):te>0&&Y===0?ServerI18n.t("pollBuilderTimeUp"):R(Y)}function S(){if(!L||!L.questions||L.questions.length===0){B.innerHTML="";return}let Y=L.current_index>=0?L.current_index:0,te=L.questions.length,de=L.questions[Y],re=W(de,L.question_started_at??L.started_at),pe=de.time_limit_seconds||0,ue=pe>0&&re!=null?Math.max(0,Math.min(1,re/pe)):1,be=pe>0&&re!=null&&re<=Math.max(5,pe*.15),Ee=de.options.reduce((G,Z)=>G+(Z.count||0),0),Ce=[...de.options].sort((G,Z)=>(Z.count||0)-(G.count||0)),Fe=Ce[0]?Ce[0].count:0,Me=L.questions[Y+1],Be=110,Q=Be/2-6,se=2*Math.PI*Q,le=se*ue;B.innerHTML=`
          <div class="admin-polls-live-grid">
            <!-- LEFT \xB7 big HUD -->
            <div class="admin-polls-live-card">
              <div class="admin-polls-live-strip">
                <span class="admin-polls-live-chip">
                  <span class="dot"></span>${ServerI18n.t("uiLive")} \xB7 #${v((L.poll_id||"").slice(-6))}
                </span>
                <span class="admin-polls-live-progress">
                  ${ServerI18n.t("pollBuilderLiveQuestionProgress",{idx:`<strong>${Y+1}</strong>`,total:te})}
                </span>
                <div class="admin-polls-live-time" data-live-time>
                  <div class="admin-polls-live-ring">
                    <svg viewBox="0 0 ${Be} ${Be}" width="56" height="56">
                      <circle cx="${Be/2}" cy="${Be/2}" r="${Q}" fill="none"
                        stroke="rgba(148,163,184,0.25)" stroke-width="4" />
                      <circle data-live-ring cx="${Be/2}" cy="${Be/2}" r="${Q}" fill="none"
                        stroke="${be?"var(--hud-crimson)":"var(--color-primary)"}" stroke-width="5"
                        stroke-dasharray="${le} ${se}" stroke-linecap="round"
                        transform="rotate(-90 ${Be/2} ${Be/2})"
                        style="filter: drop-shadow(0 0 4px ${be?"var(--hud-crimson)":"var(--color-primary)"})" />
                    </svg>
                  </div>
                  <div>
                    <div class="poll-caption">${ServerI18n.t("pollBuilderRemainingLabel")}</div>
                    <div class="mmss ${be?"is-low":""}" data-live-mmss>${v(h(re,pe))}</div>
                  </div>
                </div>
              </div>

              <div class="admin-polls-live-question">
                <div class="text">${v(de.text||"")}</div>
              </div>

              <div class="admin-polls-live-bars">
                ${Ce.map(G=>{let Z=Ee>0?G.count/Ee*100:0,ne=(G.count||0)>0&&G.count===Fe;return`
                    <div class="admin-polls-live-bar ${ne?"is-leader":""}">
                      <div class="row">
                        <span class="tag">${v(G.key)}</span>
                        <span class="lbl">${v(G.text||"")}</span>
                        ${ne?`<span class="lead">${ServerI18n.t("pollBuilderLeadingBadge")}</span>`:""}
                        <span class="pct">${Z.toFixed(0)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:G.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${Z.toFixed(1)}%"></div></div>
                    </div>
                  `}).join("")}
              </div>

              <div class="admin-polls-live-foot">
                <span class="meta">${ServerI18n.t("pollBuilderTotalVotesLabel",{total:`<strong data-live-total>${Ee}</strong>`})}</span>
                ${Me?`<span class="sep"></span><span class="meta">${ServerI18n.t("pollBuilderNextQuestionLabel",{text:`<em>${v(Me.text||"")}</em>`})}</span>`:""}
                <div class="actions">
                  <button type="button" class="admin-polls-live-btn" data-live-action="advance" ${Y>=te-1?"disabled":""}>${ServerI18n.t("pollBuilderLiveAdvanceBtn")}</button>
                  <button type="button" class="admin-polls-live-btn is-danger" data-live-action="end">${ServerI18n.t("pollBuilderLiveEndBtn")}</button>
                </div>
              </div>
            </div>

            <!-- RIGHT \xB7 queue mini + broadcast -->
            <aside class="admin-polls-live-rail">
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderQuestionProgressTitle")}</span>
                  <span class="poll-caption">${Y+1}/${te}</span>
                </div>
                <div class="admin-polls-live-queue">
                  ${L.questions.map((G,Z)=>{let ne=Z<Y?"done":Z===Y?"active":"queued";return`
                      <div class="admin-polls-live-qmini is-${ne}">
                        <span class="idx">${ne==="done"?"\u2713":Z+1}</span>
                        <span class="t">${v(G.text||ServerI18n.t("pollBuilderEmptyShort"))}</span>
                        ${ne==="active"?'<span class="dot"></span>':""}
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
        `}function j(){if(!L||!L.active)return;let Y=L.current_index>=0?L.current_index:0,te=L.questions[Y];if(!te)return;let de=W(te,L.question_started_at??L.started_at),re=te.time_limit_seconds||0,pe=B.querySelector("[data-live-mmss]"),ue=B.querySelector("[data-live-ring]");if(pe&&(pe.textContent=h(de,re),pe.classList.toggle("is-low",re>0&&de!=null&&de<=Math.max(5,re*.15))),ue&&re>0&&de!=null){let be=+ue.getAttribute("r"),Ee=2*Math.PI*be,Ce=Math.max(0,Math.min(1,de/re));ue.setAttribute("stroke-dasharray",`${Ee*Ce} ${Ee}`);let Fe=de<=Math.max(5,re*.15);ue.setAttribute("stroke",Fe?"var(--hud-crimson)":"var(--color-primary)")}u&&re>0&&de===0&&(Y>=L.questions.length-1?Ie():Te())}function q(){let Y=k;if(!Y||!Y.questions||Y.questions.length===0){$.innerHTML="";return}let te=Y.questions.length,de=Math.max(0,Math.min(g,te-1)),re=Y.questions[de],pe=re.options.reduce((le,G)=>le+(G.count||0),0),ue=[...re.options].sort((le,G)=>(G.count||0)-(le.count||0)),be=ue[0]||{key:"-",text:"\u2014",count:0},Ee=ue.filter(le=>le.count>0&&le.count===be.count),Ce=ue[1],Fe=pe>0?be.count/pe*100:0,Me=Ce?Math.max(0,be.count-Ce.count):be.count,Be=Y.started_at||0,Q=Y.ended_at||Date.now()/1e3,se=Math.max(0,Math.round(Q-Be));$.innerHTML=`
          <div class="admin-polls-results-grid">
            <div class="admin-polls-results-main">
              <!-- Tabs for per-question pagination -->
              ${te>1?`
                <div class="admin-polls-results-tabs" role="group">
                  ${Y.questions.map((le,G)=>`
                    <button type="button" aria-pressed="${G===de}" class="${G===de?"is-active":""}" data-results-tab="${G}">
                      Q${G+1}<span class="t">${v((le.text||"").slice(0,24))}</span>
                    </button>
                  `).join("")}
                </div>`:""}

              <div class="admin-polls-results-head">
                <div class="meta">
                  <span class="admin-ui-chip admin-poll-result-state">${ServerI18n.t("pollStateEnded")}</span>
                  <span>Q${de+1}/${te} \xB7 ${ServerI18n.t("pollBuilderResultsMetaLine",{dur:R(se),n:pe})}</span>
                </div>
                <div class="text">${v(re.text||"")}</div>
              </div>

              <div class="admin-polls-results-winner">
                ${Ee.length===1?`<div class="badge">${v(be.key)}</div>
                <div class="info">
                  <div class="lbl">${v(be.text||"\u2014")}</div>
                  <div class="sub">${ServerI18n.t("pollBuilderVoteCount",{n:be.count})} \xB7 ${Fe.toFixed(1)}% ${Ce?ServerI18n.t("pollBuilderLeadOverRunnerUp",{lead:Me}):""}</div>
                </div>
                <div class="pct">${Fe.toFixed(0)}<span>%</span></div>`:`
                <div class="info">
                  <div class="lbl">${ServerI18n.t(Ee.length?"pollResultsTie":"pollResultsEmpty")}</div>
                  ${Ee.length?`<div class="sub">${Ee.map(le=>v(le.key)).join(" \xB7 ")}</div>`:""}
                </div>`}
              </div>

              <div class="admin-polls-results-list">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderFullResultsTitle")}</span>
                  <span class="poll-caption">${ServerI18n.t("uiResults")} \xB7 ${ServerI18n.t("pollBuilderVoteCount",{n:pe})}</span>
                </div>
                ${ue.map(le=>{let G=pe>0?le.count/pe*100:0,Z=Ee.includes(le),ne=ue.findIndex(he=>he.count===le.count)+1;return`
                    <div class="admin-polls-results-bar ${Z?"is-winner":""}">
                      <div class="row">
                        <span class="rank">${pe?"#"+ne:"\u2014"}</span>
                        <span class="tag">${v(le.key)}</span>
                        <span class="lbl">${v(le.text||"")}</span>
                        <span class="pct">${G.toFixed(1)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:le.count})}</span>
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
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderStartedLabel")}</span><span class="v">${Y.started_at?new Date(Y.started_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderEndedLabel")}</span><span class="v">${Y.ended_at?new Date(Y.ended_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderDurationLabel")}</span><span class="v">${R(se)}</span></div>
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
        `}function K(Y){let te=[["question_index","question","option_key","option_text","count","percentage"]];return Y.questions.forEach((de,re)=>{let pe=de.options.reduce((ue,be)=>ue+(be.count||0),0);de.options.forEach(ue=>{let be=pe>0?(ue.count/pe*100).toFixed(1):"0";te.push([re+1,de.text,ue.key,ue.text,ue.count,be])})}),te.map(de=>de.map(window.AdminUtils.csvCell).join(",")).join(`
`)}function X(Y,te,de){let re=new Blob([de],{type:te}),pe=document.createElement("a");pe.href=URL.createObjectURL(re),pe.download=Y,document.body.appendChild(pe),pe.click(),setTimeout(()=>{URL.revokeObjectURL(pe.href),pe.remove()},0)}x.addEventListener("click",Y=>{let te=Y.target.closest("[data-live-action]");if(te){let ue=te.dataset.liveAction;ue==="advance"?Te():ue==="end"?Ie():ue==="pause"&&(d(!1),S());return}let de=Y.target.closest("[data-live-toggle]");if(de){d(!u),de.classList.toggle("is-on",u),de.setAttribute("aria-checked",String(u));return}let re=Y.target.closest("[data-results-tab]");if(re){g=+re.dataset.resultsTab||0,q(),$.querySelector(`[data-results-tab="${g}"]`)?.focus({preventScroll:!0});return}let pe=Y.target.closest("[data-results-action]");if(pe){let ue=pe.dataset.resultsAction,be=k;if(!be)return;if(ue==="copy"){let Ee=be.questions.map((Ce,Fe)=>{let Me=Ce.options.reduce((Q,se)=>Q+(se.count||0),0),Be=Ce.options.map(Q=>{let se=Me>0?(Q.count/Me*100).toFixed(1):"0.0";return`  ${Q.key}. ${Q.text} \u2014 ${ServerI18n.t("pollBuilderVoteCount",{n:Q.count})} (${se}%)`});return`Q${Fe+1}: ${Ce.text}
${Be.join(`
`)}`}).join(`

`);window.AdminUtils.copyText(Ee,ServerI18n.t("pollBuilderToastResultsCopied"))}else ue==="csv"?X(`poll_${(be.poll_id||"results").slice(-8)}.csv`,"text/csv;charset=utf-8",K(be)):ue==="json"?X(`poll_${(be.poll_id||"results").slice(-8)}.json`,"application/json",JSON.stringify(be,null,2)):ue==="reset"&&(k=null,g=0,U());return}}),F.addEventListener("dragstart",Y=>{let te=Y.target.closest(".admin-poll-qrow");te&&(m=te.dataset.qid,te.classList.add("is-dragging"))}),F.addEventListener("dragend",Y=>{let te=Y.target.closest(".admin-poll-qrow");te&&te.classList.remove("is-dragging"),m=null,F.querySelectorAll(".is-drag-over").forEach(de=>de.classList.remove("is-drag-over"))}),F.addEventListener("dragover",Y=>{Y.preventDefault();let te=Y.target.closest(".admin-poll-qrow");!te||!m||te.dataset.qid===m||(F.querySelectorAll(".is-drag-over").forEach(de=>de.classList.remove("is-drag-over")),te.classList.add("is-drag-over"))}),F.addEventListener("drop",Y=>{Y.preventDefault();let te=Y.target.closest(".admin-poll-qrow");if(!te||!m)return;let de=s.findIndex(pe=>pe.id===m),re=s.findIndex(pe=>pe.id===te.dataset.qid);de<0||re<0||de===re||(s=I(s,de,re),n(),U())}),F.addEventListener("click",Y=>{let te=Y.target.closest(".admin-poll-qrow");te&&(i=te.dataset.qid,n(),U())}),T.addEventListener("input",Y=>{let te=a(i);if(te){if(Y.target.matches("[data-ed-text]")){te.text=Y.target.value,n(),C();return}if(Y.target.matches("[data-ed-opt-text]")){let de=Y.target.dataset.edOptText,re=te.options.find(pe=>pe.id===de);re&&(re.label=Y.target.value,n(),C())}}}),T.addEventListener("change",Y=>{let te=a(i);te&&Y.target.matches("[data-ed-timer]")&&(te.timer=+Y.target.value,n(),C())}),T.addEventListener("click",async Y=>{let te=a(i);if(!te)return;let de=Y.target.closest("[data-ed-opt-remove]");if(de){let pe=de.dataset.edOptRemove;te.options.length>2&&(te.options=te.options.filter(ue=>ue.id!==pe),n(),D(),C());return}if(Y.target.closest("[data-ed-opt-add]")){te.options.length<6&&(te.options.push(E()),n(),D(),C());return}let re=Y.target.closest("[data-ed-action]");if(re)if(re.dataset.edAction==="remove-q"){if(s.length>1&&await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("pollBuilderRemoveQConfirmTitle"),subtitle:ServerI18n.t("cfmSubRemoveQuestion"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("pollBuilderRemoveQConfirmBody"),confirmLabel:ServerI18n.t("pollBuilderRemoveQConfirmTitle")})){let ue=s.findIndex(be=>be.id===i);s=s.filter(be=>be.id!==i),i=s[Math.min(ue,s.length-1)].id,n(),U()}}else if(re.dataset.edAction==="upload-q-image"){let pe=T.querySelector("[data-ed-q-image-input]");pe&&pe.click()}else re.dataset.edAction==="remove-q-image"&&(te.image_url="",n(),D(),C())}),T.addEventListener("change",async Y=>{if(!Y.target.matches("[data-ed-q-image-input]"))return;let te=Y.target.files&&Y.target.files[0];if(!te)return;let de=a(i);if(!de)return;if(!e.pollId){showToast&&showToast(ServerI18n.t("pollBuilderToastNeedSession"),!1),Y.target.value="";return}if(!de.server_q_id){showToast&&showToast(ServerI18n.t("pollBuilderToastNotSynced"),!1),Y.target.value="";return}if(te.size>2*1024*1024){showToast&&showToast(ServerI18n.t("pollBuilderToastImageTooLarge"),!1),Y.target.value="";return}let re=new FormData;re.append("file",te);try{let pe=await csrfFetch(`/admin/poll/${encodeURIComponent(e.pollId)}/upload-image/${encodeURIComponent(de.server_q_id)}`,{method:"POST",body:re}),ue=await pe.json().catch(()=>({}));if(!pe.ok)throw new Error(ue.error||"upload failed");de.image_url=ue.image_url,n(),D(),C(),showToast&&showToast(ServerI18n.t("pollBuilderToastImageUploaded"),!0)}catch(pe){showToast&&showToast(String(pe.message||pe),!1)}finally{Y.target.value=""}}),T.addEventListener("dragstart",Y=>{let te=Y.target.closest(".admin-poll-opt");te&&(o=te.dataset.oid,te.classList.add("is-dragging"))}),T.addEventListener("dragend",Y=>{T.querySelectorAll(".is-dragging, .is-drag-over").forEach(te=>te.classList.remove("is-dragging","is-drag-over")),o=null}),T.addEventListener("dragover",Y=>{let te=Y.target.closest(".admin-poll-opt");!te||!o||te.dataset.oid===o||(Y.preventDefault(),T.querySelectorAll(".is-drag-over").forEach(de=>de.classList.remove("is-drag-over")),te.classList.add("is-drag-over"))}),T.addEventListener("drop",Y=>{Y.preventDefault();let te=Y.target.closest(".admin-poll-opt"),de=a(i);if(!te||!o||!de)return;let re=de.options.findIndex(ue=>ue.id===o),pe=de.options.findIndex(ue=>ue.id===te.dataset.oid);re<0||pe<0||re===pe||(de.options=I(de.options,re,pe),n(),D())}),x.addEventListener("click",Y=>{if(Y.target.closest("[data-poll-action='add']")){let ue=A();s.push(ue),i=ue.id,n(),U();return}let de=Y.target.closest("[data-poll-template]");if(de){let ue=A(),be=de.dataset.pollTemplate,Ee=["A","B","C","D","E"],Ce=Fe=>Fe.map((Me,Be)=>{let Q=E(Ee[Be]);return Q.label=Me,Q});be==="yesno"?(ue.text="",ue.options=Ce([ServerI18n.t("pollTemplateYes"),ServerI18n.t("pollTemplateNo")])):be==="stars"?(ue.timer=60,ue.options=Ce(["1","2","3","4","5"])):be==="four"&&(ue.options=Ce(["","","",""])),s.push(ue),i=ue.id,n(),U();return}let re=Y.target.closest("[data-poll-mode]");re&&(r=re.dataset.pollMode,x.querySelectorAll("[data-poll-mode]").forEach(ue=>ue.classList.toggle("is-active",ue===re)),n());let pe=Y.target.closest("[data-poll-session-action]");if(pe){let ue=pe.dataset.pollSessionAction;ue==="start"?me():ue==="advance"?Te():ue==="end"&&Ie()}});function ee(){let Y=x.querySelector("[data-poll-session]");if(!Y)return;let te=Y.querySelector("[data-poll-session-status]"),de=Y.querySelector("[data-poll-session-action='start']"),re=Y.querySelector("[data-poll-session-action='advance']"),pe=Y.querySelector("[data-poll-session-action='end']");if(!e.pollId||!e.active){te.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`,de.hidden=!1,re.hidden=!0,pe.hidden=!0;return}let ue=L?.questions.length??s.length,be=e.currentIndex+1,Ee=e.currentIndex>=ue-1;te.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${be} / ${ue}</span>`,de.hidden=!0,re.hidden=Ee,pe.hidden=!1}function ie(Y,te){e.pollId=Y.poll_id,e.active=!0,e.currentIndex=Y.current_index,L=Y,k=null,d(te),U(),Le()}x.addEventListener("admin-poll-active",({detail:Y})=>{if(l||e.active||k||!Y.poll_id||!Y.questions?.[Y.current_index])return;let te=!1;try{te=sessionStorage.getItem(y)===Y.poll_id}catch{}ie(Y,te)});function ce(Y){return csrfFetch("/admin/poll/"+Y,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:e.pollId})})}async function me(){if(!l){l=!0;try{let Y=s.map((be,Ee)=>{let Ce=(be.text||"").trim(),Fe=be.options.map(Me=>(Me.label||"").trim()).filter(Boolean);if(!Ce)throw new Error(ServerI18n.t("pollBuilderErrMissingText",{n:Ee+1}));if(Fe.length<2)throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions",{n:Ee+1}));return{text:Ce,options:Fe,time_limit_seconds:be.timer&&be.timer>0?be.timer:null}});if(!Y.length)throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));let te=(()=>{let be=s.map(Ee=>Number(Ee.timer)||0).filter(Ee=>Ee>0);return be.length?Math.round(be.reduce((Ee,Ce)=>Ee+Ce,0)/be.length):null})(),de=await csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questions:Y,mode:r||"manual",default_duration_s:te})}),re=await de.json().catch(()=>({}));if(!de.ok)throw new Error(re.error||ServerI18n.t("pollBuilderErrCreateFailed"));e.pollId=re.poll_id,(re.questions||[]).forEach((be,Ee)=>{s[Ee]&&(s[Ee].server_q_id=be.id)}),n();let pe=await ce("start"),ue=await pe.json().catch(()=>({}));if(!pe.ok)throw new Error(ue.error||ServerI18n.t("pollBuilderErrStartFailed"));ie(ue,ue.mode==="auto"),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionStarted"),!0)}catch(Y){showToast&&showToast(String(Y.message||Y),!1)}finally{l=!1}}}async function Te(){if(!l){l=!0;try{let Y=await ce("advance"),te=await Y.json().catch(()=>({}));if(!Y.ok)throw new Error(te.error||ServerI18n.t("pollBuilderErrAdvanceFailed"));e.currentIndex=te.current_index,e.active=!!te.active,L=te,U(),showToast&&showToast(ServerI18n.t("pollBuilderToastAdvanced",{n:e.currentIndex+1}),!0)}catch(Y){showToast&&showToast(String(Y.message||Y),!1)}finally{l=!1}}}async function Ie(){if(!l){l=!0;try{let Y=await ce("end"),te=await Y.json();if(!Y.ok)throw new Error(te.error||ServerI18n.t("pollBuilderErrEndFailed"));te.questions&&(k=te,g=Math.max(0,te.current_index??0)),d(!1),e.active=!1,e.pollId="",e.currentIndex=-1,L=null,e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),U(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionEnded"),!0)}catch(Y){showToast&&showToast(String(Y.message||Y),!1)}finally{l=!1}}}function Le(){e.statusTimer&&clearInterval(e.statusTimer),e.statusTimer=setInterval(async()=>{if(e.pollId)try{let Y=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!Y.ok)return;let te=await Y.json();if(!e.active||l)return;if(te.state==="idle"){clearInterval(e.statusTimer),e.statusTimer=null,d(!1),e.active=!1,e.pollId="",e.currentIndex=-1,L=null,U();return}if(te.poll_id!==e.pollId||te.current_index<e.currentIndex)return;e.active=!!te.active,e.currentIndex=te.current_index??-1;let de=L,re=!!de?.active;if(L=te,te.active||(d(!1),clearInterval(e.statusTimer),e.statusTimer=null,re&&te.questions&&!k&&(k=te,g=te.current_index>=0?te.current_index:0),L=null),O==="live"&&te.active){if(de?.current_index===te.current_index&&de?.total_votes===te.total_votes)return;let pe=B.contains(document.activeElement)?document.activeElement:null;S(),pe?.dataset.liveToggle&&B.querySelector("[data-live-toggle]")?.focus({preventScroll:!0}),pe?.dataset.liveAction&&B.querySelector(`[data-live-action="${pe.dataset.liveAction}"]`)?.focus({preventScroll:!0})}else U()}catch{}},2e3)}window.addEventListener("beforeunload",()=>{e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),oe()}),U(),document.dispatchEvent(new Event("admin-poll-ready"))}function N(){let x=document.getElementById("settings-grid");!x||document.getElementById(c)||(x.insertAdjacentHTML("beforeend",p()),document.getElementById(c)&&_())}document.addEventListener("admin-panel-rendered",N),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&N()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),N()})})()});var jt=we(()=>{(function(){"use strict";let _="sec-live-feed",N={slido:"Slido",discord:"Discord",obs:"OBS",bookmarklet:"Bookmarklet"},x=[],F=[],T=!1,M="",B="all",$=0,w=0,b=null,P=null,E=null;function A(G){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(G):String(G??"").replace(/[&<>"']/g,function(Z){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[Z]})}function L(G,Z){return G?G.length>Z?G.slice(0,Z)+"\u2026":G:""}function O(G){let Z=new Date(G),ne=he=>String(he).padStart(2,"0");return`${ne(Z.getHours())}:${ne(Z.getMinutes())}:${ne(Z.getSeconds())}`}function k(G){if(!M)return!0;let Z=M.toLowerCase(),ne=G.data;return ne.text&&ne.text.toLowerCase().includes(Z)||ne.nickname&&ne.nickname.toLowerCase().includes(Z)||ne.fingerprint&&ne.fingerprint.toLowerCase().includes(Z)||ne.layout&&ne.layout.toLowerCase().includes(Z)}function g(G){return B==="muted"?!!G.muted:!0}function u(){B="all",document.querySelectorAll(".admin-live-feed-tab").forEach(G=>G.classList.toggle("is-active",G.dataset.tab==="all"))}function y(){M="",E&&(E.value=""),u()}function d(G,Z){if(window.AdminEmpty&&typeof window.AdminEmpty.renderCustom=="function"){let he;return G==="paused"?he=window.AdminEmpty.renderCustom({icon:"\u23F8",title:ServerI18n.t("lfPausedTitle"),desc:Z||ServerI18n.t("lfPausedDesc"),accent:"var(--color-ink-warning)"}):G==="no-result"?he=window.AdminEmpty.renderCustom({icon:"\u25CB",title:ServerI18n.t("lfNoMatchTitle"),desc:Z||ServerI18n.t("lfNoMatchDesc")}):he=window.AdminEmpty.render("messages"),he.classList.add("admin-proto-placeholder-box","admin-live-feed-empty-placeholder"),he.setAttribute("data-empty-kind","live-feed"),he}let ne=document.createElement("div");return ne.className="admin-proto-placeholder-box admin-live-feed-empty-placeholder",ne.setAttribute("data-empty-kind","live-feed"),ne.innerHTML=`<div class="admin-proto-placeholder-title">${A(G)}</div><div class="admin-proto-placeholder-body">${A(Z||"")}</div>`,ne}function l(G){let Z=G.data,ne=document.createElement("div");ne.className="admin-live-feed-row"+(G.muted?" is-muted":""),ne.dataset.id=G.id,ne.tabIndex=-1;let he=document.createElement("span");he.className="admin-live-feed-time",he.textContent=O(G.ts),ne.appendChild(he);let $e=[N[Z.integration]];Z.layout&&Z.layout.toLowerCase()!=="scroll"&&$e.push(Z.layout);let Pe=$e.filter(Boolean).join(" \xB7 ");if(Pe){let Ae=document.createElement("span");Ae.className="admin-ui-chip admin-live-feed-tag",Ae.textContent=Pe,ne.appendChild(Ae)}let Oe=document.createElement("span");Oe.className="admin-live-feed-text",Oe.textContent=L(Z.text||"",80),Oe.title=Z.text||"",ne.appendChild(Oe);let Ke=document.createElement("span");Ke.className="admin-live-feed-identity",window.AdminIdentity&&Ke.appendChild(AdminIdentity.render({nickname:Z.nickname||"",fp:"",onNicknameClick:function(Ae){!Ae||!E||(E.value=Ae,E.dispatchEvent(new Event("input",{bubbles:!0})),E.focus())}})),ne.appendChild(Ke);let Ne=document.createElement("span");if(Ne.className="admin-live-feed-actions is-hover-reveal",Z.message_id){let Ae=document.createElement("button");Ae.type="button",Ae.className="admin-ui-chip admin-live-feed-action",Ae.textContent=ServerI18n.t("lfRecallBtn"),Ae.title=ServerI18n.t("lfRecallTitle"),Ae.addEventListener("click",je=>{je.stopPropagation(),s(G)}),Ne.appendChild(Ae)}let Re=document.createElement("button");if(Re.type="button",Re.className="admin-ui-chip is-danger admin-live-feed-action",Re.textContent=ServerI18n.t("blockKeywordBtn"),Re.title=ServerI18n.t("blockKeywordTitle"),Re.addEventListener("click",Ae=>{Ae.stopPropagation(),i("keyword",Z.text,G.id)}),Ne.appendChild(Re),Z.fingerprint){let Ae=document.createElement("button");Ae.type="button",Ae.className="admin-ui-chip is-warn admin-live-feed-action",Ae.textContent=ServerI18n.t("blockFpBtn"),Ae.title=ServerI18n.t("blockFpTitle").replace("{fp}",Z.fingerprint),Ae.addEventListener("click",je=>{je.stopPropagation(),i("fingerprint",Z.fingerprint,G.id)}),Ne.appendChild(Ae)}return ne.appendChild(Ne),ne.classList.add("is-clickable"),ne.addEventListener("click",Ae=>{Ae.target.closest(".admin-live-feed-actions")||t(G)}),ne.addEventListener("keydown",Ae=>{Ae.key!=="Enter"||Ae.target.closest("button")||(Ae.preventDefault(),t(G))}),ne}function t(G){window.AdminMessageDrawer&&typeof window.AdminMessageDrawer.open=="function"&&window.AdminMessageDrawer.open(G)}async function s(G){let Z=G&&G.data&&G.data.message_id;if(!Z)return;let ne=await window.AdminModeration.recall(Z);if(!ne.ok){console.error("[LiveFeed] Recall failed:",ne.error),showToast(ServerI18n.t("lfRecallFailed"),!1);return}G.recalled=!0;let he=r(G.id);he&&he.classList.add("is-recalled"),showToast(ServerI18n.t("lfRecallDone"))}async function i(G,Z,ne){if(!(!Z||!await(G==="keyword"?window.AdminModeration.blockKeyword:window.AdminModeration.blockFingerprint).call(window.AdminModeration,Z))){if(ne){let Pe=x.find(Oe=>Oe.id===ne);Pe&&(Pe.muted=!0)}else x.forEach(Pe=>{G==="keyword"&&Pe.data.text===Z&&(Pe.muted=!0),G==="fingerprint"&&Pe.data.fingerprint===Z&&(Pe.muted=!0)});e()}}function r(G){if(!b||!G)return null;let Z=b.children;for(let ne=0;ne<Z.length;ne++)if(Z[ne].dataset&&Z[ne].dataset.id===G)return Z[ne];return null}function m(){let G=document.activeElement,Z=G&&G.closest?G.closest(".admin-live-feed-row"):null;return Z?Z.dataset.id:null}function o(G){if(!G)return;let Z=r(G);Z&&document.activeElement!==Z&&Z.focus({preventScroll:!0})}function e(){if(!b)return;let G=m(),Z=document.createDocumentFragment(),ne=x.filter(he=>k(he)&&g(he));for(let he=ne.length-1;he>=0;he--)Z.appendChild(l(ne[he]));if(b.textContent="",Z.childNodes.length===0){let he=T?d("paused"):x.length===0?d("empty"):d("no-result");b.appendChild(he)}else b.appendChild(Z);f(),o(G)}function n(G){if(!b||!k(G)||!g(G))return null;let Z=b.querySelector("[data-empty-kind='live-feed']");Z&&Z.remove();let ne=b.scrollTop<=8,he=l(G);if(ne)b.insertBefore(he,b.firstChild);else{let $e=b.scrollHeight;b.insertBefore(he,b.firstChild),b.scrollTop+=b.scrollHeight-$e,w+=1}return he}function a(){let G=x.length-200;if(G<=0)return;x.splice(0,G).forEach(ne=>{let he=r(ne.id);he&&he.remove()})}function f(){U(),V(),C()}function I(G,Z){let ne={ts:typeof Z=="number"&&Z>0?Z*1e3:Date.now(),data:G,id:G&&G.message_id?"m"+G.message_id:"e"+ ++$};if(G&&G.status==="blocked"&&(ne.muted=!0),T){F.push(ne),V(),C();return}x.push(ne),n(ne),a(),f()}function C(){let G=document.querySelector("[data-lf-jump]"),Z=document.querySelector("[data-lf-jump-n]");if(!G||!Z)return;let ne=F.length,he=ne>0?ne:w;he>0?(G.hidden=!1,Z.textContent=String(he)):G.hidden=!0}function D(){T&&oe(),w=0,b&&(b.scrollTop=0),C()}function U(){let G=document.querySelector("[data-lf-state]");G&&(G.className=T?"ui-status is-warning":"ui-status is-success",G.textContent=T?ServerI18n.t("lfAutoScrollPaused"):ServerI18n.t("lfAutoScrollOn"))}function V(){let G=document.getElementById(_)||document,Z=(ne,he)=>{let $e=G.querySelector(ne);$e&&($e.textContent=String(he))};Z("[data-cnt-all]",x.length),Z("[data-cnt-mut]",x.filter(ne=>ne.muted).length)}function oe(){if(T=!T,b&&b.setAttribute("aria-live",T?"off":"polite"),P&&(P.textContent=T?ServerI18n.t("resumeBtn"):ServerI18n.t("pauseBtn"),P.classList.toggle("is-primary",T),P.classList.toggle("is-ghost",!T)),T)V(),C();else{for(let G of F)x.push(G);F=[],x.length>200&&x.splice(0,x.length-200),w=0,e()}}function W(){let G=document.getElementById("settings-grid");if(!G)return!1;let Z=`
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
      </div>`;return G.insertAdjacentHTML("beforeend",Z),!0}let R=!1,h=null,S=0,j=1500,q=15e3,K=null,X=!1,ee=3e4,ie=null,ce=!1,me=0;function Te(){return!!(ie&&window.EventSource&&ie.readyState===window.EventSource.OPEN)}function Ie(){Te()&&Date.now()-me<ee||Le()}async function Le(){if(X){ce=!0;return}X=!0,me=Date.now();try{let G=await fetch("/admin/live-feed/recent?since="+encodeURIComponent(S),{credentials:"same-origin"});if(!G.ok)return;let Z=await G.json();if(Array.isArray(Z.entries)){for(let ne of Z.entries)if(!(!ne||!ne.data)){if(typeof ne.seq=="number"){if(ne.seq<=S)continue;S=ne.seq}I(ne.data,ne.ts)}}typeof Z.next_since=="number"&&Z.next_since>S&&(S=Z.next_since)}catch{}finally{X=!1,ce&&(ce=!1,Le())}}function Y(){let G=K&&!document.hidden&&window.EventSource;G&&!ie?(ie=new EventSource("/admin/live-feed/events"),ie.onmessage=Z=>{let ne=Number(Z.data);(!Number.isFinite(ne)||ne>S)&&Le()}):!G&&ie&&(ie.close(),ie=null)}function te(){let G=document.getElementById("admin-mobile-nav-root");return G&&getComputedStyle(G).display!=="none"}let de=null,re=!1;function pe(){return!!document.querySelector('.admin-dash-grid[data-active-leaf="queue"]')}function ue(G){let Z=document.querySelector("[data-mn-badge='pending']");Z&&(Z.textContent!==String(G)&&(Z.textContent=String(G)),Z.toggleAttribute("hidden",G===0));let ne=document.getElementById(_);if(!ne)return;let he=ne.querySelector("[data-cnt-q]");he&&he.textContent!==String(G)&&(he.textContent=String(G));let $e=ne.querySelector("[data-lf-pending-link]");$e&&$e.classList.toggle("has-pending",G>0)}async function be(){if(!(re||pe()||document.hidden||!(K||te()))){re=!0;try{let G=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!G.ok)return;let Z=await G.json(),ne=Array.isArray(Z.pending)?Z.pending.length:0;pe()||ue(ne)}catch{}finally{re=!1}}}function Ee(){if(R)return;R=!0;function G(){clearInterval(h),clearInterval(de),Y()}function Z(){clearInterval(de),!(document.hidden||!(K||te()))&&(be(),de=setInterval(be,K?5e3:8e3))}function ne($e=!1){G(),!document.hidden&&((K||$e)&&Le(),Y(),h=setInterval(Ie,K?j:q),Z())}function he($e){if(K===$e)return;let Pe=K===null;K=$e,ne(Pe)}document.addEventListener("admin-route-applied",({detail:$e})=>{he($e.route==="live")}),queueMicrotask(()=>{K===null&&he(!0)}),document.addEventListener("visibilitychange",()=>ne()),window.matchMedia?.("(max-width: 768px)")?.addEventListener?.("change",Z),window.addEventListener("beforeunload",G)}function Ce(){window.DANMU_CONFIG?.session?.logged_in&&!document.getElementById(_)&&W()&&(Fe(),e())}function Fe(){b=document.getElementById("liveFeedList"),P=document.getElementById("liveFeedPauseBtn"),E=document.getElementById("liveFeedSearch");let G=document.getElementById("liveFeedClearBtn"),Z=document.querySelectorAll(".admin-live-feed-tab");P&&P.addEventListener("click",oe),G&&G.addEventListener("click",()=>{x=[],F=[],w=0,e()});let ne=document.querySelector("[data-lf-jump-btn]");if(ne&&ne.addEventListener("click",D),b&&b.addEventListener("scroll",()=>{b.scrollTop<=8&&w>0&&(w=0,C())},{passive:!0}),Z.forEach(he=>{he.addEventListener("click",()=>{Z.forEach($e=>$e.classList.remove("is-active")),he.classList.add("is-active"),B=he.dataset.tab||"all",e()})}),E){let he=null;E.addEventListener("input",()=>{clearTimeout(he),he=setTimeout(()=>{M=E.value.trim(),e()},200)})}Ee()}function Me(G){if(!("ontouchstart"in window))return;let Z=0,ne=0,he=0,$e=null,Pe=null,Oe=!1;function Ke(Ne){if(Ne.querySelector(".admin-live-feed-row__swipe-actions"))return;let Re=Ne.dataset.id,Ae=x.find(Ve=>Ve.id===Re),je=!!(Ae&&Ae.data&&Ae.data.message_id),Ue=document.createElement("div");Ue.className="admin-live-feed-row__swipe-actions",Ue.innerHTML=`
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--mask" data-swipe-act="recall" ${je?"":"disabled"}>
          <span class="admin-live-feed-row__swipe-btn-icon">\u25CC</span>${ServerI18n.t("lfRecallBtn")}
        </button>
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--ban" data-swipe-act="ban">
          <span class="admin-live-feed-row__swipe-btn-icon">\u2298</span>${ServerI18n.t("lfSwipeBan")}
        </button>`,Ue.addEventListener("click",function(Ve){let ze=Ve.target.closest("[data-swipe-act]");if(!ze||ze.disabled)return;let Je=Ne.dataset.id,We=x.find(Qe=>Qe.id===Je);if(!We||!We.data)return;let Ye=ze.dataset.swipeAct;Ye==="ban"?We.data.fingerprint&&i("fingerprint",We.data.fingerprint,Je):Ye==="recall"&&s(We),Ne.classList.remove("is-swiped")}),Ne.appendChild(Ue)}G.addEventListener("touchstart",function(Ne){let Re=Ne.target.closest(".admin-live-feed-row");Re&&(Ne.target.closest(".admin-live-feed-row__swipe-actions")||($e=Re,Oe=!1,Z=Ne.touches[0].clientX,ne=Ne.touches[0].clientY,he=0))},{passive:!0}),G.addEventListener("touchmove",function(Ne){if(!$e||Oe)return;let Re=Ne.touches[0],Ae=Re.clientX-Z,je=Re.clientY-ne;if(Math.abs(je)>Math.abs(Ae)&&Math.abs(je)>12){Oe=!0;return}if(he=Ae,Ae<-10){Ke($e),Pe=$e,$e.classList.add("is-swiping");let Ue=Math.max(-180,Ae);$e.style.transform=`translateX(${Ue}px)`}else Ae>10&&$e.classList.contains("is-swiped")&&($e.style.transform="")},{passive:!0}),G.addEventListener("touchend",function(){$e&&($e.classList.remove("is-swiping"),$e.style.transform="",he<=-60?$e.classList.add("is-swiped"):$e.classList.remove("is-swiped"),$e=null,Pe=null,he=0)},{passive:!0})}function Be(){return b?Array.from(b.querySelectorAll(".admin-live-feed-row")):[]}function Q(){let G=Be(),Z=document.activeElement;for(let ne of G)if(ne===Z||ne.contains(Z))return ne;return null}function se(G){let Z=Be();if(!Z.length)return!1;let ne=Q(),he=ne?Z.indexOf(ne)+G:G>0?0:Z.length-1;return he=Math.max(0,Math.min(Z.length-1,he)),Z[he].focus(),Z[he].scrollIntoView({block:"nearest"}),!0}function le(G){let Z=Q();if(!Z)return!1;let ne=x.find($e=>$e.id===Z.dataset.id);if(!ne)return!1;let he=G==="keyword"?ne.data.text:ne.data.fingerprint;return he?(i(G,he,ne.id),!0):!1}window.AdminLiveFeed={updatePending:ue,getEntries:function(){return x.slice()},isVisible:function(){return!!(b&&b.offsetParent!==null)},isPaused:function(){return T},moveFocus:se,blockFocused:le,togglePause:function(){oe()}},document.addEventListener("admin-panel-rendered",Ce),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ce):Ce()})()});var Ut=we(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;document.addEventListener("admin-route-mount",({detail:t})=>{if(t.route!=="system"||t.leaf!=="integrations")return;let s=document.getElementById("settings-grid");s&&!document.getElementById("sec-plugins")&&v(s)});function v(t){let s=`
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
      `;t.insertAdjacentHTML("beforeend",s);let i=document.querySelector("[data-console-filters]");i&&i.addEventListener("click",m=>{let o=m.target.closest("[data-console-filter]");o&&(i.querySelectorAll("[data-console-filter]").forEach(e=>e.classList.toggle("is-active",e===o)),N=o.dataset.consoleFilter,B())}),document.getElementById("pluginsReloadBtn").addEventListener("click",l);let r=document.getElementById("sec-plugins");r.addEventListener("toggle",()=>{r.open&&b()}),w()}let p=0,_=0,N="all",x=[],F=80;function T(t){let s=(t||"INFO").toUpperCase();return s==="ERROR"?"is-error":s==="WARN"?"is-warn":s==="DEBUG"?"is-debug":"is-info"}function M(t){let s=new Date(t*1e3),i=r=>String(r).padStart(2,"0");return`${i(s.getHours())}:${i(s.getMinutes())}:${i(s.getSeconds())}`}function B(){let t=document.getElementById("pluginsConsoleBody");if(!t)return;let s=N==="all"?x:x.filter(i=>(i.level||"INFO").toUpperCase()===N);if(s.length===0){let i=N==="all"?"Console stream becomes live when plugins emit stdout/stderr.":`No ${N} lines yet \xB7 waiting\u2026`;t.innerHTML=`
          <div class="admin-plugins-console-line">
            <span class="ts">\u2014</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${i}</span>
          </div>`;return}t.innerHTML=s.map(i=>{let r=M(i.ts),m=(i.msg||"").replace(/[<>&"]/g,n=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[n]),o=(i.plugin||"\u2014").replace(/[<>&"]/g,n=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[n]),e=(i.level||"INFO").toUpperCase();return`<div class="admin-plugins-console-line">
          <span class="ts">${r}</span>
          <span class="lv ${T(i.level)}">${e}</span>
          <span class="plg">${o}</span>
          <span class="msg">${m}</span>
        </div>`}).join("")}async function $(){try{let t=await fetch(`/admin/plugins/console?since=${p}`,{credentials:"same-origin"});if(!t.ok)return;let s=await t.json();if(!Array.isArray(s.events)||s.events.length===0)return;for(x.unshift(...s.events);x.length>F;)x.pop();p=s.latest_seq||p,B()}catch{}}function w(){_||(_=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById("sec-plugins")},intervalMs:5e3,tick:$}))}async function b(){let t=document.getElementById("pluginsList");if(t)try{let s=await csrfFetch("/admin/plugins/list");if(!s.ok)throw new Error(`HTTP ${s.status}`);let i=await s.json(),r=i.plugins||[];if(P(i.upload_allowed!==!1),r.length===0){t.innerHTML='<div class="admin-plugins-row admin-plugins-empty"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("noPluginsFound")+"</span></div>",E([]);return}t.innerHTML=r.map(A).join(""),y(t),E(r)}catch(s){console.error("Failed to load plugins:",s),t.innerHTML='<div class="admin-plugins-row admin-plugins-empty is-error"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("loadPluginsFailed")+"</span></div>"}}function P(t){let s=document.getElementById("pluginsUploadBtn");s&&(s.disabled=!t,s.toggleAttribute("data-upload-disabled",!t),s.textContent=ServerI18n.t(t?"pluginsUploadBtnLabel":"pluginsUploadDisabled"),t?s.removeAttribute("title"):s.title="ALLOW_PLUGIN_UPLOAD")}function E(t){let s=t.length,i=t.filter(n=>n.enabled).length,r=s-i,m=t.map(n=>n.priority).filter(n=>typeof n=="number"),o=m.length?Math.round(m.reduce((n,a)=>n+a,0)/m.length):null,e=(n,a)=>{document.querySelectorAll(`[data-plugins-stat="${n}"]`).forEach(f=>{f.textContent=a})};e("loaded",s),e("running",i),e("paused",r),e("priority",o??"\u2014"),document.querySelectorAll("[data-plugins-count]").forEach(n=>{n.textContent=s})}function A(t){let{name:s,version:i,description:r,priority:m,enabled:o,is_user:e,file:n}=t,a=`plugin-toggle-${s}`,f=k(m),I=u(m),C=O(t),D=e&&n?`<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${c(n)}"
            data-plugin-name="${c(s)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${c(s)}">\u2298</button>`:"";return`
        <div class="admin-plugins-row" data-plugin="${c(s)}">
          <span class="admin-plugins-dot ${o?"is-running":"is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${c(s)}</div>
            ${r?`<div class="desc">${c(r)}</div>`:""}
          </div>
          <span class="admin-plugins-ver">${i?"v"+c(i):"\u2014"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${f}">${m??"\u2014"}${I?" \xB7 "+I:""}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${g(C)}">${C}</span>
          <div class="admin-plugins-toggle-cell">
            ${D}
            <label class="admin-plugins-switch" for="${a}">
              <input type="checkbox" id="${a}" role="switch"
                aria-checked="${!!o}" aria-label="Toggle plugin ${c(s)}"
                class="plugin-toggle admin-plugins-switch-input"
                data-plugin-name="${c(s)}"
                ${o?"checked":""} />
              <span class="admin-plugins-switch-track">
                <span class="admin-plugins-switch-thumb"></span>
              </span>
            </label>
          </div>
        </div>
      `}async function L(t,s){if(await window.HudConfirm?.open({icon:"\u2298",titleText:ServerI18n.t("pluginsRemoveModalTitle",{name:t}),subtitle:ServerI18n.t("cfmSubUninstallPlugin"),severity:"danger",bodyText:ServerI18n.t("pluginsRemoveBody",{filename:s}),confirmLabel:ServerI18n.t("pluginsRemoveConfirm")}))try{let r=await csrfFetch("/admin/plugins/uninstall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:s})}),m=await r.json().catch(()=>({}));if(!r.ok){showToast(m.error||ServerI18n.t("pluginsToastRemoveFailed",{status:r.status}),!1);return}showToast(ServerI18n.t("pluginsToastRemoved",{name:t}),!0),await b()}catch(r){showToast(ServerI18n.t("pluginsToastNetError",{msg:r.message||""}),!1)}}function O(t){let s=t.file||t.path||t.source||"";if(typeof s=="string"){if(s.endsWith(".py"))return"PY";if(s.endsWith(".js"))return"JS"}return(t.language||"PY").toUpperCase()}function k(t){return t==null?"is-muted":t<=10?"is-danger":t<=50?"is-warn":"is-cyan"}function g(t){return t==="JS"?"is-cyan":t==="PY"?"is-warn":"is-muted"}function u(t){return t==null?"":t<=10?"CRITICAL":t<=50?"HIGH":"NORMAL"}function y(t){t.querySelectorAll(".plugin-toggle").forEach(s=>{s.addEventListener("change",async function(){let i=this.dataset.pluginName,r=this.checked;await d(i,r,this)})}),t.querySelectorAll(".plugin-uninstall").forEach(s=>{s.addEventListener("click",function(){L(this.dataset.pluginName,this.dataset.pluginFilename)})})}async function d(t,s,i){let r=s?"/admin/plugins/enable":"/admin/plugins/disable";try{let m=await csrfFetch(r,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:t})});if(!m.ok){let o=await m.json().catch(()=>({}));throw new Error(o.error||`HTTP ${m.status}`)}showToast(s?ServerI18n.t("pluginEnabled").replace("{name}",t):ServerI18n.t("pluginDisabled").replace("{name}",t),!0)}catch(m){console.error(`Failed to ${s?"enable":"disable"} plugin:`,m),showToast(m.message||ServerI18n.t("operationFailed"),!1),i&&(i.checked=!s)}}async function l(){let t=document.getElementById("pluginsReloadBtn");t&&(t.disabled=!0);try{let s=await csrfFetch("/admin/plugins/reload",{method:"POST"});if(!s.ok){let i=await s.json().catch(()=>({}));throw new Error(i.error||`HTTP ${s.status}`)}showToast(ServerI18n.t("pluginsReloaded"),!0),await b()}catch(s){console.error("Failed to reload plugins:",s),showToast(s.message||ServerI18n.t("reloadFailed"),!1)}finally{t&&(t.disabled=!1)}}})})()});var Kt=we(()=>{(function(){"use strict";let c=window.AdminUtils&&window.AdminUtils.escapeHtml||function(l){return String(l).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},v={"messages.read":"pluginsUploadPermMessagesRead","messages.block":"pluginsUploadPermMessagesBlock","filters.add":"pluginsUploadPermFiltersAdd","session.read":"pluginsUploadPermSessionRead","overlay.write":"pluginsUploadPermOverlayWrite"},p=null,_=null;function N(){return p||(p=document.createElement("div"),p.className="admin-pu-backdrop",p.hidden=!0,p.innerHTML=`
      <div class="admin-pu-modal" role="dialog" aria-label="${ServerI18n.t("pluginsUploadTitle")}">
        <header class="admin-pu-head">
          <span class="admin-ui-monolabel" style="color: var(--color-ink-accent)">${ServerI18n.t("pluginsUploadTitle")}</span>
          <button type="button" class="admin-pu-close" aria-label="${ServerI18n.t("pluginsUploadCloseAriaLabel")}" data-pu-close>${window.AdminUtils.closeIcon}</button>
        </header>
        <nav class="admin-pu-steps" data-pu-steps aria-label="${ServerI18n.t("pluginsUploadProgressAriaLabel")}"></nav>
        <div class="admin-pu-body" data-pu-body></div>
      </div>`,document.body.appendChild(p),p.addEventListener("click",l=>{(l.target.matches("[data-pu-close]")||l.target===p)&&d()}),p)}function x(l){return[ServerI18n.t("pluginsUploadStepPick"),ServerI18n.t("pluginsUploadStepValidate"),ServerI18n.t("pluginsUploadStepConfirm"),ServerI18n.t("pluginsUploadStepInstall")].map((s,i)=>{let r=i+1,m=r<l,e=m?"is-done":r===l?"is-active":"";return(i>0?`<span class="admin-pu-step-line ${m?"is-done":""}"></span>`:"")+`<div class="admin-pu-step ${e}">
          <span class="circle">${m?"\u2713":r}</span>
          <span class="label">${s}</span>
        </div>`}).join("")}function F(l,t){_.step=l;let s=p.querySelector("[data-pu-steps]");s&&(s.innerHTML=x(l));let i=p.querySelector("[data-pu-body]");i&&(i.innerHTML=t)}function T(l){let t=l==="error-type"?ServerI18n.t("pluginsUploadErrorType"):l==="error-size"?ServerI18n.t("pluginsUploadErrorSize"):l==="error-multi"?ServerI18n.t("pluginsUploadErrorMulti"):l==="dragover"?ServerI18n.t("pluginsUploadDragoverMsg"):ServerI18n.t("pluginsUploadDropzoneMsg"),s=(l||"").startsWith("error")?"\u2715":l==="dragover"?"\u2193":"\u2191";return`
      <div class="admin-pu-step1">
        <div class="admin-pu-dropzone ${(l||"").startsWith("error")?"is-error":l==="dragover"?"is-over":""}" data-pu-dropzone>
          <div class="admin-pu-dropzone-icon">${s}</div>
          <div class="admin-pu-dropzone-msg">${c(t)}</div>
          <div class="admin-pu-dropzone-hint">${ServerI18n.t("pluginsUploadDropzoneHint")}</div>
          <input type="file" accept=".py" data-pu-file hidden />
        </div>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-close>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-primary admin-pu-btn" data-pu-browse>${ServerI18n.t("pluginsUploadBrowseFile")}</button>
        </footer>
      </div>`}function M(){let l=p.querySelector("[data-pu-dropzone]"),t=p.querySelector("[data-pu-file]"),s=p.querySelector("[data-pu-browse]");s&&s.addEventListener("click",()=>t&&t.click()),t&&t.addEventListener("change",()=>{t.files&&t.files[0]&&B(t.files[0])}),l&&(l.addEventListener("click",()=>t&&t.click()),l.addEventListener("dragover",i=>{i.preventDefault(),l.classList.add("is-over")}),l.addEventListener("dragleave",()=>l.classList.remove("is-over")),l.addEventListener("drop",i=>{i.preventDefault(),l.classList.remove("is-over");let r=i.dataTransfer&&i.dataTransfer.files;if(!(!r||r.length===0)){if(r.length>1){F(1,T("error-multi")),M();return}B(r[0])}}))}function B(l){if(!l.name.match(/\.py$/i)){F(1,T("error-type")),M();return}if(l.size>256*1024){F(1,T("error-size")),M();return}_.file=l,F(2,$(l.name)),w(l)}function $(l){return`
      <div class="admin-pu-step2-loading">
        <div class="admin-pu-spinner"></div>
        <div class="admin-pu-loading-msg">${ServerI18n.t("pluginsUploadAnalyzing")}</div>
        <div class="admin-pu-loading-hint">${c(l)}</div>
      </div>`}async function w(l){try{let t=new FormData;t.append("file",l);let s=await window.csrfFetch("/admin/plugins/upload?dry_run=true",{method:"POST",body:t}),i=await s.json().catch(()=>({}));if(!s.ok&&!i.validation){window.showToast?.(i.error||ServerI18n.t("pluginsUploadToastUploadFailed",{status:s.status}),!1),F(1,T()),M();return}_.manifest=i.manifest||{},_.validation=i.validation||{},_.filename=i.filename||l.name,b(_)}catch(t){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:t.message||""}),!1),F(1,T()),M()}}function b(l){let t=l.manifest||{},s=l.validation||{},i="";if(!s.syntax_ok)i=P(s.syntax_err,l);else if(Object.keys(t).length===0)i=E(l);else{let r=(s.deps||[]).some(m=>m.status==="missing");i=O(t,s,l,r)}F(2,`<div class="admin-pu-step2">${i}</div>`),k()}function P(l,t){let s=l&&l.line?l.line:"?",i=l&&l.msg?l.msg:"syntax error";return`
      <div class="admin-pu-syntax-card">
        <div class="admin-pu-syntax-head">
          <span class="dot"></span>
          <span>SyntaxError \xB7 Line ${s}</span>
        </div>
        <pre class="admin-pu-syntax-body">${c(`>>> ${t.filename}
${i}`)}</pre>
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
      </footer>`}function A(l){return l==null?"is-muted":l<=10?"is-danger":l<=50?"is-warn":"is-cyan"}function L(l){if(l==null)return'<span class="admin-ui-pill admin-pu-pill is-muted">\u2014</span>';let t=A(l),s=l<=10?"CRITICAL":l<=50?"HIGH":"NORMAL";return`<span class="admin-ui-pill admin-pu-pill ${t}">${l} \xB7 ${s}</span>`}function O(l,t,s,i){let r=l.name||s.filename.replace(/\.(py|js)$/i,""),m=l.version?`v${c(l.version)}`:"\u2014",o=l.author?`@${c(l.author.replace(/^@/,""))}`:"\u2014",e=l.description||ServerI18n.t("pluginsUploadNoDescription"),n="PY",a="is-warn",f=Array.isArray(l.permissions)?l.permissions:[],I=Object.keys(v).map(oe=>{let W=f.includes(oe);return`
        <div class="admin-pu-perm-row ${W?"is-req":"is-not"}">
          <span class="dot">${W?"\u25CF":"\u25CB"}</span>
          <span class="key">${c(oe)}</span>
          <span class="label">${c(ServerI18n.t(v[oe]))}</span>
        </div>`}).join(""),C=t.deps||[],D=C.map(oe=>{let W=oe.status==="ok"?"is-ok":oe.status==="warn"?"is-warn":"is-err",R=oe.status==="ok"?"\u2713":oe.status==="warn"?"\u26A0":"\u2717";return`
        <div class="admin-pu-dep-row ${W}">
          <span class="dot">${R}</span>
          <span class="name">${c(oe.name)}</span>
          <span class="note">${c(oe.note||"")}</span>
        </div>`}).join(""),U=t.duplicate_name?`
      <div class="admin-pu-dup-banner">
        ${ServerI18n.t("pluginsUploadDupWarning",{name:`<span class="mono">${c(r)}</span>`})}
      </div>`:"",V=C.length===0?"":`
      <section class="admin-pu-section">
        <span class="admin-ui-monolabel">${ServerI18n.t("mlDependencies")}</span>
        <div class="admin-pu-dep-list">${D}</div>
      </section>`;return`
      ${U}
      <div class="admin-pu-manifest-card">
        <div class="admin-pu-manifest-head">
          <span class="name">${c(r)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${m}</span>
          <span class="author">${o}</span>
          <span class="admin-ui-pill admin-pu-pill ${a}" style="margin-left:auto">${n}</span>
        </div>
        <div class="admin-pu-manifest-desc">${c(e)}</div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPriority")}</span>
          ${L(l.priority)}
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPermissions")}</span>
          <div class="admin-pu-perm-list">${I}</div>
        </section>
        ${V}
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="${i?"admin-ui-action admin-pu-btn":"admin-ui-action is-warn admin-pu-btn"}" ${i?"disabled":""} data-pu-confirm>${i?ServerI18n.t("pluginsUploadFixDeps"):ServerI18n.t("pluginsUploadContinueInstall")}</button>
      </footer>`}function k(){let l=p.querySelector("[data-pu-back]");l&&l.addEventListener("click",()=>{_.file=null,_.manifest=null,_.validation=null,F(1,T()),M()});let t=p.querySelector("[data-pu-confirm]");t&&t.addEventListener("click",()=>g());let s=p.querySelector("[data-pu-no-manifest-ack]");s&&t&&s.addEventListener("change",()=>{t.disabled=!s.checked})}function g(){let l=_.manifest||{},t=l.name||(_.filename||"").replace(/\.(py|js)$/i,""),s=l.version?`v${c(l.version)}`:"\u2014",i=Array.isArray(l.permissions)?l.permissions:[],r=i.length===0?`<div class="admin-pu-confirm-empty">${ServerI18n.t("pluginsUploadNoPermsDeclared")}</div>`:i.map(e=>`<div class="admin-pu-confirm-perm">\u25CF <span class="mono">${c(e)}</span></div>`).join("");F(3,`
      <div class="admin-pu-confirm">
        <div class="admin-pu-confirm-icon">\u26A0</div>
        <div class="admin-pu-confirm-title">${ServerI18n.t("pluginsUploadConfirmTitle")}</div>
        <div class="admin-pu-confirm-hint">${ServerI18n.t("pluginsUploadConfirmHint")}</div>
        <div class="admin-pu-confirm-target">
          <span class="name">${c(t)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${s}</span>
        </div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadWillAccess")}</span>
          <div class="admin-pu-confirm-perms">${r}</div>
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
      </div>`);let m=p.querySelector("[data-pu-install]");m&&m.addEventListener("click",u);let o=p.querySelector("[data-pu-back]");o&&o.addEventListener("click",()=>b(_))}async function u(){F(4,`
      <div class="admin-pu-installing">
        <div class="admin-pu-spinner is-large"></div>
        <div class="admin-pu-installing-title">${ServerI18n.t("pluginsUploadInstalling")}</div>
        <div class="admin-pu-installing-progress" data-pu-progress>${ServerI18n.t("pluginsUploadProgressSteps")}</div>
        <div class="admin-pu-installing-hint">${ServerI18n.t("pluginsUploadDontClose")}</div>
      </div>`);try{let l=new FormData;l.append("file",_.file);let t=await window.csrfFetch("/admin/plugins/upload",{method:"POST",body:l}),s=await t.json().catch(()=>({}));if(!t.ok){window.showToast?.(s.error||ServerI18n.t("pluginsUploadToastInstallFailed",{status:t.status}),!1),b(_);return}window.showToast?.(ServerI18n.t("pluginsUploadToastInstalled",{name:s.name||_.filename}),!0),d();let i=document.getElementById("pluginsReloadBtn");i&&i.click()}catch(l){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:l.message||""}),!1),b(_)}}function y(){N(),_={step:1,file:null,manifest:null,validation:null,filename:null},F(1,T()),M(),p.hidden=!1,document.body.classList.add("admin-pu-open")}function d(){p&&(p.hidden=!0,document.body.classList.remove("admin-pu-open"),_=null)}window.AdminPluginUpload={open:y,close:d},document.addEventListener("click",l=>{let t=l.target.closest("#pluginsUploadBtn");t&&!t.disabled&&(l.preventDefault(),y())})})()});var Wt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v="sec-webhooks",p=12e3,_=[{slug:"on_danmu",labelKey:"webhooksEvtOnDanmu"},{slug:"on_danmu_blocked",labelKey:"webhooksEvtOnDanmuBlocked"},{slug:"on_poll_create",labelKey:"webhooksEvtOnPollCreate"},{slug:"on_poll_vote",labelKey:"webhooksEvtOnPollVote"},{slug:"on_poll_end",labelKey:"webhooksEvtOnPollEnd"},{slug:"on_session_start",labelKey:"webhooksEvtOnSessionStart"},{slug:"on_session_end",labelKey:"webhooksEvtOnSessionEnd"},{slug:"on_overlay_clear",labelKey:"webhooksEvtOnOverlayClear"},{slug:"on_audit_alert",labelKey:"webhooksEvtOnAuditAlert"},{slug:"on_plugin_change",labelKey:"webhooksEvtOnPluginChange"}];function N(r,m){return r?r.length>m?r.slice(0,m)+"\u2026":r:""}function x(r){if(!r)return"\u2014";try{let m=new Date(r),o=Math.max(0,(Date.now()-m.getTime())/1e3);return o<60?ServerI18n.t("webhooksTimeAgoSeconds",{n:Math.floor(o)}):o<3600?ServerI18n.t("webhooksTimeAgoMinutes",{n:Math.floor(o/60)}):o<86400?ServerI18n.t("webhooksTimeAgoHours",{n:Math.floor(o/3600)}):ServerI18n.t("webhooksTimeAgoDays",{n:Math.floor(o/86400)})}catch{return"\u2014"}}function F(r){if(!r)return"\u2014";try{return new URL(r).hostname}catch{return N(r,30)}}function T(r){return r==="active"?"is-success":r==="degraded"?"is-warn":"is-muted"}let M={hooks:[],deliveries:[],stats:null,selectedHookId:null,deliveryFilter:"all",pollTimer:0,eventCatalog:_,eventCatalogLoaded:!1};function B(){let r=document.getElementById("settings-grid");!r||document.getElementById(v)||(r.insertAdjacentHTML("beforeend",`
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
    `),$())}function $(){let r=document.getElementById(v);if(!r)return;let m=document.getElementById("wh-register-form");m&&m.addEventListener("submit",async e=>{e.preventDefault();let n=document.getElementById("wh-url").value.trim();if(!n)return;let a=Array.from(m.querySelectorAll('input[name="wh-event"]:checked')).map(D=>D.value);if(a.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let f=document.getElementById("wh-format").value,I=document.getElementById("wh-secret").value.trim(),C={url:n,events:a,format:f};I&&(C.secret=I);try{let D=await csrfFetch("/admin/webhooks/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(C)}),U=await D.json();D.ok&&U.hook_id?(showToast(ServerI18n.t("webhookRegistered")),m.reset(),L(),m.hidden=!0,await w()):showToast(U.error||ServerI18n.t("registrationFailed"),!1)}catch(D){console.error("Webhook register error:",D),showToast(ServerI18n.t("registrationFailed"),!1)}});async function o(e){let n=r.querySelector("[data-wh-try-result]"),a=document.getElementById("wh-url").value.trim(),f=Array.from(m.querySelectorAll('input[name="wh-event"]:checked')).map(D=>D.value);if(!a){document.getElementById("wh-url").focus();return}if(f.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let I={url:a,events:f,format:document.getElementById("wh-format").value},C=document.getElementById("wh-secret").value.trim();C&&(I.secret=C),e.disabled=!0,n.hidden=!1,n.dataset.state="pending",n.textContent=ServerI18n.t("webhooksTrySending");try{let D=await csrfFetch("/admin/webhooks/try",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(I)}),U=await D.json().catch(()=>({}));if(D.ok&&U.ok)n.dataset.state="ok",n.textContent=ServerI18n.t("webhooksTryOk",{status:U.status});else{n.dataset.state="fail";let V=U.error==="Validation failed"?ServerI18n.t("webhooksTryInvalid"):U.error||"";n.textContent=ServerI18n.t("webhooksTryFail",{reason:V})}}catch(D){n.dataset.state="fail",n.textContent=ServerI18n.t("webhooksTryFail",{reason:String(D&&D.message||D)})}finally{e.disabled=!1}}r.addEventListener("click",e=>{if(e.target.closest("[data-wh-action='show-add']")){m&&(m.hidden=!1);return}if(e.target.closest("[data-wh-action='hide-add']")){m&&(m.hidden=!0);return}let f=e.target.closest("[data-wh-action='try']");if(f){o(f);return}let I=e.target.closest("[data-wh-log-filter]");if(I){M.deliveryFilter=I.dataset.whLogFilter,r.querySelectorAll("[data-wh-log-filter]").forEach(h=>{h.classList.toggle("is-active",h.dataset.whLogFilter===M.deliveryFilter)}),y();return}let C=e.target.closest("[data-wh-action='test']");if(C){e.stopPropagation(),t(C.dataset.whHookId);return}let D=e.target.closest("[data-wh-action='settings']");if(D){e.stopPropagation(),d(D.dataset.whHookId);return}if(e.target.closest("[data-wh-action='close-detail']")){M.selectedHookId=null,l(),g();return}let V=e.target.closest("[data-wh-action='detail-ping']");if(V){t(V.dataset.whHookId);return}let oe=e.target.closest("[data-wh-action='detail-toggle']");if(oe){s(oe.dataset.whHookId,oe.dataset.whNextEnabled==="1");return}let W=e.target.closest("[data-wh-action='detail-delete']");if(W){i(W.dataset.whHookId);return}let R=e.target.closest("[data-wh-hook-row]");if(R&&!e.target.closest("button")){d(R.dataset.whHookId);return}}),M.stopPoll||(M.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(v)},intervalMs:p,tick:w}))}async function w(){await E(),await Promise.all([b(),P()]),O(),g(),y(),l()}async function b(){try{let m=await(await csrfFetch("/admin/webhooks/list")).json();M.hooks=Array.isArray(m.webhooks)?m.webhooks:[]}catch{M.hooks=[]}}async function P(){try{let r=await fetch("/admin/webhooks/deliveries?limit=50",{credentials:"same-origin"});if(!r.ok)return;let m=await r.json();M.deliveries=Array.isArray(m.deliveries)?m.deliveries:[],M.stats=m.stats||null}catch{}}async function E(){if(!M.eventCatalogLoaded)try{let r=await fetch("/admin/webhooks/events",{credentials:"same-origin"});if(r.ok){let m=await r.json(),o=Array.isArray(m.events)?m.events:[];o.length&&(M.eventCatalog=o)}}catch{}finally{M.eventCatalogLoaded=!0,L()}}function A(r){let m=r&&r.slug?String(r.slug):"";if(r&&r.labelKey){let f=ServerI18n.t(r.labelKey);return{slug:m,label:f?f+" \xB7 "+m:m,title:f}}let o=r&&r.zh?String(r.zh):"",e=r&&r.en?String(r.en):"",n=window.ServerI18n&&ServerI18n.currentLang||"zh",a=(r&&r[n]?String(r[n]):"")||e||o;return{slug:m,label:a?a+" \xB7 "+m:m,title:o&&e?o+" \xB7 "+e:o||e}}function L(){let r=document.querySelector("[data-wh-register-events]");r&&(r.innerHTML=M.eventCatalog.map(function(m){let o=A(m);if(!o.slug)return"";let e=o.slug==="on_danmu"?" checked":"";return'<label title="'+c(o.title)+'"><input type="checkbox" name="wh-event" value="'+c(o.slug)+'"'+e+" /> "+c(o.label)+"</label>"}).join(""))}function O(){let r=document.querySelector("[data-wh-stats]");if(!r)return;let m=M.stats||{endpoints_enabled:0,endpoints_total:0,deliveries_24h:0,failed_pending_retry:0,dropped_24h:0};r.innerHTML=`
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatEnabledLabel")}</div>
        <div class="v">${m.endpoints_enabled} / ${m.endpoints_total}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDeliveries24hLabel")}</div>
        <div class="v" style="color: var(--color-ink-success)">${m.deliveries_24h.toLocaleString?m.deliveries_24h.toLocaleString():m.deliveries_24h}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatFailedLabel")}</div>
        <div class="v" style="color:${m.failed_pending_retry>0?"var(--hud-amber)":"var(--color-text-secondary)"}">${m.failed_pending_retry}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDroppedLabel",{n:k()})}</div>
        <div class="v" style="color:${m.dropped_24h>0?"var(--hud-crimson)":"var(--color-text-secondary)"}">${m.dropped_24h}</div>
      </div>`}function k(){return M.hooks.length&&M.hooks[0].retry_count||3}function g(){let r=document.getElementById("wh-list"),m=document.querySelector("[data-wh-count]");if(r){if(m&&(m.textContent=String(M.hooks.length)),M.hooks.length===0){r.innerHTML="";let o=window.AdminEmpty.renderCustom({icon:"\u21CC",title:ServerI18n.t("webhooksEmptyTitle"),desc:ServerI18n.t("webhooksEmptyDesc"),actionLabel:ServerI18n.t("webhooksEmptyActionLabel"),action:()=>{let e=document.getElementById("wh-register-form");e&&(e.hidden=!1),document.getElementById("wh-url")?.focus()}});o.dataset.emptyKind="webhooks",r.appendChild(o);return}r.innerHTML=M.hooks.map(u).join("")}}function u(r){let m=c(r.id||""),o=Number(r.success_count)||0,e=Number(r.fail_count)||0,n=o+e,a=n>0?Math.round(o/n*1e3)/10:100,f=r.enabled!==!1,I=Number(r.last_status)||null,C=f?I&&I>=400||r.last_error?"degraded":"active":"paused",D=C==="active"?"var(--hud-lime)":C==="degraded"?"var(--hud-amber)":"var(--color-text-secondary)",U=C==="active"?"ACTIVE":C==="degraded"?"DEGRADED":"PAUSED",V=M.selectedHookId===r.id?" is-selected":"",oe=T(C),W=(r.events||[]).map(function(h){return'<span class="admin-ui-pill admin-wh-evt-chip">'+c(h)+"</span>"}).join(""),R=r.last_error?'<div class="admin-wh-card-warn">\u26A0 '+c(N(r.last_error,90))+"</div>":"";return`
      <article class="admin-wh-card${V}" data-wh-hook-row data-wh-hook-id="${m}">
        <div class="admin-wh-card-head">
          <span class="dot" style="background:${D};box-shadow:${f?"0 0 6px "+D:"none"}"></span>
          <span class="name">${c(F(r.url))}</span>
          <span class="admin-ui-pill admin-wh-status-pill ${oe}">${U}</span>
          <span class="last">last \xB7 ${c(x(r.last_delivery_at))}</span>
        </div>
        <div class="admin-wh-card-url">${c(r.url)}</div>
        <div class="admin-wh-card-events">${W}</div>
        ${R}
        <div class="admin-wh-card-foot">
          <div class="admin-wh-card-rate">
            <span class="lbl">${ServerI18n.t("whSuccessRate")}</span>
            <div class="bar"><div class="fill" style="width:${a}%;background:${D}"></div></div>
            <span class="pct" style="color:${D}">${a}%</span>
          </div>
          <span class="counter ok">\u2713 ${o.toLocaleString()}</span>
          <span class="counter ${e>0?"fail":"fail-zero"}">\u2717 ${e}</span>
          <button type="button" class="admin-ui-action admin-wh-card-btn" data-wh-action="test" data-wh-hook-id="${m}">${ServerI18n.t("webhooksCardTestBtn")}</button>
          <button type="button" class="admin-ui-action is-primary admin-wh-card-btn" data-wh-action="settings" data-wh-hook-id="${m}">${ServerI18n.t("webhooksCardSettingsBtn")}</button>
        </div>
      </article>`}function y(){let r=document.getElementById("wh-log-list");if(!r)return;let m=M.deliveries.filter(function(o){return M.deliveryFilter==="all"?!0:M.deliveryFilter==="failed"?!o.ok:M.deliveryFilter==="2xx"?o.code&&o.code>=200&&o.code<300:M.deliveryFilter==="5xx"?o.code&&o.code>=500:!0});if(m.length===0){r.innerHTML=`<div class="admin-wh-empty">${ServerI18n.t("webhooksLogEmpty")}</div>`;return}r.innerHTML=m.map(function(o){let e=o.ts?new Date(o.ts).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014",n=o.code?String(o.code):"\u2014",a=o.ok?"var(--hud-lime)":"var(--hud-crimson)",f=o.duration_ms?o.duration_ms>=1e3?(o.duration_ms/1e3).toFixed(1)+"s":o.duration_ms+"ms":"\u2014",I=o.ok?"var(--color-text-strong)":"var(--hud-amber)",C=c(F(o.hook_url||"")),D=(o.retries||0)===0?"\u2014":"\xD7"+o.retries,U=(o.retries||0)>0?"var(--hud-amber)":"var(--color-text-muted)";return`
        <div class="admin-wh-log-row${o.dropped?" is-dropped":""}">
          <span class="time">${c(e)}</span>
          <span class="code" style="color:${a};border-color:${a}55;background:${a}15;">${n}</span>
          <span class="dur" style="color:${I}">${c(f)}</span>
          <span class="ep">${C}</span>
          <span class="evt">${c(o.event||"")}</span>
          <span class="retry" style="color:${U}">${D}</span>
        </div>`}).join("")}function d(r){M.selectedHookId=r,g(),l()}function l(){let r=document.querySelector("[data-wh-detail]");if(!r)return;let m=M.hooks.find(function(C){return C.id===M.selectedHookId});if(!m){r.hidden=!0,r.innerHTML="";return}r.hidden=!1;let o=m.enabled!==!1,e=Number(m.last_status)||null,n=o?e&&e>=400||m.last_error?"var(--hud-amber)":"var(--hud-lime)":"var(--color-text-secondary)",a=new Set(m.events||[]),f=M.eventCatalog.map(function(C){let D=A(C),U=a.has(D.slug);return'<label class="admin-ui-chip admin-wh-detail-evt '+(U?"is-active is-on":"")+'" title="'+c(D.title)+'"><span aria-hidden="true">'+(U?"\u2713":"\u25CB")+"</span><span>"+c(D.label)+"</span></label>"}).join(""),I={event:m.events&&m.events[0]||"on_danmu",ts:Math.floor(Date.now()/1e3),hook_id:m.id,data:{text:ServerI18n.t("webhooksSamplePayloadText"),color:"#ffffff",size:50}};r.innerHTML='<div class="admin-wh-detail-head"><span class="dot" style="background:'+n+";box-shadow:0 0 6px "+n+'"></span><span class="name">'+c(F(m.url))+'</span><span class="admin-ui-spacer" aria-hidden="true"></span><button type="button" class="admin-ui-action admin-wh-detail-close" data-wh-action="close-detail" aria-label="'+ServerI18n.t("webhooksCloseAriaLabel")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("webhooksEventSubscriptionsLabel")+'</div><div class="admin-wh-detail-events">'+f+'</div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whRetryPolicy")+'</div><div class="admin-wh-detail-policy"><div><span class="k">Max retries</span><span class="v">'+(m.retry_count!=null?m.retry_count:3)+'</span></div><div><span class="k">Backoff</span><span class="v">exponential \xB7 1s \u2192 2s \u2192 4s</span></div><div><span class="k">Timeout</span><span class="v">5,000 ms</span></div><div><span class="k">HMAC sign</span><span class="v" style="color: var(--color-ink-success)">'+(m.secret?"SHA-256 \xB7 X-Webhook-Signature":ServerI18n.t("webhooksSecretNotSet"))+'</span></div></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whPayloadSample")+'</div><pre class="admin-wh-detail-payload">'+c(JSON.stringify(I,null,2))+'</pre><div class="admin-wh-detail-actions"><button type="button" class="admin-ui-action is-primary admin-wh-detail-action" data-wh-action="detail-ping" data-wh-hook-id="'+c(m.id)+'">'+ServerI18n.t("webhooksDetailPingBtn")+'</button><button type="button" class="admin-ui-action is-warn admin-wh-detail-action" data-wh-action="detail-toggle" data-wh-hook-id="'+c(m.id)+'" data-wh-next-enabled="'+(o?"0":"1")+'">'+(o?ServerI18n.t("webhooksDetailPauseBtn"):ServerI18n.t("webhooksDetailEnableBtn"))+'</button><button type="button" class="admin-ui-action is-danger admin-wh-detail-action" data-wh-action="detail-delete" data-wh-hook-id="'+c(m.id)+'">'+ServerI18n.t("webhooksDetailDeleteBtn")+"</button></div>"}async function t(r){if(r)try{let m=await csrfFetch("/admin/webhooks/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:r})}),o=await m.json();m.ok?showToast(ServerI18n.t("testPayloadSent")):showToast(o.error||ServerI18n.t("testFailed"),!1),setTimeout(w,1500)}catch(m){console.error("Webhook test error:",m),showToast(ServerI18n.t("testFailed"),!1)}}async function s(r,m){if(r)try{let o=await csrfFetch("/admin/webhooks/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:r,enabled:m})}),e=await o.json();if(!o.ok){showToast(e.error||ServerI18n.t("webhooksToggleFailed"),!1);return}let n=M.hooks.find(function(a){return a.id===r});n&&(n.enabled=e.enabled),showToast(e.enabled?ServerI18n.t("webhooksEnabledToast"):ServerI18n.t("webhooksPausedToast")),O(),g(),l()}catch(o){console.error("Webhook toggle error:",o),showToast(ServerI18n.t("webhooksToggleFailed"),!1)}}async function i(r){if(!(!r||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("webhooksDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteWebhook"),severity:"danger",body:ServerI18n.t("deleteWebhookConfirm"),confirmLabel:ServerI18n.t("webhooksConfirmDeleteLabel")})))try{let o=await csrfFetch("/admin/webhooks/unregister",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:r})}),e=await o.json();o.ok?(showToast(ServerI18n.t("webhookDeleted")),M.selectedHookId===r&&(M.selectedHookId=null),w()):showToast(e.error||ServerI18n.t("deleteFailed"),!1)}catch(o){console.error("Webhook delete error:",o),showToast(ServerI18n.t("deleteFailed"),!1)}}document.addEventListener("admin-route-mount",({detail:r})=>{r.route==="system"&&r.leaf==="integrations"&&B()})})()});var Gt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v="sec-sounds",p=null,_=[],N=[];async function x(){try{let u=await window.csrfFetch("/admin/sounds/list",{method:"GET"});if(!u.ok)throw new Error(await u.text());let y=await u.json();_=y.sounds||[],N=y.rules||[],window.AdminTabs?.setTabCount?.("assets","sounds",_.length||"")}catch(u){console.error("Failed to fetch sounds:",u),window.showToast(ServerI18n.t("loadSoundsFailed"),!1),_=[],N=[]}}async function F(u,y){let d=new FormData;d.append("file",u),d.append("name",y);let l=await window.csrfFetch("/admin/sounds/upload",{method:"POST",body:d}),t=await l.json();if(!l.ok)throw new Error(t.error||"Upload failed");return t}async function T(u){let y=await window.csrfFetch("/admin/sounds/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:u})}),d=await y.json();if(!y.ok)throw new Error(d.error||"Delete failed");return d}async function M(u){let y=await window.csrfFetch("/admin/sounds/rules/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),d=await y.json();if(!y.ok)throw new Error(d.error||"Failed to add rule");return d}async function B(u){let y=await window.csrfFetch("/admin/sounds/rules/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:u})}),d=await y.json();if(!y.ok)throw new Error(d.error||"Failed to delete rule");return d}function $(){let u=document.getElementById("soundsList");if(u){if(_.length===0){u.innerHTML="";var y=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundsUploaded"),desc:ServerI18n.t("soundsEmptyDesc")});y.dataset.emptyKind="sounds",y.style.gridColumn="1 / -1",u.appendChild(y);return}u.innerHTML=_.map(function(l){var t=c(l.name),s=Math.round((l.volume!=null?l.volume:1)*100);return'<div class="admin-sounds-tile" data-sound-name="'+c(l.name)+'"><div class="name" title="'+t+'">'+t+'</div><div class="admin-sounds-tile-volume" style="display:flex;align-items:center;gap:6px;margin-top:6px"><span class="admin-ui-monolabel" style="font-size:11px">'+ServerI18n.t("mlVolume")+'</span><input type="range" class="sound-volume-slider" data-name="'+c(l.name)+'" min="0" max="100" step="1" value="'+s+'" style="flex:1;min-width:80px;max-width:120px;accent-color:var(--color-primary)" /><span class="admin-ui-monolabel sound-volume-label" data-name="'+c(l.name)+'" style="min-width:32px;text-align:right">'+s+'%</span></div><div class="actions" style="margin-top:6px"><button type="button" class="admin-ui-chip is-active sound-play-btn" data-name="'+c(l.name)+'">'+c(ServerI18n.t("previewBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sound-delete-btn" data-name="'+c(l.name)+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}).join(""),u.querySelectorAll(".sound-play-btn").forEach(function(l){l.addEventListener("click",function(){var t=l.dataset.name,s=_.find(function(i){return i.name===t});s&&(p&&(p.pause(),p=null),p=new Audio(s.url),p.volume=.5,p.play().catch(function(i){console.warn("Audio preview failed:",i)}))})}),u.querySelectorAll(".sound-delete-btn").forEach(function(l){l.addEventListener("click",async function(){var t=l.dataset.name;if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("soundsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSound"),severity:"danger",bodyText:ServerI18n.t("deleteSoundConfirm").replace("{name}",t),confirmLabel:ServerI18n.t("soundsDeleteConfirm")}))try{await T(t),window.showToast(ServerI18n.t("soundDeleted").replace("{name}",t),!0),await x(),$(),b()}catch(i){window.showToast(i.message,!1)}})});var d={};u.querySelectorAll(".sound-volume-slider").forEach(function(l){var t=l.dataset.name,s=u.querySelector('.sound-volume-label[data-name="'+CSS.escape(t)+'"]');l.addEventListener("input",function(){s&&(s.textContent=l.value+"%"),clearTimeout(d[t]),d[t]=setTimeout(function(){w(t,Number(l.value)/100)},300)}),l.addEventListener("change",function(){clearTimeout(d[t]),w(t,Number(l.value)/100)})})}}async function w(u,y){try{var d=await window.csrfFetch("/admin/sounds/"+encodeURIComponent(u)+"/volume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({volume:y})}),l=await d.json();if(!d.ok){window.showToast(l.error||"Volume update failed",!1);return}var t=_.find(function(s){return s.name===u});t&&(t.volume=y),window.showToast(ServerI18n.t("soundsToastVolumeSaved",{pct:Math.round(y*100)}),!0)}catch(s){console.warn("[admin-sounds] volume save failed:",s),window.showToast("Network error",!1)}}function b(){let u=document.getElementById("ruleSoundName");if(!u)return;let y=u.value;if(u.innerHTML="",_.length===0){let d=document.createElement("option");d.value="",d.textContent=ServerI18n.t("noSoundsAvailable"),d.disabled=!0,u.appendChild(d);return}_.forEach(d=>{let l=document.createElement("option");l.value=d.name,l.textContent=d.name,u.appendChild(l)}),y&&[...u.options].some(d=>d.value===y)&&(u.value=y)}function P(){let u=document.getElementById("rulesList");if(u){if(N.length===0){u.innerHTML="";var y=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundRules"),desc:ServerI18n.t("soundsRulesEmptyDesc")});y.dataset.emptyKind="sound-rules",u.appendChild(y);return}u.innerHTML=N.map(function(d){var l=d.trigger_type==="all"?ServerI18n.t("triggerAllMessages"):d.trigger_type==="keyword"?ServerI18n.t("triggerKeywordPrefix").replace("{value}",d.trigger_value):ServerI18n.t("triggerEffectPrefix").replace("{value}",d.trigger_value),t=Math.round((d.volume!=null?d.volume:1)*100),s=ServerI18n.t("soundDetailLine").replace("{sound}",d.sound_name).replace("{vol}",t).replace("{cd}",d.cooldown!=null?d.cooldown:0);return'<div class="admin-sounds-rule" data-rule-id="'+c(String(d.id))+'"><div class="admin-sounds-rule-body"><div class="admin-sounds-rule-trigger">'+c(l)+'</div><div class="admin-sounds-rule-detail">'+c(s)+'</div></div><button type="button" class="admin-ui-chip is-danger sound-rule-del-btn" data-rule-id="'+c(String(d.id))+'">'+window.AdminUtils.closeIcon+"</button></div>"}).join(""),u.querySelectorAll(".sound-rule-del-btn").forEach(function(d){d.addEventListener("click",async function(){try{await B(d.dataset.ruleId),window.showToast(ServerI18n.t("soundRuleDeleted"),!0),await x(),P()}catch(l){window.showToast(l.message,!1)}})})}}function E(){let u=document.getElementById("soundUploadBtn");u&&u.addEventListener("click",async()=>{let y=document.getElementById("soundFileInput"),d=document.getElementById("soundNameInput"),l=y.files[0];if(!l){window.showToast(ServerI18n.t("selectAudioFile"),!1);return}let t=d.value.trim();if(!t){window.showToast(ServerI18n.t("enterSoundName"),!1);return}u.disabled=!0,u.textContent=ServerI18n.t("uploadingStatus");try{await F(l,t),window.showToast(ServerI18n.t("soundUploaded").replace("{name}",t),!0),y.value="",d.value="",await x(),$(),b()}catch(s){window.showToast(s.message,!1)}finally{u.disabled=!1,u.textContent=ServerI18n.t("soundsUploadIdle")}})}function A(){let u=document.getElementById("addRuleBtn");u&&u.addEventListener("click",async()=>{let y=document.getElementById("ruleTriggerType").value,d=document.getElementById("ruleTriggerValue").value.trim(),l=document.getElementById("ruleSoundName").value,t=document.getElementById("ruleVolume"),s=document.getElementById("ruleCooldown");if(y!=="all"&&!d){window.showToast(ServerI18n.t("enterTriggerValue"),!1);return}if(!l){window.showToast(ServerI18n.t("selectSound"),!1);return}let i=parseInt(t.value,10)/100,r=parseInt(s.value,10)||0,m={trigger_type:y,trigger_value:y==="all"?"":d,sound_name:l,volume:Math.max(0,Math.min(1,i)),cooldown:Math.max(0,r)};u.disabled=!0;try{await M(m),window.showToast(ServerI18n.t("soundRuleAdded"),!0),document.getElementById("ruleTriggerValue").value="",await x(),P()}catch(o){window.showToast(o.message,!1)}finally{u.disabled=!1}})}function L(){let u=document.getElementById("ruleTriggerType"),y=document.getElementById("ruleTriggerValue");if(!u||!y)return;function d(){u.value==="all"?(y.disabled=!0,y.placeholder=ServerI18n.t("triggerValueAllPlaceholder"),y.value=""):u.value==="keyword"?(y.disabled=!1,y.placeholder=ServerI18n.t("triggerValueKeywordPlaceholder")):u.value==="effect"&&(y.disabled=!1,y.placeholder=ServerI18n.t("triggerValueEffectPlaceholder"))}u.addEventListener("change",d),d()}function O(){let u=document.getElementById("ruleVolume"),y=document.getElementById("ruleVolumeLabel");!u||!y||u.addEventListener("input",()=>{y.textContent=u.value+"%"})}function k(){return`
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
    `}async function g(){let u=document.getElementById("assets-grid");if(!(!u||document.getElementById(v))){if(u.insertAdjacentHTML("beforeend",k()),window.AdminSkeletons){let y=document.getElementById("soundsList");y&&(y.innerHTML="",y.appendChild(window.AdminSkeletons.listRows({rows:3})));let d=document.getElementById("rulesList");d&&(d.innerHTML="",d.appendChild(window.AdminSkeletons.listRows({rows:3})))}await x(),$(),b(),P(),E(),A(),L(),O()}}document.addEventListener("admin-route-mount",({detail:u})=>{u.route==="assets"&&g()})})()});var Vt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v=/^[a-zA-Z0-9_]{1,32}$/,p=".png,.gif,.webp",_="sec-emojis",N=[];function x(){return`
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
    `}function F(k){let g=":"+k.name+":",u=Number(k.used)||0,y=u>0?ServerI18n.t("emojisUsedCount",{n:u}):ServerI18n.t("emojisNeverUsed");return'<div class="admin-em-v4__tile" data-em-name="'+B(k.name)+'"><div class="admin-em-v4__tile-thumb"><img src="'+B(k.url)+'" alt="'+B(g)+'" loading="lazy" /></div><div class="admin-em-v4__tile-name">'+c(g)+'</div><div class="admin-em-v4__tile-meta">'+c(y)+'</div><span class="admin-em-v4__tile-dot" aria-label="enabled"></span><div class="admin-em-v4__tile-actions"><button type="button" class="emoji-copy-btn" data-label="'+B(g)+'" title="'+B(ServerI18n.t("copyToClipboard"))+'">'+ServerI18n.t("emojisCopyBtn")+'</button><button type="button" class="emoji-delete-btn" data-name="'+B(k.name)+'" title="'+B(ServerI18n.t("deleteEmoji"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function T(k){let g=document.querySelector("[data-em-quota-label]"),u=document.querySelector("[data-em-quota-fill]");if(!g||!u)return;let y=k.length,d=100;g.textContent=ServerI18n.t("emojisQuotaUsed",{n:y,max:d}),u.style.width=Math.min(100,y/d*100)+"%"}function M(k){let g=document.querySelector("[data-em-preview-body]");if(!g)return;if(!k||k.length===0){g.innerHTML='<span class="admin-em-v4__preview-empty">'+ServerI18n.t("emojisPreviewEmpty")+"</span>";return}let y=k.slice(0,3).map(d=>`<span class="admin-em-v4__preview-pair"><code>:${c(d.name)}:</code> \u2192 <img src="${B(d.url)}" alt=":${B(d.name)}:" /></span>`);g.innerHTML=ServerI18n.t("emojisPreviewTyping",{pairs:y.join(" \xB7 ")})}function B(k){return c(k)}function $(k){var g=document.getElementById("emojiGrid"),u=document.getElementById("emojiCount");g&&(!k||k.length===0?(window.AdminEmpty?(g.innerHTML="",g.appendChild(window.AdminEmpty.renderCustom({icon:"\u229E",title:ServerI18n.t("emojisEmptyTitle"),desc:ServerI18n.t("emojisEmptyDesc"),actionLabel:ServerI18n.t("emojisEmptyAction"),action:function(){var y=document.getElementById("emojiFileInput");y&&y.click()}}))):g.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("noEmojisUploaded"))+"</div>",u&&(u.textContent="0")):(g.innerHTML=k.map(F).join(""),u&&(u.textContent=String(k.length))),T(N),M(N))}function w(){var k=document.getElementById("emojiGrid");if(k)if(window.AdminSkeletons){k.innerHTML="";for(var g=0;g<8;g++){var u=document.createElement("div");u.className="admin-em-v4__tile admin-em-v4__tile--skel";var y=document.createElement("div");y.className="admin-em-v4__tile-thumb";var d=document.createElement("div");d.className="admin-skel",d.style.width="100%",d.style.height="100%",y.appendChild(d),u.appendChild(y);var l=document.createElement("div");l.className="admin-skel admin-skel-bar",l.style.width="60%",l.style.height="8px",l.style.margin="6px auto",u.appendChild(l),k.appendChild(u)}}else k.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadingEmojis"))+"</div>"}async function b(){try{var k=await fetch("/admin/emojis/list",{method:"GET",credentials:"same-origin"});if(!k.ok)throw new Error("HTTP "+k.status);var g=await k.json();N=g.emojis||[],window.AdminTabs?.setTabCount?.("assets","emojis",N.length||""),P()}catch(y){console.error("[admin-emojis] fetch failed:",y);var u=document.getElementById("emojiGrid");u&&(u.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadEmojiFailed"))+"</div>")}}function P(){var k=document.getElementById("emojiSearchInput"),g=(k&&k.value||"").trim().toLowerCase(),u=g?N.filter(function(y){return(y.name||"").toLowerCase().includes(g)}):N;$(u)}async function E(){var k=document.getElementById("emojiNameInput"),g=document.getElementById("emojiFileInput"),u=document.getElementById("emojiUploadBtn");if(!(!k||!g||!u)){var y=k.value.trim(),d=g.files&&g.files[0];if(!y){showToast(ServerI18n.t("emojiNameRequired"),!1),k.focus();return}if(!v.test(y)){showToast(ServerI18n.t("emojiNameInvalid"),!1),k.focus();return}if(!d){showToast(ServerI18n.t("emojiFileRequired"),!1);return}var l=d.name.split(".").pop().toLowerCase();if(!["png","gif","webp"].includes(l)){showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}u.disabled=!0,u.textContent=ServerI18n.t("uploadingStatus");try{var t=new FormData;t.append("name",y),t.append("emojifile",d);var s=await csrfFetch("/admin/emojis/upload",{method:"POST",body:t}),i=await s.json();s.ok?(showToast(i.message||ServerI18n.t("emojiUploadFallback")),k.value="",g.value="",await b()):showToast(i.error||ServerI18n.t("uploadFailed"),!1)}catch(r){console.error("[admin-emojis] upload error:",r),showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{u.disabled=!1,u.textContent=ServerI18n.t("emojisUploadBtnIdle")}}}async function A(k){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("emojisDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteEmoji"),severity:"danger",bodyText:ServerI18n.t("deleteEmojiConfirm").replace("{name}",k),confirmLabel:ServerI18n.t("emojisDeleteConfirm")}))try{var u=await csrfFetch("/admin/emojis/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:k})}),y=await u.json();u.ok?(showToast(y.message||ServerI18n.t("emojiDeleteFallback")),await b()):showToast(y.error||ServerI18n.t("deleteFailed"),!1)}catch(d){console.error("[admin-emojis] delete error:",d),showToast(ServerI18n.t("deleteNetworkError"),!1)}}function L(k){return window.AdminUtils.copyText(k,ServerI18n.t("copiedLabel").replace("{label}",k))}function O(){var k=document.getElementById("assets-grid");if(!(!k||document.getElementById(_))){k.insertAdjacentHTML("beforeend",x());var g=document.getElementById("emojiUploadBtn");g&&g.addEventListener("click",E);var u=document.getElementById("emojiNameInput");u&&u.addEventListener("keydown",function(s){s.key==="Enter"&&(s.preventDefault(),E())});var y=document.getElementById("emojiSearchInput");y&&y.addEventListener("input",P);var d=document.getElementById("emojiGrid");d&&d.addEventListener("click",function(s){var i=s.target.closest(".emoji-copy-btn");if(i){L(i.dataset.label);return}var r=s.target.closest(".emoji-delete-btn");r&&A(r.dataset.name)});var l=document.querySelector("[data-em-dropzone]"),t=document.getElementById("emojiFileInput");l&&t&&(["dragenter","dragover"].forEach(function(s){l.addEventListener(s,function(i){i.preventDefault(),l.classList.add("is-dragover")})}),["dragleave","drop"].forEach(function(s){l.addEventListener(s,function(i){i.preventDefault(),l.classList.remove("is-dragover")})}),l.addEventListener("drop",function(s){var i=s.dataTransfer&&s.dataTransfer.files&&s.dataTransfer.files[0];if(i){var r=new DataTransfer;r.items.add(i),t.files=r.files;var m=document.getElementById("emojiNameInput");if(m&&!m.value){var o=i.name.replace(/\.[a-z0-9]+$/i,"").replace(/[^a-zA-Z0-9_]/g,"_");m.value=o.slice(0,32),m.focus()}l.classList.add("is-dropping"),setTimeout(function(){l.classList.remove("is-dropping")},1200)}})),w(),b()}}document.addEventListener("admin-route-mount",({detail:k})=>{k.route==="assets"&&O()})})()});var zt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml,v="sec-stickers",p=["png","gif","webp"],_=".gif,.png,.webp",N="__all__",x=[],F=[],T=N;function M(y){return c(y)}function B(){var y=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,d=y?`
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
            ${y?`<div class="admin-ui-card">${d}</div>`:""}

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
    `}function $(y){return y===N?x.length:x.filter(function(d){return d.pack_id===y}).length}function w(){var y=document.getElementById("stickerPackList");if(y){var d='<button type="button" class="admin-stickers-pack'+(T===N?" is-active":"")+'" data-pack="'+N+'"><span class="admin-ui-dot is-success"></span><span class="admin-stickers-pack-name">'+ServerI18n.t("stickersAllPacks")+'</span><span class="admin-stickers-pack-count">'+$(N)+"</span></button>";F.forEach(function(l){var t=l.enabled?"is-success":"is-muted",s="admin-stickers-pack"+(l.id===T?" is-active":""),i=l.id==="default",r=i?"":'<div class="admin-stickers-pack-actions" style="display:flex;gap:4px;flex-wrap:wrap;padding-left:14px"><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="rename" data-pack-id="'+M(l.id)+'" title="'+ServerI18n.t("stickersRenameTitle")+'">\u270E</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="up" data-pack-id="'+M(l.id)+'" title="'+ServerI18n.t("stickersMoveUp")+'">\u2191</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="down" data-pack-id="'+M(l.id)+'" title="'+ServerI18n.t("stickersMoveDown")+'">\u2193</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="toggle" data-pack-id="'+M(l.id)+'" title="'+(l.enabled?ServerI18n.t("stickersDisable"):ServerI18n.t("stickersEnable"))+'">'+ServerI18n.t(l.enabled?"uiOn":"uiOff")+'</button><button type="button" class="admin-ui-chip is-danger admin-sticker-pack-action" data-pack-action="delete" data-pack-id="'+M(l.id)+'" title="'+ServerI18n.t("stickersDeletePackTitle")+'">'+window.AdminUtils.closeIcon+"</button></div>";d+='<div class="'+s+'" data-pack="'+M(l.id)+'" style="display:flex;flex-direction:column;gap:4px"><button type="button" class="admin-stickers-pack-row" data-pack-action="select" data-pack-id="'+M(l.id)+'" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:inherit;text-align:left;padding:0;cursor:pointer;width:100%"><span class="admin-ui-dot '+t+'"></span><span class="admin-stickers-pack-name" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+c(l.name)+'</span><span class="admin-stickers-pack-count">'+$(l.id)+"</span></button>"+r+"</div>"}),y.innerHTML=d}}function b(y){var d=":"+y.name+":";return'<div class="admin-stickers-tile"><img src="'+M(y.url)+'" alt="'+M(d)+'" width="56" height="56" loading="lazy" /><span class="label" title="'+M(d)+'">'+c(d)+"</span>"+(F.length>1?"<label>"+c(ServerI18n.t("stickerMovePack"))+'<select class="admin-ui-input" data-move-sticker="'+M(y.name)+'">'+F.map(l=>'<option value="'+M(l.id)+'"'+(l.id===y.pack_id?" selected":"")+">"+c(l.name)+"</option>").join("")+"</select></label>":"")+'<div class="actions"><button type="button" class="admin-ui-chip sticker-copy-btn" data-label="'+M(d)+'" title="'+M(ServerI18n.t("copyToClipboard"))+'">'+c(ServerI18n.t("copyBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sticker-delete-btn" data-name="'+M(y.name)+'" title="'+M(ServerI18n.t("deleteSticker"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function P(){var y=document.getElementById("stickerGrid"),d=document.getElementById("stickerCount");if(y){var l=document.getElementById("stickerSearchInput"),t=(l&&l.value||"").trim().toLowerCase(),s=x.filter(function(r){return!(T!==N&&r.pack_id!==T||t&&!(r.name||"").toLowerCase().includes(t))});if(s.length===0){y.innerHTML="";var i=window.AdminEmpty.renderCustom({icon:"\u25A6",title:ServerI18n.t("noStickersUploaded"),desc:ServerI18n.t("stickersEmptyDesc")});i.dataset.emptyKind="stickers",i.style.gridColumn="1 / -1",y.appendChild(i),d&&(d.textContent=ServerI18n.t("stickersItemCount",{n:0}));return}y.innerHTML=s.map(b).join(""),d&&(d.textContent=ServerI18n.t("stickersItemCount",{n:s.length}))}}async function E(){var y=document.getElementById("stickerGrid");if(y)try{var[d,l]=await Promise.all([fetch("/stickers",{method:"GET",credentials:"same-origin"}),window.csrfFetch("/admin/stickers/packs",{method:"GET"})]);if(!d.ok)throw new Error("HTTP "+d.status);x=(await d.json()).stickers||[],F=l.ok?(await l.json()).packs||[]:[],T!==N&&!F.some(function(t){return t.id===T})&&(T=N),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("assets","stickers",F.length?ServerI18n.t("tabCountPacks",{n:F.length}):""),w(),P()}catch(t){console.error("[admin-stickers] fetch failed:",t),y.innerHTML='<div class="admin-stickers-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadStickersFailed"))+"</div>"}}async function A(y,d){if(y==="select"){T=d,w(),P();return}if(y==="rename"){var l=F.find(function(C){return C.id===d}),t=prompt(ServerI18n.t("stickersPackNamePrompt"),l?l.name:"");if(!t)return;try{var s=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(d)+"/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:t})}),i=await s.json();s.ok?(window.showToast(ServerI18n.t("stickersToastRenamed")),await E()):window.showToast(i.error||ServerI18n.t("stickersToastRenameFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(y==="toggle"){try{var r=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(d)+"/toggle",{method:"POST"});r.ok&&await E()}catch{}return}if(y==="delete"){if(!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeletePackTitle"),subtitle:ServerI18n.t("cfmSubDeletePack"),severity:"danger",body:ServerI18n.t("stickersDeletePackBody"),confirmLabel:ServerI18n.t("stickersDeletePackTitle")}))return;try{var m=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(d),{method:"DELETE"}),o=await m.json();m.ok?(window.showToast(ServerI18n.t("stickersToastPackDeleted")),T===d&&(T=N),await E()):window.showToast(o.error||ServerI18n.t("stickersToastDeleteFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(y==="up"||y==="down"){var e=F.slice().sort(function(C,D){return(C.order||0)-(D.order||0)}),n=e.findIndex(function(C){return C.id===d});if(n<0)return;var a=y==="up"?n-1:n+1;if(a<0||a>=e.length)return;var f=e[n],I=e[a];try{await Promise.all([window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(f.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:I.order||0})}),window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(I.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:f.order||0})})]),await E()}catch{}}}async function L(){var y=prompt(ServerI18n.t("stickersNewPackPrompt"));if(y)try{var d=await window.csrfFetch("/admin/stickers/packs/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:y})}),l=await d.json();d.ok?(window.showToast(ServerI18n.t("stickersToastPackCreated")),T=l.pack&&l.pack.id?l.pack.id:T,await E()):window.showToast(l.error||ServerI18n.t("stickersToastCreateFailed"),!1)}catch{window.showToast("Network error",!1)}}async function O(){var y=document.getElementById("stickerFileInput"),d=document.getElementById("stickerUploadBtn");if(!(!y||!d)){var l=y.files&&y.files[0];if(!l){window.showToast(ServerI18n.t("stickerFileRequired"),!1);return}var t=l.name.split(".").pop().toLowerCase();if(p.indexOf(t)===-1){window.showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}d.disabled=!0;var s=d.textContent;d.textContent=ServerI18n.t("uploadingStatus");try{var i=new FormData;i.append("file",l),T&&T!==N&&i.append("pack_id",T);var r=await window.csrfFetch("/admin/upload_sticker",{method:"POST",body:i}),m=await r.json();r.ok?(window.showToast(m.message||ServerI18n.t("stickerUploadFallback")),y.value="",await E()):window.showToast(m.error||ServerI18n.t("uploadFailed"),!1)}catch(o){console.error("[admin-stickers] upload error:",o),window.showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{d.disabled=!1,d.textContent=s}}}async function k(y){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSticker"),severity:"danger",bodyText:ServerI18n.t("deleteStickerConfirm").replace("{name}",y),confirmLabel:ServerI18n.t("stickersDeleteConfirm")}))try{var l=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(y),{method:"DELETE"}),t=await l.json();l.ok?(window.showToast(t.message||ServerI18n.t("stickerDeleteFallback")),await E()):window.showToast(t.error||ServerI18n.t("deleteFailed"),!1)}catch(s){console.error("[admin-stickers] delete error:",s),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function g(y){return window.AdminUtils.copyText(y,ServerI18n.t("copiedLabel").replace("{label}",y))}function u(){var y=document.getElementById("assets-grid");if(!(!y||document.getElementById(v))){y.insertAdjacentHTML("beforeend",B());var d=document.getElementById("stickerUploadBtn");d&&d.addEventListener("click",O);var l=document.getElementById("stickerPackAddBtn");l&&l.addEventListener("click",L);var t=document.getElementById("stickerSearchInput");t&&t.addEventListener("input",P);var s=document.getElementById("stickerPackList");s&&s.addEventListener("click",function(r){var m=r.target.closest("[data-pack-action]");if(!m){var o=r.target.closest("[data-pack]");o&&A("select",o.dataset.pack);return}var e=m.dataset.packAction,n=m.dataset.packId;e==="select"&&!n&&(n=m.closest("[data-pack]")&&m.closest("[data-pack]").dataset.pack),A(e,n)});var i=document.getElementById("stickerGrid");i&&(i.addEventListener("change",async r=>{let m=r.target.closest("[data-move-sticker]");if(!m||m.disabled)return;m.disabled=!0;let o=m.dataset.moveSticker;try{let e=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(o)+"/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack_id:m.value})});if(!e.ok)throw new Error((await e.json()).error||ServerI18n.t("updateFailed"));window.showToast(ServerI18n.t("stickerPackMoved")),await E()}catch(e){m.value=x.find(n=>n.name===o)?.pack_id||"default",window.showToast(e.message||ServerI18n.t("updateFailed"),!1)}finally{m.disabled=!1}}),i.addEventListener("click",function(r){var m=r.target.closest(".sticker-copy-btn");if(m){g(m.dataset.label);return}var o=r.target.closest(".sticker-delete-btn");o&&k(o.dataset.name)})),E()}}document.addEventListener("admin-route-mount",({detail:y})=>{y.route==="assets"&&u()})})()});var Jt=we(()=>{(function(){"use strict";let c="sec-extensions-overview",v=window.AdminUtils.escapeHtml,p=15e3,_=[{id:"slido",nameKey:"extSlidoName",version:"\u2014",descKey:"extSlidoDesc",sourceMatch:"slido",install:{steps:[{kind:"download",labelKey:"extSlidoStepDownload"},{kind:"config",labelKey:"extSlidoStepConfig",showOrigin:!0}]},hasLiveStatus:!0},{id:"obs",nameKey:"extObsName",descKey:"extObsDesc",sourceMatch:"obs",install:{steps:[{kind:"download",labelKey:"extObsStepDownload",href:"/static/extensions/danmu_obs_hotkeys.py"},{kind:"text",labelKey:"extObsStepAdd"},{kind:"config",labelKey:"extObsStepConfig",showOrigin:!0},{kind:"text",labelKey:"extObsStepHotkeys"}]}},{id:"discord",nameKey:"extDiscordName",descKey:"extDiscordDesc",sourceMatch:"discord",install:{steps:[{kind:"download",labelKey:"extDiscordStepDownload",href:"/static/extensions/danmu_discord_bridge.py"},{kind:"text",labelKey:"extDiscordStepBot"},{kind:"command",labelKey:"extDiscordStepRun",command:N},{kind:"text",labelKey:"extDiscordStepApprove"}]}},{id:"link",nameKey:"extLinkName",descKey:"extLinkDesc",hasLinkBuilder:!0}];function N(i){return`pip install "discord.py>=2.3"
DISCORD_BOT_TOKEN=\u2026 DANMU_FIRE_TOKEN=\u2026 python danmu_discord_bridge.py --server `+i+" --channel CHANNEL_ID"}let x={fireToken:null,plainToken:null,sources:[],sourcesTimer:0,slidoStatus:null,joinUrl:null},F=["rate_limited","screen_full","no_overlay","rejected","captcha_required","token_invalid","feed_unrecognized","tracking_full","server_unreachable"];function T(i){let r=i&&!i.stale?i.report:null;if(!r&&i&&i.token_rejected)return{tone:"is-error",text:ServerI18n.t("extSlidoErr_token_invalid")};if(!r)return{tone:"",text:ServerI18n.t("extSlidoStatusNone")};if(r.state==="error"){let m=F.includes(r.error)?r.error:"rejected";return{tone:"is-error",text:ServerI18n.t("extSlidoErr_"+m)}}return{tone:"is-live",text:ServerI18n.t("extSlidoStatusWatching",{sent:r.sent||0,queued:r.queued||0,held:r.held||0,blocked:r.blocked||0,skipped:r.late_skipped||0})}}function M(){return`
      <div id="${c}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${w()}
          ${_.map(b).join("")}
        </div>
      </div>`}function B(i){let r=v(ServerI18n.t(i.labelKey));if(i.kind==="download"&&i.href)return`<li><a class="admin-ext-step-link" href="${v(i.href)}" download>${r}</a></li>`;if(i.kind==="download")return`<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${r}</a></li>`;if(i.kind==="command")return`<li>${r}<pre class="admin-ext-step-code admin-ext-step-cmd">${v(i.command(window.location.origin))}</pre></li>`;let m=i.showOrigin?` <code class="admin-ext-step-code">${v(window.location.origin)}</code>`:"";return`<li>${r}${m}</li>`}function $(){return`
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
        </div>`}function w(){return`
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
      </article>`}function b(i){let r=i.install?`<div class="admin-ext-install">
          <ol class="admin-ext-install-steps">
            ${i.install.steps.map(B).join("")}
          </ol>
        </div>`:"",m=i.sourceMatch?'<span class="admin-ext-status-dot is-cold" data-ext-dot></span>':"";return`
      <article class="admin-ext-card is-ready" data-ext="${i.id}">
        <div class="admin-ext-head">
          ${m}
          <div class="admin-ext-title">
            <div class="name">${v(ServerI18n.t(i.nameKey))}</div>
            ${i.version?`<span class="meta" data-ext-version>${v(i.version)}</span>`:""}
          </div>
        </div>
        <p class="admin-ext-desc">${v(ServerI18n.t(i.descKey))}</p>
        ${i.hasLiveStatus?`<p class="admin-ext-live-status" data-slido-status role="status" aria-live="polite">${v(ServerI18n.t("extSlidoStatusNone"))}</p>`:""}
        ${r}
        ${i.hasLinkBuilder?$():""}
      </article>`}function P(i,r,m){let o=new URL(i||window.location.origin+"/"),e=String(r||"").trim().slice(0,12);e&&o.searchParams.set("nick",e);let n=String(m||"").replace(/^#/,"");return/^[0-9a-fA-F]{6}$/.test(n)&&o.searchParams.set("color",n.toLowerCase()),o.toString()}function E(){let i=document.querySelector("[data-ext-link]");if(!i)return;let r=i.querySelector("[data-ext-link-use-color]"),m=i.querySelector("[data-ext-link-color]");m.disabled=!r.checked;let o=x.joinUrl,e=P(o&&o.url,i.querySelector("[data-ext-link-nick]").value,r.checked?m.value:"");i.querySelector("[data-ext-link-url]").textContent=e;let n=i.querySelector("[data-ext-link-warn]"),a=o&&o.source==="unavailable";n.hidden=!a,a&&(n.textContent=o.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:o.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}async function A(){try{let i=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!i.ok)return;let r=await i.json();x.joinUrl={url:r.url,source:r.source,blocked_host:r.blocked_host}}catch{}E()}async function L(){try{let i=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!i.ok)return;x.fireToken=await i.json(),d()}catch{}}async function O(){try{let i=await fetch("/admin/integrations/sources/recent",{credentials:"same-origin"});if(!i.ok)return;let r=await i.json();x.sources=Array.isArray(r.sources)?r.sources:[],l()}catch{}}async function k(){try{let i=await fetch("/admin/integrations/slido/status",{credentials:"same-origin"});if(!i.ok)return;x.slidoStatus=await i.json(),t()}catch{}}function g(){O(),k()}async function u(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let r=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!r.ok)throw new Error("HTTP "+r.status);let m=await r.json();x.fireToken={enabled:m.enabled,prefix:m.prefix,has_token:!0,rotated_at:m.rotated_at},x.plainToken=m.token,d(),window.AdminUtils.copyText(m.token,ServerI18n.t("extToastTokenGenerated"))}catch(r){console.warn("[ext] regen failed:",r),window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function y(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let r=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!r.ok)throw new Error("HTTP "+r.status);x.fireToken=await r.json(),x.plainToken=null,d(),window.showToast&&window.showToast(ServerI18n.t("extToastTokenRevoked"),!0)}catch(r){console.warn("[ext] revoke failed:",r),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function d(){let i=document.querySelector("[data-fire-token-display]"),r=document.querySelector('[data-fire-token-action="copy"]'),m=document.querySelector('[data-fire-token-action="regen"]'),o=document.querySelector('[data-fire-token-action="revoke"]');if(!i)return;let e=x.fireToken;x.plainToken?(i.textContent=x.plainToken,i.classList.add("is-plain")):e&&e.has_token?(i.textContent=ServerI18n.t("extTokenPrefixHint",{prefix:e.prefix||""}),i.classList.remove("is-plain")):(i.textContent=ServerI18n.t("extTokenNotSetHint"),i.classList.remove("is-plain")),r&&(r.disabled=!x.plainToken),m&&(m.textContent=e&&e.has_token?ServerI18n.t("extTokenRegenerateLabel"):ServerI18n.t("firetokenGenerateBtn")),o&&(o.disabled=!(e&&e.has_token))}function l(){let i=new Set(x.sources.map(r=>r.source));document.querySelectorAll(".admin-ext-card").forEach(r=>{let m=_.find(n=>n.id===r.dataset.ext);if(!m)return;let o=r.querySelector("[data-ext-dot]");if(!o)return;let e=m.sourceMatch&&i.has(m.sourceMatch);o.classList.toggle("is-live",!!e),o.classList.toggle("is-cold",!e)})}function t(){let i=document.querySelector("[data-slido-status]");if(!i)return;let r=T(x.slidoStatus);i.textContent!==r.text&&(i.textContent=r.text),i.classList.toggle("is-live",r.tone==="is-live"),i.classList.toggle("is-error",r.tone==="is-error");let m=x.slidoStatus&&x.slidoStatus.extension,o=i.closest(".admin-ext-card"),e=o&&o.querySelector("[data-ext-download-step]"),n=o&&o.querySelector("[data-ext-download]"),a=o&&o.querySelector("[data-ext-version]");m&&m.download_url&&m.version?(n&&n.getAttribute("href")!==m.download_url&&n.setAttribute("href",m.download_url),e&&e.hidden&&(e.hidden=!1),a&&a.textContent!=="v"+m.version&&(a.textContent="v"+m.version)):e&&!e.hidden&&(e.hidden=!0)}function s(){let i=document.getElementById("settings-grid");if(!i||document.getElementById(c))return;i.insertAdjacentHTML("beforeend",M());let r=document.getElementById(c);r&&r.addEventListener("click",o=>{let e=o.target.closest("[data-fire-token-action]");if(!e)return;let n=e.dataset.fireTokenAction;n==="regen"?u():n==="revoke"?y():n==="copy"&&x.plainToken&&window.AdminUtils.copyText(x.plainToken,ServerI18n.t("firetokenToastCopied"))});let m=r&&r.querySelector("[data-ext-link]");m&&(m.addEventListener("input",E),m.addEventListener("change",E),m.querySelector("[data-ext-link-copy]").addEventListener("click",()=>{let o=m.querySelector("[data-ext-link-url]").textContent;window.AdminUtils.copyText(o,ServerI18n.t("extLinkCopied"))}),E(),A()),L(),x.stopPoll||(x.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(c)},intervalMs:p,tick:g}))}window.AdminExtensions={slidoStatusView:T,buildViewerLink:P},document.addEventListener("admin-route-mount",({detail:i})=>{i.route==="system"&&i.leaf==="integrations"&&s()})})()});var Yt=we(()=>{(function(){"use strict";let c="sec-firetoken-overview",v=window.AdminUtils.escapeHtml,p=15e3,_={token:null,plainToken:null,usage24h:[],ceilingPerMin:0,ips:[],audit:[],pollTimer:0};function N(){return`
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
    `}async function x(){await Promise.all([F(),T(),M()])}async function F(){try{let g=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!g.ok)return;_.token=await g.json(),P()}catch{}}async function T(){try{let g=await fetch("/admin/integrations/fire-token/usage",{credentials:"same-origin"});if(!g.ok)return;let u=await g.json();_.usage24h=Array.isArray(u.usage_24h)?u.usage_24h:[],_.ceilingPerMin=Number(u.ceiling_per_min)||0;let y=document.querySelector("[data-ft-ceiling]");y&&(y.textContent=_.ceilingPerMin>0?" \xB7 "+ServerI18n.t("firetokenCeilingPerMin",{n:_.ceilingPerMin}):""),_.ips=Array.isArray(u.ips)?u.ips:[],A(),L(),E()}catch{}}async function M(){try{let g=await fetch("/admin/integrations/fire-token/audit?limit=20",{credentials:"same-origin"});if(!g.ok)return;let u=await g.json();_.audit=Array.isArray(u.events)?u.events:[],O()}catch{}}async function B(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let u=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!u.ok)throw new Error("HTTP "+u.status);let y=await u.json();_.token={enabled:y.enabled,prefix:y.prefix,has_token:!0,rotated_at:y.rotated_at,created_at:y.created_at||y.rotated_at},_.plainToken=y.token,P(),window.AdminUtils.copyText(y.token,ServerI18n.t("firetokenToastGenerated")),M()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function $(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let u=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!u.ok)throw new Error("HTTP "+u.status);_.token=await u.json(),_.plainToken=null,P(),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevoked"),!0),M()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function w(g){if(!g)return"\u2014";let u=Date.now()/1e3-g;return u<60?ServerI18n.t("firetokenJustNow"):u<3600?ServerI18n.t("firetokenMinutesAgo",{n:Math.floor(u/60)}):u<86400?ServerI18n.t("firetokenHoursAgo",{n:Math.floor(u/3600)}):ServerI18n.t("firetokenDaysAgo",{n:Math.floor(u/86400)})}function b(g){if(!g)return"\u2014";try{return new Date(g*1e3).toISOString().replace("T"," ").slice(0,16)}catch{return"\u2014"}}function P(){let g=_.token,u=document.querySelector("[data-ft-token-display]"),y=document.querySelector("[data-ft-status]"),d=document.querySelector('[data-ft-action="copy"]'),l=document.querySelector('[data-ft-action="regen"]'),t=document.querySelector('[data-ft-action="revoke"]'),s=document.querySelector('[data-ft-stat="created"]'),i=document.querySelector('[data-ft-stat="rotated"]'),r=document.getElementById("adminFtCurl");if(u&&(_.plainToken?(u.textContent=_.plainToken,u.classList.add("is-plain")):g&&g.has_token?(u.textContent=(g.prefix||"")+" \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",u.classList.remove("is-plain")):(u.textContent=ServerI18n.t("firetokenNotSetHint"),u.classList.remove("is-plain")),y&&(g&&g.enabled&&g.has_token?(y.textContent=ServerI18n.t("firetokenStatusHealthy"),y.className="admin-ft-status is-good"):g&&g.has_token?(y.textContent=ServerI18n.t("firetokenStatusDisabled"),y.className="admin-ft-status is-warn"):(y.textContent=ServerI18n.t("firetokenStatusUnset"),y.className="admin-ft-status is-muted")),d&&(d.disabled=!_.plainToken),t&&(t.disabled=!(g&&g.has_token)),l&&(l.textContent=g&&g.has_token?ServerI18n.t("firetokenRegenBtn"):ServerI18n.t("firetokenGenerateBtn")),s&&(s.textContent=g?b(g.created_at):"\u2014"),i&&(i.textContent=g?w(g.rotated_at):"\u2014"),r)){let m=_.plainToken?_.plainToken:g&&g.prefix?g.prefix.replace("\u2026","\u2026<full token>"):"<your-token>";r.textContent=`curl -X POST https://${location.host}/fire \\
  -H 'Content-Type: application/json' \\
  -H 'X-Fire-Source: slido' \\
  -H 'X-Fire-Token: ${m}' \\
  -d '{"text":"${ServerI18n.t("firetokenCurlSampleText")}","color":"#7dd3fc","size":48}'`}}function E(){let g=_.usage24h.map(s=>Number(s)||0),u=g.reduce((s,i)=>s+i,0),y=g.length?Math.max(...g):0,d=document.querySelector('[data-ft-stat="hits"]'),l=document.querySelector('[data-ft-stat="peak"]'),t=document.querySelector("[data-ft-peak-meta]");d&&(d.textContent=u.toLocaleString()),l&&(l.textContent=y.toLocaleString()),t&&(t.textContent=ServerI18n.t("firetokenPeakMeta",{peak:y.toLocaleString()}))}function A(){let g=document.getElementById("adminFtChart24h");if(!g)return;let u=_.usage24h.map(t=>Number(t)||0);if(!u.length){g.innerHTML=`<div class="admin-ft-chart-empty">${ServerI18n.t("firetokenNoChartData")}</div>`;return}let y=Math.max(...u),d=(_.ceilingPerMin||0)*60,l=y>0?Math.min(100,d/Math.max(y,d)*100):100;g.innerHTML=`
      <div class="admin-ft-chart-bars">
        ${u.map((t,s)=>{let i=y>0?Math.max(2,t/y*100):2;return`<div class="bar ${y>0&&t===y?"is-peak":""}" style="height:${i}%" title="${s.toString().padStart(2,"0")}:00 \u2014 ${t}"></div>`}).join("")}
      </div>
      <div class="admin-ft-chart-axis">
        ${[0,4,8,12,16,20].map(t=>`<span>${String(t).padStart(2,"0")}:00</span>`).join("")}
      </div>`}function L(){let g=document.getElementById("adminFtIps"),u=document.querySelector("[data-ft-ip-count]");if(!g)return;let y=_.ips||[];if(u&&(u.textContent=y.length?`${y.length} IP`:"\u2014"),!y.length){g.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>`;return}let d=y[0]?.ip;g.innerHTML=y.map((l,t)=>{let s=t===0,i=l.source==="web"&&(l.ua||"").length<8;return`
        <div class="admin-ft-ip-row ${s?"is-top":""}">
          <span class="ip">${v(l.ip||"?")}</span>
          ${s?`<span class="tag is-top">${ServerI18n.t("uiTop")}</span>`:""}
          ${i?'<span class="tag is-warn">\u26A0 UA</span>':""}
          <span class="src">${v(l.source||"\u2014")}</span>
          <span class="cnt">${l.count||0} hits</span>
          <span class="when">${w(l.last_seen)}</span>
        </div>`}).join("")}function O(){let g=document.getElementById("adminFtAudit");if(!g)return;let u=_.audit||[];if(!u.length){g.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>`;return}let y={rotated:ServerI18n.t("firetokenKindRotated"),revoked:ServerI18n.t("firetokenKindRevoked"),toggled:ServerI18n.t("firetokenKindToggled")},d={rotated:"is-rotated",revoked:"is-revoked",toggled:"is-toggled"};g.innerHTML=u.map(l=>{let t=d[l.kind]||"is-info",s=y[l.kind]||l.kind,i=l.meta||{},r=i.prefix?` \xB7 prefix=${v(i.prefix)}`:i.enabled!=null?` \xB7 enabled=${i.enabled}`:"";return`
        <div class="admin-ft-audit-row ${t}">
          <span class="ts">${b(l.ts)}</span>
          <span class="kind">${v(s)}</span>
          <span class="detail">${r}</span>
        </div>`}).join("")}function k(){let g=document.getElementById("settings-grid");if(!g||document.getElementById(c))return;g.insertAdjacentHTML("beforeend",N());let u=document.getElementById(c);u&&u.addEventListener("click",y=>{let d=y.target.closest("[data-ft-action]");if(!d)return;let l=d.dataset.ftAction;l==="regen"?B():l==="revoke"?$():l==="copy"&&_.plainToken&&window.AdminUtils.copyText(_.plainToken,ServerI18n.t("firetokenToastCopied"))}),_.stopPoll||(_.stopPoll=window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:p,tick:x}))}document.addEventListener("admin-route-mount",({detail:g})=>{g.route==="system"&&g.leaf==="firetoken"&&k()})})()});var Qt=we(()=>{(function(){"use strict";let c="sec-about-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(k){return String(k).replace(/[&<>"']/g,function(g){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[g]})},p="Danmu Fire",_="https://github.com/guan4tou2/danmu-desktop",N=[{v:"5.3.1",d:"2026-05-20",tag:"current",notes:[{t:"fix",l:"Portable-only \u767C\u4F48\u6253\u5305 \xB7 Windows \u53EA\u51FA portable x64 \xB7 macOS \u53EA\u51FA arm64 ZIP \xB7 \u505C\u7528 NSIS/DMG"},{t:"fix",l:"Release notes \u8A3B\u660E portable-only \u653F\u7B56\u8207 macOS ad-hoc \u7C3D\u7AE0 / \u672A\u516C\u8B49\u9650\u5236"}]},{v:"5.3.0",d:"2026-05-20",tag:"",notes:[{t:"feat",l:"Desktop \u986F\u793A\u5BA2\u6236\u7AEF\u5B9A\u6848 \xB7 \u5C0D\u9F4A v3 \u8A2D\u8A08 \xB7 \u79FB\u9664\u9000\u5F79 setup-wizard / bridge / debug \u8DEF\u5F91"},{t:"feat",l:"WebSocket runtime \u7D71\u4E00\u81F3 Flask /ws \u8DEF\u7531 \xB7 CI \u79FB\u9664\u820A 4001 \u5047\u8A2D \xB7 Docker smoke \u8986\u84CB"},{t:"fix",l:"\u79FB\u9664 admin \u547D\u4EE4\u9762\u677F debug log fallback \xB7 sidebar IA + regression guard \u9396\u5B9A"},{t:"fix",l:"\u76F8\u4F9D\u4E0B\u9650\u63D0\u5347 idna>=3.15 \xB7 pip-audit \u4FDD\u7559 scoped flask-cors \u5FFD\u7565\u8A3B\u8A18"}]},{v:"5.2.0",d:"2026-05-19",tag:"",notes:[{t:"feat",l:"Danmu Redesign v5 finish \xB7 Batch 12 closes design coverage 22/28 \u2192 28/28"},{t:"feat",l:"BE audience module \xB7 risk score \xB7 flag / kick / unkick \xB7 /admin/audience/*"},{t:"feat",l:"BE backup pack \xB7 .tar.gz export / dry-run / atomic apply \xB7 /admin/backup/*"},{t:"feat",l:"Help Drawer v5 \xB7 360 px route-aware tips + shortcuts + glossary + resources"},{t:"feat",l:"Webhook event vocab 3 \u2192 10 \xB7 toggle endpoint \xB7 session/Desktop/plugin emit sites"},{t:"feat",l:"/admin/search filters \xB7 since/until/type/fp/status \xB7 custom date range"},{t:"fix",l:"\u25D0 \u986F\u793A\u8A2D\u5B9A retired \xB7 merged into viewer 4-tab (page/fields/defaults/limits)"}]},{v:"5.1.0",d:"2026-05-18",tag:"",notes:[{t:"feat",l:"Polestar pivot \xB7 #/broadcast \u2192 #/overlay \xB7 Desktop on/off \u5225\u540D \xB7 4-state UI (off/on/paused/ended)"},{t:"feat",l:"Brief 0518 \u7CFB\u5217 \xB7 replay annotations \xB7 time-bound bans \xB7 sessions bucket \xB7 \u591A\u984C polls + \u5716\u7247 \xB7 fonts subset"},{t:"feat",l:"Moderation 6 sub-tabs \xB7 \u5BE9\u6838\u4F47\u5217 / \u5C01\u7981 / \u9ED1\u540D\u55AE / \u654F\u611F\u5B57 / \u901F\u7387 / \u6307\u7D0B"},{t:"feat",l:"Viewer mobile hamburger sheet \xB7 \u684C\u6A5F \u263C/\u25D0/\u263E theme chip \xB7 \u66B1\u7A31\u6D6E\u52D5 popover"},{t:"feat",l:"P0-0 IA migration \xB7 sidebar 8-area flat \u2192 5-section grouped (\u7E3D\u89BD/\u4E92\u52D5/\u5BE9\u6838/\u8A2D\u5B9A/\u6574\u5408)"}]},{v:"5.0.0",d:"2026-04-25",tag:"",notes:[{t:"feat",l:"Design v2 retrofit \xB7 22 commit sprint \xB7 \u6574\u5957 admin shell + 10 \u500B page \u91CD\u69CB"},{t:"feat",l:"\u2318K \u547D\u4EE4\u9762\u677F \xB7 effects 8-card live preview \xB7 Edge state pages"},{t:"feat",l:"Slido extension v0.2.0 + Fire Token shared bearer + Audit timeline"},{t:"feat",l:"Sidebar \u6574\u4F75 \xB7 20 \u2192 17 row \xB7 history/viewer-config \u52A0 2-tab strip"}]},{v:"4.8.7",d:"2026-04-22",tag:"",notes:[{t:"feat",l:"Design tokens (shared/tokens.css) \xB7 type scale \xB7 4px spacing grid"},{t:"feat",l:"Effects .dme \u71B1\u63D2\u62D4 \xB7 8 \u500B\u5167\u5EFA\u6548\u679C \xB7 5 \u79D2\u6383\u76EE\u9304"},{t:"fix",l:"WebKit slider track \u986F\u793A cyan progress"}]},{v:"4.8.0",d:"2026-04-18",tag:"",notes:[{t:"feat",l:"WS Token live-state auth \xB7 \u6301\u4E45\u5316 + chmod 0o600"},{t:"feat",l:"ProxyFix wrapper \xB7 X-Forwarded-For \u4FE1\u4EFB"},{t:"fix",l:"graceful-degradation on unwritable disk"}]},{v:"4.6.0",d:"2026-04-19",tag:"",notes:[{t:"feat",l:"Electron build \xB7 macOS / Windows / Ubuntu \xB7 6 binaries"},{t:"feat",l:"auto-update flow \xB7 GitHub Release manifest"},{t:"feat",l:"skip-link \xB7 WCAG \xB7 prefers-reduced-motion"}]}],x=[{n:"Flask",v:"3.x",l:"BSD-3"},{n:"Electron",v:"32.x",l:"MIT"},{n:"Tailwind CSS",v:"3.x",l:"MIT"},{n:"Playwright",v:"1.x",l:"Apache-2.0"},{n:"Werkzeug",v:"3.x",l:"BSD-3"},{n:"websockets",v:"12.x",l:"BSD-3"},{n:"marshmallow",v:"3.x",l:"MIT"}],F="danmu.about.lastUpdateCheck",T={serverStartedAt:0,serverTime:0,appVersion:"\u2014",latestVersion:null,lastCheckedAt:0,isLatest:null};function M(){return`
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
                <span class="v" style="grid-column: span 2" data-about-admin-url>${v(location.origin+"/admin/")}</span>
              </div>
            </div>
          </article>

          <article class="admin-about-changelog">
            <div class="admin-about-changelog-head">
              <span class="admin-ui-monolabel">${ServerI18n.t("uiSectionChangelog")}</span>
              <a class="admin-about-changelog-more" href="${_}/releases" target="_blank" rel="noopener noreferrer">${ServerI18n.t("aboutFullChangelog")}</a>
            </div>
            ${N.slice(0,4).map(k=>`
              <div class="admin-about-cl-entry" data-about-changelog-item>
                <div class="admin-about-cl-head">
                  <span class="ver">v${v(k.v)}</span>
                  ${k.tag==="current"?'<span class="cur">'+ServerI18n.t("aboutCurrentVersion")+"</span>":""}
                  <span class="date">${v(k.d)}</span>
                </div>
                <div class="admin-about-cl-notes">
                  ${k.notes.slice(0,3).map(g=>`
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
              ${x.slice(0,6).map(k=>`
                <div class="admin-about-oss-row">
                  <span class="n">${v(k.n)}</span>
                  <span class="v">${v(k.v)}</span>
                  <span class="l">${v(k.l)}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </div>`}function B(k){if(!k||k<0)return"\u2014";let g=Math.floor(k/86400),u=Math.floor(k%86400/3600),y=Math.floor(k%3600/60);return g>0?`${g}d ${u}h`:u>0?`${u}h ${y}m`:`${y}m`}function $(){let k=document.querySelector("[data-about-tag]"),g=document.querySelector("[data-about-build]"),u=document.querySelector("[data-about-uptime]"),y=document.querySelector("[data-about-update]"),d=document.querySelector("[data-about-checked]"),l=document.querySelector("[data-about-env]"),t=document.querySelector("[data-about-ws-path]");if(k&&(k.textContent=`v${T.appVersion}`),g){let s=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production";g.textContent=`BUILD \xB7 ${s} \xB7 stable channel`,l&&(l.textContent=s)}if(u){let s=T.serverStartedAt?T.serverTime-T.serverStartedAt:0;u.textContent=B(s)}if(y&&(T.isLatest===!0?y.textContent=ServerI18n.t("aboutIsLatestYes"):T.isLatest===!1?y.textContent=ServerI18n.t("aboutHasNewVersion",{v:T.latestVersion||""}):y.textContent="\u2014",y.style.color=T.isLatest===!0?"var(--hud-lime)":T.isLatest===!1?"var(--hud-amber)":""),d&&(d.textContent=T.lastCheckedAt?ServerI18n.t("aboutCheckedAgo",{t:w(T.lastCheckedAt)}):ServerI18n.t("aboutNeverChecked")),t){let s=window.DANMU_CONFIG||{};t.textContent=s.wsPath||"/ws"}}function w(k){let g=Number(k)||0;if(!g)return"\u2014";let u=String(g).length>12?g:g*1e3,y=(Date.now()-u)/1e3;return y<60?ServerI18n.t("aboutDeltaSec",{n:Math.floor(y)}):y<3600?ServerI18n.t("aboutDeltaMin",{n:Math.floor(y/60)}):y<86400?ServerI18n.t("aboutDeltaHour",{n:Math.floor(y/3600)}):ServerI18n.t("aboutDeltaDay",{n:Math.floor(y/86400)})}function b(k,g){let u=t=>String(t||"").replace(/^v/i,"").split("-")[0].split(".").map(function(s){return parseInt(s,10)||0}),y=u(k),d=u(g),l=Math.max(y.length,d.length);for(let t=0;t<l;t++){let s=y[t]||0,i=d[t]||0;if(s>i)return!0;if(s<i)return!1}return!1}async function P({silent:k}={}){k||window.showToast&&window.showToast(ServerI18n.t("aboutToastChecking"),!0);try{let g=await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(!g.ok)throw new Error("HTTP "+g.status);let y=((await g.json()).tag_name||"").replace(/^v/i,"");T.latestVersion=y,T.lastCheckedAt=Date.now(),T.isLatest=!b(y,T.appVersion);try{localStorage.setItem(F,JSON.stringify({ts:T.lastCheckedAt,latest:y,isLatest:T.isLatest}))}catch{}$(),k||window.showToast&&window.showToast(T.isLatest?ServerI18n.t("aboutToastLatest",{v:T.appVersion}):ServerI18n.t("aboutToastNewVersion",{tag:y}),!0)}catch(g){k||window.showToast&&window.showToast(ServerI18n.t("aboutToastCheckFailed",{msg:g.message||""}),!1)}}function E(){try{let k=localStorage.getItem(F);if(!k)return;let g=JSON.parse(k);T.latestVersion=g.latest,T.lastCheckedAt=Number(g.ts)||0,T.isLatest=!!g.isLatest}catch{}}async function A(){try{let k=await fetch("/admin/metrics",{credentials:"same-origin"});if(!k.ok)return;let g=await k.json();T.serverStartedAt=Number(g.server_started_at)||0,T.serverTime=Number(g.server_time)||Date.now()/1e3,$()}catch{}}function L(){let k=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",g=T.serverStartedAt?T.serverTime-T.serverStartedAt:0,u=(navigator.userAgent||"").slice(0,200),y=[`${p} v${T.appVersion}`,`Channel: ${k}`,`Uptime: ${B(g)}`,`User-Agent: ${u}`,`URL: ${location.origin}`].join(`
`);window.AdminUtils.copyText(y,ServerI18n.t("aboutToastCopied"))}function O(){let k=document.getElementById("settings-grid");if(!k||document.getElementById(c))return;k.insertAdjacentHTML("beforeend",M()),T.appVersion=window.DANMU_CONFIG&&(window.DANMU_CONFIG.appVersion||window.DANMU_CONFIG.app_version)||"\u2014",E(),$();let g=document.getElementById(c);g&&g.addEventListener("click",function(u){let y=u.target.closest("[data-about-action]");if(!y)return;let d=y.dataset.aboutAction;d==="copy"?L():d==="check-update"?P({silent:!1}):d==="setup-wizard"?window.AdminSetupWizard&&typeof window.AdminSetupWizard.open=="function"&&window.AdminSetupWizard.open():d==="onboarding"&&window.AdminOnboarding&&typeof window.AdminOnboarding.start=="function"&&(window.AdminOnboarding.reset(),window.AdminOnboarding.start())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",O),O(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:A}))})})()});var Xt=we(()=>{(function(){"use strict";let c="admin-setup-wizard-root",v="danmu.setupWizard.completed",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(o){return String(o).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},_=[{id:"server",labelKey:"setupWizardStepServer"},{id:"theme",labelKey:"setupWizardStepTheme"},{id:"moderation",labelKey:"setupWizardStepModeration"},{id:"done",labelKey:"setupWizardStepDone"}],N=[{name:"default",labelKey:"setupWizardThemeDefaultLabel",descriptionKey:"setupWizardThemeDefaultDesc",colors:["#7dd3fc","#e2e8f0","#fbbf24","#86efac"]},{name:"neon",labelKey:"setupWizardThemeNeonLabel",descriptionKey:"setupWizardThemeNeonDesc",colors:["#38bdf8","#fbbf24","#86efac","#f87171"]},{name:"retro",labelKey:"setupWizardThemeRetroLabel",descriptionKey:"setupWizardThemeRetroDesc",colors:["#f97316","#facc15","#fb7185","#60a5fa"]},{name:"cinema",labelKey:"setupWizardThemeCinemaLabel",descriptionKey:"setupWizardThemeCinemaDesc",colors:["#f5d08a","#fef3c7","#94a3b8","#e5e7eb"]}];function x(o){return o?o.label?o.label:o.labelKey?ServerI18n.t(o.labelKey):o.name||o.id||"\u2014":"\u2014"}function F(o){return o?o.descriptionKey?ServerI18n.t(o.descriptionKey):o.description||"":""}let T={open:!1,step:0,themes:N.slice(),activeTheme:N[0].name,selectedTheme:N[0].name,publicUrl:"",publicUrlWarning:"",moderationRules:[{id:"ratelimit",labelKey:"setupWizardModRateLimitLabel",descKey:"setupWizardModRateLimitDesc",route:"moderation/ratelimit"},{id:"words",labelKey:"setupWizardModSensitiveLabel",descKey:"setupWizardModSensitiveDesc",route:"moderation/blacklist"},{id:"bans",labelKey:"setupWizardModFingerprintLabel",descKey:"setupWizardModFingerprintDesc",route:"moderation/bans"}],readiness:null};function M(){T.publicUrl||(T.publicUrl=window.location.origin+"/"),fetch("/admin/qr/public",{credentials:"same-origin"}).then(o=>o.ok?o.json():null).then(o=>{if(!o||!o.url)return;let e=o.url+"/",n="";o.source==="unavailable"&&(n=o.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:o.blocked_host}):ServerI18n.t("joinUrlLocalOnly")),!(e===T.publicUrl&&n===T.publicUrlWarning)&&(T.publicUrl=e,T.publicUrlWarning=n,T.open&&E())}).catch(()=>{})}function B(){let o=(window.location.hash.match(/^#\/(\w[\w-]*)/)||[])[1]||"";o==="setup"&&!T.open?w():o!=="setup"&&T.open&&b({silent:!0})}let $;function w(){T.open||($=document.activeElement),T.open=!0,T.step=0,M(),document.body.dataset.setupWizardOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",P()),d()),t(),L(),E(),document.querySelector(".admin-setup-close")?.focus({preventScroll:!0})}function b(o){let e=o&&o.silent;T.open=!1,document.body.dataset.setupWizardOpen="";let n=document.getElementById(c);if(n&&n.remove(),$?.isConnected&&$.focus({preventScroll:!0}),$=null,!e&&window.location.hash==="#/setup"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function P(){return`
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
            ${_.map(function(o,e){return`
                <div class="admin-setup-step" data-step-index="${e}">
                  <span class="bullet">${e+1}</span>
                  <span class="lbl">${p(ServerI18n.t(o.labelKey))}</span>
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
      </div>`}function E(){let o=document.getElementById(c);if(!o)return;o.querySelectorAll(".admin-setup-step").forEach(function(U,V){U.classList.toggle("is-done",V<T.step),U.classList.toggle("is-active",V===T.step),V===T.step?U.setAttribute("aria-current","step"):U.removeAttribute("aria-current")}),o.querySelectorAll(".admin-setup-step-sep").forEach(function(U,V){U.classList.toggle("is-done",V<T.step)});let e=o.querySelector("[data-setup-meta]");e&&(e.textContent=ServerI18n.t("setupWizardStepMeta",{current:T.step+1,total:_.length}));let n=o.querySelector('[data-setup-action="prev"]');n&&(n.disabled=T.step===0);let a=o.querySelector('[data-setup-action="next"]');if(a){let U=_[T.step].id;a.textContent=ServerI18n.t("setupWizardNext")}let f=o.querySelector("[data-setup-foot]");f&&(f.hidden=_[T.step].id==="done");let I=o.querySelector("[data-setup-content]");if(!I)return;let C=_[T.step].id,D=I.contains(document.activeElement)&&document.activeElement.matches("[data-setup-theme]");C==="server"?I.innerHTML=A():C==="moderation"?I.innerHTML=O():C==="theme"?I.innerHTML=u():I.innerHTML=y(),l(C),D&&I.querySelector("[data-setup-theme].is-selected")?.focus({preventScroll:!0}),C==="done"&&I.querySelector("[data-setup-complete-cta]")?.focus()}function A(){let o=T.readiness,e=o?Number(o.overlay_count)||0:null,n=e!==null&&e>0,f=[{ok:!T.publicUrlWarning,title:ServerI18n.t("setupWizardReadyServer"),value:T.publicUrlWarning||T.publicUrl},{ok:n,unknown:e===null,title:ServerI18n.t("setupWizardReadyDisplay"),value:n?ServerI18n.t("setupWizardReadyDisplayOk",{n:e}):ServerI18n.t("setupWizardReadyDisplayNone"),goto:"#/overlay"},{ok:!!(T.activeTheme||T.selectedTheme),title:ServerI18n.t("setupWizardReadyTheme"),value:x(T.themes.filter(function(I){return(I.name||I.id)===(T.selectedTheme||T.activeTheme)})[0]||T.themes[0])},{ok:!1,title:ServerI18n.t("setupWizardReadyViewerTest"),value:ServerI18n.t("setupWizardReadyViewerTestDesc"),goto:"#/viewer"}].map(function(I){let C=I.unknown?"is-unknown":I.ok?"is-done":"is-pending",D=I.unknown?"?":I.ok?"\u2713":"!",U='<span class="admin-setup-ready-title">'+p(I.title)+'</span><span class="admin-setup-ready-value">'+p(I.value||"")+"</span>",V=I.goto?'<a class="admin-setup-ready-go" href="'+I.goto+'" data-setup-goto="'+I.goto+'">'+p(ServerI18n.t("setupWizardModGo"))+'<span aria-hidden="true">\u203A</span></a>':"";return'<div class="admin-setup-ready-row '+C+'"><span class="admin-setup-ready-mark" aria-hidden="true">'+D+"</span>"+U+V+"</div>"}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${p(ServerI18n.t("setupWizardStepServer"))}</h2>
        <p class="admin-setup-step-desc">${p(ServerI18n.t("setupWizardServerDesc"))}</p>
        <div class="admin-setup-ready-list">${f}</div>
      </div>`}async function L(){try{let o=await fetch("/overlay_status",{credentials:"same-origin"});if(!o.ok)throw new Error("HTTP "+o.status);let e=await o.json();T.readiness={overlay_count:Number(e.overlay_count)||0,mode:e.mode||""}}catch{T.readiness=null}T.open&&_[T.step].id==="server"&&E()}function O(){let o=T.moderationRules.map(function(e){return`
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
        <div class="admin-setup-mod-list">${o}</div>
      </div>`}let k=["default","neon","retro","cinema"];function g(){let o={};return(T.themes||[]).forEach(function(e){o[e.name||e.id]=e}),k.map(function(e){let n=N.filter(function(f){return f.name===e})[0],a=o[e];return n?{name:e,label:a&&a.label,labelKey:n.labelKey,descriptionKey:n.descriptionKey,colors:n.colors}:a}).filter(Boolean)}function u(){let o=g();return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardThemeStepTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardThemeDesc")}</p>
        <div class="admin-setup-theme-grid">
          ${o.map(function(e){let n=e.name||e.id||"",a=(T.selectedTheme||T.activeTheme)===n,f=(e.colors||[]).slice(0,4);return`
              <button type="button" class="admin-setup-theme-card${a?" is-selected":""}" aria-pressed="${a}" data-setup-theme="${p(n)}">
                ${a?'<span class="admin-setup-theme-check">\u2713</span>':""}
                <div class="admin-setup-theme-swatch">
                  ${f.map(function(I,C){let D=["+1",ServerI18n.t("setupWizardThemeSwatchLaugh"),"\u{1F525}","\u2728"];return`<span class="admin-setup-theme-swatch-token" style="color:${p(I)};font-size:${10+C*2}px;text-shadow:0 0 6px ${p(I)}66;">${D[C]||"\xB7"}</span>`}).join("")}
                </div>
                <div class="admin-setup-theme-name">${p(x(e))}</div>
                <div class="admin-setup-theme-sub">${p(F(e))}</div>
              </button>`}).join("")}
        </div>
      </div>`}function y(){let o=(function(){for(let e=0;e<T.themes.length;e+=1){let n=T.themes[e];if((n.name||n.id)===(T.selectedTheme||T.activeTheme))return x(n)}return T.selectedTheme||T.activeTheme||"\u2014"})();return`
      <div class="admin-setup-step-pad admin-setup-done">
        <div class="admin-setup-done-icon">\u2713</div>
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardDoneTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardDoneDesc")}</p>
        <div class="admin-setup-done-summary">
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepServer")}</span><span class="v">${p(T.publicUrlWarning||T.publicUrl)}</span></div>
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepTheme")}</span><span class="v">${p(o)}</span></div>
        </div>
        <div class="admin-setup-done-next">
          <a class="admin-setup-done-link" href="#/moderation" data-setup-goto="#/moderation">${p(ServerI18n.t("setupWizardStepModeration"))}<span aria-hidden="true">\u203A</span></a>
          <a class="admin-setup-done-link" href="#/overlay" data-setup-goto="#/overlay">${p(ServerI18n.t("adminRouteTitle_overlay"))}<span aria-hidden="true">\u203A</span></a>
        </div>
        <button type="button" class="admin-setup-done-cta" data-setup-complete-cta>${ServerI18n.t("setupWizardEnterConsole")}</button>
      </div>`}function d(){let o=document.getElementById(c);o&&(o.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),b();return}if(e.key!=="Tab")return;let n=[...o.querySelectorAll("button:enabled, a[href], input:enabled, select:enabled")].filter(I=>I.getClientRects().length&&I.tabIndex>=0),a=n[0],f=n[n.length-1];(e.shiftKey&&e.target===a||!e.shiftKey&&e.target===f)&&(e.preventDefault(),(e.shiftKey?f:a).focus())}),o.addEventListener("click",function(e){if(e.target===o){b();return}let n=e.target.closest("[data-setup-action]");if(n){if(n.dataset.setupAction==="close"){b();return}if(n.dataset.setupAction==="prev"&&T.step>0){T.step-=1,E();return}n.dataset.setupAction==="next"&&i()}}))}function l(o){let e=document.getElementById(c);if(e){if(o==="moderation"||o==="done"||o==="server"){if(e.querySelectorAll("[data-setup-goto]").forEach(function(n){n.addEventListener("click",function(){b();let a=n.dataset.setupGoto;a&&(window.location.hash=a)})}),o==="done"){let n=e.querySelector("[data-setup-complete-cta]");n&&n.addEventListener("click",r)}return}if(o==="theme"){e.querySelectorAll("[data-setup-theme]").forEach(function(n){n.addEventListener("click",function(){T.selectedTheme=n.dataset.setupTheme||T.selectedTheme,E()})});return}}}async function t(){try{let o=await fetch("/admin/themes",{credentials:"same-origin"});if(!o.ok)return;let e=await o.json(),n=Array.isArray(e.themes)?e.themes:[];if(!n.length)return;T.themes=n.map(function(a){return{name:a.name||a.id||"",label:a.label||a.display_name||a.name||"",description:a.description||"",colors:a.preview_colors||a.colors||a.palette||N[0].colors}}),T.activeTheme=e.active||T.themes[0]&&T.themes[0].name||T.activeTheme,T.selectedTheme||(T.selectedTheme=T.activeTheme),T.open&&_[T.step].id==="theme"&&E()}catch{}}async function s(){if(!T.selectedTheme||T.selectedTheme===T.activeTheme)return!0;try{let o=await window.csrfFetch("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:T.selectedTheme})});if(!o.ok)throw new Error("HTTP "+o.status);return T.activeTheme=T.selectedTheme,window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplied"),!0),!0}catch{return window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplyFailed"),!1),!1}}async function i(){if(!(_[T.step].id==="theme"&&!await s())){if(T.step<_.length-1){T.step+=1,E();return}r()}}function r(){try{localStorage.setItem(v,"1")}catch{}window.showToast&&window.showToast(ServerI18n.t("setupWizardToastComplete"),!0),b()}window.AdminSetupWizard={open:function(){try{history.replaceState(null,"","#/setup")}catch{}w()},close:function(){b()},isCompleted:function(){try{return!!localStorage.getItem(v)}catch{return!1}},__setCapabilityForTest:function(){}};function m(){window.addEventListener("hashchange",B),B()}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&m()})})()});var Zt=we(()=>{(function(){"use strict";let c="sec-poll-deepdive-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(E){return String(E).replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})},p=null;function _(){return`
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
      </div>`}function N(E){if(E.innerHTML="",!window.AdminEmpty){E.innerHTML='<div class="admin-pdd-loading">'+ServerI18n.t("pollDeepdiveEmptyTitle")+"</div>";return}let A=window.AdminEmpty.renderCustom({icon:"\u25CC",title:ServerI18n.t("pollDeepdiveEmptyTitle"),desc:ServerI18n.t("pollDeepdiveEmptyDesc"),actionLabel:ServerI18n.t("pollDeepdiveEmptyActionLabel"),action:()=>{location.hash="#/polls"}});A.classList.add("lg:col-span-2"),A.dataset.emptyKind="poll-deepdive",E.appendChild(A)}let x=["var(--color-ink-success)","var(--color-ink-accent)","var(--color-ink-warning)","var(--color-danger)"];function F(E){return E?new Date(E*1e3).toLocaleTimeString(window.ServerI18n&&ServerI18n.dateLocale&&ServerI18n.dateLocale()||void 0,{hour:"2-digit",minute:"2-digit"}):""}function T(E){if(!E||E.length<2)return"";let A=Math.max.apply(null,E.map(function(u){return u.n}).concat([1])),L=100,O=32,k=L/(E.length-1),g=E.map(function(u,y){let d=(y*k).toFixed(2),l=(O-u.n/A*(O-2)-1).toFixed(2);return d+","+l});return'<svg class="admin-pdd-timeline-svg" viewBox="0 0 '+L+" "+O+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+g.join(" ")+'" /></svg>'}function M(E){let A=E.state||(E.active?"active":"ended"),L=E.question||"\u2014",O=Array.isArray(E.options)?E.options:[],k=function(o){return Number(o.votes!=null?o.votes:o.count)||0},g=O.reduce(function(o,e){return o+k(e)},0),u=A==="active"?ServerI18n.t("pollDeepdiveStateActive"):ServerI18n.t("pollDeepdiveStateEnded",{time:F(E.ended_at)}),y=(function(){let o=Number(E.started_at)||0;if(!o)return"\u2014";let e=A==="active"?Date.now()/1e3:Number(E.ended_at)||o,n=Math.max(0,Math.floor(e-o));return Math.floor(n/60)+":"+String(n%60).padStart(2,"0")})(),d=Number(window._lastOverlayCount)||0,l=d>0?Math.round(g/d*100)+"%":"\u2014",t=d>0?ServerI18n.t("pollDeepdiveParticipationSub",{total:g,audience:d}):ServerI18n.t("pollDeepdiveParticipationUnknown"),s=(function(){let o=Array.isArray(E.questions)?E.questions:[],e=0;for(let n of o)e+=Number(n.duplicate_attempts)||0;return o.length||(e=Number(E.duplicate_attempts)||0),e})(),i=O.map(function(o,e){let n=k(o),a=g>0?n/g*100:0,f=x[e%x.length];return`
        <div class="admin-pdd-row">
          <div class="admin-pdd-row-head">
            <span class="lbl">${v(o.label||o.text||o.key||ServerI18n.t("pollDeepdiveOptionFallbackLabel",{n:e+1}))}</span>
            <span class="votes">${n} \xB7 ${a.toFixed(0)}%</span>
          </div>
          <div class="admin-pdd-row-bar">
            <div class="admin-pdd-row-fill" style="width:${a.toFixed(2)}%;background:${f}"></div>
          </div>
        </div>`}).join(""),r=Array.isArray(E.vote_timeline)?E.vote_timeline:[],m=r.length>=2?T(r):'<div class="admin-pdd-timeline-empty">'+ServerI18n.t("pollDeepdiveTimelineTooShort")+"</div>";return`
      <div class="admin-pdd-main">
        <article class="admin-pdd-card admin-pdd-header">
          <a class="admin-pdd-back" href="#/polls">\u2039 ${ServerI18n.t("adminNavPolls")}</a>
          <div class="admin-pdd-question">${v(L)}</div>
          <div class="admin-pdd-state">${v(u)}</div>
          <div class="admin-pdd-headactions">
            <button type="button" class="admin-ui-action" data-pdd-action="export-csv">${ServerI18n.t("pollDeepdiveExportCsvBtn")}</button>
            <button type="button" class="admin-ui-action is-primary" data-pdd-action="push">${ServerI18n.t("pollDeepdivePushBtn")}</button>
          </div>
        </article>

        <div class="admin-pdd-kpis">
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiTotalVotes")}</div><div class="v">${g}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiParticipation")}</div><div class="v">${l}</div><div class="sub">${v(t)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuration")}</div><div class="v">${v(y)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuplicates")}</div><div class="v">${s}</div><div class="sub">${ServerI18n.t("pollDeepdiveKpiDuplicatesSub")}</div></div>
        </div>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecDistribution")}</div>
          <div class="admin-pdd-rows">
            ${O.length?i:'<div class="admin-pdd-empty-rows">'+ServerI18n.t("pollDeepdiveNoOptions")+"</div>"}
          </div>
        </article>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecTimeline")}</div>
          <div class="admin-pdd-timeline">${m}</div>
        </article>
      </div>`}function B(){let E=document.querySelector("[data-pdd-grid]");if(E){if(!p||!p.poll_id){N(E);return}E.innerHTML=M(p)}}async function $(){try{let E=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!E.ok)return;p=await E.json(),B()}catch{}}function w(){if(!p||!Array.isArray(p.options)){window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastNoData"),!1);return}let E=[["option_label","votes","percentage"]],A=p.options.reduce(function(u,y){return u+(Number(y.votes!=null?y.votes:y.count)||0)},0);p.options.forEach(function(u,y){let d=Number(u.votes!=null?u.votes:u.count)||0,l=A>0?(d/A*100).toFixed(2):"0.00";E.push([u.label||"option_"+(y+1),d,l])});let L=E.map(function(u){return u.map(window.AdminUtils.csvCell).join(",")}).join(`
`),O=new Blob([L],{type:"text/csv;charset=utf-8"}),k=URL.createObjectURL(O),g=document.createElement("a");g.href=k,g.download="poll-"+(p.poll_id||"current")+".csv",document.body.appendChild(g),g.click(),document.body.removeChild(g),setTimeout(function(){URL.revokeObjectURL(k)},1e3),window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastCsvExported"),!0)}async function b(){try{let E=await window.csrfFetch("/admin/poll/broadcast",{method:"POST"});if(!E.ok)throw new Error("HTTP "+E.status);window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushDone"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushFailed"),!1)}}function P(){let E=document.getElementById("settings-grid");if(!E||document.getElementById(c))return;E.insertAdjacentHTML("beforeend",_());let A=document.getElementById(c);A&&A.addEventListener("click",function(L){let O=L.target.closest("[data-pdd-action]");O&&(O.dataset.pddAction==="export-csv"?w():O.dataset.pddAction==="push"&&b())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",P),P(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:5e3,tick:$}))})})()});var en=we(()=>{(function(){"use strict";let c="admin-message-drawer-root",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(t){return String(t).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},_={open:!1,entry:null,fingerprintRecord:null,sameFpEntries:[]},N=null;function x(t){let s=t.detail&&t.detail.entry;s&&(_.open||(N=document.activeElement),_.entry=s,F(),s.data&&s.data.fingerprint&&$(s.data.fingerprint),w(s))}function F(){_.open=!0,document.body.dataset.messageDrawerOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",b()),P()),E();let t=document.querySelector("#"+c+" .admin-msgd-v4__close")||document.querySelector("#"+c+" button");if(t)try{t.focus({preventScroll:!0})}catch{}}function T(){_.open=!1,document.body.dataset.messageDrawerOpen="";let t=document.getElementById(c);if(t&&t.remove(),N&&typeof N.focus=="function"&&document.contains(N))try{N.focus({preventScroll:!0})}catch{}N=null}function M(t){if(!_.open)return;if(t.key==="Escape"){T();return}let s=document.activeElement,i=s?(s.tagName||"").toLowerCase():"";if(!(s&&(s.isContentEditable||i==="input"||i==="textarea"||i==="select"))){if(t.key==="ArrowLeft"||t.key==="k"){B(-1),t.preventDefault();return}if(t.key==="ArrowRight"||t.key==="j"){B(1),t.preventDefault();return}}}function B(t){if(!_.entry)return;let s=[];if(window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(s=window.AdminLiveFeed.getEntries()),!s.length)return;let i=s.findIndex(function(o){return o.id===_.entry.id});if(i<0)return;let r=i+-t;if(r<0||r>=s.length){window.showToast&&window.showToast(t<0?ServerI18n.t("msgDrawerNavAtNewest"):ServerI18n.t("msgDrawerNavAtOldest"),!1);return}let m=s[r];_.entry=m,_.fingerprintRecord=null,w(m),E(),m.data&&m.data.fingerprint&&$(m.data.fingerprint)}async function $(t){try{let s=await fetch("/admin/fingerprints?limit=500",{credentials:"same-origin"});if(!s.ok)return;let i=await s.json(),m=(Array.isArray(i.records)?i.records:[]).find(function(o){return o.fingerprint===t});_.fingerprintRecord=m||null,E()}catch{}}function w(t){let s=t.data&&t.data.fingerprint;if(!s){_.sameFpEntries=[];return}let i=[];window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(i=window.AdminLiveFeed.getEntries()),_.sameFpEntries=i.filter(function(r){return(r.data&&r.data.fingerprint||r.fingerprint||"")===s}).slice(0,8)}function b(){return`
      <div id="${c}" class="admin-msgd-overlay" role="dialog" aria-modal="true" aria-labelledby="msgd-title">
        <div class="admin-msgd-backdrop" data-msgd-action="close"></div>
        <aside class="admin-msgd-drawer" data-msgd-body></aside>
      </div>`}function P(){let t=document.getElementById(c);t&&t.addEventListener("click",function(s){let i=s.target.closest("[data-msgd-action]");if(!i)return;s.stopPropagation();let r=i.dataset.msgdAction;r==="close"?T():r==="ban-fp"?g():r==="ban-fp-quick"?k():r==="recall-msg"?y():r==="blacklist-kw"?d():r==="reply"?l():r==="prev"?B(-1):r==="next"&&B(1)})}function E(){let t=document.getElementById(c);if(!t)return;let s=t.querySelector("[data-msgd-body]");s&&(s.innerHTML=A())}function A(){let t=_.entry;if(!t)return`<div class="admin-msgd-empty">${ServerI18n.t("msgDrawerEmptyState")}</div>`;let s=t.data||{},i=s.fingerprint||"\u2014",r=i==="\u2014"?"\u2014":i.slice(0,8),m=i==="\u2014"?"\u2014":i.slice(0,12),o=t.ts?L(t.ts):"\u2014",e=s.nickname||ServerI18n.t("msgDrawerAnonymous"),n=_.fingerprintRecord||{},a=Number(n.message_count)||0,f=Number(n.violation_count)||0,I=_.sameFpEntries||[],C=I.length?Math.round(I.reduce((U,V)=>U+((V.data||V).text||"").length,0)/I.length):(s.text||"").length,D=0;for(let U=0;U<i.length;U++)D=D*31+i.charCodeAt(U)&65535;return D=D%360,`
      <header class="admin-msgd-v4__topbar">
        <span class="admin-msgd-v4__spacer"></span>
        <button type="button" class="admin-msgd-v4__close" data-msgd-action="close" title="${ServerI18n.t("msgDrawerCloseTitle")}">${window.AdminUtils.closeIcon}</button>
      </header>

      <div class="admin-msgd-v4__header">
        <span class="admin-msgd-v4__avatar" style="background: oklch(0.65 0.18 ${D})">${p((e||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-msgd-v4__id">
          <div class="admin-msgd-v4__nick">@${p(e)}</div>
          <div class="admin-msgd-v4__fp">fp:${p(m)}</div>
        </div>
        <span class="admin-msgd-v4__ts">${p(o)}</span>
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
          <div><div class="k">${ServerI18n.t("msgDrawerStatTotalMessages")}</div><div class="v">${a||I.length}</div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatAvgLength")}</div><div class="v dim">${C}<span class="u">${ServerI18n.t("msgDrawerCharUnit")}</span></div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatSensitiveHits")}</div><div class="v ${f>0?"warn":"good"}">${f}</div></div>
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
          <button type="button" class="admin-msgd-v4__modbtn is-ban" data-msgd-action="ban-fp" ${i==="\u2014"?"disabled":""}>${p(ServerI18n.t("msgdBanFpBtn"))}</button>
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
    `}function L(t){try{let s=new Date(t),i=String(s.getHours()).padStart(2,"0"),r=String(s.getMinutes()).padStart(2,"0"),m=String(s.getSeconds()).padStart(2,"0");return i+":"+r+":"+m}catch{return"\u2014"}}function O(t){let s;if(typeof t=="number")s=t*1e3;else if(typeof t=="string")s=new Date(t).getTime();else return"\u2014";if(!s)return"\u2014";let i=(Date.now()-s)/1e3;return i<60?ServerI18n.t("msgDrawerSecAgo",{n:Math.floor(i)}):i<3600?ServerI18n.t("msgDrawerMinAgo",{n:Math.floor(i/60)}):i<86400?ServerI18n.t("msgDrawerHourAgo",{n:Math.floor(i/3600)}):ServerI18n.t("msgDrawerDayAgo",{n:Math.floor(i/86400)})}async function k(t,s,i){let r=_.entry&&_.entry.data&&_.entry.data.fingerprint;if(!r)return;let m=parseInt(s||0,10)||0,o=await window.AdminModeration.applyFingerprintBan(r,{seconds:m,reason:t});if(!o.ok){window.showToast&&window.showToast(ServerI18n.t("msgDrawerBanFailed",{msg:o.error||""}),!1);return}let e=i||(m>0?ServerI18n.t("msgDrawerSecondsLabel",{n:m}):ServerI18n.t("msgDrawerPermanent"));window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:r.slice(0,8),label:e}),!0),T()}async function g(){let t=_.entry&&_.entry.data||{},s=t.fingerprint||"\u2014";if(s==="\u2014")return;let i=await window.AdminModeration.chooseFingerprintBan({fp:s,nick:t.nickname||ServerI18n.t("msgDrawerAnonymous"),meta:"IP \xB7 "+(t.ip||"\u2014")+" \xB7 "+(t.user_agent||t.ua||"\u2014")});if(i)return k(i.reason,i.seconds,i.label)}function u(){}async function y(){let t=_.entry,s=t&&t.data&&t.data.message_id;if(!s)return;if(!(await window.AdminModeration.recall(s)).ok){window.showToast&&window.showToast(ServerI18n.t("lfRecallFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("lfRecallDone"),!0),T()}async function d(){let t=_.entry&&_.entry.data&&_.entry.data.text;if(!t)return;await window.AdminModeration.blockKeyword(t)&&T()}async function l(){let t=document.querySelector("[data-msgd-reply]"),s=t?t.value.trim():"";if(s)try{let i=await window.csrfFetch("/admin/broadcast/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:s})});if(!i.ok)throw new Error("HTTP "+i.status);window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplySent"),!0),t&&(t.value="")}catch(i){window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplyFailed",{msg:i.message||""}),!1)}}window.AdminMessageDrawer={open:function(t){document.dispatchEvent(new CustomEvent("admin:message-detail-open",{detail:{entry:t}}))},close:T},document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(document.addEventListener("admin:message-detail-open",x),document.addEventListener("keydown",M))})})()});var tn=we(()=>{(function(){"use strict";let c="danmu.notifications.read",v="danmu.notifications.archived",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(o){return String(o).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},_={items:[],refreshTimer:0};function N(o){try{let e=localStorage.getItem(o);if(!e)return new Set;let n=JSON.parse(e);return new Set(Array.isArray(n)?n:[])}catch{return new Set}}function x(o,e){try{localStorage.setItem(o,JSON.stringify(Array.from(e)))}catch{}}function F(o){let e=N(c);e.add(o),x(c,e)}async function T(){let o=[M().catch(function(){return[]}),w().catch(function(){return[]}),b().catch(function(){return[]}),P().catch(function(){return[]})],n=(await Promise.all(o)).flat();n.sort(function(a,f){return(f.ts||0)-(a.ts||0)}),_.items=n,k(),y()&&g()}async function M(){let o=await fetch("/admin/integrations/fire-token/audit",{credentials:"same-origin"});if(!o.ok)return[];let e=await o.json();return(Array.isArray(e.events)?e.events:[]).map(function(a,f){let I=(Number(a.ts)||0)*1e3,C="tok-"+(a.ts||f)+"-"+(a.kind||"x"),D=a.kind||"?",U="info",V=ServerI18n.t("notifTitleFireTokenEvent");if(D==="rotated")U="info",V=ServerI18n.t("notifTitleFireTokenRotated");else if(D==="revoked")U="warn",V=ServerI18n.t("notifTitleFireTokenRevoked");else if(D==="toggled"){let oe=a.meta&&a.meta.enabled;U=oe?"good":"warn",V=ServerI18n.t("notifTitleFireTokenToggled",{state:oe?ServerI18n.t("notifStateEnabled"):ServerI18n.t("notifStateDisabled")})}return{id:C,sev:U,src:"Fire Token",ts:I,title:V,desc:ServerI18n.t("notifDescEventType",{kind:D})+(a.meta?" \xB7 "+JSON.stringify(a.meta):""),raw:a}})}function B(o){let e=typeof o=="string"?o:JSON.stringify(o||""),n=5381;for(let a=0;a<e.length;a++)n=(n<<5)+n+e.charCodeAt(a)>>>0;return n.toString(36)}function $(o,e,n){return o+(e.id?String(e.id):n)}async function w(){let o=await fetch("/admin/filters/events",{credentials:"same-origin"});if(!o.ok)return[];let e=await o.json();return(Array.isArray(e.events)?e.events:[]).map(function(a,f){let I=(Number(a.ts)||0)*1e3,C="flt-"+(a.ts||0)+"-"+(a.seq!=null?"s"+a.seq:(a.action||"x")+"-"+B([a.rule_id,a.text_excerpt])),D=a.action||"match";return{id:C,sev:D==="drop"?"warn":"info",src:"Moderation",ts:I,title:ServerI18n.t("notifTitleFilterHit",{action:D}),desc:ServerI18n.t("notifDescFilterHit",{rule:a.rule_id||"?",text:(a.text_excerpt||"").slice(0,60)}),raw:a}})}async function b(){let o=await fetch("/admin/audit?source=webhooks&limit=100",{credentials:"same-origin"});if(!o.ok)return[];let e=await o.json();return(Array.isArray(e.events)?e.events:[]).map(function(a,f){let I=(Number(a.ts)||0)*1e3,C=String(a.kind||"?");return{id:$("wh-",a,(a.ts||0)+"-"+C+"-"+B([a.actor,a.meta])),sev:C==="unregister"?"warn":"info",src:"Webhooks",ts:I,title:ServerI18n.t("notifTitleWebhookEvent",{kind:C}),desc:ServerI18n.t("notifDescWebhookEvent",{actor:a.actor||"system"})+(a.meta?" \xB7 "+JSON.stringify(a.meta):""),raw:a}})}async function P(){let o=await fetch("/admin/audit?limit=120",{credentials:"same-origin"});if(!o.ok)return[];let e=await o.json(),n=Array.isArray(e.events)?e.events:[],a=new Set(["auth","broadcast","system","session","sessions"]);return n.filter(function(f){return a.has(String(f.source||""))?!(String(f.source)==="auth"&&(f.kind==="login"||f.kind==="logout")):!1}).map(function(f){let I=(Number(f.ts)||0)*1e3,C=String(f.kind||"?"),D=$("sys-",f,(f.ts||0)+"-"+(f.source||"x")+"-"+C+"-"+B([f.actor,f.meta])),U=C==="login_failed"?"warn":"info",V=f.source==="broadcast"&&C==="mode_changed"?f.meta?.to:null;return{id:D,sev:U,src:"System",ts:I,title:V==="live"?ServerI18n.t("uiDisplayEnabled"):V==="standby"?ServerI18n.t("uiDisplayOff"):ServerI18n.t("notifTitleSystemEvent",{kind:C}),desc:ServerI18n.t("notifDescSystemEvent",{source:f.source||"?",actor:f.actor||"system"}),raw:f}})}let E="admin-notif-panel",A={Moderation:{key:"adminNavModeration",hash:"#/moderation"},Webhooks:{key:"adminNavIntegrations",hash:"#/system/webhooks"},"Fire Token":{key:"adminNavIntegrations",hash:"#/system/integrations"},System:{key:"adminNavSystem",hash:"#/events"}};function L(o){let e=A[o];return e?ServerI18n.t(e.key):o}function O(){let o=N(c),e=N(v);return _.items.filter(n=>!o.has(n.id)&&!e.has(n.id))}function k(){let o=document.querySelector("[data-notif-badge]");if(!o)return;let e=O().length;o.textContent=e>99?"99+":String(e),o.hidden=e===0}function g(){let o=document.getElementById(E);if(!o)return;let e=o.contains(document.activeElement)?document.activeElement:null,n=O().slice(0,20),a=n.length?n.map(f=>{let I=A[f.src];return'<li class="admin-notif__item" data-sev="'+p(f.sev)+'"><div class="admin-notif__text">'+p(f.title)+'</div><div class="admin-notif__meta">'+p(L(f.src))+" \xB7 "+p(u(f.ts))+"</div>"+(I?'<button type="button" class="admin-notif__action" data-notif-go="'+p(I.hash)+'" data-notif-id="'+p(f.id)+'">'+p(ServerI18n.t("notifViewBtn"))+"</button>":"")+"</li>"}).join(""):'<li class="admin-notif__empty">'+p(ServerI18n.t("notifEmpty"))+"</li>";o.innerHTML='<div class="admin-notif__head"><span class="admin-notif__title">'+p(ServerI18n.t("adminRouteTitle_notifications"))+'</span><button type="button" class="admin-notif__readall" data-notif-readall>'+p(ServerI18n.t("notifMarkAllRead"))+'</button></div><ul class="admin-notif__list">'+a+"</ul>",e&&(Array.from(o.querySelectorAll("[data-notif-id]")).find(I=>I.dataset.notifId===e.dataset.notifId)||o.querySelector("[data-notif-readall]")).focus({preventScroll:!0})}function u(o){if(!o)return"\u2014";let e=(Date.now()-o)/1e3;return e<60?ServerI18n.t("notifTimeSecAgo",{n:Math.floor(e)}):e<3600?ServerI18n.t("notifTimeMinAgo",{n:Math.floor(e/60)}):e<86400?ServerI18n.t("notifTimeHourAgo",{n:Math.floor(e/3600)}):ServerI18n.t("notifTimeDayAgo",{n:Math.floor(e/86400)})}function y(){let o=document.getElementById(E);return!!o&&!o.hidden}function d(){let o=document.getElementById(E);o&&(g(),o.hidden=!1,document.getElementById("admin-notif-bell")?.setAttribute("aria-expanded","true"),o.querySelector("[data-notif-readall]").focus({preventScroll:!0}),_.refreshTimer||(_.refreshTimer=setInterval(T,3e4)))}function l(){(location.hash||"").replace(/^#\/?/,"").split("/")[0]==="notifications"&&d()}function t(){let o=document.getElementById(E),e=document.getElementById("admin-notif-bell");e?.setAttribute("aria-expanded","false"),o?.contains(document.activeElement)&&e?.focus({preventScroll:!0}),o&&(o.hidden=!0),_.refreshTimer&&(clearInterval(_.refreshTimer),_.refreshTimer=0)}function s(){y()?t():d()}function i(){let o=document.querySelector(".admin-dash-topbar-actions");if(!o||document.getElementById("admin-notif-bell"))return;let e=document.createElement("button");if(e.id="admin-notif-bell",e.type="button",e.className="admin-dash-search is-icon-only admin-notif-bell",e.setAttribute("aria-haspopup","dialog"),e.setAttribute("aria-controls",E),e.setAttribute("aria-expanded",String(y())),e.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),e.title=ServerI18n.t("adminRouteTitle_notifications"),e.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10a6.5 6.5 0 0 1 13 0c0 4 2 5 2 7h-17c0-2 2-3 2-7ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1.5"/></svg><span class="admin-notif-bell__badge" data-notif-badge hidden>0</span>',o.insertBefore(e,o.firstChild),!document.getElementById(E)){let n=document.createElement("div");n.id=E,n.className="admin-notif",n.setAttribute("role","dialog"),n.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),n.hidden=!0,document.body.appendChild(n)}k(),l()}function r(){document.addEventListener("click",o=>{if(o.target.closest("#admin-notif-bell")){o.preventDefault(),s();return}let e=o.target.closest("[data-notif-go]");if(e){F(e.dataset.notifId),t(),location.hash=e.dataset.notifGo,k();return}if(o.target.closest("[data-notif-readall]")){O().forEach(n=>F(n.id)),g(),k();return}y()&&!o.target.closest("#"+E)&&t()}),document.addEventListener("keydown",o=>{o.key==="Escape"&&y()&&t()}),window.addEventListener("hashchange",l),l()}function m(){i(),T()}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(i).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),r(),m()})})()});var nn=we(()=>{(function(){"use strict";let c="sec-audit-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(d){return String(d).replace(/[&<>"']/g,function(l){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[l]})},p={auth:{label:"Auth"},fire_token:{label:"Fire Token"},broadcast:{label:"Desktop"},moderation:{label:"Moderation"},session:{label:"Session"}},_={events:[],filterActor:"all",filterSeverity:"all"};function N(){return`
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
      </div>`}function x(d){if(!d)return"\u2014";try{let l=new Date(Number(d)*1e3),t=String(l.getHours()).padStart(2,"0"),s=String(l.getMinutes()).padStart(2,"0"),i=String(l.getSeconds()).padStart(2,"0");return`${t}:${s}:${i}`}catch{return"\u2014"}}function F(d){let l=String(d.action||d.kind||"").toLowerCase();return/(block|ban|revoke|delete|kick|reject|drop)/.test(l)?"danger":/(fail|error|timeout|warn|rate|deny|denied|limit)/.test(l)?"warn":"info"}function T(d){return d==="danger"?"var(--hud-crimson, #f87171)":d==="warn"?"var(--hud-amber, #fbbf24)":"var(--color-text-muted, #94a3b8)"}function M(d){return _.filterActor==="all"||String(d.actor||"").toLowerCase()===_.filterActor}function B(d){return _.filterSeverity==="all"||F(d)===_.filterSeverity}function $(){return _.events.filter(function(d){return M(d)&&B(d)})}function w(d){let l=d&&d.meta&&typeof d.meta=="object"?d.meta:{};return l.target||l.keyword||l.fp||l.fingerprint||l.name||l.mode||l.session||l.hook_id||d.target||""}function b(d,l){let t=d!=null,s=l!=null;if(!t&&!s)return"";let i=t?v(JSON.stringify(d)):"",r=s?v(JSON.stringify(l)):"";return t?`<span class="admin-audit-diff"><span class="admin-audit-diff-b">${i}</span> \u2192 <span class="admin-audit-diff-a">${r}</span></span>`:`<span class="admin-audit-diff"><span class="admin-audit-diff-a">${r}</span></span>`}function P(d){let l=d&&d.meta&&typeof d.meta=="object"?d.meta:{},t=[];d.detail&&t.push(`<span>${v(String(d.detail))}</span>`);let s=b(d.before,d.after);s&&t.push(s);let i=Object.assign({},l);if(["target","keyword","fp","fingerprint","name","mode","session","hook_id"].forEach(function(m){delete i[m]}),Object.keys(i).length&&t.push(`<code class="admin-ui-code admin-audit-meta-extra">${v(JSON.stringify(i))}</code>`),!t.length){let m=p[d.source]&&p[d.source].label||d.source||"system";t.push(`<span>${v(String(m))}</span>`)}return t.join(" ")}function E(d){return d==="admin"?"admin-ui-pill admin-audit-row-pill is-admin":d==="system"?"admin-ui-pill admin-audit-row-pill":"admin-ui-pill admin-audit-row-pill is-generic"}function A(){let d=document.querySelector("[data-audit-rows]");if(!d)return;let l=$();if(!l.length){d.innerHTML=`<div class="admin-audit-empty">${ServerI18n.t("auditNoMatch")}</div>`;return}d.innerHTML=l.map(function(t){let s=F(t),i=T(s),r=String(t.actor||"system"),m=w(t);return`
        <div class="admin-ui-timeline-row admin-audit-timeline-row" data-severity="${s}">
          <div class="admin-ui-stamp admin-audit-cell-stamp">
            <span class="admin-ui-time admin-audit-ts">${v(x(t.ts))}</span>
            <span class="admin-ui-dot admin-audit-sev-dot" style="background:${i};box-shadow:0 0 6px ${i}"></span>
          </div>
          <div class="admin-ui-row-body admin-audit-cell-body">
            <div class="admin-ui-row-head admin-audit-row-head">
              <span class="${E(r)}">${v(r)}</span>
              <span class="admin-ui-row-action admin-audit-event-action">${v(String(t.action||t.kind||"\u2014"))}</span>
              ${m?`<span class="admin-ui-target admin-audit-target">\u2192 ${v(String(m))}</span>`:""}
            </div>
            <div class="admin-ui-row-detail admin-audit-row-detail">${P(t)}</div>
          </div>
        </div>`}).join("")}function L(){let d=document.querySelector("[data-audit-summary]");if(!d)return;let l=$().length,t=_.filterActor==="all"?ServerI18n.t("auditAllRoles"):_.filterActor,s=_.filterSeverity==="all"?ServerI18n.t("auditAllLevels"):_.filterSeverity.toUpperCase();d.textContent=ServerI18n.t("auditSummaryLine",{n:l,actor:t,sev:s})}function O(){document.querySelectorAll("[data-audit-actor-filter]").forEach(function(d){d.classList.toggle("is-active",d.dataset.auditActorFilter===_.filterActor)}),document.querySelectorAll("[data-audit-severity-filter]").forEach(function(d){d.classList.toggle("is-active",d.dataset.auditSeverityFilter===_.filterSeverity)})}async function k(){try{let d=await fetch("/admin/audit?limit=200",{credentials:"same-origin"});if(!d.ok)return;let l=await d.json(),t=Array.isArray(l.events)?l.events.slice():[];t.sort(function(s,i){return Number(i.ts||0)-Number(s.ts||0)}),_.events=t,O(),A(),L()}catch{}}function g(){let d=$();if(!d.length){window.showToast&&window.showToast(ServerI18n.t("auditNothingToExport"),!1);return}let l=new Blob([JSON.stringify(d,null,2)],{type:"application/json;charset=utf-8"}),t=URL.createObjectURL(l),s=document.createElement("a");s.href=t,s.download="audit-"+new Date().toISOString().slice(0,10)+".json",document.body.appendChild(s),s.click(),document.body.removeChild(s),setTimeout(function(){URL.revokeObjectURL(t)},1e3),window.showToast&&window.showToast(ServerI18n.t("auditToastExported",{n:d.length}),!0)}function u(){let d=document.getElementById(c);d&&d.addEventListener("click",function(l){let t=l.target.closest("[data-audit-actor-filter]");if(t){_.filterActor=t.dataset.auditActorFilter||"all",O(),A(),L();return}let s=l.target.closest("[data-audit-severity-filter]");if(s){let i=s.dataset.auditSeverityFilter||"all";_.filterSeverity=_.filterSeverity===i?"all":i,O(),A(),L();return}if(l.target.closest("[data-audit-export]")){g();return}l.target.closest("[data-audit-refresh]")&&k()})}function y(){let d=document.getElementById("settings-grid");!d||document.getElementById(c)||(d.insertAdjacentHTML("beforeend",N()),u())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",y),y(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:k}))})})()});var an=we(()=>{(function(){"use strict";let c="sec-audience-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(e){return String(e).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},p=["#38bdf8","#fbbf24","#86efac","#f87171","#94a3b8","#64748b","#334155","#1e293b"],_=20,N={records:[],filter:"all",shown:_,search:"",sort:"msgs",selectedFp:null,detailMessages:[],detailLoading:!1};function x(e){if(!e)return p[0];let n=0;for(let a=0;a<e.length;a++)n=n*31+e.charCodeAt(a)>>>0;return p[n%p.length]}function F(e){if(!e)return"\u2014";let n=typeof e=="number"?e*1e3:new Date(e).getTime();if(!n)return"\u2014";let a=Math.max(0,(Date.now()-n)/1e3);return a<60?Math.floor(a)+"s":a<3600?Math.floor(a/60)+"m":a<86400?Math.floor(a/3600)+"h":Math.floor(a/86400)+"d"}function T(e){return e==="blocked"||e==="high"?"is-danger":e==="mid"?"is-warn":"is-success"}function M(){return`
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
      </div>`}function B(){let e=N.search.trim().toLowerCase(),n=N.records.slice();return e&&(n=n.filter(function(a){return String(a.nickname||"").toLowerCase().indexOf(e)!==-1||String(a.hash||"").toLowerCase().indexOf(e)!==-1})),n.sort(function(a,f){return N.sort==="last_seen"?(Number(f.last_seen)||0)-(Number(a.last_seen)||0):(Number(f.msgs)||0)-(Number(a.msgs)||0)}),N.filter==="all"?n:N.filter==="flagged"?n.filter(function(a){return a.state==="flagged"||a.state==="blocked"}):N.filter==="extension"?n.filter(function(a){return a.fingerprint&&(a.fingerprint.indexOf("slido")===0||a.fingerprint.indexOf("ext_")===0)}):n}function $(){let e=document.querySelector("[data-aud-stats]");if(!e)return;let n=N.records,a=n.length,f=n.filter(function(U){return U.state==="flagged"}).length,I=n.filter(function(U){return U.state==="blocked"}).length,C=n.reduce(function(U,V){return U+(Number(V.msgs)||0)},0),D=n.filter(function(U){let V=U.last_seen;if(!V)return!1;let oe=typeof V=="number"?V*1e3:new Date(V).getTime();return(Date.now()-oe)/1e3<300}).length;e.innerHTML=`
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatCurrentFp")}</div><div class="v">${a}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatActive5min")}</div><div class="v" style="color: var(--color-ink-success)">${D}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatTotalMsgs")}</div><div class="v" style="color: var(--color-ink-accent)">${C}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatFlagged")}</div><div class="v" style="color: var(--color-ink-warning)">${f}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatBlocked")}</div><div class="v" style="color: var(--color-ink-error)">${I}</div></div>`}function w(){let e=document.querySelector("[data-aud-filters]");if(!e)return;let n=N.records.length,a=N.records.filter(function(f){return f.state==="flagged"||f.state==="blocked"}).length;e.innerHTML=`
      <button type="button" class="admin-ui-chip admin-aud-filter ${N.filter==="all"?"is-active":""}" data-aud-filter="all">${ServerI18n.t("audienceFilterAll",{n})}</button>
      <button type="button" class="admin-ui-chip admin-aud-filter ${N.filter==="flagged"?"is-active":""}" data-aud-filter="flagged">${ServerI18n.t("audienceFilterFlagged",{n:a})}</button>`}let b="__anon__";function P(e){let n=(e.nickname||"").trim();return!n||n==="\u533F\u540D"}function E(e){let n=e.hash||e.fingerprint||"";return n?n.length>9?n.slice(0,4)+"\u2026"+n.slice(-4):n:"\u2014"}function A(){let e=[],n=[];return B().forEach(function(a){P(a)?n.push(a):e.push(a)}),n.length&&e.push({_anonGroup:!0,_count:n.length,fingerprint:b,msgs:n.reduce(function(a,f){return a+(Number(f.msgs)||0)},0),blocked:n.reduce(function(a,f){return a+(Number(f.blocked)||0)},0),last_seen:Math.max.apply(null,n.map(function(a){return a.last_seen||0})),state:n.some(function(a){return a.state==="blocked"})?"blocked":"active"}),e}function L(){let e=document.querySelector("[data-aud-list]"),n=document.querySelector("[data-aud-summary]");if(!e)return;let a=A(),f=Math.min(a.length,N.shown);if(n&&(n.textContent=ServerI18n.t("audienceShownOfTotal",{n:f,total:a.length})),a.length===0){e.innerHTML="";let U=window.AdminEmpty.render("audience");U.dataset.emptyKind="audience",e.appendChild(U);return}let I=`
      <div class="admin-aud-row admin-aud-row--head">
        <span class="col col-avatar"></span>
        <span class="col col-nick">${ServerI18n.t("audienceColViewer")}</span>
        <span class="col col-fp">${ServerI18n.t("audienceColDeviceId")}</span>
        <span class="col col-msgs">${ServerI18n.t("audienceColMsgs")}</span>
        <span class="col col-blocked">${ServerI18n.t("audienceColBlocked")}</span>
        <span class="col col-seen">${ServerI18n.t("audienceColLastSeen")}</span>
        <span class="col col-actions"></span>
      </div>`,C=a.slice(0,f).map(function(U){let V=U.fingerprint||"\u2014",oe=U.state==="blocked",W=U._anonGroup?ServerI18n.t("audienceAnonymous"):(U.nickname||"").trim(),R=U._anonGroup?"?":W.slice(0,1),h=x(V);return`
        <div class="admin-aud-row${N.selectedFp===V?" is-selected":""}" data-aud-row data-aud-fp="${v(V)}">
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
          <span class="col col-seen">${v(F(U.last_seen))}</span>
          <span class="col col-actions">
            ${U._anonGroup?"":`<button type="button" class="admin-ui-action is-danger admin-aud-action" data-aud-action="ban" data-aud-fp="${v(V)}">${ServerI18n.t("audienceBanBtn")}</button>`}
          </span>
        </div>`}).join(""),D=a.length>f?`<button type="button" class="admin-aud-more" data-aud-action="more">${ServerI18n.t("audienceLoadMore")}</button>`:"";e.innerHTML=I+C+D}function O(e){return e&&N.records.find(function(n){return n.fingerprint===e})||null}function k(e){if(!e)return{level:"normal",color:"var(--hud-lime)",label:"NORMAL",rules:[]};let n=[],a=Number(e.msgs)||0,f=e.fingerprint||"";e.state==="blocked"&&n.push(ServerI18n.t("audienceRuleBlocked")),e.state==="flagged"&&n.push(ServerI18n.t("audienceRuleFlagged")),a>=25?n.push(ServerI18n.t("audienceRuleMsgOver",{n:a})):a>=15&&n.push(ServerI18n.t("audienceRuleMsgNear",{n:a}));let I=N.records.filter(function(V){return V.ip&&e.ip&&V.ip===e.ip}).length;I>=3&&n.push(ServerI18n.t("audienceRuleSameIp",{n:I})),(f.indexOf("slido")===0||f.indexOf("ext_")===0)&&n.push(ServerI18n.t("audienceRuleBridge")),(e.nickname==="\u533F\u540D"||!e.nickname)&&n.push(ServerI18n.t("audienceRuleNoNick"));let C="normal",D="var(--hud-lime)",U="NORMAL";return e.state==="blocked"?(C="blocked",D="var(--hud-crimson)",U="BLOCKED"):e.state==="flagged"||a>=25?(C="high",D="var(--hud-crimson)",U="HIGH RISK"):(a>=15||I>=3)&&(C="mid",D="var(--hud-amber)",U="MID"),{level:C,color:D,label:U,rules:n}}async function g(e){N.detailLoading=!0;try{let n=await fetch("/admin/history?hours=1&limit=200",{credentials:"same-origin"});if(!n.ok){N.detailMessages=[];return}let a=await n.json(),f=Array.isArray(a.records)?a.records:[],I=Date.now()-300*1e3;N.detailMessages=f.filter(function(C){return(C.fingerprint||"")!==e?!1:(C.timestamp?new Date(C.timestamp).getTime():0)>=I}).slice(0,8)}catch{N.detailMessages=[]}finally{N.detailLoading=!1}}function u(){let e=document.querySelector("[data-aud-detail]");if(!e)return;let n=N.selectedFp;if(!n){e.hidden=!0,e.innerHTML="";return}let a=O(n);if(!a){N.selectedFp=null,e.hidden=!0;return}e.hidden=!1;let f=k(a);e.dataset.riskLevel=f.level;let I=x(n),C=!a.nickname||a.nickname==="\u533F\u540D",D=C?ServerI18n.t("audienceAnonymous"):a.nickname,U=C?"?":D.slice(0,1),V="fp:"+(n||"").slice(0,8),oe=f.rules.length?f.rules.map(function(R){return"<li>"+v(R)+"</li>"}).join(""):'<li class="ok">'+ServerI18n.t("audienceNoFlags")+"</li>",W="";N.detailLoading?W='<div class="admin-aud-detail-loading">'+ServerI18n.t("audienceDetailLoadingMsgs")+"</div>":N.detailMessages.length===0?W='<div class="admin-aud-detail-empty">'+ServerI18n.t("audienceDetailNoMsgs")+"</div>":W=N.detailMessages.map(function(R){let h=R.muted?"MASKED":R.banned?"BLOCKED":"SHOWN",S=R.muted?"var(--hud-amber)":R.banned?"var(--hud-crimson)":"var(--hud-lime)",j=R.timestamp?new Date(R.timestamp).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014";return'<div class="admin-aud-detail-msg"><span class="ts">'+v(j)+'</span><span class="m">'+v(R.text||"")+'</span><span class="s" style="color:'+S+'">'+h+"</span></div>"}).join(""),e.innerHTML='<div class="admin-aud-detail-head"><span class="admin-ui-pill admin-aud-risk-pill '+T(f.level)+'">'+v(f.label)+'</span><button type="button" class="admin-ui-action admin-aud-detail-close" data-aud-action="close-detail" aria-label="'+ServerI18n.t("audienceCloseAria")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-aud-detail-id"><span class="avatar" style="background:'+I+'">'+v(U)+'</span><div><div class="nick">'+v(D)+'</div><div class="fp">'+v(V)+'</div></div></div><div class="admin-aud-detail-flag" data-risk="'+f.level+'"><div class="hd">'+ServerI18n.t("audienceFlagHeader",{n:f.rules.length})+"</div><ul>"+oe+'</ul></div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailMsgsLabel")+'</div><div class="admin-aud-detail-messages">'+W+'</div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailActionsLabel")+'</div><div class="admin-aud-detail-actions"><button type="button" class="admin-ui-action is-danger is-block admin-aud-detail-action" data-aud-action="detail-ban" data-aud-fp="'+v(n)+'">'+ServerI18n.t("audienceActionBanFp")+"</button>"+(a.is_kicked?'<button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="unkick" data-aud-fp="'+v(n)+'">'+ServerI18n.t("audienceActionUnkick")+"</button>":'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="kick" data-aud-fp="'+v(n)+'">'+ServerI18n.t("audienceActionKick")+"</button>")+'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="flag" data-aud-fp="'+v(n)+'" data-aud-flagged="'+(a.is_flagged?"true":"false")+'">'+(a.is_flagged?ServerI18n.t("audienceActionUnflag"):ServerI18n.t("audienceActionFlag"))+'</button><button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="detail-safe" data-aud-fp="'+v(n)+'">'+ServerI18n.t("audienceActionSafe")+"</button></div>"}function y(e){N.selectedFp=e,N.detailMessages=[],u(),g(e).then(u)}async function d(){try{let e=await fetch("/admin/audience/list?limit=500",{credentials:"same-origin"});if(!e.ok)return;let n=await e.json();N.records=Array.isArray(n.entries)?n.entries:[],N.serverStats=n&&n.stats||null,$(),w(),L(),N.selectedFp&&u()}catch{}}async function l(e,n,a){if(e)try{let f=await window.csrfFetch("/admin/audience/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e,flagged:!!n,note:a||""})});if(!f.ok)throw new Error("HTTP "+f.status);window.showToast&&window.showToast(n?ServerI18n.t("audienceToastFlagged",{fp:e.slice(0,8)}):ServerI18n.t("audienceToastUnflagged",{fp:e.slice(0,8)}),!0),d()}catch(f){window.showToast&&window.showToast(ServerI18n.t("audienceToastFlagFailed",{msg:f.message||""}),!1)}}async function t(e,n){if(!e||e==="\u2014")return;let a=n??(window.prompt(ServerI18n.t("audienceKickPrompt",{fp:e.slice(0,8)}),"")||"");if(a!==null)try{let f=await window.csrfFetch("/admin/audience/kick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e,reason:a})});if(!f.ok)throw new Error("HTTP "+f.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastKicked",{fp:e.slice(0,8)}),!0),d()}catch(f){window.showToast&&window.showToast(ServerI18n.t("audienceToastKickFailed",{msg:f.message||""}),!1)}}async function s(e){if(!(!e||!await window.HudConfirm?.open({icon:"\u21A9",title:ServerI18n.t("audienceUnkickTitle"),subtitle:ServerI18n.t("cfmSubUnkick"),severity:"warn",body:ServerI18n.t("audienceUnkickBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+v(e.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceUnkickTitle")})))try{let a=await window.csrfFetch("/admin/audience/unkick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e})});if(!a.ok)throw new Error("HTTP "+a.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkicked"),!0),d()}catch(a){window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkickFailed",{msg:a.message||""}),!1)}}async function i(e){if(!(!e||e==="\u2014"))try{let n=await fetch("/admin/filters/list",{credentials:"same-origin"});if(!n.ok)throw new Error("HTTP "+n.status);let a=await n.json(),I=(Array.isArray(a.rules)?a.rules:[]).filter(function(V){return V&&V.type==="fingerprint"&&V.pattern===e}),C=O(e),D=0;if(C&&C.is_kicked||((await fetch("/admin/mod/bans/list",{credentials:"same-origin"}).then(function(W){return W.ok?W.json():{bans:[]}}).catch(function(){return{bans:[]}})).bans||[]).some(function(W){return W.target_kind==="fingerprint"&&W.target===e&&W.status==="active"})&&(await window.csrfFetch("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:e,reason:"marked safe"})}).catch(function(){return{ok:!1}})).ok&&(D=1),I.length===0&&!D){window.showToast&&window.showToast(ServerI18n.t("audienceToastNoRules"),!0);return}let U=0;for(let V of I)(await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:V.rule_id||V.id})}).catch(function(){return{ok:!1}})).ok&&(U+=1);window.showToast&&window.showToast(ServerI18n.t("audienceToastRulesCleared",{n:U+D,fp:e.slice(0,8)}),!0),d()}catch(n){window.showToast&&window.showToast(ServerI18n.t("audienceToastClearFailed",{msg:n.message||""}),!1)}}async function r(e){if(!e||e==="\u2014")return;let n=O(e),a=await window.AdminModeration.chooseFingerprintBan({fp:e,nick:n&&n.nickname?n.nickname:ServerI18n.t("audienceAnonymous"),permanentOnly:!!(n&&n.is_kicked)});if(!a)return;let f=await window.AdminModeration.applyFingerprintBan(e,a);if(!f.ok){window.showToast&&window.showToast(ServerI18n.t("audienceToastBanFailed",{msg:f.error||""}),!1);return}window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:e.slice(0,8),label:a.label}),!0),d()}function m(){let e=document.getElementById(c);e&&(e.addEventListener("input",function(n){let a=n.target.closest("[data-aud-search]");a&&(N.search=a.value||"",N.shown=_,L())}),e.addEventListener("change",function(n){let a=n.target.closest("[data-aud-sort]");a&&(N.sort=a.value,L())}),e.addEventListener("click",function(n){let a=n.target.closest("[data-aud-filter]");if(a){N.filter=a.dataset.audFilter,N.shown=_,w(),L();return}let f=n.target.closest("[data-aud-action='ban']");if(f){n.stopPropagation(),r(f.dataset.audFp);return}if(n.target.closest("[data-aud-action='refresh']")){d();return}if(n.target.closest("[data-aud-action='more']")){N.shown+=_,L();return}if(n.target.closest("[data-aud-action='close-detail']")){N.selectedFp=null,u();return}let U=n.target.closest("[data-aud-action='detail-ban']");if(U){r(U.dataset.audFp);return}let V=n.target.closest("[data-aud-action='detail-safe']");if(V){i(V.dataset.audFp);return}let oe=n.target.closest("[data-aud-action='flag']");if(oe){n.stopPropagation(),l(oe.dataset.audFp,oe.dataset.audFlagged!=="true");return}let W=n.target.closest("[data-aud-action='kick']");if(W){n.stopPropagation(),t(W.dataset.audFp);return}let R=n.target.closest("[data-aud-action='unkick']");if(R){n.stopPropagation(),s(R.dataset.audFp);return}let h=n.target.closest("[data-aud-row]");if(!(h&&h.dataset.audFp===b)&&h&&!n.target.closest("button")){y(h.dataset.audFp);return}}))}function o(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",M()),m())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",o),o(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:15e3,tick:d}))})})()});var sn=we(()=>{(function(){"use strict";let c=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],v={ArrowUp:"\u25B2",ArrowDown:"\u25BC",ArrowLeft:"\u25C0",ArrowRight:"\u25B6",b:"B",a:"A"},p=2500,_=0,N=0,x=null;function F(){if(x)return x;let w=document.createElement("div");return w.className="admin-konami-hud",w.setAttribute("aria-hidden","true"),w.innerHTML=`
      <div class="admin-konami-hud-label">Konami</div>
      <div class="admin-konami-hud-keys"></div>
      <div class="admin-konami-hud-progress"></div>
    `,document.body.appendChild(w),x=w,w}function T(){if(_===0){x&&x.classList.remove("is-on");return}let w=F();w.classList.add("is-on");let b=w.querySelector(".admin-konami-hud-keys");b&&(b.innerHTML=c.map((E,A)=>`<span class="admin-konami-hud-key ${A<_?"is-filled":""}">${v[E]}</span>`).join(""));let P=w.querySelector(".admin-konami-hud-progress");if(P){let E=Math.round(_/c.length*100);P.style.width=E+"%"}}function M(w){_=0,N&&(clearTimeout(N),N=0),w||T()}function B(){N&&clearTimeout(N),N=setTimeout(()=>M(),p)}async function $(){try{let w=await window.csrfFetch("/admin/konami/trigger",{method:"POST"});if(!w.ok)throw new Error("HTTP "+w.status);window.showToast&&window.showToast(ServerI18n.t("konamiToastFired"),!0)}catch(w){console.warn("[konami] trigger failed:",w&&w.message),window.showToast&&window.showToast(ServerI18n.t("konamiToastFailed"),!1)}}document.addEventListener("keydown",w=>{let b=w.target;if(b&&(b.tagName==="INPUT"||b.tagName==="TEXTAREA"||b.isContentEditable))return;let P=c[_];if(!(w.key===P||P==="b"&&w.key.toLowerCase()==="b"||P==="a"&&w.key.toLowerCase()==="a")){_=w.key===c[0]?1:0,T(),_>0?B():N&&(clearTimeout(N),N=0);return}if(_++,T(),_>=c.length){M(!0),$();return}B()}),window.AdminKonami={trigger:$}})()});var on=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(i){return i==="default"?`<span class="hud-pill is-default">${ServerI18n.t("fontTypeDefault")}</span>`:i==="enabled"?`<span class="hud-pill is-lime">${ServerI18n.t("fontsPillOn")}</span>`:i==="system"?`<span class="hud-pill">${ServerI18n.t("fontsPillSystem")}</span>`:`<span class="hud-pill">${ServerI18n.t("fontsPillOff")}</span>`}function p(){let i=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,r=i?'<input type="file" id="adminFontFileInput" accept=".ttf,.otf,.woff2" class="hidden" />':"";return`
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
                ${i?`<label for="adminFontFileInput" class="admin-ui-action admin-font-upload-action" style="cursor:pointer" title="${c(ServerI18n.t("uploadFont"))}">${ServerI18n.t("uploadFont")}</label>${r}`:""}
                <span id="fontsTotalSize" style="margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted);letter-spacing:0.12em">${ServerI18n.t("fontsTotalPlaceholder")}</span>
              </div>
            </div>
            <div id="adminFontEmptyStateHost"></div>
            ${i?`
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
    `}var _=null,N=[];function x(i,r){var m=document.getElementById("adminFontEmptyStateHost");if(!m)return;if((i||[]).some(n=>n.type==="uploaded")){m.innerHTML="";return}m.innerHTML="";var e=window.AdminEmpty.renderCustom({icon:"\u2302",title:ServerI18n.t("fontsEmptyTitle"),desc:ServerI18n.t("fontsEmptyDesc"),actionLabel:r?"\u21EA "+ServerI18n.t("uploadFont"):void 0,action:function(){var n=document.getElementById("adminFontFileInput");n&&n.click()},extra:ServerI18n.t("fontsSupportedFormats")+" \xB7 WOFF2 \xB7 WOFF \xB7 TTF \xB7 OTF"});e.dataset.emptyKind="fonts",m.appendChild(e)}function F(i,r){let m=i.weight||"\u2014",o=i.sizeLabel||"\u2014",e=i.foundry||(i.type==="system"?"System":i.type==="default"?"Google / Noto":"Uploaded"),n=i.format||"\u2014",a=i.status||i.type,f=`font-family: "${c(i.name)}", sans-serif;`,I=v(a),C=[];if(r){if(a!=="default"&&C.push(`<button class="admin-font-default-btn admin-ui-action" data-name="${c(i.name)}">${ServerI18n.t("fontsSetDefaultBtn")}</button>`),a!=="default"){let D=a==="enabled"||a==="system",U=D?ServerI18n.t("fontsToggleOff"):ServerI18n.t("fontsToggleOn");C.push(`<button class="admin-font-toggle-btn admin-ui-action" data-name="${c(i.name)}" data-enabled="${D?"true":"false"}">${U}</button>`)}i.type==="uploaded"&&(C.push(`<button class="admin-font-subset-btn admin-ui-action" data-name="${c(i.name)}" title="${c(ServerI18n.t("fontsSubsetBtnTitle"))}">${ServerI18n.t("fontsSubsetBtn")}</button>`),C.push(`<button class="admin-font-delete-btn admin-ui-action is-danger" data-name="${c(i.name)}">${c(ServerI18n.t("deleteBtn"))}</button>`))}return`<div class="hud-table-row" data-font="${c(i.name)}"><div class="min-w-0"><div style="font-size:16px;color:var(--color-text-strong);${f}" class="truncate">${c(i.name)}</div><div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;font-family:var(--font-mono)">${ServerI18n.t("fontsRowSample")}</div>`+(C.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${C.join("")}</div>`:"")+`</div><span style="font-size:13px;color:var(--color-text-strong)">${c(e)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">${c(m)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong)">${c(o)}</span><span class="hud-pill" style="text-transform:uppercase;justify-self:start">${c(n)}</span><div style="text-align:right">${I}</div></div>`}let T=null,M={latin:{label:"Latin",glyphs:"224",estSize:"48 KB"},latin_ext:{label:"Latin Ext",glyphs:"608",estSize:"120 KB"},cjk_common:{labelKey:"fontsSubsetLabelCjkCommon",glyphs:"20,992",estSize:"1.8 MB"},cjk_full:{labelKey:"fontsSubsetLabelCjkFull",glyphs:"29,810",estSize:"2.6 MB"},kana:{labelKey:"fontsSubsetLabelKana",glyphs:"352",estSize:"84 KB"},hangul:{labelKey:"fontsSubsetLabelHangul",glyphs:"11,400",estSize:"1.4 MB"}};async function B(){if(T)return T;try{let i=await fetch("/admin/fonts/subset/presets",{credentials:"same-origin"});return i.ok?(T=(await i.json()).presets||{},T):{}}catch{return{}}}function $(i){return!i||!Number.isFinite(i)?"\u2014":i<1024?i+" B":i<1024*1024?(i/1024).toFixed(1)+" KB":(i/(1024*1024)).toFixed(2)+" MB"}async function w(i){if(!window.HudConfirm){window.showToast?.(ServerI18n.t("fontsToastNeedsModal"),!1);return}let r=await B();if(!Object.keys(r).length){window.showToast?.(ServerI18n.t("fontsToastNoPresets"),!1);return}let m=new Set(["cjk_common","latin"]),o="",e=document.createElement("div");e.className="admin-font-subset-modal-body";let n=()=>{let I=Object.keys(r).map(D=>{let U=M[D]||{label:D,glyphs:"\u2014",estSize:"\u2014"},V=U.labelKey?ServerI18n.t(U.labelKey):U.label,oe=m.has(D);return`
          <label class="admin-font-subset-chip${oe?" is-active":""}" data-subset-preset="${D}">
            <span class="admin-font-subset-chip-check">${oe?"\u2713":""}</span>
            <span class="admin-font-subset-chip-label">${c(V)}</span>
            <span class="admin-font-subset-chip-range">${c(r[D])}</span>
            <span class="admin-font-subset-chip-meta">${U.glyphs} glyphs \xB7 ${U.estSize}</span>
          </label>`}).join("");e.innerHTML=`
        <div class="admin-font-subset-target">
          <span class="admin-font-subset-target-glyph">${ServerI18n.t("fontsSubsetTargetGlyph")}</span>
          <div>
            <div class="admin-ui-monolabel">${ServerI18n.t("mlFont")}</div>
            <div class="admin-font-subset-target-name">${c(i)}</div>
          </div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsSubsetPresetsLabel")} \xB7 ${ServerI18n.t("fontsSecPresets")}</div>
          <div class="admin-font-subset-chips">${I}</div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsCustomRangeLabel")}${ServerI18n.t("fontsSecUnicodeRange")}</div>
          <textarea class="admin-font-subset-custom" data-subset-custom
            placeholder="U+4E00-9FFF, U+FF00-FFEF">${c(o)}</textarea>
          <div class="admin-font-subset-hint">${ServerI18n.t("fontsSubsetCustomHint")}</div>
        </div>
        <div class="admin-font-subset-warn">${ServerI18n.t("fontsSubsetWarn")}</div>`,e.querySelectorAll("[data-subset-preset]").forEach(D=>{D.addEventListener("click",U=>{U.preventDefault();let V=D.dataset.subsetPreset;m.has(V)?m.delete(V):m.add(V),n()})});let C=e.querySelector("[data-subset-custom]");C&&C.addEventListener("input",()=>{o=C.value})};if(n(),!await window.HudConfirm.open({icon:"\u2297",title:ServerI18n.t("fontsSubsetModalTitle"),subtitle:ServerI18n.t("cfmSubFontSubset"),severity:"warn",defaultFocus:"cancel",confirmLabel:ServerI18n.t("fontsSubsetGenerateBtn"),cancelLabel:ServerI18n.t("cancel"),body:e,width:540}))return;let f=[];if(m.forEach(I=>{r[I]&&f.push(r[I])}),o.trim()&&f.push(o.trim()),!f.length){window.showToast?.(ServerI18n.t("fontsToastNeedPresetOrRange"),!1);return}await b(i,f.join(","))}async function b(i,r){try{window.showToast?.(ServerI18n.t("fontsToastSubsetting",{name:i}),!0);let m=await window.csrfFetch(`/admin/fonts/${encodeURIComponent(i)}/subset`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({unicode_range:r})}),o=await m.json().catch(()=>({}));if(m.status===503){window.showToast?.(ServerI18n.t("fontsToastMissingFontTools"),!1);return}if(!m.ok){window.showToast?.(o.error||ServerI18n.t("fontsToastSubsetFailedHttp",{status:m.status}),!1);return}let e=o.saved_bytes||0,n=Math.round((o.saved_ratio||0)*100);window.showToast?.(ServerI18n.t("fontsToastSubsetDone",{name:i,before:$(o.original_size),after:$(o.new_size),pct:n}),!0),A()}catch(m){window.showToast?.(ServerI18n.t("fontsToastSubsetFailed",{msg:m.message||ServerI18n.t("fontsUnknownError")}),!1)}}async function P(i){try{let r=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"FontFamily",index:3,value:i})});if(!r.ok)throw new Error("HTTP "+r.status);_=i,window.showToast(ServerI18n.t("fontsSetDefaultToast",{name:i}),!0),A()}catch(r){console.error("[admin-fonts] set default failed:",r),window.showToast(ServerI18n.t("fontsSetDefaultFailed"),!1)}}async function E(i,r){try{let m=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(i)+"/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!r})});if(!m.ok)throw new Error("HTTP "+m.status);window.showToast(ServerI18n.t(r?"fontsToggleOffToast":"fontsToggleOnToast",{name:i}),!0),A()}catch(m){console.error("[admin-fonts] toggle failed:",m),window.showToast(ServerI18n.t("fontsToggleFailed"),!1)}}async function A(){var i=document.getElementById("adminFontList");if(!i)return;let r=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in;try{var m=await window.csrfFetch("/admin/fonts",{method:"GET"});if(!m.ok)throw new Error("HTTP "+m.status);var o=await m.json(),e=o.fonts||[];if(N=e,window.AdminTabs?.setTabCount?.("assets","fonts",e.length||""),x(e,r),e.length===0){i.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("noFontsUploaded")}</span></div>`,u(e);return}i.innerHTML=e.map(n=>F(n,r)).join(""),u(e),y()}catch(n){console.error("[admin-fonts] fetch failed:",n),i.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color: var(--color-ink-error)">${ServerI18n.t("loadFontsFailed")}</span></div>`,x([],r)}}async function L(i){try{let r=await i.slice(0,4).arrayBuffer(),m=new Uint8Array(r);return m[0]===0&&m[1]===1&&m[2]===0&&m[3]===0?"TTF":m[0]===79&&m[1]===84&&m[2]===84&&m[3]===79?"OTF":m[0]===119&&m[1]===79&&m[2]===70&&m[3]===50?"WOFF2":m[0]===116&&m[1]===114&&m[2]===117&&m[3]===101?"TTF":m[0]===116&&m[1]===116&&m[2]===99&&m[3]===102?"TTC":null}catch{return null}}function O(i,r){let m=document.getElementById("adminFontDropStatus");if(m){if(!i){m.textContent="",m.hidden=!0,m.classList.remove("is-good","is-bad");return}m.hidden=!1,m.textContent=i,m.classList.toggle("is-good",r==="good"),m.classList.toggle("is-bad",r==="bad")}}function k(i){let r=document.getElementById("adminFontUploadError");if(!r)return;if(!i){r.hidden=!0,r.innerHTML="";return}r.hidden=!1,r.innerHTML=`
      <div class="admin-error-panel" data-error-kind="font-upload">
        <div class="admin-error-panel-title">${ServerI18n.t("fontsUploadErrorTitle")}</div>
        <div class="admin-error-panel-desc">${c(i)}</div>
        <button type="button" class="admin-error-panel-cta" data-font-error-retry>${ServerI18n.t("fontsRetrySelectFile")}</button>
      </div>
    `;let m=r.querySelector("[data-font-error-retry]");m&&m.addEventListener("click",function(){let o=document.getElementById("adminFontFileInput");o&&o.click()})}async function g(i){if(!i)return;k("");let r=i.name.toLowerCase();if(!/\.(ttf|otf|woff2)$/.test(r)){window.showToast(ServerI18n.t("invalidFileType"),!1),O(ServerI18n.t("fontsExtNotSupportedShort"),"bad"),k(ServerI18n.t("fontsExtNotSupportedFull"));return}if(i.size>5*1024*1024){window.showToast(ServerI18n.t("fontsFileTooLarge"),!1),O(ServerI18n.t("fontsFileTooLarge"),"bad"),k(ServerI18n.t("fontsFileTooLargeFull"));return}let m=await L(i);if(!m){window.showToast(ServerI18n.t("fontsInvalidFontToast"),!1),O(ServerI18n.t("fontsMagicInvalid"),"bad"),k(ServerI18n.t("fontsMagicValidationFailed"));return}O(ServerI18n.t("fontsUploadValidated",{magic:m,size:(i.size/1024).toFixed(1)}),"good");try{var o=new FormData;o.append("fontfile",i);var e=await window.csrfFetch("/admin/upload_font",{method:"POST",body:o}),n=await e.json();e.ok?(window.showToast(n.message||ServerI18n.t("fontUploadFallback")),O(ServerI18n.t("fontsUploadedStatus",{filename:i.name}),"good"),k(""),await A()):(window.showToast(n.error||ServerI18n.t("uploadFailed"),!1),O(n.error||ServerI18n.t("uploadFailed"),"bad"),k(n.error||ServerI18n.t("fontsUploadFailedRetry")))}catch(a){console.error("[admin-fonts] upload error:",a),window.showToast(ServerI18n.t("uploadNetworkError"),!1),O(ServerI18n.t("fontsNetworkErrorShort"),"bad"),k(ServerI18n.t("fontsNetworkDisconnected"))}}function u(i){let r=document.getElementById("fontsTotalSize");r&&(r.textContent=ServerI18n.t("fontsTotalCount",{n:i.length}))}function y(){document.querySelectorAll("#adminFontList .hud-table-row[data-font]").forEach(i=>{i.addEventListener("click",r=>{if(r.target.closest(".admin-font-delete-btn"))return;let m=i.dataset.font,o=document.getElementById("fontsPreviewFamily"),e=document.getElementById("fontsPreviewHeadline"),n=document.getElementById("fontsPreviewLatin"),a=document.getElementById("fontsPreviewCJK");o&&(o.textContent=m);let f=`"${m}", sans-serif`;e&&(e.style.fontFamily=f),n&&(n.style.fontFamily=f),a&&(a.style.fontFamily=f)})})}async function d(){var i=document.getElementById("adminFontFileInput");if(i){var r=i.files&&i.files[0];if(!r){window.showToast(ServerI18n.t("selectTTFFile"),!1);return}await g(r),i.value=""}}function l(){let i=document.getElementById("adminFontDrop"),r=document.getElementById("adminFontFileInput");!i||!r||(i.addEventListener("click",m=>{m.target!==r&&r.click()}),i.addEventListener("keydown",m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),r.click())}),["dragenter","dragover"].forEach(m=>{i.addEventListener(m,o=>{o.preventDefault(),o.stopPropagation(),i.classList.add("is-drag")})}),["dragleave","drop"].forEach(m=>{i.addEventListener(m,o=>{o.preventDefault(),o.stopPropagation(),i.classList.remove("is-drag")})}),i.addEventListener("drop",async m=>{let o=m.dataTransfer&&m.dataTransfer.files;o&&o[0]&&await g(o[0])}))}async function t(i){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("fontsDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteFont"),severity:"danger",bodyText:ServerI18n.t("deleteFontConfirm").replace("{name}",i),confirmLabel:ServerI18n.t("deleteBtn")}))try{var m=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(i),{method:"DELETE"}),o=await m.json();m.ok?(window.showToast(o.message||ServerI18n.t("fontDeleteFallback")),await A()):window.showToast(o.error||ServerI18n.t("deleteFailed"),!1)}catch(e){console.error("[admin-fonts] delete error:",e),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function s(){var i=document.getElementById("assets-grid");if(!(!i||document.getElementById("sec-fonts"))){i.insertAdjacentHTML("beforeend",p());var r=document.getElementById("adminFontFileInput");r&&r.addEventListener("change",d),l();var m=document.getElementById("adminFontList");m&&m.addEventListener("click",function(o){var e=o.target.closest(".admin-font-delete-btn");if(e){o.stopPropagation(),t(e.dataset.name);return}var n=o.target.closest(".admin-font-default-btn");if(n){o.stopPropagation(),P(n.dataset.name);return}var a=o.target.closest(".admin-font-toggle-btn");if(a){o.stopPropagation();let I=a.dataset.enabled==="true";E(a.dataset.name,I);return}var f=o.target.closest(".admin-font-subset-btn");f&&(o.stopPropagation(),w(f.dataset.name))}),fetch("/get_settings",{credentials:"same-origin"}).then(o=>o.ok?o.json():null).then(o=>{o&&Array.isArray(o.FontFamily)&&(_=o.FontFamily[3]||null)}).catch(()=>{}).finally(A)}}document.addEventListener("admin-route-mount",({detail:i})=>{i.route==="assets"&&s()})})()});var rn=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v="sec-scheduler",p=5e3,_=null;function N(d,l,t,s){return`
      <div class="admin-scheduler-msg-row" data-msg-index="${d}">
        <input type="text" placeholder="${T(ServerI18n.t("messageTextPlaceholder"))}"
          class="scheduler-msg-text admin-ui-input"
          value="${T(l)}" />
        <input type="color"
          class="scheduler-msg-color admin-ui-input"
          style="padding:2px;height:36px;cursor:pointer"
          value="${T(t||"#ffffff")}" title="Color" />
        <input type="number" min="12" max="200" placeholder="Size"
          class="scheduler-msg-size admin-ui-input"
          value="${s||48}" />
        <button type="button" class="admin-ui-action is-danger scheduler-remove-msg" title="${T(ServerI18n.t("remove"))}" aria-label="${T(ServerI18n.t("remove"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function x(d){var l=d==="active"?"is-success":d==="paused"?"is-warn":"is-muted";return'<span class="admin-ui-dot '+l+'" title="'+T(d)+'"></span>'}function F(d){let l=d.state==="paused",t=d.repeat_count===void 0?"\u2014":d.repeat_count===-1?"\u221E":String(d.repeat_count),s=d.repeat_count>0&&typeof d.remaining=="number"?String(d.repeat_count-d.remaining):"\u2014";return`
      <div class="admin-scheduler-job" data-job-id="${T(d.id)}">
        ${x(d.state)}
        <div>
          <div class="admin-scheduler-job-title">#${c(d.id)}</div>
          <div class="admin-scheduler-job-meta">${c(ServerI18n.t("schedulerMessages"))} ${d.messages?d.messages.length:"?"}</div>
        </div>
        <span class="admin-scheduler-job-val">${d.interval_sec??"?"}s</span>
        <span class="admin-scheduler-job-val">${c(s)}</span>
        <span class="admin-scheduler-job-val">${c(t)}</span>
        <div class="admin-scheduler-job-actions">
          <button type="button" class="admin-ui-action scheduler-job-toggle ${l?"is-primary":"is-warn"}"
            data-job-id="${T(d.id)}" data-action="${l?"resume":"pause"}">
            ${c(ServerI18n.t(l?"resumeJobBtn":"pauseJobBtn"))}
          </button>
          <button type="button" class="admin-ui-action is-danger scheduler-job-cancel"
            data-job-id="${T(d.id)}"
            title="${T(ServerI18n.t("cancelJobBtn"))}" aria-label="${T(ServerI18n.t("cancelJobBtn"))}">${window.AdminUtils.closeIcon}</button>
        </div>
      </div>`}function T(d){return c(d)}function M(){let d=document.querySelectorAll("#schedulerMessages [data-msg-index]"),l=[];return d.forEach(function(t){let s=t.querySelector(".scheduler-msg-text").value.trim(),i=t.querySelector(".scheduler-msg-color").value,r=parseInt(t.querySelector(".scheduler-msg-size").value,10)||48;s&&l.push({text:s,color:i,size:r})}),l}function B(d,l,t){let s=document.getElementById("schedulerMessages");if(!s)return;let i=s.children.length;s.insertAdjacentHTML("beforeend",N(i,d||"",l||"#ffffff",t||48))}function $(d){let l=d.closest("[data-msg-index]");l&&l.remove();let t=document.getElementById("schedulerMessages");t&&t.querySelectorAll("[data-msg-index]").forEach(function(s,i){s.dataset.msgIndex=i})}async function w(){let d=M();if(d.length===0){showToast(ServerI18n.t("schedulerNoMessages")||"Add at least one message",!1);return}let l=parseInt(document.getElementById("schedulerInterval").value,10);if(!l||l<1||l>3600){showToast(ServerI18n.t("schedulerBadInterval")||"Interval must be 1-3600 seconds",!1);return}let t=parseInt(document.getElementById("schedulerRepeat").value,10);if(isNaN(t)||t<-1||t>1e4){showToast(ServerI18n.t("schedulerBadRepeat")||"Repeat must be -1 to 10000",!1);return}let s=document.getElementById("schedulerCreateBtn");s&&(s.disabled=!0);try{let i=await csrfFetch("/admin/scheduler/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:d,interval_sec:l,repeat_count:t})}),r=await i.json();i.ok?(showToast(ServerI18n.t("schedulerCreated")||"Job created"),await k()):showToast(r.error||ServerI18n.t("schedulerCreateFailed"),!1)}catch(i){console.error("Scheduler create error:",i),showToast(ServerI18n.t("schedulerCreateFailed")||"Failed to create job",!1)}finally{s&&(s.disabled=!1)}}function b(d){return"msg"}function P(d){return{poll:"\u22B7",msg:"\u25C8",theme:"\u2756",mute:"\u2225",webhook:"\u21CC"}[d]||"\u25C8"}function E(d){return d.next_run_at?new Date(d.next_run_at*1e3).getHours():new Date().getHours()}function A(d){if(d.next_run_at){let l=new Date(d.next_run_at*1e3);return String(l.getHours()).padStart(2,"0")+":"+String(l.getMinutes()).padStart(2,"0")}return"--:--"}function L(d){let l=d.id||"job",t=Array.isArray(d.messages)?d.messages.length:null;return t!=null?ServerI18n.t("schJobDesc",{id:l,n:t}):"#"+l}function O(d){let l=document.querySelector("[data-sch-timeline]");if(!l)return;let t=[],s=new Date().getHours();for(let r=0;r<24;r++){let m=r>=Math.max(0,s-1)&&r<=Math.min(23,s+2);t.push('<div class="admin-sch-timeline-hour'+(m?" is-peak":"")+'">'+String(r).padStart(2,"0")+"</div>")}let i=(d||[]).map(function(r){let m=b(r),o=P(m),e=r.state!=="paused";return'<div class="admin-sch-timeline-row'+(e?"":" is-off")+'"><div class="admin-sch-timeline-row-time">'+c(A(r))+'</div><div class="admin-sch-timeline-row-body"><span class="admin-sch-evt-icon is-'+m+'">'+o+'</span><span class="admin-sch-evt-desc">'+c(L(r))+"</span>"+(!1?'<span class="admin-sch-evt-conflict">\u26A0 '+ServerI18n.t("schConflict")+"</span>":"")+'<span class="admin-sch-evt-state'+(e?" is-on":"")+'">'+ServerI18n.t(e?"uiOn":"uiOff")+"</span></div></div>"}).join("");l.innerHTML='<div class="admin-sch-timeline-head"><div class="admin-sch-timeline-head-label">'+ServerI18n.t("schHour")+'</div><div class="admin-sch-timeline-hours">'+t.join("")+"</div></div>"+i}async function k(){let d=document.getElementById("schedulerJobsList"),l=document.getElementById("schedulerJobsCount");if(d)try{let t=await csrfFetch("/admin/scheduler/list",{method:"GET"});if(!t.ok){d.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",l&&(l.textContent="\u2014");return}let s=await t.json();if(!Array.isArray(s.jobs)){d.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",l&&(l.textContent="\u2014");return}l&&(l.textContent=ServerI18n.t("schItemCount",{n:s.jobs.length})),O(s.jobs);let i=document.querySelector("[data-sch-meta]");if(i){let r=new Date().toISOString().slice(0,10);i.textContent=ServerI18n.t("schTodayMeta",{date:r,n:s.jobs.length})}if(s.jobs.length===0){d.innerHTML="";let r=window.AdminEmpty.render("scheduler");r.dataset.emptyKind="scheduler",d.appendChild(r);return}d.innerHTML='<div class="admin-scheduler-jobs-head"><span></span><span>'+c(ServerI18n.t("schJobsHeadMsg"))+"</span><span>"+c(ServerI18n.t("schColInterval"))+"</span><span>"+c(ServerI18n.t("schColSent"))+"</span><span>"+c(ServerI18n.t("schColRepeat"))+"</span><span></span></div>"+s.jobs.map(F).join("")}catch(t){console.error("Scheduler fetch error:",t),d.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadJobsError"))+"</div>"}}async function g(d,l){try{let t=await csrfFetch("/admin/scheduler/"+encodeURIComponent(l),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:d})}),s=await t.json();t.ok?(showToast(l==="pause"?ServerI18n.t("jobPaused"):ServerI18n.t("jobResumed")),await k()):showToast(s.error||ServerI18n.t("actionFailed"),!1)}catch(t){console.error("Scheduler toggle error:",t),showToast(ServerI18n.t("actionFailed"),!1)}}async function u(d){try{let l=await csrfFetch("/admin/scheduler/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:d})}),t=await l.json();l.ok?(showToast(ServerI18n.t("schedulerCancelled")||"Job cancelled"),await k()):showToast(t.error||ServerI18n.t("cancelFailed"),!1)}catch(l){console.error("Scheduler cancel error:",l),showToast(ServerI18n.t("cancelFailed"),!1)}}function y(){let d=document.getElementById("settings-grid");if(!d||document.getElementById(v))return;d.insertAdjacentHTML("beforeend",`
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
    `),B("","#ffffff",48);let l=document.getElementById("schedulerMessages");l&&l.addEventListener("click",function(r){let m=r.target.closest(".scheduler-remove-msg");m&&$(m)});let t=document.getElementById("schedulerAddMsg");t&&t.addEventListener("click",function(){B("","#ffffff",48)});let s=document.getElementById("schedulerCreateBtn");s&&s.addEventListener("click",w);let i=document.getElementById("schedulerJobsList");i&&i.addEventListener("click",function(r){let m=r.target.closest(".scheduler-job-toggle");if(m){g(m.dataset.jobId,m.dataset.action);return}let o=r.target.closest(".scheduler-job-cancel");o&&u(o.dataset.jobId)}),_||(_=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(v)},intervalMs:p,tick:k}),window.addEventListener("beforeunload",function(){_&&(_(),_=null)}))}document.addEventListener("admin-route-mount",({detail:d})=>{d.route==="system"&&d.leaf==="integrations"&&y()})})()});var ln=we(()=>{(function(){"use strict";let c="admin-security-v2-page";var v=window.AdminUtils.escapeHtml;let p=null,_=!1,N=!1,x=0;function F(){let e=n=>ServerI18n.t(n);return`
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
      </div>`}function T(e){if(!e)return 0;let n=0;e.length>=8&&n++,e.length>=12&&n++;let a=(/[a-z]/.test(e)?1:0)+(/[A-Z]/.test(e)?1:0)+(/\d/.test(e)?1:0)+(/[^\w]/.test(e)?1:0);return a>=2&&n++,a>=3&&n++,Math.min(4,n)}function M(e){let n=document.getElementById("sec2-pw-meter"),a=document.getElementById("sec2-pw-label");if(!n||!a)return;let f=T(e),I=[0,25,50,75,100],C=["","is-bad","is-warn","is-warn","is-good"],D=["\u2014",ServerI18n.t("security2PwWeak"),ServerI18n.t("security2PwFair"),ServerI18n.t("security2PwGood"),ServerI18n.t("security2PwStrong")];n.style.width=I[f]+"%",n.className=C[f],a.textContent=D[f]}async function B(e){e.preventDefault();let n=document.getElementById("sec2-pw-current").value,a=document.getElementById("sec2-pw-new").value,f=document.getElementById("sec2-pw-confirm").value;if(!n||!a||!f){window.showToast&&showToast(ServerI18n.t("security2ToastFillAllFields"),!1);return}if(a.length<8){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMinLength"),!1);return}if(a!==f){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMismatch"),!1);return}try{let I=await window.csrfFetch("/admin/change_password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:n,new_password:a,confirm_password:f})}),C=await I.json().catch(()=>({}));I.ok?(window.showToast&&showToast(ServerI18n.t("security2ToastPasswordChanged"),!0),document.getElementById("sec2-pw-form").reset(),M(""),C.reauthenticate&&window.AdminSessionExpired?.open()):window.showToast&&showToast(C.error||ServerI18n.t("security2ToastChangeFailed"),!1)}catch(I){console.error("Password change error:",I),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function $(){let e=++x,n=document.getElementById("sec2-wsa-status");N=!0,w(!0),n.textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0;try{let a=await fetch("/admin/ws-auth",{credentials:"same-origin"});if(!a.ok)throw new Error(a.status);let f=await a.json();if(e!==x)return!1;p={require_token:!!f.require_token,token:f.token||""},document.getElementById("sec2-wsa-toggle").checked=!!f.require_token,document.getElementById("sec2-wsa-token").value=f.token||"",n.textContent=f.require_token?ServerI18n.t("security2StatusEnabled"):ServerI18n.t("security2StatusDisabled"),n.className="admin-ui-chip admin-sec-status-chip "+(f.require_token?"is-active":""),document.getElementById("sec2-wsa-load-error").hidden=!0,E();let I=localStorage.getItem("ws-auth-last-rotation");return document.getElementById("sec2-wsa-lastrot").textContent=I?new Date(parseInt(I,10)).toLocaleString():"\u2014",!0}catch{return e!==x||(p=null,w(!0),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-load-error").hidden=!1,n.textContent=ServerI18n.t("security2LoadFailed"),n.className="admin-ui-chip is-danger admin-sec-status-chip"),!1}finally{e===x&&(N=!1,w(_||!p),_||E())}}function w(e){["toggle","token","save","rotate","copy","reveal"].forEach(n=>{document.getElementById("sec2-wsa-"+n).disabled=e}),document.querySelector('[data-sec-danger="reset-ws"]')?.toggleAttribute("disabled",e)}function b(){return _||N||!p?!1:(_=!0,++x,w(!0),document.getElementById("sec2-wsa-status").textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-saving-hint").hidden=!1,!0)}function P(){if(_=!1,document.getElementById("sec2-wsa-saving-hint").hidden=!0,w(N||!p),p&&!N){let e=document.getElementById("sec2-wsa-status");e.textContent=ServerI18n.t(p.require_token?"security2StatusEnabled":"security2StatusDisabled"),e.className="admin-ui-chip admin-sec-status-chip "+(p.require_token?"is-active":""),E()}}function E(){if(_||N||!p)return;document.getElementById("sec2-wsa-disabled-warning").hidden=p.require_token;let e=document.getElementById("sec2-wsa-toggle").checked!==p.require_token||document.getElementById("sec2-wsa-token").value.trim()!==p.token;document.getElementById("sec2-wsa-draft-hint").hidden=!e}function A(e){return String(e||"").split(/\n+/).map(n=>n.trim()).filter(Boolean)}function L(e){return String(e||"").split(",").map(n=>n.trim().toUpperCase()).filter(Boolean)}function O(e,n){let a=document.getElementById(e);a&&(a.textContent=n==null||n===""?"\u2014":String(n))}async function k(){try{let e=await fetch("/admin/security/settings",{credentials:"same-origin"}),n=await e.json().catch(()=>({}));if(!e.ok)throw new Error(n.error||e.status);let a=n.ip_allowlist||{},f=n.cors||{},I=n.tls||{},C=!!a.enabled,D=Array.isArray(a.entries)?a.entries:[],U=document.getElementById("sec2-ip-dot"),V=document.getElementById("sec2-ip-status-chip"),oe=document.getElementById("sec2-ip-toggle"),W=document.getElementById("sec2-ip-entries");U&&(U.classList.toggle("is-lime",C),U.classList.toggle("is-amber",!C)),V&&(V.textContent=C?ServerI18n.t("security2IpRestricted"):ServerI18n.t("security2StatusDisabled"),V.className="admin-ui-chip admin-sec-status-chip "+(C?"is-active":"is-warn")),oe&&(oe.checked=C),W&&(W.value=D.join(`
`)),O("sec2-ip-current",a.current_ip||"\u2014"),O("sec2-ip-status-line",C?ServerI18n.t("security2IpStatusEnabled",{n:D.length}):ServerI18n.t("security2IpStatusDisabled"));let R=Array.isArray(f.origins)?f.origins:["*"],h=Array.isArray(f.methods)?f.methods:[],S=document.getElementById("sec2-cors-origins"),j=document.getElementById("sec2-cors-credentials"),q=document.getElementById("sec2-cors-methods"),K=document.getElementById("sec2-cors-cred-dot");S&&(S.value=R.join(`
`)),j&&(j.checked=!!f.supports_credentials),q&&(q.value=h.join(", ")),K&&(K.classList.toggle("is-lime",!f.supports_credentials),K.classList.toggle("is-amber",!!f.supports_credentials)),O("sec2-cors-origins-line",R.join(", ")),O("sec2-cors-credentials-line",f.supports_credentials?"true":"false"),O("sec2-cors-methods-line",h.join(", "));let X=I.hsts_enabled?ServerI18n.t("security2HstsConfigured",{header:I.hsts_header||"Strict-Transport-Security"}):ServerI18n.t("security2NotConfigured");O("sec2-hsts-status",X)}catch(e){console.error("Security settings load error:",e);let n=document.getElementById("sec2-ip-status-chip");n&&(n.textContent=ServerI18n.t("security2LoadFailed"),n.className="admin-ui-chip is-danger admin-sec-status-chip")}}async function g(e){let n={};if(e==="ip")n.ip_allowlist={enabled:!!document.getElementById("sec2-ip-toggle")?.checked,entries:A(document.getElementById("sec2-ip-entries")?.value||"")};else if(e==="cors"){let a=A(document.getElementById("sec2-cors-origins")?.value||"");n.cors={origins:a.length?a:["*"],supports_credentials:!!document.getElementById("sec2-cors-credentials")?.checked,methods:L(document.getElementById("sec2-cors-methods")?.value||"")}}try{let a=await window.csrfFetch("/admin/security/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),f=await a.json().catch(()=>({}));if(!a.ok){window.showToast&&showToast(f.error||ServerI18n.t("security2ToastSaveFailed"),!1);return}window.showToast&&showToast(ServerI18n.t("security2ToastSecuritySettingsSaved"),!0),await k()}catch(a){console.error("Security settings save error:",a),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function u(){if(_||N||!p)return;let e=document.getElementById("sec2-wsa-toggle").checked,n=document.getElementById("sec2-wsa-token").value.trim();if(e&&!n){window.showToast&&showToast(ServerI18n.t("security2ToastTokenRequiredWhenEnabled"),!1);return}if(b())try{let a=await window.csrfFetch("/admin/ws-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({require_token:e,token:n})}),f=await a.json().catch(()=>({}));a.ok?await $()&&window.showToast&&showToast(ServerI18n.t("security2ToastWsAuthSaved"),!0):window.showToast&&showToast(f.error||ServerI18n.t("security2ToastSaveFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{P()}}async function y(){if(!(_||N||!p||!await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("security2ResetWsTokenTitle"),subtitle:ServerI18n.t("cfmSubRotateWsToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("security2RotateConfirmBody"),confirmLabel:ServerI18n.t("security2GenerateNewTokenLabel")}))&&b())try{let n=await window.csrfFetch("/admin/ws-auth/rotate",{method:"POST"}),a=await n.json().catch(()=>({}));if(n.ok){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}await $()&&window.showToast&&showToast(ServerI18n.t("security2ToastNewTokenGenerated"),!0)}else window.showToast&&showToast(a.error||ServerI18n.t("security2ToastRegenerateFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{P()}}function d(){let e=document.getElementById("sec2-wsa-token").value;if(!e){window.showToast&&showToast(ServerI18n.t("security2ToastTokenEmpty"),!1);return}window.AdminUtils.copyText(e,ServerI18n.t("security2ToastCopied"))}function l(){let e=document.getElementById("sec2-wsa-token");e.type=e.type==="password"?"text":"password";let n=e.type==="text",a=document.getElementById("sec2-wsa-reveal");a.setAttribute("aria-pressed",String(n)),a.textContent=ServerI18n.t(n?"security2WsAuthHideLabel":"security2WsAuthRevealLabel"),a.setAttribute("aria-label",a.textContent)}async function t(e){if(e==="reset-ws"&&(_||N||!p))return;let n={"revoke-tokens":{confirm:ServerI18n.t("security2ConfirmRevokeApiTokens"),url:"/admin/security/revoke-api-tokens",ok:f=>ServerI18n.t("security2ToastApiTokensRevoked",{n:f.revoked||0})},"revoke-firetoken":{confirm:ServerI18n.t("security2ConfirmRevokeFireToken"),url:"/admin/integrations/fire-token/revoke",ok:()=>ServerI18n.t("security2ToastFireTokenRevoked")},"reset-ws":{confirm:ServerI18n.t("security2ConfirmResetWsToken"),url:"/admin/ws-auth/rotate",ok:()=>ServerI18n.t("security2ToastWsTokenReset")}}[e];if(!(!n||!await window.HudConfirm?.open({icon:"\u26A0",title:n.title||ServerI18n.t("security2ConfirmDefaultTitle"),subtitle:n.subtitle||ServerI18n.t("cfmSubSecurityAction"),severity:n.severity||"warn",defaultFocus:"cancel",body:n.confirm,confirmLabel:n.confirmLabel||ServerI18n.t("security2ConfirmDefaultLabel")}))&&!(e==="reset-ws"&&!b()))try{let f=await window.csrfFetch(n.url,{method:"POST"}),I=await f.json().catch(()=>({}));if(!f.ok){window.showToast&&showToast(I.error||ServerI18n.t("security2ToastActionFailed"),!1);return}if(e==="reset-ws"){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}if(!await $())return}window.showToast&&showToast(n.ok(I),!0)}catch(f){console.error("Security danger action error:",f),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{e==="reset-ws"&&P()}}function s(){let e=document.getElementById("sec2-session-self-line");if(e){let f=(navigator.userAgent||"").match(/(Chrome|Firefox|Safari|Edg|Opera)\/[\d.]+/),I=navigator.platform||navigator.userAgentData?.platform||"",C=f?f[0].split("/")[0]:"Browser";e.textContent=ServerI18n.t("security2SessionSelfLine",{browser:C,platform:I})}let n=document.getElementById("sec2-tls-dot"),a=document.getElementById("sec2-tls-status");if(n&&a){let f=location.protocol==="https:";n.classList.add(f?"is-lime":"is-crimson"),a.textContent=f?ServerI18n.t("security2TlsEnabledHttps"):ServerI18n.t("security2TlsDisabledHttp")}}function i(){let e=document.getElementById("sec2-pw-form");e&&e.addEventListener("submit",B);let n=document.getElementById("sec2-pw-new");n&&n.addEventListener("input",a=>M(a.target.value)),document.getElementById("sec2-wsa-save")?.addEventListener("click",u),document.getElementById("sec2-wsa-rotate")?.addEventListener("click",y),document.getElementById("sec2-wsa-copy")?.addEventListener("click",d),document.getElementById("sec2-wsa-reveal")?.addEventListener("click",l),document.getElementById("sec2-wsa-toggle")?.addEventListener("change",E),document.getElementById("sec2-wsa-token")?.addEventListener("input",E),document.getElementById("sec2-ip-save")?.addEventListener("click",()=>g("ip")),document.getElementById("sec2-cors-save")?.addEventListener("click",()=>g("cors")),document.querySelectorAll("[data-sec-disclose]").forEach(a=>{a.addEventListener("click",()=>{let f=document.querySelector(`[data-sec-disclosure="${a.dataset.secDisclose}"]`);f&&(f.hidden=!f.hidden,a.setAttribute("aria-expanded",f.hidden?"false":"true"),f.hidden||document.getElementById("sec2-pw-current")?.focus())})}),document.querySelectorAll("[data-sec-danger]").forEach(a=>{a.dataset.secBound!=="1"&&(a.dataset.secBound="1",a.addEventListener("click",()=>t(a.dataset.secDanger)))}),s(),$(),k()}function r(){let e=document.querySelector(".admin-dash-grid"),n=document.getElementById(c);if(!e||!n)return;let a=(e.dataset.activeLeaf||e.dataset.activeRoute)==="security";n.style.display=a?"":"none",!(!a||n.dataset.bound)&&(n.dataset.bound="1",i())}function m(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",F()),r())}function o(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",m),document.addEventListener("admin-route-applied",r),m())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",o):o()})()});var dn=we(()=>{(function(){"use strict";let c="admin-backup-v2-page";var v=window.AdminUtils.escapeHtml;function p(){let o=e=>ServerI18n.t(e);return`
      <div id="${c}" class="admin-backup-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${o("backupPageTitle")}</h2>
          <p class="admin-ui-page-note">${o("backupPageNote")}</p>
          <!-- 2026-09-07\uFF1A\u642C\u56DE\u9801\u9996\u88E1\u3002\u9801\u9996\u88AB\u4F75\u9032 topbar \u6642\uFF0Cshell \u7684
               [data-route-action] \u63D2\u69FD\u6703\u628A\u9019\u4E00\u584A\u63A5\u904E\u53BB\uFF08\u898B admin.js \u7684
               _dedupSectionTitles\uFF09\uFF0C\u4E0D\u6703\u518D\u8DDF\u8457\u6D88\u5931\u3002 -->
          <div class="admin-ui-inline-toolbar admin-ui-page-actions">
            <button type="button" id="bk2-pack-export" class="admin-ui-action is-primary">${o("backupPackExportBtn")}</button>
          </div>
        </div>

        <div class="admin-ui-group-label">${o("backupGroupDownload")}</div>
        <div class="admin-ui-group" data-zone="export">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${o("backupSecFullState")}
              <span class="sub" id="bk2-pack-summary">${o("backupCalculatingSize")}</span>
              <span class="sub" id="bk2-pack-detail">${o("backupPackContentList")}</span>
            </span>
          </div>
          <label class="admin-ui-group-row" for="bk2-pack-include-credentials">
            <span class="lbl">${o("backupIncludeCredentials")}</span>
            <span class="val">
              <input type="checkbox" class="admin-ui-checkbox" id="bk2-pack-include-credentials" />
            </span>
          </label>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${o("backupSecSettingsSnap")}
              <span class="sub">${o("backupSettingsSnapshotDesc")}</span>
            </span>
            <span class="val">
              <button type="button" id="bk2-settings-download" class="admin-ui-action is-primary">${o("backupDownloadBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${o("backupSecAssetPack")}
              <span class="sub" id="bk2-assets-summary">${o("backupCalculatingAssetSize")}</span>
              <span class="sub" id="bk2-assets-detail">${o("backupAssetContentList")}</span>
            </span>
            <span class="val">
              <button type="button" id="bk2-assets-export" class="admin-ui-action is-primary">${o("backupAssetsExportBtn")}</button>
            </span>
          </div>

        </div>

        <div class="admin-ui-group-label">${o("backupGroupRestore")}</div>
        <div class="admin-ui-group" data-zone="restore">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${o("backupSecRestoreSettings")}
              <span class="sub">${o("backupSettingsRestoreNote")}</span>
            </span>
            <span class="val">
              <input id="bk2-settings-upload" type="file" accept="application/json,.json" class="admin-ui-input" />
              <button type="button" id="bk2-settings-dryrun" class="admin-ui-action">${o("backupDryRunBtn")}\u2026</button>
              <button type="button" id="bk2-settings-apply" class="admin-ui-danger-btn" disabled title="${o("backupApplyDisabledTitle")}">${o("backupApplyBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row"><pre id="bk2-settings-diff" class="admin-backup-diff" hidden></pre></div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${o("backupSecRestoreFull")}
              <span class="sub">${o("backupFullPackRestoreNote")}</span>
              <span class="sub">${o("backupRestoreBeforeApplyHint")}</span>
            </span>
            <span class="val">
              <input id="bk2-pack-upload" type="file" accept=".tar.gz,application/gzip,application/x-gzip" class="admin-ui-input" />
              <button type="button" id="bk2-pack-dryrun" class="admin-ui-action">${o("backupDryRunBtn")}\u2026</button>
              <button type="button" id="bk2-pack-apply" class="admin-ui-danger-btn" disabled title="${o("backupApplyDisabledTitle")}">${o("backupApplyBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row"><pre id="bk2-pack-diff" class="admin-backup-diff" hidden></pre></div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${o("backupSecRestoreAssets")}
              <span class="sub">${o("backupAssetRestoreNote")}</span>
            </span>
            <span class="val">
              <input id="bk2-assets-upload" type="file" accept=".tar.gz,application/gzip,application/x-gzip" class="admin-ui-input" />
              <button type="button" id="bk2-assets-dryrun" class="admin-ui-action">${o("backupDryRunBtn")}\u2026</button>
              <button type="button" id="bk2-assets-apply" class="admin-ui-danger-btn" disabled title="${o("backupApplyDisabledTitle")}">${o("backupApplyBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row"><pre id="bk2-assets-diff" class="admin-backup-diff" hidden></pre></div>
        </div>

        <div class="admin-ui-danger-label">${o("backupGroupDanger")}</div>
        <div class="admin-ui-group is-danger" data-zone="danger">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${o("backupSecClearHistory")}
              <span class="sub">${o("backupClearHistoryDesc")}</span>
            </span>
            <span class="val">
              <select id="bk2-clear-scope" class="admin-ui-select">
                <option value="all" selected>${o("backupClearScopeAll")}</option>
              </select>
              <button type="button" id="bk2-clear-history" class="admin-ui-danger-btn">${o("backupClearBtn")}\u2026</button>
            </span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${o("backupSecFactoryReset")}
              <span class="sub">${o("backupFactoryResetDesc")}</span>
            </span>
            <span class="val">
              <input id="bk2-factory-confirm" type="text" class="admin-ui-input" placeholder="reset" autocomplete="off" spellcheck="false" />
              <button type="button" id="bk2-factory-reset" class="admin-ui-danger-btn" disabled>${o("backupFactoryResetBtn")}\u2026</button>
            </span>
          </div>
        </div>
      </div>`}async function _(){try{let o=await fetch("/get_settings",{credentials:"same-origin"});if(!o.ok)throw new Error(o.status);let e=await o.json(),n=["password","token","secret","hash"],a={};Object.keys(e||{}).forEach(U=>{n.some(V=>U.toLowerCase().includes(V))||(a[U]=e[U])});let f=new Blob([JSON.stringify({exported_at:new Date().toISOString(),version:1,settings:a},null,2)],{type:"application/json"}),I=URL.createObjectURL(f),C=new Date().toISOString().replace(/[:.]/g,"-"),D=document.createElement("a");D.href=I,D.download="danmu-settings-"+C+".json",document.body.appendChild(D),D.click(),D.remove(),setTimeout(()=>URL.revokeObjectURL(I),4e3),window.showToast&&showToast(ServerI18n.t("backupSettingsSnapshotDownloaded"),!0)}catch(o){console.error("Settings snapshot error:",o),window.showToast&&showToast(ServerI18n.t("backupSnapshotFailed"),!1)}}let N=null;function x(){N=null;let o=document.getElementById("bk2-settings-apply");o&&(o.disabled=!0,o.title=ServerI18n.t("backupApplyDisabledTitle"))}async function F(){let o=document.getElementById("bk2-settings-upload"),e=document.getElementById("bk2-settings-diff"),n=document.getElementById("bk2-settings-apply"),a=o&&o.files&&o.files[0];if(!a){x(),window.showToast&&showToast(ServerI18n.t("backupSelectJsonFirst"),!1);return}try{let f=await a.text(),I=JSON.parse(f),C=I.settings||I;if(!C||typeof C!="object"||Array.isArray(C))throw new Error(ServerI18n.t("backupSettingsMustBeObject"));let D=await fetch("/get_settings",{credentials:"same-origin"}),U=D.ok?await D.json():{},V=[];new Set([...Object.keys(U),...Object.keys(C)]).forEach(W=>{let R=JSON.stringify(U[W]),h=JSON.stringify(C[W]);R!==h&&(R===void 0?V.push("+ "+W+": "+h):h===void 0?V.push("- "+W+": "+R):V.push("~ "+W+": "+R+" \u2192 "+h))}),e.textContent=V.length?V.join(`
`):ServerI18n.t("backupNoDiff"),e.hidden=!1,N=C,n&&(n.disabled=!1,n.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast&&showToast(ServerI18n.t("backupDiffCount",{n:V.length}),!0)}catch(f){console.error("Dry-run error:",f),x(),e.textContent=ServerI18n.t("backupParseFailedDetail",{msg:f&&f.message?f.message:String(f)}),e.hidden=!1,window.showToast&&showToast(ServerI18n.t("backupParseFailed"),!1)}}async function T(){let o=document.getElementById("bk2-settings-diff"),e=document.getElementById("bk2-settings-apply");if(!N){window.showToast&&showToast(ServerI18n.t("backupDryRunFirst"),!1);return}if(await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplySettingsConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreSettings"),severity:"danger",body:ServerI18n.t("backupApplySettingsConfirmBody"),confirmLabel:ServerI18n.t("backupApplyBtn")}))try{let a=await window.csrfFetch("/admin/settings/restore",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings:N})}),f=await a.json().catch(()=>({}));if(!a.ok){o&&(o.hidden=!1,o.textContent=ServerI18n.t("backupApplyFailedDetail",{details:JSON.stringify(f.details||f,null,2)})),window.showToast&&showToast(ServerI18n.t("backupSettingsApplyFailed"),!1);return}o&&(o.hidden=!1,o.textContent=ServerI18n.t("backupApplyCompleteHeader")+`
Applied `+(f.applied||[]).length+" settings"),N=null,e&&(e.disabled=!0,e.title=ServerI18n.t("backupApplyDisabledTitle")),window.showToast&&showToast(ServerI18n.t("backupSettingsApplied"),!0)}catch(a){o&&(o.hidden=!1,o.textContent=ServerI18n.t("backupApplyErrorDetail",{msg:a&&a.message?a.message:String(a)})),window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}async function M(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("backupClearHistoryConfirmTitle"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("backupClearHistoryConfirmBody"),confirmLabel:ServerI18n.t("backupClearHistoryConfirmLabel")}))try{(await window.csrfFetch("/admin/history/clear",{method:"POST"})).ok?window.showToast&&showToast(ServerI18n.t("backupHistoryCleared"),!0):window.showToast&&showToast(ServerI18n.t("backupClearFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}function B(){let o=document.getElementById("bk2-factory-confirm"),e=document.getElementById("bk2-factory-reset");!o||!e||(o.addEventListener("input",()=>{let n=o.value.trim()==="reset";e.classList.toggle("is-ready",n),e.disabled=!n}),e.addEventListener("click",$))}async function $(){let o=document.getElementById("bk2-factory-confirm"),e=document.getElementById("bk2-factory-reset");if((o?.value||"").trim()!=="reset"){window.showToast&&showToast(ServerI18n.t("backupEnterResetToConfirm"),!1);return}if(await window.HudConfirm?.open({icon:"\u2298",title:"Factory reset",subtitle:ServerI18n.t("cfmSubFactoryReset"),severity:"danger",body:ServerI18n.t("backupFactoryResetConfirmBody"),confirmLabel:ServerI18n.t("backupFactoryResetConfirmLabel")}))try{e&&(e.disabled=!0);let a=await window.csrfFetch("/admin/backup/factory-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:"reset"})}),f=await a.json().catch(()=>({}));if(!a.ok||!f.ok){window.showToast&&showToast(ServerI18n.t("backupFactoryResetFailed"),!1),e&&(e.disabled=!1);return}o&&(o.value=""),e&&(e.classList.remove("is-ready"),e.disabled=!0),window.showToast&&showToast(ServerI18n.t("backupFactoryResetDone"),!0),E()}catch{e&&(e.disabled=!1),window.showToast&&showToast(ServerI18n.t("backupFactoryResetNetworkError"),!1)}}function w(){document.getElementById("bk2-settings-download")?.addEventListener("click",_),document.getElementById("bk2-settings-dryrun")?.addEventListener("click",F),document.getElementById("bk2-settings-apply")?.addEventListener("click",T),document.getElementById("bk2-clear-history")?.addEventListener("click",M),document.getElementById("bk2-pack-export")?.addEventListener("click",A),document.getElementById("bk2-pack-dryrun")?.addEventListener("click",d),document.getElementById("bk2-pack-apply")?.addEventListener("click",l),document.getElementById("bk2-assets-export")?.addEventListener("click",O),document.getElementById("bk2-assets-dryrun")?.addEventListener("click",t),document.getElementById("bk2-assets-apply")?.addEventListener("click",s),B(),E(),L()}let b=null,P=null;async function E(){let o=document.getElementById("bk2-pack-summary");if(o)try{let e=await fetch("/admin/backup/manifest",{credentials:"same-origin"});if(!e.ok){o.textContent=ServerI18n.t("backupPreviewUnavailable");return}let n=await e.json(),a=(n.total_bytes/(1024*1024)).toFixed(2);o.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:n.file_count||0,mb:a})}catch{o.textContent=ServerI18n.t("backupPreviewFailedNetwork")}}function A(){let o=document.getElementById("bk2-pack-include-credentials")?.checked;window.location.href="/admin/backup/export"+(o?"?include_credentials=1":""),window.showToast?.(ServerI18n.t("backupDownloadingFullSnapshot"),!0)}async function L(){let o=document.getElementById("bk2-assets-summary");if(o)try{let e=await fetch("/admin/backup/assets/manifest",{credentials:"same-origin"});if(!e.ok){o.textContent=ServerI18n.t("backupAssetPreviewUnavailable");return}let n=await e.json(),a=(n.total_bytes/(1024*1024)).toFixed(2);o.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:n.file_count||0,mb:a})}catch{o.textContent=ServerI18n.t("backupAssetPreviewFailedNetwork")}}function O(){window.location.href="/admin/backup/assets/export",window.showToast?.(ServerI18n.t("backupDownloadingAssetPack"),!0)}let k={unsafe_path:"backupSkipUnsafePath",not_backup_file:"backupSkipNotBackupFile",admin_password:"backupSkipAdminPassword",read_failed:"backupSkipReadFailed",plugin_upload_disabled:"backupSkipPluginUploadDisabled",webhook_no_credentials:"backupSkipWebhookNoCredentials",webhook_invalid:"backupSkipWebhookInvalid",credential_invalid:"backupSkipCredentialInvalid",webhook_store_mismatch:"backupSkipWebhookStoreMismatch"},g={webhook_updated:"backupMergeWebhookUpdated",webhook_kept:"backupMergeWebhookKept",unreadable_file_kept:"backupMergeUnreadableKept",fire_token_legacy_ignored:"backupMergeFireTokenLegacy",ws_auth_turned_off:"backupMergeWsAuthOff"};function u(o){return!o||!o.length?[]:[""].concat(ServerI18n.t("backupMergedHeader")).concat(o.map(e=>{let n=e&&g[e.code];return"  "+e.path+" \u2014 "+(n?ServerI18n.t(n):e.reason)}))}function y(o){return(o||[]).map(e=>{let n=e&&k[e.code];return"  "+e.path+" \u2014 "+(n?ServerI18n.t(n):e.reason)})}async function d(){let e=document.getElementById("bk2-pack-upload")?.files?.[0];if(!e){window.showToast?.(ServerI18n.t("backupSelectTarGzFirst"),!1);return}if(e.size>16*1024*1024){window.showToast?.(ServerI18n.t("backupFileOver16MB"),!1);return}let n=new FormData;n.append("file",e);let a=document.getElementById("bk2-pack-diff"),f=document.getElementById("bk2-pack-apply");try{let I=await window.csrfFetch("/admin/backup/import?dry_run=true",{method:"POST",body:n}),C=await I.json().catch(()=>({}));if(!I.ok||!C.ok){a&&(a.hidden=!1,a.textContent=ServerI18n.t("backupValidateFailedDetail",{details:JSON.stringify(C.errors||C,null,2)})),window.showToast?.(ServerI18n.t("backupDryRunFailed"),!1),f&&(f.disabled=!0),b=null;return}if(a){a.hidden=!1;let D=[],U=C.manifest||{};D.push("manifest version: "+(U.version||"?")),D.push("generated_at: "+(U.generated_at?new Date(U.generated_at*1e3).toISOString():"\u2014")),C.credentials==="omitted"&&D.push(ServerI18n.t("backupCredentialsKept")),D.push(""),D.push("Will write "+(C.members?.length||0)+" files:"),(C.members||[]).forEach(V=>{D.push("  "+V.label+"/"+V.path.split("/").slice(1).join("/")+" ("+(V.size||0)+" B)")}),C.skipped?.length&&(D.push(""),D.push("Skipped "+C.skipped.length+" entries:"),D.push(...y(C.skipped))),D.push(...u(C.merged)),a.textContent=D.join(`
`)}b=e,f&&(f.disabled=!1,f.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupDryRunPassedCount",{n:C.members?.length||0}),!0)}catch(I){window.showToast?.(ServerI18n.t("backupDryRunErrorDetail",{msg:I.message||""}),!1)}}async function l(){if(!b){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyFullPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestorePack"),severity:"danger",body:ServerI18n.t("backupApplyFullPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyPackConfirmLabel")}))return;let e=new FormData;e.append("file",b);try{let a=await(await window.csrfFetch("/admin/backup/import",{method:"POST",body:e})).json().catch(()=>({})),f=document.getElementById("bk2-pack-diff");if(f){f.hidden=!1;let I=[];a.ok?(I.push("\u2713 "+ServerI18n.t("backupApplyCompleteHeader")),I.push(""),I.push("Applied "+(a.applied||0)+" files"),a.restart_required&&I.push("\u26A0 "+ServerI18n.t("backupRestartRequired")),a.skipped?.length&&(I.push("Skipped "+a.skipped.length+" entries:"),I.push(...y(a.skipped))),I.push(...u(a.merged))):(I.push("\u2717 "+ServerI18n.t("backupApplyFailedHeader")),a.restart_required&&I.push(ServerI18n.t("backupRestartRequired")),I.push(JSON.stringify(a.errors||a,null,2))),f.textContent=I.join(`
`)}if(a.ok){let I=a.restart_required?"backupPackAppliedRestartHint":"backupPackApplied";window.showToast?.(ServerI18n.t(I,{n:a.applied}),!0),b=null;let C=document.getElementById("bk2-pack-apply");C&&(C.disabled=!0)}else window.showToast?.(ServerI18n.t("backupApplyFailedHeader"),!1)}catch(n){window.showToast?.(ServerI18n.t("backupApplyErrorToast",{msg:n.message||""}),!1)}}async function t(){let e=document.getElementById("bk2-assets-upload")?.files?.[0];if(!e){window.showToast?.(ServerI18n.t("backupSelectAssetTarGzFirst"),!1);return}if(e.size>64*1024*1024){window.showToast?.(ServerI18n.t("backupAssetPackOver64MB"),!1);return}let n=new FormData;n.append("file",e);let a=document.getElementById("bk2-assets-diff"),f=document.getElementById("bk2-assets-apply");try{let I=await window.csrfFetch("/admin/backup/assets/import?dry_run=true",{method:"POST",body:n}),C=await I.json().catch(()=>({}));if(!I.ok||!C.ok){a&&(a.hidden=!1,a.textContent=ServerI18n.t("backupAssetValidateFailedDetail",{details:JSON.stringify(C.errors||C,null,2)})),window.showToast?.(ServerI18n.t("backupAssetDryRunFailed"),!1),f&&(f.disabled=!0),P=null;return}if(a){a.hidden=!1;let D=[],U=C.manifest||{};D.push("manifest version: "+(U.version||"?")),D.push("generated_at: "+(U.generated_at?new Date(U.generated_at*1e3).toISOString():"\u2014")),D.push(""),D.push("Will write "+(C.members?.length||0)+" asset files:"),(C.members||[]).forEach(V=>{D.push("  "+V.path+" ("+(V.size||0)+" B)")}),C.skipped?.length&&(D.push(""),D.push("Skipped "+C.skipped.length+" entries:"),C.skipped.forEach(V=>D.push("  "+V.path+" \u2014 "+V.reason))),a.textContent=D.join(`
`)}P=e,f&&(f.disabled=!1,f.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupAssetDryRunPassedCount",{n:C.members?.length||0}),!0)}catch(I){window.showToast?.(ServerI18n.t("backupAssetDryRunErrorDetail",{msg:I.message||""}),!1)}}async function s(){if(!P){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyAssetPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreAssets"),severity:"danger",body:ServerI18n.t("backupApplyAssetPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyAssetPackConfirmTitle")}))return;let e=new FormData;e.append("file",P);try{let a=await(await window.csrfFetch("/admin/backup/assets/import",{method:"POST",body:e})).json().catch(()=>({})),f=document.getElementById("bk2-assets-diff");if(f){f.hidden=!1;let I=[];a.ok?(I.push("\u2713 "+ServerI18n.t("backupAssetApplyCompleteHeader")),I.push(""),I.push("Applied "+(a.applied||0)+" files"),a.skipped?.length&&I.push("Skipped "+a.skipped.length+" (see above)")):(I.push("\u2717 "+ServerI18n.t("backupAssetApplyFailedHeader")),I.push(JSON.stringify(a.errors||a,null,2))),f.textContent=I.join(`
`)}if(a.ok){window.showToast?.(ServerI18n.t("backupAssetPackApplied",{n:a.applied}),!0),P=null;let I=document.getElementById("bk2-assets-apply");I&&(I.disabled=!0),L()}else window.showToast?.(ServerI18n.t("backupAssetApplyFailedHeader"),!1)}catch(n){window.showToast?.(ServerI18n.t("backupAssetApplyErrorToast",{msg:n.message||""}),!1)}}function i(){let o=document.querySelector(".admin-dash-grid"),e=document.getElementById(c);if(!o||!e)return;let n=(o.dataset.activeLeaf||o.dataset.activeRoute)==="backup";e.style.display=n?"":"none",!(!n||e.dataset.bound)&&(e.dataset.bound="1",w())}function r(){let o=document.getElementById("settings-grid");!o||document.getElementById(c)||(o.insertAdjacentHTML("beforeend",p()),i())}function m(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",r),document.addEventListener("admin-route-applied",i),r())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",m):m()})()});var cn=we(()=>{(function(){let c=p=>ServerI18n.t(p);function v(p,_,{act:N,order:x="votes",spotlight:F,liked:T=new Set,find:M="",unanswered:B=!1}){let $=F!==void 0,w=JSON.stringify([_,x,F,[...T],M,B,document.documentElement.lang]);if(p._snapshot===w)return;let b=p.contains(document.activeElement)&&document.activeElement.dataset.control;p._snapshot=w,p.replaceChildren();let P=_.filter(A=>$&&A.id===F||(!B||A.state!=="answered")&&(!M||A.text.toLowerCase().includes(M)));P.length||(p.textContent=_.length?ServerI18n.t("liveFeedNoMatches"):c("stageEmpty")),P.sort((A,L)=>$&&(L.id===F)-(A.id===F)||L.pinned-A.pinned||(A.state==="answered")-(L.state==="answered")||(x==="votes"?L.votes-A.votes:0)||L.created-A.created);for(let A of P){let u=function(y,d,l=!1){let t=document.createElement("button");t.type="button",t.dataset.control=A.id+d,t.textContent=y,t.disabled=l,t.onclick=()=>N(A.id,d,_),g.appendChild(t)};var E=u;let L=document.createElement("article"),O=document.createElement("strong");O.textContent=A.text;let k=document.createElement("small");$&&A.id===F&&(L.className="is-projected"),k.textContent=[$&&A.id===F&&c("stageOnAir"),A.pinned&&c("stagePinned"),A.source==="slido"&&"Slido",A.state!=="open"&&c("stage"+A.state),A.copies>1&&"\xD7 "+A.copies].filter(Boolean).join(" \xB7 "),L.append(O,k);let g=document.createElement("div");g.className="stage-line",$?(g.append(c("stageLikes")+" "+A.votes),u(c(A.pinned?"stageUnpin":"stagePin"),"pin"),u(c(F===A.id?"stageHide":"stageProject"),"project"),A.state!=="answered"&&u(c("stageanswered"),"answered"),A.state!=="later"&&u(c("stagelater"),"later"),A.state!=="open"&&u(c("stageReopen"),"open"),_.length>1&&u(c("stageMerge"),"merge")):u(c(T.has(A.id)?"stageLiked":"stageLike")+" \xB7 "+A.votes,"vote",T.has(A.id)||A.state==="answered"),L.append(g),p.append(L)}b&&Array.from(p.querySelectorAll("button")).find(A=>A.dataset.control===b)?.focus({preventScroll:!0})}window.StageBoard={render:v}})()});var un=we(()=>{(function(){let c=x=>ServerI18n.t(x),v=(x,F,T=!1)=>`<button type="button" data-stage="${x}" class="admin-ui-action${T?" is-danger":""}">${c("stage"+F)}</button>`,p=(x,F)=>`<details><summary><span>${c("stage"+x)}</span><small data-summary="${x}"></small></summary>${F}</details>`;function _(){return`<div class="stage-tools" id="stage-tools">
      <div class="stage-line admin-bc-v4__secondary">
        <button type="button" class="admin-ui-action" data-bc-clear data-i18n="broadcastClearScreenBtn">${ServerI18n.t("broadcastClearScreenBtn")}</button>
        ${v("discard","Discard")}${v("stop","Stop",!0)}
      </div>
      ${p("Rehearsal",`<p data-practice-note>${c("stagePracticeNote")}</p>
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
      ${p("Announce",`<p data-notice-note hidden></p><textarea data-notice maxlength="500" rows="2" aria-label="${c("stageAnnounce")}"></textarea>
        <div class="stage-line">
          <select data-kind aria-label="${c("stageMode")}"><option value="scroll">${c("stageFollow")}</option>
            <option value="local">${c("stageLocal")}</option><option value="top_fixed">${c("stageFixed")}</option></select>
          <span data-length>0 / 500</span>${v("notice","SendNow")}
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
        ${v("density","Apply")}</div>`)}
    </div>`}function N(x,F){let T=g=>x.querySelector(g),M=T("[data-notice]"),B=T('[data-stage="notice"]'),$=x.closest(".admin-broadcast-page").querySelector("[data-pressure]"),w,b=!1;function P(){T("[data-length]").textContent=M.value.length+" / 500",B.disabled=b||!w||w.stopped||w.stage.rehearsing||!M.value.trim()}M.addEventListener("input",P),P();async function E(g,u="control"){try{let y=await window.csrfFetch("/admin/broadcast/"+u,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(g)});if(y.status===409)return window.showToast?.(c("stageChanged"),!1),F();if(!y.ok)throw new Error;u==="send"?(M.value.trim()===g.text&&(M.value=""),window.showToast?.(c("stageSent"),!0)):g.action==="density"&&window.showToast?.(c("stageDone"),!0)}catch{window.showToast?.(c("stageFailed"),!1)}await F()}async function A(g,u,y){let d=w?.control_version??null,l;if(u==="merge"){let t=document.createElement("select");if(t.className="admin-ui-select",t.setAttribute("aria-label",c("stageMergeInto")),y.filter(s=>s.id!==g).forEach(s=>t.add(new Option(s.text,s.id))),!await window.HudConfirm.open({title:c("stageMergeInto"),body:t,confirmLabel:c("stageMerge"),defaultFocus:"cancel"}))return;l=t.value}return E({action:"question",id:g,operation:u,target:l,expected_version:d})}x.addEventListener("click",async g=>{let u=g.target.closest("[data-stage]");if(!u||!w)return;let y=u.dataset.stage,d=w?.control_version??null;if((y==="stop"||y==="discard")&&!await window.HudConfirm.open({titleText:u.textContent,severity:"danger",bodyText:c(y==="stop"?"stageStopNote":"stageDiscardNote"),confirmLabel:u.textContent}))return;let l={action:y,expected_version:d};if(y==="notice"){let t=M.value.trim();if(!t||b)return;let s=T("[data-kind]").value;b=!0,P();try{await E({text:t,expected_version:d,layout:s==="local"?"scroll":s,localOnly:s==="local"},"send")}finally{b=!1,P()}return}y==="sample"&&Object.assign(l,{count:Number(T("[data-count]").value),size:Number(T("[data-size]").value),text:T("[data-sample-text]").value||c("stageSample"),color:T("[data-color]").value,effect:T("[data-effect]").checked}),y==="questions"&&(l.enabled=u.checked),y==="density"&&Object.assign(l,{enabled:T("[data-auto]").checked,seconds:Number(T("[data-age]").value)}),u.disabled=!0;try{await E(l)}finally{u.disabled=!1,w&&k(w)}});function L(){if(!w)return;let g=w.stage;window.StageBoard.render(T(".stage-list"),g.questions,{act:A,order:T("[data-sort]").value,spotlight:g.spotlight,find:T("[data-find]").value.trim().toLowerCase(),unanswered:T("[data-unanswered]").checked})}T("[data-sort]").onchange=L,T("[data-find]").oninput=L,T("[data-unanswered]").onchange=L;let O;function k(g){if(!g?.stage)return;w=g;let u=g.stage,y=u.pending,d=g.queue_size+y.count;$.textContent=[g.stopped?c("stageStopped"):u.rehearsing?c("stageRehearsal"):"",u.confirmed!=null?c("stageConfirmed")+" "+u.confirmed+" / "+g.overlay_count:"",c("stageWaiting")+" "+d,y.count>(y.expiring||0)?c("stageEstimate")+" "+y.seconds+" s":"",y.expiring?c("stageExpiring")+" "+y.expiring:"",c("stageActive")+" "+y.active+" / "+(y.cap||"\u221E")].filter(Boolean).join(" \xB7 ");let l=$.closest(".admin-broadcast-page")?.querySelector("[data-bc-lost]");l&&(l.hidden=!y.lost,y.lost&&(l.querySelector("[data-bc-lost-text]").textContent=ServerI18n.t("stageLost",{n:y.lost}))),T('[data-stage="discard"]').disabled=!d,T('[data-stage="stop"]').disabled=!!g.stopped,T('[data-stage="rehearse"]').hidden=u.rehearsing,T('[data-stage="rehearse"]').disabled=!!g.stopped||!g.overlay_count||g.session?.status==="live",T('[data-stage="finish"]').hidden=!u.rehearsing,T("[data-samples]").hidden=!u.rehearsing,P();let t=g.stopped?c("stageStopped"):g.session?.status==="live"?c("stageLiveNote"):g.overlay_count?"":ServerI18n.t("uiDisplayNoClients");T("[data-practice-note]").textContent=!u.rehearsing&&t||c("stagePracticeNote");let s=g.stopped?c("stageStopped"):u.rehearsing?c("stageRehearsal"):g.mode==="standby"?c("stageStandbyNotice"):"";T("[data-notice-note]").hidden=!s,T("[data-notice-note]").textContent=s,T('[data-summary="Board"]').textContent=u.questions_enabled?(u.spotlight?c("stageOnAir")+" \xB7 ":"")+u.questions.length:ServerI18n.t("notifStateDisabled"),T('[data-summary="Density"]').textContent=u.adaptive?u.max_age+" s":ServerI18n.t("notifStateDisabled"),T('[data-stage="questions"]').checked=u.questions_enabled,T("[data-questions]").hidden=!u.questions_enabled;let i=T("[data-board-full]");if(i){let r=Number(u.questions_dropped)||0,m=(u.questions||[]).length>=(u.questions_max||200);i.hidden=!(u.questions_enabled&&r>0&&m),i.hidden||(i.textContent=ServerI18n.t("stageBoardFull",{max:u.questions_max||200,n:r}))}O!==String(u.adaptive)+u.max_age&&(T("[data-auto]").checked=u.adaptive,T("[data-age]").value=u.max_age,O=String(u.adaptive)+u.max_age),L()}return k}window.AdminStage={template:_,bind:N}})()});var mn=we(()=>{(function(){"use strict";let c="admin-broadcast-v2-page",v="/admin/broadcast/status",p="/admin/broadcast/toggle",_={mode:null},N=0,x=null,F,T,M;async function B(){let e=++N;try{let n=await fetch(v,{credentials:"same-origin"});if(!n.ok)return!1;let a=await n.json();return e!==N||!["live","standby"].includes(a.mode)?!1:(x=a.session||null,_=a,F?.(a),Number.isInteger(a.overlay_count)&&a.overlay_count>=0?M=a.overlay_count:$(e),w(),s(),!0)}catch{return!1}}async function $(e){let n=null;try{let a=await fetch("/overlay_status",{credentials:"same-origin"});if(a.ok){let f=(await a.json()).overlay_count;Number.isInteger(f)&&f>=0&&(n=f)}}catch{}e===N&&(M=n,w(),s())}function w(){document.dispatchEvent(new CustomEvent("admin-overlay-state",{detail:{session:x,live:_.mode==null?null:_.mode==="live",count:M,lost:_.stage?.pending?.lost??null}}))}async function b(e,n){try{let a=await window.csrfFetch(p,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:e,...n})});if(!a.ok){if(a.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),!1;let f=await a.json().catch(()=>({}));throw new Error(f&&f.error?f.error:`HTTP ${a.status}`)}return _={..._,...await a.json(),stopped:!1},F?.(_),N+=1,w(),!0}catch(a){return console.warn("[admin-broadcast] toggle failed:",a),window.showToast&&window.showToast(ServerI18n.t("broadcastToastToggleFailed",{msg:a&&a.message||""}),!1),!1}}function P(e,n){let a=e==null?"uiDisplayUnknown":e?n>0?"uiDisplayOn":"uiDisplayEnabled":"uiDisplayOff",f=n==null?ServerI18n.t("uiDisplayCountUnknown"):n===0?ServerI18n.t("uiDisplayNoClients"):ServerI18n.t("setupWizardReadyDisplayOk",{n});return ServerI18n.t(a)+" \xB7 "+f}function E(e){return e?"broadcastBigPause":"broadcastBigResume"}async function A(e){let n=e?"standby":"live";if(!await B()||_.mode!==n||_.stage?.rehearsing)return window.showToast?.(ServerI18n.t("stageFailed"),!1),!1;let a={expected:n,expected_version:_.control_version},f=!!_.stopped,I=_.queue_size+(_.stage?.pending?.count||0);if(e&&(I||_.stopped)){let D=document.createElement("select");if(D.className="admin-ui-select",D.setAttribute("aria-label",ServerI18n.t("stageWaiting")),D.add(new Option(ServerI18n.t("stageKeep")+" \xB7 "+I,"play")),D.add(new Option(ServerI18n.t("stageDiscard"),"discard")),!await window.HudConfirm?.open({titleText:ServerI18n.t("stageResume"),body:I?D:ServerI18n.t("stageStopped"),confirmLabel:ServerI18n.t("stageResume")}))return!1;a.discard=D.value==="discard",a.resume=f}let C=await b(e?"live":"standby",a);return C||await B(),C&&window.showToast&&window.showToast(ServerI18n.t(e?"broadcastToastResumed":"broadcastToastPaused"),!0),s(),C}async function L(){return await B()?A(_.mode!=="live"):(window.showToast?.(ServerI18n.t("uiDisplayUnknown"),!1),!1)}async function O(){if(!_.control_version&&!await B()){window.showToast?.(ServerI18n.t("stageFailed"),!1);return}let e=_.control_version??null;if(await window.HudConfirm?.open({icon:"\u232B",title:ServerI18n.t("broadcastClearModalTitle"),subtitle:ServerI18n.t("cfmSubClearScreen"),severity:"danger",body:ServerI18n.t("broadcastClearModalBody"),confirmLabel:ServerI18n.t("broadcastClearScreenBtn")}))try{let a=await window.csrfFetch("/admin/overlay/clear",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_version:e})});if(a.status===409){window.showToast?.(ServerI18n.t("stageChanged"),!1),await B();return}a.ok?window.showToast&&showToast(ServerI18n.t("broadcastToastCleared"),!0):window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailedHttp",{status:a.status}),!1)}catch{window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailed"),!1)}}window.AdminOverlayControl={setDisplay:A,toggleDisplay:L,clearScreen:O,statusText:P,toggleKey:E};function k(){let e=n=>ServerI18n.t(n);return`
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
      </div>`}let g=0,u=!1,y=0,d=3e4;function l(){T&&window.EventSource&&T.readyState===window.EventSource.OPEN&&Date.now()-y<d||t()}async function t(){if(!u){u=!0,y=Date.now();try{!await B()&&_.mode==null&&(M=null,s())}finally{u=!1}}}function s(){let e=document.getElementById(c);if(!e)return;let n=_.mode==null?null:_.mode==="live",a=n&&M>0?"live":n===!1?"standby":"unavailable",f=(W,R)=>{W&&W.textContent!==R&&(W.textContent=R)};e.dataset.bcState=a;let I=e.querySelector("[data-bc-statedot]");I&&(I.dataset.state=a);let C=e.querySelector("[data-bc-statelabel]");C&&(f(C,P(n,M)),C.dataset.state=a);let D=e.querySelector("[data-bc-big]");D&&(D.disabled=n==null||!!_.stage?.rehearsing,D.dataset.i18n=D.disabled?M===void 0?"loading":"uiDisplayRetrying":E(n),_.stage?.rehearsing&&(D.dataset.i18n="stageRehearsal"),_.stopped&&(D.dataset.i18n="stageResume"),f(D,ServerI18n.t(D.dataset.i18n)));let U=x||{},V=!!(U.id||U.name),oe=e.querySelector("[data-bc-session-ctx]");oe&&(oe.hidden=!V),V&&f(e.querySelector("[data-bc-session-id]"),String(U.name||U.id))}function i(){let e=document.getElementById(c);e&&(F=window.AdminStage?.bind(e.querySelector("#stage-tools"),B),e.querySelector("[data-bc-big]")?.addEventListener("click",()=>A(_.mode!=="live")),e.querySelector("[data-bc-clear]")?.addEventListener("click",O))}function r(){let e=document.getElementById(c),n=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf,a=n==="overlay"||n==="broadcast";if(!document.hidden&&e&&(a||n==="live")?!T&&window.EventSource&&(T=new EventSource("/admin/broadcast/events"),T.onmessage=t):T&&(T.close(),T=null),e&&(e.style.display=a?"":"none"),!a&&n!=="live"||!e||document.hidden){clearInterval(g),g=0;return}s(),!g&&(t(),g=setInterval(l,5e3))}function m(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("afterbegin",k()),i(),r())}function o(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",m),document.addEventListener("admin-route-applied",r),document.addEventListener("visibilitychange",r),m())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",o):o()})()});var pn=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(Q,se){return window.ServerI18n?window.ServerI18n.t(Q,se):Q}let p=["keyword","regex","rate_limit","fingerprint"],_={keyword:"ulWord",regex:"ulRegex",rate_limit:"ulRate",fingerprint:"blkMatchFingerprint"},N=["block","replace","allow","review"],x={block:"fltActBlock",replace:"fltActReplace",allow:"fltActAllow",review:"fltActReview"},F={keyword:["block","allow","review"],regex:["block","replace","allow","review"],rate_limit:["block"],fingerprint:["block"]},T={keyword:"modAddWordPlaceholder",regex:"blkPhRegex",rate_limit:"blkPhRate",fingerprint:"blkPhFingerprint"},M=[{value:"permanent",key:"msgDrawerPermanent"},{value:"session",key:"blkLifeSession"},{value:"3600",key:"msgDrawerDurationHour1"},{value:"86400",key:"msgDrawerDurationHour24"},{value:"604800",key:"msgDrawerDurationDay7"}];function B(Q){switch(Q.type){case"word":return{match:"keyword",action:"block"};case"keyword":return{match:"keyword",action:Q.action};case"replace":return{match:"regex",action:"replace"};case"regex":return{match:"regex",action:Q.action};case"rate_limit":return{match:"rate_limit",action:"block"};case"fingerprint":return{match:"fingerprint",action:"block"};default:return{match:"keyword",action:Q.action||"block"}}}function $(Q,se){return Q==="keyword"?se==="block"?"word":"keyword":Q==="regex"?se==="replace"?"replace":"regex":Q}function w(Q){return Q==="permanent"||Q==="session"?{lifetime:Q}:Q==="keep"?{lifetime:"timed"}:{lifetime:"timed",duration_sec:parseInt(Q,10)}}function b(Q){let se=new Date(Q*1e3),le=ne=>String(ne).padStart(2,"0"),G=`${le(se.getHours())}:${le(se.getMinutes())}`,Z=new Date;return se.toDateString()===Z.toDateString()?G:`${se.getMonth()+1}/${se.getDate()} ${G}`}function P(Q){return Q.lifetime==="session"?v("blkLifeSession"):Q.lifetime==="timed"&&Q.expires_at?v("blkLifeUntil",{time:b(Q.expires_at)}):v("msgDrawerPermanent")}function E(Q){return Q.type==="rate_limit"?v("blkRateSummary",{n:Q.max_count||5,s:Q.window_sec||60}):Q.type==="replace"?`${Q.pattern}  \u2192  ${Q.replacement||""}`:Q.pattern}let A=[{id:"url",key:"fltPresetUrl",pattern:"https?://[^\\s]+",action:"block"},{id:"allcaps",key:"fltPresetAllcaps",pattern:"^(?-i:(?!.*[a-z])(?=.*[A-Z][A-Z][A-Z])(?:.*?[A-Z]){8})",action:"review"},{id:"repeat",key:"fltPresetRepeat",pattern:"(.)\\1{6,}",action:"review"},{id:"emojionly",key:"blkPresetEmojiOnly",pattern:"^(?!\\s*$)(?:[\\U0001F000-\\U0001FAFF]\\uFE0F?|[\\u231A\\u231B\\u23E9-\\u23EC\\u23F0\\u23F3\\u25FD\\u25FE\\u2614\\u2615\\u2648-\\u2653\\u267F\\u2693\\u26A1\\u26AA\\u26AB\\u26BD\\u26BE\\u26C4\\u26C5\\u26CE\\u26D4\\u26EA\\u26F2\\u26F3\\u26F5\\u26FA\\u26FD\\u2705\\u270A\\u270B\\u2728\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2795-\\u2797\\u27B0\\u27BF\\u2B1B\\u2B1C\\u2B50\\u2B55]|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u21AA\\u2300-\\u23FF\\u25AA-\\u25FE\\u2600-\\u27BF\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299]\\uFE0F|[0-9#*]\\uFE0F?\\u20E3|\\u200D|\\s)+$",action:"block"}];function L(Q,se){return se.find(le=>le.type==="regex"&&le.pattern===Q.pattern&&le.action===Q.action)}let O=[],k="all",g=null,u=!1,y=new Set,d=0,l=0,t=!0;function s(Q,se,le){return Q.map(G=>`<option value="${c(G)}"${G===le?" selected":""}>${c(se(G))}</option>`).join("")}function i(){return`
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
              ${s(p,Q=>v(_[Q]),"keyword")}
            </select>
            <select id="blockRuleAction" class="admin-ui-select" aria-label="${c(v("blkActionLabel"))}">
              ${s(N,Q=>v(x[Q]),"block")}
            </select>
            <select id="blockRuleLifetime" class="admin-ui-select" aria-label="${c(v("blkLifetimeLabel"))}">
              ${M.map(Q=>`<option value="${Q.value}">${c(v(Q.key))}</option>`).join("")}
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
          ${A.map(Q=>`
            <button type="button" class="admin-flt-v4__qchip" data-flt-quick-id="${Q.id}" aria-pressed="false">
              <span class="admin-flt-v4__qchip-toggle"><span class="admin-flt-v4__qchip-knob"></span></span>
              <span class="admin-flt-v4__qchip-label">${c(v(Q.key))}</span>
            </button>`).join("")}
        </div>

        <div class="admin-block-listhead">
          <span class="admin-ui-seg" id="blockRuleScope" role="tablist">
            ${["all"].concat(p).map(Q=>`
              <button type="button" class="seg-item${Q==="all"?" is-active":""}" data-scope="${Q}">
                ${c(v(Q==="all"?"fltChipAll":_[Q]))}
                <span class="admin-block-scope-count" data-scope-count="${Q}">0</span>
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
      </div>`}function r(Q){let se=B(Q),le=c(Q.id);return`
      <div class="hud-rule-row admin-block-row${Q.enabled?"":" is-off"}" data-rule-id="${le}" data-rule-type="${c(Q.type)}"
        style="${Q.enabled?"":"opacity:0.45"}">
        <span class="admin-block-row__pattern">${c(E(Q))}</span>
        <span class="admin-block-row__meta">
          <span>${c(v(_[se.match]))}</span>
          <span class="admin-block-row__action" data-action="${c(se.action)}">${c(v(x[se.action]||"fltActBlock"))}</span>
          <span>${c(P(Q))}</span>
          ${Q.timeouts?`<span class="admin-block-row__warn" title="${c(v("blkTimedOutHint"))}">${c(v("blkTimedOut",{n:Q.timeouts}))}</span>`:""}
        </span>
        <label class="admin-block-row__toggle" title="${c(Q.enabled?v("enabled"):v("disabled"))}">
          <input type="checkbox" class="sr-only filter-toggle-cb" data-rule-id="${le}" ${Q.enabled?"checked":""} />
          <span class="admin-filter-toggle-dot ${Q.enabled?"is-on":"is-off"}"></span>
        </label>
        <button class="admin-ui-chip block-rule-edit" type="button" data-rule-id="${le}">${c(v("blkEdit"))}</button>
        <button class="filter-delete-btn" type="button" data-rule-id="${le}" title="${c(v("deleteRule"))}" aria-label="${c(v("deleteRule"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function m(){let Q=document.getElementById("blockRuleList");if(!Q)return;let se={all:O.length,keyword:0,regex:0,rate_limit:0,fingerprint:0};O.forEach(ne=>{se[B(ne).match]+=1}),Object.keys(se).forEach(ne=>{let he=document.querySelector(`[data-scope-count="${ne}"]`);he&&(he.textContent=String(se[ne]))}),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("moderation","blacklist",O.length||"");let le=O.filter(ne=>ne.lifetime==="session").length,G=document.getElementById("blockRuleClearSession");G&&(G.hidden=le===0);let Z=k==="all"?O:O.filter(ne=>B(ne).match===k);Q.innerHTML=Z.map(r).join(""),o(Z.length===0),e()}function o(Q){let se=document.querySelector("[data-block-list-group]"),le=document.querySelector("[data-block-empty]");if(!(!se||!le)&&(se.hidden=Q,le.hidden=!Q,le.innerHTML="",!!Q))if(window.AdminEmpty){let G=window.AdminEmpty.renderCustom({icon:"\u2298",title:v("blkEmpty"),accent:"var(--color-ink-error)"});G.dataset.emptyKind="filters",le.appendChild(G)}else le.innerHTML=`<div class="admin-block-empty" data-empty-kind="filters">${c(v("blkEmpty"))}</div>`}function e(){A.forEach(Q=>{let se=document.querySelector(`[data-flt-quick-id="${Q.id}"]`);if(!se)return;let le=L(Q,O),G=!!le&&le.enabled!==!1;se.classList.toggle("is-active",G),se.setAttribute("aria-pressed",G?"true":"false")})}let n=0;async function a(){let Q=++n;try{let se=await window.csrfFetch("/admin/filters/list");if(!se.ok)throw new Error("HTTP "+se.status);let le=await se.json();if(Q!==n)return;O=Array.isArray(le.rules)?le.rules:[],t=le.session_live!==!1}catch(se){if(Q!==n)return;console.error("Failed to fetch block rules:",se),window.showToast(v("fetchFiltersFailed"),!1)}m(),f()}function f(){let Q=I("blockRuleLifetime");if(!Q)return;let se=Q.querySelector('option[value="session"]'),le=t||!!(g&&g.lifetime==="session");se&&(se.hidden=!le,se.disabled=!le),!le&&Q.value==="session"&&(Q.value="permanent")}function I(Q){return document.getElementById(Q)}function C(){let Q=I("blockRuleMatch").value,se=I("blockRuleAction"),le=F[Q];Array.from(se.options).forEach(G=>{G.disabled=le.indexOf(G.value)===-1}),le.indexOf(se.value)===-1&&(se.value=le[0]),se.disabled=le.length===1,I("blockRuleInput").placeholder=v(T[Q]),I("blockRuleReplacement").hidden=se.value!=="replace",document.querySelectorAll("[data-block-rate]").forEach(G=>{G.hidden=Q!=="rate_limit"})}function D(){let Q=I("blockRuleMatch").value,se=I("blockRuleAction").value,le=I("blockRuleInput").value||"",G={type:$(Q,se),pattern:Q==="regex"?le:le.trim(),action:se,priority:parseInt(I("blockRulePriority").value,10)||0};return g&&g.type===G.type&&(G.type==="fingerprint"||G.type==="rate_limit")&&(G.action=g.action||se),G.type==="replace"&&(G.replacement=I("blockRuleReplacement").value||""),G.type==="rate_limit"&&(G.max_count=parseInt(I("blockRuleMaxCount").value,10)||5,G.window_sec=parseFloat(I("blockRuleWindowSec").value)||60),Object.assign(G,w(I("blockRuleLifetime").value))}function U(Q,se){let le=Q&&Q.code;return v(le==="duplicate"?"blkErrDuplicate":le==="invalid_regex"?"blkErrRegex":le==="unsafe_regex"?"blkErrUnsafe":le==="regex_timeout"?"blkErrTimeout":le==="no_session"?"blkErrNoSession":le==="save_failed"?"blkErrNotSaved":le==="conflict"?"blkErrConflict":le==="regex_busy"?"blkErrBusy":se)}let V=0,oe=0;function W(){let Q=I("blockRulePreview");Q&&(Q.textContent="",Q.dataset.state="")}function R(){clearTimeout(V),V=setTimeout(h,500)}async function h(){let Q=I("blockRulePreview");if(!Q)return;let se=I("blockRuleMatch").value,le=D();if(!le.pattern||se==="rate_limit"||se==="fingerprint"){W();return}let G=++oe;try{let Z=await window.csrfFetch("/admin/filters/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:le})}),ne=await Z.json().catch(()=>({}));if(G!==oe)return;Z.ok?ne.timed_out?(Q.dataset.state="fail",Q.textContent=v("blkPreviewTimedOut")):ne.checked?(Q.dataset.state=ne.matched?"hit":"",Q.textContent=v("blkPreviewResult",{checked:ne.checked,matched:ne.matched})+(ne.samples&&ne.samples[0]?" "+v("blkPreviewExample",{text:ne.samples[0]}):"")):(Q.dataset.state="",Q.textContent=v("blkPreviewNoMessages")):(Q.dataset.state="fail",Q.textContent=U(ne,"testError"))}catch{G===oe&&W()}}function S(){d+=1,clearTimeout(V),oe+=1,W(),g=null,I("blockRuleInput").value="",I("blockRuleReplacement").value="",I("blockRuleMatch").value="keyword",I("blockRuleAction").value="block";let Q=I("blockRuleLifetime"),se=Q.querySelector('option[value="keep"]');se&&se.remove(),Q.value="permanent",I("blockRulePriority").value="0",I("blockRuleSubmit").textContent=v("modAddWordBtn"),I("blockRuleCancel").hidden=!0,C(),f()}function j(Q){d+=1,g=Q;let se=B(Q);I("blockRuleMatch").value=se.match,C(),I("blockRuleAction").value=se.action,I("blockRuleInput").value=Q.pattern||"",I("blockRuleReplacement").value=Q.replacement||"",I("blockRuleMaxCount").value=String(Q.max_count||5),I("blockRuleWindowSec").value=String(Q.window_sec||60),I("blockRulePriority").value=String(Q.priority||0);let le=I("blockRuleLifetime"),G=le.querySelector('option[value="keep"]');if(G&&G.remove(),Q.lifetime==="timed"&&Q.expires_at){let Z=document.createElement("option");Z.value="keep",Z.textContent=P(Q),le.insertBefore(Z,le.firstChild),le.value="keep"}else le.value=Q.lifetime==="session"?"session":"permanent";C(),f(),I("blockRuleSubmit").textContent=v("blkSave"),I("blockRuleCancel").hidden=!1,I("blockRuleInput").focus()}async function q(){if(u)return;let Q=D();if(!Q.pattern&&Q.type!=="rate_limit"){window.showToast(v("patternRequired"),!1),I("blockRuleInput").focus();return}let se=g,le=d,G=()=>le===d,Z=se?"/admin/filters/update":"/admin/filters/add",ne=se?{rule_id:se.id,updates:Q}:Q,he=I("blockRuleSubmit"),$e=++l;u=!0,se&&y.add(se.id),he&&(he.disabled=!0);try{let Pe=await window.csrfFetch(Z,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ne)}),Oe=await Pe.json().catch(()=>({}));if(se&&Pe.status===404){G()&&S(),await a(),window.showToast(v("blkErrGone"),!1);return}if(!Pe.ok){window.showToast(U(Oe,se?"updateRuleFailed":"addRuleFailed"),!1);return}G()&&S(),await a(),se?window.showToast(v("blkUpdated"),!0):window.AdminQuickAction&&Oe.rule_id?window.AdminQuickAction.fire({label:v("blkAdded",{pattern:Q.pattern||E(Q)}),undo:{label:v("histUndo"),run:async()=>{if(!await K(Oe.rule_id))throw new Error("remove failed")}}}):window.showToast(v("ruleAdded"),!0)}catch(Pe){console.error("Save block rule error:",Pe),window.showToast(v(se?"updateRuleFailed":"addRuleFailed"),!1)}finally{se&&y.delete(se.id),$e===l&&(u=!1),he&&(he.disabled=!1)}}async function K(Q){let se=await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:Q})});return se.ok&&await a(),se.ok}async function X(Q){let se=O.find(G=>G.id===Q);if(await window.HudConfirm?.open({icon:"\u2298",title:v("filtersDeleteTitle"),severity:"danger",bodyText:se?E(se):"",confirmLabel:v("filtersDeleteConfirm")}))try{await K(Q)?(g&&g.id===Q&&S(),window.showToast(v("ruleDeleted"),!0)):window.showToast(v("deleteRuleFailed"),!1)}catch(G){console.error("Delete block rule error:",G),window.showToast(v("deleteRuleFailed"),!1)}}let ee={};async function ie(Q,se){try{let le=await window.csrfFetch("/admin/filters/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:Q,updates:{enabled:se}})}),G=await le.json().catch(()=>({}));if(!le.ok)return window.showToast(U(G,"updateRuleFailed"),!1),!1;let Z=O.find(ne=>ne.id===Q);return Z&&(Z.enabled=se),e(),!0}catch(le){return console.error("Toggle block rule error:",le),window.showToast(v("updateRuleFailed"),!1),!1}}function ce(Q,se){let le=Array.from(document.querySelectorAll("#blockRuleList .admin-block-row")).find(ne=>ne.dataset.ruleId===Q);if(!le)return;let G=le.querySelector(".filter-toggle-cb");G&&(G.checked=se);let Z=le.querySelector(".admin-filter-toggle-dot");Z&&(Z.classList.toggle("is-on",se),Z.classList.toggle("is-off",!se)),le.classList.toggle("is-off",!se),le.style.opacity=se?"":"0.45"}async function me(Q,se){let le=ee[Q]||(ee[Q]={want:se,busy:!1});if(le.want=se,le.busy)return null;le.busy=!0;try{let G;do if(G=le.want,!await ie(Q,G))return await a(),!1;while(le.want!==G);return ce(Q,G),!0}finally{delete ee[Q]}}async function Te(){let Q=O.filter(le=>le.lifetime==="session").length;if(await window.HudConfirm?.open({icon:"\u2298",title:v("blkClearSessionTitle"),severity:"danger",bodyText:v("blkClearSessionBody",{n:Q}),confirmLabel:v("blkClearSession")}))try{let le=await window.csrfFetch("/admin/filters/clear-session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),G=await le.json().catch(()=>({}));if(!le.ok)throw new Error("HTTP "+le.status);window.showToast(v("blkClearedSession",{n:G.removed||0}),!0),await a()}catch(le){console.error("Clear session rules error:",le),window.showToast(v("deleteRuleFailed"),!1)}}async function Ie(Q){let se=A.find(Z=>Z.id===Q);if(!se)return;let le=v(se.key),G=L(se,O);if(G&&G.enabled===!1){await me(G.id,!0)&&(window.showToast(v("filtersToastEnabled",{label:le}),!0),await a());return}if(G){let Z=await K(G.id).catch(()=>!1);window.showToast(Z?v("filtersToastDisabled",{label:le}):v("filtersToastDisableFailed"),Z);return}try{let Z=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"regex",pattern:se.pattern,action:se.action,priority:50,lifetime:t?"session":"permanent"})});if(!Z.ok){let ne=await Z.json().catch(()=>({}));window.showToast(v("filtersToastEnableFailed",{msg:U(ne,"addRuleFailed")}),!1);return}window.showToast(v("filtersToastEnabled",{label:le}),!0),await a()}catch{window.showToast(v("filtersToastEnableFailed",{msg:""}),!1)}}async function Le(){let Q=I("filterTestText"),se=I("filterTestResult"),le=(Q.value||"").trim();if(!le){window.showToast(v("sampleTextRequired"),!1),Q.focus();return}let G=D();if(!G.pattern&&G.type!=="rate_limit"){window.showToast(v("patternRequired"),!1),I("blockRuleInput").focus();return}se.textContent=v("testing");try{let Z=await window.csrfFetch("/admin/filters/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:G,text:le})}),ne=await Z.json().catch(()=>({}));if(!Z.ok){se.textContent=U(ne,"testError");return}let he={block:v("blocked"),replace:v("replaced"),allow:v("allowed"),review:v("fltActReview")}[ne.action]||v("noMatch");se.dataset.verdict=ne.action||"pass",se.textContent=ne.action==="replace"?`${he} \u2192 ${ne.text||""}`:he}catch(Z){console.error("Test block rule error:",Z),se.textContent=v("testError")}}let Y=6,te=[],de=0,re=null;function pe(Q){let se=new Date(Q*1e3),le=G=>String(G).padStart(2,"0");return`${le(se.getHours())}:${le(se.getMinutes())}:${le(se.getSeconds())}`}let ue={BLOCK:"fltActBlock",REPLACE:"fltActReplace",MASK:"fltActReplace",ALLOW:"fltActAllow",REVIEW:"fltActReview"};function be(){let Q=I("filterLiveLog");if(Q){if(te.length===0){Q.innerHTML=`<div class="admin-block-empty">${c(v("fltNoEvents"))}</div>`;return}Q.innerHTML=te.map(se=>{let le=String(se.action||"").toUpperCase(),G=ue[le]?v(ue[le]):le,Z=String(se.source||"").slice(0,16);return`<div class="admin-filter-log-row" data-action="${c(le)}">
        <span class="admin-filter-log-row__time">${c(pe(se.ts))}</span>
        <span class="admin-filter-log-row__action">${c(G)}</span>
        <span class="admin-filter-log-row__text">\u300C${c(se.text_excerpt||"")}\u300D<span class="admin-filter-log-row__rule"> \u2014 ${c(v("blkLogRule",{pattern:se.pattern||""}))}${Z?" \xB7 "+c(Z):""}</span></span>
      </div>`}).join("")}}async function Ee(){try{let Q=await fetch(`/admin/filters/events?since=${de}`,{credentials:"same-origin"});if(!Q.ok)return;let se=await Q.json();if(!Array.isArray(se.events)||se.events.length===0)return;for(te.unshift(...se.events);te.length>Y;)te.pop();de=se.latest_seq||de,be()}catch{}}function Ce(Q){I("blockRuleMatch").addEventListener("change",C),I("blockRuleAction").addEventListener("change",C),I("blockRuleMatch").addEventListener("change",R),I("blockRuleAction").addEventListener("change",R),I("blockRuleInput").addEventListener("input",R),I("blockRuleSubmit").addEventListener("click",q),I("blockRuleCancel").addEventListener("click",S),I("blockRuleInput").addEventListener("keydown",G=>{G.key==="Enter"&&!G.isComposing&&(G.preventDefault(),q())}),I("filterTestBtn").addEventListener("click",Le),I("filterTestText").addEventListener("keydown",G=>{G.key==="Enter"&&!G.isComposing&&(G.preventDefault(),Le())}),I("blockRuleClearSession").addEventListener("click",Te),Q.querySelector("[data-flt-quick]").addEventListener("click",G=>{let Z=G.target.closest("[data-flt-quick-id]");Z&&Ie(Z.dataset.fltQuickId)});let se=I("blockRuleScope");se.addEventListener("click",G=>{let Z=G.target.closest("[data-scope]");Z&&(k=Z.dataset.scope,se.querySelectorAll("[data-scope]").forEach(ne=>ne.classList.toggle("is-active",ne===Z)),m())});let le=I("blockRuleList");le.addEventListener("change",G=>{let Z=G.target.closest(".filter-toggle-cb");if(!Z)return;me(Z.dataset.ruleId,Z.checked);let ne=Z.closest(".admin-block-row"),he=ne?.querySelector(".admin-filter-toggle-dot");he&&(he.classList.toggle("is-on",Z.checked),he.classList.toggle("is-off",!Z.checked)),ne&&(ne.style.opacity=Z.checked?"":"0.45")}),le.addEventListener("click",G=>{let Z=G.target.closest(".filter-delete-btn");if(Z)return X(Z.dataset.ruleId);let ne=G.target.closest(".block-rule-edit");if(ne){let he=O.find($e=>$e.id===ne.dataset.ruleId);he&&!y.has(he.id)&&j(he)}}),re&&re(),re=window.AdminUtils.pollWhileVisible({el:()=>I("filterLiveLog"),intervalMs:4e3,tick:Ee})}function Fe(){let Q=document.getElementById("settings-grid");if(!Q)return;g=null,k="all",u=!1,l+=1,d+=1,Q.insertAdjacentHTML("beforeend",i());let se=document.getElementById("sec-blacklist");Ce(se),C(),be(),a()}let Me=!1;document.addEventListener("admin-route-applied",Q=>{let se=!!(Q.detail&&Q.detail.route==="moderation"&&Q.detail.leaf==="blacklist");se&&!Me&&document.getElementById("blockRuleList")&&a(),Me=se});function Be(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let Q=()=>document.getElementById("settings-grid")&&!document.getElementById("sec-blacklist");new MutationObserver(()=>{Q()&&Fe()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),Q()&&Fe()}window.AdminBlockRules={viewOf:B,typeFor:$,lifetimePayload:w,ACTIONS_FOR_MATCH:F,QUICK:A,refresh:a},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Be):Be()})()});var fn=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(){return`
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
    `}function p(M){var B=ServerI18n.t("fingerprintState_"+M),$="";return M==="blocked"?$=" is-crimson":M==="flagged"?$=" is-amber":M==="active"?$=" is-cyan":$=" is-mute",'<span class="admin-fp-state'+$+'">'+c(B)+"</span>"}function _(M){if(!M)return"\u2014";try{var B=new Date(M*1e3);return B.toLocaleTimeString()}catch{return String(M)}}function N(M){var B=document.getElementById("adminFingerprintTableWrap");if(B){if(!M||M.length===0){B.innerHTML="";var $=window.AdminEmpty.render("audience");$.dataset.emptyKind="fingerprints",B.appendChild($);return}var w='<div class="admin-fp-row admin-fp-row--head"><span>'+c(ServerI18n.t("fingerprintCol_hash"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ip"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ua"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_msgs"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_rate"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_blocked"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_state"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_lastSeen"))+"</span></div>",b=M.map(function(P){var E=P.blocked|0,A=P.hash||"",L=A.slice(0,8);return'<div class="admin-fp-row admin-fp-data" data-fp-hash="'+c(A)+'"><span class="admin-fp-hash admin-identity-fp" title="'+c(A)+'">fp:'+c(L)+'</span><span class="admin-fp-ip admin-identity-ip">'+c(P.ip||"\u2014")+'</span><span class="admin-fp-ua" title="'+c(P.ua||"")+'">'+c(P.ua||"\u2014")+'</span><span class="admin-fp-num">'+(P.msgs|0)+'</span><span class="admin-fp-num">'+(P.rate_per_min|0)+'/m</span><span class="admin-fp-num '+(E>0?"is-crimson":"is-mute")+'">'+E+"</span><span>"+p(P.state||"active")+'</span><span class="admin-fp-ts">'+c(_(P.last_seen))+"</span></div>"}).join("");B.innerHTML=w+b}}async function x(){var M=document.getElementById("adminFingerprintCount");try{var B=await fetch("/admin/fingerprints?limit=100",{method:"GET",credentials:"same-origin"});if(!B.ok)throw new Error("HTTP "+B.status);var $=await B.json(),w=$.records||[];if(N(w),M){var b=$.count||w.length,P=$.flagged!=null?$.flagged:w.filter(function(A){return A.state==="flagged"||A.state==="blocked"}).length;M.textContent=ServerI18n.t("fpCountSummary",{unique:b,flagged:P})}}catch(A){console.error("[admin-fingerprints] fetch failed:",A);var E=document.getElementById("adminFingerprintTableWrap");E&&(E.innerHTML='<span class="hud-pill is-danger">'+c(ServerI18n.t("loadFingerprintsFailed"))+"</span>")}}async function F(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("fpResetTitle"),subtitle:ServerI18n.t("cfmSubResetFingerprints"),severity:"danger",body:ServerI18n.t("fingerprintResetConfirm"),confirmLabel:ServerI18n.t("fpResetConfirm")}))try{var B=await window.csrfFetch("/admin/fingerprints/reset",{method:"POST"});if(B.ok)window.showToast(ServerI18n.t("fingerprintResetOk")),await x();else{var $=await B.json().catch(function(){return{}});window.showToast($.error||ServerI18n.t("fingerprintResetFailed"),!1)}}catch(w){console.error("[admin-fingerprints] reset error:",w),window.showToast(ServerI18n.t("fingerprintResetFailed"),!1)}}function T(){var M=document.getElementById("moderation-grid")||document.getElementById("settings-grid");if(!(!M||document.getElementById("sec-fingerprints"))){M.insertAdjacentHTML("beforeend",v());var B=document.getElementById("adminFingerprintRefreshBtn");B&&B.addEventListener("click",x);var $=document.getElementById("adminFingerprintResetBtn");$&&$.addEventListener("click",F)}}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",T),T(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById("sec-fingerprints"),intervalMs:1e4,tick:x}))})})()});var vn=we(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;let v=(i,r)=>{let m=window.ServerI18n?.t?.(i);return m&&m!==i?m:r||i};document.addEventListener("admin-route-mount",({detail:i})=>{if(i.route!=="widgets"||document.getElementById("sec-widgets"))return;let r=document.getElementById("assets-grid");r&&p(r)});function p(i){let r=document.createElement("div");r.id="sec-widgets",r.className="admin-widgets-page hud-page-stack lg:col-span-2";let m=location.origin+"/overlay";r.dataset.tpl="B",r.innerHTML=`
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
                <code class="admin-ow-url" data-ow-obs-url>${c(m)}</code>
                <button type="button" class="admin-ui-action admin-widget-toolbar-action" data-ow-copy>${c(v("widgetsCopyBtn"))}</button>
              </div>
              <div class="admin-ow-card-meta">
                <span>${c(v("widgetsResolutionHint"))}</span><code>1920 \xD7 1080</code>
              </div>
            </div>
          </aside>
        </div>`,i.appendChild(r);let o=document.getElementById("widget-add"),e=r.querySelector("[data-ow-addmenu]");o.addEventListener("click",n=>{n.stopPropagation(),e.hidden=!e.hidden}),e.addEventListener("click",n=>{let a=n.target.closest("[data-ow-add]")?.dataset.owAdd;a&&(e.hidden=!0,x(a))}),document.addEventListener("click",n=>{!e.hidden&&!n.target.closest(".admin-ui-page-actions")&&(e.hidden=!0)}),document.getElementById("widget-clear-all").addEventListener("click",B),r.querySelector("[data-ow-copy]")?.addEventListener("click",()=>{let n=r.querySelector("[data-ow-obs-url]")?.textContent||"";window.AdminUtils.copyText(n,ServerI18n.t("widgetsToastUrlCopied"))}),N()}async function _(i,r="GET",m=null){let o={method:r,headers:{"Content-Type":"application/json"},credentials:"same-origin"};if(m){let n=document.querySelector('meta[name="csrf-token"]');n&&(o.headers["X-CSRF-Token"]=n.content),o.body=JSON.stringify(m)}return(await fetch("/admin/widgets/"+i,o)).json()}async function N(){try{let i=await _("list");w(i.widgets||[])}catch(i){console.error("[admin-widgets] Load failed:",i)}}async function x(i){let r={scoreboard:{title:"Score",teams:[{name:"Team A",score:0,color:"#38bdf8"},{name:"Team B",score:0,color:"#fbbf24"}],position:"top-left"},ticker:{messages:["Welcome!","Subscribe for updates"],speed:60,position:"bottom-center"},label:{text:"Hello World",fontSize:28,position:"top-right"}};try{await _("create","POST",{type:i,config:r[i]||{}}),N()}catch(m){console.error("[admin-widgets] Create failed:",m)}}async function F(i){let r=ServerI18n.t("widgetDeleteConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteWidget"),severity:"danger",body:r,confirmLabel:ServerI18n.t("widgetsDeleteConfirmBtn")}))try{await _("delete","POST",{id:i}),N()}catch(o){console.error("[admin-widgets] Delete failed:",o)}}async function T(i,r){try{await _("update","POST",{id:i,config:r}),N()}catch(m){console.error("[admin-widgets] Update failed:",m)}}async function M(i,r,m){try{await _("score","POST",{id:i,team_index:r,delta:m}),N()}catch(o){console.error("[admin-widgets] Score update failed:",o)}}async function B(){let i=ServerI18n.t("widgetClearConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsClearTitle"),subtitle:ServerI18n.t("cfmSubClearWidgets"),severity:"danger",body:i,confirmLabel:ServerI18n.t("clearAll")}))try{await _("clear","POST",{}),N()}catch(m){console.error("[admin-widgets] Clear failed:",m)}}let $=["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right","center"];function w(i){let r=document.getElementById("widgets-list");if(r){if(r.innerHTML="",u(i),i.length===0){let m=window.AdminEmpty.renderCustom({icon:"\u2B1A",title:ServerI18n.t("widgetNone"),desc:ServerI18n.t("widgetsEmptyDesc"),actionLabel:ServerI18n.t("widgetsEmptyAction"),action:()=>document.getElementById("widget-add")?.click()});m.dataset.emptyKind="widgets",r.appendChild(m);return}i.forEach(m=>{r.appendChild(L(m))})}}let b={scoreboard:"\u25A6",ticker:"\u224B",label:"\u25AD"};function P(i){return v("widgetPos_"+String(i||"top-left").replace("-","_"),i||"")}function E(i){let r=i.config||{},m="";i.type==="scoreboard"?m=(r.teams||[]).map(e=>`${e.name} ${e.score}`).join(" \xB7 "):i.type==="ticker"?(m=(r.messages||[])[0]||"",m&&(m=`\u300C${m}\u300D`)):i.type==="label"&&(m=r.text?`\u300C${r.text}\u300D`:"");let o=P(i.position);return m?`${m} \xB7 ${o}`:o}function A(i){return i==="scoreboard"?v("widgetScoreboard"):i==="ticker"?v("widgetTicker"):i==="label"?v("widgetLabel"):i}function L(i){let r=document.createElement("div");r.className="admin-widget-card",i.visible!==!1&&r.classList.add("is-on");let m=document.createElement("button");m.type="button",m.className="admin-widget-summary",m.setAttribute("aria-expanded","false"),m.innerHTML='<span class="admin-widget-summary-icon" aria-hidden="true">'+c(b[i.type]||"\u25AB")+'</span><span class="admin-widget-summary-name">'+c(A(i.type))+'</span><span class="admin-widget-summary-text">'+c(E(i))+"</span>"+(i.visible===!1?'<span class="admin-widget-summary-off">'+c(v("widgetHiddenChip"))+"</span>":"")+'<span class="admin-widget-summary-chev" aria-hidden="true">\u203A</span>',r.appendChild(m);let o=document.createElement("div");o.className="admin-widget-card-body",o.hidden=!0,m.addEventListener("click",()=>{o.hidden=!o.hidden,m.setAttribute("aria-expanded",o.hidden?"false":"true"),r.classList.toggle("is-open",!o.hidden)});let e=s(v("widgetPosition"),$,i.position,I=>T(i.id,{position:I}));o.appendChild(e),i.type==="scoreboard"?y(o,i):i.type==="ticker"?d(o,i):i.type==="label"&&l(o,i);let n=document.createElement("div");n.className="admin-widget-card-actions";let a=document.createElement("button");a.type="button",a.className="admin-ui-action admin-widget-card-action",a.textContent=i.visible?v("widgetHide"):v("widgetShow"),a.addEventListener("click",()=>T(i.id,{visible:!i.visible})),n.appendChild(a);let f=document.createElement("button");return f.type="button",f.className="admin-ui-action is-danger admin-widget-card-action",f.textContent=v("remove"),f.addEventListener("click",()=>F(i.id)),n.appendChild(f),o.appendChild(n),r.appendChild(o),r}let O={"top-left":[0,0],"top-center":[1,0],"top-right":[2,0],center:[1,1],"bottom-left":[0,2],"bottom-center":[1,2],"bottom-right":[2,2]};function k(i,r){let m="top-left",o=1/0;for(let[e,[n,a]]of Object.entries(O)){let f=i-n/2,I=r-a/2,C=f*f+I*I;C<o&&(o=C,m=e)}return m}function g(i){let r=i.config||{};return i.type==="scoreboard"?(r.teams||[]).map(m=>`${m.name} ${m.score}`).join("  ")||v("widgetScoreboard"):i.type==="ticker"?(r.messages||[])[0]||v("widgetTicker"):i.type==="label"?r.text||v("widgetLabel"):i.type}function u(i){let r=document.querySelector("[data-ow-stage]");if(r){if(r.innerHTML="",!i.length){r.innerHTML='<span class="admin-ow-stage-empty">'+c(v("widgetsStageEmpty"))+"</span>";return}i.forEach(m=>{let o=document.createElement("div");o.className="admin-ow-box is-"+(m.position||"top-left"),m.visible===!1&&o.classList.add("is-off"),o.dataset.owBox=m.id,o.draggable=!0,o.textContent=g(m),o.title=A(m.type),o.addEventListener("dragend",e=>{let n=r.getBoundingClientRect();if(!n.width||!n.height)return;let a=(e.clientX-n.left)/n.width,f=(e.clientY-n.top)/n.height;if(a<0||a>1||f<0||f>1)return;let I=k(a,f);I!==m.position&&T(m.id,{position:I})}),r.appendChild(o)})}}function y(i,r){let m=r.config||{},o=t(window.ServerI18n?.t?.("widgetScoreboardTitle")||"TITLE",m.title||"",e=>T(r.id,{title:e}));i.appendChild(o),(m.teams||[]).forEach((e,n)=>{let a=document.createElement("div");a.className="admin-widget-team";let f=document.createElement("input");f.type="color",f.value=e.color||"#38bdf8",f.className="admin-widget-team-color",f.addEventListener("change",()=>{let V=[...m.teams];V[n]={...V[n],color:f.value},T(r.id,{teams:V})}),a.appendChild(f);let I=document.createElement("input");I.type="text",I.value=e.name,I.className="admin-widget-input",I.addEventListener("change",()=>{let V=[...m.teams];V[n]={...V[n],name:I.value},T(r.id,{teams:V})}),a.appendChild(I);let C=document.createElement("span");C.className="admin-widget-team-score",C.textContent=e.score,a.appendChild(C);let D=document.createElement("button");D.type="button",D.className="admin-widget-step",D.textContent="\u2212",D.addEventListener("click",()=>M(r.id,n,-1)),a.appendChild(D);let U=document.createElement("button");U.type="button",U.className="admin-widget-step",U.textContent="+",U.addEventListener("click",()=>M(r.id,n,1)),a.appendChild(U),i.appendChild(a)})}function d(i,r){let m=r.config||{},o=document.createElement("div");o.className="admin-widget-row";let e=document.createElement("span");e.className="lbl",e.textContent=window.ServerI18n?.t?.("speed")||"SPEED",o.appendChild(e);let n=document.createElement("input");n.type="range",n.min="10",n.max="200",n.value=m.speed||60,n.style.flex="1",n.addEventListener("change",()=>{T(r.id,{speed:parseInt(n.value)})}),o.appendChild(n);let a=document.createElement("span");a.style.cssText="min-width:38px;font-family:var(--font-mono);font-size:13px;color: var(--color-ink-accent);text-align:right",a.textContent=n.value,n.addEventListener("input",()=>{a.textContent=n.value}),o.appendChild(a),i.appendChild(o);let f=document.createElement("div");f.className="admin-widget-row",f.style.alignItems="flex-start";let I=document.createElement("span");I.className="lbl",I.textContent=window.ServerI18n?.t?.("widgetTickerMessages")||"MESSAGES",f.appendChild(I);let C=document.createElement("textarea");C.className="admin-widget-textarea",C.value=(m.messages||[]).join(`
`),C.rows=3,C.placeholder=ServerI18n.t("widgetTickerPlaceholder"),C.addEventListener("change",()=>{let D=C.value.split(`
`).filter(U=>U.trim());T(r.id,{messages:D})}),f.appendChild(C),i.appendChild(f)}function l(i,r){let m=r.config||{};i.appendChild(t(window.ServerI18n?.t?.("widgetLabelText")||"TEXT",m.text||"",o=>T(r.id,{text:o}))),i.appendChild(t(window.ServerI18n?.t?.("size")||"SIZE",String(m.fontSize||24),o=>T(r.id,{fontSize:parseInt(o)||24}),"number"))}function t(i,r,m,o="text"){let e=document.createElement("div");e.className="admin-widget-row";let n=document.createElement("span");n.className="lbl",n.textContent=i,e.appendChild(n);let a=document.createElement("input");return a.type=o,a.value=r,a.className="admin-widget-input",a.addEventListener("change",()=>m(a.value)),e.appendChild(a),e}function s(i,r,m,o){let e=document.createElement("div");e.className="admin-widget-row";let n=document.createElement("span");n.className="lbl",n.textContent=i,e.appendChild(n);let a=document.createElement("select");return a.className="admin-widget-select",r.forEach(f=>{let I=document.createElement("option");I.value=f,I.textContent=f,f===m&&(I.selected=!0),a.appendChild(I)}),a.addEventListener("change",()=>o(a.value)),e.appendChild(a),e}})})()});var hn=we(()=>{(function(){"use strict";if(!document.body||!document.body.classList.contains("admin-body"))return;let c=["live","polls","moderation","viewer","widgets","effects","assets","system","history","notifications","audience","overlay","about"];function v(){let W=window.ADMIN_ROUTES||{},R={};return c.forEach(h=>{let S=W[h];S&&S.title&&(R[h]={title:S.title})}),R}let p=[{labelKey:"styleThemePacks",route:"viewer/themes",section:"sec-themes"},{labelKey:"cmdkSettingViewerDefaults",route:"viewer/defaults",section:"sec-viewer-config-defaults"},{labelKey:"cmdkSettingViewerTheme",route:"viewer/page",section:"sec-viewer-theme"},{labelKey:"cmdkSettingViewerLimits",route:"viewer/limits",section:"sec-viewer-config-limits"},{labelKey:"overlayLayoutFoldTitle",route:"overlay",section:"sec-overlay-layout"},{labelKey:"cmdkSettingBlacklist",route:"moderation/blacklist",section:"sec-blacklist"},{labelKey:"cmdkSettingRatelimit",route:"moderation/ratelimit",section:"sec-ratelimit"},{labelKey:"cmdkSettingEffects",route:"effects",section:"sec-effects"},{labelKey:"cmdkSettingEffectsMgmt",route:"effects",section:"sec-effects-mgmt"},{labelKey:"adminRouteTitle_security",route:"system/security",section:"admin-security-v2-page"},{labelKey:"adminRouteTitle_backup",route:"system/backup",section:"admin-backup-v2-page"},{labelKey:"adminRouteTitle_integrations",route:"system/integrations",section:"sec-extensions-overview"},{labelKey:"tabExtPlugins",route:"system/plugins",section:"sec-plugins"},{labelKey:"tabExtApiKeys",route:"system/api-tokens",section:"sec-api-tokens-overview"},{labelKey:"adminRouteTitle_firetoken",route:"system/firetoken",section:"sec-firetoken-overview"},{label:"Emoji",route:"assets/emojis",section:"sec-emojis"},{label:"Stickers",route:"assets/stickers",section:"sec-stickers"},{label:"Sounds",route:"assets/sounds",section:"sec-sounds"},{labelKey:"adminRouteTitle_fonts",route:"assets/fonts",section:"sec-fonts"},{labelKey:"tabExtWebhooks",route:"system/webhooks",section:"sec-webhooks"},{labelKey:"tabExtScheduler",route:"system/scheduler",section:"sec-scheduler"},{label:"Fingerprints",route:"moderation/bans",section:"sec-fingerprints"},{labelKey:"cmdkSettingSystemOverview",route:"system",section:"sec-system-overview"}],_=[{id:"actions",labelKey:"cmdkGroupActions",types:["action"]},{id:"pages",labelKey:"cmdkGroupPages",types:["route","setting","theme"]},{id:"messages",labelKey:"cmdkGroupMessages",types:["message","user"]}];function N(){let W=document.querySelector('meta[name="csrf-token"]');return W&&W.content||""}function x(W,R){if(typeof window.csrfFetch=="function")return window.csrfFetch(W,R);let h=Object.assign({credentials:"same-origin"},R||{}),S=new Headers(R&&R.headers||{});return S.set("X-CSRF-Token",N()),h.headers=S,fetch(W,h)}function F(W,R){typeof window.showToast=="function"&&window.showToast(W,R!==!1)}let T=[{id:"restart-effects",labelKey:"cmdkActionReloadEffects",subKey:"adminNavEffects",action:()=>x("/effects/reload",{method:"POST"}).then(W=>F(W.ok?ServerI18n.t("effectsReloadFallback"):ServerI18n.t("cmdkToastEffectsReloadFailed"),W.ok)).catch(()=>F(ServerI18n.t("cmdkToastEffectsReloadFailed"),!1))},{id:"overlay-off",labelKey:"broadcastBigPause",subKey:"adminNavOverlay",action:()=>window.AdminOverlayControl?.setDisplay(!1)},{id:"reset-poll",labelKey:"cmdkActionResetPoll",subKey:"adminNavPolls",action:()=>x("/admin/poll/reset",{method:"POST"}).then(W=>F(W.ok?ServerI18n.t("cmdkToastPollReset"):ServerI18n.t("cmdkToastPollResetFailed"),W.ok)).catch(()=>F(ServerI18n.t("cmdkToastPollResetFailed"),!1))},{id:"clear-history",labelKey:"cmdkActionClearHistory",subKey:"adminNavHistory",action:async()=>{if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("cmdkActionClearHistory"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("cmdkClearHistoryBody"),confirmLabel:ServerI18n.t("cmdkClearHistoryConfirm")}))return x("/admin/history/clear",{method:"POST"}).then(R=>F(R.ok?ServerI18n.t("cmdkToastHistoryCleared"):ServerI18n.t("cmdkToastHistoryClearFailed"),R.ok)).catch(()=>F(ServerI18n.t("cmdkToastHistoryClearFailed"),!1))}},{id:"logout",labelKey:"logout",sub:"",action:()=>fetch("/logout",{method:"POST",credentials:"same-origin"}).finally(()=>location.reload())},{id:"reload-page",labelKey:"cmdkActionReloadPage",sub:"",action:()=>location.reload()}],M=null,B=null,$=null,w="",b=[],P=[],E=0,A=null,L=null,O=null,k=15e3;function g(W){return String(W??"").replace(/[&<>"']/g,R=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[R])}function u(W,R){if(!R)return 0;let h=String(W||"").toLowerCase(),S=R.toLowerCase(),j=0,q=0,K=0,X=0;for(;j<h.length&&q<S.length;)h[j]===S[q]?(q++,X++,K+=2+X):X=0,j++;return q<S.length?-1:(h.startsWith(S)&&(K+=10),K)}function y(){let W=document.createElement("div");W.className="admin-cmdk",W.setAttribute("hidden",""),W.setAttribute("aria-hidden","true"),W.innerHTML=`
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
    `,document.body.appendChild(W),M=W,B=W.querySelector(".admin-cmdk-input"),$=W.querySelector(".admin-cmdk-list"),W.addEventListener("click",R=>{R.target.matches("[data-cmdk-close]")&&V()}),B.addEventListener("input",R=>{w=R.target.value,C()}),B.addEventListener("keydown",d),$.addEventListener("click",R=>{let h=R.target.closest("[data-cmdk-idx]");h&&(E=parseInt(h.dataset.cmdkIdx,10)||0,t())})}function d(W){if(W.key==="Escape"){W.preventDefault(),V();return}if(W.key==="ArrowDown"){W.preventDefault(),l(1);return}if(W.key==="ArrowUp"){W.preventDefault(),l(-1);return}if(W.key==="Enter"){W.preventDefault(),t();return}}function l(W){if(!b.length)return;E=(E+W+b.length)%b.length,D();let R=$.querySelector(`[data-cmdk-idx="${E}"]`);R&&R.scrollIntoView({block:"nearest"})}function t(){let W=b[E];if(W){if(W.type==="route")window.location.hash="#/"+W.route,V();else if(W.type==="setting")window.location.hash="#/"+W.route,setTimeout(()=>window.dispatchEvent(new Event("hashchange")),20),setTimeout(()=>{let R=document.getElementById(W.section);R&&(R.scrollIntoView({behavior:"smooth",block:"start"}),R.tagName==="DETAILS"&&!R.open&&(R.open=!0))},80),V();else if(W.type==="message")window.location.hash="#/live",V();else if(W.type==="user")window.location.hash="#/moderation/bans",setTimeout(()=>{let R=document.getElementById("sec-fingerprints");R&&R.scrollIntoView({behavior:"smooth",block:"start"})},80),V();else if(W.type==="theme"){let R=window.AdminThemes;(R&&R.activate?R.activate(W.id):Promise.resolve({ok:!1})).then(h=>{h.ok?(F(ServerI18n.t("cmdkThemeApplied",{name:W.label}),!0),O=null):F(ServerI18n.t("cmdkThemeApplyFailed"),!1)}).catch(()=>F(ServerI18n.t("cmdkThemeApplyFailed"),!1)),V()}else if(W.type==="action"){try{let R=W.action&&W.action();R&&typeof R.then=="function"&&R.catch(()=>{})}catch{}V()}}}let s={live:"adminNavGroupLive",overlay:"adminNavGroupLive",polls:"adminNavGroupLive",moderation:"adminNavGroupLive",viewer:"adminNavGroupAppearance",effects:"adminNavGroupAppearance",assets:"adminNavGroupAppearance",widgets:"adminNavGroupAppearance",system:"adminNavGroupSystem",history:"adminNavGroupSystem"};function i(W){return Object.entries(v()).map(([R,h])=>{let S=Math.max(u(h.title,W),u(R,W)),j=s[R];return{type:"route",route:R,label:h.title,sub:j?ServerI18n.t(j):"",score:S}}).filter(R=>R.score>=0)}function r(W){let R=v()[W];if(!R)return"";let h="adminRouteTitle_"+W,S=ServerI18n.t(h);return S!==h?S:R.title}function m(W){return p.map(R=>{let h=R.labelKey?ServerI18n.t(R.labelKey):R.label;return{type:"setting",route:R.route,tab:R.tab,section:R.section,label:r(R.route.split("/")[0])?`${r(R.route.split("/")[0])} \u203A ${h}`:h,sub:"",score:u(h,W)}}).filter(R=>R.score>=0)}function o(W){return A?(A.records||[]).map(h=>{let S=h.text||h.message||"",j=h.nickname||h.user||"guest",q=(h.timestamp||"").slice(11,19)||"\u2014",K=(h.fingerprint||h.fp||"").slice(0,8);return{type:"message",label:`${S}  \xB7  @${j}`,sub:K?`${q} \xB7 fp:${K}`:q,score:Math.max(u(S,W),u(j,W))}}).filter(h=>h.score>=0):[]}function e(W){if(!O)return[];let R=O.records||[],h=O.active||"";return R.map(S=>{let j=S.label||S.display_name||S.name||"",q=S.description||ServerI18n.t("cmdkThemeDefaultDesc"),K=S.name===h;return{type:"theme",id:S.name,label:K?ServerI18n.t("cmdkThemeActive",{name:j}):j,sub:q,score:Math.max(u(j,W),u(S.name||"",W),u(q,W))}}).filter(S=>S.score>=0)}function n(W){return T.map(R=>{let h=ServerI18n.t(R.labelKey),S=R.subKey?ServerI18n.t(R.subKey):R.sub;return{type:"action",id:R.id,label:h,sub:S,action:R.action,score:Math.max(u(h,W),u(R.id,W),u(S,W))}}).filter(R=>R.score>=0)}function a(W){return L?(L.records||[]).map(h=>{let S=h.fingerprint||h.fp||h.id||"",j=h.ip||h.last_ip||"",q=h.nickname||"";return{type:"user",label:q?`@${q}  \xB7  ${S.slice(0,12)}\u2026`:`${S.slice(0,12)}\u2026`,sub:`user \xB7 ${j||ServerI18n.t("cmdkIpUnknown")}`,score:Math.max(u(S,W),u(j,W),u(q,W))}}).filter(h=>h.score>=0):[]}async function f(){let W=Date.now(),R=[];(!A||W-A.at>k)&&R.push(fetch("/admin/history?hours=24&limit=50",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{A={at:W,records:h&&h.records||[]}}).catch(()=>{A={at:W,records:[]}})),(!L||W-L.at>k)&&R.push(fetch("/admin/fingerprints?limit=50",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{L={at:W,records:h&&h.records||[]}}).catch(()=>{L={at:W,records:[]}})),(!O||W-O.at>k)&&R.push(fetch("/admin/themes",{credentials:"same-origin"}).then(h=>h.ok?h.json():null).then(h=>{O={at:W,records:h&&h.themes||[],active:h&&h.active||""}}).catch(()=>{O={at:W,records:[],active:""}})),R.length&&await Promise.all(R)}let I={actions:5,pages:5,messages:4};async function C(){await f();let W=w.trim(),R={action:n(W),route:i(W),setting:m(W),theme:e(W),message:o(W),user:a(W)};b=[],P=[],_.forEach(h=>{let S=h.types.reduce((j,q)=>j.concat(R[q]||[]),[]).sort((j,q)=>q.score-j.score).slice(0,I[h.id]||5);S.length&&(P.push({id:h.id,labelKey:h.labelKey,from:b.length,count:S.length}),b=b.concat(S))}),E=0,D()}function D(){if(!b.length){$.innerHTML=`<li class="admin-cmdk-empty">${ServerI18n.t("cmdkEmptyResults")}</li>`;return}let W=[];P.forEach(R=>{W.push(`<li class="admin-cmdk-group" role="presentation">${g(ServerI18n.t(R.labelKey))}</li>`);for(let h=R.from;h<R.from+R.count;h++){let S=b[h],j=h===E;W.push(`
        <li class="admin-cmdk-row ${j?"is-active":""}"
            data-cmdk-idx="${h}" role="option" aria-selected="${j}">
          <span class="admin-cmdk-label">${g(S.label)}</span>
          <span class="admin-cmdk-sub">${g(S.sub||"")}</span>
          <span class="admin-cmdk-shortcut" aria-hidden="true">${j?"\u21B5":""}</span>
        </li>`)}}),$.innerHTML=W.join("")}function U(){M||y(),M.removeAttribute("hidden"),M.setAttribute("aria-hidden","false"),M.classList.add("is-open"),w="",B.value="",C(),setTimeout(()=>B.focus(),20)}function V(){M&&(M.setAttribute("hidden",""),M.setAttribute("aria-hidden","true"),M.classList.remove("is-open"))}function oe(){return!!(M&&!M.hasAttribute("hidden"))}window.AdminCommandPalette={open:U,close:V,isOpen:oe,toggle:()=>oe()?V():U()}})()});var gn=we(()=>{(function(){"use strict";let c="sec-sessions-overview";var v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(t){return String(t).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},p={sessions:[],total:0,exportId:null,exportFormat:"csv",exportPii:!1,loading:!0};function _(t){if(t=Number(t)||0,t<=0)return"\u2014";var s=Math.floor(t/3600),i=Math.floor(t%3600/60),r=t%60;return s>0?s+"h "+i+"m":i>0?i+"m":r+"s"}function N(t){if(!t)return"\u2014";try{var s=typeof t=="number"?new Date(t<1e12?t*1e3:t):new Date(t);return s.toLocaleString(ServerI18n.dateLocale(),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return String(t)}}function x(){return'<div id="'+c+'" class="admin-sessions-page hud-page-stack lg:col-span-2" data-tpl="B"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("adminRouteTitle_sessions")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("sessionsPageNote")+'</p></div><form action="/admin/history/export" method="get" class="admin-ui-card"><label>'+ServerI18n.t("historyExportHours")+' <input class="admin-ui-input" type="number" name="hours" min="1" max="168" value="24" required></label> <select class="admin-ui-input" name="format" aria-label="'+ServerI18n.t("historyFileFormat")+'"><option value="csv">CSV</option><option value="json">JSON</option><option value="srt">SRT</option></select> <button class="admin-ui-action" type="submit">'+ServerI18n.t("backupDownloadBtn")+'</button></form><div class="admin-sessions-table" id="admin-sessions-table-body"></div><div class="admin-sx-export" data-sessions-export hidden></div></div>'}function F(){return'<div class="admin-sessions-th"><span>'+v(ServerI18n.t("sessionsColSession"))+"</span><span>"+v(ServerI18n.t("sessionsColMessages"))+"</span><span>"+v(ServerI18n.t("sessionsColViewers"))+"</span><span>"+v(ServerI18n.t("sessionsLabelDuration"))+"</span><span></span></div>"}function T(t){return t.name||ServerI18n.t("sessionsFallbackName",{id:(t.id||"").slice(0,12)})}function M(){var t=document.getElementById("admin-sessions-table-body");if(t){if(p.loading){window.AdminSkeletons?(t.innerHTML="",t.appendChild(window.AdminSkeletons.listRows({rows:5}))):t.innerHTML='<div class="admin-sessions-loading">'+ServerI18n.t("sessionsLoadingText")+"</div>";return}if(!p.sessions.length){t.innerHTML="";var s=window.AdminEmpty.render("sessions");s.dataset.emptyKind="sessions",t.appendChild(s);return}var i=p.sessions.map(function(r){var m=v(r.id||"");return'<div class="admin-sessions-tr'+(r.is_live?" is-live":"")+'" data-session-id="'+m+'" role="button" tabindex="0"><span class="admin-sessions-td-name">'+(r.is_live?'<span class="admin-sessions-livedot" aria-hidden="true"></span>':"")+v(T(r))+'<span class="admin-sessions-td-sub">'+v(N(r.started_at))+'</span></span><span class="admin-sessions-td-num">'+E(r.msg_count)+'</span><span class="admin-sessions-td-num">'+E(r.viewer_count)+'</span><span class="admin-sessions-td-num">'+v(_(r.duration_s))+'</span><button type="button" class="admin-sessions-export-btn" data-sessions-export-open="'+m+'">'+v(ServerI18n.t("sessionsExportBtn"))+" \u203A</button></div>"}).join("");t.innerHTML=F()+i}}var B=[{id:"csv",labelKey:"sessionsExportFmtCsv"},{id:"json",labelKey:"sessionsExportFmtJson"},{id:"srt",labelKey:"sessionsExportFmtSrt"}];function $(){var t=document.querySelector("[data-sessions-export]");if(t){if(!p.exportId){t.hidden=!0,t.innerHTML="";return}var s=p.sessions.find(function(r){return r.id===p.exportId});if(!s){p.exportId=null,t.hidden=!0,t.innerHTML="";return}var i=B.map(function(r){return'<button type="button" class="admin-sx-export__seg'+(r.id===p.exportFormat?" is-active":"")+'" data-sessions-export-fmt="'+r.id+'" aria-pressed="'+(r.id===p.exportFormat?"true":"false")+'">'+v(ServerI18n.t(r.labelKey))+"</button>"}).join("");t.hidden=!1,t.innerHTML='<div class="admin-sx-export__head"><h3 class="admin-sx-export__title">'+v(ServerI18n.t("sessionsExportTitle",{name:T(s)}))+'</h3><button type="button" class="admin-sx-export__close" data-sessions-export-close aria-label="'+v(ServerI18n.t("close"))+'">\xD7</button></div><div class="admin-sx-export__segs" role="group">'+i+'</div><label class="admin-sx-export__pii"><input type="checkbox" data-sessions-export-pii'+(p.exportPii?" checked":"")+' /><span><span class="admin-sx-export__pii-label">'+v(ServerI18n.t("sessionsExportPii"))+'</span><span class="admin-sx-export__pii-warn">'+v(ServerI18n.t("sessionsExportPiiWarn"))+'</span></span></label><div class="admin-sx-export__actions"><button type="button" class="admin-sx-export__secondary" data-sessions-replay>'+v(ServerI18n.t("sessionsReplayBtn"))+'</button><button type="button" class="admin-sx-export__primary" data-sessions-download>'+v(ServerI18n.t("sessionsDownloadBtn",{fmt:p.exportFormat.toUpperCase()}))+"</button></div>"}}function w(){if(p.exportId){var t="/admin/sessions/"+encodeURIComponent(p.exportId)+"/export?format="+encodeURIComponent(p.exportFormat)+"&include_pii="+(p.exportPii?"1":"0"),s=document.createElement("a");s.href=t,s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}}async function b(){var t=p.exportId;if(t)try{var s=await fetch("/admin/sessions/"+encodeURIComponent(t)+"/export?format=json",{credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status);var i=await s.json(),r=(i.records||[]).slice(0,500);if(!r.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}var m=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:r,speedMultiplier:1})});if(m.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!m.ok)throw new Error("HTTP "+m.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0),window.AdminReplayControls&&window.AdminReplayControls.notifyStarted()}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function P(){M(),$()}function E(t){return t==null||t===""||!isFinite(Number(t))?"\u2014":Number(t).toLocaleString()}function A(t){return t==null||t===""?NaN:typeof t=="number"?t*1e3:Date.parse(t)}function L(t){var s=Date.now(),i=t.filter(function(r){return r._explicit&&r.msg_count!=null}).map(function(r){var m=A(r.started_at),o=r.ended_at==null?s:A(r.ended_at);return[m,isNaN(o)?s:o]}).filter(function(r){return!isNaN(r[0])});return t.filter(function(r){if(r._explicit)return!0;var m=A(r.started_at),o=A(r.ended_at);return isNaN(m)?!0:(isNaN(o)&&(o=m),!i.some(function(e){return m<=e[1]&&o>=e[0]}))})}async function O(){p.loading=!0,M();try{var[t,s]=await Promise.all([fetch("/admin/session/archive?limit=100",{credentials:"same-origin"}),fetch("/admin/sessions?hours=168",{credentials:"same-origin"})]),i=[],r=[];if(t.ok){var m=await t.json();i=Array.isArray(m.sessions)?m.sessions:[],i.forEach(function(C){C._explicit=!0})}if(s.ok){var o=await s.json();r=Array.isArray(o.sessions)?o.sessions:[]}var e=i.slice(),n=new Set(i.map(function(C){return C.id}));r.forEach(function(C){n.has(C.id)||e.push(C)}),e.sort(function(C,D){return(A(D.started_at)||0)-(A(C.started_at)||0)});try{var a=await fetch("/admin/session/current",{credentials:"same-origin"});if(a.ok){var f=await a.json();if(f.status==="live"){var I=Object.assign({},f,{id:f.id,ended_at:null,is_live:!0,msg_count:f.message_count,viewer_count:f.viewer_count,duration_s:f.started_at?Math.max(0,Math.floor(Date.now()/1e3-Number(f.started_at))):null,_explicit:!0});e.unshift(I)}}}catch{}e=L(e),p.sessions=e,p.total=e.length}catch(C){console.error("[admin-sessions] fetch error:",C),p.sessions=[],p.total=0,window.showToast&&window.showToast(ServerI18n.t("sessionsToastLoadFailed",{msg:C.message||""}),!1)}finally{p.loading=!1,P()}}function k(t){t&&(window.location.hash="#/session-detail?id="+encodeURIComponent(t))}function g(t){p.exportId=t,$();var s=document.querySelector("[data-sessions-export]");s&&s.scrollIntoView({block:"nearest"})}function u(){var t=document.getElementById(c);t&&(t.addEventListener("click",function(s){var i=s.target.closest("[data-sessions-export-open]");if(i){s.stopPropagation(),g(i.dataset.sessionsExportOpen);return}if(s.target.closest("[data-sessions-export-close]")){p.exportId=null,$();return}var r=s.target.closest("[data-sessions-export-fmt]");if(r){p.exportFormat=r.dataset.sessionsExportFmt,$();return}if(s.target.closest("[data-sessions-replay]")){b();return}if(s.target.closest("[data-sessions-download]")){w();return}var m=s.target.closest(".admin-sessions-tr");m&&k(m.dataset.sessionId||null)}),t.addEventListener("change",function(s){var i=s.target.closest("[data-sessions-export-pii]");i&&(p.exportPii=!!i.checked)}),t.addEventListener("keydown",function(s){if(!(s.key!=="Enter"&&s.key!==" ")){var i=s.target.closest(".admin-sessions-tr");i&&(s.preventDefault(),k(i.dataset.sessionId||null))}}))}function y(){let t=document.getElementById(c);if(!t)return;let s=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf==="sessions";t.style.display=s?"":"none",s&&!t.dataset.active&&O(),t.dataset.active=s?"1":""}function d(){let t=document.getElementById("settings-grid");!t||document.getElementById(c)||(t.insertAdjacentHTML("beforeend",x()),u(),y())}function l(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",d),document.addEventListener("admin-route-applied",y),d())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",l):l()})()});var bn=we(()=>{(function(){"use strict";let c="sec-session-detail-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(R){return String(R).replace(/[&<>"']/g,function(h){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[h]})},p={sessionId:null,session:null,records:[],density:[],loading:!1,error:null,msgQuery:"",msgFilter:"all",annotations:[],activeAnnId:null,hoverTsMs:null},_=!1,N={highlight:{icon:"\u2605",color:"var(--color-primary)",label:"HIGHLIGHT",shape:"star"},vote:{icon:"\u22B7",color:"var(--hud-amber)",label:"VOTE",shape:"circle"},note:{icon:"\u25CF",color:"var(--color-text-muted)",label:"NOTE",shape:"circle"},warning:{icon:"!",color:"var(--hud-crimson)",label:"WARNING",shape:"square"}};function x(){let R=window.location.hash||"",h=R.indexOf("?");if(h===-1)return null;let S=R.slice(h+1);return new URLSearchParams(S).get("id")||null}function F(R){if(!R)return"\u2014";try{let h=new Date(typeof R=="number"&&R<1e12?R*1e3:R);if(isNaN(h.getTime()))return String(R);let S=j=>String(j).padStart(2,"0");return`${h.getFullYear()}-${S(h.getMonth()+1)}-${S(h.getDate())} ${S(h.getHours())}:${S(h.getMinutes())}:${S(h.getSeconds())}`}catch{return String(R)}}function T(R){if(!R||R<0)return"\u2014";let h=Math.round(Number(R)),S=Math.floor(h/3600),j=Math.floor(h%3600/60),q=h%60;return S>0?`${S}h ${j}m ${q}s`:j>0?`${j}m ${q}s`:`${q}s`}function M(R,h){if(!R||!h)return"";try{let S=Math.max(0,Math.round((new Date(R)-new Date(h))/1e3)),j=Math.floor(S/60),q=S%60;return`+${String(j).padStart(2,"0")}:${String(q).padStart(2,"0")}`}catch{return""}}function B(R){let h=Number(R);return isNaN(h)?"\u2014":h.toLocaleString()}function $(R){if(!R)return"#64748b";let h=0;for(let j=0;j<R.length;j++)h=h*31+R.charCodeAt(j)>>>0;return`hsl(${h%360}, 60%, 60%)`}function w(){return`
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
    `}async function b(R){if(!R){k(ServerI18n.t("sessionDetailErrMissingId"));return}O(!0);try{let h=await fetch(`/admin/sessions/${encodeURIComponent(R)}`,{credentials:"same-origin"});if(h.status===404&&(h=await fetch(`/admin/session/archive/${encodeURIComponent(R)}`,{credentials:"same-origin"})),!h.ok)throw new Error(`HTTP ${h.status}`);let S=await h.json();p.session=S.session||null,p.records=S.records||[],p.density=S.density||[],O(!1),t(),P()}catch(h){O(!1),k(ServerI18n.t("sessionDetailErrLoadFailed",{msg:h.message||ServerI18n.t("sessionDetailUnknownError")}))}}async function P(){if(p.sessionId)try{let R=await fetch(`/admin/replay/annotations?session_id=${encodeURIComponent(p.sessionId)}`,{credentials:"same-origin"});if(!R.ok)return;let h=await R.json();p.annotations=Array.isArray(h.annotations)?h.annotations:[],e()}catch{}}function E(){let R=p.session;if(!R)return 0;if(R.duration_s)return Math.round(R.duration_s*1e3);if(R.duration)return Math.round(R.duration*1e3);let h=R.started_at||R.start_time,S=R.ended_at||R.end_time;if(h&&S)try{return Math.max(0,new Date(S)-new Date(h))}catch{return 0}return p.density&&p.density.length?p.density.length*60*1e3:0}function A(R){let h=Date.parse(R||0);if(Number.isNaN(h))return"\u2014";let S=new Date(h),j=q=>String(q).padStart(2,"0");return`${j(S.getHours())}:${j(S.getMinutes())}:${j(S.getSeconds())}`}function L(R){let h=Math.floor(R/1e3),S=Math.floor(h/3600),j=Math.floor(h%3600/60),q=h%60,K=X=>String(X).padStart(2,"0");return S>0?`${K(S)}:${K(j)}:${K(q)}`:`${K(j)}:${K(q)}`}function O(R){p.loading=R;let h=document.querySelector("[data-sd-loading]"),S=document.querySelector("[data-sd-error]");h&&(h.hidden=!R),S&&R&&(S.hidden=!0);let j=document.querySelector("[data-sd-timeline-wrap]");if(j&&window.AdminSkeletons){let q=j.querySelector("[data-sd-timeline-skel]");R?(j.hidden=!1,q||(q=window.AdminSkeletons.chart(),q.setAttribute("data-sd-timeline-skel","1"),j.appendChild(q))):q&&q.remove()}}function k(R){p.error=R;let h=document.querySelector("[data-sd-error]"),S=document.querySelector("[data-sd-error-msg]");h&&(h.hidden=!1),S&&(S.textContent=R),["data-sd-session-header","data-sd-kpis","data-sd-timeline-wrap","data-sd-msgs-wrap"].forEach(function(j){let q=document.querySelector(`[${j}]`);q&&(q.hidden=!0)})}function g(){return(p.session&&Array.isArray(p.session.questions)?p.session.questions.slice():[]).sort(function(h,S){return(S.votes||0)+(S.copies||0)-((h.votes||0)+(h.copies||0))})}function u(){let R=p.session||{},h=Array.isArray(R.polls)?R.polls:[],S=document.querySelector("[data-sd-polls]"),j=document.querySelector("[data-sd-polls-list]");S&&j&&(S.hidden=h.length===0,j.innerHTML=h.map(function(ie){return(ie.questions||[]).map(function(ce){let me=ce.total_votes||0,Te=Math.max.apply(null,(ce.options||[]).map(function(Ie){return Ie.count||0}).concat([0]));return'<div class="admin-sd-poll"><div class="admin-sd-poll-q">'+v(ce.text||"")+'<span class="admin-sd-poll-total">'+v(ServerI18n.t("sessionDetailPollVotes",{n:me}))+"</span></div>"+(ce.options||[]).map(function(Ie){let Le=me?Math.round((Ie.count||0)*100/me):0;return'<div class="admin-sd-poll-opt'+(me&&(Ie.count||0)===Te?" is-lead":"")+'"><span class="admin-sd-poll-key">'+v(Ie.key||"")+'</span><span class="admin-sd-poll-text">'+v(Ie.text||"")+'</span><span class="admin-sd-poll-bar" aria-hidden="true"><span style="width:'+Le+'%"></span></span><span class="admin-sd-poll-num">'+(Ie.count||0)+'<span class="admin-sd-poll-pct">'+Le+"%</span></span></div>"}).join("")+"</div>"}).join("")}).join(""));let q=g(),K=document.querySelector("[data-sd-questions]"),X=document.querySelector("[data-sd-questions-list]"),ee=document.querySelector("[data-sd-questions-title]");K&&X&&(K.hidden=q.length===0,ee&&(ee.textContent=ServerI18n.t("sessionDetailQuestionsTitle",{n:q.length})),X.innerHTML=q.map(function(ie){let ce=[ServerI18n.t("sessionDetailQuestionAsked",{n:ie.copies||1})];return ie.votes&&ce.push(ServerI18n.t("sessionDetailQuestionVotes",{n:ie.votes})),ie.state==="answered"&&ce.push(ServerI18n.t("sessionDetailQuestionAnswered")),'<li class="admin-sd-qa'+(ie.state==="answered"?" is-answered":"")+'"><span class="admin-sd-qa-text">'+v(ie.text||"")+'</span><span class="admin-sd-qa-meta">'+ce.map(function(me){return"<span>"+v(me)+"</span>"}).join("")+"</span></li>"}).join(""))}function y(R,h){let S=window.AdminUtils&&window.AdminUtils.csvCell||function(K){let X=String(K??"");return/[",\n]/.test(X)?'"'+X.replace(/"/g,'""')+'"':X},j="\uFEFF"+h.map(function(K){return K.map(S).join(",")}).join(`
`),q=document.createElement("a");q.href=URL.createObjectURL(new Blob([j],{type:"text/csv;charset=utf-8"})),q.download=R,document.body.appendChild(q),q.click(),q.remove(),setTimeout(function(){URL.revokeObjectURL(q.href)},1e3)}function d(){let R=p.session||{},h=[["poll","question","key","option","votes","percent"]];(R.polls||[]).forEach(function(S,j){(S.questions||[]).forEach(function(q){(q.options||[]).forEach(function(K){let X=q.total_votes?Math.round((K.count||0)*100/q.total_votes):0;h.push([j+1,q.text,K.key,K.text,K.count||0,X])})})}),y((R.id||"session")+"-polls.csv",h)}function l(){let R=p.session||{},h=[["question","asked","upvotes","state","source"]];g().forEach(function(S){h.push([S.text,S.copies||1,S.votes||0,S.state||"",S.source||""])}),y((R.id||"session")+"-questions.csv",h)}function t(){s(),i(),u(),r(),o(),e();let R=document.querySelector("[data-sd-error]");R&&(R.hidden=!0)}function s(){let R=p.session,h=document.querySelector("[data-sd-session-header]");if(!h)return;h.hidden=!1;let S=document.querySelector("[data-sd-session-id]"),j=document.querySelector("[data-sd-meta-start]"),q=document.querySelector("[data-sd-meta-duration]"),K=document.querySelector("[data-sd-title]"),X=R&&(R.session_id||R.id)||p.sessionId||"\u2014";S&&(S.textContent=R&&R.name||X),j&&(j.textContent=F(R&&(R.started_at||R.start_time))),q&&(q.textContent=T(R&&(R.duration_s||R.duration))),K&&(K.textContent=ServerI18n.t("sessionDetailTitleWithId",{id:String(X).slice(-8)}))}function i(){let R=p.session;if(!R)return;let h=document.querySelector("[data-sd-kpis]");h&&(h.hidden=!1);let S=function(X,ee,ie){let ce=document.querySelector(`[data-sd-stat="${X}"]`);ce&&(ce.textContent=ee);let me=document.querySelector(`[data-sd-stat-sub="${X}"]`);me&&(me.textContent=ie||"")};S("msg_count",B(R.msg_count)),S("viewer_count",B(R.viewer_count));let j=Array.isArray(p.density)?p.density:[];if(j.length){let X=0,ee=0;j.forEach(function(me,Te){me>X&&(X=me,ee=Te)});let ie=Date.parse(R.started_at||R.start_time||0),ce="";if(!Number.isNaN(ie)){let me=new Date(ie+ee*6e4),Te=Ie=>String(Ie).padStart(2,"0");ce=`${Te(me.getHours())}:${Te(me.getMinutes())}`}S("peak",B(X),ce)}else S("peak","\u2014","");let q=Number(R.blocked_count)||0;S("blocked",B(q));let K=document.querySelector("[data-sd-blocked-btn]");K&&(K.textContent=ServerI18n.t("sessionDetailStatBlocked")+(q?" "+q:""),K.disabled=q===0)}function r(){let R=document.querySelector("[data-sd-timeline-wrap]"),h=document.querySelector("[data-sd-timeline]"),S=document.querySelector("[data-sd-timeline-axis]"),j=document.querySelector("[data-sd-peak-label]");if(!R||!h||!S)return;let q=p.density;if(!q||q.length===0){R.hidden=!0;return}R.hidden=!1;let K=Math.max(1,...q),X=0;q.forEach(function(Ie,Le){Ie>q[X]&&(X=Le)});let ee=q.map(function(Ie,Le){let Y=Math.max(2,Math.round(Ie/K*100));return`<div class="admin-sd-bar${Le===X?" is-peak":""}" style="height:${Y}%" title="${ServerI18n.t("sessionDetailBarTitle",{count:Ie,minute:Le+1})}" aria-label="${ServerI18n.t("sessionDetailBarAriaLabel",{count:Ie})}"></div>`}).join("");h.innerHTML=ee;let ie=p.session,ce=F(ie&&(ie.started_at||ie.start_time)).slice(11,16)||"00:00",me=F(ie&&(ie.ended_at||ie.end_time)).slice(11,16)||"",Te=q.length>2?`+${Math.round(q.length/2)}min`:"";S.innerHTML=`
      <span class="admin-sd-axis-label">${v(ce)}</span>
      <span class="admin-sd-axis-label" style="text-align:center">${v(Te)}</span>
      <span class="admin-sd-axis-label" style="text-align:right">${v(me)}</span>
    `,j&&(j.textContent=ServerI18n.t("sessionDetailPeakLabel",{count:q[X],minute:X}))}function m(){let R=(p.msgQuery||"").trim().toLowerCase();return p.records.filter(function(h){let S=(h.status||"shown")==="blocked";return p.msgFilter==="blocked"&&!S?!1:R?String(h.text||"").toLowerCase().indexOf(R)!==-1||String(h.nickname||"").toLowerCase().indexOf(R)!==-1:!0})}function o(){let R=document.querySelector("[data-sd-msgs-wrap]"),h=document.querySelector("[data-sd-msgs-list]");if(!R||!h)return;if(!p.records.length){R.hidden=!0;return}R.hidden=!1;let S=m().slice(0,300);if(!S.length){h.innerHTML='<div class="admin-sd-msgs-empty">'+v(ServerI18n.t("sessionDetailNoMatch"))+"</div>";return}h.innerHTML=S.map(function(j){let q=(j.status||"shown")==="blocked",K=$(j.fingerprint||j.fp||""),X=A(j.timestamp||j.created_at),ee=String(j.nickname||"").trim();return`
        <div class="admin-sd-msg-row${q?" is-blocked":""}">
          <span class="admin-sd-msg-time">${v(X)}</span>
          <span class="admin-sd-msg-dot" style="background:${K}" aria-hidden="true"></span>
          <span class="admin-sd-msg-text">${v(j.text||"")}</span>
          <span class="admin-sd-msg-status">
            ${v(ServerI18n.t("deliveryStatus_"+(j.status||"shown")))}
            ${j.delivery_reason?`<span class="admin-sd-msg-rule">${v(ServerI18n.t("deliveryReason_"+j.delivery_reason))}</span>`:""}
            ${q&&j.blockedBy?`<span class="admin-sd-msg-rule">${v(ServerI18n.t("sessionDetailBlockedBy",{rule:j.blockedBy}))}</span>`:""}
          </span>
          <span class="admin-sd-msg-nick">${v(ee||ServerI18n.t("audienceAnonymous"))}</span>
        </div>`}).join("")}function e(){let R=p.annotations||[],h=E(),S=document.querySelector("[data-sd-ann-count]");S&&(S.textContent=R.length?`${R.length} ANNOTATIONS`:"");let j=document.querySelector("[data-sd-ann-head]");j&&(j.textContent=R.length?`ANNOTATIONS \xB7 ${R.length}`:"ANNOTATIONS");let q=document.querySelector("[data-sd-ann-layer]");q&&(!h||R.length===0?q.innerHTML="":q.innerHTML=R.map(function(ee){let ie=N[ee.label]||N.note,ce=Math.min(100,Math.max(0,ee.ts_ms/h*100)),me=ee.id===p.activeAnnId;return`
            <button type="button"
              class="admin-sd-ann-marker is-shape-${ie.shape}${me?" is-active":""}"
              data-sd-ann-marker="${v(ee.id)}"
              style="left:${ce.toFixed(2)}%;--ann-color:${ie.color}"
              title="${v(ie.label)} \xB7 ${L(ee.ts_ms)}"
              aria-label="${v(ie.label)} at ${L(ee.ts_ms)}: ${v(ee.note||"")}">
              ${ie.shape==="square"?'<span class="admin-sd-ann-marker-glyph">!</span>':""}
              ${me?`<span class="admin-sd-ann-tip"><span style="color:${ie.color}">${ie.icon}</span> ${v((ee.note||"").slice(0,40))}${(ee.note||"").length>40?"\u2026":""}</span>`:""}
            </button>`}).join(""));let K=document.querySelector("[data-sd-ann-legend]");K&&(K.innerHTML=Object.keys(N).map(function(ee){let ie=N[ee],ce=ie.shape==="square"?"2px":ie.shape==="star"?"0":"50%";return`<span class="admin-sd-ann-legend-item">
          <span class="admin-sd-ann-legend-dot" style="background:${ie.color};border-radius:${ce}"></span>
          <span class="admin-sd-ann-legend-label">${ie.label}</span>
        </span>`}).join(""));let X=document.querySelector("[data-sd-ann-list]");if(X){if(R.length===0){X.innerHTML="";let ee=window.AdminEmpty.renderCustom({icon:"\u25C6",title:ServerI18n.t("sessionDetailAnnEmptyTitle"),desc:ServerI18n.t("sessionDetailAnnEmptyDesc")});ee.dataset.emptyKind="session-annotations",X.appendChild(ee);return}X.innerHTML=R.map(function(ee){let ie=N[ee.label]||N.note,ce=ee.id===p.activeAnnId,Te=(ee.note||"").length>80?(ee.note||"").slice(0,80)+"\u2026":ee.note||"";return`
        <div class="admin-sd-ann-row${ce?" is-active":""}" data-sd-ann-row="${v(ee.id)}">
          <span class="admin-sd-ann-ts" style="color:${ie.color}">${L(ee.ts_ms)}</span>
          <span class="admin-sd-ann-chip" style="--ann-color:${ie.color}">${ie.icon} ${ie.label}</span>
          <span class="admin-sd-ann-note">${v(Te)}</span>
          <button type="button" class="admin-sd-ann-del" data-sd-ann-del="${v(ee.id)}" aria-label="${ServerI18n.t("sessionDetailAnnDeleteAria")}" title="${ServerI18n.t("sessionDetailAnnDeleteTitle")}">\u{1F5D1}</button>
        </div>`}).join("")}}function n(R){if(!p.sessionId)return;let h=window.HudConfirm;if(!h){let ie=window.prompt(ServerI18n.t("sessionDetailPromptFallback",{time:L(R)}),"");ie!=null&&ie.trim()&&a(R,"note",ie.trim());return}let j="highlight",q="",K=document.createElement("div");K.className="admin-sd-ann-modal-body",K.innerHTML=`
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlTime")}</div>
        <div class="admin-sd-ann-modal-time">${L(R)}</div>
        <div class="admin-sd-ann-modal-hint">${ServerI18n.t("sdAnnPrefilled")}</div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlLabel")}</div>
        <div class="admin-sd-ann-modal-labels" data-ann-modal-labels>
          ${Object.keys(N).map(function(ie){let ce=N[ie];return`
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
      </div>`,K.addEventListener("click",function(ie){let ce=ie.target.closest("[data-ann-label]");ce&&(j=ce.dataset.annLabel,K.querySelectorAll(".admin-sd-ann-modal-lbl").forEach(function(me){me.classList.toggle("is-active",me===ce)}))});let X=K.querySelector("[data-ann-modal-note]"),ee=K.querySelector("[data-ann-modal-counter]");X.addEventListener("input",function(){q=X.value,ee.textContent=`${q.length} / 280`}),setTimeout(function(){X&&X.focus()},50),h.open({icon:"\u25C6",title:ServerI18n.t("sessionDetailAddAnnotationModalTitle"),subtitle:ServerI18n.t("cfmSubAddAnnotation"),severity:"info",confirmLabel:ServerI18n.t("sessionDetailConfirmAdd"),cancelLabel:ServerI18n.t("cancel"),body:K,width:460}).then(function(ie){ie&&a(R,j,X.value.trim())})}async function a(R,h,S){if(p.sessionId)try{let j=await(window.csrfFetch||fetch)("/admin/replay/annotations",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({session_id:p.sessionId,ts_ms:Math.max(0,Math.round(R)),label:h||"note",note:S||""})});if(!j.ok)throw new Error(`HTTP ${j.status}`);let q=await j.json();q.annotation&&(p.annotations.push(q.annotation),p.annotations.sort(function(K,X){return K.ts_ms-X.ts_ms}),p.activeAnnId=q.annotation.id,e(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastAdded"),!0))}catch(j){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrAddFailed",{msg:j.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}async function f(R){if(R)try{let h=await(window.csrfFetch||fetch)(`/admin/replay/annotations/${encodeURIComponent(R)}`,{method:"DELETE",credentials:"same-origin"});if(!h.ok)throw new Error(`HTTP ${h.status}`);p.annotations=p.annotations.filter(function(S){return S.id!==R}),p.activeAnnId===R&&(p.activeAnnId=null),e(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastDeleted"),!0)}catch(h){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrDeleteFailed",{msg:h.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}function I(R){let h=document.querySelector("[data-sd-timeline-inner]"),S=document.querySelector("[data-sd-ann-hover]");if(!h||!S)return;let j=h.getBoundingClientRect();if(!j.width)return;let q=R.clientX-j.left,K=Math.min(1,Math.max(0,q/j.width)),X=E();if(!X){S.hidden=!0;return}let ee=Math.round(K*X);p.hoverTsMs=ee,S.hidden=!1,S.style.left=`${(K*100).toFixed(2)}%`,S.textContent=ServerI18n.t("sessionDetailHoverAddCta",{time:L(ee)})}function C(){let R=document.querySelector("[data-sd-ann-hover]");R&&(R.hidden=!0),p.hoverTsMs=null}function D(R){if(R.target.closest("[data-sd-ann-marker]"))return;let h=document.querySelector("[data-sd-timeline-inner]");if(!h)return;let S=h.getBoundingClientRect();if(!S.width)return;let j=R.clientX-S.left,q=Math.min(1,Math.max(0,j/S.width)),K=E();K&&n(Math.round(q*K))}async function U(){if(p.sessionId)try{let R=p.records.slice(0,500);if(!R.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}let h=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:R,speedMultiplier:1})});if(h.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!h.ok)throw new Error("HTTP "+h.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function V(R,h){if(R==="export-polls")d();else if(R==="export-questions")l();else if(R==="back")window.location.hash="#/history/sessions";else if(R==="retry")p.sessionId&&b(p.sessionId);else if(R==="export"){if(!p.sessionId)return;let S=document.createElement("a");S.href="/admin/sessions/"+encodeURIComponent(p.sessionId)+"/export?format=csv",S.rel="noopener",document.body.appendChild(S),S.click(),S.remove()}else if(R==="replay")U();else if(R==="add-annotation"){let S=E(),j=p.hoverTsMs!=null?p.hoverTsMs:Math.round(S/2);n(j)}}function oe(){if((window.location.hash||"").indexOf("/session-detail")===-1)return;let h=x();if(!h){p.sessionId=null,k(ServerI18n.t("sessionDetailErrNoSessionSelected"));return}p.sessionId=h,b(h)}function W(){let R=document.getElementById("settings-grid");if(!R)return;let h=document.getElementById(c);h||(R.insertAdjacentHTML("beforeend",w()),h=document.getElementById(c),e()),h&&h.dataset.sdBound!=="1"&&(h.dataset.sdBound="1",h.addEventListener("click",function(S){let j=S.target.closest("[data-sd-ann-del]");if(j){S.stopPropagation(),f(j.dataset.sdAnnDel);return}let q=S.target.closest("[data-sd-ann-marker]");if(q){S.stopPropagation(),p.activeAnnId=q.dataset.sdAnnMarker,e();let ce=document.querySelector(`[data-sd-ann-row="${p.activeAnnId}"]`);ce&&ce.scrollIntoView&&ce.scrollIntoView({block:"nearest",behavior:"smooth"});return}let K=S.target.closest("[data-sd-ann-row]");if(K){p.activeAnnId=K.dataset.sdAnnRow,e();return}if(S.target.closest("[data-sd-timeline-inner]")){D(S);return}let ee=S.target.closest("[data-sd-action]");if(ee){S.preventDefault(),V(ee.dataset.sdAction,ee);return}let ie=S.target.closest("[data-sd-filter]");ie&&(p.msgFilter=ie.dataset.sdFilter,h.querySelectorAll("[data-sd-filter]").forEach(function(ce){ce.classList.toggle("is-active",ce===ie)}),o())}),h.addEventListener("input",function(S){let j=S.target.closest("[data-sd-search]");j&&(p.msgQuery=j.value||"",o())}),h.addEventListener("mousemove",function(S){S.target.closest("[data-sd-timeline-inner]")&&I(S)}),h.addEventListener("mouseleave",function(S){S.target.closest&&S.target.closest("[data-sd-timeline-inner]")&&C()},!0)),p.sessionId=x(),p.sessionId?b(p.sessionId):k(ServerI18n.t("sessionDetailErrNoSessionSelected")),_||(_=!0,window.addEventListener("hashchange",oe))}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&(window.location.hash||"").indexOf("/session-detail")!==-1&&W()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});let h=window.location.hash||"";document.getElementById("settings-grid")&&!document.getElementById(c)&&h.indexOf("/session-detail")!==-1&&W(),window.addEventListener("admin-route-changed",function(S){(S&&S.detail&&S.detail.route)==="session-detail"&&W()}),window.addEventListener("hashchange",function(){(window.location.hash||"").indexOf("/session-detail")!==-1&&W()})})})()});var wn=we(()=>{(function(){"use strict";let c="sec-search-overview";var v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(l){return String(l).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},p=20,_={query:"",scope:"session",blockedOnly:!1,who:"",shown:p,results:[],total:0,loading:!1,searched:!1},N=0;function x(){return'<div id="'+c+'" class="admin-search-page hud-page-stack lg:col-span-2"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("searchPageTitle")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("searchPageNote")+'</p></div><div class="admin-search-bar"><input id="admin-search-input" type="search" class="admin-ui-input admin-search-input" placeholder="'+v(ServerI18n.t("searchInputPlaceholder"))+'" autocomplete="off" spellcheck="false" /><span id="admin-search-count" class="admin-search-count"></span></div><div class="admin-search-filters"><button type="button" class="admin-ui-chip admin-search-chip is-active" data-search-scope="session">'+v(ServerI18n.t("searchScopeSession"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-scope="all">'+v(ServerI18n.t("searchScopeAll"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-blocked>'+v(ServerI18n.t("searchOnlyBlocked"))+'</button><select class="admin-ui-select admin-search-who" data-search-who aria-label="'+v(ServerI18n.t("searchWhoAria"))+'"><option value="">'+v(ServerI18n.t("searchWhoAnyone"))+'</option></select><span class="admin-ui-spacer"></span><button type="button" id="admin-search-export-btn" class="admin-ui-action" hidden>'+v(ServerI18n.t("searchExportCsv"))+'</button></div><div id="admin-search-results" class="admin-search-results"><div id="admin-search-empty-state" class="admin-search-empty">'+v(ServerI18n.t("searchPromptStart"))+"</div></div></div>"}function F(l){if(!l)return 200;for(var t=0,s=0;s<Math.min(l.length,6);s++)t=t*31+l.charCodeAt(s)&65535;return t%360}function T(l,t){if(!t||!l)return v(l||"");var s=v(l),i=v(t);try{var r=new RegExp("("+i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return s.replace(r,'<mark class="admin-search-hit">$1</mark>')}catch{return s}}function M(l){if(!l)return"\u2014";try{var t=new Date(l);return t.toLocaleString(ServerI18n.dateLocale(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return l}}function B(){var l=_.results;return _.blockedOnly&&(l=l.filter(function(t){return(t.status||"shown")==="blocked"})),_.who&&(l=l.filter(function(t){return(t.nickname||"")===_.who})),l}function $(){var l=document.getElementById("admin-search-count");if(l){if(!_.searched||!_.query.trim()){l.textContent="";return}l.textContent=ServerI18n.t("searchResultCount",{n:B().length})}}function w(){var l=document.querySelector("[data-search-who]");if(l){var t=[];_.results.forEach(function(i){var r=(i.nickname||"").trim();r&&t.indexOf(r)===-1&&t.push(r)}),t.sort();var s=_.who;l.innerHTML='<option value="">'+v(ServerI18n.t("searchWhoAnyone"))+"</option>"+t.map(function(i){return'<option value="'+v(i)+'"'+(i===s?" selected":"")+">"+v(i)+"</option>"}).join("")}}function b(){var l=document.getElementById("admin-search-results"),t=document.getElementById("admin-search-empty-state"),s=document.getElementById("admin-search-export-btn");if(l){l.querySelectorAll(".admin-search-row, .admin-search-more").forEach(function(n){n.remove()});var i=function(n){t&&(t.style.display="block",t.textContent=n),s&&(s.hidden=!0)};if(_.loading)return i(ServerI18n.t("searchSearching"));if(!_.searched)return i(ServerI18n.t("searchPromptStart"));var r=B();if(r.length===0)return i(ServerI18n.t("searchNoMatch"));t&&(t.style.display="none"),s&&(s.hidden=!1);var m=Math.min(r.length,_.shown),o=document.createDocumentFragment();if(r.slice(0,m).forEach(function(n){var a=document.createElement("div");a.className="admin-search-row",a.innerHTML='<span class="admin-search-row__ts">'+v(M(n.timestamp))+'</span><span class="admin-search-row__text">'+T(n.text||"",_.query)+'</span><span class="admin-search-row__nick">'+v((n.nickname||"").trim()||ServerI18n.t("audienceAnonymous"))+'<span class="admin-search-row__delivery">'+v(ServerI18n.t("deliveryStatus_"+(n.status||"shown")))+(n.delivery_reason?"<br>"+v(ServerI18n.t("deliveryReason_"+n.delivery_reason)):"")+"</span></span>",o.appendChild(a)}),l.appendChild(o),r.length>m){var e=document.createElement("button");e.type="button",e.className="admin-search-more",e.dataset.searchMore="1",e.textContent=ServerI18n.t("searchMoreLeft",{n:r.length-m}),l.appendChild(e)}}}function P(){$(),w(),b()}async function E(){var l=_.query.trim();if(!l){_.loading=!1,_.searched=!1,_.results=[],_.total=0,P();return}_.loading=!0,P();try{var t="/admin/search?q="+encodeURIComponent(l);if(_.scope==="session"){var s=await L();s&&(t+="&since="+encodeURIComponent(s))}var i=Date.now(),r=await fetch(t,{credentials:"same-origin"}),m=Date.now()-i;if(!r.ok)throw new Error("HTTP "+r.status);var o=await r.json();_.results=Array.isArray(o.results)?o.results:[],_.total=typeof o.total=="number"?o.total:_.results.length,_.shown=p}catch(e){console.error("[admin-search] fetch error:",e),_.results=[],_.total=0,window.showToast&&window.showToast(ServerI18n.t("searchToastFailed",{msg:e.message||""}),!1)}finally{_.loading=!1,_.searched=!0,P()}}var A=null;async function L(){if(A!==null)return A;try{var l=await fetch("/admin/session/current",{credentials:"same-origin"});if(l.ok){var t=await l.json();if(t.status==="live"&&t.started_at)return A=new Date(t.started_at*1e3).toISOString(),A}}catch{}return A="",""}function O(){clearTimeout(N),N=setTimeout(E,300)}function k(){if(_.results.length){var l=[["nickname","fingerprint","timestamp","status","text","delivery_reason"].join(",")];_.results.forEach(function(r){var m=[r.nickname||"",r.fingerprint||"",r.timestamp||"",r.status||"",r.text||"",r.delivery_reason||""].map(function(o){return'"'+window.AdminUtils.csvSafeText(o).replace(/"/g,'""')+'"'});l.push(m.join(","))});var t=new Blob(["\uFEFF"+l.join(`
`)],{type:"text/csv;charset=utf-8"}),s=URL.createObjectURL(t),i=document.createElement("a");i.href=s,i.download="danmu-search-"+(_.query||"export")+".csv",document.body.appendChild(i),i.click(),document.body.removeChild(i),URL.revokeObjectURL(s)}}function g(){var l=document.getElementById(c);if(l){var t=document.getElementById("admin-search-input");t&&(t.addEventListener("input",function(){_.query=t.value,O()}),t.addEventListener("keydown",function(i){i.key==="Enter"&&(clearTimeout(N),_.query=t.value,E())})),l.addEventListener("click",function(i){var r=i.target.closest("[data-search-scope]");if(r){_.scope=r.dataset.searchScope,l.querySelectorAll("[data-search-scope]").forEach(function(o){o.classList.toggle("is-active",o===r)}),_.query.trim()&&O();return}var m=i.target.closest("[data-search-blocked]");if(m){_.blockedOnly=!_.blockedOnly,m.classList.toggle("is-active",_.blockedOnly),_.shown=p,P();return}if(i.target.closest("[data-search-more]")){_.shown+=p,b();return}}),l.addEventListener("change",function(i){var r=i.target.closest("[data-search-who]");r&&(_.who=r.value||"",_.shown=p,P())});var s=document.getElementById("admin-search-export-btn");s&&s.addEventListener("click",k)}}function u(){var l=document.querySelector(".admin-dash-grid"),t=document.getElementById(c);if(!(!l||!t)){var s=l.dataset.activeLeaf||"live";t.style.display=s==="search"?"":"none"}}function y(){var l=document.getElementById("settings-grid");!l||document.getElementById(c)||(l.insertAdjacentHTML("beforeend",x()),g(),u())}function d(){if(window.DANMU_CONFIG?.session?.logged_in){var l=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&y(),u()});l.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",u),document.addEventListener("admin-panel-rendered",function(){y(),u()}),y()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d):d()})()});var yn=we(()=>{(function(){"use strict";let c="sec-api-tokens-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(n){return String(n).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},p=[{id:"read:history",labelKey:"apiTokensScopeReadHistory",badge:"green",badgeTxt:"read:history"},{id:"read:stats",labelKey:"apiTokensScopeReadStats",badge:"cyan",badgeTxt:"read:stats"},{id:"fire:danmu",labelKey:"apiTokensScopeFireDanmu",badge:"amber",badgeTxt:"fire:danmu"},{id:"admin:*",labelKey:"apiTokensScopeAdminAll",badge:"red",badgeTxt:"admin:*"}],_=[{labelKey:"apiTokensExpiry7d",days:7},{labelKey:"apiTokensExpiry30d",days:30},{labelKey:"apiTokensExpiry90d",days:90,default:!0},{labelKey:"apiTokensExpiryPermanent",days:null}],N={tokens:[],loading:!1,creating:!1,newTokenRaw:null,formError:null};function x(n){if(!n)return"\u2014";try{let a=new Date(n);if(isNaN(a.getTime()))return String(n);let f=I=>String(I).padStart(2,"0");return`${a.getFullYear()}-${f(a.getMonth()+1)}-${f(a.getDate())}`}catch{return String(n)}}function F(n){if(!n)return null;try{let a=new Date(n);if(isNaN(a.getTime()))return null;let f=I=>String(I).padStart(2,"0");return`${a.getFullYear()}-${f(a.getMonth()+1)}-${f(a.getDate())} ${f(a.getHours())}:${f(a.getMinutes())}`}catch{return null}}function T(n){let a=Number(n);return isNaN(a)?"0":a.toLocaleString()}function M(n){if(!n||n.enabled===!1)return"inactive";if(!n.expires_at)return"active";try{let a=new Date(n.expires_at).getTime(),f=Date.now();if(a<f)return"expired";if(a-f<168*3600*1e3)return"expiring"}catch{}return"active"}function B(n){if(!n)return 1/0;try{return Math.floor((Date.now()-new Date(n).getTime())/864e5)}catch{return 1/0}}function $(n){return!n||!n.length?'<span class="admin-ui-pill admin-at-scope-badge is-muted">\u2014</span>':n.map(function(a){let f="admin-ui-pill admin-at-scope-badge";return a==="admin:*"?f+=" is-danger":a.startsWith("fire:")?f+=" is-warn":a.startsWith("read:stats")?f+=" is-cyan":f+=" is-success",`<span class="${f}">${v(a)}</span>`}).join(" ")}function w(n){let a="admin-ui-dot admin-at-dot";return n==="active"?a+=" is-success":n==="expiring"?a+=" is-warn":n==="expired"?a+=" is-danger":a+=" is-muted",`<span class="${a}" aria-hidden="true"></span>`}function b(){let n=p.map(function(f){let I=f.id==="admin:*"?`<span class="admin-at-scope-warn" id="adminAtAdminWarn" hidden>${ServerI18n.t("apiTokensAdminScopeWarn")}</span>`:"",D=`admin-ui-pill admin-at-scope-badge is-${f.badge==="red"?"danger":f.badge==="amber"?"warn":f.badge==="green"?"success":f.badge}`;return`
        <label class="admin-ui-option-row admin-at-scope-row" for="adminAtScope_${f.id.replace(/[^a-z0-9]/g,"_")}">
          <input
            type="checkbox"
            id="adminAtScope_${f.id.replace(/[^a-z0-9]/g,"_")}"
            class="admin-ui-checkbox admin-at-scope-cb"
            value="${v(f.id)}"
          >
          <span class="${D}">${v(f.badgeTxt)}</span>
          <span class="admin-at-scope-label">${v(ServerI18n.t(f.labelKey))}</span>
          ${I}
        </label>
      `}).join(""),a=_.map(function(f){let I=f.default?"checked":"";return`
        <label class="admin-ui-choice admin-at-expiry-btn">
          <input type="radio" name="adminAtExpiry" value="${f.days!==null?String(f.days):"null"}" ${I} class="sr-only">
          <span>${v(ServerI18n.t(f.labelKey))}</span>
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
    `}async function P(){O(!0);try{let n=await fetch("/admin/api-tokens",{credentials:"same-origin"});if(!n.ok)throw new Error(`HTTP ${n.status}`);let a=await n.json();N.tokens=a.tokens||a||[],g()}catch(n){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastLoadFailed",{msg:n.message||ServerI18n.t("apiTokensUnknownError")}),!1)}finally{O(!1)}}async function E(n){N.creating=!0,k(!0),t();try{let a=await csrfFetch("/admin/api-tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!a.ok){let C=await a.json().catch(()=>({}));throw new Error(C.error||C.message||`HTTP ${a.status}`)}let f=await a.json(),I=f.token||f.raw_token||f.access_token||null;N.newTokenRaw=I,u(I),d(),await P(),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreated"),!0)}catch(a){l(ServerI18n.t("apiTokensFormErrCreateFailed",{msg:a.message||ServerI18n.t("apiTokensUnknownError")})),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreateFailed",{msg:a.message||""}),!1)}finally{N.creating=!1,k(!1)}}async function A(n,a){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("apiTokensRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeUndone"),severity:"danger",body:`<div style="line-height:1.7">${ServerI18n.t("apiTokensRevokeBody")}</div><div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">${v(a||n)}</div>`,confirmLabel:ServerI18n.t("apiTokensRevoke")}))try{let I=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(n)}`,{method:"DELETE"});if(!I.ok){let C=await I.json().catch(()=>({}));throw new Error(C.error||C.message||`HTTP ${I.status}`)}window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevoked"),!0),await P()}catch(I){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevokeFailed",{msg:I.message||""}),!1)}}async function L(n,a){try{let f=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(n)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:a})});if(!f.ok){let I=await f.json().catch(()=>({}));throw new Error(I.error||I.message||`HTTP ${f.status}`)}window.showToast&&window.showToast(a?ServerI18n.t("apiTokensToastEnabled"):ServerI18n.t("apiTokensToastDisabled"),!0),await P()}catch(f){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastActionFailed",{msg:f.message||""}),!1)}}function O(n){let a=document.querySelector("[data-at-list-loading]");a&&(a.hidden=!n)}function k(n){let a=document.getElementById("adminAtSubmitBtn");a&&(a.disabled=n,a.textContent=n?ServerI18n.t("apiTokensGenerating"):ServerI18n.t("apiTokensGenerateBtn"))}function g(){let n=N.tokens,a=document.querySelector("[data-at-empty]"),f=document.querySelector("[data-at-table-wrap]"),I=document.querySelector("[data-at-tbody]");if(!(!a||!f||!I)){if(!n||n.length===0){if(!a.firstElementChild&&window.AdminEmpty){let C=window.AdminEmpty.renderCustom({icon:"\u26BF",title:ServerI18n.t("apiTokensEmptyTitle"),desc:ServerI18n.t("apiTokensEmptyDesc")});C.dataset.emptyKind="api-tokens",a.appendChild(C)}a.hidden=!1,f.hidden=!0;return}a.hidden=!0,f.hidden=!1,I.innerHTML=n.map(function(C){let D=M(C),U=w(D),V=C.scopes||C.scope||[],oe=Array.isArray(V)?V:String(V).split(",").map(q=>q.trim()).filter(Boolean),R=B(C.last_used_at)>=90?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensUnusedWarn")}</span>`:"",h=D==="expired"?`<span class="admin-ui-pill admin-at-badge is-danger">${ServerI18n.t("apiTokensExpiredBadge")}</span>`:"",S=D==="expiring"?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensExpiringBadge")}</span>`:"",j=C.last_used_at?`${F(C.last_used_at)||x(C.last_used_at)}<br><span class="admin-at-ip">${v(C.last_used_ip||"")}</span>`:ServerI18n.t("apiTokensNeverUsed");return`
        <tr class="admin-at-row" data-token-id="${v(C.id||C.token_id||"")}">
          <td class="admin-at-td-label">
            ${U}
            <span class="admin-at-label-text">${v(C.label||C.name||"\u2014")}</span>
            ${R}${h}${S}
          </td>
          <td class="admin-at-td-prefix">
            <span class="admin-at-prefix">${v(C.prefix||C.id_prefix||"\u2014")}</span>
            <div class="admin-at-scopes-cell">${$(oe)}</div>
          </td>
          <td class="admin-at-td-used">${j}</td>
          <td class="admin-at-td-usage">${T(C.usage_count||C.use_count)}</td>
          <td class="admin-at-td-created">${x(C.created_at)}</td>
          <td class="admin-at-td-actions">
            <button
              type="button"
              class="admin-ui-action admin-at-row-btn"
              data-at-action="toggle"
              data-token-id="${v(C.id||C.token_id||"")}"
              data-token-enabled="${C.enabled===!1?"0":"1"}"
              title="${C.enabled===!1?ServerI18n.t("apiTokensEnableTitle"):ServerI18n.t("apiTokensDisableTitle")}"
            >${C.enabled===!1?ServerI18n.t("apiTokensEnableLabel"):ServerI18n.t("apiTokensDisableLabel")}</button>
            <button
              type="button"
              class="admin-ui-action is-danger admin-at-row-btn"
              data-at-action="revoke"
              data-token-id="${v(C.id||C.token_id||"")}"
              data-token-label="${v(C.label||C.name||"")}"
            >${ServerI18n.t("apiTokensRevoke")}</button>
          </td>
        </tr>
      `}).join("")}}function u(n){let a=document.getElementById("adminAtSuccessBanner"),f=document.getElementById("adminAtTokenDisplay"),I=document.getElementById("adminAtCreateForm");a&&(a.hidden=!1),f&&n&&(f.value=n),I&&(I.style.opacity="0.5"),a&&a.scrollIntoView({behavior:"smooth",block:"nearest"})}function y(){let n=document.getElementById("adminAtSuccessBanner"),a=document.getElementById("adminAtCreateForm");n&&(n.hidden=!0),a&&(a.style.opacity=""),N.newTokenRaw=null}function d(){let n=document.getElementById("adminAtCreateForm");n&&n.reset(),document.querySelectorAll(".admin-at-expiry-btn").forEach(function(I){I.classList.remove("is-active")});let a=document.querySelector("input[name='adminAtExpiry'][value='90']");if(a){a.checked=!0;let I=a.closest(".admin-at-expiry-btn");I&&I.classList.add("is-active")}let f=document.getElementById("adminAtAdminWarn");f&&(f.hidden=!0),t()}function l(n){let a=document.getElementById("adminAtFormError");a&&(a.hidden=!1,a.textContent=n)}function t(){let n=document.getElementById("adminAtFormError");n&&(n.hidden=!0,n.textContent="")}function s(){let n=document.getElementById("adminAtLabel"),a=n?n.value.trim():"",f=[];document.querySelectorAll(".admin-at-scope-cb:checked").forEach(function(U){f.push(U.value)});let I=document.querySelector("input[name='adminAtExpiry']:checked"),C=I?I.value:"90",D=C==="null"?null:parseInt(C,10);return{label:a,scopes:f,expiry_days:D}}function i(n){return n.label?n.label.length>80?ServerI18n.t("apiTokensErrLabelTooLong"):!n.scopes||n.scopes.length===0?ServerI18n.t("apiTokensErrNeedScope"):null:ServerI18n.t("apiTokensErrNeedLabel")}function r(n){if(n.preventDefault(),N.creating)return;t();let a=s(),f=i(a);if(f){l(f);return}E(a)}function m(){let n=N.newTokenRaw;if(!n)return;let a=document.getElementById("adminAtCopyBtn");window.AdminUtils.copyText(n,ServerI18n.t("apiTokensToastCopied")).then(function(f){!f||!a||(a.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){a.textContent=ServerI18n.t("apiTokensCopyBtn")},2500))})}function o(){let n=document.getElementById(c);if(!n)return;n.addEventListener("click",function(C){let D=C.target.closest("[data-at-action]");if(D){let V=D.dataset.atAction;if(V==="revoke"){let oe=D.dataset.tokenId,W=D.dataset.tokenLabel;A(oe,W)}else if(V==="toggle"){let oe=D.dataset.tokenId,W=D.dataset.tokenEnabled==="1";L(oe,!W)}else V==="copy-token"&&m();return}let U=C.target.closest(".admin-at-expiry-btn");U&&(document.querySelectorAll(".admin-at-expiry-btn").forEach(function(V){V.classList.remove("is-active")}),U.classList.add("is-active"))});let a=document.getElementById("adminAtScope_admin__");a&&a.addEventListener("change",function(){let C=document.getElementById("adminAtAdminWarn");C&&(C.hidden=!a.checked)});let f=document.getElementById("adminAtCreateForm");f&&f.addEventListener("submit",r);let I=document.querySelector("input[name='adminAtExpiry'][value='90']");if(I){let C=I.closest(".admin-at-expiry-btn");C&&C.classList.add("is-active")}}function e(){let n=document.getElementById("settings-grid");if(!n||document.getElementById(c))return;n.insertAdjacentHTML("beforeend",b()),o();let a=document.getElementById(c);a.addEventListener("toggle",()=>{a.open&&P()})}document.addEventListener("admin-route-mount",({detail:n})=>{n.route==="system"&&n.leaf==="integrations"&&e()})})()});var Sn=we(()=>{(function(){"use strict";let c="sec-wcag-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(d){return String(d).replace(/[&<>"']/g,function(l){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[l]})};function p(d){let l=d.replace(/^#/,""),t=l.length===3?l.split("").map(function(s){return s+s}).join(""):l;return[parseInt(t.slice(0,2),16)/255,parseInt(t.slice(2,4),16)/255,parseInt(t.slice(4,6),16)/255]}function _(d){return d<=.04045?d/12.92:Math.pow((d+.055)/1.055,2.4)}function N(d){let l=p(d);return .2126*_(l[0])+.7152*_(l[1])+.0722*_(l[2])}function x(d,l){let t=N(d),s=N(l),i=Math.max(t,s),r=Math.min(t,s);return(i+.05)/(r+.05)}function F(d){return d>=7?"AAA":d>=4.5?"AA":d>=3?"AA-large":"fail"}function T(d,l){let t=N(l),s=[],i=p(d);for(let r=.05;r<=.6&&s.length<3;r+=.05){let o="#"+i.map(function(n){return Math.min(1,n+r)}).map(function(n){return Math.round(n*255).toString(16).padStart(2,"0")}).join("").toUpperCase(),e=x(o,l);e>=4.5&&s.push({hex:o,ratio:e})}return s}let M=[{nameKey:"wcagPairWhiteBlack",fg:"#FFFFFF",bg:"#000000"},{nameKey:"wcagPairCyanBlack",fg:"#38BDF8",bg:"#000000"},{nameKey:"wcagPairYellowBlack",fg:"#FBBF24",bg:"#000000"},{nameKey:"wcagPairRedBlack",fg:"#F87171",bg:"#000000"},{nameKey:"wcagPairSystemRedWhite",fg:"#DC2626",bg:"#FFFFFF"},{nameKey:"wcagPairGreenProjection",fg:"#86EFAC",bg:"#0F172A"},{nameKey:"wcagPairSystemMessagePanel",fg:"#94A3B8",bg:"#1E293B"},{nameKey:"wcagPairAuxGrayCard",fg:"#64748B",bg:"#1E293B"}],B={fg:"#FB7185",bg:"#000000"},$="minmax(0, 1.2fr) minmax(0, 1.6fr) 68px 88px",w={AAA:{mod:"is-pass",label:"\u2713 AAA"},AA:{mod:"is-pass",label:"\u2713 AA"},"AA-large":{mod:"is-large",labelKey:"wcagPillLevelAALarge"},fail:{mod:"is-fail",label:"\u2717 FAIL"}};function b(){let d=M.filter(function(s){return F(x(s.fg,s.bg))!=="fail"}).length,l=M.length-d,t=Math.round(d/M.length*100);return`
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
              ${P("PAIRS",M.length,ServerI18n.t("wcagStatPairsLabel"))}
              ${P("PASS RATE",t+"%",ServerI18n.t("wcagStatRateLabel"))}
              <div class="admin-wcag-meter" role="img" aria-label="${ServerI18n.t("wcagMeterAriaLabel",{rate:t})}">
                <div class="admin-wcag-meter-fill" style="width:${t}%"></div>
              </div>
            </div>

            <div class="hud-table" data-wcag-pairs>
              <div class="hud-table-head" style="grid-template-columns:${$}">
                <span>${ServerI18n.t("wcagColHeadTheme")}</span>
                <span>${ServerI18n.t("wcagColHeadSample")}</span>
                <span class="admin-wcag-col-num">${ServerI18n.t("wcagColHeadContrast")}</span>
                <span>${ServerI18n.t("wcagColHeadLevel")}</span>
              </div>
              ${M.map(function(s,i){return E(s,i)}).join("")}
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
      </div>`}function P(d,l,t){return`
      <div class="hud-stat-tile">
        <span class="hud-stat-tile-value">${v(String(l))}</span>
        <span class="hud-stat-tile-label">${v(t)}</span>
      </div>`}function E(d,l){let t=x(d.fg,d.bg),s=F(t),i=w[s],r=ServerI18n.t(d.nameKey),m=i.labelKey?ServerI18n.t(i.labelKey):i.label,o=s==="fail"?ServerI18n.t("wcagWarnFail"):s==="AA-large"?ServerI18n.t("wcagWarnLargeOnly"):"";return`
      <div class="hud-table-row admin-wcag-pair-row" style="grid-template-columns:${$}"
        data-wcag-pair-idx="${l}" role="button" tabindex="0"
        aria-label="${v(ServerI18n.t("wcagPairAriaLabel",{name:r,ratio:t.toFixed(2),level:m.slice(2)}))}">
        <span class="admin-wcag-pair-name">${v(r)}</span>
        <span class="admin-wcag-swatch" data-wcag-specimen style="background:${v(d.bg)}">
          <span class="admin-wcag-swatch-aa" style="color:${v(d.fg)}">${ServerI18n.t("wcagSwatchSample")}</span>
          <span class="admin-wcag-swatch-hex" style="color:${v(d.fg)}">${v(d.fg)} / ${v(d.bg)}</span>
        </span>
        <span class="admin-wcag-ratio">${t.toFixed(2)}<span class="unit">:1</span></span>
        <span class="hud-pill admin-wcag-pill ${i.mod}">${m}</span>
        ${o?`<span class="admin-wcag-warn">\u26A0 ${o}</span>`:""}
      </div>`}function A(){let d=x(B.fg,B.bg),l=F(d),t=w[l],s=t.labelKey?ServerI18n.t(t.labelKey):t.label,i=T(B.fg,B.bg);return`
      <div class="admin-ui-section-head">
        <span class="admin-ui-monolabel">${ServerI18n.t("wcagSinglePairTesterLabel")}</span>
      </div>

      <div class="admin-wcag-fields">
        ${L(ServerI18n.t("wcagForegroundLabel"),B.fg,"fg")}
        ${L(ServerI18n.t("wcagBackgroundLabel"),B.bg,"bg")}
      </div>

      <div class="admin-wcag-preview" data-wcag-specimen style="background:${v(B.bg)}">
        <div class="admin-wcag-preview-lg" style="color:${v(B.fg)}">${ServerI18n.t("wcagPreviewLarge")}</div>
        <div class="admin-wcag-preview-md" style="color:${v(B.fg)}">The quick brown fox jumps over</div>
        <div class="admin-wcag-preview-sm" style="color:${v(B.fg)}">${ServerI18n.t("wcagPreviewSmall")}</div>
      </div>

      <div class="admin-wcag-result">
        <div class="hud-stat-tile">
          <span class="hud-stat-tile-value">${d.toFixed(2)}<span class="admin-wcag-unit"> : 1</span></span>
        </div>
        <span class="hud-pill admin-wcag-pill ${t.mod}">${s}</span>
      </div>

      <div class="admin-wcag-levels">
        ${O(ServerI18n.t("wcagCheckAANormal"),d>=4.5)}
        ${O(ServerI18n.t("wcagCheckAALarge"),d>=3)}
        ${O(ServerI18n.t("wcagCheckAAANormal"),d>=7)}
        ${O(ServerI18n.t("wcagCheckAAALarge"),d>=4.5)}
      </div>

      ${i.length?`
        <div class="admin-wcag-sugg">
          <div class="admin-ui-monolabel">${ServerI18n.t("wcagSuggForegroundLabel")}</div>
          <div class="admin-wcag-sugg-chips">
            ${i.map(function(r){return`<button type="button" class="admin-wcag-sugg-chip" data-wcag-sugg="${v(r.hex)}"
                title="${v(ServerI18n.t("wcagSuggApplyTitle",{ratio:r.ratio.toFixed(2)}))}">
                <span class="admin-wcag-sugg-plate" data-wcag-specimen
                  style="background:${v(B.bg)};color:${v(r.hex)}">${v(r.hex)}</span>
                <span class="admin-wcag-sugg-ratio">${r.ratio.toFixed(1)}:1</span>
              </button>`}).join("")}
          </div>
        </div>`:""}`}function L(d,l,t){let s="wcag-tester-"+t;return`
      <div class="admin-wcag-field">
        <label class="admin-ui-monolabel" for="${s}">${v(d)}</label>
        <div class="admin-wcag-field-row">
          <span class="admin-wcag-dot" style="background:${v(l)}"></span>
          <input type="text" id="${s}" class="admin-ui-input" data-wcag-tester-${t}
            aria-label="${v(ServerI18n.t("wcagHexAria",{label:d}))}"
            value="${v(l)}" placeholder="#RRGGBB" maxlength="7" />
        </div>
      </div>`}function O(d,l){return`<div class="admin-wcag-level ${l?"is-pass":"is-fail"}">
      <span class="admin-wcag-level-icon">${l?"\u2713":"\u2717"}</span>
      <span>${v(d)}</span>
    </div>`}function k(){let d=document.getElementById(c);d&&(d.addEventListener("click",function(l){let t=l.target.closest("[data-wcag-pair-idx]");if(t){g(t);return}let s=l.target.closest("[data-wcag-sugg]");s&&(B.fg=s.dataset.wcagSugg,u())}),d.addEventListener("keydown",function(l){if(l.key!=="Enter"&&l.key!==" "&&l.key!=="Spacebar")return;let t=l.target.closest("[data-wcag-pair-idx]");t&&(l.preventDefault(),g(t))}),d.addEventListener("input",function(l){let t=l.target.closest("[data-wcag-tester-fg]"),s=l.target.closest("[data-wcag-tester-bg]");t&&/^#[0-9A-Fa-f]{6}$/.test(t.value)&&(B.fg=t.value.toUpperCase(),u()),s&&/^#[0-9A-Fa-f]{6}$/.test(s.value)&&(B.bg=s.value.toUpperCase(),u())}))}function g(d){let l=M[parseInt(d.dataset.wcagPairIdx,10)];l&&(B.fg=l.fg,B.bg=l.bg,u())}function u(){let d=document.querySelector("[data-wcag-tester]");d&&(d.innerHTML=A())}function y(){let d=document.getElementById("settings-grid");!d||document.getElementById(c)||(d.insertAdjacentHTML("beforeend",b()),k())}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&y()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(c)&&y()})})()});var kn=we(()=>{(function(){"use strict";let c="danmu.onboarding.done",v="admin-onboarding-root",N=[{titleKey:"obStep1Title",bodyKey:"obStep1Body",labelKey:"obStep1Label",target:".admin-cockpit-overlay",side:"bottom"},{titleKey:"obStep2Title",bodyKey:"obStep2Body",labelKey:"obStep2Label",target:".admin-cockpit-stats-actions",side:"bottom"},{titleKey:"obStep3Title",bodyKey:"obStep3Body",labelKey:"obStep3Label",target:"#sec-live-feed .admin-lf-v4__card, #sec-live-feed",side:"top"}],x=0,F=!1,T=null;window.AdminOnboarding={start:b,isDone:function(){try{return!!localStorage.getItem(c)}catch{return!1}},reset:function(){try{localStorage.removeItem(c)}catch{}}};let M=new Set(["live"]);function B(){if(F||window.AdminOnboarding.isDone()||!M.has($()))return;let d=()=>!!document.querySelector(".admin-session-banner-live");d()||setTimeout(()=>{if(F||window.AdminOnboarding.isDone()||d()||!M.has($())||document.activeElement?.matches("input, textarea, select, [contenteditable=true]")||document.querySelector("[data-sess-name]")?.value)return;let l=document.querySelectorAll('dialog[open], [role="dialog"]:not([aria-hidden="true"])');Array.from(l).some(t=>t.getClientRects().length)||b()},1200)}function $(){let d=document.querySelector(".admin-dash-grid");return d&&d.dataset.activeRoute||"live"}function w(){((window.location.hash.match(/^#\/(\S+)/)||[])[1]||"")==="onboarding-tour"&&b()}function b(){F||(T=document.activeElement,F=!0,x=0,O())}function P(d){if(!F)return;F=!1,document.body.removeEventListener("click",A),document.removeEventListener("keydown",L),window.removeEventListener("resize",k);let l=document.getElementById(v);if(l&&l.remove(),T?.isConnected&&T.focus({preventScroll:!0}),T=null,d)try{localStorage.setItem(c,"1")}catch{}if(window.location.hash==="#/onboarding-tour"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function E(){x<N.length-1?(x++,k()):P(!0)}function A(d){let l=d.target.closest("[data-ob-action]");l&&(d.stopPropagation(),l.dataset.obAction==="next"?E():l.dataset.obAction==="skip"&&P(!1))}function L(d){F&&d.key==="Escape"&&(d.preventDefault(),P(!1))}function O(){let d=document.getElementById(v);d&&d.remove();let l=document.createElement("div");l.id=v,l.className="admin-ob-root",l.setAttribute("role","dialog"),l.setAttribute("aria-modal","false"),l.setAttribute("aria-label",ServerI18n.t("obAriaLabel")),document.body.appendChild(l),document.body.addEventListener("click",A),document.addEventListener("keydown",L),window.addEventListener("resize",k),k()}function k(){let d=document.getElementById(v);if(!d)return;let l=N[x],t=N.length,s=u(l.target),i=window.innerWidth,r=window.innerHeight,m=Math.min(360,i-32),o="";s?o='<div class="admin-ob-spot" style="left:'+(s.left-8)+"px;top:"+(s.top-8)+"px;width:"+(s.width+16)+"px;height:"+(s.height+16)+'px;"></div>':o='<div class="admin-ob-scrim"></div>';let e=(i-m)/2,n=r/2-110,a="none";if(s){let V=s.left+s.width/2;l.side==="top"?(e=V-m/2,n=s.top-16,a="bottom"):l.side==="right"?(e=s.right+16+8,n=s.top,a="left"):(e=V-m/2,n=s.bottom+16+8,a="top"),e=Math.max(16,Math.min(i-m-16,e))}let f=N.map(function(V,oe){return'<span class="admin-ob-progress-item'+(oe===x?" is-current":"")+'">'+(oe+1)+" "+y(ServerI18n.t(V.labelKey))+"</span>"+(oe<t-1?'<span class="admin-ob-progress-sep">\xB7</span>':"")}).join(""),I=d.contains(document.activeElement)?document.activeElement.dataset.obAction:null;d.innerHTML=o+'<div class="admin-ob-bubble" data-arrow="'+a+'" style="left:'+e+"px;top:"+n+'px"><div class="admin-ob-count">'+(x+1)+" / "+t+'</div><div class="admin-ob-title">'+y(ServerI18n.t(l.titleKey))+'</div><div class="admin-ob-body">'+y(ServerI18n.t(l.bodyKey))+'</div><div class="admin-ob-foot"><button type="button" class="admin-ob-skip" data-ob-action="skip">'+y(ServerI18n.t("obSkip"))+'</button><div class="admin-ob-foot-spacer"></div><button type="button" class="admin-ob-next" data-ob-action="next">'+y(ServerI18n.t(x===t-1?"obDone":"obNext"))+'</button></div><div class="admin-ob-progress">'+f+"</div></div>";let C=d.querySelector(".admin-ob-bubble");if(!C)return;C.querySelector(I==="skip"?".admin-ob-skip":".admin-ob-next")?.focus({preventScroll:!0}),C.scrollHeight>r-32&&(C.style.maxHeight=r-32+"px",C.style.overflowY="auto");let U=C.offsetHeight;if(!s){C.style.top=Math.max(16,(r-U)/2)+"px";return}if(l.side==="top")C.style.top=Math.max(16,Math.min(r-16-U,s.top-16-8-U))+"px";else if(n+U>r-16){let V=s.top-16-8-U;V>=16?(C.style.top=V+"px",C.setAttribute("data-arrow","bottom")):(C.style.top=Math.max(16,r-U-16)+"px",C.setAttribute("data-arrow","none"))}g(C,s)}function g(d,l){let t=d.getAttribute("data-arrow");if(t==="none")return;let s=d.getBoundingClientRect(),i=t==="top"||t==="bottom",r=i?l.left+l.width/2-s.left:l.top+l.height/2-s.top,m=i?s.width:s.height,o=Math.max(16,Math.min(m-32,r-8));d.style.setProperty("--ob-arrow",o+"px")}function u(d){if(!d)return null;let l=document.querySelector(d);if(!l)return null;let t=l.getBoundingClientRect();return t.width<8||t.height<8||t.bottom<0||t.top>window.innerHeight?null:t}function y(d){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(d):d==null?"":String(d).replace(/[&<>"']/g,function(l){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[l]})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(window.addEventListener("hashchange",w),w(),window.addEventListener("hashchange",function(){M.has($())&&setTimeout(B,600)}),setTimeout(B,800))})})()});var Ln=we(()=>{var ps=ye(it()),fs=ye(st()),vs=ye(ot()),hs=ye(rt()),gs=ye(lt()),bs=ye(dt()),ws=ye(ct()),ys=ye(ut()),Ss=ye(mt()),ks=ye(pt()),Is=ye(ft()),_s=ye(vt()),Ts=ye(ht()),Es=ye(gt()),$s=ye(bt()),xs=ye(wt()),Ls=ye(yt()),As=ye(St()),Cs=ye(kt()),Bs=ye(It()),Fs=ye(_t()),Ds=ye(Tt()),Ms=ye(Et()),Ns=ye($t()),Ps=ye(xt()),Rs=ye(Lt()),qs=ye(At()),Os=ye(Ct()),Hs=ye(Bt()),js=ye(Ft()),Us=ye(Dt()),Ks=ye(Mt()),Ws=ye(Nt()),Gs=ye(Pt()),Vs=ye(Rt()),zs=ye(qt()),Js=ye(Ot()),Ys=ye(Ht()),Qs=ye(jt()),Xs=ye(Ut()),Zs=ye(Kt()),eo=ye(Wt()),to=ye(Gt()),no=ye(Vt()),ao=ye(zt()),io=ye(Jt()),so=ye(Yt()),oo=ye(Qt()),ro=ye(Xt()),lo=ye(Zt()),co=ye(en()),uo=ye(tn()),mo=ye(nn()),po=ye(an()),fo=ye(sn()),vo=ye(on()),ho=ye(rn()),go=ye(ln()),bo=ye(dn()),wo=ye(cn()),yo=ye(un()),So=ye(mn()),ko=ye(pn()),Io=ye(fn()),_o=ye(vn()),To=ye(hn()),Eo=ye(gn()),$o=ye(bn()),xo=ye(wn()),Lo=ye(yn()),Ao=ye(Sn()),Co=ye(kn())});Ln();})();
