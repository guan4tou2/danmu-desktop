/* AUTO-GENERATED — do NOT edit. Source: the <script> list in templates/admin.html
 * Regenerate: npm run build:admin-js  (see scripts/build-admin-bundle.mjs) */
(()=>{var kn=Object.create;var at=Object.defineProperty;var In=Object.getOwnPropertyDescriptor;var _n=Object.getOwnPropertyNames;var Tn=Object.getPrototypeOf,En=Object.prototype.hasOwnProperty;var we=(c,v)=>()=>{try{return v||c((v={exports:{}}).exports,v),v.exports}catch(p){throw v=0,p}};var $n=(c,v,p,_)=>{if(v&&typeof v=="object"||typeof v=="function")for(let B of _n(v))!En.call(c,B)&&B!==p&&at(c,B,{get:()=>v[B],enumerable:!(_=In(v,B))||_.enumerable});return c};var ye=(c,v,p)=>(p=c!=null?kn(Tn(c)):{},$n(v||!c||!c.__esModule?at(p,"default",{value:c,enumerable:!0}):p,c));var it=we(()=>{(function(){"use strict";var c=4,v=2500,p=3e3,_=Object.create(null);function B(){return Date.now()}function L(E,A){return(A?"ok:":"err:")+E}function D(E,A){return"var("+E+", "+A+")"}function T(E){return E?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>'}function N(E){for(var A=Array.prototype.slice.call(E.children);A.length>c;){var x=A.shift();x&&x.parentNode&&x.parentNode.removeChild(x)}}function M(E,A){E.remaining=A,E.startedAt=B(),E.timer=setTimeout(function(){b(E)},A)}function $(E){E.timer&&(clearTimeout(E.timer),E.timer=null,E.remaining=Math.max(600,E.remaining-(B()-E.startedAt)))}function y(E){E.timer||!E.el.parentNode||M(E,E.remaining)}function b(E){clearTimeout(E.timer),E.timer=null,E.key&&_[E.key]===E&&delete _[E.key];var A=E.el;!A||!A.parentNode||(A.style.opacity="0",A.style.transform="translateX(8px)",setTimeout(function(){A.parentNode&&A.parentNode.removeChild(A)},180))}function P(E,A){var x=document.getElementById("toast-container");if(x){A=A!==!1;var H=L(String(E),A),k=_[H];if(k&&k.el.parentNode&&B()-k.startedAt<v){k.count+=1,k.countEl&&(k.countEl.textContent="\xD7"+k.count,k.countEl.hidden=!1),$(k),y(k);return}var m=A?D("--color-ink-success","#639922"):D("--color-ink-error","#e24b4a"),l=D("--color-surface","#ffffff"),w=D("--color-text-primary","#1a1a1a"),d=D("--color-border-soft","rgba(0,0,0,.12)"),i=document.createElement("div");i.style.cssText=["display:flex","align-items:center","gap:10px","min-width:220px","max-width:340px","padding:10px 12px","background:"+l,"color:"+w,"border:1px solid "+d,"border-left:3px solid "+m,"border-radius:10px","box-shadow:0 8px 24px rgba(0,0,0,.18)","font-size:13px","line-height:1.45","opacity:0","transform:translateX(8px)","transition:opacity 180ms ease-out, transform 180ms ease-out","pointer-events:auto"].join(";");var a=document.createElement("span");a.style.cssText="display:inline-flex;color:"+m+";flex:0 0 auto",a.innerHTML=T(A);var o=document.createElement("span");o.style.cssText="flex:1 1 auto;min-width:0;overflow-wrap:anywhere",o.textContent=E;var s=document.createElement("span");s.hidden=!0,s.style.cssText="flex:0 0 auto;font-variant-numeric:tabular-nums;font-size:12px;opacity:.65",i.appendChild(a),i.appendChild(o),i.appendChild(s),x.appendChild(i),N(x),requestAnimationFrame(function(){i.style.opacity="1",i.style.transform="translateX(0)"});var u={key:H,el:i,countEl:s,count:1,timer:null,remaining:p,startedAt:B()};_[H]=u,M(u,p),i.addEventListener("mouseenter",function(){$(u)}),i.addEventListener("mouseleave",function(){y(u)}),i.addEventListener("focusin",function(){$(u)}),i.addEventListener("focusout",function(){y(u)})}}window.showToast=P})()});var st=we(()=>{(function(){"use strict";var c="admin-details-open-state";function v(){try{return JSON.parse(localStorage.getItem(c))||{}}catch{return{}}}function p(k){try{localStorage.setItem(c,JSON.stringify(k))}catch{}}var _={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function B(k){return k==null?"":String(k).replace(/[&<>"']/g,function(m){return _[m]})}function L(){var k=document.querySelector("script[nonce]");return k&&k.nonce||""}function D(k,m){var l=L();return"<style"+(k?' id="'+B(k)+'"':"")+(l?' nonce="'+B(l)+'"':"")+">"+(m||"")+"</style>"}var T='<svg class="admin-icon-close" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:middle" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',N=[],M=null;function $(k){if(!k)return!1;for(var m=k,l=null;m&&m!==document.documentElement;l=m,m=m.parentElement)if(m.style&&m.style.display==="none"||m.tagName==="DETAILS"&&!m.open&&!(l&&l.tagName==="SUMMARY"))return!1;return!!(k.offsetParent||k.getClientRects().length)}function y(){var k=document.hidden;N.forEach(function(m){var l=typeof m.el=="function"?m.el():m.el,w=!k&&$(l);if(w&&!m.timer){if(m.immediate!==!1)try{m.tick()}catch{}m.timer=setInterval(m.tick,m.intervalMs)}else!w&&m.timer&&(clearInterval(m.timer),m.timer=0)})}function b(k){var m={el:k.el,intervalMs:k.intervalMs,tick:k.tick,immediate:k.immediate,timer:0};return N.push(m),M||(M=new MutationObserver(function(){y()}),M.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style","class","hidden","open"]}),window.addEventListener("hashchange",y),document.addEventListener("visibilitychange",y),document.addEventListener("admin-panel-rendered",y)),y(),function(){m.timer&&clearInterval(m.timer);var w=N.indexOf(m);w!==-1&&N.splice(w,1)}}function P(k){let m=document.createElement("textarea");m.value=k,m.setAttribute("readonly",""),m.style.position="fixed",m.style.opacity="0",document.body.appendChild(m),m.select();let l=!1;try{l=!!document.execCommand("copy")}catch{l=!1}return document.body.removeChild(m),l}function E(k,m){let l=i=>window.ServerI18n?window.ServerI18n.t(i):i,w=i=>(window.showToast&&window.showToast(i?m||l("sohCopied"):l("sohCopyFailed"),i),i);if(!k)return Promise.resolve(w(!1));let d=navigator.clipboard;return d&&typeof d.writeText=="function"?d.writeText(k).then(()=>w(!0),()=>w(P(k))):Promise.resolve(w(P(k)))}let A=/^[=+\-@\t\r\n]/;function x(k){let m=k==null?"":String(k);return typeof k=="string"&&A.test(m)?"'"+m:m}function H(k){let m=x(k);return/[",\r\n]/.test(m)?'"'+m.replace(/"/g,'""')+'"':m}window.AdminUtils={csvCell:H,csvSafeText:x,copyText:E,DETAILS_STATE_KEY:c,loadDetailsState:v,saveDetailsState:p,escapeHtml:B,cspNonce:L,styleTag:D,closeIcon:T,pollWhileVisible:b}})()});var ot=we(()=>{(function(c){"use strict";let v={moderation:{defaultTab:"blacklist",tabs:[{slug:"queue",labelKey:"tabModQueue",en:"QUEUE",section:"sec-modqueue"},{slug:"blacklist",labelKey:"tabModBlockedWords",en:"WORDS",section:"sec-blacklist"},{slug:"bans",labelKey:"tabModBlockedViewers",en:"VIEWERS",sections:["sec-modbans-overview","sec-fingerprints"]},{slug:"ratelimit",labelKey:"tabModSendLimits",en:"LIMITS",section:"sec-ratelimit"}]},assets:{defaultTab:"emojis",tabs:[{slug:"emojis",labelKey:"tabAssetsEmojis",en:"EMOJIS",section:"sec-emojis"},{slug:"stickers",labelKey:"tabAssetsStickers",en:"STICKERS",section:"sec-stickers"},{slug:"fonts",labelKey:"tabAssetsFonts",en:"FONTS",section:"sec-fonts"},{slug:"sounds",labelKey:"tabAssetsSounds",en:"SOUNDS",section:"sec-sounds"}]},system:{defaultTab:"overview",tabs:[{slug:"overview",labelKey:"tabSystemOverview",en:"OVERVIEW",section:"sec-system-overview"},{slug:"security",labelKey:"tabSystemSecurity",en:"SECURITY",section:"admin-security-v2-page"},{slug:"backup",labelKey:"adminNavBackup",sections:["admin-backup-v2-page","sec-timeline-export"]},{slug:"integrations",labelKey:"adminNavIntegrations",sections:["sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler"],folds:{webhooks:"sec-webhooks",plugins:"sec-plugins","api-tokens":"sec-api-tokens-overview",scheduler:"sec-scheduler"}},{slug:"firetoken",label:"Fire Token",en:"FIRETOKEN",section:"sec-firetoken-overview"},{slug:"wcag",labelKey:"tabSystemWcag",en:"WCAG",section:"sec-wcag-overview"},{slug:"about",labelKey:"tabSystemAbout",en:"ABOUT",section:"sec-about-overview"}]},history:{defaultTab:"sessions",tabs:[{slug:"sessions",labelKey:"tabHistorySessions",en:"SESSIONS",section:"sec-sessions-overview"},{slug:"audience",labelKey:"tabHistoryAudience",en:"AUDIENCE",section:"sec-audience-overview"},{slug:"search",labelKey:"tabHistorySearch",en:"SEARCH",section:"sec-search-overview"},{slug:"audit",labelKey:"tabHistoryAudit",en:"AUDIT",section:"sec-audit-overview"}]}};function p(P){return Array.isArray(P.sections)?P.sections:P.section?[P.section]:[]}function _(P){return!!v[P]}function B(P){return v[P]||null}let L={moderation:{filters:"blacklist",fingerprints:"bans"}},D={viewer:{themes:"sec-themes",defaults:"sec-viewer-config-defaults",fields:"sec-viewer-config-defaults",page:"sec-viewer-theme",limits:"sec-viewer-config-limits"}};function T(P,E){if(!E)return null;let A=D[P]&&D[P][E];if(A)return{tab:null,section:A};let x=v[P];if(!x)return null;let H=x.tabs.find(k=>k.folds&&k.folds[E]);return H?{tab:H.slug,section:H.folds[E]}:null}function N(P,E){let A=v[P];if(!A)return null;let x=l=>A.tabs.some(w=>w.slug===l),H=T(P,E);if(H)return H.tab;let k=L[P]?.[E];if(k&&x(k))return k;if(E&&x(E))return E;let m=c.AdminRouter?.tabMemory?.get?.(P);return m&&x(m)?m:A.defaultTab}function M(P,E,A){let x=v[P];if(!x)return null;let H=document.createElement("div");return H.className="admin-tabs-strip",H.dataset.nav=P,H.setAttribute("role","tablist"),H.setAttribute("aria-label",P+" tabs"),x.tabs.forEach(k=>{let m=document.createElement("button");m.type="button",m.className="admin-tabs-btn"+(k.slug===E?" is-active":""),m.dataset.nav=P,m.dataset.tab=k.slug,m.tabIndex=k.slug===E?0:-1,m.setAttribute("role","tab"),m.setAttribute("aria-selected",k.slug===E?"true":"false");let l=document.createElement("span");l.className="admin-tabs-btn-label",l.textContent=k.labelKey?ServerI18n.t(k.labelKey):k.label,m.appendChild(l);let w=document.createElement("span");w.className="admin-tabs-btn-count",w.dataset.tabCount=k.slug,w.textContent=$[P]&&$[P][k.slug]?$[P][k.slug]:"",m.appendChild(w),m.addEventListener("click",()=>{typeof A?.onSelect=="function"&&A.onSelect(k.slug)}),H.appendChild(m)}),H.addEventListener("keydown",k=>{let m=Array.from(H.querySelectorAll('[role="tab"]')),l=m.indexOf(k.target);if(l<0)return;let w={ArrowLeft:(l+m.length-1)%m.length,ArrowRight:(l+1)%m.length,Home:0,End:m.length-1}[k.key];Number.isInteger(w)&&(k.preventDefault(),m[w].click())}),H}let $={};function y(P,E,A){if(!v[P])return;$[P]=$[P]||{},$[P][E]=A==null?"":String(A);let x=document.querySelector('.admin-tabs-strip[data-nav="'+P+'"] [data-tab-count="'+E+'"]');x&&(x.textContent=$[P][E])}function b(P,E,A){let x=v[P];!x||!A||x.tabs.forEach(H=>{let k=H.slug===E,m=new Map;p(H).forEach(l=>{let w=A.querySelector("#"+l);if(!w)return;w.style.display=k?"":"none";let d=m.get(w.parentElement);k&&H.folds&&d&&d.nextElementSibling!==w&&d.after(w),m.set(w.parentElement,w)})})}c.AdminTabs={hasTabsFor:_,getConfig:B,foldFor:T,resolveActiveTab:N,renderTabStrip:M,applyTabSectionVisibility:b,setTabCount:y}})(window)});var rt=we(()=>{(function(){"use strict";let c={live:{title:"\u63A7\u5236\u53F0",sections:["sec-live-feed"],showKpi:!0},viewer:{title:"\u5F48\u5E55\u6A23\u5F0F",sections:["sec-themes","sec-viewer-config-defaults","sec-viewer-theme","sec-viewer-config-limits"]},history:{title:"\u7D00\u9304\u8207\u532F\u51FA",sections:["sec-sessions-overview","sec-search-overview","sec-audit-overview","sec-audience-overview"]},polls:{title:"\u6295\u7968",sections:["sec-polls"]},widgets:{title:"\u5C0F\u5DE5\u5177",sections:["sec-widgets"]},assets:{title:"\u7D20\u6750",sections:["sec-emojis","sec-stickers","sec-sounds","sec-fonts"]},moderation:{title:"\u5BE9\u6838",sections:["sec-modqueue","sec-modbans-overview","sec-blacklist","sec-ratelimit","sec-fingerprints"]},effects:{title:"\u52D5\u756B\u6548\u679C",sections:["sec-effects","sec-effects-mgmt"]},system:{title:"\u7CFB\u7D71",sections:["sec-system-overview","admin-security-v2-page","admin-backup-v2-page","sec-timeline-export","sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler","sec-firetoken-overview","sec-wcag-overview","sec-about-overview"]},notifications:{title:"\u901A\u77E5",sections:[]},audience:{title:"\u89C0\u773E",sections:["sec-audience-overview"]},events:{title:"\u7CFB\u7D71\u4E8B\u4EF6",sections:["sec-events"]},about:{title:"\u95DC\u65BC",sections:["sec-about-overview"]},setup:{title:"\u8A2D\u5B9A\u7CBE\u9748",sections:[]},"poll-deepdive":{title:"\u6295\u7968\u6DF1\u5EA6\u5206\u6790",sections:["sec-poll-deepdive-overview"]},overlay:{title:"\u986F\u793A\u5C64",sections:["admin-broadcast-v2-page","sec-overlay-layout"]},sessions:{title:"\u5834\u6B21",sections:["sec-sessions-overview"]},"session-detail":{title:"\u5834\u6B21\u8A73\u60C5",sections:["sec-session-detail-overview"]},search:{title:"\u641C\u5C0B",sections:["sec-search-overview"]},wcag:{title:"WCAG \u5C0D\u6BD4\u5EA6",sections:["sec-wcag-overview"]},"onboarding-tour":{title:"\u65B0\u624B\u5C0E\u89BD",sections:[]}};window.ADMIN_ROUTES=c;let v={_key:L=>"admin:tab:"+L,get(L){try{return sessionStorage.getItem(this._key(L))||null}catch{return null}},set(L,D){try{D?sessionStorage.setItem(this._key(L),D):sessionStorage.removeItem(this._key(L))}catch{}}};function p(L){let D=(L||"").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);return D?{nav:D[1],tab:D[2]||null}:null}function _(L,D){return D?"#/"+L+"/"+D:"#/"+L}function B(L,D){let T=c[L]?L:"live";T!==L&&(D=null);let N=window.AdminTabs,M=N?.hasTabsFor?.(T)?N.resolveActiveTab(T,D):null,$=N?.foldFor?N.foldFor(T,D):null;return{route:T,tab:M,fold:$?D:null,foldSection:$?$.section:null}}window.AdminRouter=window.AdminRouter||{},Object.assign(window.AdminRouter,{tabMemory:v,parseHash:p,buildHash:_,resolveRoute:B,resolve(L){let D=p(L);return D?B(D.nav,D.tab):null}})})()});var lt=we(()=>{(function(){"use strict";let c=window.ADMIN_ROUTES,v=window.AdminRouter.parseHash,p=window.AdminRouter.buildHash,_=window.AdminRouter.resolveRoute,B=null,L=null,D={moderation:{containerId:"moderation-grid",orderedIds:["sec-live-feed","sec-modqueue","sec-modbans-overview","sec-blacklist","sec-polls","sec-security","sec-ws-auth"]},assets:{containerId:"assets-grid",orderedIds:["sec-emojis","sec-stickers","sec-sounds","sec-widgets"]}};function T(){Object.values(D).forEach(M=>{let $=document.getElementById(M.containerId);$&&M.orderedIds.forEach(y=>{let b=document.getElementById(y);b&&b.parentElement!==$&&$.appendChild(b)})})}function N(){let M=document.querySelector(".admin-dash-grid");if(!M)return;let $="live",y=null;function b(h){return D.moderation.orderedIds.indexOf(h)!==-1?"moderation-grid":D.assets.orderedIds.indexOf(h)!==-1?"assets-grid":"settings-grid"}function P(){let h=M.querySelector("[data-route-title]")?.textContent?.trim().replace(/\s+/g," "),r=M.querySelector("[data-route-note]"),e=M.querySelector("[data-route-action]"),t=e?Array.prototype.slice.call(e.children):[],n=W=>W.querySelector(".admin-ui-page-actions")||t.find(R=>R._adminHomeHead===W)||null,f=(W,R)=>{e&&(t.forEach(g=>{g!==W&&(g._adminHomeHead?g._adminHomeHead.appendChild(g):g.remove())}),W&&W.parentNode!==e&&(W._adminHomeHead=R,e.appendChild(W)))};if(!h){f(null,null);return}let I=!!(window.AdminTabs&&window.AdminTabs.hasTabsFor&&window.AdminTabs.hasTabsFor($)),C=Array.prototype.slice.call(M.querySelectorAll(".admin-ui-page-head"));C.forEach(W=>W.classList.remove("is-merged-into-topbar"));let F=(c[$]?.title||"").trim().replace(/\s+/g," "),U=null,V=null,oe=null;if(C.forEach(W=>{let R=W.querySelector(".admin-ui-page-title"),g=R&&R.textContent.trim().replace(/\s+/g," ");if(g&&(I||g===h||g===F)){if(W.offsetParent!==null){U===null&&(U=W.querySelector(".admin-ui-page-note")?.innerHTML||"");let j=n(W);j&&!V&&(V=j,oe=W)}W.classList.add("is-merged-into-topbar")}}),f(V,oe),r){let W=U||"";r.innerHTML!==W&&(r.innerHTML=W),r.toggleAttribute("hidden",!U)}}function E(){let h=c[$],r=new Set((h.sections||[]).map(b)),e=t=>Array.from(t.children).some(n=>getComputedStyle(n).display!=="none");M.querySelectorAll(".admin-route-sections").forEach(t=>{if(!r.has(t.id)){t.style.display="none";return}t.style.display="",t.style.display=e(t)?"":"none"})}let A=()=>{let h=c[$],r=new Set(h.sections);M.querySelectorAll('[id^="sec-"]').forEach(e=>{e.id&&(e.style.display=r.has(e.id)?"":"none")}),y&&window.AdminTabs?.hasTabsFor?.($)&&window.AdminTabs.applyTabSectionVisibility($,y,M),E(),P()},x=null,H=null;function k(){let h=H&&document.getElementById(H);!h||!h.getClientRects().length||(H=null,h.tagName==="DETAILS"&&(h.open=!0),h.scrollIntoView({block:"start"}))}function m(h){let r=window.location.hash||"",e=r.indexOf("?");if(e===-1)return"";let t=v(r);if(!t)return"";let n=_(t.nav,t.tab);return n.route===h.route&&(n.tab||null)===(h.tab||null)&&(n.fold||null)===(h.fold||null)?r.slice(e):""}let l=(h,r)=>{let e=_(h,r);$=e.route,M.dataset.activeRoute=$;let t=e.tab,n=(e.fold?p($,e.fold):p($,t))+m(e);if(window.location.hash!==n){try{history.replaceState(null,"",n)}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}let f=c[$];Array.from(M.querySelectorAll(".admin-dash-nav-row[data-route]")).forEach(W=>{let R=W.dataset.route===$;W.classList.toggle("is-active",R),W.setAttribute("aria-selected",R?"true":"false")});let C=M.querySelector("[data-route-title]");var F=window.ServerI18n?window.ServerI18n.t.bind(window.ServerI18n):function(W){return W},U="adminRouteTitle_"+$,V=F(U);C&&(C.textContent=V!==U?V:f.title);let oe=$==="live";M.querySelectorAll('[data-route-view="dashboard"]').forEach(W=>{W.style.display=oe?"":"none"}),y=t,t&&window.AdminRouter?.tabMemory?.set?.($,t),M.dataset.activeLeaf=t||$,document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:$,leaf:t}})),A(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:$,leaf:t}})),E(),P(),w($,t),e.fold!==x&&(x=e.fold,H=e.foldSection),k();try{history.replaceState(null,"",n)}catch{}};function w(h,r){let e=M.querySelector("[data-admin-tabs-host]");if(!e){let n=M.querySelector(".admin-dash-topbar");if(!n)return;e=document.createElement("div"),e.dataset.adminTabsHost="",n.insertAdjacentElement("afterend",e)}let t=e.contains(document.activeElement);if(e.innerHTML="",window.AdminTabs?.hasTabsFor?.(h)&&r){e.hidden=!1;let n=window.AdminTabs.renderTabStrip(h,r,{onSelect:f=>l(h,f)});if(n){e.appendChild(n);let f=n.querySelector('[aria-selected="true"]');if(f){t&&f.focus({preventScroll:!0});let I=f.getBoundingClientRect(),C=n.getBoundingClientRect();(I.right>C.right||I.left<C.left)&&(n.scrollLeft+=I.left-C.left-(C.width-I.width)/2)}}e.classList.remove("admin-tabs-host--accordion");return}e.classList.remove("admin-tabs-host--accordion"),e.hidden=!0}L&&window.removeEventListener("hashchange",L),L=()=>{if(!M.isConnected)return;let h=v(window.location.hash);h&&l(h.nav,h.tab)},window.addEventListener("hashchange",L),M.querySelectorAll("[data-route]").forEach(h=>{h.addEventListener("click",r=>{r.preventDefault(),l(h.dataset.route)})});let d=v(window.location.hash);l(d?.nav||"live",d?.tab||null),window._adminNavigateTo=()=>l($,x||y);let i=!1,a=0,o=0;function s(){if(i)return;i=!0;let h=()=>{i&&(i=!1,a&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(a),clearTimeout(o),a=0,o=0,M.isConnected&&(A(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:$,leaf:y}})),k()))};typeof requestAnimationFrame=="function"&&document.visibilityState!=="hidden"?(a=requestAnimationFrame(h),o=setTimeout(h,100)):o=setTimeout(h,0)}let u=M.querySelector(".admin-dash-main");u&&typeof MutationObserver=="function"&&(B?.disconnect(),B=new MutationObserver(h=>{let r=h.some(({target:e})=>e.matches(".admin-route-sections"));r&&T(),(r||h.some(({target:e})=>e.closest(".admin-ui-page-head")||e.parentElement?.matches(".admin-route-sections")))&&s()}),B.observe(u,{childList:!0,subtree:!0}),s())}window.addEventListener("beforeunload",()=>{B&&(B.disconnect(),B=null)}),Object.assign(window.AdminRouter,{init:N,syncSectionLayout:T})})()});var dt=we(()=>{(function(c,v){"use strict";let p="data-quick-action-host",_="admin-quick-action-bar";function B(M){if(M?.host instanceof HTMLElement)return M.host;let $=v.querySelector(".admin-dash-main");if(!$)return v.body;let y=$.querySelector(`[${p}]`);if(!y){y=v.createElement("div"),y.setAttribute(p,"");let b=$.querySelector(".admin-dash-topbar"),E=$.querySelector("[data-admin-tabs-host]")||b;E&&E.parentNode?E.insertAdjacentElement("afterend",y):$.prepend(y)}return y}function L(M,$){typeof c.showToast=="function"&&c.showToast(M,$!==!1)}function D({label:M,undoLabel:$,onUndo:y,windowMs:b}){let P=B(),E=P.querySelector("."+_);E&&E.remove();let A=v.createElement("div");A.className=_,A.setAttribute("role","status"),A.setAttribute("aria-live","polite");let x=v.createElement("span");x.className=_+"-text",x.textContent="\u2713 "+M,A.appendChild(x);let H=v.createElement("button");H.type="button",H.className=_+"-undo",H.textContent="\u21B6 "+($||ServerI18n.t("qaUndoLabel")),A.appendChild(H);let k=()=>{A.classList.add("is-leaving"),setTimeout(()=>A.remove(),200)},m=setTimeout(k,b||5e3);return H.addEventListener("click",async()=>{clearTimeout(m),H.disabled=!0,H.textContent=ServerI18n.t("qaUndoing");try{await y(),L(ServerI18n.t("qaUndone"),!0)}catch(l){L(ServerI18n.t("qaUndoFailed",{msg:l?.message||String(l)}),!1)}finally{k()}}),P.appendChild(A),requestAnimationFrame(()=>A.classList.add("is-entering")),A}function T(M){if(!M||typeof M!="object")return;let $=M.label||ServerI18n.t("qaDone");M.toast!==!1&&L($,!0),M.undo&&typeof M.undo.run=="function"&&D({label:$,undoLabel:M.undo.label,onUndo:M.undo.run,windowMs:M.undo.window})}function N(){v.querySelectorAll("."+_).forEach(M=>M.remove())}c.AdminQuickAction={fire:T,dismissAll:N}})(window,document)});var ct=we(()=>{(function(){"use strict";let c="admin-hud-modal-root",v=null,p=null,_='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function B(){let N=document.getElementById(c);return N?Array.prototype.slice.call(N.querySelectorAll(_)).filter(M=>M.offsetParent!==null||M===document.activeElement):[]}function L(N){let M=document.getElementById(c);if(M&&M.remove(),v&&(v(N),v=null),document.removeEventListener("keydown",D),p&&typeof p.focus=="function")try{p.focus()}catch{}p=null}function D(N){if(N.key==="Escape"){N.preventDefault(),L(!1);return}if(N.key==="Tab"){let M=B();if(!M.length){N.preventDefault();return}let $=M[0],y=M[M.length-1],b=document.activeElement;N.shiftKey?(b===$||!M.includes(b))&&(N.preventDefault(),y.focus()):(b===y||!M.includes(b))&&(N.preventDefault(),$.focus())}}function T(N){return new Promise(M=>{v&&L(!1),v=M,p=document.activeElement;let{icon:$="\u26A0",title:y=ServerI18n.t("hudConfirmTitle"),subtitle:b="",severity:P="warn",body:E="",titleText:A,bodyText:x,confirmLabel:H=ServerI18n.t("hudConfirmLabel"),cancelLabel:k=ServerI18n.t("cancel"),width:m=480,defaultFocus:l}=N||{},w=document.createElement("div");w.id=c,w.className=`admin-hud-modal admin-hud-modal--${P}`,w.setAttribute("role","dialog"),w.setAttribute("aria-modal","true"),w.setAttribute("aria-labelledby","admin-hud-modal-title");let d=b?`<div class="admin-hud-modal__subtitle">${b}</div>`:"",i=typeof E=="string"?E:"",a=typeof E!="string"&&E&&E.nodeType;if(w.innerHTML=`
        <div class="admin-hud-modal__backdrop" data-modal-action="cancel"></div>
        <div class="admin-hud-modal__panel" style="width:${m}px;max-width:calc(100% - 32px)">
          <div class="admin-hud-modal__head">
            <span class="admin-hud-modal__icon">${$}</span>
            <div>
              <div class="admin-hud-modal__title" id="admin-hud-modal-title">${y}</div>
              ${d}
            </div>
          </div>
          <div class="admin-hud-modal__body" data-modal-body>${i}</div>
          <div class="admin-hud-modal__foot">
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--cancel" data-modal-action="cancel">${k}</button>
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--confirm" data-modal-action="confirm">${H}</button>
          </div>
        </div>`,A!=null){let s=w.querySelector(".admin-hud-modal__title");s&&(s.textContent=String(A))}if(x!=null){let s=w.querySelector("[data-modal-body]");s&&(s.textContent=String(x))}if(a){let s=w.querySelector("[data-modal-body]");s.innerHTML="",s.appendChild(E)}w.addEventListener("click",function(s){let u=s.target.closest("[data-modal-action]");u&&(s.stopPropagation(),L(u.dataset.modalAction==="confirm"))}),document.body.appendChild(w),document.addEventListener("keydown",D);let o=l==="cancel"||l==="confirm"?l:P==="danger"?"cancel":"confirm";requestAnimationFrame(()=>{w.querySelector(`.admin-hud-modal__btn--${o}`)?.focus({focusVisible:!0})})})}window.HudConfirm={open:T}})()});var ut=we(()=>{(function(){"use strict";var c=8,v=30;function p(x,H){return window.ServerI18n?window.ServerI18n.t(x,H):x}function _(x,H){return x?x.length>H?x.slice(0,H)+"\u2026":x:""}function B(x){return p(x==="keyword"?"blockLabelKeyword":"blockLabelFingerprint")}function L(x,H){return x==="keyword"?_(H,v):H.slice(0,c)}async function D(x,H,k){if(!H)return{ok:!1,error:"empty-value"};try{var m={type:x==="keyword"?"keyword":"fingerprint",value:H};k&&(m.reason=k);var l=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m)});return l.ok?{ok:!0}:{ok:!1,error:"HTTP "+l.status}}catch(w){return{ok:!1,error:w&&w.message||"network"}}}async function T(x,H,k){if(!x)return{ok:!1,error:"empty-fingerprint"};var m=parseInt(H||0,10)||0;try{var l=await window.csrfFetch("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:x,duration_s:m,reason:k||"",kind:"ban"})});return l.ok?{ok:!0}:{ok:!1,error:"HTTP "+l.status}}catch(w){return{ok:!1,error:w&&w.message||"network"}}}async function N(x){if(!x)return{ok:!1,error:"empty-message-id"};try{var H=await window.csrfFetch("/admin/overlay/recall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:x})});return H.ok?{ok:!0}:{ok:!1,error:"HTTP "+H.status}}catch(k){return{ok:!1,error:k&&k.message||"network"}}}function M(x,H){return window.HudConfirm?window.HudConfirm.open({icon:"\u2298",title:p("lfBlockTitle"),subtitle:p("cfmSubBlockFuture"),severity:"danger",bodyText:p("blockConfirm").replace("{label}",B(x)).replace("{display}",L(x,H)),confirmLabel:p("lfBlockTitle")}):(window.showToast&&window.showToast(p("blockFailed"),!1),Promise.resolve(!1))}function $(x,H,k){window.showToast&&window.showToast(x?p(H,k||{}):p("blockFailed"),!!x)}async function y(x,H){if(!x||(H=H||{},!H.skipConfirm&&!await M("keyword",x)))return!1;var k=await D("keyword",x);return $(k.ok,"blockFallback",{label:B("keyword"),display:L("keyword",x)}),k.ok}async function b(x,H){if(!x||(H=H||{},!H.skipConfirm&&!await M("fingerprint",x)))return!1;var k=await D("fingerprint",x,H.reason);return $(k.ok,"blockFallback",{label:B("fingerprint"),display:L("fingerprint",x)}),k.ok}function P(x){var H=window.AdminUtils&&window.AdminUtils.escapeHtml;return H?H(x):String(x??"").replace(/[&<>"']/g,function(k){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[k]})}async function E(x){x=x||{};var H=x.fp;if(!H||H==="\u2014")return null;if(!window.HudConfirm)return window.showToast&&window.showToast(p("blockFailed"),!1),null;for(var k=x.nick||p("msgDrawerAnonymous"),m=0,l=0;l<H.length;l++)m=m*31+H.charCodeAt(l)&65535;m=m%360;var w=document.createElement("div");w.innerHTML='<div class="admin-bancfm-target"><span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 '+m+')">'+P(k.slice(0,2).toUpperCase())+'</span><div class="admin-bancfm-meta"><div class="nick">@'+P(k)+'</div><div class="fp">fp:'+P(H.slice(0,12))+"</div>"+(x.meta?'<div class="ip">'+P(x.meta)+"</div>":"")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+P(p("msgDrawerBanDurationLabel"))+'</div><div class="admin-bancfm-duration" role="radiogroup" aria-label="'+P(p("msgDrawerBanDurationLabel"))+'">'+[["3600","msgDrawerDurationHour1"],["86400","msgDrawerDurationHour24"],["604800","msgDrawerDurationDay7"],["0","msgDrawerPermanent"]].filter(function(o){return!x.permanentOnly||o[0]==="0"}).map(function(o){var s=o[0]==="0";return'<span class="admin-bancfm-dchip'+(s?" is-active":"")+'" role="radio" aria-checked="'+s+'" tabindex="0" data-ban-duration="'+o[0]+'">'+P(p(o[1]))+"</span>"}).join("")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+P(p("msgDrawerReasonLabel"))+'</div><input type="text" class="admin-bancfm-reason" data-ban-reason placeholder="'+P(p("msgDrawerReasonPlaceholder"))+'" maxlength="200" /></div><div class="admin-bancfm-warn">'+P(p("msgDrawerBanWarn"))+"</div>";function d(o){w.querySelectorAll(".admin-bancfm-dchip").forEach(function(s){s.classList.remove("is-active"),s.setAttribute("aria-checked","false")}),o.classList.add("is-active"),o.setAttribute("aria-checked","true")}w.addEventListener("click",function(o){var s=o.target.closest("[data-ban-duration]");s&&d(s)}),w.addEventListener("keydown",function(o){if(!(o.key!=="Enter"&&o.key!==" ")){var s=o.target.closest("[data-ban-duration]");s&&(o.preventDefault(),d(s))}});var i=await window.HudConfirm.open({icon:"\u2298",title:p("msgDrawerBanConfirmTitle"),subtitle:p("cfmSubBanConfirm"),severity:"danger",body:w,confirmLabel:p("msgDrawerConfirmBan"),cancelLabel:p("cancel"),width:480});if(!i)return null;var a=w.querySelector(".admin-bancfm-dchip.is-active");return{seconds:a&&parseInt(a.dataset.banDuration||"0",10)||0,label:a?a.textContent.trim():p("msgDrawerPermanent"),reason:((w.querySelector("[data-ban-reason]")||{}).value||"").trim()}}function A(x,H){return H.seconds>0?T(x,H.seconds,H.reason):D("fingerprint",x,H.reason)}window.AdminModeration={chooseFingerprintBan:E,applyFingerprintBan:A,callBlock:D,banFingerprint:T,recall:N,blockKeyword:y,blockFingerprint:b}})()});var mt=we(()=>{(function(){"use strict";function v(T){let N=document.createElement("div");return N.className="admin-skel-slow",N.hidden=!0,N.textContent=window.ServerI18n&&ServerI18n.t("skeletonSlowHint")||"\u9023\u7DDA\u8F03\u6162\u2026",T.appendChild(N),setTimeout(function(){N.isConnected&&(N.hidden=!1)},3e3),T}function p(T,N){let M=document.createElement("div");if(M.className="admin-skel "+(T||""),N)for(let $ in N)M.style[$]=N[$];return M}function _({rows:T=8}={}){let N=document.createElement("div");N.className="admin-skel-card admin-skel-list";let M=document.createElement("div");M.className="admin-skel-list__head",[60,80,140,200,80].forEach($=>{M.appendChild(p("admin-skel-bar",{width:$+"px",height:"10px"}))}),N.appendChild(M);for(let $=0;$<T;$++){let y=document.createElement("div");y.className="admin-skel-list__row",y.appendChild(p("admin-skel-circle",{width:"24px",height:"24px"}));let b=document.createElement("div");b.className="admin-skel-list__col",b.appendChild(p("admin-skel-bar",{width:50+$*13%40+"%",height:"10px"})),b.appendChild(p("admin-skel-bar",{width:30+$*7%30+"%",height:"8px"})),y.appendChild(b),y.appendChild(p("admin-skel-bar",{width:"60px",height:"10px"})),N.appendChild(y)}return v(N)}function B({cols:T=4}={}){let N=document.createElement("div");N.className="admin-skel-stats",N.style.gridTemplateColumns=`repeat(${T}, 1fr)`;for(let M=0;M<T;M++){let $=document.createElement("div");$.className="admin-skel-card admin-skel-tile",$.appendChild(p("admin-skel-bar",{width:"60px",height:"8px"})),$.appendChild(p("admin-skel-bar",{width:"80px",height:"28px"})),$.appendChild(p("admin-skel-bar",{width:"100%",height:"18px"})),$.appendChild(p("admin-skel-bar",{width:"90px",height:"8px"})),N.appendChild($)}return v(N)}function L(){let T=document.createElement("div");T.className="admin-skel-card admin-skel-chart";let N=document.createElement("div");N.className="admin-skel-chart__head",N.appendChild(p("admin-skel-bar",{width:"120px",height:"10px"}));let M=document.createElement("span");M.style.flex="1",N.appendChild(M),N.appendChild(p("admin-skel-bar",{width:"80px",height:"10px"})),T.appendChild(N);let $=document.createElement("div");$.className="admin-skel-chart__body";let y=document.createElement("div");y.className="admin-skel-chart__y",[100,75,50,25,0].forEach(()=>y.appendChild(p("admin-skel-bar",{width:"24px",height:"6px"}))),$.appendChild(y);let b=document.createElement("div");return b.className="admin-skel-chart__bars",[38,55,22,70,48,33,62,45,78,28,52,41,67,31,58,49,73,36,51,64,29,47,56,39].forEach(E=>b.appendChild(p("admin-skel-bar admin-skel-chart__bar",{height:E+"%"}))),$.appendChild(b),T.appendChild($),v(T)}function D(T,N){let M={listRows:_,statsTiles:B,chart:L}[T];return M?M(N||{}).outerHTML:""}window.AdminSkeletons={listRows:_,statsTiles:B,chart:L,html:D}})()});var pt=we(()=>{(function(){"use strict";let c={cyan:"var(--color-ink-accent)",amber:"var(--color-ink-warning)",lime:"var(--color-ink-success)",crimson:"var(--color-ink-error)",textDim:"var(--color-text-muted)"},v={sessions:{icon:"\u25F7",titleKey:"emptySessionsTitle",descKey:"emptySessionsDesc",actionLabelKey:"emptySessionsAction",action:()=>{location.hash="#/overlay"},accent:c.cyan},polls:{icon:"\u22B7",titleKey:"emptyPollsTitle",descKey:"emptyPollsDesc",actionLabelKey:"emptyPollsAction",action:()=>{location.hash="#/polls"},accent:c.amber},audience:{icon:"\u25C9",titleKey:"emptyAudienceTitle",descKey:"emptyAudienceDesc",accent:c.lime},events:{icon:"\u2299",titleKey:"emptyEventsTitle",descKey:"emptyEventsDesc",accent:c.lime},messages:{icon:"\u2261",titleKey:"emptyMessagesTitle",descKey:"emptyMessagesDesc",accent:c.cyan},blacklist:{icon:"\u2298",titleKey:"emptyBlacklistTitle",descKey:"emptyBlacklistDesc",actionLabelKey:"emptyBlacklistAction",action:()=>{location.hash="#/moderation/blacklist"},accent:c.crimson},filters:{icon:"\u26A1",titleKey:"emptyFiltersTitle",descKey:"emptyFiltersDesc",actionLabelKey:"emptyFiltersAction",action:()=>{location.hash="#/moderation"},accent:c.amber},scheduler:{icon:"\u25F7",titleKey:"emptySchedulerTitle",descKey:"emptySchedulerDesc",actionLabelKey:"emptySchedulerAction",action:()=>{location.hash="#/system/scheduler"},accent:c.cyan}};function p(B){let{icon:L="\xB7",title:D="",desc:T="",accent:N=c.cyan,ctaAccent:M,actionLabel:$,action:y,extra:b}=B||{},P=document.createElement("div");P.className="admin-empty",P.dataset.empty="1",P.style.setProperty("--admin-empty-accent",N),M&&P.style.setProperty("--admin-empty-cta",M);let E=document.createElement("div");if(E.className="admin-empty__icon",E.textContent=L,P.appendChild(E),D){let A=document.createElement("div");A.className="admin-empty__title",A.textContent=D,P.appendChild(A)}if(T){let A=document.createElement("div");A.className="admin-empty__desc",A.textContent=T,P.appendChild(A)}if($){let A=document.createElement("button");A.type="button",A.className="admin-empty__btn",A.textContent=$,typeof y=="function"&&A.addEventListener("click",y),P.appendChild(A)}if(b){let A=document.createElement("div");A.className="admin-empty__extra",typeof b=="string"?A.innerHTML=b:A.appendChild(b),P.appendChild(A)}return P}function _(B){let L=v[B];if(!L)return p({title:ServerI18n.t("emptyNoData"),desc:""});let D=Object.assign({},L,{title:L.titleKey?ServerI18n.t(L.titleKey):L.title,desc:L.descKey?ServerI18n.t(L.descKey):L.desc,actionLabel:L.actionLabelKey?ServerI18n.t(L.actionLabelKey):L.actionLabel});return p(D)}window.AdminEmpty={render:_,renderCustom:p,PRESETS:v}})()});var ft=we(()=>{(function(){"use strict";var c=8;function v(D){return D?String(D).slice(0,c):""}function p(D){if(!D||typeof D!="object")return{nickname:"",fp:"",ip:""};var T=D.fingerprint||D.fp||D.hash||"",N=D.clientIp||D.client_ip||D.ip||"",M=D.nickname||D.nick||"";return{nickname:String(M||""),fp:String(T||""),ip:String(N||"")}}function _(D){if(!D||!window.crypto||!window.crypto.subtle||!window.TextEncoder)return Promise.resolve(null);try{var T=new TextEncoder().encode(String(D));return window.crypto.subtle.digest("SHA-256",T).then(function(N){var M=Array.from(new Uint8Array(N));return M.map(function($){return $.toString(16).padStart(2,"0")}).join("").slice(0,12)}).catch(function(){return null})}catch{return Promise.resolve(null)}}function B(D){if(location.hash!=="#/system")try{location.hash="#/system"}catch{}var T=document.getElementById("sec-fingerprints");if(T&&!T.open&&(T.open=!0),T)try{T.scrollIntoView({behavior:"smooth",block:"start"})}catch{}_(D).then(function(N){if(N)var M=0,$=setInterval(function(){M+=1;var y=document.querySelector('[data-fp-hash="'+N+'"]');if(y){clearInterval($),y.classList.add("admin-identity-flash"),setTimeout(function(){y.classList.remove("admin-identity-flash")},2e3);try{y.scrollIntoView({behavior:"smooth",block:"center"})}catch{}}else M>12&&clearInterval($)},250)})}function L(D){D=D||{};var T=D.nickname||"",N=D.fp||"",M=D.ip||"",$=!!D.compact,y=typeof D.onNicknameClick=="function"?D.onNicknameClick:null,b=typeof D.onFpClick=="function"?D.onFpClick:B,P=document.createElement("span");P.className="admin-identity-row";var E;if(y?(E=document.createElement("button"),E.type="button",E.className="admin-identity-nick is-clickable",E.addEventListener("click",function(l){l.stopPropagation(),y(T)})):(E=document.createElement("span"),E.className="admin-identity-nick"),T)E.textContent="@"+T;else{var A="guest";try{if(typeof ServerI18n<"u"&&ServerI18n.t){var x=ServerI18n.t("anonymousPlaceholder");x&&x!=="anonymousPlaceholder"&&(A=x)}}catch{}E.textContent="@"+A,E.classList.add("is-guest")}if(T&&(E.title=T),P.appendChild(E),N){var H;if(b?(H=document.createElement("button"),H.type="button",H.className="admin-identity-fp is-clickable",H.addEventListener("click",function(l){l.stopPropagation(),b(N)})):(H=document.createElement("span"),H.className="admin-identity-fp"),N==="new"){var k=document.createElement("span");k.className="admin-identity-dot",H.appendChild(k),H.appendChild(document.createTextNode("fp:new"))}else H.textContent="fp:"+v(N);H.title=N,P.appendChild(H)}if(M&&!$){var m=document.createElement("span");m.className="admin-identity-ip",m.textContent=M,m.title=M,P.appendChild(m)}return P}window.AdminIdentity={render:L,parse:p,focusFingerprint:B,hashFp:_,FP_DISPLAY_LEN:c}})()});var vt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(n,f){return window.csrfFetch(n,f)}function p(n,f){return window.showToast(n,f)}let _="default",B=[],L={},D=null,T=!1,N="sec-themes";function M(){let n=f=>c(ServerI18n.t(f));return`
      <div id="${N}" class="admin-style-themes lg:col-span-2">
        <div class="admin-style-themes-head">
          <span class="admin-ui-group-label" data-i18n="styleThemePacks">${n("styleThemePacks")}</span>
          <span class="admin-style-themes-actions">
            <button type="button" class="admin-ui-action" id="themeNewBtn">${n("themesNewBtn")}</button>
            <button type="button" id="themeReloadBtn" class="admin-ui-action admin-theme-reload-action">${n("themesReloadBtn")}</button>
          </span>
        </div>
        <div id="themesList">
          <span class="theme-pack-muted" style="padding:14px">${n("themesLoading")}</span>
        </div>
        <!-- \u300C<\u4E3B\u984C> \xB7 \u7D30\u90E8\u8A2D\u5B9A\u300D\uFF08\u8A2D\u8A08\u7A3F 08 \xB7 T1\uFF09\u3002\u4E3B\u984C\u6A94\u672C\u8EAB\u662F repo \u88E1\u7684
             YAML\uFF0C\u6539\u5B83\u7B49\u65BC\u6539\u7A0B\u5F0F\u78BC\uFF1B\u9019\u88E1\u8ABF\u7684\u503C\u5B58\u6210\u4E00\u5C64\u8986\u5BEB\uFF0C\u758A\u5728 YAML \u4E4B\u4E0A\u3002
             \u63CF\u908A\u8207\u9670\u5F71\u662F\u6A23\u5F0F\u8868\u7684\u5169\u5217\uFF0C\u9019\u88E1\u5269\u4E0B\u5C11\u7528\u7684\u5B57\u578B\u8207\u9810\u8A2D\u984F\u8272\u3002 -->
        <details class="admin-dsp2-fold admin-style-themes-detail" data-theme-detail-fold>
          <summary id="themeDetailLabel">\u2014</summary>
          <div class="admin-ui-group" id="themeDetail" data-theme-detail>
            <div class="admin-ui-group-row is-tall">
              <label class="lbl" for="themeOvFont">${n("themeDetailFont")}</label>
              <span class="val">
                <select class="admin-ui-input" data-theme-ov="font_family" id="themeOvFont"></select>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <label class="lbl" for="themeOvColor">${n("themeDetailColor")}
                <span class="sub">${n("themeDetailColorHint")}</span>
              </label>
              <span class="val">
                <input type="color" class="admin-ui-input" data-theme-ov="color" id="themeOvColor" />
                <button type="button" class="admin-ui-action" data-theme-ov-clear="color" hidden>${n("themeDetailFontInherit")}</button>
              </span>
            </div>
          </div>
          <div class="theme-pack-sample" id="themeDetailPreview">
            <span class="theme-pack-sample-label">${n("themesSampleLabel")}</span>
            <span class="theme-pack-sample-line" data-theme-preview-line>
              <span class="theme-pack-sample-nick">${c(A)}</span>${c(ServerI18n.t("viewerPreviewSample"))}
            </span>
          </div>
        </details>
      </div>`}function $(){if(document.getElementById(N))return!1;let n=document.getElementById("settings-grid");return n?(n.insertAdjacentHTML("beforeend",M()),!0):!1}function y(){document.dispatchEvent(new CustomEvent("admin-themes-changed",{detail:{active:_}}))}function b(){let n=document.getElementById("themesList");n&&window.AdminSkeletons&&(n.innerHTML="",n.appendChild(window.AdminSkeletons.listRows({rows:4})))}async function P(n){n&&T||b();try{let f=await v("/admin/themes");if(!f.ok)return!1;let I=await f.json();return _=I.active||"default",B=I.themes||[],L=I.overrides||{},D=I.style_defaults||null,T=!0,w(B,_),a(),y(),!0}catch(f){return console.warn("[Themes] Failed to fetch themes:",f),!1}}async function E(n){let f;try{f=await v("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:n})})}catch{return{ok:!1,error:""}}return f.ok?(_=n,await P(!0)||(D=null,w(B,n),a(),y()),{ok:!0,error:""}):{ok:!1,error:(await f.json().catch(()=>({}))).error||""}}var A="guest";function x(n,f){var I=String(n||"").trim();return/^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\))$/.test(I)?I:f}function H(n){var f=String(n||"").trim(),I=f.match(/^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/);return I&&(f="#"+I[1]+I[1]+I[2]+I[2]+I[3]+I[3]),/^[0-9a-fA-F]{6}$/.test(f)&&(f="#"+f),/^#[0-9a-fA-F]{6}$/.test(f)?f.toLowerCase():null}function k(n){var f=L[n.name]||{},I=D&&D.Color&&D.Color.global;return H(f.color)||H(I)||"#ffffff"}function m(n){var f=n.styles||{},I=k(n),C=["color:"+I];if(f.textStroke){var F=Math.max(0,Math.min(6,Number(f.strokeWidth)||0));C.push("-webkit-text-stroke:"+F+"px "+x(f.strokeColor,"#000000")),C.push("paint-order:stroke fill")}if(f.textShadow){var U=Math.max(0,Math.min(40,Number(f.shadowBlur)||0));C.push("text-shadow:0 0 "+U+"px "+I)}var V=(L[n.name]||{}).font_family||D&&D.FontFamily&&D.FontFamily.global;return V&&/^[\w\s-]{1,40}$/.test(V)&&C.push("font-family:'"+V+"', var(--font-sans)"),n.font&&Number(n.font.weight)&&C.push("font-weight:"+Math.max(100,Math.min(900,Number(n.font.weight)))),C.join(";")}function l(n){var f=n.bg&&n.bg.gradient;return f&&/^linear-gradient\([^;"'<>]{1,200}\)$/.test(String(f).trim())?"background:"+String(f).trim():""}function w(n,f){let I=document.getElementById("themesList");if(I){if(I.innerHTML="",n.length===0){I.innerHTML='<span class="theme-pack-muted" style="padding:14px">'+ServerI18n.t("noThemesFound")+"</span>";return}n.forEach(C=>{let F=C.name===f,U=c(ServerI18n.t("theme_"+C.name)!=="theme_"+C.name?ServerI18n.t("theme_"+C.name):C.label||C.name),V=document.createElement("div");V.className=`theme-pack-card${F?" is-active":""}`,V.innerHTML=`
        <div class="theme-pack-name">${U}</div>
        <div class="theme-pack-sample" style="${c(l(C))}">
          <span class="theme-pack-sample-label">${ServerI18n.t("themesSampleLabel")}</span>
          <span class="theme-pack-sample-line" style="${c(m(C))}">
            <span class="theme-pack-sample-nick">${c(A)}</span>
            ${c(ServerI18n.t("viewerPreviewSample"))}
          </span>
        </div>
        <div class="theme-pack-actions">
          ${C.custom?`<button class="admin-ui-action theme-delete-btn" data-theme="${c(C.name)}">${ServerI18n.t("themesDeleteBtn")}</button>`:""}
          ${F?'<span class="admin-ui-chip admin-theme-pack-status is-active">'+ServerI18n.t("themesActiveChip")+"</span>":`<button class="admin-ui-action is-primary admin-theme-pack-action theme-activate-btn" data-theme="${c(C.name)}">${ServerI18n.t("themesActivateBtn")}</button>`}
        </div>
      `,I.appendChild(V)}),I.querySelectorAll(".theme-delete-btn").forEach(C=>{C.addEventListener("click",async()=>{let F=C.dataset.theme;if(await window.HudConfirm.open({title:ServerI18n.t("themesDeleteBtn"),severity:"danger",body:ServerI18n.t("themesDeleteConfirm"),confirmLabel:ServerI18n.t("themesDeleteBtn"),cancelLabel:ServerI18n.t("cancel")}))try{let V=await v("/admin/themes/"+encodeURIComponent(F),{method:"DELETE"});if(!V.ok)throw new Error("HTTP "+V.status);p(ServerI18n.t("themeDeleted"),!0),P()}catch{p(ServerI18n.t("themesDeleteFailed"),!1)}})}),I.querySelectorAll(".theme-activate-btn").forEach(C=>{C.addEventListener("click",async()=>{let F=await E(C.dataset.theme);F.ok?p(ServerI18n.t("themeActivated"),!0):p(F.error||ServerI18n.t("setThemeFailed"),!1)})})}}function d(){return B.find(n=>n.name===_)||null}function i(n,f){let I=L[_]||{};if(I[n])return I[n];let C=f&&f.styles||{};return n==="stroke"?C.textStroke?Number(C.strokeWidth)>=3?"thick":"thin":"none":C.textShadow?Number(C.shadowBlur)>=10?"strong":"soft":"none"}function a(){let n=document.getElementById("themeDetail"),f=document.getElementById("themeDetailLabel");if(!n||!f)return;let I=d();if(!I)return;let C=ServerI18n.t("theme_"+I.name)!=="theme_"+I.name?ServerI18n.t("theme_"+I.name):I.label||I.name;f.textContent=ServerI18n.t("themeDetailGroup",{name:C});let F=L[_]||{},U=n.querySelector('[data-theme-ov="color"]');U&&(U.value=H(F.color)||k(I));let V=n.querySelector('[data-theme-ov-clear="color"]');V&&(V.hidden=!F.color),s(),u(I)}var o=[];function s(){let n=document.getElementById("themeOvFont");if(!n)return;let I=(L[_]||{}).font_family||"";n.innerHTML=`<option value="">${c(ServerI18n.t("themeDetailFontInherit"))}</option>`+o.map(C=>{let F=String(C.name||C);return`<option value="${c(F)}"${F===I?" selected":""}>${c(F)}</option>`}).join("")}function u(n){let f=document.querySelector("[data-theme-preview-line]");f&&f.setAttribute("style",m(n))}async function h(n){try{let f=await v("/admin/themes/"+encodeURIComponent(_)+"/overrides",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!f.ok)throw new Error("HTTP "+f.status);p(ServerI18n.t("themeDetailSaved"),!0),await P(!0)}catch{p(ServerI18n.t("themeDetailSaveFailed"),!1)}}function r(){let n=document.getElementById("themeDetail");n&&(n.addEventListener("change",f=>{let I=f.target.closest("[data-theme-ov]");I&&h({[I.getAttribute("data-theme-ov")]:I.value})}),n.addEventListener("click",f=>{let I=f.target.closest("[data-theme-ov-clear]");I&&h({[I.getAttribute("data-theme-ov-clear")]:""})}))}function e(){let n=document.getElementById("themeNewBtn");n&&n.addEventListener("click",async()=>{let f=window.prompt(ServerI18n.t("themesNewPrompt"),"");if(!(!f||!f.trim()))try{let I=await v("/admin/themes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:f.trim(),base:_})});if(!I.ok)throw new Error("HTTP "+I.status);p(ServerI18n.t("themeCreated"),!0),P()}catch{p(ServerI18n.t("themesNewFailed"),!1)}})}function t(){let n=$();if(P(),!n)return;r(),e();let f=document.getElementById("themeReloadBtn");f&&f.addEventListener("click",async()=>{try{(await v("/admin/themes/reload",{method:"POST",headers:{"Content-Type":"application/json"}})).ok?(p(ServerI18n.t("themesReloaded")),P()):p(ServerI18n.t("themesReloadFailed"),!1)}catch{p(ServerI18n.t("themesReloadFailed"),!1)}})}window.AdminThemes={init:t,setFontOptions(n){o=n,s()},segOf(n){let f=d();return T&&f?i(n,f):null},activeStyles(){let n=d();return n&&n.styles||{}},styleDefaults(){return D},activate:E,refresh(){return P(!0)},setSeg(n,f){return n!=="stroke"&&n!=="shadow"?Promise.resolve():h({[n]:f})}}})()});var ht=we(()=>{(function(){"use strict";function c(g,S){return window.csrfFetch(g,S)}function v(g,S){return window.showToast(g,S)}var p=window.ServerI18n;function _(g,S){return window.AdminUtils.styleTag(g,S)}let B=null;function L(){let g=document.getElementById("effectEditModal");return g?Array.from(g.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(S=>!S.hasAttribute("disabled")&&S.getAttribute("aria-hidden")!=="true"):[]}function D(g){let S=document.getElementById("effectEditModal");if(!S||S.classList.contains("hidden"))return;if(g.key==="Escape"){g.preventDefault(),T();return}if(g.key!=="Tab")return;let j=L();if(j.length===0){g.preventDefault();return}let q=j[0],K=j[j.length-1],X=document.activeElement;g.shiftKey&&X===q?(g.preventDefault(),K.focus()):!g.shiftKey&&X===K&&(g.preventDefault(),q.focus())}function T(){let g=document.getElementById("effectEditModal");g&&(g.classList.add("hidden"),g.classList.remove("flex"),g.removeEventListener("keydown",D),B&&(B.focus(),B=null))}let N={blink:"dme-blink 0.6s step-start infinite",bounce:"dme-bounce 0.6s ease-in-out infinite",glow:"dme-glow-medium 1.2s ease-in-out infinite",rainbow:"dme-rainbow 2s linear infinite",shake:"dme-shake 0.25s ease-in-out infinite",spin:"dme-spin 1.5s linear infinite normal",wave:"dme-wave 0.5s ease-in-out infinite",zoom:"dme-zoom 0.8s ease-in-out infinite"};window.AdminEffectsMeta={isBuiltin:function(g){return!!N[g]}};let M=new Map,$=new Map;function y(g){if(!g||!g.styleId||!g.keyframes)return;let S="dme-user-"+g.styleId;if(document.getElementById(S))return;let j=document.createElement("style");j.id=S,j.textContent=g.keyframes,document.head.appendChild(j)}async function b(g){if(M.has(g))return M.get(g);if($.has(g))return $.get(g);let S=(async()=>{try{let j=await c(`/admin/effects/${encodeURIComponent(g)}/content`);if(!j.ok)throw new Error("content fetch failed");let q=await j.json(),K=q&&q.content||"";if(!K)throw new Error("empty content");let X=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:K,params:{}})});if(!X.ok)throw new Error("preview failed");let ee=await X.json();if(!ee||!ee.animation)throw new Error("no animation");return y(ee),M.set(g,ee),ee}catch{return M.set(g,"failed"),null}finally{$.delete(g)}})();return $.set(g,S),S}function P(g,S){let j=g.querySelector(".effect-demo-text");if(!j)return;j.style.animation=S.animation||"",S.animationComposition&&(j.style.animationComposition=S.animationComposition),j.style.animationPlayState="paused";let q=A();q&&q.observe(g)}let E=null;function A(){return E||(typeof IntersectionObserver>"u"?null:(E=new IntersectionObserver(g=>{g.forEach(S=>{let j=S.target.querySelector(".effect-demo-text");j&&(j.style.animationPlayState=S.intersectionRatio>=.5?"running":"paused")})},{threshold:[0,.5,1]}),E))}let x=null;function H(g){let S=document.getElementById("effectPreviewParams");if(!S)return{};let j;try{let K=g.split(`
`),X=!1,ee=0,ie=null,ce=0,me={};for(let Te of K){let Ie=Te.trimStart(),Le=Te.length-Ie.length;if(Ie.startsWith("params:")){X=!0,ee=Le;continue}if(!X||Ie===""||Ie.startsWith("#"))continue;if(Le<=ee&&!Ie.startsWith("params:")){X=!1;continue}let Q=Ie.match(/^([a-zA-Z0-9_]+):\s*$/);if(Q&&Le===ee+2){ie=Q[1],ce=Le,me[ie]={};continue}if(ie&&Le>ce){let te=Ie.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);if(te){let de=te[1],re=te[2].trim();if((re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),de!=="options"){let pe=Number(re);me[ie][de]=isNaN(pe)?re:pe}}if(Ie.startsWith("- value:")){me[ie].options||(me[ie].options=[]);let de=Ie.match(/^- value:\s*(.+)$/);if(de){let re=de[1].trim();(re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),me[ie].options.push({value:re,label:re})}}if(Ie.startsWith("label:")&&me[ie].options&&me[ie].options.length>0){let de=Ie.match(/^label:\s*(.+)$/);if(de){let re=de[1].trim();(re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),me[ie].options[me[ie].options.length-1].label=re}}}}j=me}catch{j={}}S.innerHTML="";let q={};for(let[K,X]of Object.entries(j||{})){let ee=X.type||"float",ie=document.createElement("div");ie.className="flex flex-col gap-0.5";let ce=document.createElement("label");if(ce.className="font-mono",ce.style.cssText="font-size:0.65rem;color:var(--color-text-muted)",ce.textContent=`${K} (${ee})`,ie.appendChild(ce),ee==="select"&&Array.isArray(X.options)){let me=document.createElement("select");me.className="admin-ui-select",me.style.cssText="font-size:13px;padding:4px 8px",me.dataset.paramKey=K;for(let Te of X.options){let Ie=document.createElement("option");Ie.value=Te.value,Ie.textContent=Te.label||Te.value,Te.value===String(X.default)&&(Ie.selected=!0),me.appendChild(Ie)}q[K]=String(X.default||X.options[0]&&X.options[0].value||""),me.addEventListener("change",()=>{l()}),ie.appendChild(me)}else{let me=X.min!=null?X.min:0,Te=X.max!=null?X.max:10,Ie=X.step!=null?X.step:ee==="int"?1:.1,Le=X.default!=null?X.default:me,Q=document.createElement("div");Q.className="flex items-center gap-2";let te=document.createElement("input");te.type="range",te.min=me,te.max=Te,te.step=Ie,te.value=Le,te.dataset.paramKey=K,te.className="flex-1",te.style.accentColor="var(--color-primary)";let de=document.createElement("span");de.className="font-mono",de.style.cssText="font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right",de.textContent=String(Le),te.addEventListener("input",()=>{de.textContent=te.value,l()}),Q.appendChild(te),Q.appendChild(de),ie.appendChild(Q),q[K]=Le}S.appendChild(ie)}return q}function k(){let g=document.getElementById("effectPreviewParams");if(!g)return{};let S={};return g.querySelectorAll("[data-param-key]").forEach(j=>{S[j.dataset.paramKey]=j.type==="range"?Number(j.value):j.value}),S}async function m(){let g=document.getElementById("effectEditModalTextarea"),S=document.getElementById("effectPreviewText"),j=document.getElementById("effectPreviewStyle"),q=document.getElementById("effectPreviewError");if(!g||!S||!j)return;let K=g.value;if(!K||K===p.t("effectLoadContent")||K===p.t("effectsNetworkError"))return;let X=k();q?.classList.add("hidden");try{let ee=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:K,params:X})}),ie=await ee.json().catch(()=>({}));ee.ok?(j.textContent=ie.keyframes||"",S.style.animation=ie.animation||"none",S.style.animationComposition=ie.animationComposition||""):(S.style.animation="none",j.textContent="",q&&(q.textContent=ie.error||p.t("previewFailed"),q.classList.remove("hidden")))}catch{S.style.animation="none",j.textContent="",q&&(q.textContent=p.t("effectsNetworkError"),q.classList.remove("hidden"))}}function l(){clearTimeout(x),x=setTimeout(()=>m(),500)}async function w(){document.getElementById("effectEditModal")||(document.body.insertAdjacentHTML("beforeend",`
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
      `),document.getElementById("effectEditModalClose").addEventListener("click",T),document.getElementById("effectEditModalCancel").addEventListener("click",T),document.getElementById("effectEditModal").addEventListener("click",K=>{K.target===K.currentTarget&&T()}),document.getElementById("effectEditModalTextarea").addEventListener("input",()=>{let K=document.getElementById("effectEditModalTextarea");K&&(H(K.value),l())}),document.getElementById("effectPreviewRefreshBtn").addEventListener("click",()=>{m()}),document.getElementById("effectEditModalSave").addEventListener("click",async()=>{let K=document.getElementById("effectEditModal"),X=document.getElementById("effectEditModalTextarea"),ee=document.getElementById("effectEditModalSave"),ie=K?.dataset.effectName;if(!(!ie||!X)){ee.disabled=!0;try{let ce=await c("/admin/effects/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:ie,content:X.value})}),me=await ce.json().catch(()=>({}));ce.ok?(v(me.message||p.t("effectSaveFallback"),!0),T(),await a()):v(me.error||p.t("saveFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}finally{ee.disabled=!1}}})),await a(),document.getElementById("effectReloadBtn")?.addEventListener("click",async()=>{let K=document.getElementById("effectReloadBtn");K&&(K.disabled=!0);try{let X=await c("/admin/effects/reload",{method:"POST"}),ee=await X.json().catch(()=>({}));X.ok?(v(ee.message||p.t("effectsReloadFallback")),await a()):v(ee.error||p.t("reloadFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}finally{K&&(K.disabled=!1)}});async function g(K){if(!K)return;let X=new FormData;X.append("effectfile",K);try{let ee=await c("/admin/effects/upload",{method:"POST",body:X}),ie=await ee.json().catch(()=>({}));ee.ok?(v(ie.message||p.t("effectUploadFallback")),await a()):v(ie.error||p.t("uploadFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}}let S=document.getElementById("effectUploadInput"),j=S&&!S.dataset.uploadWired;j&&(S.dataset.uploadWired="1"),(j?S:null)?.addEventListener("change",async K=>{await g(K.target.files?.[0]),K.target.value=""});let q=document.getElementById("sec-effects-mgmt");if(q){let K=0,X=me=>{me.preventDefault(),K++,q.classList.add("is-drag")},ee=me=>{me.preventDefault()},ie=me=>{me.preventDefault(),K=Math.max(0,K-1),K===0&&q.classList.remove("is-drag")},ce=async me=>{me.preventDefault(),K=0,q.classList.remove("is-drag");let Te=me.dataTransfer?.files?.[0];if(Te){if(!/\.(dme|dme\.zip)$/i.test(Te.name)){v(p.t("fxToastBadExt"),!1);return}await g(Te)}};q.addEventListener("dragenter",X),q.addEventListener("dragover",ee),q.addEventListener("dragleave",ie),q.addEventListener("drop",ce)}}function d(g){let S=(g||"").toLowerCase();return S.startsWith("glow")||S.includes("neon")?"GLOW":S.startsWith("shake")?"SHAKE":S.startsWith("wave")||S.startsWith("spin")||S.startsWith("bounce")||S.startsWith("zoom")||S.startsWith("fire")||S.includes("motion")?"MOTION":S.startsWith("rainbow")||S.startsWith("blink")||S.includes("color")?"COLOR":S.startsWith("type")||S.includes("text")?"TEXT":"MISC"}let i={all:[],filter:"ALL",selected:null};async function a(){let g=document.getElementById("effectsList");if(g)try{let S=await c("/admin/effects");if(!S.ok){g.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+p.t("effectsLoadFailed")+"</span>";return}let j=await S.json();i.all=j.effects||[],o(),u()}catch{g.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+p.t("effectsNetworkError")+"</span>"}}function o(){let g=document.getElementById("effectsFilterRow");if(!g)return;let S={GLOW:0,MOTION:0,COLOR:0,SHAKE:0,TEXT:0,MISC:0};i.all.forEach(ee=>{S[d(ee.name)]+=1});let j=i.all.length,q=[["ALL",p.t("fxChipAll"),j],["GLOW",p.t("fxCatGlow"),S.GLOW],["MOTION",p.t("fxCatMotion"),S.MOTION],["COLOR",p.t("fxCatColor"),S.COLOR],["SHAKE",p.t("fxCatShake"),S.SHAKE],["TEXT",p.t("fxCatText"),S.TEXT]];S.MISC>0&&q.push(["MISC",p.t("fxCatMisc"),S.MISC]);let K=q.map(([ee,ie,ce])=>`<span class="hud-filter-chip ${i.filter===ee?"is-active":""}" data-effect-filter="${ee}">${ie} ${ce}</span>`).join(""),X=g.querySelector("[data-toolbar-spacer]");X?(g.querySelectorAll("[data-effect-filter]").forEach(ee=>ee.remove()),X.insertAdjacentHTML("beforebegin",K)):g.innerHTML=K,g.querySelectorAll("[data-effect-filter]").forEach(ee=>{ee.addEventListener("click",()=>{i.filter=ee.dataset.effectFilter,o(),u()})})}function s(g){let S=(ee,ie)=>{let ce=document.querySelector(ee);ce&&(ce.textContent=ie==null?"\u2014":String(ie))},j=g.length,q=g.filter(ee=>ee.enabled!==!1).length,K=new Set(g.map(ee=>d(ee.name))),X=g.filter(ee=>!N[ee.name]).length;S("[data-eflib-total]",j),S("[data-eflib-active]",q),S("[data-eflib-cats]",K.size),S("[data-eflib-user]",X)}function u(){let g=document.getElementById("effectsList");if(!g)return;let S=i.all;s(S);let j=i.filter==="ALL"?S:S.filter(q=>d(q.name)===i.filter);if(!j.length){g.innerHTML='<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">'+(S.length?p.t("fxNoFilterMatch"):p.t("noEffectsLoaded"))+"</span>";return}E&&E.disconnect(),g.innerHTML="",j.forEach(q=>{let K=d(q.name),X=K==="GLOW"?"is-glow":K==="COLOR"?"is-color":K==="TEXT"?"is-text":"",ee=N[q.name]||"",ie=!!ee,ce=document.createElement("div");ce.className="hud-effect-card"+(i.selected===q.name?" is-selected":""),ce.dataset.effectName=q.name,ce.title=[q.description,`file: ${q.filename}`].filter(Boolean).join(`
`);var me="effect_"+q.name;let Te=p.t(me)!==me?p.t(me):q.label||q.name,Ie=ie?"built-in":"user",Le=ee?`animation:${ee};animation-play-state:paused;`:"";if(ce.innerHTML=`
        <div class="hud-effect-card-preview effect-card-preview ${X}"><span class="effect-demo-text" style="${Le}">ABC</span></div>
        <div>
          <div class="hud-effect-card-name">${h(Te)}</div>
          <div class="hud-effect-card-meta">${h(p.t("fxCat"+K.charAt(0)+K.slice(1).toLowerCase())||K)} \xB7 ${h(Ie)} \xB7 ${h(q.name)}</div>
        </div>
        <div class="hud-effect-card-actions">
          <span class="hud-effect-chip is-on" data-role="on">ON</span>
          <button type="button" class="admin-ui-action" data-role="fire">${p.t("effectBroadcastNow")}</button>
          <button type="button" class="admin-ui-action" data-role="edit">${p.t("lbEdit")}</button>
          <button type="button" class="admin-ui-action is-danger" data-role="delete" style="margin-left:auto">${p.t("lbDelete")}</button>
        </div>
      `,g.appendChild(ce),ee){let re=A();re&&re.observe(ce)}else{let re=M.get(q.name);re&&re!=="failed"?(y(re),P(ce,re)):re!=="failed"&&b(q.name).then(pe=>{if(!pe)return;let ue=g.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(q.name)}"]`);ue&&P(ue,pe)})}ce.addEventListener("click",re=>{re.target.closest("[data-role]")||I(q)});let Q=ce.querySelector('[data-role="fire"]');Q.addEventListener("click",async()=>{if(!Q.disabled){Q.disabled=!0;try{let re=await c("/admin/effects/"+encodeURIComponent(q.name)+"/fire",{method:"POST"}),pe=await re.json();if(!re.ok||!pe.fired)throw new Error(pe.error||p.t("updateFailed"));v(p.t("effectBroadcastSent"),!0)}catch(re){v(re.message||p.t("effectsNetworkError"),!1)}finally{Q.disabled=!1}}});let te=ce.querySelector('[data-role="edit"]'),de=ce.querySelector('[data-role="delete"]');te.addEventListener("click",async()=>{let re=document.getElementById("effectEditModal"),pe=document.getElementById("effectEditModalTitle"),ue=document.getElementById("effectEditModalFile"),be=document.getElementById("effectEditModalTextarea"),Ee=document.getElementById("effectEditModalSave");if(!re)return;B=document.activeElement instanceof HTMLElement?document.activeElement:null,pe.textContent=q.label||q.name,ue.textContent=q.filename,be.value=p.t("effectLoadContent"),be.disabled=!0,Ee.disabled=!0,re.dataset.effectName=q.name,re.classList.remove("hidden"),re.classList.add("flex"),re.addEventListener("keydown",D),be.focus();let Ce=document.getElementById("effectPreviewText"),Fe=document.getElementById("effectPreviewStyle"),Me=document.getElementById("effectPreviewError"),Be=document.getElementById("effectPreviewParams");Ce&&(Ce.style.animation="none"),Fe&&(Fe.textContent=""),Me&&Me.classList.add("hidden"),Be&&(Be.innerHTML="");try{let Y=await c(`/admin/effects/${encodeURIComponent(q.name)}/content`),se=await Y.json().catch(()=>({}));Y.ok?(be.value=se.content||"",be.disabled=!1,Ee.disabled=!1,be.focus(),H(be.value),m()):(be.value=se.error||p.t("effectLoadContentFailed"),v(se.error||p.t("effectLoadContentFailed"),!1))}catch{be.value=p.t("effectsNetworkError"),v(p.t("effectsNetworkError"),!1)}}),de.addEventListener("click",async()=>{let re=q.label||q.name;if(await window.HudConfirm?.open({icon:"\u2297",title:p.t("fxDeleteTitle"),subtitle:p.t("cfmSubDeleteUndone"),severity:"danger",body:`
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${p.t("fxDeleteBody",{name:`<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${re}.dme</span>`})}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${p.t("fxDeleteWarn")}
                </div>`,confirmLabel:p.t("fxDeleteConfirm"),cancelLabel:p.t("cancel"),width:400}))try{let ue=await c("/admin/effects/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:q.name})}),be=await ue.json().catch(()=>({}));ue.ok?(v(be.message||p.t("effectDeleteFallback"),!0),await a()):v(be.error||p.t("deleteFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}})})}function h(g){return String(g??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function r(g){let S={name:"",label:"",description:"",params:[]};if(!g)return S;let j=g.split(`
`),q="top",K=null;for(let X of j){let ee=X.replace(/\r$/,""),ie=ee.trimStart();if(!ie||ie.startsWith("#"))continue;let ce=ee.length-ie.length;if(ce===0){if(q="top",K&&(S.params.push(K),K=null),ie==="params:"){q="params";continue}let me=ie.match(/^([a-z_]+):\s*(.+)$/);me&&(me[1]==="name"?S.name=me[2].trim():me[1]==="label"?S.label=me[2].trim():me[1]==="description"&&(S.description=me[2].trim()));continue}if(!(q!=="params"&&q!=="param-fields"&&q!=="options")){if(ce===2&&(q==="params"||q==="param-fields"||q==="options")){K&&(S.params.push(K),K=null);let me=ie.match(/^(\w+):$/);me&&(K={key:me[1]},q="param-fields");continue}if(ce===4&&q==="param-fields"&&K){let me=ie.match(/^(\w+):\s*(.*)$/);if(me){let Te=me[1],Ie=me[2].trim();Te==="label"?K.label=Ie:Te==="type"?K.type=Ie:Te==="default"?K.default=Ie:Te==="min"?K.min=parseFloat(Ie):Te==="max"?K.max=parseFloat(Ie):Te==="step"?K.step=parseFloat(Ie):Te==="options"&&(K.options=[],q="options")}continue}if(q==="options"&&K&&ce>=6){let me=ie.match(/^-\s*value:\s*(.+)$/);me&&(K.options||(K.options=[]),K.options.push({value:me[1].trim(),label:me[1].trim()}));let Te=ie.match(/^label:\s*(.+)$/);Te&&K.options&&K.options.length>0&&(K.options[K.options.length-1].label=Te[1].trim())}}}return K&&S.params.push(K),S}function e(g,S){let j=g.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms),q=j?j[1]:"",K=g.match(/^animation:\s*["']?(.+?)["']?\s*$/m),X=K?K[1].trim():"";for(let ee of S.params){let ie=ee.default!==void 0?ee.default:"",ce=new RegExp(`\\{${ee.key}\\}`,"g");q=q.replace(ce,ie),X=X.replace(ce,ie)}return{keyframes:q,animation:X}}function t(g,S){if(g==="COLOR"){let j=S.find(q=>q.key==="duration");if(j&&j.default){let q=parseFloat(j.default);if(q<.25)return"crimson";if(q<.33)return"amber"}}if(g==="MOTION"){let j=S.find(q=>q.key==="height");if(j&&j.default){let q=parseFloat(j.default);if(q>30)return"crimson";if(q>24)return"amber"}}return"lime"}function n(g,S){return g==="COLOR"?S==="crimson"?p.t("fxHintFlashBlock"):S==="amber"?p.t("fxHintFlashWarn"):p.t("fxHintFlashOk"):S==="crimson"?p.t("fxHintAmpBlock"):S==="amber"?p.t("fxHintAmpWarn"):p.t("fxHintAmpOk")}function f(g,S){let j=r(S),{keyframes:q,animation:K}=e(S,j),X=d(g.name),ee=j.params.filter(ue=>ue.type!=="select"),ie=j.params.filter(ue=>ue.type==="select"),ce=t(X,j.params),me=ce==="crimson"?"BLOCK":ce==="amber"?"WARN":"OK",Te=n(X,ce),Ie="fx-anim-"+g.name.replace(/[^a-z0-9]/gi,"-"),Le=q&&K?_(Ie,q):"",Q=K?`animation:${K};animation-play-state:running;`:"",te=ee.map(ue=>{let be=parseFloat(ue.default)||0,Ee=ue.min??0,Ce=ue.max??100,Fe=Math.max(0,Math.min(100,(be-Ee)/(Ce-Ee)*100)),Me=(ue.label||"").match(/\(([^)]+)\)$/),Be=Me?Me[1]:"",Y=ue.label||ue.key;return`<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${h(Y)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${be}<span style="color:var(--color-text-muted);margin-left:2px">${h(Be)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${Fe}%"></div>
          <div class="fx-slider-knob" style="left:${Fe}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${Ee}${h(Be)}</span><span>${Ce}${h(Be)}</span>
        </div>
      </div>`}).join("")||`<span style="font-size:11px;color:var(--color-text-muted)">${p.t("fxNoNumericParams")}</span>`,de=ie.map(ue=>{let be=ue.options||[],Ee=String(ue.default||""),Ce=be.map(Fe=>`<span class="fx-radio-btn${Fe.value===Ee||Fe.label===Ee?" is-active":""}">${h(Fe.label)}</span>`).join("");return`<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${h(ue.label||ue.key)}</div>
        <div class="fx-radio-group">${Ce||"<span>\u2014</span>"}</div>
      </div>`}).join(""),re=["dark","light","photo"].map(ue=>{let be=ue==="light"?"#0F172A":"#ffffff";return`<div class="fx-preview-cell is-${ue}">
        <span class="fx-preview-bg-label">${ue.toUpperCase()}</span>
        <span class="fx-preview-text" style="${Q}color:${be}">ABC</span>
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
        <span class="fx-warn-text">${h(Te)}</span>
      </div>
    </div>`,pe}async function I(g){i.selected=g.name;let S=document.getElementById("effectsInspector"),j=document.getElementById("effectsInspectorTitle"),q=document.getElementById("effectsInspectorKicker"),K=document.getElementById("effectsInspectorBody");if(S){document.getElementById("effectsInspectorReload")?.removeAttribute("disabled"),document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled"),j&&(j.textContent=g.label||g.name),q&&(q.textContent="LOADING"),K&&(K.className="hud-inspector-body",K.textContent="# "+p.t("fxYamlLoading")),document.querySelectorAll(".hud-effect-card").forEach(X=>{X.classList.toggle("is-selected",X.dataset.effectName===g.name)});try{let X=await c(`/admin/effects/${encodeURIComponent(g.name)}/content`),ee=await X.json().catch(()=>({}));if(X.ok){let ie=ee.content||"";K&&(K.className="hud-inspector-body has-param-panel",K.innerHTML=f(g,ie)),q&&(q.textContent=d(g.name))}else K&&(K.className="hud-inspector-body",K.textContent="# "+(ee.error||p.t("effectLoadContentFailed"))),q&&(q.textContent="ERROR")}catch{K&&(K.className="hud-inspector-body",K.textContent="# "+p.t("effectsNetworkError")),q&&(q.textContent="NETWORK")}}}function C(){let g=document.getElementById("effectsInspectorReload"),S=document.getElementById("effectsInspectorEdit");g?.addEventListener("click",async()=>{if(!i.selected){v(p.t("fxSelectFirst"),!1);return}let j=i.all.find(q=>q.name===i.selected);j&&await I(j)}),S?.addEventListener("click",()=>{if(!i.selected){v(p.t("fxSelectFirst"),!1);return}document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(i.selected)}"]`)?.querySelector('[data-role="edit"]')?.click()})}new MutationObserver(()=>{document.getElementById("effectsInspector")&&!document.getElementById("effectsInspector").dataset.wired&&(document.getElementById("effectsInspector").dataset.wired="1",C())}).observe(document.body,{childList:!0,subtree:!0});function U(g){let S=j=>p.t(j);return`
      <div id="sec-effects" class="admin-ui-group admin-master-toggle admin-master-toggle--slim lg:col-span-2">
        <div class="admin-ui-group-row is-tall admin-master-toggle__row">
          <span class="lbl">${S("effectsSetting")}
            <span class="sub admin-master-toggle__state" data-on="${g}">${S(g?"effectsEnabledMsg":"effectsDisabledMsg")}</span>
          </span>
          <span class="admin-master-toggle__spacer"></span>
          <div class="relative inline-block w-12 align-middle select-none transition duration-200 ease-in flex-shrink-0">
            <input type="checkbox" name="Effects" id="toggle-Effects" role="switch" aria-checked="${g}" aria-label="${S("effectsSetting")}" class="toggle-checkbox absolute block w-7 h-7 rounded-full bg-white border-4 appearance-none cursor-pointer" ${g?"checked":""} />
            <label for="toggle-Effects" class="toggle-label block overflow-hidden h-7 rounded-full cursor-pointer" style="background:var(--color-bg-elevated)"></label>
          </div>
        </div>
      </div>`}function V(){let g=S=>p.t(S);return`
      <div id="sec-effects-mgmt" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${g("adminRouteTitle_effects")}</h2>
          <p class="admin-ui-page-note">${g("fxPageNote")}</p>
          <div class="admin-ui-page-actions">
            <span class="admin-ui-summary"><span data-eflib-active>\u2014</span> / <span data-eflib-total>\u2014</span> ${g("fxOpenToAudience")}</span>
            <span hidden data-eflib-cats>\u2014</span><span hidden data-eflib-user>\u2014</span>
          </div>
        </div>
        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:16px">
            <div class="hud-filter-row admin-effects-toolbar" id="effectsFilterRow">
              <span class="hud-filter-chip is-active" data-effect-filter="ALL">${g("fxChipAll")} \u2014</span>
              <span class="admin-effects-toolbar__spacer" data-toolbar-spacer></span>
              <label for="effectUploadInput" class="admin-ui-action is-primary admin-effects-action admin-effects-upload-btn" title="${g("fxUploadTitle")}">${g("fxUploadBtn")}</label>
              <input type="file" id="effectUploadInput" accept=".dme" class="hidden">
              <button id="effectReloadBtn" class="admin-ui-action admin-effects-action" type="button">${g("reload")}</button>
            </div>
            <div id="effectsList" class="hud-effects-grid">
              <span class="text-xs" style="color:var(--admin-text-dim);grid-column:1 / -1">${g("loadingEffectsAdmin")}</span>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:14px;position:sticky;top:0">
            <div class="hud-inspector" id="effectsInspector">
              <div class="hud-inspector-head">
                <span id="effectsInspectorTitle" style="font-size:13px;font-weight:600;color:var(--color-text-strong)">\u2014</span>
              </div>
              <pre class="hud-inspector-body" id="effectsInspectorBody"># ${g("fxYamlIdle")}</pre>
              <div class="hud-inspector-foot">
                <button type="button" class="admin-ui-action admin-effects-inspector-action" id="effectsInspectorReload" style="flex:1" disabled>${g("uiReload")}</button>
                <button type="button" class="admin-ui-action is-primary admin-effects-inspector-action" id="effectsInspectorEdit" style="flex:1" disabled>${g("lbEdit")}</button>
              </div>
            </div>

            <div class="admin-ui-group admin-eflib-card">
              <div class="admin-eflib-label">${g("fxStackingRulesLabel")}</div>
              <ul class="admin-eflib-rules">
                <li>\xB7 ${g("fxStackSameType")}</li>
                <li>\xB7 ${g("fxStackCrossType")}</li>
                <li>\xB7 ${g("fxStackViewerPick")}</li>
                <li>\xB7 ${g("fxStackPriority")}</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>`}function oe(g,S){g.checked=S,g.setAttribute("aria-checked",String(S));let j=document.querySelector("#sec-effects .admin-master-toggle__state");j&&(j.dataset.on=String(S),j.textContent=p.t(S?"effectsEnabledMsg":"effectsDisabledMsg"))}function W(g){let S=document.getElementById("toggle-Effects");S&&S.addEventListener("change",async()=>{let j=S.checked,q=p.t("settingsUpdated");try{let K=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:"Effects",enabled:j})}),X=await K.json().catch(()=>({}));if(!K.ok){oe(S,!j),window.showToast(X.error||p.t("updateFailed"),!1);return}g&&(Array.isArray(g.Effects)||(g.Effects=[!1,"","",""]),g.Effects[0]=j),oe(S,j),window.showToast(q,!0)}catch(K){console.error("Effects toggle failed:",K),oe(S,!j),window.showToast(p.t("updateFailed"),!1)}})}function R(g,S){if(!g)return;let j=S&&S.Effects?S.Effects[0]!==!1:!0;g.insertAdjacentHTML("beforeend",U(j)),g.insertAdjacentHTML("beforeend",V()),W(S)}window.AdminEffects={init:w,renderPage:R}})()});var gt=we(()=>{(function(){"use strict";var c={};window.DanmuEvents={on:function(v,p){c[v]||(c[v]=[]),c[v].push(p)},off:function(v,p){c[v]=(c[v]||[]).filter(function(_){return _!==p})},emit:function(v,p){(c[v]||[]).forEach(function(_){_(p)})}}})()});var bt=we(()=>{(function(){"use strict";let c="sec-events",v="/admin/audit?limit=200",_=window.AdminUtils&&window.AdminUtils.escapeHtml||function(k){return String(k).replace(/[&<>"']/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]})},B={events:[],filterSev:"all",filterCat:"all",timer:0};function L(k){let m=(k.source||k.kind||"").toLowerCase(),l=(k.action||"").toLowerCase();return m.includes("plugin")||l.includes("plugin")?"plugin":m.includes("webhook")||l.includes("webhook")?"webhook":m.includes("rate")||l.includes("rate")||l.includes("limit")?"rate":m.includes("filter")||l.includes("filter")?"filter":m.includes("overlay")||l.includes("overlay")||m==="broadcast"?"overlay":m.includes("backup")||l.includes("backup")?"backup":m.includes("msg")||m==="messaging"?"msg":m.includes("ws")||m==="websocket"?"ws":"system"}let D=/(fail|error|revoke|ban|kill|denied|reject|oom)/i,T=/(warn|timeout|degraded|retry|slow|throttle|standby)/i;function N(k){let m=(k.action||k.kind||"").toLowerCase();return k.severity?k.severity:D.test(m)?"error":T.test(m)?"warn":"info"}function M(k){let m=k.source||"system",l=k.action||k.kind||"";return l?`${m.toUpperCase()}_${l.toUpperCase()}`:m.toUpperCase()}function $(k){if(!k)return"\u2014";let m=new Date(k*1e3),l=w=>String(w).padStart(2,"0");return`${l(m.getHours())}:${l(m.getMinutes())}:${l(m.getSeconds())}`}function y(k){if(k.message)return k.message;let m=k.meta||{},l=[];if(m.from&&m.to)l.push(`${m.from} \u2192 ${m.to}`);else if(m.text_preview)l.push(`"${m.text_preview.slice(0,60)}"`);else if(Object.keys(m).length){let w=Object.keys(m).slice(0,3);for(let d of w)l.push(`${d}=${JSON.stringify(m[d]).slice(0,30)}`)}return l.length?l.join(" \xB7 "):`${k.source||"system"}.${k.action||k.kind||"?"}`}function b(){return`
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
      </div>`}function P(){let k=document.querySelector("[data-ev-rows]");if(!k)return;let m=B.events,l=m.filter(i=>!(B.filterSev!=="all"&&N(i)!==B.filterSev||B.filterCat!=="all"&&L(i)!==B.filterCat));l.length===0?(k.innerHTML="",window.AdminEmpty?k.appendChild(window.AdminEmpty.render("events")):k.innerHTML='<div class="admin-ev-v4__empty">'+ServerI18n.t("evNoEvents")+"</div>"):k.innerHTML=l.map(i=>{let a=N(i);return`
          <div class="admin-ev-v4__row" data-sev="${a}">
            <span class="admin-ev-v4__cell admin-ev-v4__time">${_($(i.ts))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__sev">
              <span class="admin-ev-v4__sev-dot" data-sev="${a}"></span>
            </span>
            <span class="admin-ev-v4__cell admin-ev-v4__type" data-sev="${a}">${_(M(i))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__actor">${_(i.actor||"system")}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__msg">${_(y(i))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__link"></span>
          </div>`}).join("");let w={all:m.length,info:0,warn:0,error:0};for(let i of m)w[N(i)]+=1;Object.keys(w).forEach(i=>{let a=document.querySelector(`[data-ev-cnt="${i}"]`);a&&(a.textContent=String(w[i]))});let d=document.querySelector("[data-ev-total]");d&&(d.textContent=`${l.length} / ${m.length}`)}async function E(){try{let k=await fetch(v,{credentials:"same-origin"});if(!k.ok)return;let m=await k.json();B.events=Array.isArray(m.events)?m.events:[],P()}catch{}}function A(){let k=document.getElementById(c);k&&k.addEventListener("click",m=>{let l=m.target.closest("[data-ev-sev]");if(l){k.querySelectorAll("[data-ev-sev]").forEach(i=>i.classList.toggle("is-active",i===l)),B.filterSev=l.dataset.evSev,P();return}let w=m.target.closest("[data-ev-cat]");if(w){k.querySelectorAll("[data-ev-cat]").forEach(i=>i.classList.toggle("is-active",i===w)),B.filterCat=w.dataset.evCat,P();return}let d=m.target.closest("[data-ev-action]");if(d){if(d.dataset.evAction==="refresh")E();else if(d.dataset.evAction==="export"){let i=new Blob([JSON.stringify(B.events,null,2)],{type:"application/json"}),a=URL.createObjectURL(i),o=document.createElement("a");o.href=a,o.download=`events-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"")}.json`,document.body.appendChild(o),o.click(),o.remove(),URL.revokeObjectURL(a),window.showToast?.(ServerI18n.t("evToastDownloaded"),!0)}}})}function x(){let k=document.querySelector(".admin-dash-grid"),m=document.getElementById(c);if(!m)return;let w=(k?.dataset.activeLeaf||(location.hash||"").replace("#/","")||"")==="events";m.style.display=w?"":"none",w?(E(),B.timer||(B.timer=setInterval(E,15e3))):B.timer&&(clearInterval(B.timer),B.timer=0)}function H(){let k=document.getElementById("settings-grid");!k||document.getElementById(c)||(k.insertAdjacentHTML("beforeend",b()),A(),x())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&H(),x()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",x),document.addEventListener("admin-panel-rendered",()=>{H(),x()}),H()})})()});var wt=we(()=>{(function(){"use strict";let c="sec-modqueue",v="/admin/modqueue/list",B=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(o){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[o]})},L=new Set,D={pending:[],approved:[],rejected:[],stats:{throughput:0,avg_review_sec:0,auto_reject_pct:0},timer:0,countdownTimer:0,lastUpdated:null,readFailed:!1,autoRejectSec:30},T={high:"var(--color-danger, #ff4d4f)",medium:"var(--color-warning, #fbbf24)",low:"var(--color-text-muted, #94a3b8)"},N={high:"modqueueSevHigh",medium:"modqueueSevMedium",low:"modqueueSevLow"};function M(a){let o=0,s=String(a||"");for(let u=0;u<s.length;u++)o=o*31+s.charCodeAt(u)&65535;return o%360}function $(a){let o=a.created_at_ms??a.created_at*1e3;if(!Number.isFinite(o))return null;let s=(Date.now()-o)/1e3,u=Math.max(0,D.autoRejectSec-s);return Math.ceil(u)}function y(a,o){let s=(a.severity||"low").toLowerCase(),u=T[s]||T.low,h=M(a.fp),r=String(a.fp||"\u2014").slice(0,8),e=a.nick||a.nickname||ServerI18n.t("audienceAnonymous"),t=(e||"?").slice(0,2).toUpperCase(),n=o==="pending"?$(a):null,f=o==="pending"?`
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${B(a.id||"")}">${B(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${B(a.id||"")}">${B(ServerI18n.t("modqueueRejectBtn"))}</button>

      </div>`:"",I=o==="approved"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${B(ServerI18n.t("modqueueStampApproved"))} \xB7 ${B(a.resolved_by||"admin")} \xB7 ${B(a.resolved_ago||"")}
        </div>`:o==="rejected"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${a.auto_rejected?`${B(ServerI18n.t("modqueueStampAutoRejected"))} \xB7 ${B(ServerI18n.t("modqueueAutoRejectTimeout",{n:D.autoRejectSec}))}`:`${B(ServerI18n.t("modqueueStampRejected"))} \xB7 ${B(a.resolved_by||"admin")} \xB7 ${B(a.resolved_ago||"")}`}
        </div>`:"",C=o==="pending"&&n!=null?`
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span><span data-mq-seconds>${n}s</span>
      </span>`:"";return`
      <div class="admin-mq-card" data-mq-id="${B(a.id||"")}" data-mq-sev="${B(s)}" style="--mq-sev:${u}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${h})">${B(t)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${B(e)}</div>
            ${a.fp?`<div class="admin-mq-card__fp">fp:${B(r)}</div>`:""}
          </div>
          <div class="admin-mq-card__time">${B(a.time||"")}</div>
        </div>
        <div class="admin-mq-card__body">${B(a.content||a.text||"")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${u}">${B(ServerI18n.t(N[s]||N.low))}</span>
          <span class="admin-mq-card__rule">${B(ServerI18n.t("modqueueRuleLabel"))}: ${B(a.rule||a.matched_rule||"?")}</span>
          ${C}
        </div>
        ${f}
        ${I}
      </div>`}function b(a,o,s){if(!a)return;let u=JSON.stringify([document.documentElement.lang,D.autoRejectSec,o]);a._snapshot!==u&&(a._snapshot=u,a.innerHTML=o.map(h=>y(h,s)).join(""))}function P(){let a=document.querySelector("[data-mq-col-pending]");a&&D.pending.forEach((o,s)=>{let u=a.children[s]?.querySelector("[data-mq-seconds]");if(u){let h=$(o)+"s";u.textContent!==h&&(u.textContent=h)}})}function E(){let a=document.getElementById(c);if(!a)return;a.querySelectorAll("[data-mq-bulk]").forEach(s=>{s.disabled=!0}),a.querySelector(".admin-mq__body").hidden=!0;let o=a.querySelector("[data-mq-empty]");o&&window.AdminEmpty&&(o.hidden||!o.childElementCount)&&(o.hidden=!1,o.innerHTML="",o.appendChild(window.AdminEmpty.renderCustom({icon:"\u2713",title:ServerI18n.t("modqueueEmptyTitle"),desc:ServerI18n.t("modqueueEmptyDesc"),accent:"var(--color-ink-success)",actionLabel:ServerI18n.t("modqueueEmptyAction"),action:function(){location.hash="#/live"},extra:'<a href="#/history/audit" style="color: var(--color-ink-accent); text-decoration:underline">'+ServerI18n.t("modqueueEmptyAuditLink")+"</a>"})))}function A(){let a=document.getElementById(c);if(!a)return;let o=D.pending.length+D.approved.length+D.rejected.length,s=a.querySelector("[data-mq-status]"),u=D.readFailed?D.lastUpdated?ServerI18n.t("mqReadStale",{time:D.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.())}):ServerI18n.t("mqReadFailed"):ServerI18n.t(D.lastUpdated?"mqQueueHealthy":"loading");if(s.textContent!==u&&(s.textContent=u),s.classList.toggle("is-stale",D.readFailed),o===0&&(D.readFailed||!D.lastUpdated)){D.lastUpdated||a.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(t=>{t.textContent!=="\u2014"&&(t.textContent="\u2014")}),a.querySelector("[data-mq-empty]").hidden=!0,a.querySelector(".admin-mq__body").hidden=!0,a.querySelectorAll("[data-mq-bulk]").forEach(t=>{t.disabled=!0});return}a.querySelector(".admin-mq__body").hidden=!1;let h=a.querySelector("[data-mq-empty]");h&&o&&(h.hidden=!0),b(a.querySelector("[data-mq-col-pending]"),D.pending,"pending"),b(a.querySelector("[data-mq-col-approved]"),D.approved,"approved"),b(a.querySelector("[data-mq-col-rejected]"),D.rejected,"rejected");let r=(t,n)=>{a.querySelectorAll(t).forEach(f=>{f.textContent=String(n)})};r("[data-mq-cnt-pending]",D.pending.length),r("[data-mq-cnt-approved]",D.approved.length),r("[data-mq-cnt-rejected]",D.rejected.length);let e=D.readFailed||D.pending.length===0;r("[data-mq-autoreject]",D.autoRejectSec+"s"),a.querySelectorAll("[data-mq-action]").forEach(t=>{t.disabled=D.readFailed||L.has(t.dataset.mqId)}),a.querySelectorAll("[data-mq-bulk]").forEach(t=>{t.disabled=e}),r("[data-mq-throughput]",D.stats.throughput.toFixed?D.stats.throughput.toFixed(1):D.stats.throughput),r("[data-mq-avg-review]",D.stats.avg_review_sec.toFixed?D.stats.avg_review_sec.toFixed(1):D.stats.avg_review_sec),r("[data-mq-auto-rate]",Math.round(D.stats.auto_reject_pct||0)+"%"),o===0&&E()}let x=0,H=0;async function k(){let a=++x;try{let o=await fetch(v,{credentials:"same-origin"});if(!o.ok)throw new Error("HTTP "+o.status);let s=await o.json();if(![s.pending,s.approved,s.rejected].every(Array.isArray))throw new Error("Invalid queue");if(a<H)return;D.version=s.control_version,D.pending=s.pending,D.approved=s.approved,D.rejected=s.rejected,D.lastUpdated=new Date,D.readFailed=!1,Object.assign(D.stats,s.stats),typeof s.auto_reject_sec=="number"&&(D.autoRejectSec=s.auto_reject_sec)}catch{if(a<H)return;D.readFailed=!0}H=a,!D.readFailed&&D.timer&&window.AdminLiveFeed?.updatePending?.(D.pending.length),A()}async function m(a,o,s){if(window.csrfFetch)try{let u=await window.csrfFetch("/admin/modqueue/"+o,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:a,...s||{}})});if(u.ok){let h=(s?.action||o)==="approve",r=o==="bulk"?ServerI18n.t(h?"mqBulkApproved":"mqBulkRejected",{n:(await u.json()).applied}):ServerI18n.t(h?"modqueueToastApproved":"modqueueToastRejected");return window.showToast?.(r,!0),k()}else{if(u.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),k();let h=await u.json().catch(()=>({}));window.showToast&&window.showToast(ServerI18n.t("modqueueToastActionFailed",{msg:h.error||""}),!1)}}catch{window.showToast&&window.showToast(ServerI18n.t("modqueueToastNetworkError"),!1)}}function l(){return`
      <div id="${c}" class="admin-mq hud-page-stack lg:col-span-2" data-tpl="B" style="display:none">
        <!-- Toolbar: stats chips + bulk + auto-reject config -->
        <div class="admin-mq__toolbar">
          <span class="admin-mq__chip admin-mq__chip--pending">
            <span class="admin-mq__dot admin-mq__dot--amber"></span>
            ${B(ServerI18n.t("mqStatePending"))} \xB7 <span data-mq-cnt-pending>0</span>
          </span>
          <span class="admin-mq__counter admin-mq__counter--ok">
            <span data-mq-cnt-approved>0</span> ${B(ServerI18n.t("mqStateApproved"))}
          </span>
          <span class="admin-mq__counter admin-mq__counter--rej">
            <span data-mq-cnt-rejected>0</span> ${B(ServerI18n.t("mqStateRejected"))}
          </span>
          <span class="admin-mq__spacer"></span>
          <button type="button" class="admin-mq__bulk admin-mq__bulk--ok" data-mq-bulk="approve-low">${B(ServerI18n.t("modqueueBulkApproveConfirm"))}</button>
          <button type="button" class="admin-mq__bulk admin-mq__bulk--rej" data-mq-bulk="reject-high">${B(ServerI18n.t("modqueueBulkRejectConfirm"))}</button>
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
      </div>`}function w(){let a=document.getElementById(c);a&&a.addEventListener("click",async o=>{let s=o.target.closest("[data-mq-action]");if(s){let h=s.dataset.mqId,r=s.dataset.mqAction;if(D.readFailed||L.has(h))return;L.add(h),s.parentNode.querySelectorAll("button").forEach(e=>{e.disabled=!0});try{await m(h,r)}finally{L.delete(h),a.querySelectorAll("[data-mq-action]").forEach(e=>{e.dataset.mqId===h&&(e.disabled=D.readFailed)})}return}let u=o.target.closest("[data-mq-bulk]");if(u){let h=D.version??null,r=u.dataset.mqBulk,e=r==="approve-low";if(!await window.HudConfirm?.open({icon:e?"\u2713":"\u2298",title:e?ServerI18n.t("modqueueBulkApproveTitle"):ServerI18n.t("modqueueBulkRejectTitle"),subtitle:ServerI18n.t("cfmSubBulkModeration"),severity:e?"warn":"danger",body:e?ServerI18n.t("modqueueBulkApproveBody"):ServerI18n.t("modqueueBulkRejectBody"),confirmLabel:e?ServerI18n.t("modqueueBulkApproveConfirm"):ServerI18n.t("modqueueBulkRejectConfirm")})||D.readFailed)return;let n=r.startsWith("approve")?"approve":"reject",f=r.endsWith("low")?"low":"high";m(null,"bulk",{action:n,severity:f,expected_version:h})}})}function d(){let a=document.querySelector(".admin-dash-grid"),o=document.getElementById(c);if(!o)return;let s=(location.hash||"").replace("#/","").split("/"),u=a?.dataset.activeRoute||s[0]||"",h=a?.dataset.activeLeaf||s[1]||"",r=u==="modqueue"||u==="moderation"&&(h==="queue"||h===""||h==="moderation");o.style.display=r?"":"none",r&&!document.hidden?(D.timer||(k(),D.timer=setInterval(k,4e3)),D.countdownTimer||(D.countdownTimer=setInterval(P,1e3))):(D.timer&&(clearInterval(D.timer),D.timer=0),D.countdownTimer&&(clearInterval(D.countdownTimer),D.countdownTimer=0))}function i(){let a=document.getElementById("moderation-grid")||document.getElementById("settings-grid");!a||document.getElementById(c)||(a.insertAdjacentHTML("beforeend",l()),w(),A(),d())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){(document.getElementById("moderation-grid")||document.getElementById("settings-grid"))&&!document.getElementById(c)&&i(),d()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",d),document.addEventListener("visibilitychange",d),document.addEventListener("admin-panel-rendered",()=>{i(),d()}),i()})})()});var yt=we(()=>{(function(){"use strict";let c="sec-modbans-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(A){return String(A).replace(/[&<>"']/g,function(x){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]})},p=[{label:"1h",val:3600},{label:"6h",val:21600},{label:"24h",val:86400,defaultPick:!0},{label:"7d",val:604800},{labelKey:"modbansPermanent",val:0,permanent:!0}],_={fingerprint:"\u25C9",ip:"\u2299",nick:"@"},B={fingerprint:"FP",ip:"IP",nick:"NICK"};async function L(){try{let A=await fetch("/admin/mod/bans/list",{credentials:"same-origin"});if(!A.ok)return;let x=await A.json();N(Array.isArray(x.bans)?x.bans:[])}catch{}}function D(A){if(!A||A<=0)return"\u2014";let x=Math.floor(A/86400),H=Math.floor(A%86400/3600),k=Math.floor(A%3600/60);return x>0?`${x}d ${H}h`:H>0?`${H}h ${k}m`:`${k}m`}function T(A){let x=A.target_kind;return x==="fingerprint"?`fp:${(A.target||"").slice(0,8)}`:x==="nick"?`@${A.target}`:A.target||"\u2014"}function N(A){let x=document.querySelector("[data-modbans-list]");if(!x)return;let H=document.querySelector("[data-modbans-count]");if(H&&(H.textContent=String(A.length)),A.length===0){x.innerHTML="";let k=window.AdminEmpty.render("blacklist");k.dataset.emptyKind="modbans",x.appendChild(k);return}x.innerHTML=A.map(function(k){let m=k.status==="expired",l=k.status==="permanent",w="admin-modbans-chip is-"+k.status,d=l?ServerI18n.t("modbansPermanent"):m?ServerI18n.t("modbansExpiredAuto"):ServerI18n.t("modbansRemaining",{time:D(k.remaining_s)}),i=encodeURIComponent(k.target_kind)+"|"+encodeURIComponent(k.target);return`
        <div class="admin-modbans-row ${m?"is-expired":""}">
          <span class="admin-modbans-target">${v(T(k))}</span>
          <span class="admin-modbans-kind">${v(B[k.target_kind]||k.target_kind)}</span>
          <span class="admin-modbans-reason">${v(k.reason||"\u2014")}</span>
          <span class="${w}">
            ${k.status==="active"?'<span class="admin-modbans-chip-pulse"></span>':""}
            ${v(d)}
          </span>
          <button type="button" class="admin-modbans-unban" data-modbans-unban="${i}"
            ${m?"disabled":""}
            title="${m?ServerI18n.t("modbansAutoUnbanned"):ServerI18n.t("modbansUnbanTitle")}">
            ${m?"\u2014":ServerI18n.t("modbansUnban")}
          </button>
        </div>`}).join("")}function M(A){let x=A||{},H=x.kind||"ban",k=window.HudConfirm,m=!x.target,l=x.target_kind||"fingerprint",w=x.target||"";return new Promise(function(d){if(!k){d(!1);return}let i=86400,a=!1,o=12,s="hour",u=document.createElement("div");u.className="admin-modbans-modal-body",u.innerHTML=`
        <div class="admin-modbans-modal-target">
          <span class="admin-modbans-modal-target-icon" data-modbans-target-icon>${v(_[l]||"?")}</span>
          <div>
            <div class="admin-ui-monolabel" data-modbans-target-label>${v(B[l]||"?")} ${v((H||"ban").toUpperCase())}</div>
            <div class="admin-modbans-modal-target-val" data-modbans-target-val>${v(w?T({target_kind:l,target:w}):"\u2014")}</div>
          </div>
        </div>
        ${m?`
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansTargetLabel")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-kinds>
            ${["fingerprint","ip","nick"].map(function(q){return`<button type="button" class="admin-modbans-modal-preset${q===l?" is-active":""}"
                data-modbans-target-kind="${q}">${v(_[q])} ${v(B[q])}</button>`}).join("")}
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
        <div class="admin-modbans-modal-hint">${ServerI18n.t("modbansHint")}</div>`;let h=u.querySelector("[data-modbans-custom-row]"),r=u.querySelector("[data-modbans-custom-input]"),e=u.querySelector("[data-modbans-custom-seconds]"),t=u.querySelector("[data-modbans-when]"),n=u.querySelector("[data-modbans-custom]"),f=u.querySelector("[data-modbans-target]"),I=u.querySelector("[data-modbans-target-icon]"),C=u.querySelector("[data-modbans-target-label]"),F=u.querySelector("[data-modbans-target-val]"),U=function(){I.textContent=_[l]||"?",C.textContent=`${B[l]||"?"} ${(H||"ban").toUpperCase()}`,F.textContent=w?T({target_kind:l,target:w}):"\u2014"},V=function(){return Math.max(1,parseInt(r.value,10)||1)*(s==="day"?86400:3600)},oe=function(){if(i===0){t.textContent=ServerI18n.t("modbansWhenPermanent"),t.classList.remove("is-custom");return}let q=new Date(Date.now()+i*1e3),K=ee=>String(ee).padStart(2,"0"),X=`${q.getFullYear()}-${K(q.getMonth()+1)}-${K(q.getDate())} ${K(q.getHours())}:${K(q.getMinutes())}`;a?(t.textContent=ServerI18n.t("modbansWhenCustom",{n:o,unit:ServerI18n.t(s==="day"?"modbansDay":"modbansHour"),stamp:X}),t.classList.add("is-custom")):(t.textContent=ServerI18n.t("modbansWhenPreset",{dur:D(i),stamp:X}),t.classList.remove("is-custom"))},W=function(){let q=V();e.textContent=`= ${q.toLocaleString()}s`,a&&(o=Math.max(1,parseInt(r.value,10)||1),i=q,oe())},R=u.querySelector("[data-modbans-presets]"),g=function(){a=!0,h.hidden=!1,R.querySelectorAll(".admin-modbans-modal-preset").forEach(function(q){q.classList.toggle("is-active",q===n)}),W()},S=function(q){a=!1,h.hidden=!0,R.querySelectorAll(".admin-modbans-modal-preset").forEach(function(K){K.classList.toggle("is-active",K===q)})};U(),oe(),W(),u.addEventListener("click",function(q){let K=q.target.closest("[data-modbans-target-kind]");if(K){l=K.dataset.modbansTargetKind,K.parentElement.querySelectorAll("[data-modbans-target-kind]").forEach(function(ie){ie.classList.toggle("is-active",ie===K)}),U();return}if(q.target.closest("[data-modbans-custom]")){g();return}let X=q.target.closest("[data-modbans-custom-unit]");if(X){s=X.dataset.modbansCustomUnit||"hour",u.querySelectorAll("[data-modbans-custom-unit]").forEach(function(ie){ie.classList.toggle("is-active",ie===X)}),W();return}let ee=q.target.closest("[data-modbans-duration]");ee&&(i=parseInt(ee.dataset.modbansDuration,10)||0,S(ee),oe())}),r.addEventListener("input",W),f&&f.addEventListener("input",function(){w=f.value.trim(),U()});let j=u.querySelector("[data-modbans-reason]");k.open({icon:"\u2298",title:ServerI18n.t("modbansModalTitle"),subtitle:ServerI18n.t("cfmSubBanTimed"),severity:"danger",confirmLabel:ServerI18n.t("modbansConfirmBan"),cancelLabel:ServerI18n.t("cancel"),body:u,width:480}).then(function(q){if(!q){d(!1);return}if(!w){window.showToast&&window.showToast(ServerI18n.t("modbansToastNeedTarget"),!1),d(!1);return}i===0?k.open({icon:"\u26A0",title:ServerI18n.t("modbansConfirmPermTitle"),subtitle:ServerI18n.t("cfmSubBanPermanent"),severity:"warn",confirmLabel:ServerI18n.t("modbansConfirmPermLabel"),cancelLabel:ServerI18n.t("modbansBack"),body:ServerI18n.t("modbansConfirmPermBody",{target:`<b>${v(T({target_kind:l,target:w}))}</b>`})}).then(function(K){if(!K){d(!1);return}$(l,w,i,j.value.trim(),H).then(d)}):$(l,w,i,j.value.trim(),H).then(d)})})}async function $(A,x,H,k,m){try{let l=await(window.csrfFetch||fetch)("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:A,target:x,duration_s:H,reason:k||"",kind:m||"ban"})});if(!l.ok)throw new Error(`HTTP ${l.status}`);return window.showToast&&window.showToast(H===0?ServerI18n.t("modbansToastPermBanned"):ServerI18n.t("modbansToastBanned",{dur:D(H)}),!0),L(),!0}catch(l){return window.showToast&&window.showToast(ServerI18n.t("modbansToastBanFailed",{msg:l.message||ServerI18n.t("modbansUnknownError")}),!1),!1}}async function y(A){let x=(A||"").split("|");if(x.length!==2)return;let H=decodeURIComponent(x[0]),k=decodeURIComponent(x[1]);try{let m=await(window.csrfFetch||fetch)("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:H,target:k})});if(!m.ok)throw new Error(`HTTP ${m.status}`);window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanned"),!0),L()}catch(m){window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanFailed",{msg:m.message||ServerI18n.t("modbansUnknownError")}),!1)}}function b(){return`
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
      </div>`}function P(){let A=document.getElementById(c);if(!A||A.dataset.modbansBound==="1")return;A.dataset.modbansBound="1",A.addEventListener("click",function(H){if(H.target.closest("[data-modbans-add]")){M({kind:"ban"});return}let k=H.target.closest("[data-modbans-unban]");k&&!k.disabled&&y(k.dataset.modbansUnban)});let x=A.querySelector("[data-modbans-list]");x&&window.AdminSkeletons&&!x.children.length&&x.appendChild(window.AdminSkeletons.listRows({rows:4}))}function E(){let A=document.getElementById("settings-grid");!A||document.getElementById(c)||(A.insertAdjacentHTML("beforeend",b()),P())}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",E),E(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:L}))}),window.ModBans={openPicker:M,refreshList:L,formatTarget:T,formatRemaining:D}})()});var St=we(()=>{(function(){"use strict";let c="admin-mobile-nav-root",v=[{id:"live",route:"live",icon:"\u25B6",label:"Live"},{id:"moderation",route:"moderation",icon:"\u2298",labelKey:"adminRouteTitle_moderation",badgeKey:"pending"},{id:"polls",route:"polls",icon:"\u22B7",labelKey:"adminRouteTitle_polls"},{id:"assets",route:"assets",icon:"\u229E",labelKey:"mnavTabAssets"},{id:"more",route:null,icon:"\u22EF",labelKey:"mnavMore"}],p=[{route:"overlay",icon:"\u25A3",labelKey:"adminRouteTitle_overlay",descKey:"mnavDescOverlay"},{route:"viewer",icon:"\u25D0",labelKey:"adminRouteTitle_viewer",descKey:"mnavDescViewer"},{route:"effects",icon:"\u2726",labelKey:"mnavEffects",descKey:"mnavDescEffects"},{route:"widgets",icon:"\u25A5",labelKey:"adminNavWidgets"},{route:"history",icon:"\u25F7",labelKey:"adminRouteTitle_history",descKey:"mnavDescHistory"},{route:"system",icon:"\u25EB",labelKey:"adminNavSystem",descKey:"mnavDescSystem"}],_=!1;function B(){return`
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
          ${v.map(y=>`
            <button type="button" class="admin-mobile-nav__tab" data-mn-tab="${y.id}" data-mn-route="${y.route||""}" ${y.id==="more"?'aria-expanded="false" aria-controls="admin-mobile-more-menu"':'aria-current="false"'}>
              <span class="admin-mobile-nav__icon">${y.icon}</span>
              <span class="admin-mobile-nav__label" ${y.labelKey?`data-i18n="${y.labelKey}"`:""}>${y.labelKey?ServerI18n.t(y.labelKey):y.label}</span>
              ${y.badgeKey?`<span class="admin-mobile-nav__badge" data-mn-badge="${y.badgeKey}" hidden>0</span>`:""}
              <span class="admin-mobile-nav__active-line"></span>
            </button>`).join("")}
        </div>
      </nav>`}function L(){let y=(location.hash||"").replace(/^#\//,"").split(/[/?]/)[0]||"";return v.some(b=>b.id===y)?y:p.some(b=>b.route===y)?"more":""}function D(){let y=document.getElementById(c);if(!y)return;let b=L();y.querySelectorAll("[data-mn-tab]").forEach(P=>{P.classList.toggle("is-active",P.dataset.mnTab===b),P.dataset.mnTab!=="more"&&P.setAttribute("aria-current",P.dataset.mnTab===b?"page":"false")})}function T(y){let b=document.getElementById(c);if(!b)return;_=y,b.dataset.overflow=y?"open":"closed",b.querySelector("[data-mn-overflow]").hidden=!y,b.querySelector("[data-mn-backdrop]").hidden=!y;let P=b.querySelector("[data-mn-tab='more']");P?.classList.toggle("is-active",y),P?.setAttribute("aria-expanded",y?"true":"false")}function N(y){if(y.target.closest("[data-mn-backdrop]")){T(!1);return}if(y.target.closest("[data-mn-logout]")){T(!1);let E=document.getElementById("logoutButton");E&&E.click();return}let b=y.target.closest("[data-mn-tab]");if(b){if(b.dataset.mnTab==="more"){T(!_);return}if(T(!1),b.dataset.mnRoute){let A=b.querySelector('[data-mn-badge="pending"]:not([hidden])');location.hash="#/"+(A?"moderation/queue":b.dataset.mnRoute)}return}let P=y.target.closest("[data-mn-route]");P&&P.classList.contains("admin-mobile-nav__o-row")&&(T(!1),location.hash="#/"+P.dataset.mnRoute)}function M(){let y=0;function b(){let P=document.activeElement,E=P&&!P.readOnly&&(P.isContentEditable||P.tagName==="TEXTAREA"||P.tagName==="INPUT"&&/^(text|search|tel|email|url|password|number)$/.test(P.type));document.body.classList.toggle("admin-mobile-nav--hidden",!!E)}document.addEventListener("focusin",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(b)}),document.addEventListener("focusout",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(()=>setTimeout(b,50))})}function $(){document.getElementById(c)||window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&(document.body.insertAdjacentHTML("beforeend",B()),document.addEventListener("click",N),window.addEventListener("hashchange",()=>{T(!1),D()}),D(),M())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",$):$()})()});var kt=we(()=>{(function(){"use strict";var c="admin-session-expired-root",v=!1,p=null;function _(N,M){try{var $=window.ServerI18n&&ServerI18n.t(N);return $&&$!==N?$:M}catch{return M}}function B(){var N=document.getElementById(c);if(N&&N.remove(),document.body.classList.remove("is-session-expired"),v=!1,p&&p.focus)try{p.focus()}catch{}p=null}function L(N){if(N.key==="Tab"){var M=document.getElementById(c);if(M){var $=M.querySelectorAll("input, button");if($.length){var y=$[0],b=$[$.length-1];N.shiftKey&&document.activeElement===y?(N.preventDefault(),b.focus()):!N.shiftKey&&document.activeElement===b&&(N.preventDefault(),y.focus())}}}}function D(){if(!(v||document.getElementById(c))){v=!0,p=document.activeElement,document.body.classList.add("is-session-expired");var N=document.createElement("div");N.id=c,N.className="admin-sx",N.setAttribute("role","alertdialog"),N.setAttribute("aria-modal","true"),N.setAttribute("aria-labelledby","admin-sx-title"),N.setAttribute("aria-describedby","admin-sx-body"),N.innerHTML='<div class="admin-sx__backdrop"></div><div class="admin-sx__panel"><h2 class="admin-sx__title" id="admin-sx-title" data-i18n="sxTitle">'+_("sxTitle","\u767B\u5165\u5DF2\u904E\u671F")+'</h2><p class="admin-sx__body" id="admin-sx-body" data-i18n="sxBody">'+_("sxBody","\u8ACB\u91CD\u65B0\u767B\u5165\u3002\u5927\u87A2\u5E55\u8207\u89C0\u773E\u4E0D\u53D7\u5F71\u97FF\uFF0C\u91CD\u65B0\u8F38\u5165\u5BC6\u78BC\u5373\u53EF\u56DE\u5230\u525B\u624D\u7684\u9801\u9762\u3002")+'</p><form class="admin-sx__form" data-sx-form><label class="admin-sx__label" for="admin-sx-password" data-i18n="sxPasswordLabel">'+_("sxPasswordLabel","\u7BA1\u7406\u5BC6\u78BC")+'</label><input class="admin-sx__input" type="password" id="admin-sx-password" name="password" autocomplete="current-password" required /><label class="admin-login-remember" for="admin-sx-remember"><input type="checkbox" id="admin-sx-remember" name="remember" value="1" /><span data-i18n="adminLoginRemember">'+_("adminLoginRemember","\u5728\u9019\u53F0\u88DD\u7F6E\u4FDD\u6301\u767B\u5165 30 \u5929")+'</span></label><p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">'+_("adminLoginRememberNote","\u53EA\u5728\u81EA\u5DF1\u7684\u88DD\u7F6E\u52FE\u9078\uFF1B\u5171\u7528\u88DD\u7F6E\u8ACB\u4FDD\u6301\u672A\u52FE\u9078\u3002")+'</p><p class="admin-sx__error" data-sx-error role="alert" hidden></p><button type="submit" class="admin-sx__submit" data-i18n="sxSubmit">'+_("sxSubmit","\u91CD\u65B0\u767B\u5165")+"</button></form></div>",document.body.appendChild(N),document.addEventListener("keydown",L,!0);var M=N.querySelector("#admin-sx-password");setTimeout(function(){try{M.focus()}catch{}},30),N.querySelector("[data-sx-form]").addEventListener("submit",function($){$.preventDefault(),T(N,M)})}}function T(N,M){var $=N.querySelector("[data-sx-error]"),y=N.querySelector(".admin-sx__submit");$.hidden=!0,y.disabled=!0;var b=new URLSearchParams;b.set("password",M.value),N.querySelector("#admin-sx-remember").checked&&b.set("remember","1");var P=window.__adminRawFetch||window.fetch;P.call(window,"/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"fetch",Accept:"application/json"},body:b.toString()}).then(function(E){return E.json().then(function(A){return{status:E.status,data:A}},function(){return{status:E.status,data:{}}})}).then(function(E){if(y.disabled=!1,E.status===200&&E.data&&E.data.ok){var A=document.querySelector('meta[name="csrf-token"]');A&&E.data.csrf_token&&(A.content=E.data.csrf_token),document.removeEventListener("keydown",L,!0),B(),document.dispatchEvent(new CustomEvent("admin:session-restored")),window.showToast&&window.showToast(_("sxToastBack","\u5DF2\u91CD\u65B0\u767B\u5165"),!0);return}E.status===429?$.textContent=_("sxLockedOut","\u5617\u8A66\u592A\u591A\u6B21\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u518D\u8A66\u3002"):$.textContent=_("sxWrongPassword","\u5BC6\u78BC\u4E0D\u6B63\u78BA\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),$.hidden=!1,M.select()}).catch(function(){y.disabled=!1,$.textContent=_("sxNetworkError","\u9023\u4E0D\u4E0A\u4F3A\u670D\u5668\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002"),$.hidden=!1})}window.AdminSessionExpired={open:D,close:B,isOpen:function(){return v}}})()});var It=we(()=>{(function(){"use strict";let c="admin-reconnect-banner",B=0,L=0,D="ok",T=0,N=5e3,M=!1,$=0;function y(d){if(D!==d){if(D=d,d==="ok"||d==="dismissed"){P(),d==="ok"&&(B=0,L=0,N=5e3);return}b()}}function b(){let d=document.getElementById(c);d||(d=document.createElement("div"),d.id=c,d.className="admin-rcb",d.setAttribute("role","status"),d.setAttribute("aria-live","polite"),document.body.insertBefore(d,document.body.firstChild)),d.dataset.state=D;let i=D==="exhausted",a=i?"admin-rcb--crimson":"admin-rcb--amber";d.className=`admin-rcb ${a}`,d.innerHTML=i?A():E(),d.querySelector("[data-rcb-action='retry']")?.addEventListener("click",H),d.querySelector("[data-rcb-action='dismiss']")?.addEventListener("click",()=>y("dismissed")),document.body.classList.toggle("admin-rcb-active",!0),document.body.classList.toggle("admin-rcb-exhausted",i),$||($=setInterval(x,250))}function P(){let d=document.getElementById(c);d&&d.remove(),document.body.classList.remove("admin-rcb-active","admin-rcb-exhausted"),$&&(clearInterval($),$=0)}function E(){let d=Math.max(0,(T-Date.now())/1e3),i=N/1e3,a=Math.min(100,(i-d)/i*100);return`
      <span class="admin-rcb__dot"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbReconnectingTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbReconnectingBody",{n:L})}</span>
      <div class="admin-rcb__progress"><div class="admin-rcb__progress-fill" style="width:${a}%"></div></div>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function A(){return`
      <span class="admin-rcb__dot admin-rcb__dot--static"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbLostTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbLostBody")}</span>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function x(){if(D!=="reconnecting")return;let d=document.getElementById(c);if(!d)return;let i=Math.max(0,(T-Date.now())/1e3),a=N/1e3,o=Math.min(100,(a-i)/a*100),s=d.querySelector(".admin-rcb__progress-fill");s&&(s.style.width=o+"%")}function H(){L=0,B=0,N=5e3,y("reconnecting"),k()}async function k(){try{let d=await fetch("/admin/bootstrap",{credentials:"same-origin"});d.ok?m():d.status===401||d.status===403?y("ok"):l()}catch{l()}}function m(){y("ok")}function l(){if(B+=1,L+=1,L>=10){y("exhausted");return}B>=3&&(N=Math.min(3e4,5e3*Math.pow(1.5,Math.max(0,L-1))),T=Date.now()+N,y("reconnecting"),setTimeout(k,N))}function w(){if(!window.DANMU_CONFIG?.session?.logged_in||!document.body.classList.contains("admin-body"))return;let d=window.csrfFetch,i=window.fetch;window.__adminRawFetch=i,document.addEventListener("admin:session-restored",()=>{M=!1,m()});async function a(o){try{let s=await o;return s&&s.ok?D!=="ok"&&D!=="dismissed"&&m():s&&s.status===401&&!M?(M=!0,window.AdminSessionExpired?window.AdminSessionExpired.open():location.reload()):s&&s.status>=500&&l(),s}catch(s){throw l(),s}}typeof d=="function"&&(window.csrfFetch=function(){return a(d.apply(this,arguments))}),window.fetch=function(o,s){let u=typeof o=="string"?o:o&&o.url||"",h=i.call(this,o,s);return u.startsWith("/admin/")||u.indexOf("//")===-1&&u.startsWith("admin/")?a(h):h}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",w):w()})()});var _t=we(()=>{(function(){"use strict";let c="admin-help-drawer-root",v={_default:{title:"Danmu Fire",tipKeys:["helpDrawerDefaultTip1","helpDrawerDefaultTip2","helpDrawerDefaultTip3"]},live:{titleKey:"helpDrawerLiveTitle",tipKeys:["helpDrawerLiveTip1","helpDrawerLiveTip2","helpDrawerLiveTip3"]},polls:{titleKey:"helpDrawerPollsTitle",tipKeys:["helpDrawerPollsTip1","helpDrawerPollsTip2","helpDrawerPollsTip3","helpDrawerPollsTip4"]},widgets:{titleKey:"adminNavWidgets",tipKeys:["helpDrawerWidgetsTip1","helpDrawerWidgetsTip2","helpDrawerWidgetsTip3"]},moderation:{titleKey:"helpDrawerModerationTitle",fieldTipKey:"helpDrawerModerationFieldTip",tipKeys:["helpDrawerModerationTip1","helpDrawerModerationTip2","helpDrawerModerationTip3"]},webhooks:{title:"Webhooks",tipKeys:["helpDrawerWebhooksTip1","helpDrawerWebhooksTip2","helpDrawerWebhooksTip3"]},"api-tokens":{title:"API Tokens",tipKeys:["helpDrawerApiTokensTip1","helpDrawerApiTokensTip2","helpDrawerApiTokensTip3"]},plugins:{titleKey:"helpDrawerPluginsTitle",tipKeys:["helpDrawerPluginsTip1","helpDrawerPluginsTip2","helpDrawerPluginsTip3"]},overlay:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},broadcast:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},viewer:{titleKey:"helpDrawerViewerTitle",tipKeys:["helpDrawerViewerTip1","helpDrawerViewerTip2","helpDrawerViewerTip3"]},modqueue:{titleKey:"helpDrawerModqueueTitle",tipKeys:["helpDrawerModqueueTip1","helpDrawerModqueueTip2","helpDrawerModqueueTip3","helpDrawerModqueueTip4"]},sessions:{titleKey:"helpDrawerSessionsTitle",tipKeys:["helpDrawerSessionsTip1","helpDrawerSessionsTip2","helpDrawerSessionsTip3"]},system:{titleKey:"helpDrawerSystemTitle",tipKeys:["helpDrawerSystemTip1","helpDrawerSystemTip2","helpDrawerSystemTip3","helpDrawerSystemTip4"]}},p=[{term:"Desktop",defKey:"helpDrawerGlossaryDesktopDef"},{term:"Session",defKey:"helpDrawerGlossarySessionDef"},{term:"Fire Token",defKey:"helpDrawerGlossaryFireTokenDef"},{term:"Fingerprint (fp)",defKey:"helpDrawerGlossaryFingerprintDef"},{term:".dme",defKey:"helpDrawerGlossaryDmeDef"}],_=[{label:"GitHub Repo",url:"https://github.com/guan4tou2/danmu-desktop"},{label:"Issues",url:"https://github.com/guan4tou2/danmu-desktop/issues"},{label:"CHANGELOG",url:"https://github.com/guan4tou2/danmu-desktop/blob/main/CHANGELOG.md"},{label:"Plugin SDK",url:"https://github.com/guan4tou2/danmu-desktop/tree/main/server/plugins"}];function B(E){return E==null?"":String(E).replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})}function L(){let E=(location.hash||"").replace("#/","").split("/")[0]||"";return v[E]?E:"_default"}function D(){return`
      <div id="${c}" class="admin-help" role="complementary" aria-labelledby="admin-help-title">
        <aside class="admin-help__drawer" data-help-body></aside>
      </div>`}function T(){let E=v[L()],A=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",x=E.titleKey?ServerI18n.t(E.titleKey):E.title,H=E.tipKeys.map(w=>`
      <div class="admin-help__tip">
        <span class="admin-help__tip-arrow">\u2192</span>
        <span>${B(typeof w=="string"?ServerI18n.t(w):w.literal)}</span>
      </div>`).join(""),k=E.fieldTipKey?`
      <div class="admin-help__fieldtip">
        <span class="admin-help__fieldtip-label">${ServerI18n.t("helpDrawerFieldTipLabel")}</span>
        <span>${B(ServerI18n.t(E.fieldTipKey))}</span>
      </div>`:"",m=p.map(w=>`
      <div class="admin-help__glossary-row">
        <div class="admin-help__glossary-term">${B(w.term)}</div>
        <div class="admin-help__glossary-def">${B(ServerI18n.t(w.defKey))}</div>
      </div>`).join(""),l=_.map(w=>`
      <a class="admin-help__resource" href="${B(w.url)}" target="_blank" rel="noopener noreferrer">
        <span class="admin-help__resource-label">${B(w.label)}</span>
        <span class="admin-help__resource-url">${B(w.url.replace(/^https?:\/\//,""))}</span>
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
            <span class="admin-help__route-title">${B(x)}</span>
            <span class="admin-help__route-tag">${ServerI18n.t("helpDrawerCurrentPageTag")}</span>
          </div>
          <div class="admin-help__tips">${H}</div>
          ${k}
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerShortcutsLabel")}</div>
          <button type="button" class="admin-help__shortcut" data-help-shortcuts>
            <div class="admin-help__keys"><kbd class="admin-help__kbd">?</kbd></div>
            <span class="admin-help__shortcut-desc">${B(ServerI18n.t("ksTitle"))}</span>
          </button>
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerGlossaryLabel")}</div>
          <div class="admin-help__glossary">${m}</div>
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerResourcesLabel")}</div>
          <div class="admin-help__resources">${l}</div>
        </section>

      </div>
      <footer class="admin-help__foot">
        Danmu Fire ${A?"v"+B(A):""} \xB7 ${ServerI18n.t("helpDrawerFooterHint")}
      </footer>`}function N(){let E=document.getElementById(c);E||(document.body.insertAdjacentHTML("beforeend",D()),E=document.getElementById(c),E.addEventListener("click",A=>{if(A.target.closest("[data-help-close]")){M();return}A.target.closest("[data-help-shortcuts]")&&(M(),window.AdminShortcuts&&window.AdminShortcuts.open())})),E.querySelector("[data-help-body]").innerHTML=T(),document.body.classList.add("is-help-open"),document.addEventListener("keydown",y)}function M(){let E=document.getElementById(c);E&&E.remove(),document.body.classList.remove("is-help-open"),document.removeEventListener("keydown",y)}function $(){document.getElementById(c)?M():N()}function y(E){E.key==="Escape"&&(E.preventDefault(),M())}function b(E){let A=E.target;A&&(A.tagName==="INPUT"||A.tagName==="TEXTAREA"||A.isContentEditable)||E.key==="F1"&&(E.preventDefault(),$())}function P(){window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&document.addEventListener("keydown",b)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",P):P(),window.AdminHelp={open:N,close:M,toggle:$}})()});var Tt=we(()=>{(function(){"use strict";var c="admin-shortcuts-root",v=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||"");function p(l,w){try{var d=window.ServerI18n&&ServerI18n.t(l);return d&&d!==l?d:w}catch{return w}}function _(l,w){window.showToast&&window.showToast(l,w!==!1)}function B(l,w){return(window.csrfFetch||window.fetch)(l,w||{})}function L(){window.AdminCommandPalette&&window.AdminCommandPalette.toggle()}function D(){window.AdminOverlayControl&&window.AdminOverlayControl.toggleDisplay()}function T(){window.AdminOverlayControl&&window.AdminOverlayControl.clearScreen()}async function N(){var l="idle";try{var w=await fetch("/admin/poll/status",{credentials:"same-origin"});w.ok&&(l=(await w.json()).state||"idle")}catch{}if(l==="idle"){location.hash="#/polls",_(p("ksToastNoPoll","\u9084\u6C92\u6709\u6295\u7968\uFF0C\u5148\u5EFA\u7ACB\u4E00\u500B"),!1);return}var d=l==="active";try{var i=await B(d?"/admin/poll/end":"/admin/poll/start",{method:"POST"});if(!i.ok)throw new Error("HTTP "+i.status);_(p(d?"ksToastPollEnded":"ksToastPollStarted",d?"\u5DF2\u7D50\u675F":"\u5DF2\u958B\u59CB"))}catch{_(p("ksToastPollFailed","\u6295\u7968\u64CD\u4F5C\u5931\u6557"),!1)}}function M(l){return v?l.metaKey:l.ctrlKey}var $=v?"\u2318":"Ctrl",y=[{group:"global",keys:[$,"K"],labelKey:"ksOpenPalette",fallback:"\u958B\u555F\u547D\u4EE4\u9762\u677F",match:function(l){return M(l)&&(l.key==="k"||l.key==="K")},run:L},{group:"global",keys:["?"],labelKey:"ksThisSheet",fallback:"\u9019\u4EFD\u5FEB\u901F\u9375",match:function(l){return l.key==="?"&&!M(l)&&!l.altKey||l.key==="/"&&M(l)},run:function(){H()}},{group:"global",keys:[$,"\u21E7","D"],labelKey:"ksToggleDisplay",fallback:"\u66AB\u505C\u986F\u793A\uFF0F\u7E7C\u7E8C\u986F\u793A",match:function(l){return M(l)&&l.shiftKey&&(l.key==="d"||l.key==="D")},run:D},{group:"global",keys:[$,"\u21E7","\u232B"],labelKey:"ksClearScreen",fallback:"\u6E05\u7A7A\u756B\u9762",match:function(l){return M(l)&&l.shiftKey&&l.key==="Backspace"},run:T},{group:"feed",keys:["J","/","K"],labelKey:"ksFeedMove",fallback:"\u4E0A\uFF0F\u4E0B\u4E00\u5247",match:function(l){return!M(l)&&"jkJK".indexOf(l.key)>=0},run:function(l){window.AdminLiveFeed.moveFocus(l.key==="j"||l.key==="J"?1:-1)}},{group:"feed",keys:["B","/","\u21E7B"],labelKey:"ksFeedBlock",fallback:"\u5C01\u9396\u9019\u5247\u7684\u5B57\uFF0F\u4EBA",match:function(l){return!M(l)&&(l.key==="b"||l.key==="B")},run:function(l){window.AdminLiveFeed.blockFocused(l.shiftKey?"fingerprint":"keyword")}},{group:"feed",keys:["Space"],labelKey:"ksFeedPause",fallback:"\u66AB\u505C\uFF0F\u7E7C\u7E8C\u6372\u52D5",match:function(l){return!M(l)&&l.key===" "},run:function(){window.AdminLiveFeed.togglePause()}},{group:"feed",keys:["P"],labelKey:"ksFeedPoll",fallback:"\u958B\u59CB\uFF0F\u7D50\u675F\u6295\u7968",match:function(l){return!M(l)&&(l.key==="p"||l.key==="P")},run:N}];function b(l){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(l):l==null?"":String(l).replace(/[&<>"']/g,function(w){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[w]})}function P(l){return y.filter(function(w){return w.group===l}).map(function(w){var d=w.keys.map(function(i){return i==="/"?'<span class="admin-ks__sep">/</span>':'<kbd class="admin-ks__key">'+b(i)+"</kbd>"}).join("");return'<div class="admin-ks__row"><span class="admin-ks__desc">'+b(p(w.labelKey,w.fallback))+'</span><span class="admin-ks__keys">'+d+"</span></div>"}).join("")}function E(){var l=document.getElementById(c);l&&l.remove(),document.removeEventListener("keydown",A,!0)}function A(l){(l.key==="Escape"||l.key==="?")&&(l.preventDefault(),E())}function x(){if(!document.getElementById(c)){var l=document.createElement("div");l.id=c,l.className="admin-ks",l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-labelledby","admin-ks-title"),l.innerHTML='<div class="admin-ks__backdrop" data-ks-close></div><div class="admin-ks__panel"><h2 class="admin-ks__title" id="admin-ks-title">'+b(p("ksTitle","\u9375\u76E4\u5FEB\u901F\u9375"))+'</h2><div class="admin-ks__group-label">'+b(p("ksGroupGlobal","\u5168\u57DF"))+'</div><div class="admin-ks__group">'+P("global")+'</div><div class="admin-ks__group-label">'+b(p("ksGroupFeed","\u63A7\u5236\u53F0\u8A0A\u606F\u6D41"))+'</div><div class="admin-ks__group">'+P("feed")+'</div><p class="admin-ks__note">'+b(p("ksNote","Windows \u4EE5 Ctrl \u53D6\u4EE3 \u2318\u3002"))+'</p><button type="button" class="admin-ks__close" data-ks-close>'+b(p("closeBtn","\u95DC\u9589"))+"</button></div>",document.body.appendChild(l),l.addEventListener("click",function(d){d.target.closest("[data-ks-close]")&&E()}),document.addEventListener("keydown",A,!0);var w=l.querySelector(".admin-ks__close");w&&setTimeout(function(){try{w.focus()}catch{}},30)}}function H(){document.getElementById(c)?E():x()}function k(l){if(!l)return!1;if(l.isContentEditable)return!0;var w=(l.tagName||"").toLowerCase();return w==="input"||w==="textarea"||w==="select"}function m(){return!(!(window.AdminLiveFeed&&window.AdminLiveFeed.isVisible&&window.AdminLiveFeed.isVisible())||document.body.dataset.messageDrawerOpen==="1"||document.getElementById("admin-hud-modal-root"))}document.addEventListener("keydown",function(l){if(document.body.classList.contains("admin-body")&&window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&!document.getElementById("admin-session-expired-root"))for(var w=k(document.activeElement),d=0;d<y.length;d++){var i=y[d];if(i.group==="feed"){if(w||!m())continue}else if(w&&!M(l))continue;if(i.match(l)){l.preventDefault(),i.run(l);return}}}),window.AdminShortcuts={open:x,close:E,toggle:H,list:function(){return y.slice()}}})()});var Et=we(()=>{(function(){"use strict";let c="theme-mode",v="admin-theme-mode",p="admin-theme-toggle";(function(){try{if(localStorage.getItem(c)!=null)return;let b=localStorage.getItem(v);(b==="light"||b==="dark"||b==="auto")&&(localStorage.setItem(c,b),localStorage.removeItem(v))}catch{}})();function B(){try{let y=localStorage.getItem(c);if(y==="light"||y==="dark"||y==="auto")return y}catch{}return"auto"}function L(y){try{localStorage.setItem(c,y)}catch{}}function D(y){let b=document.documentElement;y==="auto"?b.removeAttribute("data-theme"):b.setAttribute("data-theme",y),N(y)}function T(y){return y==="light"||y==="dark"?y:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function N(y){let b=document.getElementById(p);if(!b)return;let P=T(y);b.dataset.mode=y,b.dataset.effective=P,b.textContent=y==="auto"?"\u25D0":P==="light"?"\u2600":"\u263E",b.title=y==="auto"?ServerI18n.t("themeModeFollowSystem",{mode:P==="light"?ServerI18n.t("themeModeLightShort"):ServerI18n.t("themeModeDarkShort")}):y==="light"?ServerI18n.t("themeModeLight"):ServerI18n.t("themeModeDark")}function M(){let y=B(),b=y==="auto"?"light":y==="light"?"dark":"auto";L(b),D(b)}function $(){if(!document.body.classList.contains("admin-body")||!window.DANMU_CONFIG?.session?.logged_in)return;let y=document.querySelector(".admin-dash-broadcast")||document.querySelector("#logoutButton")||null,b=document.getElementById(p);if(b){y&&b.classList.contains("admin-theme-toggle--floating")&&y.parentNode&&!y.parentNode.contains(b)&&(b.classList.remove("admin-theme-toggle--floating"),y.parentNode.insertBefore(b,y));return}let P=document.createElement("button");P.id=p,P.type="button",P.className="admin-theme-toggle",P.addEventListener("click",M),y&&y.parentNode?y.parentNode.insertBefore(P,y):(P.classList.add("admin-theme-toggle--floating"),document.body.appendChild(P)),N(B())}if(D(B()),window.matchMedia)try{window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{B()==="auto"&&N("auto")})}catch{}window.addEventListener("storage",y=>{y.key===c&&D(B())}),window.AdminThemeSwitcher={getMode:B,setMode:function(y){y!=="auto"&&y!=="light"&&y!=="dark"||(L(y),D(y),N(y),document.dispatchEvent(new CustomEvent("admin:theme-mode",{detail:{mode:y}})))}},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{$(),new MutationObserver($).observe(document.body,{childList:!0,subtree:!0})}):($(),new MutationObserver($).observe(document.body,{childList:!0,subtree:!0}))})()});var $t=we(()=>{(function(){"use strict";var c={csrfToken:null,settings:{},session:{logged_in:!1},fontCache:[],wsConnected:!1},v=[];window.DanmuStore={get:function(p){return c[p]},set:function(p,_){c[p]=_,v.forEach(function(B){B(p,_)}),window.DanmuEvents&&window.DanmuEvents.emit("store:"+p,_)},subscribe:function(p){v.push(p)},getAll:function(){return Object.assign({},c)}}})()});var xt=we(()=>{(function(){"use strict";let c=window.DANMU_CONFIG||{},v=Number(c.loginLimit)>0?Number(c.loginLimit):5,p=Number(c.loginWindow)>0?Number(c.loginWindow):300,_=0;function B(){return window.__adminCtx||{}}function L(){let N=B();return typeof N.getSettings=="function"?N.getSettings()||{}:{}}function D(){let N=B().appContainer||document.getElementById("app-container");if(!N)return;let M=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"";N.innerHTML=`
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
              <span data-i18n="adminLoginServerOnline">${ServerI18n.t("adminLoginServerOnline")}</span>${M?` \xB7 v${M}`:""}
            </span>
          </div>
        </div>
      </div>
    `;let $=N.querySelector("[data-login-reveal]");$&&$.addEventListener("click",()=>{let E=document.getElementById("password");if(!E)return;let A=E.type==="text";E.type=A?"password":"text",$.textContent=ServerI18n.t(A?"adminLoginReveal":"adminLoginHide");try{E.focus()}catch{}});let y=document.getElementById("loginForm"),b=document.getElementById("password"),P=document.getElementById("loginAttemptsHint");if(y){try{let E=parseInt(sessionStorage.getItem("admin_login_attempts")||"0",10);if(Number.isFinite(E)&&E>0){_=E;let A=Math.max(0,v-_);if(P&&_>0&&A>0){P.hidden=!1;let x=document.getElementById("password");x&&x.classList.add("is-error"),P.textContent=ServerI18n.t("loginAttemptsRemaining",{n:A,min:Math.max(1,Math.ceil(p/60))})}}}catch{}y.addEventListener("submit",async E=>{if(E.preventDefault(),!b)return;let A=new URLSearchParams;A.set("password",b.value),document.getElementById("admin-login-remember")?.checked&&A.set("remember","1");try{let x=await fetch("/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:A.toString(),redirect:"manual"});if(x.status===429){let H=x.headers.get("Retry-After"),k=parseInt(H,10),m=Number.isFinite(k)&&k>0?k:p;T(m);return}_+=1;try{sessionStorage.setItem("admin_login_attempts",String(_))}catch{}window.location.reload()}catch(x){console.error("Login submit failed:",x),P&&(P.hidden=!1,P.textContent=ServerI18n.t("networkError"))}})}}function T(N){let M=document.getElementById("adminLoginCard");if(!M)return;M.classList.add("admin-lockout-card"),M.innerHTML=`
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
    `;let $=document.getElementById("lockoutCountdown"),y=N,b=E=>{let A=Math.floor(E/60),x=E%60;return`${String(A).padStart(2,"0")}:${String(x).padStart(2,"0")}`};$&&($.textContent=b(y));let P=setInterval(()=>{y-=1,$&&($.textContent=b(Math.max(0,y))),y<=0&&(clearInterval(P),_=0,D(),ServerI18n.updateUI())},1e3)}window.AdminLogin={render:D,renderLockout:T}})()});var Lt=we(()=>{(function(){"use strict";function c(){return window.__danmuAdminBootstrap||{prime:()=>Promise.resolve(null),get:()=>null}}function v(F){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(F):String(F??"").replace(/[&<>"']/g,U=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[U])}async function p(){let F=document.querySelector('[data-kpi="peak"]');if(!(!F||F.dataset.loaded)){F.dataset.loaded="1";try{let U=c();await U.prime();let V=U.get("history_stats"),[oe,W]=await Promise.all([V?null:fetch("/admin/history?hours=24&limit=200",{credentials:"same-origin"}),fetch("/admin/stats/hourly?hours=24",{credentials:"same-origin"})]);if(!W.ok){delete F.dataset.loaded;return}let R=V||(oe&&oe.ok?await oe.json():null);if(!R){delete F.dataset.loaded;return}let S=((await W.json()).distribution||[]).reduce((K,X)=>X.count>(K?.count||-1)?X:K,null),j=S?S.count:0;F.querySelector("[data-kpi-value]").textContent=j.toLocaleString();let q=document.querySelector('[data-kpi="unique-fp"]');if(q){let K=new Set;(R.records||[]).forEach(X=>{let ee=X.fingerprint||X.fp||X.user_fingerprint;ee&&K.add(ee)}),q.querySelector("[data-kpi-value]").textContent=K.size.toLocaleString()}}catch{delete F.dataset.loaded}}}let _=null,B=null,L=0;function D(){return++L}function T(F){return F===L}function N(){let F=_?E(_):"\u2014";for(let U of document.querySelectorAll('[data-kpi="session"] [data-kpi-value], [data-sess-timer]'))U.textContent!==F&&(U.textContent=F)}function M(F){let U=!!(F&&F.status==="live"&&F.started_at),V=document.querySelector('[data-kpi="messages"] [data-kpi-value]');if(V){let oe=U&&typeof F.message_count=="number"?F.message_count.toLocaleString():"\u2014";V.textContent!==oe&&(V.textContent=oe)}_=U?F.started_at:null,N(),U&&!document.hidden&&!B?B=setInterval(N,1e3):!U&&B&&(clearInterval(B),B=null)}function $(F,U){let V=document.querySelector(F);if(V){if(typeof U!="number"||U<=0){V.hidden=!0;return}V.hidden=!1,V.textContent=U>999?"999+":String(U)}}async function y(){try{let F=c();await F.prime();let U=F.get("blacklist"),V=F.get("history_stats"),oe=F.get("effects");$("[data-count-blacklist]",Array.isArray(U)?U.length:0),$("[data-count-messages]",V?.stats?.last_24h||0),$("[data-count-effects]",Array.isArray(oe?.effects)?oe.effects.length:0)}catch{}}let b=null,P=null;function E(F){let U=Math.max(0,Math.floor(Date.now()/1e3-F)),V=Math.floor(U/3600),oe=Math.floor(U%3600/60),W=U%60;return V>0?`${V}:${String(oe).padStart(2,"0")}:${String(W).padStart(2,"0")}`:`${String(oe).padStart(2,"0")}:${String(W).padStart(2,"0")}`}function A(F){let U=document.getElementById("admin-session-banner"),V=document.getElementById("sec-live-feed");if(V&&V.classList.toggle("is-idle-collapsed",!(F&&F.status==="live")),U&&U.classList.toggle("is-hero",!(F&&F.status==="live")),!U)return;let oe=F&&F.status==="live",W=b;b=F,!(!oe&&U.querySelector("[data-sess-name]"))&&(oe&&W?.status==="live"&&W.id===F.id&&W.started_at===F.started_at&&W.name===F.name&&W.viewer_end_behavior===F.viewer_end_behavior&&U.querySelector("[data-sess-timer]")||(oe?(U.hidden=!1,U.innerHTML=`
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
        </div>`),U.dataset.bound||(U.dataset.bound="1",U.addEventListener("click",x),U.addEventListener("keydown",R=>{R.key!=="Enter"||R.isComposing||R.keyCode===229||!R.target.matches("[data-sess-name]")||(R.preventDefault(),U.querySelector('[data-sess-action="open"]')?.click())}))))}async function x(F){let U=F.target.closest("[data-sess-action]");if(!U)return;let V=U.dataset.sessAction;if(V==="open"){let oe=document.querySelector("[data-sess-name]"),W=(oe?oe.value:"").trim();if(!W){oe&&oe.focus(),window.showToast&&window.showToast(ServerI18n.t("dashToastNeedName"),!1);return}U.disabled=!0;try{let R=await window.csrfFetch("/admin/session/open",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:W})}),g=await R.json();if(!R.ok){window.showToast&&window.showToast(g.error||ServerI18n.t("dashToastOpenFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessOpened",{name:W}),!0),D(),A(g.session),s(),M(Object.assign({message_count:0},g.session))}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastOpenSessFailed"),!1)}finally{U.disabled=!1}}else if(V==="close"){let oe=b?.id,W=U.closest("[data-current-behavior]")?.dataset.currentBehavior||"continue",R=(j,q)=>`<option value="${j}"${j===W?" selected":""}>${q}</option>`,g=window.HudConfirm?.open({icon:"\u25A0",title:ServerI18n.t("dashCloseTitle"),subtitle:ServerI18n.t("cfmSubCloseSession"),severity:"danger",body:`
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
          </label>`,confirmLabel:ServerI18n.t("dashCloseTitle")}),S=document.getElementById("sessCloseBehavior");if(!await g)return;U.disabled=!0;try{let j=await window.csrfFetch("/admin/session/close",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_id:oe,viewer_end_behavior:S?.value})}),q=await j.json();if(!j.ok){window.showToast&&window.showToast(q.error||ServerI18n.t("dashToastCloseFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessClosed"),!0),D(),A({status:"idle",viewer_end_behavior:q.archived&&q.archived.viewer_end_behavior||"continue"}),M(null),s()}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastCloseSessFailed"),!1)}finally{U.disabled=!1}}}async function H(){try{let F=D(),U=await fetch("/admin/session/current",{credentials:"same-origin"});if(!U.ok)return;let V=await U.json();if(!T(F))return;A(V),M(V)}catch{}}function k(){P||(H(),P=setInterval(H,1e4))}function m(){D(),clearInterval(P),clearInterval(B),P=B=null}let l=null,w=null,d=0;function i(){let F=document.querySelector("[data-overlay-pill]"),U=w;if(!F||!U)return;let V=U.live&&U.count>0;F.classList.toggle("is-on",!!V),F.classList.toggle("is-off",!V);let oe=F.querySelector("[data-overlay-pill-state]");if(oe){let W=U.live==null?"uiDisplayUnavailable":U.live?U.count===0?"uiDisplayDisconnected":"statusOn":"statePaused",R=ServerI18n.t(W);oe.dataset.i18n=W,oe.textContent!==R&&(oe.textContent=R)}}async function a(){document.querySelector("[data-overlay-pill]")&&await t(!1)}function o(){i();let F=document.querySelector("[data-cockpit-overlay]"),U=window.AdminOverlayControl,V=w;if(!F||!U||!V)return;F.classList.toggle("is-on",V.live&&V.count>0);let oe=(S,j)=>{S.textContent!==j&&(S.textContent=j)},W=F.querySelector("[data-cockpit-status]");W&&oe(W,U.statusText(V.live,V.count));let R=F.querySelector("[data-cockpit-lost]");R&&(R.hidden=!V.lost,V.lost&&oe(R.querySelector("[data-cockpit-lost-text]"),ServerI18n.t("stageLost",{n:V.lost})));let g=F.querySelector('[data-cockpit-action="toggle"]');g&&(g.disabled=V.live==null,g.dataset.i18n=g.disabled?"uiDisplayRetrying":U.toggleKey(V.live),oe(g,ServerI18n.t(g.dataset.i18n)),g.dataset.next=g.disabled?"":V.live?"standby":"live")}async function s(){let F=document.querySelector("[data-cockpit-overlay]");!F||F.offsetParent===null||await t()}let u=0,h=35e3;function r(){Date.now()-u<h||s()}let e=0;async function t(F=!0){let U=d,V=++e,oe=null,W;try{let g=await fetch("/overlay_status",{credentials:"same-origin"});if(g.ok){let S=await g.json();Number.isInteger(S.overlay_count)&&S.overlay_count>=0&&(oe=S.overlay_count),W=S.mode}}catch{}if(F&&W!=="live"&&W!=="standby")try{let g=await fetch("/admin/broadcast/status",{credentials:"same-origin"});g.ok&&(W=(await g.json()).mode)}catch{}if(U!==d||V!==e)return;let R=W==="live"||W==="standby";w={live:R?W==="live":w?.live??null,count:R?oe:oe??w?.count??null,lost:w?.lost??0},o()}document.addEventListener("admin-overlay-state",F=>{u=Date.now();let U=F&&F.detail||{};U.session&&U.session.id!==b?.id&&(D(),A(U.session),H()),d+=1,w={live:U.live??null,count:U.count===void 0?w?.count??null:U.count,lost:U.lost===void 0||U.lost===null?w?.lost??0:U.lost},o()});let n=null;function f(F){if(F!==n&&(n=F,m(),clearInterval(l),l=null,!!F)){if(F!=="live"){F!=="overlay"&&a();return}I(),p(),document.getElementById("admin-session-banner")&&k(),s(),l=setInterval(r,5e3)}}document.addEventListener("admin-panel-rendered",()=>f(null)),document.addEventListener("admin-route-applied",F=>{f(document.hidden?null:F.detail.route),F.detail.route==="live"&&o()}),document.addEventListener("visibilitychange",()=>{let F=document.querySelector(".admin-dash-grid")?.dataset.activeRoute;f(document.hidden?null:F)});function I(){let F=document.querySelector("[data-cockpit-overlay]");if(!F||F.dataset.bound)return;F.dataset.bound="1",F.addEventListener("click",async oe=>{let W=oe.target.closest("[data-cockpit-action]");if(!W)return;let R=W.dataset.cockpitAction;if(R==="clear"){window.AdminOverlayControl?.clearScreen();return}R==="toggle"&&(await window.AdminOverlayControl?.setDisplay(W.dataset.next==="live"),s())});let U=F.parentElement&&F.parentElement.querySelector('[data-cockpit-action="idle-qr"]');U&&U.addEventListener("click",C);let V=F.parentElement&&F.parentElement.querySelector('[data-cockpit-action="poll"]');V&&V.addEventListener("click",()=>{location.hash="#/polls"})}async function C(){let F;try{let W=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!W.ok)throw new Error("HTTP "+W.status);F=await W.json()}catch{window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1);return}let U=document.createElement("div"),V=document.createElement("div");if(V.className="admin-soh-qr",V.innerHTML=F.svg,U.appendChild(V),F.source==="unavailable"){let W=document.createElement("p");W.className="admin-soh-urlwarn",W.textContent=F.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:F.blocked_host}):ServerI18n.t("joinUrlLocalOnly"),U.appendChild(W)}await window.HudConfirm?.open({icon:"\u25A6",titleText:F.url,body:U,severity:"info",confirmLabel:ServerI18n.t("copyBtn"),cancelLabel:ServerI18n.t("close"),width:360})&&window.AdminUtils.copyText(F.url)}window.AdminDashboard={refreshSidebarBadges:y,refreshSessionBanner:H,startSessionPolling:k,stopSessionPolling:m,refreshCockpitOverlay:s,renderCockpitOverlay:o}})()});var At=we(()=>{(function(){"use strict";let c="sec-viewer-config-defaults",v="sec-overlay-layout",p="sec-viewer-config-limits",_=["sec-themes",c,"sec-viewer-theme",p],B=["sec-color","sec-opacity","sec-fontsize","sec-speed","sec-fontfamily","sec-layout"],L=window.AdminUtils&&window.AdminUtils.escapeHtml||function(O){return String(O).replace(/[&<>"']/g,function(z){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[z]})},D=window.DANMU_CONFIG?.settingRanges||{},T=Object.fromEntries(Object.entries({Opacity:{min:20,max:100,step:1,unit:"%"},FontSize:{min:16,max:64,step:2,unit:"px"},Speed:{min:.5,max:3,step:.1,unit:"\xD7"}}).map(([O,z])=>{let J=D[O]||{};return[O,{...z,min:Number.isFinite(Number(J.min))?Number(J.min):z.min,max:Number.isFinite(Number(J.max))?Number(J.max):z.max}]})),N=[16,20,32,44,64],M=window.DANMU_CONFIG?.defaultColorPalette||[],$=[{value:"scroll",labelKey:"layoutPresetScroll",icon:"\u2192"},{value:"top_fixed",labelKey:"layoutPresetTop",icon:"\u2580"},{value:"bottom_fixed",labelKey:"layoutPresetBottom",icon:"\u2584"},{value:"float",labelKey:"layoutPresetCenter",icon:"\u25A0"},{value:"rise",labelKey:"layoutPresetSide",icon:"\u258C"}],y={stroke:[{value:"none",labelKey:"themeStrokeNone"},{value:"thin",labelKey:"themeStrokeThin"},{value:"thick",labelKey:"themeStrokeThick"}],shadow:[{value:"none",labelKey:"themeShadowNone"},{value:"soft",labelKey:"themeShadowSoft"},{value:"strong",labelKey:"themeShadowStrong"}]};function b(O,z){if(window.ServerI18n&&typeof window.ServerI18n.t=="function"){let J=window.ServerI18n.t(O,z);if(J&&J!==O)return J}return O}let P={};function E(O){if(P[O]!=null)return P[O];let z=T[O];return z?z.step:1}function A(O,z){P[O]=Number(z)||E(O)}let x={options:null,fonts:[],allowlistEdit:{},paletteBusy:!1,paletteDraft:"#38BDF8",paletteInvalid:!1,palettePreview:null,paletteNotice:null},H=[{value:"png",label:"PNG"},{value:"jpg",label:"JPG"},{value:"gif",label:"GIF"},{value:"webp",label:"WebP"}],k=["Color","FontFamily","Layout"];function m(O){return k.indexOf(O)!==-1}function l(O){let z=x.options&&x.options[O],J=z&&z[1];return Array.isArray(J)?J.slice():[]}function w(O){return O==="Color"?M.map(z=>z.replace(/^#/,"").toUpperCase()):O==="Layout"?$.map(z=>z.value):O==="FontFamily"?(x.fonts&&x.fonts.length?x.fonts:["NotoSansTC","Inter"]).map(J=>typeof J=="string"?J:J.name||J.family||"").filter(Boolean):[]}function d(O,z){return O==="Color"?String(z||"").replace(/^#/,"").toUpperCase():String(z||"")}function i(){return`
      <div id="${c}" class="admin-dsp2-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-dsp2-grid">
          <div class="admin-dsp2-list" id="dsp2-list">
            <div class="admin-dsp2-list-head" aria-hidden="true">
              <span>${L(b("displayColParam"))}</span>
              <span>${L(b("displayColValue"))}</span>
              <span class="admin-dsp2-list-head-right">${L(b("displayColAudience"))}</span>
            </div>
            <div id="dsp2-rows">
              ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):L(b("loading"))}
            </div>
          </div>

          <div class="admin-dsp2-rail">
            <div class="admin-dsp2-card admin-dsp2-preview" id="dsp2-preview">
              <div class="admin-dsp2-preview-head">
                <span class="admin-ui-monolabel">${L(b("mlLivePreview"))}</span>
              </div>
              <div class="admin-dsp2-preview-stage" data-preview-stage>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-1" data-preview-pill="1">
                  <span class="admin-dsp2-preview-tag">@guest1</span>
                  <span data-preview-text>${L(b("displayPreviewSample1"))}</span>
                </div>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-2" data-preview-pill="2">
                  <span class="admin-dsp2-preview-tag">@guest2</span>
                  <span>${L(b("displayPreviewSample2"))}</span>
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
                \u21BA ${L(b("displayDeployRevert"))}
              </button>
              <button type="button" class="admin-dsp2-btn admin-dsp2-btn-ghost" id="dsp2-export">
                \u2197 ${L(b("displayExportJson"))}
              </button>
            </div>
          </div>
        </div>

        <!-- \u89C0\u773E\u5916\u90E8\u5716\u7247\uFF085.8.0\uFF09\u3002\u9810\u8A2D\u95DC\u9589\uFF1B\u5224\u65B7\u5728\u4F3A\u670D\u5668\uFF08/fire\uFF09\uFF0C\u9019\u88E1\u53EA\u8B80\u5BEB
             /admin/viewer-images\u3002\u95DC\u9589\u6642\u7DB2\u7AD9\u8207\u683C\u5F0F\u5169\u5217\u6536\u8D77\u4F86\u3002 -->
        <div id="viewer-images-group">
          <div class="admin-ui-group-label">${L(b("viGroupLabel"))}</div>
          <div class="admin-ui-group">
            <label class="admin-ui-group-row" for="viewer-images-enabled">
              <span class="lbl">${L(b("viAllowExternal"))}</span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" id="viewer-images-enabled" data-vi-toggle />
              </span>
            </label>
            <div class="admin-ui-group-row is-tall admin-vi-row" data-vi-row style="display:none">
              <label class="lbl" for="viewer-images-hosts">${L(b("viHosts"))}</label>
              <span class="val admin-vi-hosts">
                <textarea id="viewer-images-hosts" class="admin-ui-input" rows="3" spellcheck="false"
                  autocapitalize="off" autocomplete="off"
                  placeholder="${L(b("viHostsPlaceholder"))}"></textarea>
              </span>
            </div>
            <div class="admin-ui-group-row admin-vi-row" data-vi-row style="display:none" role="group"
                 aria-labelledby="viewer-images-ext-label">
              <span class="lbl" id="viewer-images-ext-label">${L(b("viExtensions"))}</span>
              <span class="val admin-vi-exts" id="viewer-images-extensions">
                ${H.map(O=>`
                <label class="admin-vi-ext">
                  <input type="checkbox" class="admin-ui-checkbox" data-vi-ext="${O.value}" />
                  <span>${O.label}</span>
                </label>`).join("")}
              </span>
            </div>
          </div>
        </div>
      </div>`}function a(){return`
      <details id="${v}" class="admin-dsp2-fold lg:col-span-2" data-dsp-fold data-tpl="C">
        <summary class="admin-ui-page-title">${L(b("overlayLayoutFoldTitle"))}</summary>
        <div class="admin-dsp2-page hud-page-stack">
          <div class="admin-ui-group-label">${L(b("dlGroupLayout"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${L(b("dlMaxTracks"))}
                <span class="sub">${L(b("dlMaxTracksHint"))}</span>
              </span>
              <span class="val admin-ui-stepper" data-dl-stepper="max_tracks">
                <button type="button" data-dl-step="-1">\u2212</button>
                <span class="stepper-val" data-dl-value="max_tracks">\u2014</span>
                <button type="button" data-dl-step="1">+</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${L(b("dlAvoidOverlap"))}
                <span class="sub">${L(b("dlAvoidOverlapHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="avoid_overlap" />
              </span>
            </div>
          </div>

          <div class="admin-ui-group-label">${L(b("dlGroupArea"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${L(b("dlAreaTop"))}</span>
              <span class="val">
                <input type="range" min="0" max="90" step="5" data-dl-range="area_top" />
                <span class="stepper-val" data-dl-value="area_top">\u2014</span>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${L(b("dlAreaHeight"))}</span>
              <span class="val">
                <input type="range" min="10" max="100" step="5" data-dl-range="area_height" />
                <span class="stepper-val" data-dl-value="area_height">\u2014</span>
              </span>
            </div>
          </div>

          <!-- \u6295\u5F71\u5B89\u5168\u5340\u8207\u6DFA\u5E95\u63CF\u908A\uFF08\u8A2D\u8A08\u7A3F 16 \xB7 OS1\uFF0FOS2\uFF09\u3002 -->
          <div class="admin-ui-group-label">${L(b("dlGroupStage"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${L(b("dlSafeArea"))}
                <span class="sub">${L(b("dlSafeAreaHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="safe_area">
                <button type="button" data-dl-opt="0">0%</button>
                <button type="button" data-dl-opt="5">5%</button>
                <button type="button" data-dl-opt="8">8%</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${L(b("dlStrokeMode"))}
                <span class="sub">${L(b("dlStrokeModeHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="stroke_mode">
                <button type="button" data-dl-opt="auto">${L(b("dlStrokeAuto"))}</button>
                <button type="button" data-dl-opt="always">${L(b("dlStrokeAlways"))}</button>
                <button type="button" data-dl-opt="never">${L(b("dlStrokeNever"))}</button>
              </span>
            </div>
            <!-- 2026-09-08\uFF1A\u6253\u5B57\u6295\u7968\u6703\u8B93\u5927\u87A2\u5E55\u51FA\u73FE\u4E00\u6574\u7247 A / B / C / D\u3002\u4E0D\u85CF\u8D77\u4F86\uFF0C
                 \u800C\u662F\u8ABF\u6697\u3002\u4E00\u6B21\u6309\u4E0B\u5373\u6295\u7968\uFF08POST /poll/vote\uFF09\u4E0D\u7522\u751F\u5F48\u5E55\uFF0C\u4E0D\u53D7\u5F71\u97FF\u3002 -->
            <div class="admin-ui-group-row">
              <span class="lbl">${L(b("dlDimPollVotes"))}
                <span class="sub">${L(b("dlDimPollVotesHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="dim_poll_votes" />
              </span>
            </div>
            <div class="admin-ui-group-row is-tall" data-dl-row="poll_vote_opacity">
              <span class="lbl">${L(b("dlPollVoteOpacity"))}
                <span class="sub">${L(b("dlPollVoteOpacityHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="poll_vote_opacity">
                <button type="button" data-dl-opt="15">15%</button>
                <button type="button" data-dl-opt="25">25%</button>
                <button type="button" data-dl-opt="40">40%</button>
              </span>
            </div>
          </div>
        </div>
      </details>`}let o=[{key:"Opacity",labelKey:"displayLabelOpacity",kind:"slider",fmt:O=>`${Math.round(O)}%`},{key:"FontSize",labelKey:"displayLabelFontSize",kind:"size",fmt:O=>`${O}px`},{key:"Speed",labelKey:"displayLabelSpeed",kind:"slider",fmt:O=>`${(+O).toFixed(1)}\xD7`},{key:"Color",labelKey:"displayLabelColor",kind:"color",fmt:O=>`#${String(O||"").replace(/^#/,"").toUpperCase()||"\u2014"}`},{key:"FontFamily",labelKey:"displayLabelFontFamily",kind:"pick",fmt:O=>O||"\u2014"},{key:"Layout",labelKey:"displayLabelLayout",kind:"pick",fmt:O=>s(O)},{key:"Effects",labelKey:"displayLabelEffect",kind:"effects",fixed:!0},{key:"stroke",labelKey:"themeDetailStroke",kind:"theme",fixed:!0},{key:"shadow",labelKey:"themeDetailShadow",kind:"theme",fixed:!0}];function s(O){let z=$.find(J=>J.value===O);return z?b(z.labelKey):O||"\u2014"}function u(O){let z=window.AdminThemes;return z&&typeof z.segOf=="function"?z.segOf(O):null}function h(O){let z=x.options||{};if(O.kind==="theme")return!1;if(O.kind==="effects")return!z.Effects||z.Effects[0]!==!1;let J=z[O.key];return!!(J&&J[0]!==!1)}function r(O){let z=window.AdminThemes,J=z&&typeof z.styleDefaults=="function"?z.styleDefaults():null;return J&&J[O]||null}function e(O){let z=r(O);return z&&z.source==="theme"?z.value:(x.options&&x.options[O]||[])[3]}function t(O){if(O.key!=="Color"&&O.key!=="FontFamily")return"";let z=r(O.key);return z?z.source==="theme"?`<span class="admin-ui-chip" data-source-chip="theme">${L(b("styleFromTheme"))}</span>`:z.rejected?`<span class="admin-ui-chip is-warn" data-source-chip="rejected"
        title="${L(String(z.theme_value||""))}">${L(b("styleThemeValueUnused"))}</span>`:"":""}function n(O){let z=h(O),J=f(O);return(J?`<div class="admin-dsp2-value-badge ${z?"is-on":""}" data-value-badge>${L(J)}</div>`:"")+t(O)}function f(O){if(O.key==="Color"||O.key==="FontFamily")return O.fmt(e(O.key));if(O.kind==="theme"){let ae=u(O.key),fe=y[O.key].find(ve=>ve.value===ae);return fe?b(fe.labelKey):"\u2014"}if(O.kind==="effects")return"";let J=(x.options&&x.options[O.key]||[])[3];return O.fmt?O.fmt(J):J!=null?String(J):"\u2014"}function I(O,z){let J=z[3],ae=T[O.key],fe=h(O);if(O.kind==="slider"){let ve=ae,ge=J!=null?Number(J):ve.min,Se=isFinite(ge)?ge:ve.min,xe=(Se-ve.min)/Math.max(1e-6,ve.max-ve.min)*100,_e=L(b(O.labelKey));return`
        <div class="admin-dsp2-track" data-track="${O.key}">
          <input type="number" class="admin-dsp2-num" data-num-key="${O.key}" data-num-index="3"
            aria-label="${_e}"
            min="${ve.min}" max="${ve.max}" step="${E(O.key)}" value="${L(String(Se))}" />
          <div class="admin-dsp2-slider">
            <div class="admin-dsp2-slider-track">
              <div class="admin-dsp2-slider-fill" style="width:${xe.toFixed(2)}%"></div>
              <div class="admin-dsp2-slider-thumb" style="left:calc(${xe.toFixed(2)}% - 8px)"></div>
            </div>
            <input type="range" class="admin-dsp2-range" data-range-key="${O.key}" aria-label="${_e}"
              min="${ve.min}" max="${ve.max}" step="${E(O.key)}" value="${L(String(Se))}" />
            <div class="admin-dsp2-slider-axis">
              <span>${ve.min}${ve.unit}</span><span>${ve.max}${ve.unit}</span>
            </div>
          </div>
        </div>`}if(O.kind==="size"){let ve=Number(J);return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${N.map(ge=>{let Se=ve===ge;return`<button type="button" class="admin-dsp2-fchip ${Se?"is-active":""}"
              data-chip-key="FontSize" data-chip-value="${ge}" aria-pressed="${Se}">${ge}</button>`}).join("")}
        </div>`}if(O.kind==="color"){let ve="#"+String(J||"FFFFFF").replace(/^#/,"").toUpperCase();return`
        <div class="admin-dsp2-swatches">
          ${R().map(ge=>{let Se=ge.slice(1),xe=ge.toUpperCase()===ve;return`<button type="button" class="admin-dsp2-swatch ${xe?"is-active":""}"
              data-chip-key="Color" data-chip-value="${Se}"
              style="background:${ge}" aria-label="${ge}" aria-pressed="${xe}"></button>`}).join("")}
          <label class="admin-dsp2-swatch-custom" title="${L(b("specificColor"))}">
            <span class="sr-only">${L(b("specificColor"))}</span>
            <input type="color" data-num-key="Color" data-num-index="3"
              value="${L(ve)}" />
          </label>
        </div>
      `}if(O.key==="FontFamily"){let ve=(x.fonts&&x.fonts.length?x.fonts:["NotoSansTC","Inter"]).map(ke=>{let De=typeof ke=="string"?ke:ke.name||ke.family||"",qe=typeof ke=="string"?ke:ke.label||ke.name||ke.family||"";return{value:De,label:qe}}).filter(ke=>ke.value),ge=String(J||""),Se=fe&&!!x.allowlistEdit.FontFamily,xe=Se?x.allowlistEdit.FontFamily:new Set(l("FontFamily").map(ke=>d("FontFamily",ke))),_e=!Se&&xe.size===0;return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${ve.map(ke=>{let De=ke.value===ge,qe=Se?xe.has(ke.value):_e||xe.has(ke.value),He=["admin-dsp2-tchip",De?"is-active":"",Se?"is-editing":"",fe&&!qe?"is-blocked":""].filter(Boolean).join(" "),Ge=Se?`data-allow-key="FontFamily" data-allow-value="${L(ke.value)}"`:`data-chip-key="FontFamily" data-chip-value="${L(ke.value)}"`;return`<button type="button" class="${He}" ${Ge}
              aria-pressed="${Se?qe?"true":"false":De?"true":"false"}">
              ${Se?`<span class="admin-dsp2-allow-mark">${qe?"\u2713 ":""}</span>`:""}${L(ke.label)}
            </button>`}).join("")}
          <a class="admin-dsp2-link" href="#/assets/fonts">${L(b("adminRouteTitle_fonts"))} \u203A</a>
        </div>
        ${C(O)}
      `}if(O.key==="Layout"){let ve=String(J||"scroll"),ge=fe&&!!x.allowlistEdit.Layout,Se=ge?x.allowlistEdit.Layout:new Set(l("Layout").map(_e=>d("Layout",_e))),xe=!ge&&Se.size===0;return`
        <div class="admin-dsp2-tiles">
          ${$.map(_e=>{let ke=_e.value===ve,De=ge?Se.has(_e.value):xe||Se.has(_e.value),qe=["admin-dsp2-tile",ke?"is-active":"",ge?"is-editing":"",fe&&!De?"is-blocked":""].filter(Boolean).join(" "),He=ge?`data-allow-key="Layout" data-allow-value="${_e.value}"`:`data-chip-key="Layout" data-chip-value="${_e.value}"`;return`<button type="button" class="${qe}" ${He}
              aria-pressed="${ge?De?"true":"false":ke?"true":"false"}">
              <span class="admin-dsp2-tile-icon" aria-hidden="true">${_e.icon}</span>
              <span class="admin-dsp2-tile-label">${b(_e.labelKey)}</span>
              ${ge?`<span class="admin-dsp2-allow-mark">${De?"\u2713":""}</span>`:""}
            </button>`}).join("")}
        </div>
        ${C(O)}
      `}if(O.kind==="effects")return`<a class="admin-dsp2-link" href="#/effects">${L(b("adminNavEffects"))} \u203A</a>`;if(O.kind==="theme"){let ve=u(O.key);return`
        <span class="admin-ui-seg admin-dsp2-seg" data-theme-seg="${O.key}" role="group"
              aria-label="${L(b(O.labelKey))}">
          ${y[O.key].map(ge=>{let Se=ge.value===ve;return`<button type="button" data-theme-opt="${ge.value}" class="${Se?"is-active":""}"
              aria-pressed="${Se?"true":"false"}">${L(b(ge.labelKey))}</button>`}).join("")}
        </span>`}return""}function C(O){if(!m(O.key)||!h(O))return"";let z=!!x.allowlistEdit[O.key],J=l(O.key),ae=w(O.key).length||0,fe=J.length>0?b("displayAllowSummaryPartial",{n:J.length,total:ae,label:F(O.key)}):b("displayAllowSummaryAll",{total:ae});return`
      <div class="admin-dsp2-allow-controls" data-allow-controls="${O.key}">
        <span class="admin-dsp2-allow-summary" data-allow-summary="${O.key}">${L(fe)}</span>
        ${z?`
          <button type="button" class="admin-dsp2-allow-btn is-apply" data-allow-action="apply" data-allow-key="${O.key}">${L(b("displayApply"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-cancel" data-allow-action="cancel" data-allow-key="${O.key}">${L(b("cancel"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-clear" data-allow-action="clear" data-allow-key="${O.key}">${L(b("displayAllowAllBtn"))}</button>
        `:`
          <button type="button" class="admin-dsp2-allow-btn" data-allow-action="edit" data-allow-key="${O.key}">${L(b("displayEditAllowlistTitle"))}</button>
        `}
      </div>`}function F(O){return b(O==="Color"?"displayLabelColor":O==="FontFamily"?"displayLabelFontFamily":O==="Layout"?"displayLabelLayout":"displayLabelOption")}function U(O,z){if(O.kind!=="slider"&&O.kind!=="size"||!h(O))return"";let J=T[O.key],ae=z[1]!=null?z[1]:J.min,fe=z[2]!=null?z[2]:J.max,ve=E(O.key),ge=(Se,xe,_e,ke)=>`
        <label class="admin-dsp2-band-cell">
          <span class="admin-ui-monolabel">${L(b(Se))}</span>
          <span class="admin-dsp2-band-input">
            <input type="number" data-num-key="${O.key}" data-num-index="${xe}" ${ke}
              value="${L(String(_e))}" />
            ${J.unit?`<span>${J.unit}</span>`:""}
          </span>
        </label>`;return`
      <div class="admin-dsp2-band">
        ${ge("displayMinAudience",1,ae,`min="${J.min}" max="${J.max}" step="${ve}"`)}
        ${ge("displayMaxAudience",2,fe,`min="${J.min}" max="${J.max}" step="${ve}"`)}
        ${O.kind==="size"?`<p class="admin-dsp2-band-note">${L(b("displaySizeBandNote"))}</p>`:ge("mlStep","step",ve,'min="0.1" step="0.1"')}
      </div>`}function V(O){let z=h(O),J=L(b(O.labelKey)+" \xB7 "+b("displayColAudience")),ae=L(b(z?"displayCustomizable":"displayLocked")),fe=O.fixed?`disabled aria-disabled="true" data-fixed-toggle="${O.key}"`:`data-toggle-key="${O.key}"`;return`
      <button type="button" class="admin-dsp2-pill ${z?"is-on":""}" ${fe}
        aria-pressed="${z?"true":"false"}" aria-label="${J}">
        <span class="admin-dsp2-pill-track" aria-hidden="true"><span class="admin-dsp2-pill-thumb"></span></span>
        <span class="admin-dsp2-pill-label">${ae}</span>
      </button>`}function oe(O){let z=x.options&&x.options[O.key]||[!1,"","",""],J=h(O),ae=O.kind==="color"&&J?'<div class="admin-dsp2-row-ext admin-color-palette" data-row-ext="Color" data-admin-color-palette></div>':"";return`
      <div class="admin-dsp2-row ${J?"is-on":"is-off"} ${O.fixed?"is-fixed":""}" data-row-key="${O.key}">
        <div class="admin-dsp2-cell-label">
          <div class="admin-dsp2-cell-label-name">${L(b(O.labelKey))}</div>
          <div class="admin-dsp2-cell-badges" data-row-badges>${n(O)}</div>
        </div>
        <div class="admin-dsp2-cell-center">
          <div class="admin-dsp2-picker" data-picker-host>${I(O,z)}</div>
          <div class="admin-dsp2-band-host" data-band-host>${U(O,z)}</div>
        </div>
        <div class="admin-dsp2-cell-toggle">${V(O)}</div>
      </div>${ae}`}function W(){let O=document.getElementById("dsp2-rows");if(O){if(!x.options){O.innerHTML=`${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):L(b("loading"))}`;return}O.innerHTML=o.map(oe).join(""),q(),ee()}}function R(){let O=l("Color");return[...new Set((O.length?O:M).map(z=>"#"+String(z).replace(/^#/,"").toUpperCase()).filter(z=>/^#[0-9A-F]{6}$/.test(z)))]}function g(O){let z=O.slice(1).match(/.{2}/g).map(J=>{let ae=parseInt(J,16)/255;return ae<=.04045?ae/12.92:((ae+.055)/1.055)**2.4});return z[0]*.2126+z[1]*.7152+z[2]*.0722>.179?"var(--slate-950)":"var(--color-white)"}function S(O,z="error"){x.paletteNotice={message:O,type:z};let J=document.querySelector("[data-palette-feedback]");J&&(J.textContent=O,J.classList.toggle("is-error",z==="error"))}function j(O,z=!0){let J=document.querySelector("[data-admin-color-palette]"),ae=J?.querySelector("[data-palette-preview-text]");!ae||!/^#[0-9A-F]{6}$/i.test(O)||(x.palettePreview=O.toUpperCase(),ae.style.color=O,J.querySelector("[data-palette-preview-code]").textContent=O.toUpperCase(),J.querySelectorAll("[data-palette-preview]").forEach(fe=>{let ve=fe.dataset.palettePreview===O.toUpperCase();fe.setAttribute("aria-pressed",String(ve)),fe.closest(".admin-color-palette-chip").classList.toggle("is-previewing",ve)}),z&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(ae.getAnimations().forEach(fe=>fe.cancel()),ae.animate([{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.7,.2,1)"})))}function q(){let O=document.querySelector("[data-admin-color-palette]");if(!O||!x.options)return;let z=R(),J=(x.options.ViewerColorPicker||[!0])[0]!==!1,ae=x.paletteBusy?"disabled":"",fe=x.palettePreview||z[0],ve=L(x.paletteDraft),ge=x.paletteNotice;O.setAttribute("aria-busy",String(x.paletteBusy)),O.innerHTML=`
      <div class="admin-color-palette-head">
        <div>
          <h3 class="admin-color-palette-title">${L(b("viewerPaletteTitle"))}</h3>
          <p class="admin-color-palette-note">${L(b("viewerPaletteHint"))}</p>
        </div>
        <span class="admin-color-palette-count"><strong data-palette-count>${z.length}</strong><span>${L(b("viewerPaletteCountUnit"))}</span></span>
      </div>
      <div class="admin-color-palette-body">
        <div class="admin-color-palette-editor">
          <div class="admin-color-palette-list">
            ${z.map((Se,xe)=>`<div class="admin-color-palette-chip" style="--palette-color:${Se};--palette-ink:${g(Se)}">
              <button type="button" class="admin-color-palette-sample" data-palette-preview="${Se}"
                aria-label="${L(b("viewerPalettePreviewColor",{color:Se}))}" aria-pressed="${Se===fe}" ${ae}>
                <span class="admin-color-palette-number" aria-hidden="true">${String(xe+1).padStart(2,"0")}</span>
                <span class="admin-color-palette-tick" aria-hidden="true">\u2713</span>
              </button>
              <code>${Se}</code>
              <button type="button" class="admin-color-palette-remove" data-palette-remove="${Se}" ${z.length<=1?"disabled":ae}
                aria-label="${L(b("viewerPaletteRemove",{color:Se}))}"><span aria-hidden="true">\xD7</span></button>
            </div>`).join("")}
          </div>
          <div class="admin-color-palette-compose">
            <label class="admin-color-palette-compose-label" for="adminPaletteHex">${L(b("viewerPaletteAdd"))}</label>
            <div class="admin-color-palette-add">
              <label class="admin-color-palette-picker">
                <span class="sr-only">${L(b("viewerCustomColor"))}</span>
                <input type="color" value="${/^#[0-9A-F]{6}$/i.test(x.paletteDraft)?ve:"#38bdf8"}" data-palette-picker ${ae} />
              </label>
              <input id="adminPaletteHex" class="admin-color-palette-code" type="text" data-palette-hex value="${ve}"
                ${x.paletteInvalid?'aria-invalid="true"':""}
                placeholder="#RRGGBB" maxlength="7" spellcheck="false" autocomplete="off" ${ae} />
              <button type="button" class="admin-color-palette-add-btn" data-palette-add ${z.length>=64?"disabled":ae}>
                <span aria-hidden="true">\uFF0B</span> ${L(b("viewerPaletteAdd"))}
              </button>
            </div>
            <p class="admin-color-palette-note">${L(b(z.length>=64?"viewerPaletteLimit":"viewerPaletteMinimum"))}</p>
            <p class="admin-color-palette-feedback ${ge?.type==="error"?"is-error":""}" data-palette-feedback role="status" aria-live="polite">${ge?L(ge.message):""}</p>
          </div>
        </div>
        <aside class="admin-color-palette-aside">
          <div class="admin-color-palette-stage">
            <div class="admin-color-palette-stage-head"><span>${L(b("viewerPalettePreview"))}</span><span class="admin-color-palette-stage-dot" aria-hidden="true"></span></div>
            <div class="admin-color-palette-stage-content"><span data-palette-preview-text>${L(b("viewerPreviewSample"))}</span></div>
            <div class="admin-color-palette-stage-foot"><span data-palette-preview-code>${fe}</span><span aria-hidden="true">\u2192</span></div>
          </div>
          <p class="admin-color-palette-note admin-color-palette-preview-hint">${L(b("viewerPalettePreviewHint"))}</p>
          <label class="admin-color-palette-policy">
            <span><strong>${L(b("viewerPaletteAllowPicker"))}</strong>
              <span class="admin-color-palette-note">${L(b("viewerPaletteAllowPickerHint"))}</span></span>
            <span class="admin-color-palette-switch">
              <input type="checkbox" data-viewer-color-picker ${J?"checked":""} ${ae} />
              <span class="admin-color-palette-switch-track" aria-hidden="true"></span>
            </span>
          </label>
          <div class="admin-color-palette-sync" role="status"><span aria-hidden="true"></span><span data-palette-sync-status>${L(b("viewerPaletteSync"))}</span></div>
        </aside>
      </div>`,j(fe,!1)}async function K(O,z){if(x.paletteBusy)return;let J=document.querySelector("[data-admin-color-palette]");x.paletteBusy=!0,J.setAttribute("aria-busy","true"),J.querySelector("[data-palette-sync-status]").textContent=b("viewerPaletteSaving"),J.querySelectorAll("input, button").forEach(ve=>{ve.disabled=!0});let ae=await Ie("Color",O);x.paletteBusy=!1,x.paletteNotice={type:ae?"success":"error",message:b(ae?"viewerPaletteSaved":"updateFailed")},ae&&z&&(x.palettePreview=z),q(),(z&&ae?J.querySelector(`[data-palette-preview="${z}"]`):J.querySelector("[data-palette-hex]"))?.focus({preventScroll:!0})}function X(O,z){let J=x.options&&x.options[O];return J&&J[3]!=null?J[3]:z}function ee(){let O=document.querySelector("[data-preview-stage]"),z=document.querySelector("[data-preview-pill='1']"),J=document.querySelector("[data-preview-pill='2']"),ae=document.querySelector("[data-preview-foot-l]"),fe=document.querySelector("[data-preview-foot-r]");if(!O||!z||!J||!x.options)return;let ve=Number(X("FontSize",32)),ge=Number(X("Opacity",92)),Se=Number(X("Speed",1)),xe="#"+String(e("Color")||X("Color","7DD3FC")).replace(/^#/,""),_e=String(e("FontFamily")||X("FontFamily","NotoSansTC")),ke=String(X("Layout","scroll")),De=Math.min(ve,36),qe=Math.max(0,Math.min(100,ge))/100,He=window.AdminThemes&&window.AdminThemes.activeStyles&&window.AdminThemes.activeStyles()||{},Ge=He.textStroke?Math.max(0,Math.min(6,Number(He.strokeWidth)||0)):0,Ze=/^#[0-9a-fA-F]{3,8}$/.test(String(He.strokeColor||""))?He.strokeColor:"#000000",nt=He.textShadow?Math.max(0,Math.min(40,Number(He.shadowBlur)||0)):0;z.style.fontSize=De+"px",z.style.color=xe,z.style.opacity=qe.toFixed(2),z.style.fontFamily=_e+", system-ui, sans-serif",z.style.webkitTextStroke=Ge?`${Ge}px ${Ze}`:"",z.style.paintOrder=Ge?"stroke fill":"",z.style.textShadow=nt?`0 0 ${nt}px ${xe}`:"none",J.style.fontSize=(De*.78).toFixed(0)+"px",J.style.opacity=(qe*.9).toFixed(2),J.style.fontFamily=_e+", system-ui, sans-serif",O.dataset.layout=ke,ae&&(ae.textContent=`${s(ke)} \xB7 ${ve}px \xB7 ${(+Se).toFixed(1)}\xD7`),fe&&(fe.textContent=b("displayOpacitySuffix",{n:Math.round(ge)}))}let ie=["Color","ViewerColorPicker","FontFamily"];function ce(O){ie.includes(O)&&window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh()}async function me(O,z){try{let J=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:O,enabled:!!z})});if(!J.ok)throw new Error("toggle "+J.status);Array.isArray(x.options[O])||(x.options[O]=[!1,"","",""]),x.options[O][0]=!!z,z||delete x.allowlistEdit[O],W(),ce(O),O==="ViewerColorPicker"?document.querySelector("[data-viewer-color-picker]")?.focus({preventScroll:!0}):document.querySelector(`[data-toggle-key="${O}"]`)?.focus({preventScroll:!0});let ae=o.find(ve=>ve.key===O),fe=O==="ViewerColorPicker"?b("viewerPaletteAllowPicker"):ae?b(ae.labelKey):O;window.showToast&&window.showToast(`${fe} ${b("settingsUpdated")}`,!0)}catch(J){console.warn("[admin-display] toggle failed:",J),window.showToast&&window.showToast(b("updateFailed"),!1),await Q(),W()}}async function Te(O,z,J){try{let ae=J;if(O==="Color"){let ve=String(ae).replace(/^#/,"");if(!/^[0-9A-Fa-f]{6}$/.test(ve)){window.showToast&&window.showToast(b("colorFormatError"),!1);return}ae=ve.toUpperCase()}else if(O==="Opacity"||O==="FontSize"||O==="Speed"){ae=O==="Speed"?parseFloat(ae):parseInt(ae,10);let ve=T[O];if(Number.isNaN(ae)||ve&&(ae<ve.min||ae>ve.max)){window.showToast&&window.showToast(`${O} ${ve.min}\u2013${ve.max}`,!1);return}}let fe=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:O,value:ae,index:z})});if(!fe.ok)throw new Error("update "+fe.status);Array.isArray(x.options[O])||(x.options[O]=[!1,"","",""]),x.options[O][z]=ae,Le(O),ee(),ce(O)}catch(ae){console.warn("[admin-display] update failed:",ae),window.showToast&&window.showToast(b("updateFailed"),!1)}}async function Ie(O,z){try{let J=await window.csrfFetch(`/admin/options/${encodeURIComponent(O)}/allowlist`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({allowlist:z})});if(!J.ok)throw new Error("allowlist "+J.status);let ae=await J.json().catch(()=>({}));ae&&Array.isArray(ae.option)?x.options[O]=ae.option:Array.isArray(x.options[O])&&(x.options[O][1]=z.slice()),Le(O),ee(),ce(O);let fe=w(O).length||0,ve=O==="Color"?b("settingsUpdated"):z.length>0?b("displayAllowlistToastPartial",{key:O,n:z.length,total:fe}):b("displayAllowlistToastAll",{key:O});return O!=="Color"&&window.showToast&&window.showToast(ve,!0),!0}catch(J){return console.warn("[admin-display] allowlist failed:",J),O!=="Color"&&window.showToast&&window.showToast(b("updateFailed"),!1),!1}}function Le(O){let z=document.querySelector(`#${c} [data-row-key="${O}"]`);if(!z||!x.options)return;let J=o.find(ge=>ge.key===O);if(!J)return;let ae=x.options[O]||[!1,"","",""],fe=ae[3],ve=z.querySelector("[data-row-badges]");if(ve&&(ve.innerHTML=n(J)),m(O)||J.kind==="theme"){let ge=z.querySelector("[data-picker-host]");ge&&(ge.innerHTML=I(J,ae));return}if(O==="FontSize"){z.querySelectorAll(`[data-chip-key="${O}"]`).forEach(Se=>{let xe=String(Se.getAttribute("data-chip-value"))===String(fe??"");Se.classList.toggle("is-active",xe),Se.setAttribute("aria-pressed",xe?"true":"false")});let ge=z.querySelector("[data-band-host]");ge&&!ge.contains(document.activeElement)&&(ge.innerHTML=U(J,ae))}if(J.kind==="slider"){let ge=T[O],Se=Number(fe??ge.min),xe=(Se-ge.min)/Math.max(1e-6,ge.max-ge.min)*100,_e=z.querySelector(".admin-dsp2-slider-fill"),ke=z.querySelector(".admin-dsp2-slider-thumb");_e&&(_e.style.width=xe.toFixed(2)+"%"),ke&&(ke.style.left=`calc(${xe.toFixed(2)}% - 8px)`);let De=z.querySelector(".admin-dsp2-range");De&&document.activeElement!==De&&(De.value=String(Se));let qe=z.querySelector(".admin-dsp2-num");qe&&document.activeElement!==qe&&(qe.value=String(Se));let He=z.querySelector("[data-band-host]");He&&!He.contains(document.activeElement)&&(He.innerHTML=U(J,ae))}}async function Q(){try{let O=await fetch("/get_settings",{credentials:"same-origin"});if(!O.ok)throw new Error(O.status);x.options=await O.json()}catch(O){console.warn("[admin-display] /get_settings failed:",O),x.options=x.options||{}}}async function te(){try{let O=await fetch("/fonts",{credentials:"same-origin"});if(!O.ok)throw new Error(O.status);let z=await O.json();x.fonts=Array.isArray(z)?z:z.fonts||[],window.AdminThemes?.setFontOptions?.(x.fonts)}catch{x.fonts=["NotoSansTC","Inter"]}}function de(){if(!x.options){window.showToast&&window.showToast(b("loading"),!1);return}let O={exported_at:new Date().toISOString(),app_version:window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",options:x.options},z=new Blob([JSON.stringify(O,null,2)],{type:"application/json"}),J=URL.createObjectURL(z),ae=document.createElement("a");ae.href=J,ae.download=`danmu-display-settings-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(ae),ae.click(),document.body.removeChild(ae),URL.revokeObjectURL(J),window.showToast&&window.showToast(b("displayExportDone"),!0)}let re=["Opacity","FontSize","Speed","Color","FontFamily","Layout"],pe=["Color","FontFamily","Layout"];function ue(){let O=window.DANMU_CONFIG?.settingDefaults||{},z=window.DANMU_CONFIG?.settingRanges||{},J=[];for(let ae of re){let fe=O[ae];if(!Array.isArray(fe)||fe.length<4)return null;if(J.push({url:"/admin/Set",body:{key:ae,enabled:!!fe[0]}}),pe.includes(ae)){if(fe[3]!==""&&fe[3]!=null){let ve=ae==="Color"?String(fe[3]).replace(/^#/,"").toUpperCase():fe[3];J.push({url:"/admin/update",body:{type:ae,value:ve,index:3}})}}else{let ve=z[ae];if(!ve)return null;let ge=Se=>Math.min(ve.max,Math.max(ve.min,Number(Se)));J.push({url:"/admin/update",body:{type:ae,value:ve.min,index:1}}),J.push({url:"/admin/update",body:{type:ae,value:ve.max,index:2}}),J.push({url:"/admin/update",body:{type:ae,value:ge(fe[3]),index:3}})}}return J}async function be(){if(!await window.HudConfirm?.open({icon:"\u21A9",title:b("displayRevertConfirmTitle"),subtitle:b("cfmSubRevertDefaults"),severity:"danger",body:b("displayRevertConfirm"),confirmLabel:b("displayDeployRevert")}))return;let z=!1;try{let J=ue();if(!J)throw new Error("server defaults unavailable");for(let ae of J){let fe=await window.csrfFetch(ae.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ae.body)});if(!fe||!fe.ok)throw new Error(`${ae.url} ${fe?fe.status:"?"}`)}}catch(J){z=!0,console.warn("[admin-display] revert failed:",J)}await Q(),W(),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh(),window.showToast&&window.showToast(b(z?"updateFailed":"displayRevertDone"),!z)}function Ee(O){O.addEventListener("click",z=>{let J=z.target.closest("[data-palette-preview]");if(J){j(J.dataset.palettePreview);return}let ae=z.target.closest("[data-palette-remove]");if(ae){let _e=R();if(_e.length>1){let ke=_e.filter(De=>De!==ae.dataset.paletteRemove);K(ke,ke.includes(x.palettePreview)?x.palettePreview:ke[0])}return}if(z.target.closest("[data-palette-add]")){let _e=O.querySelector("[data-palette-hex]"),ke=String(_e.value).trim().replace(/^#/,"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(ke)){x.paletteInvalid=!0,_e.setAttribute("aria-invalid","true"),S(b("colorFormatError"));return}let De=R();if(De.includes("#"+ke)){S(b("viewerPaletteDuplicate"));return}De.length<64&&K([...De,"#"+ke],"#"+ke);return}let fe=z.target.closest("[data-toggle-key]");if(fe){let _e=fe.getAttribute("data-toggle-key"),ke=!!(x.options[_e]||[])[0];me(_e,!ke);return}let ve=z.target.closest("[data-theme-opt]");if(ve){let _e=ve.closest("[data-theme-seg]");_e&&window.AdminThemes&&window.AdminThemes.setSeg&&window.AdminThemes.setSeg(_e.getAttribute("data-theme-seg"),ve.getAttribute("data-theme-opt"));return}let ge=z.target.closest("[data-allow-action]");if(ge){let _e=ge.getAttribute("data-allow-action"),ke=ge.getAttribute("data-allow-key");if(!ke)return;if(_e==="edit"){let De=l(ke).map(qe=>d(ke,qe));x.allowlistEdit[ke]=new Set(De.length?De:w(ke)),Le(ke);return}if(_e==="cancel"){delete x.allowlistEdit[ke],Le(ke);return}if(_e==="clear"){delete x.allowlistEdit[ke],Ie(ke,[]);return}if(_e==="apply"){let De=x.allowlistEdit[ke]||new Set,qe=w(ke),He=Array.from(De),Ge=qe.length>0&&He.length===qe.length&&qe.every(Ze=>De.has(Ze));delete x.allowlistEdit[ke],Ie(ke,Ge?[]:He);return}}let Se=z.target.closest("[data-allow-key][data-allow-value]");if(Se){let _e=Se.getAttribute("data-allow-key"),ke=x.allowlistEdit[_e];if(ke){let De=d(_e,Se.getAttribute("data-allow-value"));ke.has(De)?ke.delete(De):ke.add(De),Le(_e)}return}let xe=z.target.closest("[data-chip-key]");if(xe){let _e=xe.getAttribute("data-chip-key"),ke=xe.getAttribute("data-chip-value");O.querySelectorAll(`[data-chip-key="${_e}"]`).forEach(De=>De.classList.remove("is-active")),xe.classList.add("is-active"),Te(_e,3,ke);return}if(z.target.closest("#dsp2-revert")){be();return}if(z.target.closest("#dsp2-export")){de();return}}),O.addEventListener("keydown",z=>{z.key==="Enter"&&z.target.matches("[data-palette-hex]")&&!z.isComposing&&(z.preventDefault(),O.querySelector("[data-palette-add]")?.click())}),O.addEventListener("change",z=>{let J=z.target;if(!J)return;if(J.matches("[data-viewer-color-picker]")){J.disabled=!0,me("ViewerColorPicker",J.checked);return}if(J.closest("[data-vi-toggle]")){Oe({enabled:J.checked});return}if(J.closest("[data-vi-ext]")){let Se=Array.from(O.querySelectorAll("[data-vi-ext]")).filter(xe=>xe.checked).map(xe=>xe.getAttribute("data-vi-ext"));Oe({extensions:Se});return}if(J.id==="viewer-images-hosts"){Oe({hosts:J.value.split(/[\s,]+/).filter(Boolean)});return}if(J.classList&&J.classList.contains("admin-dsp2-range")){Te(J.getAttribute("data-range-key"),3,J.value);return}let ae=J.getAttribute("data-num-key");if(!ae)return;let fe=J.getAttribute("data-num-index");if(fe==="step"){A(ae,J.value);let Se=J.closest("[data-row-key]"),xe=o.find(ke=>ke.key===ae),_e=Se&&Se.querySelector("[data-band-host]");_e&&xe&&(_e.innerHTML=U(xe,x.options[ae]||[])),Le(ae);return}let ve=parseInt(fe,10);if(Number.isNaN(ve))return;let ge=J.value;ae==="Color"&&(ge=String(ge).replace(/^#/,"").toUpperCase()),Te(ae,ve,ge)}),O.addEventListener("input",z=>{let J=z.target;if(J){if(J.matches("[data-palette-picker]")){x.paletteDraft=J.value.toUpperCase(),x.paletteInvalid=!1;let ae=O.querySelector("[data-palette-hex]");ae.value=x.paletteDraft,ae.removeAttribute("aria-invalid"),S("","success"),j(x.paletteDraft);return}if(J.matches("[data-palette-hex]")){x.paletteDraft=J.value,x.paletteInvalid=!1;let ae=J.value.replace(/^#/,"");J.removeAttribute("aria-invalid"),S("","success"),/^[0-9a-fA-F]{6}$/.test(ae)&&(O.querySelector("[data-palette-picker]").value="#"+ae,j("#"+ae));return}if(J.classList&&J.classList.contains("admin-dsp2-range")){let ae=J.getAttribute("data-range-key"),fe=T[ae],ve=Number(J.value),ge=(ve-fe.min)/Math.max(1e-6,fe.max-fe.min)*100,Se=J.closest("[data-row-key]");if(Se){let xe=Se.querySelector(".admin-dsp2-slider-fill"),_e=Se.querySelector(".admin-dsp2-slider-thumb");xe&&(xe.style.width=ge.toFixed(2)+"%"),_e&&(_e.style.left=`calc(${ge.toFixed(2)}% - 8px)`);let ke=Se.querySelector(".admin-dsp2-num");ke&&(ke.value=String(ve))}Array.isArray(x.options[ae])&&(x.options[ae][3]=ve),ee();return}if(J.classList&&J.classList.contains("admin-dsp2-num")){let ae=J.getAttribute("data-num-key"),fe=parseInt(J.getAttribute("data-num-index"),10);if(Number.isNaN(fe)||!Array.isArray(x.options[ae]))return;x.options[ae][fe]=J.type==="number"?Number(J.value):J.value,ee()}}})}function Ce(O){O.addEventListener("click",z=>{let J=z.target.closest("[data-dl-step]");if(J){let fe=J.closest("[data-dl-stepper]");if(!fe)return;let ve=fe.getAttribute("data-dl-stepper"),ge=Number(Ne[ve]??0);je(ve,ge+Number(J.getAttribute("data-dl-step")));return}let ae=z.target.closest("[data-dl-opt]");if(ae){let fe=ae.closest("[data-dl-seg]");if(!fe)return;let ve=fe.getAttribute("data-dl-seg"),ge=ae.getAttribute("data-dl-opt");je(ve,["safe_area","poll_vote_opacity"].indexOf(ve)!==-1?Number(ge):ge)}}),O.addEventListener("change",z=>{let J=z.target.closest("[data-dl-toggle]");if(J){je(J.getAttribute("data-dl-toggle"),J.checked);return}let ae=z.target.closest("[data-dl-range]");ae&&je(ae.getAttribute("data-dl-range"),Number(ae.value))}),O.addEventListener("input",z=>{let J=z.target.closest("[data-dl-range]");if(!J)return;let ae=J.getAttribute("data-dl-range"),fe=O.querySelector(`[data-dl-value="${ae}"]`);fe&&(fe.textContent=J.value+"%")})}let Fe=null,Me=null,Be={},Y=0,se="",le=O=>(O&&O.hosts||[]).join(`
`);function G(){return Object.assign({},Fe||{},Me||{},Be)}function Z(){let O=document.getElementById(c);if(!O||!Fe)return;let z=G(),J=O.querySelector("[data-vi-toggle]");J&&(J.checked=!!z.enabled),ne(O,!!z.enabled);let ae=O.querySelector("#viewer-images-hosts"),fe=Me&&"hosts"in Me||"hosts"in Be;ae&&!fe&&document.activeElement!==ae&&ae.value===se&&(ae.value=le(Fe),se=ae.value);let ve=z.extensions||[];O.querySelectorAll("[data-vi-ext]").forEach(ge=>{ge.checked=ve.indexOf(ge.getAttribute("data-vi-ext"))!==-1})}function ne(O,z){O.querySelectorAll("[data-vi-row]").forEach(J=>{J.style.display=z?"":"none"})}async function he(O){try{let z=await O(),J=null;try{J=await z.json()}catch{J=null}return{ok:!!(z.ok&&J),body:J}}catch(z){return console.warn("[admin-display] viewer-images request failed:",z),{ok:!1,body:null}}}async function $e(){let O=Y,z=await he(()=>fetch("/admin/viewer-images",{credentials:"same-origin"})),J=!Me&&!Object.keys(Be).length;z.ok&&J&&O===Y&&(Fe=z.body,Z())}function Pe(O){let z=O&&O.code;return z==="invalid_host"?b("viErrInvalidHost",{host:String(O.detail||"")}):z==="too_many_hosts"?b("viErrTooManyHosts",{max:O.max}):b("updateFailed")}function Oe(O){Y+=1;let z=document.getElementById("viewer-images-hosts");if("hosts"in O&&z&&(se=z.value),"enabled"in O){let J=document.getElementById(c);J&&ne(J,!!O.enabled)}Object.assign(Be,O),Me||Ke()}async function Ke(){if(Me||!Object.keys(Be).length)return;let O=Be;Be={},Me=O;let z=await he(()=>window.csrfFetch("/admin/viewer-images",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(O)}));if(Me=null,z.ok){Fe=z.body,Z(),Ke();return}let J=Be;Be={},window.showToast&&window.showToast(Pe(z.body),!1),("hosts"in O||"hosts"in J)&&(se=null),Z(),$e()}let Ne={};function Re(){let O=document.getElementById(v);O&&Object.entries(Ne).forEach(([z,J])=>{let ae=O.querySelector(`[data-dl-value="${z}"]`);ae&&(ae.textContent=z==="max_tracks"?Number(J)===0?b("dlMaxTracksAuto"):String(J):String(J)+"%");let fe=O.querySelector(`[data-dl-range="${z}"]`);fe&&document.activeElement!==fe&&(fe.value=String(J));let ve=O.querySelector(`[data-dl-toggle="${z}"]`);ve&&(ve.checked=!!J);let ge=O.querySelector(`[data-dl-seg="${z}"]`);ge&&ge.querySelectorAll("[data-dl-opt]").forEach(Se=>{let xe=Se.getAttribute("data-dl-opt")===String(J);Se.classList.toggle("is-active",xe),Se.setAttribute("aria-pressed",xe?"true":"false")})})}async function Ae(){try{let O=await fetch("/admin/display-layer",{credentials:"same-origin"});if(!O.ok)throw new Error("HTTP "+O.status);Ne=await O.json(),Re()}catch(O){let z=document.getElementById(v);z&&delete z.dataset.loaded,console.warn("[admin-display] display-layer fetch failed:",O)}}async function je(O,z){let J=Ne[O];Ne[O]=z,Re();try{let ae=await window.csrfFetch("/admin/display-layer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[O]:z})});if(!ae.ok)throw new Error("display-layer "+ae.status);Ne=await ae.json(),Re()}catch(ae){Ne[O]=J,Re(),console.warn("[admin-display] display-layer update failed:",ae),window.showToast&&window.showToast(b("updateFailed"),!1)}}let Ue=!1;async function Ve(){let O=document.getElementById("sec-viewer-config-limits");if(!O||Ue)return;Ue=!0;let z=(J,ae)=>{let fe=O.querySelector(J);fe&&(fe.textContent=ae==null?"\u2014":String(ae))};try{let J=await fetch("/admin/metrics",{credentials:"same-origin"});if(!J.ok)return;let ae=await J.json(),fe=ae.rate_limits&&ae.rate_limits.fire||{},ve=ae.rate_limits&&ae.rate_limits.totals||{},ge=Math.max(1,(ae.server_time||0)-(ae.server_started_at||0)),Se=(fe.hits||0)/ge;z("[data-vc-avg-rate]",Se.toFixed(2)+"/s"),z("[data-vc-throttled]",fe.violations||0),z("[data-vc-blocked]",ve.locked_sources||0)}catch{}finally{Ue=!1}}function ze(){B.forEach(O=>{let z=document.getElementById(O);z&&z.setAttribute("data-admin-ui-replaced","1")})}function Je(){let O=null;_.forEach(z=>{let J=document.getElementById(z);J&&(O&&O.parentElement===J.parentElement&&O.nextElementSibling!==J&&O.after(J),O=J)})}let We=null;function Ye(){let O=window.ServerI18n&&window.ServerI18n.currentLang;if(!O||O===We)return;let z=We===null;if(We=O,z)return;let J=document.createElement("div"),ae=document.getElementById(c);ae&&(J.innerHTML=i(),ae.replaceChildren(...J.firstElementChild.childNodes),W(),se="",Z());let fe=document.getElementById(v);if(fe){let ve=fe.open;J.innerHTML=a(),fe.replaceChildren(...J.firstElementChild.childNodes),fe.open=ve,Re()}}function Qe(){if(document.getElementById(p))return;let O=document.getElementById("settings-grid");if(!O)return;function z(ae,fe,ve,ge,Se,xe){let _e=xe?"var(--color-crimson, #f87171)":"var(--color-text-strong)";return'<div class="admin-vc-limit-row"><div class="admin-vc-limit-row__label"><div class="admin-vc-limit-row__zh">'+ae+'</div></div><div class="admin-vc-limit-row__value" style="color:'+_e+'">'+ve+'<span class="admin-vc-limit-row__unit">'+(ge||"")+"</span></div>"+(Se?'<div class="admin-vc-limit-row__hint">'+Se+"</div>":"")+"</div>"}let J=document.createElement("details");J.id=p,J.className="admin-dsp2-fold lg:col-span-2",J.innerHTML='<summary class="admin-ui-page-title">'+L(b("displayContentLimitsTitle"))+'</summary><div class="admin-vc-limits-grid"><div class="admin-vc-limit-card">'+z(L(b("displayMsgLenLabel")),"","<span data-vc-msg-len>100</span>",L(b("displayMsgLenUnit")),L(b("displayMsgLenHint")))+z(L(b("displayNickLenLabel")),"","<span data-vc-nick-len>12</span>",L(b("displayNickLenUnit")),L(b("displayNickLenHint")))+z(L(b("displayDedupLabel")),"",L(b("displayDedupValue")),"",L(b("displayDedupHint")))+z(L(b("displayProfanityLabel")),"",L(b("displayProfanityDefaultValue")),"",L(b("displayProfanityHint")))+'</div><div class="admin-vc-limit-status"><span class="admin-vc-limit-status__label">'+L(b("displayStatSinceStart"))+'</span><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+L(b("displayStatAvgRate"))+'</span><span class="admin-vc-limit-status__metric-val" data-vc-avg-rate>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+L(b("displayStatThrottled"))+'</span><span class="admin-vc-limit-status__metric-val is-amber" data-vc-throttled>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+L(b("displayStatLockedNow"))+'</span><span class="admin-vc-limit-status__metric-val is-crimson" data-vc-blocked>\u2014</span></div><span class="admin-vc-limit-status__spacer"></span><a href="#/history/audit" class="admin-vc-limit-status__detail">'+L(b("displayAuditLogLink"))+"</a></div></div>",O.appendChild(J),Je()}let Xe=!1;function et(O){let z=document.getElementById("settings-grid");if(!z)return;let J=O==="viewer"&&!Xe;if(Xe=O==="viewer",!(!Xe&&O!=="overlay")){if(Ye(),document.getElementById(v)||(z.insertAdjacentHTML("beforeend",a()),Ce(document.getElementById(v))),O==="overlay"){let ae=document.getElementById(v);ae.dataset.loaded||(ae.dataset.loaded="1",Ae());return}!J&&document.getElementById(c)||(document.getElementById(c)||(z.insertAdjacentHTML("beforeend",i()),Ee(document.getElementById(c)),Qe(),ze(),$e()),document.getElementById("sec-themes")?window.AdminThemes?.refresh():window.AdminThemes?.init(),Je(),Ve(),Promise.all([Q(),te()]).then(W))}}function tt(){if(!window.DANMU_CONFIG?.session?.logged_in)return;document.addEventListener("admin-route-mount",({detail:z})=>et(z.route)),document.addEventListener("admin-themes-changed",()=>{Le("stroke"),Le("shadow"),Le("Color"),Le("FontFamily"),ee()});let O=document.querySelector(".admin-dash-grid");document.getElementById("settings-grid")&&et(O?.dataset.activeRoute||"viewer")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",tt):tt()})()});var Ct=we(()=>{(function(){"use strict";let c=window.AdminUtils.escapeHtml;function v(){return`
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
                `}window.AdminShell={html:v}})()});var Bt=we(()=>{document.addEventListener("DOMContentLoaded",()=>{function c(){let m=document.querySelector('meta[name="csrf-token"]');return m&&m.content||""}let p=(window.DANMU_CONFIG||{}).session||{logged_in:!1};function _(m,l={}){let w={credentials:"same-origin",...l},d=new Headers(l.headers||{});return d.set("X-CSRF-Token",c()),w.headers=d,fetch(m,w)}window.csrfFetch=_;let B=5e3,L={at:0,data:null,promise:null};function D(){return L.data&&Date.now()-L.at<B}function T(){return D()?Promise.resolve(L.data):(L.promise||(L.promise=fetch("/admin/bootstrap",{credentials:"same-origin"}).then(m=>m.ok?m.json():null).then(m=>(m&&(L.data=m,L.at=Date.now()),L.promise=null,m)).catch(()=>(L.promise=null,null))),L.promise)}function N(m){if(!D())return null;let l=L.data[m];return l&&typeof l=="object"&&"_error"in l?null:l}window.__danmuAdminBootstrap={prime:T,get:N},T();let M={};var $=window.AdminUtils.escapeHtml;window.AdminBootstrap={primeBootstrap:T,bootstrapSection:N};async function y(){try{let m=await fetch("/get_settings",{method:"GET",credentials:"same-origin"});if(!m.ok)throw new Error("get_settings "+m.status);M=await m.json()}catch(m){console.error("Get settings failed:",m),showToast(ServerI18n.t("getSettingsFailed"),!1)}}let b=document.getElementById("app-container"),P=(m,l=500)=>"requestIdleCallback"in window?window.requestIdleCallback(m,{timeout:l}):setTimeout(m,l);window.__adminCtx=window.__adminCtx||{},window.__adminCtx.appContainer=b,window.__adminCtx.getSettings=()=>M;function E(){b&&(b.innerHTML=`
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">${$(ServerI18n.t("adminLoginSignIn"))}</button>
        </form>
      </div></div>`)}function A(){window.AdminLogin&&typeof window.AdminLogin.render=="function"?window.AdminLogin.render():E()}function x(){b.innerHTML=window.AdminShell.html(),window.AdminEffects?.renderPage(document.getElementById("settings-grid"),M),H(),P(()=>window.AdminEffects?.init()),document.dispatchEvent(new CustomEvent("admin-panel-rendered")),window.AdminRouter.syncSectionLayout(),window.AdminRouter.init(),setTimeout(()=>{window.AdminDashboard?.refreshSidebarBadges?.()},3e3)}function H(){window.ServerI18n&&typeof window.ServerI18n.bindLanguageSelector=="function"&&window.ServerI18n.bindLanguageSelector();let m=document.querySelector("[data-open-help]");m&&m.addEventListener("click",()=>{window.AdminHelp&&window.AdminHelp.toggle()});let l=document.querySelector("[data-open-palette]");if(l){let d=()=>{window.AdminCommandPalette&&window.AdminCommandPalette.open()};l.addEventListener("click",d),l.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),d())})}let w=document.getElementById("logoutButton");w&&w.addEventListener("click",async()=>{try{let d=await _("/logout",{method:"POST"});d.redirected&&(window.location.href=d.url),showToast(ServerI18n.t("logoutSuccess"))}catch(d){console.error("Logout Failed:",d),showToast(ServerI18n.t("logoutFailed"),!1)}})}async function k(){if(p.logged_in){try{sessionStorage.removeItem("admin_login_attempts")}catch{}await y(),x()}else A();window.ServerI18n&&typeof ServerI18n.updateUI=="function"&&ServerI18n.updateUI()}k()},{once:!0})});var Ft=we(()=>{(function(){"use strict";var c=null,v=null;function p($){return window.csrfFetch("/admin/poll/"+$,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:v})})}async function _(){var $=(document.getElementById("pollQuestion")?.value||"").trim(),y=document.querySelectorAll(".poll-option-input"),b=Array.from(y).map(function(A){return A.value.trim()}).filter(Boolean);if(!$){window.showToast(ServerI18n.t("pollEnterQuestion"),!1);return}if(b.length<2){window.showToast(ServerI18n.t("pollMinOptions"),!1);return}try{var P=await window.csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:$,options:b})}),E=await P.json();if(!P.ok){window.showToast(E.error||ServerI18n.t("pollCreateFailed"),!1);return}window.showToast(ServerI18n.t("pollCreated"),!0),N(E),D()}catch{window.showToast(ServerI18n.t("pollCreateFailed"),!1)}}async function B(){try{var $=await p("end"),y=await $.json();if(!$.ok){window.showToast(y.error||ServerI18n.t("pollEndFailed"),!1);return}window.showToast(ServerI18n.t("pollEnded"),!0),N(y),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollEndFailed"),!1)}}async function L(){try{var $=await p("reset"),y=await $.json();if(!$.ok){window.showToast(y.error||ServerI18n.t("pollResetFailed"),!1);return}window.showToast(ServerI18n.t("pollResetDone"),!0),N(y),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollResetFailed"),!1)}}function D(){c&&(clearInterval(c),c=null);var $=async function(){try{var y=await fetch("/admin/poll/status",{credentials:"same-origin"});if(y.ok){var b=await y.json(),P=document.getElementById("sec-polls");b.active&&P&&P.dispatchEvent(new CustomEvent("admin-poll-active",{detail:b})),P?.dataset.pollView==="builder"&&N(b),(b.state!=="active"||P?.dataset.pollView==="live")&&c&&(clearInterval(c),c=null)}}catch{}};$(),c=setInterval($,2e3)}function T(){var $=window.AdminEmpty.renderCustom({icon:"\u22B7",title:ServerI18n.t("pollEmptyTitle"),desc:ServerI18n.t("pollEmptyDesc"),actionLabel:ServerI18n.t("pollEmptyAction"),action:function(){var y=document.querySelector('#sec-polls [data-poll-action="add"]');y&&y.click()},extra:`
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
      </div>`});return $.dataset.emptyKind="poll",$}function N($){v=$?.poll_id??null;var y=document.getElementById("pollStatusDisplay");if(y){if(y.textContent="",!$||$.state==="idle"){y.appendChild(T());return}var b=$.total_votes||0,P=Math.max(1,...$.options.map(function(l){return l.count})),E=document.createElement("div");E.className="admin-poll-status-card";var A=document.createElement("div");A.className="admin-poll-status-header";var x=document.createElement("span");x.className="admin-poll-status-dot"+($.state==="active"?" is-active":" is-ended"),A.appendChild(x);var H=document.createElement("span");H.className="admin-poll-status-question",H.textContent=$.question||"",A.appendChild(H);var k=document.createElement("span");k.className="admin-poll-status-state",k.textContent=$.state,A.appendChild(k),E.appendChild(A),$.options.forEach(function(l){var w=document.createElement("div");w.className="admin-poll-status-row";var d=document.createElement("div");d.className="admin-poll-status-label";var i=document.createElement("span"),a=document.createElement("b");a.textContent=l.key+".",i.appendChild(a),i.appendChild(document.createTextNode(" "+l.text));var o=document.createElement("span");o.textContent=l.count+" ("+l.percentage+"%)",d.appendChild(i),d.appendChild(o);var s=document.createElement("div");s.className="admin-poll-status-bar";var u=document.createElement("div");u.className="admin-poll-status-bar-fill",u.style.width=l.count/P*100+"%",s.appendChild(u),w.appendChild(d),w.appendChild(s),E.appendChild(w)});var m=document.createElement("div");m.className="admin-poll-status-footer",m.textContent=ServerI18n.t("pollTotalVotes").replace("{0}",b),E.appendChild(m),y.appendChild(E)}}function M(){var $=document.getElementById("sec-polls");if($&&$.dataset.pollLegacyBound!=="1"){$.dataset.pollLegacyBound="1";var y=document.getElementById("pollCreateBtn");y&&y.addEventListener("click",_);var b=document.getElementById("pollEndBtn");b&&b.addEventListener("click",B);var P=document.getElementById("pollResetBtn");P&&P.addEventListener("click",L);var E=document.getElementById("pollAddOptionBtn");E&&E.addEventListener("click",function(){var H=document.getElementById("pollOptionsContainer");if(H){var k=H.querySelectorAll(".poll-option-input").length;if(k>=6){window.showToast(ServerI18n.t("maxPollOptions"),!1);return}var m=document.createElement("input");m.type="text",m.className="poll-option-input admin-ui-input",m.placeholder=String.fromCharCode(65+k)+". Option "+(k+1),m.maxLength=100,H.appendChild(m)}});var A=document.getElementById("pollRemoveOptionBtn");A&&A.addEventListener("click",function(){var H=document.getElementById("pollOptionsContainer");if(H){var k=H.querySelectorAll(".poll-option-input");if(k.length<=2){window.showToast(ServerI18n.t("minPollOptions"),!1);return}k[k.length-1].remove()}});var x=$;x&&(x.addEventListener("toggle",function(){x.open&&D()}),D()),window.addEventListener("beforeunload",function(){c&&(clearInterval(c),c=null)})}}document.addEventListener("admin-poll-ready",M),document.addEventListener("admin-panel-rendered",function(){M()}),document.addEventListener("DOMContentLoaded",function(){M()}),window.addEventListener("hashchange",function(){var $=window.location.hash||"";$.indexOf("/polls")!==-1&&M()})})()});var Dt=we(()=>{(function(){"use strict";var c="sec-timeline-export",v="danmu.adminHistoryExports.v1",p=10,_={rawText:!0,polls:!0,masked:!1,metadata:!1},B=[{k:"live",labelKey:"historyV2RangeLive",hours:null},{k:"1h",labelKey:"historyV2Range1h",hours:1},{k:"24h",labelKey:"historyV2Range24h",hours:24},{k:"today",labelKey:"sessionsBucketToday",hours:null},{k:"yest",labelKey:"sessionsBucketYesterday",hours:null},{k:"7d",labelKey:"historyV2Range7d",hours:168},{k:"custom",labelKey:"historyV2RangeCustom",hours:null}],L=[{k:"JSON",descKey:"historyV2FormatJsonDesc"},{k:"CSV",descKey:"historyV2FormatCsvDesc"},{k:"SRT",descKey:"historyV2FormatSrtDesc",badgeKey:"historyV2FormatSrtBadge"}],D={range:"24h",filters:Object.assign({},_),format:"JSON"};function T(){return document.getElementById(c)}function N(){try{return JSON.parse(localStorage.getItem(v)||"[]")}catch{return[]}}function M(e){try{localStorage.setItem(v,JSON.stringify(e.slice(0,p)))}catch{}}function $(e){var t=N();t.unshift(e),M(t)}function y(e){return e?e<1024?e+" B":e<1024*1024?(e/1024).toFixed(1)+" KB":(e/1024/1024).toFixed(1)+" MB":"0 B"}function b(e){try{var t=new Date(e),n=new Date,f=t.toDateString()===n.toDateString();if(f)return ServerI18n.t("historyV2TodayAt",{time:String(t.getHours()).padStart(2,"0")+":"+String(t.getMinutes()).padStart(2,"0")});var I=new Date(n);return I.setDate(n.getDate()-1),t.toDateString()===I.toDateString()?ServerI18n.t("historyV2YesterdayAt",{time:String(t.getHours()).padStart(2,"0")+":"+String(t.getMinutes()).padStart(2,"0")}):t.getMonth()+1+"-"+String(t.getDate()).padStart(2,"0")+" "+String(t.getHours()).padStart(2,"0")+":"+String(t.getMinutes()).padStart(2,"0")}catch{return e||""}}function P(){var e=new URLSearchParams({format:D.format.toLowerCase()});if(Object.entries(D.filters).forEach(function([I,C]){e.set(I,C?"1":"0")}),D.range==="live")return e.set("range","live"),e;var t=new Date,n;if(D.range==="custom"){if(n=new Date(document.getElementById("histv2-from").value),t=new Date(document.getElementById("histv2-until").value),!(n<t))throw new Error(ServerI18n.t("historyV2InvalidRange"))}else if(D.range==="today"||D.range==="yest")n=new Date(t.getFullYear(),t.getMonth(),t.getDate()),D.range==="yest"&&(t=new Date(n),n.setDate(n.getDate()-1));else{var f=B.find(function(I){return I.k===D.range});n=new Date(t.getTime()-f.hours*36e5)}return e.set("since",n.toISOString()),e.set("until",t.toISOString()),e}async function E(e){var t=await fetch("/admin/history/selection?"+e,{credentials:"same-origin",cache:"no-store"});if(!t.ok){var n=await t.json().catch(function(){return{}});throw new Error(n.error&&n.error.startsWith("historyV2")?ServerI18n.t(n.error):"HTTP "+t.status)}return t}function A(e,t){var n=URL.createObjectURL(e),f=document.createElement("a");f.href=n,f.download=t,f.click(),URL.revokeObjectURL(n)}async function x(){var e=document.getElementById("histv2-go"),t=D.format;e.disabled=!0;try{var n=await E(P()),f=await n.blob(),I=Number(n.headers.get("X-Record-Count")),C="danmu-history-"+new Date().toISOString().replace(/[:.]/g,"-")+"."+t.toLowerCase();A(f,C),$({name:C,fmt:t,size:f.size,when:new Date().toISOString(),count:I}),H(),window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExported",{n:I}),!0)}catch(F){window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExportFailed",{msg:F.message}),!1)}finally{e.disabled=!1}}function H(){var e=document.getElementById("histv2-recent-list");if(e){var t=N();if(t.length===0){e.innerHTML='<div class="histv2-recent-empty">'+ServerI18n.t("historyV2RecentEmpty")+"</div>";return}e.innerHTML=t.map(function(n){return'<div class="histv2-recent-row"><span class="histv2-recent-fmt">'+n.fmt+'</span><div class="histv2-recent-meta"><div class="histv2-recent-name">'+k(n.name)+'</div><div class="histv2-recent-sub">admin \xB7 '+k(b(n.when))+" \xB7 "+y(n.size)+"</div></div></div>"}).join("")}}function k(e){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(e):e==null?"":String(e).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})}function m(){return B.map(function(e){var t=D.range===e.k;return'<button type="button" class="histv2-chip'+(t?" is-active":"")+'" data-histv2-range="'+e.k+'">'+k(ServerI18n.t(e.labelKey))+"</button>"}).join("")}function l(){var e=[{k:"rawText",labelKey:"historyV2ToggleRawText"},{k:"polls",labelKey:"historyV2TogglePolls"},{k:"masked",labelKey:"historyV2ToggleMasked"},{k:"metadata",labelKey:"historyV2ToggleMetadata"}];return e.map(function(t){var n=!!D.filters[t.k];return'<button type="button" class="histv2-toggle'+(n?" is-on":"")+'" aria-pressed="'+n+'" data-histv2-toggle="'+t.k+'"><span class="histv2-toggle-mark">'+(n?"\u2713":"\u25CB")+"</span><span>"+k(ServerI18n.t(t.labelKey))+"</span></button>"}).join("")}function w(){return L.map(function(e){var t=D.format===e.k;return'<button type="button" class="histv2-fmt'+(t?" is-selected":"")+'" data-histv2-fmt="'+e.k+'">'+(t?'<span class="histv2-fmt-check">\u2713</span>':"")+(e.badgeKey?'<span class="histv2-fmt-badge">'+k(ServerI18n.t(e.badgeKey))+"</span>":"")+'<div class="histv2-fmt-ext">'+e.k+'</div><div class="histv2-fmt-desc">'+k(ServerI18n.t(e.descKey))+"</div></button>"}).join("")}function d(){var e=T();e&&(e.innerHTML='<div class="histv2-grid"><div class="histv2-pane histv2-picker"><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepTime")+'</div><div class="histv2-chips" id="histv2-chips">'+m()+'</div><div id="histv2-custom" hidden><label>'+k(ServerI18n.t("historyV2From"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-from"></label> <label>'+k(ServerI18n.t("historyV2Until"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-until"></label></div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFilter")+'</div><div class="histv2-toggles" id="histv2-toggles">'+l()+'</div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFormat")+'</div><div class="histv2-formats" id="histv2-formats">'+w()+'</div><div class="histv2-actions"><button type="button" id="histv2-go" class="histv2-go">'+ServerI18n.t("historyV2GoButton")+'</button><span id="histv2-estimate" class="histv2-estimate" role="status"></span></div></div><div class="histv2-pane histv2-recent"><div class="histv2-recent-hd"><span class="histv2-recent-label">'+ServerI18n.t("historyV2RecentLabel")+'</span><span class="histv2-recent-period">'+ServerI18n.t("historyV2RecentPeriod")+'</span></div><div id="histv2-recent-list" class="histv2-recent-list"></div><div class="histv2-privacy"><div class="histv2-privacy-hd">'+ServerI18n.t("historyV2PrivacyTitle")+"</div>"+ServerI18n.t("historyV2PrivacyBody")+"</div></div></div>",e.addEventListener("click",i),e.addEventListener("input",r),document.getElementById("histv2-custom").hidden=D.range!=="custom",H(),r())}function i(e){var t=e.target.closest("[data-histv2-range]");if(t){D.range=t.dataset.histv2Range,document.getElementById("histv2-custom").hidden=D.range!=="custom",a(),r();return}var n=e.target.closest("[data-histv2-toggle]");if(n){var f=n.dataset.histv2Toggle;D.filters[f]=!D.filters[f],o(),r();return}var I=e.target.closest("[data-histv2-fmt]");if(I){D.format=I.dataset.histv2Fmt,s(),r();return}var C=e.target.closest("#histv2-go");if(C&&!C.disabled){x();return}}function a(){var e=document.getElementById("histv2-chips");e&&(e.innerHTML=m())}function o(){var e=document.getElementById("histv2-toggles");e&&(e.innerHTML=l())}function s(){var e=document.getElementById("histv2-formats");e&&(e.innerHTML=w())}var u=0,h;function r(){var e=++u,t=document.getElementById("histv2-estimate");t&&(clearTimeout(h),t.textContent="",h=setTimeout(async function(){try{var n=P();n.set("preview","1");var f=await E(n),I=await f.json();if(e!==u)return;t.textContent=I.count?ServerI18n.t("historyV2Coverage",{count:I.count,first:new Date(I.first).toLocaleString(),last:new Date(I.last).toLocaleString()}):ServerI18n.t("historyV2NoMatchingRecords")}catch(C){e===u&&(t.textContent=C.message)}},250))}document.addEventListener("admin-route-mount",({detail:e})=>{if(e.route!=="system"||e.leaf!=="backup"||T())return;let t=document.getElementById("admin-backup-v2-page");if(!t)return;let n=document.createElement("div");n.id=c,n.className="admin-ui-card lg:col-span-2 history-v2-section",t.after(n),d()}),window.AdminHistoryV2={refresh:r,state:D}})()});var Mt=we(()=>{(function(){"use strict";let c="admin-replay-bar";function v(){let _=document.getElementById(c);return _||(document.body?(_=document.createElement("div"),_.id=c,_.className="admin-replay-bar",_.hidden=!0,_.setAttribute("role","status"),_.setAttribute("aria-live","polite"),_.innerHTML='<span class="admin-replay-bar__dot" aria-hidden="true"></span><span class="admin-replay-bar__label">'+ServerI18n.t("replayBarLabel")+'</span><span id="replayProgress" class="admin-replay-bar__progress hidden"></span><span class="admin-replay-bar__spacer"></span><button type="button" id="replayPauseBtn" class="admin-ui-action admin-replay-control-action hidden">'+ServerI18n.t("pause")+'</button><button type="button" id="replayResumeBtn" class="admin-ui-action is-primary admin-replay-control-action hidden">'+ServerI18n.t("resume")+'</button><button type="button" id="replayStopBtn" class="admin-ui-action is-danger admin-replay-control-action hidden">'+ServerI18n.t("stop")+"</button>",document.body.insertBefore(_,document.body.firstChild),_):null)}function p(_){let B=v();B&&(B.hidden=!_)}window.AdminReplayBar={ensure:v,setActive:p},document.addEventListener("admin-panel-rendered",v)})()});var Nt=we(()=>{(function(){"use strict";let c=null;function v(b){window.AdminReplayBar&&window.AdminReplayBar.ensure();let P=document.getElementById("replayPauseBtn"),E=document.getElementById("replayResumeBtn"),A=document.getElementById("replayStopBtn"),x=document.getElementById("replayProgress"),H=(l,w)=>{l&&l.classList.toggle("hidden",!w)},k=b==="playing",m=b==="paused";H(P,k),H(E,m),H(A,k||m),H(x,k||m),!k&&!m&&x&&(x.textContent=""),window.AdminReplayBar&&window.AdminReplayBar.setActive(k||m)}function p(){c&&clearInterval(c),c=setInterval(async()=>{try{let b=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!b.ok)return;let P=await b.json(),E=document.getElementById("replayProgress");E&&(E.textContent=ServerI18n.t("replayingProgress").replace("{sent}",P.sent).replace("{total}",P.total)),v(P.state),P.state==="stopped"&&(clearInterval(c),c=null)}catch{}},500)}async function _(){try{await window.csrfFetch("/admin/replay/pause",{method:"POST"}),v("paused")}catch{window.showToast(window.ServerI18n.t("replayPauseFailed"),!1)}}async function B(){try{await window.csrfFetch("/admin/replay/resume",{method:"POST"}),v("playing")}catch{window.showToast(window.ServerI18n.t("replayResumeFailed"),!1)}}async function L(){try{await window.csrfFetch("/admin/replay/stop",{method:"POST"}),v("stopped"),c&&(clearInterval(c),c=null)}catch{window.showToast(window.ServerI18n.t("replayStopFailed"),!1)}}let D=null,T=null,N=0,M=null;function $(){[["replayPauseBtn",_],["replayResumeBtn",B],["replayStopBtn",L]].forEach(function([P,E]){let A=document.getElementById(P);A&&!A.dataset.replayCtrlsBound&&(A.addEventListener("click",E),A.dataset.replayCtrlsBound="1")})}async function y(){try{let b=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!b.ok)return;let P=await b.json();(P.state==="playing"||P.state==="paused")&&(v(P.state),p())}catch{}}window.AdminReplayControls={notifyStarted:function(){v("playing"),p()}},document.addEventListener("admin-panel-rendered",function(){$(),y()}),document.addEventListener("DOMContentLoaded",function(){setTimeout($,800)})})()});var Pt=we(()=>{(function(){"use strict";let c="sec-ratelimit",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(y){return String(y).replace(/[&<>"']/g,function(b){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[b]})},p=(y,b)=>ServerI18n.t(y,b),_=(y,b)=>{typeof showToast=="function"&&showToast(y,b)},B={viewer:{targets:["fire","fire_fingerprint","fire_global"],unitKey:"rlMaxMessages"},other:{targets:["api","admin","login","fire_admin"],unitKey:"rlMaxRequests"}},L={fire:"rlTargetViewer",fire_fingerprint:"rlTargetDevice",fire_global:"rlTargetRoom",api:"ratelimitScopeApiDesc",admin:"ratelimitScopeAdminDesc",login:"ratelimitScopeLoginDesc",fire_admin:"rlTargetTokenLane"},D=[10,30,60,300,3600];function T(y){return y>=3600&&y%3600===0?p("rlHours",{n:y/3600}):y>60&&y%60===0?p("rlMinutes",{n:y/60}):p("rlSeconds",{n:y})}function N(y){let b=B[y];return`
            <div class="admin-ratelimit-form" data-rl-form="${y}">
              <div class="admin-ratelimit-row-body admin-ratelimit-row-body--form">
                <label class="admin-ratelimit-field">
                  <span>${p("rlTargetLabel")}</span>
                  <select data-rl-target>
                    ${b.targets.map(P=>`<option value="${P}">${v(p(L[P]))}</option>`).join("")}
                  </select>
                </label>
                <label class="admin-ratelimit-field">
                  <span>${p(b.unitKey)}</span>
                  <input type="number" step="1" inputmode="numeric" data-rl-limit />
                </label>
                <label class="admin-ratelimit-field">
                  <span>${p("rlPer")}</span>
                  <select data-rl-window>
                    ${D.map(P=>`<option value="${P}">${v(T(P))}</option>`).join("")}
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
            </div>`}function M(){return`
      <div id="${c}" class="admin-ratelimit-page hud-page-stack lg:col-span-2">
        <div class="admin-ratelimit-rows">
          <div class="admin-ratelimit-row" data-rl-pace>
            ${N("viewer")}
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
            ${N("other")}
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
      </div>`}function $(y){let b={},P={},E=!1,A=0,x=Array.from(y.querySelectorAll("[data-rl-form]")),H=g=>({target:g.querySelector("[data-rl-target]"),limit:g.querySelector("[data-rl-limit]"),window:g.querySelector("[data-rl-window]"),current:g.querySelector("[data-rl-current]"),barWrap:g.querySelector("[data-rl-bar-wrap]"),bar:g.querySelector("[data-rl-bar]"),spark:g.querySelector("[data-rl-spark]")}),k=g=>p(L[g]||g);function m(g){let S=H(g);S.window.disabled=S.limit.value.trim()!==""&&Number(S.limit.value)===0}function l(g){let S=H(g),j=b[S.target.value];if(j){if(S.limit.min=j.min,S.limit.max=j.max,S.limit.value=j.limit,S.window.querySelectorAll("option[data-rl-custom]").forEach(q=>q.remove()),!S.window.querySelector(`option[value="${j.window}"]`)){let q=document.createElement("option");q.value=String(j.window),q.textContent=T(j.window),q.dataset.rlCustom="1",S.window.appendChild(q)}S.window.value=String(j.window),m(g)}}function w(g){let S=H(g),j=P[S.target.value],q=j&&j.hits||0,K=j&&j.violations||0;S.current.textContent=j?p("ratelimitHitsViolations",{hits:q.toLocaleString(),viol:K.toLocaleString()}):"\u2014",S.barWrap.hidden=q+K===0,S.bar.style.width=q+K===0?"0":(K/(q+K)*100).toFixed(1)+"%",d(S.spark,j&&(j.bucket_history||j.history))}function d(g,S){if(!g)return;let j=96,q=24,K=Array.isArray(S)&&S.length?S.slice(-24):new Array(24).fill(0),X=Math.max(1,...K),ee=j/Math.max(1,K.length-1),ie=K.map((me,Te)=>`${(Te*ee).toFixed(1)},${(q-2-me/X*(q-4)).toFixed(1)}`).join(" "),ce=g.querySelector("polyline");ce&&ce.setAttribute("points",ie)}async function i(){let g=A;try{let S=await fetch("/admin/ratelimit/config",{credentials:"same-origin"});if(!S.ok)return;let j=await S.json();if(g!==A){await i();return}b=j&&j.scopes||{},x.forEach(l)}catch{}}let a=!1;async function o(){if(a)return;a=!0;let g=null;try{let X=await fetch("/admin/metrics",{credentials:"same-origin"});X.ok&&(g=await X.json())}catch{}finally{a=!1}let S=g&&g.rate_limits;if(P=S||{},x.forEach(w),!g)return;h(),u(g.recent_violations);let j=y.querySelector("[data-rl-sum-viol]"),q=y.querySelector("[data-rl-sum-viol-rate]"),K=y.querySelector("[data-rl-sum-locked]");if(S&&S.totals){let X=S.totals.hits||0,ee=S.totals.violations||0;j&&(j.textContent=ee.toLocaleString()),q&&(q.textContent=X+ee>0?p("ratelimitBlockRateValue",{rate:(ee/(X+ee)*100).toFixed(1)}):"\u2014"),K&&(K.textContent=p("ratelimitLockedSources",{n:(S.totals.locked_sources||0).toLocaleString()}))}else j&&(j.textContent="\u2014"),q&&(q.textContent="\u2014"),K&&(K.textContent="\u2014")}async function s(){try{let g=window.AdminBootstrap;g&&typeof g.primeBootstrap=="function"&&await g.primeBootstrap();let S=g&&g.bootstrapSection?g.bootstrapSection("history_stats"):null,j=g&&g.bootstrapSection?g.bootstrapSection("blacklist"):null,[q,K]=await Promise.all([S?null:fetch("/admin/history?hours=24&limit=1",{credentials:"same-origin"}),j?null:fetch("/admin/blacklist/get",{credentials:"same-origin"})]),X=S||(q&&q.ok?await q.json():null);if(X){let ie=y.querySelector("[data-rl-sum-hits]"),ce=y.querySelector("[data-rl-sum-hits-delta]");ie&&(ie.textContent=(X.stats&&X.stats.last_24h||0).toLocaleString()),ce&&(ce.textContent=p("ratelimitSumTotal",{n:(X.stats&&X.stats.total||0).toLocaleString()}))}let ee=j||(K&&K.ok?await K.json():null);if(ee){let ie=Array.isArray(ee)?ee:ee.entries||ee.keywords||[],ce=y.querySelector("[data-rl-sum-black]");ce&&(ce.textContent=ie.length?p("ratelimitCountUnit",{n:ie.length}):"0")}}catch{}}function u(g){let S=y.querySelector("[data-rl-vbody]"),j=y.querySelector("[data-rl-vcount]");if(!S)return;let q=Array.isArray(g)?g:[];if(j&&(j.textContent=q.length?String(q.length):""),q.length===0){S.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${p("ratelimitNoViolationsYet")}</div>`;return}let K=ee=>String(ee).padStart(2,"0"),X=ee=>{let ie=new Date(ee*1e3);return`${K(ie.getHours())}:${K(ie.getMinutes())}:${K(ie.getSeconds())}`};S.innerHTML=q.slice(0,30).map(ee=>`
        <div class="admin-ratelimit-vfeed-row">
          <span class="admin-ratelimit-vfeed-time">${X(ee.ts)}</span>
          <span class="admin-ratelimit-vfeed-scope">${v(k(ee.scope||""))}</span>
          <span class="admin-ratelimit-vfeed-ip">${v(ee.ip||"")}</span>
        </div>
      `).join("")}function h(){let g=y.querySelector("[data-rl-suggestions]");if(g&&(g.innerHTML=Object.keys(L).map(S=>{let j=P[S],q=j&&j.suggestion;if(!q)return"";let K=p("ratelimitSuggestDetail",{p95:Number(q.p95_per_second||0).toFixed(2),limit:j.limit||"\u2014",window:j.window||"\u2014",suggLimit:q.suggested_limit,suggWindow:q.suggested_window});return`
          <div class="admin-ratelimit-suggest" data-rl-suggest="${S}">
            <span class="admin-ratelimit-suggest-icon" aria-hidden="true">\u25B2</span>
            <span class="admin-ratelimit-suggest-body">
              <span class="admin-ratelimit-suggest-title">${v(k(S))}</span>
              <span class="admin-ratelimit-suggest-detail">${v(K)}</span>
            </span>
            <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="apply-suggest" data-rl-apply="${S}" data-rl-suggest-limit="${Number(q.suggested_limit)}" data-rl-suggest-window="${Number(q.suggested_window)}">${p("ratelimitApplySuggestBtn")}</button>
          </div>`}).join(""),g.children.length&&!E)){E=!0;let S=g.closest("details");S&&(S.open=!0)}}async function r(g,S,j,q){g.disabled=!0;try{let K=await window.csrfFetch("/admin/ratelimit/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scope:S,limit:j,window:q})});if(K.ok){let ee=await K.json();return A+=1,b[S]=Object.assign({},b[S],{limit:ee.limit,window:ee.window,saved:!0}),ee.persisted===!1?_(p("rlNotPersisted"),!1):_(p("ratelimitPaceSavedToast"),!0),!0}let X=await K.clone().json().catch(()=>({}));_(p("ratelimitApplyFailedToast",{msg:X&&X.error||`HTTP ${K.status}`}),!1)}catch{_(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{g.disabled=!1}return!1}let e={cooldown:y.querySelector("[data-rl-cooldown]"),max:y.querySelector("[data-rl-onscreen-max]"),mode:y.querySelector("[data-rl-onscreen-mode]")};async function t(){try{let g=await fetch("/get_settings",{credentials:"same-origin"});if(g.ok){let S=(await g.json()).ViewerFireCooldownSec;e.cooldown&&Array.isArray(S)&&(e.cooldown.value=S[1])}}catch{}try{let g=await fetch("/admin/api/onscreen-limits",{credentials:"same-origin"});if(g.ok){let S=await g.json();e.max&&(e.max.value=S.max_onscreen_danmu),e.mode&&(e.mode.value=S.overflow_mode),n()}}catch{}}function n(){!e.max||!e.mode||(e.mode.disabled=Number(e.max.value)===0)}e.max&&e.max.addEventListener("input",n);async function f(g,S,j){g.disabled=!0;try{let q=await window.csrfFetch(S,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(j)});if(q.ok)_(p("ratelimitPaceSavedToast"),!0);else{let K=await q.clone().json().catch(()=>({}));_(p("ratelimitApplyFailedToast",{msg:K&&K.error||`HTTP ${q.status}`}),!1)}}catch{_(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{g.disabled=!1}}y.addEventListener("click",async g=>{let S=g.target.closest("[data-rl-action]");if(!S)return;let j=S.dataset.rlAction;if(j==="save"){let q=S.closest("[data-rl-form]"),K=H(q),X=K.limit.value.trim(),ee=Number(X),ie=parseInt(K.window.value,10);if(X===""||!Number.isInteger(ee)||ee<0||!Number.isFinite(ie)){_(p("ratelimitInvalidInputToast"),!1);return}let ce=b[K.target.value];if(ce&&(ee<ce.min||ee>ce.max)){_(p("rlOutOfRange",{min:ce.min,max:ce.max}),!1);return}await r(S,K.target.value,ee,ie)&&(l(q),o());return}if(j==="apply-suggest"){let q=S.dataset.rlApply,K=parseInt(S.dataset.rlSuggestLimit,10),X=parseInt(S.dataset.rlSuggestWindow,10);if(!q||!Number.isFinite(K)||!Number.isFinite(X))return;let ee=b[q];if(ee&&(K<ee.min||K>ee.max)){_(p("rlOutOfRange",{min:ee.min,max:ee.max}),!1);return}await r(S,q,K,X)&&(x.forEach(ie=>{H(ie).target.value===q&&l(ie)}),o());return}if(j==="save-cooldown"){let q=parseFloat(e.cooldown&&e.cooldown.value);if(!Number.isFinite(q)||q<0||q>10){_(p("ratelimitInvalidInputToast"),!1);return}await f(S,"/admin/update",{type:"ViewerFireCooldownSec",value:q,index:1});return}if(j==="save-onscreen"){let q=e.max?e.max.value.trim():"",K=Number(q);if(q===""||!Number.isInteger(K)||K<0||K>200){_(p("ratelimitInvalidInputToast"),!1);return}await f(S,"/admin/api/onscreen-limits",{max_onscreen_danmu:K,overflow_mode:e.mode&&e.mode.value==="queue"?"queue":"drop"});return}if(j==="reset"){S.disabled=!0;try{let q=await window.csrfFetch("/admin/ratelimit/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(q.ok){let K=await q.json();A+=1,b=K&&K.scopes||b,x.forEach(l),o(),K&&K.persisted===!1?_(p("rlNotPersisted"),!1):_(p("ratelimitResetDoneToast"),!0)}else _(p("ratelimitApplyFailedToast",{msg:`HTTP ${q.status}`}),!1)}catch{_(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{S.disabled=!1}}}),y.addEventListener("change",g=>{let S=g.target.closest&&g.target.closest("[data-rl-form]");!S||!g.target.matches("[data-rl-target]")||(l(S),w(S),o())}),y.addEventListener("input",g=>{let S=g.target.closest&&g.target.closest("[data-rl-form]");S&&g.target.matches("[data-rl-limit]")&&m(S)});let I=/^([0-9a-f:.]+)(\/\d{1,3})?$/i,C={allowlist:[],denylist:[]},F={input:y.querySelector("[data-rl-ip-input]"),select:y.querySelector("[data-rl-ip-select]"),addBtn:y.querySelector("[data-rl-ip-add]"),summary:y.querySelector("[data-rl-ip-summary]"),error:y.querySelector("[data-rl-ip-error]"),allowCount:y.querySelector("[data-rl-ip-allow-count]"),denyCount:y.querySelector("[data-rl-ip-deny-count]"),allowBody:y.querySelector('[data-rl-ip-body="allowlist"]'),denyBody:y.querySelector('[data-rl-ip-body="denylist"]')};function U(g){if(F.error){if(!g){F.error.hidden=!0,F.error.textContent="";return}F.error.hidden=!1,F.error.textContent=g}}function V(g){let S=g==="allowlist"?F.allowBody:F.denyBody,j=g==="allowlist"?F.allowCount:F.denyCount;if(!S||!j)return;let q=Array.isArray(C[g])?C[g]:[];if(j.textContent=String(q.length),q.length===0){let K=ServerI18n.t(g==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName");S.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${ServerI18n.t("ratelimitNoEntriesYet",{list:K})}</div>`;return}S.innerHTML=q.map(K=>{let X=ServerI18n.t("ratelimitRemoveEntryTitle",{entry:v(K)});return`
        <div class="admin-ratelimit-ip-chip" data-rl-ip-entry="${v(K)}">
          <span class="admin-ratelimit-ip-chip-cidr">${v(K)}</span>
          <button type="button" class="admin-ratelimit-ip-chip-remove" data-rl-ip-remove="${v(K)}" data-rl-ip-remove-kind="${g}" title="${X}" aria-label="${X}">\xD7</button>
        </div>
      `}).join("")}function oe(){if(V("allowlist"),V("denylist"),F.summary){let g=(C.allowlist||[]).length,S=(C.denylist||[]).length;F.summary.textContent=ServerI18n.t("ratelimitIpCounts",{allow:g,deny:S})}}async function W(){try{let g=await fetch("/admin/ratelimit/ip-rules",{credentials:"same-origin"});if(!g.ok){F.summary&&(F.summary.textContent=ServerI18n.t("ratelimitLoadFailedStatus",{status:g.status}));return}let S=await g.json();S&&typeof S=="object"&&(C={allowlist:Array.isArray(S.allowlist)?S.allowlist:[],denylist:Array.isArray(S.denylist)?S.denylist:[]},oe())}catch{F.summary&&(F.summary.textContent=ServerI18n.t("ratelimitNetworkError"))}}async function R(g,{toastLabel:S}={}){try{let j=await window.csrfFetch("/admin/ratelimit/ip-rules",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(g)});if(j.ok){let X=await j.json();return C={allowlist:Array.isArray(X.allowlist)?X.allowlist:[],denylist:Array.isArray(X.denylist)?X.denylist:[]},oe(),U(""),S&&typeof showToast=="function"&&showToast(S,!0),!0}let q=await j.json().catch(()=>({})),K=q&&q.error||`HTTP ${j.status}`;return U(K),!1}catch{return U(ServerI18n.t("ratelimitNetworkError")),!1}}F.addBtn&&F.addBtn.addEventListener("click",async()=>{if(!F.input||!F.select)return;let g=(F.input.value||"").trim();if(!g){U(ServerI18n.t("ratelimitIpRequiredError"));return}if(!I.test(g)){U(ServerI18n.t("ratelimitIpFormatError"));return}let S=F.select.value==="denylist"?"denylist":"allowlist",j=Array.from(new Set([...C[S]||[],g]));await R({[S]:j},{toastLabel:ServerI18n.t("ratelimitToastAdded",{list:ServerI18n.t(S==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:g})})&&(F.input.value="")}),F.input&&(F.input.addEventListener("keydown",g=>{g.key==="Enter"&&(g.preventDefault(),F.addBtn&&F.addBtn.click())}),F.input.addEventListener("input",()=>{F.error&&!F.error.hidden&&U("")})),y.addEventListener("click",async g=>{let S=g.target.closest("[data-rl-ip-remove]");if(!S)return;let j=S.dataset.rlIpRemove,q=S.dataset.rlIpRemoveKind==="denylist"?"denylist":"allowlist",K=(C[q]||[]).filter(X=>X!==j);await R({[q]:K},{toastLabel:ServerI18n.t("ratelimitToastRemoved",{list:ServerI18n.t(q==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:j})})}),W(),i(),t(),o(),s()}document.addEventListener("admin-panel-rendered",()=>{let y=document.getElementById("settings-grid");y&&!document.getElementById(c)&&y.insertAdjacentHTML("beforeend",M())}),document.addEventListener("admin-route-applied",({detail:y})=>{if(y.route!=="moderation"||y.leaf!=="ratelimit")return;let b=document.getElementById(c);!b||b.dataset.bound||(b.dataset.bound="1",$(b))})})()});var Rt=we(()=>{(function(){"use strict";let c="sec-viewer-theme",v="danmu.viewerTheme.v1",p=[{id:"default",nameKey:"viewerThemePresetDefaultName",bg:"#050910",primary:"#7DD3FC",hero:"#FCD34D",mode:"dark",font:"Zen Kaku Gothic New"},{id:"daylight",nameKey:"viewerThemePresetDaylightName",bg:"#F8FAFC",primary:"#0284C7",hero:"#D97706",mode:"light",font:"Zen Kaku Gothic New"},{id:"cinema",nameKey:"viewerThemePresetCinemaName",bg:"#0A0A0F",primary:"#FBBF24",hero:"#FCD34D",mode:"dark",font:"Chakra Petch"},{id:"retro",nameKey:"viewerThemePresetRetroName",bg:"#1A1511",primary:"#FB923C",hero:"#FDE68A",mode:"dark",font:"Bebas Neue"}];function _(){return`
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
      </details>`}let B=/^#[0-9a-f]{6}$/i,L=/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i;function D($){return String($??"").replace(/[&<>"']/g,y=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[y])}function T($){let y={};return!$||typeof $!="object"||(["bg","primary","hero"].forEach(b=>{typeof $[b]=="string"&&B.test($[b])&&(y[b]=$[b])}),($.mode==="dark"||$.mode==="light")&&(y.mode=$.mode),typeof $.font=="string"&&/^[\w .-]{1,64}$/.test($.font)&&(y.font=$.font),($.logo===null||typeof $.logo=="string"&&L.test($.logo))&&(y.logo=$.logo)),y}function N($){let y={...p[0],logo:null};try{let f=localStorage.getItem(v);f&&(y={...y,...T(JSON.parse(f))})}catch{}let b=window.DANMU_CONFIG?.hasEventLogo?"/admin/logo":null,P=!1,E="default";function A(){try{localStorage.setItem(v,JSON.stringify(y))}catch{}}function x(f){let I=/^#?([0-9a-f]{6})$/i.exec(f);if(!I)return[0,0,0];let C=parseInt(I[1],16);return[C>>16&255,C>>8&255,C&255]}function H([f,I,C]){let F=[f,I,C].map(U=>(U/=255,U<=.03928?U/12.92:Math.pow((U+.055)/1.055,2.4)));return .2126*F[0]+.7152*F[1]+.0722*F[2]}function k(f,I){let C=H(x(f)),F=H(x(I)),[U,V]=C>F?[C,F]:[F,C];return(U+.05)/(V+.05)}function m(f){return f>=7?{label:"AAA",cls:"is-good"}:f>=4.5?{label:"AA",cls:"is-ok"}:f>=3?{label:"AA/LG",cls:"is-meh"}:{label:"FAIL",cls:"is-fail"}}function l(){let f=$.querySelector("[data-vt-presets]");f.innerHTML="",p.forEach(I=>{let C=document.createElement("button");C.type="button",C.className="admin-vt-preset"+(E===I.id?" is-active":""),C.innerHTML=`
          <div class="swatch" style="background:${I.bg}">
            <span style="background:${I.primary}"></span>
            <span style="background:${I.hero}"></span>
          </div>
          <div class="name">${ServerI18n.t(I.nameKey)}</div>
          <div class="mode">${ServerI18n.t(I.mode==="dark"?"lbDark":"lbLight")}</div>
        `,C.addEventListener("click",()=>{y={...y,...I},E=I.id,A(),n()}),f.appendChild(C)})}function w(){$.querySelectorAll("[data-vt-mode-btn]").forEach(f=>{f.classList.toggle("is-active",y.mode===f.dataset.vtModeBtn)})}function d(){let f=$.querySelector("[data-vt-colors]"),I=y.mode==="dark"?"#F8FAFC":"#0F172A",C=[{key:"bg",label:ServerI18n.t("viewerThemeColorLabelBg"),en:"BG",vs:I,vsLbl:ServerI18n.t("viewerThemeColorLabelText")},{key:"primary",label:ServerI18n.t("viewerThemeColorLabelPrimary"),en:"PRIMARY",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")},{key:"hero",label:ServerI18n.t("viewerThemeColorLabelHero"),en:"HERO",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")}];f.innerHTML=C.map(F=>{let U=k(y[F.key],F.vs),V=m(U),oe=D(y[F.key]);return`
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
          </div>`}).join("")}function i(){let f=$.querySelector("[data-vt-logo-preview]"),I=$.querySelector(".hint-empty"),C=$.querySelector("[data-vt-logo-actions]");$.querySelector("[data-vt-logo-publish]").hidden=!y.logo,$.querySelector("[data-vt-logo-input]").disabled=P,C.querySelector("[data-vt-logo-remove]").textContent=ServerI18n.t(y.logo?"eventLogoDiscard":"viewerThemeLogoRemove"),C.querySelectorAll("button").forEach(F=>{F.disabled=P}),y.logo||b?(f.src=y.logo||b,f.hidden=!1,I.style.display="none",C.hidden=!1):(f.hidden=!0,I.style.display="",C.hidden=!0)}function a(){let f=$.querySelector("[data-vt-font]");f.value=y.font;let I=$.querySelector("[data-vt-font-specimen]");I.style.fontFamily=y.font}function o(){let f=y.mode==="dark"?"#F8FAFC":"#0F172A",I=[{lbl:ServerI18n.t("viewerThemeColorLabelText")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:k(f,y.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelPrimary")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:k(y.primary,y.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelHero")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:k(y.hero,y.bg)}];$.querySelector("[data-vt-contrast]").innerHTML=I.map(C=>{let F=m(C.ratio);return`<span class="vt-contrast-chip ${F.cls}">${C.lbl} \xB7 ${F.label} ${C.ratio.toFixed(1)}</span>`}).join("")}function s(){let f=$.querySelector("[data-vt-stage]"),I=y.mode==="dark"?"#F8FAFC":"#0F172A";f.style.setProperty("--vt-bg",y.bg),f.style.setProperty("--vt-primary",y.primary),f.style.setProperty("--vt-hero",y.hero),f.style.setProperty("--vt-fg",I),f.style.fontFamily=y.font;let C=$.querySelector("[data-vt-preview-logo]");if(y.logo||b){let F=document.createElement("img");F.src=y.logo||b,F.style.maxHeight="40px",C.replaceChildren(F)}else C.textContent="Danmu Fire"}let u=window.__adminCtx?.getSettings?.(),h=u?.ViewerThemeMode?.[1]||"auto",r=u?.ViewerLangMode?.[1]||"auto";function e(){$.querySelectorAll("[data-vt-theme-btn]").forEach(f=>{f.classList.toggle("is-active",f.dataset.vtThemeBtn===h)}),$.querySelectorAll("[data-vt-lang-btn]").forEach(f=>{f.classList.toggle("is-active",f.dataset.vtLangBtn===r)})}async function t(f,I){if(window.csrfFetch)try{let C=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:f,value:I,index:1})});if(!C.ok)throw new Error(C.status);window.showToast&&window.showToast(`${f} = ${I}`,!0)}catch(C){console.warn("[admin-viewer-theme] force-mode update failed:",C),window.showToast&&window.showToast(ServerI18n.t("viewerThemeForceUpdateFailed",{field:f}),!1)}}function n(){l(),w(),d(),i(),a(),o(),s(),e()}$.addEventListener("input",f=>{if(f.target.matches("[data-vt-color]")){let I=f.target.dataset.vtColor;B.test(f.target.value)&&(y[I]=f.target.value,E="custom",A(),n())}else if(f.target.matches("[data-vt-hex]")){let I=f.target.dataset.vtHex;/^#[0-9a-f]{6}$/i.test(f.target.value)&&(y[I]=f.target.value,E="custom",A(),n())}else f.target.matches("[data-vt-font]")&&(y.font=f.target.value,A(),n())}),$.addEventListener("change",f=>{if(f.target.matches("[data-vt-logo-input]")){let I=f.target.files&&f.target.files[0];if(!I)return;if(I.size>500*1024){typeof showToast=="function"&&showToast("Logo \u2264 500 KB",!1);return}let C=new FileReader;C.onload=()=>{f.target.files?.[0]===I&&(y.logo=String(C.result||""),A(),n())},C.readAsDataURL(I)}}),$.addEventListener("click",async f=>{let I=f.target.closest("[data-vt-mode-btn]");if(I){y.mode=I.dataset.vtModeBtn,E="custom",A(),n();return}let C=f.target.closest("[data-vt-theme-btn]");if(C){h=C.dataset.vtThemeBtn,e(),t("ViewerThemeMode",h);return}let F=f.target.closest("[data-vt-lang-btn]");if(F){r=F.dataset.vtLangBtn,e(),t("ViewerLangMode",r);return}let U=f.target.closest("[data-vt-logo-remove], [data-vt-logo-publish]");if(U){if(P)return;let W=U.hasAttribute("data-vt-logo-publish");if(!W&&y.logo){y.logo=null,$.querySelector("[data-vt-logo-input]").value="",A(),n();return}P=!0,i();try{let R={method:W?"POST":"DELETE"};if(W){let[j,q]=y.logo.split(","),K=j.slice(5,j.indexOf(";")),X=Uint8Array.from(atob(q),ee=>ee.charCodeAt(0));R.body=new FormData,R.body.append("logo",new Blob([X],{type:K}),"logo")}let g=await window.csrfFetch("/admin/logo",R),S=await g.json();if(!g.ok)throw new Error(S.error||ServerI18n.t("updateFailed"));b=W?"/admin/logo?v="+Date.now():null,window.DANMU_CONFIG.hasEventLogo=W,y.logo=null,$.querySelector("[data-vt-logo-input]").value="",A(),window.showToast(ServerI18n.t(W?"eventLogoPublished":"viewerThemeLogoRemoved"))}catch(R){window.showToast(R.message||ServerI18n.t("updateFailed"),!1)}finally{P=!1,n()}return}let V=f.target.closest("[data-vt-device-btn]");if(V){$.querySelectorAll("[data-vt-device-btn]").forEach(W=>W.classList.toggle("is-active",W===V)),$.querySelector("[data-vt-frame]").dataset.device=V.dataset.vtDeviceBtn;return}let oe=f.target.closest("[data-vt-action]");oe&&oe.dataset.vtAction==="reset"&&(y={...p[0],logo:null},E="default",A(),n())}),n()}document.addEventListener("click",function($){let y=$.target.closest("[data-vt-jump]");if(!y)return;let b=y.dataset.vtJump;if(b){$.preventDefault();try{location.hash="#/"+b}catch{}}});function M(){let $=document.getElementById("settings-grid");if(!$||document.getElementById(c))return;$.insertAdjacentHTML("beforeend",_());let y=document.getElementById(c);y&&N(y)}document.addEventListener("admin-route-mount",({detail:$})=>{$.route==="viewer"&&M()})})()});var qt=we(()=>{(function(){"use strict";let c="sec-system-overview";function v(){return`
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
          ${[{id:"uptime",label:ServerI18n.t("sohMetricUptime")},{id:"conn",label:ServerI18n.t("sohMetricConnected")},{id:"ram",label:ServerI18n.t("sohMetricMemory")},{id:"ver",label:ServerI18n.t("sohMetricVersion")}].map(M=>`
            <div class="admin-soh-kpi" data-m="${M.id}">
              <div class="admin-soh-kpi__label">${M.label}</div>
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
      </div>`}function p(M){let $=Math.floor(M/86400),y=Math.floor(M%86400/3600),b=Math.floor(M%3600/60);return $>0?`${$}d ${String(y).padStart(2,"0")}h ${String(b).padStart(2,"0")}m`:y>0?`${y}h ${String(b).padStart(2,"0")}m`:`${b}m ${String(M%60).padStart(2,"0")}s`}function _(M,$,y){let b=document.querySelector(`[data-m="${M}"]`);if(!b)return;let P=b.querySelector("[data-m-v]");P&&(P.textContent=$);let E=b.querySelector("[data-m-sub]");E&&(E.textContent=y||"")}function B(M){let $=document.querySelector("[data-soh-banner-dot]"),y=document.querySelector("[data-soh-banner-title]"),b=document.querySelector("[data-soh-chip]"),E=!(M.queue_size!=null&&M.queue_capacity!=null&&M.queue_size>=M.queue_capacity);b&&b.classList.toggle("is-warn",!E),$&&$.classList.toggle("is-warn",!E),y&&(y.textContent=E?ServerI18n.t("sohAllHealthy"):ServerI18n.t("sohOneUnhealthy"))}function L(){(async()=>{try{let y=await window.csrfFetch("/admin/metrics");if(!y.ok)return;let b=await y.json(),P=l=>Array.isArray(l)&&l.length?l[l.length-1]:null,E=b.server_started_at?Math.max(0,Math.floor(Date.now()/1e3-b.server_started_at)):0;_("uptime",E>0?p(E):"\u2014","");let A=null;try{let l=await fetch("/admin/audience/stats",{credentials:"same-origin"});l.ok&&(A=(await l.json()).total_live)}catch{}let x=b.ws_clients??0;_("conn",String(x+(A||0)),A==null?ServerI18n.t("sohConnOverlaysOnly",{n:x}):ServerI18n.t("sohConnBreakdown",{overlays:x,viewers:A}));let H=P(b.mem_series||[]),k=b.mem_total_mb?(b.mem_total_mb/1024).toFixed(0):null;_("ram",H!=null?`${Number(H).toFixed(0)}%`:"\u2014",k?ServerI18n.t("sohMemorySub",{total:k}):"");let m=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"?";_("ver",`v${m}`,ServerI18n.t("sohVersionSub")),B(b)}catch{}})();let M=document.getElementById(c);if(!M)return;let $=()=>{let y=window.AdminThemeSwitcher&&window.AdminThemeSwitcher.getMode()||"auto";M.querySelectorAll("[data-soh-mode]").forEach(b=>{let P=b.dataset.sohMode===y;b.classList.toggle("is-active",P),b.setAttribute("aria-pressed",P?"true":"false")})};$(),document.addEventListener("admin:theme-mode",$),M.addEventListener("click",function(y){let b=y.target.closest("[data-soh-mode]");if(b){window.AdminThemeSwitcher&&window.AdminThemeSwitcher.setMode(b.dataset.sohMode),$();return}let P=y.target.closest("[data-soh-action]");if(!(!P||P.disabled)){if(P.dataset.sohAction==="copy-url"){let E=document.getElementById("sysoPublicUrl")?.textContent||"";window.AdminUtils.copyText(E);return}if(P.dataset.sohAction==="show-qr"){let E=M.querySelector("[data-soh-qr]");if(!E)return;if(!E.hidden){E.hidden=!0;return}fetch("/admin/qr/public",{credentials:"same-origin"}).then(A=>A.ok?A.json():Promise.reject(A)).then(A=>{D(M,A),E.innerHTML=A.svg,E.hidden=!1}).catch(()=>window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1))}}}),T(M)}function D(M,$){let y=M.querySelector("#sysoPublicUrl"),b=M.querySelector("[data-soh-urlwarn]");y&&$&&$.url&&(y.textContent=$.url),b&&(b.hidden=!($&&$.source==="unavailable"),b.textContent=$&&$.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:$.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}function T(M){fetch("/admin/qr/public",{credentials:"same-origin"}).then($=>$.ok?$.json():null).then($=>{$&&D(M,$)}).catch(()=>{})}function N(){let M=document.getElementById("settings-grid");!M||document.getElementById(c)||(M.insertAdjacentHTML("beforeend",v()),window.ServerI18n.bindLanguageSelector(),L())}document.addEventListener("admin-route-applied",({detail:M})=>{M.route==="system"&&M.leaf==="overview"&&N()})})()});var Ot=we(()=>{(function(){"use strict";let c="sec-polls",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(L){return String(L).replace(/[&<>"']/g,function(D){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[D]})};function p(){return`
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
  `}function _(){let L=document.getElementById("sec-polls");if(!L)return;let D=L.querySelector("[data-poll-queue]"),T=L.querySelector("[data-poll-editor]"),N=L.querySelector("[data-poll-view-builder]"),M=L.querySelector("[data-poll-view-live]"),$=L.querySelector("[data-poll-view-results]"),y="danmu.adminPollQueue.v2";function b(){return"q_"+Math.random().toString(36).slice(2,8)}function P(){return"o_"+Math.random().toString(36).slice(2,6)}function E(Q){return{id:P(),label:""}}function A(){return{id:b(),text:"",timer:90,image_url:"",server_q_id:"",options:[E("A"),E("B")]}}let x=null,H="builder",k=null,m=0,l=!1,w="danmu.poll.autoAdvance";function d(Q){l=Q;try{Q?sessionStorage.setItem(w,e.pollId):sessionStorage.removeItem(w)}catch{}}let i=!1,a=null,o=[];try{let Q=localStorage.getItem(y);if(Q){let te=JSON.parse(Q);Array.isArray(te)?o=te:te&&Array.isArray(te.queue)&&(o=te.queue)}}catch{}(!Array.isArray(o)||o.length===0)&&(o=[A()]),o.forEach(Q=>{typeof Q.image_url!="string"&&(Q.image_url=""),typeof Q.server_q_id!="string"&&(Q.server_q_id="")});let s=o[0].id,u="manual",h=null,r=null,e={pollId:"",active:!1,currentIndex:-1,statusTimer:null};function t(){try{localStorage.setItem(y,JSON.stringify({queue:o,activeId:s,mode:u}))}catch{}}function n(Q){return o.find(te=>te.id===Q)}function f(Q,te){let de=n(Q);de&&Object.assign(de,te)}function I(Q,te,de){let re=Q.slice(),[pe]=re.splice(te,1);return re.splice(de,0,pe),re}function C(){D.innerHTML="",o.forEach((Q,te)=>{let de=document.createElement("div");de.className="admin-poll-qrow",Q.id===s&&de.classList.add("is-active");let re=e.active&&e.currentIndex===te;re&&de.classList.add("is-running"),de.dataset.qid=Q.id,de.draggable=!0;let pe=!!Q.image_url;de.innerHTML=`
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">\u22EE\u22EE</span>
            <span class="idx">${te+1}</span>
            <div class="info">
              <div class="text">${v(Q.text||ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount",{n:Q.options.length})} \xB7 ${Q.timer===0?ServerI18n.t("pollBuilderNoTimeLimit"):Q.timer+"s"} \xB7 ${pe?ServerI18n.t("pollBuilderHasImage"):ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${re?'<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">\u25CF '+ServerI18n.t("uiLive")+"</span>":Q.id===s?`<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>`:""}
          `,D.appendChild(de)})}function F(){let Q=n(s)||o[0];if(!Q){T.innerHTML="";return}let te=o.indexOf(Q);T.innerHTML=`
          <div class="admin-poll-edit-head">
            <span class="idx">${te+1}</span>
            <div class="head-info">
              <span class="title">${ServerI18n.t("pollBuilderEditQuestionTitle",{n:te+1})}</span>
            </div>
            <span class="progress">Q${te+1} / ${o.length}</span>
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
            ${Q.options.map((de,re)=>`
              <div class="admin-poll-opt" data-oid="${de.id}" draggable="true">
                <span class="drag-handle">\u22EE\u22EE</span>
                <span class="opt-tag">${String.fromCharCode(65+re)}</span>
                <!-- 2026-10-29\uFF1A\u9078\u9805\u5716\u7247\u9215\u79FB\u9664\u3002\u5B83\u53EA\u628A opt.img \u8A2D\u6210\u5B57\u4E32
                     "placeholder"\uFF0C\u6C92\u6709\u4E0A\u50B3\u3001\u6C92\u6709\u9001\u51FA\u3001\u5F8C\u7AEF schema \u4E5F\u53EA\u6536
                     options \u5B57\u4E32\u9663\u5217\u2014\u2014\u662F\u4E00\u9846\u770B\u8D77\u4F86\u80FD\u7528\u7684\u5047\u6309\u9215\u3002 -->
                <input type="text" data-ed-opt-text="${de.id}" value="${v(de.label||"")}" placeholder="${ServerI18n.t("pollBuilderOptionPlaceholder",{letter:String.fromCharCode(65+re)})}" maxlength="100" />
                ${Q.options.length>2?`<button type="button" class="opt-remove" data-ed-opt-remove="${de.id}" title="${ServerI18n.t("pollBuilderDeleteTitle")}">${window.AdminUtils.closeIcon}</button>`:""}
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
        `}function U(){x&&x.active?H="live":k?H="results":H="builder",L.dataset.pollView=H;let Q=L.querySelector("#pollStatusDisplay");Q&&(Q.hidden=H!=="builder"),N.hidden=H!=="builder",M.hidden=H!=="live",$.hidden=H!=="results",C(),F(),ee(),H==="live"?S():H==="results"&&q(),H==="live"?V():oe()}function V(){a||(a=setInterval(()=>{H!=="live"||!x||!x.active||j()},1e3))}function oe(){a&&(clearInterval(a),a=null)}function W(Q,te){if(!Q||!Q.time_limit_seconds)return null;if(!te)return Q.time_limit_seconds;let de=Date.now()/1e3-te;return Math.max(0,Math.ceil(Q.time_limit_seconds-Math.max(0,de)))}function R(Q){if(Q==null)return"\u221E";let te=String(Math.floor(Q/60)).padStart(2,"0"),de=String(Q%60).padStart(2,"0");return`${te}:${de}`}function g(Q,te){return Q==null?ServerI18n.t("pollBuilderNoTimeLimit"):te>0&&Q===0?ServerI18n.t("pollBuilderTimeUp"):R(Q)}function S(){if(!x||!x.questions||x.questions.length===0){M.innerHTML="";return}let Q=x.current_index>=0?x.current_index:0,te=x.questions.length,de=x.questions[Q],re=W(de,x.question_started_at??x.started_at),pe=de.time_limit_seconds||0,ue=pe>0&&re!=null?Math.max(0,Math.min(1,re/pe)):1,be=pe>0&&re!=null&&re<=Math.max(5,pe*.15),Ee=de.options.reduce((G,Z)=>G+(Z.count||0),0),Ce=[...de.options].sort((G,Z)=>(Z.count||0)-(G.count||0)),Fe=Ce[0]?Ce[0].count:0,Me=x.questions[Q+1],Be=110,Y=Be/2-6,se=2*Math.PI*Y,le=se*ue;M.innerHTML=`
          <div class="admin-polls-live-grid">
            <!-- LEFT \xB7 big HUD -->
            <div class="admin-polls-live-card">
              <div class="admin-polls-live-strip">
                <span class="admin-polls-live-chip">
                  <span class="dot"></span>${ServerI18n.t("uiLive")} \xB7 #${v((x.poll_id||"").slice(-6))}
                </span>
                <span class="admin-polls-live-progress">
                  ${ServerI18n.t("pollBuilderLiveQuestionProgress",{idx:`<strong>${Q+1}</strong>`,total:te})}
                </span>
                <div class="admin-polls-live-time" data-live-time>
                  <div class="admin-polls-live-ring">
                    <svg viewBox="0 0 ${Be} ${Be}" width="56" height="56">
                      <circle cx="${Be/2}" cy="${Be/2}" r="${Y}" fill="none"
                        stroke="rgba(148,163,184,0.25)" stroke-width="4" />
                      <circle data-live-ring cx="${Be/2}" cy="${Be/2}" r="${Y}" fill="none"
                        stroke="${be?"var(--hud-crimson)":"var(--color-primary)"}" stroke-width="5"
                        stroke-dasharray="${le} ${se}" stroke-linecap="round"
                        transform="rotate(-90 ${Be/2} ${Be/2})"
                        style="filter: drop-shadow(0 0 4px ${be?"var(--hud-crimson)":"var(--color-primary)"})" />
                    </svg>
                  </div>
                  <div>
                    <div class="poll-caption">${ServerI18n.t("pollBuilderRemainingLabel")}</div>
                    <div class="mmss ${be?"is-low":""}" data-live-mmss>${v(g(re,pe))}</div>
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
                  <button type="button" class="admin-polls-live-btn" data-live-action="advance" ${Q>=te-1?"disabled":""}>${ServerI18n.t("pollBuilderLiveAdvanceBtn")}</button>
                  <button type="button" class="admin-polls-live-btn is-danger" data-live-action="end">${ServerI18n.t("pollBuilderLiveEndBtn")}</button>
                </div>
              </div>
            </div>

            <!-- RIGHT \xB7 queue mini + broadcast -->
            <aside class="admin-polls-live-rail">
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderQuestionProgressTitle")}</span>
                  <span class="poll-caption">${Q+1}/${te}</span>
                </div>
                <div class="admin-polls-live-queue">
                  ${x.questions.map((G,Z)=>{let ne=Z<Q?"done":Z===Q?"active":"queued";return`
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
                  <button type="button" role="switch" aria-checked="${l}"
                    class="admin-polls-live-toggle ${l?"is-on":""}" data-live-toggle="autoAdvance">
                    <span class="lbl">${ServerI18n.t("pollBuilderAutoAdvanceDesc")}</span>
                    <span class="sw"><span class="knob"></span></span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        `}function j(){if(!x||!x.active)return;let Q=x.current_index>=0?x.current_index:0,te=x.questions[Q];if(!te)return;let de=W(te,x.question_started_at??x.started_at),re=te.time_limit_seconds||0,pe=M.querySelector("[data-live-mmss]"),ue=M.querySelector("[data-live-ring]");if(pe&&(pe.textContent=g(de,re),pe.classList.toggle("is-low",re>0&&de!=null&&de<=Math.max(5,re*.15))),ue&&re>0&&de!=null){let be=+ue.getAttribute("r"),Ee=2*Math.PI*be,Ce=Math.max(0,Math.min(1,de/re));ue.setAttribute("stroke-dasharray",`${Ee*Ce} ${Ee}`);let Fe=de<=Math.max(5,re*.15);ue.setAttribute("stroke",Fe?"var(--hud-crimson)":"var(--color-primary)")}l&&re>0&&de===0&&(Q>=x.questions.length-1?Ie():Te())}function q(){let Q=k;if(!Q||!Q.questions||Q.questions.length===0){$.innerHTML="";return}let te=Q.questions.length,de=Math.max(0,Math.min(m,te-1)),re=Q.questions[de],pe=re.options.reduce((le,G)=>le+(G.count||0),0),ue=[...re.options].sort((le,G)=>(G.count||0)-(le.count||0)),be=ue[0]||{key:"-",text:"\u2014",count:0},Ee=ue.filter(le=>le.count>0&&le.count===be.count),Ce=ue[1],Fe=pe>0?be.count/pe*100:0,Me=Ce?Math.max(0,be.count-Ce.count):be.count,Be=Q.started_at||0,Y=Q.ended_at||Date.now()/1e3,se=Math.max(0,Math.round(Y-Be));$.innerHTML=`
          <div class="admin-polls-results-grid">
            <div class="admin-polls-results-main">
              <!-- Tabs for per-question pagination -->
              ${te>1?`
                <div class="admin-polls-results-tabs" role="group">
                  ${Q.questions.map((le,G)=>`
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
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderStartedLabel")}</span><span class="v">${Q.started_at?new Date(Q.started_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderEndedLabel")}</span><span class="v">${Q.ended_at?new Date(Q.ended_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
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
        `}function K(Q){let te=[["question_index","question","option_key","option_text","count","percentage"]];return Q.questions.forEach((de,re)=>{let pe=de.options.reduce((ue,be)=>ue+(be.count||0),0);de.options.forEach(ue=>{let be=pe>0?(ue.count/pe*100).toFixed(1):"0";te.push([re+1,de.text,ue.key,ue.text,ue.count,be])})}),te.map(de=>de.map(window.AdminUtils.csvCell).join(",")).join(`
`)}function X(Q,te,de){let re=new Blob([de],{type:te}),pe=document.createElement("a");pe.href=URL.createObjectURL(re),pe.download=Q,document.body.appendChild(pe),pe.click(),setTimeout(()=>{URL.revokeObjectURL(pe.href),pe.remove()},0)}L.addEventListener("click",Q=>{let te=Q.target.closest("[data-live-action]");if(te){let ue=te.dataset.liveAction;ue==="advance"?Te():ue==="end"?Ie():ue==="pause"&&(d(!1),S());return}let de=Q.target.closest("[data-live-toggle]");if(de){d(!l),de.classList.toggle("is-on",l),de.setAttribute("aria-checked",String(l));return}let re=Q.target.closest("[data-results-tab]");if(re){m=+re.dataset.resultsTab||0,q(),$.querySelector(`[data-results-tab="${m}"]`)?.focus({preventScroll:!0});return}let pe=Q.target.closest("[data-results-action]");if(pe){let ue=pe.dataset.resultsAction,be=k;if(!be)return;if(ue==="copy"){let Ee=be.questions.map((Ce,Fe)=>{let Me=Ce.options.reduce((Y,se)=>Y+(se.count||0),0),Be=Ce.options.map(Y=>{let se=Me>0?(Y.count/Me*100).toFixed(1):"0.0";return`  ${Y.key}. ${Y.text} \u2014 ${ServerI18n.t("pollBuilderVoteCount",{n:Y.count})} (${se}%)`});return`Q${Fe+1}: ${Ce.text}
${Be.join(`
`)}`}).join(`

`);window.AdminUtils.copyText(Ee,ServerI18n.t("pollBuilderToastResultsCopied"))}else ue==="csv"?X(`poll_${(be.poll_id||"results").slice(-8)}.csv`,"text/csv;charset=utf-8",K(be)):ue==="json"?X(`poll_${(be.poll_id||"results").slice(-8)}.json`,"application/json",JSON.stringify(be,null,2)):ue==="reset"&&(k=null,m=0,U());return}}),D.addEventListener("dragstart",Q=>{let te=Q.target.closest(".admin-poll-qrow");te&&(h=te.dataset.qid,te.classList.add("is-dragging"))}),D.addEventListener("dragend",Q=>{let te=Q.target.closest(".admin-poll-qrow");te&&te.classList.remove("is-dragging"),h=null,D.querySelectorAll(".is-drag-over").forEach(de=>de.classList.remove("is-drag-over"))}),D.addEventListener("dragover",Q=>{Q.preventDefault();let te=Q.target.closest(".admin-poll-qrow");!te||!h||te.dataset.qid===h||(D.querySelectorAll(".is-drag-over").forEach(de=>de.classList.remove("is-drag-over")),te.classList.add("is-drag-over"))}),D.addEventListener("drop",Q=>{Q.preventDefault();let te=Q.target.closest(".admin-poll-qrow");if(!te||!h)return;let de=o.findIndex(pe=>pe.id===h),re=o.findIndex(pe=>pe.id===te.dataset.qid);de<0||re<0||de===re||(o=I(o,de,re),t(),U())}),D.addEventListener("click",Q=>{let te=Q.target.closest(".admin-poll-qrow");te&&(s=te.dataset.qid,t(),U())}),T.addEventListener("input",Q=>{let te=n(s);if(te){if(Q.target.matches("[data-ed-text]")){te.text=Q.target.value,t(),C();return}if(Q.target.matches("[data-ed-opt-text]")){let de=Q.target.dataset.edOptText,re=te.options.find(pe=>pe.id===de);re&&(re.label=Q.target.value,t(),C())}}}),T.addEventListener("change",Q=>{let te=n(s);te&&Q.target.matches("[data-ed-timer]")&&(te.timer=+Q.target.value,t(),C())}),T.addEventListener("click",async Q=>{let te=n(s);if(!te)return;let de=Q.target.closest("[data-ed-opt-remove]");if(de){let pe=de.dataset.edOptRemove;te.options.length>2&&(te.options=te.options.filter(ue=>ue.id!==pe),t(),F(),C());return}if(Q.target.closest("[data-ed-opt-add]")){te.options.length<6&&(te.options.push(E()),t(),F(),C());return}let re=Q.target.closest("[data-ed-action]");if(re)if(re.dataset.edAction==="remove-q"){if(o.length>1&&await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("pollBuilderRemoveQConfirmTitle"),subtitle:ServerI18n.t("cfmSubRemoveQuestion"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("pollBuilderRemoveQConfirmBody"),confirmLabel:ServerI18n.t("pollBuilderRemoveQConfirmTitle")})){let ue=o.findIndex(be=>be.id===s);o=o.filter(be=>be.id!==s),s=o[Math.min(ue,o.length-1)].id,t(),U()}}else if(re.dataset.edAction==="upload-q-image"){let pe=T.querySelector("[data-ed-q-image-input]");pe&&pe.click()}else re.dataset.edAction==="remove-q-image"&&(te.image_url="",t(),F(),C())}),T.addEventListener("change",async Q=>{if(!Q.target.matches("[data-ed-q-image-input]"))return;let te=Q.target.files&&Q.target.files[0];if(!te)return;let de=n(s);if(!de)return;if(!e.pollId){showToast&&showToast(ServerI18n.t("pollBuilderToastNeedSession"),!1),Q.target.value="";return}if(!de.server_q_id){showToast&&showToast(ServerI18n.t("pollBuilderToastNotSynced"),!1),Q.target.value="";return}if(te.size>2*1024*1024){showToast&&showToast(ServerI18n.t("pollBuilderToastImageTooLarge"),!1),Q.target.value="";return}let re=new FormData;re.append("file",te);try{let pe=await csrfFetch(`/admin/poll/${encodeURIComponent(e.pollId)}/upload-image/${encodeURIComponent(de.server_q_id)}`,{method:"POST",body:re}),ue=await pe.json().catch(()=>({}));if(!pe.ok)throw new Error(ue.error||"upload failed");de.image_url=ue.image_url,t(),F(),C(),showToast&&showToast(ServerI18n.t("pollBuilderToastImageUploaded"),!0)}catch(pe){showToast&&showToast(String(pe.message||pe),!1)}finally{Q.target.value=""}}),T.addEventListener("dragstart",Q=>{let te=Q.target.closest(".admin-poll-opt");te&&(r=te.dataset.oid,te.classList.add("is-dragging"))}),T.addEventListener("dragend",Q=>{T.querySelectorAll(".is-dragging, .is-drag-over").forEach(te=>te.classList.remove("is-dragging","is-drag-over")),r=null}),T.addEventListener("dragover",Q=>{let te=Q.target.closest(".admin-poll-opt");!te||!r||te.dataset.oid===r||(Q.preventDefault(),T.querySelectorAll(".is-drag-over").forEach(de=>de.classList.remove("is-drag-over")),te.classList.add("is-drag-over"))}),T.addEventListener("drop",Q=>{Q.preventDefault();let te=Q.target.closest(".admin-poll-opt"),de=n(s);if(!te||!r||!de)return;let re=de.options.findIndex(ue=>ue.id===r),pe=de.options.findIndex(ue=>ue.id===te.dataset.oid);re<0||pe<0||re===pe||(de.options=I(de.options,re,pe),t(),F())}),L.addEventListener("click",Q=>{if(Q.target.closest("[data-poll-action='add']")){let ue=A();o.push(ue),s=ue.id,t(),U();return}let de=Q.target.closest("[data-poll-template]");if(de){let ue=A(),be=de.dataset.pollTemplate,Ee=["A","B","C","D","E"],Ce=Fe=>Fe.map((Me,Be)=>{let Y=E(Ee[Be]);return Y.label=Me,Y});be==="yesno"?(ue.text="",ue.options=Ce([ServerI18n.t("pollTemplateYes"),ServerI18n.t("pollTemplateNo")])):be==="stars"?(ue.timer=60,ue.options=Ce(["1","2","3","4","5"])):be==="four"&&(ue.options=Ce(["","","",""])),o.push(ue),s=ue.id,t(),U();return}let re=Q.target.closest("[data-poll-mode]");re&&(u=re.dataset.pollMode,L.querySelectorAll("[data-poll-mode]").forEach(ue=>ue.classList.toggle("is-active",ue===re)),t());let pe=Q.target.closest("[data-poll-session-action]");if(pe){let ue=pe.dataset.pollSessionAction;ue==="start"?me():ue==="advance"?Te():ue==="end"&&Ie()}});function ee(){let Q=L.querySelector("[data-poll-session]");if(!Q)return;let te=Q.querySelector("[data-poll-session-status]"),de=Q.querySelector("[data-poll-session-action='start']"),re=Q.querySelector("[data-poll-session-action='advance']"),pe=Q.querySelector("[data-poll-session-action='end']");if(!e.pollId||!e.active){te.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`,de.hidden=!1,re.hidden=!0,pe.hidden=!0;return}let ue=x?.questions.length??o.length,be=e.currentIndex+1,Ee=e.currentIndex>=ue-1;te.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${be} / ${ue}</span>`,de.hidden=!0,re.hidden=Ee,pe.hidden=!1}function ie(Q,te){e.pollId=Q.poll_id,e.active=!0,e.currentIndex=Q.current_index,x=Q,k=null,d(te),U(),Le()}L.addEventListener("admin-poll-active",({detail:Q})=>{if(i||e.active||k||!Q.poll_id||!Q.questions?.[Q.current_index])return;let te=!1;try{te=sessionStorage.getItem(w)===Q.poll_id}catch{}ie(Q,te)});function ce(Q){return csrfFetch("/admin/poll/"+Q,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:e.pollId})})}async function me(){if(!i){i=!0;try{let Q=o.map((be,Ee)=>{let Ce=(be.text||"").trim(),Fe=be.options.map(Me=>(Me.label||"").trim()).filter(Boolean);if(!Ce)throw new Error(ServerI18n.t("pollBuilderErrMissingText",{n:Ee+1}));if(Fe.length<2)throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions",{n:Ee+1}));return{text:Ce,options:Fe,time_limit_seconds:be.timer&&be.timer>0?be.timer:null}});if(!Q.length)throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));let te=(()=>{let be=o.map(Ee=>Number(Ee.timer)||0).filter(Ee=>Ee>0);return be.length?Math.round(be.reduce((Ee,Ce)=>Ee+Ce,0)/be.length):null})(),de=await csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questions:Q,mode:u||"manual",default_duration_s:te})}),re=await de.json().catch(()=>({}));if(!de.ok)throw new Error(re.error||ServerI18n.t("pollBuilderErrCreateFailed"));e.pollId=re.poll_id,(re.questions||[]).forEach((be,Ee)=>{o[Ee]&&(o[Ee].server_q_id=be.id)}),t();let pe=await ce("start"),ue=await pe.json().catch(()=>({}));if(!pe.ok)throw new Error(ue.error||ServerI18n.t("pollBuilderErrStartFailed"));ie(ue,ue.mode==="auto"),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionStarted"),!0)}catch(Q){showToast&&showToast(String(Q.message||Q),!1)}finally{i=!1}}}async function Te(){if(!i){i=!0;try{let Q=await ce("advance"),te=await Q.json().catch(()=>({}));if(!Q.ok)throw new Error(te.error||ServerI18n.t("pollBuilderErrAdvanceFailed"));e.currentIndex=te.current_index,e.active=!!te.active,x=te,U(),showToast&&showToast(ServerI18n.t("pollBuilderToastAdvanced",{n:e.currentIndex+1}),!0)}catch(Q){showToast&&showToast(String(Q.message||Q),!1)}finally{i=!1}}}async function Ie(){if(!i){i=!0;try{let Q=await ce("end"),te=await Q.json();if(!Q.ok)throw new Error(te.error||ServerI18n.t("pollBuilderErrEndFailed"));te.questions&&(k=te,m=Math.max(0,te.current_index??0)),d(!1),e.active=!1,e.pollId="",e.currentIndex=-1,x=null,e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),U(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionEnded"),!0)}catch(Q){showToast&&showToast(String(Q.message||Q),!1)}finally{i=!1}}}function Le(){e.statusTimer&&clearInterval(e.statusTimer),e.statusTimer=setInterval(async()=>{if(e.pollId)try{let Q=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!Q.ok)return;let te=await Q.json();if(!e.active||i)return;if(te.state==="idle"){clearInterval(e.statusTimer),e.statusTimer=null,d(!1),e.active=!1,e.pollId="",e.currentIndex=-1,x=null,U();return}if(te.poll_id!==e.pollId||te.current_index<e.currentIndex)return;e.active=!!te.active,e.currentIndex=te.current_index??-1;let de=x,re=!!de?.active;if(x=te,te.active||(d(!1),clearInterval(e.statusTimer),e.statusTimer=null,re&&te.questions&&!k&&(k=te,m=te.current_index>=0?te.current_index:0),x=null),H==="live"&&te.active){if(de?.current_index===te.current_index&&de?.total_votes===te.total_votes)return;let pe=M.contains(document.activeElement)?document.activeElement:null;S(),pe?.dataset.liveToggle&&M.querySelector("[data-live-toggle]")?.focus({preventScroll:!0}),pe?.dataset.liveAction&&M.querySelector(`[data-live-action="${pe.dataset.liveAction}"]`)?.focus({preventScroll:!0})}else U()}catch{}},2e3)}window.addEventListener("beforeunload",()=>{e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),oe()}),U(),document.dispatchEvent(new Event("admin-poll-ready"))}function B(){let L=document.getElementById("settings-grid");!L||document.getElementById(c)||(L.insertAdjacentHTML("beforeend",p()),document.getElementById(c)&&_())}document.addEventListener("admin-panel-rendered",B),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&B()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),B()})})()});var Ht=we(()=>{(function(){"use strict";let _="sec-live-feed",B={slido:"Slido",discord:"Discord",obs:"OBS",bookmarklet:"Bookmarklet"},L=[],D=[],T=!1,N="",M="all",$=0,y=0,b=null,P=null,E=null;function A(G){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(G):String(G??"").replace(/[&<>"']/g,function(Z){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[Z]})}function x(G,Z){return G?G.length>Z?G.slice(0,Z)+"\u2026":G:""}function H(G){let Z=new Date(G),ne=he=>String(he).padStart(2,"0");return`${ne(Z.getHours())}:${ne(Z.getMinutes())}:${ne(Z.getSeconds())}`}function k(G){if(!N)return!0;let Z=N.toLowerCase(),ne=G.data;return ne.text&&ne.text.toLowerCase().includes(Z)||ne.nickname&&ne.nickname.toLowerCase().includes(Z)||ne.fingerprint&&ne.fingerprint.toLowerCase().includes(Z)||ne.layout&&ne.layout.toLowerCase().includes(Z)}function m(G){return M==="muted"?!!G.muted:!0}function l(){M="all",document.querySelectorAll(".admin-live-feed-tab").forEach(G=>G.classList.toggle("is-active",G.dataset.tab==="all"))}function w(){N="",E&&(E.value=""),l()}function d(G,Z){if(window.AdminEmpty&&typeof window.AdminEmpty.renderCustom=="function"){let he;return G==="paused"?he=window.AdminEmpty.renderCustom({icon:"\u23F8",title:ServerI18n.t("lfPausedTitle"),desc:Z||ServerI18n.t("lfPausedDesc"),accent:"var(--color-ink-warning)"}):G==="no-result"?he=window.AdminEmpty.renderCustom({icon:"\u25CB",title:ServerI18n.t("lfNoMatchTitle"),desc:Z||ServerI18n.t("lfNoMatchDesc")}):he=window.AdminEmpty.render("messages"),he.classList.add("admin-proto-placeholder-box","admin-live-feed-empty-placeholder"),he.setAttribute("data-empty-kind","live-feed"),he}let ne=document.createElement("div");return ne.className="admin-proto-placeholder-box admin-live-feed-empty-placeholder",ne.setAttribute("data-empty-kind","live-feed"),ne.innerHTML=`<div class="admin-proto-placeholder-title">${A(G)}</div><div class="admin-proto-placeholder-body">${A(Z||"")}</div>`,ne}function i(G){let Z=G.data,ne=document.createElement("div");ne.className="admin-live-feed-row"+(G.muted?" is-muted":""),ne.dataset.id=G.id,ne.tabIndex=-1;let he=document.createElement("span");he.className="admin-live-feed-time",he.textContent=H(G.ts),ne.appendChild(he);let $e=[B[Z.integration]];Z.layout&&Z.layout.toLowerCase()!=="scroll"&&$e.push(Z.layout);let Pe=$e.filter(Boolean).join(" \xB7 ");if(Pe){let Ae=document.createElement("span");Ae.className="admin-ui-chip admin-live-feed-tag",Ae.textContent=Pe,ne.appendChild(Ae)}let Oe=document.createElement("span");Oe.className="admin-live-feed-text",Oe.textContent=x(Z.text||"",80),Oe.title=Z.text||"",ne.appendChild(Oe);let Ke=document.createElement("span");Ke.className="admin-live-feed-identity",window.AdminIdentity&&Ke.appendChild(AdminIdentity.render({nickname:Z.nickname||"",fp:"",onNicknameClick:function(Ae){!Ae||!E||(E.value=Ae,E.dispatchEvent(new Event("input",{bubbles:!0})),E.focus())}})),ne.appendChild(Ke);let Ne=document.createElement("span");if(Ne.className="admin-live-feed-actions is-hover-reveal",Z.message_id){let Ae=document.createElement("button");Ae.type="button",Ae.className="admin-ui-chip admin-live-feed-action",Ae.textContent=ServerI18n.t("lfRecallBtn"),Ae.title=ServerI18n.t("lfRecallTitle"),Ae.addEventListener("click",je=>{je.stopPropagation(),o(G)}),Ne.appendChild(Ae)}let Re=document.createElement("button");if(Re.type="button",Re.className="admin-ui-chip is-danger admin-live-feed-action",Re.textContent=ServerI18n.t("blockKeywordBtn"),Re.title=ServerI18n.t("blockKeywordTitle"),Re.addEventListener("click",Ae=>{Ae.stopPropagation(),s("keyword",Z.text,G.id)}),Ne.appendChild(Re),Z.fingerprint){let Ae=document.createElement("button");Ae.type="button",Ae.className="admin-ui-chip is-warn admin-live-feed-action",Ae.textContent=ServerI18n.t("blockFpBtn"),Ae.title=ServerI18n.t("blockFpTitle").replace("{fp}",Z.fingerprint),Ae.addEventListener("click",je=>{je.stopPropagation(),s("fingerprint",Z.fingerprint,G.id)}),Ne.appendChild(Ae)}return ne.appendChild(Ne),ne.classList.add("is-clickable"),ne.addEventListener("click",Ae=>{Ae.target.closest(".admin-live-feed-actions")||a(G)}),ne.addEventListener("keydown",Ae=>{Ae.key!=="Enter"||Ae.target.closest("button")||(Ae.preventDefault(),a(G))}),ne}function a(G){window.AdminMessageDrawer&&typeof window.AdminMessageDrawer.open=="function"&&window.AdminMessageDrawer.open(G)}async function o(G){let Z=G&&G.data&&G.data.message_id;if(!Z)return;let ne=await window.AdminModeration.recall(Z);if(!ne.ok){console.error("[LiveFeed] Recall failed:",ne.error),showToast(ServerI18n.t("lfRecallFailed"),!1);return}G.recalled=!0;let he=u(G.id);he&&he.classList.add("is-recalled"),showToast(ServerI18n.t("lfRecallDone"))}async function s(G,Z,ne){if(!(!Z||!await(G==="keyword"?window.AdminModeration.blockKeyword:window.AdminModeration.blockFingerprint).call(window.AdminModeration,Z))){if(ne){let Pe=L.find(Oe=>Oe.id===ne);Pe&&(Pe.muted=!0)}else L.forEach(Pe=>{G==="keyword"&&Pe.data.text===Z&&(Pe.muted=!0),G==="fingerprint"&&Pe.data.fingerprint===Z&&(Pe.muted=!0)});e()}}function u(G){if(!b||!G)return null;let Z=b.children;for(let ne=0;ne<Z.length;ne++)if(Z[ne].dataset&&Z[ne].dataset.id===G)return Z[ne];return null}function h(){let G=document.activeElement,Z=G&&G.closest?G.closest(".admin-live-feed-row"):null;return Z?Z.dataset.id:null}function r(G){if(!G)return;let Z=u(G);Z&&document.activeElement!==Z&&Z.focus({preventScroll:!0})}function e(){if(!b)return;let G=h(),Z=document.createDocumentFragment(),ne=L.filter(he=>k(he)&&m(he));for(let he=ne.length-1;he>=0;he--)Z.appendChild(i(ne[he]));if(b.textContent="",Z.childNodes.length===0){let he=T?d("paused"):L.length===0?d("empty"):d("no-result");b.appendChild(he)}else b.appendChild(Z);f(),r(G)}function t(G){if(!b||!k(G)||!m(G))return null;let Z=b.querySelector("[data-empty-kind='live-feed']");Z&&Z.remove();let ne=b.scrollTop<=8,he=i(G);if(ne)b.insertBefore(he,b.firstChild);else{let $e=b.scrollHeight;b.insertBefore(he,b.firstChild),b.scrollTop+=b.scrollHeight-$e,y+=1}return he}function n(){let G=L.length-200;if(G<=0)return;L.splice(0,G).forEach(ne=>{let he=u(ne.id);he&&he.remove()})}function f(){U(),V(),C()}function I(G,Z){let ne={ts:typeof Z=="number"&&Z>0?Z*1e3:Date.now(),data:G,id:G&&G.message_id?"m"+G.message_id:"e"+ ++$};if(G&&G.status==="blocked"&&(ne.muted=!0),T){D.push(ne),V(),C();return}L.push(ne),t(ne),n(),f()}function C(){let G=document.querySelector("[data-lf-jump]"),Z=document.querySelector("[data-lf-jump-n]");if(!G||!Z)return;let ne=D.length,he=ne>0?ne:y;he>0?(G.hidden=!1,Z.textContent=String(he)):G.hidden=!0}function F(){T&&oe(),y=0,b&&(b.scrollTop=0),C()}function U(){let G=document.querySelector("[data-lf-state]");G&&(G.className=T?"ui-status is-warning":"ui-status is-success",G.textContent=T?ServerI18n.t("lfAutoScrollPaused"):ServerI18n.t("lfAutoScrollOn"))}function V(){let G=document.getElementById(_)||document,Z=(ne,he)=>{let $e=G.querySelector(ne);$e&&($e.textContent=String(he))};Z("[data-cnt-all]",L.length),Z("[data-cnt-mut]",L.filter(ne=>ne.muted).length)}function oe(){if(T=!T,b&&b.setAttribute("aria-live",T?"off":"polite"),P&&(P.textContent=T?ServerI18n.t("resumeBtn"):ServerI18n.t("pauseBtn"),P.classList.toggle("is-primary",T),P.classList.toggle("is-ghost",!T)),T)V(),C();else{for(let G of D)L.push(G);D=[],L.length>200&&L.splice(0,L.length-200),y=0,e()}}function W(){let G=document.getElementById("settings-grid");if(!G)return!1;let Z=`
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
      </div>`;return G.insertAdjacentHTML("beforeend",Z),!0}let R=!1,g=null,S=0,j=1500,q=15e3,K=null,X=!1,ee=3e4,ie=null,ce=!1,me=0;function Te(){return!!(ie&&window.EventSource&&ie.readyState===window.EventSource.OPEN)}function Ie(){Te()&&Date.now()-me<ee||Le()}async function Le(){if(X){ce=!0;return}X=!0,me=Date.now();try{let G=await fetch("/admin/live-feed/recent?since="+encodeURIComponent(S),{credentials:"same-origin"});if(!G.ok)return;let Z=await G.json();if(Array.isArray(Z.entries)){for(let ne of Z.entries)if(!(!ne||!ne.data)){if(typeof ne.seq=="number"){if(ne.seq<=S)continue;S=ne.seq}I(ne.data,ne.ts)}}typeof Z.next_since=="number"&&Z.next_since>S&&(S=Z.next_since)}catch{}finally{X=!1,ce&&(ce=!1,Le())}}function Q(){let G=K&&!document.hidden&&window.EventSource;G&&!ie?(ie=new EventSource("/admin/live-feed/events"),ie.onmessage=Z=>{let ne=Number(Z.data);(!Number.isFinite(ne)||ne>S)&&Le()}):!G&&ie&&(ie.close(),ie=null)}function te(){let G=document.getElementById("admin-mobile-nav-root");return G&&getComputedStyle(G).display!=="none"}let de=null,re=!1;function pe(){return!!document.querySelector('.admin-dash-grid[data-active-leaf="queue"]')}function ue(G){let Z=document.querySelector("[data-mn-badge='pending']");Z&&(Z.textContent!==String(G)&&(Z.textContent=String(G)),Z.toggleAttribute("hidden",G===0));let ne=document.getElementById(_);if(!ne)return;let he=ne.querySelector("[data-cnt-q]");he&&he.textContent!==String(G)&&(he.textContent=String(G));let $e=ne.querySelector("[data-lf-pending-link]");$e&&$e.classList.toggle("has-pending",G>0)}async function be(){if(!(re||pe()||document.hidden||!(K||te()))){re=!0;try{let G=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!G.ok)return;let Z=await G.json(),ne=Array.isArray(Z.pending)?Z.pending.length:0;pe()||ue(ne)}catch{}finally{re=!1}}}function Ee(){if(R)return;R=!0;function G(){clearInterval(g),clearInterval(de),Q()}function Z(){clearInterval(de),!(document.hidden||!(K||te()))&&(be(),de=setInterval(be,K?5e3:8e3))}function ne($e=!1){G(),!document.hidden&&((K||$e)&&Le(),Q(),g=setInterval(Ie,K?j:q),Z())}function he($e){if(K===$e)return;let Pe=K===null;K=$e,ne(Pe)}document.addEventListener("admin-route-applied",({detail:$e})=>{he($e.route==="live")}),queueMicrotask(()=>{K===null&&he(!0)}),document.addEventListener("visibilitychange",()=>ne()),window.matchMedia?.("(max-width: 768px)")?.addEventListener?.("change",Z),window.addEventListener("beforeunload",G)}function Ce(){window.DANMU_CONFIG?.session?.logged_in&&!document.getElementById(_)&&W()&&(Fe(),e())}function Fe(){b=document.getElementById("liveFeedList"),P=document.getElementById("liveFeedPauseBtn"),E=document.getElementById("liveFeedSearch");let G=document.getElementById("liveFeedClearBtn"),Z=document.querySelectorAll(".admin-live-feed-tab");P&&P.addEventListener("click",oe),G&&G.addEventListener("click",()=>{L=[],D=[],y=0,e()});let ne=document.querySelector("[data-lf-jump-btn]");if(ne&&ne.addEventListener("click",F),b&&b.addEventListener("scroll",()=>{b.scrollTop<=8&&y>0&&(y=0,C())},{passive:!0}),Z.forEach(he=>{he.addEventListener("click",()=>{Z.forEach($e=>$e.classList.remove("is-active")),he.classList.add("is-active"),M=he.dataset.tab||"all",e()})}),E){let he=null;E.addEventListener("input",()=>{clearTimeout(he),he=setTimeout(()=>{N=E.value.trim(),e()},200)})}Ee()}function Me(G){if(!("ontouchstart"in window))return;let Z=0,ne=0,he=0,$e=null,Pe=null,Oe=!1;function Ke(Ne){if(Ne.querySelector(".admin-live-feed-row__swipe-actions"))return;let Re=Ne.dataset.id,Ae=L.find(Ve=>Ve.id===Re),je=!!(Ae&&Ae.data&&Ae.data.message_id),Ue=document.createElement("div");Ue.className="admin-live-feed-row__swipe-actions",Ue.innerHTML=`
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--mask" data-swipe-act="recall" ${je?"":"disabled"}>
          <span class="admin-live-feed-row__swipe-btn-icon">\u25CC</span>${ServerI18n.t("lfRecallBtn")}
        </button>
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--ban" data-swipe-act="ban">
          <span class="admin-live-feed-row__swipe-btn-icon">\u2298</span>${ServerI18n.t("lfSwipeBan")}
        </button>`,Ue.addEventListener("click",function(Ve){let ze=Ve.target.closest("[data-swipe-act]");if(!ze||ze.disabled)return;let Je=Ne.dataset.id,We=L.find(Qe=>Qe.id===Je);if(!We||!We.data)return;let Ye=ze.dataset.swipeAct;Ye==="ban"?We.data.fingerprint&&s("fingerprint",We.data.fingerprint,Je):Ye==="recall"&&o(We),Ne.classList.remove("is-swiped")}),Ne.appendChild(Ue)}G.addEventListener("touchstart",function(Ne){let Re=Ne.target.closest(".admin-live-feed-row");Re&&(Ne.target.closest(".admin-live-feed-row__swipe-actions")||($e=Re,Oe=!1,Z=Ne.touches[0].clientX,ne=Ne.touches[0].clientY,he=0))},{passive:!0}),G.addEventListener("touchmove",function(Ne){if(!$e||Oe)return;let Re=Ne.touches[0],Ae=Re.clientX-Z,je=Re.clientY-ne;if(Math.abs(je)>Math.abs(Ae)&&Math.abs(je)>12){Oe=!0;return}if(he=Ae,Ae<-10){Ke($e),Pe=$e,$e.classList.add("is-swiping");let Ue=Math.max(-180,Ae);$e.style.transform=`translateX(${Ue}px)`}else Ae>10&&$e.classList.contains("is-swiped")&&($e.style.transform="")},{passive:!0}),G.addEventListener("touchend",function(){$e&&($e.classList.remove("is-swiping"),$e.style.transform="",he<=-60?$e.classList.add("is-swiped"):$e.classList.remove("is-swiped"),$e=null,Pe=null,he=0)},{passive:!0})}function Be(){return b?Array.from(b.querySelectorAll(".admin-live-feed-row")):[]}function Y(){let G=Be(),Z=document.activeElement;for(let ne of G)if(ne===Z||ne.contains(Z))return ne;return null}function se(G){let Z=Be();if(!Z.length)return!1;let ne=Y(),he=ne?Z.indexOf(ne)+G:G>0?0:Z.length-1;return he=Math.max(0,Math.min(Z.length-1,he)),Z[he].focus(),Z[he].scrollIntoView({block:"nearest"}),!0}function le(G){let Z=Y();if(!Z)return!1;let ne=L.find($e=>$e.id===Z.dataset.id);if(!ne)return!1;let he=G==="keyword"?ne.data.text:ne.data.fingerprint;return he?(s(G,he,ne.id),!0):!1}window.AdminLiveFeed={updatePending:ue,getEntries:function(){return L.slice()},isVisible:function(){return!!(b&&b.offsetParent!==null)},isPaused:function(){return T},moveFocus:se,blockFocused:le,togglePause:function(){oe()}},document.addEventListener("admin-panel-rendered",Ce),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ce):Ce()})()});var jt=we(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;document.addEventListener("admin-route-mount",({detail:a})=>{if(a.route!=="system"||a.leaf!=="integrations")return;let o=document.getElementById("settings-grid");o&&!document.getElementById("sec-plugins")&&v(o)});function v(a){let o=`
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
      `;a.insertAdjacentHTML("beforeend",o);let s=document.querySelector("[data-console-filters]");s&&s.addEventListener("click",h=>{let r=h.target.closest("[data-console-filter]");r&&(s.querySelectorAll("[data-console-filter]").forEach(e=>e.classList.toggle("is-active",e===r)),B=r.dataset.consoleFilter,M())}),document.getElementById("pluginsReloadBtn").addEventListener("click",i);let u=document.getElementById("sec-plugins");u.addEventListener("toggle",()=>{u.open&&b()}),y()}let p=0,_=0,B="all",L=[],D=80;function T(a){let o=(a||"INFO").toUpperCase();return o==="ERROR"?"is-error":o==="WARN"?"is-warn":o==="DEBUG"?"is-debug":"is-info"}function N(a){let o=new Date(a*1e3),s=u=>String(u).padStart(2,"0");return`${s(o.getHours())}:${s(o.getMinutes())}:${s(o.getSeconds())}`}function M(){let a=document.getElementById("pluginsConsoleBody");if(!a)return;let o=B==="all"?L:L.filter(s=>(s.level||"INFO").toUpperCase()===B);if(o.length===0){let s=B==="all"?"Console stream becomes live when plugins emit stdout/stderr.":`No ${B} lines yet \xB7 waiting\u2026`;a.innerHTML=`
          <div class="admin-plugins-console-line">
            <span class="ts">\u2014</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${s}</span>
          </div>`;return}a.innerHTML=o.map(s=>{let u=N(s.ts),h=(s.msg||"").replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),r=(s.plugin||"\u2014").replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),e=(s.level||"INFO").toUpperCase();return`<div class="admin-plugins-console-line">
          <span class="ts">${u}</span>
          <span class="lv ${T(s.level)}">${e}</span>
          <span class="plg">${r}</span>
          <span class="msg">${h}</span>
        </div>`}).join("")}async function $(){try{let a=await fetch(`/admin/plugins/console?since=${p}`,{credentials:"same-origin"});if(!a.ok)return;let o=await a.json();if(!Array.isArray(o.events)||o.events.length===0)return;for(L.unshift(...o.events);L.length>D;)L.pop();p=o.latest_seq||p,M()}catch{}}function y(){_||(_=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById("sec-plugins")},intervalMs:5e3,tick:$}))}async function b(){let a=document.getElementById("pluginsList");if(a)try{let o=await csrfFetch("/admin/plugins/list");if(!o.ok)throw new Error(`HTTP ${o.status}`);let s=await o.json(),u=s.plugins||[];if(P(s.upload_allowed!==!1),u.length===0){a.innerHTML='<div class="admin-plugins-row admin-plugins-empty"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("noPluginsFound")+"</span></div>",E([]);return}a.innerHTML=u.map(A).join(""),w(a),E(u)}catch(o){console.error("Failed to load plugins:",o),a.innerHTML='<div class="admin-plugins-row admin-plugins-empty is-error"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("loadPluginsFailed")+"</span></div>"}}function P(a){let o=document.getElementById("pluginsUploadBtn");o&&(o.disabled=!a,o.toggleAttribute("data-upload-disabled",!a),o.textContent=ServerI18n.t(a?"pluginsUploadBtnLabel":"pluginsUploadDisabled"),a?o.removeAttribute("title"):o.title="ALLOW_PLUGIN_UPLOAD")}function E(a){let o=a.length,s=a.filter(t=>t.enabled).length,u=o-s,h=a.map(t=>t.priority).filter(t=>typeof t=="number"),r=h.length?Math.round(h.reduce((t,n)=>t+n,0)/h.length):null,e=(t,n)=>{document.querySelectorAll(`[data-plugins-stat="${t}"]`).forEach(f=>{f.textContent=n})};e("loaded",o),e("running",s),e("paused",u),e("priority",r??"\u2014"),document.querySelectorAll("[data-plugins-count]").forEach(t=>{t.textContent=o})}function A(a){let{name:o,version:s,description:u,priority:h,enabled:r,is_user:e,file:t}=a,n=`plugin-toggle-${o}`,f=k(h),I=l(h),C=H(a),F=e&&t?`<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${c(t)}"
            data-plugin-name="${c(o)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${c(o)}">\u2298</button>`:"";return`
        <div class="admin-plugins-row" data-plugin="${c(o)}">
          <span class="admin-plugins-dot ${r?"is-running":"is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${c(o)}</div>
            ${u?`<div class="desc">${c(u)}</div>`:""}
          </div>
          <span class="admin-plugins-ver">${s?"v"+c(s):"\u2014"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${f}">${h??"\u2014"}${I?" \xB7 "+I:""}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${m(C)}">${C}</span>
          <div class="admin-plugins-toggle-cell">
            ${F}
            <label class="admin-plugins-switch" for="${n}">
              <input type="checkbox" id="${n}" role="switch"
                aria-checked="${!!r}" aria-label="Toggle plugin ${c(o)}"
                class="plugin-toggle admin-plugins-switch-input"
                data-plugin-name="${c(o)}"
                ${r?"checked":""} />
              <span class="admin-plugins-switch-track">
                <span class="admin-plugins-switch-thumb"></span>
              </span>
            </label>
          </div>
        </div>
      `}async function x(a,o){if(await window.HudConfirm?.open({icon:"\u2298",titleText:ServerI18n.t("pluginsRemoveModalTitle",{name:a}),subtitle:ServerI18n.t("cfmSubUninstallPlugin"),severity:"danger",bodyText:ServerI18n.t("pluginsRemoveBody",{filename:o}),confirmLabel:ServerI18n.t("pluginsRemoveConfirm")}))try{let u=await csrfFetch("/admin/plugins/uninstall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:o})}),h=await u.json().catch(()=>({}));if(!u.ok){showToast(h.error||ServerI18n.t("pluginsToastRemoveFailed",{status:u.status}),!1);return}showToast(ServerI18n.t("pluginsToastRemoved",{name:a}),!0),await b()}catch(u){showToast(ServerI18n.t("pluginsToastNetError",{msg:u.message||""}),!1)}}function H(a){let o=a.file||a.path||a.source||"";if(typeof o=="string"){if(o.endsWith(".py"))return"PY";if(o.endsWith(".js"))return"JS"}return(a.language||"PY").toUpperCase()}function k(a){return a==null?"is-muted":a<=10?"is-danger":a<=50?"is-warn":"is-cyan"}function m(a){return a==="JS"?"is-cyan":a==="PY"?"is-warn":"is-muted"}function l(a){return a==null?"":a<=10?"CRITICAL":a<=50?"HIGH":"NORMAL"}function w(a){a.querySelectorAll(".plugin-toggle").forEach(o=>{o.addEventListener("change",async function(){let s=this.dataset.pluginName,u=this.checked;await d(s,u,this)})}),a.querySelectorAll(".plugin-uninstall").forEach(o=>{o.addEventListener("click",function(){x(this.dataset.pluginName,this.dataset.pluginFilename)})})}async function d(a,o,s){let u=o?"/admin/plugins/enable":"/admin/plugins/disable";try{let h=await csrfFetch(u,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a})});if(!h.ok){let r=await h.json().catch(()=>({}));throw new Error(r.error||`HTTP ${h.status}`)}showToast(o?ServerI18n.t("pluginEnabled").replace("{name}",a):ServerI18n.t("pluginDisabled").replace("{name}",a),!0)}catch(h){console.error(`Failed to ${o?"enable":"disable"} plugin:`,h),showToast(h.message||ServerI18n.t("operationFailed"),!1),s&&(s.checked=!o)}}async function i(){let a=document.getElementById("pluginsReloadBtn");a&&(a.disabled=!0);try{let o=await csrfFetch("/admin/plugins/reload",{method:"POST"});if(!o.ok){let s=await o.json().catch(()=>({}));throw new Error(s.error||`HTTP ${o.status}`)}showToast(ServerI18n.t("pluginsReloaded"),!0),await b()}catch(o){console.error("Failed to reload plugins:",o),showToast(o.message||ServerI18n.t("reloadFailed"),!1)}finally{a&&(a.disabled=!1)}}})})()});var Ut=we(()=>{(function(){"use strict";let c=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},v={"messages.read":"pluginsUploadPermMessagesRead","messages.block":"pluginsUploadPermMessagesBlock","filters.add":"pluginsUploadPermFiltersAdd","session.read":"pluginsUploadPermSessionRead","overlay.write":"pluginsUploadPermOverlayWrite"},p=null,_=null;function B(){return p||(p=document.createElement("div"),p.className="admin-pu-backdrop",p.hidden=!0,p.innerHTML=`
      <div class="admin-pu-modal" role="dialog" aria-label="${ServerI18n.t("pluginsUploadTitle")}">
        <header class="admin-pu-head">
          <span class="admin-ui-monolabel" style="color: var(--color-ink-accent)">${ServerI18n.t("pluginsUploadTitle")}</span>
          <button type="button" class="admin-pu-close" aria-label="${ServerI18n.t("pluginsUploadCloseAriaLabel")}" data-pu-close>${window.AdminUtils.closeIcon}</button>
        </header>
        <nav class="admin-pu-steps" data-pu-steps aria-label="${ServerI18n.t("pluginsUploadProgressAriaLabel")}"></nav>
        <div class="admin-pu-body" data-pu-body></div>
      </div>`,document.body.appendChild(p),p.addEventListener("click",i=>{(i.target.matches("[data-pu-close]")||i.target===p)&&d()}),p)}function L(i){return[ServerI18n.t("pluginsUploadStepPick"),ServerI18n.t("pluginsUploadStepValidate"),ServerI18n.t("pluginsUploadStepConfirm"),ServerI18n.t("pluginsUploadStepInstall")].map((o,s)=>{let u=s+1,h=u<i,e=h?"is-done":u===i?"is-active":"";return(s>0?`<span class="admin-pu-step-line ${h?"is-done":""}"></span>`:"")+`<div class="admin-pu-step ${e}">
          <span class="circle">${h?"\u2713":u}</span>
          <span class="label">${o}</span>
        </div>`}).join("")}function D(i,a){_.step=i;let o=p.querySelector("[data-pu-steps]");o&&(o.innerHTML=L(i));let s=p.querySelector("[data-pu-body]");s&&(s.innerHTML=a)}function T(i){let a=i==="error-type"?ServerI18n.t("pluginsUploadErrorType"):i==="error-size"?ServerI18n.t("pluginsUploadErrorSize"):i==="error-multi"?ServerI18n.t("pluginsUploadErrorMulti"):i==="dragover"?ServerI18n.t("pluginsUploadDragoverMsg"):ServerI18n.t("pluginsUploadDropzoneMsg"),o=(i||"").startsWith("error")?"\u2715":i==="dragover"?"\u2193":"\u2191";return`
      <div class="admin-pu-step1">
        <div class="admin-pu-dropzone ${(i||"").startsWith("error")?"is-error":i==="dragover"?"is-over":""}" data-pu-dropzone>
          <div class="admin-pu-dropzone-icon">${o}</div>
          <div class="admin-pu-dropzone-msg">${c(a)}</div>
          <div class="admin-pu-dropzone-hint">${ServerI18n.t("pluginsUploadDropzoneHint")}</div>
          <input type="file" accept=".py" data-pu-file hidden />
        </div>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-close>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-primary admin-pu-btn" data-pu-browse>${ServerI18n.t("pluginsUploadBrowseFile")}</button>
        </footer>
      </div>`}function N(){let i=p.querySelector("[data-pu-dropzone]"),a=p.querySelector("[data-pu-file]"),o=p.querySelector("[data-pu-browse]");o&&o.addEventListener("click",()=>a&&a.click()),a&&a.addEventListener("change",()=>{a.files&&a.files[0]&&M(a.files[0])}),i&&(i.addEventListener("click",()=>a&&a.click()),i.addEventListener("dragover",s=>{s.preventDefault(),i.classList.add("is-over")}),i.addEventListener("dragleave",()=>i.classList.remove("is-over")),i.addEventListener("drop",s=>{s.preventDefault(),i.classList.remove("is-over");let u=s.dataTransfer&&s.dataTransfer.files;if(!(!u||u.length===0)){if(u.length>1){D(1,T("error-multi")),N();return}M(u[0])}}))}function M(i){if(!i.name.match(/\.py$/i)){D(1,T("error-type")),N();return}if(i.size>256*1024){D(1,T("error-size")),N();return}_.file=i,D(2,$(i.name)),y(i)}function $(i){return`
      <div class="admin-pu-step2-loading">
        <div class="admin-pu-spinner"></div>
        <div class="admin-pu-loading-msg">${ServerI18n.t("pluginsUploadAnalyzing")}</div>
        <div class="admin-pu-loading-hint">${c(i)}</div>
      </div>`}async function y(i){try{let a=new FormData;a.append("file",i);let o=await window.csrfFetch("/admin/plugins/upload?dry_run=true",{method:"POST",body:a}),s=await o.json().catch(()=>({}));if(!o.ok&&!s.validation){window.showToast?.(s.error||ServerI18n.t("pluginsUploadToastUploadFailed",{status:o.status}),!1),D(1,T()),N();return}_.manifest=s.manifest||{},_.validation=s.validation||{},_.filename=s.filename||i.name,b(_)}catch(a){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:a.message||""}),!1),D(1,T()),N()}}function b(i){let a=i.manifest||{},o=i.validation||{},s="";if(!o.syntax_ok)s=P(o.syntax_err,i);else if(Object.keys(a).length===0)s=E(i);else{let u=(o.deps||[]).some(h=>h.status==="missing");s=H(a,o,i,u)}D(2,`<div class="admin-pu-step2">${s}</div>`),k()}function P(i,a){let o=i&&i.line?i.line:"?",s=i&&i.msg?i.msg:"syntax error";return`
      <div class="admin-pu-syntax-card">
        <div class="admin-pu-syntax-head">
          <span class="dot"></span>
          <span>SyntaxError \xB7 Line ${o}</span>
        </div>
        <pre class="admin-pu-syntax-body">${c(`>>> ${a.filename}
${s}`)}</pre>
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="admin-ui-action admin-pu-btn" disabled>${ServerI18n.t("pluginsUploadCannotContinue")}</button>
      </footer>`}function E(i){return`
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
      </footer>`}function A(i){return i==null?"is-muted":i<=10?"is-danger":i<=50?"is-warn":"is-cyan"}function x(i){if(i==null)return'<span class="admin-ui-pill admin-pu-pill is-muted">\u2014</span>';let a=A(i),o=i<=10?"CRITICAL":i<=50?"HIGH":"NORMAL";return`<span class="admin-ui-pill admin-pu-pill ${a}">${i} \xB7 ${o}</span>`}function H(i,a,o,s){let u=i.name||o.filename.replace(/\.(py|js)$/i,""),h=i.version?`v${c(i.version)}`:"\u2014",r=i.author?`@${c(i.author.replace(/^@/,""))}`:"\u2014",e=i.description||ServerI18n.t("pluginsUploadNoDescription"),t="PY",n="is-warn",f=Array.isArray(i.permissions)?i.permissions:[],I=Object.keys(v).map(oe=>{let W=f.includes(oe);return`
        <div class="admin-pu-perm-row ${W?"is-req":"is-not"}">
          <span class="dot">${W?"\u25CF":"\u25CB"}</span>
          <span class="key">${c(oe)}</span>
          <span class="label">${c(ServerI18n.t(v[oe]))}</span>
        </div>`}).join(""),C=a.deps||[],F=C.map(oe=>{let W=oe.status==="ok"?"is-ok":oe.status==="warn"?"is-warn":"is-err",R=oe.status==="ok"?"\u2713":oe.status==="warn"?"\u26A0":"\u2717";return`
        <div class="admin-pu-dep-row ${W}">
          <span class="dot">${R}</span>
          <span class="name">${c(oe.name)}</span>
          <span class="note">${c(oe.note||"")}</span>
        </div>`}).join(""),U=a.duplicate_name?`
      <div class="admin-pu-dup-banner">
        ${ServerI18n.t("pluginsUploadDupWarning",{name:`<span class="mono">${c(u)}</span>`})}
      </div>`:"",V=C.length===0?"":`
      <section class="admin-pu-section">
        <span class="admin-ui-monolabel">${ServerI18n.t("mlDependencies")}</span>
        <div class="admin-pu-dep-list">${F}</div>
      </section>`;return`
      ${U}
      <div class="admin-pu-manifest-card">
        <div class="admin-pu-manifest-head">
          <span class="name">${c(u)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${h}</span>
          <span class="author">${r}</span>
          <span class="admin-ui-pill admin-pu-pill ${n}" style="margin-left:auto">${t}</span>
        </div>
        <div class="admin-pu-manifest-desc">${c(e)}</div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPriority")}</span>
          ${x(i.priority)}
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPermissions")}</span>
          <div class="admin-pu-perm-list">${I}</div>
        </section>
        ${V}
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="${s?"admin-ui-action admin-pu-btn":"admin-ui-action is-warn admin-pu-btn"}" ${s?"disabled":""} data-pu-confirm>${s?ServerI18n.t("pluginsUploadFixDeps"):ServerI18n.t("pluginsUploadContinueInstall")}</button>
      </footer>`}function k(){let i=p.querySelector("[data-pu-back]");i&&i.addEventListener("click",()=>{_.file=null,_.manifest=null,_.validation=null,D(1,T()),N()});let a=p.querySelector("[data-pu-confirm]");a&&a.addEventListener("click",()=>m());let o=p.querySelector("[data-pu-no-manifest-ack]");o&&a&&o.addEventListener("change",()=>{a.disabled=!o.checked})}function m(){let i=_.manifest||{},a=i.name||(_.filename||"").replace(/\.(py|js)$/i,""),o=i.version?`v${c(i.version)}`:"\u2014",s=Array.isArray(i.permissions)?i.permissions:[],u=s.length===0?`<div class="admin-pu-confirm-empty">${ServerI18n.t("pluginsUploadNoPermsDeclared")}</div>`:s.map(e=>`<div class="admin-pu-confirm-perm">\u25CF <span class="mono">${c(e)}</span></div>`).join("");D(3,`
      <div class="admin-pu-confirm">
        <div class="admin-pu-confirm-icon">\u26A0</div>
        <div class="admin-pu-confirm-title">${ServerI18n.t("pluginsUploadConfirmTitle")}</div>
        <div class="admin-pu-confirm-hint">${ServerI18n.t("pluginsUploadConfirmHint")}</div>
        <div class="admin-pu-confirm-target">
          <span class="name">${c(a)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${o}</span>
        </div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadWillAccess")}</span>
          <div class="admin-pu-confirm-perms">${u}</div>
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadInstallSteps")}</span>
          <ol class="admin-pu-confirm-steps">
            <li>${ServerI18n.t("pluginsUploadStepWrite",{path:`server/user_plugins/${c(_.filename||"")}`})}</li>
            <li>${ServerI18n.t("pluginsUploadStepHotReload")}</li>
            <li>${ServerI18n.t("pluginsUploadStepDefaultEnable",{priority:i.priority!=null?i.priority:100})}</li>
          </ol>
        </section>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-warn admin-pu-btn" data-pu-install>${ServerI18n.t("pluginsUploadConfirmInstall")}</button>
        </footer>
      </div>`);let h=p.querySelector("[data-pu-install]");h&&h.addEventListener("click",l);let r=p.querySelector("[data-pu-back]");r&&r.addEventListener("click",()=>b(_))}async function l(){D(4,`
      <div class="admin-pu-installing">
        <div class="admin-pu-spinner is-large"></div>
        <div class="admin-pu-installing-title">${ServerI18n.t("pluginsUploadInstalling")}</div>
        <div class="admin-pu-installing-progress" data-pu-progress>${ServerI18n.t("pluginsUploadProgressSteps")}</div>
        <div class="admin-pu-installing-hint">${ServerI18n.t("pluginsUploadDontClose")}</div>
      </div>`);try{let i=new FormData;i.append("file",_.file);let a=await window.csrfFetch("/admin/plugins/upload",{method:"POST",body:i}),o=await a.json().catch(()=>({}));if(!a.ok){window.showToast?.(o.error||ServerI18n.t("pluginsUploadToastInstallFailed",{status:a.status}),!1),b(_);return}window.showToast?.(ServerI18n.t("pluginsUploadToastInstalled",{name:o.name||_.filename}),!0),d();let s=document.getElementById("pluginsReloadBtn");s&&s.click()}catch(i){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:i.message||""}),!1),b(_)}}function w(){B(),_={step:1,file:null,manifest:null,validation:null,filename:null},D(1,T()),N(),p.hidden=!1,document.body.classList.add("admin-pu-open")}function d(){p&&(p.hidden=!0,document.body.classList.remove("admin-pu-open"),_=null)}window.AdminPluginUpload={open:w,close:d},document.addEventListener("click",i=>{let a=i.target.closest("#pluginsUploadBtn");a&&!a.disabled&&(i.preventDefault(),w())})})()});var Kt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v="sec-webhooks",p=12e3,_=[{slug:"on_danmu",labelKey:"webhooksEvtOnDanmu"},{slug:"on_danmu_blocked",labelKey:"webhooksEvtOnDanmuBlocked"},{slug:"on_poll_create",labelKey:"webhooksEvtOnPollCreate"},{slug:"on_poll_vote",labelKey:"webhooksEvtOnPollVote"},{slug:"on_poll_end",labelKey:"webhooksEvtOnPollEnd"},{slug:"on_session_start",labelKey:"webhooksEvtOnSessionStart"},{slug:"on_session_end",labelKey:"webhooksEvtOnSessionEnd"},{slug:"on_overlay_clear",labelKey:"webhooksEvtOnOverlayClear"},{slug:"on_audit_alert",labelKey:"webhooksEvtOnAuditAlert"},{slug:"on_plugin_change",labelKey:"webhooksEvtOnPluginChange"}];function B(u,h){return u?u.length>h?u.slice(0,h)+"\u2026":u:""}function L(u){if(!u)return"\u2014";try{let h=new Date(u),r=Math.max(0,(Date.now()-h.getTime())/1e3);return r<60?ServerI18n.t("webhooksTimeAgoSeconds",{n:Math.floor(r)}):r<3600?ServerI18n.t("webhooksTimeAgoMinutes",{n:Math.floor(r/60)}):r<86400?ServerI18n.t("webhooksTimeAgoHours",{n:Math.floor(r/3600)}):ServerI18n.t("webhooksTimeAgoDays",{n:Math.floor(r/86400)})}catch{return"\u2014"}}function D(u){if(!u)return"\u2014";try{return new URL(u).hostname}catch{return B(u,30)}}function T(u){return u==="active"?"is-success":u==="degraded"?"is-warn":"is-muted"}let N={hooks:[],deliveries:[],stats:null,selectedHookId:null,deliveryFilter:"all",pollTimer:0,eventCatalog:_,eventCatalogLoaded:!1};function M(){let u=document.getElementById("settings-grid");!u||document.getElementById(v)||(u.insertAdjacentHTML("beforeend",`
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
    `),$())}function $(){let u=document.getElementById(v);if(!u)return;let h=document.getElementById("wh-register-form");h&&h.addEventListener("submit",async e=>{e.preventDefault();let t=document.getElementById("wh-url").value.trim();if(!t)return;let n=Array.from(h.querySelectorAll('input[name="wh-event"]:checked')).map(F=>F.value);if(n.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let f=document.getElementById("wh-format").value,I=document.getElementById("wh-secret").value.trim(),C={url:t,events:n,format:f};I&&(C.secret=I);try{let F=await csrfFetch("/admin/webhooks/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(C)}),U=await F.json();F.ok&&U.hook_id?(showToast(ServerI18n.t("webhookRegistered")),h.reset(),x(),h.hidden=!0,await y()):showToast(U.error||ServerI18n.t("registrationFailed"),!1)}catch(F){console.error("Webhook register error:",F),showToast(ServerI18n.t("registrationFailed"),!1)}});async function r(e){let t=u.querySelector("[data-wh-try-result]"),n=document.getElementById("wh-url").value.trim(),f=Array.from(h.querySelectorAll('input[name="wh-event"]:checked')).map(F=>F.value);if(!n){document.getElementById("wh-url").focus();return}if(f.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let I={url:n,events:f,format:document.getElementById("wh-format").value},C=document.getElementById("wh-secret").value.trim();C&&(I.secret=C),e.disabled=!0,t.hidden=!1,t.dataset.state="pending",t.textContent=ServerI18n.t("webhooksTrySending");try{let F=await csrfFetch("/admin/webhooks/try",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(I)}),U=await F.json().catch(()=>({}));if(F.ok&&U.ok)t.dataset.state="ok",t.textContent=ServerI18n.t("webhooksTryOk",{status:U.status});else{t.dataset.state="fail";let V=U.error==="Validation failed"?ServerI18n.t("webhooksTryInvalid"):U.error||"";t.textContent=ServerI18n.t("webhooksTryFail",{reason:V})}}catch(F){t.dataset.state="fail",t.textContent=ServerI18n.t("webhooksTryFail",{reason:String(F&&F.message||F)})}finally{e.disabled=!1}}u.addEventListener("click",e=>{if(e.target.closest("[data-wh-action='show-add']")){h&&(h.hidden=!1);return}if(e.target.closest("[data-wh-action='hide-add']")){h&&(h.hidden=!0);return}let f=e.target.closest("[data-wh-action='try']");if(f){r(f);return}let I=e.target.closest("[data-wh-log-filter]");if(I){N.deliveryFilter=I.dataset.whLogFilter,u.querySelectorAll("[data-wh-log-filter]").forEach(g=>{g.classList.toggle("is-active",g.dataset.whLogFilter===N.deliveryFilter)}),w();return}let C=e.target.closest("[data-wh-action='test']");if(C){e.stopPropagation(),a(C.dataset.whHookId);return}let F=e.target.closest("[data-wh-action='settings']");if(F){e.stopPropagation(),d(F.dataset.whHookId);return}if(e.target.closest("[data-wh-action='close-detail']")){N.selectedHookId=null,i(),m();return}let V=e.target.closest("[data-wh-action='detail-ping']");if(V){a(V.dataset.whHookId);return}let oe=e.target.closest("[data-wh-action='detail-toggle']");if(oe){o(oe.dataset.whHookId,oe.dataset.whNextEnabled==="1");return}let W=e.target.closest("[data-wh-action='detail-delete']");if(W){s(W.dataset.whHookId);return}let R=e.target.closest("[data-wh-hook-row]");if(R&&!e.target.closest("button")){d(R.dataset.whHookId);return}}),N.stopPoll||(N.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(v)},intervalMs:p,tick:y}))}async function y(){await E(),await Promise.all([b(),P()]),H(),m(),w(),i()}async function b(){try{let h=await(await csrfFetch("/admin/webhooks/list")).json();N.hooks=Array.isArray(h.webhooks)?h.webhooks:[]}catch{N.hooks=[]}}async function P(){try{let u=await fetch("/admin/webhooks/deliveries?limit=50",{credentials:"same-origin"});if(!u.ok)return;let h=await u.json();N.deliveries=Array.isArray(h.deliveries)?h.deliveries:[],N.stats=h.stats||null}catch{}}async function E(){if(!N.eventCatalogLoaded)try{let u=await fetch("/admin/webhooks/events",{credentials:"same-origin"});if(u.ok){let h=await u.json(),r=Array.isArray(h.events)?h.events:[];r.length&&(N.eventCatalog=r)}}catch{}finally{N.eventCatalogLoaded=!0,x()}}function A(u){let h=u&&u.slug?String(u.slug):"";if(u&&u.labelKey){let f=ServerI18n.t(u.labelKey);return{slug:h,label:f?f+" \xB7 "+h:h,title:f}}let r=u&&u.zh?String(u.zh):"",e=u&&u.en?String(u.en):"",t=window.ServerI18n&&ServerI18n.currentLang||"zh",n=(u&&u[t]?String(u[t]):"")||e||r;return{slug:h,label:n?n+" \xB7 "+h:h,title:r&&e?r+" \xB7 "+e:r||e}}function x(){let u=document.querySelector("[data-wh-register-events]");u&&(u.innerHTML=N.eventCatalog.map(function(h){let r=A(h);if(!r.slug)return"";let e=r.slug==="on_danmu"?" checked":"";return'<label title="'+c(r.title)+'"><input type="checkbox" name="wh-event" value="'+c(r.slug)+'"'+e+" /> "+c(r.label)+"</label>"}).join(""))}function H(){let u=document.querySelector("[data-wh-stats]");if(!u)return;let h=N.stats||{endpoints_enabled:0,endpoints_total:0,deliveries_24h:0,failed_pending_retry:0,dropped_24h:0};u.innerHTML=`
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatEnabledLabel")}</div>
        <div class="v">${h.endpoints_enabled} / ${h.endpoints_total}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDeliveries24hLabel")}</div>
        <div class="v" style="color: var(--color-ink-success)">${h.deliveries_24h.toLocaleString?h.deliveries_24h.toLocaleString():h.deliveries_24h}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatFailedLabel")}</div>
        <div class="v" style="color:${h.failed_pending_retry>0?"var(--hud-amber)":"var(--color-text-secondary)"}">${h.failed_pending_retry}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDroppedLabel",{n:k()})}</div>
        <div class="v" style="color:${h.dropped_24h>0?"var(--hud-crimson)":"var(--color-text-secondary)"}">${h.dropped_24h}</div>
      </div>`}function k(){return N.hooks.length&&N.hooks[0].retry_count||3}function m(){let u=document.getElementById("wh-list"),h=document.querySelector("[data-wh-count]");if(u){if(h&&(h.textContent=String(N.hooks.length)),N.hooks.length===0){u.innerHTML="";let r=window.AdminEmpty.renderCustom({icon:"\u21CC",title:ServerI18n.t("webhooksEmptyTitle"),desc:ServerI18n.t("webhooksEmptyDesc"),actionLabel:ServerI18n.t("webhooksEmptyActionLabel"),action:()=>{let e=document.getElementById("wh-register-form");e&&(e.hidden=!1),document.getElementById("wh-url")?.focus()}});r.dataset.emptyKind="webhooks",u.appendChild(r);return}u.innerHTML=N.hooks.map(l).join("")}}function l(u){let h=c(u.id||""),r=Number(u.success_count)||0,e=Number(u.fail_count)||0,t=r+e,n=t>0?Math.round(r/t*1e3)/10:100,f=u.enabled!==!1,I=Number(u.last_status)||null,C=f?I&&I>=400||u.last_error?"degraded":"active":"paused",F=C==="active"?"var(--hud-lime)":C==="degraded"?"var(--hud-amber)":"var(--color-text-secondary)",U=C==="active"?"ACTIVE":C==="degraded"?"DEGRADED":"PAUSED",V=N.selectedHookId===u.id?" is-selected":"",oe=T(C),W=(u.events||[]).map(function(g){return'<span class="admin-ui-pill admin-wh-evt-chip">'+c(g)+"</span>"}).join(""),R=u.last_error?'<div class="admin-wh-card-warn">\u26A0 '+c(B(u.last_error,90))+"</div>":"";return`
      <article class="admin-wh-card${V}" data-wh-hook-row data-wh-hook-id="${h}">
        <div class="admin-wh-card-head">
          <span class="dot" style="background:${F};box-shadow:${f?"0 0 6px "+F:"none"}"></span>
          <span class="name">${c(D(u.url))}</span>
          <span class="admin-ui-pill admin-wh-status-pill ${oe}">${U}</span>
          <span class="last">last \xB7 ${c(L(u.last_delivery_at))}</span>
        </div>
        <div class="admin-wh-card-url">${c(u.url)}</div>
        <div class="admin-wh-card-events">${W}</div>
        ${R}
        <div class="admin-wh-card-foot">
          <div class="admin-wh-card-rate">
            <span class="lbl">${ServerI18n.t("whSuccessRate")}</span>
            <div class="bar"><div class="fill" style="width:${n}%;background:${F}"></div></div>
            <span class="pct" style="color:${F}">${n}%</span>
          </div>
          <span class="counter ok">\u2713 ${r.toLocaleString()}</span>
          <span class="counter ${e>0?"fail":"fail-zero"}">\u2717 ${e}</span>
          <button type="button" class="admin-ui-action admin-wh-card-btn" data-wh-action="test" data-wh-hook-id="${h}">${ServerI18n.t("webhooksCardTestBtn")}</button>
          <button type="button" class="admin-ui-action is-primary admin-wh-card-btn" data-wh-action="settings" data-wh-hook-id="${h}">${ServerI18n.t("webhooksCardSettingsBtn")}</button>
        </div>
      </article>`}function w(){let u=document.getElementById("wh-log-list");if(!u)return;let h=N.deliveries.filter(function(r){return N.deliveryFilter==="all"?!0:N.deliveryFilter==="failed"?!r.ok:N.deliveryFilter==="2xx"?r.code&&r.code>=200&&r.code<300:N.deliveryFilter==="5xx"?r.code&&r.code>=500:!0});if(h.length===0){u.innerHTML=`<div class="admin-wh-empty">${ServerI18n.t("webhooksLogEmpty")}</div>`;return}u.innerHTML=h.map(function(r){let e=r.ts?new Date(r.ts).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014",t=r.code?String(r.code):"\u2014",n=r.ok?"var(--hud-lime)":"var(--hud-crimson)",f=r.duration_ms?r.duration_ms>=1e3?(r.duration_ms/1e3).toFixed(1)+"s":r.duration_ms+"ms":"\u2014",I=r.ok?"var(--color-text-strong)":"var(--hud-amber)",C=c(D(r.hook_url||"")),F=(r.retries||0)===0?"\u2014":"\xD7"+r.retries,U=(r.retries||0)>0?"var(--hud-amber)":"var(--color-text-muted)";return`
        <div class="admin-wh-log-row${r.dropped?" is-dropped":""}">
          <span class="time">${c(e)}</span>
          <span class="code" style="color:${n};border-color:${n}55;background:${n}15;">${t}</span>
          <span class="dur" style="color:${I}">${c(f)}</span>
          <span class="ep">${C}</span>
          <span class="evt">${c(r.event||"")}</span>
          <span class="retry" style="color:${U}">${F}</span>
        </div>`}).join("")}function d(u){N.selectedHookId=u,m(),i()}function i(){let u=document.querySelector("[data-wh-detail]");if(!u)return;let h=N.hooks.find(function(C){return C.id===N.selectedHookId});if(!h){u.hidden=!0,u.innerHTML="";return}u.hidden=!1;let r=h.enabled!==!1,e=Number(h.last_status)||null,t=r?e&&e>=400||h.last_error?"var(--hud-amber)":"var(--hud-lime)":"var(--color-text-secondary)",n=new Set(h.events||[]),f=N.eventCatalog.map(function(C){let F=A(C),U=n.has(F.slug);return'<label class="admin-ui-chip admin-wh-detail-evt '+(U?"is-active is-on":"")+'" title="'+c(F.title)+'"><span aria-hidden="true">'+(U?"\u2713":"\u25CB")+"</span><span>"+c(F.label)+"</span></label>"}).join(""),I={event:h.events&&h.events[0]||"on_danmu",ts:Math.floor(Date.now()/1e3),hook_id:h.id,data:{text:ServerI18n.t("webhooksSamplePayloadText"),color:"#ffffff",size:50}};u.innerHTML='<div class="admin-wh-detail-head"><span class="dot" style="background:'+t+";box-shadow:0 0 6px "+t+'"></span><span class="name">'+c(D(h.url))+'</span><span class="admin-ui-spacer" aria-hidden="true"></span><button type="button" class="admin-ui-action admin-wh-detail-close" data-wh-action="close-detail" aria-label="'+ServerI18n.t("webhooksCloseAriaLabel")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("webhooksEventSubscriptionsLabel")+'</div><div class="admin-wh-detail-events">'+f+'</div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whRetryPolicy")+'</div><div class="admin-wh-detail-policy"><div><span class="k">Max retries</span><span class="v">'+(h.retry_count!=null?h.retry_count:3)+'</span></div><div><span class="k">Backoff</span><span class="v">exponential \xB7 1s \u2192 2s \u2192 4s</span></div><div><span class="k">Timeout</span><span class="v">5,000 ms</span></div><div><span class="k">HMAC sign</span><span class="v" style="color: var(--color-ink-success)">'+(h.secret?"SHA-256 \xB7 X-Webhook-Signature":ServerI18n.t("webhooksSecretNotSet"))+'</span></div></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whPayloadSample")+'</div><pre class="admin-wh-detail-payload">'+c(JSON.stringify(I,null,2))+'</pre><div class="admin-wh-detail-actions"><button type="button" class="admin-ui-action is-primary admin-wh-detail-action" data-wh-action="detail-ping" data-wh-hook-id="'+c(h.id)+'">'+ServerI18n.t("webhooksDetailPingBtn")+'</button><button type="button" class="admin-ui-action is-warn admin-wh-detail-action" data-wh-action="detail-toggle" data-wh-hook-id="'+c(h.id)+'" data-wh-next-enabled="'+(r?"0":"1")+'">'+(r?ServerI18n.t("webhooksDetailPauseBtn"):ServerI18n.t("webhooksDetailEnableBtn"))+'</button><button type="button" class="admin-ui-action is-danger admin-wh-detail-action" data-wh-action="detail-delete" data-wh-hook-id="'+c(h.id)+'">'+ServerI18n.t("webhooksDetailDeleteBtn")+"</button></div>"}async function a(u){if(u)try{let h=await csrfFetch("/admin/webhooks/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:u})}),r=await h.json();h.ok?showToast(ServerI18n.t("testPayloadSent")):showToast(r.error||ServerI18n.t("testFailed"),!1),setTimeout(y,1500)}catch(h){console.error("Webhook test error:",h),showToast(ServerI18n.t("testFailed"),!1)}}async function o(u,h){if(u)try{let r=await csrfFetch("/admin/webhooks/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:u,enabled:h})}),e=await r.json();if(!r.ok){showToast(e.error||ServerI18n.t("webhooksToggleFailed"),!1);return}let t=N.hooks.find(function(n){return n.id===u});t&&(t.enabled=e.enabled),showToast(e.enabled?ServerI18n.t("webhooksEnabledToast"):ServerI18n.t("webhooksPausedToast")),H(),m(),i()}catch(r){console.error("Webhook toggle error:",r),showToast(ServerI18n.t("webhooksToggleFailed"),!1)}}async function s(u){if(!(!u||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("webhooksDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteWebhook"),severity:"danger",body:ServerI18n.t("deleteWebhookConfirm"),confirmLabel:ServerI18n.t("webhooksConfirmDeleteLabel")})))try{let r=await csrfFetch("/admin/webhooks/unregister",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:u})}),e=await r.json();r.ok?(showToast(ServerI18n.t("webhookDeleted")),N.selectedHookId===u&&(N.selectedHookId=null),y()):showToast(e.error||ServerI18n.t("deleteFailed"),!1)}catch(r){console.error("Webhook delete error:",r),showToast(ServerI18n.t("deleteFailed"),!1)}}document.addEventListener("admin-route-mount",({detail:u})=>{u.route==="system"&&u.leaf==="integrations"&&M()})})()});var Wt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v="sec-sounds",p=null,_=[],B=[];async function L(){try{let l=await window.csrfFetch("/admin/sounds/list",{method:"GET"});if(!l.ok)throw new Error(await l.text());let w=await l.json();_=w.sounds||[],B=w.rules||[],window.AdminTabs?.setTabCount?.("assets","sounds",_.length||"")}catch(l){console.error("Failed to fetch sounds:",l),window.showToast(ServerI18n.t("loadSoundsFailed"),!1),_=[],B=[]}}async function D(l,w){let d=new FormData;d.append("file",l),d.append("name",w);let i=await window.csrfFetch("/admin/sounds/upload",{method:"POST",body:d}),a=await i.json();if(!i.ok)throw new Error(a.error||"Upload failed");return a}async function T(l){let w=await window.csrfFetch("/admin/sounds/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:l})}),d=await w.json();if(!w.ok)throw new Error(d.error||"Delete failed");return d}async function N(l){let w=await window.csrfFetch("/admin/sounds/rules/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(l)}),d=await w.json();if(!w.ok)throw new Error(d.error||"Failed to add rule");return d}async function M(l){let w=await window.csrfFetch("/admin/sounds/rules/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:l})}),d=await w.json();if(!w.ok)throw new Error(d.error||"Failed to delete rule");return d}function $(){let l=document.getElementById("soundsList");if(l){if(_.length===0){l.innerHTML="";var w=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundsUploaded"),desc:ServerI18n.t("soundsEmptyDesc")});w.dataset.emptyKind="sounds",w.style.gridColumn="1 / -1",l.appendChild(w);return}l.innerHTML=_.map(function(i){var a=c(i.name),o=Math.round((i.volume!=null?i.volume:1)*100);return'<div class="admin-sounds-tile" data-sound-name="'+c(i.name)+'"><div class="name" title="'+a+'">'+a+'</div><div class="admin-sounds-tile-volume" style="display:flex;align-items:center;gap:6px;margin-top:6px"><span class="admin-ui-monolabel" style="font-size:11px">'+ServerI18n.t("mlVolume")+'</span><input type="range" class="sound-volume-slider" data-name="'+c(i.name)+'" min="0" max="100" step="1" value="'+o+'" style="flex:1;min-width:80px;max-width:120px;accent-color:var(--color-primary)" /><span class="admin-ui-monolabel sound-volume-label" data-name="'+c(i.name)+'" style="min-width:32px;text-align:right">'+o+'%</span></div><div class="actions" style="margin-top:6px"><button type="button" class="admin-ui-chip is-active sound-play-btn" data-name="'+c(i.name)+'">'+c(ServerI18n.t("previewBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sound-delete-btn" data-name="'+c(i.name)+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}).join(""),l.querySelectorAll(".sound-play-btn").forEach(function(i){i.addEventListener("click",function(){var a=i.dataset.name,o=_.find(function(s){return s.name===a});o&&(p&&(p.pause(),p=null),p=new Audio(o.url),p.volume=.5,p.play().catch(function(s){console.warn("Audio preview failed:",s)}))})}),l.querySelectorAll(".sound-delete-btn").forEach(function(i){i.addEventListener("click",async function(){var a=i.dataset.name;if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("soundsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSound"),severity:"danger",bodyText:ServerI18n.t("deleteSoundConfirm").replace("{name}",a),confirmLabel:ServerI18n.t("soundsDeleteConfirm")}))try{await T(a),window.showToast(ServerI18n.t("soundDeleted").replace("{name}",a),!0),await L(),$(),b()}catch(s){window.showToast(s.message,!1)}})});var d={};l.querySelectorAll(".sound-volume-slider").forEach(function(i){var a=i.dataset.name,o=l.querySelector('.sound-volume-label[data-name="'+CSS.escape(a)+'"]');i.addEventListener("input",function(){o&&(o.textContent=i.value+"%"),clearTimeout(d[a]),d[a]=setTimeout(function(){y(a,Number(i.value)/100)},300)}),i.addEventListener("change",function(){clearTimeout(d[a]),y(a,Number(i.value)/100)})})}}async function y(l,w){try{var d=await window.csrfFetch("/admin/sounds/"+encodeURIComponent(l)+"/volume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({volume:w})}),i=await d.json();if(!d.ok){window.showToast(i.error||"Volume update failed",!1);return}var a=_.find(function(o){return o.name===l});a&&(a.volume=w),window.showToast(ServerI18n.t("soundsToastVolumeSaved",{pct:Math.round(w*100)}),!0)}catch(o){console.warn("[admin-sounds] volume save failed:",o),window.showToast("Network error",!1)}}function b(){let l=document.getElementById("ruleSoundName");if(!l)return;let w=l.value;if(l.innerHTML="",_.length===0){let d=document.createElement("option");d.value="",d.textContent=ServerI18n.t("noSoundsAvailable"),d.disabled=!0,l.appendChild(d);return}_.forEach(d=>{let i=document.createElement("option");i.value=d.name,i.textContent=d.name,l.appendChild(i)}),w&&[...l.options].some(d=>d.value===w)&&(l.value=w)}function P(){let l=document.getElementById("rulesList");if(l){if(B.length===0){l.innerHTML="";var w=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundRules"),desc:ServerI18n.t("soundsRulesEmptyDesc")});w.dataset.emptyKind="sound-rules",l.appendChild(w);return}l.innerHTML=B.map(function(d){var i=d.trigger_type==="all"?ServerI18n.t("triggerAllMessages"):d.trigger_type==="keyword"?ServerI18n.t("triggerKeywordPrefix").replace("{value}",d.trigger_value):ServerI18n.t("triggerEffectPrefix").replace("{value}",d.trigger_value),a=Math.round((d.volume!=null?d.volume:1)*100),o=ServerI18n.t("soundDetailLine").replace("{sound}",d.sound_name).replace("{vol}",a).replace("{cd}",d.cooldown!=null?d.cooldown:0);return'<div class="admin-sounds-rule" data-rule-id="'+c(String(d.id))+'"><div class="admin-sounds-rule-body"><div class="admin-sounds-rule-trigger">'+c(i)+'</div><div class="admin-sounds-rule-detail">'+c(o)+'</div></div><button type="button" class="admin-ui-chip is-danger sound-rule-del-btn" data-rule-id="'+c(String(d.id))+'">'+window.AdminUtils.closeIcon+"</button></div>"}).join(""),l.querySelectorAll(".sound-rule-del-btn").forEach(function(d){d.addEventListener("click",async function(){try{await M(d.dataset.ruleId),window.showToast(ServerI18n.t("soundRuleDeleted"),!0),await L(),P()}catch(i){window.showToast(i.message,!1)}})})}}function E(){let l=document.getElementById("soundUploadBtn");l&&l.addEventListener("click",async()=>{let w=document.getElementById("soundFileInput"),d=document.getElementById("soundNameInput"),i=w.files[0];if(!i){window.showToast(ServerI18n.t("selectAudioFile"),!1);return}let a=d.value.trim();if(!a){window.showToast(ServerI18n.t("enterSoundName"),!1);return}l.disabled=!0,l.textContent=ServerI18n.t("uploadingStatus");try{await D(i,a),window.showToast(ServerI18n.t("soundUploaded").replace("{name}",a),!0),w.value="",d.value="",await L(),$(),b()}catch(o){window.showToast(o.message,!1)}finally{l.disabled=!1,l.textContent=ServerI18n.t("soundsUploadIdle")}})}function A(){let l=document.getElementById("addRuleBtn");l&&l.addEventListener("click",async()=>{let w=document.getElementById("ruleTriggerType").value,d=document.getElementById("ruleTriggerValue").value.trim(),i=document.getElementById("ruleSoundName").value,a=document.getElementById("ruleVolume"),o=document.getElementById("ruleCooldown");if(w!=="all"&&!d){window.showToast(ServerI18n.t("enterTriggerValue"),!1);return}if(!i){window.showToast(ServerI18n.t("selectSound"),!1);return}let s=parseInt(a.value,10)/100,u=parseInt(o.value,10)||0,h={trigger_type:w,trigger_value:w==="all"?"":d,sound_name:i,volume:Math.max(0,Math.min(1,s)),cooldown:Math.max(0,u)};l.disabled=!0;try{await N(h),window.showToast(ServerI18n.t("soundRuleAdded"),!0),document.getElementById("ruleTriggerValue").value="",await L(),P()}catch(r){window.showToast(r.message,!1)}finally{l.disabled=!1}})}function x(){let l=document.getElementById("ruleTriggerType"),w=document.getElementById("ruleTriggerValue");if(!l||!w)return;function d(){l.value==="all"?(w.disabled=!0,w.placeholder=ServerI18n.t("triggerValueAllPlaceholder"),w.value=""):l.value==="keyword"?(w.disabled=!1,w.placeholder=ServerI18n.t("triggerValueKeywordPlaceholder")):l.value==="effect"&&(w.disabled=!1,w.placeholder=ServerI18n.t("triggerValueEffectPlaceholder"))}l.addEventListener("change",d),d()}function H(){let l=document.getElementById("ruleVolume"),w=document.getElementById("ruleVolumeLabel");!l||!w||l.addEventListener("input",()=>{w.textContent=l.value+"%"})}function k(){return`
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
    `}async function m(){let l=document.getElementById("assets-grid");if(!(!l||document.getElementById(v))){if(l.insertAdjacentHTML("beforeend",k()),window.AdminSkeletons){let w=document.getElementById("soundsList");w&&(w.innerHTML="",w.appendChild(window.AdminSkeletons.listRows({rows:3})));let d=document.getElementById("rulesList");d&&(d.innerHTML="",d.appendChild(window.AdminSkeletons.listRows({rows:3})))}await L(),$(),b(),P(),E(),A(),x(),H()}}document.addEventListener("admin-route-mount",({detail:l})=>{l.route==="assets"&&m()})})()});var Gt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v=/^[a-zA-Z0-9_]{1,32}$/,p=".png,.gif,.webp",_="sec-emojis",B=[];function L(){return`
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
    `}function D(k){let m=":"+k.name+":",l=Number(k.used)||0,w=l>0?ServerI18n.t("emojisUsedCount",{n:l}):ServerI18n.t("emojisNeverUsed");return'<div class="admin-em-v4__tile" data-em-name="'+M(k.name)+'"><div class="admin-em-v4__tile-thumb"><img src="'+M(k.url)+'" alt="'+M(m)+'" loading="lazy" /></div><div class="admin-em-v4__tile-name">'+c(m)+'</div><div class="admin-em-v4__tile-meta">'+c(w)+'</div><span class="admin-em-v4__tile-dot" aria-label="enabled"></span><div class="admin-em-v4__tile-actions"><button type="button" class="emoji-copy-btn" data-label="'+M(m)+'" title="'+M(ServerI18n.t("copyToClipboard"))+'">'+ServerI18n.t("emojisCopyBtn")+'</button><button type="button" class="emoji-delete-btn" data-name="'+M(k.name)+'" title="'+M(ServerI18n.t("deleteEmoji"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function T(k){let m=document.querySelector("[data-em-quota-label]"),l=document.querySelector("[data-em-quota-fill]");if(!m||!l)return;let w=k.length,d=100;m.textContent=ServerI18n.t("emojisQuotaUsed",{n:w,max:d}),l.style.width=Math.min(100,w/d*100)+"%"}function N(k){let m=document.querySelector("[data-em-preview-body]");if(!m)return;if(!k||k.length===0){m.innerHTML='<span class="admin-em-v4__preview-empty">'+ServerI18n.t("emojisPreviewEmpty")+"</span>";return}let w=k.slice(0,3).map(d=>`<span class="admin-em-v4__preview-pair"><code>:${c(d.name)}:</code> \u2192 <img src="${M(d.url)}" alt=":${M(d.name)}:" /></span>`);m.innerHTML=ServerI18n.t("emojisPreviewTyping",{pairs:w.join(" \xB7 ")})}function M(k){return c(k)}function $(k){var m=document.getElementById("emojiGrid"),l=document.getElementById("emojiCount");m&&(!k||k.length===0?(window.AdminEmpty?(m.innerHTML="",m.appendChild(window.AdminEmpty.renderCustom({icon:"\u229E",title:ServerI18n.t("emojisEmptyTitle"),desc:ServerI18n.t("emojisEmptyDesc"),actionLabel:ServerI18n.t("emojisEmptyAction"),action:function(){var w=document.getElementById("emojiFileInput");w&&w.click()}}))):m.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("noEmojisUploaded"))+"</div>",l&&(l.textContent="0")):(m.innerHTML=k.map(D).join(""),l&&(l.textContent=String(k.length))),T(B),N(B))}function y(){var k=document.getElementById("emojiGrid");if(k)if(window.AdminSkeletons){k.innerHTML="";for(var m=0;m<8;m++){var l=document.createElement("div");l.className="admin-em-v4__tile admin-em-v4__tile--skel";var w=document.createElement("div");w.className="admin-em-v4__tile-thumb";var d=document.createElement("div");d.className="admin-skel",d.style.width="100%",d.style.height="100%",w.appendChild(d),l.appendChild(w);var i=document.createElement("div");i.className="admin-skel admin-skel-bar",i.style.width="60%",i.style.height="8px",i.style.margin="6px auto",l.appendChild(i),k.appendChild(l)}}else k.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadingEmojis"))+"</div>"}async function b(){try{var k=await fetch("/admin/emojis/list",{method:"GET",credentials:"same-origin"});if(!k.ok)throw new Error("HTTP "+k.status);var m=await k.json();B=m.emojis||[],window.AdminTabs?.setTabCount?.("assets","emojis",B.length||""),P()}catch(w){console.error("[admin-emojis] fetch failed:",w);var l=document.getElementById("emojiGrid");l&&(l.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadEmojiFailed"))+"</div>")}}function P(){var k=document.getElementById("emojiSearchInput"),m=(k&&k.value||"").trim().toLowerCase(),l=m?B.filter(function(w){return(w.name||"").toLowerCase().includes(m)}):B;$(l)}async function E(){var k=document.getElementById("emojiNameInput"),m=document.getElementById("emojiFileInput"),l=document.getElementById("emojiUploadBtn");if(!(!k||!m||!l)){var w=k.value.trim(),d=m.files&&m.files[0];if(!w){showToast(ServerI18n.t("emojiNameRequired"),!1),k.focus();return}if(!v.test(w)){showToast(ServerI18n.t("emojiNameInvalid"),!1),k.focus();return}if(!d){showToast(ServerI18n.t("emojiFileRequired"),!1);return}var i=d.name.split(".").pop().toLowerCase();if(!["png","gif","webp"].includes(i)){showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}l.disabled=!0,l.textContent=ServerI18n.t("uploadingStatus");try{var a=new FormData;a.append("name",w),a.append("emojifile",d);var o=await csrfFetch("/admin/emojis/upload",{method:"POST",body:a}),s=await o.json();o.ok?(showToast(s.message||ServerI18n.t("emojiUploadFallback")),k.value="",m.value="",await b()):showToast(s.error||ServerI18n.t("uploadFailed"),!1)}catch(u){console.error("[admin-emojis] upload error:",u),showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{l.disabled=!1,l.textContent=ServerI18n.t("emojisUploadBtnIdle")}}}async function A(k){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("emojisDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteEmoji"),severity:"danger",bodyText:ServerI18n.t("deleteEmojiConfirm").replace("{name}",k),confirmLabel:ServerI18n.t("emojisDeleteConfirm")}))try{var l=await csrfFetch("/admin/emojis/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:k})}),w=await l.json();l.ok?(showToast(w.message||ServerI18n.t("emojiDeleteFallback")),await b()):showToast(w.error||ServerI18n.t("deleteFailed"),!1)}catch(d){console.error("[admin-emojis] delete error:",d),showToast(ServerI18n.t("deleteNetworkError"),!1)}}function x(k){return window.AdminUtils.copyText(k,ServerI18n.t("copiedLabel").replace("{label}",k))}function H(){var k=document.getElementById("assets-grid");if(!(!k||document.getElementById(_))){k.insertAdjacentHTML("beforeend",L());var m=document.getElementById("emojiUploadBtn");m&&m.addEventListener("click",E);var l=document.getElementById("emojiNameInput");l&&l.addEventListener("keydown",function(o){o.key==="Enter"&&(o.preventDefault(),E())});var w=document.getElementById("emojiSearchInput");w&&w.addEventListener("input",P);var d=document.getElementById("emojiGrid");d&&d.addEventListener("click",function(o){var s=o.target.closest(".emoji-copy-btn");if(s){x(s.dataset.label);return}var u=o.target.closest(".emoji-delete-btn");u&&A(u.dataset.name)});var i=document.querySelector("[data-em-dropzone]"),a=document.getElementById("emojiFileInput");i&&a&&(["dragenter","dragover"].forEach(function(o){i.addEventListener(o,function(s){s.preventDefault(),i.classList.add("is-dragover")})}),["dragleave","drop"].forEach(function(o){i.addEventListener(o,function(s){s.preventDefault(),i.classList.remove("is-dragover")})}),i.addEventListener("drop",function(o){var s=o.dataTransfer&&o.dataTransfer.files&&o.dataTransfer.files[0];if(s){var u=new DataTransfer;u.items.add(s),a.files=u.files;var h=document.getElementById("emojiNameInput");if(h&&!h.value){var r=s.name.replace(/\.[a-z0-9]+$/i,"").replace(/[^a-zA-Z0-9_]/g,"_");h.value=r.slice(0,32),h.focus()}i.classList.add("is-dropping"),setTimeout(function(){i.classList.remove("is-dropping")},1200)}})),y(),b()}}document.addEventListener("admin-route-mount",({detail:k})=>{k.route==="assets"&&H()})})()});var Vt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml,v="sec-stickers",p=["png","gif","webp"],_=".gif,.png,.webp",B="__all__",L=[],D=[],T=B;function N(w){return c(w)}function M(){var w=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,d=w?`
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
    `}function $(w){return w===B?L.length:L.filter(function(d){return d.pack_id===w}).length}function y(){var w=document.getElementById("stickerPackList");if(w){var d='<button type="button" class="admin-stickers-pack'+(T===B?" is-active":"")+'" data-pack="'+B+'"><span class="admin-ui-dot is-success"></span><span class="admin-stickers-pack-name">'+ServerI18n.t("stickersAllPacks")+'</span><span class="admin-stickers-pack-count">'+$(B)+"</span></button>";D.forEach(function(i){var a=i.enabled?"is-success":"is-muted",o="admin-stickers-pack"+(i.id===T?" is-active":""),s=i.id==="default",u=s?"":'<div class="admin-stickers-pack-actions" style="display:flex;gap:4px;flex-wrap:wrap;padding-left:14px"><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="rename" data-pack-id="'+N(i.id)+'" title="'+ServerI18n.t("stickersRenameTitle")+'">\u270E</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="up" data-pack-id="'+N(i.id)+'" title="'+ServerI18n.t("stickersMoveUp")+'">\u2191</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="down" data-pack-id="'+N(i.id)+'" title="'+ServerI18n.t("stickersMoveDown")+'">\u2193</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="toggle" data-pack-id="'+N(i.id)+'" title="'+(i.enabled?ServerI18n.t("stickersDisable"):ServerI18n.t("stickersEnable"))+'">'+ServerI18n.t(i.enabled?"uiOn":"uiOff")+'</button><button type="button" class="admin-ui-chip is-danger admin-sticker-pack-action" data-pack-action="delete" data-pack-id="'+N(i.id)+'" title="'+ServerI18n.t("stickersDeletePackTitle")+'">'+window.AdminUtils.closeIcon+"</button></div>";d+='<div class="'+o+'" data-pack="'+N(i.id)+'" style="display:flex;flex-direction:column;gap:4px"><button type="button" class="admin-stickers-pack-row" data-pack-action="select" data-pack-id="'+N(i.id)+'" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:inherit;text-align:left;padding:0;cursor:pointer;width:100%"><span class="admin-ui-dot '+a+'"></span><span class="admin-stickers-pack-name" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+c(i.name)+'</span><span class="admin-stickers-pack-count">'+$(i.id)+"</span></button>"+u+"</div>"}),w.innerHTML=d}}function b(w){var d=":"+w.name+":";return'<div class="admin-stickers-tile"><img src="'+N(w.url)+'" alt="'+N(d)+'" width="56" height="56" loading="lazy" /><span class="label" title="'+N(d)+'">'+c(d)+"</span>"+(D.length>1?"<label>"+c(ServerI18n.t("stickerMovePack"))+'<select class="admin-ui-input" data-move-sticker="'+N(w.name)+'">'+D.map(i=>'<option value="'+N(i.id)+'"'+(i.id===w.pack_id?" selected":"")+">"+c(i.name)+"</option>").join("")+"</select></label>":"")+'<div class="actions"><button type="button" class="admin-ui-chip sticker-copy-btn" data-label="'+N(d)+'" title="'+N(ServerI18n.t("copyToClipboard"))+'">'+c(ServerI18n.t("copyBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sticker-delete-btn" data-name="'+N(w.name)+'" title="'+N(ServerI18n.t("deleteSticker"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function P(){var w=document.getElementById("stickerGrid"),d=document.getElementById("stickerCount");if(w){var i=document.getElementById("stickerSearchInput"),a=(i&&i.value||"").trim().toLowerCase(),o=L.filter(function(u){return!(T!==B&&u.pack_id!==T||a&&!(u.name||"").toLowerCase().includes(a))});if(o.length===0){w.innerHTML="";var s=window.AdminEmpty.renderCustom({icon:"\u25A6",title:ServerI18n.t("noStickersUploaded"),desc:ServerI18n.t("stickersEmptyDesc")});s.dataset.emptyKind="stickers",s.style.gridColumn="1 / -1",w.appendChild(s),d&&(d.textContent=ServerI18n.t("stickersItemCount",{n:0}));return}w.innerHTML=o.map(b).join(""),d&&(d.textContent=ServerI18n.t("stickersItemCount",{n:o.length}))}}async function E(){var w=document.getElementById("stickerGrid");if(w)try{var[d,i]=await Promise.all([fetch("/stickers",{method:"GET",credentials:"same-origin"}),window.csrfFetch("/admin/stickers/packs",{method:"GET"})]);if(!d.ok)throw new Error("HTTP "+d.status);L=(await d.json()).stickers||[],D=i.ok?(await i.json()).packs||[]:[],T!==B&&!D.some(function(a){return a.id===T})&&(T=B),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("assets","stickers",D.length?ServerI18n.t("tabCountPacks",{n:D.length}):""),y(),P()}catch(a){console.error("[admin-stickers] fetch failed:",a),w.innerHTML='<div class="admin-stickers-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadStickersFailed"))+"</div>"}}async function A(w,d){if(w==="select"){T=d,y(),P();return}if(w==="rename"){var i=D.find(function(C){return C.id===d}),a=prompt(ServerI18n.t("stickersPackNamePrompt"),i?i.name:"");if(!a)return;try{var o=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(d)+"/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a})}),s=await o.json();o.ok?(window.showToast(ServerI18n.t("stickersToastRenamed")),await E()):window.showToast(s.error||ServerI18n.t("stickersToastRenameFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(w==="toggle"){try{var u=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(d)+"/toggle",{method:"POST"});u.ok&&await E()}catch{}return}if(w==="delete"){if(!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeletePackTitle"),subtitle:ServerI18n.t("cfmSubDeletePack"),severity:"danger",body:ServerI18n.t("stickersDeletePackBody"),confirmLabel:ServerI18n.t("stickersDeletePackTitle")}))return;try{var h=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(d),{method:"DELETE"}),r=await h.json();h.ok?(window.showToast(ServerI18n.t("stickersToastPackDeleted")),T===d&&(T=B),await E()):window.showToast(r.error||ServerI18n.t("stickersToastDeleteFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(w==="up"||w==="down"){var e=D.slice().sort(function(C,F){return(C.order||0)-(F.order||0)}),t=e.findIndex(function(C){return C.id===d});if(t<0)return;var n=w==="up"?t-1:t+1;if(n<0||n>=e.length)return;var f=e[t],I=e[n];try{await Promise.all([window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(f.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:I.order||0})}),window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(I.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:f.order||0})})]),await E()}catch{}}}async function x(){var w=prompt(ServerI18n.t("stickersNewPackPrompt"));if(w)try{var d=await window.csrfFetch("/admin/stickers/packs/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:w})}),i=await d.json();d.ok?(window.showToast(ServerI18n.t("stickersToastPackCreated")),T=i.pack&&i.pack.id?i.pack.id:T,await E()):window.showToast(i.error||ServerI18n.t("stickersToastCreateFailed"),!1)}catch{window.showToast("Network error",!1)}}async function H(){var w=document.getElementById("stickerFileInput"),d=document.getElementById("stickerUploadBtn");if(!(!w||!d)){var i=w.files&&w.files[0];if(!i){window.showToast(ServerI18n.t("stickerFileRequired"),!1);return}var a=i.name.split(".").pop().toLowerCase();if(p.indexOf(a)===-1){window.showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}d.disabled=!0;var o=d.textContent;d.textContent=ServerI18n.t("uploadingStatus");try{var s=new FormData;s.append("file",i),T&&T!==B&&s.append("pack_id",T);var u=await window.csrfFetch("/admin/upload_sticker",{method:"POST",body:s}),h=await u.json();u.ok?(window.showToast(h.message||ServerI18n.t("stickerUploadFallback")),w.value="",await E()):window.showToast(h.error||ServerI18n.t("uploadFailed"),!1)}catch(r){console.error("[admin-stickers] upload error:",r),window.showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{d.disabled=!1,d.textContent=o}}}async function k(w){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSticker"),severity:"danger",bodyText:ServerI18n.t("deleteStickerConfirm").replace("{name}",w),confirmLabel:ServerI18n.t("stickersDeleteConfirm")}))try{var i=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(w),{method:"DELETE"}),a=await i.json();i.ok?(window.showToast(a.message||ServerI18n.t("stickerDeleteFallback")),await E()):window.showToast(a.error||ServerI18n.t("deleteFailed"),!1)}catch(o){console.error("[admin-stickers] delete error:",o),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function m(w){return window.AdminUtils.copyText(w,ServerI18n.t("copiedLabel").replace("{label}",w))}function l(){var w=document.getElementById("assets-grid");if(!(!w||document.getElementById(v))){w.insertAdjacentHTML("beforeend",M());var d=document.getElementById("stickerUploadBtn");d&&d.addEventListener("click",H);var i=document.getElementById("stickerPackAddBtn");i&&i.addEventListener("click",x);var a=document.getElementById("stickerSearchInput");a&&a.addEventListener("input",P);var o=document.getElementById("stickerPackList");o&&o.addEventListener("click",function(u){var h=u.target.closest("[data-pack-action]");if(!h){var r=u.target.closest("[data-pack]");r&&A("select",r.dataset.pack);return}var e=h.dataset.packAction,t=h.dataset.packId;e==="select"&&!t&&(t=h.closest("[data-pack]")&&h.closest("[data-pack]").dataset.pack),A(e,t)});var s=document.getElementById("stickerGrid");s&&(s.addEventListener("change",async u=>{let h=u.target.closest("[data-move-sticker]");if(!h||h.disabled)return;h.disabled=!0;let r=h.dataset.moveSticker;try{let e=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(r)+"/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack_id:h.value})});if(!e.ok)throw new Error((await e.json()).error||ServerI18n.t("updateFailed"));window.showToast(ServerI18n.t("stickerPackMoved")),await E()}catch(e){h.value=L.find(t=>t.name===r)?.pack_id||"default",window.showToast(e.message||ServerI18n.t("updateFailed"),!1)}finally{h.disabled=!1}}),s.addEventListener("click",function(u){var h=u.target.closest(".sticker-copy-btn");if(h){m(h.dataset.label);return}var r=u.target.closest(".sticker-delete-btn");r&&k(r.dataset.name)})),E()}}document.addEventListener("admin-route-mount",({detail:w})=>{w.route==="assets"&&l()})})()});var zt=we(()=>{(function(){"use strict";let c="sec-extensions-overview",v=window.AdminUtils.escapeHtml,p=15e3,_=[{id:"slido",name:"Slido Extension",version:"\u2014",descKey:"extSlidoDesc",status:"ready",sourceMatch:"slido",install:{steps:[{kind:"download",labelKey:"extSlidoStepDownload"},{kind:"config",labelKey:"extSlidoStepConfig",showOrigin:!0}]},hasFireTokenUI:!0,hasLiveStatus:!0},{id:"discord",name:"Discord Bridge",version:"\u2014",descKey:"extDiscordDesc",status:"soon",sourceMatch:"discord"},{id:"obs",name:"OBS Plugin",version:"\u2014",descKey:"extObsDesc",status:"soon",sourceMatch:"obs"},{id:"bookmarklet",name:"Bookmarklet",version:"\u2014",descKey:"extBookmarkletDesc",status:"soon",sourceMatch:"bookmarklet"}],B={fireToken:null,plainToken:null,sources:[],sourcesTimer:0,slidoStatus:null},L=["rate_limited","screen_full","no_overlay","rejected","captcha_required","token_invalid","feed_unrecognized","tracking_full","server_unreachable"];function D(m){let l=m&&!m.stale?m.report:null;if(!l&&m&&m.token_rejected)return{tone:"is-error",text:ServerI18n.t("extSlidoErr_token_invalid")};if(!l)return{tone:"",text:ServerI18n.t("extSlidoStatusNone")};if(l.state==="error"){let w=L.includes(l.error)?l.error:"rejected";return{tone:"is-error",text:ServerI18n.t("extSlidoErr_"+w)}}return{tone:"is-live",text:ServerI18n.t("extSlidoStatusWatching",{sent:l.sent||0,queued:l.queued||0,held:l.held||0,blocked:l.blocked||0,skipped:l.late_skipped||0})}}function T(){return`
      <div id="${c}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${_.map(N).join("")}
        </div>
      </div>`}function N(m){let l=m.status==="ready",w="is-cold",d=l?`<span class="admin-ext-flag is-ready">${ServerI18n.t("lbReady")}</span>`:`<span class="admin-ext-flag is-soon">${ServerI18n.t("extFlagSoon")}</span>`,i=l&&m.install?`<div class="admin-ext-install">
          <ol class="admin-ext-install-steps">
            ${m.install.steps.map(o=>{if(o.kind==="download")return`<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${v(ServerI18n.t(o.labelKey))} \u2193</a></li>`;let s=o.showOrigin?` <code class="admin-ext-step-code">${v(window.location.origin)}</code>`:"";return`<li>${v(ServerI18n.t(o.labelKey))}${s}</li>`}).join("")}
          </ol>
        </div>`:"",a=m.hasFireTokenUI?`<div class="admin-ext-token" data-ext-token>
          <div class="admin-ext-token-heading">
            <span>Fire Token</span>
            <a href="#/system/firetoken" class="admin-ext-token-deeplink">${ServerI18n.t("extTokenDeepLink")}</a>
          </div>
          <div class="admin-ext-token-row">
            <code class="admin-ext-token-code" data-fire-token-display>${ServerI18n.t("firetokenTokenUnsetPlaceholder")}</code>
            <button type="button" class="admin-ui-action admin-ext-token-action" data-fire-token-action="copy" disabled>${ServerI18n.t("extTokenCopyBtn")}</button>
            <button type="button" class="admin-ui-action admin-ext-token-action" data-fire-token-action="regen">${ServerI18n.t("firetokenGenerateBtn")}</button>
            <button type="button" class="admin-ui-action is-danger admin-ext-token-action" data-fire-token-action="revoke" disabled>${ServerI18n.t("firetokenRevokeBtn")}</button>
          </div>
          <div class="admin-ext-token-hint">
            ${ServerI18n.t("extTokenHint")}
          </div>
        </div>`:"";return`
      <article class="admin-ext-card ${l?"is-ready":"is-soon"}" data-ext="${m.id}">
        <div class="admin-ext-head">
          <span class="admin-ext-status-dot ${w}" data-ext-dot></span>
          <div class="admin-ext-title">
            <div class="name">${v(m.name)}</div>
            ${l?`<span class="meta" data-ext-version>${v(m.version)}</span>`:""}
          </div>
          ${d}
        </div>
        <p class="admin-ext-desc">${v(ServerI18n.t(m.descKey))}</p>
        ${m.hasLiveStatus?`<p class="admin-ext-live-status" data-slido-status role="status" aria-live="polite">${v(ServerI18n.t("extSlidoStatusNone"))}</p>`:""}
        ${i}
        ${a}
      </article>`}async function M(){try{let m=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!m.ok)return;B.fireToken=await m.json(),A()}catch{}}async function $(){try{let m=await fetch("/admin/integrations/sources/recent",{credentials:"same-origin"});if(!m.ok)return;let l=await m.json();B.sources=Array.isArray(l.sources)?l.sources:[],x()}catch{}}async function y(){try{let m=await fetch("/admin/integrations/slido/status",{credentials:"same-origin"});if(!m.ok)return;B.slidoStatus=await m.json(),H()}catch{}}function b(){$(),y()}async function P(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let l=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);let w=await l.json();B.fireToken={enabled:w.enabled,prefix:w.prefix,has_token:!0,rotated_at:w.rotated_at},B.plainToken=w.token,A(),window.AdminUtils.copyText(w.token,ServerI18n.t("extToastTokenGenerated"))}catch(l){console.warn("[ext] regen failed:",l),window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function E(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let l=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);B.fireToken=await l.json(),B.plainToken=null,A(),window.showToast&&window.showToast(ServerI18n.t("extToastTokenRevoked"),!0)}catch(l){console.warn("[ext] revoke failed:",l),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function A(){let m=document.querySelector("[data-fire-token-display]"),l=document.querySelector('[data-fire-token-action="copy"]'),w=document.querySelector('[data-fire-token-action="regen"]'),d=document.querySelector('[data-fire-token-action="revoke"]');if(!m)return;let i=B.fireToken;B.plainToken?(m.textContent=B.plainToken,m.classList.add("is-plain")):i&&i.has_token?(m.textContent=ServerI18n.t("extTokenPrefixHint",{prefix:i.prefix||""}),m.classList.remove("is-plain")):(m.textContent=ServerI18n.t("extTokenNotSetHint"),m.classList.remove("is-plain")),l&&(l.disabled=!B.plainToken),w&&(w.textContent=i&&i.has_token?ServerI18n.t("extTokenRegenerateLabel"):ServerI18n.t("firetokenGenerateBtn")),d&&(d.disabled=!(i&&i.has_token))}function x(){let m=new Set(B.sources.map(l=>l.source));document.querySelectorAll(".admin-ext-card").forEach(l=>{let w=_.find(a=>a.id===l.dataset.ext);if(!w)return;let d=l.querySelector("[data-ext-dot]");if(!d)return;let i=w.sourceMatch&&m.has(w.sourceMatch);d.classList.toggle("is-live",!!i),d.classList.toggle("is-cold",!i)})}function H(){let m=document.querySelector("[data-slido-status]");if(!m)return;let l=D(B.slidoStatus);m.textContent!==l.text&&(m.textContent=l.text),m.classList.toggle("is-live",l.tone==="is-live"),m.classList.toggle("is-error",l.tone==="is-error");let w=B.slidoStatus&&B.slidoStatus.extension,d=m.closest(".admin-ext-card"),i=d&&d.querySelector("[data-ext-download-step]"),a=d&&d.querySelector("[data-ext-download]"),o=d&&d.querySelector("[data-ext-version]");w&&w.download_url&&w.version?(a&&a.getAttribute("href")!==w.download_url&&a.setAttribute("href",w.download_url),i&&i.hidden&&(i.hidden=!1),o&&o.textContent!=="v"+w.version&&(o.textContent="v"+w.version)):i&&!i.hidden&&(i.hidden=!0)}function k(){let m=document.getElementById("settings-grid");if(!m||document.getElementById(c))return;m.insertAdjacentHTML("beforeend",T());let l=document.getElementById(c);l&&l.addEventListener("click",w=>{let d=w.target.closest("[data-fire-token-action]");if(!d)return;let i=d.dataset.fireTokenAction;i==="regen"?P():i==="revoke"?E():i==="copy"&&B.plainToken&&window.AdminUtils.copyText(B.plainToken,ServerI18n.t("firetokenToastCopied"))}),M(),B.stopPoll||(B.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(c)},intervalMs:p,tick:b}))}window.AdminExtensions={slidoStatusView:D},document.addEventListener("admin-route-mount",({detail:m})=>{m.route==="system"&&m.leaf==="integrations"&&k()})})()});var Jt=we(()=>{(function(){"use strict";let c="sec-firetoken-overview",v=window.AdminUtils.escapeHtml,p=15e3,_={token:null,plainToken:null,usage24h:[],ceilingPerMin:0,ips:[],audit:[],pollTimer:0};function B(){return`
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
    `}async function L(){await Promise.all([D(),T(),N()])}async function D(){try{let m=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!m.ok)return;_.token=await m.json(),P()}catch{}}async function T(){try{let m=await fetch("/admin/integrations/fire-token/usage",{credentials:"same-origin"});if(!m.ok)return;let l=await m.json();_.usage24h=Array.isArray(l.usage_24h)?l.usage_24h:[],_.ceilingPerMin=Number(l.ceiling_per_min)||0;let w=document.querySelector("[data-ft-ceiling]");w&&(w.textContent=_.ceilingPerMin>0?" \xB7 "+ServerI18n.t("firetokenCeilingPerMin",{n:_.ceilingPerMin}):""),_.ips=Array.isArray(l.ips)?l.ips:[],A(),x(),E()}catch{}}async function N(){try{let m=await fetch("/admin/integrations/fire-token/audit?limit=20",{credentials:"same-origin"});if(!m.ok)return;let l=await m.json();_.audit=Array.isArray(l.events)?l.events:[],H()}catch{}}async function M(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let l=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);let w=await l.json();_.token={enabled:w.enabled,prefix:w.prefix,has_token:!0,rotated_at:w.rotated_at,created_at:w.created_at||w.rotated_at},_.plainToken=w.token,P(),window.AdminUtils.copyText(w.token,ServerI18n.t("firetokenToastGenerated")),N()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function $(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let l=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);_.token=await l.json(),_.plainToken=null,P(),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevoked"),!0),N()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function y(m){if(!m)return"\u2014";let l=Date.now()/1e3-m;return l<60?ServerI18n.t("firetokenJustNow"):l<3600?ServerI18n.t("firetokenMinutesAgo",{n:Math.floor(l/60)}):l<86400?ServerI18n.t("firetokenHoursAgo",{n:Math.floor(l/3600)}):ServerI18n.t("firetokenDaysAgo",{n:Math.floor(l/86400)})}function b(m){if(!m)return"\u2014";try{return new Date(m*1e3).toISOString().replace("T"," ").slice(0,16)}catch{return"\u2014"}}function P(){let m=_.token,l=document.querySelector("[data-ft-token-display]"),w=document.querySelector("[data-ft-status]"),d=document.querySelector('[data-ft-action="copy"]'),i=document.querySelector('[data-ft-action="regen"]'),a=document.querySelector('[data-ft-action="revoke"]'),o=document.querySelector('[data-ft-stat="created"]'),s=document.querySelector('[data-ft-stat="rotated"]'),u=document.getElementById("adminFtCurl");if(l&&(_.plainToken?(l.textContent=_.plainToken,l.classList.add("is-plain")):m&&m.has_token?(l.textContent=(m.prefix||"")+" \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",l.classList.remove("is-plain")):(l.textContent=ServerI18n.t("firetokenNotSetHint"),l.classList.remove("is-plain")),w&&(m&&m.enabled&&m.has_token?(w.textContent=ServerI18n.t("firetokenStatusHealthy"),w.className="admin-ft-status is-good"):m&&m.has_token?(w.textContent=ServerI18n.t("firetokenStatusDisabled"),w.className="admin-ft-status is-warn"):(w.textContent=ServerI18n.t("firetokenStatusUnset"),w.className="admin-ft-status is-muted")),d&&(d.disabled=!_.plainToken),a&&(a.disabled=!(m&&m.has_token)),i&&(i.textContent=m&&m.has_token?ServerI18n.t("firetokenRegenBtn"):ServerI18n.t("firetokenGenerateBtn")),o&&(o.textContent=m?b(m.created_at):"\u2014"),s&&(s.textContent=m?y(m.rotated_at):"\u2014"),u)){let h=_.plainToken?_.plainToken:m&&m.prefix?m.prefix.replace("\u2026","\u2026<full token>"):"<your-token>";u.textContent=`curl -X POST https://${location.host}/fire \\
  -H 'Content-Type: application/json' \\
  -H 'X-Fire-Source: slido' \\
  -H 'X-Fire-Token: ${h}' \\
  -d '{"text":"${ServerI18n.t("firetokenCurlSampleText")}","color":"#7dd3fc","size":48}'`}}function E(){let m=_.usage24h.map(o=>Number(o)||0),l=m.reduce((o,s)=>o+s,0),w=m.length?Math.max(...m):0,d=document.querySelector('[data-ft-stat="hits"]'),i=document.querySelector('[data-ft-stat="peak"]'),a=document.querySelector("[data-ft-peak-meta]");d&&(d.textContent=l.toLocaleString()),i&&(i.textContent=w.toLocaleString()),a&&(a.textContent=ServerI18n.t("firetokenPeakMeta",{peak:w.toLocaleString()}))}function A(){let m=document.getElementById("adminFtChart24h");if(!m)return;let l=_.usage24h.map(a=>Number(a)||0);if(!l.length){m.innerHTML=`<div class="admin-ft-chart-empty">${ServerI18n.t("firetokenNoChartData")}</div>`;return}let w=Math.max(...l),d=(_.ceilingPerMin||0)*60,i=w>0?Math.min(100,d/Math.max(w,d)*100):100;m.innerHTML=`
      <div class="admin-ft-chart-bars">
        ${l.map((a,o)=>{let s=w>0?Math.max(2,a/w*100):2;return`<div class="bar ${w>0&&a===w?"is-peak":""}" style="height:${s}%" title="${o.toString().padStart(2,"0")}:00 \u2014 ${a}"></div>`}).join("")}
      </div>
      <div class="admin-ft-chart-axis">
        ${[0,4,8,12,16,20].map(a=>`<span>${String(a).padStart(2,"0")}:00</span>`).join("")}
      </div>`}function x(){let m=document.getElementById("adminFtIps"),l=document.querySelector("[data-ft-ip-count]");if(!m)return;let w=_.ips||[];if(l&&(l.textContent=w.length?`${w.length} IP`:"\u2014"),!w.length){m.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>`;return}let d=w[0]?.ip;m.innerHTML=w.map((i,a)=>{let o=a===0,s=i.source==="web"&&(i.ua||"").length<8;return`
        <div class="admin-ft-ip-row ${o?"is-top":""}">
          <span class="ip">${v(i.ip||"?")}</span>
          ${o?`<span class="tag is-top">${ServerI18n.t("uiTop")}</span>`:""}
          ${s?'<span class="tag is-warn">\u26A0 UA</span>':""}
          <span class="src">${v(i.source||"\u2014")}</span>
          <span class="cnt">${i.count||0} hits</span>
          <span class="when">${y(i.last_seen)}</span>
        </div>`}).join("")}function H(){let m=document.getElementById("adminFtAudit");if(!m)return;let l=_.audit||[];if(!l.length){m.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>`;return}let w={rotated:ServerI18n.t("firetokenKindRotated"),revoked:ServerI18n.t("firetokenKindRevoked"),toggled:ServerI18n.t("firetokenKindToggled")},d={rotated:"is-rotated",revoked:"is-revoked",toggled:"is-toggled"};m.innerHTML=l.map(i=>{let a=d[i.kind]||"is-info",o=w[i.kind]||i.kind,s=i.meta||{},u=s.prefix?` \xB7 prefix=${v(s.prefix)}`:s.enabled!=null?` \xB7 enabled=${s.enabled}`:"";return`
        <div class="admin-ft-audit-row ${a}">
          <span class="ts">${b(i.ts)}</span>
          <span class="kind">${v(o)}</span>
          <span class="detail">${u}</span>
        </div>`}).join("")}function k(){let m=document.getElementById("settings-grid");if(!m||document.getElementById(c))return;m.insertAdjacentHTML("beforeend",B());let l=document.getElementById(c);l&&l.addEventListener("click",w=>{let d=w.target.closest("[data-ft-action]");if(!d)return;let i=d.dataset.ftAction;i==="regen"?M():i==="revoke"?$():i==="copy"&&_.plainToken&&window.AdminUtils.copyText(_.plainToken,ServerI18n.t("firetokenToastCopied"))}),_.stopPoll||(_.stopPoll=window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:p,tick:L}))}document.addEventListener("admin-route-mount",({detail:m})=>{m.route==="system"&&m.leaf==="firetoken"&&k()})})()});var Yt=we(()=>{(function(){"use strict";let c="sec-about-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(k){return String(k).replace(/[&<>"']/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]})},p="Danmu Fire",_="https://github.com/guan4tou2/danmu-desktop",B=[{v:"5.3.1",d:"2026-05-20",tag:"current",notes:[{t:"fix",l:"Portable-only \u767C\u4F48\u6253\u5305 \xB7 Windows \u53EA\u51FA portable x64 \xB7 macOS \u53EA\u51FA arm64 ZIP \xB7 \u505C\u7528 NSIS/DMG"},{t:"fix",l:"Release notes \u8A3B\u660E portable-only \u653F\u7B56\u8207 macOS ad-hoc \u7C3D\u7AE0 / \u672A\u516C\u8B49\u9650\u5236"}]},{v:"5.3.0",d:"2026-05-20",tag:"",notes:[{t:"feat",l:"Desktop \u986F\u793A\u5BA2\u6236\u7AEF\u5B9A\u6848 \xB7 \u5C0D\u9F4A v3 \u8A2D\u8A08 \xB7 \u79FB\u9664\u9000\u5F79 setup-wizard / bridge / debug \u8DEF\u5F91"},{t:"feat",l:"WebSocket runtime \u7D71\u4E00\u81F3 Flask /ws \u8DEF\u7531 \xB7 CI \u79FB\u9664\u820A 4001 \u5047\u8A2D \xB7 Docker smoke \u8986\u84CB"},{t:"fix",l:"\u79FB\u9664 admin \u547D\u4EE4\u9762\u677F debug log fallback \xB7 sidebar IA + regression guard \u9396\u5B9A"},{t:"fix",l:"\u76F8\u4F9D\u4E0B\u9650\u63D0\u5347 idna>=3.15 \xB7 pip-audit \u4FDD\u7559 scoped flask-cors \u5FFD\u7565\u8A3B\u8A18"}]},{v:"5.2.0",d:"2026-05-19",tag:"",notes:[{t:"feat",l:"Danmu Redesign v5 finish \xB7 Batch 12 closes design coverage 22/28 \u2192 28/28"},{t:"feat",l:"BE audience module \xB7 risk score \xB7 flag / kick / unkick \xB7 /admin/audience/*"},{t:"feat",l:"BE backup pack \xB7 .tar.gz export / dry-run / atomic apply \xB7 /admin/backup/*"},{t:"feat",l:"Help Drawer v5 \xB7 360 px route-aware tips + shortcuts + glossary + resources"},{t:"feat",l:"Webhook event vocab 3 \u2192 10 \xB7 toggle endpoint \xB7 session/Desktop/plugin emit sites"},{t:"feat",l:"/admin/search filters \xB7 since/until/type/fp/status \xB7 custom date range"},{t:"fix",l:"\u25D0 \u986F\u793A\u8A2D\u5B9A retired \xB7 merged into viewer 4-tab (page/fields/defaults/limits)"}]},{v:"5.1.0",d:"2026-05-18",tag:"",notes:[{t:"feat",l:"Polestar pivot \xB7 #/broadcast \u2192 #/overlay \xB7 Desktop on/off \u5225\u540D \xB7 4-state UI (off/on/paused/ended)"},{t:"feat",l:"Brief 0518 \u7CFB\u5217 \xB7 replay annotations \xB7 time-bound bans \xB7 sessions bucket \xB7 \u591A\u984C polls + \u5716\u7247 \xB7 fonts subset"},{t:"feat",l:"Moderation 6 sub-tabs \xB7 \u5BE9\u6838\u4F47\u5217 / \u5C01\u7981 / \u9ED1\u540D\u55AE / \u654F\u611F\u5B57 / \u901F\u7387 / \u6307\u7D0B"},{t:"feat",l:"Viewer mobile hamburger sheet \xB7 \u684C\u6A5F \u263C/\u25D0/\u263E theme chip \xB7 \u66B1\u7A31\u6D6E\u52D5 popover"},{t:"feat",l:"P0-0 IA migration \xB7 sidebar 8-area flat \u2192 5-section grouped (\u7E3D\u89BD/\u4E92\u52D5/\u5BE9\u6838/\u8A2D\u5B9A/\u6574\u5408)"}]},{v:"5.0.0",d:"2026-04-25",tag:"",notes:[{t:"feat",l:"Design v2 retrofit \xB7 22 commit sprint \xB7 \u6574\u5957 admin shell + 10 \u500B page \u91CD\u69CB"},{t:"feat",l:"\u2318K \u547D\u4EE4\u9762\u677F \xB7 effects 8-card live preview \xB7 Edge state pages"},{t:"feat",l:"Slido extension v0.2.0 + Fire Token shared bearer + Audit timeline"},{t:"feat",l:"Sidebar \u6574\u4F75 \xB7 20 \u2192 17 row \xB7 history/viewer-config \u52A0 2-tab strip"}]},{v:"4.8.7",d:"2026-04-22",tag:"",notes:[{t:"feat",l:"Design tokens (shared/tokens.css) \xB7 type scale \xB7 4px spacing grid"},{t:"feat",l:"Effects .dme \u71B1\u63D2\u62D4 \xB7 8 \u500B\u5167\u5EFA\u6548\u679C \xB7 5 \u79D2\u6383\u76EE\u9304"},{t:"fix",l:"WebKit slider track \u986F\u793A cyan progress"}]},{v:"4.8.0",d:"2026-04-18",tag:"",notes:[{t:"feat",l:"WS Token live-state auth \xB7 \u6301\u4E45\u5316 + chmod 0o600"},{t:"feat",l:"ProxyFix wrapper \xB7 X-Forwarded-For \u4FE1\u4EFB"},{t:"fix",l:"graceful-degradation on unwritable disk"}]},{v:"4.6.0",d:"2026-04-19",tag:"",notes:[{t:"feat",l:"Electron build \xB7 macOS / Windows / Ubuntu \xB7 6 binaries"},{t:"feat",l:"auto-update flow \xB7 GitHub Release manifest"},{t:"feat",l:"skip-link \xB7 WCAG \xB7 prefers-reduced-motion"}]}],L=[{n:"Flask",v:"3.x",l:"BSD-3"},{n:"Electron",v:"32.x",l:"MIT"},{n:"Tailwind CSS",v:"3.x",l:"MIT"},{n:"Playwright",v:"1.x",l:"Apache-2.0"},{n:"Werkzeug",v:"3.x",l:"BSD-3"},{n:"websockets",v:"12.x",l:"BSD-3"},{n:"marshmallow",v:"3.x",l:"MIT"}],D="danmu.about.lastUpdateCheck",T={serverStartedAt:0,serverTime:0,appVersion:"\u2014",latestVersion:null,lastCheckedAt:0,isLatest:null};function N(){return`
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
            ${B.slice(0,4).map(k=>`
              <div class="admin-about-cl-entry" data-about-changelog-item>
                <div class="admin-about-cl-head">
                  <span class="ver">v${v(k.v)}</span>
                  ${k.tag==="current"?'<span class="cur">'+ServerI18n.t("aboutCurrentVersion")+"</span>":""}
                  <span class="date">${v(k.d)}</span>
                </div>
                <div class="admin-about-cl-notes">
                  ${k.notes.slice(0,3).map(m=>`
                    <div class="admin-about-cl-row">
                      <span class="tag tag-${v(m.t)}">${v(m.t.toUpperCase())}</span>
                      <span class="msg">${v(m.l)}</span>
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
              ${L.slice(0,6).map(k=>`
                <div class="admin-about-oss-row">
                  <span class="n">${v(k.n)}</span>
                  <span class="v">${v(k.v)}</span>
                  <span class="l">${v(k.l)}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </div>`}function M(k){if(!k||k<0)return"\u2014";let m=Math.floor(k/86400),l=Math.floor(k%86400/3600),w=Math.floor(k%3600/60);return m>0?`${m}d ${l}h`:l>0?`${l}h ${w}m`:`${w}m`}function $(){let k=document.querySelector("[data-about-tag]"),m=document.querySelector("[data-about-build]"),l=document.querySelector("[data-about-uptime]"),w=document.querySelector("[data-about-update]"),d=document.querySelector("[data-about-checked]"),i=document.querySelector("[data-about-env]"),a=document.querySelector("[data-about-ws-path]");if(k&&(k.textContent=`v${T.appVersion}`),m){let o=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production";m.textContent=`BUILD \xB7 ${o} \xB7 stable channel`,i&&(i.textContent=o)}if(l){let o=T.serverStartedAt?T.serverTime-T.serverStartedAt:0;l.textContent=M(o)}if(w&&(T.isLatest===!0?w.textContent=ServerI18n.t("aboutIsLatestYes"):T.isLatest===!1?w.textContent=ServerI18n.t("aboutHasNewVersion",{v:T.latestVersion||""}):w.textContent="\u2014",w.style.color=T.isLatest===!0?"var(--hud-lime)":T.isLatest===!1?"var(--hud-amber)":""),d&&(d.textContent=T.lastCheckedAt?ServerI18n.t("aboutCheckedAgo",{t:y(T.lastCheckedAt)}):ServerI18n.t("aboutNeverChecked")),a){let o=window.DANMU_CONFIG||{};a.textContent=o.wsPath||"/ws"}}function y(k){let m=Number(k)||0;if(!m)return"\u2014";let l=String(m).length>12?m:m*1e3,w=(Date.now()-l)/1e3;return w<60?ServerI18n.t("aboutDeltaSec",{n:Math.floor(w)}):w<3600?ServerI18n.t("aboutDeltaMin",{n:Math.floor(w/60)}):w<86400?ServerI18n.t("aboutDeltaHour",{n:Math.floor(w/3600)}):ServerI18n.t("aboutDeltaDay",{n:Math.floor(w/86400)})}function b(k,m){let l=a=>String(a||"").replace(/^v/i,"").split("-")[0].split(".").map(function(o){return parseInt(o,10)||0}),w=l(k),d=l(m),i=Math.max(w.length,d.length);for(let a=0;a<i;a++){let o=w[a]||0,s=d[a]||0;if(o>s)return!0;if(o<s)return!1}return!1}async function P({silent:k}={}){k||window.showToast&&window.showToast(ServerI18n.t("aboutToastChecking"),!0);try{let m=await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(!m.ok)throw new Error("HTTP "+m.status);let w=((await m.json()).tag_name||"").replace(/^v/i,"");T.latestVersion=w,T.lastCheckedAt=Date.now(),T.isLatest=!b(w,T.appVersion);try{localStorage.setItem(D,JSON.stringify({ts:T.lastCheckedAt,latest:w,isLatest:T.isLatest}))}catch{}$(),k||window.showToast&&window.showToast(T.isLatest?ServerI18n.t("aboutToastLatest",{v:T.appVersion}):ServerI18n.t("aboutToastNewVersion",{tag:w}),!0)}catch(m){k||window.showToast&&window.showToast(ServerI18n.t("aboutToastCheckFailed",{msg:m.message||""}),!1)}}function E(){try{let k=localStorage.getItem(D);if(!k)return;let m=JSON.parse(k);T.latestVersion=m.latest,T.lastCheckedAt=Number(m.ts)||0,T.isLatest=!!m.isLatest}catch{}}async function A(){try{let k=await fetch("/admin/metrics",{credentials:"same-origin"});if(!k.ok)return;let m=await k.json();T.serverStartedAt=Number(m.server_started_at)||0,T.serverTime=Number(m.server_time)||Date.now()/1e3,$()}catch{}}function x(){let k=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",m=T.serverStartedAt?T.serverTime-T.serverStartedAt:0,l=(navigator.userAgent||"").slice(0,200),w=[`${p} v${T.appVersion}`,`Channel: ${k}`,`Uptime: ${M(m)}`,`User-Agent: ${l}`,`URL: ${location.origin}`].join(`
`);window.AdminUtils.copyText(w,ServerI18n.t("aboutToastCopied"))}function H(){let k=document.getElementById("settings-grid");if(!k||document.getElementById(c))return;k.insertAdjacentHTML("beforeend",N()),T.appVersion=window.DANMU_CONFIG&&(window.DANMU_CONFIG.appVersion||window.DANMU_CONFIG.app_version)||"\u2014",E(),$();let m=document.getElementById(c);m&&m.addEventListener("click",function(l){let w=l.target.closest("[data-about-action]");if(!w)return;let d=w.dataset.aboutAction;d==="copy"?x():d==="check-update"?P({silent:!1}):d==="setup-wizard"?window.AdminSetupWizard&&typeof window.AdminSetupWizard.open=="function"&&window.AdminSetupWizard.open():d==="onboarding"&&window.AdminOnboarding&&typeof window.AdminOnboarding.start=="function"&&(window.AdminOnboarding.reset(),window.AdminOnboarding.start())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",H),H(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:A}))})})()});var Qt=we(()=>{(function(){"use strict";let c="admin-setup-wizard-root",v="danmu.setupWizard.completed",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(r){return String(r).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},_=[{id:"server",labelKey:"setupWizardStepServer"},{id:"theme",labelKey:"setupWizardStepTheme"},{id:"moderation",labelKey:"setupWizardStepModeration"},{id:"done",labelKey:"setupWizardStepDone"}],B=[{name:"default",labelKey:"setupWizardThemeDefaultLabel",descriptionKey:"setupWizardThemeDefaultDesc",colors:["#7dd3fc","#e2e8f0","#fbbf24","#86efac"]},{name:"neon",labelKey:"setupWizardThemeNeonLabel",descriptionKey:"setupWizardThemeNeonDesc",colors:["#38bdf8","#fbbf24","#86efac","#f87171"]},{name:"retro",labelKey:"setupWizardThemeRetroLabel",descriptionKey:"setupWizardThemeRetroDesc",colors:["#f97316","#facc15","#fb7185","#60a5fa"]},{name:"cinema",labelKey:"setupWizardThemeCinemaLabel",descriptionKey:"setupWizardThemeCinemaDesc",colors:["#f5d08a","#fef3c7","#94a3b8","#e5e7eb"]}];function L(r){return r?r.label?r.label:r.labelKey?ServerI18n.t(r.labelKey):r.name||r.id||"\u2014":"\u2014"}function D(r){return r?r.descriptionKey?ServerI18n.t(r.descriptionKey):r.description||"":""}let T={open:!1,step:0,themes:B.slice(),activeTheme:B[0].name,selectedTheme:B[0].name,publicUrl:"",publicUrlWarning:"",moderationRules:[{id:"ratelimit",labelKey:"setupWizardModRateLimitLabel",descKey:"setupWizardModRateLimitDesc",route:"moderation/ratelimit"},{id:"words",labelKey:"setupWizardModSensitiveLabel",descKey:"setupWizardModSensitiveDesc",route:"moderation/blacklist"},{id:"bans",labelKey:"setupWizardModFingerprintLabel",descKey:"setupWizardModFingerprintDesc",route:"moderation/bans"}],readiness:null};function N(){T.publicUrl||(T.publicUrl=window.location.origin+"/"),fetch("/admin/qr/public",{credentials:"same-origin"}).then(r=>r.ok?r.json():null).then(r=>{if(!r||!r.url)return;let e=r.url+"/",t="";r.source==="unavailable"&&(t=r.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:r.blocked_host}):ServerI18n.t("joinUrlLocalOnly")),!(e===T.publicUrl&&t===T.publicUrlWarning)&&(T.publicUrl=e,T.publicUrlWarning=t,T.open&&E())}).catch(()=>{})}function M(){let r=(window.location.hash.match(/^#\/(\w[\w-]*)/)||[])[1]||"";r==="setup"&&!T.open?y():r!=="setup"&&T.open&&b({silent:!0})}let $;function y(){T.open||($=document.activeElement),T.open=!0,T.step=0,N(),document.body.dataset.setupWizardOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",P()),d()),a(),x(),E(),document.querySelector(".admin-setup-close")?.focus({preventScroll:!0})}function b(r){let e=r&&r.silent;T.open=!1,document.body.dataset.setupWizardOpen="";let t=document.getElementById(c);if(t&&t.remove(),$?.isConnected&&$.focus({preventScroll:!0}),$=null,!e&&window.location.hash==="#/setup"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function P(){return`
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
      </div>`}function E(){let r=document.getElementById(c);if(!r)return;r.querySelectorAll(".admin-setup-step").forEach(function(U,V){U.classList.toggle("is-done",V<T.step),U.classList.toggle("is-active",V===T.step),V===T.step?U.setAttribute("aria-current","step"):U.removeAttribute("aria-current")}),r.querySelectorAll(".admin-setup-step-sep").forEach(function(U,V){U.classList.toggle("is-done",V<T.step)});let e=r.querySelector("[data-setup-meta]");e&&(e.textContent=ServerI18n.t("setupWizardStepMeta",{current:T.step+1,total:_.length}));let t=r.querySelector('[data-setup-action="prev"]');t&&(t.disabled=T.step===0);let n=r.querySelector('[data-setup-action="next"]');if(n){let U=_[T.step].id;n.textContent=ServerI18n.t("setupWizardNext")}let f=r.querySelector("[data-setup-foot]");f&&(f.hidden=_[T.step].id==="done");let I=r.querySelector("[data-setup-content]");if(!I)return;let C=_[T.step].id,F=I.contains(document.activeElement)&&document.activeElement.matches("[data-setup-theme]");C==="server"?I.innerHTML=A():C==="moderation"?I.innerHTML=H():C==="theme"?I.innerHTML=l():I.innerHTML=w(),i(C),F&&I.querySelector("[data-setup-theme].is-selected")?.focus({preventScroll:!0}),C==="done"&&I.querySelector("[data-setup-complete-cta]")?.focus()}function A(){let r=T.readiness,e=r?Number(r.overlay_count)||0:null,t=e!==null&&e>0,f=[{ok:!T.publicUrlWarning,title:ServerI18n.t("setupWizardReadyServer"),value:T.publicUrlWarning||T.publicUrl},{ok:t,unknown:e===null,title:ServerI18n.t("setupWizardReadyDisplay"),value:t?ServerI18n.t("setupWizardReadyDisplayOk",{n:e}):ServerI18n.t("setupWizardReadyDisplayNone"),goto:"#/overlay"},{ok:!!(T.activeTheme||T.selectedTheme),title:ServerI18n.t("setupWizardReadyTheme"),value:L(T.themes.filter(function(I){return(I.name||I.id)===(T.selectedTheme||T.activeTheme)})[0]||T.themes[0])},{ok:!1,title:ServerI18n.t("setupWizardReadyViewerTest"),value:ServerI18n.t("setupWizardReadyViewerTestDesc"),goto:"#/viewer"}].map(function(I){let C=I.unknown?"is-unknown":I.ok?"is-done":"is-pending",F=I.unknown?"?":I.ok?"\u2713":"!",U='<span class="admin-setup-ready-title">'+p(I.title)+'</span><span class="admin-setup-ready-value">'+p(I.value||"")+"</span>",V=I.goto?'<a class="admin-setup-ready-go" href="'+I.goto+'" data-setup-goto="'+I.goto+'">'+p(ServerI18n.t("setupWizardModGo"))+'<span aria-hidden="true">\u203A</span></a>':"";return'<div class="admin-setup-ready-row '+C+'"><span class="admin-setup-ready-mark" aria-hidden="true">'+F+"</span>"+U+V+"</div>"}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${p(ServerI18n.t("setupWizardStepServer"))}</h2>
        <p class="admin-setup-step-desc">${p(ServerI18n.t("setupWizardServerDesc"))}</p>
        <div class="admin-setup-ready-list">${f}</div>
      </div>`}async function x(){try{let r=await fetch("/overlay_status",{credentials:"same-origin"});if(!r.ok)throw new Error("HTTP "+r.status);let e=await r.json();T.readiness={overlay_count:Number(e.overlay_count)||0,mode:e.mode||""}}catch{T.readiness=null}T.open&&_[T.step].id==="server"&&E()}function H(){let r=T.moderationRules.map(function(e){return`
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
      </div>`}let k=["default","neon","retro","cinema"];function m(){let r={};return(T.themes||[]).forEach(function(e){r[e.name||e.id]=e}),k.map(function(e){let t=B.filter(function(f){return f.name===e})[0],n=r[e];return t?{name:e,label:n&&n.label,labelKey:t.labelKey,descriptionKey:t.descriptionKey,colors:t.colors}:n}).filter(Boolean)}function l(){let r=m();return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardThemeStepTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardThemeDesc")}</p>
        <div class="admin-setup-theme-grid">
          ${r.map(function(e){let t=e.name||e.id||"",n=(T.selectedTheme||T.activeTheme)===t,f=(e.colors||[]).slice(0,4);return`
              <button type="button" class="admin-setup-theme-card${n?" is-selected":""}" aria-pressed="${n}" data-setup-theme="${p(t)}">
                ${n?'<span class="admin-setup-theme-check">\u2713</span>':""}
                <div class="admin-setup-theme-swatch">
                  ${f.map(function(I,C){let F=["+1",ServerI18n.t("setupWizardThemeSwatchLaugh"),"\u{1F525}","\u2728"];return`<span class="admin-setup-theme-swatch-token" style="color:${p(I)};font-size:${10+C*2}px;text-shadow:0 0 6px ${p(I)}66;">${F[C]||"\xB7"}</span>`}).join("")}
                </div>
                <div class="admin-setup-theme-name">${p(L(e))}</div>
                <div class="admin-setup-theme-sub">${p(D(e))}</div>
              </button>`}).join("")}
        </div>
      </div>`}function w(){let r=(function(){for(let e=0;e<T.themes.length;e+=1){let t=T.themes[e];if((t.name||t.id)===(T.selectedTheme||T.activeTheme))return L(t)}return T.selectedTheme||T.activeTheme||"\u2014"})();return`
      <div class="admin-setup-step-pad admin-setup-done">
        <div class="admin-setup-done-icon">\u2713</div>
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardDoneTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardDoneDesc")}</p>
        <div class="admin-setup-done-summary">
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepServer")}</span><span class="v">${p(T.publicUrlWarning||T.publicUrl)}</span></div>
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepTheme")}</span><span class="v">${p(r)}</span></div>
        </div>
        <div class="admin-setup-done-next">
          <a class="admin-setup-done-link" href="#/moderation" data-setup-goto="#/moderation">${p(ServerI18n.t("setupWizardStepModeration"))}<span aria-hidden="true">\u203A</span></a>
          <a class="admin-setup-done-link" href="#/overlay" data-setup-goto="#/overlay">${p(ServerI18n.t("adminRouteTitle_overlay"))}<span aria-hidden="true">\u203A</span></a>
        </div>
        <button type="button" class="admin-setup-done-cta" data-setup-complete-cta>${ServerI18n.t("setupWizardEnterConsole")}</button>
      </div>`}function d(){let r=document.getElementById(c);r&&(r.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),b();return}if(e.key!=="Tab")return;let t=[...r.querySelectorAll("button:enabled, a[href], input:enabled, select:enabled")].filter(I=>I.getClientRects().length&&I.tabIndex>=0),n=t[0],f=t[t.length-1];(e.shiftKey&&e.target===n||!e.shiftKey&&e.target===f)&&(e.preventDefault(),(e.shiftKey?f:n).focus())}),r.addEventListener("click",function(e){if(e.target===r){b();return}let t=e.target.closest("[data-setup-action]");if(t){if(t.dataset.setupAction==="close"){b();return}if(t.dataset.setupAction==="prev"&&T.step>0){T.step-=1,E();return}t.dataset.setupAction==="next"&&s()}}))}function i(r){let e=document.getElementById(c);if(e){if(r==="moderation"||r==="done"||r==="server"){if(e.querySelectorAll("[data-setup-goto]").forEach(function(t){t.addEventListener("click",function(){b();let n=t.dataset.setupGoto;n&&(window.location.hash=n)})}),r==="done"){let t=e.querySelector("[data-setup-complete-cta]");t&&t.addEventListener("click",u)}return}if(r==="theme"){e.querySelectorAll("[data-setup-theme]").forEach(function(t){t.addEventListener("click",function(){T.selectedTheme=t.dataset.setupTheme||T.selectedTheme,E()})});return}}}async function a(){try{let r=await fetch("/admin/themes",{credentials:"same-origin"});if(!r.ok)return;let e=await r.json(),t=Array.isArray(e.themes)?e.themes:[];if(!t.length)return;T.themes=t.map(function(n){return{name:n.name||n.id||"",label:n.label||n.display_name||n.name||"",description:n.description||"",colors:n.preview_colors||n.colors||n.palette||B[0].colors}}),T.activeTheme=e.active||T.themes[0]&&T.themes[0].name||T.activeTheme,T.selectedTheme||(T.selectedTheme=T.activeTheme),T.open&&_[T.step].id==="theme"&&E()}catch{}}async function o(){if(!T.selectedTheme||T.selectedTheme===T.activeTheme)return!0;try{let r=await window.csrfFetch("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:T.selectedTheme})});if(!r.ok)throw new Error("HTTP "+r.status);return T.activeTheme=T.selectedTheme,window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplied"),!0),!0}catch{return window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplyFailed"),!1),!1}}async function s(){if(!(_[T.step].id==="theme"&&!await o())){if(T.step<_.length-1){T.step+=1,E();return}u()}}function u(){try{localStorage.setItem(v,"1")}catch{}window.showToast&&window.showToast(ServerI18n.t("setupWizardToastComplete"),!0),b()}window.AdminSetupWizard={open:function(){try{history.replaceState(null,"","#/setup")}catch{}y()},close:function(){b()},isCompleted:function(){try{return!!localStorage.getItem(v)}catch{return!1}},__setCapabilityForTest:function(){}};function h(){window.addEventListener("hashchange",M),M()}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&h()})})()});var Xt=we(()=>{(function(){"use strict";let c="sec-poll-deepdive-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(E){return String(E).replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})},p=null;function _(){return`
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
      </div>`}function B(E){if(E.innerHTML="",!window.AdminEmpty){E.innerHTML='<div class="admin-pdd-loading">'+ServerI18n.t("pollDeepdiveEmptyTitle")+"</div>";return}let A=window.AdminEmpty.renderCustom({icon:"\u25CC",title:ServerI18n.t("pollDeepdiveEmptyTitle"),desc:ServerI18n.t("pollDeepdiveEmptyDesc"),actionLabel:ServerI18n.t("pollDeepdiveEmptyActionLabel"),action:()=>{location.hash="#/polls"}});A.classList.add("lg:col-span-2"),A.dataset.emptyKind="poll-deepdive",E.appendChild(A)}let L=["var(--color-ink-success)","var(--color-ink-accent)","var(--color-ink-warning)","var(--color-danger)"];function D(E){return E?new Date(E*1e3).toLocaleTimeString(window.ServerI18n&&ServerI18n.dateLocale&&ServerI18n.dateLocale()||void 0,{hour:"2-digit",minute:"2-digit"}):""}function T(E){if(!E||E.length<2)return"";let A=Math.max.apply(null,E.map(function(l){return l.n}).concat([1])),x=100,H=32,k=x/(E.length-1),m=E.map(function(l,w){let d=(w*k).toFixed(2),i=(H-l.n/A*(H-2)-1).toFixed(2);return d+","+i});return'<svg class="admin-pdd-timeline-svg" viewBox="0 0 '+x+" "+H+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+m.join(" ")+'" /></svg>'}function N(E){let A=E.state||(E.active?"active":"ended"),x=E.question||"\u2014",H=Array.isArray(E.options)?E.options:[],k=function(r){return Number(r.votes!=null?r.votes:r.count)||0},m=H.reduce(function(r,e){return r+k(e)},0),l=A==="active"?ServerI18n.t("pollDeepdiveStateActive"):ServerI18n.t("pollDeepdiveStateEnded",{time:D(E.ended_at)}),w=(function(){let r=Number(E.started_at)||0;if(!r)return"\u2014";let e=A==="active"?Date.now()/1e3:Number(E.ended_at)||r,t=Math.max(0,Math.floor(e-r));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")})(),d=Number(window._lastOverlayCount)||0,i=d>0?Math.round(m/d*100)+"%":"\u2014",a=d>0?ServerI18n.t("pollDeepdiveParticipationSub",{total:m,audience:d}):ServerI18n.t("pollDeepdiveParticipationUnknown"),o=(function(){let r=Array.isArray(E.questions)?E.questions:[],e=0;for(let t of r)e+=Number(t.duplicate_attempts)||0;return r.length||(e=Number(E.duplicate_attempts)||0),e})(),s=H.map(function(r,e){let t=k(r),n=m>0?t/m*100:0,f=L[e%L.length];return`
        <div class="admin-pdd-row">
          <div class="admin-pdd-row-head">
            <span class="lbl">${v(r.label||r.text||r.key||ServerI18n.t("pollDeepdiveOptionFallbackLabel",{n:e+1}))}</span>
            <span class="votes">${t} \xB7 ${n.toFixed(0)}%</span>
          </div>
          <div class="admin-pdd-row-bar">
            <div class="admin-pdd-row-fill" style="width:${n.toFixed(2)}%;background:${f}"></div>
          </div>
        </div>`}).join(""),u=Array.isArray(E.vote_timeline)?E.vote_timeline:[],h=u.length>=2?T(u):'<div class="admin-pdd-timeline-empty">'+ServerI18n.t("pollDeepdiveTimelineTooShort")+"</div>";return`
      <div class="admin-pdd-main">
        <article class="admin-pdd-card admin-pdd-header">
          <a class="admin-pdd-back" href="#/polls">\u2039 ${ServerI18n.t("adminNavPolls")}</a>
          <div class="admin-pdd-question">${v(x)}</div>
          <div class="admin-pdd-state">${v(l)}</div>
          <div class="admin-pdd-headactions">
            <button type="button" class="admin-ui-action" data-pdd-action="export-csv">${ServerI18n.t("pollDeepdiveExportCsvBtn")}</button>
            <button type="button" class="admin-ui-action is-primary" data-pdd-action="push">${ServerI18n.t("pollDeepdivePushBtn")}</button>
          </div>
        </article>

        <div class="admin-pdd-kpis">
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiTotalVotes")}</div><div class="v">${m}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiParticipation")}</div><div class="v">${i}</div><div class="sub">${v(a)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuration")}</div><div class="v">${v(w)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuplicates")}</div><div class="v">${o}</div><div class="sub">${ServerI18n.t("pollDeepdiveKpiDuplicatesSub")}</div></div>
        </div>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecDistribution")}</div>
          <div class="admin-pdd-rows">
            ${H.length?s:'<div class="admin-pdd-empty-rows">'+ServerI18n.t("pollDeepdiveNoOptions")+"</div>"}
          </div>
        </article>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecTimeline")}</div>
          <div class="admin-pdd-timeline">${h}</div>
        </article>
      </div>`}function M(){let E=document.querySelector("[data-pdd-grid]");if(E){if(!p||!p.poll_id){B(E);return}E.innerHTML=N(p)}}async function $(){try{let E=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!E.ok)return;p=await E.json(),M()}catch{}}function y(){if(!p||!Array.isArray(p.options)){window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastNoData"),!1);return}let E=[["option_label","votes","percentage"]],A=p.options.reduce(function(l,w){return l+(Number(w.votes!=null?w.votes:w.count)||0)},0);p.options.forEach(function(l,w){let d=Number(l.votes!=null?l.votes:l.count)||0,i=A>0?(d/A*100).toFixed(2):"0.00";E.push([l.label||"option_"+(w+1),d,i])});let x=E.map(function(l){return l.map(window.AdminUtils.csvCell).join(",")}).join(`
`),H=new Blob([x],{type:"text/csv;charset=utf-8"}),k=URL.createObjectURL(H),m=document.createElement("a");m.href=k,m.download="poll-"+(p.poll_id||"current")+".csv",document.body.appendChild(m),m.click(),document.body.removeChild(m),setTimeout(function(){URL.revokeObjectURL(k)},1e3),window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastCsvExported"),!0)}async function b(){try{let E=await window.csrfFetch("/admin/poll/broadcast",{method:"POST"});if(!E.ok)throw new Error("HTTP "+E.status);window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushDone"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushFailed"),!1)}}function P(){let E=document.getElementById("settings-grid");if(!E||document.getElementById(c))return;E.insertAdjacentHTML("beforeend",_());let A=document.getElementById(c);A&&A.addEventListener("click",function(x){let H=x.target.closest("[data-pdd-action]");H&&(H.dataset.pddAction==="export-csv"?y():H.dataset.pddAction==="push"&&b())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",P),P(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:5e3,tick:$}))})})()});var Zt=we(()=>{(function(){"use strict";let c="admin-message-drawer-root",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(o){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[o]})},_={open:!1,entry:null,fingerprintRecord:null,sameFpEntries:[]},B=null;function L(a){let o=a.detail&&a.detail.entry;o&&(_.open||(B=document.activeElement),_.entry=o,D(),o.data&&o.data.fingerprint&&$(o.data.fingerprint),y(o))}function D(){_.open=!0,document.body.dataset.messageDrawerOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",b()),P()),E();let a=document.querySelector("#"+c+" .admin-msgd-v4__close")||document.querySelector("#"+c+" button");if(a)try{a.focus({preventScroll:!0})}catch{}}function T(){_.open=!1,document.body.dataset.messageDrawerOpen="";let a=document.getElementById(c);if(a&&a.remove(),B&&typeof B.focus=="function"&&document.contains(B))try{B.focus({preventScroll:!0})}catch{}B=null}function N(a){if(!_.open)return;if(a.key==="Escape"){T();return}let o=document.activeElement,s=o?(o.tagName||"").toLowerCase():"";if(!(o&&(o.isContentEditable||s==="input"||s==="textarea"||s==="select"))){if(a.key==="ArrowLeft"||a.key==="k"){M(-1),a.preventDefault();return}if(a.key==="ArrowRight"||a.key==="j"){M(1),a.preventDefault();return}}}function M(a){if(!_.entry)return;let o=[];if(window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(o=window.AdminLiveFeed.getEntries()),!o.length)return;let s=o.findIndex(function(r){return r.id===_.entry.id});if(s<0)return;let u=s+-a;if(u<0||u>=o.length){window.showToast&&window.showToast(a<0?ServerI18n.t("msgDrawerNavAtNewest"):ServerI18n.t("msgDrawerNavAtOldest"),!1);return}let h=o[u];_.entry=h,_.fingerprintRecord=null,y(h),E(),h.data&&h.data.fingerprint&&$(h.data.fingerprint)}async function $(a){try{let o=await fetch("/admin/fingerprints?limit=500",{credentials:"same-origin"});if(!o.ok)return;let s=await o.json(),h=(Array.isArray(s.records)?s.records:[]).find(function(r){return r.fingerprint===a});_.fingerprintRecord=h||null,E()}catch{}}function y(a){let o=a.data&&a.data.fingerprint;if(!o){_.sameFpEntries=[];return}let s=[];window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(s=window.AdminLiveFeed.getEntries()),_.sameFpEntries=s.filter(function(u){return(u.data&&u.data.fingerprint||u.fingerprint||"")===o}).slice(0,8)}function b(){return`
      <div id="${c}" class="admin-msgd-overlay" role="dialog" aria-modal="true" aria-labelledby="msgd-title">
        <div class="admin-msgd-backdrop" data-msgd-action="close"></div>
        <aside class="admin-msgd-drawer" data-msgd-body></aside>
      </div>`}function P(){let a=document.getElementById(c);a&&a.addEventListener("click",function(o){let s=o.target.closest("[data-msgd-action]");if(!s)return;o.stopPropagation();let u=s.dataset.msgdAction;u==="close"?T():u==="ban-fp"?m():u==="ban-fp-quick"?k():u==="recall-msg"?w():u==="blacklist-kw"?d():u==="reply"?i():u==="prev"?M(-1):u==="next"&&M(1)})}function E(){let a=document.getElementById(c);if(!a)return;let o=a.querySelector("[data-msgd-body]");o&&(o.innerHTML=A())}function A(){let a=_.entry;if(!a)return`<div class="admin-msgd-empty">${ServerI18n.t("msgDrawerEmptyState")}</div>`;let o=a.data||{},s=o.fingerprint||"\u2014",u=s==="\u2014"?"\u2014":s.slice(0,8),h=s==="\u2014"?"\u2014":s.slice(0,12),r=a.ts?x(a.ts):"\u2014",e=o.nickname||ServerI18n.t("msgDrawerAnonymous"),t=_.fingerprintRecord||{},n=Number(t.message_count)||0,f=Number(t.violation_count)||0,I=_.sameFpEntries||[],C=I.length?Math.round(I.reduce((U,V)=>U+((V.data||V).text||"").length,0)/I.length):(o.text||"").length,F=0;for(let U=0;U<s.length;U++)F=F*31+s.charCodeAt(U)&65535;return F=F%360,`
      <header class="admin-msgd-v4__topbar">
        <span class="admin-msgd-v4__spacer"></span>
        <button type="button" class="admin-msgd-v4__close" data-msgd-action="close" title="${ServerI18n.t("msgDrawerCloseTitle")}">${window.AdminUtils.closeIcon}</button>
      </header>

      <div class="admin-msgd-v4__header">
        <span class="admin-msgd-v4__avatar" style="background: oklch(0.65 0.18 ${F})">${p((e||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-msgd-v4__id">
          <div class="admin-msgd-v4__nick">@${p(e)}</div>
          <div class="admin-msgd-v4__fp">fp:${p(h)}</div>
        </div>
        <span class="admin-msgd-v4__ts">${p(r)}</span>
      </div>

      <div class="admin-msgd-v4__body">${p(o.text||"")}</div>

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
          <div><div class="k">${ServerI18n.t("msgDrawerStatTotalMessages")}</div><div class="v">${n||I.length}</div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatAvgLength")}</div><div class="v dim">${C}<span class="u">${ServerI18n.t("msgDrawerCharUnit")}</span></div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatSensitiveHits")}</div><div class="v ${f>0?"warn":"good"}">${f}</div></div>
        </div>
        <div class="admin-msgd-v4__sender-meta">
          IP \xB7 ${p(o.ip||"\u2014")}<br/>
          UA \xB7 ${p(o.user_agent||o.ua||"\u2014")}
        </div>
      </section>

      <section class="admin-msgd-v4__section">
        <!-- D-4 i18n: same deferred EN\xB7\u4E2D\u6587 bilingual monolabel pattern as
             SENDER PROFILE above \u2014 left untouched. -->
        <div class="admin-msgd-v4__seclabel">${ServerI18n.t("msgDrawerSecModeration")}</div>
        <div class="admin-msgd-v4__mod-buttons">
          <button type="button" class="admin-msgd-v4__modbtn is-ban" data-msgd-action="ban-fp" ${s==="\u2014"?"disabled":""}>${p(ServerI18n.t("msgdBanFpBtn"))}</button>
          <!-- 2026-10-29\uFF1A\u539F\u672C\u9019\u88E1\u662F\u300C\u975C\u97F3\u6307\u7D0B\u300D\uFF0B\u300C\u25D1 Mask\u300D\u5169\u9846\u3002
               \u975C\u97F3\u8207\u5C01\u7981\u6253\u7684\u662F\u540C\u4E00\u652F API\uFF08\u540C\u4E00\u500B\u6C38\u4E45\u6548\u679C\uFF09\uFF0C\u800C Mask \u5176\u5BE6\u662F
               \u628A\u6574\u53E5\u6587\u672C\u52A0\u9032\u9ED1\u540D\u55AE\u2014\u2014\u5169\u9846\u90FD\u5728\u627F\u8AFE\u4E00\u500B\u4E0D\u5B58\u5728\u7684\u9078\u9805\u3002
               \u63DB\u6210\u771F\u7684\u505A\u5F97\u5230\u7684\u4E8B\uFF1A\u628A\u9019\u4E00\u5247\u5F9E\u5927\u87A2\u5E55\u64A4\u4E0B\u3002 -->
          <button type="button" class="admin-msgd-v4__modbtn is-mask" data-msgd-action="recall-msg" ${o.message_id?"":"disabled"}>${p(ServerI18n.t("lfRecallBtn"))}</button>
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
    `}function x(a){try{let o=new Date(a),s=String(o.getHours()).padStart(2,"0"),u=String(o.getMinutes()).padStart(2,"0"),h=String(o.getSeconds()).padStart(2,"0");return s+":"+u+":"+h}catch{return"\u2014"}}function H(a){let o;if(typeof a=="number")o=a*1e3;else if(typeof a=="string")o=new Date(a).getTime();else return"\u2014";if(!o)return"\u2014";let s=(Date.now()-o)/1e3;return s<60?ServerI18n.t("msgDrawerSecAgo",{n:Math.floor(s)}):s<3600?ServerI18n.t("msgDrawerMinAgo",{n:Math.floor(s/60)}):s<86400?ServerI18n.t("msgDrawerHourAgo",{n:Math.floor(s/3600)}):ServerI18n.t("msgDrawerDayAgo",{n:Math.floor(s/86400)})}async function k(a,o,s){let u=_.entry&&_.entry.data&&_.entry.data.fingerprint;if(!u)return;let h=parseInt(o||0,10)||0,r=await window.AdminModeration.applyFingerprintBan(u,{seconds:h,reason:a});if(!r.ok){window.showToast&&window.showToast(ServerI18n.t("msgDrawerBanFailed",{msg:r.error||""}),!1);return}let e=s||(h>0?ServerI18n.t("msgDrawerSecondsLabel",{n:h}):ServerI18n.t("msgDrawerPermanent"));window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:u.slice(0,8),label:e}),!0),T()}async function m(){let a=_.entry&&_.entry.data||{},o=a.fingerprint||"\u2014";if(o==="\u2014")return;let s=await window.AdminModeration.chooseFingerprintBan({fp:o,nick:a.nickname||ServerI18n.t("msgDrawerAnonymous"),meta:"IP \xB7 "+(a.ip||"\u2014")+" \xB7 "+(a.user_agent||a.ua||"\u2014")});if(s)return k(s.reason,s.seconds,s.label)}function l(){}async function w(){let a=_.entry,o=a&&a.data&&a.data.message_id;if(!o)return;if(!(await window.AdminModeration.recall(o)).ok){window.showToast&&window.showToast(ServerI18n.t("lfRecallFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("lfRecallDone"),!0),T()}async function d(){let a=_.entry&&_.entry.data&&_.entry.data.text;if(!a)return;await window.AdminModeration.blockKeyword(a)&&T()}async function i(){let a=document.querySelector("[data-msgd-reply]"),o=a?a.value.trim():"";if(o)try{let s=await window.csrfFetch("/admin/broadcast/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:o})});if(!s.ok)throw new Error("HTTP "+s.status);window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplySent"),!0),a&&(a.value="")}catch(s){window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplyFailed",{msg:s.message||""}),!1)}}window.AdminMessageDrawer={open:function(a){document.dispatchEvent(new CustomEvent("admin:message-detail-open",{detail:{entry:a}}))},close:T},document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(document.addEventListener("admin:message-detail-open",L),document.addEventListener("keydown",N))})})()});var en=we(()=>{(function(){"use strict";let c="danmu.notifications.read",v="danmu.notifications.archived",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(r){return String(r).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},_={items:[],refreshTimer:0};function B(r){try{let e=localStorage.getItem(r);if(!e)return new Set;let t=JSON.parse(e);return new Set(Array.isArray(t)?t:[])}catch{return new Set}}function L(r,e){try{localStorage.setItem(r,JSON.stringify(Array.from(e)))}catch{}}function D(r){let e=B(c);e.add(r),L(c,e)}async function T(){let r=[N().catch(function(){return[]}),y().catch(function(){return[]}),b().catch(function(){return[]}),P().catch(function(){return[]})],t=(await Promise.all(r)).flat();t.sort(function(n,f){return(f.ts||0)-(n.ts||0)}),_.items=t,k(),w()&&m()}async function N(){let r=await fetch("/admin/integrations/fire-token/audit",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json();return(Array.isArray(e.events)?e.events:[]).map(function(n,f){let I=(Number(n.ts)||0)*1e3,C="tok-"+(n.ts||f)+"-"+(n.kind||"x"),F=n.kind||"?",U="info",V=ServerI18n.t("notifTitleFireTokenEvent");if(F==="rotated")U="info",V=ServerI18n.t("notifTitleFireTokenRotated");else if(F==="revoked")U="warn",V=ServerI18n.t("notifTitleFireTokenRevoked");else if(F==="toggled"){let oe=n.meta&&n.meta.enabled;U=oe?"good":"warn",V=ServerI18n.t("notifTitleFireTokenToggled",{state:oe?ServerI18n.t("notifStateEnabled"):ServerI18n.t("notifStateDisabled")})}return{id:C,sev:U,src:"Fire Token",ts:I,title:V,desc:ServerI18n.t("notifDescEventType",{kind:F})+(n.meta?" \xB7 "+JSON.stringify(n.meta):""),raw:n}})}function M(r){let e=typeof r=="string"?r:JSON.stringify(r||""),t=5381;for(let n=0;n<e.length;n++)t=(t<<5)+t+e.charCodeAt(n)>>>0;return t.toString(36)}function $(r,e,t){return r+(e.id?String(e.id):t)}async function y(){let r=await fetch("/admin/filters/events",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json();return(Array.isArray(e.events)?e.events:[]).map(function(n,f){let I=(Number(n.ts)||0)*1e3,C="flt-"+(n.ts||0)+"-"+(n.seq!=null?"s"+n.seq:(n.action||"x")+"-"+M([n.rule_id,n.text_excerpt])),F=n.action||"match";return{id:C,sev:F==="drop"?"warn":"info",src:"Moderation",ts:I,title:ServerI18n.t("notifTitleFilterHit",{action:F}),desc:ServerI18n.t("notifDescFilterHit",{rule:n.rule_id||"?",text:(n.text_excerpt||"").slice(0,60)}),raw:n}})}async function b(){let r=await fetch("/admin/audit?source=webhooks&limit=100",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json();return(Array.isArray(e.events)?e.events:[]).map(function(n,f){let I=(Number(n.ts)||0)*1e3,C=String(n.kind||"?");return{id:$("wh-",n,(n.ts||0)+"-"+C+"-"+M([n.actor,n.meta])),sev:C==="unregister"?"warn":"info",src:"Webhooks",ts:I,title:ServerI18n.t("notifTitleWebhookEvent",{kind:C}),desc:ServerI18n.t("notifDescWebhookEvent",{actor:n.actor||"system"})+(n.meta?" \xB7 "+JSON.stringify(n.meta):""),raw:n}})}async function P(){let r=await fetch("/admin/audit?limit=120",{credentials:"same-origin"});if(!r.ok)return[];let e=await r.json(),t=Array.isArray(e.events)?e.events:[],n=new Set(["auth","broadcast","system","session","sessions"]);return t.filter(function(f){return n.has(String(f.source||""))?!(String(f.source)==="auth"&&(f.kind==="login"||f.kind==="logout")):!1}).map(function(f){let I=(Number(f.ts)||0)*1e3,C=String(f.kind||"?"),F=$("sys-",f,(f.ts||0)+"-"+(f.source||"x")+"-"+C+"-"+M([f.actor,f.meta])),U=C==="login_failed"?"warn":"info",V=f.source==="broadcast"&&C==="mode_changed"?f.meta?.to:null;return{id:F,sev:U,src:"System",ts:I,title:V==="live"?ServerI18n.t("uiDisplayEnabled"):V==="standby"?ServerI18n.t("uiDisplayOff"):ServerI18n.t("notifTitleSystemEvent",{kind:C}),desc:ServerI18n.t("notifDescSystemEvent",{source:f.source||"?",actor:f.actor||"system"}),raw:f}})}let E="admin-notif-panel",A={Moderation:{key:"adminNavModeration",hash:"#/moderation"},Webhooks:{key:"adminNavIntegrations",hash:"#/system/webhooks"},"Fire Token":{key:"adminNavIntegrations",hash:"#/system/integrations"},System:{key:"adminNavSystem",hash:"#/events"}};function x(r){let e=A[r];return e?ServerI18n.t(e.key):r}function H(){let r=B(c),e=B(v);return _.items.filter(t=>!r.has(t.id)&&!e.has(t.id))}function k(){let r=document.querySelector("[data-notif-badge]");if(!r)return;let e=H().length;r.textContent=e>99?"99+":String(e),r.hidden=e===0}function m(){let r=document.getElementById(E);if(!r)return;let e=r.contains(document.activeElement)?document.activeElement:null,t=H().slice(0,20),n=t.length?t.map(f=>{let I=A[f.src];return'<li class="admin-notif__item" data-sev="'+p(f.sev)+'"><div class="admin-notif__text">'+p(f.title)+'</div><div class="admin-notif__meta">'+p(x(f.src))+" \xB7 "+p(l(f.ts))+"</div>"+(I?'<button type="button" class="admin-notif__action" data-notif-go="'+p(I.hash)+'" data-notif-id="'+p(f.id)+'">'+p(ServerI18n.t("notifViewBtn"))+"</button>":"")+"</li>"}).join(""):'<li class="admin-notif__empty">'+p(ServerI18n.t("notifEmpty"))+"</li>";r.innerHTML='<div class="admin-notif__head"><span class="admin-notif__title">'+p(ServerI18n.t("adminRouteTitle_notifications"))+'</span><button type="button" class="admin-notif__readall" data-notif-readall>'+p(ServerI18n.t("notifMarkAllRead"))+'</button></div><ul class="admin-notif__list">'+n+"</ul>",e&&(Array.from(r.querySelectorAll("[data-notif-id]")).find(I=>I.dataset.notifId===e.dataset.notifId)||r.querySelector("[data-notif-readall]")).focus({preventScroll:!0})}function l(r){if(!r)return"\u2014";let e=(Date.now()-r)/1e3;return e<60?ServerI18n.t("notifTimeSecAgo",{n:Math.floor(e)}):e<3600?ServerI18n.t("notifTimeMinAgo",{n:Math.floor(e/60)}):e<86400?ServerI18n.t("notifTimeHourAgo",{n:Math.floor(e/3600)}):ServerI18n.t("notifTimeDayAgo",{n:Math.floor(e/86400)})}function w(){let r=document.getElementById(E);return!!r&&!r.hidden}function d(){let r=document.getElementById(E);r&&(m(),r.hidden=!1,document.getElementById("admin-notif-bell")?.setAttribute("aria-expanded","true"),r.querySelector("[data-notif-readall]").focus({preventScroll:!0}),_.refreshTimer||(_.refreshTimer=setInterval(T,3e4)))}function i(){(location.hash||"").replace(/^#\/?/,"").split("/")[0]==="notifications"&&d()}function a(){let r=document.getElementById(E),e=document.getElementById("admin-notif-bell");e?.setAttribute("aria-expanded","false"),r?.contains(document.activeElement)&&e?.focus({preventScroll:!0}),r&&(r.hidden=!0),_.refreshTimer&&(clearInterval(_.refreshTimer),_.refreshTimer=0)}function o(){w()?a():d()}function s(){let r=document.querySelector(".admin-dash-topbar-actions");if(!r||document.getElementById("admin-notif-bell"))return;let e=document.createElement("button");if(e.id="admin-notif-bell",e.type="button",e.className="admin-dash-search is-icon-only admin-notif-bell",e.setAttribute("aria-haspopup","dialog"),e.setAttribute("aria-controls",E),e.setAttribute("aria-expanded",String(w())),e.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),e.title=ServerI18n.t("adminRouteTitle_notifications"),e.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10a6.5 6.5 0 0 1 13 0c0 4 2 5 2 7h-17c0-2 2-3 2-7ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1.5"/></svg><span class="admin-notif-bell__badge" data-notif-badge hidden>0</span>',r.insertBefore(e,r.firstChild),!document.getElementById(E)){let t=document.createElement("div");t.id=E,t.className="admin-notif",t.setAttribute("role","dialog"),t.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),t.hidden=!0,document.body.appendChild(t)}k(),i()}function u(){document.addEventListener("click",r=>{if(r.target.closest("#admin-notif-bell")){r.preventDefault(),o();return}let e=r.target.closest("[data-notif-go]");if(e){D(e.dataset.notifId),a(),location.hash=e.dataset.notifGo,k();return}if(r.target.closest("[data-notif-readall]")){H().forEach(t=>D(t.id)),m(),k();return}w()&&!r.target.closest("#"+E)&&a()}),document.addEventListener("keydown",r=>{r.key==="Escape"&&w()&&a()}),window.addEventListener("hashchange",i),i()}function h(){s(),T()}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(s).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),u(),h()})})()});var tn=we(()=>{(function(){"use strict";let c="sec-audit-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(d){return String(d).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},p={auth:{label:"Auth"},fire_token:{label:"Fire Token"},broadcast:{label:"Desktop"},moderation:{label:"Moderation"},session:{label:"Session"}},_={events:[],filterActor:"all",filterSeverity:"all"};function B(){return`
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
      </div>`}function L(d){if(!d)return"\u2014";try{let i=new Date(Number(d)*1e3),a=String(i.getHours()).padStart(2,"0"),o=String(i.getMinutes()).padStart(2,"0"),s=String(i.getSeconds()).padStart(2,"0");return`${a}:${o}:${s}`}catch{return"\u2014"}}function D(d){let i=String(d.action||d.kind||"").toLowerCase();return/(block|ban|revoke|delete|kick|reject|drop)/.test(i)?"danger":/(fail|error|timeout|warn|rate|deny|denied|limit)/.test(i)?"warn":"info"}function T(d){return d==="danger"?"var(--hud-crimson, #f87171)":d==="warn"?"var(--hud-amber, #fbbf24)":"var(--color-text-muted, #94a3b8)"}function N(d){return _.filterActor==="all"||String(d.actor||"").toLowerCase()===_.filterActor}function M(d){return _.filterSeverity==="all"||D(d)===_.filterSeverity}function $(){return _.events.filter(function(d){return N(d)&&M(d)})}function y(d){let i=d&&d.meta&&typeof d.meta=="object"?d.meta:{};return i.target||i.keyword||i.fp||i.fingerprint||i.name||i.mode||i.session||i.hook_id||d.target||""}function b(d,i){let a=d!=null,o=i!=null;if(!a&&!o)return"";let s=a?v(JSON.stringify(d)):"",u=o?v(JSON.stringify(i)):"";return a?`<span class="admin-audit-diff"><span class="admin-audit-diff-b">${s}</span> \u2192 <span class="admin-audit-diff-a">${u}</span></span>`:`<span class="admin-audit-diff"><span class="admin-audit-diff-a">${u}</span></span>`}function P(d){let i=d&&d.meta&&typeof d.meta=="object"?d.meta:{},a=[];d.detail&&a.push(`<span>${v(String(d.detail))}</span>`);let o=b(d.before,d.after);o&&a.push(o);let s=Object.assign({},i);if(["target","keyword","fp","fingerprint","name","mode","session","hook_id"].forEach(function(h){delete s[h]}),Object.keys(s).length&&a.push(`<code class="admin-ui-code admin-audit-meta-extra">${v(JSON.stringify(s))}</code>`),!a.length){let h=p[d.source]&&p[d.source].label||d.source||"system";a.push(`<span>${v(String(h))}</span>`)}return a.join(" ")}function E(d){return d==="admin"?"admin-ui-pill admin-audit-row-pill is-admin":d==="system"?"admin-ui-pill admin-audit-row-pill":"admin-ui-pill admin-audit-row-pill is-generic"}function A(){let d=document.querySelector("[data-audit-rows]");if(!d)return;let i=$();if(!i.length){d.innerHTML=`<div class="admin-audit-empty">${ServerI18n.t("auditNoMatch")}</div>`;return}d.innerHTML=i.map(function(a){let o=D(a),s=T(o),u=String(a.actor||"system"),h=y(a);return`
        <div class="admin-ui-timeline-row admin-audit-timeline-row" data-severity="${o}">
          <div class="admin-ui-stamp admin-audit-cell-stamp">
            <span class="admin-ui-time admin-audit-ts">${v(L(a.ts))}</span>
            <span class="admin-ui-dot admin-audit-sev-dot" style="background:${s};box-shadow:0 0 6px ${s}"></span>
          </div>
          <div class="admin-ui-row-body admin-audit-cell-body">
            <div class="admin-ui-row-head admin-audit-row-head">
              <span class="${E(u)}">${v(u)}</span>
              <span class="admin-ui-row-action admin-audit-event-action">${v(String(a.action||a.kind||"\u2014"))}</span>
              ${h?`<span class="admin-ui-target admin-audit-target">\u2192 ${v(String(h))}</span>`:""}
            </div>
            <div class="admin-ui-row-detail admin-audit-row-detail">${P(a)}</div>
          </div>
        </div>`}).join("")}function x(){let d=document.querySelector("[data-audit-summary]");if(!d)return;let i=$().length,a=_.filterActor==="all"?ServerI18n.t("auditAllRoles"):_.filterActor,o=_.filterSeverity==="all"?ServerI18n.t("auditAllLevels"):_.filterSeverity.toUpperCase();d.textContent=ServerI18n.t("auditSummaryLine",{n:i,actor:a,sev:o})}function H(){document.querySelectorAll("[data-audit-actor-filter]").forEach(function(d){d.classList.toggle("is-active",d.dataset.auditActorFilter===_.filterActor)}),document.querySelectorAll("[data-audit-severity-filter]").forEach(function(d){d.classList.toggle("is-active",d.dataset.auditSeverityFilter===_.filterSeverity)})}async function k(){try{let d=await fetch("/admin/audit?limit=200",{credentials:"same-origin"});if(!d.ok)return;let i=await d.json(),a=Array.isArray(i.events)?i.events.slice():[];a.sort(function(o,s){return Number(s.ts||0)-Number(o.ts||0)}),_.events=a,H(),A(),x()}catch{}}function m(){let d=$();if(!d.length){window.showToast&&window.showToast(ServerI18n.t("auditNothingToExport"),!1);return}let i=new Blob([JSON.stringify(d,null,2)],{type:"application/json;charset=utf-8"}),a=URL.createObjectURL(i),o=document.createElement("a");o.href=a,o.download="audit-"+new Date().toISOString().slice(0,10)+".json",document.body.appendChild(o),o.click(),document.body.removeChild(o),setTimeout(function(){URL.revokeObjectURL(a)},1e3),window.showToast&&window.showToast(ServerI18n.t("auditToastExported",{n:d.length}),!0)}function l(){let d=document.getElementById(c);d&&d.addEventListener("click",function(i){let a=i.target.closest("[data-audit-actor-filter]");if(a){_.filterActor=a.dataset.auditActorFilter||"all",H(),A(),x();return}let o=i.target.closest("[data-audit-severity-filter]");if(o){let s=o.dataset.auditSeverityFilter||"all";_.filterSeverity=_.filterSeverity===s?"all":s,H(),A(),x();return}if(i.target.closest("[data-audit-export]")){m();return}i.target.closest("[data-audit-refresh]")&&k()})}function w(){let d=document.getElementById("settings-grid");!d||document.getElementById(c)||(d.insertAdjacentHTML("beforeend",B()),l())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",w),w(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:k}))})})()});var nn=we(()=>{(function(){"use strict";let c="sec-audience-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(e){return String(e).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},p=["#38bdf8","#fbbf24","#86efac","#f87171","#94a3b8","#64748b","#334155","#1e293b"],_=20,B={records:[],filter:"all",shown:_,search:"",sort:"msgs",selectedFp:null,detailMessages:[],detailLoading:!1};function L(e){if(!e)return p[0];let t=0;for(let n=0;n<e.length;n++)t=t*31+e.charCodeAt(n)>>>0;return p[t%p.length]}function D(e){if(!e)return"\u2014";let t=typeof e=="number"?e*1e3:new Date(e).getTime();if(!t)return"\u2014";let n=Math.max(0,(Date.now()-t)/1e3);return n<60?Math.floor(n)+"s":n<3600?Math.floor(n/60)+"m":n<86400?Math.floor(n/3600)+"h":Math.floor(n/86400)+"d"}function T(e){return e==="blocked"||e==="high"?"is-danger":e==="mid"?"is-warn":"is-success"}function N(){return`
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
      </div>`}function M(){let e=B.search.trim().toLowerCase(),t=B.records.slice();return e&&(t=t.filter(function(n){return String(n.nickname||"").toLowerCase().indexOf(e)!==-1||String(n.hash||"").toLowerCase().indexOf(e)!==-1})),t.sort(function(n,f){return B.sort==="last_seen"?(Number(f.last_seen)||0)-(Number(n.last_seen)||0):(Number(f.msgs)||0)-(Number(n.msgs)||0)}),B.filter==="all"?t:B.filter==="flagged"?t.filter(function(n){return n.state==="flagged"||n.state==="blocked"}):B.filter==="extension"?t.filter(function(n){return n.fingerprint&&(n.fingerprint.indexOf("slido")===0||n.fingerprint.indexOf("ext_")===0)}):t}function $(){let e=document.querySelector("[data-aud-stats]");if(!e)return;let t=B.records,n=t.length,f=t.filter(function(U){return U.state==="flagged"}).length,I=t.filter(function(U){return U.state==="blocked"}).length,C=t.reduce(function(U,V){return U+(Number(V.msgs)||0)},0),F=t.filter(function(U){let V=U.last_seen;if(!V)return!1;let oe=typeof V=="number"?V*1e3:new Date(V).getTime();return(Date.now()-oe)/1e3<300}).length;e.innerHTML=`
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatCurrentFp")}</div><div class="v">${n}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatActive5min")}</div><div class="v" style="color: var(--color-ink-success)">${F}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatTotalMsgs")}</div><div class="v" style="color: var(--color-ink-accent)">${C}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatFlagged")}</div><div class="v" style="color: var(--color-ink-warning)">${f}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatBlocked")}</div><div class="v" style="color: var(--color-ink-error)">${I}</div></div>`}function y(){let e=document.querySelector("[data-aud-filters]");if(!e)return;let t=B.records.length,n=B.records.filter(function(f){return f.state==="flagged"||f.state==="blocked"}).length;e.innerHTML=`
      <button type="button" class="admin-ui-chip admin-aud-filter ${B.filter==="all"?"is-active":""}" data-aud-filter="all">${ServerI18n.t("audienceFilterAll",{n:t})}</button>
      <button type="button" class="admin-ui-chip admin-aud-filter ${B.filter==="flagged"?"is-active":""}" data-aud-filter="flagged">${ServerI18n.t("audienceFilterFlagged",{n})}</button>`}let b="__anon__";function P(e){let t=(e.nickname||"").trim();return!t||t==="\u533F\u540D"}function E(e){let t=e.hash||e.fingerprint||"";return t?t.length>9?t.slice(0,4)+"\u2026"+t.slice(-4):t:"\u2014"}function A(){let e=[],t=[];return M().forEach(function(n){P(n)?t.push(n):e.push(n)}),t.length&&e.push({_anonGroup:!0,_count:t.length,fingerprint:b,msgs:t.reduce(function(n,f){return n+(Number(f.msgs)||0)},0),blocked:t.reduce(function(n,f){return n+(Number(f.blocked)||0)},0),last_seen:Math.max.apply(null,t.map(function(n){return n.last_seen||0})),state:t.some(function(n){return n.state==="blocked"})?"blocked":"active"}),e}function x(){let e=document.querySelector("[data-aud-list]"),t=document.querySelector("[data-aud-summary]");if(!e)return;let n=A(),f=Math.min(n.length,B.shown);if(t&&(t.textContent=ServerI18n.t("audienceShownOfTotal",{n:f,total:n.length})),n.length===0){e.innerHTML="";let U=window.AdminEmpty.render("audience");U.dataset.emptyKind="audience",e.appendChild(U);return}let I=`
      <div class="admin-aud-row admin-aud-row--head">
        <span class="col col-avatar"></span>
        <span class="col col-nick">${ServerI18n.t("audienceColViewer")}</span>
        <span class="col col-fp">${ServerI18n.t("audienceColDeviceId")}</span>
        <span class="col col-msgs">${ServerI18n.t("audienceColMsgs")}</span>
        <span class="col col-blocked">${ServerI18n.t("audienceColBlocked")}</span>
        <span class="col col-seen">${ServerI18n.t("audienceColLastSeen")}</span>
        <span class="col col-actions"></span>
      </div>`,C=n.slice(0,f).map(function(U){let V=U.fingerprint||"\u2014",oe=U.state==="blocked",W=U._anonGroup?ServerI18n.t("audienceAnonymous"):(U.nickname||"").trim(),R=U._anonGroup?"?":W.slice(0,1),g=L(V);return`
        <div class="admin-aud-row${B.selectedFp===V?" is-selected":""}" data-aud-row data-aud-fp="${v(V)}">
          <span class="col col-avatar">
            <span class="avatar" style="background:${g}">${v(R)}</span>
          </span>
          <span class="col col-nick">
            <span class="nick">${v(W)}</span>
            ${U._anonGroup?`<span class="admin-aud-count">${ServerI18n.t("audienceAnonCount",{n:U._count})}</span>`:""}
            ${oe&&!U._anonGroup?`<span class="admin-aud-blockedtag">${ServerI18n.t("audienceBlockedTag")}</span>`:""}
          </span>
          <span class="col col-fp">${U._anonGroup?"\u2014":v(E(U))}</span>
          <span class="col col-msgs">${Number(U.msgs)||0}</span>
          <span class="col col-blocked">${Number(U.blocked)||0}</span>
          <span class="col col-seen">${v(D(U.last_seen))}</span>
          <span class="col col-actions">
            ${U._anonGroup?"":`<button type="button" class="admin-ui-action is-danger admin-aud-action" data-aud-action="ban" data-aud-fp="${v(V)}">${ServerI18n.t("audienceBanBtn")}</button>`}
          </span>
        </div>`}).join(""),F=n.length>f?`<button type="button" class="admin-aud-more" data-aud-action="more">${ServerI18n.t("audienceLoadMore")}</button>`:"";e.innerHTML=I+C+F}function H(e){return e&&B.records.find(function(t){return t.fingerprint===e})||null}function k(e){if(!e)return{level:"normal",color:"var(--hud-lime)",label:"NORMAL",rules:[]};let t=[],n=Number(e.msgs)||0,f=e.fingerprint||"";e.state==="blocked"&&t.push(ServerI18n.t("audienceRuleBlocked")),e.state==="flagged"&&t.push(ServerI18n.t("audienceRuleFlagged")),n>=25?t.push(ServerI18n.t("audienceRuleMsgOver",{n})):n>=15&&t.push(ServerI18n.t("audienceRuleMsgNear",{n}));let I=B.records.filter(function(V){return V.ip&&e.ip&&V.ip===e.ip}).length;I>=3&&t.push(ServerI18n.t("audienceRuleSameIp",{n:I})),(f.indexOf("slido")===0||f.indexOf("ext_")===0)&&t.push(ServerI18n.t("audienceRuleBridge")),(e.nickname==="\u533F\u540D"||!e.nickname)&&t.push(ServerI18n.t("audienceRuleNoNick"));let C="normal",F="var(--hud-lime)",U="NORMAL";return e.state==="blocked"?(C="blocked",F="var(--hud-crimson)",U="BLOCKED"):e.state==="flagged"||n>=25?(C="high",F="var(--hud-crimson)",U="HIGH RISK"):(n>=15||I>=3)&&(C="mid",F="var(--hud-amber)",U="MID"),{level:C,color:F,label:U,rules:t}}async function m(e){B.detailLoading=!0;try{let t=await fetch("/admin/history?hours=1&limit=200",{credentials:"same-origin"});if(!t.ok){B.detailMessages=[];return}let n=await t.json(),f=Array.isArray(n.records)?n.records:[],I=Date.now()-300*1e3;B.detailMessages=f.filter(function(C){return(C.fingerprint||"")!==e?!1:(C.timestamp?new Date(C.timestamp).getTime():0)>=I}).slice(0,8)}catch{B.detailMessages=[]}finally{B.detailLoading=!1}}function l(){let e=document.querySelector("[data-aud-detail]");if(!e)return;let t=B.selectedFp;if(!t){e.hidden=!0,e.innerHTML="";return}let n=H(t);if(!n){B.selectedFp=null,e.hidden=!0;return}e.hidden=!1;let f=k(n);e.dataset.riskLevel=f.level;let I=L(t),C=!n.nickname||n.nickname==="\u533F\u540D",F=C?ServerI18n.t("audienceAnonymous"):n.nickname,U=C?"?":F.slice(0,1),V="fp:"+(t||"").slice(0,8),oe=f.rules.length?f.rules.map(function(R){return"<li>"+v(R)+"</li>"}).join(""):'<li class="ok">'+ServerI18n.t("audienceNoFlags")+"</li>",W="";B.detailLoading?W='<div class="admin-aud-detail-loading">'+ServerI18n.t("audienceDetailLoadingMsgs")+"</div>":B.detailMessages.length===0?W='<div class="admin-aud-detail-empty">'+ServerI18n.t("audienceDetailNoMsgs")+"</div>":W=B.detailMessages.map(function(R){let g=R.muted?"MASKED":R.banned?"BLOCKED":"SHOWN",S=R.muted?"var(--hud-amber)":R.banned?"var(--hud-crimson)":"var(--hud-lime)",j=R.timestamp?new Date(R.timestamp).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014";return'<div class="admin-aud-detail-msg"><span class="ts">'+v(j)+'</span><span class="m">'+v(R.text||"")+'</span><span class="s" style="color:'+S+'">'+g+"</span></div>"}).join(""),e.innerHTML='<div class="admin-aud-detail-head"><span class="admin-ui-pill admin-aud-risk-pill '+T(f.level)+'">'+v(f.label)+'</span><button type="button" class="admin-ui-action admin-aud-detail-close" data-aud-action="close-detail" aria-label="'+ServerI18n.t("audienceCloseAria")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-aud-detail-id"><span class="avatar" style="background:'+I+'">'+v(U)+'</span><div><div class="nick">'+v(F)+'</div><div class="fp">'+v(V)+'</div></div></div><div class="admin-aud-detail-flag" data-risk="'+f.level+'"><div class="hd">'+ServerI18n.t("audienceFlagHeader",{n:f.rules.length})+"</div><ul>"+oe+'</ul></div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailMsgsLabel")+'</div><div class="admin-aud-detail-messages">'+W+'</div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailActionsLabel")+'</div><div class="admin-aud-detail-actions"><button type="button" class="admin-ui-action is-danger is-block admin-aud-detail-action" data-aud-action="detail-ban" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionBanFp")+"</button>"+(n.is_kicked?'<button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="unkick" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionUnkick")+"</button>":'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="kick" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionKick")+"</button>")+'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="flag" data-aud-fp="'+v(t)+'" data-aud-flagged="'+(n.is_flagged?"true":"false")+'">'+(n.is_flagged?ServerI18n.t("audienceActionUnflag"):ServerI18n.t("audienceActionFlag"))+'</button><button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="detail-safe" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionSafe")+"</button></div>"}function w(e){B.selectedFp=e,B.detailMessages=[],l(),m(e).then(l)}async function d(){try{let e=await fetch("/admin/audience/list?limit=500",{credentials:"same-origin"});if(!e.ok)return;let t=await e.json();B.records=Array.isArray(t.entries)?t.entries:[],B.serverStats=t&&t.stats||null,$(),y(),x(),B.selectedFp&&l()}catch{}}async function i(e,t,n){if(e)try{let f=await window.csrfFetch("/admin/audience/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e,flagged:!!t,note:n||""})});if(!f.ok)throw new Error("HTTP "+f.status);window.showToast&&window.showToast(t?ServerI18n.t("audienceToastFlagged",{fp:e.slice(0,8)}):ServerI18n.t("audienceToastUnflagged",{fp:e.slice(0,8)}),!0),d()}catch(f){window.showToast&&window.showToast(ServerI18n.t("audienceToastFlagFailed",{msg:f.message||""}),!1)}}async function a(e,t){if(!e||e==="\u2014")return;let n=t??(window.prompt(ServerI18n.t("audienceKickPrompt",{fp:e.slice(0,8)}),"")||"");if(n!==null)try{let f=await window.csrfFetch("/admin/audience/kick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e,reason:n})});if(!f.ok)throw new Error("HTTP "+f.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastKicked",{fp:e.slice(0,8)}),!0),d()}catch(f){window.showToast&&window.showToast(ServerI18n.t("audienceToastKickFailed",{msg:f.message||""}),!1)}}async function o(e){if(!(!e||!await window.HudConfirm?.open({icon:"\u21A9",title:ServerI18n.t("audienceUnkickTitle"),subtitle:ServerI18n.t("cfmSubUnkick"),severity:"warn",body:ServerI18n.t("audienceUnkickBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+v(e.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceUnkickTitle")})))try{let n=await window.csrfFetch("/admin/audience/unkick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e})});if(!n.ok)throw new Error("HTTP "+n.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkicked"),!0),d()}catch(n){window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkickFailed",{msg:n.message||""}),!1)}}async function s(e){if(!(!e||e==="\u2014"))try{let t=await fetch("/admin/filters/list",{credentials:"same-origin"});if(!t.ok)throw new Error("HTTP "+t.status);let n=await t.json(),I=(Array.isArray(n.rules)?n.rules:[]).filter(function(V){return V&&V.type==="fingerprint"&&V.pattern===e}),C=H(e),F=0;if(C&&C.is_kicked||((await fetch("/admin/mod/bans/list",{credentials:"same-origin"}).then(function(W){return W.ok?W.json():{bans:[]}}).catch(function(){return{bans:[]}})).bans||[]).some(function(W){return W.target_kind==="fingerprint"&&W.target===e&&W.status==="active"})&&(await window.csrfFetch("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:e,reason:"marked safe"})}).catch(function(){return{ok:!1}})).ok&&(F=1),I.length===0&&!F){window.showToast&&window.showToast(ServerI18n.t("audienceToastNoRules"),!0);return}let U=0;for(let V of I)(await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:V.rule_id||V.id})}).catch(function(){return{ok:!1}})).ok&&(U+=1);window.showToast&&window.showToast(ServerI18n.t("audienceToastRulesCleared",{n:U+F,fp:e.slice(0,8)}),!0),d()}catch(t){window.showToast&&window.showToast(ServerI18n.t("audienceToastClearFailed",{msg:t.message||""}),!1)}}async function u(e){if(!e||e==="\u2014")return;let t=H(e),n=await window.AdminModeration.chooseFingerprintBan({fp:e,nick:t&&t.nickname?t.nickname:ServerI18n.t("audienceAnonymous"),permanentOnly:!!(t&&t.is_kicked)});if(!n)return;let f=await window.AdminModeration.applyFingerprintBan(e,n);if(!f.ok){window.showToast&&window.showToast(ServerI18n.t("audienceToastBanFailed",{msg:f.error||""}),!1);return}window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:e.slice(0,8),label:n.label}),!0),d()}function h(){let e=document.getElementById(c);e&&(e.addEventListener("input",function(t){let n=t.target.closest("[data-aud-search]");n&&(B.search=n.value||"",B.shown=_,x())}),e.addEventListener("change",function(t){let n=t.target.closest("[data-aud-sort]");n&&(B.sort=n.value,x())}),e.addEventListener("click",function(t){let n=t.target.closest("[data-aud-filter]");if(n){B.filter=n.dataset.audFilter,B.shown=_,y(),x();return}let f=t.target.closest("[data-aud-action='ban']");if(f){t.stopPropagation(),u(f.dataset.audFp);return}if(t.target.closest("[data-aud-action='refresh']")){d();return}if(t.target.closest("[data-aud-action='more']")){B.shown+=_,x();return}if(t.target.closest("[data-aud-action='close-detail']")){B.selectedFp=null,l();return}let U=t.target.closest("[data-aud-action='detail-ban']");if(U){u(U.dataset.audFp);return}let V=t.target.closest("[data-aud-action='detail-safe']");if(V){s(V.dataset.audFp);return}let oe=t.target.closest("[data-aud-action='flag']");if(oe){t.stopPropagation(),i(oe.dataset.audFp,oe.dataset.audFlagged!=="true");return}let W=t.target.closest("[data-aud-action='kick']");if(W){t.stopPropagation(),a(W.dataset.audFp);return}let R=t.target.closest("[data-aud-action='unkick']");if(R){t.stopPropagation(),o(R.dataset.audFp);return}let g=t.target.closest("[data-aud-row]");if(!(g&&g.dataset.audFp===b)&&g&&!t.target.closest("button")){w(g.dataset.audFp);return}}))}function r(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",N()),h())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",r),r(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:15e3,tick:d}))})})()});var an=we(()=>{(function(){"use strict";let c=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],v={ArrowUp:"\u25B2",ArrowDown:"\u25BC",ArrowLeft:"\u25C0",ArrowRight:"\u25B6",b:"B",a:"A"},p=2500,_=0,B=0,L=null;function D(){if(L)return L;let y=document.createElement("div");return y.className="admin-konami-hud",y.setAttribute("aria-hidden","true"),y.innerHTML=`
      <div class="admin-konami-hud-label">Konami</div>
      <div class="admin-konami-hud-keys"></div>
      <div class="admin-konami-hud-progress"></div>
    `,document.body.appendChild(y),L=y,y}function T(){if(_===0){L&&L.classList.remove("is-on");return}let y=D();y.classList.add("is-on");let b=y.querySelector(".admin-konami-hud-keys");b&&(b.innerHTML=c.map((E,A)=>`<span class="admin-konami-hud-key ${A<_?"is-filled":""}">${v[E]}</span>`).join(""));let P=y.querySelector(".admin-konami-hud-progress");if(P){let E=Math.round(_/c.length*100);P.style.width=E+"%"}}function N(y){_=0,B&&(clearTimeout(B),B=0),y||T()}function M(){B&&clearTimeout(B),B=setTimeout(()=>N(),p)}async function $(){try{let y=await window.csrfFetch("/admin/konami/trigger",{method:"POST"});if(!y.ok)throw new Error("HTTP "+y.status);window.showToast&&window.showToast(ServerI18n.t("konamiToastFired"),!0)}catch(y){console.warn("[konami] trigger failed:",y&&y.message),window.showToast&&window.showToast(ServerI18n.t("konamiToastFailed"),!1)}}document.addEventListener("keydown",y=>{let b=y.target;if(b&&(b.tagName==="INPUT"||b.tagName==="TEXTAREA"||b.isContentEditable))return;let P=c[_];if(!(y.key===P||P==="b"&&y.key.toLowerCase()==="b"||P==="a"&&y.key.toLowerCase()==="a")){_=y.key===c[0]?1:0,T(),_>0?M():B&&(clearTimeout(B),B=0);return}if(_++,T(),_>=c.length){N(!0),$();return}M()}),window.AdminKonami={trigger:$}})()});var sn=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(s){return s==="default"?`<span class="hud-pill is-default">${ServerI18n.t("fontTypeDefault")}</span>`:s==="enabled"?`<span class="hud-pill is-lime">${ServerI18n.t("fontsPillOn")}</span>`:s==="system"?`<span class="hud-pill">${ServerI18n.t("fontsPillSystem")}</span>`:`<span class="hud-pill">${ServerI18n.t("fontsPillOff")}</span>`}function p(){let s=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,u=s?'<input type="file" id="adminFontFileInput" accept=".ttf,.otf,.woff2" class="hidden" />':"";return`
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
                ${s?`<label for="adminFontFileInput" class="admin-ui-action admin-font-upload-action" style="cursor:pointer" title="${c(ServerI18n.t("uploadFont"))}">${ServerI18n.t("uploadFont")}</label>${u}`:""}
                <span id="fontsTotalSize" style="margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted);letter-spacing:0.12em">${ServerI18n.t("fontsTotalPlaceholder")}</span>
              </div>
            </div>
            <div id="adminFontEmptyStateHost"></div>
            ${s?`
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
    `}var _=null,B=[];function L(s,u){var h=document.getElementById("adminFontEmptyStateHost");if(!h)return;if((s||[]).some(t=>t.type==="uploaded")){h.innerHTML="";return}h.innerHTML="";var e=window.AdminEmpty.renderCustom({icon:"\u2302",title:ServerI18n.t("fontsEmptyTitle"),desc:ServerI18n.t("fontsEmptyDesc"),actionLabel:u?"\u21EA "+ServerI18n.t("uploadFont"):void 0,action:function(){var t=document.getElementById("adminFontFileInput");t&&t.click()},extra:ServerI18n.t("fontsSupportedFormats")+" \xB7 WOFF2 \xB7 WOFF \xB7 TTF \xB7 OTF"});e.dataset.emptyKind="fonts",h.appendChild(e)}function D(s,u){let h=s.weight||"\u2014",r=s.sizeLabel||"\u2014",e=s.foundry||(s.type==="system"?"System":s.type==="default"?"Google / Noto":"Uploaded"),t=s.format||"\u2014",n=s.status||s.type,f=`font-family: "${c(s.name)}", sans-serif;`,I=v(n),C=[];if(u){if(n!=="default"&&C.push(`<button class="admin-font-default-btn admin-ui-action" data-name="${c(s.name)}">${ServerI18n.t("fontsSetDefaultBtn")}</button>`),n!=="default"){let F=n==="enabled"||n==="system",U=F?ServerI18n.t("fontsToggleOff"):ServerI18n.t("fontsToggleOn");C.push(`<button class="admin-font-toggle-btn admin-ui-action" data-name="${c(s.name)}" data-enabled="${F?"true":"false"}">${U}</button>`)}s.type==="uploaded"&&(C.push(`<button class="admin-font-subset-btn admin-ui-action" data-name="${c(s.name)}" title="${c(ServerI18n.t("fontsSubsetBtnTitle"))}">${ServerI18n.t("fontsSubsetBtn")}</button>`),C.push(`<button class="admin-font-delete-btn admin-ui-action is-danger" data-name="${c(s.name)}">${c(ServerI18n.t("deleteBtn"))}</button>`))}return`<div class="hud-table-row" data-font="${c(s.name)}"><div class="min-w-0"><div style="font-size:16px;color:var(--color-text-strong);${f}" class="truncate">${c(s.name)}</div><div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;font-family:var(--font-mono)">${ServerI18n.t("fontsRowSample")}</div>`+(C.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${C.join("")}</div>`:"")+`</div><span style="font-size:13px;color:var(--color-text-strong)">${c(e)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">${c(h)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong)">${c(r)}</span><span class="hud-pill" style="text-transform:uppercase;justify-self:start">${c(t)}</span><div style="text-align:right">${I}</div></div>`}let T=null,N={latin:{label:"Latin",glyphs:"224",estSize:"48 KB"},latin_ext:{label:"Latin Ext",glyphs:"608",estSize:"120 KB"},cjk_common:{labelKey:"fontsSubsetLabelCjkCommon",glyphs:"20,992",estSize:"1.8 MB"},cjk_full:{labelKey:"fontsSubsetLabelCjkFull",glyphs:"29,810",estSize:"2.6 MB"},kana:{labelKey:"fontsSubsetLabelKana",glyphs:"352",estSize:"84 KB"},hangul:{labelKey:"fontsSubsetLabelHangul",glyphs:"11,400",estSize:"1.4 MB"}};async function M(){if(T)return T;try{let s=await fetch("/admin/fonts/subset/presets",{credentials:"same-origin"});return s.ok?(T=(await s.json()).presets||{},T):{}}catch{return{}}}function $(s){return!s||!Number.isFinite(s)?"\u2014":s<1024?s+" B":s<1024*1024?(s/1024).toFixed(1)+" KB":(s/(1024*1024)).toFixed(2)+" MB"}async function y(s){if(!window.HudConfirm){window.showToast?.(ServerI18n.t("fontsToastNeedsModal"),!1);return}let u=await M();if(!Object.keys(u).length){window.showToast?.(ServerI18n.t("fontsToastNoPresets"),!1);return}let h=new Set(["cjk_common","latin"]),r="",e=document.createElement("div");e.className="admin-font-subset-modal-body";let t=()=>{let I=Object.keys(u).map(F=>{let U=N[F]||{label:F,glyphs:"\u2014",estSize:"\u2014"},V=U.labelKey?ServerI18n.t(U.labelKey):U.label,oe=h.has(F);return`
          <label class="admin-font-subset-chip${oe?" is-active":""}" data-subset-preset="${F}">
            <span class="admin-font-subset-chip-check">${oe?"\u2713":""}</span>
            <span class="admin-font-subset-chip-label">${c(V)}</span>
            <span class="admin-font-subset-chip-range">${c(u[F])}</span>
            <span class="admin-font-subset-chip-meta">${U.glyphs} glyphs \xB7 ${U.estSize}</span>
          </label>`}).join("");e.innerHTML=`
        <div class="admin-font-subset-target">
          <span class="admin-font-subset-target-glyph">${ServerI18n.t("fontsSubsetTargetGlyph")}</span>
          <div>
            <div class="admin-ui-monolabel">${ServerI18n.t("mlFont")}</div>
            <div class="admin-font-subset-target-name">${c(s)}</div>
          </div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsSubsetPresetsLabel")} \xB7 ${ServerI18n.t("fontsSecPresets")}</div>
          <div class="admin-font-subset-chips">${I}</div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsCustomRangeLabel")}${ServerI18n.t("fontsSecUnicodeRange")}</div>
          <textarea class="admin-font-subset-custom" data-subset-custom
            placeholder="U+4E00-9FFF, U+FF00-FFEF">${c(r)}</textarea>
          <div class="admin-font-subset-hint">${ServerI18n.t("fontsSubsetCustomHint")}</div>
        </div>
        <div class="admin-font-subset-warn">${ServerI18n.t("fontsSubsetWarn")}</div>`,e.querySelectorAll("[data-subset-preset]").forEach(F=>{F.addEventListener("click",U=>{U.preventDefault();let V=F.dataset.subsetPreset;h.has(V)?h.delete(V):h.add(V),t()})});let C=e.querySelector("[data-subset-custom]");C&&C.addEventListener("input",()=>{r=C.value})};if(t(),!await window.HudConfirm.open({icon:"\u2297",title:ServerI18n.t("fontsSubsetModalTitle"),subtitle:ServerI18n.t("cfmSubFontSubset"),severity:"warn",defaultFocus:"cancel",confirmLabel:ServerI18n.t("fontsSubsetGenerateBtn"),cancelLabel:ServerI18n.t("cancel"),body:e,width:540}))return;let f=[];if(h.forEach(I=>{u[I]&&f.push(u[I])}),r.trim()&&f.push(r.trim()),!f.length){window.showToast?.(ServerI18n.t("fontsToastNeedPresetOrRange"),!1);return}await b(s,f.join(","))}async function b(s,u){try{window.showToast?.(ServerI18n.t("fontsToastSubsetting",{name:s}),!0);let h=await window.csrfFetch(`/admin/fonts/${encodeURIComponent(s)}/subset`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({unicode_range:u})}),r=await h.json().catch(()=>({}));if(h.status===503){window.showToast?.(ServerI18n.t("fontsToastMissingFontTools"),!1);return}if(!h.ok){window.showToast?.(r.error||ServerI18n.t("fontsToastSubsetFailedHttp",{status:h.status}),!1);return}let e=r.saved_bytes||0,t=Math.round((r.saved_ratio||0)*100);window.showToast?.(ServerI18n.t("fontsToastSubsetDone",{name:s,before:$(r.original_size),after:$(r.new_size),pct:t}),!0),A()}catch(h){window.showToast?.(ServerI18n.t("fontsToastSubsetFailed",{msg:h.message||ServerI18n.t("fontsUnknownError")}),!1)}}async function P(s){try{let u=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"FontFamily",index:3,value:s})});if(!u.ok)throw new Error("HTTP "+u.status);_=s,window.showToast(ServerI18n.t("fontsSetDefaultToast",{name:s}),!0),A()}catch(u){console.error("[admin-fonts] set default failed:",u),window.showToast(ServerI18n.t("fontsSetDefaultFailed"),!1)}}async function E(s,u){try{let h=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(s)+"/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!u})});if(!h.ok)throw new Error("HTTP "+h.status);window.showToast(ServerI18n.t(u?"fontsToggleOffToast":"fontsToggleOnToast",{name:s}),!0),A()}catch(h){console.error("[admin-fonts] toggle failed:",h),window.showToast(ServerI18n.t("fontsToggleFailed"),!1)}}async function A(){var s=document.getElementById("adminFontList");if(!s)return;let u=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in;try{var h=await window.csrfFetch("/admin/fonts",{method:"GET"});if(!h.ok)throw new Error("HTTP "+h.status);var r=await h.json(),e=r.fonts||[];if(B=e,window.AdminTabs?.setTabCount?.("assets","fonts",e.length||""),L(e,u),e.length===0){s.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("noFontsUploaded")}</span></div>`,l(e);return}s.innerHTML=e.map(t=>D(t,u)).join(""),l(e),w()}catch(t){console.error("[admin-fonts] fetch failed:",t),s.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color: var(--color-ink-error)">${ServerI18n.t("loadFontsFailed")}</span></div>`,L([],u)}}async function x(s){try{let u=await s.slice(0,4).arrayBuffer(),h=new Uint8Array(u);return h[0]===0&&h[1]===1&&h[2]===0&&h[3]===0?"TTF":h[0]===79&&h[1]===84&&h[2]===84&&h[3]===79?"OTF":h[0]===119&&h[1]===79&&h[2]===70&&h[3]===50?"WOFF2":h[0]===116&&h[1]===114&&h[2]===117&&h[3]===101?"TTF":h[0]===116&&h[1]===116&&h[2]===99&&h[3]===102?"TTC":null}catch{return null}}function H(s,u){let h=document.getElementById("adminFontDropStatus");if(h){if(!s){h.textContent="",h.hidden=!0,h.classList.remove("is-good","is-bad");return}h.hidden=!1,h.textContent=s,h.classList.toggle("is-good",u==="good"),h.classList.toggle("is-bad",u==="bad")}}function k(s){let u=document.getElementById("adminFontUploadError");if(!u)return;if(!s){u.hidden=!0,u.innerHTML="";return}u.hidden=!1,u.innerHTML=`
      <div class="admin-error-panel" data-error-kind="font-upload">
        <div class="admin-error-panel-title">${ServerI18n.t("fontsUploadErrorTitle")}</div>
        <div class="admin-error-panel-desc">${c(s)}</div>
        <button type="button" class="admin-error-panel-cta" data-font-error-retry>${ServerI18n.t("fontsRetrySelectFile")}</button>
      </div>
    `;let h=u.querySelector("[data-font-error-retry]");h&&h.addEventListener("click",function(){let r=document.getElementById("adminFontFileInput");r&&r.click()})}async function m(s){if(!s)return;k("");let u=s.name.toLowerCase();if(!/\.(ttf|otf|woff2)$/.test(u)){window.showToast(ServerI18n.t("invalidFileType"),!1),H(ServerI18n.t("fontsExtNotSupportedShort"),"bad"),k(ServerI18n.t("fontsExtNotSupportedFull"));return}if(s.size>5*1024*1024){window.showToast(ServerI18n.t("fontsFileTooLarge"),!1),H(ServerI18n.t("fontsFileTooLarge"),"bad"),k(ServerI18n.t("fontsFileTooLargeFull"));return}let h=await x(s);if(!h){window.showToast(ServerI18n.t("fontsInvalidFontToast"),!1),H(ServerI18n.t("fontsMagicInvalid"),"bad"),k(ServerI18n.t("fontsMagicValidationFailed"));return}H(ServerI18n.t("fontsUploadValidated",{magic:h,size:(s.size/1024).toFixed(1)}),"good");try{var r=new FormData;r.append("fontfile",s);var e=await window.csrfFetch("/admin/upload_font",{method:"POST",body:r}),t=await e.json();e.ok?(window.showToast(t.message||ServerI18n.t("fontUploadFallback")),H(ServerI18n.t("fontsUploadedStatus",{filename:s.name}),"good"),k(""),await A()):(window.showToast(t.error||ServerI18n.t("uploadFailed"),!1),H(t.error||ServerI18n.t("uploadFailed"),"bad"),k(t.error||ServerI18n.t("fontsUploadFailedRetry")))}catch(n){console.error("[admin-fonts] upload error:",n),window.showToast(ServerI18n.t("uploadNetworkError"),!1),H(ServerI18n.t("fontsNetworkErrorShort"),"bad"),k(ServerI18n.t("fontsNetworkDisconnected"))}}function l(s){let u=document.getElementById("fontsTotalSize");u&&(u.textContent=ServerI18n.t("fontsTotalCount",{n:s.length}))}function w(){document.querySelectorAll("#adminFontList .hud-table-row[data-font]").forEach(s=>{s.addEventListener("click",u=>{if(u.target.closest(".admin-font-delete-btn"))return;let h=s.dataset.font,r=document.getElementById("fontsPreviewFamily"),e=document.getElementById("fontsPreviewHeadline"),t=document.getElementById("fontsPreviewLatin"),n=document.getElementById("fontsPreviewCJK");r&&(r.textContent=h);let f=`"${h}", sans-serif`;e&&(e.style.fontFamily=f),t&&(t.style.fontFamily=f),n&&(n.style.fontFamily=f)})})}async function d(){var s=document.getElementById("adminFontFileInput");if(s){var u=s.files&&s.files[0];if(!u){window.showToast(ServerI18n.t("selectTTFFile"),!1);return}await m(u),s.value=""}}function i(){let s=document.getElementById("adminFontDrop"),u=document.getElementById("adminFontFileInput");!s||!u||(s.addEventListener("click",h=>{h.target!==u&&u.click()}),s.addEventListener("keydown",h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),u.click())}),["dragenter","dragover"].forEach(h=>{s.addEventListener(h,r=>{r.preventDefault(),r.stopPropagation(),s.classList.add("is-drag")})}),["dragleave","drop"].forEach(h=>{s.addEventListener(h,r=>{r.preventDefault(),r.stopPropagation(),s.classList.remove("is-drag")})}),s.addEventListener("drop",async h=>{let r=h.dataTransfer&&h.dataTransfer.files;r&&r[0]&&await m(r[0])}))}async function a(s){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("fontsDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteFont"),severity:"danger",bodyText:ServerI18n.t("deleteFontConfirm").replace("{name}",s),confirmLabel:ServerI18n.t("deleteBtn")}))try{var h=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(s),{method:"DELETE"}),r=await h.json();h.ok?(window.showToast(r.message||ServerI18n.t("fontDeleteFallback")),await A()):window.showToast(r.error||ServerI18n.t("deleteFailed"),!1)}catch(e){console.error("[admin-fonts] delete error:",e),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function o(){var s=document.getElementById("assets-grid");if(!(!s||document.getElementById("sec-fonts"))){s.insertAdjacentHTML("beforeend",p());var u=document.getElementById("adminFontFileInput");u&&u.addEventListener("change",d),i();var h=document.getElementById("adminFontList");h&&h.addEventListener("click",function(r){var e=r.target.closest(".admin-font-delete-btn");if(e){r.stopPropagation(),a(e.dataset.name);return}var t=r.target.closest(".admin-font-default-btn");if(t){r.stopPropagation(),P(t.dataset.name);return}var n=r.target.closest(".admin-font-toggle-btn");if(n){r.stopPropagation();let I=n.dataset.enabled==="true";E(n.dataset.name,I);return}var f=r.target.closest(".admin-font-subset-btn");f&&(r.stopPropagation(),y(f.dataset.name))}),fetch("/get_settings",{credentials:"same-origin"}).then(r=>r.ok?r.json():null).then(r=>{r&&Array.isArray(r.FontFamily)&&(_=r.FontFamily[3]||null)}).catch(()=>{}).finally(A)}}document.addEventListener("admin-route-mount",({detail:s})=>{s.route==="assets"&&o()})})()});var on=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v="sec-scheduler",p=5e3,_=null;function B(d,i,a,o){return`
      <div class="admin-scheduler-msg-row" data-msg-index="${d}">
        <input type="text" placeholder="${T(ServerI18n.t("messageTextPlaceholder"))}"
          class="scheduler-msg-text admin-ui-input"
          value="${T(i)}" />
        <input type="color"
          class="scheduler-msg-color admin-ui-input"
          style="padding:2px;height:36px;cursor:pointer"
          value="${T(a||"#ffffff")}" title="Color" />
        <input type="number" min="12" max="200" placeholder="Size"
          class="scheduler-msg-size admin-ui-input"
          value="${o||48}" />
        <button type="button" class="admin-ui-action is-danger scheduler-remove-msg" title="${T(ServerI18n.t("remove"))}" aria-label="${T(ServerI18n.t("remove"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function L(d){var i=d==="active"?"is-success":d==="paused"?"is-warn":"is-muted";return'<span class="admin-ui-dot '+i+'" title="'+T(d)+'"></span>'}function D(d){let i=d.state==="paused",a=d.repeat_count===void 0?"\u2014":d.repeat_count===-1?"\u221E":String(d.repeat_count),o=d.repeat_count>0&&typeof d.remaining=="number"?String(d.repeat_count-d.remaining):"\u2014";return`
      <div class="admin-scheduler-job" data-job-id="${T(d.id)}">
        ${L(d.state)}
        <div>
          <div class="admin-scheduler-job-title">#${c(d.id)}</div>
          <div class="admin-scheduler-job-meta">${c(ServerI18n.t("schedulerMessages"))} ${d.messages?d.messages.length:"?"}</div>
        </div>
        <span class="admin-scheduler-job-val">${d.interval_sec??"?"}s</span>
        <span class="admin-scheduler-job-val">${c(o)}</span>
        <span class="admin-scheduler-job-val">${c(a)}</span>
        <div class="admin-scheduler-job-actions">
          <button type="button" class="admin-ui-action scheduler-job-toggle ${i?"is-primary":"is-warn"}"
            data-job-id="${T(d.id)}" data-action="${i?"resume":"pause"}">
            ${c(ServerI18n.t(i?"resumeJobBtn":"pauseJobBtn"))}
          </button>
          <button type="button" class="admin-ui-action is-danger scheduler-job-cancel"
            data-job-id="${T(d.id)}"
            title="${T(ServerI18n.t("cancelJobBtn"))}" aria-label="${T(ServerI18n.t("cancelJobBtn"))}">${window.AdminUtils.closeIcon}</button>
        </div>
      </div>`}function T(d){return c(d)}function N(){let d=document.querySelectorAll("#schedulerMessages [data-msg-index]"),i=[];return d.forEach(function(a){let o=a.querySelector(".scheduler-msg-text").value.trim(),s=a.querySelector(".scheduler-msg-color").value,u=parseInt(a.querySelector(".scheduler-msg-size").value,10)||48;o&&i.push({text:o,color:s,size:u})}),i}function M(d,i,a){let o=document.getElementById("schedulerMessages");if(!o)return;let s=o.children.length;o.insertAdjacentHTML("beforeend",B(s,d||"",i||"#ffffff",a||48))}function $(d){let i=d.closest("[data-msg-index]");i&&i.remove();let a=document.getElementById("schedulerMessages");a&&a.querySelectorAll("[data-msg-index]").forEach(function(o,s){o.dataset.msgIndex=s})}async function y(){let d=N();if(d.length===0){showToast(ServerI18n.t("schedulerNoMessages")||"Add at least one message",!1);return}let i=parseInt(document.getElementById("schedulerInterval").value,10);if(!i||i<1||i>3600){showToast(ServerI18n.t("schedulerBadInterval")||"Interval must be 1-3600 seconds",!1);return}let a=parseInt(document.getElementById("schedulerRepeat").value,10);if(isNaN(a)||a<-1||a>1e4){showToast(ServerI18n.t("schedulerBadRepeat")||"Repeat must be -1 to 10000",!1);return}let o=document.getElementById("schedulerCreateBtn");o&&(o.disabled=!0);try{let s=await csrfFetch("/admin/scheduler/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:d,interval_sec:i,repeat_count:a})}),u=await s.json();s.ok?(showToast(ServerI18n.t("schedulerCreated")||"Job created"),await k()):showToast(u.error||ServerI18n.t("schedulerCreateFailed"),!1)}catch(s){console.error("Scheduler create error:",s),showToast(ServerI18n.t("schedulerCreateFailed")||"Failed to create job",!1)}finally{o&&(o.disabled=!1)}}function b(d){return"msg"}function P(d){return{poll:"\u22B7",msg:"\u25C8",theme:"\u2756",mute:"\u2225",webhook:"\u21CC"}[d]||"\u25C8"}function E(d){return d.next_run_at?new Date(d.next_run_at*1e3).getHours():new Date().getHours()}function A(d){if(d.next_run_at){let i=new Date(d.next_run_at*1e3);return String(i.getHours()).padStart(2,"0")+":"+String(i.getMinutes()).padStart(2,"0")}return"--:--"}function x(d){let i=d.id||"job",a=Array.isArray(d.messages)?d.messages.length:null;return a!=null?ServerI18n.t("schJobDesc",{id:i,n:a}):"#"+i}function H(d){let i=document.querySelector("[data-sch-timeline]");if(!i)return;let a=[],o=new Date().getHours();for(let u=0;u<24;u++){let h=u>=Math.max(0,o-1)&&u<=Math.min(23,o+2);a.push('<div class="admin-sch-timeline-hour'+(h?" is-peak":"")+'">'+String(u).padStart(2,"0")+"</div>")}let s=(d||[]).map(function(u){let h=b(u),r=P(h),e=u.state!=="paused";return'<div class="admin-sch-timeline-row'+(e?"":" is-off")+'"><div class="admin-sch-timeline-row-time">'+c(A(u))+'</div><div class="admin-sch-timeline-row-body"><span class="admin-sch-evt-icon is-'+h+'">'+r+'</span><span class="admin-sch-evt-desc">'+c(x(u))+"</span>"+(!1?'<span class="admin-sch-evt-conflict">\u26A0 '+ServerI18n.t("schConflict")+"</span>":"")+'<span class="admin-sch-evt-state'+(e?" is-on":"")+'">'+ServerI18n.t(e?"uiOn":"uiOff")+"</span></div></div>"}).join("");i.innerHTML='<div class="admin-sch-timeline-head"><div class="admin-sch-timeline-head-label">'+ServerI18n.t("schHour")+'</div><div class="admin-sch-timeline-hours">'+a.join("")+"</div></div>"+s}async function k(){let d=document.getElementById("schedulerJobsList"),i=document.getElementById("schedulerJobsCount");if(d)try{let a=await csrfFetch("/admin/scheduler/list",{method:"GET"});if(!a.ok){d.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",i&&(i.textContent="\u2014");return}let o=await a.json();if(!Array.isArray(o.jobs)){d.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",i&&(i.textContent="\u2014");return}i&&(i.textContent=ServerI18n.t("schItemCount",{n:o.jobs.length})),H(o.jobs);let s=document.querySelector("[data-sch-meta]");if(s){let u=new Date().toISOString().slice(0,10);s.textContent=ServerI18n.t("schTodayMeta",{date:u,n:o.jobs.length})}if(o.jobs.length===0){d.innerHTML="";let u=window.AdminEmpty.render("scheduler");u.dataset.emptyKind="scheduler",d.appendChild(u);return}d.innerHTML='<div class="admin-scheduler-jobs-head"><span></span><span>'+c(ServerI18n.t("schJobsHeadMsg"))+"</span><span>"+c(ServerI18n.t("schColInterval"))+"</span><span>"+c(ServerI18n.t("schColSent"))+"</span><span>"+c(ServerI18n.t("schColRepeat"))+"</span><span></span></div>"+o.jobs.map(D).join("")}catch(a){console.error("Scheduler fetch error:",a),d.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadJobsError"))+"</div>"}}async function m(d,i){try{let a=await csrfFetch("/admin/scheduler/"+encodeURIComponent(i),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:d})}),o=await a.json();a.ok?(showToast(i==="pause"?ServerI18n.t("jobPaused"):ServerI18n.t("jobResumed")),await k()):showToast(o.error||ServerI18n.t("actionFailed"),!1)}catch(a){console.error("Scheduler toggle error:",a),showToast(ServerI18n.t("actionFailed"),!1)}}async function l(d){try{let i=await csrfFetch("/admin/scheduler/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:d})}),a=await i.json();i.ok?(showToast(ServerI18n.t("schedulerCancelled")||"Job cancelled"),await k()):showToast(a.error||ServerI18n.t("cancelFailed"),!1)}catch(i){console.error("Scheduler cancel error:",i),showToast(ServerI18n.t("cancelFailed"),!1)}}function w(){let d=document.getElementById("settings-grid");if(!d||document.getElementById(v))return;d.insertAdjacentHTML("beforeend",`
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
    `),M("","#ffffff",48);let i=document.getElementById("schedulerMessages");i&&i.addEventListener("click",function(u){let h=u.target.closest(".scheduler-remove-msg");h&&$(h)});let a=document.getElementById("schedulerAddMsg");a&&a.addEventListener("click",function(){M("","#ffffff",48)});let o=document.getElementById("schedulerCreateBtn");o&&o.addEventListener("click",y);let s=document.getElementById("schedulerJobsList");s&&s.addEventListener("click",function(u){let h=u.target.closest(".scheduler-job-toggle");if(h){m(h.dataset.jobId,h.dataset.action);return}let r=u.target.closest(".scheduler-job-cancel");r&&l(r.dataset.jobId)}),_||(_=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(v)},intervalMs:p,tick:k}),window.addEventListener("beforeunload",function(){_&&(_(),_=null)}))}document.addEventListener("admin-route-mount",({detail:d})=>{d.route==="system"&&d.leaf==="integrations"&&w()})})()});var rn=we(()=>{(function(){"use strict";let c="admin-security-v2-page";var v=window.AdminUtils.escapeHtml;let p=null,_=!1,B=!1,L=0;function D(){let e=t=>ServerI18n.t(t);return`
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
      </div>`}function T(e){if(!e)return 0;let t=0;e.length>=8&&t++,e.length>=12&&t++;let n=(/[a-z]/.test(e)?1:0)+(/[A-Z]/.test(e)?1:0)+(/\d/.test(e)?1:0)+(/[^\w]/.test(e)?1:0);return n>=2&&t++,n>=3&&t++,Math.min(4,t)}function N(e){let t=document.getElementById("sec2-pw-meter"),n=document.getElementById("sec2-pw-label");if(!t||!n)return;let f=T(e),I=[0,25,50,75,100],C=["","is-bad","is-warn","is-warn","is-good"],F=["\u2014",ServerI18n.t("security2PwWeak"),ServerI18n.t("security2PwFair"),ServerI18n.t("security2PwGood"),ServerI18n.t("security2PwStrong")];t.style.width=I[f]+"%",t.className=C[f],n.textContent=F[f]}async function M(e){e.preventDefault();let t=document.getElementById("sec2-pw-current").value,n=document.getElementById("sec2-pw-new").value,f=document.getElementById("sec2-pw-confirm").value;if(!t||!n||!f){window.showToast&&showToast(ServerI18n.t("security2ToastFillAllFields"),!1);return}if(n.length<8){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMinLength"),!1);return}if(n!==f){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMismatch"),!1);return}try{let I=await window.csrfFetch("/admin/change_password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:t,new_password:n,confirm_password:f})}),C=await I.json().catch(()=>({}));I.ok?(window.showToast&&showToast(ServerI18n.t("security2ToastPasswordChanged"),!0),document.getElementById("sec2-pw-form").reset(),N(""),C.reauthenticate&&window.AdminSessionExpired?.open()):window.showToast&&showToast(C.error||ServerI18n.t("security2ToastChangeFailed"),!1)}catch(I){console.error("Password change error:",I),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function $(){let e=++L,t=document.getElementById("sec2-wsa-status");B=!0,y(!0),t.textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0;try{let n=await fetch("/admin/ws-auth",{credentials:"same-origin"});if(!n.ok)throw new Error(n.status);let f=await n.json();if(e!==L)return!1;p={require_token:!!f.require_token,token:f.token||""},document.getElementById("sec2-wsa-toggle").checked=!!f.require_token,document.getElementById("sec2-wsa-token").value=f.token||"",t.textContent=f.require_token?ServerI18n.t("security2StatusEnabled"):ServerI18n.t("security2StatusDisabled"),t.className="admin-ui-chip admin-sec-status-chip "+(f.require_token?"is-active":""),document.getElementById("sec2-wsa-load-error").hidden=!0,E();let I=localStorage.getItem("ws-auth-last-rotation");return document.getElementById("sec2-wsa-lastrot").textContent=I?new Date(parseInt(I,10)).toLocaleString():"\u2014",!0}catch{return e!==L||(p=null,y(!0),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-load-error").hidden=!1,t.textContent=ServerI18n.t("security2LoadFailed"),t.className="admin-ui-chip is-danger admin-sec-status-chip"),!1}finally{e===L&&(B=!1,y(_||!p),_||E())}}function y(e){["toggle","token","save","rotate","copy","reveal"].forEach(t=>{document.getElementById("sec2-wsa-"+t).disabled=e}),document.querySelector('[data-sec-danger="reset-ws"]')?.toggleAttribute("disabled",e)}function b(){return _||B||!p?!1:(_=!0,++L,y(!0),document.getElementById("sec2-wsa-status").textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-saving-hint").hidden=!1,!0)}function P(){if(_=!1,document.getElementById("sec2-wsa-saving-hint").hidden=!0,y(B||!p),p&&!B){let e=document.getElementById("sec2-wsa-status");e.textContent=ServerI18n.t(p.require_token?"security2StatusEnabled":"security2StatusDisabled"),e.className="admin-ui-chip admin-sec-status-chip "+(p.require_token?"is-active":""),E()}}function E(){if(_||B||!p)return;document.getElementById("sec2-wsa-disabled-warning").hidden=p.require_token;let e=document.getElementById("sec2-wsa-toggle").checked!==p.require_token||document.getElementById("sec2-wsa-token").value.trim()!==p.token;document.getElementById("sec2-wsa-draft-hint").hidden=!e}function A(e){return String(e||"").split(/\n+/).map(t=>t.trim()).filter(Boolean)}function x(e){return String(e||"").split(",").map(t=>t.trim().toUpperCase()).filter(Boolean)}function H(e,t){let n=document.getElementById(e);n&&(n.textContent=t==null||t===""?"\u2014":String(t))}async function k(){try{let e=await fetch("/admin/security/settings",{credentials:"same-origin"}),t=await e.json().catch(()=>({}));if(!e.ok)throw new Error(t.error||e.status);let n=t.ip_allowlist||{},f=t.cors||{},I=t.tls||{},C=!!n.enabled,F=Array.isArray(n.entries)?n.entries:[],U=document.getElementById("sec2-ip-dot"),V=document.getElementById("sec2-ip-status-chip"),oe=document.getElementById("sec2-ip-toggle"),W=document.getElementById("sec2-ip-entries");U&&(U.classList.toggle("is-lime",C),U.classList.toggle("is-amber",!C)),V&&(V.textContent=C?ServerI18n.t("security2IpRestricted"):ServerI18n.t("security2StatusDisabled"),V.className="admin-ui-chip admin-sec-status-chip "+(C?"is-active":"is-warn")),oe&&(oe.checked=C),W&&(W.value=F.join(`
`)),H("sec2-ip-current",n.current_ip||"\u2014"),H("sec2-ip-status-line",C?ServerI18n.t("security2IpStatusEnabled",{n:F.length}):ServerI18n.t("security2IpStatusDisabled"));let R=Array.isArray(f.origins)?f.origins:["*"],g=Array.isArray(f.methods)?f.methods:[],S=document.getElementById("sec2-cors-origins"),j=document.getElementById("sec2-cors-credentials"),q=document.getElementById("sec2-cors-methods"),K=document.getElementById("sec2-cors-cred-dot");S&&(S.value=R.join(`
`)),j&&(j.checked=!!f.supports_credentials),q&&(q.value=g.join(", ")),K&&(K.classList.toggle("is-lime",!f.supports_credentials),K.classList.toggle("is-amber",!!f.supports_credentials)),H("sec2-cors-origins-line",R.join(", ")),H("sec2-cors-credentials-line",f.supports_credentials?"true":"false"),H("sec2-cors-methods-line",g.join(", "));let X=I.hsts_enabled?ServerI18n.t("security2HstsConfigured",{header:I.hsts_header||"Strict-Transport-Security"}):ServerI18n.t("security2NotConfigured");H("sec2-hsts-status",X)}catch(e){console.error("Security settings load error:",e);let t=document.getElementById("sec2-ip-status-chip");t&&(t.textContent=ServerI18n.t("security2LoadFailed"),t.className="admin-ui-chip is-danger admin-sec-status-chip")}}async function m(e){let t={};if(e==="ip")t.ip_allowlist={enabled:!!document.getElementById("sec2-ip-toggle")?.checked,entries:A(document.getElementById("sec2-ip-entries")?.value||"")};else if(e==="cors"){let n=A(document.getElementById("sec2-cors-origins")?.value||"");t.cors={origins:n.length?n:["*"],supports_credentials:!!document.getElementById("sec2-cors-credentials")?.checked,methods:x(document.getElementById("sec2-cors-methods")?.value||"")}}try{let n=await window.csrfFetch("/admin/security/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}),f=await n.json().catch(()=>({}));if(!n.ok){window.showToast&&showToast(f.error||ServerI18n.t("security2ToastSaveFailed"),!1);return}window.showToast&&showToast(ServerI18n.t("security2ToastSecuritySettingsSaved"),!0),await k()}catch(n){console.error("Security settings save error:",n),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function l(){if(_||B||!p)return;let e=document.getElementById("sec2-wsa-toggle").checked,t=document.getElementById("sec2-wsa-token").value.trim();if(e&&!t){window.showToast&&showToast(ServerI18n.t("security2ToastTokenRequiredWhenEnabled"),!1);return}if(b())try{let n=await window.csrfFetch("/admin/ws-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({require_token:e,token:t})}),f=await n.json().catch(()=>({}));n.ok?await $()&&window.showToast&&showToast(ServerI18n.t("security2ToastWsAuthSaved"),!0):window.showToast&&showToast(f.error||ServerI18n.t("security2ToastSaveFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{P()}}async function w(){if(!(_||B||!p||!await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("security2ResetWsTokenTitle"),subtitle:ServerI18n.t("cfmSubRotateWsToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("security2RotateConfirmBody"),confirmLabel:ServerI18n.t("security2GenerateNewTokenLabel")}))&&b())try{let t=await window.csrfFetch("/admin/ws-auth/rotate",{method:"POST"}),n=await t.json().catch(()=>({}));if(t.ok){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}await $()&&window.showToast&&showToast(ServerI18n.t("security2ToastNewTokenGenerated"),!0)}else window.showToast&&showToast(n.error||ServerI18n.t("security2ToastRegenerateFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{P()}}function d(){let e=document.getElementById("sec2-wsa-token").value;if(!e){window.showToast&&showToast(ServerI18n.t("security2ToastTokenEmpty"),!1);return}window.AdminUtils.copyText(e,ServerI18n.t("security2ToastCopied"))}function i(){let e=document.getElementById("sec2-wsa-token");e.type=e.type==="password"?"text":"password";let t=e.type==="text",n=document.getElementById("sec2-wsa-reveal");n.setAttribute("aria-pressed",String(t)),n.textContent=ServerI18n.t(t?"security2WsAuthHideLabel":"security2WsAuthRevealLabel"),n.setAttribute("aria-label",n.textContent)}async function a(e){if(e==="reset-ws"&&(_||B||!p))return;let t={"revoke-tokens":{confirm:ServerI18n.t("security2ConfirmRevokeApiTokens"),url:"/admin/security/revoke-api-tokens",ok:f=>ServerI18n.t("security2ToastApiTokensRevoked",{n:f.revoked||0})},"revoke-firetoken":{confirm:ServerI18n.t("security2ConfirmRevokeFireToken"),url:"/admin/integrations/fire-token/revoke",ok:()=>ServerI18n.t("security2ToastFireTokenRevoked")},"reset-ws":{confirm:ServerI18n.t("security2ConfirmResetWsToken"),url:"/admin/ws-auth/rotate",ok:()=>ServerI18n.t("security2ToastWsTokenReset")}}[e];if(!(!t||!await window.HudConfirm?.open({icon:"\u26A0",title:t.title||ServerI18n.t("security2ConfirmDefaultTitle"),subtitle:t.subtitle||ServerI18n.t("cfmSubSecurityAction"),severity:t.severity||"warn",defaultFocus:"cancel",body:t.confirm,confirmLabel:t.confirmLabel||ServerI18n.t("security2ConfirmDefaultLabel")}))&&!(e==="reset-ws"&&!b()))try{let f=await window.csrfFetch(t.url,{method:"POST"}),I=await f.json().catch(()=>({}));if(!f.ok){window.showToast&&showToast(I.error||ServerI18n.t("security2ToastActionFailed"),!1);return}if(e==="reset-ws"){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}if(!await $())return}window.showToast&&showToast(t.ok(I),!0)}catch(f){console.error("Security danger action error:",f),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{e==="reset-ws"&&P()}}function o(){let e=document.getElementById("sec2-session-self-line");if(e){let f=(navigator.userAgent||"").match(/(Chrome|Firefox|Safari|Edg|Opera)\/[\d.]+/),I=navigator.platform||navigator.userAgentData?.platform||"",C=f?f[0].split("/")[0]:"Browser";e.textContent=ServerI18n.t("security2SessionSelfLine",{browser:C,platform:I})}let t=document.getElementById("sec2-tls-dot"),n=document.getElementById("sec2-tls-status");if(t&&n){let f=location.protocol==="https:";t.classList.add(f?"is-lime":"is-crimson"),n.textContent=f?ServerI18n.t("security2TlsEnabledHttps"):ServerI18n.t("security2TlsDisabledHttp")}}function s(){let e=document.getElementById("sec2-pw-form");e&&e.addEventListener("submit",M);let t=document.getElementById("sec2-pw-new");t&&t.addEventListener("input",n=>N(n.target.value)),document.getElementById("sec2-wsa-save")?.addEventListener("click",l),document.getElementById("sec2-wsa-rotate")?.addEventListener("click",w),document.getElementById("sec2-wsa-copy")?.addEventListener("click",d),document.getElementById("sec2-wsa-reveal")?.addEventListener("click",i),document.getElementById("sec2-wsa-toggle")?.addEventListener("change",E),document.getElementById("sec2-wsa-token")?.addEventListener("input",E),document.getElementById("sec2-ip-save")?.addEventListener("click",()=>m("ip")),document.getElementById("sec2-cors-save")?.addEventListener("click",()=>m("cors")),document.querySelectorAll("[data-sec-disclose]").forEach(n=>{n.addEventListener("click",()=>{let f=document.querySelector(`[data-sec-disclosure="${n.dataset.secDisclose}"]`);f&&(f.hidden=!f.hidden,n.setAttribute("aria-expanded",f.hidden?"false":"true"),f.hidden||document.getElementById("sec2-pw-current")?.focus())})}),document.querySelectorAll("[data-sec-danger]").forEach(n=>{n.dataset.secBound!=="1"&&(n.dataset.secBound="1",n.addEventListener("click",()=>a(n.dataset.secDanger)))}),o(),$(),k()}function u(){let e=document.querySelector(".admin-dash-grid"),t=document.getElementById(c);if(!e||!t)return;let n=(e.dataset.activeLeaf||e.dataset.activeRoute)==="security";t.style.display=n?"":"none",!(!n||t.dataset.bound)&&(t.dataset.bound="1",s())}function h(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",D()),u())}function r(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",h),document.addEventListener("admin-route-applied",u),h())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r):r()})()});var ln=we(()=>{(function(){"use strict";let c="admin-backup-v2-page";var v=window.AdminUtils.escapeHtml;function p(){let r=e=>ServerI18n.t(e);return`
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
      </div>`}async function _(){try{let r=await fetch("/get_settings",{credentials:"same-origin"});if(!r.ok)throw new Error(r.status);let e=await r.json(),t=["password","token","secret","hash"],n={};Object.keys(e||{}).forEach(U=>{t.some(V=>U.toLowerCase().includes(V))||(n[U]=e[U])});let f=new Blob([JSON.stringify({exported_at:new Date().toISOString(),version:1,settings:n},null,2)],{type:"application/json"}),I=URL.createObjectURL(f),C=new Date().toISOString().replace(/[:.]/g,"-"),F=document.createElement("a");F.href=I,F.download="danmu-settings-"+C+".json",document.body.appendChild(F),F.click(),F.remove(),setTimeout(()=>URL.revokeObjectURL(I),4e3),window.showToast&&showToast(ServerI18n.t("backupSettingsSnapshotDownloaded"),!0)}catch(r){console.error("Settings snapshot error:",r),window.showToast&&showToast(ServerI18n.t("backupSnapshotFailed"),!1)}}let B=null;function L(){B=null;let r=document.getElementById("bk2-settings-apply");r&&(r.disabled=!0,r.title=ServerI18n.t("backupApplyDisabledTitle"))}async function D(){let r=document.getElementById("bk2-settings-upload"),e=document.getElementById("bk2-settings-diff"),t=document.getElementById("bk2-settings-apply"),n=r&&r.files&&r.files[0];if(!n){L(),window.showToast&&showToast(ServerI18n.t("backupSelectJsonFirst"),!1);return}try{let f=await n.text(),I=JSON.parse(f),C=I.settings||I;if(!C||typeof C!="object"||Array.isArray(C))throw new Error(ServerI18n.t("backupSettingsMustBeObject"));let F=await fetch("/get_settings",{credentials:"same-origin"}),U=F.ok?await F.json():{},V=[];new Set([...Object.keys(U),...Object.keys(C)]).forEach(W=>{let R=JSON.stringify(U[W]),g=JSON.stringify(C[W]);R!==g&&(R===void 0?V.push("+ "+W+": "+g):g===void 0?V.push("- "+W+": "+R):V.push("~ "+W+": "+R+" \u2192 "+g))}),e.textContent=V.length?V.join(`
`):ServerI18n.t("backupNoDiff"),e.hidden=!1,B=C,t&&(t.disabled=!1,t.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast&&showToast(ServerI18n.t("backupDiffCount",{n:V.length}),!0)}catch(f){console.error("Dry-run error:",f),L(),e.textContent=ServerI18n.t("backupParseFailedDetail",{msg:f&&f.message?f.message:String(f)}),e.hidden=!1,window.showToast&&showToast(ServerI18n.t("backupParseFailed"),!1)}}async function T(){let r=document.getElementById("bk2-settings-diff"),e=document.getElementById("bk2-settings-apply");if(!B){window.showToast&&showToast(ServerI18n.t("backupDryRunFirst"),!1);return}if(await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplySettingsConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreSettings"),severity:"danger",body:ServerI18n.t("backupApplySettingsConfirmBody"),confirmLabel:ServerI18n.t("backupApplyBtn")}))try{let n=await window.csrfFetch("/admin/settings/restore",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings:B})}),f=await n.json().catch(()=>({}));if(!n.ok){r&&(r.hidden=!1,r.textContent=ServerI18n.t("backupApplyFailedDetail",{details:JSON.stringify(f.details||f,null,2)})),window.showToast&&showToast(ServerI18n.t("backupSettingsApplyFailed"),!1);return}r&&(r.hidden=!1,r.textContent=ServerI18n.t("backupApplyCompleteHeader")+`
Applied `+(f.applied||[]).length+" settings"),B=null,e&&(e.disabled=!0,e.title=ServerI18n.t("backupApplyDisabledTitle")),window.showToast&&showToast(ServerI18n.t("backupSettingsApplied"),!0)}catch(n){r&&(r.hidden=!1,r.textContent=ServerI18n.t("backupApplyErrorDetail",{msg:n&&n.message?n.message:String(n)})),window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}async function N(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("backupClearHistoryConfirmTitle"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("backupClearHistoryConfirmBody"),confirmLabel:ServerI18n.t("backupClearHistoryConfirmLabel")}))try{(await window.csrfFetch("/admin/history/clear",{method:"POST"})).ok?window.showToast&&showToast(ServerI18n.t("backupHistoryCleared"),!0):window.showToast&&showToast(ServerI18n.t("backupClearFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}function M(){let r=document.getElementById("bk2-factory-confirm"),e=document.getElementById("bk2-factory-reset");!r||!e||(r.addEventListener("input",()=>{let t=r.value.trim()==="reset";e.classList.toggle("is-ready",t),e.disabled=!t}),e.addEventListener("click",$))}async function $(){let r=document.getElementById("bk2-factory-confirm"),e=document.getElementById("bk2-factory-reset");if((r?.value||"").trim()!=="reset"){window.showToast&&showToast(ServerI18n.t("backupEnterResetToConfirm"),!1);return}if(await window.HudConfirm?.open({icon:"\u2298",title:"Factory reset",subtitle:ServerI18n.t("cfmSubFactoryReset"),severity:"danger",body:ServerI18n.t("backupFactoryResetConfirmBody"),confirmLabel:ServerI18n.t("backupFactoryResetConfirmLabel")}))try{e&&(e.disabled=!0);let n=await window.csrfFetch("/admin/backup/factory-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:"reset"})}),f=await n.json().catch(()=>({}));if(!n.ok||!f.ok){window.showToast&&showToast(ServerI18n.t("backupFactoryResetFailed"),!1),e&&(e.disabled=!1);return}r&&(r.value=""),e&&(e.classList.remove("is-ready"),e.disabled=!0),window.showToast&&showToast(ServerI18n.t("backupFactoryResetDone"),!0),E()}catch{e&&(e.disabled=!1),window.showToast&&showToast(ServerI18n.t("backupFactoryResetNetworkError"),!1)}}function y(){document.getElementById("bk2-settings-download")?.addEventListener("click",_),document.getElementById("bk2-settings-dryrun")?.addEventListener("click",D),document.getElementById("bk2-settings-apply")?.addEventListener("click",T),document.getElementById("bk2-clear-history")?.addEventListener("click",N),document.getElementById("bk2-pack-export")?.addEventListener("click",A),document.getElementById("bk2-pack-dryrun")?.addEventListener("click",d),document.getElementById("bk2-pack-apply")?.addEventListener("click",i),document.getElementById("bk2-assets-export")?.addEventListener("click",H),document.getElementById("bk2-assets-dryrun")?.addEventListener("click",a),document.getElementById("bk2-assets-apply")?.addEventListener("click",o),M(),E(),x()}let b=null,P=null;async function E(){let r=document.getElementById("bk2-pack-summary");if(r)try{let e=await fetch("/admin/backup/manifest",{credentials:"same-origin"});if(!e.ok){r.textContent=ServerI18n.t("backupPreviewUnavailable");return}let t=await e.json(),n=(t.total_bytes/(1024*1024)).toFixed(2);r.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:t.file_count||0,mb:n})}catch{r.textContent=ServerI18n.t("backupPreviewFailedNetwork")}}function A(){let r=document.getElementById("bk2-pack-include-credentials")?.checked;window.location.href="/admin/backup/export"+(r?"?include_credentials=1":""),window.showToast?.(ServerI18n.t("backupDownloadingFullSnapshot"),!0)}async function x(){let r=document.getElementById("bk2-assets-summary");if(r)try{let e=await fetch("/admin/backup/assets/manifest",{credentials:"same-origin"});if(!e.ok){r.textContent=ServerI18n.t("backupAssetPreviewUnavailable");return}let t=await e.json(),n=(t.total_bytes/(1024*1024)).toFixed(2);r.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:t.file_count||0,mb:n})}catch{r.textContent=ServerI18n.t("backupAssetPreviewFailedNetwork")}}function H(){window.location.href="/admin/backup/assets/export",window.showToast?.(ServerI18n.t("backupDownloadingAssetPack"),!0)}let k={unsafe_path:"backupSkipUnsafePath",not_backup_file:"backupSkipNotBackupFile",admin_password:"backupSkipAdminPassword",read_failed:"backupSkipReadFailed",plugin_upload_disabled:"backupSkipPluginUploadDisabled",webhook_no_credentials:"backupSkipWebhookNoCredentials",webhook_invalid:"backupSkipWebhookInvalid",credential_invalid:"backupSkipCredentialInvalid",webhook_store_mismatch:"backupSkipWebhookStoreMismatch"},m={webhook_updated:"backupMergeWebhookUpdated",webhook_kept:"backupMergeWebhookKept",unreadable_file_kept:"backupMergeUnreadableKept",fire_token_legacy_ignored:"backupMergeFireTokenLegacy",ws_auth_turned_off:"backupMergeWsAuthOff"};function l(r){return!r||!r.length?[]:[""].concat(ServerI18n.t("backupMergedHeader")).concat(r.map(e=>{let t=e&&m[e.code];return"  "+e.path+" \u2014 "+(t?ServerI18n.t(t):e.reason)}))}function w(r){return(r||[]).map(e=>{let t=e&&k[e.code];return"  "+e.path+" \u2014 "+(t?ServerI18n.t(t):e.reason)})}async function d(){let e=document.getElementById("bk2-pack-upload")?.files?.[0];if(!e){window.showToast?.(ServerI18n.t("backupSelectTarGzFirst"),!1);return}if(e.size>16*1024*1024){window.showToast?.(ServerI18n.t("backupFileOver16MB"),!1);return}let t=new FormData;t.append("file",e);let n=document.getElementById("bk2-pack-diff"),f=document.getElementById("bk2-pack-apply");try{let I=await window.csrfFetch("/admin/backup/import?dry_run=true",{method:"POST",body:t}),C=await I.json().catch(()=>({}));if(!I.ok||!C.ok){n&&(n.hidden=!1,n.textContent=ServerI18n.t("backupValidateFailedDetail",{details:JSON.stringify(C.errors||C,null,2)})),window.showToast?.(ServerI18n.t("backupDryRunFailed"),!1),f&&(f.disabled=!0),b=null;return}if(n){n.hidden=!1;let F=[],U=C.manifest||{};F.push("manifest version: "+(U.version||"?")),F.push("generated_at: "+(U.generated_at?new Date(U.generated_at*1e3).toISOString():"\u2014")),C.credentials==="omitted"&&F.push(ServerI18n.t("backupCredentialsKept")),F.push(""),F.push("Will write "+(C.members?.length||0)+" files:"),(C.members||[]).forEach(V=>{F.push("  "+V.label+"/"+V.path.split("/").slice(1).join("/")+" ("+(V.size||0)+" B)")}),C.skipped?.length&&(F.push(""),F.push("Skipped "+C.skipped.length+" entries:"),F.push(...w(C.skipped))),F.push(...l(C.merged)),n.textContent=F.join(`
`)}b=e,f&&(f.disabled=!1,f.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupDryRunPassedCount",{n:C.members?.length||0}),!0)}catch(I){window.showToast?.(ServerI18n.t("backupDryRunErrorDetail",{msg:I.message||""}),!1)}}async function i(){if(!b){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyFullPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestorePack"),severity:"danger",body:ServerI18n.t("backupApplyFullPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyPackConfirmLabel")}))return;let e=new FormData;e.append("file",b);try{let n=await(await window.csrfFetch("/admin/backup/import",{method:"POST",body:e})).json().catch(()=>({})),f=document.getElementById("bk2-pack-diff");if(f){f.hidden=!1;let I=[];n.ok?(I.push("\u2713 "+ServerI18n.t("backupApplyCompleteHeader")),I.push(""),I.push("Applied "+(n.applied||0)+" files"),n.restart_required&&I.push("\u26A0 "+ServerI18n.t("backupRestartRequired")),n.skipped?.length&&(I.push("Skipped "+n.skipped.length+" entries:"),I.push(...w(n.skipped))),I.push(...l(n.merged))):(I.push("\u2717 "+ServerI18n.t("backupApplyFailedHeader")),n.restart_required&&I.push(ServerI18n.t("backupRestartRequired")),I.push(JSON.stringify(n.errors||n,null,2))),f.textContent=I.join(`
`)}if(n.ok){let I=n.restart_required?"backupPackAppliedRestartHint":"backupPackApplied";window.showToast?.(ServerI18n.t(I,{n:n.applied}),!0),b=null;let C=document.getElementById("bk2-pack-apply");C&&(C.disabled=!0)}else window.showToast?.(ServerI18n.t("backupApplyFailedHeader"),!1)}catch(t){window.showToast?.(ServerI18n.t("backupApplyErrorToast",{msg:t.message||""}),!1)}}async function a(){let e=document.getElementById("bk2-assets-upload")?.files?.[0];if(!e){window.showToast?.(ServerI18n.t("backupSelectAssetTarGzFirst"),!1);return}if(e.size>64*1024*1024){window.showToast?.(ServerI18n.t("backupAssetPackOver64MB"),!1);return}let t=new FormData;t.append("file",e);let n=document.getElementById("bk2-assets-diff"),f=document.getElementById("bk2-assets-apply");try{let I=await window.csrfFetch("/admin/backup/assets/import?dry_run=true",{method:"POST",body:t}),C=await I.json().catch(()=>({}));if(!I.ok||!C.ok){n&&(n.hidden=!1,n.textContent=ServerI18n.t("backupAssetValidateFailedDetail",{details:JSON.stringify(C.errors||C,null,2)})),window.showToast?.(ServerI18n.t("backupAssetDryRunFailed"),!1),f&&(f.disabled=!0),P=null;return}if(n){n.hidden=!1;let F=[],U=C.manifest||{};F.push("manifest version: "+(U.version||"?")),F.push("generated_at: "+(U.generated_at?new Date(U.generated_at*1e3).toISOString():"\u2014")),F.push(""),F.push("Will write "+(C.members?.length||0)+" asset files:"),(C.members||[]).forEach(V=>{F.push("  "+V.path+" ("+(V.size||0)+" B)")}),C.skipped?.length&&(F.push(""),F.push("Skipped "+C.skipped.length+" entries:"),C.skipped.forEach(V=>F.push("  "+V.path+" \u2014 "+V.reason))),n.textContent=F.join(`
`)}P=e,f&&(f.disabled=!1,f.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupAssetDryRunPassedCount",{n:C.members?.length||0}),!0)}catch(I){window.showToast?.(ServerI18n.t("backupAssetDryRunErrorDetail",{msg:I.message||""}),!1)}}async function o(){if(!P){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyAssetPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreAssets"),severity:"danger",body:ServerI18n.t("backupApplyAssetPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyAssetPackConfirmTitle")}))return;let e=new FormData;e.append("file",P);try{let n=await(await window.csrfFetch("/admin/backup/assets/import",{method:"POST",body:e})).json().catch(()=>({})),f=document.getElementById("bk2-assets-diff");if(f){f.hidden=!1;let I=[];n.ok?(I.push("\u2713 "+ServerI18n.t("backupAssetApplyCompleteHeader")),I.push(""),I.push("Applied "+(n.applied||0)+" files"),n.skipped?.length&&I.push("Skipped "+n.skipped.length+" (see above)")):(I.push("\u2717 "+ServerI18n.t("backupAssetApplyFailedHeader")),I.push(JSON.stringify(n.errors||n,null,2))),f.textContent=I.join(`
`)}if(n.ok){window.showToast?.(ServerI18n.t("backupAssetPackApplied",{n:n.applied}),!0),P=null;let I=document.getElementById("bk2-assets-apply");I&&(I.disabled=!0),x()}else window.showToast?.(ServerI18n.t("backupAssetApplyFailedHeader"),!1)}catch(t){window.showToast?.(ServerI18n.t("backupAssetApplyErrorToast",{msg:t.message||""}),!1)}}function s(){let r=document.querySelector(".admin-dash-grid"),e=document.getElementById(c);if(!r||!e)return;let t=(r.dataset.activeLeaf||r.dataset.activeRoute)==="backup";e.style.display=t?"":"none",!(!t||e.dataset.bound)&&(e.dataset.bound="1",y())}function u(){let r=document.getElementById("settings-grid");!r||document.getElementById(c)||(r.insertAdjacentHTML("beforeend",p()),s())}function h(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",u),document.addEventListener("admin-route-applied",s),u())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",h):h()})()});var dn=we(()=>{(function(){let c=p=>ServerI18n.t(p);function v(p,_,{act:B,order:L="votes",spotlight:D,liked:T=new Set,find:N="",unanswered:M=!1}){let $=D!==void 0,y=JSON.stringify([_,L,D,[...T],N,M,document.documentElement.lang]);if(p._snapshot===y)return;let b=p.contains(document.activeElement)&&document.activeElement.dataset.control;p._snapshot=y,p.replaceChildren();let P=_.filter(A=>$&&A.id===D||(!M||A.state!=="answered")&&(!N||A.text.toLowerCase().includes(N)));P.length||(p.textContent=_.length?ServerI18n.t("liveFeedNoMatches"):c("stageEmpty")),P.sort((A,x)=>$&&(x.id===D)-(A.id===D)||x.pinned-A.pinned||(A.state==="answered")-(x.state==="answered")||(L==="votes"?x.votes-A.votes:0)||x.created-A.created);for(let A of P){let l=function(w,d,i=!1){let a=document.createElement("button");a.type="button",a.dataset.control=A.id+d,a.textContent=w,a.disabled=i,a.onclick=()=>B(A.id,d,_),m.appendChild(a)};var E=l;let x=document.createElement("article"),H=document.createElement("strong");H.textContent=A.text;let k=document.createElement("small");$&&A.id===D&&(x.className="is-projected"),k.textContent=[$&&A.id===D&&c("stageOnAir"),A.pinned&&c("stagePinned"),A.source==="slido"&&"Slido",A.state!=="open"&&c("stage"+A.state),A.copies>1&&"\xD7 "+A.copies].filter(Boolean).join(" \xB7 "),x.append(H,k);let m=document.createElement("div");m.className="stage-line",$?(m.append(c("stageLikes")+" "+A.votes),l(c(A.pinned?"stageUnpin":"stagePin"),"pin"),l(c(D===A.id?"stageHide":"stageProject"),"project"),A.state!=="answered"&&l(c("stageanswered"),"answered"),A.state!=="later"&&l(c("stagelater"),"later"),A.state!=="open"&&l(c("stageReopen"),"open"),_.length>1&&l(c("stageMerge"),"merge")):l(c(T.has(A.id)?"stageLiked":"stageLike")+" \xB7 "+A.votes,"vote",T.has(A.id)||A.state==="answered"),x.append(m),p.append(x)}b&&Array.from(p.querySelectorAll("button")).find(A=>A.dataset.control===b)?.focus({preventScroll:!0})}window.StageBoard={render:v}})()});var cn=we(()=>{(function(){let c=L=>ServerI18n.t(L),v=(L,D,T=!1)=>`<button type="button" data-stage="${L}" class="admin-ui-action${T?" is-danger":""}">${c("stage"+D)}</button>`,p=(L,D)=>`<details><summary><span>${c("stage"+L)}</span><small data-summary="${L}"></small></summary>${D}</details>`;function _(){return`<div class="stage-tools" id="stage-tools">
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
    </div>`}function B(L,D){let T=m=>L.querySelector(m),N=T("[data-notice]"),M=T('[data-stage="notice"]'),$=L.closest(".admin-broadcast-page").querySelector("[data-pressure]"),y,b=!1;function P(){T("[data-length]").textContent=N.value.length+" / 500",M.disabled=b||!y||y.stopped||y.stage.rehearsing||!N.value.trim()}N.addEventListener("input",P),P();async function E(m,l="control"){try{let w=await window.csrfFetch("/admin/broadcast/"+l,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m)});if(w.status===409)return window.showToast?.(c("stageChanged"),!1),D();if(!w.ok)throw new Error;l==="send"?(N.value.trim()===m.text&&(N.value=""),window.showToast?.(c("stageSent"),!0)):m.action==="density"&&window.showToast?.(c("stageDone"),!0)}catch{window.showToast?.(c("stageFailed"),!1)}await D()}async function A(m,l,w){let d=y?.control_version??null,i;if(l==="merge"){let a=document.createElement("select");if(a.className="admin-ui-select",a.setAttribute("aria-label",c("stageMergeInto")),w.filter(o=>o.id!==m).forEach(o=>a.add(new Option(o.text,o.id))),!await window.HudConfirm.open({title:c("stageMergeInto"),body:a,confirmLabel:c("stageMerge"),defaultFocus:"cancel"}))return;i=a.value}return E({action:"question",id:m,operation:l,target:i,expected_version:d})}L.addEventListener("click",async m=>{let l=m.target.closest("[data-stage]");if(!l||!y)return;let w=l.dataset.stage,d=y?.control_version??null;if((w==="stop"||w==="discard")&&!await window.HudConfirm.open({titleText:l.textContent,severity:"danger",bodyText:c(w==="stop"?"stageStopNote":"stageDiscardNote"),confirmLabel:l.textContent}))return;let i={action:w,expected_version:d};if(w==="notice"){let a=N.value.trim();if(!a||b)return;let o=T("[data-kind]").value;b=!0,P();try{await E({text:a,expected_version:d,layout:o==="local"?"scroll":o,localOnly:o==="local"},"send")}finally{b=!1,P()}return}w==="sample"&&Object.assign(i,{count:Number(T("[data-count]").value),size:Number(T("[data-size]").value),text:T("[data-sample-text]").value||c("stageSample"),color:T("[data-color]").value,effect:T("[data-effect]").checked}),w==="questions"&&(i.enabled=l.checked),w==="density"&&Object.assign(i,{enabled:T("[data-auto]").checked,seconds:Number(T("[data-age]").value)}),l.disabled=!0;try{await E(i)}finally{l.disabled=!1,y&&k(y)}});function x(){if(!y)return;let m=y.stage;window.StageBoard.render(T(".stage-list"),m.questions,{act:A,order:T("[data-sort]").value,spotlight:m.spotlight,find:T("[data-find]").value.trim().toLowerCase(),unanswered:T("[data-unanswered]").checked})}T("[data-sort]").onchange=x,T("[data-find]").oninput=x,T("[data-unanswered]").onchange=x;let H;function k(m){if(!m?.stage)return;y=m;let l=m.stage,w=l.pending,d=m.queue_size+w.count;$.textContent=[m.stopped?c("stageStopped"):l.rehearsing?c("stageRehearsal"):"",l.confirmed!=null?c("stageConfirmed")+" "+l.confirmed+" / "+m.overlay_count:"",c("stageWaiting")+" "+d,w.count>(w.expiring||0)?c("stageEstimate")+" "+w.seconds+" s":"",w.expiring?c("stageExpiring")+" "+w.expiring:"",c("stageActive")+" "+w.active+" / "+(w.cap||"\u221E")].filter(Boolean).join(" \xB7 ");let i=$.closest(".admin-broadcast-page")?.querySelector("[data-bc-lost]");i&&(i.hidden=!w.lost,w.lost&&(i.querySelector("[data-bc-lost-text]").textContent=ServerI18n.t("stageLost",{n:w.lost}))),T('[data-stage="discard"]').disabled=!d,T('[data-stage="stop"]').disabled=!!m.stopped,T('[data-stage="rehearse"]').hidden=l.rehearsing,T('[data-stage="rehearse"]').disabled=!!m.stopped||!m.overlay_count||m.session?.status==="live",T('[data-stage="finish"]').hidden=!l.rehearsing,T("[data-samples]").hidden=!l.rehearsing,P();let a=m.stopped?c("stageStopped"):m.session?.status==="live"?c("stageLiveNote"):m.overlay_count?"":ServerI18n.t("uiDisplayNoClients");T("[data-practice-note]").textContent=!l.rehearsing&&a||c("stagePracticeNote");let o=m.stopped?c("stageStopped"):l.rehearsing?c("stageRehearsal"):m.mode==="standby"?c("stageStandbyNotice"):"";T("[data-notice-note]").hidden=!o,T("[data-notice-note]").textContent=o,T('[data-summary="Board"]').textContent=l.questions_enabled?(l.spotlight?c("stageOnAir")+" \xB7 ":"")+l.questions.length:ServerI18n.t("notifStateDisabled"),T('[data-summary="Density"]').textContent=l.adaptive?l.max_age+" s":ServerI18n.t("notifStateDisabled"),T('[data-stage="questions"]').checked=l.questions_enabled,T("[data-questions]").hidden=!l.questions_enabled;let s=T("[data-board-full]");if(s){let u=Number(l.questions_dropped)||0,h=(l.questions||[]).length>=(l.questions_max||200);s.hidden=!(l.questions_enabled&&u>0&&h),s.hidden||(s.textContent=ServerI18n.t("stageBoardFull",{max:l.questions_max||200,n:u}))}H!==String(l.adaptive)+l.max_age&&(T("[data-auto]").checked=l.adaptive,T("[data-age]").value=l.max_age,H=String(l.adaptive)+l.max_age),x()}return k}window.AdminStage={template:_,bind:B}})()});var un=we(()=>{(function(){"use strict";let c="admin-broadcast-v2-page",v="/admin/broadcast/status",p="/admin/broadcast/toggle",_={mode:null},B=0,L=null,D,T,N;async function M(){let e=++B;try{let t=await fetch(v,{credentials:"same-origin"});if(!t.ok)return!1;let n=await t.json();return e!==B||!["live","standby"].includes(n.mode)?!1:(L=n.session||null,_=n,D?.(n),Number.isInteger(n.overlay_count)&&n.overlay_count>=0?N=n.overlay_count:$(e),y(),o(),!0)}catch{return!1}}async function $(e){let t=null;try{let n=await fetch("/overlay_status",{credentials:"same-origin"});if(n.ok){let f=(await n.json()).overlay_count;Number.isInteger(f)&&f>=0&&(t=f)}}catch{}e===B&&(N=t,y(),o())}function y(){document.dispatchEvent(new CustomEvent("admin-overlay-state",{detail:{session:L,live:_.mode==null?null:_.mode==="live",count:N,lost:_.stage?.pending?.lost??null}}))}async function b(e,t){try{let n=await window.csrfFetch(p,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:e,...t})});if(!n.ok){if(n.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),!1;let f=await n.json().catch(()=>({}));throw new Error(f&&f.error?f.error:`HTTP ${n.status}`)}return _={..._,...await n.json(),stopped:!1},D?.(_),B+=1,y(),!0}catch(n){return console.warn("[admin-broadcast] toggle failed:",n),window.showToast&&window.showToast(ServerI18n.t("broadcastToastToggleFailed",{msg:n&&n.message||""}),!1),!1}}function P(e,t){let n=e==null?"uiDisplayUnknown":e?t>0?"uiDisplayOn":"uiDisplayEnabled":"uiDisplayOff",f=t==null?ServerI18n.t("uiDisplayCountUnknown"):t===0?ServerI18n.t("uiDisplayNoClients"):ServerI18n.t("setupWizardReadyDisplayOk",{n:t});return ServerI18n.t(n)+" \xB7 "+f}function E(e){return e?"broadcastBigPause":"broadcastBigResume"}async function A(e){let t=e?"standby":"live";if(!await M()||_.mode!==t||_.stage?.rehearsing)return window.showToast?.(ServerI18n.t("stageFailed"),!1),!1;let n={expected:t,expected_version:_.control_version},f=!!_.stopped,I=_.queue_size+(_.stage?.pending?.count||0);if(e&&(I||_.stopped)){let F=document.createElement("select");if(F.className="admin-ui-select",F.setAttribute("aria-label",ServerI18n.t("stageWaiting")),F.add(new Option(ServerI18n.t("stageKeep")+" \xB7 "+I,"play")),F.add(new Option(ServerI18n.t("stageDiscard"),"discard")),!await window.HudConfirm?.open({titleText:ServerI18n.t("stageResume"),body:I?F:ServerI18n.t("stageStopped"),confirmLabel:ServerI18n.t("stageResume")}))return!1;n.discard=F.value==="discard",n.resume=f}let C=await b(e?"live":"standby",n);return C||await M(),C&&window.showToast&&window.showToast(ServerI18n.t(e?"broadcastToastResumed":"broadcastToastPaused"),!0),o(),C}async function x(){return await M()?A(_.mode!=="live"):(window.showToast?.(ServerI18n.t("uiDisplayUnknown"),!1),!1)}async function H(){if(!_.control_version&&!await M()){window.showToast?.(ServerI18n.t("stageFailed"),!1);return}let e=_.control_version??null;if(await window.HudConfirm?.open({icon:"\u232B",title:ServerI18n.t("broadcastClearModalTitle"),subtitle:ServerI18n.t("cfmSubClearScreen"),severity:"danger",body:ServerI18n.t("broadcastClearModalBody"),confirmLabel:ServerI18n.t("broadcastClearScreenBtn")}))try{let n=await window.csrfFetch("/admin/overlay/clear",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_version:e})});if(n.status===409){window.showToast?.(ServerI18n.t("stageChanged"),!1),await M();return}n.ok?window.showToast&&showToast(ServerI18n.t("broadcastToastCleared"),!0):window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailedHttp",{status:n.status}),!1)}catch{window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailed"),!1)}}window.AdminOverlayControl={setDisplay:A,toggleDisplay:x,clearScreen:H,statusText:P,toggleKey:E};function k(){let e=t=>ServerI18n.t(t);return`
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
      </div>`}let m=0,l=!1,w=0,d=3e4;function i(){T&&window.EventSource&&T.readyState===window.EventSource.OPEN&&Date.now()-w<d||a()}async function a(){if(!l){l=!0,w=Date.now();try{!await M()&&_.mode==null&&(N=null,o())}finally{l=!1}}}function o(){let e=document.getElementById(c);if(!e)return;let t=_.mode==null?null:_.mode==="live",n=t&&N>0?"live":t===!1?"standby":"unavailable",f=(W,R)=>{W&&W.textContent!==R&&(W.textContent=R)};e.dataset.bcState=n;let I=e.querySelector("[data-bc-statedot]");I&&(I.dataset.state=n);let C=e.querySelector("[data-bc-statelabel]");C&&(f(C,P(t,N)),C.dataset.state=n);let F=e.querySelector("[data-bc-big]");F&&(F.disabled=t==null||!!_.stage?.rehearsing,F.dataset.i18n=F.disabled?N===void 0?"loading":"uiDisplayRetrying":E(t),_.stage?.rehearsing&&(F.dataset.i18n="stageRehearsal"),_.stopped&&(F.dataset.i18n="stageResume"),f(F,ServerI18n.t(F.dataset.i18n)));let U=L||{},V=!!(U.id||U.name),oe=e.querySelector("[data-bc-session-ctx]");oe&&(oe.hidden=!V),V&&f(e.querySelector("[data-bc-session-id]"),String(U.name||U.id))}function s(){let e=document.getElementById(c);e&&(D=window.AdminStage?.bind(e.querySelector("#stage-tools"),M),e.querySelector("[data-bc-big]")?.addEventListener("click",()=>A(_.mode!=="live")),e.querySelector("[data-bc-clear]")?.addEventListener("click",H))}function u(){let e=document.getElementById(c),t=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf,n=t==="overlay"||t==="broadcast";if(!document.hidden&&e&&(n||t==="live")?!T&&window.EventSource&&(T=new EventSource("/admin/broadcast/events"),T.onmessage=a):T&&(T.close(),T=null),e&&(e.style.display=n?"":"none"),!n&&t!=="live"||!e||document.hidden){clearInterval(m),m=0;return}o(),!m&&(a(),m=setInterval(i,5e3))}function h(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("afterbegin",k()),s(),u())}function r(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",h),document.addEventListener("admin-route-applied",u),document.addEventListener("visibilitychange",u),h())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r):r()})()});var mn=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(Y,se){return window.ServerI18n?window.ServerI18n.t(Y,se):Y}let p=["keyword","regex","rate_limit","fingerprint"],_={keyword:"ulWord",regex:"ulRegex",rate_limit:"ulRate",fingerprint:"blkMatchFingerprint"},B=["block","replace","allow","review"],L={block:"fltActBlock",replace:"fltActReplace",allow:"fltActAllow",review:"fltActReview"},D={keyword:["block","allow","review"],regex:["block","replace","allow","review"],rate_limit:["block"],fingerprint:["block"]},T={keyword:"modAddWordPlaceholder",regex:"blkPhRegex",rate_limit:"blkPhRate",fingerprint:"blkPhFingerprint"},N=[{value:"permanent",key:"msgDrawerPermanent"},{value:"session",key:"blkLifeSession"},{value:"3600",key:"msgDrawerDurationHour1"},{value:"86400",key:"msgDrawerDurationHour24"},{value:"604800",key:"msgDrawerDurationDay7"}];function M(Y){switch(Y.type){case"word":return{match:"keyword",action:"block"};case"keyword":return{match:"keyword",action:Y.action};case"replace":return{match:"regex",action:"replace"};case"regex":return{match:"regex",action:Y.action};case"rate_limit":return{match:"rate_limit",action:"block"};case"fingerprint":return{match:"fingerprint",action:"block"};default:return{match:"keyword",action:Y.action||"block"}}}function $(Y,se){return Y==="keyword"?se==="block"?"word":"keyword":Y==="regex"?se==="replace"?"replace":"regex":Y}function y(Y){return Y==="permanent"||Y==="session"?{lifetime:Y}:Y==="keep"?{lifetime:"timed"}:{lifetime:"timed",duration_sec:parseInt(Y,10)}}function b(Y){let se=new Date(Y*1e3),le=ne=>String(ne).padStart(2,"0"),G=`${le(se.getHours())}:${le(se.getMinutes())}`,Z=new Date;return se.toDateString()===Z.toDateString()?G:`${se.getMonth()+1}/${se.getDate()} ${G}`}function P(Y){return Y.lifetime==="session"?v("blkLifeSession"):Y.lifetime==="timed"&&Y.expires_at?v("blkLifeUntil",{time:b(Y.expires_at)}):v("msgDrawerPermanent")}function E(Y){return Y.type==="rate_limit"?v("blkRateSummary",{n:Y.max_count||5,s:Y.window_sec||60}):Y.type==="replace"?`${Y.pattern}  \u2192  ${Y.replacement||""}`:Y.pattern}let A=[{id:"url",key:"fltPresetUrl",pattern:"https?://[^\\s]+",action:"block"},{id:"allcaps",key:"fltPresetAllcaps",pattern:"^(?-i:(?!.*[a-z])(?=.*[A-Z][A-Z][A-Z])(?:.*?[A-Z]){8})",action:"review"},{id:"repeat",key:"fltPresetRepeat",pattern:"(.)\\1{6,}",action:"review"},{id:"emojionly",key:"blkPresetEmojiOnly",pattern:"^(?!\\s*$)(?:[\\U0001F000-\\U0001FAFF]\\uFE0F?|[\\u231A\\u231B\\u23E9-\\u23EC\\u23F0\\u23F3\\u25FD\\u25FE\\u2614\\u2615\\u2648-\\u2653\\u267F\\u2693\\u26A1\\u26AA\\u26AB\\u26BD\\u26BE\\u26C4\\u26C5\\u26CE\\u26D4\\u26EA\\u26F2\\u26F3\\u26F5\\u26FA\\u26FD\\u2705\\u270A\\u270B\\u2728\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2795-\\u2797\\u27B0\\u27BF\\u2B1B\\u2B1C\\u2B50\\u2B55]|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u21AA\\u2300-\\u23FF\\u25AA-\\u25FE\\u2600-\\u27BF\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299]\\uFE0F|[0-9#*]\\uFE0F?\\u20E3|\\u200D|\\s)+$",action:"block"}];function x(Y,se){return se.find(le=>le.type==="regex"&&le.pattern===Y.pattern&&le.action===Y.action)}let H=[],k="all",m=null,l=!1,w=new Set,d=0,i=0,a=!0;function o(Y,se,le){return Y.map(G=>`<option value="${c(G)}"${G===le?" selected":""}>${c(se(G))}</option>`).join("")}function s(){return`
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
              ${o(p,Y=>v(_[Y]),"keyword")}
            </select>
            <select id="blockRuleAction" class="admin-ui-select" aria-label="${c(v("blkActionLabel"))}">
              ${o(B,Y=>v(L[Y]),"block")}
            </select>
            <select id="blockRuleLifetime" class="admin-ui-select" aria-label="${c(v("blkLifetimeLabel"))}">
              ${N.map(Y=>`<option value="${Y.value}">${c(v(Y.key))}</option>`).join("")}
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
          ${A.map(Y=>`
            <button type="button" class="admin-flt-v4__qchip" data-flt-quick-id="${Y.id}" aria-pressed="false">
              <span class="admin-flt-v4__qchip-toggle"><span class="admin-flt-v4__qchip-knob"></span></span>
              <span class="admin-flt-v4__qchip-label">${c(v(Y.key))}</span>
            </button>`).join("")}
        </div>

        <div class="admin-block-listhead">
          <span class="admin-ui-seg" id="blockRuleScope" role="tablist">
            ${["all"].concat(p).map(Y=>`
              <button type="button" class="seg-item${Y==="all"?" is-active":""}" data-scope="${Y}">
                ${c(v(Y==="all"?"fltChipAll":_[Y]))}
                <span class="admin-block-scope-count" data-scope-count="${Y}">0</span>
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
      </div>`}function u(Y){let se=M(Y),le=c(Y.id);return`
      <div class="hud-rule-row admin-block-row${Y.enabled?"":" is-off"}" data-rule-id="${le}" data-rule-type="${c(Y.type)}"
        style="${Y.enabled?"":"opacity:0.45"}">
        <span class="admin-block-row__pattern">${c(E(Y))}</span>
        <span class="admin-block-row__meta">
          <span>${c(v(_[se.match]))}</span>
          <span class="admin-block-row__action" data-action="${c(se.action)}">${c(v(L[se.action]||"fltActBlock"))}</span>
          <span>${c(P(Y))}</span>
          ${Y.timeouts?`<span class="admin-block-row__warn" title="${c(v("blkTimedOutHint"))}">${c(v("blkTimedOut",{n:Y.timeouts}))}</span>`:""}
        </span>
        <label class="admin-block-row__toggle" title="${c(Y.enabled?v("enabled"):v("disabled"))}">
          <input type="checkbox" class="sr-only filter-toggle-cb" data-rule-id="${le}" ${Y.enabled?"checked":""} />
          <span class="admin-filter-toggle-dot ${Y.enabled?"is-on":"is-off"}"></span>
        </label>
        <button class="admin-ui-chip block-rule-edit" type="button" data-rule-id="${le}">${c(v("blkEdit"))}</button>
        <button class="filter-delete-btn" type="button" data-rule-id="${le}" title="${c(v("deleteRule"))}" aria-label="${c(v("deleteRule"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function h(){let Y=document.getElementById("blockRuleList");if(!Y)return;let se={all:H.length,keyword:0,regex:0,rate_limit:0,fingerprint:0};H.forEach(ne=>{se[M(ne).match]+=1}),Object.keys(se).forEach(ne=>{let he=document.querySelector(`[data-scope-count="${ne}"]`);he&&(he.textContent=String(se[ne]))}),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("moderation","blacklist",H.length||"");let le=H.filter(ne=>ne.lifetime==="session").length,G=document.getElementById("blockRuleClearSession");G&&(G.hidden=le===0);let Z=k==="all"?H:H.filter(ne=>M(ne).match===k);Y.innerHTML=Z.map(u).join(""),r(Z.length===0),e()}function r(Y){let se=document.querySelector("[data-block-list-group]"),le=document.querySelector("[data-block-empty]");if(!(!se||!le)&&(se.hidden=Y,le.hidden=!Y,le.innerHTML="",!!Y))if(window.AdminEmpty){let G=window.AdminEmpty.renderCustom({icon:"\u2298",title:v("blkEmpty"),accent:"var(--color-ink-error)"});G.dataset.emptyKind="filters",le.appendChild(G)}else le.innerHTML=`<div class="admin-block-empty" data-empty-kind="filters">${c(v("blkEmpty"))}</div>`}function e(){A.forEach(Y=>{let se=document.querySelector(`[data-flt-quick-id="${Y.id}"]`);if(!se)return;let le=x(Y,H),G=!!le&&le.enabled!==!1;se.classList.toggle("is-active",G),se.setAttribute("aria-pressed",G?"true":"false")})}let t=0;async function n(){let Y=++t;try{let se=await window.csrfFetch("/admin/filters/list");if(!se.ok)throw new Error("HTTP "+se.status);let le=await se.json();if(Y!==t)return;H=Array.isArray(le.rules)?le.rules:[],a=le.session_live!==!1}catch(se){if(Y!==t)return;console.error("Failed to fetch block rules:",se),window.showToast(v("fetchFiltersFailed"),!1)}h(),f()}function f(){let Y=I("blockRuleLifetime");if(!Y)return;let se=Y.querySelector('option[value="session"]'),le=a||!!(m&&m.lifetime==="session");se&&(se.hidden=!le,se.disabled=!le),!le&&Y.value==="session"&&(Y.value="permanent")}function I(Y){return document.getElementById(Y)}function C(){let Y=I("blockRuleMatch").value,se=I("blockRuleAction"),le=D[Y];Array.from(se.options).forEach(G=>{G.disabled=le.indexOf(G.value)===-1}),le.indexOf(se.value)===-1&&(se.value=le[0]),se.disabled=le.length===1,I("blockRuleInput").placeholder=v(T[Y]),I("blockRuleReplacement").hidden=se.value!=="replace",document.querySelectorAll("[data-block-rate]").forEach(G=>{G.hidden=Y!=="rate_limit"})}function F(){let Y=I("blockRuleMatch").value,se=I("blockRuleAction").value,le=I("blockRuleInput").value||"",G={type:$(Y,se),pattern:Y==="regex"?le:le.trim(),action:se,priority:parseInt(I("blockRulePriority").value,10)||0};return m&&m.type===G.type&&(G.type==="fingerprint"||G.type==="rate_limit")&&(G.action=m.action||se),G.type==="replace"&&(G.replacement=I("blockRuleReplacement").value||""),G.type==="rate_limit"&&(G.max_count=parseInt(I("blockRuleMaxCount").value,10)||5,G.window_sec=parseFloat(I("blockRuleWindowSec").value)||60),Object.assign(G,y(I("blockRuleLifetime").value))}function U(Y,se){let le=Y&&Y.code;return v(le==="duplicate"?"blkErrDuplicate":le==="invalid_regex"?"blkErrRegex":le==="unsafe_regex"?"blkErrUnsafe":le==="regex_timeout"?"blkErrTimeout":le==="no_session"?"blkErrNoSession":le==="save_failed"?"blkErrNotSaved":le==="conflict"?"blkErrConflict":le==="regex_busy"?"blkErrBusy":se)}let V=0,oe=0;function W(){let Y=I("blockRulePreview");Y&&(Y.textContent="",Y.dataset.state="")}function R(){clearTimeout(V),V=setTimeout(g,500)}async function g(){let Y=I("blockRulePreview");if(!Y)return;let se=I("blockRuleMatch").value,le=F();if(!le.pattern||se==="rate_limit"||se==="fingerprint"){W();return}let G=++oe;try{let Z=await window.csrfFetch("/admin/filters/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:le})}),ne=await Z.json().catch(()=>({}));if(G!==oe)return;Z.ok?ne.timed_out?(Y.dataset.state="fail",Y.textContent=v("blkPreviewTimedOut")):ne.checked?(Y.dataset.state=ne.matched?"hit":"",Y.textContent=v("blkPreviewResult",{checked:ne.checked,matched:ne.matched})+(ne.samples&&ne.samples[0]?" "+v("blkPreviewExample",{text:ne.samples[0]}):"")):(Y.dataset.state="",Y.textContent=v("blkPreviewNoMessages")):(Y.dataset.state="fail",Y.textContent=U(ne,"testError"))}catch{G===oe&&W()}}function S(){d+=1,clearTimeout(V),oe+=1,W(),m=null,I("blockRuleInput").value="",I("blockRuleReplacement").value="",I("blockRuleMatch").value="keyword",I("blockRuleAction").value="block";let Y=I("blockRuleLifetime"),se=Y.querySelector('option[value="keep"]');se&&se.remove(),Y.value="permanent",I("blockRulePriority").value="0",I("blockRuleSubmit").textContent=v("modAddWordBtn"),I("blockRuleCancel").hidden=!0,C(),f()}function j(Y){d+=1,m=Y;let se=M(Y);I("blockRuleMatch").value=se.match,C(),I("blockRuleAction").value=se.action,I("blockRuleInput").value=Y.pattern||"",I("blockRuleReplacement").value=Y.replacement||"",I("blockRuleMaxCount").value=String(Y.max_count||5),I("blockRuleWindowSec").value=String(Y.window_sec||60),I("blockRulePriority").value=String(Y.priority||0);let le=I("blockRuleLifetime"),G=le.querySelector('option[value="keep"]');if(G&&G.remove(),Y.lifetime==="timed"&&Y.expires_at){let Z=document.createElement("option");Z.value="keep",Z.textContent=P(Y),le.insertBefore(Z,le.firstChild),le.value="keep"}else le.value=Y.lifetime==="session"?"session":"permanent";C(),f(),I("blockRuleSubmit").textContent=v("blkSave"),I("blockRuleCancel").hidden=!1,I("blockRuleInput").focus()}async function q(){if(l)return;let Y=F();if(!Y.pattern&&Y.type!=="rate_limit"){window.showToast(v("patternRequired"),!1),I("blockRuleInput").focus();return}let se=m,le=d,G=()=>le===d,Z=se?"/admin/filters/update":"/admin/filters/add",ne=se?{rule_id:se.id,updates:Y}:Y,he=I("blockRuleSubmit"),$e=++i;l=!0,se&&w.add(se.id),he&&(he.disabled=!0);try{let Pe=await window.csrfFetch(Z,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ne)}),Oe=await Pe.json().catch(()=>({}));if(se&&Pe.status===404){G()&&S(),await n(),window.showToast(v("blkErrGone"),!1);return}if(!Pe.ok){window.showToast(U(Oe,se?"updateRuleFailed":"addRuleFailed"),!1);return}G()&&S(),await n(),se?window.showToast(v("blkUpdated"),!0):window.AdminQuickAction&&Oe.rule_id?window.AdminQuickAction.fire({label:v("blkAdded",{pattern:Y.pattern||E(Y)}),undo:{label:v("histUndo"),run:async()=>{if(!await K(Oe.rule_id))throw new Error("remove failed")}}}):window.showToast(v("ruleAdded"),!0)}catch(Pe){console.error("Save block rule error:",Pe),window.showToast(v(se?"updateRuleFailed":"addRuleFailed"),!1)}finally{se&&w.delete(se.id),$e===i&&(l=!1),he&&(he.disabled=!1)}}async function K(Y){let se=await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:Y})});return se.ok&&await n(),se.ok}async function X(Y){let se=H.find(G=>G.id===Y);if(await window.HudConfirm?.open({icon:"\u2298",title:v("filtersDeleteTitle"),severity:"danger",bodyText:se?E(se):"",confirmLabel:v("filtersDeleteConfirm")}))try{await K(Y)?(m&&m.id===Y&&S(),window.showToast(v("ruleDeleted"),!0)):window.showToast(v("deleteRuleFailed"),!1)}catch(G){console.error("Delete block rule error:",G),window.showToast(v("deleteRuleFailed"),!1)}}let ee={};async function ie(Y,se){try{let le=await window.csrfFetch("/admin/filters/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:Y,updates:{enabled:se}})}),G=await le.json().catch(()=>({}));if(!le.ok)return window.showToast(U(G,"updateRuleFailed"),!1),!1;let Z=H.find(ne=>ne.id===Y);return Z&&(Z.enabled=se),e(),!0}catch(le){return console.error("Toggle block rule error:",le),window.showToast(v("updateRuleFailed"),!1),!1}}function ce(Y,se){let le=Array.from(document.querySelectorAll("#blockRuleList .admin-block-row")).find(ne=>ne.dataset.ruleId===Y);if(!le)return;let G=le.querySelector(".filter-toggle-cb");G&&(G.checked=se);let Z=le.querySelector(".admin-filter-toggle-dot");Z&&(Z.classList.toggle("is-on",se),Z.classList.toggle("is-off",!se)),le.classList.toggle("is-off",!se),le.style.opacity=se?"":"0.45"}async function me(Y,se){let le=ee[Y]||(ee[Y]={want:se,busy:!1});if(le.want=se,le.busy)return null;le.busy=!0;try{let G;do if(G=le.want,!await ie(Y,G))return await n(),!1;while(le.want!==G);return ce(Y,G),!0}finally{delete ee[Y]}}async function Te(){let Y=H.filter(le=>le.lifetime==="session").length;if(await window.HudConfirm?.open({icon:"\u2298",title:v("blkClearSessionTitle"),severity:"danger",bodyText:v("blkClearSessionBody",{n:Y}),confirmLabel:v("blkClearSession")}))try{let le=await window.csrfFetch("/admin/filters/clear-session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),G=await le.json().catch(()=>({}));if(!le.ok)throw new Error("HTTP "+le.status);window.showToast(v("blkClearedSession",{n:G.removed||0}),!0),await n()}catch(le){console.error("Clear session rules error:",le),window.showToast(v("deleteRuleFailed"),!1)}}async function Ie(Y){let se=A.find(Z=>Z.id===Y);if(!se)return;let le=v(se.key),G=x(se,H);if(G&&G.enabled===!1){await me(G.id,!0)&&(window.showToast(v("filtersToastEnabled",{label:le}),!0),await n());return}if(G){let Z=await K(G.id).catch(()=>!1);window.showToast(Z?v("filtersToastDisabled",{label:le}):v("filtersToastDisableFailed"),Z);return}try{let Z=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"regex",pattern:se.pattern,action:se.action,priority:50,lifetime:a?"session":"permanent"})});if(!Z.ok){let ne=await Z.json().catch(()=>({}));window.showToast(v("filtersToastEnableFailed",{msg:U(ne,"addRuleFailed")}),!1);return}window.showToast(v("filtersToastEnabled",{label:le}),!0),await n()}catch{window.showToast(v("filtersToastEnableFailed",{msg:""}),!1)}}async function Le(){let Y=I("filterTestText"),se=I("filterTestResult"),le=(Y.value||"").trim();if(!le){window.showToast(v("sampleTextRequired"),!1),Y.focus();return}let G=F();if(!G.pattern&&G.type!=="rate_limit"){window.showToast(v("patternRequired"),!1),I("blockRuleInput").focus();return}se.textContent=v("testing");try{let Z=await window.csrfFetch("/admin/filters/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:G,text:le})}),ne=await Z.json().catch(()=>({}));if(!Z.ok){se.textContent=U(ne,"testError");return}let he={block:v("blocked"),replace:v("replaced"),allow:v("allowed"),review:v("fltActReview")}[ne.action]||v("noMatch");se.dataset.verdict=ne.action||"pass",se.textContent=ne.action==="replace"?`${he} \u2192 ${ne.text||""}`:he}catch(Z){console.error("Test block rule error:",Z),se.textContent=v("testError")}}let Q=6,te=[],de=0,re=null;function pe(Y){let se=new Date(Y*1e3),le=G=>String(G).padStart(2,"0");return`${le(se.getHours())}:${le(se.getMinutes())}:${le(se.getSeconds())}`}let ue={BLOCK:"fltActBlock",REPLACE:"fltActReplace",MASK:"fltActReplace",ALLOW:"fltActAllow",REVIEW:"fltActReview"};function be(){let Y=I("filterLiveLog");if(Y){if(te.length===0){Y.innerHTML=`<div class="admin-block-empty">${c(v("fltNoEvents"))}</div>`;return}Y.innerHTML=te.map(se=>{let le=String(se.action||"").toUpperCase(),G=ue[le]?v(ue[le]):le,Z=String(se.source||"").slice(0,16);return`<div class="admin-filter-log-row" data-action="${c(le)}">
        <span class="admin-filter-log-row__time">${c(pe(se.ts))}</span>
        <span class="admin-filter-log-row__action">${c(G)}</span>
        <span class="admin-filter-log-row__text">\u300C${c(se.text_excerpt||"")}\u300D<span class="admin-filter-log-row__rule"> \u2014 ${c(v("blkLogRule",{pattern:se.pattern||""}))}${Z?" \xB7 "+c(Z):""}</span></span>
      </div>`}).join("")}}async function Ee(){try{let Y=await fetch(`/admin/filters/events?since=${de}`,{credentials:"same-origin"});if(!Y.ok)return;let se=await Y.json();if(!Array.isArray(se.events)||se.events.length===0)return;for(te.unshift(...se.events);te.length>Q;)te.pop();de=se.latest_seq||de,be()}catch{}}function Ce(Y){I("blockRuleMatch").addEventListener("change",C),I("blockRuleAction").addEventListener("change",C),I("blockRuleMatch").addEventListener("change",R),I("blockRuleAction").addEventListener("change",R),I("blockRuleInput").addEventListener("input",R),I("blockRuleSubmit").addEventListener("click",q),I("blockRuleCancel").addEventListener("click",S),I("blockRuleInput").addEventListener("keydown",G=>{G.key==="Enter"&&!G.isComposing&&(G.preventDefault(),q())}),I("filterTestBtn").addEventListener("click",Le),I("filterTestText").addEventListener("keydown",G=>{G.key==="Enter"&&!G.isComposing&&(G.preventDefault(),Le())}),I("blockRuleClearSession").addEventListener("click",Te),Y.querySelector("[data-flt-quick]").addEventListener("click",G=>{let Z=G.target.closest("[data-flt-quick-id]");Z&&Ie(Z.dataset.fltQuickId)});let se=I("blockRuleScope");se.addEventListener("click",G=>{let Z=G.target.closest("[data-scope]");Z&&(k=Z.dataset.scope,se.querySelectorAll("[data-scope]").forEach(ne=>ne.classList.toggle("is-active",ne===Z)),h())});let le=I("blockRuleList");le.addEventListener("change",G=>{let Z=G.target.closest(".filter-toggle-cb");if(!Z)return;me(Z.dataset.ruleId,Z.checked);let ne=Z.closest(".admin-block-row"),he=ne?.querySelector(".admin-filter-toggle-dot");he&&(he.classList.toggle("is-on",Z.checked),he.classList.toggle("is-off",!Z.checked)),ne&&(ne.style.opacity=Z.checked?"":"0.45")}),le.addEventListener("click",G=>{let Z=G.target.closest(".filter-delete-btn");if(Z)return X(Z.dataset.ruleId);let ne=G.target.closest(".block-rule-edit");if(ne){let he=H.find($e=>$e.id===ne.dataset.ruleId);he&&!w.has(he.id)&&j(he)}}),re&&re(),re=window.AdminUtils.pollWhileVisible({el:()=>I("filterLiveLog"),intervalMs:4e3,tick:Ee})}function Fe(){let Y=document.getElementById("settings-grid");if(!Y)return;m=null,k="all",l=!1,i+=1,d+=1,Y.insertAdjacentHTML("beforeend",s());let se=document.getElementById("sec-blacklist");Ce(se),C(),be(),n()}let Me=!1;document.addEventListener("admin-route-applied",Y=>{let se=!!(Y.detail&&Y.detail.route==="moderation"&&Y.detail.leaf==="blacklist");se&&!Me&&document.getElementById("blockRuleList")&&n(),Me=se});function Be(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let Y=()=>document.getElementById("settings-grid")&&!document.getElementById("sec-blacklist");new MutationObserver(()=>{Y()&&Fe()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),Y()&&Fe()}window.AdminBlockRules={viewOf:M,typeFor:$,lifetimePayload:y,ACTIONS_FOR_MATCH:D,QUICK:A,refresh:n},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Be):Be()})()});var pn=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(){return`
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
    `}function p(N){var M=ServerI18n.t("fingerprintState_"+N),$="";return N==="blocked"?$=" is-crimson":N==="flagged"?$=" is-amber":N==="active"?$=" is-cyan":$=" is-mute",'<span class="admin-fp-state'+$+'">'+c(M)+"</span>"}function _(N){if(!N)return"\u2014";try{var M=new Date(N*1e3);return M.toLocaleTimeString()}catch{return String(N)}}function B(N){var M=document.getElementById("adminFingerprintTableWrap");if(M){if(!N||N.length===0){M.innerHTML="";var $=window.AdminEmpty.render("audience");$.dataset.emptyKind="fingerprints",M.appendChild($);return}var y='<div class="admin-fp-row admin-fp-row--head"><span>'+c(ServerI18n.t("fingerprintCol_hash"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ip"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ua"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_msgs"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_rate"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_blocked"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_state"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_lastSeen"))+"</span></div>",b=N.map(function(P){var E=P.blocked|0,A=P.hash||"",x=A.slice(0,8);return'<div class="admin-fp-row admin-fp-data" data-fp-hash="'+c(A)+'"><span class="admin-fp-hash admin-identity-fp" title="'+c(A)+'">fp:'+c(x)+'</span><span class="admin-fp-ip admin-identity-ip">'+c(P.ip||"\u2014")+'</span><span class="admin-fp-ua" title="'+c(P.ua||"")+'">'+c(P.ua||"\u2014")+'</span><span class="admin-fp-num">'+(P.msgs|0)+'</span><span class="admin-fp-num">'+(P.rate_per_min|0)+'/m</span><span class="admin-fp-num '+(E>0?"is-crimson":"is-mute")+'">'+E+"</span><span>"+p(P.state||"active")+'</span><span class="admin-fp-ts">'+c(_(P.last_seen))+"</span></div>"}).join("");M.innerHTML=y+b}}async function L(){var N=document.getElementById("adminFingerprintCount");try{var M=await fetch("/admin/fingerprints?limit=100",{method:"GET",credentials:"same-origin"});if(!M.ok)throw new Error("HTTP "+M.status);var $=await M.json(),y=$.records||[];if(B(y),N){var b=$.count||y.length,P=$.flagged!=null?$.flagged:y.filter(function(A){return A.state==="flagged"||A.state==="blocked"}).length;N.textContent=ServerI18n.t("fpCountSummary",{unique:b,flagged:P})}}catch(A){console.error("[admin-fingerprints] fetch failed:",A);var E=document.getElementById("adminFingerprintTableWrap");E&&(E.innerHTML='<span class="hud-pill is-danger">'+c(ServerI18n.t("loadFingerprintsFailed"))+"</span>")}}async function D(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("fpResetTitle"),subtitle:ServerI18n.t("cfmSubResetFingerprints"),severity:"danger",body:ServerI18n.t("fingerprintResetConfirm"),confirmLabel:ServerI18n.t("fpResetConfirm")}))try{var M=await window.csrfFetch("/admin/fingerprints/reset",{method:"POST"});if(M.ok)window.showToast(ServerI18n.t("fingerprintResetOk")),await L();else{var $=await M.json().catch(function(){return{}});window.showToast($.error||ServerI18n.t("fingerprintResetFailed"),!1)}}catch(y){console.error("[admin-fingerprints] reset error:",y),window.showToast(ServerI18n.t("fingerprintResetFailed"),!1)}}function T(){var N=document.getElementById("moderation-grid")||document.getElementById("settings-grid");if(!(!N||document.getElementById("sec-fingerprints"))){N.insertAdjacentHTML("beforeend",v());var M=document.getElementById("adminFingerprintRefreshBtn");M&&M.addEventListener("click",L);var $=document.getElementById("adminFingerprintResetBtn");$&&$.addEventListener("click",D)}}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",T),T(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById("sec-fingerprints"),intervalMs:1e4,tick:L}))})})()});var fn=we(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;let v=(s,u)=>{let h=window.ServerI18n?.t?.(s);return h&&h!==s?h:u||s};document.addEventListener("admin-route-mount",({detail:s})=>{if(s.route!=="widgets"||document.getElementById("sec-widgets"))return;let u=document.getElementById("assets-grid");u&&p(u)});function p(s){let u=document.createElement("div");u.id="sec-widgets",u.className="admin-widgets-page hud-page-stack lg:col-span-2";let h=location.origin+"/overlay";u.dataset.tpl="B",u.innerHTML=`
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
                <code class="admin-ow-url" data-ow-obs-url>${c(h)}</code>
                <button type="button" class="admin-ui-action admin-widget-toolbar-action" data-ow-copy>${c(v("widgetsCopyBtn"))}</button>
              </div>
              <div class="admin-ow-card-meta">
                <span>${c(v("widgetsResolutionHint"))}</span><code>1920 \xD7 1080</code>
              </div>
            </div>
          </aside>
        </div>`,s.appendChild(u);let r=document.getElementById("widget-add"),e=u.querySelector("[data-ow-addmenu]");r.addEventListener("click",t=>{t.stopPropagation(),e.hidden=!e.hidden}),e.addEventListener("click",t=>{let n=t.target.closest("[data-ow-add]")?.dataset.owAdd;n&&(e.hidden=!0,L(n))}),document.addEventListener("click",t=>{!e.hidden&&!t.target.closest(".admin-ui-page-actions")&&(e.hidden=!0)}),document.getElementById("widget-clear-all").addEventListener("click",M),u.querySelector("[data-ow-copy]")?.addEventListener("click",()=>{let t=u.querySelector("[data-ow-obs-url]")?.textContent||"";window.AdminUtils.copyText(t,ServerI18n.t("widgetsToastUrlCopied"))}),B()}async function _(s,u="GET",h=null){let r={method:u,headers:{"Content-Type":"application/json"},credentials:"same-origin"};if(h){let t=document.querySelector('meta[name="csrf-token"]');t&&(r.headers["X-CSRF-Token"]=t.content),r.body=JSON.stringify(h)}return(await fetch("/admin/widgets/"+s,r)).json()}async function B(){try{let s=await _("list");y(s.widgets||[])}catch(s){console.error("[admin-widgets] Load failed:",s)}}async function L(s){let u={scoreboard:{title:"Score",teams:[{name:"Team A",score:0,color:"#38bdf8"},{name:"Team B",score:0,color:"#fbbf24"}],position:"top-left"},ticker:{messages:["Welcome!","Subscribe for updates"],speed:60,position:"bottom-center"},label:{text:"Hello World",fontSize:28,position:"top-right"}};try{await _("create","POST",{type:s,config:u[s]||{}}),B()}catch(h){console.error("[admin-widgets] Create failed:",h)}}async function D(s){let u=ServerI18n.t("widgetDeleteConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteWidget"),severity:"danger",body:u,confirmLabel:ServerI18n.t("widgetsDeleteConfirmBtn")}))try{await _("delete","POST",{id:s}),B()}catch(r){console.error("[admin-widgets] Delete failed:",r)}}async function T(s,u){try{await _("update","POST",{id:s,config:u}),B()}catch(h){console.error("[admin-widgets] Update failed:",h)}}async function N(s,u,h){try{await _("score","POST",{id:s,team_index:u,delta:h}),B()}catch(r){console.error("[admin-widgets] Score update failed:",r)}}async function M(){let s=ServerI18n.t("widgetClearConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsClearTitle"),subtitle:ServerI18n.t("cfmSubClearWidgets"),severity:"danger",body:s,confirmLabel:ServerI18n.t("clearAll")}))try{await _("clear","POST",{}),B()}catch(h){console.error("[admin-widgets] Clear failed:",h)}}let $=["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right","center"];function y(s){let u=document.getElementById("widgets-list");if(u){if(u.innerHTML="",l(s),s.length===0){let h=window.AdminEmpty.renderCustom({icon:"\u2B1A",title:ServerI18n.t("widgetNone"),desc:ServerI18n.t("widgetsEmptyDesc"),actionLabel:ServerI18n.t("widgetsEmptyAction"),action:()=>document.getElementById("widget-add")?.click()});h.dataset.emptyKind="widgets",u.appendChild(h);return}s.forEach(h=>{u.appendChild(x(h))})}}let b={scoreboard:"\u25A6",ticker:"\u224B",label:"\u25AD"};function P(s){return v("widgetPos_"+String(s||"top-left").replace("-","_"),s||"")}function E(s){let u=s.config||{},h="";s.type==="scoreboard"?h=(u.teams||[]).map(e=>`${e.name} ${e.score}`).join(" \xB7 "):s.type==="ticker"?(h=(u.messages||[])[0]||"",h&&(h=`\u300C${h}\u300D`)):s.type==="label"&&(h=u.text?`\u300C${u.text}\u300D`:"");let r=P(s.position);return h?`${h} \xB7 ${r}`:r}function A(s){return s==="scoreboard"?v("widgetScoreboard"):s==="ticker"?v("widgetTicker"):s==="label"?v("widgetLabel"):s}function x(s){let u=document.createElement("div");u.className="admin-widget-card",s.visible!==!1&&u.classList.add("is-on");let h=document.createElement("button");h.type="button",h.className="admin-widget-summary",h.setAttribute("aria-expanded","false"),h.innerHTML='<span class="admin-widget-summary-icon" aria-hidden="true">'+c(b[s.type]||"\u25AB")+'</span><span class="admin-widget-summary-name">'+c(A(s.type))+'</span><span class="admin-widget-summary-text">'+c(E(s))+"</span>"+(s.visible===!1?'<span class="admin-widget-summary-off">'+c(v("widgetHiddenChip"))+"</span>":"")+'<span class="admin-widget-summary-chev" aria-hidden="true">\u203A</span>',u.appendChild(h);let r=document.createElement("div");r.className="admin-widget-card-body",r.hidden=!0,h.addEventListener("click",()=>{r.hidden=!r.hidden,h.setAttribute("aria-expanded",r.hidden?"false":"true"),u.classList.toggle("is-open",!r.hidden)});let e=o(v("widgetPosition"),$,s.position,I=>T(s.id,{position:I}));r.appendChild(e),s.type==="scoreboard"?w(r,s):s.type==="ticker"?d(r,s):s.type==="label"&&i(r,s);let t=document.createElement("div");t.className="admin-widget-card-actions";let n=document.createElement("button");n.type="button",n.className="admin-ui-action admin-widget-card-action",n.textContent=s.visible?v("widgetHide"):v("widgetShow"),n.addEventListener("click",()=>T(s.id,{visible:!s.visible})),t.appendChild(n);let f=document.createElement("button");return f.type="button",f.className="admin-ui-action is-danger admin-widget-card-action",f.textContent=v("remove"),f.addEventListener("click",()=>D(s.id)),t.appendChild(f),r.appendChild(t),u.appendChild(r),u}let H={"top-left":[0,0],"top-center":[1,0],"top-right":[2,0],center:[1,1],"bottom-left":[0,2],"bottom-center":[1,2],"bottom-right":[2,2]};function k(s,u){let h="top-left",r=1/0;for(let[e,[t,n]]of Object.entries(H)){let f=s-t/2,I=u-n/2,C=f*f+I*I;C<r&&(r=C,h=e)}return h}function m(s){let u=s.config||{};return s.type==="scoreboard"?(u.teams||[]).map(h=>`${h.name} ${h.score}`).join("  ")||v("widgetScoreboard"):s.type==="ticker"?(u.messages||[])[0]||v("widgetTicker"):s.type==="label"?u.text||v("widgetLabel"):s.type}function l(s){let u=document.querySelector("[data-ow-stage]");if(u){if(u.innerHTML="",!s.length){u.innerHTML='<span class="admin-ow-stage-empty">'+c(v("widgetsStageEmpty"))+"</span>";return}s.forEach(h=>{let r=document.createElement("div");r.className="admin-ow-box is-"+(h.position||"top-left"),h.visible===!1&&r.classList.add("is-off"),r.dataset.owBox=h.id,r.draggable=!0,r.textContent=m(h),r.title=A(h.type),r.addEventListener("dragend",e=>{let t=u.getBoundingClientRect();if(!t.width||!t.height)return;let n=(e.clientX-t.left)/t.width,f=(e.clientY-t.top)/t.height;if(n<0||n>1||f<0||f>1)return;let I=k(n,f);I!==h.position&&T(h.id,{position:I})}),u.appendChild(r)})}}function w(s,u){let h=u.config||{},r=a(window.ServerI18n?.t?.("widgetScoreboardTitle")||"TITLE",h.title||"",e=>T(u.id,{title:e}));s.appendChild(r),(h.teams||[]).forEach((e,t)=>{let n=document.createElement("div");n.className="admin-widget-team";let f=document.createElement("input");f.type="color",f.value=e.color||"#38bdf8",f.className="admin-widget-team-color",f.addEventListener("change",()=>{let V=[...h.teams];V[t]={...V[t],color:f.value},T(u.id,{teams:V})}),n.appendChild(f);let I=document.createElement("input");I.type="text",I.value=e.name,I.className="admin-widget-input",I.addEventListener("change",()=>{let V=[...h.teams];V[t]={...V[t],name:I.value},T(u.id,{teams:V})}),n.appendChild(I);let C=document.createElement("span");C.className="admin-widget-team-score",C.textContent=e.score,n.appendChild(C);let F=document.createElement("button");F.type="button",F.className="admin-widget-step",F.textContent="\u2212",F.addEventListener("click",()=>N(u.id,t,-1)),n.appendChild(F);let U=document.createElement("button");U.type="button",U.className="admin-widget-step",U.textContent="+",U.addEventListener("click",()=>N(u.id,t,1)),n.appendChild(U),s.appendChild(n)})}function d(s,u){let h=u.config||{},r=document.createElement("div");r.className="admin-widget-row";let e=document.createElement("span");e.className="lbl",e.textContent=window.ServerI18n?.t?.("speed")||"SPEED",r.appendChild(e);let t=document.createElement("input");t.type="range",t.min="10",t.max="200",t.value=h.speed||60,t.style.flex="1",t.addEventListener("change",()=>{T(u.id,{speed:parseInt(t.value)})}),r.appendChild(t);let n=document.createElement("span");n.style.cssText="min-width:38px;font-family:var(--font-mono);font-size:13px;color: var(--color-ink-accent);text-align:right",n.textContent=t.value,t.addEventListener("input",()=>{n.textContent=t.value}),r.appendChild(n),s.appendChild(r);let f=document.createElement("div");f.className="admin-widget-row",f.style.alignItems="flex-start";let I=document.createElement("span");I.className="lbl",I.textContent=window.ServerI18n?.t?.("widgetTickerMessages")||"MESSAGES",f.appendChild(I);let C=document.createElement("textarea");C.className="admin-widget-textarea",C.value=(h.messages||[]).join(`
`),C.rows=3,C.placeholder=ServerI18n.t("widgetTickerPlaceholder"),C.addEventListener("change",()=>{let F=C.value.split(`
`).filter(U=>U.trim());T(u.id,{messages:F})}),f.appendChild(C),s.appendChild(f)}function i(s,u){let h=u.config||{};s.appendChild(a(window.ServerI18n?.t?.("widgetLabelText")||"TEXT",h.text||"",r=>T(u.id,{text:r}))),s.appendChild(a(window.ServerI18n?.t?.("size")||"SIZE",String(h.fontSize||24),r=>T(u.id,{fontSize:parseInt(r)||24}),"number"))}function a(s,u,h,r="text"){let e=document.createElement("div");e.className="admin-widget-row";let t=document.createElement("span");t.className="lbl",t.textContent=s,e.appendChild(t);let n=document.createElement("input");return n.type=r,n.value=u,n.className="admin-widget-input",n.addEventListener("change",()=>h(n.value)),e.appendChild(n),e}function o(s,u,h,r){let e=document.createElement("div");e.className="admin-widget-row";let t=document.createElement("span");t.className="lbl",t.textContent=s,e.appendChild(t);let n=document.createElement("select");return n.className="admin-widget-select",u.forEach(f=>{let I=document.createElement("option");I.value=f,I.textContent=f,f===h&&(I.selected=!0),n.appendChild(I)}),n.addEventListener("change",()=>r(n.value)),e.appendChild(n),e}})})()});var vn=we(()=>{(function(){"use strict";if(!document.body||!document.body.classList.contains("admin-body"))return;let c=["live","polls","moderation","viewer","widgets","effects","assets","system","history","notifications","audience","overlay","about"];function v(){let W=window.ADMIN_ROUTES||{},R={};return c.forEach(g=>{let S=W[g];S&&S.title&&(R[g]={title:S.title})}),R}let p=[{labelKey:"styleThemePacks",route:"viewer/themes",section:"sec-themes"},{labelKey:"cmdkSettingViewerDefaults",route:"viewer/defaults",section:"sec-viewer-config-defaults"},{labelKey:"cmdkSettingViewerTheme",route:"viewer/page",section:"sec-viewer-theme"},{labelKey:"cmdkSettingViewerLimits",route:"viewer/limits",section:"sec-viewer-config-limits"},{labelKey:"overlayLayoutFoldTitle",route:"overlay",section:"sec-overlay-layout"},{labelKey:"cmdkSettingBlacklist",route:"moderation/blacklist",section:"sec-blacklist"},{labelKey:"cmdkSettingRatelimit",route:"moderation/ratelimit",section:"sec-ratelimit"},{labelKey:"cmdkSettingEffects",route:"effects",section:"sec-effects"},{labelKey:"cmdkSettingEffectsMgmt",route:"effects",section:"sec-effects-mgmt"},{labelKey:"adminRouteTitle_security",route:"system/security",section:"admin-security-v2-page"},{labelKey:"adminRouteTitle_backup",route:"system/backup",section:"admin-backup-v2-page"},{labelKey:"adminRouteTitle_integrations",route:"system/integrations",section:"sec-extensions-overview"},{labelKey:"tabExtPlugins",route:"system/plugins",section:"sec-plugins"},{labelKey:"tabExtApiKeys",route:"system/api-tokens",section:"sec-api-tokens-overview"},{labelKey:"adminRouteTitle_firetoken",route:"system/firetoken",section:"sec-firetoken-overview"},{label:"Emoji",route:"assets/emojis",section:"sec-emojis"},{label:"Stickers",route:"assets/stickers",section:"sec-stickers"},{label:"Sounds",route:"assets/sounds",section:"sec-sounds"},{labelKey:"adminRouteTitle_fonts",route:"assets/fonts",section:"sec-fonts"},{labelKey:"tabExtWebhooks",route:"system/webhooks",section:"sec-webhooks"},{labelKey:"tabExtScheduler",route:"system/scheduler",section:"sec-scheduler"},{label:"Fingerprints",route:"moderation/bans",section:"sec-fingerprints"},{labelKey:"cmdkSettingSystemOverview",route:"system",section:"sec-system-overview"}],_=[{id:"actions",labelKey:"cmdkGroupActions",types:["action"]},{id:"pages",labelKey:"cmdkGroupPages",types:["route","setting","theme"]},{id:"messages",labelKey:"cmdkGroupMessages",types:["message","user"]}];function B(){let W=document.querySelector('meta[name="csrf-token"]');return W&&W.content||""}function L(W,R){if(typeof window.csrfFetch=="function")return window.csrfFetch(W,R);let g=Object.assign({credentials:"same-origin"},R||{}),S=new Headers(R&&R.headers||{});return S.set("X-CSRF-Token",B()),g.headers=S,fetch(W,g)}function D(W,R){typeof window.showToast=="function"&&window.showToast(W,R!==!1)}let T=[{id:"restart-effects",labelKey:"cmdkActionReloadEffects",subKey:"adminNavEffects",action:()=>L("/effects/reload",{method:"POST"}).then(W=>D(W.ok?ServerI18n.t("effectsReloadFallback"):ServerI18n.t("cmdkToastEffectsReloadFailed"),W.ok)).catch(()=>D(ServerI18n.t("cmdkToastEffectsReloadFailed"),!1))},{id:"overlay-off",labelKey:"broadcastBigPause",subKey:"adminNavOverlay",action:()=>window.AdminOverlayControl?.setDisplay(!1)},{id:"reset-poll",labelKey:"cmdkActionResetPoll",subKey:"adminNavPolls",action:()=>L("/admin/poll/reset",{method:"POST"}).then(W=>D(W.ok?ServerI18n.t("cmdkToastPollReset"):ServerI18n.t("cmdkToastPollResetFailed"),W.ok)).catch(()=>D(ServerI18n.t("cmdkToastPollResetFailed"),!1))},{id:"clear-history",labelKey:"cmdkActionClearHistory",subKey:"adminNavHistory",action:async()=>{if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("cmdkActionClearHistory"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("cmdkClearHistoryBody"),confirmLabel:ServerI18n.t("cmdkClearHistoryConfirm")}))return L("/admin/history/clear",{method:"POST"}).then(R=>D(R.ok?ServerI18n.t("cmdkToastHistoryCleared"):ServerI18n.t("cmdkToastHistoryClearFailed"),R.ok)).catch(()=>D(ServerI18n.t("cmdkToastHistoryClearFailed"),!1))}},{id:"logout",labelKey:"logout",sub:"",action:()=>fetch("/logout",{method:"POST",credentials:"same-origin"}).finally(()=>location.reload())},{id:"reload-page",labelKey:"cmdkActionReloadPage",sub:"",action:()=>location.reload()}],N=null,M=null,$=null,y="",b=[],P=[],E=0,A=null,x=null,H=null,k=15e3;function m(W){return String(W??"").replace(/[&<>"']/g,R=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[R])}function l(W,R){if(!R)return 0;let g=String(W||"").toLowerCase(),S=R.toLowerCase(),j=0,q=0,K=0,X=0;for(;j<g.length&&q<S.length;)g[j]===S[q]?(q++,X++,K+=2+X):X=0,j++;return q<S.length?-1:(g.startsWith(S)&&(K+=10),K)}function w(){let W=document.createElement("div");W.className="admin-cmdk",W.setAttribute("hidden",""),W.setAttribute("aria-hidden","true"),W.innerHTML=`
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
    `,document.body.appendChild(W),N=W,M=W.querySelector(".admin-cmdk-input"),$=W.querySelector(".admin-cmdk-list"),W.addEventListener("click",R=>{R.target.matches("[data-cmdk-close]")&&V()}),M.addEventListener("input",R=>{y=R.target.value,C()}),M.addEventListener("keydown",d),$.addEventListener("click",R=>{let g=R.target.closest("[data-cmdk-idx]");g&&(E=parseInt(g.dataset.cmdkIdx,10)||0,a())})}function d(W){if(W.key==="Escape"){W.preventDefault(),V();return}if(W.key==="ArrowDown"){W.preventDefault(),i(1);return}if(W.key==="ArrowUp"){W.preventDefault(),i(-1);return}if(W.key==="Enter"){W.preventDefault(),a();return}}function i(W){if(!b.length)return;E=(E+W+b.length)%b.length,F();let R=$.querySelector(`[data-cmdk-idx="${E}"]`);R&&R.scrollIntoView({block:"nearest"})}function a(){let W=b[E];if(W){if(W.type==="route")window.location.hash="#/"+W.route,V();else if(W.type==="setting")window.location.hash="#/"+W.route,setTimeout(()=>window.dispatchEvent(new Event("hashchange")),20),setTimeout(()=>{let R=document.getElementById(W.section);R&&(R.scrollIntoView({behavior:"smooth",block:"start"}),R.tagName==="DETAILS"&&!R.open&&(R.open=!0))},80),V();else if(W.type==="message")window.location.hash="#/live",V();else if(W.type==="user")window.location.hash="#/moderation/bans",setTimeout(()=>{let R=document.getElementById("sec-fingerprints");R&&R.scrollIntoView({behavior:"smooth",block:"start"})},80),V();else if(W.type==="theme"){let R=window.AdminThemes;(R&&R.activate?R.activate(W.id):Promise.resolve({ok:!1})).then(g=>{g.ok?(D(ServerI18n.t("cmdkThemeApplied",{name:W.label}),!0),H=null):D(ServerI18n.t("cmdkThemeApplyFailed"),!1)}).catch(()=>D(ServerI18n.t("cmdkThemeApplyFailed"),!1)),V()}else if(W.type==="action"){try{let R=W.action&&W.action();R&&typeof R.then=="function"&&R.catch(()=>{})}catch{}V()}}}let o={live:"adminNavGroupLive",overlay:"adminNavGroupLive",polls:"adminNavGroupLive",moderation:"adminNavGroupLive",viewer:"adminNavGroupAppearance",effects:"adminNavGroupAppearance",assets:"adminNavGroupAppearance",widgets:"adminNavGroupAppearance",system:"adminNavGroupSystem",history:"adminNavGroupSystem"};function s(W){return Object.entries(v()).map(([R,g])=>{let S=Math.max(l(g.title,W),l(R,W)),j=o[R];return{type:"route",route:R,label:g.title,sub:j?ServerI18n.t(j):"",score:S}}).filter(R=>R.score>=0)}function u(W){let R=v()[W];if(!R)return"";let g="adminRouteTitle_"+W,S=ServerI18n.t(g);return S!==g?S:R.title}function h(W){return p.map(R=>{let g=R.labelKey?ServerI18n.t(R.labelKey):R.label;return{type:"setting",route:R.route,tab:R.tab,section:R.section,label:u(R.route.split("/")[0])?`${u(R.route.split("/")[0])} \u203A ${g}`:g,sub:"",score:l(g,W)}}).filter(R=>R.score>=0)}function r(W){return A?(A.records||[]).map(g=>{let S=g.text||g.message||"",j=g.nickname||g.user||"guest",q=(g.timestamp||"").slice(11,19)||"\u2014",K=(g.fingerprint||g.fp||"").slice(0,8);return{type:"message",label:`${S}  \xB7  @${j}`,sub:K?`${q} \xB7 fp:${K}`:q,score:Math.max(l(S,W),l(j,W))}}).filter(g=>g.score>=0):[]}function e(W){if(!H)return[];let R=H.records||[],g=H.active||"";return R.map(S=>{let j=S.label||S.display_name||S.name||"",q=S.description||ServerI18n.t("cmdkThemeDefaultDesc"),K=S.name===g;return{type:"theme",id:S.name,label:K?ServerI18n.t("cmdkThemeActive",{name:j}):j,sub:q,score:Math.max(l(j,W),l(S.name||"",W),l(q,W))}}).filter(S=>S.score>=0)}function t(W){return T.map(R=>{let g=ServerI18n.t(R.labelKey),S=R.subKey?ServerI18n.t(R.subKey):R.sub;return{type:"action",id:R.id,label:g,sub:S,action:R.action,score:Math.max(l(g,W),l(R.id,W),l(S,W))}}).filter(R=>R.score>=0)}function n(W){return x?(x.records||[]).map(g=>{let S=g.fingerprint||g.fp||g.id||"",j=g.ip||g.last_ip||"",q=g.nickname||"";return{type:"user",label:q?`@${q}  \xB7  ${S.slice(0,12)}\u2026`:`${S.slice(0,12)}\u2026`,sub:`user \xB7 ${j||ServerI18n.t("cmdkIpUnknown")}`,score:Math.max(l(S,W),l(j,W),l(q,W))}}).filter(g=>g.score>=0):[]}async function f(){let W=Date.now(),R=[];(!A||W-A.at>k)&&R.push(fetch("/admin/history?hours=24&limit=50",{credentials:"same-origin"}).then(g=>g.ok?g.json():null).then(g=>{A={at:W,records:g&&g.records||[]}}).catch(()=>{A={at:W,records:[]}})),(!x||W-x.at>k)&&R.push(fetch("/admin/fingerprints?limit=50",{credentials:"same-origin"}).then(g=>g.ok?g.json():null).then(g=>{x={at:W,records:g&&g.records||[]}}).catch(()=>{x={at:W,records:[]}})),(!H||W-H.at>k)&&R.push(fetch("/admin/themes",{credentials:"same-origin"}).then(g=>g.ok?g.json():null).then(g=>{H={at:W,records:g&&g.themes||[],active:g&&g.active||""}}).catch(()=>{H={at:W,records:[],active:""}})),R.length&&await Promise.all(R)}let I={actions:5,pages:5,messages:4};async function C(){await f();let W=y.trim(),R={action:t(W),route:s(W),setting:h(W),theme:e(W),message:r(W),user:n(W)};b=[],P=[],_.forEach(g=>{let S=g.types.reduce((j,q)=>j.concat(R[q]||[]),[]).sort((j,q)=>q.score-j.score).slice(0,I[g.id]||5);S.length&&(P.push({id:g.id,labelKey:g.labelKey,from:b.length,count:S.length}),b=b.concat(S))}),E=0,F()}function F(){if(!b.length){$.innerHTML=`<li class="admin-cmdk-empty">${ServerI18n.t("cmdkEmptyResults")}</li>`;return}let W=[];P.forEach(R=>{W.push(`<li class="admin-cmdk-group" role="presentation">${m(ServerI18n.t(R.labelKey))}</li>`);for(let g=R.from;g<R.from+R.count;g++){let S=b[g],j=g===E;W.push(`
        <li class="admin-cmdk-row ${j?"is-active":""}"
            data-cmdk-idx="${g}" role="option" aria-selected="${j}">
          <span class="admin-cmdk-label">${m(S.label)}</span>
          <span class="admin-cmdk-sub">${m(S.sub||"")}</span>
          <span class="admin-cmdk-shortcut" aria-hidden="true">${j?"\u21B5":""}</span>
        </li>`)}}),$.innerHTML=W.join("")}function U(){N||w(),N.removeAttribute("hidden"),N.setAttribute("aria-hidden","false"),N.classList.add("is-open"),y="",M.value="",C(),setTimeout(()=>M.focus(),20)}function V(){N&&(N.setAttribute("hidden",""),N.setAttribute("aria-hidden","true"),N.classList.remove("is-open"))}function oe(){return!!(N&&!N.hasAttribute("hidden"))}window.AdminCommandPalette={open:U,close:V,isOpen:oe,toggle:()=>oe()?V():U()}})()});var hn=we(()=>{(function(){"use strict";let c="sec-sessions-overview";var v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(o){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[o]})},p={sessions:[],total:0,exportId:null,exportFormat:"csv",exportPii:!1,loading:!0};function _(a){if(a=Number(a)||0,a<=0)return"\u2014";var o=Math.floor(a/3600),s=Math.floor(a%3600/60),u=a%60;return o>0?o+"h "+s+"m":s>0?s+"m":u+"s"}function B(a){if(!a)return"\u2014";try{var o=typeof a=="number"?new Date(a<1e12?a*1e3:a):new Date(a);return o.toLocaleString(ServerI18n.dateLocale(),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return String(a)}}function L(){return'<div id="'+c+'" class="admin-sessions-page hud-page-stack lg:col-span-2" data-tpl="B"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("adminRouteTitle_sessions")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("sessionsPageNote")+'</p></div><form action="/admin/history/export" method="get" class="admin-ui-card"><label>'+ServerI18n.t("historyExportHours")+' <input class="admin-ui-input" type="number" name="hours" min="1" max="168" value="24" required></label> <select class="admin-ui-input" name="format" aria-label="'+ServerI18n.t("historyFileFormat")+'"><option value="csv">CSV</option><option value="json">JSON</option><option value="srt">SRT</option></select> <button class="admin-ui-action" type="submit">'+ServerI18n.t("backupDownloadBtn")+'</button></form><div class="admin-sessions-table" id="admin-sessions-table-body"></div><div class="admin-sx-export" data-sessions-export hidden></div></div>'}function D(){return'<div class="admin-sessions-th"><span>'+v(ServerI18n.t("sessionsColSession"))+"</span><span>"+v(ServerI18n.t("sessionsColMessages"))+"</span><span>"+v(ServerI18n.t("sessionsColViewers"))+"</span><span>"+v(ServerI18n.t("sessionsLabelDuration"))+"</span><span></span></div>"}function T(a){return a.name||ServerI18n.t("sessionsFallbackName",{id:(a.id||"").slice(0,12)})}function N(){var a=document.getElementById("admin-sessions-table-body");if(a){if(p.loading){window.AdminSkeletons?(a.innerHTML="",a.appendChild(window.AdminSkeletons.listRows({rows:5}))):a.innerHTML='<div class="admin-sessions-loading">'+ServerI18n.t("sessionsLoadingText")+"</div>";return}if(!p.sessions.length){a.innerHTML="";var o=window.AdminEmpty.render("sessions");o.dataset.emptyKind="sessions",a.appendChild(o);return}var s=p.sessions.map(function(u){var h=v(u.id||"");return'<div class="admin-sessions-tr'+(u.is_live?" is-live":"")+'" data-session-id="'+h+'" role="button" tabindex="0"><span class="admin-sessions-td-name">'+(u.is_live?'<span class="admin-sessions-livedot" aria-hidden="true"></span>':"")+v(T(u))+'<span class="admin-sessions-td-sub">'+v(B(u.started_at))+'</span></span><span class="admin-sessions-td-num">'+E(u.msg_count)+'</span><span class="admin-sessions-td-num">'+E(u.viewer_count)+'</span><span class="admin-sessions-td-num">'+v(_(u.duration_s))+'</span><button type="button" class="admin-sessions-export-btn" data-sessions-export-open="'+h+'">'+v(ServerI18n.t("sessionsExportBtn"))+" \u203A</button></div>"}).join("");a.innerHTML=D()+s}}var M=[{id:"csv",labelKey:"sessionsExportFmtCsv"},{id:"json",labelKey:"sessionsExportFmtJson"},{id:"srt",labelKey:"sessionsExportFmtSrt"}];function $(){var a=document.querySelector("[data-sessions-export]");if(a){if(!p.exportId){a.hidden=!0,a.innerHTML="";return}var o=p.sessions.find(function(u){return u.id===p.exportId});if(!o){p.exportId=null,a.hidden=!0,a.innerHTML="";return}var s=M.map(function(u){return'<button type="button" class="admin-sx-export__seg'+(u.id===p.exportFormat?" is-active":"")+'" data-sessions-export-fmt="'+u.id+'" aria-pressed="'+(u.id===p.exportFormat?"true":"false")+'">'+v(ServerI18n.t(u.labelKey))+"</button>"}).join("");a.hidden=!1,a.innerHTML='<div class="admin-sx-export__head"><h3 class="admin-sx-export__title">'+v(ServerI18n.t("sessionsExportTitle",{name:T(o)}))+'</h3><button type="button" class="admin-sx-export__close" data-sessions-export-close aria-label="'+v(ServerI18n.t("close"))+'">\xD7</button></div><div class="admin-sx-export__segs" role="group">'+s+'</div><label class="admin-sx-export__pii"><input type="checkbox" data-sessions-export-pii'+(p.exportPii?" checked":"")+' /><span><span class="admin-sx-export__pii-label">'+v(ServerI18n.t("sessionsExportPii"))+'</span><span class="admin-sx-export__pii-warn">'+v(ServerI18n.t("sessionsExportPiiWarn"))+'</span></span></label><div class="admin-sx-export__actions"><button type="button" class="admin-sx-export__secondary" data-sessions-replay>'+v(ServerI18n.t("sessionsReplayBtn"))+'</button><button type="button" class="admin-sx-export__primary" data-sessions-download>'+v(ServerI18n.t("sessionsDownloadBtn",{fmt:p.exportFormat.toUpperCase()}))+"</button></div>"}}function y(){if(p.exportId){var a="/admin/sessions/"+encodeURIComponent(p.exportId)+"/export?format="+encodeURIComponent(p.exportFormat)+"&include_pii="+(p.exportPii?"1":"0"),o=document.createElement("a");o.href=a,o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}}async function b(){var a=p.exportId;if(a)try{var o=await fetch("/admin/sessions/"+encodeURIComponent(a)+"/export?format=json",{credentials:"same-origin"});if(!o.ok)throw new Error("HTTP "+o.status);var s=await o.json(),u=(s.records||[]).slice(0,500);if(!u.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}var h=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:u,speedMultiplier:1})});if(h.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!h.ok)throw new Error("HTTP "+h.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0),window.AdminReplayControls&&window.AdminReplayControls.notifyStarted()}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function P(){N(),$()}function E(a){return a==null||a===""||!isFinite(Number(a))?"\u2014":Number(a).toLocaleString()}function A(a){return a==null||a===""?NaN:typeof a=="number"?a*1e3:Date.parse(a)}function x(a){var o=Date.now(),s=a.filter(function(u){return u._explicit&&u.msg_count!=null}).map(function(u){var h=A(u.started_at),r=u.ended_at==null?o:A(u.ended_at);return[h,isNaN(r)?o:r]}).filter(function(u){return!isNaN(u[0])});return a.filter(function(u){if(u._explicit)return!0;var h=A(u.started_at),r=A(u.ended_at);return isNaN(h)?!0:(isNaN(r)&&(r=h),!s.some(function(e){return h<=e[1]&&r>=e[0]}))})}async function H(){p.loading=!0,N();try{var[a,o]=await Promise.all([fetch("/admin/session/archive?limit=100",{credentials:"same-origin"}),fetch("/admin/sessions?hours=168",{credentials:"same-origin"})]),s=[],u=[];if(a.ok){var h=await a.json();s=Array.isArray(h.sessions)?h.sessions:[],s.forEach(function(C){C._explicit=!0})}if(o.ok){var r=await o.json();u=Array.isArray(r.sessions)?r.sessions:[]}var e=s.slice(),t=new Set(s.map(function(C){return C.id}));u.forEach(function(C){t.has(C.id)||e.push(C)}),e.sort(function(C,F){return(A(F.started_at)||0)-(A(C.started_at)||0)});try{var n=await fetch("/admin/session/current",{credentials:"same-origin"});if(n.ok){var f=await n.json();if(f.status==="live"){var I=Object.assign({},f,{id:f.id,ended_at:null,is_live:!0,msg_count:f.message_count,viewer_count:f.viewer_count,duration_s:f.started_at?Math.max(0,Math.floor(Date.now()/1e3-Number(f.started_at))):null,_explicit:!0});e.unshift(I)}}}catch{}e=x(e),p.sessions=e,p.total=e.length}catch(C){console.error("[admin-sessions] fetch error:",C),p.sessions=[],p.total=0,window.showToast&&window.showToast(ServerI18n.t("sessionsToastLoadFailed",{msg:C.message||""}),!1)}finally{p.loading=!1,P()}}function k(a){a&&(window.location.hash="#/session-detail?id="+encodeURIComponent(a))}function m(a){p.exportId=a,$();var o=document.querySelector("[data-sessions-export]");o&&o.scrollIntoView({block:"nearest"})}function l(){var a=document.getElementById(c);a&&(a.addEventListener("click",function(o){var s=o.target.closest("[data-sessions-export-open]");if(s){o.stopPropagation(),m(s.dataset.sessionsExportOpen);return}if(o.target.closest("[data-sessions-export-close]")){p.exportId=null,$();return}var u=o.target.closest("[data-sessions-export-fmt]");if(u){p.exportFormat=u.dataset.sessionsExportFmt,$();return}if(o.target.closest("[data-sessions-replay]")){b();return}if(o.target.closest("[data-sessions-download]")){y();return}var h=o.target.closest(".admin-sessions-tr");h&&k(h.dataset.sessionId||null)}),a.addEventListener("change",function(o){var s=o.target.closest("[data-sessions-export-pii]");s&&(p.exportPii=!!s.checked)}),a.addEventListener("keydown",function(o){if(!(o.key!=="Enter"&&o.key!==" ")){var s=o.target.closest(".admin-sessions-tr");s&&(o.preventDefault(),k(s.dataset.sessionId||null))}}))}function w(){let a=document.getElementById(c);if(!a)return;let o=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf==="sessions";a.style.display=o?"":"none",o&&!a.dataset.active&&H(),a.dataset.active=o?"1":""}function d(){let a=document.getElementById("settings-grid");!a||document.getElementById(c)||(a.insertAdjacentHTML("beforeend",L()),l(),w())}function i(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",d),document.addEventListener("admin-route-applied",w),d())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i):i()})()});var gn=we(()=>{(function(){"use strict";let c="sec-session-detail-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(R){return String(R).replace(/[&<>"']/g,function(g){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[g]})},p={sessionId:null,session:null,records:[],density:[],loading:!1,error:null,msgQuery:"",msgFilter:"all",annotations:[],activeAnnId:null,hoverTsMs:null},_=!1,B={highlight:{icon:"\u2605",color:"var(--color-primary)",label:"HIGHLIGHT",shape:"star"},vote:{icon:"\u22B7",color:"var(--hud-amber)",label:"VOTE",shape:"circle"},note:{icon:"\u25CF",color:"var(--color-text-muted)",label:"NOTE",shape:"circle"},warning:{icon:"!",color:"var(--hud-crimson)",label:"WARNING",shape:"square"}};function L(){let R=window.location.hash||"",g=R.indexOf("?");if(g===-1)return null;let S=R.slice(g+1);return new URLSearchParams(S).get("id")||null}function D(R){if(!R)return"\u2014";try{let g=new Date(typeof R=="number"&&R<1e12?R*1e3:R);if(isNaN(g.getTime()))return String(R);let S=j=>String(j).padStart(2,"0");return`${g.getFullYear()}-${S(g.getMonth()+1)}-${S(g.getDate())} ${S(g.getHours())}:${S(g.getMinutes())}:${S(g.getSeconds())}`}catch{return String(R)}}function T(R){if(!R||R<0)return"\u2014";let g=Math.round(Number(R)),S=Math.floor(g/3600),j=Math.floor(g%3600/60),q=g%60;return S>0?`${S}h ${j}m ${q}s`:j>0?`${j}m ${q}s`:`${q}s`}function N(R,g){if(!R||!g)return"";try{let S=Math.max(0,Math.round((new Date(R)-new Date(g))/1e3)),j=Math.floor(S/60),q=S%60;return`+${String(j).padStart(2,"0")}:${String(q).padStart(2,"0")}`}catch{return""}}function M(R){let g=Number(R);return isNaN(g)?"\u2014":g.toLocaleString()}function $(R){if(!R)return"#64748b";let g=0;for(let j=0;j<R.length;j++)g=g*31+R.charCodeAt(j)>>>0;return`hsl(${g%360}, 60%, 60%)`}function y(){return`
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
    `}async function b(R){if(!R){k(ServerI18n.t("sessionDetailErrMissingId"));return}H(!0);try{let g=await fetch(`/admin/sessions/${encodeURIComponent(R)}`,{credentials:"same-origin"});if(g.status===404&&(g=await fetch(`/admin/session/archive/${encodeURIComponent(R)}`,{credentials:"same-origin"})),!g.ok)throw new Error(`HTTP ${g.status}`);let S=await g.json();p.session=S.session||null,p.records=S.records||[],p.density=S.density||[],H(!1),a(),P()}catch(g){H(!1),k(ServerI18n.t("sessionDetailErrLoadFailed",{msg:g.message||ServerI18n.t("sessionDetailUnknownError")}))}}async function P(){if(p.sessionId)try{let R=await fetch(`/admin/replay/annotations?session_id=${encodeURIComponent(p.sessionId)}`,{credentials:"same-origin"});if(!R.ok)return;let g=await R.json();p.annotations=Array.isArray(g.annotations)?g.annotations:[],e()}catch{}}function E(){let R=p.session;if(!R)return 0;if(R.duration_s)return Math.round(R.duration_s*1e3);if(R.duration)return Math.round(R.duration*1e3);let g=R.started_at||R.start_time,S=R.ended_at||R.end_time;if(g&&S)try{return Math.max(0,new Date(S)-new Date(g))}catch{return 0}return p.density&&p.density.length?p.density.length*60*1e3:0}function A(R){let g=Date.parse(R||0);if(Number.isNaN(g))return"\u2014";let S=new Date(g),j=q=>String(q).padStart(2,"0");return`${j(S.getHours())}:${j(S.getMinutes())}:${j(S.getSeconds())}`}function x(R){let g=Math.floor(R/1e3),S=Math.floor(g/3600),j=Math.floor(g%3600/60),q=g%60,K=X=>String(X).padStart(2,"0");return S>0?`${K(S)}:${K(j)}:${K(q)}`:`${K(j)}:${K(q)}`}function H(R){p.loading=R;let g=document.querySelector("[data-sd-loading]"),S=document.querySelector("[data-sd-error]");g&&(g.hidden=!R),S&&R&&(S.hidden=!0);let j=document.querySelector("[data-sd-timeline-wrap]");if(j&&window.AdminSkeletons){let q=j.querySelector("[data-sd-timeline-skel]");R?(j.hidden=!1,q||(q=window.AdminSkeletons.chart(),q.setAttribute("data-sd-timeline-skel","1"),j.appendChild(q))):q&&q.remove()}}function k(R){p.error=R;let g=document.querySelector("[data-sd-error]"),S=document.querySelector("[data-sd-error-msg]");g&&(g.hidden=!1),S&&(S.textContent=R),["data-sd-session-header","data-sd-kpis","data-sd-timeline-wrap","data-sd-msgs-wrap"].forEach(function(j){let q=document.querySelector(`[${j}]`);q&&(q.hidden=!0)})}function m(){return(p.session&&Array.isArray(p.session.questions)?p.session.questions.slice():[]).sort(function(g,S){return(S.votes||0)+(S.copies||0)-((g.votes||0)+(g.copies||0))})}function l(){let R=p.session||{},g=Array.isArray(R.polls)?R.polls:[],S=document.querySelector("[data-sd-polls]"),j=document.querySelector("[data-sd-polls-list]");S&&j&&(S.hidden=g.length===0,j.innerHTML=g.map(function(ie){return(ie.questions||[]).map(function(ce){let me=ce.total_votes||0,Te=Math.max.apply(null,(ce.options||[]).map(function(Ie){return Ie.count||0}).concat([0]));return'<div class="admin-sd-poll"><div class="admin-sd-poll-q">'+v(ce.text||"")+'<span class="admin-sd-poll-total">'+v(ServerI18n.t("sessionDetailPollVotes",{n:me}))+"</span></div>"+(ce.options||[]).map(function(Ie){let Le=me?Math.round((Ie.count||0)*100/me):0;return'<div class="admin-sd-poll-opt'+(me&&(Ie.count||0)===Te?" is-lead":"")+'"><span class="admin-sd-poll-key">'+v(Ie.key||"")+'</span><span class="admin-sd-poll-text">'+v(Ie.text||"")+'</span><span class="admin-sd-poll-bar" aria-hidden="true"><span style="width:'+Le+'%"></span></span><span class="admin-sd-poll-num">'+(Ie.count||0)+'<span class="admin-sd-poll-pct">'+Le+"%</span></span></div>"}).join("")+"</div>"}).join("")}).join(""));let q=m(),K=document.querySelector("[data-sd-questions]"),X=document.querySelector("[data-sd-questions-list]"),ee=document.querySelector("[data-sd-questions-title]");K&&X&&(K.hidden=q.length===0,ee&&(ee.textContent=ServerI18n.t("sessionDetailQuestionsTitle",{n:q.length})),X.innerHTML=q.map(function(ie){let ce=[ServerI18n.t("sessionDetailQuestionAsked",{n:ie.copies||1})];return ie.votes&&ce.push(ServerI18n.t("sessionDetailQuestionVotes",{n:ie.votes})),ie.state==="answered"&&ce.push(ServerI18n.t("sessionDetailQuestionAnswered")),'<li class="admin-sd-qa'+(ie.state==="answered"?" is-answered":"")+'"><span class="admin-sd-qa-text">'+v(ie.text||"")+'</span><span class="admin-sd-qa-meta">'+ce.map(function(me){return"<span>"+v(me)+"</span>"}).join("")+"</span></li>"}).join(""))}function w(R,g){let S=window.AdminUtils&&window.AdminUtils.csvCell||function(K){let X=String(K??"");return/[",\n]/.test(X)?'"'+X.replace(/"/g,'""')+'"':X},j="\uFEFF"+g.map(function(K){return K.map(S).join(",")}).join(`
`),q=document.createElement("a");q.href=URL.createObjectURL(new Blob([j],{type:"text/csv;charset=utf-8"})),q.download=R,document.body.appendChild(q),q.click(),q.remove(),setTimeout(function(){URL.revokeObjectURL(q.href)},1e3)}function d(){let R=p.session||{},g=[["poll","question","key","option","votes","percent"]];(R.polls||[]).forEach(function(S,j){(S.questions||[]).forEach(function(q){(q.options||[]).forEach(function(K){let X=q.total_votes?Math.round((K.count||0)*100/q.total_votes):0;g.push([j+1,q.text,K.key,K.text,K.count||0,X])})})}),w((R.id||"session")+"-polls.csv",g)}function i(){let R=p.session||{},g=[["question","asked","upvotes","state","source"]];m().forEach(function(S){g.push([S.text,S.copies||1,S.votes||0,S.state||"",S.source||""])}),w((R.id||"session")+"-questions.csv",g)}function a(){o(),s(),l(),u(),r(),e();let R=document.querySelector("[data-sd-error]");R&&(R.hidden=!0)}function o(){let R=p.session,g=document.querySelector("[data-sd-session-header]");if(!g)return;g.hidden=!1;let S=document.querySelector("[data-sd-session-id]"),j=document.querySelector("[data-sd-meta-start]"),q=document.querySelector("[data-sd-meta-duration]"),K=document.querySelector("[data-sd-title]"),X=R&&(R.session_id||R.id)||p.sessionId||"\u2014";S&&(S.textContent=R&&R.name||X),j&&(j.textContent=D(R&&(R.started_at||R.start_time))),q&&(q.textContent=T(R&&(R.duration_s||R.duration))),K&&(K.textContent=ServerI18n.t("sessionDetailTitleWithId",{id:String(X).slice(-8)}))}function s(){let R=p.session;if(!R)return;let g=document.querySelector("[data-sd-kpis]");g&&(g.hidden=!1);let S=function(X,ee,ie){let ce=document.querySelector(`[data-sd-stat="${X}"]`);ce&&(ce.textContent=ee);let me=document.querySelector(`[data-sd-stat-sub="${X}"]`);me&&(me.textContent=ie||"")};S("msg_count",M(R.msg_count)),S("viewer_count",M(R.viewer_count));let j=Array.isArray(p.density)?p.density:[];if(j.length){let X=0,ee=0;j.forEach(function(me,Te){me>X&&(X=me,ee=Te)});let ie=Date.parse(R.started_at||R.start_time||0),ce="";if(!Number.isNaN(ie)){let me=new Date(ie+ee*6e4),Te=Ie=>String(Ie).padStart(2,"0");ce=`${Te(me.getHours())}:${Te(me.getMinutes())}`}S("peak",M(X),ce)}else S("peak","\u2014","");let q=Number(R.blocked_count)||0;S("blocked",M(q));let K=document.querySelector("[data-sd-blocked-btn]");K&&(K.textContent=ServerI18n.t("sessionDetailStatBlocked")+(q?" "+q:""),K.disabled=q===0)}function u(){let R=document.querySelector("[data-sd-timeline-wrap]"),g=document.querySelector("[data-sd-timeline]"),S=document.querySelector("[data-sd-timeline-axis]"),j=document.querySelector("[data-sd-peak-label]");if(!R||!g||!S)return;let q=p.density;if(!q||q.length===0){R.hidden=!0;return}R.hidden=!1;let K=Math.max(1,...q),X=0;q.forEach(function(Ie,Le){Ie>q[X]&&(X=Le)});let ee=q.map(function(Ie,Le){let Q=Math.max(2,Math.round(Ie/K*100));return`<div class="admin-sd-bar${Le===X?" is-peak":""}" style="height:${Q}%" title="${ServerI18n.t("sessionDetailBarTitle",{count:Ie,minute:Le+1})}" aria-label="${ServerI18n.t("sessionDetailBarAriaLabel",{count:Ie})}"></div>`}).join("");g.innerHTML=ee;let ie=p.session,ce=D(ie&&(ie.started_at||ie.start_time)).slice(11,16)||"00:00",me=D(ie&&(ie.ended_at||ie.end_time)).slice(11,16)||"",Te=q.length>2?`+${Math.round(q.length/2)}min`:"";S.innerHTML=`
      <span class="admin-sd-axis-label">${v(ce)}</span>
      <span class="admin-sd-axis-label" style="text-align:center">${v(Te)}</span>
      <span class="admin-sd-axis-label" style="text-align:right">${v(me)}</span>
    `,j&&(j.textContent=ServerI18n.t("sessionDetailPeakLabel",{count:q[X],minute:X}))}function h(){let R=(p.msgQuery||"").trim().toLowerCase();return p.records.filter(function(g){let S=(g.status||"shown")==="blocked";return p.msgFilter==="blocked"&&!S?!1:R?String(g.text||"").toLowerCase().indexOf(R)!==-1||String(g.nickname||"").toLowerCase().indexOf(R)!==-1:!0})}function r(){let R=document.querySelector("[data-sd-msgs-wrap]"),g=document.querySelector("[data-sd-msgs-list]");if(!R||!g)return;if(!p.records.length){R.hidden=!0;return}R.hidden=!1;let S=h().slice(0,300);if(!S.length){g.innerHTML='<div class="admin-sd-msgs-empty">'+v(ServerI18n.t("sessionDetailNoMatch"))+"</div>";return}g.innerHTML=S.map(function(j){let q=(j.status||"shown")==="blocked",K=$(j.fingerprint||j.fp||""),X=A(j.timestamp||j.created_at),ee=String(j.nickname||"").trim();return`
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
        </div>`}).join("")}function e(){let R=p.annotations||[],g=E(),S=document.querySelector("[data-sd-ann-count]");S&&(S.textContent=R.length?`${R.length} ANNOTATIONS`:"");let j=document.querySelector("[data-sd-ann-head]");j&&(j.textContent=R.length?`ANNOTATIONS \xB7 ${R.length}`:"ANNOTATIONS");let q=document.querySelector("[data-sd-ann-layer]");q&&(!g||R.length===0?q.innerHTML="":q.innerHTML=R.map(function(ee){let ie=B[ee.label]||B.note,ce=Math.min(100,Math.max(0,ee.ts_ms/g*100)),me=ee.id===p.activeAnnId;return`
            <button type="button"
              class="admin-sd-ann-marker is-shape-${ie.shape}${me?" is-active":""}"
              data-sd-ann-marker="${v(ee.id)}"
              style="left:${ce.toFixed(2)}%;--ann-color:${ie.color}"
              title="${v(ie.label)} \xB7 ${x(ee.ts_ms)}"
              aria-label="${v(ie.label)} at ${x(ee.ts_ms)}: ${v(ee.note||"")}">
              ${ie.shape==="square"?'<span class="admin-sd-ann-marker-glyph">!</span>':""}
              ${me?`<span class="admin-sd-ann-tip"><span style="color:${ie.color}">${ie.icon}</span> ${v((ee.note||"").slice(0,40))}${(ee.note||"").length>40?"\u2026":""}</span>`:""}
            </button>`}).join(""));let K=document.querySelector("[data-sd-ann-legend]");K&&(K.innerHTML=Object.keys(B).map(function(ee){let ie=B[ee],ce=ie.shape==="square"?"2px":ie.shape==="star"?"0":"50%";return`<span class="admin-sd-ann-legend-item">
          <span class="admin-sd-ann-legend-dot" style="background:${ie.color};border-radius:${ce}"></span>
          <span class="admin-sd-ann-legend-label">${ie.label}</span>
        </span>`}).join(""));let X=document.querySelector("[data-sd-ann-list]");if(X){if(R.length===0){X.innerHTML="";let ee=window.AdminEmpty.renderCustom({icon:"\u25C6",title:ServerI18n.t("sessionDetailAnnEmptyTitle"),desc:ServerI18n.t("sessionDetailAnnEmptyDesc")});ee.dataset.emptyKind="session-annotations",X.appendChild(ee);return}X.innerHTML=R.map(function(ee){let ie=B[ee.label]||B.note,ce=ee.id===p.activeAnnId,Te=(ee.note||"").length>80?(ee.note||"").slice(0,80)+"\u2026":ee.note||"";return`
        <div class="admin-sd-ann-row${ce?" is-active":""}" data-sd-ann-row="${v(ee.id)}">
          <span class="admin-sd-ann-ts" style="color:${ie.color}">${x(ee.ts_ms)}</span>
          <span class="admin-sd-ann-chip" style="--ann-color:${ie.color}">${ie.icon} ${ie.label}</span>
          <span class="admin-sd-ann-note">${v(Te)}</span>
          <button type="button" class="admin-sd-ann-del" data-sd-ann-del="${v(ee.id)}" aria-label="${ServerI18n.t("sessionDetailAnnDeleteAria")}" title="${ServerI18n.t("sessionDetailAnnDeleteTitle")}">\u{1F5D1}</button>
        </div>`}).join("")}}function t(R){if(!p.sessionId)return;let g=window.HudConfirm;if(!g){let ie=window.prompt(ServerI18n.t("sessionDetailPromptFallback",{time:x(R)}),"");ie!=null&&ie.trim()&&n(R,"note",ie.trim());return}let j="highlight",q="",K=document.createElement("div");K.className="admin-sd-ann-modal-body",K.innerHTML=`
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlTime")}</div>
        <div class="admin-sd-ann-modal-time">${x(R)}</div>
        <div class="admin-sd-ann-modal-hint">${ServerI18n.t("sdAnnPrefilled")}</div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlLabel")}</div>
        <div class="admin-sd-ann-modal-labels" data-ann-modal-labels>
          ${Object.keys(B).map(function(ie){let ce=B[ie];return`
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
      </div>`,K.addEventListener("click",function(ie){let ce=ie.target.closest("[data-ann-label]");ce&&(j=ce.dataset.annLabel,K.querySelectorAll(".admin-sd-ann-modal-lbl").forEach(function(me){me.classList.toggle("is-active",me===ce)}))});let X=K.querySelector("[data-ann-modal-note]"),ee=K.querySelector("[data-ann-modal-counter]");X.addEventListener("input",function(){q=X.value,ee.textContent=`${q.length} / 280`}),setTimeout(function(){X&&X.focus()},50),g.open({icon:"\u25C6",title:ServerI18n.t("sessionDetailAddAnnotationModalTitle"),subtitle:ServerI18n.t("cfmSubAddAnnotation"),severity:"info",confirmLabel:ServerI18n.t("sessionDetailConfirmAdd"),cancelLabel:ServerI18n.t("cancel"),body:K,width:460}).then(function(ie){ie&&n(R,j,X.value.trim())})}async function n(R,g,S){if(p.sessionId)try{let j=await(window.csrfFetch||fetch)("/admin/replay/annotations",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({session_id:p.sessionId,ts_ms:Math.max(0,Math.round(R)),label:g||"note",note:S||""})});if(!j.ok)throw new Error(`HTTP ${j.status}`);let q=await j.json();q.annotation&&(p.annotations.push(q.annotation),p.annotations.sort(function(K,X){return K.ts_ms-X.ts_ms}),p.activeAnnId=q.annotation.id,e(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastAdded"),!0))}catch(j){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrAddFailed",{msg:j.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}async function f(R){if(R)try{let g=await(window.csrfFetch||fetch)(`/admin/replay/annotations/${encodeURIComponent(R)}`,{method:"DELETE",credentials:"same-origin"});if(!g.ok)throw new Error(`HTTP ${g.status}`);p.annotations=p.annotations.filter(function(S){return S.id!==R}),p.activeAnnId===R&&(p.activeAnnId=null),e(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastDeleted"),!0)}catch(g){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrDeleteFailed",{msg:g.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}function I(R){let g=document.querySelector("[data-sd-timeline-inner]"),S=document.querySelector("[data-sd-ann-hover]");if(!g||!S)return;let j=g.getBoundingClientRect();if(!j.width)return;let q=R.clientX-j.left,K=Math.min(1,Math.max(0,q/j.width)),X=E();if(!X){S.hidden=!0;return}let ee=Math.round(K*X);p.hoverTsMs=ee,S.hidden=!1,S.style.left=`${(K*100).toFixed(2)}%`,S.textContent=ServerI18n.t("sessionDetailHoverAddCta",{time:x(ee)})}function C(){let R=document.querySelector("[data-sd-ann-hover]");R&&(R.hidden=!0),p.hoverTsMs=null}function F(R){if(R.target.closest("[data-sd-ann-marker]"))return;let g=document.querySelector("[data-sd-timeline-inner]");if(!g)return;let S=g.getBoundingClientRect();if(!S.width)return;let j=R.clientX-S.left,q=Math.min(1,Math.max(0,j/S.width)),K=E();K&&t(Math.round(q*K))}async function U(){if(p.sessionId)try{let R=p.records.slice(0,500);if(!R.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}let g=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:R,speedMultiplier:1})});if(g.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!g.ok)throw new Error("HTTP "+g.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function V(R,g){if(R==="export-polls")d();else if(R==="export-questions")i();else if(R==="back")window.location.hash="#/history/sessions";else if(R==="retry")p.sessionId&&b(p.sessionId);else if(R==="export"){if(!p.sessionId)return;let S=document.createElement("a");S.href="/admin/sessions/"+encodeURIComponent(p.sessionId)+"/export?format=csv",S.rel="noopener",document.body.appendChild(S),S.click(),S.remove()}else if(R==="replay")U();else if(R==="add-annotation"){let S=E(),j=p.hoverTsMs!=null?p.hoverTsMs:Math.round(S/2);t(j)}}function oe(){if((window.location.hash||"").indexOf("/session-detail")===-1)return;let g=L();if(!g){p.sessionId=null,k(ServerI18n.t("sessionDetailErrNoSessionSelected"));return}p.sessionId=g,b(g)}function W(){let R=document.getElementById("settings-grid");if(!R)return;let g=document.getElementById(c);g||(R.insertAdjacentHTML("beforeend",y()),g=document.getElementById(c),e()),g&&g.dataset.sdBound!=="1"&&(g.dataset.sdBound="1",g.addEventListener("click",function(S){let j=S.target.closest("[data-sd-ann-del]");if(j){S.stopPropagation(),f(j.dataset.sdAnnDel);return}let q=S.target.closest("[data-sd-ann-marker]");if(q){S.stopPropagation(),p.activeAnnId=q.dataset.sdAnnMarker,e();let ce=document.querySelector(`[data-sd-ann-row="${p.activeAnnId}"]`);ce&&ce.scrollIntoView&&ce.scrollIntoView({block:"nearest",behavior:"smooth"});return}let K=S.target.closest("[data-sd-ann-row]");if(K){p.activeAnnId=K.dataset.sdAnnRow,e();return}if(S.target.closest("[data-sd-timeline-inner]")){F(S);return}let ee=S.target.closest("[data-sd-action]");if(ee){S.preventDefault(),V(ee.dataset.sdAction,ee);return}let ie=S.target.closest("[data-sd-filter]");ie&&(p.msgFilter=ie.dataset.sdFilter,g.querySelectorAll("[data-sd-filter]").forEach(function(ce){ce.classList.toggle("is-active",ce===ie)}),r())}),g.addEventListener("input",function(S){let j=S.target.closest("[data-sd-search]");j&&(p.msgQuery=j.value||"",r())}),g.addEventListener("mousemove",function(S){S.target.closest("[data-sd-timeline-inner]")&&I(S)}),g.addEventListener("mouseleave",function(S){S.target.closest&&S.target.closest("[data-sd-timeline-inner]")&&C()},!0)),p.sessionId=L(),p.sessionId?b(p.sessionId):k(ServerI18n.t("sessionDetailErrNoSessionSelected")),_||(_=!0,window.addEventListener("hashchange",oe))}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&(window.location.hash||"").indexOf("/session-detail")!==-1&&W()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});let g=window.location.hash||"";document.getElementById("settings-grid")&&!document.getElementById(c)&&g.indexOf("/session-detail")!==-1&&W(),window.addEventListener("admin-route-changed",function(S){(S&&S.detail&&S.detail.route)==="session-detail"&&W()}),window.addEventListener("hashchange",function(){(window.location.hash||"").indexOf("/session-detail")!==-1&&W()})})})()});var bn=we(()=>{(function(){"use strict";let c="sec-search-overview";var v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},p=20,_={query:"",scope:"session",blockedOnly:!1,who:"",shown:p,results:[],total:0,loading:!1,searched:!1},B=0;function L(){return'<div id="'+c+'" class="admin-search-page hud-page-stack lg:col-span-2"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("searchPageTitle")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("searchPageNote")+'</p></div><div class="admin-search-bar"><input id="admin-search-input" type="search" class="admin-ui-input admin-search-input" placeholder="'+v(ServerI18n.t("searchInputPlaceholder"))+'" autocomplete="off" spellcheck="false" /><span id="admin-search-count" class="admin-search-count"></span></div><div class="admin-search-filters"><button type="button" class="admin-ui-chip admin-search-chip is-active" data-search-scope="session">'+v(ServerI18n.t("searchScopeSession"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-scope="all">'+v(ServerI18n.t("searchScopeAll"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-blocked>'+v(ServerI18n.t("searchOnlyBlocked"))+'</button><select class="admin-ui-select admin-search-who" data-search-who aria-label="'+v(ServerI18n.t("searchWhoAria"))+'"><option value="">'+v(ServerI18n.t("searchWhoAnyone"))+'</option></select><span class="admin-ui-spacer"></span><button type="button" id="admin-search-export-btn" class="admin-ui-action" hidden>'+v(ServerI18n.t("searchExportCsv"))+'</button></div><div id="admin-search-results" class="admin-search-results"><div id="admin-search-empty-state" class="admin-search-empty">'+v(ServerI18n.t("searchPromptStart"))+"</div></div></div>"}function D(i){if(!i)return 200;for(var a=0,o=0;o<Math.min(i.length,6);o++)a=a*31+i.charCodeAt(o)&65535;return a%360}function T(i,a){if(!a||!i)return v(i||"");var o=v(i),s=v(a);try{var u=new RegExp("("+s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return o.replace(u,'<mark class="admin-search-hit">$1</mark>')}catch{return o}}function N(i){if(!i)return"\u2014";try{var a=new Date(i);return a.toLocaleString(ServerI18n.dateLocale(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return i}}function M(){var i=_.results;return _.blockedOnly&&(i=i.filter(function(a){return(a.status||"shown")==="blocked"})),_.who&&(i=i.filter(function(a){return(a.nickname||"")===_.who})),i}function $(){var i=document.getElementById("admin-search-count");if(i){if(!_.searched||!_.query.trim()){i.textContent="";return}i.textContent=ServerI18n.t("searchResultCount",{n:M().length})}}function y(){var i=document.querySelector("[data-search-who]");if(i){var a=[];_.results.forEach(function(s){var u=(s.nickname||"").trim();u&&a.indexOf(u)===-1&&a.push(u)}),a.sort();var o=_.who;i.innerHTML='<option value="">'+v(ServerI18n.t("searchWhoAnyone"))+"</option>"+a.map(function(s){return'<option value="'+v(s)+'"'+(s===o?" selected":"")+">"+v(s)+"</option>"}).join("")}}function b(){var i=document.getElementById("admin-search-results"),a=document.getElementById("admin-search-empty-state"),o=document.getElementById("admin-search-export-btn");if(i){i.querySelectorAll(".admin-search-row, .admin-search-more").forEach(function(t){t.remove()});var s=function(t){a&&(a.style.display="block",a.textContent=t),o&&(o.hidden=!0)};if(_.loading)return s(ServerI18n.t("searchSearching"));if(!_.searched)return s(ServerI18n.t("searchPromptStart"));var u=M();if(u.length===0)return s(ServerI18n.t("searchNoMatch"));a&&(a.style.display="none"),o&&(o.hidden=!1);var h=Math.min(u.length,_.shown),r=document.createDocumentFragment();if(u.slice(0,h).forEach(function(t){var n=document.createElement("div");n.className="admin-search-row",n.innerHTML='<span class="admin-search-row__ts">'+v(N(t.timestamp))+'</span><span class="admin-search-row__text">'+T(t.text||"",_.query)+'</span><span class="admin-search-row__nick">'+v((t.nickname||"").trim()||ServerI18n.t("audienceAnonymous"))+'<span class="admin-search-row__delivery">'+v(ServerI18n.t("deliveryStatus_"+(t.status||"shown")))+(t.delivery_reason?"<br>"+v(ServerI18n.t("deliveryReason_"+t.delivery_reason)):"")+"</span></span>",r.appendChild(n)}),i.appendChild(r),u.length>h){var e=document.createElement("button");e.type="button",e.className="admin-search-more",e.dataset.searchMore="1",e.textContent=ServerI18n.t("searchMoreLeft",{n:u.length-h}),i.appendChild(e)}}}function P(){$(),y(),b()}async function E(){var i=_.query.trim();if(!i){_.loading=!1,_.searched=!1,_.results=[],_.total=0,P();return}_.loading=!0,P();try{var a="/admin/search?q="+encodeURIComponent(i);if(_.scope==="session"){var o=await x();o&&(a+="&since="+encodeURIComponent(o))}var s=Date.now(),u=await fetch(a,{credentials:"same-origin"}),h=Date.now()-s;if(!u.ok)throw new Error("HTTP "+u.status);var r=await u.json();_.results=Array.isArray(r.results)?r.results:[],_.total=typeof r.total=="number"?r.total:_.results.length,_.shown=p}catch(e){console.error("[admin-search] fetch error:",e),_.results=[],_.total=0,window.showToast&&window.showToast(ServerI18n.t("searchToastFailed",{msg:e.message||""}),!1)}finally{_.loading=!1,_.searched=!0,P()}}var A=null;async function x(){if(A!==null)return A;try{var i=await fetch("/admin/session/current",{credentials:"same-origin"});if(i.ok){var a=await i.json();if(a.status==="live"&&a.started_at)return A=new Date(a.started_at*1e3).toISOString(),A}}catch{}return A="",""}function H(){clearTimeout(B),B=setTimeout(E,300)}function k(){if(_.results.length){var i=[["nickname","fingerprint","timestamp","status","text","delivery_reason"].join(",")];_.results.forEach(function(u){var h=[u.nickname||"",u.fingerprint||"",u.timestamp||"",u.status||"",u.text||"",u.delivery_reason||""].map(function(r){return'"'+window.AdminUtils.csvSafeText(r).replace(/"/g,'""')+'"'});i.push(h.join(","))});var a=new Blob(["\uFEFF"+i.join(`
`)],{type:"text/csv;charset=utf-8"}),o=URL.createObjectURL(a),s=document.createElement("a");s.href=o,s.download="danmu-search-"+(_.query||"export")+".csv",document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(o)}}function m(){var i=document.getElementById(c);if(i){var a=document.getElementById("admin-search-input");a&&(a.addEventListener("input",function(){_.query=a.value,H()}),a.addEventListener("keydown",function(s){s.key==="Enter"&&(clearTimeout(B),_.query=a.value,E())})),i.addEventListener("click",function(s){var u=s.target.closest("[data-search-scope]");if(u){_.scope=u.dataset.searchScope,i.querySelectorAll("[data-search-scope]").forEach(function(r){r.classList.toggle("is-active",r===u)}),_.query.trim()&&H();return}var h=s.target.closest("[data-search-blocked]");if(h){_.blockedOnly=!_.blockedOnly,h.classList.toggle("is-active",_.blockedOnly),_.shown=p,P();return}if(s.target.closest("[data-search-more]")){_.shown+=p,b();return}}),i.addEventListener("change",function(s){var u=s.target.closest("[data-search-who]");u&&(_.who=u.value||"",_.shown=p,P())});var o=document.getElementById("admin-search-export-btn");o&&o.addEventListener("click",k)}}function l(){var i=document.querySelector(".admin-dash-grid"),a=document.getElementById(c);if(!(!i||!a)){var o=i.dataset.activeLeaf||"live";a.style.display=o==="search"?"":"none"}}function w(){var i=document.getElementById("settings-grid");!i||document.getElementById(c)||(i.insertAdjacentHTML("beforeend",L()),m(),l())}function d(){if(window.DANMU_CONFIG?.session?.logged_in){var i=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&w(),l()});i.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",l),document.addEventListener("admin-panel-rendered",function(){w(),l()}),w()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d):d()})()});var wn=we(()=>{(function(){"use strict";let c="sec-api-tokens-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(t){return String(t).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},p=[{id:"read:history",labelKey:"apiTokensScopeReadHistory",badge:"green",badgeTxt:"read:history"},{id:"read:stats",labelKey:"apiTokensScopeReadStats",badge:"cyan",badgeTxt:"read:stats"},{id:"fire:danmu",labelKey:"apiTokensScopeFireDanmu",badge:"amber",badgeTxt:"fire:danmu"},{id:"admin:*",labelKey:"apiTokensScopeAdminAll",badge:"red",badgeTxt:"admin:*"}],_=[{labelKey:"apiTokensExpiry7d",days:7},{labelKey:"apiTokensExpiry30d",days:30},{labelKey:"apiTokensExpiry90d",days:90,default:!0},{labelKey:"apiTokensExpiryPermanent",days:null}],B={tokens:[],loading:!1,creating:!1,newTokenRaw:null,formError:null};function L(t){if(!t)return"\u2014";try{let n=new Date(t);if(isNaN(n.getTime()))return String(t);let f=I=>String(I).padStart(2,"0");return`${n.getFullYear()}-${f(n.getMonth()+1)}-${f(n.getDate())}`}catch{return String(t)}}function D(t){if(!t)return null;try{let n=new Date(t);if(isNaN(n.getTime()))return null;let f=I=>String(I).padStart(2,"0");return`${n.getFullYear()}-${f(n.getMonth()+1)}-${f(n.getDate())} ${f(n.getHours())}:${f(n.getMinutes())}`}catch{return null}}function T(t){let n=Number(t);return isNaN(n)?"0":n.toLocaleString()}function N(t){if(!t||t.enabled===!1)return"inactive";if(!t.expires_at)return"active";try{let n=new Date(t.expires_at).getTime(),f=Date.now();if(n<f)return"expired";if(n-f<168*3600*1e3)return"expiring"}catch{}return"active"}function M(t){if(!t)return 1/0;try{return Math.floor((Date.now()-new Date(t).getTime())/864e5)}catch{return 1/0}}function $(t){return!t||!t.length?'<span class="admin-ui-pill admin-at-scope-badge is-muted">\u2014</span>':t.map(function(n){let f="admin-ui-pill admin-at-scope-badge";return n==="admin:*"?f+=" is-danger":n.startsWith("fire:")?f+=" is-warn":n.startsWith("read:stats")?f+=" is-cyan":f+=" is-success",`<span class="${f}">${v(n)}</span>`}).join(" ")}function y(t){let n="admin-ui-dot admin-at-dot";return t==="active"?n+=" is-success":t==="expiring"?n+=" is-warn":t==="expired"?n+=" is-danger":n+=" is-muted",`<span class="${n}" aria-hidden="true"></span>`}function b(){let t=p.map(function(f){let I=f.id==="admin:*"?`<span class="admin-at-scope-warn" id="adminAtAdminWarn" hidden>${ServerI18n.t("apiTokensAdminScopeWarn")}</span>`:"",F=`admin-ui-pill admin-at-scope-badge is-${f.badge==="red"?"danger":f.badge==="amber"?"warn":f.badge==="green"?"success":f.badge}`;return`
        <label class="admin-ui-option-row admin-at-scope-row" for="adminAtScope_${f.id.replace(/[^a-z0-9]/g,"_")}">
          <input
            type="checkbox"
            id="adminAtScope_${f.id.replace(/[^a-z0-9]/g,"_")}"
            class="admin-ui-checkbox admin-at-scope-cb"
            value="${v(f.id)}"
          >
          <span class="${F}">${v(f.badgeTxt)}</span>
          <span class="admin-at-scope-label">${v(ServerI18n.t(f.labelKey))}</span>
          ${I}
        </label>
      `}).join(""),n=_.map(function(f){let I=f.default?"checked":"";return`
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
                    ${t}
                  </div>
                </div>

                <!-- Expiry -->
                <div class="admin-at-field">
                  <div class="admin-ui-monolabel" style="margin-bottom:8px">${ServerI18n.t("uiExpiry")} \xB7 ${ServerI18n.t("apiTokensExpiryLabel")}</div>
                  <div class="admin-at-expiry-row" id="adminAtExpiryRow">
                    ${n}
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
    `}async function P(){H(!0);try{let t=await fetch("/admin/api-tokens",{credentials:"same-origin"});if(!t.ok)throw new Error(`HTTP ${t.status}`);let n=await t.json();B.tokens=n.tokens||n||[],m()}catch(t){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastLoadFailed",{msg:t.message||ServerI18n.t("apiTokensUnknownError")}),!1)}finally{H(!1)}}async function E(t){B.creating=!0,k(!0),a();try{let n=await csrfFetch("/admin/api-tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!n.ok){let C=await n.json().catch(()=>({}));throw new Error(C.error||C.message||`HTTP ${n.status}`)}let f=await n.json(),I=f.token||f.raw_token||f.access_token||null;B.newTokenRaw=I,l(I),d(),await P(),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreated"),!0)}catch(n){i(ServerI18n.t("apiTokensFormErrCreateFailed",{msg:n.message||ServerI18n.t("apiTokensUnknownError")})),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreateFailed",{msg:n.message||""}),!1)}finally{B.creating=!1,k(!1)}}async function A(t,n){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("apiTokensRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeUndone"),severity:"danger",body:`<div style="line-height:1.7">${ServerI18n.t("apiTokensRevokeBody")}</div><div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">${v(n||t)}</div>`,confirmLabel:ServerI18n.t("apiTokensRevoke")}))try{let I=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(t)}`,{method:"DELETE"});if(!I.ok){let C=await I.json().catch(()=>({}));throw new Error(C.error||C.message||`HTTP ${I.status}`)}window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevoked"),!0),await P()}catch(I){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevokeFailed",{msg:I.message||""}),!1)}}async function x(t,n){try{let f=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(t)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:n})});if(!f.ok){let I=await f.json().catch(()=>({}));throw new Error(I.error||I.message||`HTTP ${f.status}`)}window.showToast&&window.showToast(n?ServerI18n.t("apiTokensToastEnabled"):ServerI18n.t("apiTokensToastDisabled"),!0),await P()}catch(f){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastActionFailed",{msg:f.message||""}),!1)}}function H(t){let n=document.querySelector("[data-at-list-loading]");n&&(n.hidden=!t)}function k(t){let n=document.getElementById("adminAtSubmitBtn");n&&(n.disabled=t,n.textContent=t?ServerI18n.t("apiTokensGenerating"):ServerI18n.t("apiTokensGenerateBtn"))}function m(){let t=B.tokens,n=document.querySelector("[data-at-empty]"),f=document.querySelector("[data-at-table-wrap]"),I=document.querySelector("[data-at-tbody]");if(!(!n||!f||!I)){if(!t||t.length===0){if(!n.firstElementChild&&window.AdminEmpty){let C=window.AdminEmpty.renderCustom({icon:"\u26BF",title:ServerI18n.t("apiTokensEmptyTitle"),desc:ServerI18n.t("apiTokensEmptyDesc")});C.dataset.emptyKind="api-tokens",n.appendChild(C)}n.hidden=!1,f.hidden=!0;return}n.hidden=!0,f.hidden=!1,I.innerHTML=t.map(function(C){let F=N(C),U=y(F),V=C.scopes||C.scope||[],oe=Array.isArray(V)?V:String(V).split(",").map(q=>q.trim()).filter(Boolean),R=M(C.last_used_at)>=90?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensUnusedWarn")}</span>`:"",g=F==="expired"?`<span class="admin-ui-pill admin-at-badge is-danger">${ServerI18n.t("apiTokensExpiredBadge")}</span>`:"",S=F==="expiring"?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensExpiringBadge")}</span>`:"",j=C.last_used_at?`${D(C.last_used_at)||L(C.last_used_at)}<br><span class="admin-at-ip">${v(C.last_used_ip||"")}</span>`:ServerI18n.t("apiTokensNeverUsed");return`
        <tr class="admin-at-row" data-token-id="${v(C.id||C.token_id||"")}">
          <td class="admin-at-td-label">
            ${U}
            <span class="admin-at-label-text">${v(C.label||C.name||"\u2014")}</span>
            ${R}${g}${S}
          </td>
          <td class="admin-at-td-prefix">
            <span class="admin-at-prefix">${v(C.prefix||C.id_prefix||"\u2014")}</span>
            <div class="admin-at-scopes-cell">${$(oe)}</div>
          </td>
          <td class="admin-at-td-used">${j}</td>
          <td class="admin-at-td-usage">${T(C.usage_count||C.use_count)}</td>
          <td class="admin-at-td-created">${L(C.created_at)}</td>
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
      `}).join("")}}function l(t){let n=document.getElementById("adminAtSuccessBanner"),f=document.getElementById("adminAtTokenDisplay"),I=document.getElementById("adminAtCreateForm");n&&(n.hidden=!1),f&&t&&(f.value=t),I&&(I.style.opacity="0.5"),n&&n.scrollIntoView({behavior:"smooth",block:"nearest"})}function w(){let t=document.getElementById("adminAtSuccessBanner"),n=document.getElementById("adminAtCreateForm");t&&(t.hidden=!0),n&&(n.style.opacity=""),B.newTokenRaw=null}function d(){let t=document.getElementById("adminAtCreateForm");t&&t.reset(),document.querySelectorAll(".admin-at-expiry-btn").forEach(function(I){I.classList.remove("is-active")});let n=document.querySelector("input[name='adminAtExpiry'][value='90']");if(n){n.checked=!0;let I=n.closest(".admin-at-expiry-btn");I&&I.classList.add("is-active")}let f=document.getElementById("adminAtAdminWarn");f&&(f.hidden=!0),a()}function i(t){let n=document.getElementById("adminAtFormError");n&&(n.hidden=!1,n.textContent=t)}function a(){let t=document.getElementById("adminAtFormError");t&&(t.hidden=!0,t.textContent="")}function o(){let t=document.getElementById("adminAtLabel"),n=t?t.value.trim():"",f=[];document.querySelectorAll(".admin-at-scope-cb:checked").forEach(function(U){f.push(U.value)});let I=document.querySelector("input[name='adminAtExpiry']:checked"),C=I?I.value:"90",F=C==="null"?null:parseInt(C,10);return{label:n,scopes:f,expiry_days:F}}function s(t){return t.label?t.label.length>80?ServerI18n.t("apiTokensErrLabelTooLong"):!t.scopes||t.scopes.length===0?ServerI18n.t("apiTokensErrNeedScope"):null:ServerI18n.t("apiTokensErrNeedLabel")}function u(t){if(t.preventDefault(),B.creating)return;a();let n=o(),f=s(n);if(f){i(f);return}E(n)}function h(){let t=B.newTokenRaw;if(!t)return;let n=document.getElementById("adminAtCopyBtn");window.AdminUtils.copyText(t,ServerI18n.t("apiTokensToastCopied")).then(function(f){!f||!n||(n.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){n.textContent=ServerI18n.t("apiTokensCopyBtn")},2500))})}function r(){let t=document.getElementById(c);if(!t)return;t.addEventListener("click",function(C){let F=C.target.closest("[data-at-action]");if(F){let V=F.dataset.atAction;if(V==="revoke"){let oe=F.dataset.tokenId,W=F.dataset.tokenLabel;A(oe,W)}else if(V==="toggle"){let oe=F.dataset.tokenId,W=F.dataset.tokenEnabled==="1";x(oe,!W)}else V==="copy-token"&&h();return}let U=C.target.closest(".admin-at-expiry-btn");U&&(document.querySelectorAll(".admin-at-expiry-btn").forEach(function(V){V.classList.remove("is-active")}),U.classList.add("is-active"))});let n=document.getElementById("adminAtScope_admin__");n&&n.addEventListener("change",function(){let C=document.getElementById("adminAtAdminWarn");C&&(C.hidden=!n.checked)});let f=document.getElementById("adminAtCreateForm");f&&f.addEventListener("submit",u);let I=document.querySelector("input[name='adminAtExpiry'][value='90']");if(I){let C=I.closest(".admin-at-expiry-btn");C&&C.classList.add("is-active")}}function e(){let t=document.getElementById("settings-grid");if(!t||document.getElementById(c))return;t.insertAdjacentHTML("beforeend",b()),r();let n=document.getElementById(c);n.addEventListener("toggle",()=>{n.open&&P()})}document.addEventListener("admin-route-mount",({detail:t})=>{t.route==="system"&&t.leaf==="integrations"&&e()})})()});var yn=we(()=>{(function(){"use strict";let c="sec-wcag-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(d){return String(d).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})};function p(d){let i=d.replace(/^#/,""),a=i.length===3?i.split("").map(function(o){return o+o}).join(""):i;return[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}function _(d){return d<=.04045?d/12.92:Math.pow((d+.055)/1.055,2.4)}function B(d){let i=p(d);return .2126*_(i[0])+.7152*_(i[1])+.0722*_(i[2])}function L(d,i){let a=B(d),o=B(i),s=Math.max(a,o),u=Math.min(a,o);return(s+.05)/(u+.05)}function D(d){return d>=7?"AAA":d>=4.5?"AA":d>=3?"AA-large":"fail"}function T(d,i){let a=B(i),o=[],s=p(d);for(let u=.05;u<=.6&&o.length<3;u+=.05){let r="#"+s.map(function(t){return Math.min(1,t+u)}).map(function(t){return Math.round(t*255).toString(16).padStart(2,"0")}).join("").toUpperCase(),e=L(r,i);e>=4.5&&o.push({hex:r,ratio:e})}return o}let N=[{nameKey:"wcagPairWhiteBlack",fg:"#FFFFFF",bg:"#000000"},{nameKey:"wcagPairCyanBlack",fg:"#38BDF8",bg:"#000000"},{nameKey:"wcagPairYellowBlack",fg:"#FBBF24",bg:"#000000"},{nameKey:"wcagPairRedBlack",fg:"#F87171",bg:"#000000"},{nameKey:"wcagPairSystemRedWhite",fg:"#DC2626",bg:"#FFFFFF"},{nameKey:"wcagPairGreenProjection",fg:"#86EFAC",bg:"#0F172A"},{nameKey:"wcagPairSystemMessagePanel",fg:"#94A3B8",bg:"#1E293B"},{nameKey:"wcagPairAuxGrayCard",fg:"#64748B",bg:"#1E293B"}],M={fg:"#FB7185",bg:"#000000"},$="minmax(0, 1.2fr) minmax(0, 1.6fr) 68px 88px",y={AAA:{mod:"is-pass",label:"\u2713 AAA"},AA:{mod:"is-pass",label:"\u2713 AA"},"AA-large":{mod:"is-large",labelKey:"wcagPillLevelAALarge"},fail:{mod:"is-fail",label:"\u2717 FAIL"}};function b(){let d=N.filter(function(o){return D(L(o.fg,o.bg))!=="fail"}).length,i=N.length-d,a=Math.round(d/N.length*100);return`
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
              ${P("BELOW AA",i,ServerI18n.t("wcagStatFailLabel"))}
              ${P("PAIRS",N.length,ServerI18n.t("wcagStatPairsLabel"))}
              ${P("PASS RATE",a+"%",ServerI18n.t("wcagStatRateLabel"))}
              <div class="admin-wcag-meter" role="img" aria-label="${ServerI18n.t("wcagMeterAriaLabel",{rate:a})}">
                <div class="admin-wcag-meter-fill" style="width:${a}%"></div>
              </div>
            </div>

            <div class="hud-table" data-wcag-pairs>
              <div class="hud-table-head" style="grid-template-columns:${$}">
                <span>${ServerI18n.t("wcagColHeadTheme")}</span>
                <span>${ServerI18n.t("wcagColHeadSample")}</span>
                <span class="admin-wcag-col-num">${ServerI18n.t("wcagColHeadContrast")}</span>
                <span>${ServerI18n.t("wcagColHeadLevel")}</span>
              </div>
              ${N.map(function(o,s){return E(o,s)}).join("")}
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
      </div>`}function P(d,i,a){return`
      <div class="hud-stat-tile">
        <span class="hud-stat-tile-value">${v(String(i))}</span>
        <span class="hud-stat-tile-label">${v(a)}</span>
      </div>`}function E(d,i){let a=L(d.fg,d.bg),o=D(a),s=y[o],u=ServerI18n.t(d.nameKey),h=s.labelKey?ServerI18n.t(s.labelKey):s.label,r=o==="fail"?ServerI18n.t("wcagWarnFail"):o==="AA-large"?ServerI18n.t("wcagWarnLargeOnly"):"";return`
      <div class="hud-table-row admin-wcag-pair-row" style="grid-template-columns:${$}"
        data-wcag-pair-idx="${i}" role="button" tabindex="0"
        aria-label="${v(ServerI18n.t("wcagPairAriaLabel",{name:u,ratio:a.toFixed(2),level:h.slice(2)}))}">
        <span class="admin-wcag-pair-name">${v(u)}</span>
        <span class="admin-wcag-swatch" data-wcag-specimen style="background:${v(d.bg)}">
          <span class="admin-wcag-swatch-aa" style="color:${v(d.fg)}">${ServerI18n.t("wcagSwatchSample")}</span>
          <span class="admin-wcag-swatch-hex" style="color:${v(d.fg)}">${v(d.fg)} / ${v(d.bg)}</span>
        </span>
        <span class="admin-wcag-ratio">${a.toFixed(2)}<span class="unit">:1</span></span>
        <span class="hud-pill admin-wcag-pill ${s.mod}">${h}</span>
        ${r?`<span class="admin-wcag-warn">\u26A0 ${r}</span>`:""}
      </div>`}function A(){let d=L(M.fg,M.bg),i=D(d),a=y[i],o=a.labelKey?ServerI18n.t(a.labelKey):a.label,s=T(M.fg,M.bg);return`
      <div class="admin-ui-section-head">
        <span class="admin-ui-monolabel">${ServerI18n.t("wcagSinglePairTesterLabel")}</span>
      </div>

      <div class="admin-wcag-fields">
        ${x(ServerI18n.t("wcagForegroundLabel"),M.fg,"fg")}
        ${x(ServerI18n.t("wcagBackgroundLabel"),M.bg,"bg")}
      </div>

      <div class="admin-wcag-preview" data-wcag-specimen style="background:${v(M.bg)}">
        <div class="admin-wcag-preview-lg" style="color:${v(M.fg)}">${ServerI18n.t("wcagPreviewLarge")}</div>
        <div class="admin-wcag-preview-md" style="color:${v(M.fg)}">The quick brown fox jumps over</div>
        <div class="admin-wcag-preview-sm" style="color:${v(M.fg)}">${ServerI18n.t("wcagPreviewSmall")}</div>
      </div>

      <div class="admin-wcag-result">
        <div class="hud-stat-tile">
          <span class="hud-stat-tile-value">${d.toFixed(2)}<span class="admin-wcag-unit"> : 1</span></span>
        </div>
        <span class="hud-pill admin-wcag-pill ${a.mod}">${o}</span>
      </div>

      <div class="admin-wcag-levels">
        ${H(ServerI18n.t("wcagCheckAANormal"),d>=4.5)}
        ${H(ServerI18n.t("wcagCheckAALarge"),d>=3)}
        ${H(ServerI18n.t("wcagCheckAAANormal"),d>=7)}
        ${H(ServerI18n.t("wcagCheckAAALarge"),d>=4.5)}
      </div>

      ${s.length?`
        <div class="admin-wcag-sugg">
          <div class="admin-ui-monolabel">${ServerI18n.t("wcagSuggForegroundLabel")}</div>
          <div class="admin-wcag-sugg-chips">
            ${s.map(function(u){return`<button type="button" class="admin-wcag-sugg-chip" data-wcag-sugg="${v(u.hex)}"
                title="${v(ServerI18n.t("wcagSuggApplyTitle",{ratio:u.ratio.toFixed(2)}))}">
                <span class="admin-wcag-sugg-plate" data-wcag-specimen
                  style="background:${v(M.bg)};color:${v(u.hex)}">${v(u.hex)}</span>
                <span class="admin-wcag-sugg-ratio">${u.ratio.toFixed(1)}:1</span>
              </button>`}).join("")}
          </div>
        </div>`:""}`}function x(d,i,a){let o="wcag-tester-"+a;return`
      <div class="admin-wcag-field">
        <label class="admin-ui-monolabel" for="${o}">${v(d)}</label>
        <div class="admin-wcag-field-row">
          <span class="admin-wcag-dot" style="background:${v(i)}"></span>
          <input type="text" id="${o}" class="admin-ui-input" data-wcag-tester-${a}
            aria-label="${v(ServerI18n.t("wcagHexAria",{label:d}))}"
            value="${v(i)}" placeholder="#RRGGBB" maxlength="7" />
        </div>
      </div>`}function H(d,i){return`<div class="admin-wcag-level ${i?"is-pass":"is-fail"}">
      <span class="admin-wcag-level-icon">${i?"\u2713":"\u2717"}</span>
      <span>${v(d)}</span>
    </div>`}function k(){let d=document.getElementById(c);d&&(d.addEventListener("click",function(i){let a=i.target.closest("[data-wcag-pair-idx]");if(a){m(a);return}let o=i.target.closest("[data-wcag-sugg]");o&&(M.fg=o.dataset.wcagSugg,l())}),d.addEventListener("keydown",function(i){if(i.key!=="Enter"&&i.key!==" "&&i.key!=="Spacebar")return;let a=i.target.closest("[data-wcag-pair-idx]");a&&(i.preventDefault(),m(a))}),d.addEventListener("input",function(i){let a=i.target.closest("[data-wcag-tester-fg]"),o=i.target.closest("[data-wcag-tester-bg]");a&&/^#[0-9A-Fa-f]{6}$/.test(a.value)&&(M.fg=a.value.toUpperCase(),l()),o&&/^#[0-9A-Fa-f]{6}$/.test(o.value)&&(M.bg=o.value.toUpperCase(),l())}))}function m(d){let i=N[parseInt(d.dataset.wcagPairIdx,10)];i&&(M.fg=i.fg,M.bg=i.bg,l())}function l(){let d=document.querySelector("[data-wcag-tester]");d&&(d.innerHTML=A())}function w(){let d=document.getElementById("settings-grid");!d||document.getElementById(c)||(d.insertAdjacentHTML("beforeend",b()),k())}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&w()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(c)&&w()})})()});var Sn=we(()=>{(function(){"use strict";let c="danmu.onboarding.done",v="admin-onboarding-root",B=[{titleKey:"obStep1Title",bodyKey:"obStep1Body",labelKey:"obStep1Label",target:".admin-cockpit-overlay",side:"bottom"},{titleKey:"obStep2Title",bodyKey:"obStep2Body",labelKey:"obStep2Label",target:".admin-cockpit-stats-actions",side:"bottom"},{titleKey:"obStep3Title",bodyKey:"obStep3Body",labelKey:"obStep3Label",target:"#sec-live-feed .admin-lf-v4__card, #sec-live-feed",side:"top"}],L=0,D=!1,T=null;window.AdminOnboarding={start:b,isDone:function(){try{return!!localStorage.getItem(c)}catch{return!1}},reset:function(){try{localStorage.removeItem(c)}catch{}}};let N=new Set(["live"]);function M(){if(D||window.AdminOnboarding.isDone()||!N.has($()))return;let d=()=>!!document.querySelector(".admin-session-banner-live");d()||setTimeout(()=>{if(D||window.AdminOnboarding.isDone()||d()||!N.has($())||document.activeElement?.matches("input, textarea, select, [contenteditable=true]")||document.querySelector("[data-sess-name]")?.value)return;let i=document.querySelectorAll('dialog[open], [role="dialog"]:not([aria-hidden="true"])');Array.from(i).some(a=>a.getClientRects().length)||b()},1200)}function $(){let d=document.querySelector(".admin-dash-grid");return d&&d.dataset.activeRoute||"live"}function y(){((window.location.hash.match(/^#\/(\S+)/)||[])[1]||"")==="onboarding-tour"&&b()}function b(){D||(T=document.activeElement,D=!0,L=0,H())}function P(d){if(!D)return;D=!1,document.body.removeEventListener("click",A),document.removeEventListener("keydown",x),window.removeEventListener("resize",k);let i=document.getElementById(v);if(i&&i.remove(),T?.isConnected&&T.focus({preventScroll:!0}),T=null,d)try{localStorage.setItem(c,"1")}catch{}if(window.location.hash==="#/onboarding-tour"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function E(){L<B.length-1?(L++,k()):P(!0)}function A(d){let i=d.target.closest("[data-ob-action]");i&&(d.stopPropagation(),i.dataset.obAction==="next"?E():i.dataset.obAction==="skip"&&P(!1))}function x(d){D&&d.key==="Escape"&&(d.preventDefault(),P(!1))}function H(){let d=document.getElementById(v);d&&d.remove();let i=document.createElement("div");i.id=v,i.className="admin-ob-root",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","false"),i.setAttribute("aria-label",ServerI18n.t("obAriaLabel")),document.body.appendChild(i),document.body.addEventListener("click",A),document.addEventListener("keydown",x),window.addEventListener("resize",k),k()}function k(){let d=document.getElementById(v);if(!d)return;let i=B[L],a=B.length,o=l(i.target),s=window.innerWidth,u=window.innerHeight,h=Math.min(360,s-32),r="";o?r='<div class="admin-ob-spot" style="left:'+(o.left-8)+"px;top:"+(o.top-8)+"px;width:"+(o.width+16)+"px;height:"+(o.height+16)+'px;"></div>':r='<div class="admin-ob-scrim"></div>';let e=(s-h)/2,t=u/2-110,n="none";if(o){let V=o.left+o.width/2;i.side==="top"?(e=V-h/2,t=o.top-16,n="bottom"):i.side==="right"?(e=o.right+16+8,t=o.top,n="left"):(e=V-h/2,t=o.bottom+16+8,n="top"),e=Math.max(16,Math.min(s-h-16,e))}let f=B.map(function(V,oe){return'<span class="admin-ob-progress-item'+(oe===L?" is-current":"")+'">'+(oe+1)+" "+w(ServerI18n.t(V.labelKey))+"</span>"+(oe<a-1?'<span class="admin-ob-progress-sep">\xB7</span>':"")}).join(""),I=d.contains(document.activeElement)?document.activeElement.dataset.obAction:null;d.innerHTML=r+'<div class="admin-ob-bubble" data-arrow="'+n+'" style="left:'+e+"px;top:"+t+'px"><div class="admin-ob-count">'+(L+1)+" / "+a+'</div><div class="admin-ob-title">'+w(ServerI18n.t(i.titleKey))+'</div><div class="admin-ob-body">'+w(ServerI18n.t(i.bodyKey))+'</div><div class="admin-ob-foot"><button type="button" class="admin-ob-skip" data-ob-action="skip">'+w(ServerI18n.t("obSkip"))+'</button><div class="admin-ob-foot-spacer"></div><button type="button" class="admin-ob-next" data-ob-action="next">'+w(ServerI18n.t(L===a-1?"obDone":"obNext"))+'</button></div><div class="admin-ob-progress">'+f+"</div></div>";let C=d.querySelector(".admin-ob-bubble");if(!C)return;C.querySelector(I==="skip"?".admin-ob-skip":".admin-ob-next")?.focus({preventScroll:!0}),C.scrollHeight>u-32&&(C.style.maxHeight=u-32+"px",C.style.overflowY="auto");let U=C.offsetHeight;if(!o){C.style.top=Math.max(16,(u-U)/2)+"px";return}if(i.side==="top")C.style.top=Math.max(16,Math.min(u-16-U,o.top-16-8-U))+"px";else if(t+U>u-16){let V=o.top-16-8-U;V>=16?(C.style.top=V+"px",C.setAttribute("data-arrow","bottom")):(C.style.top=Math.max(16,u-U-16)+"px",C.setAttribute("data-arrow","none"))}m(C,o)}function m(d,i){let a=d.getAttribute("data-arrow");if(a==="none")return;let o=d.getBoundingClientRect(),s=a==="top"||a==="bottom",u=s?i.left+i.width/2-o.left:i.top+i.height/2-o.top,h=s?o.width:o.height,r=Math.max(16,Math.min(h-32,u-8));d.style.setProperty("--ob-arrow",r+"px")}function l(d){if(!d)return null;let i=document.querySelector(d);if(!i)return null;let a=i.getBoundingClientRect();return a.width<8||a.height<8||a.bottom<0||a.top>window.innerHeight?null:a}function w(d){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(d):d==null?"":String(d).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(window.addEventListener("hashchange",y),y(),window.addEventListener("hashchange",function(){N.has($())&&setTimeout(M,600)}),setTimeout(M,800))})})()});var xn=we(()=>{var cs=ye(it()),us=ye(st()),ms=ye(ot()),ps=ye(rt()),fs=ye(lt()),vs=ye(dt()),hs=ye(ct()),gs=ye(ut()),bs=ye(mt()),ws=ye(pt()),ys=ye(ft()),Ss=ye(vt()),ks=ye(ht()),Is=ye(gt()),_s=ye(bt()),Ts=ye(wt()),Es=ye(yt()),$s=ye(St()),xs=ye(kt()),Ls=ye(It()),As=ye(_t()),Cs=ye(Tt()),Bs=ye(Et()),Fs=ye($t()),Ds=ye(xt()),Ms=ye(Lt()),Ns=ye(At()),Ps=ye(Ct()),Rs=ye(Bt()),qs=ye(Ft()),Os=ye(Dt()),Hs=ye(Mt()),js=ye(Nt()),Us=ye(Pt()),Ks=ye(Rt()),Ws=ye(qt()),Gs=ye(Ot()),Vs=ye(Ht()),zs=ye(jt()),Js=ye(Ut()),Ys=ye(Kt()),Qs=ye(Wt()),Xs=ye(Gt()),Zs=ye(Vt()),eo=ye(zt()),to=ye(Jt()),no=ye(Yt()),ao=ye(Qt()),io=ye(Xt()),so=ye(Zt()),oo=ye(en()),ro=ye(tn()),lo=ye(nn()),co=ye(an()),uo=ye(sn()),mo=ye(on()),po=ye(rn()),fo=ye(ln()),vo=ye(dn()),ho=ye(cn()),go=ye(un()),bo=ye(mn()),wo=ye(pn()),yo=ye(fn()),So=ye(vn()),ko=ye(hn()),Io=ye(gn()),_o=ye(bn()),To=ye(wn()),Eo=ye(yn()),$o=ye(Sn())});xn();})();
