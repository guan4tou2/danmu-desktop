/* AUTO-GENERATED — do NOT edit. Source: the <script> list in templates/admin.html
 * Regenerate: npm run build:admin-js  (see scripts/build-admin-bundle.mjs) */
(()=>{var kn=Object.create;var at=Object.defineProperty;var In=Object.getOwnPropertyDescriptor;var _n=Object.getOwnPropertyNames;var Tn=Object.getPrototypeOf,En=Object.prototype.hasOwnProperty;var we=(c,v)=>()=>{try{return v||c((v={exports:{}}).exports,v),v.exports}catch(p){throw v=0,p}};var $n=(c,v,p,_)=>{if(v&&typeof v=="object"||typeof v=="function")for(let F of _n(v))!En.call(c,F)&&F!==p&&at(c,F,{get:()=>v[F],enumerable:!(_=In(v,F))||_.enumerable});return c};var ye=(c,v,p)=>(p=c!=null?kn(Tn(c)):{},$n(v||!c||!c.__esModule?at(p,"default",{value:c,enumerable:!0}):p,c));var it=we(()=>{(function(){"use strict";var c=4,v=2500,p=3e3,_=Object.create(null);function F(){return Date.now()}function B($,A){return(A?"ok:":"err:")+$}function M($,A){return"var("+$+", "+A+")"}function T($){return $?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>'}function P($){for(var A=Array.prototype.slice.call($.children);A.length>c;){var x=A.shift();x&&x.parentNode&&x.parentNode.removeChild(x)}}function D($,A){$.remaining=A,$.startedAt=F(),$.timer=setTimeout(function(){g($)},A)}function E($){$.timer&&(clearTimeout($.timer),$.timer=null,$.remaining=Math.max(600,$.remaining-(F()-$.startedAt)))}function y($){$.timer||!$.el.parentNode||D($,$.remaining)}function g($){clearTimeout($.timer),$.timer=null,$.key&&_[$.key]===$&&delete _[$.key];var A=$.el;!A||!A.parentNode||(A.style.opacity="0",A.style.transform="translateX(8px)",setTimeout(function(){A.parentNode&&A.parentNode.removeChild(A)},180))}function R($,A){var x=document.getElementById("toast-container");if(x){A=A!==!1;var q=B(String($),A),S=_[q];if(S&&S.el.parentNode&&F()-S.startedAt<v){S.count+=1,S.countEl&&(S.countEl.textContent="\xD7"+S.count,S.countEl.hidden=!1),E(S),y(S);return}var m=A?M("--color-ink-success","#639922"):M("--color-ink-error","#e24b4a"),l=M("--color-surface","#ffffff"),w=M("--color-text-primary","#1a1a1a"),d=M("--color-border-soft","rgba(0,0,0,.12)"),i=document.createElement("div");i.style.cssText=["display:flex","align-items:center","gap:10px","min-width:220px","max-width:340px","padding:10px 12px","background:"+l,"color:"+w,"border:1px solid "+d,"border-left:3px solid "+m,"border-radius:10px","box-shadow:0 8px 24px rgba(0,0,0,.18)","font-size:13px","line-height:1.45","opacity:0","transform:translateX(8px)","transition:opacity 180ms ease-out, transform 180ms ease-out","pointer-events:auto"].join(";");var a=document.createElement("span");a.style.cssText="display:inline-flex;color:"+m+";flex:0 0 auto",a.innerHTML=T(A);var s=document.createElement("span");s.style.cssText="flex:1 1 auto;min-width:0;overflow-wrap:anywhere",s.textContent=$;var r=document.createElement("span");r.hidden=!0,r.style.cssText="flex:0 0 auto;font-variant-numeric:tabular-nums;font-size:12px;opacity:.65",i.appendChild(a),i.appendChild(s),i.appendChild(r),x.appendChild(i),P(x),requestAnimationFrame(function(){i.style.opacity="1",i.style.transform="translateX(0)"});var u={key:q,el:i,countEl:r,count:1,timer:null,remaining:p,startedAt:F()};_[q]=u,D(u,p),i.addEventListener("mouseenter",function(){E(u)}),i.addEventListener("mouseleave",function(){y(u)}),i.addEventListener("focusin",function(){E(u)}),i.addEventListener("focusout",function(){y(u)})}}window.showToast=R})()});var st=we(()=>{(function(){"use strict";var c="admin-details-open-state";function v(){try{return JSON.parse(localStorage.getItem(c))||{}}catch{return{}}}function p(S){try{localStorage.setItem(c,JSON.stringify(S))}catch{}}var _={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function F(S){return S==null?"":String(S).replace(/[&<>"']/g,function(m){return _[m]})}function B(){var S=document.querySelector("script[nonce]");return S&&S.nonce||""}function M(S,m){var l=B();return"<style"+(S?' id="'+F(S)+'"':"")+(l?' nonce="'+F(l)+'"':"")+">"+(m||"")+"</style>"}var T='<svg class="admin-icon-close" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:middle" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',P=[],D=null;function E(S){if(!S)return!1;for(var m=S,l=null;m&&m!==document.documentElement;l=m,m=m.parentElement)if(m.style&&m.style.display==="none"||m.tagName==="DETAILS"&&!m.open&&!(l&&l.tagName==="SUMMARY"))return!1;return!!(S.offsetParent||S.getClientRects().length)}function y(){var S=document.hidden;P.forEach(function(m){var l=typeof m.el=="function"?m.el():m.el,w=!S&&E(l);if(w&&!m.timer){if(m.immediate!==!1)try{m.tick()}catch{}m.timer=setInterval(m.tick,m.intervalMs)}else!w&&m.timer&&(clearInterval(m.timer),m.timer=0)})}function g(S){var m={el:S.el,intervalMs:S.intervalMs,tick:S.tick,immediate:S.immediate,timer:0};return P.push(m),D||(D=new MutationObserver(function(){y()}),D.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style","class","hidden","open"]}),window.addEventListener("hashchange",y),document.addEventListener("visibilitychange",y),document.addEventListener("admin-panel-rendered",y)),y(),function(){m.timer&&clearInterval(m.timer);var w=P.indexOf(m);w!==-1&&P.splice(w,1)}}function R(S){let m=document.createElement("textarea");m.value=S,m.setAttribute("readonly",""),m.style.position="fixed",m.style.opacity="0",document.body.appendChild(m),m.select();let l=!1;try{l=!!document.execCommand("copy")}catch{l=!1}return document.body.removeChild(m),l}function $(S,m){let l=i=>window.ServerI18n?window.ServerI18n.t(i):i,w=i=>(window.showToast&&window.showToast(i?m||l("sohCopied"):l("sohCopyFailed"),i),i);if(!S)return Promise.resolve(w(!1));let d=navigator.clipboard;return d&&typeof d.writeText=="function"?d.writeText(S).then(()=>w(!0),()=>w(R(S))):Promise.resolve(w(R(S)))}let A=/^[=+\-@\t\r\n]/;function x(S){let m=S==null?"":String(S);return typeof S=="string"&&A.test(m)?"'"+m:m}function q(S){let m=x(S);return/[",\r\n]/.test(m)?'"'+m.replace(/"/g,'""')+'"':m}window.AdminUtils={csvCell:q,csvSafeText:x,copyText:$,DETAILS_STATE_KEY:c,loadDetailsState:v,saveDetailsState:p,escapeHtml:F,cspNonce:B,styleTag:M,closeIcon:T,pollWhileVisible:g}})()});var ot=we(()=>{(function(c){"use strict";let v={moderation:{defaultTab:"blacklist",tabs:[{slug:"queue",labelKey:"tabModQueue",en:"QUEUE",section:"sec-modqueue"},{slug:"blacklist",labelKey:"tabModBlockedWords",en:"WORDS",section:"sec-blacklist"},{slug:"bans",labelKey:"tabModBlockedViewers",en:"VIEWERS",sections:["sec-modbans-overview","sec-fingerprints"]},{slug:"ratelimit",labelKey:"tabModSendLimits",en:"LIMITS",section:"sec-ratelimit"}]},assets:{defaultTab:"emojis",tabs:[{slug:"emojis",labelKey:"tabAssetsEmojis",en:"EMOJIS",section:"sec-emojis"},{slug:"stickers",labelKey:"tabAssetsStickers",en:"STICKERS",section:"sec-stickers"},{slug:"fonts",labelKey:"tabAssetsFonts",en:"FONTS",section:"sec-fonts"},{slug:"sounds",labelKey:"tabAssetsSounds",en:"SOUNDS",section:"sec-sounds"}]},system:{defaultTab:"overview",tabs:[{slug:"overview",labelKey:"tabSystemOverview",en:"OVERVIEW",section:"sec-system-overview"},{slug:"security",labelKey:"tabSystemSecurity",en:"SECURITY",section:"admin-security-v2-page"},{slug:"backup",labelKey:"adminNavBackup",sections:["admin-backup-v2-page","sec-timeline-export"]},{slug:"integrations",labelKey:"adminNavIntegrations",sections:["sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler"],folds:{webhooks:"sec-webhooks",plugins:"sec-plugins","api-tokens":"sec-api-tokens-overview",scheduler:"sec-scheduler"}},{slug:"firetoken",label:"Fire Token",en:"FIRETOKEN",section:"sec-firetoken-overview"},{slug:"wcag",labelKey:"tabSystemWcag",en:"WCAG",section:"sec-wcag-overview"},{slug:"about",labelKey:"tabSystemAbout",en:"ABOUT",section:"sec-about-overview"}]},history:{defaultTab:"sessions",tabs:[{slug:"sessions",labelKey:"tabHistorySessions",en:"SESSIONS",section:"sec-sessions-overview"},{slug:"audience",labelKey:"tabHistoryAudience",en:"AUDIENCE",section:"sec-audience-overview"},{slug:"search",labelKey:"tabHistorySearch",en:"SEARCH",section:"sec-search-overview"},{slug:"audit",labelKey:"tabHistoryAudit",en:"AUDIT",section:"sec-audit-overview"}]}};function p(R){return Array.isArray(R.sections)?R.sections:R.section?[R.section]:[]}function _(R){return!!v[R]}function F(R){return v[R]||null}let B={moderation:{filters:"blacklist",fingerprints:"bans"}},M={viewer:{themes:"sec-themes",defaults:"sec-viewer-config-defaults",fields:"sec-viewer-config-defaults",page:"sec-viewer-theme",limits:"sec-viewer-config-limits"}};function T(R,$){if(!$)return null;let A=M[R]&&M[R][$];if(A)return{tab:null,section:A};let x=v[R];if(!x)return null;let q=x.tabs.find(S=>S.folds&&S.folds[$]);return q?{tab:q.slug,section:q.folds[$]}:null}function P(R,$){let A=v[R];if(!A)return null;let x=l=>A.tabs.some(w=>w.slug===l),q=T(R,$);if(q)return q.tab;let S=B[R]?.[$];if(S&&x(S))return S;if($&&x($))return $;let m=c.AdminRouter?.tabMemory?.get?.(R);return m&&x(m)?m:A.defaultTab}function D(R,$,A){let x=v[R];if(!x)return null;let q=document.createElement("div");return q.className="admin-tabs-strip",q.dataset.nav=R,q.setAttribute("role","tablist"),q.setAttribute("aria-label",R+" tabs"),x.tabs.forEach(S=>{let m=document.createElement("button");m.type="button",m.className="admin-tabs-btn"+(S.slug===$?" is-active":""),m.dataset.nav=R,m.dataset.tab=S.slug,m.tabIndex=S.slug===$?0:-1,m.setAttribute("role","tab"),m.setAttribute("aria-selected",S.slug===$?"true":"false");let l=document.createElement("span");l.className="admin-tabs-btn-label",l.textContent=S.labelKey?ServerI18n.t(S.labelKey):S.label,m.appendChild(l);let w=document.createElement("span");w.className="admin-tabs-btn-count",w.dataset.tabCount=S.slug,w.textContent=E[R]&&E[R][S.slug]?E[R][S.slug]:"",m.appendChild(w),m.addEventListener("click",()=>{typeof A?.onSelect=="function"&&A.onSelect(S.slug)}),q.appendChild(m)}),q.addEventListener("keydown",S=>{let m=Array.from(q.querySelectorAll('[role="tab"]')),l=m.indexOf(S.target);if(l<0)return;let w={ArrowLeft:(l+m.length-1)%m.length,ArrowRight:(l+1)%m.length,Home:0,End:m.length-1}[S.key];Number.isInteger(w)&&(S.preventDefault(),m[w].click())}),q}let E={};function y(R,$,A){if(!v[R])return;E[R]=E[R]||{},E[R][$]=A==null?"":String(A);let x=document.querySelector('.admin-tabs-strip[data-nav="'+R+'"] [data-tab-count="'+$+'"]');x&&(x.textContent=E[R][$])}function g(R,$,A){let x=v[R];!x||!A||x.tabs.forEach(q=>{let S=q.slug===$,m=new Map;p(q).forEach(l=>{let w=A.querySelector("#"+l);if(!w)return;w.style.display=S?"":"none";let d=m.get(w.parentElement);S&&q.folds&&d&&d.nextElementSibling!==w&&d.after(w),m.set(w.parentElement,w)})})}c.AdminTabs={hasTabsFor:_,getConfig:F,foldFor:T,resolveActiveTab:P,renderTabStrip:D,applyTabSectionVisibility:g,setTabCount:y}})(window)});var rt=we(()=>{(function(){"use strict";let c={live:{title:"\u63A7\u5236\u53F0",sections:["sec-live-feed"],showKpi:!0},viewer:{title:"\u5F48\u5E55\u6A23\u5F0F",sections:["sec-themes","sec-viewer-config-defaults","sec-viewer-theme","sec-viewer-config-limits"]},history:{title:"\u7D00\u9304\u8207\u532F\u51FA",sections:["sec-sessions-overview","sec-search-overview","sec-audit-overview","sec-audience-overview"]},polls:{title:"\u6295\u7968",sections:["sec-polls"]},widgets:{title:"\u5C0F\u5DE5\u5177",sections:["sec-widgets"]},assets:{title:"\u7D20\u6750",sections:["sec-emojis","sec-stickers","sec-sounds","sec-fonts"]},moderation:{title:"\u5BE9\u6838",sections:["sec-modqueue","sec-modbans-overview","sec-blacklist","sec-ratelimit","sec-fingerprints"]},effects:{title:"\u52D5\u756B\u6548\u679C",sections:["sec-effects","sec-effects-mgmt"]},system:{title:"\u7CFB\u7D71",sections:["sec-system-overview","admin-security-v2-page","admin-backup-v2-page","sec-timeline-export","sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler","sec-firetoken-overview","sec-wcag-overview","sec-about-overview"]},notifications:{title:"\u901A\u77E5",sections:[]},audience:{title:"\u89C0\u773E",sections:["sec-audience-overview"]},events:{title:"\u7CFB\u7D71\u4E8B\u4EF6",sections:["sec-events"]},about:{title:"\u95DC\u65BC",sections:["sec-about-overview"]},setup:{title:"\u8A2D\u5B9A\u7CBE\u9748",sections:[]},"poll-deepdive":{title:"\u6295\u7968\u6DF1\u5EA6\u5206\u6790",sections:["sec-poll-deepdive-overview"]},overlay:{title:"\u986F\u793A\u5C64",sections:["admin-broadcast-v2-page","sec-overlay-layout"]},sessions:{title:"\u5834\u6B21",sections:["sec-sessions-overview"]},"session-detail":{title:"\u5834\u6B21\u8A73\u60C5",sections:["sec-session-detail-overview"]},search:{title:"\u641C\u5C0B",sections:["sec-search-overview"]},wcag:{title:"WCAG \u5C0D\u6BD4\u5EA6",sections:["sec-wcag-overview"]},"onboarding-tour":{title:"\u65B0\u624B\u5C0E\u89BD",sections:[]}};window.ADMIN_ROUTES=c;let v={_key:B=>"admin:tab:"+B,get(B){try{return sessionStorage.getItem(this._key(B))||null}catch{return null}},set(B,M){try{M?sessionStorage.setItem(this._key(B),M):sessionStorage.removeItem(this._key(B))}catch{}}};function p(B){let M=(B||"").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);return M?{nav:M[1],tab:M[2]||null}:null}function _(B,M){return M?"#/"+B+"/"+M:"#/"+B}function F(B,M){let T=c[B]?B:"live";T!==B&&(M=null);let P=window.AdminTabs,D=P?.hasTabsFor?.(T)?P.resolveActiveTab(T,M):null,E=P?.foldFor?P.foldFor(T,M):null;return{route:T,tab:D,fold:E?M:null,foldSection:E?E.section:null}}window.AdminRouter=window.AdminRouter||{},Object.assign(window.AdminRouter,{tabMemory:v,parseHash:p,buildHash:_,resolveRoute:F,resolve(B){let M=p(B);return M?F(M.nav,M.tab):null}})})()});var lt=we(()=>{(function(){"use strict";let c=window.ADMIN_ROUTES,v=window.AdminRouter.parseHash,p=window.AdminRouter.buildHash,_=window.AdminRouter.resolveRoute,F=null,B=null,M={moderation:{containerId:"moderation-grid",orderedIds:["sec-live-feed","sec-modqueue","sec-modbans-overview","sec-blacklist","sec-polls","sec-security","sec-ws-auth"]},assets:{containerId:"assets-grid",orderedIds:["sec-emojis","sec-stickers","sec-sounds","sec-widgets"]}};function T(){Object.values(M).forEach(D=>{let E=document.getElementById(D.containerId);E&&D.orderedIds.forEach(y=>{let g=document.getElementById(y);g&&g.parentElement!==E&&E.appendChild(g)})})}function P(){let D=document.querySelector(".admin-dash-grid");if(!D)return;let E="live",y=null;function g(h){return M.moderation.orderedIds.indexOf(h)!==-1?"moderation-grid":M.assets.orderedIds.indexOf(h)!==-1?"assets-grid":"settings-grid"}function R(){let h=D.querySelector("[data-route-title]")?.textContent?.trim().replace(/\s+/g," "),o=D.querySelector("[data-route-note]"),e=D.querySelector("[data-route-action]"),t=e?Array.prototype.slice.call(e.children):[],n=H=>H.querySelector(".admin-ui-page-actions")||t.find(G=>G._adminHomeHead===H)||null,f=(H,G)=>{e&&(t.forEach(k=>{k!==H&&(k._adminHomeHead?k._adminHomeHead.appendChild(k):k.remove())}),H&&H.parentNode!==e&&(H._adminHomeHead=G,e.appendChild(H)))};if(!h){f(null,null);return}let I=!!(window.AdminTabs&&window.AdminTabs.hasTabsFor&&window.AdminTabs.hasTabsFor(E)),C=Array.prototype.slice.call(D.querySelectorAll(".admin-ui-page-head"));C.forEach(H=>H.classList.remove("is-merged-into-topbar"));let b=(c[E]?.title||"").trim().replace(/\s+/g," "),L=null,O=null,Y=null;if(C.forEach(H=>{let G=H.querySelector(".admin-ui-page-title"),k=G&&G.textContent.trim().replace(/\s+/g," ");if(k&&(I||k===h||k===b)){if(H.offsetParent!==null){L===null&&(L=H.querySelector(".admin-ui-page-note")?.innerHTML||"");let K=n(H);K&&!O&&(O=K,Y=H)}H.classList.add("is-merged-into-topbar")}}),f(O,Y),o){let H=L||"";o.innerHTML!==H&&(o.innerHTML=H),o.toggleAttribute("hidden",!L)}}function $(){let h=c[E],o=new Set((h.sections||[]).map(g)),e=t=>Array.from(t.children).some(n=>getComputedStyle(n).display!=="none");D.querySelectorAll(".admin-route-sections").forEach(t=>{if(!o.has(t.id)){t.style.display="none";return}t.style.display="",t.style.display=e(t)?"":"none"})}let A=()=>{let h=c[E],o=new Set(h.sections);D.querySelectorAll('[id^="sec-"]').forEach(e=>{e.id&&(e.style.display=o.has(e.id)?"":"none")}),y&&window.AdminTabs?.hasTabsFor?.(E)&&window.AdminTabs.applyTabSectionVisibility(E,y,D),$(),R()},x=null,q=null;function S(){let h=q&&document.getElementById(q);!h||!h.getClientRects().length||(q=null,h.tagName==="DETAILS"&&(h.open=!0),h.scrollIntoView({block:"start"}))}function m(h){let o=window.location.hash||"",e=o.indexOf("?");if(e===-1)return"";let t=v(o);if(!t)return"";let n=_(t.nav,t.tab);return n.route===h.route&&(n.tab||null)===(h.tab||null)&&(n.fold||null)===(h.fold||null)?o.slice(e):""}let l=(h,o)=>{let e=_(h,o);E=e.route,D.dataset.activeRoute=E;let t=e.tab,n=(e.fold?p(E,e.fold):p(E,t))+m(e);if(window.location.hash!==n){try{history.replaceState(null,"",n)}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}let f=c[E];Array.from(D.querySelectorAll(".admin-dash-nav-row[data-route]")).forEach(H=>{let G=H.dataset.route===E;H.classList.toggle("is-active",G),H.setAttribute("aria-selected",G?"true":"false")});let C=D.querySelector("[data-route-title]");var b=window.ServerI18n?window.ServerI18n.t.bind(window.ServerI18n):function(H){return H},L="adminRouteTitle_"+E,O=b(L);C&&(C.textContent=O!==L?O:f.title);let Y=E==="live";D.querySelectorAll('[data-route-view="dashboard"]').forEach(H=>{H.style.display=Y?"":"none"}),y=t,t&&window.AdminRouter?.tabMemory?.set?.(E,t),D.dataset.activeLeaf=t||E,document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:E,leaf:t}})),A(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:E,leaf:t}})),$(),R(),w(E,t),e.fold!==x&&(x=e.fold,q=e.foldSection),S();try{history.replaceState(null,"",n)}catch{}};function w(h,o){let e=D.querySelector("[data-admin-tabs-host]");if(!e){let n=D.querySelector(".admin-dash-topbar");if(!n)return;e=document.createElement("div"),e.dataset.adminTabsHost="",n.insertAdjacentElement("afterend",e)}let t=e.contains(document.activeElement);if(e.innerHTML="",window.AdminTabs?.hasTabsFor?.(h)&&o){e.hidden=!1;let n=window.AdminTabs.renderTabStrip(h,o,{onSelect:f=>l(h,f)});if(n){e.appendChild(n);let f=n.querySelector('[aria-selected="true"]');if(f){t&&f.focus({preventScroll:!0});let I=f.getBoundingClientRect(),C=n.getBoundingClientRect();(I.right>C.right||I.left<C.left)&&(n.scrollLeft+=I.left-C.left-(C.width-I.width)/2)}}e.classList.remove("admin-tabs-host--accordion");return}e.classList.remove("admin-tabs-host--accordion"),e.hidden=!0}B&&window.removeEventListener("hashchange",B),B=()=>{if(!D.isConnected)return;let h=v(window.location.hash);h&&l(h.nav,h.tab)},window.addEventListener("hashchange",B),D.querySelectorAll("[data-route]").forEach(h=>{h.addEventListener("click",o=>{o.preventDefault(),l(h.dataset.route)})});let d=v(window.location.hash);l(d?.nav||"live",d?.tab||null),window._adminNavigateTo=()=>l(E,x||y);let i=!1,a=0,s=0;function r(){if(i)return;i=!0;let h=()=>{i&&(i=!1,a&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(a),clearTimeout(s),a=0,s=0,D.isConnected&&(A(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:E,leaf:y}})),S()))};typeof requestAnimationFrame=="function"&&document.visibilityState!=="hidden"?(a=requestAnimationFrame(h),s=setTimeout(h,100)):s=setTimeout(h,0)}let u=D.querySelector(".admin-dash-main");u&&typeof MutationObserver=="function"&&(F?.disconnect(),F=new MutationObserver(h=>{let o=h.some(({target:e})=>e.matches(".admin-route-sections"));o&&T(),(o||h.some(({target:e})=>e.closest(".admin-ui-page-head")||e.parentElement?.matches(".admin-route-sections")))&&r()}),F.observe(u,{childList:!0,subtree:!0}),r())}window.addEventListener("beforeunload",()=>{F&&(F.disconnect(),F=null)}),Object.assign(window.AdminRouter,{init:P,syncSectionLayout:T})})()});var dt=we(()=>{(function(c,v){"use strict";let p="data-quick-action-host",_="admin-quick-action-bar";function F(D){if(D?.host instanceof HTMLElement)return D.host;let E=v.querySelector(".admin-dash-main");if(!E)return v.body;let y=E.querySelector(`[${p}]`);if(!y){y=v.createElement("div"),y.setAttribute(p,"");let g=E.querySelector(".admin-dash-topbar"),$=E.querySelector("[data-admin-tabs-host]")||g;$&&$.parentNode?$.insertAdjacentElement("afterend",y):E.prepend(y)}return y}function B(D,E){typeof c.showToast=="function"&&c.showToast(D,E!==!1)}function M({label:D,undoLabel:E,onUndo:y,windowMs:g}){let R=F(),$=R.querySelector("."+_);$&&$.remove();let A=v.createElement("div");A.className=_,A.setAttribute("role","status"),A.setAttribute("aria-live","polite");let x=v.createElement("span");x.className=_+"-text",x.textContent="\u2713 "+D,A.appendChild(x);let q=v.createElement("button");q.type="button",q.className=_+"-undo",q.textContent="\u21B6 "+(E||ServerI18n.t("qaUndoLabel")),A.appendChild(q);let S=()=>{A.classList.add("is-leaving"),setTimeout(()=>A.remove(),200)},m=setTimeout(S,g||5e3);return q.addEventListener("click",async()=>{clearTimeout(m),q.disabled=!0,q.textContent=ServerI18n.t("qaUndoing");try{await y(),B(ServerI18n.t("qaUndone"),!0)}catch(l){B(ServerI18n.t("qaUndoFailed",{msg:l?.message||String(l)}),!1)}finally{S()}}),R.appendChild(A),requestAnimationFrame(()=>A.classList.add("is-entering")),A}function T(D){if(!D||typeof D!="object")return;let E=D.label||ServerI18n.t("qaDone");D.toast!==!1&&B(E,!0),D.undo&&typeof D.undo.run=="function"&&M({label:E,undoLabel:D.undo.label,onUndo:D.undo.run,windowMs:D.undo.window})}function P(){v.querySelectorAll("."+_).forEach(D=>D.remove())}c.AdminQuickAction={fire:T,dismissAll:P}})(window,document)});var ct=we(()=>{(function(){"use strict";let c="admin-hud-modal-root",v=null,p=null,_='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function F(){let P=document.getElementById(c);return P?Array.prototype.slice.call(P.querySelectorAll(_)).filter(D=>D.offsetParent!==null||D===document.activeElement):[]}function B(P){let D=document.getElementById(c);if(D&&D.remove(),v&&(v(P),v=null),document.removeEventListener("keydown",M),p&&typeof p.focus=="function")try{p.focus()}catch{}p=null}function M(P){if(P.key==="Escape"){P.preventDefault(),B(!1);return}if(P.key==="Tab"){let D=F();if(!D.length){P.preventDefault();return}let E=D[0],y=D[D.length-1],g=document.activeElement;P.shiftKey?(g===E||!D.includes(g))&&(P.preventDefault(),y.focus()):(g===y||!D.includes(g))&&(P.preventDefault(),E.focus())}}function T(P){return new Promise(D=>{v&&B(!1),v=D,p=document.activeElement;let{icon:E="\u26A0",title:y=ServerI18n.t("hudConfirmTitle"),subtitle:g="",severity:R="warn",body:$="",titleText:A,bodyText:x,confirmLabel:q=ServerI18n.t("hudConfirmLabel"),cancelLabel:S=ServerI18n.t("cancel"),width:m=480}=P||{},l=document.createElement("div");l.id=c,l.className=`admin-hud-modal admin-hud-modal--${R}`,l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-labelledby","admin-hud-modal-title");let w=g?`<div class="admin-hud-modal__subtitle">${g}</div>`:"",d=typeof $=="string"?$:"",i=typeof $!="string"&&$&&$.nodeType;if(l.innerHTML=`
        <div class="admin-hud-modal__backdrop" data-modal-action="cancel"></div>
        <div class="admin-hud-modal__panel" style="width:${m}px;max-width:calc(100% - 32px)">
          <div class="admin-hud-modal__head">
            <span class="admin-hud-modal__icon">${E}</span>
            <div>
              <div class="admin-hud-modal__title" id="admin-hud-modal-title">${y}</div>
              ${w}
            </div>
          </div>
          <div class="admin-hud-modal__body" data-modal-body>${d}</div>
          <div class="admin-hud-modal__foot">
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--cancel" data-modal-action="cancel">${S}</button>
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--confirm" data-modal-action="confirm">${q}</button>
          </div>
        </div>`,A!=null){let s=l.querySelector(".admin-hud-modal__title");s&&(s.textContent=String(A))}if(x!=null){let s=l.querySelector("[data-modal-body]");s&&(s.textContent=String(x))}if(i){let s=l.querySelector("[data-modal-body]");s.innerHTML="",s.appendChild($)}l.addEventListener("click",function(s){let r=s.target.closest("[data-modal-action]");r&&(s.stopPropagation(),B(r.dataset.modalAction==="confirm"))}),document.body.appendChild(l),document.addEventListener("keydown",M);let a=R==="danger"?"cancel":"confirm";requestAnimationFrame(()=>{l.querySelector(`.admin-hud-modal__btn--${a}`)?.focus({focusVisible:!0})})})}window.HudConfirm={open:T}})()});var ut=we(()=>{(function(){"use strict";var c=8,v=30;function p(x,q){return window.ServerI18n?window.ServerI18n.t(x,q):x}function _(x,q){return x?x.length>q?x.slice(0,q)+"\u2026":x:""}function F(x){return p(x==="keyword"?"blockLabelKeyword":"blockLabelFingerprint")}function B(x,q){return x==="keyword"?_(q,v):q.slice(0,c)}async function M(x,q,S){if(!q)return{ok:!1,error:"empty-value"};try{var m={type:x==="keyword"?"keyword":"fingerprint",value:q};S&&(m.reason=S);var l=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m)});return l.ok?{ok:!0}:{ok:!1,error:"HTTP "+l.status}}catch(w){return{ok:!1,error:w&&w.message||"network"}}}async function T(x,q,S){if(!x)return{ok:!1,error:"empty-fingerprint"};var m=parseInt(q||0,10)||0;try{var l=await window.csrfFetch("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:x,duration_s:m,reason:S||"",kind:"ban"})});return l.ok?{ok:!0}:{ok:!1,error:"HTTP "+l.status}}catch(w){return{ok:!1,error:w&&w.message||"network"}}}async function P(x){if(!x)return{ok:!1,error:"empty-message-id"};try{var q=await window.csrfFetch("/admin/overlay/recall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:x})});return q.ok?{ok:!0}:{ok:!1,error:"HTTP "+q.status}}catch(S){return{ok:!1,error:S&&S.message||"network"}}}function D(x,q){return window.HudConfirm?window.HudConfirm.open({icon:"\u2298",title:p("lfBlockTitle"),subtitle:p("cfmSubBlockFuture"),severity:"danger",bodyText:p("blockConfirm").replace("{label}",F(x)).replace("{display}",B(x,q)),confirmLabel:p("lfBlockTitle")}):(window.showToast&&window.showToast(p("blockFailed"),!1),Promise.resolve(!1))}function E(x,q,S){window.showToast&&window.showToast(x?p(q,S||{}):p("blockFailed"),!!x)}async function y(x,q){if(!x||(q=q||{},!q.skipConfirm&&!await D("keyword",x)))return!1;var S=await M("keyword",x);return E(S.ok,"blockFallback",{label:F("keyword"),display:B("keyword",x)}),S.ok}async function g(x,q){if(!x||(q=q||{},!q.skipConfirm&&!await D("fingerprint",x)))return!1;var S=await M("fingerprint",x,q.reason);return E(S.ok,"blockFallback",{label:F("fingerprint"),display:B("fingerprint",x)}),S.ok}function R(x){var q=window.AdminUtils&&window.AdminUtils.escapeHtml;return q?q(x):String(x??"").replace(/[&<>"']/g,function(S){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[S]})}async function $(x){x=x||{};var q=x.fp;if(!q||q==="\u2014")return null;if(!window.HudConfirm)return window.showToast&&window.showToast(p("blockFailed"),!1),null;for(var S=x.nick||p("msgDrawerAnonymous"),m=0,l=0;l<q.length;l++)m=m*31+q.charCodeAt(l)&65535;m=m%360;var w=document.createElement("div");w.innerHTML='<div class="admin-bancfm-target"><span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 '+m+')">'+R(S.slice(0,2).toUpperCase())+'</span><div class="admin-bancfm-meta"><div class="nick">@'+R(S)+'</div><div class="fp">fp:'+R(q.slice(0,12))+"</div>"+(x.meta?'<div class="ip">'+R(x.meta)+"</div>":"")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+R(p("msgDrawerBanDurationLabel"))+'</div><div class="admin-bancfm-duration" role="radiogroup" aria-label="'+R(p("msgDrawerBanDurationLabel"))+'">'+[["3600","msgDrawerDurationHour1"],["86400","msgDrawerDurationHour24"],["604800","msgDrawerDurationDay7"],["0","msgDrawerPermanent"]].filter(function(s){return!x.permanentOnly||s[0]==="0"}).map(function(s){var r=s[0]==="0";return'<span class="admin-bancfm-dchip'+(r?" is-active":"")+'" role="radio" aria-checked="'+r+'" tabindex="0" data-ban-duration="'+s[0]+'">'+R(p(s[1]))+"</span>"}).join("")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+R(p("msgDrawerReasonLabel"))+'</div><input type="text" class="admin-bancfm-reason" data-ban-reason placeholder="'+R(p("msgDrawerReasonPlaceholder"))+'" maxlength="200" /></div><div class="admin-bancfm-warn">'+R(p("msgDrawerBanWarn"))+"</div>";function d(s){w.querySelectorAll(".admin-bancfm-dchip").forEach(function(r){r.classList.remove("is-active"),r.setAttribute("aria-checked","false")}),s.classList.add("is-active"),s.setAttribute("aria-checked","true")}w.addEventListener("click",function(s){var r=s.target.closest("[data-ban-duration]");r&&d(r)}),w.addEventListener("keydown",function(s){if(!(s.key!=="Enter"&&s.key!==" ")){var r=s.target.closest("[data-ban-duration]");r&&(s.preventDefault(),d(r))}});var i=await window.HudConfirm.open({icon:"\u2298",title:p("msgDrawerBanConfirmTitle"),subtitle:p("cfmSubBanConfirm"),severity:"danger",body:w,confirmLabel:p("msgDrawerConfirmBan"),cancelLabel:p("cancel"),width:480});if(!i)return null;var a=w.querySelector(".admin-bancfm-dchip.is-active");return{seconds:a&&parseInt(a.dataset.banDuration||"0",10)||0,label:a?a.textContent.trim():p("msgDrawerPermanent"),reason:((w.querySelector("[data-ban-reason]")||{}).value||"").trim()}}function A(x,q){return q.seconds>0?T(x,q.seconds,q.reason):M("fingerprint",x,q.reason)}window.AdminModeration={chooseFingerprintBan:$,applyFingerprintBan:A,callBlock:M,banFingerprint:T,recall:P,blockKeyword:y,blockFingerprint:g}})()});var mt=we(()=>{(function(){"use strict";function v(T){let P=document.createElement("div");return P.className="admin-skel-slow",P.hidden=!0,P.textContent=window.ServerI18n&&ServerI18n.t("skeletonSlowHint")||"\u9023\u7DDA\u8F03\u6162\u2026",T.appendChild(P),setTimeout(function(){P.isConnected&&(P.hidden=!1)},3e3),T}function p(T,P){let D=document.createElement("div");if(D.className="admin-skel "+(T||""),P)for(let E in P)D.style[E]=P[E];return D}function _({rows:T=8}={}){let P=document.createElement("div");P.className="admin-skel-card admin-skel-list";let D=document.createElement("div");D.className="admin-skel-list__head",[60,80,140,200,80].forEach(E=>{D.appendChild(p("admin-skel-bar",{width:E+"px",height:"10px"}))}),P.appendChild(D);for(let E=0;E<T;E++){let y=document.createElement("div");y.className="admin-skel-list__row",y.appendChild(p("admin-skel-circle",{width:"24px",height:"24px"}));let g=document.createElement("div");g.className="admin-skel-list__col",g.appendChild(p("admin-skel-bar",{width:50+E*13%40+"%",height:"10px"})),g.appendChild(p("admin-skel-bar",{width:30+E*7%30+"%",height:"8px"})),y.appendChild(g),y.appendChild(p("admin-skel-bar",{width:"60px",height:"10px"})),P.appendChild(y)}return v(P)}function F({cols:T=4}={}){let P=document.createElement("div");P.className="admin-skel-stats",P.style.gridTemplateColumns=`repeat(${T}, 1fr)`;for(let D=0;D<T;D++){let E=document.createElement("div");E.className="admin-skel-card admin-skel-tile",E.appendChild(p("admin-skel-bar",{width:"60px",height:"8px"})),E.appendChild(p("admin-skel-bar",{width:"80px",height:"28px"})),E.appendChild(p("admin-skel-bar",{width:"100%",height:"18px"})),E.appendChild(p("admin-skel-bar",{width:"90px",height:"8px"})),P.appendChild(E)}return v(P)}function B(){let T=document.createElement("div");T.className="admin-skel-card admin-skel-chart";let P=document.createElement("div");P.className="admin-skel-chart__head",P.appendChild(p("admin-skel-bar",{width:"120px",height:"10px"}));let D=document.createElement("span");D.style.flex="1",P.appendChild(D),P.appendChild(p("admin-skel-bar",{width:"80px",height:"10px"})),T.appendChild(P);let E=document.createElement("div");E.className="admin-skel-chart__body";let y=document.createElement("div");y.className="admin-skel-chart__y",[100,75,50,25,0].forEach(()=>y.appendChild(p("admin-skel-bar",{width:"24px",height:"6px"}))),E.appendChild(y);let g=document.createElement("div");return g.className="admin-skel-chart__bars",[38,55,22,70,48,33,62,45,78,28,52,41,67,31,58,49,73,36,51,64,29,47,56,39].forEach($=>g.appendChild(p("admin-skel-bar admin-skel-chart__bar",{height:$+"%"}))),E.appendChild(g),T.appendChild(E),v(T)}function M(T,P){let D={listRows:_,statsTiles:F,chart:B}[T];return D?D(P||{}).outerHTML:""}window.AdminSkeletons={listRows:_,statsTiles:F,chart:B,html:M}})()});var pt=we(()=>{(function(){"use strict";let c={cyan:"var(--color-ink-accent)",amber:"var(--color-ink-warning)",lime:"var(--color-ink-success)",crimson:"var(--color-ink-error)",textDim:"var(--color-text-muted)"},v={sessions:{icon:"\u25F7",titleKey:"emptySessionsTitle",descKey:"emptySessionsDesc",actionLabelKey:"emptySessionsAction",action:()=>{location.hash="#/overlay"},accent:c.cyan},polls:{icon:"\u22B7",titleKey:"emptyPollsTitle",descKey:"emptyPollsDesc",actionLabelKey:"emptyPollsAction",action:()=>{location.hash="#/polls"},accent:c.amber},audience:{icon:"\u25C9",titleKey:"emptyAudienceTitle",descKey:"emptyAudienceDesc",accent:c.lime},events:{icon:"\u2299",titleKey:"emptyEventsTitle",descKey:"emptyEventsDesc",accent:c.lime},messages:{icon:"\u2261",titleKey:"emptyMessagesTitle",descKey:"emptyMessagesDesc",accent:c.cyan},blacklist:{icon:"\u2298",titleKey:"emptyBlacklistTitle",descKey:"emptyBlacklistDesc",actionLabelKey:"emptyBlacklistAction",action:()=>{location.hash="#/moderation/blacklist"},accent:c.crimson},filters:{icon:"\u26A1",titleKey:"emptyFiltersTitle",descKey:"emptyFiltersDesc",actionLabelKey:"emptyFiltersAction",action:()=>{location.hash="#/moderation"},accent:c.amber},scheduler:{icon:"\u25F7",titleKey:"emptySchedulerTitle",descKey:"emptySchedulerDesc",actionLabelKey:"emptySchedulerAction",action:()=>{location.hash="#/system/scheduler"},accent:c.cyan}};function p(F){let{icon:B="\xB7",title:M="",desc:T="",accent:P=c.cyan,ctaAccent:D,actionLabel:E,action:y,extra:g}=F||{},R=document.createElement("div");R.className="admin-empty",R.dataset.empty="1",R.style.setProperty("--admin-empty-accent",P),D&&R.style.setProperty("--admin-empty-cta",D);let $=document.createElement("div");if($.className="admin-empty__icon",$.textContent=B,R.appendChild($),M){let A=document.createElement("div");A.className="admin-empty__title",A.textContent=M,R.appendChild(A)}if(T){let A=document.createElement("div");A.className="admin-empty__desc",A.textContent=T,R.appendChild(A)}if(E){let A=document.createElement("button");A.type="button",A.className="admin-empty__btn",A.textContent=E,typeof y=="function"&&A.addEventListener("click",y),R.appendChild(A)}if(g){let A=document.createElement("div");A.className="admin-empty__extra",typeof g=="string"?A.innerHTML=g:A.appendChild(g),R.appendChild(A)}return R}function _(F){let B=v[F];if(!B)return p({title:ServerI18n.t("emptyNoData"),desc:""});let M=Object.assign({},B,{title:B.titleKey?ServerI18n.t(B.titleKey):B.title,desc:B.descKey?ServerI18n.t(B.descKey):B.desc,actionLabel:B.actionLabelKey?ServerI18n.t(B.actionLabelKey):B.actionLabel});return p(M)}window.AdminEmpty={render:_,renderCustom:p,PRESETS:v}})()});var ft=we(()=>{(function(){"use strict";var c=8;function v(M){return M?String(M).slice(0,c):""}function p(M){if(!M||typeof M!="object")return{nickname:"",fp:"",ip:""};var T=M.fingerprint||M.fp||M.hash||"",P=M.clientIp||M.client_ip||M.ip||"",D=M.nickname||M.nick||"";return{nickname:String(D||""),fp:String(T||""),ip:String(P||"")}}function _(M){if(!M||!window.crypto||!window.crypto.subtle||!window.TextEncoder)return Promise.resolve(null);try{var T=new TextEncoder().encode(String(M));return window.crypto.subtle.digest("SHA-256",T).then(function(P){var D=Array.from(new Uint8Array(P));return D.map(function(E){return E.toString(16).padStart(2,"0")}).join("").slice(0,12)}).catch(function(){return null})}catch{return Promise.resolve(null)}}function F(M){if(location.hash!=="#/system")try{location.hash="#/system"}catch{}var T=document.getElementById("sec-fingerprints");if(T&&!T.open&&(T.open=!0),T)try{T.scrollIntoView({behavior:"smooth",block:"start"})}catch{}_(M).then(function(P){if(P)var D=0,E=setInterval(function(){D+=1;var y=document.querySelector('[data-fp-hash="'+P+'"]');if(y){clearInterval(E),y.classList.add("admin-identity-flash"),setTimeout(function(){y.classList.remove("admin-identity-flash")},2e3);try{y.scrollIntoView({behavior:"smooth",block:"center"})}catch{}}else D>12&&clearInterval(E)},250)})}function B(M){M=M||{};var T=M.nickname||"",P=M.fp||"",D=M.ip||"",E=!!M.compact,y=typeof M.onNicknameClick=="function"?M.onNicknameClick:null,g=typeof M.onFpClick=="function"?M.onFpClick:F,R=document.createElement("span");R.className="admin-identity-row";var $;if(y?($=document.createElement("button"),$.type="button",$.className="admin-identity-nick is-clickable",$.addEventListener("click",function(l){l.stopPropagation(),y(T)})):($=document.createElement("span"),$.className="admin-identity-nick"),T)$.textContent="@"+T;else{var A="guest";try{if(typeof ServerI18n<"u"&&ServerI18n.t){var x=ServerI18n.t("anonymousPlaceholder");x&&x!=="anonymousPlaceholder"&&(A=x)}}catch{}$.textContent="@"+A,$.classList.add("is-guest")}if(T&&($.title=T),R.appendChild($),P){var q;if(g?(q=document.createElement("button"),q.type="button",q.className="admin-identity-fp is-clickable",q.addEventListener("click",function(l){l.stopPropagation(),g(P)})):(q=document.createElement("span"),q.className="admin-identity-fp"),P==="new"){var S=document.createElement("span");S.className="admin-identity-dot",q.appendChild(S),q.appendChild(document.createTextNode("fp:new"))}else q.textContent="fp:"+v(P);q.title=P,R.appendChild(q)}if(D&&!E){var m=document.createElement("span");m.className="admin-identity-ip",m.textContent=D,m.title=D,R.appendChild(m)}return R}window.AdminIdentity={render:B,parse:p,focusFingerprint:F,hashFp:_,FP_DISPLAY_LEN:c}})()});var vt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(n,f){return window.csrfFetch(n,f)}function p(n,f){return window.showToast(n,f)}let _="default",F=[],B={},M=null,T=!1,P="sec-themes";function D(){let n=f=>c(ServerI18n.t(f));return`
      <div id="${P}" class="admin-style-themes lg:col-span-2">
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
      </div>`}function E(){if(document.getElementById(P))return!1;let n=document.getElementById("settings-grid");return n?(n.insertAdjacentHTML("beforeend",D()),!0):!1}function y(){document.dispatchEvent(new CustomEvent("admin-themes-changed",{detail:{active:_}}))}function g(){let n=document.getElementById("themesList");n&&window.AdminSkeletons&&(n.innerHTML="",n.appendChild(window.AdminSkeletons.listRows({rows:4})))}async function R(n){n&&T||g();try{let f=await v("/admin/themes");if(!f.ok)return!1;let I=await f.json();return _=I.active||"default",F=I.themes||[],B=I.overrides||{},M=I.style_defaults||null,T=!0,w(F,_),a(),y(),!0}catch(f){return console.warn("[Themes] Failed to fetch themes:",f),!1}}async function $(n){let f;try{f=await v("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:n})})}catch{return{ok:!1,error:""}}return f.ok?(_=n,await R(!0)||(M=null,w(F,n),a(),y()),{ok:!0,error:""}):{ok:!1,error:(await f.json().catch(()=>({}))).error||""}}var A="guest";function x(n,f){var I=String(n||"").trim();return/^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\))$/.test(I)?I:f}function q(n){var f=String(n||"").trim(),I=f.match(/^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/);return I&&(f="#"+I[1]+I[1]+I[2]+I[2]+I[3]+I[3]),/^[0-9a-fA-F]{6}$/.test(f)&&(f="#"+f),/^#[0-9a-fA-F]{6}$/.test(f)?f.toLowerCase():null}function S(n){var f=B[n.name]||{},I=M&&M.Color&&M.Color.global;return q(f.color)||q(I)||"#ffffff"}function m(n){var f=n.styles||{},I=S(n),C=["color:"+I];if(f.textStroke){var b=Math.max(0,Math.min(6,Number(f.strokeWidth)||0));C.push("-webkit-text-stroke:"+b+"px "+x(f.strokeColor,"#000000")),C.push("paint-order:stroke fill")}if(f.textShadow){var L=Math.max(0,Math.min(40,Number(f.shadowBlur)||0));C.push("text-shadow:0 0 "+L+"px "+I)}var O=(B[n.name]||{}).font_family||M&&M.FontFamily&&M.FontFamily.global;return O&&/^[\w\s-]{1,40}$/.test(O)&&C.push("font-family:'"+O+"', var(--font-sans)"),n.font&&Number(n.font.weight)&&C.push("font-weight:"+Math.max(100,Math.min(900,Number(n.font.weight)))),C.join(";")}function l(n){var f=n.bg&&n.bg.gradient;return f&&/^linear-gradient\([^;"'<>]{1,200}\)$/.test(String(f).trim())?"background:"+String(f).trim():""}function w(n,f){let I=document.getElementById("themesList");if(I){if(I.innerHTML="",n.length===0){I.innerHTML='<span class="theme-pack-muted" style="padding:14px">'+ServerI18n.t("noThemesFound")+"</span>";return}n.forEach(C=>{let b=C.name===f,L=c(ServerI18n.t("theme_"+C.name)!=="theme_"+C.name?ServerI18n.t("theme_"+C.name):C.label||C.name),O=document.createElement("div");O.className=`theme-pack-card${b?" is-active":""}`,O.innerHTML=`
        <div class="theme-pack-name">${L}</div>
        <div class="theme-pack-sample" style="${c(l(C))}">
          <span class="theme-pack-sample-label">${ServerI18n.t("themesSampleLabel")}</span>
          <span class="theme-pack-sample-line" style="${c(m(C))}">
            <span class="theme-pack-sample-nick">${c(A)}</span>
            ${c(ServerI18n.t("viewerPreviewSample"))}
          </span>
        </div>
        <div class="theme-pack-actions">
          ${C.custom?`<button class="admin-ui-action theme-delete-btn" data-theme="${c(C.name)}">${ServerI18n.t("themesDeleteBtn")}</button>`:""}
          ${b?'<span class="admin-ui-chip admin-theme-pack-status is-active">'+ServerI18n.t("themesActiveChip")+"</span>":`<button class="admin-ui-action is-primary admin-theme-pack-action theme-activate-btn" data-theme="${c(C.name)}">${ServerI18n.t("themesActivateBtn")}</button>`}
        </div>
      `,I.appendChild(O)}),I.querySelectorAll(".theme-delete-btn").forEach(C=>{C.addEventListener("click",async()=>{let b=C.dataset.theme;if(await window.HudConfirm.open({title:ServerI18n.t("themesDeleteBtn"),severity:"danger",body:ServerI18n.t("themesDeleteConfirm"),confirmLabel:ServerI18n.t("themesDeleteBtn"),cancelLabel:ServerI18n.t("cancel")}))try{let O=await v("/admin/themes/"+encodeURIComponent(b),{method:"DELETE"});if(!O.ok)throw new Error("HTTP "+O.status);p(ServerI18n.t("themeDeleted"),!0),R()}catch{p(ServerI18n.t("themesDeleteFailed"),!1)}})}),I.querySelectorAll(".theme-activate-btn").forEach(C=>{C.addEventListener("click",async()=>{let b=await $(C.dataset.theme);b.ok?p(ServerI18n.t("themeActivated"),!0):p(b.error||ServerI18n.t("setThemeFailed"),!1)})})}}function d(){return F.find(n=>n.name===_)||null}function i(n,f){let I=B[_]||{};if(I[n])return I[n];let C=f&&f.styles||{};return n==="stroke"?C.textStroke?Number(C.strokeWidth)>=3?"thick":"thin":"none":C.textShadow?Number(C.shadowBlur)>=10?"strong":"soft":"none"}function a(){let n=document.getElementById("themeDetail"),f=document.getElementById("themeDetailLabel");if(!n||!f)return;let I=d();if(!I)return;let C=ServerI18n.t("theme_"+I.name)!=="theme_"+I.name?ServerI18n.t("theme_"+I.name):I.label||I.name;f.textContent=ServerI18n.t("themeDetailGroup",{name:C});let b=B[_]||{},L=n.querySelector('[data-theme-ov="color"]');L&&(L.value=q(b.color)||S(I));let O=n.querySelector('[data-theme-ov-clear="color"]');O&&(O.hidden=!b.color),r(),u(I)}var s=[];function r(){let n=document.getElementById("themeOvFont");if(!n)return;let I=(B[_]||{}).font_family||"";n.innerHTML=`<option value="">${c(ServerI18n.t("themeDetailFontInherit"))}</option>`+s.map(C=>{let b=String(C.name||C);return`<option value="${c(b)}"${b===I?" selected":""}>${c(b)}</option>`}).join("")}function u(n){let f=document.querySelector("[data-theme-preview-line]");f&&f.setAttribute("style",m(n))}async function h(n){try{let f=await v("/admin/themes/"+encodeURIComponent(_)+"/overrides",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!f.ok)throw new Error("HTTP "+f.status);p(ServerI18n.t("themeDetailSaved"),!0),await R(!0)}catch{p(ServerI18n.t("themeDetailSaveFailed"),!1)}}function o(){let n=document.getElementById("themeDetail");n&&(n.addEventListener("change",f=>{let I=f.target.closest("[data-theme-ov]");I&&h({[I.getAttribute("data-theme-ov")]:I.value})}),n.addEventListener("click",f=>{let I=f.target.closest("[data-theme-ov-clear]");I&&h({[I.getAttribute("data-theme-ov-clear")]:""})}))}function e(){let n=document.getElementById("themeNewBtn");n&&n.addEventListener("click",async()=>{let f=window.prompt(ServerI18n.t("themesNewPrompt"),"");if(!(!f||!f.trim()))try{let I=await v("/admin/themes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:f.trim(),base:_})});if(!I.ok)throw new Error("HTTP "+I.status);p(ServerI18n.t("themeCreated"),!0),R()}catch{p(ServerI18n.t("themesNewFailed"),!1)}})}function t(){let n=E();if(R(),!n)return;o(),e();let f=document.getElementById("themeReloadBtn");f&&f.addEventListener("click",async()=>{try{(await v("/admin/themes/reload",{method:"POST",headers:{"Content-Type":"application/json"}})).ok?(p(ServerI18n.t("themesReloaded")),R()):p(ServerI18n.t("themesReloadFailed"),!1)}catch{p(ServerI18n.t("themesReloadFailed"),!1)}})}window.AdminThemes={init:t,setFontOptions(n){s=n,r()},segOf(n){let f=d();return T&&f?i(n,f):null},activeStyles(){let n=d();return n&&n.styles||{}},styleDefaults(){return M},activate:$,refresh(){return R(!0)},setSeg(n,f){return n!=="stroke"&&n!=="shadow"?Promise.resolve():h({[n]:f})}}})()});var ht=we(()=>{(function(){"use strict";function c(k,N){return window.csrfFetch(k,N)}function v(k,N){return window.showToast(k,N)}var p=window.ServerI18n;function _(k,N){return window.AdminUtils.styleTag(k,N)}let F=null;function B(){let k=document.getElementById("effectEditModal");return k?Array.from(k.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(N=>!N.hasAttribute("disabled")&&N.getAttribute("aria-hidden")!=="true"):[]}function M(k){let N=document.getElementById("effectEditModal");if(!N||N.classList.contains("hidden"))return;if(k.key==="Escape"){k.preventDefault(),T();return}if(k.key!=="Tab")return;let K=B();if(K.length===0){k.preventDefault();return}let U=K[0],W=K[K.length-1],ie=document.activeElement;k.shiftKey&&ie===U?(k.preventDefault(),W.focus()):!k.shiftKey&&ie===W&&(k.preventDefault(),U.focus())}function T(){let k=document.getElementById("effectEditModal");k&&(k.classList.add("hidden"),k.classList.remove("flex"),k.removeEventListener("keydown",M),F&&(F.focus(),F=null))}let P={blink:"dme-blink 0.6s step-start infinite",bounce:"dme-bounce 0.6s ease-in-out infinite",glow:"dme-glow-medium 1.2s ease-in-out infinite",rainbow:"dme-rainbow 2s linear infinite",shake:"dme-shake 0.25s ease-in-out infinite",spin:"dme-spin 1.5s linear infinite normal",wave:"dme-wave 0.5s ease-in-out infinite",zoom:"dme-zoom 0.8s ease-in-out infinite"};window.AdminEffectsMeta={isBuiltin:function(k){return!!P[k]}};let D=new Map,E=new Map;function y(k){if(!k||!k.styleId||!k.keyframes)return;let N="dme-user-"+k.styleId;if(document.getElementById(N))return;let K=document.createElement("style");K.id=N,K.textContent=k.keyframes,document.head.appendChild(K)}async function g(k){if(D.has(k))return D.get(k);if(E.has(k))return E.get(k);let N=(async()=>{try{let K=await c(`/admin/effects/${encodeURIComponent(k)}/content`);if(!K.ok)throw new Error("content fetch failed");let U=await K.json(),W=U&&U.content||"";if(!W)throw new Error("empty content");let ie=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:W,params:{}})});if(!ie.ok)throw new Error("preview failed");let se=await ie.json();if(!se||!se.animation)throw new Error("no animation");return y(se),D.set(k,se),se}catch{return D.set(k,"failed"),null}finally{E.delete(k)}})();return E.set(k,N),N}function R(k,N){let K=k.querySelector(".effect-demo-text");if(!K)return;K.style.animation=N.animation||"",N.animationComposition&&(K.style.animationComposition=N.animationComposition),K.style.animationPlayState="paused";let U=A();U&&U.observe(k)}let $=null;function A(){return $||(typeof IntersectionObserver>"u"?null:($=new IntersectionObserver(k=>{k.forEach(N=>{let K=N.target.querySelector(".effect-demo-text");K&&(K.style.animationPlayState=N.intersectionRatio>=.5?"running":"paused")})},{threshold:[0,.5,1]}),$))}let x=null;function q(k){let N=document.getElementById("effectPreviewParams");if(!N)return{};let K;try{let W=k.split(`
`),ie=!1,se=0,de=null,ge=0,be={};for(let $e of W){let Le=$e.trimStart(),Q=$e.length-Le.length;if(Le.startsWith("params:")){ie=!0,se=Q;continue}if(!ie||Le===""||Le.startsWith("#"))continue;if(Q<=se&&!Le.startsWith("params:")){ie=!1;continue}let te=Le.match(/^([a-zA-Z0-9_]+):\s*$/);if(te&&Q===se+2){de=te[1],ge=Q,be[de]={};continue}if(de&&Q>ge){let le=Le.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);if(le){let ce=le[1],re=le[2].trim();if((re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),ce!=="options"){let pe=Number(re);be[de][ce]=isNaN(pe)?re:pe}}if(Le.startsWith("- value:")){be[de].options||(be[de].options=[]);let ce=Le.match(/^- value:\s*(.+)$/);if(ce){let re=ce[1].trim();(re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),be[de].options.push({value:re,label:re})}}if(Le.startsWith("label:")&&be[de].options&&be[de].options.length>0){let ce=Le.match(/^label:\s*(.+)$/);if(ce){let re=ce[1].trim();(re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),be[de].options[be[de].options.length-1].label=re}}}}K=be}catch{K={}}N.innerHTML="";let U={};for(let[W,ie]of Object.entries(K||{})){let se=ie.type||"float",de=document.createElement("div");de.className="flex flex-col gap-0.5";let ge=document.createElement("label");if(ge.className="font-mono",ge.style.cssText="font-size:0.65rem;color:var(--color-text-muted)",ge.textContent=`${W} (${se})`,de.appendChild(ge),se==="select"&&Array.isArray(ie.options)){let be=document.createElement("select");be.className="admin-ui-select",be.style.cssText="font-size:13px;padding:4px 8px",be.dataset.paramKey=W;for(let $e of ie.options){let Le=document.createElement("option");Le.value=$e.value,Le.textContent=$e.label||$e.value,$e.value===String(ie.default)&&(Le.selected=!0),be.appendChild(Le)}U[W]=String(ie.default||ie.options[0]&&ie.options[0].value||""),be.addEventListener("change",()=>{l()}),de.appendChild(be)}else{let be=ie.min!=null?ie.min:0,$e=ie.max!=null?ie.max:10,Le=ie.step!=null?ie.step:se==="int"?1:.1,Q=ie.default!=null?ie.default:be,te=document.createElement("div");te.className="flex items-center gap-2";let le=document.createElement("input");le.type="range",le.min=be,le.max=$e,le.step=Le,le.value=Q,le.dataset.paramKey=W,le.className="flex-1",le.style.accentColor="var(--color-primary)";let ce=document.createElement("span");ce.className="font-mono",ce.style.cssText="font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right",ce.textContent=String(Q),le.addEventListener("input",()=>{ce.textContent=le.value,l()}),te.appendChild(le),te.appendChild(ce),de.appendChild(te),U[W]=Q}N.appendChild(de)}return U}function S(){let k=document.getElementById("effectPreviewParams");if(!k)return{};let N={};return k.querySelectorAll("[data-param-key]").forEach(K=>{N[K.dataset.paramKey]=K.type==="range"?Number(K.value):K.value}),N}async function m(){let k=document.getElementById("effectEditModalTextarea"),N=document.getElementById("effectPreviewText"),K=document.getElementById("effectPreviewStyle"),U=document.getElementById("effectPreviewError");if(!k||!N||!K)return;let W=k.value;if(!W||W===p.t("effectLoadContent")||W===p.t("effectsNetworkError"))return;let ie=S();U?.classList.add("hidden");try{let se=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:W,params:ie})}),de=await se.json().catch(()=>({}));se.ok?(K.textContent=de.keyframes||"",N.style.animation=de.animation||"none",N.style.animationComposition=de.animationComposition||""):(N.style.animation="none",K.textContent="",U&&(U.textContent=de.error||p.t("previewFailed"),U.classList.remove("hidden")))}catch{N.style.animation="none",K.textContent="",U&&(U.textContent=p.t("effectsNetworkError"),U.classList.remove("hidden"))}}function l(){clearTimeout(x),x=setTimeout(()=>m(),500)}async function w(){document.getElementById("effectEditModal")||(document.body.insertAdjacentHTML("beforeend",`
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
      `),document.getElementById("effectEditModalClose").addEventListener("click",T),document.getElementById("effectEditModalCancel").addEventListener("click",T),document.getElementById("effectEditModal").addEventListener("click",W=>{W.target===W.currentTarget&&T()}),document.getElementById("effectEditModalTextarea").addEventListener("input",()=>{let W=document.getElementById("effectEditModalTextarea");W&&(q(W.value),l())}),document.getElementById("effectPreviewRefreshBtn").addEventListener("click",()=>{m()}),document.getElementById("effectEditModalSave").addEventListener("click",async()=>{let W=document.getElementById("effectEditModal"),ie=document.getElementById("effectEditModalTextarea"),se=document.getElementById("effectEditModalSave"),de=W?.dataset.effectName;if(!(!de||!ie)){se.disabled=!0;try{let ge=await c("/admin/effects/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:de,content:ie.value})}),be=await ge.json().catch(()=>({}));ge.ok?(v(be.message||p.t("effectSaveFallback"),!0),T(),await a()):v(be.error||p.t("saveFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}finally{se.disabled=!1}}})),await a(),document.getElementById("effectReloadBtn")?.addEventListener("click",async()=>{let W=document.getElementById("effectReloadBtn");W&&(W.disabled=!0);try{let ie=await c("/admin/effects/reload",{method:"POST"}),se=await ie.json().catch(()=>({}));ie.ok?(v(se.message||p.t("effectsReloadFallback")),await a()):v(se.error||p.t("reloadFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}finally{W&&(W.disabled=!1)}});async function k(W){if(!W)return;let ie=new FormData;ie.append("effectfile",W);try{let se=await c("/admin/effects/upload",{method:"POST",body:ie}),de=await se.json().catch(()=>({}));se.ok?(v(de.message||p.t("effectUploadFallback")),await a()):v(de.error||p.t("uploadFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}}let N=document.getElementById("effectUploadInput"),K=N&&!N.dataset.uploadWired;K&&(N.dataset.uploadWired="1"),(K?N:null)?.addEventListener("change",async W=>{await k(W.target.files?.[0]),W.target.value=""});let U=document.getElementById("sec-effects-mgmt");if(U){let W=0,ie=be=>{be.preventDefault(),W++,U.classList.add("is-drag")},se=be=>{be.preventDefault()},de=be=>{be.preventDefault(),W=Math.max(0,W-1),W===0&&U.classList.remove("is-drag")},ge=async be=>{be.preventDefault(),W=0,U.classList.remove("is-drag");let $e=be.dataTransfer?.files?.[0];if($e){if(!/\.(dme|dme\.zip)$/i.test($e.name)){v(p.t("fxToastBadExt"),!1);return}await k($e)}};U.addEventListener("dragenter",ie),U.addEventListener("dragover",se),U.addEventListener("dragleave",de),U.addEventListener("drop",ge)}}function d(k){let N=(k||"").toLowerCase();return N.startsWith("glow")||N.includes("neon")?"GLOW":N.startsWith("shake")?"SHAKE":N.startsWith("wave")||N.startsWith("spin")||N.startsWith("bounce")||N.startsWith("zoom")||N.startsWith("fire")||N.includes("motion")?"MOTION":N.startsWith("rainbow")||N.startsWith("blink")||N.includes("color")?"COLOR":N.startsWith("type")||N.includes("text")?"TEXT":"MISC"}let i={all:[],filter:"ALL",selected:null};async function a(){let k=document.getElementById("effectsList");if(k)try{let N=await c("/admin/effects");if(!N.ok){k.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+p.t("effectsLoadFailed")+"</span>";return}let K=await N.json();i.all=K.effects||[],s(),u()}catch{k.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+p.t("effectsNetworkError")+"</span>"}}function s(){let k=document.getElementById("effectsFilterRow");if(!k)return;let N={GLOW:0,MOTION:0,COLOR:0,SHAKE:0,TEXT:0,MISC:0};i.all.forEach(se=>{N[d(se.name)]+=1});let K=i.all.length,U=[["ALL",p.t("fxChipAll"),K],["GLOW",p.t("fxCatGlow"),N.GLOW],["MOTION",p.t("fxCatMotion"),N.MOTION],["COLOR",p.t("fxCatColor"),N.COLOR],["SHAKE",p.t("fxCatShake"),N.SHAKE],["TEXT",p.t("fxCatText"),N.TEXT]];N.MISC>0&&U.push(["MISC",p.t("fxCatMisc"),N.MISC]);let W=U.map(([se,de,ge])=>`<span class="hud-filter-chip ${i.filter===se?"is-active":""}" data-effect-filter="${se}">${de} ${ge}</span>`).join(""),ie=k.querySelector("[data-toolbar-spacer]");ie?(k.querySelectorAll("[data-effect-filter]").forEach(se=>se.remove()),ie.insertAdjacentHTML("beforebegin",W)):k.innerHTML=W,k.querySelectorAll("[data-effect-filter]").forEach(se=>{se.addEventListener("click",()=>{i.filter=se.dataset.effectFilter,s(),u()})})}function r(k){let N=(se,de)=>{let ge=document.querySelector(se);ge&&(ge.textContent=de==null?"\u2014":String(de))},K=k.length,U=k.filter(se=>se.enabled!==!1).length,W=new Set(k.map(se=>d(se.name))),ie=k.filter(se=>!P[se.name]).length;N("[data-eflib-total]",K),N("[data-eflib-active]",U),N("[data-eflib-cats]",W.size),N("[data-eflib-user]",ie)}function u(){let k=document.getElementById("effectsList");if(!k)return;let N=i.all;r(N);let K=i.filter==="ALL"?N:N.filter(U=>d(U.name)===i.filter);if(!K.length){k.innerHTML='<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">'+(N.length?p.t("fxNoFilterMatch"):p.t("noEffectsLoaded"))+"</span>";return}$&&$.disconnect(),k.innerHTML="",K.forEach(U=>{let W=d(U.name),ie=W==="GLOW"?"is-glow":W==="COLOR"?"is-color":W==="TEXT"?"is-text":"",se=P[U.name]||"",de=!!se,ge=document.createElement("div");ge.className="hud-effect-card"+(i.selected===U.name?" is-selected":""),ge.dataset.effectName=U.name,ge.title=[U.description,`file: ${U.filename}`].filter(Boolean).join(`
`);var be="effect_"+U.name;let $e=p.t(be)!==be?p.t(be):U.label||U.name,Le=de?"built-in":"user",Q=se?`animation:${se};animation-play-state:paused;`:"";if(ge.innerHTML=`
        <div class="hud-effect-card-preview effect-card-preview ${ie}"><span class="effect-demo-text" style="${Q}">ABC</span></div>
        <div>
          <div class="hud-effect-card-name">${h($e)}</div>
          <div class="hud-effect-card-meta">${h(p.t("fxCat"+W.charAt(0)+W.slice(1).toLowerCase())||W)} \xB7 ${h(Le)} \xB7 ${h(U.name)}</div>
        </div>
        <div class="hud-effect-card-actions">
          <span class="hud-effect-chip is-on" data-role="on">ON</span>
          <button type="button" class="admin-ui-action" data-role="fire">${p.t("effectBroadcastNow")}</button>
          <button type="button" class="admin-ui-action" data-role="edit">${p.t("lbEdit")}</button>
          <button type="button" class="admin-ui-action is-danger" data-role="delete" style="margin-left:auto">${p.t("lbDelete")}</button>
        </div>
      `,k.appendChild(ge),se){let re=A();re&&re.observe(ge)}else{let re=D.get(U.name);re&&re!=="failed"?(y(re),R(ge,re)):re!=="failed"&&g(U.name).then(pe=>{if(!pe)return;let ve=k.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(U.name)}"]`);ve&&R(ve,pe)})}ge.addEventListener("click",re=>{re.target.closest("[data-role]")||I(U)});let te=ge.querySelector('[data-role="fire"]');te.addEventListener("click",async()=>{if(!te.disabled){te.disabled=!0;try{let re=await c("/admin/effects/"+encodeURIComponent(U.name)+"/fire",{method:"POST"}),pe=await re.json();if(!re.ok||!pe.fired)throw new Error(pe.error||p.t("updateFailed"));v(p.t("effectBroadcastSent"),!0)}catch(re){v(re.message||p.t("effectsNetworkError"),!1)}finally{te.disabled=!1}}});let le=ge.querySelector('[data-role="edit"]'),ce=ge.querySelector('[data-role="delete"]');le.addEventListener("click",async()=>{let re=document.getElementById("effectEditModal"),pe=document.getElementById("effectEditModalTitle"),ve=document.getElementById("effectEditModalFile"),Ie=document.getElementById("effectEditModalTextarea"),Ae=document.getElementById("effectEditModalSave");if(!re)return;F=document.activeElement instanceof HTMLElement?document.activeElement:null,pe.textContent=U.label||U.name,ve.textContent=U.filename,Ie.value=p.t("effectLoadContent"),Ie.disabled=!0,Ae.disabled=!0,re.dataset.effectName=U.name,re.classList.remove("hidden"),re.classList.add("flex"),re.addEventListener("keydown",M),Ie.focus();let Me=document.getElementById("effectPreviewText"),De=document.getElementById("effectPreviewStyle"),Be=document.getElementById("effectPreviewError"),Ce=document.getElementById("effectPreviewParams");Me&&(Me.style.animation="none"),De&&(De.textContent=""),Be&&Be.classList.add("hidden"),Ce&&(Ce.innerHTML="");try{let X=await c(`/admin/effects/${encodeURIComponent(U.name)}/content`),ee=await X.json().catch(()=>({}));X.ok?(Ie.value=ee.content||"",Ie.disabled=!1,Ae.disabled=!1,Ie.focus(),q(Ie.value),m()):(Ie.value=ee.error||p.t("effectLoadContentFailed"),v(ee.error||p.t("effectLoadContentFailed"),!1))}catch{Ie.value=p.t("effectsNetworkError"),v(p.t("effectsNetworkError"),!1)}}),ce.addEventListener("click",async()=>{let re=U.label||U.name;if(await window.HudConfirm?.open({icon:"\u2297",title:p.t("fxDeleteTitle"),subtitle:p.t("cfmSubDeleteUndone"),severity:"danger",body:`
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${p.t("fxDeleteBody",{name:`<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${re}.dme</span>`})}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${p.t("fxDeleteWarn")}
                </div>`,confirmLabel:p.t("fxDeleteConfirm"),cancelLabel:p.t("cancel"),width:400}))try{let ve=await c("/admin/effects/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:U.name})}),Ie=await ve.json().catch(()=>({}));ve.ok?(v(Ie.message||p.t("effectDeleteFallback"),!0),await a()):v(Ie.error||p.t("deleteFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}})})}function h(k){return String(k??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function o(k){let N={name:"",label:"",description:"",params:[]};if(!k)return N;let K=k.split(`
`),U="top",W=null;for(let ie of K){let se=ie.replace(/\r$/,""),de=se.trimStart();if(!de||de.startsWith("#"))continue;let ge=se.length-de.length;if(ge===0){if(U="top",W&&(N.params.push(W),W=null),de==="params:"){U="params";continue}let be=de.match(/^([a-z_]+):\s*(.+)$/);be&&(be[1]==="name"?N.name=be[2].trim():be[1]==="label"?N.label=be[2].trim():be[1]==="description"&&(N.description=be[2].trim()));continue}if(!(U!=="params"&&U!=="param-fields"&&U!=="options")){if(ge===2&&(U==="params"||U==="param-fields"||U==="options")){W&&(N.params.push(W),W=null);let be=de.match(/^(\w+):$/);be&&(W={key:be[1]},U="param-fields");continue}if(ge===4&&U==="param-fields"&&W){let be=de.match(/^(\w+):\s*(.*)$/);if(be){let $e=be[1],Le=be[2].trim();$e==="label"?W.label=Le:$e==="type"?W.type=Le:$e==="default"?W.default=Le:$e==="min"?W.min=parseFloat(Le):$e==="max"?W.max=parseFloat(Le):$e==="step"?W.step=parseFloat(Le):$e==="options"&&(W.options=[],U="options")}continue}if(U==="options"&&W&&ge>=6){let be=de.match(/^-\s*value:\s*(.+)$/);be&&(W.options||(W.options=[]),W.options.push({value:be[1].trim(),label:be[1].trim()}));let $e=de.match(/^label:\s*(.+)$/);$e&&W.options&&W.options.length>0&&(W.options[W.options.length-1].label=$e[1].trim())}}}return W&&N.params.push(W),N}function e(k,N){let K=k.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms),U=K?K[1]:"",W=k.match(/^animation:\s*["']?(.+?)["']?\s*$/m),ie=W?W[1].trim():"";for(let se of N.params){let de=se.default!==void 0?se.default:"",ge=new RegExp(`\\{${se.key}\\}`,"g");U=U.replace(ge,de),ie=ie.replace(ge,de)}return{keyframes:U,animation:ie}}function t(k,N){if(k==="COLOR"){let K=N.find(U=>U.key==="duration");if(K&&K.default){let U=parseFloat(K.default);if(U<.25)return"crimson";if(U<.33)return"amber"}}if(k==="MOTION"){let K=N.find(U=>U.key==="height");if(K&&K.default){let U=parseFloat(K.default);if(U>30)return"crimson";if(U>24)return"amber"}}return"lime"}function n(k,N){return k==="COLOR"?N==="crimson"?p.t("fxHintFlashBlock"):N==="amber"?p.t("fxHintFlashWarn"):p.t("fxHintFlashOk"):N==="crimson"?p.t("fxHintAmpBlock"):N==="amber"?p.t("fxHintAmpWarn"):p.t("fxHintAmpOk")}function f(k,N){let K=o(N),{keyframes:U,animation:W}=e(N,K),ie=d(k.name),se=K.params.filter(ve=>ve.type!=="select"),de=K.params.filter(ve=>ve.type==="select"),ge=t(ie,K.params),be=ge==="crimson"?"BLOCK":ge==="amber"?"WARN":"OK",$e=n(ie,ge),Le="fx-anim-"+k.name.replace(/[^a-z0-9]/gi,"-"),Q=U&&W?_(Le,U):"",te=W?`animation:${W};animation-play-state:running;`:"",le=se.map(ve=>{let Ie=parseFloat(ve.default)||0,Ae=ve.min??0,Me=ve.max??100,De=Math.max(0,Math.min(100,(Ie-Ae)/(Me-Ae)*100)),Be=(ve.label||"").match(/\(([^)]+)\)$/),Ce=Be?Be[1]:"",X=ve.label||ve.key;return`<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${h(X)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${Ie}<span style="color:var(--color-text-muted);margin-left:2px">${h(Ce)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${De}%"></div>
          <div class="fx-slider-knob" style="left:${De}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${Ae}${h(Ce)}</span><span>${Me}${h(Ce)}</span>
        </div>
      </div>`}).join("")||`<span style="font-size:11px;color:var(--color-text-muted)">${p.t("fxNoNumericParams")}</span>`,ce=de.map(ve=>{let Ie=ve.options||[],Ae=String(ve.default||""),Me=Ie.map(De=>`<span class="fx-radio-btn${De.value===Ae||De.label===Ae?" is-active":""}">${h(De.label)}</span>`).join("");return`<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${h(ve.label||ve.key)}</div>
        <div class="fx-radio-group">${Me||"<span>\u2014</span>"}</div>
      </div>`}).join(""),re=["dark","light","photo"].map(ve=>{let Ie=ve==="light"?"#0F172A":"#ffffff";return`<div class="fx-preview-cell is-${ve}">
        <span class="fx-preview-bg-label">${ve.toUpperCase()}</span>
        <span class="fx-preview-text" style="${te}color:${Ie}">ABC</span>
      </div>`}).join(""),pe=`${Q}<div class="fx-param-body">
      <div>
        <div class="fx-section-head">${p.t("fxSectionParams")}</div>
        <div style="display:flex;flex-direction:column;gap:14px">${le}</div>
      </div>`;return ce&&(pe+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${p.t("fxSectionControls")}</div>
        <div style="display:flex;flex-direction:column;gap:12px">${ce}</div>
      </div>`),pe+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${p.t("uiLivePreview")}</div>
        <div class="fx-preview-3">${re}</div>
      </div>
      <div class="fx-warn-box${ge!=="lime"?" is-"+ge:""}">
        <span class="fx-warn-chip${ge!=="lime"?" is-"+ge:""}">${be}</span>
        <span class="fx-warn-text">${h($e)}</span>
      </div>
    </div>`,pe}async function I(k){i.selected=k.name;let N=document.getElementById("effectsInspector"),K=document.getElementById("effectsInspectorTitle"),U=document.getElementById("effectsInspectorKicker"),W=document.getElementById("effectsInspectorBody");if(N){document.getElementById("effectsInspectorReload")?.removeAttribute("disabled"),document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled"),K&&(K.textContent=k.label||k.name),U&&(U.textContent="LOADING"),W&&(W.className="hud-inspector-body",W.textContent="# "+p.t("fxYamlLoading")),document.querySelectorAll(".hud-effect-card").forEach(ie=>{ie.classList.toggle("is-selected",ie.dataset.effectName===k.name)});try{let ie=await c(`/admin/effects/${encodeURIComponent(k.name)}/content`),se=await ie.json().catch(()=>({}));if(ie.ok){let de=se.content||"";W&&(W.className="hud-inspector-body has-param-panel",W.innerHTML=f(k,de)),U&&(U.textContent=d(k.name))}else W&&(W.className="hud-inspector-body",W.textContent="# "+(se.error||p.t("effectLoadContentFailed"))),U&&(U.textContent="ERROR")}catch{W&&(W.className="hud-inspector-body",W.textContent="# "+p.t("effectsNetworkError")),U&&(U.textContent="NETWORK")}}}function C(){let k=document.getElementById("effectsInspectorReload"),N=document.getElementById("effectsInspectorEdit");k?.addEventListener("click",async()=>{if(!i.selected){v(p.t("fxSelectFirst"),!1);return}let K=i.all.find(U=>U.name===i.selected);K&&await I(K)}),N?.addEventListener("click",()=>{if(!i.selected){v(p.t("fxSelectFirst"),!1);return}document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(i.selected)}"]`)?.querySelector('[data-role="edit"]')?.click()})}new MutationObserver(()=>{document.getElementById("effectsInspector")&&!document.getElementById("effectsInspector").dataset.wired&&(document.getElementById("effectsInspector").dataset.wired="1",C())}).observe(document.body,{childList:!0,subtree:!0});function L(k){let N=K=>p.t(K);return`
      <div id="sec-effects" class="admin-ui-group admin-master-toggle admin-master-toggle--slim lg:col-span-2">
        <div class="admin-ui-group-row is-tall admin-master-toggle__row">
          <span class="lbl">${N("effectsSetting")}
            <span class="sub admin-master-toggle__state" data-on="${k}">${N(k?"effectsEnabledMsg":"effectsDisabledMsg")}</span>
          </span>
          <span class="admin-master-toggle__spacer"></span>
          <div class="relative inline-block w-12 align-middle select-none transition duration-200 ease-in flex-shrink-0">
            <input type="checkbox" name="Effects" id="toggle-Effects" role="switch" aria-checked="${k}" aria-label="${N("effectsSetting")}" class="toggle-checkbox absolute block w-7 h-7 rounded-full bg-white border-4 appearance-none cursor-pointer" ${k?"checked":""} />
            <label for="toggle-Effects" class="toggle-label block overflow-hidden h-7 rounded-full cursor-pointer" style="background:var(--color-bg-elevated)"></label>
          </div>
        </div>
      </div>`}function O(){let k=N=>p.t(N);return`
      <div id="sec-effects-mgmt" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${k("adminRouteTitle_effects")}</h2>
          <p class="admin-ui-page-note">${k("fxPageNote")}</p>
          <div class="admin-ui-page-actions">
            <span class="admin-ui-summary"><span data-eflib-active>\u2014</span> / <span data-eflib-total>\u2014</span> ${k("fxOpenToAudience")}</span>
            <span hidden data-eflib-cats>\u2014</span><span hidden data-eflib-user>\u2014</span>
          </div>
        </div>
        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:16px">
            <div class="hud-filter-row admin-effects-toolbar" id="effectsFilterRow">
              <span class="hud-filter-chip is-active" data-effect-filter="ALL">${k("fxChipAll")} \u2014</span>
              <span class="admin-effects-toolbar__spacer" data-toolbar-spacer></span>
              <label for="effectUploadInput" class="admin-ui-action is-primary admin-effects-action admin-effects-upload-btn" title="${k("fxUploadTitle")}">${k("fxUploadBtn")}</label>
              <input type="file" id="effectUploadInput" accept=".dme" class="hidden">
              <button id="effectReloadBtn" class="admin-ui-action admin-effects-action" type="button">${k("reload")}</button>
            </div>
            <div id="effectsList" class="hud-effects-grid">
              <span class="text-xs" style="color:var(--admin-text-dim);grid-column:1 / -1">${k("loadingEffectsAdmin")}</span>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:14px;position:sticky;top:0">
            <div class="hud-inspector" id="effectsInspector">
              <div class="hud-inspector-head">
                <span id="effectsInspectorTitle" style="font-size:13px;font-weight:600;color:var(--color-text-strong)">\u2014</span>
              </div>
              <pre class="hud-inspector-body" id="effectsInspectorBody"># ${k("fxYamlIdle")}</pre>
              <div class="hud-inspector-foot">
                <button type="button" class="admin-ui-action admin-effects-inspector-action" id="effectsInspectorReload" style="flex:1" disabled>${k("uiReload")}</button>
                <button type="button" class="admin-ui-action is-primary admin-effects-inspector-action" id="effectsInspectorEdit" style="flex:1" disabled>${k("lbEdit")}</button>
              </div>
            </div>

            <div class="admin-ui-group admin-eflib-card">
              <div class="admin-eflib-label">${k("fxStackingRulesLabel")}</div>
              <ul class="admin-eflib-rules">
                <li>\xB7 ${k("fxStackSameType")}</li>
                <li>\xB7 ${k("fxStackCrossType")}</li>
                <li>\xB7 ${k("fxStackViewerPick")}</li>
                <li>\xB7 ${k("fxStackPriority")}</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>`}function Y(k,N){k.checked=N,k.setAttribute("aria-checked",String(N));let K=document.querySelector("#sec-effects .admin-master-toggle__state");K&&(K.dataset.on=String(N),K.textContent=p.t(N?"effectsEnabledMsg":"effectsDisabledMsg"))}function H(k){let N=document.getElementById("toggle-Effects");N&&N.addEventListener("change",async()=>{let K=N.checked,U=p.t("settingsUpdated");try{let W=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:"Effects",enabled:K})}),ie=await W.json().catch(()=>({}));if(!W.ok){Y(N,!K),window.showToast(ie.error||p.t("updateFailed"),!1);return}k&&(Array.isArray(k.Effects)||(k.Effects=[!1,"","",""]),k.Effects[0]=K),Y(N,K),window.showToast(U,!0)}catch(W){console.error("Effects toggle failed:",W),Y(N,!K),window.showToast(p.t("updateFailed"),!1)}})}function G(k,N){if(!k)return;let K=N&&N.Effects?N.Effects[0]!==!1:!0;k.insertAdjacentHTML("beforeend",L(K)),k.insertAdjacentHTML("beforeend",O()),H(N)}window.AdminEffects={init:w,renderPage:G}})()});var gt=we(()=>{(function(){"use strict";var c={};window.DanmuEvents={on:function(v,p){c[v]||(c[v]=[]),c[v].push(p)},off:function(v,p){c[v]=(c[v]||[]).filter(function(_){return _!==p})},emit:function(v,p){(c[v]||[]).forEach(function(_){_(p)})}}})()});var bt=we(()=>{(function(){"use strict";let c="sec-events",v="/admin/audit?limit=200",_=window.AdminUtils&&window.AdminUtils.escapeHtml||function(S){return String(S).replace(/[&<>"']/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]})},F={events:[],filterSev:"all",filterCat:"all",timer:0};function B(S){let m=(S.source||S.kind||"").toLowerCase(),l=(S.action||"").toLowerCase();return m.includes("plugin")||l.includes("plugin")?"plugin":m.includes("webhook")||l.includes("webhook")?"webhook":m.includes("rate")||l.includes("rate")||l.includes("limit")?"rate":m.includes("filter")||l.includes("filter")?"filter":m.includes("overlay")||l.includes("overlay")||m==="broadcast"?"overlay":m.includes("backup")||l.includes("backup")?"backup":m.includes("msg")||m==="messaging"?"msg":m.includes("ws")||m==="websocket"?"ws":"system"}let M=/(fail|error|revoke|ban|kill|denied|reject|oom)/i,T=/(warn|timeout|degraded|retry|slow|throttle|standby)/i;function P(S){let m=(S.action||S.kind||"").toLowerCase();return S.severity?S.severity:M.test(m)?"error":T.test(m)?"warn":"info"}function D(S){let m=S.source||"system",l=S.action||S.kind||"";return l?`${m.toUpperCase()}_${l.toUpperCase()}`:m.toUpperCase()}function E(S){if(!S)return"\u2014";let m=new Date(S*1e3),l=w=>String(w).padStart(2,"0");return`${l(m.getHours())}:${l(m.getMinutes())}:${l(m.getSeconds())}`}function y(S){if(S.message)return S.message;let m=S.meta||{},l=[];if(m.from&&m.to)l.push(`${m.from} \u2192 ${m.to}`);else if(m.text_preview)l.push(`"${m.text_preview.slice(0,60)}"`);else if(Object.keys(m).length){let w=Object.keys(m).slice(0,3);for(let d of w)l.push(`${d}=${JSON.stringify(m[d]).slice(0,30)}`)}return l.length?l.join(" \xB7 "):`${S.source||"system"}.${S.action||S.kind||"?"}`}function g(){return`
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
      </div>`}function R(){let S=document.querySelector("[data-ev-rows]");if(!S)return;let m=F.events,l=m.filter(i=>!(F.filterSev!=="all"&&P(i)!==F.filterSev||F.filterCat!=="all"&&B(i)!==F.filterCat));l.length===0?(S.innerHTML="",window.AdminEmpty?S.appendChild(window.AdminEmpty.render("events")):S.innerHTML='<div class="admin-ev-v4__empty">'+ServerI18n.t("evNoEvents")+"</div>"):S.innerHTML=l.map(i=>{let a=P(i);return`
          <div class="admin-ev-v4__row" data-sev="${a}">
            <span class="admin-ev-v4__cell admin-ev-v4__time">${_(E(i.ts))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__sev">
              <span class="admin-ev-v4__sev-dot" data-sev="${a}"></span>
            </span>
            <span class="admin-ev-v4__cell admin-ev-v4__type" data-sev="${a}">${_(D(i))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__actor">${_(i.actor||"system")}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__msg">${_(y(i))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__link"></span>
          </div>`}).join("");let w={all:m.length,info:0,warn:0,error:0};for(let i of m)w[P(i)]+=1;Object.keys(w).forEach(i=>{let a=document.querySelector(`[data-ev-cnt="${i}"]`);a&&(a.textContent=String(w[i]))});let d=document.querySelector("[data-ev-total]");d&&(d.textContent=`${l.length} / ${m.length}`)}async function $(){try{let S=await fetch(v,{credentials:"same-origin"});if(!S.ok)return;let m=await S.json();F.events=Array.isArray(m.events)?m.events:[],R()}catch{}}function A(){let S=document.getElementById(c);S&&S.addEventListener("click",m=>{let l=m.target.closest("[data-ev-sev]");if(l){S.querySelectorAll("[data-ev-sev]").forEach(i=>i.classList.toggle("is-active",i===l)),F.filterSev=l.dataset.evSev,R();return}let w=m.target.closest("[data-ev-cat]");if(w){S.querySelectorAll("[data-ev-cat]").forEach(i=>i.classList.toggle("is-active",i===w)),F.filterCat=w.dataset.evCat,R();return}let d=m.target.closest("[data-ev-action]");if(d){if(d.dataset.evAction==="refresh")$();else if(d.dataset.evAction==="export"){let i=new Blob([JSON.stringify(F.events,null,2)],{type:"application/json"}),a=URL.createObjectURL(i),s=document.createElement("a");s.href=a,s.download=`events-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"")}.json`,document.body.appendChild(s),s.click(),s.remove(),URL.revokeObjectURL(a),window.showToast?.(ServerI18n.t("evToastDownloaded"),!0)}}})}function x(){let S=document.querySelector(".admin-dash-grid"),m=document.getElementById(c);if(!m)return;let w=(S?.dataset.activeLeaf||(location.hash||"").replace("#/","")||"")==="events";m.style.display=w?"":"none",w?($(),F.timer||(F.timer=setInterval($,15e3))):F.timer&&(clearInterval(F.timer),F.timer=0)}function q(){let S=document.getElementById("settings-grid");!S||document.getElementById(c)||(S.insertAdjacentHTML("beforeend",g()),A(),x())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&q(),x()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",x),document.addEventListener("admin-panel-rendered",()=>{q(),x()}),q()})})()});var wt=we(()=>{(function(){"use strict";let c="sec-modqueue",v="/admin/modqueue/list",F=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},B=new Set,M={pending:[],approved:[],rejected:[],stats:{throughput:0,avg_review_sec:0,auto_reject_pct:0},timer:0,countdownTimer:0,lastUpdated:null,readFailed:!1,autoRejectSec:30},T={high:"var(--color-danger, #ff4d4f)",medium:"var(--color-warning, #fbbf24)",low:"var(--color-text-muted, #94a3b8)"},P={high:"modqueueSevHigh",medium:"modqueueSevMedium",low:"modqueueSevLow"};function D(a){let s=0,r=String(a||"");for(let u=0;u<r.length;u++)s=s*31+r.charCodeAt(u)&65535;return s%360}function E(a){let s=a.created_at_ms??a.created_at*1e3;if(!Number.isFinite(s))return null;let r=(Date.now()-s)/1e3,u=Math.max(0,M.autoRejectSec-r);return Math.ceil(u)}function y(a,s){let r=(a.severity||"low").toLowerCase(),u=T[r]||T.low,h=D(a.fp),o=String(a.fp||"\u2014").slice(0,8),e=a.nick||a.nickname||ServerI18n.t("audienceAnonymous"),t=(e||"?").slice(0,2).toUpperCase(),n=s==="pending"?E(a):null,f=s==="pending"?`
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${F(a.id||"")}">${F(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${F(a.id||"")}">${F(ServerI18n.t("modqueueRejectBtn"))}</button>

      </div>`:"",I=s==="approved"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${F(ServerI18n.t("modqueueStampApproved"))} \xB7 ${F(a.resolved_by||"admin")} \xB7 ${F(a.resolved_ago||"")}
        </div>`:s==="rejected"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${a.auto_rejected?`${F(ServerI18n.t("modqueueStampAutoRejected"))} \xB7 ${F(ServerI18n.t("modqueueAutoRejectTimeout",{n:M.autoRejectSec}))}`:`${F(ServerI18n.t("modqueueStampRejected"))} \xB7 ${F(a.resolved_by||"admin")} \xB7 ${F(a.resolved_ago||"")}`}
        </div>`:"",C=s==="pending"&&n!=null?`
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span><span data-mq-seconds>${n}s</span>
      </span>`:"";return`
      <div class="admin-mq-card" data-mq-id="${F(a.id||"")}" data-mq-sev="${F(r)}" style="--mq-sev:${u}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${h})">${F(t)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${F(e)}</div>
            ${a.fp?`<div class="admin-mq-card__fp">fp:${F(o)}</div>`:""}
          </div>
          <div class="admin-mq-card__time">${F(a.time||"")}</div>
        </div>
        <div class="admin-mq-card__body">${F(a.content||a.text||"")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${u}">${F(ServerI18n.t(P[r]||P.low))}</span>
          <span class="admin-mq-card__rule">${F(ServerI18n.t("modqueueRuleLabel"))}: ${F(a.rule||a.matched_rule||"?")}</span>
          ${C}
        </div>
        ${f}
        ${I}
      </div>`}function g(a,s,r){if(!a)return;let u=JSON.stringify([document.documentElement.lang,M.autoRejectSec,s]);a._snapshot!==u&&(a._snapshot=u,a.innerHTML=s.map(h=>y(h,r)).join(""))}function R(){let a=document.querySelector("[data-mq-col-pending]");a&&M.pending.forEach((s,r)=>{let u=a.children[r]?.querySelector("[data-mq-seconds]");if(u){let h=E(s)+"s";u.textContent!==h&&(u.textContent=h)}})}function $(){let a=document.getElementById(c);if(!a)return;a.querySelectorAll("[data-mq-bulk]").forEach(r=>{r.disabled=!0}),a.querySelector(".admin-mq__body").hidden=!0;let s=a.querySelector("[data-mq-empty]");s&&window.AdminEmpty&&(s.hidden||!s.childElementCount)&&(s.hidden=!1,s.innerHTML="",s.appendChild(window.AdminEmpty.renderCustom({icon:"\u2713",title:ServerI18n.t("modqueueEmptyTitle"),desc:ServerI18n.t("modqueueEmptyDesc"),accent:"var(--color-ink-success)",actionLabel:ServerI18n.t("modqueueEmptyAction"),action:function(){location.hash="#/live"},extra:'<a href="#/history/audit" style="color: var(--color-ink-accent); text-decoration:underline">'+ServerI18n.t("modqueueEmptyAuditLink")+"</a>"})))}function A(){let a=document.getElementById(c);if(!a)return;let s=M.pending.length+M.approved.length+M.rejected.length,r=a.querySelector("[data-mq-status]"),u=M.readFailed?M.lastUpdated?ServerI18n.t("mqReadStale",{time:M.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.())}):ServerI18n.t("mqReadFailed"):ServerI18n.t(M.lastUpdated?"mqQueueHealthy":"loading");if(r.textContent!==u&&(r.textContent=u),r.classList.toggle("is-stale",M.readFailed),s===0&&(M.readFailed||!M.lastUpdated)){M.lastUpdated||a.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(t=>{t.textContent!=="\u2014"&&(t.textContent="\u2014")}),a.querySelector("[data-mq-empty]").hidden=!0,a.querySelector(".admin-mq__body").hidden=!0,a.querySelectorAll("[data-mq-bulk]").forEach(t=>{t.disabled=!0});return}a.querySelector(".admin-mq__body").hidden=!1;let h=a.querySelector("[data-mq-empty]");h&&s&&(h.hidden=!0),g(a.querySelector("[data-mq-col-pending]"),M.pending,"pending"),g(a.querySelector("[data-mq-col-approved]"),M.approved,"approved"),g(a.querySelector("[data-mq-col-rejected]"),M.rejected,"rejected");let o=(t,n)=>{a.querySelectorAll(t).forEach(f=>{f.textContent=String(n)})};o("[data-mq-cnt-pending]",M.pending.length),o("[data-mq-cnt-approved]",M.approved.length),o("[data-mq-cnt-rejected]",M.rejected.length);let e=M.readFailed||M.pending.length===0;o("[data-mq-autoreject]",M.autoRejectSec+"s"),a.querySelectorAll("[data-mq-action]").forEach(t=>{t.disabled=M.readFailed||B.has(t.dataset.mqId)}),a.querySelectorAll("[data-mq-bulk]").forEach(t=>{t.disabled=e}),o("[data-mq-throughput]",M.stats.throughput.toFixed?M.stats.throughput.toFixed(1):M.stats.throughput),o("[data-mq-avg-review]",M.stats.avg_review_sec.toFixed?M.stats.avg_review_sec.toFixed(1):M.stats.avg_review_sec),o("[data-mq-auto-rate]",Math.round(M.stats.auto_reject_pct||0)+"%"),s===0&&$()}let x=0,q=0;async function S(){let a=++x;try{let s=await fetch(v,{credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status);let r=await s.json();if(![r.pending,r.approved,r.rejected].every(Array.isArray))throw new Error("Invalid queue");if(a<q)return;M.version=r.control_version,M.pending=r.pending,M.approved=r.approved,M.rejected=r.rejected,M.lastUpdated=new Date,M.readFailed=!1,Object.assign(M.stats,r.stats),typeof r.auto_reject_sec=="number"&&(M.autoRejectSec=r.auto_reject_sec)}catch{if(a<q)return;M.readFailed=!0}q=a,!M.readFailed&&M.timer&&window.AdminLiveFeed?.updatePending?.(M.pending.length),A()}async function m(a,s,r){if(window.csrfFetch)try{let u=await window.csrfFetch("/admin/modqueue/"+s,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:a,...r||{}})});if(u.ok){let h=(r?.action||s)==="approve",o=s==="bulk"?ServerI18n.t(h?"mqBulkApproved":"mqBulkRejected",{n:(await u.json()).applied}):ServerI18n.t(h?"modqueueToastApproved":"modqueueToastRejected");return window.showToast?.(o,!0),S()}else{if(u.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),S();let h=await u.json().catch(()=>({}));window.showToast&&window.showToast(ServerI18n.t("modqueueToastActionFailed",{msg:h.error||""}),!1)}}catch{window.showToast&&window.showToast(ServerI18n.t("modqueueToastNetworkError"),!1)}}function l(){return`
      <div id="${c}" class="admin-mq hud-page-stack lg:col-span-2" data-tpl="B" style="display:none">
        <!-- Toolbar: stats chips + bulk + auto-reject config -->
        <div class="admin-mq__toolbar">
          <span class="admin-mq__chip admin-mq__chip--pending">
            <span class="admin-mq__dot admin-mq__dot--amber"></span>
            ${F(ServerI18n.t("mqStatePending"))} \xB7 <span data-mq-cnt-pending>0</span>
          </span>
          <span class="admin-mq__counter admin-mq__counter--ok">
            <span data-mq-cnt-approved>0</span> ${F(ServerI18n.t("mqStateApproved"))}
          </span>
          <span class="admin-mq__counter admin-mq__counter--rej">
            <span data-mq-cnt-rejected>0</span> ${F(ServerI18n.t("mqStateRejected"))}
          </span>
          <span class="admin-mq__spacer"></span>
          <button type="button" class="admin-mq__bulk admin-mq__bulk--ok" data-mq-bulk="approve-low">${F(ServerI18n.t("modqueueBulkApproveConfirm"))}</button>
          <button type="button" class="admin-mq__bulk admin-mq__bulk--rej" data-mq-bulk="reject-high">${F(ServerI18n.t("modqueueBulkRejectConfirm"))}</button>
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
      </div>`}function w(){let a=document.getElementById(c);a&&a.addEventListener("click",async s=>{let r=s.target.closest("[data-mq-action]");if(r){let h=r.dataset.mqId,o=r.dataset.mqAction;if(M.readFailed||B.has(h))return;B.add(h),r.parentNode.querySelectorAll("button").forEach(e=>{e.disabled=!0});try{await m(h,o)}finally{B.delete(h),a.querySelectorAll("[data-mq-action]").forEach(e=>{e.dataset.mqId===h&&(e.disabled=M.readFailed)})}return}let u=s.target.closest("[data-mq-bulk]");if(u){let h=M.version??null,o=u.dataset.mqBulk,e=o==="approve-low";if(!await window.HudConfirm?.open({icon:e?"\u2713":"\u2298",title:e?ServerI18n.t("modqueueBulkApproveTitle"):ServerI18n.t("modqueueBulkRejectTitle"),subtitle:ServerI18n.t("cfmSubBulkModeration"),severity:e?"warn":"danger",body:e?ServerI18n.t("modqueueBulkApproveBody"):ServerI18n.t("modqueueBulkRejectBody"),confirmLabel:e?ServerI18n.t("modqueueBulkApproveConfirm"):ServerI18n.t("modqueueBulkRejectConfirm")})||M.readFailed)return;let n=o.startsWith("approve")?"approve":"reject",f=o.endsWith("low")?"low":"high";m(null,"bulk",{action:n,severity:f,expected_version:h})}})}function d(){let a=document.querySelector(".admin-dash-grid"),s=document.getElementById(c);if(!s)return;let r=(location.hash||"").replace("#/","").split("/"),u=a?.dataset.activeRoute||r[0]||"",h=a?.dataset.activeLeaf||r[1]||"",o=u==="modqueue"||u==="moderation"&&(h==="queue"||h===""||h==="moderation");s.style.display=o?"":"none",o&&!document.hidden?(M.timer||(S(),M.timer=setInterval(S,4e3)),M.countdownTimer||(M.countdownTimer=setInterval(R,1e3))):(M.timer&&(clearInterval(M.timer),M.timer=0),M.countdownTimer&&(clearInterval(M.countdownTimer),M.countdownTimer=0))}function i(){let a=document.getElementById("moderation-grid")||document.getElementById("settings-grid");!a||document.getElementById(c)||(a.insertAdjacentHTML("beforeend",l()),w(),A(),d())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){(document.getElementById("moderation-grid")||document.getElementById("settings-grid"))&&!document.getElementById(c)&&i(),d()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",d),document.addEventListener("visibilitychange",d),document.addEventListener("admin-panel-rendered",()=>{i(),d()}),i()})})()});var yt=we(()=>{(function(){"use strict";let c="sec-modbans-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(A){return String(A).replace(/[&<>"']/g,function(x){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]})},p=[{label:"1h",val:3600},{label:"6h",val:21600},{label:"24h",val:86400,defaultPick:!0},{label:"7d",val:604800},{labelKey:"modbansPermanent",val:0,permanent:!0}],_={fingerprint:"\u25C9",ip:"\u2299",nick:"@"},F={fingerprint:"FP",ip:"IP",nick:"NICK"};async function B(){try{let A=await fetch("/admin/mod/bans/list",{credentials:"same-origin"});if(!A.ok)return;let x=await A.json();P(Array.isArray(x.bans)?x.bans:[])}catch{}}function M(A){if(!A||A<=0)return"\u2014";let x=Math.floor(A/86400),q=Math.floor(A%86400/3600),S=Math.floor(A%3600/60);return x>0?`${x}d ${q}h`:q>0?`${q}h ${S}m`:`${S}m`}function T(A){let x=A.target_kind;return x==="fingerprint"?`fp:${(A.target||"").slice(0,8)}`:x==="nick"?`@${A.target}`:A.target||"\u2014"}function P(A){let x=document.querySelector("[data-modbans-list]");if(!x)return;let q=document.querySelector("[data-modbans-count]");if(q&&(q.textContent=String(A.length)),A.length===0){x.innerHTML="";let S=window.AdminEmpty.render("blacklist");S.dataset.emptyKind="modbans",x.appendChild(S);return}x.innerHTML=A.map(function(S){let m=S.status==="expired",l=S.status==="permanent",w="admin-modbans-chip is-"+S.status,d=l?ServerI18n.t("modbansPermanent"):m?ServerI18n.t("modbansExpiredAuto"):ServerI18n.t("modbansRemaining",{time:M(S.remaining_s)}),i=encodeURIComponent(S.target_kind)+"|"+encodeURIComponent(S.target);return`
        <div class="admin-modbans-row ${m?"is-expired":""}">
          <span class="admin-modbans-target">${v(T(S))}</span>
          <span class="admin-modbans-kind">${v(F[S.target_kind]||S.target_kind)}</span>
          <span class="admin-modbans-reason">${v(S.reason||"\u2014")}</span>
          <span class="${w}">
            ${S.status==="active"?'<span class="admin-modbans-chip-pulse"></span>':""}
            ${v(d)}
          </span>
          <button type="button" class="admin-modbans-unban" data-modbans-unban="${i}"
            ${m?"disabled":""}
            title="${m?ServerI18n.t("modbansAutoUnbanned"):ServerI18n.t("modbansUnbanTitle")}">
            ${m?"\u2014":ServerI18n.t("modbansUnban")}
          </button>
        </div>`}).join("")}function D(A){let x=A||{},q=x.kind||"ban",S=window.HudConfirm,m=!x.target,l=x.target_kind||"fingerprint",w=x.target||"";return new Promise(function(d){if(!S){d(!1);return}let i=86400,a=!1,s=12,r="hour",u=document.createElement("div");u.className="admin-modbans-modal-body",u.innerHTML=`
        <div class="admin-modbans-modal-target">
          <span class="admin-modbans-modal-target-icon" data-modbans-target-icon>${v(_[l]||"?")}</span>
          <div>
            <div class="admin-ui-monolabel" data-modbans-target-label>${v(F[l]||"?")} ${v((q||"ban").toUpperCase())}</div>
            <div class="admin-modbans-modal-target-val" data-modbans-target-val>${v(w?T({target_kind:l,target:w}):"\u2014")}</div>
          </div>
        </div>
        ${m?`
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansTargetLabel")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-kinds>
            ${["fingerprint","ip","nick"].map(function(U){return`<button type="button" class="admin-modbans-modal-preset${U===l?" is-active":""}"
                data-modbans-target-kind="${U}">${v(_[U])} ${v(F[U])}</button>`}).join("")}
          </div>
          <input type="text" class="admin-modbans-modal-target-input" data-modbans-target
            placeholder="${ServerI18n.t("modbansTargetPlaceholder")}" maxlength="120" autocomplete="off" />
        </div>`:""}
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("mlBanDuration")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-presets>
            ${p.map(function(U){return`<button type="button" class="${"admin-modbans-modal-preset"+(U.defaultPick?" is-active":"")+(U.permanent?" is-permanent":"")}" data-modbans-duration="${U.val}">${U.labelKey?ServerI18n.t(U.labelKey):U.label}</button>`}).join("")}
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
        <div class="admin-modbans-modal-hint">${ServerI18n.t("modbansHint")}</div>`;let h=u.querySelector("[data-modbans-custom-row]"),o=u.querySelector("[data-modbans-custom-input]"),e=u.querySelector("[data-modbans-custom-seconds]"),t=u.querySelector("[data-modbans-when]"),n=u.querySelector("[data-modbans-custom]"),f=u.querySelector("[data-modbans-target]"),I=u.querySelector("[data-modbans-target-icon]"),C=u.querySelector("[data-modbans-target-label]"),b=u.querySelector("[data-modbans-target-val]"),L=function(){I.textContent=_[l]||"?",C.textContent=`${F[l]||"?"} ${(q||"ban").toUpperCase()}`,b.textContent=w?T({target_kind:l,target:w}):"\u2014"},O=function(){return Math.max(1,parseInt(o.value,10)||1)*(r==="day"?86400:3600)},Y=function(){if(i===0){t.textContent=ServerI18n.t("modbansWhenPermanent"),t.classList.remove("is-custom");return}let U=new Date(Date.now()+i*1e3),W=se=>String(se).padStart(2,"0"),ie=`${U.getFullYear()}-${W(U.getMonth()+1)}-${W(U.getDate())} ${W(U.getHours())}:${W(U.getMinutes())}`;a?(t.textContent=ServerI18n.t("modbansWhenCustom",{n:s,unit:ServerI18n.t(r==="day"?"modbansDay":"modbansHour"),stamp:ie}),t.classList.add("is-custom")):(t.textContent=ServerI18n.t("modbansWhenPreset",{dur:M(i),stamp:ie}),t.classList.remove("is-custom"))},H=function(){let U=O();e.textContent=`= ${U.toLocaleString()}s`,a&&(s=Math.max(1,parseInt(o.value,10)||1),i=U,Y())},G=u.querySelector("[data-modbans-presets]"),k=function(){a=!0,h.hidden=!1,G.querySelectorAll(".admin-modbans-modal-preset").forEach(function(U){U.classList.toggle("is-active",U===n)}),H()},N=function(U){a=!1,h.hidden=!0,G.querySelectorAll(".admin-modbans-modal-preset").forEach(function(W){W.classList.toggle("is-active",W===U)})};L(),Y(),H(),u.addEventListener("click",function(U){let W=U.target.closest("[data-modbans-target-kind]");if(W){l=W.dataset.modbansTargetKind,W.parentElement.querySelectorAll("[data-modbans-target-kind]").forEach(function(de){de.classList.toggle("is-active",de===W)}),L();return}if(U.target.closest("[data-modbans-custom]")){k();return}let ie=U.target.closest("[data-modbans-custom-unit]");if(ie){r=ie.dataset.modbansCustomUnit||"hour",u.querySelectorAll("[data-modbans-custom-unit]").forEach(function(de){de.classList.toggle("is-active",de===ie)}),H();return}let se=U.target.closest("[data-modbans-duration]");se&&(i=parseInt(se.dataset.modbansDuration,10)||0,N(se),Y())}),o.addEventListener("input",H),f&&f.addEventListener("input",function(){w=f.value.trim(),L()});let K=u.querySelector("[data-modbans-reason]");S.open({icon:"\u2298",title:ServerI18n.t("modbansModalTitle"),subtitle:ServerI18n.t("cfmSubBanTimed"),severity:"danger",confirmLabel:ServerI18n.t("modbansConfirmBan"),cancelLabel:ServerI18n.t("cancel"),body:u,width:480}).then(function(U){if(!U){d(!1);return}if(!w){window.showToast&&window.showToast(ServerI18n.t("modbansToastNeedTarget"),!1),d(!1);return}i===0?S.open({icon:"\u26A0",title:ServerI18n.t("modbansConfirmPermTitle"),subtitle:ServerI18n.t("cfmSubBanPermanent"),severity:"warn",confirmLabel:ServerI18n.t("modbansConfirmPermLabel"),cancelLabel:ServerI18n.t("modbansBack"),body:ServerI18n.t("modbansConfirmPermBody",{target:`<b>${v(T({target_kind:l,target:w}))}</b>`})}).then(function(W){if(!W){d(!1);return}E(l,w,i,K.value.trim(),q).then(d)}):E(l,w,i,K.value.trim(),q).then(d)})})}async function E(A,x,q,S,m){try{let l=await(window.csrfFetch||fetch)("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:A,target:x,duration_s:q,reason:S||"",kind:m||"ban"})});if(!l.ok)throw new Error(`HTTP ${l.status}`);return window.showToast&&window.showToast(q===0?ServerI18n.t("modbansToastPermBanned"):ServerI18n.t("modbansToastBanned",{dur:M(q)}),!0),B(),!0}catch(l){return window.showToast&&window.showToast(ServerI18n.t("modbansToastBanFailed",{msg:l.message||ServerI18n.t("modbansUnknownError")}),!1),!1}}async function y(A){let x=(A||"").split("|");if(x.length!==2)return;let q=decodeURIComponent(x[0]),S=decodeURIComponent(x[1]);try{let m=await(window.csrfFetch||fetch)("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:q,target:S})});if(!m.ok)throw new Error(`HTTP ${m.status}`);window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanned"),!0),B()}catch(m){window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanFailed",{msg:m.message||ServerI18n.t("modbansUnknownError")}),!1)}}function g(){return`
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
      </div>`}function R(){let A=document.getElementById(c);if(!A||A.dataset.modbansBound==="1")return;A.dataset.modbansBound="1",A.addEventListener("click",function(q){if(q.target.closest("[data-modbans-add]")){D({kind:"ban"});return}let S=q.target.closest("[data-modbans-unban]");S&&!S.disabled&&y(S.dataset.modbansUnban)});let x=A.querySelector("[data-modbans-list]");x&&window.AdminSkeletons&&!x.children.length&&x.appendChild(window.AdminSkeletons.listRows({rows:4}))}function $(){let A=document.getElementById("settings-grid");!A||document.getElementById(c)||(A.insertAdjacentHTML("beforeend",g()),R())}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",$),$(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:B}))}),window.ModBans={openPicker:D,refreshList:B,formatTarget:T,formatRemaining:M}})()});var St=we(()=>{(function(){"use strict";let c="admin-mobile-nav-root",v=[{id:"live",route:"live",icon:"\u25B6",label:"Live"},{id:"moderation",route:"moderation",icon:"\u2298",labelKey:"adminRouteTitle_moderation",badgeKey:"pending"},{id:"polls",route:"polls",icon:"\u22B7",labelKey:"adminRouteTitle_polls"},{id:"assets",route:"assets",icon:"\u229E",labelKey:"mnavTabAssets"},{id:"more",route:null,icon:"\u22EF",labelKey:"mnavMore"}],p=[{route:"overlay",icon:"\u25A3",labelKey:"adminRouteTitle_overlay",descKey:"mnavDescOverlay"},{route:"viewer",icon:"\u25D0",labelKey:"adminRouteTitle_viewer",descKey:"mnavDescViewer"},{route:"effects",icon:"\u2726",labelKey:"mnavEffects",descKey:"mnavDescEffects"},{route:"widgets",icon:"\u25A5",labelKey:"adminNavWidgets"},{route:"history",icon:"\u25F7",labelKey:"adminRouteTitle_history",descKey:"mnavDescHistory"},{route:"system",icon:"\u25EB",labelKey:"adminNavSystem",descKey:"mnavDescSystem"}],_=!1;function F(){return`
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
      </nav>`}function B(){let y=(location.hash||"").replace(/^#\//,"").split(/[/?]/)[0]||"";return v.some(g=>g.id===y)?y:p.some(g=>g.route===y)?"more":""}function M(){let y=document.getElementById(c);if(!y)return;let g=B();y.querySelectorAll("[data-mn-tab]").forEach(R=>{R.classList.toggle("is-active",R.dataset.mnTab===g),R.dataset.mnTab!=="more"&&R.setAttribute("aria-current",R.dataset.mnTab===g?"page":"false")})}function T(y){let g=document.getElementById(c);if(!g)return;_=y,g.dataset.overflow=y?"open":"closed",g.querySelector("[data-mn-overflow]").hidden=!y,g.querySelector("[data-mn-backdrop]").hidden=!y;let R=g.querySelector("[data-mn-tab='more']");R?.classList.toggle("is-active",y),R?.setAttribute("aria-expanded",y?"true":"false")}function P(y){if(y.target.closest("[data-mn-backdrop]")){T(!1);return}if(y.target.closest("[data-mn-logout]")){T(!1);let $=document.getElementById("logoutButton");$&&$.click();return}let g=y.target.closest("[data-mn-tab]");if(g){if(g.dataset.mnTab==="more"){T(!_);return}if(T(!1),g.dataset.mnRoute){let A=g.querySelector('[data-mn-badge="pending"]:not([hidden])');location.hash="#/"+(A?"moderation/queue":g.dataset.mnRoute)}return}let R=y.target.closest("[data-mn-route]");R&&R.classList.contains("admin-mobile-nav__o-row")&&(T(!1),location.hash="#/"+R.dataset.mnRoute)}function D(){let y=0;function g(){let R=document.activeElement,$=R&&!R.readOnly&&(R.isContentEditable||R.tagName==="TEXTAREA"||R.tagName==="INPUT"&&/^(text|search|tel|email|url|password|number)$/.test(R.type));document.body.classList.toggle("admin-mobile-nav--hidden",!!$)}document.addEventListener("focusin",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(g)}),document.addEventListener("focusout",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(()=>setTimeout(g,50))})}function E(){document.getElementById(c)||window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&(document.body.insertAdjacentHTML("beforeend",F()),document.addEventListener("click",P),window.addEventListener("hashchange",()=>{T(!1),M()}),M(),D())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",E):E()})()});var kt=we(()=>{(function(){"use strict";var c="admin-session-expired-root",v=!1,p=null;function _(P,D){try{var E=window.ServerI18n&&ServerI18n.t(P);return E&&E!==P?E:D}catch{return D}}function F(){var P=document.getElementById(c);if(P&&P.remove(),document.body.classList.remove("is-session-expired"),v=!1,p&&p.focus)try{p.focus()}catch{}p=null}function B(P){if(P.key==="Tab"){var D=document.getElementById(c);if(D){var E=D.querySelectorAll("input, button");if(E.length){var y=E[0],g=E[E.length-1];P.shiftKey&&document.activeElement===y?(P.preventDefault(),g.focus()):!P.shiftKey&&document.activeElement===g&&(P.preventDefault(),y.focus())}}}}function M(){if(!(v||document.getElementById(c))){v=!0,p=document.activeElement,document.body.classList.add("is-session-expired");var P=document.createElement("div");P.id=c,P.className="admin-sx",P.setAttribute("role","alertdialog"),P.setAttribute("aria-modal","true"),P.setAttribute("aria-labelledby","admin-sx-title"),P.setAttribute("aria-describedby","admin-sx-body"),P.innerHTML='<div class="admin-sx__backdrop"></div><div class="admin-sx__panel"><h2 class="admin-sx__title" id="admin-sx-title" data-i18n="sxTitle">'+_("sxTitle","\u767B\u5165\u5DF2\u904E\u671F")+'</h2><p class="admin-sx__body" id="admin-sx-body" data-i18n="sxBody">'+_("sxBody","\u8ACB\u91CD\u65B0\u767B\u5165\u3002\u5927\u87A2\u5E55\u8207\u89C0\u773E\u4E0D\u53D7\u5F71\u97FF\uFF0C\u91CD\u65B0\u8F38\u5165\u5BC6\u78BC\u5373\u53EF\u56DE\u5230\u525B\u624D\u7684\u9801\u9762\u3002")+'</p><form class="admin-sx__form" data-sx-form><label class="admin-sx__label" for="admin-sx-password" data-i18n="sxPasswordLabel">'+_("sxPasswordLabel","\u7BA1\u7406\u5BC6\u78BC")+'</label><input class="admin-sx__input" type="password" id="admin-sx-password" name="password" autocomplete="current-password" required /><label class="admin-login-remember" for="admin-sx-remember"><input type="checkbox" id="admin-sx-remember" name="remember" value="1" /><span data-i18n="adminLoginRemember">'+_("adminLoginRemember","\u5728\u9019\u53F0\u88DD\u7F6E\u4FDD\u6301\u767B\u5165 30 \u5929")+'</span></label><p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">'+_("adminLoginRememberNote","\u53EA\u5728\u81EA\u5DF1\u7684\u88DD\u7F6E\u52FE\u9078\uFF1B\u5171\u7528\u88DD\u7F6E\u8ACB\u4FDD\u6301\u672A\u52FE\u9078\u3002")+'</p><p class="admin-sx__error" data-sx-error role="alert" hidden></p><button type="submit" class="admin-sx__submit" data-i18n="sxSubmit">'+_("sxSubmit","\u91CD\u65B0\u767B\u5165")+"</button></form></div>",document.body.appendChild(P),document.addEventListener("keydown",B,!0);var D=P.querySelector("#admin-sx-password");setTimeout(function(){try{D.focus()}catch{}},30),P.querySelector("[data-sx-form]").addEventListener("submit",function(E){E.preventDefault(),T(P,D)})}}function T(P,D){var E=P.querySelector("[data-sx-error]"),y=P.querySelector(".admin-sx__submit");E.hidden=!0,y.disabled=!0;var g=new URLSearchParams;g.set("password",D.value),P.querySelector("#admin-sx-remember").checked&&g.set("remember","1");var R=window.__adminRawFetch||window.fetch;R.call(window,"/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"fetch",Accept:"application/json"},body:g.toString()}).then(function($){return $.json().then(function(A){return{status:$.status,data:A}},function(){return{status:$.status,data:{}}})}).then(function($){if(y.disabled=!1,$.status===200&&$.data&&$.data.ok){var A=document.querySelector('meta[name="csrf-token"]');A&&$.data.csrf_token&&(A.content=$.data.csrf_token),document.removeEventListener("keydown",B,!0),F(),document.dispatchEvent(new CustomEvent("admin:session-restored")),window.showToast&&window.showToast(_("sxToastBack","\u5DF2\u91CD\u65B0\u767B\u5165"),!0);return}$.status===429?E.textContent=_("sxLockedOut","\u5617\u8A66\u592A\u591A\u6B21\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u518D\u8A66\u3002"):E.textContent=_("sxWrongPassword","\u5BC6\u78BC\u4E0D\u6B63\u78BA\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),E.hidden=!1,D.select()}).catch(function(){y.disabled=!1,E.textContent=_("sxNetworkError","\u9023\u4E0D\u4E0A\u4F3A\u670D\u5668\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002"),E.hidden=!1})}window.AdminSessionExpired={open:M,close:F,isOpen:function(){return v}}})()});var It=we(()=>{(function(){"use strict";let c="admin-reconnect-banner",F=0,B=0,M="ok",T=0,P=5e3,D=!1,E=0;function y(d){if(M!==d){if(M=d,d==="ok"||d==="dismissed"){R(),d==="ok"&&(F=0,B=0,P=5e3);return}g()}}function g(){let d=document.getElementById(c);d||(d=document.createElement("div"),d.id=c,d.className="admin-rcb",d.setAttribute("role","status"),d.setAttribute("aria-live","polite"),document.body.insertBefore(d,document.body.firstChild)),d.dataset.state=M;let i=M==="exhausted",a=i?"admin-rcb--crimson":"admin-rcb--amber";d.className=`admin-rcb ${a}`,d.innerHTML=i?A():$(),d.querySelector("[data-rcb-action='retry']")?.addEventListener("click",q),d.querySelector("[data-rcb-action='dismiss']")?.addEventListener("click",()=>y("dismissed")),document.body.classList.toggle("admin-rcb-active",!0),document.body.classList.toggle("admin-rcb-exhausted",i),E||(E=setInterval(x,250))}function R(){let d=document.getElementById(c);d&&d.remove(),document.body.classList.remove("admin-rcb-active","admin-rcb-exhausted"),E&&(clearInterval(E),E=0)}function $(){let d=Math.max(0,(T-Date.now())/1e3),i=P/1e3,a=Math.min(100,(i-d)/i*100);return`
      <span class="admin-rcb__dot"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbReconnectingTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbReconnectingBody",{n:B})}</span>
      <div class="admin-rcb__progress"><div class="admin-rcb__progress-fill" style="width:${a}%"></div></div>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function A(){return`
      <span class="admin-rcb__dot admin-rcb__dot--static"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbLostTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbLostBody")}</span>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function x(){if(M!=="reconnecting")return;let d=document.getElementById(c);if(!d)return;let i=Math.max(0,(T-Date.now())/1e3),a=P/1e3,s=Math.min(100,(a-i)/a*100),r=d.querySelector(".admin-rcb__progress-fill");r&&(r.style.width=s+"%")}function q(){B=0,F=0,P=5e3,y("reconnecting"),S()}async function S(){try{let d=await fetch("/admin/bootstrap",{credentials:"same-origin"});d.ok?m():d.status===401||d.status===403?y("ok"):l()}catch{l()}}function m(){y("ok")}function l(){if(F+=1,B+=1,B>=10){y("exhausted");return}F>=3&&(P=Math.min(3e4,5e3*Math.pow(1.5,Math.max(0,B-1))),T=Date.now()+P,y("reconnecting"),setTimeout(S,P))}function w(){if(!window.DANMU_CONFIG?.session?.logged_in||!document.body.classList.contains("admin-body"))return;let d=window.csrfFetch,i=window.fetch;window.__adminRawFetch=i,document.addEventListener("admin:session-restored",()=>{D=!1,m()});async function a(s){try{let r=await s;return r&&r.ok?M!=="ok"&&M!=="dismissed"&&m():r&&r.status===401&&!D?(D=!0,window.AdminSessionExpired?window.AdminSessionExpired.open():location.reload()):r&&r.status>=500&&l(),r}catch(r){throw l(),r}}typeof d=="function"&&(window.csrfFetch=function(){return a(d.apply(this,arguments))}),window.fetch=function(s,r){let u=typeof s=="string"?s:s&&s.url||"",h=i.call(this,s,r);return u.startsWith("/admin/")||u.indexOf("//")===-1&&u.startsWith("admin/")?a(h):h}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",w):w()})()});var _t=we(()=>{(function(){"use strict";let c="admin-help-drawer-root",v={_default:{title:"Danmu Fire",tipKeys:["helpDrawerDefaultTip1","helpDrawerDefaultTip2","helpDrawerDefaultTip3"]},live:{titleKey:"helpDrawerLiveTitle",tipKeys:["helpDrawerLiveTip1","helpDrawerLiveTip2","helpDrawerLiveTip3"]},polls:{titleKey:"helpDrawerPollsTitle",tipKeys:["helpDrawerPollsTip1","helpDrawerPollsTip2","helpDrawerPollsTip3","helpDrawerPollsTip4"]},widgets:{titleKey:"adminNavWidgets",tipKeys:["helpDrawerWidgetsTip1","helpDrawerWidgetsTip2","helpDrawerWidgetsTip3"]},moderation:{titleKey:"helpDrawerModerationTitle",fieldTipKey:"helpDrawerModerationFieldTip",tipKeys:["helpDrawerModerationTip1","helpDrawerModerationTip2","helpDrawerModerationTip3"]},webhooks:{title:"Webhooks",tipKeys:["helpDrawerWebhooksTip1","helpDrawerWebhooksTip2","helpDrawerWebhooksTip3"]},"api-tokens":{title:"API Tokens",tipKeys:["helpDrawerApiTokensTip1","helpDrawerApiTokensTip2","helpDrawerApiTokensTip3"]},plugins:{titleKey:"helpDrawerPluginsTitle",tipKeys:["helpDrawerPluginsTip1","helpDrawerPluginsTip2","helpDrawerPluginsTip3"]},overlay:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},broadcast:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},viewer:{titleKey:"helpDrawerViewerTitle",tipKeys:["helpDrawerViewerTip1","helpDrawerViewerTip2","helpDrawerViewerTip3"]},modqueue:{titleKey:"helpDrawerModqueueTitle",tipKeys:["helpDrawerModqueueTip1","helpDrawerModqueueTip2","helpDrawerModqueueTip3","helpDrawerModqueueTip4"]},sessions:{titleKey:"helpDrawerSessionsTitle",tipKeys:["helpDrawerSessionsTip1","helpDrawerSessionsTip2","helpDrawerSessionsTip3"]},system:{titleKey:"helpDrawerSystemTitle",tipKeys:["helpDrawerSystemTip1","helpDrawerSystemTip2","helpDrawerSystemTip3","helpDrawerSystemTip4"]}},p=[{term:"Desktop",defKey:"helpDrawerGlossaryDesktopDef"},{term:"Session",defKey:"helpDrawerGlossarySessionDef"},{term:"Fire Token",defKey:"helpDrawerGlossaryFireTokenDef"},{term:"Fingerprint (fp)",defKey:"helpDrawerGlossaryFingerprintDef"},{term:".dme",defKey:"helpDrawerGlossaryDmeDef"}],_=[{label:"GitHub Repo",url:"https://github.com/guan4tou2/danmu-desktop"},{label:"Issues",url:"https://github.com/guan4tou2/danmu-desktop/issues"},{label:"CHANGELOG",url:"https://github.com/guan4tou2/danmu-desktop/blob/main/CHANGELOG.md"},{label:"Plugin SDK",url:"https://github.com/guan4tou2/danmu-desktop/tree/main/server/plugins"}];function F($){return $==null?"":String($).replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})}function B(){let $=(location.hash||"").replace("#/","").split("/")[0]||"";return v[$]?$:"_default"}function M(){return`
      <div id="${c}" class="admin-help" role="complementary" aria-labelledby="admin-help-title">
        <aside class="admin-help__drawer" data-help-body></aside>
      </div>`}function T(){let $=v[B()],A=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",x=$.titleKey?ServerI18n.t($.titleKey):$.title,q=$.tipKeys.map(w=>`
      <div class="admin-help__tip">
        <span class="admin-help__tip-arrow">\u2192</span>
        <span>${F(typeof w=="string"?ServerI18n.t(w):w.literal)}</span>
      </div>`).join(""),S=$.fieldTipKey?`
      <div class="admin-help__fieldtip">
        <span class="admin-help__fieldtip-label">${ServerI18n.t("helpDrawerFieldTipLabel")}</span>
        <span>${F(ServerI18n.t($.fieldTipKey))}</span>
      </div>`:"",m=p.map(w=>`
      <div class="admin-help__glossary-row">
        <div class="admin-help__glossary-term">${F(w.term)}</div>
        <div class="admin-help__glossary-def">${F(ServerI18n.t(w.defKey))}</div>
      </div>`).join(""),l=_.map(w=>`
      <a class="admin-help__resource" href="${F(w.url)}" target="_blank" rel="noopener noreferrer">
        <span class="admin-help__resource-label">${F(w.label)}</span>
        <span class="admin-help__resource-url">${F(w.url.replace(/^https?:\/\//,""))}</span>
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
            <span class="admin-help__route-title">${F(x)}</span>
            <span class="admin-help__route-tag">${ServerI18n.t("helpDrawerCurrentPageTag")}</span>
          </div>
          <div class="admin-help__tips">${q}</div>
          ${S}
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerShortcutsLabel")}</div>
          <button type="button" class="admin-help__shortcut" data-help-shortcuts>
            <div class="admin-help__keys"><kbd class="admin-help__kbd">?</kbd></div>
            <span class="admin-help__shortcut-desc">${F(ServerI18n.t("ksTitle"))}</span>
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
        Danmu Fire ${A?"v"+F(A):""} \xB7 ${ServerI18n.t("helpDrawerFooterHint")}
      </footer>`}function P(){let $=document.getElementById(c);$||(document.body.insertAdjacentHTML("beforeend",M()),$=document.getElementById(c),$.addEventListener("click",A=>{if(A.target.closest("[data-help-close]")){D();return}A.target.closest("[data-help-shortcuts]")&&(D(),window.AdminShortcuts&&window.AdminShortcuts.open())})),$.querySelector("[data-help-body]").innerHTML=T(),document.body.classList.add("is-help-open"),document.addEventListener("keydown",y)}function D(){let $=document.getElementById(c);$&&$.remove(),document.body.classList.remove("is-help-open"),document.removeEventListener("keydown",y)}function E(){document.getElementById(c)?D():P()}function y($){$.key==="Escape"&&($.preventDefault(),D())}function g($){let A=$.target;A&&(A.tagName==="INPUT"||A.tagName==="TEXTAREA"||A.isContentEditable)||$.key==="F1"&&($.preventDefault(),E())}function R(){window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&document.addEventListener("keydown",g)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",R):R(),window.AdminHelp={open:P,close:D,toggle:E}})()});var Tt=we(()=>{(function(){"use strict";var c="admin-shortcuts-root",v=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||"");function p(l,w){try{var d=window.ServerI18n&&ServerI18n.t(l);return d&&d!==l?d:w}catch{return w}}function _(l,w){window.showToast&&window.showToast(l,w!==!1)}function F(l,w){return(window.csrfFetch||window.fetch)(l,w||{})}function B(){window.AdminCommandPalette&&window.AdminCommandPalette.toggle()}function M(){window.AdminOverlayControl&&window.AdminOverlayControl.toggleDisplay()}function T(){window.AdminOverlayControl&&window.AdminOverlayControl.clearScreen()}async function P(){var l="idle";try{var w=await fetch("/admin/poll/status",{credentials:"same-origin"});w.ok&&(l=(await w.json()).state||"idle")}catch{}if(l==="idle"){location.hash="#/polls",_(p("ksToastNoPoll","\u9084\u6C92\u6709\u6295\u7968\uFF0C\u5148\u5EFA\u7ACB\u4E00\u500B"),!1);return}var d=l==="active";try{var i=await F(d?"/admin/poll/end":"/admin/poll/start",{method:"POST"});if(!i.ok)throw new Error("HTTP "+i.status);_(p(d?"ksToastPollEnded":"ksToastPollStarted",d?"\u5DF2\u7D50\u675F":"\u5DF2\u958B\u59CB"))}catch{_(p("ksToastPollFailed","\u6295\u7968\u64CD\u4F5C\u5931\u6557"),!1)}}function D(l){return v?l.metaKey:l.ctrlKey}var E=v?"\u2318":"Ctrl",y=[{group:"global",keys:[E,"K"],labelKey:"ksOpenPalette",fallback:"\u958B\u555F\u547D\u4EE4\u9762\u677F",match:function(l){return D(l)&&(l.key==="k"||l.key==="K")},run:B},{group:"global",keys:["?"],labelKey:"ksThisSheet",fallback:"\u9019\u4EFD\u5FEB\u901F\u9375",match:function(l){return l.key==="?"&&!D(l)&&!l.altKey||l.key==="/"&&D(l)},run:function(){q()}},{group:"global",keys:[E,"\u21E7","D"],labelKey:"ksToggleDisplay",fallback:"\u66AB\u505C\u986F\u793A\uFF0F\u7E7C\u7E8C\u986F\u793A",match:function(l){return D(l)&&l.shiftKey&&(l.key==="d"||l.key==="D")},run:M},{group:"global",keys:[E,"\u21E7","\u232B"],labelKey:"ksClearScreen",fallback:"\u6E05\u7A7A\u756B\u9762",match:function(l){return D(l)&&l.shiftKey&&l.key==="Backspace"},run:T},{group:"feed",keys:["J","/","K"],labelKey:"ksFeedMove",fallback:"\u4E0A\uFF0F\u4E0B\u4E00\u5247",match:function(l){return!D(l)&&"jkJK".indexOf(l.key)>=0},run:function(l){window.AdminLiveFeed.moveFocus(l.key==="j"||l.key==="J"?1:-1)}},{group:"feed",keys:["B","/","\u21E7B"],labelKey:"ksFeedBlock",fallback:"\u5C01\u9396\u9019\u5247\u7684\u5B57\uFF0F\u4EBA",match:function(l){return!D(l)&&(l.key==="b"||l.key==="B")},run:function(l){window.AdminLiveFeed.blockFocused(l.shiftKey?"fingerprint":"keyword")}},{group:"feed",keys:["Space"],labelKey:"ksFeedPause",fallback:"\u66AB\u505C\uFF0F\u7E7C\u7E8C\u6372\u52D5",match:function(l){return!D(l)&&l.key===" "},run:function(){window.AdminLiveFeed.togglePause()}},{group:"feed",keys:["P"],labelKey:"ksFeedPoll",fallback:"\u958B\u59CB\uFF0F\u7D50\u675F\u6295\u7968",match:function(l){return!D(l)&&(l.key==="p"||l.key==="P")},run:P}];function g(l){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(l):l==null?"":String(l).replace(/[&<>"']/g,function(w){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[w]})}function R(l){return y.filter(function(w){return w.group===l}).map(function(w){var d=w.keys.map(function(i){return i==="/"?'<span class="admin-ks__sep">/</span>':'<kbd class="admin-ks__key">'+g(i)+"</kbd>"}).join("");return'<div class="admin-ks__row"><span class="admin-ks__desc">'+g(p(w.labelKey,w.fallback))+'</span><span class="admin-ks__keys">'+d+"</span></div>"}).join("")}function $(){var l=document.getElementById(c);l&&l.remove(),document.removeEventListener("keydown",A,!0)}function A(l){(l.key==="Escape"||l.key==="?")&&(l.preventDefault(),$())}function x(){if(!document.getElementById(c)){var l=document.createElement("div");l.id=c,l.className="admin-ks",l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-labelledby","admin-ks-title"),l.innerHTML='<div class="admin-ks__backdrop" data-ks-close></div><div class="admin-ks__panel"><h2 class="admin-ks__title" id="admin-ks-title">'+g(p("ksTitle","\u9375\u76E4\u5FEB\u901F\u9375"))+'</h2><div class="admin-ks__group-label">'+g(p("ksGroupGlobal","\u5168\u57DF"))+'</div><div class="admin-ks__group">'+R("global")+'</div><div class="admin-ks__group-label">'+g(p("ksGroupFeed","\u63A7\u5236\u53F0\u8A0A\u606F\u6D41"))+'</div><div class="admin-ks__group">'+R("feed")+'</div><p class="admin-ks__note">'+g(p("ksNote","Windows \u4EE5 Ctrl \u53D6\u4EE3 \u2318\u3002"))+'</p><button type="button" class="admin-ks__close" data-ks-close>'+g(p("closeBtn","\u95DC\u9589"))+"</button></div>",document.body.appendChild(l),l.addEventListener("click",function(d){d.target.closest("[data-ks-close]")&&$()}),document.addEventListener("keydown",A,!0);var w=l.querySelector(".admin-ks__close");w&&setTimeout(function(){try{w.focus()}catch{}},30)}}function q(){document.getElementById(c)?$():x()}function S(l){if(!l)return!1;if(l.isContentEditable)return!0;var w=(l.tagName||"").toLowerCase();return w==="input"||w==="textarea"||w==="select"}function m(){return!(!(window.AdminLiveFeed&&window.AdminLiveFeed.isVisible&&window.AdminLiveFeed.isVisible())||document.body.dataset.messageDrawerOpen==="1"||document.getElementById("admin-hud-modal-root"))}document.addEventListener("keydown",function(l){if(document.body.classList.contains("admin-body")&&window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&!document.getElementById("admin-session-expired-root"))for(var w=S(document.activeElement),d=0;d<y.length;d++){var i=y[d];if(i.group==="feed"){if(w||!m())continue}else if(w&&!D(l))continue;if(i.match(l)){l.preventDefault(),i.run(l);return}}}),window.AdminShortcuts={open:x,close:$,toggle:q,list:function(){return y.slice()}}})()});var Et=we(()=>{(function(){"use strict";let c="theme-mode",v="admin-theme-mode",p="admin-theme-toggle";(function(){try{if(localStorage.getItem(c)!=null)return;let g=localStorage.getItem(v);(g==="light"||g==="dark"||g==="auto")&&(localStorage.setItem(c,g),localStorage.removeItem(v))}catch{}})();function F(){try{let y=localStorage.getItem(c);if(y==="light"||y==="dark"||y==="auto")return y}catch{}return"auto"}function B(y){try{localStorage.setItem(c,y)}catch{}}function M(y){let g=document.documentElement;y==="auto"?g.removeAttribute("data-theme"):g.setAttribute("data-theme",y),P(y)}function T(y){return y==="light"||y==="dark"?y:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function P(y){let g=document.getElementById(p);if(!g)return;let R=T(y);g.dataset.mode=y,g.dataset.effective=R,g.textContent=y==="auto"?"\u25D0":R==="light"?"\u2600":"\u263E",g.title=y==="auto"?ServerI18n.t("themeModeFollowSystem",{mode:R==="light"?ServerI18n.t("themeModeLightShort"):ServerI18n.t("themeModeDarkShort")}):y==="light"?ServerI18n.t("themeModeLight"):ServerI18n.t("themeModeDark")}function D(){let y=F(),g=y==="auto"?"light":y==="light"?"dark":"auto";B(g),M(g)}function E(){if(!document.body.classList.contains("admin-body")||!window.DANMU_CONFIG?.session?.logged_in)return;let y=document.querySelector(".admin-dash-broadcast")||document.querySelector("#logoutButton")||null,g=document.getElementById(p);if(g){y&&g.classList.contains("admin-theme-toggle--floating")&&y.parentNode&&!y.parentNode.contains(g)&&(g.classList.remove("admin-theme-toggle--floating"),y.parentNode.insertBefore(g,y));return}let R=document.createElement("button");R.id=p,R.type="button",R.className="admin-theme-toggle",R.addEventListener("click",D),y&&y.parentNode?y.parentNode.insertBefore(R,y):(R.classList.add("admin-theme-toggle--floating"),document.body.appendChild(R)),P(F())}if(M(F()),window.matchMedia)try{window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{F()==="auto"&&P("auto")})}catch{}window.addEventListener("storage",y=>{y.key===c&&M(F())}),window.AdminThemeSwitcher={getMode:F,setMode:function(y){y!=="auto"&&y!=="light"&&y!=="dark"||(B(y),M(y),P(y),document.dispatchEvent(new CustomEvent("admin:theme-mode",{detail:{mode:y}})))}},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{E(),new MutationObserver(E).observe(document.body,{childList:!0,subtree:!0})}):(E(),new MutationObserver(E).observe(document.body,{childList:!0,subtree:!0}))})()});var $t=we(()=>{(function(){"use strict";var c={csrfToken:null,settings:{},session:{logged_in:!1},fontCache:[],wsConnected:!1},v=[];window.DanmuStore={get:function(p){return c[p]},set:function(p,_){c[p]=_,v.forEach(function(F){F(p,_)}),window.DanmuEvents&&window.DanmuEvents.emit("store:"+p,_)},subscribe:function(p){v.push(p)},getAll:function(){return Object.assign({},c)}}})()});var xt=we(()=>{(function(){"use strict";let c=window.DANMU_CONFIG||{},v=Number(c.loginLimit)>0?Number(c.loginLimit):5,p=Number(c.loginWindow)>0?Number(c.loginWindow):300,_=0;function F(){return window.__adminCtx||{}}function B(){let D=F();return typeof D.getSettings=="function"?D.getSettings()||{}:{}}function M(){let D=B();if(D&&typeof D.OpsContact<"u"){let E=D.OpsContact;if(Array.isArray(E))return E[3]||E[0]||null;if(typeof E=="string")return E}return null}function T(){let D=F().appContainer||document.getElementById("app-container");if(!D)return;let E=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"";D.innerHTML=`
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
              <span data-i18n="adminLoginServerOnline">${ServerI18n.t("adminLoginServerOnline")}</span>${E?` \xB7 v${E}`:""}
            </span>
          </div>
        </div>
      </div>
    `;let y=D.querySelector("[data-login-reveal]");y&&y.addEventListener("click",()=>{let A=document.getElementById("password");if(!A)return;let x=A.type==="text";A.type=x?"password":"text",y.textContent=ServerI18n.t(x?"adminLoginReveal":"adminLoginHide");try{A.focus()}catch{}});let g=document.getElementById("loginForm"),R=document.getElementById("password"),$=document.getElementById("loginAttemptsHint");if(g){try{let A=parseInt(sessionStorage.getItem("admin_login_attempts")||"0",10);if(Number.isFinite(A)&&A>0){_=A;let x=Math.max(0,v-_);if($&&_>0&&x>0){$.hidden=!1;let q=document.getElementById("password");q&&q.classList.add("is-error"),$.textContent=ServerI18n.t("loginAttemptsRemaining",{n:x,min:Math.max(1,Math.ceil(p/60))})}}}catch{}g.addEventListener("submit",async A=>{if(A.preventDefault(),!R)return;let x=new URLSearchParams;x.set("password",R.value),document.getElementById("admin-login-remember")?.checked&&x.set("remember","1");try{let q=await fetch("/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:x.toString(),redirect:"manual"});if(q.status===429){let S=q.headers.get("Retry-After"),m=parseInt(S,10),l=Number.isFinite(m)&&m>0?m:p;P(l);return}_+=1;try{sessionStorage.setItem("admin_login_attempts",String(_))}catch{}window.location.reload()}catch(q){console.error("Login submit failed:",q),$&&($.hidden=!1,$.textContent=ServerI18n.t("networkError"))}})}}function P(D){let E=document.getElementById("adminLoginCard");if(!E)return;let y=M(),g=y?`<a class="admin-lockout-contact" href="${y}" target="_blank" rel="noopener noreferrer">${ServerI18n.t("lockoutContactAdmin")}</a>`:"";E.classList.add("admin-lockout-card"),E.innerHTML=`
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
        ${g}
      </div>
    `;let R=document.getElementById("lockoutCountdown"),$=D,A=q=>{let S=Math.floor(q/60),m=q%60;return`${String(S).padStart(2,"0")}:${String(m).padStart(2,"0")}`};R&&(R.textContent=A($));let x=setInterval(()=>{$-=1,R&&(R.textContent=A(Math.max(0,$))),$<=0&&(clearInterval(x),_=0,T(),ServerI18n.updateUI())},1e3)}window.AdminLogin={render:T,renderLockout:P}})()});var Lt=we(()=>{(function(){"use strict";function c(){return window.__danmuAdminBootstrap||{prime:()=>Promise.resolve(null),get:()=>null}}function v(b){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(b):String(b??"").replace(/[&<>"']/g,L=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[L])}async function p(){let b=document.querySelector('[data-kpi="peak"]');if(!(!b||b.dataset.loaded)){b.dataset.loaded="1";try{let L=c();await L.prime();let O=L.get("history_stats"),[Y,H]=await Promise.all([O?null:fetch("/admin/history?hours=24&limit=200",{credentials:"same-origin"}),fetch("/admin/stats/hourly?hours=24",{credentials:"same-origin"})]);if(!H.ok){delete b.dataset.loaded;return}let G=O||(Y&&Y.ok?await Y.json():null);if(!G){delete b.dataset.loaded;return}let N=((await H.json()).distribution||[]).reduce((W,ie)=>ie.count>(W?.count||-1)?ie:W,null),K=N?N.count:0;b.querySelector("[data-kpi-value]").textContent=K.toLocaleString();let U=document.querySelector('[data-kpi="unique-fp"]');if(U){let W=new Set;(G.records||[]).forEach(ie=>{let se=ie.fingerprint||ie.fp||ie.user_fingerprint;se&&W.add(se)}),U.querySelector("[data-kpi-value]").textContent=W.size.toLocaleString()}}catch{delete b.dataset.loaded}}}let _=null,F=null,B=0;function M(){return++B}function T(b){return b===B}function P(){let b=_?$(_):"\u2014";for(let L of document.querySelectorAll('[data-kpi="session"] [data-kpi-value], [data-sess-timer]'))L.textContent!==b&&(L.textContent=b)}function D(b){let L=!!(b&&b.status==="live"&&b.started_at),O=document.querySelector('[data-kpi="messages"] [data-kpi-value]');if(O){let Y=L&&typeof b.message_count=="number"?b.message_count.toLocaleString():"\u2014";O.textContent!==Y&&(O.textContent=Y)}_=L?b.started_at:null,P(),L&&!document.hidden&&!F?F=setInterval(P,1e3):!L&&F&&(clearInterval(F),F=null)}function E(b,L){let O=document.querySelector(b);if(O){if(typeof L!="number"||L<=0){O.hidden=!0;return}O.hidden=!1,O.textContent=L>999?"999+":String(L)}}async function y(){try{let b=c();await b.prime();let L=b.get("blacklist"),O=b.get("history_stats"),Y=b.get("effects");E("[data-count-blacklist]",Array.isArray(L)?L.length:0),E("[data-count-messages]",O?.stats?.last_24h||0),E("[data-count-effects]",Array.isArray(Y?.effects)?Y.effects.length:0)}catch{}}let g=null,R=null;function $(b){let L=Math.max(0,Math.floor(Date.now()/1e3-b)),O=Math.floor(L/3600),Y=Math.floor(L%3600/60),H=L%60;return O>0?`${O}:${String(Y).padStart(2,"0")}:${String(H).padStart(2,"0")}`:`${String(Y).padStart(2,"0")}:${String(H).padStart(2,"0")}`}function A(b){let L=document.getElementById("admin-session-banner"),O=document.getElementById("sec-live-feed");if(O&&O.classList.toggle("is-idle-collapsed",!(b&&b.status==="live")),L&&L.classList.toggle("is-hero",!(b&&b.status==="live")),!L)return;let Y=b&&b.status==="live",H=g;g=b,!(!Y&&L.querySelector("[data-sess-name]"))&&(Y&&H?.status==="live"&&H.id===b.id&&H.started_at===b.started_at&&H.name===b.name&&H.viewer_end_behavior===b.viewer_end_behavior&&L.querySelector("[data-sess-timer]")||(Y?(L.hidden=!1,L.innerHTML=`
        <div class="admin-session-banner-live">
          <div class="admin-ui-dot is-success admin-session-live-dot"></div>
          <div class="admin-session-live-info">
            <span class="admin-session-live-name">${v(b.name||ServerI18n.t("dashSessFallbackName"))}</span>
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
          <div class="admin-session-live-actions" data-current-behavior="${b.viewer_end_behavior||"continue"}">
            <a class="admin-ui-action admin-session-display-link" href="#/overlay" title="${ServerI18n.t("dashSessDisplayLinkTitle")}">${ServerI18n.t("dashSessDisplayLink")}</a>
            <button type="button" class="admin-ui-action is-danger admin-session-end-btn" data-sess-action="close">${ServerI18n.t("dashSessEndBtn")}</button>
          </div>
        </div>`):(L.hidden=!1,L.innerHTML=`
        <div class="admin-session-banner-idle">
          <span class="admin-session-banner-idle-label">${ServerI18n.t("dashSessIdleLabel")}</span>
          <div class="admin-session-open-row">
            <input type="text" class="admin-ui-input admin-ui-grow admin-session-name-input" aria-label="${ServerI18n.t("dashSessNamePlaceholder")}" placeholder="${ServerI18n.t("dashSessNamePlaceholder")}" maxlength="120" data-sess-name />
            <button type="button" class="admin-ui-action is-primary admin-ui-nowrap admin-session-open-btn" data-sess-action="open">${ServerI18n.t("dashSessOpenBtn")}</button>
          </div>
          <div class="admin-session-banner-idle-hint">${ServerI18n.t("dashSessIdleHint")}</div>
        </div>`),L.dataset.bound||(L.dataset.bound="1",L.addEventListener("click",x),L.addEventListener("keydown",G=>{G.key!=="Enter"||G.isComposing||G.keyCode===229||!G.target.matches("[data-sess-name]")||(G.preventDefault(),L.querySelector('[data-sess-action="open"]')?.click())}))))}async function x(b){let L=b.target.closest("[data-sess-action]");if(!L)return;let O=L.dataset.sessAction;if(O==="open"){let Y=document.querySelector("[data-sess-name]"),H=(Y?Y.value:"").trim();if(!H){Y&&Y.focus(),window.showToast&&window.showToast(ServerI18n.t("dashToastNeedName"),!1);return}L.disabled=!0;try{let G=await window.csrfFetch("/admin/session/open",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:H})}),k=await G.json();if(!G.ok){window.showToast&&window.showToast(k.error||ServerI18n.t("dashToastOpenFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessOpened",{name:H}),!0),M(),A(k.session),r(),D(Object.assign({message_count:0},k.session))}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastOpenSessFailed"),!1)}finally{L.disabled=!1}}else if(O==="close"){let Y=g?.id,H=L.closest("[data-current-behavior]")?.dataset.currentBehavior||"continue",G=(K,U)=>`<option value="${K}"${K===H?" selected":""}>${U}</option>`,k=window.HudConfirm?.open({icon:"\u25A0",title:ServerI18n.t("dashCloseTitle"),subtitle:ServerI18n.t("cfmSubCloseSession"),severity:"danger",body:`
          <div style="font-size:13px;color:var(--hud-text,#f1f5f9);line-height:1.7;">
            ${ServerI18n.t("dashCloseBody")} ${ServerI18n.t("stageCloseNote")}
          </div>
          <label style="display:flex;flex-direction:column;gap:6px;margin-top:14px;">
            <span class="admin-ui-monolabel">${ServerI18n.t("dashCloseBehaviorLabel")}</span>
            <select id="sessCloseBehavior" class="admin-ui-select" style="width:100%">
              ${G("continue",ServerI18n.t("dashCloseBehaviorContinue"))}
              ${G("ended_screen",ServerI18n.t("dashCloseBehaviorEnded"))}
              ${G("reload",ServerI18n.t("dashCloseBehaviorReload"))}
            </select>
          </label>`,confirmLabel:ServerI18n.t("dashCloseTitle")}),N=document.getElementById("sessCloseBehavior");if(!await k)return;L.disabled=!0;try{let K=await window.csrfFetch("/admin/session/close",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_id:Y,viewer_end_behavior:N?.value})}),U=await K.json();if(!K.ok){window.showToast&&window.showToast(U.error||ServerI18n.t("dashToastCloseFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessClosed"),!0),M(),A({status:"idle",viewer_end_behavior:U.archived&&U.archived.viewer_end_behavior||"continue"}),D(null),r()}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastCloseSessFailed"),!1)}finally{L.disabled=!1}}}async function q(){try{let b=M(),L=await fetch("/admin/session/current",{credentials:"same-origin"});if(!L.ok)return;let O=await L.json();if(!T(b))return;A(O),D(O)}catch{}}function S(){R||(q(),R=setInterval(q,1e4))}function m(){M(),clearInterval(R),clearInterval(F),R=F=null}let l=null,w=null,d=0;function i(){let b=document.querySelector("[data-overlay-pill]"),L=w;if(!b||!L)return;let O=L.live&&L.count>0;b.classList.toggle("is-on",!!O),b.classList.toggle("is-off",!O);let Y=b.querySelector("[data-overlay-pill-state]");if(Y){let H=L.live==null?"uiDisplayUnavailable":L.live?L.count===0?"uiDisplayDisconnected":"statusOn":"statePaused",G=ServerI18n.t(H);Y.dataset.i18n=H,Y.textContent!==G&&(Y.textContent=G)}}async function a(){document.querySelector("[data-overlay-pill]")&&await t(!1)}function s(){i();let b=document.querySelector("[data-cockpit-overlay]"),L=window.AdminOverlayControl,O=w;if(!b||!L||!O)return;b.classList.toggle("is-on",O.live&&O.count>0);let Y=(N,K)=>{N.textContent!==K&&(N.textContent=K)},H=b.querySelector("[data-cockpit-status]");H&&Y(H,L.statusText(O.live,O.count));let G=b.querySelector("[data-cockpit-lost]");G&&(G.hidden=!O.lost,O.lost&&Y(G.querySelector("[data-cockpit-lost-text]"),ServerI18n.t("stageLost",{n:O.lost})));let k=b.querySelector('[data-cockpit-action="toggle"]');k&&(k.disabled=O.live==null,k.dataset.i18n=k.disabled?"uiDisplayRetrying":L.toggleKey(O.live),Y(k,ServerI18n.t(k.dataset.i18n)),k.dataset.next=k.disabled?"":O.live?"standby":"live")}async function r(){let b=document.querySelector("[data-cockpit-overlay]");!b||b.offsetParent===null||await t()}let u=0,h=35e3;function o(){Date.now()-u<h||r()}let e=0;async function t(b=!0){let L=d,O=++e,Y=null,H;try{let k=await fetch("/overlay_status",{credentials:"same-origin"});if(k.ok){let N=await k.json();Number.isInteger(N.overlay_count)&&N.overlay_count>=0&&(Y=N.overlay_count),H=N.mode}}catch{}if(b&&H!=="live"&&H!=="standby")try{let k=await fetch("/admin/broadcast/status",{credentials:"same-origin"});k.ok&&(H=(await k.json()).mode)}catch{}if(L!==d||O!==e)return;let G=H==="live"||H==="standby";w={live:G?H==="live":w?.live??null,count:G?Y:Y??w?.count??null,lost:w?.lost??0},s()}document.addEventListener("admin-overlay-state",b=>{u=Date.now();let L=b&&b.detail||{};L.session&&L.session.id!==g?.id&&(M(),A(L.session),q()),d+=1,w={live:L.live??null,count:L.count===void 0?w?.count??null:L.count,lost:L.lost===void 0||L.lost===null?w?.lost??0:L.lost},s()});let n=null;function f(b){if(b!==n&&(n=b,m(),clearInterval(l),l=null,!!b)){if(b!=="live"){b!=="overlay"&&a();return}I(),p(),document.getElementById("admin-session-banner")&&S(),r(),l=setInterval(o,5e3)}}document.addEventListener("admin-panel-rendered",()=>f(null)),document.addEventListener("admin-route-applied",b=>{f(document.hidden?null:b.detail.route),b.detail.route==="live"&&s()}),document.addEventListener("visibilitychange",()=>{let b=document.querySelector(".admin-dash-grid")?.dataset.activeRoute;f(document.hidden?null:b)});function I(){let b=document.querySelector("[data-cockpit-overlay]");if(!b||b.dataset.bound)return;b.dataset.bound="1",b.addEventListener("click",async Y=>{let H=Y.target.closest("[data-cockpit-action]");if(!H)return;let G=H.dataset.cockpitAction;if(G==="clear"){window.AdminOverlayControl?.clearScreen();return}G==="toggle"&&(await window.AdminOverlayControl?.setDisplay(H.dataset.next==="live"),r())});let L=b.parentElement&&b.parentElement.querySelector('[data-cockpit-action="idle-qr"]');L&&L.addEventListener("click",C);let O=b.parentElement&&b.parentElement.querySelector('[data-cockpit-action="poll"]');O&&O.addEventListener("click",()=>{location.hash="#/polls"})}async function C(){let b;try{let H=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!H.ok)throw new Error("HTTP "+H.status);b=await H.json()}catch{window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1);return}let L=document.createElement("div"),O=document.createElement("div");if(O.className="admin-soh-qr",O.innerHTML=b.svg,L.appendChild(O),b.source==="unavailable"){let H=document.createElement("p");H.className="admin-soh-urlwarn",H.textContent=b.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:b.blocked_host}):ServerI18n.t("joinUrlLocalOnly"),L.appendChild(H)}await window.HudConfirm?.open({icon:"\u25A6",titleText:b.url,body:L,severity:"info",confirmLabel:ServerI18n.t("copyBtn"),cancelLabel:ServerI18n.t("close"),width:360})&&window.AdminUtils.copyText(b.url)}window.AdminDashboard={refreshSidebarBadges:y,refreshSessionBanner:q,startSessionPolling:S,stopSessionPolling:m,refreshCockpitOverlay:r,renderCockpitOverlay:s}})()});var At=we(()=>{(function(){"use strict";let c="sec-viewer-config-defaults",v="sec-overlay-layout",p="sec-viewer-config-limits",_=["sec-themes",c,"sec-viewer-theme",p],F=["sec-color","sec-opacity","sec-fontsize","sec-speed","sec-fontfamily","sec-layout"],B=window.AdminUtils&&window.AdminUtils.escapeHtml||function(j){return String(j).replace(/[&<>"']/g,function(z){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[z]})},M=window.DANMU_CONFIG?.settingRanges||{},T=Object.fromEntries(Object.entries({Opacity:{min:20,max:100,step:1,unit:"%"},FontSize:{min:16,max:64,step:2,unit:"px"},Speed:{min:.5,max:3,step:.1,unit:"\xD7"}}).map(([j,z])=>{let J=M[j]||{};return[j,{...z,min:Number.isFinite(Number(J.min))?Number(J.min):z.min,max:Number.isFinite(Number(J.max))?Number(J.max):z.max}]})),P=[14,20,32,44,64],D=window.DANMU_CONFIG?.defaultColorPalette||[],E=[{value:"scroll",labelKey:"layoutPresetScroll",icon:"\u2192"},{value:"top_fixed",labelKey:"layoutPresetTop",icon:"\u2580"},{value:"bottom_fixed",labelKey:"layoutPresetBottom",icon:"\u2584"},{value:"float",labelKey:"layoutPresetCenter",icon:"\u25A0"},{value:"rise",labelKey:"layoutPresetSide",icon:"\u258C"}],y={stroke:[{value:"none",labelKey:"themeStrokeNone"},{value:"thin",labelKey:"themeStrokeThin"},{value:"thick",labelKey:"themeStrokeThick"}],shadow:[{value:"none",labelKey:"themeShadowNone"},{value:"soft",labelKey:"themeShadowSoft"},{value:"strong",labelKey:"themeShadowStrong"}]};function g(j,z){if(window.ServerI18n&&typeof window.ServerI18n.t=="function"){let J=window.ServerI18n.t(j,z);if(J&&J!==j)return J}return j}let R={};function $(j){if(R[j]!=null)return R[j];let z=T[j];return z?z.step:1}function A(j,z){R[j]=Number(z)||$(j)}let x={options:null,fonts:[],allowlistEdit:{},paletteBusy:!1,paletteDraft:"#38BDF8",paletteInvalid:!1,palettePreview:null,paletteNotice:null},q=[{value:"png",label:"PNG"},{value:"jpg",label:"JPG"},{value:"gif",label:"GIF"},{value:"webp",label:"WebP"}],S=["Color","FontFamily","Layout"];function m(j){return S.indexOf(j)!==-1}function l(j){let z=x.options&&x.options[j],J=z&&z[1];return Array.isArray(J)?J.slice():[]}function w(j){return j==="Color"?D.map(z=>z.replace(/^#/,"").toUpperCase()):j==="Layout"?E.map(z=>z.value):j==="FontFamily"?(x.fonts&&x.fonts.length?x.fonts:["NotoSansTC","Inter"]).map(J=>typeof J=="string"?J:J.name||J.family||"").filter(Boolean):[]}function d(j,z){return j==="Color"?String(z||"").replace(/^#/,"").toUpperCase():String(z||"")}function i(){return`
      <div id="${c}" class="admin-dsp2-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-dsp2-grid">
          <div class="admin-dsp2-list" id="dsp2-list">
            <div class="admin-dsp2-list-head" aria-hidden="true">
              <span>${B(g("displayColParam"))}</span>
              <span>${B(g("displayColValue"))}</span>
              <span class="admin-dsp2-list-head-right">${B(g("displayColAudience"))}</span>
            </div>
            <div id="dsp2-rows">
              ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):B(g("loading"))}
            </div>
          </div>

          <div class="admin-dsp2-rail">
            <div class="admin-dsp2-card admin-dsp2-preview" id="dsp2-preview">
              <div class="admin-dsp2-preview-head">
                <span class="admin-ui-monolabel">${B(g("mlLivePreview"))}</span>
              </div>
              <div class="admin-dsp2-preview-stage" data-preview-stage>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-1" data-preview-pill="1">
                  <span class="admin-dsp2-preview-tag">@guest1</span>
                  <span data-preview-text>${B(g("displayPreviewSample1"))}</span>
                </div>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-2" data-preview-pill="2">
                  <span class="admin-dsp2-preview-tag">@guest2</span>
                  <span>${B(g("displayPreviewSample2"))}</span>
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
                \u21BA ${B(g("displayDeployRevert"))}
              </button>
              <button type="button" class="admin-dsp2-btn admin-dsp2-btn-ghost" id="dsp2-export">
                \u2197 ${B(g("displayExportJson"))}
              </button>
            </div>
          </div>
        </div>

        <!-- \u89C0\u773E\u5916\u90E8\u5716\u7247\uFF085.8.0\uFF09\u3002\u9810\u8A2D\u95DC\u9589\uFF1B\u5224\u65B7\u5728\u4F3A\u670D\u5668\uFF08/fire\uFF09\uFF0C\u9019\u88E1\u53EA\u8B80\u5BEB
             /admin/viewer-images\u3002\u95DC\u9589\u6642\u7DB2\u7AD9\u8207\u683C\u5F0F\u5169\u5217\u6536\u8D77\u4F86\u3002 -->
        <div id="viewer-images-group">
          <div class="admin-ui-group-label">${B(g("viGroupLabel"))}</div>
          <div class="admin-ui-group">
            <label class="admin-ui-group-row" for="viewer-images-enabled">
              <span class="lbl">${B(g("viAllowExternal"))}</span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" id="viewer-images-enabled" data-vi-toggle />
              </span>
            </label>
            <div class="admin-ui-group-row is-tall admin-vi-row" data-vi-row style="display:none">
              <label class="lbl" for="viewer-images-hosts">${B(g("viHosts"))}</label>
              <span class="val admin-vi-hosts">
                <textarea id="viewer-images-hosts" class="admin-ui-input" rows="3" spellcheck="false"
                  autocapitalize="off" autocomplete="off"
                  placeholder="${B(g("viHostsPlaceholder"))}"></textarea>
              </span>
            </div>
            <div class="admin-ui-group-row admin-vi-row" data-vi-row style="display:none" role="group"
                 aria-labelledby="viewer-images-ext-label">
              <span class="lbl" id="viewer-images-ext-label">${B(g("viExtensions"))}</span>
              <span class="val admin-vi-exts" id="viewer-images-extensions">
                ${q.map(j=>`
                <label class="admin-vi-ext">
                  <input type="checkbox" class="admin-ui-checkbox" data-vi-ext="${j.value}" />
                  <span>${j.label}</span>
                </label>`).join("")}
              </span>
            </div>
          </div>
        </div>
      </div>`}function a(){return`
      <details id="${v}" class="admin-dsp2-fold lg:col-span-2" data-dsp-fold data-tpl="C">
        <summary class="admin-ui-page-title">${B(g("overlayLayoutFoldTitle"))}</summary>
        <div class="admin-dsp2-page hud-page-stack">
          <div class="admin-ui-group-label">${B(g("dlGroupLayout"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${B(g("dlMaxTracks"))}
                <span class="sub">${B(g("dlMaxTracksHint"))}</span>
              </span>
              <span class="val admin-ui-stepper" data-dl-stepper="max_tracks">
                <button type="button" data-dl-step="-1">\u2212</button>
                <span class="stepper-val" data-dl-value="max_tracks">\u2014</span>
                <button type="button" data-dl-step="1">+</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${B(g("dlAvoidOverlap"))}
                <span class="sub">${B(g("dlAvoidOverlapHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="avoid_overlap" />
              </span>
            </div>
          </div>

          <div class="admin-ui-group-label">${B(g("dlGroupArea"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${B(g("dlAreaTop"))}</span>
              <span class="val">
                <input type="range" min="0" max="90" step="5" data-dl-range="area_top" />
                <span class="stepper-val" data-dl-value="area_top">\u2014</span>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${B(g("dlAreaHeight"))}</span>
              <span class="val">
                <input type="range" min="10" max="100" step="5" data-dl-range="area_height" />
                <span class="stepper-val" data-dl-value="area_height">\u2014</span>
              </span>
            </div>
          </div>

          <!-- \u6295\u5F71\u5B89\u5168\u5340\u8207\u6DFA\u5E95\u63CF\u908A\uFF08\u8A2D\u8A08\u7A3F 16 \xB7 OS1\uFF0FOS2\uFF09\u3002 -->
          <div class="admin-ui-group-label">${B(g("dlGroupStage"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${B(g("dlSafeArea"))}
                <span class="sub">${B(g("dlSafeAreaHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="safe_area">
                <button type="button" data-dl-opt="0">0%</button>
                <button type="button" data-dl-opt="5">5%</button>
                <button type="button" data-dl-opt="8">8%</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${B(g("dlStrokeMode"))}
                <span class="sub">${B(g("dlStrokeModeHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="stroke_mode">
                <button type="button" data-dl-opt="auto">${B(g("dlStrokeAuto"))}</button>
                <button type="button" data-dl-opt="always">${B(g("dlStrokeAlways"))}</button>
                <button type="button" data-dl-opt="never">${B(g("dlStrokeNever"))}</button>
              </span>
            </div>
            <!-- 2026-09-08\uFF1A\u6253\u5B57\u6295\u7968\u6703\u8B93\u5927\u87A2\u5E55\u51FA\u73FE\u4E00\u6574\u7247 A / B / C / D\u3002\u4E0D\u85CF\u8D77\u4F86\uFF0C
                 \u800C\u662F\u8ABF\u6697\u3002\u4E00\u6B21\u6309\u4E0B\u5373\u6295\u7968\uFF08POST /poll/vote\uFF09\u4E0D\u7522\u751F\u5F48\u5E55\uFF0C\u4E0D\u53D7\u5F71\u97FF\u3002 -->
            <div class="admin-ui-group-row">
              <span class="lbl">${B(g("dlDimPollVotes"))}
                <span class="sub">${B(g("dlDimPollVotesHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="dim_poll_votes" />
              </span>
            </div>
            <div class="admin-ui-group-row is-tall" data-dl-row="poll_vote_opacity">
              <span class="lbl">${B(g("dlPollVoteOpacity"))}
                <span class="sub">${B(g("dlPollVoteOpacityHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="poll_vote_opacity">
                <button type="button" data-dl-opt="15">15%</button>
                <button type="button" data-dl-opt="25">25%</button>
                <button type="button" data-dl-opt="40">40%</button>
              </span>
            </div>
          </div>
        </div>
      </details>`}let s=[{key:"Opacity",labelKey:"displayLabelOpacity",kind:"slider",fmt:j=>`${Math.round(j)}%`},{key:"FontSize",labelKey:"displayLabelFontSize",kind:"size",fmt:j=>`${j}px`},{key:"Speed",labelKey:"displayLabelSpeed",kind:"slider",fmt:j=>`${(+j).toFixed(1)}\xD7`},{key:"Color",labelKey:"displayLabelColor",kind:"color",fmt:j=>`#${String(j||"").replace(/^#/,"").toUpperCase()||"\u2014"}`},{key:"FontFamily",labelKey:"displayLabelFontFamily",kind:"pick",fmt:j=>j||"\u2014"},{key:"Layout",labelKey:"displayLabelLayout",kind:"pick",fmt:j=>r(j)},{key:"Effects",labelKey:"displayLabelEffect",kind:"effects",fixed:!0},{key:"stroke",labelKey:"themeDetailStroke",kind:"theme",fixed:!0},{key:"shadow",labelKey:"themeDetailShadow",kind:"theme",fixed:!0}];function r(j){let z=E.find(J=>J.value===j);return z?g(z.labelKey):j||"\u2014"}function u(j){let z=window.AdminThemes;return z&&typeof z.segOf=="function"?z.segOf(j):null}function h(j){let z=x.options||{};if(j.kind==="theme")return!1;if(j.kind==="effects")return!z.Effects||z.Effects[0]!==!1;let J=z[j.key];return!!(J&&J[0]!==!1)}function o(j){let z=window.AdminThemes,J=z&&typeof z.styleDefaults=="function"?z.styleDefaults():null;return J&&J[j]||null}function e(j){let z=o(j);return z&&z.source==="theme"?z.value:(x.options&&x.options[j]||[])[3]}function t(j){if(j.key!=="Color"&&j.key!=="FontFamily")return"";let z=o(j.key);return z?z.source==="theme"?`<span class="admin-ui-chip" data-source-chip="theme">${B(g("styleFromTheme"))}</span>`:z.rejected?`<span class="admin-ui-chip is-warn" data-source-chip="rejected"
        title="${B(String(z.theme_value||""))}">${B(g("styleThemeValueUnused"))}</span>`:"":""}function n(j){let z=h(j),J=f(j);return(J?`<div class="admin-dsp2-value-badge ${z?"is-on":""}" data-value-badge>${B(J)}</div>`:"")+t(j)}function f(j){if(j.key==="Color"||j.key==="FontFamily")return j.fmt(e(j.key));if(j.kind==="theme"){let ne=u(j.key),ue=y[j.key].find(me=>me.value===ne);return ue?g(ue.labelKey):"\u2014"}if(j.kind==="effects")return"";let J=(x.options&&x.options[j.key]||[])[3];return j.fmt?j.fmt(J):J!=null?String(J):"\u2014"}function I(j,z){let J=z[3],ne=T[j.key],ue=h(j);if(j.kind==="slider"){let me=ne,he=J!=null?Number(J):me.min,Se=isFinite(he)?he:me.min,Ee=(Se-me.min)/Math.max(1e-6,me.max-me.min)*100,_e=B(g(j.labelKey));return`
        <div class="admin-dsp2-track" data-track="${j.key}">
          <input type="number" class="admin-dsp2-num" data-num-key="${j.key}" data-num-index="3"
            aria-label="${_e}"
            min="${me.min}" max="${me.max}" step="${$(j.key)}" value="${B(String(Se))}" />
          <div class="admin-dsp2-slider">
            <div class="admin-dsp2-slider-track">
              <div class="admin-dsp2-slider-fill" style="width:${Ee.toFixed(2)}%"></div>
              <div class="admin-dsp2-slider-thumb" style="left:calc(${Ee.toFixed(2)}% - 8px)"></div>
            </div>
            <input type="range" class="admin-dsp2-range" data-range-key="${j.key}" aria-label="${_e}"
              min="${me.min}" max="${me.max}" step="${$(j.key)}" value="${B(String(Se))}" />
            <div class="admin-dsp2-slider-axis">
              <span>${me.min}${me.unit}</span><span>${me.max}${me.unit}</span>
            </div>
          </div>
        </div>`}if(j.kind==="size"){let me=Number(J);return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${P.map(he=>{let Se=me===he;return`<button type="button" class="admin-dsp2-fchip ${Se?"is-active":""}"
              data-chip-key="FontSize" data-chip-value="${he}" aria-pressed="${Se}">${he}</button>`}).join("")}
        </div>`}if(j.kind==="color"){let me="#"+String(J||"FFFFFF").replace(/^#/,"").toUpperCase();return`
        <div class="admin-dsp2-swatches">
          ${G().map(he=>{let Se=he.slice(1),Ee=he.toUpperCase()===me;return`<button type="button" class="admin-dsp2-swatch ${Ee?"is-active":""}"
              data-chip-key="Color" data-chip-value="${Se}"
              style="background:${he}" aria-label="${he}" aria-pressed="${Ee}"></button>`}).join("")}
          <label class="admin-dsp2-swatch-custom" title="${B(g("specificColor"))}">
            <span class="sr-only">${B(g("specificColor"))}</span>
            <input type="color" data-num-key="Color" data-num-index="3"
              value="${B(me)}" />
          </label>
        </div>
      `}if(j.key==="FontFamily"){let me=(x.fonts&&x.fonts.length?x.fonts:["NotoSansTC","Inter"]).map(ke=>{let Fe=typeof ke=="string"?ke:ke.name||ke.family||"",Oe=typeof ke=="string"?ke:ke.label||ke.name||ke.family||"";return{value:Fe,label:Oe}}).filter(ke=>ke.value),he=String(J||""),Se=ue&&!!x.allowlistEdit.FontFamily,Ee=Se?x.allowlistEdit.FontFamily:new Set(l("FontFamily").map(ke=>d("FontFamily",ke))),_e=!Se&&Ee.size===0;return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${me.map(ke=>{let Fe=ke.value===he,Oe=Se?Ee.has(ke.value):_e||Ee.has(ke.value),He=["admin-dsp2-tchip",Fe?"is-active":"",Se?"is-editing":"",ue&&!Oe?"is-blocked":""].filter(Boolean).join(" "),Ge=Se?`data-allow-key="FontFamily" data-allow-value="${B(ke.value)}"`:`data-chip-key="FontFamily" data-chip-value="${B(ke.value)}"`;return`<button type="button" class="${He}" ${Ge}
              aria-pressed="${Se?Oe?"true":"false":Fe?"true":"false"}">
              ${Se?`<span class="admin-dsp2-allow-mark">${Oe?"\u2713 ":""}</span>`:""}${B(ke.label)}
            </button>`}).join("")}
          <a class="admin-dsp2-link" href="#/assets/fonts">${B(g("adminRouteTitle_fonts"))} \u203A</a>
        </div>
        ${C(j)}
      `}if(j.key==="Layout"){let me=String(J||"scroll"),he=ue&&!!x.allowlistEdit.Layout,Se=he?x.allowlistEdit.Layout:new Set(l("Layout").map(_e=>d("Layout",_e))),Ee=!he&&Se.size===0;return`
        <div class="admin-dsp2-tiles">
          ${E.map(_e=>{let ke=_e.value===me,Fe=he?Se.has(_e.value):Ee||Se.has(_e.value),Oe=["admin-dsp2-tile",ke?"is-active":"",he?"is-editing":"",ue&&!Fe?"is-blocked":""].filter(Boolean).join(" "),He=he?`data-allow-key="Layout" data-allow-value="${_e.value}"`:`data-chip-key="Layout" data-chip-value="${_e.value}"`;return`<button type="button" class="${Oe}" ${He}
              aria-pressed="${he?Fe?"true":"false":ke?"true":"false"}">
              <span class="admin-dsp2-tile-icon" aria-hidden="true">${_e.icon}</span>
              <span class="admin-dsp2-tile-label">${g(_e.labelKey)}</span>
              ${he?`<span class="admin-dsp2-allow-mark">${Fe?"\u2713":""}</span>`:""}
            </button>`}).join("")}
        </div>
        ${C(j)}
      `}if(j.kind==="effects")return`<a class="admin-dsp2-link" href="#/effects">${B(g("adminNavEffects"))} \u203A</a>`;if(j.kind==="theme"){let me=u(j.key);return`
        <span class="admin-ui-seg admin-dsp2-seg" data-theme-seg="${j.key}" role="group"
              aria-label="${B(g(j.labelKey))}">
          ${y[j.key].map(he=>{let Se=he.value===me;return`<button type="button" data-theme-opt="${he.value}" class="${Se?"is-active":""}"
              aria-pressed="${Se?"true":"false"}">${B(g(he.labelKey))}</button>`}).join("")}
        </span>`}return""}function C(j){if(!m(j.key)||!h(j))return"";let z=!!x.allowlistEdit[j.key],J=l(j.key),ne=w(j.key).length||0,ue=J.length>0?g("displayAllowSummaryPartial",{n:J.length,total:ne,label:b(j.key)}):g("displayAllowSummaryAll",{total:ne});return`
      <div class="admin-dsp2-allow-controls" data-allow-controls="${j.key}">
        <span class="admin-dsp2-allow-summary" data-allow-summary="${j.key}">${B(ue)}</span>
        ${z?`
          <button type="button" class="admin-dsp2-allow-btn is-apply" data-allow-action="apply" data-allow-key="${j.key}">${B(g("displayApply"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-cancel" data-allow-action="cancel" data-allow-key="${j.key}">${B(g("cancel"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-clear" data-allow-action="clear" data-allow-key="${j.key}">${B(g("displayAllowAllBtn"))}</button>
        `:`
          <button type="button" class="admin-dsp2-allow-btn" data-allow-action="edit" data-allow-key="${j.key}">${B(g("displayEditAllowlistTitle"))}</button>
        `}
      </div>`}function b(j){return g(j==="Color"?"displayLabelColor":j==="FontFamily"?"displayLabelFontFamily":j==="Layout"?"displayLabelLayout":"displayLabelOption")}function L(j,z){if(j.kind!=="slider"&&j.kind!=="size"||!h(j))return"";let J=T[j.key],ne=z[1]!=null?z[1]:J.min,ue=z[2]!=null?z[2]:J.max,me=$(j.key),he=(Se,Ee,_e,ke)=>`
        <label class="admin-dsp2-band-cell">
          <span class="admin-ui-monolabel">${B(g(Se))}</span>
          <span class="admin-dsp2-band-input">
            <input type="number" data-num-key="${j.key}" data-num-index="${Ee}" ${ke}
              value="${B(String(_e))}" />
            ${J.unit?`<span>${J.unit}</span>`:""}
          </span>
        </label>`;return`
      <div class="admin-dsp2-band">
        ${he("displayMinAudience",1,ne,`min="${J.min}" max="${J.max}" step="${me}"`)}
        ${he("displayMaxAudience",2,ue,`min="${J.min}" max="${J.max}" step="${me}"`)}
        ${he("mlStep","step",me,'min="0.1" step="0.1"')}
      </div>`}function O(j){let z=h(j),J=B(g(j.labelKey)+" \xB7 "+g("displayColAudience")),ne=B(g(z?"displayCustomizable":"displayLocked")),ue=j.fixed?`disabled aria-disabled="true" data-fixed-toggle="${j.key}"`:`data-toggle-key="${j.key}"`;return`
      <button type="button" class="admin-dsp2-pill ${z?"is-on":""}" ${ue}
        aria-pressed="${z?"true":"false"}" aria-label="${J}">
        <span class="admin-dsp2-pill-track" aria-hidden="true"><span class="admin-dsp2-pill-thumb"></span></span>
        <span class="admin-dsp2-pill-label">${ne}</span>
      </button>`}function Y(j){let z=x.options&&x.options[j.key]||[!1,"","",""],J=h(j),ne=j.kind==="color"&&J?'<div class="admin-dsp2-row-ext admin-color-palette" data-row-ext="Color" data-admin-color-palette></div>':"";return`
      <div class="admin-dsp2-row ${J?"is-on":"is-off"} ${j.fixed?"is-fixed":""}" data-row-key="${j.key}">
        <div class="admin-dsp2-cell-label">
          <div class="admin-dsp2-cell-label-name">${B(g(j.labelKey))}</div>
          <div class="admin-dsp2-cell-badges" data-row-badges>${n(j)}</div>
        </div>
        <div class="admin-dsp2-cell-center">
          <div class="admin-dsp2-picker" data-picker-host>${I(j,z)}</div>
          <div class="admin-dsp2-band-host" data-band-host>${L(j,z)}</div>
        </div>
        <div class="admin-dsp2-cell-toggle">${O(j)}</div>
      </div>${ne}`}function H(){let j=document.getElementById("dsp2-rows");if(j){if(!x.options){j.innerHTML=`${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):B(g("loading"))}`;return}j.innerHTML=s.map(Y).join(""),U(),se()}}function G(){let j=l("Color");return[...new Set((j.length?j:D).map(z=>"#"+String(z).replace(/^#/,"").toUpperCase()).filter(z=>/^#[0-9A-F]{6}$/.test(z)))]}function k(j){let z=j.slice(1).match(/.{2}/g).map(J=>{let ne=parseInt(J,16)/255;return ne<=.04045?ne/12.92:((ne+.055)/1.055)**2.4});return z[0]*.2126+z[1]*.7152+z[2]*.0722>.179?"var(--slate-950)":"var(--color-white)"}function N(j,z="error"){x.paletteNotice={message:j,type:z};let J=document.querySelector("[data-palette-feedback]");J&&(J.textContent=j,J.classList.toggle("is-error",z==="error"))}function K(j,z=!0){let J=document.querySelector("[data-admin-color-palette]"),ne=J?.querySelector("[data-palette-preview-text]");!ne||!/^#[0-9A-F]{6}$/i.test(j)||(x.palettePreview=j.toUpperCase(),ne.style.color=j,J.querySelector("[data-palette-preview-code]").textContent=j.toUpperCase(),J.querySelectorAll("[data-palette-preview]").forEach(ue=>{let me=ue.dataset.palettePreview===j.toUpperCase();ue.setAttribute("aria-pressed",String(me)),ue.closest(".admin-color-palette-chip").classList.toggle("is-previewing",me)}),z&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(ne.getAnimations().forEach(ue=>ue.cancel()),ne.animate([{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.7,.2,1)"})))}function U(){let j=document.querySelector("[data-admin-color-palette]");if(!j||!x.options)return;let z=G(),J=(x.options.ViewerColorPicker||[!0])[0]!==!1,ne=x.paletteBusy?"disabled":"",ue=x.palettePreview||z[0],me=B(x.paletteDraft),he=x.paletteNotice;j.setAttribute("aria-busy",String(x.paletteBusy)),j.innerHTML=`
      <div class="admin-color-palette-head">
        <div>
          <h3 class="admin-color-palette-title">${B(g("viewerPaletteTitle"))}</h3>
          <p class="admin-color-palette-note">${B(g("viewerPaletteHint"))}</p>
        </div>
        <span class="admin-color-palette-count"><strong data-palette-count>${z.length}</strong><span>${B(g("viewerPaletteCountUnit"))}</span></span>
      </div>
      <div class="admin-color-palette-body">
        <div class="admin-color-palette-editor">
          <div class="admin-color-palette-list">
            ${z.map((Se,Ee)=>`<div class="admin-color-palette-chip" style="--palette-color:${Se};--palette-ink:${k(Se)}">
              <button type="button" class="admin-color-palette-sample" data-palette-preview="${Se}"
                aria-label="${B(g("viewerPalettePreviewColor",{color:Se}))}" aria-pressed="${Se===ue}" ${ne}>
                <span class="admin-color-palette-number" aria-hidden="true">${String(Ee+1).padStart(2,"0")}</span>
                <span class="admin-color-palette-tick" aria-hidden="true">\u2713</span>
              </button>
              <code>${Se}</code>
              <button type="button" class="admin-color-palette-remove" data-palette-remove="${Se}" ${z.length<=1?"disabled":ne}
                aria-label="${B(g("viewerPaletteRemove",{color:Se}))}"><span aria-hidden="true">\xD7</span></button>
            </div>`).join("")}
          </div>
          <div class="admin-color-palette-compose">
            <label class="admin-color-palette-compose-label" for="adminPaletteHex">${B(g("viewerPaletteAdd"))}</label>
            <div class="admin-color-palette-add">
              <label class="admin-color-palette-picker">
                <span class="sr-only">${B(g("viewerCustomColor"))}</span>
                <input type="color" value="${/^#[0-9A-F]{6}$/i.test(x.paletteDraft)?me:"#38bdf8"}" data-palette-picker ${ne} />
              </label>
              <input id="adminPaletteHex" class="admin-color-palette-code" type="text" data-palette-hex value="${me}"
                ${x.paletteInvalid?'aria-invalid="true"':""}
                placeholder="#RRGGBB" maxlength="7" spellcheck="false" autocomplete="off" ${ne} />
              <button type="button" class="admin-color-palette-add-btn" data-palette-add ${z.length>=64?"disabled":ne}>
                <span aria-hidden="true">\uFF0B</span> ${B(g("viewerPaletteAdd"))}
              </button>
            </div>
            <p class="admin-color-palette-note">${B(g(z.length>=64?"viewerPaletteLimit":"viewerPaletteMinimum"))}</p>
            <p class="admin-color-palette-feedback ${he?.type==="error"?"is-error":""}" data-palette-feedback role="status" aria-live="polite">${he?B(he.message):""}</p>
          </div>
        </div>
        <aside class="admin-color-palette-aside">
          <div class="admin-color-palette-stage">
            <div class="admin-color-palette-stage-head"><span>${B(g("viewerPalettePreview"))}</span><span class="admin-color-palette-stage-dot" aria-hidden="true"></span></div>
            <div class="admin-color-palette-stage-content"><span data-palette-preview-text>${B(g("viewerPreviewSample"))}</span></div>
            <div class="admin-color-palette-stage-foot"><span data-palette-preview-code>${ue}</span><span aria-hidden="true">\u2192</span></div>
          </div>
          <p class="admin-color-palette-note admin-color-palette-preview-hint">${B(g("viewerPalettePreviewHint"))}</p>
          <label class="admin-color-palette-policy">
            <span><strong>${B(g("viewerPaletteAllowPicker"))}</strong>
              <span class="admin-color-palette-note">${B(g("viewerPaletteAllowPickerHint"))}</span></span>
            <span class="admin-color-palette-switch">
              <input type="checkbox" data-viewer-color-picker ${J?"checked":""} ${ne} />
              <span class="admin-color-palette-switch-track" aria-hidden="true"></span>
            </span>
          </label>
          <div class="admin-color-palette-sync" role="status"><span aria-hidden="true"></span><span data-palette-sync-status>${B(g("viewerPaletteSync"))}</span></div>
        </aside>
      </div>`,K(ue,!1)}async function W(j,z){if(x.paletteBusy)return;let J=document.querySelector("[data-admin-color-palette]");x.paletteBusy=!0,J.setAttribute("aria-busy","true"),J.querySelector("[data-palette-sync-status]").textContent=g("viewerPaletteSaving"),J.querySelectorAll("input, button").forEach(me=>{me.disabled=!0});let ne=await Le("Color",j);x.paletteBusy=!1,x.paletteNotice={type:ne?"success":"error",message:g(ne?"viewerPaletteSaved":"updateFailed")},ne&&z&&(x.palettePreview=z),U(),(z&&ne?J.querySelector(`[data-palette-preview="${z}"]`):J.querySelector("[data-palette-hex]"))?.focus({preventScroll:!0})}function ie(j,z){let J=x.options&&x.options[j];return J&&J[3]!=null?J[3]:z}function se(){let j=document.querySelector("[data-preview-stage]"),z=document.querySelector("[data-preview-pill='1']"),J=document.querySelector("[data-preview-pill='2']"),ne=document.querySelector("[data-preview-foot-l]"),ue=document.querySelector("[data-preview-foot-r]");if(!j||!z||!J||!x.options)return;let me=Number(ie("FontSize",32)),he=Number(ie("Opacity",92)),Se=Number(ie("Speed",1)),Ee="#"+String(e("Color")||ie("Color","7DD3FC")).replace(/^#/,""),_e=String(e("FontFamily")||ie("FontFamily","NotoSansTC")),ke=String(ie("Layout","scroll")),Fe=Math.min(me,36),Oe=Math.max(0,Math.min(100,he))/100,He=window.AdminThemes&&window.AdminThemes.activeStyles&&window.AdminThemes.activeStyles()||{},Ge=He.textStroke?Math.max(0,Math.min(6,Number(He.strokeWidth)||0)):0,Ze=/^#[0-9a-fA-F]{3,8}$/.test(String(He.strokeColor||""))?He.strokeColor:"#000000",nt=He.textShadow?Math.max(0,Math.min(40,Number(He.shadowBlur)||0)):0;z.style.fontSize=Fe+"px",z.style.color=Ee,z.style.opacity=Oe.toFixed(2),z.style.fontFamily=_e+", system-ui, sans-serif",z.style.webkitTextStroke=Ge?`${Ge}px ${Ze}`:"",z.style.paintOrder=Ge?"stroke fill":"",z.style.textShadow=nt?`0 0 ${nt}px ${Ee}`:"none",J.style.fontSize=(Fe*.78).toFixed(0)+"px",J.style.opacity=(Oe*.9).toFixed(2),J.style.fontFamily=_e+", system-ui, sans-serif",j.dataset.layout=ke,ne&&(ne.textContent=`${r(ke)} \xB7 ${me}px \xB7 ${(+Se).toFixed(1)}\xD7`),ue&&(ue.textContent=g("displayOpacitySuffix",{n:Math.round(he)}))}let de=["Color","ViewerColorPicker","FontFamily"];function ge(j){de.includes(j)&&window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh()}async function be(j,z){try{let J=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:j,enabled:!!z})});if(!J.ok)throw new Error("toggle "+J.status);Array.isArray(x.options[j])||(x.options[j]=[!1,"","",""]),x.options[j][0]=!!z,z||delete x.allowlistEdit[j],H(),ge(j),j==="ViewerColorPicker"?document.querySelector("[data-viewer-color-picker]")?.focus({preventScroll:!0}):document.querySelector(`[data-toggle-key="${j}"]`)?.focus({preventScroll:!0});let ne=s.find(me=>me.key===j),ue=j==="ViewerColorPicker"?g("viewerPaletteAllowPicker"):ne?g(ne.labelKey):j;window.showToast&&window.showToast(`${ue} ${g("settingsUpdated")}`,!0)}catch(J){console.warn("[admin-display] toggle failed:",J),window.showToast&&window.showToast(g("updateFailed"),!1),await te(),H()}}async function $e(j,z,J){try{let ne=J;if(j==="Color"){let me=String(ne).replace(/^#/,"");if(!/^[0-9A-Fa-f]{6}$/.test(me)){window.showToast&&window.showToast(g("colorFormatError"),!1);return}ne=me.toUpperCase()}else if(j==="Opacity"||j==="FontSize"||j==="Speed"){ne=j==="Speed"?parseFloat(ne):parseInt(ne,10);let me=T[j];if(Number.isNaN(ne)||me&&(ne<me.min||ne>me.max)){window.showToast&&window.showToast(`${j} ${me.min}\u2013${me.max}`,!1);return}}let ue=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:j,value:ne,index:z})});if(!ue.ok)throw new Error("update "+ue.status);Array.isArray(x.options[j])||(x.options[j]=[!1,"","",""]),x.options[j][z]=ne,Q(j),se(),ge(j)}catch(ne){console.warn("[admin-display] update failed:",ne),window.showToast&&window.showToast(g("updateFailed"),!1)}}async function Le(j,z){try{let J=await window.csrfFetch(`/admin/options/${encodeURIComponent(j)}/allowlist`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({allowlist:z})});if(!J.ok)throw new Error("allowlist "+J.status);let ne=await J.json().catch(()=>({}));ne&&Array.isArray(ne.option)?x.options[j]=ne.option:Array.isArray(x.options[j])&&(x.options[j][1]=z.slice()),Q(j),se(),ge(j);let ue=w(j).length||0,me=j==="Color"?g("settingsUpdated"):z.length>0?g("displayAllowlistToastPartial",{key:j,n:z.length,total:ue}):g("displayAllowlistToastAll",{key:j});return j!=="Color"&&window.showToast&&window.showToast(me,!0),!0}catch(J){return console.warn("[admin-display] allowlist failed:",J),j!=="Color"&&window.showToast&&window.showToast(g("updateFailed"),!1),!1}}function Q(j){let z=document.querySelector(`#${c} [data-row-key="${j}"]`);if(!z||!x.options)return;let J=s.find(he=>he.key===j);if(!J)return;let ne=x.options[j]||[!1,"","",""],ue=ne[3],me=z.querySelector("[data-row-badges]");if(me&&(me.innerHTML=n(J)),m(j)||J.kind==="theme"){let he=z.querySelector("[data-picker-host]");he&&(he.innerHTML=I(J,ne));return}if(j==="FontSize"){z.querySelectorAll(`[data-chip-key="${j}"]`).forEach(Se=>{let Ee=String(Se.getAttribute("data-chip-value"))===String(ue??"");Se.classList.toggle("is-active",Ee),Se.setAttribute("aria-pressed",Ee?"true":"false")});let he=z.querySelector("[data-band-host]");he&&!he.contains(document.activeElement)&&(he.innerHTML=L(J,ne))}if(J.kind==="slider"){let he=T[j],Se=Number(ue??he.min),Ee=(Se-he.min)/Math.max(1e-6,he.max-he.min)*100,_e=z.querySelector(".admin-dsp2-slider-fill"),ke=z.querySelector(".admin-dsp2-slider-thumb");_e&&(_e.style.width=Ee.toFixed(2)+"%"),ke&&(ke.style.left=`calc(${Ee.toFixed(2)}% - 8px)`);let Fe=z.querySelector(".admin-dsp2-range");Fe&&document.activeElement!==Fe&&(Fe.value=String(Se));let Oe=z.querySelector(".admin-dsp2-num");Oe&&document.activeElement!==Oe&&(Oe.value=String(Se));let He=z.querySelector("[data-band-host]");He&&!He.contains(document.activeElement)&&(He.innerHTML=L(J,ne))}}async function te(){try{let j=await fetch("/get_settings",{credentials:"same-origin"});if(!j.ok)throw new Error(j.status);x.options=await j.json()}catch(j){console.warn("[admin-display] /get_settings failed:",j),x.options=x.options||{}}}async function le(){try{let j=await fetch("/fonts",{credentials:"same-origin"});if(!j.ok)throw new Error(j.status);let z=await j.json();x.fonts=Array.isArray(z)?z:z.fonts||[],window.AdminThemes?.setFontOptions?.(x.fonts)}catch{x.fonts=["NotoSansTC","Inter"]}}function ce(){if(!x.options){window.showToast&&window.showToast(g("loading"),!1);return}let j={exported_at:new Date().toISOString(),app_version:window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",options:x.options},z=new Blob([JSON.stringify(j,null,2)],{type:"application/json"}),J=URL.createObjectURL(z),ne=document.createElement("a");ne.href=J,ne.download=`danmu-display-settings-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(ne),ne.click(),document.body.removeChild(ne),URL.revokeObjectURL(J),window.showToast&&window.showToast(g("displayExportDone"),!0)}let re=["Opacity","FontSize","Speed","Color","FontFamily","Layout"],pe=["Color","FontFamily","Layout"];function ve(){let j=window.DANMU_CONFIG?.settingDefaults||{},z=window.DANMU_CONFIG?.settingRanges||{},J=[];for(let ne of re){let ue=j[ne];if(!Array.isArray(ue)||ue.length<4)return null;if(J.push({url:"/admin/Set",body:{key:ne,enabled:!!ue[0]}}),pe.includes(ne)){if(ue[3]!==""&&ue[3]!=null){let me=ne==="Color"?String(ue[3]).replace(/^#/,"").toUpperCase():ue[3];J.push({url:"/admin/update",body:{type:ne,value:me,index:3}})}}else{let me=z[ne];if(!me)return null;let he=Se=>Math.min(me.max,Math.max(me.min,Number(Se)));J.push({url:"/admin/update",body:{type:ne,value:me.min,index:1}}),J.push({url:"/admin/update",body:{type:ne,value:me.max,index:2}}),J.push({url:"/admin/update",body:{type:ne,value:he(ue[3]),index:3}})}}return J}async function Ie(){if(!await window.HudConfirm?.open({icon:"\u21A9",title:g("displayRevertConfirmTitle"),subtitle:g("cfmSubRevertDefaults"),severity:"danger",body:g("displayRevertConfirm"),confirmLabel:g("displayDeployRevert")}))return;let z=!1;try{let J=ve();if(!J)throw new Error("server defaults unavailable");for(let ne of J){let ue=await window.csrfFetch(ne.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ne.body)});if(!ue||!ue.ok)throw new Error(`${ne.url} ${ue?ue.status:"?"}`)}}catch(J){z=!0,console.warn("[admin-display] revert failed:",J)}await te(),H(),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh(),window.showToast&&window.showToast(g(z?"updateFailed":"displayRevertDone"),!z)}function Ae(j){j.addEventListener("click",z=>{let J=z.target.closest("[data-palette-preview]");if(J){K(J.dataset.palettePreview);return}let ne=z.target.closest("[data-palette-remove]");if(ne){let _e=G();if(_e.length>1){let ke=_e.filter(Fe=>Fe!==ne.dataset.paletteRemove);W(ke,ke.includes(x.palettePreview)?x.palettePreview:ke[0])}return}if(z.target.closest("[data-palette-add]")){let _e=j.querySelector("[data-palette-hex]"),ke=String(_e.value).trim().replace(/^#/,"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(ke)){x.paletteInvalid=!0,_e.setAttribute("aria-invalid","true"),N(g("colorFormatError"));return}let Fe=G();if(Fe.includes("#"+ke)){N(g("viewerPaletteDuplicate"));return}Fe.length<64&&W([...Fe,"#"+ke],"#"+ke);return}let ue=z.target.closest("[data-toggle-key]");if(ue){let _e=ue.getAttribute("data-toggle-key"),ke=!!(x.options[_e]||[])[0];be(_e,!ke);return}let me=z.target.closest("[data-theme-opt]");if(me){let _e=me.closest("[data-theme-seg]");_e&&window.AdminThemes&&window.AdminThemes.setSeg&&window.AdminThemes.setSeg(_e.getAttribute("data-theme-seg"),me.getAttribute("data-theme-opt"));return}let he=z.target.closest("[data-allow-action]");if(he){let _e=he.getAttribute("data-allow-action"),ke=he.getAttribute("data-allow-key");if(!ke)return;if(_e==="edit"){let Fe=l(ke).map(Oe=>d(ke,Oe));x.allowlistEdit[ke]=new Set(Fe.length?Fe:w(ke)),Q(ke);return}if(_e==="cancel"){delete x.allowlistEdit[ke],Q(ke);return}if(_e==="clear"){delete x.allowlistEdit[ke],Le(ke,[]);return}if(_e==="apply"){let Fe=x.allowlistEdit[ke]||new Set,Oe=w(ke),He=Array.from(Fe),Ge=Oe.length>0&&He.length===Oe.length&&Oe.every(Ze=>Fe.has(Ze));delete x.allowlistEdit[ke],Le(ke,Ge?[]:He);return}}let Se=z.target.closest("[data-allow-key][data-allow-value]");if(Se){let _e=Se.getAttribute("data-allow-key"),ke=x.allowlistEdit[_e];if(ke){let Fe=d(_e,Se.getAttribute("data-allow-value"));ke.has(Fe)?ke.delete(Fe):ke.add(Fe),Q(_e)}return}let Ee=z.target.closest("[data-chip-key]");if(Ee){let _e=Ee.getAttribute("data-chip-key"),ke=Ee.getAttribute("data-chip-value");j.querySelectorAll(`[data-chip-key="${_e}"]`).forEach(Fe=>Fe.classList.remove("is-active")),Ee.classList.add("is-active"),$e(_e,3,ke);return}if(z.target.closest("#dsp2-revert")){Ie();return}if(z.target.closest("#dsp2-export")){ce();return}}),j.addEventListener("keydown",z=>{z.key==="Enter"&&z.target.matches("[data-palette-hex]")&&!z.isComposing&&(z.preventDefault(),j.querySelector("[data-palette-add]")?.click())}),j.addEventListener("change",z=>{let J=z.target;if(!J)return;if(J.matches("[data-viewer-color-picker]")){J.disabled=!0,be("ViewerColorPicker",J.checked);return}if(J.closest("[data-vi-toggle]")){qe({enabled:J.checked});return}if(J.closest("[data-vi-ext]")){let Se=Array.from(j.querySelectorAll("[data-vi-ext]")).filter(Ee=>Ee.checked).map(Ee=>Ee.getAttribute("data-vi-ext"));qe({extensions:Se});return}if(J.id==="viewer-images-hosts"){qe({hosts:J.value.split(/[\s,]+/).filter(Boolean)});return}if(J.classList&&J.classList.contains("admin-dsp2-range")){$e(J.getAttribute("data-range-key"),3,J.value);return}let ne=J.getAttribute("data-num-key");if(!ne)return;let ue=J.getAttribute("data-num-index");if(ue==="step"){A(ne,J.value);let Se=J.closest("[data-row-key]"),Ee=s.find(ke=>ke.key===ne),_e=Se&&Se.querySelector("[data-band-host]");_e&&Ee&&(_e.innerHTML=L(Ee,x.options[ne]||[])),Q(ne);return}let me=parseInt(ue,10);if(Number.isNaN(me))return;let he=J.value;ne==="Color"&&(he=String(he).replace(/^#/,"").toUpperCase()),$e(ne,me,he)}),j.addEventListener("input",z=>{let J=z.target;if(J){if(J.matches("[data-palette-picker]")){x.paletteDraft=J.value.toUpperCase(),x.paletteInvalid=!1;let ne=j.querySelector("[data-palette-hex]");ne.value=x.paletteDraft,ne.removeAttribute("aria-invalid"),N("","success"),K(x.paletteDraft);return}if(J.matches("[data-palette-hex]")){x.paletteDraft=J.value,x.paletteInvalid=!1;let ne=J.value.replace(/^#/,"");J.removeAttribute("aria-invalid"),N("","success"),/^[0-9a-fA-F]{6}$/.test(ne)&&(j.querySelector("[data-palette-picker]").value="#"+ne,K("#"+ne));return}if(J.classList&&J.classList.contains("admin-dsp2-range")){let ne=J.getAttribute("data-range-key"),ue=T[ne],me=Number(J.value),he=(me-ue.min)/Math.max(1e-6,ue.max-ue.min)*100,Se=J.closest("[data-row-key]");if(Se){let Ee=Se.querySelector(".admin-dsp2-slider-fill"),_e=Se.querySelector(".admin-dsp2-slider-thumb");Ee&&(Ee.style.width=he.toFixed(2)+"%"),_e&&(_e.style.left=`calc(${he.toFixed(2)}% - 8px)`);let ke=Se.querySelector(".admin-dsp2-num");ke&&(ke.value=String(me))}Array.isArray(x.options[ne])&&(x.options[ne][3]=me),se();return}if(J.classList&&J.classList.contains("admin-dsp2-num")){let ne=J.getAttribute("data-num-key"),ue=parseInt(J.getAttribute("data-num-index"),10);if(Number.isNaN(ue)||!Array.isArray(x.options[ne]))return;x.options[ne][ue]=J.type==="number"?Number(J.value):J.value,se()}}})}function Me(j){j.addEventListener("click",z=>{let J=z.target.closest("[data-dl-step]");if(J){let ue=J.closest("[data-dl-stepper]");if(!ue)return;let me=ue.getAttribute("data-dl-stepper"),he=Number(Ne[me]??0);je(me,he+Number(J.getAttribute("data-dl-step")));return}let ne=z.target.closest("[data-dl-opt]");if(ne){let ue=ne.closest("[data-dl-seg]");if(!ue)return;let me=ue.getAttribute("data-dl-seg"),he=ne.getAttribute("data-dl-opt");je(me,["safe_area","poll_vote_opacity"].indexOf(me)!==-1?Number(he):he)}}),j.addEventListener("change",z=>{let J=z.target.closest("[data-dl-toggle]");if(J){je(J.getAttribute("data-dl-toggle"),J.checked);return}let ne=z.target.closest("[data-dl-range]");ne&&je(ne.getAttribute("data-dl-range"),Number(ne.value))}),j.addEventListener("input",z=>{let J=z.target.closest("[data-dl-range]");if(!J)return;let ne=J.getAttribute("data-dl-range"),ue=j.querySelector(`[data-dl-value="${ne}"]`);ue&&(ue.textContent=J.value+"%")})}let De=null,Be=null,Ce={},X=0,ee="",oe=j=>(j&&j.hosts||[]).join(`
`);function V(){return Object.assign({},De||{},Be||{},Ce)}function Z(){let j=document.getElementById(c);if(!j||!De)return;let z=V(),J=j.querySelector("[data-vi-toggle]");J&&(J.checked=!!z.enabled),ae(j,!!z.enabled);let ne=j.querySelector("#viewer-images-hosts"),ue=Be&&"hosts"in Be||"hosts"in Ce;ne&&!ue&&document.activeElement!==ne&&ne.value===ee&&(ne.value=oe(De),ee=ne.value);let me=z.extensions||[];j.querySelectorAll("[data-vi-ext]").forEach(he=>{he.checked=me.indexOf(he.getAttribute("data-vi-ext"))!==-1})}function ae(j,z){j.querySelectorAll("[data-vi-row]").forEach(J=>{J.style.display=z?"":"none"})}async function fe(j){try{let z=await j(),J=null;try{J=await z.json()}catch{J=null}return{ok:!!(z.ok&&J),body:J}}catch(z){return console.warn("[admin-display] viewer-images request failed:",z),{ok:!1,body:null}}}async function Te(){let j=X,z=await fe(()=>fetch("/admin/viewer-images",{credentials:"same-origin"})),J=!Be&&!Object.keys(Ce).length;z.ok&&J&&j===X&&(De=z.body,Z())}function Pe(j){let z=j&&j.code;return z==="invalid_host"?g("viErrInvalidHost",{host:String(j.detail||"")}):z==="too_many_hosts"?g("viErrTooManyHosts",{max:j.max}):g("updateFailed")}function qe(j){X+=1;let z=document.getElementById("viewer-images-hosts");if("hosts"in j&&z&&(ee=z.value),"enabled"in j){let J=document.getElementById(c);J&&ae(J,!!j.enabled)}Object.assign(Ce,j),Be||Ke()}async function Ke(){if(Be||!Object.keys(Ce).length)return;let j=Ce;Ce={},Be=j;let z=await fe(()=>window.csrfFetch("/admin/viewer-images",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(j)}));if(Be=null,z.ok){De=z.body,Z(),Ke();return}let J=Ce;Ce={},window.showToast&&window.showToast(Pe(z.body),!1),("hosts"in j||"hosts"in J)&&(ee=null),Z(),Te()}let Ne={};function Re(){let j=document.getElementById(v);j&&Object.entries(Ne).forEach(([z,J])=>{let ne=j.querySelector(`[data-dl-value="${z}"]`);ne&&(ne.textContent=z==="max_tracks"?Number(J)===0?g("dlMaxTracksAuto"):String(J):String(J)+"%");let ue=j.querySelector(`[data-dl-range="${z}"]`);ue&&document.activeElement!==ue&&(ue.value=String(J));let me=j.querySelector(`[data-dl-toggle="${z}"]`);me&&(me.checked=!!J);let he=j.querySelector(`[data-dl-seg="${z}"]`);he&&he.querySelectorAll("[data-dl-opt]").forEach(Se=>{let Ee=Se.getAttribute("data-dl-opt")===String(J);Se.classList.toggle("is-active",Ee),Se.setAttribute("aria-pressed",Ee?"true":"false")})})}async function xe(){try{let j=await fetch("/admin/display-layer",{credentials:"same-origin"});if(!j.ok)throw new Error("HTTP "+j.status);Ne=await j.json(),Re()}catch(j){let z=document.getElementById(v);z&&delete z.dataset.loaded,console.warn("[admin-display] display-layer fetch failed:",j)}}async function je(j,z){let J=Ne[j];Ne[j]=z,Re();try{let ne=await window.csrfFetch("/admin/display-layer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[j]:z})});if(!ne.ok)throw new Error("display-layer "+ne.status);Ne=await ne.json(),Re()}catch(ne){Ne[j]=J,Re(),console.warn("[admin-display] display-layer update failed:",ne),window.showToast&&window.showToast(g("updateFailed"),!1)}}let Ue=!1;async function Ve(){let j=document.getElementById("sec-viewer-config-limits");if(!j||Ue)return;Ue=!0;let z=(J,ne)=>{let ue=j.querySelector(J);ue&&(ue.textContent=ne==null?"\u2014":String(ne))};try{let J=await fetch("/admin/metrics",{credentials:"same-origin"});if(!J.ok)return;let ne=await J.json(),ue=ne.rate_limits&&ne.rate_limits.fire||{},me=ne.rate_limits&&ne.rate_limits.totals||{},he=Math.max(1,(ne.server_time||0)-(ne.server_started_at||0)),Se=(ue.hits||0)/he;z("[data-vc-avg-rate]",Se.toFixed(2)+"/s"),z("[data-vc-throttled]",ue.violations||0),z("[data-vc-blocked]",me.locked_sources||0)}catch{}finally{Ue=!1}}function ze(){F.forEach(j=>{let z=document.getElementById(j);z&&z.setAttribute("data-admin-ui-replaced","1")})}function Je(){let j=null;_.forEach(z=>{let J=document.getElementById(z);J&&(j&&j.parentElement===J.parentElement&&j.nextElementSibling!==J&&j.after(J),j=J)})}let We=null;function Ye(){let j=window.ServerI18n&&window.ServerI18n.currentLang;if(!j||j===We)return;let z=We===null;if(We=j,z)return;let J=document.createElement("div"),ne=document.getElementById(c);ne&&(J.innerHTML=i(),ne.replaceChildren(...J.firstElementChild.childNodes),H(),ee="",Z());let ue=document.getElementById(v);if(ue){let me=ue.open;J.innerHTML=a(),ue.replaceChildren(...J.firstElementChild.childNodes),ue.open=me,Re()}}function Qe(){if(document.getElementById(p))return;let j=document.getElementById("settings-grid");if(!j)return;function z(ne,ue,me,he,Se,Ee){let _e=Ee?"var(--color-crimson, #f87171)":"var(--color-text-strong)";return'<div class="admin-vc-limit-row"><div class="admin-vc-limit-row__label"><div class="admin-vc-limit-row__zh">'+ne+'</div></div><div class="admin-vc-limit-row__value" style="color:'+_e+'">'+me+'<span class="admin-vc-limit-row__unit">'+(he||"")+"</span></div>"+(Se?'<div class="admin-vc-limit-row__hint">'+Se+"</div>":"")+"</div>"}let J=document.createElement("details");J.id=p,J.className="admin-dsp2-fold lg:col-span-2",J.innerHTML='<summary class="admin-ui-page-title">'+B(g("displayContentLimitsTitle"))+'</summary><div class="admin-vc-limits-grid"><div class="admin-vc-limit-card">'+z(B(g("displayMsgLenLabel")),"","<span data-vc-msg-len>100</span>",B(g("displayMsgLenUnit")),B(g("displayMsgLenHint")))+z(B(g("displayNickLenLabel")),"","<span data-vc-nick-len>12</span>",B(g("displayNickLenUnit")),B(g("displayNickLenHint")))+z(B(g("displayDedupLabel")),"",B(g("displayDedupValue")),"",B(g("displayDedupHint")))+z(B(g("displayProfanityLabel")),"",B(g("displayProfanityDefaultValue")),"",B(g("displayProfanityHint")))+'</div><div class="admin-vc-limit-status"><span class="admin-vc-limit-status__label">'+B(g("displayStatSinceStart"))+'</span><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+B(g("displayStatAvgRate"))+'</span><span class="admin-vc-limit-status__metric-val" data-vc-avg-rate>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+B(g("displayStatThrottled"))+'</span><span class="admin-vc-limit-status__metric-val is-amber" data-vc-throttled>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+B(g("displayStatLockedNow"))+'</span><span class="admin-vc-limit-status__metric-val is-crimson" data-vc-blocked>\u2014</span></div><span class="admin-vc-limit-status__spacer"></span><a href="#/history/audit" class="admin-vc-limit-status__detail">'+B(g("displayAuditLogLink"))+"</a></div></div>",j.appendChild(J),Je()}let Xe=!1;function et(j){let z=document.getElementById("settings-grid");if(!z)return;let J=j==="viewer"&&!Xe;if(Xe=j==="viewer",!(!Xe&&j!=="overlay")){if(Ye(),document.getElementById(v)||(z.insertAdjacentHTML("beforeend",a()),Me(document.getElementById(v))),j==="overlay"){let ne=document.getElementById(v);ne.dataset.loaded||(ne.dataset.loaded="1",xe());return}!J&&document.getElementById(c)||(document.getElementById(c)||(z.insertAdjacentHTML("beforeend",i()),Ae(document.getElementById(c)),Qe(),ze(),Te()),document.getElementById("sec-themes")?window.AdminThemes?.refresh():window.AdminThemes?.init(),Je(),Ve(),Promise.all([te(),le()]).then(H))}}function tt(){if(!window.DANMU_CONFIG?.session?.logged_in)return;document.addEventListener("admin-route-mount",({detail:z})=>et(z.route)),document.addEventListener("admin-themes-changed",()=>{Q("stroke"),Q("shadow"),Q("Color"),Q("FontFamily"),se()});let j=document.querySelector(".admin-dash-grid");document.getElementById("settings-grid")&&et(j?.dataset.activeRoute||"viewer")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",tt):tt()})()});var Ct=we(()=>{(function(){"use strict";let c=window.AdminUtils.escapeHtml;function v(){return`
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
                `}window.AdminShell={html:v}})()});var Bt=we(()=>{document.addEventListener("DOMContentLoaded",()=>{function c(){let m=document.querySelector('meta[name="csrf-token"]');return m&&m.content||""}let p=(window.DANMU_CONFIG||{}).session||{logged_in:!1};function _(m,l={}){let w={credentials:"same-origin",...l},d=new Headers(l.headers||{});return d.set("X-CSRF-Token",c()),w.headers=d,fetch(m,w)}window.csrfFetch=_;let F=5e3,B={at:0,data:null,promise:null};function M(){return B.data&&Date.now()-B.at<F}function T(){return M()?Promise.resolve(B.data):(B.promise||(B.promise=fetch("/admin/bootstrap",{credentials:"same-origin"}).then(m=>m.ok?m.json():null).then(m=>(m&&(B.data=m,B.at=Date.now()),B.promise=null,m)).catch(()=>(B.promise=null,null))),B.promise)}function P(m){if(!M())return null;let l=B.data[m];return l&&typeof l=="object"&&"_error"in l?null:l}window.__danmuAdminBootstrap={prime:T,get:P},T();let D={};var E=window.AdminUtils.escapeHtml;window.AdminBootstrap={primeBootstrap:T,bootstrapSection:P};async function y(){try{let m=await fetch("/get_settings",{method:"GET",credentials:"same-origin"});if(!m.ok)throw new Error("get_settings "+m.status);D=await m.json()}catch(m){console.error("Get settings failed:",m),showToast(ServerI18n.t("getSettingsFailed"),!1)}}let g=document.getElementById("app-container"),R=(m,l=500)=>"requestIdleCallback"in window?window.requestIdleCallback(m,{timeout:l}):setTimeout(m,l);window.__adminCtx=window.__adminCtx||{},window.__adminCtx.appContainer=g,window.__adminCtx.getSettings=()=>D;function $(){g&&(g.innerHTML=`
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">${E(ServerI18n.t("adminLoginSignIn"))}</button>
        </form>
      </div></div>`)}function A(){window.AdminLogin&&typeof window.AdminLogin.render=="function"?window.AdminLogin.render():$()}function x(){g.innerHTML=window.AdminShell.html(),window.AdminEffects?.renderPage(document.getElementById("settings-grid"),D),q(),R(()=>window.AdminEffects?.init()),document.dispatchEvent(new CustomEvent("admin-panel-rendered")),window.AdminRouter.syncSectionLayout(),window.AdminRouter.init(),setTimeout(()=>{window.AdminDashboard?.refreshSidebarBadges?.()},3e3)}function q(){window.ServerI18n&&typeof window.ServerI18n.bindLanguageSelector=="function"&&window.ServerI18n.bindLanguageSelector();let m=document.querySelector("[data-open-help]");m&&m.addEventListener("click",()=>{window.AdminHelp&&window.AdminHelp.toggle()});let l=document.querySelector("[data-open-palette]");if(l){let d=()=>{window.AdminCommandPalette&&window.AdminCommandPalette.open()};l.addEventListener("click",d),l.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),d())})}let w=document.getElementById("logoutButton");w&&w.addEventListener("click",async()=>{try{let d=await _("/logout",{method:"POST"});d.redirected&&(window.location.href=d.url),showToast(ServerI18n.t("logoutSuccess"))}catch(d){console.error("Logout Failed:",d),showToast(ServerI18n.t("logoutFailed"),!1)}})}async function S(){if(p.logged_in){try{sessionStorage.removeItem("admin_login_attempts")}catch{}await y(),x()}else A();window.ServerI18n&&typeof ServerI18n.updateUI=="function"&&ServerI18n.updateUI()}S()},{once:!0})});var Ft=we(()=>{(function(){"use strict";var c=null,v=null;function p(E){return window.csrfFetch("/admin/poll/"+E,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:v})})}async function _(){var E=(document.getElementById("pollQuestion")?.value||"").trim(),y=document.querySelectorAll(".poll-option-input"),g=Array.from(y).map(function(A){return A.value.trim()}).filter(Boolean);if(!E){window.showToast(ServerI18n.t("pollEnterQuestion"),!1);return}if(g.length<2){window.showToast(ServerI18n.t("pollMinOptions"),!1);return}try{var R=await window.csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:E,options:g})}),$=await R.json();if(!R.ok){window.showToast($.error||ServerI18n.t("pollCreateFailed"),!1);return}window.showToast(ServerI18n.t("pollCreated"),!0),P($),M()}catch{window.showToast(ServerI18n.t("pollCreateFailed"),!1)}}async function F(){try{var E=await p("end"),y=await E.json();if(!E.ok){window.showToast(y.error||ServerI18n.t("pollEndFailed"),!1);return}window.showToast(ServerI18n.t("pollEnded"),!0),P(y),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollEndFailed"),!1)}}async function B(){try{var E=await p("reset"),y=await E.json();if(!E.ok){window.showToast(y.error||ServerI18n.t("pollResetFailed"),!1);return}window.showToast(ServerI18n.t("pollResetDone"),!0),P(y),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollResetFailed"),!1)}}function M(){c&&(clearInterval(c),c=null);var E=async function(){try{var y=await fetch("/admin/poll/status",{credentials:"same-origin"});if(y.ok){var g=await y.json(),R=document.getElementById("sec-polls");g.active&&R&&R.dispatchEvent(new CustomEvent("admin-poll-active",{detail:g})),R?.dataset.pollView==="builder"&&P(g),(g.state!=="active"||R?.dataset.pollView==="live")&&c&&(clearInterval(c),c=null)}}catch{}};E(),c=setInterval(E,2e3)}function T(){var E=window.AdminEmpty.renderCustom({icon:"\u22B7",title:ServerI18n.t("pollEmptyTitle"),desc:ServerI18n.t("pollEmptyDesc"),actionLabel:ServerI18n.t("pollEmptyAction"),action:function(){var y=document.querySelector('#sec-polls [data-poll-action="add"]');y&&y.click()},extra:`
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
      </div>`});return E.dataset.emptyKind="poll",E}function P(E){v=E?.poll_id??null;var y=document.getElementById("pollStatusDisplay");if(y){if(y.textContent="",!E||E.state==="idle"){y.appendChild(T());return}var g=E.total_votes||0,R=Math.max(1,...E.options.map(function(l){return l.count})),$=document.createElement("div");$.className="admin-poll-status-card";var A=document.createElement("div");A.className="admin-poll-status-header";var x=document.createElement("span");x.className="admin-poll-status-dot"+(E.state==="active"?" is-active":" is-ended"),A.appendChild(x);var q=document.createElement("span");q.className="admin-poll-status-question",q.textContent=E.question||"",A.appendChild(q);var S=document.createElement("span");S.className="admin-poll-status-state",S.textContent=E.state,A.appendChild(S),$.appendChild(A),E.options.forEach(function(l){var w=document.createElement("div");w.className="admin-poll-status-row";var d=document.createElement("div");d.className="admin-poll-status-label";var i=document.createElement("span"),a=document.createElement("b");a.textContent=l.key+".",i.appendChild(a),i.appendChild(document.createTextNode(" "+l.text));var s=document.createElement("span");s.textContent=l.count+" ("+l.percentage+"%)",d.appendChild(i),d.appendChild(s);var r=document.createElement("div");r.className="admin-poll-status-bar";var u=document.createElement("div");u.className="admin-poll-status-bar-fill",u.style.width=l.count/R*100+"%",r.appendChild(u),w.appendChild(d),w.appendChild(r),$.appendChild(w)});var m=document.createElement("div");m.className="admin-poll-status-footer",m.textContent=ServerI18n.t("pollTotalVotes").replace("{0}",g),$.appendChild(m),y.appendChild($)}}function D(){var E=document.getElementById("sec-polls");if(E&&E.dataset.pollLegacyBound!=="1"){E.dataset.pollLegacyBound="1";var y=document.getElementById("pollCreateBtn");y&&y.addEventListener("click",_);var g=document.getElementById("pollEndBtn");g&&g.addEventListener("click",F);var R=document.getElementById("pollResetBtn");R&&R.addEventListener("click",B);var $=document.getElementById("pollAddOptionBtn");$&&$.addEventListener("click",function(){var q=document.getElementById("pollOptionsContainer");if(q){var S=q.querySelectorAll(".poll-option-input").length;if(S>=6){window.showToast(ServerI18n.t("maxPollOptions"),!1);return}var m=document.createElement("input");m.type="text",m.className="poll-option-input admin-ui-input",m.placeholder=String.fromCharCode(65+S)+". Option "+(S+1),m.maxLength=100,q.appendChild(m)}});var A=document.getElementById("pollRemoveOptionBtn");A&&A.addEventListener("click",function(){var q=document.getElementById("pollOptionsContainer");if(q){var S=q.querySelectorAll(".poll-option-input");if(S.length<=2){window.showToast(ServerI18n.t("minPollOptions"),!1);return}S[S.length-1].remove()}});var x=E;x&&(x.addEventListener("toggle",function(){x.open&&M()}),M()),window.addEventListener("beforeunload",function(){c&&(clearInterval(c),c=null)})}}document.addEventListener("admin-poll-ready",D),document.addEventListener("admin-panel-rendered",function(){D()}),document.addEventListener("DOMContentLoaded",function(){D()}),window.addEventListener("hashchange",function(){var E=window.location.hash||"";E.indexOf("/polls")!==-1&&D()})})()});var Dt=we(()=>{(function(){"use strict";var c="sec-timeline-export",v="danmu.adminHistoryExports.v1",p=10,_={rawText:!0,polls:!0,masked:!1,metadata:!1},F=[{k:"live",labelKey:"historyV2RangeLive",hours:null},{k:"1h",labelKey:"historyV2Range1h",hours:1},{k:"24h",labelKey:"historyV2Range24h",hours:24},{k:"today",labelKey:"sessionsBucketToday",hours:null},{k:"yest",labelKey:"sessionsBucketYesterday",hours:null},{k:"7d",labelKey:"historyV2Range7d",hours:168},{k:"custom",labelKey:"historyV2RangeCustom",hours:null}],B=[{k:"JSON",descKey:"historyV2FormatJsonDesc"},{k:"CSV",descKey:"historyV2FormatCsvDesc"},{k:"SRT",descKey:"historyV2FormatSrtDesc",badgeKey:"historyV2FormatSrtBadge"}],M={range:"24h",filters:Object.assign({},_),format:"JSON"};function T(){return document.getElementById(c)}function P(){try{return JSON.parse(localStorage.getItem(v)||"[]")}catch{return[]}}function D(e){try{localStorage.setItem(v,JSON.stringify(e.slice(0,p)))}catch{}}function E(e){var t=P();t.unshift(e),D(t)}function y(e){return e?e<1024?e+" B":e<1024*1024?(e/1024).toFixed(1)+" KB":(e/1024/1024).toFixed(1)+" MB":"0 B"}function g(e){try{var t=new Date(e),n=new Date,f=t.toDateString()===n.toDateString();if(f)return ServerI18n.t("historyV2TodayAt",{time:String(t.getHours()).padStart(2,"0")+":"+String(t.getMinutes()).padStart(2,"0")});var I=new Date(n);return I.setDate(n.getDate()-1),t.toDateString()===I.toDateString()?ServerI18n.t("historyV2YesterdayAt",{time:String(t.getHours()).padStart(2,"0")+":"+String(t.getMinutes()).padStart(2,"0")}):t.getMonth()+1+"-"+String(t.getDate()).padStart(2,"0")+" "+String(t.getHours()).padStart(2,"0")+":"+String(t.getMinutes()).padStart(2,"0")}catch{return e||""}}function R(){var e=new URLSearchParams({format:M.format.toLowerCase()});if(Object.entries(M.filters).forEach(function([I,C]){e.set(I,C?"1":"0")}),M.range==="live")return e.set("range","live"),e;var t=new Date,n;if(M.range==="custom"){if(n=new Date(document.getElementById("histv2-from").value),t=new Date(document.getElementById("histv2-until").value),!(n<t))throw new Error(ServerI18n.t("historyV2InvalidRange"))}else if(M.range==="today"||M.range==="yest")n=new Date(t.getFullYear(),t.getMonth(),t.getDate()),M.range==="yest"&&(t=new Date(n),n.setDate(n.getDate()-1));else{var f=F.find(function(I){return I.k===M.range});n=new Date(t.getTime()-f.hours*36e5)}return e.set("since",n.toISOString()),e.set("until",t.toISOString()),e}async function $(e){var t=await fetch("/admin/history/selection?"+e,{credentials:"same-origin",cache:"no-store"});if(!t.ok){var n=await t.json().catch(function(){return{}});throw new Error(n.error&&n.error.startsWith("historyV2")?ServerI18n.t(n.error):"HTTP "+t.status)}return t}function A(e,t){var n=URL.createObjectURL(e),f=document.createElement("a");f.href=n,f.download=t,f.click(),URL.revokeObjectURL(n)}async function x(){var e=document.getElementById("histv2-go"),t=M.format;e.disabled=!0;try{var n=await $(R()),f=await n.blob(),I=Number(n.headers.get("X-Record-Count")),C="danmu-history-"+new Date().toISOString().replace(/[:.]/g,"-")+"."+t.toLowerCase();A(f,C),E({name:C,fmt:t,size:f.size,when:new Date().toISOString(),count:I}),q(),window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExported",{n:I}),!0)}catch(b){window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExportFailed",{msg:b.message}),!1)}finally{e.disabled=!1}}function q(){var e=document.getElementById("histv2-recent-list");if(e){var t=P();if(t.length===0){e.innerHTML='<div class="histv2-recent-empty">'+ServerI18n.t("historyV2RecentEmpty")+"</div>";return}e.innerHTML=t.map(function(n){return'<div class="histv2-recent-row"><span class="histv2-recent-fmt">'+n.fmt+'</span><div class="histv2-recent-meta"><div class="histv2-recent-name">'+S(n.name)+'</div><div class="histv2-recent-sub">admin \xB7 '+S(g(n.when))+" \xB7 "+y(n.size)+"</div></div></div>"}).join("")}}function S(e){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(e):e==null?"":String(e).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})}function m(){return F.map(function(e){var t=M.range===e.k;return'<button type="button" class="histv2-chip'+(t?" is-active":"")+'" data-histv2-range="'+e.k+'">'+S(ServerI18n.t(e.labelKey))+"</button>"}).join("")}function l(){var e=[{k:"rawText",labelKey:"historyV2ToggleRawText"},{k:"polls",labelKey:"historyV2TogglePolls"},{k:"masked",labelKey:"historyV2ToggleMasked"},{k:"metadata",labelKey:"historyV2ToggleMetadata"}];return e.map(function(t){var n=!!M.filters[t.k];return'<button type="button" class="histv2-toggle'+(n?" is-on":"")+'" aria-pressed="'+n+'" data-histv2-toggle="'+t.k+'"><span class="histv2-toggle-mark">'+(n?"\u2713":"\u25CB")+"</span><span>"+S(ServerI18n.t(t.labelKey))+"</span></button>"}).join("")}function w(){return B.map(function(e){var t=M.format===e.k;return'<button type="button" class="histv2-fmt'+(t?" is-selected":"")+'" data-histv2-fmt="'+e.k+'">'+(t?'<span class="histv2-fmt-check">\u2713</span>':"")+(e.badgeKey?'<span class="histv2-fmt-badge">'+S(ServerI18n.t(e.badgeKey))+"</span>":"")+'<div class="histv2-fmt-ext">'+e.k+'</div><div class="histv2-fmt-desc">'+S(ServerI18n.t(e.descKey))+"</div></button>"}).join("")}function d(){var e=T();e&&(e.innerHTML='<div class="histv2-grid"><div class="histv2-pane histv2-picker"><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepTime")+'</div><div class="histv2-chips" id="histv2-chips">'+m()+'</div><div id="histv2-custom" hidden><label>'+S(ServerI18n.t("historyV2From"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-from"></label> <label>'+S(ServerI18n.t("historyV2Until"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-until"></label></div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFilter")+'</div><div class="histv2-toggles" id="histv2-toggles">'+l()+'</div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFormat")+'</div><div class="histv2-formats" id="histv2-formats">'+w()+'</div><div class="histv2-actions"><button type="button" id="histv2-go" class="histv2-go">'+ServerI18n.t("historyV2GoButton")+'</button><span id="histv2-estimate" class="histv2-estimate" role="status"></span></div></div><div class="histv2-pane histv2-recent"><div class="histv2-recent-hd"><span class="histv2-recent-label">'+ServerI18n.t("historyV2RecentLabel")+'</span><span class="histv2-recent-period">'+ServerI18n.t("historyV2RecentPeriod")+'</span></div><div id="histv2-recent-list" class="histv2-recent-list"></div><div class="histv2-privacy"><div class="histv2-privacy-hd">'+ServerI18n.t("historyV2PrivacyTitle")+"</div>"+ServerI18n.t("historyV2PrivacyBody")+"</div></div></div>",e.addEventListener("click",i),e.addEventListener("input",o),document.getElementById("histv2-custom").hidden=M.range!=="custom",q(),o())}function i(e){var t=e.target.closest("[data-histv2-range]");if(t){M.range=t.dataset.histv2Range,document.getElementById("histv2-custom").hidden=M.range!=="custom",a(),o();return}var n=e.target.closest("[data-histv2-toggle]");if(n){var f=n.dataset.histv2Toggle;M.filters[f]=!M.filters[f],s(),o();return}var I=e.target.closest("[data-histv2-fmt]");if(I){M.format=I.dataset.histv2Fmt,r(),o();return}var C=e.target.closest("#histv2-go");if(C&&!C.disabled){x();return}}function a(){var e=document.getElementById("histv2-chips");e&&(e.innerHTML=m())}function s(){var e=document.getElementById("histv2-toggles");e&&(e.innerHTML=l())}function r(){var e=document.getElementById("histv2-formats");e&&(e.innerHTML=w())}var u=0,h;function o(){var e=++u,t=document.getElementById("histv2-estimate");t&&(clearTimeout(h),t.textContent="",h=setTimeout(async function(){try{var n=R();n.set("preview","1");var f=await $(n),I=await f.json();if(e!==u)return;t.textContent=I.count?ServerI18n.t("historyV2Coverage",{count:I.count,first:new Date(I.first).toLocaleString(),last:new Date(I.last).toLocaleString()}):ServerI18n.t("historyV2NoMatchingRecords")}catch(C){e===u&&(t.textContent=C.message)}},250))}document.addEventListener("admin-route-mount",({detail:e})=>{if(e.route!=="system"||e.leaf!=="backup"||T())return;let t=document.getElementById("admin-backup-v2-page");if(!t)return;let n=document.createElement("div");n.id=c,n.className="admin-ui-card lg:col-span-2 history-v2-section",t.after(n),d()}),window.AdminHistoryV2={refresh:o,state:M}})()});var Mt=we(()=>{(function(){"use strict";let c="admin-replay-bar";function v(){let _=document.getElementById(c);return _||(document.body?(_=document.createElement("div"),_.id=c,_.className="admin-replay-bar",_.hidden=!0,_.setAttribute("role","status"),_.setAttribute("aria-live","polite"),_.innerHTML='<span class="admin-replay-bar__dot" aria-hidden="true"></span><span class="admin-replay-bar__label">'+ServerI18n.t("replayBarLabel")+'</span><span id="replayProgress" class="admin-replay-bar__progress hidden"></span><span class="admin-replay-bar__spacer"></span><button type="button" id="replayPauseBtn" class="admin-ui-action admin-replay-control-action hidden">'+ServerI18n.t("pause")+'</button><button type="button" id="replayResumeBtn" class="admin-ui-action is-primary admin-replay-control-action hidden">'+ServerI18n.t("resume")+'</button><button type="button" id="replayStopBtn" class="admin-ui-action is-danger admin-replay-control-action hidden">'+ServerI18n.t("stop")+"</button>",document.body.insertBefore(_,document.body.firstChild),_):null)}function p(_){let F=v();F&&(F.hidden=!_)}window.AdminReplayBar={ensure:v,setActive:p},document.addEventListener("admin-panel-rendered",v)})()});var Nt=we(()=>{(function(){"use strict";let c=null;function v(g){window.AdminReplayBar&&window.AdminReplayBar.ensure();let R=document.getElementById("replayPauseBtn"),$=document.getElementById("replayResumeBtn"),A=document.getElementById("replayStopBtn"),x=document.getElementById("replayProgress"),q=(l,w)=>{l&&l.classList.toggle("hidden",!w)},S=g==="playing",m=g==="paused";q(R,S),q($,m),q(A,S||m),q(x,S||m),!S&&!m&&x&&(x.textContent=""),window.AdminReplayBar&&window.AdminReplayBar.setActive(S||m)}function p(){c&&clearInterval(c),c=setInterval(async()=>{try{let g=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!g.ok)return;let R=await g.json(),$=document.getElementById("replayProgress");$&&($.textContent=ServerI18n.t("replayingProgress").replace("{sent}",R.sent).replace("{total}",R.total)),v(R.state),R.state==="stopped"&&(clearInterval(c),c=null)}catch{}},500)}async function _(){try{await window.csrfFetch("/admin/replay/pause",{method:"POST"}),v("paused")}catch{window.showToast(window.ServerI18n.t("replayPauseFailed"),!1)}}async function F(){try{await window.csrfFetch("/admin/replay/resume",{method:"POST"}),v("playing")}catch{window.showToast(window.ServerI18n.t("replayResumeFailed"),!1)}}async function B(){try{await window.csrfFetch("/admin/replay/stop",{method:"POST"}),v("stopped"),c&&(clearInterval(c),c=null)}catch{window.showToast(window.ServerI18n.t("replayStopFailed"),!1)}}let M=null,T=null,P=0,D=null;function E(){[["replayPauseBtn",_],["replayResumeBtn",F],["replayStopBtn",B]].forEach(function([R,$]){let A=document.getElementById(R);A&&!A.dataset.replayCtrlsBound&&(A.addEventListener("click",$),A.dataset.replayCtrlsBound="1")})}async function y(){try{let g=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!g.ok)return;let R=await g.json();(R.state==="playing"||R.state==="paused")&&(v(R.state),p())}catch{}}window.AdminReplayControls={notifyStarted:function(){v("playing"),p()}},document.addEventListener("admin-panel-rendered",function(){E(),y()}),document.addEventListener("DOMContentLoaded",function(){setTimeout(E,800)})})()});var Pt=we(()=>{(function(){"use strict";let c="sec-ratelimit",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(y){return String(y).replace(/[&<>"']/g,function(g){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[g]})},p=(y,g)=>ServerI18n.t(y,g),_=(y,g)=>{typeof showToast=="function"&&showToast(y,g)},F={viewer:{targets:["fire","fire_fingerprint","fire_global"],unitKey:"rlMaxMessages"},other:{targets:["api","admin","login","fire_admin"],unitKey:"rlMaxRequests"}},B={fire:"rlTargetViewer",fire_fingerprint:"rlTargetDevice",fire_global:"rlTargetRoom",api:"ratelimitScopeApiDesc",admin:"ratelimitScopeAdminDesc",login:"ratelimitScopeLoginDesc",fire_admin:"rlTargetTokenLane"},M=[10,30,60,300,3600];function T(y){return y>=3600&&y%3600===0?p("rlHours",{n:y/3600}):y>60&&y%60===0?p("rlMinutes",{n:y/60}):p("rlSeconds",{n:y})}function P(y){let g=F[y];return`
            <div class="admin-ratelimit-form" data-rl-form="${y}">
              <div class="admin-ratelimit-row-body admin-ratelimit-row-body--form">
                <label class="admin-ratelimit-field">
                  <span>${p("rlTargetLabel")}</span>
                  <select data-rl-target>
                    ${g.targets.map(R=>`<option value="${R}">${v(p(B[R]))}</option>`).join("")}
                  </select>
                </label>
                <label class="admin-ratelimit-field">
                  <span>${p(g.unitKey)}</span>
                  <input type="number" step="1" inputmode="numeric" data-rl-limit />
                </label>
                <label class="admin-ratelimit-field">
                  <span>${p("rlPer")}</span>
                  <select data-rl-window>
                    ${M.map(R=>`<option value="${R}">${v(T(R))}</option>`).join("")}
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
            ${P("viewer")}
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
            ${P("other")}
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
      </div>`}function E(y){let g={},R={},$=!1,A=0,x=Array.from(y.querySelectorAll("[data-rl-form]")),q=k=>({target:k.querySelector("[data-rl-target]"),limit:k.querySelector("[data-rl-limit]"),window:k.querySelector("[data-rl-window]"),current:k.querySelector("[data-rl-current]"),barWrap:k.querySelector("[data-rl-bar-wrap]"),bar:k.querySelector("[data-rl-bar]"),spark:k.querySelector("[data-rl-spark]")}),S=k=>p(B[k]||k);function m(k){let N=q(k);N.window.disabled=N.limit.value.trim()!==""&&Number(N.limit.value)===0}function l(k){let N=q(k),K=g[N.target.value];if(K){if(N.limit.min=K.min,N.limit.max=K.max,N.limit.value=K.limit,N.window.querySelectorAll("option[data-rl-custom]").forEach(U=>U.remove()),!N.window.querySelector(`option[value="${K.window}"]`)){let U=document.createElement("option");U.value=String(K.window),U.textContent=T(K.window),U.dataset.rlCustom="1",N.window.appendChild(U)}N.window.value=String(K.window),m(k)}}function w(k){let N=q(k),K=R[N.target.value],U=K&&K.hits||0,W=K&&K.violations||0;N.current.textContent=K?p("ratelimitHitsViolations",{hits:U.toLocaleString(),viol:W.toLocaleString()}):"\u2014",N.barWrap.hidden=U+W===0,N.bar.style.width=U+W===0?"0":(W/(U+W)*100).toFixed(1)+"%",d(N.spark,K&&(K.bucket_history||K.history))}function d(k,N){if(!k)return;let K=96,U=24,W=Array.isArray(N)&&N.length?N.slice(-24):new Array(24).fill(0),ie=Math.max(1,...W),se=K/Math.max(1,W.length-1),de=W.map((be,$e)=>`${($e*se).toFixed(1)},${(U-2-be/ie*(U-4)).toFixed(1)}`).join(" "),ge=k.querySelector("polyline");ge&&ge.setAttribute("points",de)}async function i(){let k=A;try{let N=await fetch("/admin/ratelimit/config",{credentials:"same-origin"});if(!N.ok)return;let K=await N.json();if(k!==A){await i();return}g=K&&K.scopes||{},x.forEach(l)}catch{}}let a=!1;async function s(){if(a)return;a=!0;let k=null;try{let ie=await fetch("/admin/metrics",{credentials:"same-origin"});ie.ok&&(k=await ie.json())}catch{}finally{a=!1}let N=k&&k.rate_limits;if(R=N||{},x.forEach(w),!k)return;h(),u(k.recent_violations);let K=y.querySelector("[data-rl-sum-viol]"),U=y.querySelector("[data-rl-sum-viol-rate]"),W=y.querySelector("[data-rl-sum-locked]");if(N&&N.totals){let ie=N.totals.hits||0,se=N.totals.violations||0;K&&(K.textContent=se.toLocaleString()),U&&(U.textContent=ie+se>0?p("ratelimitBlockRateValue",{rate:(se/(ie+se)*100).toFixed(1)}):"\u2014"),W&&(W.textContent=p("ratelimitLockedSources",{n:(N.totals.locked_sources||0).toLocaleString()}))}else K&&(K.textContent="\u2014"),U&&(U.textContent="\u2014"),W&&(W.textContent="\u2014")}async function r(){try{let k=window.AdminBootstrap;k&&typeof k.primeBootstrap=="function"&&await k.primeBootstrap();let N=k&&k.bootstrapSection?k.bootstrapSection("history_stats"):null,K=k&&k.bootstrapSection?k.bootstrapSection("blacklist"):null,[U,W]=await Promise.all([N?null:fetch("/admin/history?hours=24&limit=1",{credentials:"same-origin"}),K?null:fetch("/admin/blacklist/get",{credentials:"same-origin"})]),ie=N||(U&&U.ok?await U.json():null);if(ie){let de=y.querySelector("[data-rl-sum-hits]"),ge=y.querySelector("[data-rl-sum-hits-delta]");de&&(de.textContent=(ie.stats&&ie.stats.last_24h||0).toLocaleString()),ge&&(ge.textContent=p("ratelimitSumTotal",{n:(ie.stats&&ie.stats.total||0).toLocaleString()}))}let se=K||(W&&W.ok?await W.json():null);if(se){let de=Array.isArray(se)?se:se.entries||se.keywords||[],ge=y.querySelector("[data-rl-sum-black]");ge&&(ge.textContent=de.length?p("ratelimitCountUnit",{n:de.length}):"0")}}catch{}}function u(k){let N=y.querySelector("[data-rl-vbody]"),K=y.querySelector("[data-rl-vcount]");if(!N)return;let U=Array.isArray(k)?k:[];if(K&&(K.textContent=U.length?String(U.length):""),U.length===0){N.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${p("ratelimitNoViolationsYet")}</div>`;return}let W=se=>String(se).padStart(2,"0"),ie=se=>{let de=new Date(se*1e3);return`${W(de.getHours())}:${W(de.getMinutes())}:${W(de.getSeconds())}`};N.innerHTML=U.slice(0,30).map(se=>`
        <div class="admin-ratelimit-vfeed-row">
          <span class="admin-ratelimit-vfeed-time">${ie(se.ts)}</span>
          <span class="admin-ratelimit-vfeed-scope">${v(S(se.scope||""))}</span>
          <span class="admin-ratelimit-vfeed-ip">${v(se.ip||"")}</span>
        </div>
      `).join("")}function h(){let k=y.querySelector("[data-rl-suggestions]");if(k&&(k.innerHTML=Object.keys(B).map(N=>{let K=R[N],U=K&&K.suggestion;if(!U)return"";let W=p("ratelimitSuggestDetail",{p95:Number(U.p95_per_second||0).toFixed(2),limit:K.limit||"\u2014",window:K.window||"\u2014",suggLimit:U.suggested_limit,suggWindow:U.suggested_window});return`
          <div class="admin-ratelimit-suggest" data-rl-suggest="${N}">
            <span class="admin-ratelimit-suggest-icon" aria-hidden="true">\u25B2</span>
            <span class="admin-ratelimit-suggest-body">
              <span class="admin-ratelimit-suggest-title">${v(S(N))}</span>
              <span class="admin-ratelimit-suggest-detail">${v(W)}</span>
            </span>
            <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="apply-suggest" data-rl-apply="${N}" data-rl-suggest-limit="${Number(U.suggested_limit)}" data-rl-suggest-window="${Number(U.suggested_window)}">${p("ratelimitApplySuggestBtn")}</button>
          </div>`}).join(""),k.children.length&&!$)){$=!0;let N=k.closest("details");N&&(N.open=!0)}}async function o(k,N,K,U){k.disabled=!0;try{let W=await window.csrfFetch("/admin/ratelimit/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scope:N,limit:K,window:U})});if(W.ok){let se=await W.json();return A+=1,g[N]=Object.assign({},g[N],{limit:se.limit,window:se.window,saved:!0}),se.persisted===!1?_(p("rlNotPersisted"),!1):_(p("ratelimitPaceSavedToast"),!0),!0}let ie=await W.clone().json().catch(()=>({}));_(p("ratelimitApplyFailedToast",{msg:ie&&ie.error||`HTTP ${W.status}`}),!1)}catch{_(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{k.disabled=!1}return!1}let e={cooldown:y.querySelector("[data-rl-cooldown]"),max:y.querySelector("[data-rl-onscreen-max]"),mode:y.querySelector("[data-rl-onscreen-mode]")};async function t(){try{let k=await fetch("/get_settings",{credentials:"same-origin"});if(k.ok){let N=(await k.json()).ViewerFireCooldownSec;e.cooldown&&Array.isArray(N)&&(e.cooldown.value=N[1])}}catch{}try{let k=await fetch("/admin/api/onscreen-limits",{credentials:"same-origin"});if(k.ok){let N=await k.json();e.max&&(e.max.value=N.max_onscreen_danmu),e.mode&&(e.mode.value=N.overflow_mode),n()}}catch{}}function n(){!e.max||!e.mode||(e.mode.disabled=Number(e.max.value)===0)}e.max&&e.max.addEventListener("input",n);async function f(k,N,K){k.disabled=!0;try{let U=await window.csrfFetch(N,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(K)});if(U.ok)_(p("ratelimitPaceSavedToast"),!0);else{let W=await U.clone().json().catch(()=>({}));_(p("ratelimitApplyFailedToast",{msg:W&&W.error||`HTTP ${U.status}`}),!1)}}catch{_(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{k.disabled=!1}}y.addEventListener("click",async k=>{let N=k.target.closest("[data-rl-action]");if(!N)return;let K=N.dataset.rlAction;if(K==="save"){let U=N.closest("[data-rl-form]"),W=q(U),ie=W.limit.value.trim(),se=Number(ie),de=parseInt(W.window.value,10);if(ie===""||!Number.isInteger(se)||se<0||!Number.isFinite(de)){_(p("ratelimitInvalidInputToast"),!1);return}let ge=g[W.target.value];if(ge&&(se<ge.min||se>ge.max)){_(p("rlOutOfRange",{min:ge.min,max:ge.max}),!1);return}await o(N,W.target.value,se,de)&&(l(U),s());return}if(K==="apply-suggest"){let U=N.dataset.rlApply,W=parseInt(N.dataset.rlSuggestLimit,10),ie=parseInt(N.dataset.rlSuggestWindow,10);if(!U||!Number.isFinite(W)||!Number.isFinite(ie))return;let se=g[U];if(se&&(W<se.min||W>se.max)){_(p("rlOutOfRange",{min:se.min,max:se.max}),!1);return}await o(N,U,W,ie)&&(x.forEach(de=>{q(de).target.value===U&&l(de)}),s());return}if(K==="save-cooldown"){let U=parseFloat(e.cooldown&&e.cooldown.value);if(!Number.isFinite(U)||U<0||U>10){_(p("ratelimitInvalidInputToast"),!1);return}await f(N,"/admin/update",{type:"ViewerFireCooldownSec",value:U,index:1});return}if(K==="save-onscreen"){let U=e.max?e.max.value.trim():"",W=Number(U);if(U===""||!Number.isInteger(W)||W<0||W>200){_(p("ratelimitInvalidInputToast"),!1);return}await f(N,"/admin/api/onscreen-limits",{max_onscreen_danmu:W,overflow_mode:e.mode&&e.mode.value==="queue"?"queue":"drop"});return}if(K==="reset"){N.disabled=!0;try{let U=await window.csrfFetch("/admin/ratelimit/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(U.ok){let W=await U.json();A+=1,g=W&&W.scopes||g,x.forEach(l),s(),W&&W.persisted===!1?_(p("rlNotPersisted"),!1):_(p("ratelimitResetDoneToast"),!0)}else _(p("ratelimitApplyFailedToast",{msg:`HTTP ${U.status}`}),!1)}catch{_(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{N.disabled=!1}}}),y.addEventListener("change",k=>{let N=k.target.closest&&k.target.closest("[data-rl-form]");!N||!k.target.matches("[data-rl-target]")||(l(N),w(N),s())}),y.addEventListener("input",k=>{let N=k.target.closest&&k.target.closest("[data-rl-form]");N&&k.target.matches("[data-rl-limit]")&&m(N)});let I=/^([0-9a-f:.]+)(\/\d{1,3})?$/i,C={allowlist:[],denylist:[]},b={input:y.querySelector("[data-rl-ip-input]"),select:y.querySelector("[data-rl-ip-select]"),addBtn:y.querySelector("[data-rl-ip-add]"),summary:y.querySelector("[data-rl-ip-summary]"),error:y.querySelector("[data-rl-ip-error]"),allowCount:y.querySelector("[data-rl-ip-allow-count]"),denyCount:y.querySelector("[data-rl-ip-deny-count]"),allowBody:y.querySelector('[data-rl-ip-body="allowlist"]'),denyBody:y.querySelector('[data-rl-ip-body="denylist"]')};function L(k){if(b.error){if(!k){b.error.hidden=!0,b.error.textContent="";return}b.error.hidden=!1,b.error.textContent=k}}function O(k){let N=k==="allowlist"?b.allowBody:b.denyBody,K=k==="allowlist"?b.allowCount:b.denyCount;if(!N||!K)return;let U=Array.isArray(C[k])?C[k]:[];if(K.textContent=String(U.length),U.length===0){let W=ServerI18n.t(k==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName");N.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${ServerI18n.t("ratelimitNoEntriesYet",{list:W})}</div>`;return}N.innerHTML=U.map(W=>{let ie=ServerI18n.t("ratelimitRemoveEntryTitle",{entry:v(W)});return`
        <div class="admin-ratelimit-ip-chip" data-rl-ip-entry="${v(W)}">
          <span class="admin-ratelimit-ip-chip-cidr">${v(W)}</span>
          <button type="button" class="admin-ratelimit-ip-chip-remove" data-rl-ip-remove="${v(W)}" data-rl-ip-remove-kind="${k}" title="${ie}" aria-label="${ie}">\xD7</button>
        </div>
      `}).join("")}function Y(){if(O("allowlist"),O("denylist"),b.summary){let k=(C.allowlist||[]).length,N=(C.denylist||[]).length;b.summary.textContent=ServerI18n.t("ratelimitIpCounts",{allow:k,deny:N})}}async function H(){try{let k=await fetch("/admin/ratelimit/ip-rules",{credentials:"same-origin"});if(!k.ok){b.summary&&(b.summary.textContent=ServerI18n.t("ratelimitLoadFailedStatus",{status:k.status}));return}let N=await k.json();N&&typeof N=="object"&&(C={allowlist:Array.isArray(N.allowlist)?N.allowlist:[],denylist:Array.isArray(N.denylist)?N.denylist:[]},Y())}catch{b.summary&&(b.summary.textContent=ServerI18n.t("ratelimitNetworkError"))}}async function G(k,{toastLabel:N}={}){try{let K=await window.csrfFetch("/admin/ratelimit/ip-rules",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(k)});if(K.ok){let ie=await K.json();return C={allowlist:Array.isArray(ie.allowlist)?ie.allowlist:[],denylist:Array.isArray(ie.denylist)?ie.denylist:[]},Y(),L(""),N&&typeof showToast=="function"&&showToast(N,!0),!0}let U=await K.json().catch(()=>({})),W=U&&U.error||`HTTP ${K.status}`;return L(W),!1}catch{return L(ServerI18n.t("ratelimitNetworkError")),!1}}b.addBtn&&b.addBtn.addEventListener("click",async()=>{if(!b.input||!b.select)return;let k=(b.input.value||"").trim();if(!k){L(ServerI18n.t("ratelimitIpRequiredError"));return}if(!I.test(k)){L(ServerI18n.t("ratelimitIpFormatError"));return}let N=b.select.value==="denylist"?"denylist":"allowlist",K=Array.from(new Set([...C[N]||[],k]));await G({[N]:K},{toastLabel:ServerI18n.t("ratelimitToastAdded",{list:ServerI18n.t(N==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:k})})&&(b.input.value="")}),b.input&&(b.input.addEventListener("keydown",k=>{k.key==="Enter"&&(k.preventDefault(),b.addBtn&&b.addBtn.click())}),b.input.addEventListener("input",()=>{b.error&&!b.error.hidden&&L("")})),y.addEventListener("click",async k=>{let N=k.target.closest("[data-rl-ip-remove]");if(!N)return;let K=N.dataset.rlIpRemove,U=N.dataset.rlIpRemoveKind==="denylist"?"denylist":"allowlist",W=(C[U]||[]).filter(ie=>ie!==K);await G({[U]:W},{toastLabel:ServerI18n.t("ratelimitToastRemoved",{list:ServerI18n.t(U==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:K})})}),H(),i(),t(),s(),r()}document.addEventListener("admin-panel-rendered",()=>{let y=document.getElementById("settings-grid");y&&!document.getElementById(c)&&y.insertAdjacentHTML("beforeend",D())}),document.addEventListener("admin-route-applied",({detail:y})=>{if(y.route!=="moderation"||y.leaf!=="ratelimit")return;let g=document.getElementById(c);!g||g.dataset.bound||(g.dataset.bound="1",E(g))})})()});var Rt=we(()=>{(function(){"use strict";let c="sec-viewer-theme",v="danmu.viewerTheme.v1",p=[{id:"default",nameKey:"viewerThemePresetDefaultName",bg:"#050910",primary:"#7DD3FC",hero:"#FCD34D",mode:"dark",font:"Zen Kaku Gothic New"},{id:"daylight",nameKey:"viewerThemePresetDaylightName",bg:"#F8FAFC",primary:"#0284C7",hero:"#D97706",mode:"light",font:"Zen Kaku Gothic New"},{id:"cinema",nameKey:"viewerThemePresetCinemaName",bg:"#0A0A0F",primary:"#FBBF24",hero:"#FCD34D",mode:"dark",font:"Chakra Petch"},{id:"retro",nameKey:"viewerThemePresetRetroName",bg:"#1A1511",primary:"#FB923C",hero:"#FDE68A",mode:"dark",font:"Bebas Neue"}];function _(){return`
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
      </details>`}let F=/^#[0-9a-f]{6}$/i,B=/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i;function M(E){return String(E??"").replace(/[&<>"']/g,y=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[y])}function T(E){let y={};return!E||typeof E!="object"||(["bg","primary","hero"].forEach(g=>{typeof E[g]=="string"&&F.test(E[g])&&(y[g]=E[g])}),(E.mode==="dark"||E.mode==="light")&&(y.mode=E.mode),typeof E.font=="string"&&/^[\w .-]{1,64}$/.test(E.font)&&(y.font=E.font),(E.logo===null||typeof E.logo=="string"&&B.test(E.logo))&&(y.logo=E.logo)),y}function P(E){let y={...p[0],logo:null};try{let f=localStorage.getItem(v);f&&(y={...y,...T(JSON.parse(f))})}catch{}let g=window.DANMU_CONFIG?.hasEventLogo?"/admin/logo":null,R=!1,$="default";function A(){try{localStorage.setItem(v,JSON.stringify(y))}catch{}}function x(f){let I=/^#?([0-9a-f]{6})$/i.exec(f);if(!I)return[0,0,0];let C=parseInt(I[1],16);return[C>>16&255,C>>8&255,C&255]}function q([f,I,C]){let b=[f,I,C].map(L=>(L/=255,L<=.03928?L/12.92:Math.pow((L+.055)/1.055,2.4)));return .2126*b[0]+.7152*b[1]+.0722*b[2]}function S(f,I){let C=q(x(f)),b=q(x(I)),[L,O]=C>b?[C,b]:[b,C];return(L+.05)/(O+.05)}function m(f){return f>=7?{label:"AAA",cls:"is-good"}:f>=4.5?{label:"AA",cls:"is-ok"}:f>=3?{label:"AA/LG",cls:"is-meh"}:{label:"FAIL",cls:"is-fail"}}function l(){let f=E.querySelector("[data-vt-presets]");f.innerHTML="",p.forEach(I=>{let C=document.createElement("button");C.type="button",C.className="admin-vt-preset"+($===I.id?" is-active":""),C.innerHTML=`
          <div class="swatch" style="background:${I.bg}">
            <span style="background:${I.primary}"></span>
            <span style="background:${I.hero}"></span>
          </div>
          <div class="name">${ServerI18n.t(I.nameKey)}</div>
          <div class="mode">${ServerI18n.t(I.mode==="dark"?"lbDark":"lbLight")}</div>
        `,C.addEventListener("click",()=>{y={...y,...I},$=I.id,A(),n()}),f.appendChild(C)})}function w(){E.querySelectorAll("[data-vt-mode-btn]").forEach(f=>{f.classList.toggle("is-active",y.mode===f.dataset.vtModeBtn)})}function d(){let f=E.querySelector("[data-vt-colors]"),I=y.mode==="dark"?"#F8FAFC":"#0F172A",C=[{key:"bg",label:ServerI18n.t("viewerThemeColorLabelBg"),en:"BG",vs:I,vsLbl:ServerI18n.t("viewerThemeColorLabelText")},{key:"primary",label:ServerI18n.t("viewerThemeColorLabelPrimary"),en:"PRIMARY",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")},{key:"hero",label:ServerI18n.t("viewerThemeColorLabelHero"),en:"HERO",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")}];f.innerHTML=C.map(b=>{let L=S(y[b.key],b.vs),O=m(L),Y=M(y[b.key]);return`
          <div class="admin-vt-color-row">
            <div class="swatch" style="background:${Y}"></div>
            <div class="meta">
              <div class="top">
                <span class="label">${b.label}</span>
                <span class="grade ${O.cls}">${O.label} \xB7 ${L.toFixed(1)}</span>
              </div>
              <div class="bottom">
                <input type="color" value="${Y}" data-vt-color="${b.key}" />
                <input type="text" value="${Y}" data-vt-hex="${b.key}" spellcheck="false" />
                <span class="vs">vs ${b.vsLbl}</span>
              </div>
            </div>
          </div>`}).join("")}function i(){let f=E.querySelector("[data-vt-logo-preview]"),I=E.querySelector(".hint-empty"),C=E.querySelector("[data-vt-logo-actions]");E.querySelector("[data-vt-logo-publish]").hidden=!y.logo,E.querySelector("[data-vt-logo-input]").disabled=R,C.querySelector("[data-vt-logo-remove]").textContent=ServerI18n.t(y.logo?"eventLogoDiscard":"viewerThemeLogoRemove"),C.querySelectorAll("button").forEach(b=>{b.disabled=R}),y.logo||g?(f.src=y.logo||g,f.hidden=!1,I.style.display="none",C.hidden=!1):(f.hidden=!0,I.style.display="",C.hidden=!0)}function a(){let f=E.querySelector("[data-vt-font]");f.value=y.font;let I=E.querySelector("[data-vt-font-specimen]");I.style.fontFamily=y.font}function s(){let f=y.mode==="dark"?"#F8FAFC":"#0F172A",I=[{lbl:ServerI18n.t("viewerThemeColorLabelText")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:S(f,y.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelPrimary")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:S(y.primary,y.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelHero")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:S(y.hero,y.bg)}];E.querySelector("[data-vt-contrast]").innerHTML=I.map(C=>{let b=m(C.ratio);return`<span class="vt-contrast-chip ${b.cls}">${C.lbl} \xB7 ${b.label} ${C.ratio.toFixed(1)}</span>`}).join("")}function r(){let f=E.querySelector("[data-vt-stage]"),I=y.mode==="dark"?"#F8FAFC":"#0F172A";f.style.setProperty("--vt-bg",y.bg),f.style.setProperty("--vt-primary",y.primary),f.style.setProperty("--vt-hero",y.hero),f.style.setProperty("--vt-fg",I),f.style.fontFamily=y.font;let C=E.querySelector("[data-vt-preview-logo]");if(y.logo||g){let b=document.createElement("img");b.src=y.logo||g,b.style.maxHeight="40px",C.replaceChildren(b)}else C.textContent="Danmu Fire"}let u=window.__adminCtx?.getSettings?.(),h=u?.ViewerThemeMode?.[1]||"auto",o=u?.ViewerLangMode?.[1]||"auto";function e(){E.querySelectorAll("[data-vt-theme-btn]").forEach(f=>{f.classList.toggle("is-active",f.dataset.vtThemeBtn===h)}),E.querySelectorAll("[data-vt-lang-btn]").forEach(f=>{f.classList.toggle("is-active",f.dataset.vtLangBtn===o)})}async function t(f,I){if(window.csrfFetch)try{let C=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:f,value:I,index:1})});if(!C.ok)throw new Error(C.status);window.showToast&&window.showToast(`${f} = ${I}`,!0)}catch(C){console.warn("[admin-viewer-theme] force-mode update failed:",C),window.showToast&&window.showToast(ServerI18n.t("viewerThemeForceUpdateFailed",{field:f}),!1)}}function n(){l(),w(),d(),i(),a(),s(),r(),e()}E.addEventListener("input",f=>{if(f.target.matches("[data-vt-color]")){let I=f.target.dataset.vtColor;F.test(f.target.value)&&(y[I]=f.target.value,$="custom",A(),n())}else if(f.target.matches("[data-vt-hex]")){let I=f.target.dataset.vtHex;/^#[0-9a-f]{6}$/i.test(f.target.value)&&(y[I]=f.target.value,$="custom",A(),n())}else f.target.matches("[data-vt-font]")&&(y.font=f.target.value,A(),n())}),E.addEventListener("change",f=>{if(f.target.matches("[data-vt-logo-input]")){let I=f.target.files&&f.target.files[0];if(!I)return;if(I.size>500*1024){typeof showToast=="function"&&showToast("Logo \u2264 500 KB",!1);return}let C=new FileReader;C.onload=()=>{f.target.files?.[0]===I&&(y.logo=String(C.result||""),A(),n())},C.readAsDataURL(I)}}),E.addEventListener("click",async f=>{let I=f.target.closest("[data-vt-mode-btn]");if(I){y.mode=I.dataset.vtModeBtn,$="custom",A(),n();return}let C=f.target.closest("[data-vt-theme-btn]");if(C){h=C.dataset.vtThemeBtn,e(),t("ViewerThemeMode",h);return}let b=f.target.closest("[data-vt-lang-btn]");if(b){o=b.dataset.vtLangBtn,e(),t("ViewerLangMode",o);return}let L=f.target.closest("[data-vt-logo-remove], [data-vt-logo-publish]");if(L){if(R)return;let H=L.hasAttribute("data-vt-logo-publish");if(!H&&y.logo){y.logo=null,E.querySelector("[data-vt-logo-input]").value="",A(),n();return}R=!0,i();try{let G={method:H?"POST":"DELETE"};if(H){let[K,U]=y.logo.split(","),W=K.slice(5,K.indexOf(";")),ie=Uint8Array.from(atob(U),se=>se.charCodeAt(0));G.body=new FormData,G.body.append("logo",new Blob([ie],{type:W}),"logo")}let k=await window.csrfFetch("/admin/logo",G),N=await k.json();if(!k.ok)throw new Error(N.error||ServerI18n.t("updateFailed"));g=H?"/admin/logo?v="+Date.now():null,window.DANMU_CONFIG.hasEventLogo=H,y.logo=null,E.querySelector("[data-vt-logo-input]").value="",A(),window.showToast(ServerI18n.t(H?"eventLogoPublished":"viewerThemeLogoRemoved"))}catch(G){window.showToast(G.message||ServerI18n.t("updateFailed"),!1)}finally{R=!1,n()}return}let O=f.target.closest("[data-vt-device-btn]");if(O){E.querySelectorAll("[data-vt-device-btn]").forEach(H=>H.classList.toggle("is-active",H===O)),E.querySelector("[data-vt-frame]").dataset.device=O.dataset.vtDeviceBtn;return}let Y=f.target.closest("[data-vt-action]");Y&&Y.dataset.vtAction==="reset"&&(y={...p[0],logo:null},$="default",A(),n())}),n()}document.addEventListener("click",function(E){let y=E.target.closest("[data-vt-jump]");if(!y)return;let g=y.dataset.vtJump;if(g){E.preventDefault();try{location.hash="#/"+g}catch{}}});function D(){let E=document.getElementById("settings-grid");if(!E||document.getElementById(c))return;E.insertAdjacentHTML("beforeend",_());let y=document.getElementById(c);y&&P(y)}document.addEventListener("admin-route-mount",({detail:E})=>{E.route==="viewer"&&D()})})()});var Ot=we(()=>{(function(){"use strict";let c="sec-system-overview";function v(){return`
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
      </div>`}function p(D){let E=Math.floor(D/86400),y=Math.floor(D%86400/3600),g=Math.floor(D%3600/60);return E>0?`${E}d ${String(y).padStart(2,"0")}h ${String(g).padStart(2,"0")}m`:y>0?`${y}h ${String(g).padStart(2,"0")}m`:`${g}m ${String(D%60).padStart(2,"0")}s`}function _(D,E,y){let g=document.querySelector(`[data-m="${D}"]`);if(!g)return;let R=g.querySelector("[data-m-v]");R&&(R.textContent=E);let $=g.querySelector("[data-m-sub]");$&&($.textContent=y||"")}function F(D){let E=document.querySelector("[data-soh-banner-dot]"),y=document.querySelector("[data-soh-banner-title]"),g=document.querySelector("[data-soh-chip]"),$=!(D.queue_size!=null&&D.queue_capacity!=null&&D.queue_size>=D.queue_capacity);g&&g.classList.toggle("is-warn",!$),E&&E.classList.toggle("is-warn",!$),y&&(y.textContent=$?ServerI18n.t("sohAllHealthy"):ServerI18n.t("sohOneUnhealthy"))}function B(){(async()=>{try{let y=await window.csrfFetch("/admin/metrics");if(!y.ok)return;let g=await y.json(),R=l=>Array.isArray(l)&&l.length?l[l.length-1]:null,$=g.server_started_at?Math.max(0,Math.floor(Date.now()/1e3-g.server_started_at)):0;_("uptime",$>0?p($):"\u2014","");let A=null;try{let l=await fetch("/admin/audience/stats",{credentials:"same-origin"});l.ok&&(A=(await l.json()).total_live)}catch{}let x=g.ws_clients??0;_("conn",String(x+(A||0)),A==null?ServerI18n.t("sohConnOverlaysOnly",{n:x}):ServerI18n.t("sohConnBreakdown",{overlays:x,viewers:A}));let q=R(g.mem_series||[]),S=g.mem_total_mb?(g.mem_total_mb/1024).toFixed(0):null;_("ram",q!=null?`${Number(q).toFixed(0)}%`:"\u2014",S?ServerI18n.t("sohMemorySub",{total:S}):"");let m=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"?";_("ver",`v${m}`,ServerI18n.t("sohVersionSub")),F(g)}catch{}})();let D=document.getElementById(c);if(!D)return;let E=()=>{let y=window.AdminThemeSwitcher&&window.AdminThemeSwitcher.getMode()||"auto";D.querySelectorAll("[data-soh-mode]").forEach(g=>{let R=g.dataset.sohMode===y;g.classList.toggle("is-active",R),g.setAttribute("aria-pressed",R?"true":"false")})};E(),document.addEventListener("admin:theme-mode",E),D.addEventListener("click",function(y){let g=y.target.closest("[data-soh-mode]");if(g){window.AdminThemeSwitcher&&window.AdminThemeSwitcher.setMode(g.dataset.sohMode),E();return}let R=y.target.closest("[data-soh-action]");if(!(!R||R.disabled)){if(R.dataset.sohAction==="copy-url"){let $=document.getElementById("sysoPublicUrl")?.textContent||"";window.AdminUtils.copyText($);return}if(R.dataset.sohAction==="show-qr"){let $=D.querySelector("[data-soh-qr]");if(!$)return;if(!$.hidden){$.hidden=!0;return}fetch("/admin/qr/public",{credentials:"same-origin"}).then(A=>A.ok?A.json():Promise.reject(A)).then(A=>{M(D,A),$.innerHTML=A.svg,$.hidden=!1}).catch(()=>window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1))}}}),T(D)}function M(D,E){let y=D.querySelector("#sysoPublicUrl"),g=D.querySelector("[data-soh-urlwarn]");y&&E&&E.url&&(y.textContent=E.url),g&&(g.hidden=!(E&&E.source==="unavailable"),g.textContent=E&&E.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:E.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}function T(D){fetch("/admin/qr/public",{credentials:"same-origin"}).then(E=>E.ok?E.json():null).then(E=>{E&&M(D,E)}).catch(()=>{})}function P(){let D=document.getElementById("settings-grid");!D||document.getElementById(c)||(D.insertAdjacentHTML("beforeend",v()),window.ServerI18n.bindLanguageSelector(),B())}document.addEventListener("admin-route-applied",({detail:D})=>{D.route==="system"&&D.leaf==="overview"&&P()})})()});var qt=we(()=>{(function(){"use strict";let c="sec-polls",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(B){return String(B).replace(/[&<>"']/g,function(M){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[M]})};function p(){return`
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
  `}function _(){let B=document.getElementById("sec-polls");if(!B)return;let M=B.querySelector("[data-poll-queue]"),T=B.querySelector("[data-poll-editor]"),P=B.querySelector("[data-poll-view-builder]"),D=B.querySelector("[data-poll-view-live]"),E=B.querySelector("[data-poll-view-results]"),y="danmu.adminPollQueue.v2";function g(){return"q_"+Math.random().toString(36).slice(2,8)}function R(){return"o_"+Math.random().toString(36).slice(2,6)}function $(Q){return{id:R(),label:""}}function A(){return{id:g(),text:"",timer:90,image_url:"",server_q_id:"",options:[$("A"),$("B")]}}let x=null,q="builder",S=null,m=0,l=!1,w="danmu.poll.autoAdvance";function d(Q){l=Q;try{Q?sessionStorage.setItem(w,e.pollId):sessionStorage.removeItem(w)}catch{}}let i=!1,a=null,s=[];try{let Q=localStorage.getItem(y);if(Q){let te=JSON.parse(Q);Array.isArray(te)?s=te:te&&Array.isArray(te.queue)&&(s=te.queue)}}catch{}(!Array.isArray(s)||s.length===0)&&(s=[A()]),s.forEach(Q=>{typeof Q.image_url!="string"&&(Q.image_url=""),typeof Q.server_q_id!="string"&&(Q.server_q_id="")});let r=s[0].id,u="manual",h=null,o=null,e={pollId:"",active:!1,currentIndex:-1,statusTimer:null};function t(){try{localStorage.setItem(y,JSON.stringify({queue:s,activeId:r,mode:u}))}catch{}}function n(Q){return s.find(te=>te.id===Q)}function f(Q,te){let le=n(Q);le&&Object.assign(le,te)}function I(Q,te,le){let ce=Q.slice(),[re]=ce.splice(te,1);return ce.splice(le,0,re),ce}function C(){M.innerHTML="",s.forEach((Q,te)=>{let le=document.createElement("div");le.className="admin-poll-qrow",Q.id===r&&le.classList.add("is-active");let ce=e.active&&e.currentIndex===te;ce&&le.classList.add("is-running"),le.dataset.qid=Q.id,le.draggable=!0;let re=!!Q.image_url;le.innerHTML=`
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">\u22EE\u22EE</span>
            <span class="idx">${te+1}</span>
            <div class="info">
              <div class="text">${v(Q.text||ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount",{n:Q.options.length})} \xB7 ${Q.timer===0?ServerI18n.t("pollBuilderNoTimeLimit"):Q.timer+"s"} \xB7 ${re?ServerI18n.t("pollBuilderHasImage"):ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${ce?'<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">\u25CF '+ServerI18n.t("uiLive")+"</span>":Q.id===r?`<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>`:""}
          `,M.appendChild(le)})}function b(){let Q=n(r)||s[0];if(!Q){T.innerHTML="";return}let te=s.indexOf(Q);T.innerHTML=`
          <div class="admin-poll-edit-head">
            <span class="idx">${te+1}</span>
            <div class="head-info">
              <span class="title">${ServerI18n.t("pollBuilderEditQuestionTitle",{n:te+1})}</span>
            </div>
            <span class="progress">Q${te+1} / ${s.length}</span>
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
            ${Q.options.map((le,ce)=>`
              <div class="admin-poll-opt" data-oid="${le.id}" draggable="true">
                <span class="drag-handle">\u22EE\u22EE</span>
                <span class="opt-tag">${String.fromCharCode(65+ce)}</span>
                <!-- 2026-10-29\uFF1A\u9078\u9805\u5716\u7247\u9215\u79FB\u9664\u3002\u5B83\u53EA\u628A opt.img \u8A2D\u6210\u5B57\u4E32
                     "placeholder"\uFF0C\u6C92\u6709\u4E0A\u50B3\u3001\u6C92\u6709\u9001\u51FA\u3001\u5F8C\u7AEF schema \u4E5F\u53EA\u6536
                     options \u5B57\u4E32\u9663\u5217\u2014\u2014\u662F\u4E00\u9846\u770B\u8D77\u4F86\u80FD\u7528\u7684\u5047\u6309\u9215\u3002 -->
                <input type="text" data-ed-opt-text="${le.id}" value="${v(le.label||"")}" placeholder="${ServerI18n.t("pollBuilderOptionPlaceholder",{letter:String.fromCharCode(65+ce)})}" maxlength="100" />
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
        `}function L(){x&&x.active?q="live":S?q="results":q="builder",B.dataset.pollView=q;let Q=B.querySelector("#pollStatusDisplay");Q&&(Q.hidden=q!=="builder"),P.hidden=q!=="builder",D.hidden=q!=="live",E.hidden=q!=="results",C(),b(),ie(),q==="live"?k():q==="results"&&K(),q==="live"?O():Y()}function O(){a||(a=setInterval(()=>{q!=="live"||!x||!x.active||N()},1e3))}function Y(){a&&(clearInterval(a),a=null)}function H(Q,te){if(!Q||!Q.time_limit_seconds)return null;if(!te)return Q.time_limit_seconds;let le=Date.now()/1e3-te;return Math.max(0,Math.ceil(Q.time_limit_seconds-Math.max(0,le)))}function G(Q){if(Q==null)return"\u221E";let te=String(Math.floor(Q/60)).padStart(2,"0"),le=String(Q%60).padStart(2,"0");return`${te}:${le}`}function k(){if(!x||!x.questions||x.questions.length===0){D.innerHTML="";return}let Q=x.current_index>=0?x.current_index:0,te=x.questions.length,le=x.questions[Q],ce=H(le,x.question_started_at??x.started_at),re=le.time_limit_seconds||0,pe=re>0&&ce!=null?Math.max(0,Math.min(1,ce/re)):1,ve=re>0&&ce!=null&&ce<=Math.max(5,re*.15),Ie=le.options.reduce((oe,V)=>oe+(V.count||0),0),Ae=[...le.options].sort((oe,V)=>(V.count||0)-(oe.count||0)),Me=Ae[0]?Ae[0].count:0,De=x.questions[Q+1],Be=110,Ce=Be/2-6,X=2*Math.PI*Ce,ee=X*pe;D.innerHTML=`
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
                      <circle cx="${Be/2}" cy="${Be/2}" r="${Ce}" fill="none"
                        stroke="rgba(148,163,184,0.25)" stroke-width="4" />
                      <circle data-live-ring cx="${Be/2}" cy="${Be/2}" r="${Ce}" fill="none"
                        stroke="${ve?"var(--hud-crimson)":"var(--color-primary)"}" stroke-width="5"
                        stroke-dasharray="${ee} ${X}" stroke-linecap="round"
                        transform="rotate(-90 ${Be/2} ${Be/2})"
                        style="filter: drop-shadow(0 0 4px ${ve?"var(--hud-crimson)":"var(--color-primary)"})" />
                    </svg>
                  </div>
                  <div>
                    <div class="poll-caption">${ServerI18n.t("pollBuilderRemainingLabel")}</div>
                    <div class="mmss ${ve?"is-low":""}" data-live-mmss>${ce==null?ServerI18n.t("pollBuilderNoTimeLimit"):G(ce)}</div>
                  </div>
                </div>
              </div>

              <div class="admin-polls-live-question">
                <div class="text">${v(le.text||"")}</div>
              </div>

              <div class="admin-polls-live-bars">
                ${Ae.map(oe=>{let V=Ie>0?oe.count/Ie*100:0,Z=(oe.count||0)>0&&oe.count===Me;return`
                    <div class="admin-polls-live-bar ${Z?"is-leader":""}">
                      <div class="row">
                        <span class="tag">${v(oe.key)}</span>
                        <span class="lbl">${v(oe.text||"")}</span>
                        ${Z?`<span class="lead">${ServerI18n.t("pollBuilderLeadingBadge")}</span>`:""}
                        <span class="pct">${V.toFixed(0)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:oe.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${V.toFixed(1)}%"></div></div>
                    </div>
                  `}).join("")}
              </div>

              <div class="admin-polls-live-foot">
                <span class="meta">${ServerI18n.t("pollBuilderTotalVotesLabel",{total:`<strong data-live-total>${Ie}</strong>`})}</span>
                ${De?`<span class="sep"></span><span class="meta">${ServerI18n.t("pollBuilderNextQuestionLabel",{text:`<em>${v(De.text||"")}</em>`})}</span>`:""}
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
                  ${x.questions.map((oe,V)=>{let Z=V<Q?"done":V===Q?"active":"queued";return`
                      <div class="admin-polls-live-qmini is-${Z}">
                        <span class="idx">${Z==="done"?"\u2713":V+1}</span>
                        <span class="t">${v(oe.text||ServerI18n.t("pollBuilderEmptyShort"))}</span>
                        ${Z==="active"?'<span class="dot"></span>':""}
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
        `}function N(){if(!x||!x.active)return;let Q=x.current_index>=0?x.current_index:0,te=x.questions[Q];if(!te)return;let le=H(te,x.question_started_at??x.started_at),ce=te.time_limit_seconds||0,re=D.querySelector("[data-live-mmss]"),pe=D.querySelector("[data-live-ring]");if(re&&(re.textContent=le==null?ServerI18n.t("pollBuilderNoTimeLimit"):G(le),re.classList.toggle("is-low",ce>0&&le!=null&&le<=Math.max(5,ce*.15))),pe&&ce>0&&le!=null){let ve=+pe.getAttribute("r"),Ie=2*Math.PI*ve,Ae=Math.max(0,Math.min(1,le/ce));pe.setAttribute("stroke-dasharray",`${Ie*Ae} ${Ie}`);let Me=le<=Math.max(5,ce*.15);pe.setAttribute("stroke",Me?"var(--hud-crimson)":"var(--color-primary)")}l&&ce>0&&le===0&&(Q>=x.questions.length-1?$e():be())}function K(){let Q=S;if(!Q||!Q.questions||Q.questions.length===0){E.innerHTML="";return}let te=Q.questions.length,le=Math.max(0,Math.min(m,te-1)),ce=Q.questions[le],re=ce.options.reduce((ee,oe)=>ee+(oe.count||0),0),pe=[...ce.options].sort((ee,oe)=>(oe.count||0)-(ee.count||0)),ve=pe[0]||{key:"-",text:"\u2014",count:0},Ie=pe.filter(ee=>ee.count>0&&ee.count===ve.count),Ae=pe[1],Me=re>0?ve.count/re*100:0,De=Ae?Math.max(0,ve.count-Ae.count):ve.count,Be=Q.started_at||0,Ce=Q.ended_at||Date.now()/1e3,X=Math.max(0,Math.round(Ce-Be));E.innerHTML=`
          <div class="admin-polls-results-grid">
            <div class="admin-polls-results-main">
              <!-- Tabs for per-question pagination -->
              ${te>1?`
                <div class="admin-polls-results-tabs" role="group">
                  ${Q.questions.map((ee,oe)=>`
                    <button type="button" aria-pressed="${oe===le}" class="${oe===le?"is-active":""}" data-results-tab="${oe}">
                      Q${oe+1}<span class="t">${v((ee.text||"").slice(0,24))}</span>
                    </button>
                  `).join("")}
                </div>`:""}

              <div class="admin-polls-results-head">
                <div class="meta">
                  <span class="admin-ui-chip admin-poll-result-state">${ServerI18n.t("pollStateEnded")}</span>
                  <span>Q${le+1}/${te} \xB7 ${ServerI18n.t("pollBuilderResultsMetaLine",{dur:G(X),n:re})}</span>
                </div>
                <div class="text">${v(ce.text||"")}</div>
              </div>

              <div class="admin-polls-results-winner">
                ${Ie.length===1?`<div class="badge">${v(ve.key)}</div>
                <div class="info">
                  <div class="lbl">${v(ve.text||"\u2014")}</div>
                  <div class="sub">${ServerI18n.t("pollBuilderVoteCount",{n:ve.count})} \xB7 ${Me.toFixed(1)}% ${Ae?ServerI18n.t("pollBuilderLeadOverRunnerUp",{lead:De}):""}</div>
                </div>
                <div class="pct">${Me.toFixed(0)}<span>%</span></div>`:`
                <div class="info">
                  <div class="lbl">${ServerI18n.t(Ie.length?"pollResultsTie":"pollResultsEmpty")}</div>
                  ${Ie.length?`<div class="sub">${Ie.map(ee=>v(ee.key)).join(" \xB7 ")}</div>`:""}
                </div>`}
              </div>

              <div class="admin-polls-results-list">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderFullResultsTitle")}</span>
                  <span class="poll-caption">${ServerI18n.t("uiResults")} \xB7 ${ServerI18n.t("pollBuilderVoteCount",{n:re})}</span>
                </div>
                ${pe.map(ee=>{let oe=re>0?ee.count/re*100:0,V=Ie.includes(ee),Z=pe.findIndex(ae=>ae.count===ee.count)+1;return`
                    <div class="admin-polls-results-bar ${V?"is-winner":""}">
                      <div class="row">
                        <span class="rank">${re?"#"+Z:"\u2014"}</span>
                        <span class="tag">${v(ee.key)}</span>
                        <span class="lbl">${v(ee.text||"")}</span>
                        <span class="pct">${oe.toFixed(1)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:ee.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${oe.toFixed(1)}%"></div></div>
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
                  <span class="big">${re}</span>
                  <span class="unit">${ServerI18n.t("pollBuilderVotesThisQuestion")}</span>
                </div>
                <div class="admin-polls-results-meta-row">
                  <span>${ServerI18n.t("pollBuilderOptionsCountLabel",{n:ce.options.length})}</span>
                  <span>${ServerI18n.t("pollBuilderTimeLimitLabel")} ${ce.time_limit_seconds?G(ce.time_limit_seconds):ServerI18n.t("pollBuilderNone")}</span>
                </div>
              </div>

              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderTimelineTitle")}</span>
                </div>
                <div class="admin-polls-results-timeline">
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderStartedLabel")}</span><span class="v">${Q.started_at?new Date(Q.started_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderEndedLabel")}</span><span class="v">${Q.ended_at?new Date(Q.ended_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderDurationLabel")}</span><span class="v">${G(X)}</span></div>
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
        `}function U(Q){let te=[["question_index","question","option_key","option_text","count","percentage"]];return Q.questions.forEach((le,ce)=>{let re=le.options.reduce((pe,ve)=>pe+(ve.count||0),0);le.options.forEach(pe=>{let ve=re>0?(pe.count/re*100).toFixed(1):"0";te.push([ce+1,le.text,pe.key,pe.text,pe.count,ve])})}),te.map(le=>le.map(window.AdminUtils.csvCell).join(",")).join(`
`)}function W(Q,te,le){let ce=new Blob([le],{type:te}),re=document.createElement("a");re.href=URL.createObjectURL(ce),re.download=Q,document.body.appendChild(re),re.click(),setTimeout(()=>{URL.revokeObjectURL(re.href),re.remove()},0)}B.addEventListener("click",Q=>{let te=Q.target.closest("[data-live-action]");if(te){let pe=te.dataset.liveAction;pe==="advance"?be():pe==="end"?$e():pe==="pause"&&(d(!1),k());return}let le=Q.target.closest("[data-live-toggle]");if(le){d(!l),le.classList.toggle("is-on",l),le.setAttribute("aria-checked",String(l));return}let ce=Q.target.closest("[data-results-tab]");if(ce){m=+ce.dataset.resultsTab||0,K(),E.querySelector(`[data-results-tab="${m}"]`)?.focus({preventScroll:!0});return}let re=Q.target.closest("[data-results-action]");if(re){let pe=re.dataset.resultsAction,ve=S;if(!ve)return;if(pe==="copy"){let Ie=ve.questions.map((Ae,Me)=>{let De=Ae.options.reduce((Ce,X)=>Ce+(X.count||0),0),Be=Ae.options.map(Ce=>{let X=De>0?(Ce.count/De*100).toFixed(1):"0.0";return`  ${Ce.key}. ${Ce.text} \u2014 ${ServerI18n.t("pollBuilderVoteCount",{n:Ce.count})} (${X}%)`});return`Q${Me+1}: ${Ae.text}
${Be.join(`
`)}`}).join(`

`);window.AdminUtils.copyText(Ie,ServerI18n.t("pollBuilderToastResultsCopied"))}else pe==="csv"?W(`poll_${(ve.poll_id||"results").slice(-8)}.csv`,"text/csv;charset=utf-8",U(ve)):pe==="json"?W(`poll_${(ve.poll_id||"results").slice(-8)}.json`,"application/json",JSON.stringify(ve,null,2)):pe==="reset"&&(S=null,m=0,L());return}}),M.addEventListener("dragstart",Q=>{let te=Q.target.closest(".admin-poll-qrow");te&&(h=te.dataset.qid,te.classList.add("is-dragging"))}),M.addEventListener("dragend",Q=>{let te=Q.target.closest(".admin-poll-qrow");te&&te.classList.remove("is-dragging"),h=null,M.querySelectorAll(".is-drag-over").forEach(le=>le.classList.remove("is-drag-over"))}),M.addEventListener("dragover",Q=>{Q.preventDefault();let te=Q.target.closest(".admin-poll-qrow");!te||!h||te.dataset.qid===h||(M.querySelectorAll(".is-drag-over").forEach(le=>le.classList.remove("is-drag-over")),te.classList.add("is-drag-over"))}),M.addEventListener("drop",Q=>{Q.preventDefault();let te=Q.target.closest(".admin-poll-qrow");if(!te||!h)return;let le=s.findIndex(re=>re.id===h),ce=s.findIndex(re=>re.id===te.dataset.qid);le<0||ce<0||le===ce||(s=I(s,le,ce),t(),L())}),M.addEventListener("click",Q=>{let te=Q.target.closest(".admin-poll-qrow");te&&(r=te.dataset.qid,t(),L())}),T.addEventListener("input",Q=>{let te=n(r);if(te){if(Q.target.matches("[data-ed-text]")){te.text=Q.target.value,t(),C();return}if(Q.target.matches("[data-ed-opt-text]")){let le=Q.target.dataset.edOptText,ce=te.options.find(re=>re.id===le);ce&&(ce.label=Q.target.value,t(),C())}}}),T.addEventListener("change",Q=>{let te=n(r);te&&Q.target.matches("[data-ed-timer]")&&(te.timer=+Q.target.value,t(),C())}),T.addEventListener("click",async Q=>{let te=n(r);if(!te)return;let le=Q.target.closest("[data-ed-opt-remove]");if(le){let re=le.dataset.edOptRemove;te.options.length>2&&(te.options=te.options.filter(pe=>pe.id!==re),t(),b(),C());return}if(Q.target.closest("[data-ed-opt-add]")){te.options.length<6&&(te.options.push($()),t(),b(),C());return}let ce=Q.target.closest("[data-ed-action]");if(ce)if(ce.dataset.edAction==="remove-q"){if(s.length>1&&await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("pollBuilderRemoveQConfirmTitle"),subtitle:ServerI18n.t("cfmSubRemoveQuestion"),severity:"warn",body:ServerI18n.t("pollBuilderRemoveQConfirmBody"),confirmLabel:ServerI18n.t("pollBuilderRemoveQConfirmTitle")})){let pe=s.findIndex(ve=>ve.id===r);s=s.filter(ve=>ve.id!==r),r=s[Math.min(pe,s.length-1)].id,t(),L()}}else if(ce.dataset.edAction==="upload-q-image"){let re=T.querySelector("[data-ed-q-image-input]");re&&re.click()}else ce.dataset.edAction==="remove-q-image"&&(te.image_url="",t(),b(),C())}),T.addEventListener("change",async Q=>{if(!Q.target.matches("[data-ed-q-image-input]"))return;let te=Q.target.files&&Q.target.files[0];if(!te)return;let le=n(r);if(!le)return;if(!e.pollId){showToast&&showToast(ServerI18n.t("pollBuilderToastNeedSession"),!1),Q.target.value="";return}if(!le.server_q_id){showToast&&showToast(ServerI18n.t("pollBuilderToastNotSynced"),!1),Q.target.value="";return}if(te.size>2*1024*1024){showToast&&showToast(ServerI18n.t("pollBuilderToastImageTooLarge"),!1),Q.target.value="";return}let ce=new FormData;ce.append("file",te);try{let re=await csrfFetch(`/admin/poll/${encodeURIComponent(e.pollId)}/upload-image/${encodeURIComponent(le.server_q_id)}`,{method:"POST",body:ce}),pe=await re.json().catch(()=>({}));if(!re.ok)throw new Error(pe.error||"upload failed");le.image_url=pe.image_url,t(),b(),C(),showToast&&showToast(ServerI18n.t("pollBuilderToastImageUploaded"),!0)}catch(re){showToast&&showToast(String(re.message||re),!1)}finally{Q.target.value=""}}),T.addEventListener("dragstart",Q=>{let te=Q.target.closest(".admin-poll-opt");te&&(o=te.dataset.oid,te.classList.add("is-dragging"))}),T.addEventListener("dragend",Q=>{T.querySelectorAll(".is-dragging, .is-drag-over").forEach(te=>te.classList.remove("is-dragging","is-drag-over")),o=null}),T.addEventListener("dragover",Q=>{let te=Q.target.closest(".admin-poll-opt");!te||!o||te.dataset.oid===o||(Q.preventDefault(),T.querySelectorAll(".is-drag-over").forEach(le=>le.classList.remove("is-drag-over")),te.classList.add("is-drag-over"))}),T.addEventListener("drop",Q=>{Q.preventDefault();let te=Q.target.closest(".admin-poll-opt"),le=n(r);if(!te||!o||!le)return;let ce=le.options.findIndex(pe=>pe.id===o),re=le.options.findIndex(pe=>pe.id===te.dataset.oid);ce<0||re<0||ce===re||(le.options=I(le.options,ce,re),t(),b())}),B.addEventListener("click",Q=>{if(Q.target.closest("[data-poll-action='add']")){let pe=A();s.push(pe),r=pe.id,t(),L();return}let le=Q.target.closest("[data-poll-template]");if(le){let pe=A(),ve=le.dataset.pollTemplate,Ie=["A","B","C","D","E"],Ae=Me=>Me.map((De,Be)=>{let Ce=$(Ie[Be]);return Ce.label=De,Ce});ve==="yesno"?(pe.text="",pe.options=Ae([ServerI18n.t("pollTemplateYes"),ServerI18n.t("pollTemplateNo")])):ve==="stars"?(pe.timer=60,pe.options=Ae(["1","2","3","4","5"])):ve==="four"&&(pe.options=Ae(["","","",""])),s.push(pe),r=pe.id,t(),L();return}let ce=Q.target.closest("[data-poll-mode]");ce&&(u=ce.dataset.pollMode,B.querySelectorAll("[data-poll-mode]").forEach(pe=>pe.classList.toggle("is-active",pe===ce)),t());let re=Q.target.closest("[data-poll-session-action]");if(re){let pe=re.dataset.pollSessionAction;pe==="start"?ge():pe==="advance"?be():pe==="end"&&$e()}});function ie(){let Q=B.querySelector("[data-poll-session]");if(!Q)return;let te=Q.querySelector("[data-poll-session-status]"),le=Q.querySelector("[data-poll-session-action='start']"),ce=Q.querySelector("[data-poll-session-action='advance']"),re=Q.querySelector("[data-poll-session-action='end']");if(!e.pollId||!e.active){te.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`,le.hidden=!1,ce.hidden=!0,re.hidden=!0;return}let pe=x?.questions.length??s.length,ve=e.currentIndex+1,Ie=e.currentIndex>=pe-1;te.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${ve} / ${pe}</span>`,le.hidden=!0,ce.hidden=Ie,re.hidden=!1}function se(Q,te){e.pollId=Q.poll_id,e.active=!0,e.currentIndex=Q.current_index,x=Q,S=null,d(te),L(),Le()}B.addEventListener("admin-poll-active",({detail:Q})=>{if(i||e.active||S||!Q.poll_id||!Q.questions?.[Q.current_index])return;let te=!1;try{te=sessionStorage.getItem(w)===Q.poll_id}catch{}se(Q,te)});function de(Q){return csrfFetch("/admin/poll/"+Q,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:e.pollId})})}async function ge(){if(!i){i=!0;try{let Q=s.map((ve,Ie)=>{let Ae=(ve.text||"").trim(),Me=ve.options.map(De=>(De.label||"").trim()).filter(Boolean);if(!Ae)throw new Error(ServerI18n.t("pollBuilderErrMissingText",{n:Ie+1}));if(Me.length<2)throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions",{n:Ie+1}));return{text:Ae,options:Me,time_limit_seconds:ve.timer&&ve.timer>0?ve.timer:null}});if(!Q.length)throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));let te=(()=>{let ve=s.map(Ie=>Number(Ie.timer)||0).filter(Ie=>Ie>0);return ve.length?Math.round(ve.reduce((Ie,Ae)=>Ie+Ae,0)/ve.length):null})(),le=await csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questions:Q,mode:u||"manual",default_duration_s:te})}),ce=await le.json().catch(()=>({}));if(!le.ok)throw new Error(ce.error||ServerI18n.t("pollBuilderErrCreateFailed"));e.pollId=ce.poll_id,(ce.questions||[]).forEach((ve,Ie)=>{s[Ie]&&(s[Ie].server_q_id=ve.id)}),t();let re=await de("start"),pe=await re.json().catch(()=>({}));if(!re.ok)throw new Error(pe.error||ServerI18n.t("pollBuilderErrStartFailed"));se(pe,pe.mode==="auto"),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionStarted"),!0)}catch(Q){showToast&&showToast(String(Q.message||Q),!1)}finally{i=!1}}}async function be(){if(!i){i=!0;try{let Q=await de("advance"),te=await Q.json().catch(()=>({}));if(!Q.ok)throw new Error(te.error||ServerI18n.t("pollBuilderErrAdvanceFailed"));e.currentIndex=te.current_index,e.active=!!te.active,x=te,L(),showToast&&showToast(ServerI18n.t("pollBuilderToastAdvanced",{n:e.currentIndex+1}),!0)}catch(Q){showToast&&showToast(String(Q.message||Q),!1)}finally{i=!1}}}async function $e(){if(!i){i=!0;try{let Q=await de("end"),te=await Q.json();if(!Q.ok)throw new Error(te.error||ServerI18n.t("pollBuilderErrEndFailed"));te.questions&&(S=te,m=Math.max(0,te.current_index??0)),d(!1),e.active=!1,e.pollId="",e.currentIndex=-1,x=null,e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),L(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionEnded"),!0)}catch(Q){showToast&&showToast(String(Q.message||Q),!1)}finally{i=!1}}}function Le(){e.statusTimer&&clearInterval(e.statusTimer),e.statusTimer=setInterval(async()=>{if(e.pollId)try{let Q=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!Q.ok)return;let te=await Q.json();if(!e.active||i)return;if(te.state==="idle"){clearInterval(e.statusTimer),e.statusTimer=null,d(!1),e.active=!1,e.pollId="",e.currentIndex=-1,x=null,L();return}if(te.poll_id!==e.pollId||te.current_index<e.currentIndex)return;e.active=!!te.active,e.currentIndex=te.current_index??-1;let le=x,ce=!!le?.active;if(x=te,te.active||(d(!1),clearInterval(e.statusTimer),e.statusTimer=null,ce&&te.questions&&!S&&(S=te,m=te.current_index>=0?te.current_index:0),x=null),q==="live"&&te.active){if(le?.current_index===te.current_index&&le?.total_votes===te.total_votes)return;let re=D.contains(document.activeElement)?document.activeElement:null;k(),re?.dataset.liveToggle&&D.querySelector("[data-live-toggle]")?.focus({preventScroll:!0}),re?.dataset.liveAction&&D.querySelector(`[data-live-action="${re.dataset.liveAction}"]`)?.focus({preventScroll:!0})}else L()}catch{}},2e3)}window.addEventListener("beforeunload",()=>{e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),Y()}),L(),document.dispatchEvent(new Event("admin-poll-ready"))}function F(){let B=document.getElementById("settings-grid");!B||document.getElementById(c)||(B.insertAdjacentHTML("beforeend",p()),document.getElementById(c)&&_())}document.addEventListener("admin-panel-rendered",F),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&F()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),F()})})()});var Ht=we(()=>{(function(){"use strict";let _="sec-live-feed",F={slido:"Slido",discord:"Discord",obs:"OBS",bookmarklet:"Bookmarklet"},B=[],M=[],T=!1,P="",D="all",E=0,y=0,g=null,R=null,$=null;function A(V){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(V):String(V??"").replace(/[&<>"']/g,function(Z){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[Z]})}function x(V,Z){return V?V.length>Z?V.slice(0,Z)+"\u2026":V:""}function q(V){let Z=new Date(V),ae=fe=>String(fe).padStart(2,"0");return`${ae(Z.getHours())}:${ae(Z.getMinutes())}:${ae(Z.getSeconds())}`}function S(V){if(!P)return!0;let Z=P.toLowerCase(),ae=V.data;return ae.text&&ae.text.toLowerCase().includes(Z)||ae.nickname&&ae.nickname.toLowerCase().includes(Z)||ae.fingerprint&&ae.fingerprint.toLowerCase().includes(Z)||ae.layout&&ae.layout.toLowerCase().includes(Z)}function m(V){return D==="muted"?!!V.muted:!0}function l(){D="all",document.querySelectorAll(".admin-live-feed-tab").forEach(V=>V.classList.toggle("is-active",V.dataset.tab==="all"))}function w(){P="",$&&($.value=""),l()}function d(V,Z){if(window.AdminEmpty&&typeof window.AdminEmpty.renderCustom=="function"){let fe;return V==="paused"?fe=window.AdminEmpty.renderCustom({icon:"\u23F8",title:ServerI18n.t("lfPausedTitle"),desc:Z||ServerI18n.t("lfPausedDesc"),accent:"var(--color-ink-warning)"}):V==="no-result"?fe=window.AdminEmpty.renderCustom({icon:"\u25CB",title:ServerI18n.t("lfNoMatchTitle"),desc:Z||ServerI18n.t("lfNoMatchDesc")}):fe=window.AdminEmpty.render("messages"),fe.classList.add("admin-proto-placeholder-box","admin-live-feed-empty-placeholder"),fe.setAttribute("data-empty-kind","live-feed"),fe}let ae=document.createElement("div");return ae.className="admin-proto-placeholder-box admin-live-feed-empty-placeholder",ae.setAttribute("data-empty-kind","live-feed"),ae.innerHTML=`<div class="admin-proto-placeholder-title">${A(V)}</div><div class="admin-proto-placeholder-body">${A(Z||"")}</div>`,ae}function i(V){let Z=V.data,ae=document.createElement("div");ae.className="admin-live-feed-row"+(V.muted?" is-muted":""),ae.dataset.id=V.id,ae.tabIndex=-1;let fe=document.createElement("span");fe.className="admin-live-feed-time",fe.textContent=q(V.ts),ae.appendChild(fe);let Te=[F[Z.integration]];Z.layout&&Z.layout.toLowerCase()!=="scroll"&&Te.push(Z.layout);let Pe=Te.filter(Boolean).join(" \xB7 ");if(Pe){let xe=document.createElement("span");xe.className="admin-ui-chip admin-live-feed-tag",xe.textContent=Pe,ae.appendChild(xe)}let qe=document.createElement("span");qe.className="admin-live-feed-text",qe.textContent=x(Z.text||"",80),qe.title=Z.text||"",ae.appendChild(qe);let Ke=document.createElement("span");Ke.className="admin-live-feed-identity",window.AdminIdentity&&Ke.appendChild(AdminIdentity.render({nickname:Z.nickname||"",fp:"",onNicknameClick:function(xe){!xe||!$||($.value=xe,$.dispatchEvent(new Event("input",{bubbles:!0})),$.focus())}})),ae.appendChild(Ke);let Ne=document.createElement("span");if(Ne.className="admin-live-feed-actions is-hover-reveal",Z.message_id){let xe=document.createElement("button");xe.type="button",xe.className="admin-ui-chip admin-live-feed-action",xe.textContent=ServerI18n.t("lfRecallBtn"),xe.title=ServerI18n.t("lfRecallTitle"),xe.addEventListener("click",je=>{je.stopPropagation(),s(V)}),Ne.appendChild(xe)}let Re=document.createElement("button");if(Re.type="button",Re.className="admin-ui-chip is-danger admin-live-feed-action",Re.textContent=ServerI18n.t("blockKeywordBtn"),Re.title=ServerI18n.t("blockKeywordTitle"),Re.addEventListener("click",xe=>{xe.stopPropagation(),r("keyword",Z.text,V.id)}),Ne.appendChild(Re),Z.fingerprint){let xe=document.createElement("button");xe.type="button",xe.className="admin-ui-chip is-warn admin-live-feed-action",xe.textContent=ServerI18n.t("blockFpBtn"),xe.title=ServerI18n.t("blockFpTitle").replace("{fp}",Z.fingerprint),xe.addEventListener("click",je=>{je.stopPropagation(),r("fingerprint",Z.fingerprint,V.id)}),Ne.appendChild(xe)}return ae.appendChild(Ne),ae.classList.add("is-clickable"),ae.addEventListener("click",xe=>{xe.target.closest(".admin-live-feed-actions")||a(V)}),ae.addEventListener("keydown",xe=>{xe.key!=="Enter"||xe.target.closest("button")||(xe.preventDefault(),a(V))}),ae}function a(V){window.AdminMessageDrawer&&typeof window.AdminMessageDrawer.open=="function"&&window.AdminMessageDrawer.open(V)}async function s(V){let Z=V&&V.data&&V.data.message_id;if(!Z)return;let ae=await window.AdminModeration.recall(Z);if(!ae.ok){console.error("[LiveFeed] Recall failed:",ae.error),showToast(ServerI18n.t("lfRecallFailed"),!1);return}V.recalled=!0;let fe=u(V.id);fe&&fe.classList.add("is-recalled"),showToast(ServerI18n.t("lfRecallDone"))}async function r(V,Z,ae){if(!(!Z||!await(V==="keyword"?window.AdminModeration.blockKeyword:window.AdminModeration.blockFingerprint).call(window.AdminModeration,Z))){if(ae){let Pe=B.find(qe=>qe.id===ae);Pe&&(Pe.muted=!0)}else B.forEach(Pe=>{V==="keyword"&&Pe.data.text===Z&&(Pe.muted=!0),V==="fingerprint"&&Pe.data.fingerprint===Z&&(Pe.muted=!0)});e()}}function u(V){if(!g||!V)return null;let Z=g.children;for(let ae=0;ae<Z.length;ae++)if(Z[ae].dataset&&Z[ae].dataset.id===V)return Z[ae];return null}function h(){let V=document.activeElement,Z=V&&V.closest?V.closest(".admin-live-feed-row"):null;return Z?Z.dataset.id:null}function o(V){if(!V)return;let Z=u(V);Z&&document.activeElement!==Z&&Z.focus({preventScroll:!0})}function e(){if(!g)return;let V=h(),Z=document.createDocumentFragment(),ae=B.filter(fe=>S(fe)&&m(fe));for(let fe=ae.length-1;fe>=0;fe--)Z.appendChild(i(ae[fe]));if(g.textContent="",Z.childNodes.length===0){let fe=T?d("paused"):B.length===0?d("empty"):d("no-result");g.appendChild(fe)}else g.appendChild(Z);f(),o(V)}function t(V){if(!g||!S(V)||!m(V))return null;let Z=g.querySelector("[data-empty-kind='live-feed']");Z&&Z.remove();let ae=g.scrollTop<=8,fe=i(V);if(ae)g.insertBefore(fe,g.firstChild);else{let Te=g.scrollHeight;g.insertBefore(fe,g.firstChild),g.scrollTop+=g.scrollHeight-Te,y+=1}return fe}function n(){let V=B.length-200;if(V<=0)return;B.splice(0,V).forEach(ae=>{let fe=u(ae.id);fe&&fe.remove()})}function f(){L(),O(),C()}function I(V,Z){let ae={ts:typeof Z=="number"&&Z>0?Z*1e3:Date.now(),data:V,id:V&&V.message_id?"m"+V.message_id:"e"+ ++E};if(V&&V.status==="blocked"&&(ae.muted=!0),T){M.push(ae),O(),C();return}B.push(ae),t(ae),n(),f()}function C(){let V=document.querySelector("[data-lf-jump]"),Z=document.querySelector("[data-lf-jump-n]");if(!V||!Z)return;let ae=M.length,fe=ae>0?ae:y;fe>0?(V.hidden=!1,Z.textContent=String(fe)):V.hidden=!0}function b(){T&&Y(),y=0,g&&(g.scrollTop=0),C()}function L(){let V=document.querySelector("[data-lf-state]");V&&(V.className=T?"ui-status is-warning":"ui-status is-success",V.textContent=T?ServerI18n.t("lfAutoScrollPaused"):ServerI18n.t("lfAutoScrollOn"))}function O(){let V=document.getElementById(_)||document,Z=(ae,fe)=>{let Te=V.querySelector(ae);Te&&(Te.textContent=String(fe))};Z("[data-cnt-all]",B.length),Z("[data-cnt-mut]",B.filter(ae=>ae.muted).length)}function Y(){if(T=!T,g&&g.setAttribute("aria-live",T?"off":"polite"),R&&(R.textContent=T?ServerI18n.t("resumeBtn"):ServerI18n.t("pauseBtn"),R.classList.toggle("is-primary",T),R.classList.toggle("is-ghost",!T)),T)O(),C();else{for(let V of M)B.push(V);M=[],B.length>200&&B.splice(0,B.length-200),y=0,e()}}function H(){let V=document.getElementById("settings-grid");if(!V)return!1;let Z=`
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
      </div>`;return V.insertAdjacentHTML("beforeend",Z),!0}let G=!1,k=null,N=0,K=1500,U=15e3,W=null,ie=!1,se=3e4,de=null,ge=!1,be=0;function $e(){return!!(de&&window.EventSource&&de.readyState===window.EventSource.OPEN)}function Le(){$e()&&Date.now()-be<se||Q()}async function Q(){if(ie){ge=!0;return}ie=!0,be=Date.now();try{let V=await fetch("/admin/live-feed/recent?since="+encodeURIComponent(N),{credentials:"same-origin"});if(!V.ok)return;let Z=await V.json();if(Array.isArray(Z.entries)){for(let ae of Z.entries)if(!(!ae||!ae.data)){if(typeof ae.seq=="number"){if(ae.seq<=N)continue;N=ae.seq}I(ae.data,ae.ts)}}typeof Z.next_since=="number"&&Z.next_since>N&&(N=Z.next_since)}catch{}finally{ie=!1,ge&&(ge=!1,Q())}}function te(){let V=W&&!document.hidden&&window.EventSource;V&&!de?(de=new EventSource("/admin/live-feed/events"),de.onmessage=Z=>{let ae=Number(Z.data);(!Number.isFinite(ae)||ae>N)&&Q()}):!V&&de&&(de.close(),de=null)}function le(){let V=document.getElementById("admin-mobile-nav-root");return V&&getComputedStyle(V).display!=="none"}let ce=null,re=!1;function pe(){return!!document.querySelector('.admin-dash-grid[data-active-leaf="queue"]')}function ve(V){let Z=document.querySelector("[data-mn-badge='pending']");Z&&(Z.textContent!==String(V)&&(Z.textContent=String(V)),Z.toggleAttribute("hidden",V===0));let ae=document.getElementById(_);if(!ae)return;let fe=ae.querySelector("[data-cnt-q]");fe&&fe.textContent!==String(V)&&(fe.textContent=String(V));let Te=ae.querySelector("[data-lf-pending-link]");Te&&Te.classList.toggle("has-pending",V>0)}async function Ie(){if(!(re||pe()||document.hidden||!(W||le()))){re=!0;try{let V=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!V.ok)return;let Z=await V.json(),ae=Array.isArray(Z.pending)?Z.pending.length:0;pe()||ve(ae)}catch{}finally{re=!1}}}function Ae(){if(G)return;G=!0;function V(){clearInterval(k),clearInterval(ce),te()}function Z(){clearInterval(ce),!(document.hidden||!(W||le()))&&(Ie(),ce=setInterval(Ie,W?5e3:8e3))}function ae(Te=!1){V(),!document.hidden&&((W||Te)&&Q(),te(),k=setInterval(Le,W?K:U),Z())}function fe(Te){if(W===Te)return;let Pe=W===null;W=Te,ae(Pe)}document.addEventListener("admin-route-applied",({detail:Te})=>{fe(Te.route==="live")}),queueMicrotask(()=>{W===null&&fe(!0)}),document.addEventListener("visibilitychange",()=>ae()),window.matchMedia?.("(max-width: 768px)")?.addEventListener?.("change",Z),window.addEventListener("beforeunload",V)}function Me(){window.DANMU_CONFIG?.session?.logged_in&&!document.getElementById(_)&&H()&&(De(),e())}function De(){g=document.getElementById("liveFeedList"),R=document.getElementById("liveFeedPauseBtn"),$=document.getElementById("liveFeedSearch");let V=document.getElementById("liveFeedClearBtn"),Z=document.querySelectorAll(".admin-live-feed-tab");R&&R.addEventListener("click",Y),V&&V.addEventListener("click",()=>{B=[],M=[],y=0,e()});let ae=document.querySelector("[data-lf-jump-btn]");if(ae&&ae.addEventListener("click",b),g&&g.addEventListener("scroll",()=>{g.scrollTop<=8&&y>0&&(y=0,C())},{passive:!0}),Z.forEach(fe=>{fe.addEventListener("click",()=>{Z.forEach(Te=>Te.classList.remove("is-active")),fe.classList.add("is-active"),D=fe.dataset.tab||"all",e()})}),$){let fe=null;$.addEventListener("input",()=>{clearTimeout(fe),fe=setTimeout(()=>{P=$.value.trim(),e()},200)})}Ae()}function Be(V){if(!("ontouchstart"in window))return;let Z=0,ae=0,fe=0,Te=null,Pe=null,qe=!1;function Ke(Ne){if(Ne.querySelector(".admin-live-feed-row__swipe-actions"))return;let Re=Ne.dataset.id,xe=B.find(Ve=>Ve.id===Re),je=!!(xe&&xe.data&&xe.data.message_id),Ue=document.createElement("div");Ue.className="admin-live-feed-row__swipe-actions",Ue.innerHTML=`
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--mask" data-swipe-act="recall" ${je?"":"disabled"}>
          <span class="admin-live-feed-row__swipe-btn-icon">\u25CC</span>${ServerI18n.t("lfRecallBtn")}
        </button>
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--ban" data-swipe-act="ban">
          <span class="admin-live-feed-row__swipe-btn-icon">\u2298</span>${ServerI18n.t("lfSwipeBan")}
        </button>`,Ue.addEventListener("click",function(Ve){let ze=Ve.target.closest("[data-swipe-act]");if(!ze||ze.disabled)return;let Je=Ne.dataset.id,We=B.find(Qe=>Qe.id===Je);if(!We||!We.data)return;let Ye=ze.dataset.swipeAct;Ye==="ban"?We.data.fingerprint&&r("fingerprint",We.data.fingerprint,Je):Ye==="recall"&&s(We),Ne.classList.remove("is-swiped")}),Ne.appendChild(Ue)}V.addEventListener("touchstart",function(Ne){let Re=Ne.target.closest(".admin-live-feed-row");Re&&(Ne.target.closest(".admin-live-feed-row__swipe-actions")||(Te=Re,qe=!1,Z=Ne.touches[0].clientX,ae=Ne.touches[0].clientY,fe=0))},{passive:!0}),V.addEventListener("touchmove",function(Ne){if(!Te||qe)return;let Re=Ne.touches[0],xe=Re.clientX-Z,je=Re.clientY-ae;if(Math.abs(je)>Math.abs(xe)&&Math.abs(je)>12){qe=!0;return}if(fe=xe,xe<-10){Ke(Te),Pe=Te,Te.classList.add("is-swiping");let Ue=Math.max(-180,xe);Te.style.transform=`translateX(${Ue}px)`}else xe>10&&Te.classList.contains("is-swiped")&&(Te.style.transform="")},{passive:!0}),V.addEventListener("touchend",function(){Te&&(Te.classList.remove("is-swiping"),Te.style.transform="",fe<=-60?Te.classList.add("is-swiped"):Te.classList.remove("is-swiped"),Te=null,Pe=null,fe=0)},{passive:!0})}function Ce(){return g?Array.from(g.querySelectorAll(".admin-live-feed-row")):[]}function X(){let V=Ce(),Z=document.activeElement;for(let ae of V)if(ae===Z||ae.contains(Z))return ae;return null}function ee(V){let Z=Ce();if(!Z.length)return!1;let ae=X(),fe=ae?Z.indexOf(ae)+V:V>0?0:Z.length-1;return fe=Math.max(0,Math.min(Z.length-1,fe)),Z[fe].focus(),Z[fe].scrollIntoView({block:"nearest"}),!0}function oe(V){let Z=X();if(!Z)return!1;let ae=B.find(Te=>Te.id===Z.dataset.id);if(!ae)return!1;let fe=V==="keyword"?ae.data.text:ae.data.fingerprint;return fe?(r(V,fe,ae.id),!0):!1}window.AdminLiveFeed={updatePending:ve,getEntries:function(){return B.slice()},isVisible:function(){return!!(g&&g.offsetParent!==null)},isPaused:function(){return T},moveFocus:ee,blockFocused:oe,togglePause:function(){Y()}},document.addEventListener("admin-panel-rendered",Me),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Me):Me()})()});var jt=we(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;document.addEventListener("admin-route-mount",({detail:a})=>{if(a.route!=="system"||a.leaf!=="integrations")return;let s=document.getElementById("settings-grid");s&&!document.getElementById("sec-plugins")&&v(s)});function v(a){let s=`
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
      `;a.insertAdjacentHTML("beforeend",s);let r=document.querySelector("[data-console-filters]");r&&r.addEventListener("click",h=>{let o=h.target.closest("[data-console-filter]");o&&(r.querySelectorAll("[data-console-filter]").forEach(e=>e.classList.toggle("is-active",e===o)),F=o.dataset.consoleFilter,D())}),document.getElementById("pluginsReloadBtn").addEventListener("click",i);let u=document.getElementById("sec-plugins");u.addEventListener("toggle",()=>{u.open&&g()}),y()}let p=0,_=0,F="all",B=[],M=80;function T(a){let s=(a||"INFO").toUpperCase();return s==="ERROR"?"is-error":s==="WARN"?"is-warn":s==="DEBUG"?"is-debug":"is-info"}function P(a){let s=new Date(a*1e3),r=u=>String(u).padStart(2,"0");return`${r(s.getHours())}:${r(s.getMinutes())}:${r(s.getSeconds())}`}function D(){let a=document.getElementById("pluginsConsoleBody");if(!a)return;let s=F==="all"?B:B.filter(r=>(r.level||"INFO").toUpperCase()===F);if(s.length===0){let r=F==="all"?"Console stream becomes live when plugins emit stdout/stderr.":`No ${F} lines yet \xB7 waiting\u2026`;a.innerHTML=`
          <div class="admin-plugins-console-line">
            <span class="ts">\u2014</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${r}</span>
          </div>`;return}a.innerHTML=s.map(r=>{let u=P(r.ts),h=(r.msg||"").replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),o=(r.plugin||"\u2014").replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),e=(r.level||"INFO").toUpperCase();return`<div class="admin-plugins-console-line">
          <span class="ts">${u}</span>
          <span class="lv ${T(r.level)}">${e}</span>
          <span class="plg">${o}</span>
          <span class="msg">${h}</span>
        </div>`}).join("")}async function E(){try{let a=await fetch(`/admin/plugins/console?since=${p}`,{credentials:"same-origin"});if(!a.ok)return;let s=await a.json();if(!Array.isArray(s.events)||s.events.length===0)return;for(B.unshift(...s.events);B.length>M;)B.pop();p=s.latest_seq||p,D()}catch{}}function y(){_||(_=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById("sec-plugins")},intervalMs:5e3,tick:E}))}async function g(){let a=document.getElementById("pluginsList");if(a)try{let s=await csrfFetch("/admin/plugins/list");if(!s.ok)throw new Error(`HTTP ${s.status}`);let r=await s.json(),u=r.plugins||[];if(R(r.upload_allowed!==!1),u.length===0){a.innerHTML='<div class="admin-plugins-row admin-plugins-empty"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("noPluginsFound")+"</span></div>",$([]);return}a.innerHTML=u.map(A).join(""),w(a),$(u)}catch(s){console.error("Failed to load plugins:",s),a.innerHTML='<div class="admin-plugins-row admin-plugins-empty is-error"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("loadPluginsFailed")+"</span></div>"}}function R(a){let s=document.getElementById("pluginsUploadBtn");s&&(s.disabled=!a,s.toggleAttribute("data-upload-disabled",!a),s.textContent=ServerI18n.t(a?"pluginsUploadBtnLabel":"pluginsUploadDisabled"),a?s.removeAttribute("title"):s.title="ALLOW_PLUGIN_UPLOAD")}function $(a){let s=a.length,r=a.filter(t=>t.enabled).length,u=s-r,h=a.map(t=>t.priority).filter(t=>typeof t=="number"),o=h.length?Math.round(h.reduce((t,n)=>t+n,0)/h.length):null,e=(t,n)=>{document.querySelectorAll(`[data-plugins-stat="${t}"]`).forEach(f=>{f.textContent=n})};e("loaded",s),e("running",r),e("paused",u),e("priority",o??"\u2014"),document.querySelectorAll("[data-plugins-count]").forEach(t=>{t.textContent=s})}function A(a){let{name:s,version:r,description:u,priority:h,enabled:o,is_user:e,file:t}=a,n=`plugin-toggle-${s}`,f=S(h),I=l(h),C=q(a),b=e&&t?`<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${c(t)}"
            data-plugin-name="${c(s)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${c(s)}">\u2298</button>`:"";return`
        <div class="admin-plugins-row" data-plugin="${c(s)}">
          <span class="admin-plugins-dot ${o?"is-running":"is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${c(s)}</div>
            ${u?`<div class="desc">${c(u)}</div>`:""}
          </div>
          <span class="admin-plugins-ver">${r?"v"+c(r):"\u2014"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${f}">${h??"\u2014"}${I?" \xB7 "+I:""}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${m(C)}">${C}</span>
          <div class="admin-plugins-toggle-cell">
            ${b}
            <label class="admin-plugins-switch" for="${n}">
              <input type="checkbox" id="${n}" role="switch"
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
      `}async function x(a,s){if(await window.HudConfirm?.open({icon:"\u2298",titleText:ServerI18n.t("pluginsRemoveModalTitle",{name:a}),subtitle:ServerI18n.t("cfmSubUninstallPlugin"),severity:"danger",bodyText:ServerI18n.t("pluginsRemoveBody",{filename:s}),confirmLabel:ServerI18n.t("pluginsRemoveConfirm")}))try{let u=await csrfFetch("/admin/plugins/uninstall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:s})}),h=await u.json().catch(()=>({}));if(!u.ok){showToast(h.error||ServerI18n.t("pluginsToastRemoveFailed",{status:u.status}),!1);return}showToast(ServerI18n.t("pluginsToastRemoved",{name:a}),!0),await g()}catch(u){showToast(ServerI18n.t("pluginsToastNetError",{msg:u.message||""}),!1)}}function q(a){let s=a.file||a.path||a.source||"";if(typeof s=="string"){if(s.endsWith(".py"))return"PY";if(s.endsWith(".js"))return"JS"}return(a.language||"PY").toUpperCase()}function S(a){return a==null?"is-muted":a<=10?"is-danger":a<=50?"is-warn":"is-cyan"}function m(a){return a==="JS"?"is-cyan":a==="PY"?"is-warn":"is-muted"}function l(a){return a==null?"":a<=10?"CRITICAL":a<=50?"HIGH":"NORMAL"}function w(a){a.querySelectorAll(".plugin-toggle").forEach(s=>{s.addEventListener("change",async function(){let r=this.dataset.pluginName,u=this.checked;await d(r,u,this)})}),a.querySelectorAll(".plugin-uninstall").forEach(s=>{s.addEventListener("click",function(){x(this.dataset.pluginName,this.dataset.pluginFilename)})})}async function d(a,s,r){let u=s?"/admin/plugins/enable":"/admin/plugins/disable";try{let h=await csrfFetch(u,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a})});if(!h.ok){let o=await h.json().catch(()=>({}));throw new Error(o.error||`HTTP ${h.status}`)}showToast(s?ServerI18n.t("pluginEnabled").replace("{name}",a):ServerI18n.t("pluginDisabled").replace("{name}",a),!0)}catch(h){console.error(`Failed to ${s?"enable":"disable"} plugin:`,h),showToast(h.message||ServerI18n.t("operationFailed"),!1),r&&(r.checked=!s)}}async function i(){let a=document.getElementById("pluginsReloadBtn");a&&(a.disabled=!0);try{let s=await csrfFetch("/admin/plugins/reload",{method:"POST"});if(!s.ok){let r=await s.json().catch(()=>({}));throw new Error(r.error||`HTTP ${s.status}`)}showToast(ServerI18n.t("pluginsReloaded"),!0),await g()}catch(s){console.error("Failed to reload plugins:",s),showToast(s.message||ServerI18n.t("reloadFailed"),!1)}finally{a&&(a.disabled=!1)}}})})()});var Ut=we(()=>{(function(){"use strict";let c=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},v={"messages.read":"pluginsUploadPermMessagesRead","messages.block":"pluginsUploadPermMessagesBlock","filters.add":"pluginsUploadPermFiltersAdd","session.read":"pluginsUploadPermSessionRead","overlay.write":"pluginsUploadPermOverlayWrite"},p=null,_=null;function F(){return p||(p=document.createElement("div"),p.className="admin-pu-backdrop",p.hidden=!0,p.innerHTML=`
      <div class="admin-pu-modal" role="dialog" aria-label="${ServerI18n.t("pluginsUploadTitle")}">
        <header class="admin-pu-head">
          <span class="admin-ui-monolabel" style="color: var(--color-ink-accent)">${ServerI18n.t("pluginsUploadTitle")}</span>
          <button type="button" class="admin-pu-close" aria-label="${ServerI18n.t("pluginsUploadCloseAriaLabel")}" data-pu-close>${window.AdminUtils.closeIcon}</button>
        </header>
        <nav class="admin-pu-steps" data-pu-steps aria-label="${ServerI18n.t("pluginsUploadProgressAriaLabel")}"></nav>
        <div class="admin-pu-body" data-pu-body></div>
      </div>`,document.body.appendChild(p),p.addEventListener("click",i=>{(i.target.matches("[data-pu-close]")||i.target===p)&&d()}),p)}function B(i){return[ServerI18n.t("pluginsUploadStepPick"),ServerI18n.t("pluginsUploadStepValidate"),ServerI18n.t("pluginsUploadStepConfirm"),ServerI18n.t("pluginsUploadStepInstall")].map((s,r)=>{let u=r+1,h=u<i,e=h?"is-done":u===i?"is-active":"";return(r>0?`<span class="admin-pu-step-line ${h?"is-done":""}"></span>`:"")+`<div class="admin-pu-step ${e}">
          <span class="circle">${h?"\u2713":u}</span>
          <span class="label">${s}</span>
        </div>`}).join("")}function M(i,a){_.step=i;let s=p.querySelector("[data-pu-steps]");s&&(s.innerHTML=B(i));let r=p.querySelector("[data-pu-body]");r&&(r.innerHTML=a)}function T(i){let a=i==="error-type"?ServerI18n.t("pluginsUploadErrorType"):i==="error-size"?ServerI18n.t("pluginsUploadErrorSize"):i==="error-multi"?ServerI18n.t("pluginsUploadErrorMulti"):i==="dragover"?ServerI18n.t("pluginsUploadDragoverMsg"):ServerI18n.t("pluginsUploadDropzoneMsg"),s=(i||"").startsWith("error")?"\u2715":i==="dragover"?"\u2193":"\u2191";return`
      <div class="admin-pu-step1">
        <div class="admin-pu-dropzone ${(i||"").startsWith("error")?"is-error":i==="dragover"?"is-over":""}" data-pu-dropzone>
          <div class="admin-pu-dropzone-icon">${s}</div>
          <div class="admin-pu-dropzone-msg">${c(a)}</div>
          <div class="admin-pu-dropzone-hint">${ServerI18n.t("pluginsUploadDropzoneHint")}</div>
          <input type="file" accept=".py" data-pu-file hidden />
        </div>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-close>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-primary admin-pu-btn" data-pu-browse>${ServerI18n.t("pluginsUploadBrowseFile")}</button>
        </footer>
      </div>`}function P(){let i=p.querySelector("[data-pu-dropzone]"),a=p.querySelector("[data-pu-file]"),s=p.querySelector("[data-pu-browse]");s&&s.addEventListener("click",()=>a&&a.click()),a&&a.addEventListener("change",()=>{a.files&&a.files[0]&&D(a.files[0])}),i&&(i.addEventListener("click",()=>a&&a.click()),i.addEventListener("dragover",r=>{r.preventDefault(),i.classList.add("is-over")}),i.addEventListener("dragleave",()=>i.classList.remove("is-over")),i.addEventListener("drop",r=>{r.preventDefault(),i.classList.remove("is-over");let u=r.dataTransfer&&r.dataTransfer.files;if(!(!u||u.length===0)){if(u.length>1){M(1,T("error-multi")),P();return}D(u[0])}}))}function D(i){if(!i.name.match(/\.py$/i)){M(1,T("error-type")),P();return}if(i.size>256*1024){M(1,T("error-size")),P();return}_.file=i,M(2,E(i.name)),y(i)}function E(i){return`
      <div class="admin-pu-step2-loading">
        <div class="admin-pu-spinner"></div>
        <div class="admin-pu-loading-msg">${ServerI18n.t("pluginsUploadAnalyzing")}</div>
        <div class="admin-pu-loading-hint">${c(i)}</div>
      </div>`}async function y(i){try{let a=new FormData;a.append("file",i);let s=await window.csrfFetch("/admin/plugins/upload?dry_run=true",{method:"POST",body:a}),r=await s.json().catch(()=>({}));if(!s.ok&&!r.validation){window.showToast?.(r.error||ServerI18n.t("pluginsUploadToastUploadFailed",{status:s.status}),!1),M(1,T()),P();return}_.manifest=r.manifest||{},_.validation=r.validation||{},_.filename=r.filename||i.name,g(_)}catch(a){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:a.message||""}),!1),M(1,T()),P()}}function g(i){let a=i.manifest||{},s=i.validation||{},r="";if(!s.syntax_ok)r=R(s.syntax_err,i);else if(Object.keys(a).length===0)r=$(i);else{let u=(s.deps||[]).some(h=>h.status==="missing");r=q(a,s,i,u)}M(2,`<div class="admin-pu-step2">${r}</div>`),S()}function R(i,a){let s=i&&i.line?i.line:"?",r=i&&i.msg?i.msg:"syntax error";return`
      <div class="admin-pu-syntax-card">
        <div class="admin-pu-syntax-head">
          <span class="dot"></span>
          <span>SyntaxError \xB7 Line ${s}</span>
        </div>
        <pre class="admin-pu-syntax-body">${c(`>>> ${a.filename}
${r}`)}</pre>
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="admin-ui-action admin-pu-btn" disabled>${ServerI18n.t("pluginsUploadCannotContinue")}</button>
      </footer>`}function $(i){return`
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
      </footer>`}function A(i){return i==null?"is-muted":i<=10?"is-danger":i<=50?"is-warn":"is-cyan"}function x(i){if(i==null)return'<span class="admin-ui-pill admin-pu-pill is-muted">\u2014</span>';let a=A(i),s=i<=10?"CRITICAL":i<=50?"HIGH":"NORMAL";return`<span class="admin-ui-pill admin-pu-pill ${a}">${i} \xB7 ${s}</span>`}function q(i,a,s,r){let u=i.name||s.filename.replace(/\.(py|js)$/i,""),h=i.version?`v${c(i.version)}`:"\u2014",o=i.author?`@${c(i.author.replace(/^@/,""))}`:"\u2014",e=i.description||ServerI18n.t("pluginsUploadNoDescription"),t="PY",n="is-warn",f=Array.isArray(i.permissions)?i.permissions:[],I=Object.keys(v).map(Y=>{let H=f.includes(Y);return`
        <div class="admin-pu-perm-row ${H?"is-req":"is-not"}">
          <span class="dot">${H?"\u25CF":"\u25CB"}</span>
          <span class="key">${c(Y)}</span>
          <span class="label">${c(ServerI18n.t(v[Y]))}</span>
        </div>`}).join(""),C=a.deps||[],b=C.map(Y=>{let H=Y.status==="ok"?"is-ok":Y.status==="warn"?"is-warn":"is-err",G=Y.status==="ok"?"\u2713":Y.status==="warn"?"\u26A0":"\u2717";return`
        <div class="admin-pu-dep-row ${H}">
          <span class="dot">${G}</span>
          <span class="name">${c(Y.name)}</span>
          <span class="note">${c(Y.note||"")}</span>
        </div>`}).join(""),L=a.duplicate_name?`
      <div class="admin-pu-dup-banner">
        ${ServerI18n.t("pluginsUploadDupWarning",{name:`<span class="mono">${c(u)}</span>`})}
      </div>`:"",O=C.length===0?"":`
      <section class="admin-pu-section">
        <span class="admin-ui-monolabel">${ServerI18n.t("mlDependencies")}</span>
        <div class="admin-pu-dep-list">${b}</div>
      </section>`;return`
      ${L}
      <div class="admin-pu-manifest-card">
        <div class="admin-pu-manifest-head">
          <span class="name">${c(u)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${h}</span>
          <span class="author">${o}</span>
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
        ${O}
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="${r?"admin-ui-action admin-pu-btn":"admin-ui-action is-warn admin-pu-btn"}" ${r?"disabled":""} data-pu-confirm>${r?ServerI18n.t("pluginsUploadFixDeps"):ServerI18n.t("pluginsUploadContinueInstall")}</button>
      </footer>`}function S(){let i=p.querySelector("[data-pu-back]");i&&i.addEventListener("click",()=>{_.file=null,_.manifest=null,_.validation=null,M(1,T()),P()});let a=p.querySelector("[data-pu-confirm]");a&&a.addEventListener("click",()=>m());let s=p.querySelector("[data-pu-no-manifest-ack]");s&&a&&s.addEventListener("change",()=>{a.disabled=!s.checked})}function m(){let i=_.manifest||{},a=i.name||(_.filename||"").replace(/\.(py|js)$/i,""),s=i.version?`v${c(i.version)}`:"\u2014",r=Array.isArray(i.permissions)?i.permissions:[],u=r.length===0?`<div class="admin-pu-confirm-empty">${ServerI18n.t("pluginsUploadNoPermsDeclared")}</div>`:r.map(e=>`<div class="admin-pu-confirm-perm">\u25CF <span class="mono">${c(e)}</span></div>`).join("");M(3,`
      <div class="admin-pu-confirm">
        <div class="admin-pu-confirm-icon">\u26A0</div>
        <div class="admin-pu-confirm-title">${ServerI18n.t("pluginsUploadConfirmTitle")}</div>
        <div class="admin-pu-confirm-hint">${ServerI18n.t("pluginsUploadConfirmHint")}</div>
        <div class="admin-pu-confirm-target">
          <span class="name">${c(a)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${s}</span>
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
      </div>`);let h=p.querySelector("[data-pu-install]");h&&h.addEventListener("click",l);let o=p.querySelector("[data-pu-back]");o&&o.addEventListener("click",()=>g(_))}async function l(){M(4,`
      <div class="admin-pu-installing">
        <div class="admin-pu-spinner is-large"></div>
        <div class="admin-pu-installing-title">${ServerI18n.t("pluginsUploadInstalling")}</div>
        <div class="admin-pu-installing-progress" data-pu-progress>${ServerI18n.t("pluginsUploadProgressSteps")}</div>
        <div class="admin-pu-installing-hint">${ServerI18n.t("pluginsUploadDontClose")}</div>
      </div>`);try{let i=new FormData;i.append("file",_.file);let a=await window.csrfFetch("/admin/plugins/upload",{method:"POST",body:i}),s=await a.json().catch(()=>({}));if(!a.ok){window.showToast?.(s.error||ServerI18n.t("pluginsUploadToastInstallFailed",{status:a.status}),!1),g(_);return}window.showToast?.(ServerI18n.t("pluginsUploadToastInstalled",{name:s.name||_.filename}),!0),d();let r=document.getElementById("pluginsReloadBtn");r&&r.click()}catch(i){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:i.message||""}),!1),g(_)}}function w(){F(),_={step:1,file:null,manifest:null,validation:null,filename:null},M(1,T()),P(),p.hidden=!1,document.body.classList.add("admin-pu-open")}function d(){p&&(p.hidden=!0,document.body.classList.remove("admin-pu-open"),_=null)}window.AdminPluginUpload={open:w,close:d},document.addEventListener("click",i=>{let a=i.target.closest("#pluginsUploadBtn");a&&!a.disabled&&(i.preventDefault(),w())})})()});var Kt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v="sec-webhooks",p=12e3,_=[{slug:"on_danmu",labelKey:"webhooksEvtOnDanmu"},{slug:"on_danmu_blocked",labelKey:"webhooksEvtOnDanmuBlocked"},{slug:"on_poll_create",labelKey:"webhooksEvtOnPollCreate"},{slug:"on_poll_vote",labelKey:"webhooksEvtOnPollVote"},{slug:"on_poll_end",labelKey:"webhooksEvtOnPollEnd"},{slug:"on_session_start",labelKey:"webhooksEvtOnSessionStart"},{slug:"on_session_end",labelKey:"webhooksEvtOnSessionEnd"},{slug:"on_overlay_clear",labelKey:"webhooksEvtOnOverlayClear"},{slug:"on_audit_alert",labelKey:"webhooksEvtOnAuditAlert"},{slug:"on_plugin_change",labelKey:"webhooksEvtOnPluginChange"}];function F(u,h){return u?u.length>h?u.slice(0,h)+"\u2026":u:""}function B(u){if(!u)return"\u2014";try{let h=new Date(u),o=Math.max(0,(Date.now()-h.getTime())/1e3);return o<60?ServerI18n.t("webhooksTimeAgoSeconds",{n:Math.floor(o)}):o<3600?ServerI18n.t("webhooksTimeAgoMinutes",{n:Math.floor(o/60)}):o<86400?ServerI18n.t("webhooksTimeAgoHours",{n:Math.floor(o/3600)}):ServerI18n.t("webhooksTimeAgoDays",{n:Math.floor(o/86400)})}catch{return"\u2014"}}function M(u){if(!u)return"\u2014";try{return new URL(u).hostname}catch{return F(u,30)}}function T(u){return u==="active"?"is-success":u==="degraded"?"is-warn":"is-muted"}let P={hooks:[],deliveries:[],stats:null,selectedHookId:null,deliveryFilter:"all",pollTimer:0,eventCatalog:_,eventCatalogLoaded:!1};function D(){let u=document.getElementById("settings-grid");!u||document.getElementById(v)||(u.insertAdjacentHTML("beforeend",`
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
    `),E())}function E(){let u=document.getElementById(v);if(!u)return;let h=document.getElementById("wh-register-form");h&&h.addEventListener("submit",async e=>{e.preventDefault();let t=document.getElementById("wh-url").value.trim();if(!t)return;let n=Array.from(h.querySelectorAll('input[name="wh-event"]:checked')).map(b=>b.value);if(n.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let f=document.getElementById("wh-format").value,I=document.getElementById("wh-secret").value.trim(),C={url:t,events:n,format:f};I&&(C.secret=I);try{let b=await csrfFetch("/admin/webhooks/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(C)}),L=await b.json();b.ok&&L.hook_id?(showToast(ServerI18n.t("webhookRegistered")),h.reset(),x(),h.hidden=!0,await y()):showToast(L.error||ServerI18n.t("registrationFailed"),!1)}catch(b){console.error("Webhook register error:",b),showToast(ServerI18n.t("registrationFailed"),!1)}});async function o(e){let t=u.querySelector("[data-wh-try-result]"),n=document.getElementById("wh-url").value.trim(),f=Array.from(h.querySelectorAll('input[name="wh-event"]:checked')).map(b=>b.value);if(!n){document.getElementById("wh-url").focus();return}if(f.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let I={url:n,events:f,format:document.getElementById("wh-format").value},C=document.getElementById("wh-secret").value.trim();C&&(I.secret=C),e.disabled=!0,t.hidden=!1,t.dataset.state="pending",t.textContent=ServerI18n.t("webhooksTrySending");try{let b=await csrfFetch("/admin/webhooks/try",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(I)}),L=await b.json().catch(()=>({}));if(b.ok&&L.ok)t.dataset.state="ok",t.textContent=ServerI18n.t("webhooksTryOk",{status:L.status});else{t.dataset.state="fail";let O=L.error==="Validation failed"?ServerI18n.t("webhooksTryInvalid"):L.error||"";t.textContent=ServerI18n.t("webhooksTryFail",{reason:O})}}catch(b){t.dataset.state="fail",t.textContent=ServerI18n.t("webhooksTryFail",{reason:String(b&&b.message||b)})}finally{e.disabled=!1}}u.addEventListener("click",e=>{if(e.target.closest("[data-wh-action='show-add']")){h&&(h.hidden=!1);return}if(e.target.closest("[data-wh-action='hide-add']")){h&&(h.hidden=!0);return}let f=e.target.closest("[data-wh-action='try']");if(f){o(f);return}let I=e.target.closest("[data-wh-log-filter]");if(I){P.deliveryFilter=I.dataset.whLogFilter,u.querySelectorAll("[data-wh-log-filter]").forEach(k=>{k.classList.toggle("is-active",k.dataset.whLogFilter===P.deliveryFilter)}),w();return}let C=e.target.closest("[data-wh-action='test']");if(C){e.stopPropagation(),a(C.dataset.whHookId);return}let b=e.target.closest("[data-wh-action='settings']");if(b){e.stopPropagation(),d(b.dataset.whHookId);return}if(e.target.closest("[data-wh-action='close-detail']")){P.selectedHookId=null,i(),m();return}let O=e.target.closest("[data-wh-action='detail-ping']");if(O){a(O.dataset.whHookId);return}let Y=e.target.closest("[data-wh-action='detail-toggle']");if(Y){s(Y.dataset.whHookId,Y.dataset.whNextEnabled==="1");return}let H=e.target.closest("[data-wh-action='detail-delete']");if(H){r(H.dataset.whHookId);return}let G=e.target.closest("[data-wh-hook-row]");if(G&&!e.target.closest("button")){d(G.dataset.whHookId);return}}),P.stopPoll||(P.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(v)},intervalMs:p,tick:y}))}async function y(){await $(),await Promise.all([g(),R()]),q(),m(),w(),i()}async function g(){try{let h=await(await csrfFetch("/admin/webhooks/list")).json();P.hooks=Array.isArray(h.webhooks)?h.webhooks:[]}catch{P.hooks=[]}}async function R(){try{let u=await fetch("/admin/webhooks/deliveries?limit=50",{credentials:"same-origin"});if(!u.ok)return;let h=await u.json();P.deliveries=Array.isArray(h.deliveries)?h.deliveries:[],P.stats=h.stats||null}catch{}}async function $(){if(!P.eventCatalogLoaded)try{let u=await fetch("/admin/webhooks/events",{credentials:"same-origin"});if(u.ok){let h=await u.json(),o=Array.isArray(h.events)?h.events:[];o.length&&(P.eventCatalog=o)}}catch{}finally{P.eventCatalogLoaded=!0,x()}}function A(u){let h=u&&u.slug?String(u.slug):"";if(u&&u.labelKey){let f=ServerI18n.t(u.labelKey);return{slug:h,label:f?f+" \xB7 "+h:h,title:f}}let o=u&&u.zh?String(u.zh):"",e=u&&u.en?String(u.en):"",t=window.ServerI18n&&ServerI18n.currentLang||"zh",n=(u&&u[t]?String(u[t]):"")||e||o;return{slug:h,label:n?n+" \xB7 "+h:h,title:o&&e?o+" \xB7 "+e:o||e}}function x(){let u=document.querySelector("[data-wh-register-events]");u&&(u.innerHTML=P.eventCatalog.map(function(h){let o=A(h);if(!o.slug)return"";let e=o.slug==="on_danmu"?" checked":"";return'<label title="'+c(o.title)+'"><input type="checkbox" name="wh-event" value="'+c(o.slug)+'"'+e+" /> "+c(o.label)+"</label>"}).join(""))}function q(){let u=document.querySelector("[data-wh-stats]");if(!u)return;let h=P.stats||{endpoints_enabled:0,endpoints_total:0,deliveries_24h:0,failed_pending_retry:0,dropped_24h:0};u.innerHTML=`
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
        <div class="k">${ServerI18n.t("webhooksStatDroppedLabel",{n:S()})}</div>
        <div class="v" style="color:${h.dropped_24h>0?"var(--hud-crimson)":"var(--color-text-secondary)"}">${h.dropped_24h}</div>
      </div>`}function S(){return P.hooks.length&&P.hooks[0].retry_count||3}function m(){let u=document.getElementById("wh-list"),h=document.querySelector("[data-wh-count]");if(u){if(h&&(h.textContent=String(P.hooks.length)),P.hooks.length===0){u.innerHTML="";let o=window.AdminEmpty.renderCustom({icon:"\u21CC",title:ServerI18n.t("webhooksEmptyTitle"),desc:ServerI18n.t("webhooksEmptyDesc"),actionLabel:ServerI18n.t("webhooksEmptyActionLabel"),action:()=>{let e=document.getElementById("wh-register-form");e&&(e.hidden=!1),document.getElementById("wh-url")?.focus()}});o.dataset.emptyKind="webhooks",u.appendChild(o);return}u.innerHTML=P.hooks.map(l).join("")}}function l(u){let h=c(u.id||""),o=Number(u.success_count)||0,e=Number(u.fail_count)||0,t=o+e,n=t>0?Math.round(o/t*1e3)/10:100,f=u.enabled!==!1,I=Number(u.last_status)||null,C=f?I&&I>=400||u.last_error?"degraded":"active":"paused",b=C==="active"?"var(--hud-lime)":C==="degraded"?"var(--hud-amber)":"var(--color-text-secondary)",L=C==="active"?"ACTIVE":C==="degraded"?"DEGRADED":"PAUSED",O=P.selectedHookId===u.id?" is-selected":"",Y=T(C),H=(u.events||[]).map(function(k){return'<span class="admin-ui-pill admin-wh-evt-chip">'+c(k)+"</span>"}).join(""),G=u.last_error?'<div class="admin-wh-card-warn">\u26A0 '+c(F(u.last_error,90))+"</div>":"";return`
      <article class="admin-wh-card${O}" data-wh-hook-row data-wh-hook-id="${h}">
        <div class="admin-wh-card-head">
          <span class="dot" style="background:${b};box-shadow:${f?"0 0 6px "+b:"none"}"></span>
          <span class="name">${c(M(u.url))}</span>
          <span class="admin-ui-pill admin-wh-status-pill ${Y}">${L}</span>
          <span class="last">last \xB7 ${c(B(u.last_delivery_at))}</span>
        </div>
        <div class="admin-wh-card-url">${c(u.url)}</div>
        <div class="admin-wh-card-events">${H}</div>
        ${G}
        <div class="admin-wh-card-foot">
          <div class="admin-wh-card-rate">
            <span class="lbl">${ServerI18n.t("whSuccessRate")}</span>
            <div class="bar"><div class="fill" style="width:${n}%;background:${b}"></div></div>
            <span class="pct" style="color:${b}">${n}%</span>
          </div>
          <span class="counter ok">\u2713 ${o.toLocaleString()}</span>
          <span class="counter ${e>0?"fail":"fail-zero"}">\u2717 ${e}</span>
          <button type="button" class="admin-ui-action admin-wh-card-btn" data-wh-action="test" data-wh-hook-id="${h}">${ServerI18n.t("webhooksCardTestBtn")}</button>
          <button type="button" class="admin-ui-action is-primary admin-wh-card-btn" data-wh-action="settings" data-wh-hook-id="${h}">${ServerI18n.t("webhooksCardSettingsBtn")}</button>
        </div>
      </article>`}function w(){let u=document.getElementById("wh-log-list");if(!u)return;let h=P.deliveries.filter(function(o){return P.deliveryFilter==="all"?!0:P.deliveryFilter==="failed"?!o.ok:P.deliveryFilter==="2xx"?o.code&&o.code>=200&&o.code<300:P.deliveryFilter==="5xx"?o.code&&o.code>=500:!0});if(h.length===0){u.innerHTML=`<div class="admin-wh-empty">${ServerI18n.t("webhooksLogEmpty")}</div>`;return}u.innerHTML=h.map(function(o){let e=o.ts?new Date(o.ts).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014",t=o.code?String(o.code):"\u2014",n=o.ok?"var(--hud-lime)":"var(--hud-crimson)",f=o.duration_ms?o.duration_ms>=1e3?(o.duration_ms/1e3).toFixed(1)+"s":o.duration_ms+"ms":"\u2014",I=o.ok?"var(--color-text-strong)":"var(--hud-amber)",C=c(M(o.hook_url||"")),b=(o.retries||0)===0?"\u2014":"\xD7"+o.retries,L=(o.retries||0)>0?"var(--hud-amber)":"var(--color-text-muted)";return`
        <div class="admin-wh-log-row${o.dropped?" is-dropped":""}">
          <span class="time">${c(e)}</span>
          <span class="code" style="color:${n};border-color:${n}55;background:${n}15;">${t}</span>
          <span class="dur" style="color:${I}">${c(f)}</span>
          <span class="ep">${C}</span>
          <span class="evt">${c(o.event||"")}</span>
          <span class="retry" style="color:${L}">${b}</span>
        </div>`}).join("")}function d(u){P.selectedHookId=u,m(),i()}function i(){let u=document.querySelector("[data-wh-detail]");if(!u)return;let h=P.hooks.find(function(C){return C.id===P.selectedHookId});if(!h){u.hidden=!0,u.innerHTML="";return}u.hidden=!1;let o=h.enabled!==!1,e=Number(h.last_status)||null,t=o?e&&e>=400||h.last_error?"var(--hud-amber)":"var(--hud-lime)":"var(--color-text-secondary)",n=new Set(h.events||[]),f=P.eventCatalog.map(function(C){let b=A(C),L=n.has(b.slug);return'<label class="admin-ui-chip admin-wh-detail-evt '+(L?"is-active is-on":"")+'" title="'+c(b.title)+'"><span aria-hidden="true">'+(L?"\u2713":"\u25CB")+"</span><span>"+c(b.label)+"</span></label>"}).join(""),I={event:h.events&&h.events[0]||"on_danmu",ts:Math.floor(Date.now()/1e3),hook_id:h.id,data:{text:ServerI18n.t("webhooksSamplePayloadText"),color:"#ffffff",size:50}};u.innerHTML='<div class="admin-wh-detail-head"><span class="dot" style="background:'+t+";box-shadow:0 0 6px "+t+'"></span><span class="name">'+c(M(h.url))+'</span><span class="admin-ui-spacer" aria-hidden="true"></span><button type="button" class="admin-ui-action admin-wh-detail-close" data-wh-action="close-detail" aria-label="'+ServerI18n.t("webhooksCloseAriaLabel")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("webhooksEventSubscriptionsLabel")+'</div><div class="admin-wh-detail-events">'+f+'</div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whRetryPolicy")+'</div><div class="admin-wh-detail-policy"><div><span class="k">Max retries</span><span class="v">'+(h.retry_count!=null?h.retry_count:3)+'</span></div><div><span class="k">Backoff</span><span class="v">exponential \xB7 1s \u2192 2s \u2192 4s</span></div><div><span class="k">Timeout</span><span class="v">5,000 ms</span></div><div><span class="k">HMAC sign</span><span class="v" style="color: var(--color-ink-success)">'+(h.secret?"SHA-256 \xB7 X-Webhook-Signature":ServerI18n.t("webhooksSecretNotSet"))+'</span></div></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whPayloadSample")+'</div><pre class="admin-wh-detail-payload">'+c(JSON.stringify(I,null,2))+'</pre><div class="admin-wh-detail-actions"><button type="button" class="admin-ui-action is-primary admin-wh-detail-action" data-wh-action="detail-ping" data-wh-hook-id="'+c(h.id)+'">'+ServerI18n.t("webhooksDetailPingBtn")+'</button><button type="button" class="admin-ui-action is-warn admin-wh-detail-action" data-wh-action="detail-toggle" data-wh-hook-id="'+c(h.id)+'" data-wh-next-enabled="'+(o?"0":"1")+'">'+(o?ServerI18n.t("webhooksDetailPauseBtn"):ServerI18n.t("webhooksDetailEnableBtn"))+'</button><button type="button" class="admin-ui-action is-danger admin-wh-detail-action" data-wh-action="detail-delete" data-wh-hook-id="'+c(h.id)+'">'+ServerI18n.t("webhooksDetailDeleteBtn")+"</button></div>"}async function a(u){if(u)try{let h=await csrfFetch("/admin/webhooks/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:u})}),o=await h.json();h.ok?showToast(ServerI18n.t("testPayloadSent")):showToast(o.error||ServerI18n.t("testFailed"),!1),setTimeout(y,1500)}catch(h){console.error("Webhook test error:",h),showToast(ServerI18n.t("testFailed"),!1)}}async function s(u,h){if(u)try{let o=await csrfFetch("/admin/webhooks/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:u,enabled:h})}),e=await o.json();if(!o.ok){showToast(e.error||ServerI18n.t("webhooksToggleFailed"),!1);return}let t=P.hooks.find(function(n){return n.id===u});t&&(t.enabled=e.enabled),showToast(e.enabled?ServerI18n.t("webhooksEnabledToast"):ServerI18n.t("webhooksPausedToast")),q(),m(),i()}catch(o){console.error("Webhook toggle error:",o),showToast(ServerI18n.t("webhooksToggleFailed"),!1)}}async function r(u){if(!(!u||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("webhooksDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteWebhook"),severity:"danger",body:ServerI18n.t("deleteWebhookConfirm"),confirmLabel:ServerI18n.t("webhooksConfirmDeleteLabel")})))try{let o=await csrfFetch("/admin/webhooks/unregister",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:u})}),e=await o.json();o.ok?(showToast(ServerI18n.t("webhookDeleted")),P.selectedHookId===u&&(P.selectedHookId=null),y()):showToast(e.error||ServerI18n.t("deleteFailed"),!1)}catch(o){console.error("Webhook delete error:",o),showToast(ServerI18n.t("deleteFailed"),!1)}}document.addEventListener("admin-route-mount",({detail:u})=>{u.route==="system"&&u.leaf==="integrations"&&D()})})()});var Wt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v="sec-sounds",p=null,_=[],F=[];async function B(){try{let l=await window.csrfFetch("/admin/sounds/list",{method:"GET"});if(!l.ok)throw new Error(await l.text());let w=await l.json();_=w.sounds||[],F=w.rules||[],window.AdminTabs?.setTabCount?.("assets","sounds",_.length||"")}catch(l){console.error("Failed to fetch sounds:",l),window.showToast(ServerI18n.t("loadSoundsFailed"),!1),_=[],F=[]}}async function M(l,w){let d=new FormData;d.append("file",l),d.append("name",w);let i=await window.csrfFetch("/admin/sounds/upload",{method:"POST",body:d}),a=await i.json();if(!i.ok)throw new Error(a.error||"Upload failed");return a}async function T(l){let w=await window.csrfFetch("/admin/sounds/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:l})}),d=await w.json();if(!w.ok)throw new Error(d.error||"Delete failed");return d}async function P(l){let w=await window.csrfFetch("/admin/sounds/rules/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(l)}),d=await w.json();if(!w.ok)throw new Error(d.error||"Failed to add rule");return d}async function D(l){let w=await window.csrfFetch("/admin/sounds/rules/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:l})}),d=await w.json();if(!w.ok)throw new Error(d.error||"Failed to delete rule");return d}function E(){let l=document.getElementById("soundsList");if(l){if(_.length===0){l.innerHTML="";var w=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundsUploaded"),desc:ServerI18n.t("soundsEmptyDesc")});w.dataset.emptyKind="sounds",w.style.gridColumn="1 / -1",l.appendChild(w);return}l.innerHTML=_.map(function(i){var a=c(i.name),s=Math.round((i.volume!=null?i.volume:1)*100);return'<div class="admin-sounds-tile" data-sound-name="'+c(i.name)+'"><div class="name" title="'+a+'">'+a+'</div><div class="admin-sounds-tile-volume" style="display:flex;align-items:center;gap:6px;margin-top:6px"><span class="admin-ui-monolabel" style="font-size:11px">'+ServerI18n.t("mlVolume")+'</span><input type="range" class="sound-volume-slider" data-name="'+c(i.name)+'" min="0" max="100" step="1" value="'+s+'" style="flex:1;min-width:80px;max-width:120px;accent-color:var(--color-primary)" /><span class="admin-ui-monolabel sound-volume-label" data-name="'+c(i.name)+'" style="min-width:32px;text-align:right">'+s+'%</span></div><div class="actions" style="margin-top:6px"><button type="button" class="admin-ui-chip is-active sound-play-btn" data-name="'+c(i.name)+'">'+c(ServerI18n.t("previewBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sound-delete-btn" data-name="'+c(i.name)+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}).join(""),l.querySelectorAll(".sound-play-btn").forEach(function(i){i.addEventListener("click",function(){var a=i.dataset.name,s=_.find(function(r){return r.name===a});s&&(p&&(p.pause(),p=null),p=new Audio(s.url),p.volume=.5,p.play().catch(function(r){console.warn("Audio preview failed:",r)}))})}),l.querySelectorAll(".sound-delete-btn").forEach(function(i){i.addEventListener("click",async function(){var a=i.dataset.name;if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("soundsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSound"),severity:"danger",bodyText:ServerI18n.t("deleteSoundConfirm").replace("{name}",a),confirmLabel:ServerI18n.t("soundsDeleteConfirm")}))try{await T(a),window.showToast(ServerI18n.t("soundDeleted").replace("{name}",a),!0),await B(),E(),g()}catch(r){window.showToast(r.message,!1)}})});var d={};l.querySelectorAll(".sound-volume-slider").forEach(function(i){var a=i.dataset.name,s=l.querySelector('.sound-volume-label[data-name="'+CSS.escape(a)+'"]');i.addEventListener("input",function(){s&&(s.textContent=i.value+"%"),clearTimeout(d[a]),d[a]=setTimeout(function(){y(a,Number(i.value)/100)},300)}),i.addEventListener("change",function(){clearTimeout(d[a]),y(a,Number(i.value)/100)})})}}async function y(l,w){try{var d=await window.csrfFetch("/admin/sounds/"+encodeURIComponent(l)+"/volume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({volume:w})}),i=await d.json();if(!d.ok){window.showToast(i.error||"Volume update failed",!1);return}var a=_.find(function(s){return s.name===l});a&&(a.volume=w),window.showToast(ServerI18n.t("soundsToastVolumeSaved",{pct:Math.round(w*100)}),!0)}catch(s){console.warn("[admin-sounds] volume save failed:",s),window.showToast("Network error",!1)}}function g(){let l=document.getElementById("ruleSoundName");if(!l)return;let w=l.value;if(l.innerHTML="",_.length===0){let d=document.createElement("option");d.value="",d.textContent=ServerI18n.t("noSoundsAvailable"),d.disabled=!0,l.appendChild(d);return}_.forEach(d=>{let i=document.createElement("option");i.value=d.name,i.textContent=d.name,l.appendChild(i)}),w&&[...l.options].some(d=>d.value===w)&&(l.value=w)}function R(){let l=document.getElementById("rulesList");if(l){if(F.length===0){l.innerHTML="";var w=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundRules"),desc:ServerI18n.t("soundsRulesEmptyDesc")});w.dataset.emptyKind="sound-rules",l.appendChild(w);return}l.innerHTML=F.map(function(d){var i=d.trigger_type==="all"?ServerI18n.t("triggerAllMessages"):d.trigger_type==="keyword"?ServerI18n.t("triggerKeywordPrefix").replace("{value}",d.trigger_value):ServerI18n.t("triggerEffectPrefix").replace("{value}",d.trigger_value),a=Math.round((d.volume!=null?d.volume:1)*100),s=ServerI18n.t("soundDetailLine").replace("{sound}",d.sound_name).replace("{vol}",a).replace("{cd}",d.cooldown!=null?d.cooldown:0);return'<div class="admin-sounds-rule" data-rule-id="'+c(String(d.id))+'"><div class="admin-sounds-rule-body"><div class="admin-sounds-rule-trigger">'+c(i)+'</div><div class="admin-sounds-rule-detail">'+c(s)+'</div></div><button type="button" class="admin-ui-chip is-danger sound-rule-del-btn" data-rule-id="'+c(String(d.id))+'">'+window.AdminUtils.closeIcon+"</button></div>"}).join(""),l.querySelectorAll(".sound-rule-del-btn").forEach(function(d){d.addEventListener("click",async function(){try{await D(d.dataset.ruleId),window.showToast(ServerI18n.t("soundRuleDeleted"),!0),await B(),R()}catch(i){window.showToast(i.message,!1)}})})}}function $(){let l=document.getElementById("soundUploadBtn");l&&l.addEventListener("click",async()=>{let w=document.getElementById("soundFileInput"),d=document.getElementById("soundNameInput"),i=w.files[0];if(!i){window.showToast(ServerI18n.t("selectAudioFile"),!1);return}let a=d.value.trim();if(!a){window.showToast(ServerI18n.t("enterSoundName"),!1);return}l.disabled=!0,l.textContent=ServerI18n.t("uploadingStatus");try{await M(i,a),window.showToast(ServerI18n.t("soundUploaded").replace("{name}",a),!0),w.value="",d.value="",await B(),E(),g()}catch(s){window.showToast(s.message,!1)}finally{l.disabled=!1,l.textContent=ServerI18n.t("soundsUploadIdle")}})}function A(){let l=document.getElementById("addRuleBtn");l&&l.addEventListener("click",async()=>{let w=document.getElementById("ruleTriggerType").value,d=document.getElementById("ruleTriggerValue").value.trim(),i=document.getElementById("ruleSoundName").value,a=document.getElementById("ruleVolume"),s=document.getElementById("ruleCooldown");if(w!=="all"&&!d){window.showToast(ServerI18n.t("enterTriggerValue"),!1);return}if(!i){window.showToast(ServerI18n.t("selectSound"),!1);return}let r=parseInt(a.value,10)/100,u=parseInt(s.value,10)||0,h={trigger_type:w,trigger_value:w==="all"?"":d,sound_name:i,volume:Math.max(0,Math.min(1,r)),cooldown:Math.max(0,u)};l.disabled=!0;try{await P(h),window.showToast(ServerI18n.t("soundRuleAdded"),!0),document.getElementById("ruleTriggerValue").value="",await B(),R()}catch(o){window.showToast(o.message,!1)}finally{l.disabled=!1}})}function x(){let l=document.getElementById("ruleTriggerType"),w=document.getElementById("ruleTriggerValue");if(!l||!w)return;function d(){l.value==="all"?(w.disabled=!0,w.placeholder=ServerI18n.t("triggerValueAllPlaceholder"),w.value=""):l.value==="keyword"?(w.disabled=!1,w.placeholder=ServerI18n.t("triggerValueKeywordPlaceholder")):l.value==="effect"&&(w.disabled=!1,w.placeholder=ServerI18n.t("triggerValueEffectPlaceholder"))}l.addEventListener("change",d),d()}function q(){let l=document.getElementById("ruleVolume"),w=document.getElementById("ruleVolumeLabel");!l||!w||l.addEventListener("input",()=>{w.textContent=l.value+"%"})}function S(){return`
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
    `}async function m(){let l=document.getElementById("assets-grid");if(!(!l||document.getElementById(v))){if(l.insertAdjacentHTML("beforeend",S()),window.AdminSkeletons){let w=document.getElementById("soundsList");w&&(w.innerHTML="",w.appendChild(window.AdminSkeletons.listRows({rows:3})));let d=document.getElementById("rulesList");d&&(d.innerHTML="",d.appendChild(window.AdminSkeletons.listRows({rows:3})))}await B(),E(),g(),R(),$(),A(),x(),q()}}document.addEventListener("admin-route-mount",({detail:l})=>{l.route==="assets"&&m()})})()});var Gt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v=/^[a-zA-Z0-9_]{1,32}$/,p=".png,.gif,.webp",_="sec-emojis",F=[];function B(){return`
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
    `}function M(S){let m=":"+S.name+":",l=Number(S.used)||0,w=l>0?ServerI18n.t("emojisUsedCount",{n:l}):ServerI18n.t("emojisNeverUsed");return'<div class="admin-em-v4__tile" data-em-name="'+D(S.name)+'"><div class="admin-em-v4__tile-thumb"><img src="'+D(S.url)+'" alt="'+D(m)+'" loading="lazy" /></div><div class="admin-em-v4__tile-name">'+c(m)+'</div><div class="admin-em-v4__tile-meta">'+c(w)+'</div><span class="admin-em-v4__tile-dot" aria-label="enabled"></span><div class="admin-em-v4__tile-actions"><button type="button" class="emoji-copy-btn" data-label="'+D(m)+'" title="'+D(ServerI18n.t("copyToClipboard"))+'">'+ServerI18n.t("emojisCopyBtn")+'</button><button type="button" class="emoji-delete-btn" data-name="'+D(S.name)+'" title="'+D(ServerI18n.t("deleteEmoji"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function T(S){let m=document.querySelector("[data-em-quota-label]"),l=document.querySelector("[data-em-quota-fill]");if(!m||!l)return;let w=S.length,d=100;m.textContent=ServerI18n.t("emojisQuotaUsed",{n:w,max:d}),l.style.width=Math.min(100,w/d*100)+"%"}function P(S){let m=document.querySelector("[data-em-preview-body]");if(!m)return;if(!S||S.length===0){m.innerHTML='<span class="admin-em-v4__preview-empty">'+ServerI18n.t("emojisPreviewEmpty")+"</span>";return}let w=S.slice(0,3).map(d=>`<span class="admin-em-v4__preview-pair"><code>:${c(d.name)}:</code> \u2192 <img src="${D(d.url)}" alt=":${D(d.name)}:" /></span>`);m.innerHTML=ServerI18n.t("emojisPreviewTyping",{pairs:w.join(" \xB7 ")})}function D(S){return c(S)}function E(S){var m=document.getElementById("emojiGrid"),l=document.getElementById("emojiCount");m&&(!S||S.length===0?(window.AdminEmpty?(m.innerHTML="",m.appendChild(window.AdminEmpty.renderCustom({icon:"\u229E",title:ServerI18n.t("emojisEmptyTitle"),desc:ServerI18n.t("emojisEmptyDesc"),actionLabel:ServerI18n.t("emojisEmptyAction"),action:function(){var w=document.getElementById("emojiFileInput");w&&w.click()}}))):m.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("noEmojisUploaded"))+"</div>",l&&(l.textContent="0")):(m.innerHTML=S.map(M).join(""),l&&(l.textContent=String(S.length))),T(F),P(F))}function y(){var S=document.getElementById("emojiGrid");if(S)if(window.AdminSkeletons){S.innerHTML="";for(var m=0;m<8;m++){var l=document.createElement("div");l.className="admin-em-v4__tile admin-em-v4__tile--skel";var w=document.createElement("div");w.className="admin-em-v4__tile-thumb";var d=document.createElement("div");d.className="admin-skel",d.style.width="100%",d.style.height="100%",w.appendChild(d),l.appendChild(w);var i=document.createElement("div");i.className="admin-skel admin-skel-bar",i.style.width="60%",i.style.height="8px",i.style.margin="6px auto",l.appendChild(i),S.appendChild(l)}}else S.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadingEmojis"))+"</div>"}async function g(){try{var S=await fetch("/admin/emojis/list",{method:"GET",credentials:"same-origin"});if(!S.ok)throw new Error("HTTP "+S.status);var m=await S.json();F=m.emojis||[],window.AdminTabs?.setTabCount?.("assets","emojis",F.length||""),R()}catch(w){console.error("[admin-emojis] fetch failed:",w);var l=document.getElementById("emojiGrid");l&&(l.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadEmojiFailed"))+"</div>")}}function R(){var S=document.getElementById("emojiSearchInput"),m=(S&&S.value||"").trim().toLowerCase(),l=m?F.filter(function(w){return(w.name||"").toLowerCase().includes(m)}):F;E(l)}async function $(){var S=document.getElementById("emojiNameInput"),m=document.getElementById("emojiFileInput"),l=document.getElementById("emojiUploadBtn");if(!(!S||!m||!l)){var w=S.value.trim(),d=m.files&&m.files[0];if(!w){showToast(ServerI18n.t("emojiNameRequired"),!1),S.focus();return}if(!v.test(w)){showToast(ServerI18n.t("emojiNameInvalid"),!1),S.focus();return}if(!d){showToast(ServerI18n.t("emojiFileRequired"),!1);return}var i=d.name.split(".").pop().toLowerCase();if(!["png","gif","webp"].includes(i)){showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}l.disabled=!0,l.textContent=ServerI18n.t("uploadingStatus");try{var a=new FormData;a.append("name",w),a.append("emojifile",d);var s=await csrfFetch("/admin/emojis/upload",{method:"POST",body:a}),r=await s.json();s.ok?(showToast(r.message||ServerI18n.t("emojiUploadFallback")),S.value="",m.value="",await g()):showToast(r.error||ServerI18n.t("uploadFailed"),!1)}catch(u){console.error("[admin-emojis] upload error:",u),showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{l.disabled=!1,l.textContent=ServerI18n.t("emojisUploadBtnIdle")}}}async function A(S){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("emojisDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteEmoji"),severity:"danger",bodyText:ServerI18n.t("deleteEmojiConfirm").replace("{name}",S),confirmLabel:ServerI18n.t("emojisDeleteConfirm")}))try{var l=await csrfFetch("/admin/emojis/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:S})}),w=await l.json();l.ok?(showToast(w.message||ServerI18n.t("emojiDeleteFallback")),await g()):showToast(w.error||ServerI18n.t("deleteFailed"),!1)}catch(d){console.error("[admin-emojis] delete error:",d),showToast(ServerI18n.t("deleteNetworkError"),!1)}}function x(S){return window.AdminUtils.copyText(S,ServerI18n.t("copiedLabel").replace("{label}",S))}function q(){var S=document.getElementById("assets-grid");if(!(!S||document.getElementById(_))){S.insertAdjacentHTML("beforeend",B());var m=document.getElementById("emojiUploadBtn");m&&m.addEventListener("click",$);var l=document.getElementById("emojiNameInput");l&&l.addEventListener("keydown",function(s){s.key==="Enter"&&(s.preventDefault(),$())});var w=document.getElementById("emojiSearchInput");w&&w.addEventListener("input",R);var d=document.getElementById("emojiGrid");d&&d.addEventListener("click",function(s){var r=s.target.closest(".emoji-copy-btn");if(r){x(r.dataset.label);return}var u=s.target.closest(".emoji-delete-btn");u&&A(u.dataset.name)});var i=document.querySelector("[data-em-dropzone]"),a=document.getElementById("emojiFileInput");i&&a&&(["dragenter","dragover"].forEach(function(s){i.addEventListener(s,function(r){r.preventDefault(),i.classList.add("is-dragover")})}),["dragleave","drop"].forEach(function(s){i.addEventListener(s,function(r){r.preventDefault(),i.classList.remove("is-dragover")})}),i.addEventListener("drop",function(s){var r=s.dataTransfer&&s.dataTransfer.files&&s.dataTransfer.files[0];if(r){var u=new DataTransfer;u.items.add(r),a.files=u.files;var h=document.getElementById("emojiNameInput");if(h&&!h.value){var o=r.name.replace(/\.[a-z0-9]+$/i,"").replace(/[^a-zA-Z0-9_]/g,"_");h.value=o.slice(0,32),h.focus()}i.classList.add("is-dropping"),setTimeout(function(){i.classList.remove("is-dropping")},1200)}})),y(),g()}}document.addEventListener("admin-route-mount",({detail:S})=>{S.route==="assets"&&q()})})()});var Vt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml,v="sec-stickers",p=["png","gif","webp"],_=".gif,.png,.webp",F="__all__",B=[],M=[],T=F;function P(w){return c(w)}function D(){var w=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,d=w?`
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
    `}function E(w){return w===F?B.length:B.filter(function(d){return d.pack_id===w}).length}function y(){var w=document.getElementById("stickerPackList");if(w){var d='<button type="button" class="admin-stickers-pack'+(T===F?" is-active":"")+'" data-pack="'+F+'"><span class="admin-ui-dot is-success"></span><span class="admin-stickers-pack-name">'+ServerI18n.t("stickersAllPacks")+'</span><span class="admin-stickers-pack-count">'+E(F)+"</span></button>";M.forEach(function(i){var a=i.enabled?"is-success":"is-muted",s="admin-stickers-pack"+(i.id===T?" is-active":""),r=i.id==="default",u=r?"":'<div class="admin-stickers-pack-actions" style="display:flex;gap:4px;flex-wrap:wrap;padding-left:14px"><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="rename" data-pack-id="'+P(i.id)+'" title="'+ServerI18n.t("stickersRenameTitle")+'">\u270E</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="up" data-pack-id="'+P(i.id)+'" title="'+ServerI18n.t("stickersMoveUp")+'">\u2191</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="down" data-pack-id="'+P(i.id)+'" title="'+ServerI18n.t("stickersMoveDown")+'">\u2193</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="toggle" data-pack-id="'+P(i.id)+'" title="'+(i.enabled?ServerI18n.t("stickersDisable"):ServerI18n.t("stickersEnable"))+'">'+ServerI18n.t(i.enabled?"uiOn":"uiOff")+'</button><button type="button" class="admin-ui-chip is-danger admin-sticker-pack-action" data-pack-action="delete" data-pack-id="'+P(i.id)+'" title="'+ServerI18n.t("stickersDeletePackTitle")+'">'+window.AdminUtils.closeIcon+"</button></div>";d+='<div class="'+s+'" data-pack="'+P(i.id)+'" style="display:flex;flex-direction:column;gap:4px"><button type="button" class="admin-stickers-pack-row" data-pack-action="select" data-pack-id="'+P(i.id)+'" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:inherit;text-align:left;padding:0;cursor:pointer;width:100%"><span class="admin-ui-dot '+a+'"></span><span class="admin-stickers-pack-name" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+c(i.name)+'</span><span class="admin-stickers-pack-count">'+E(i.id)+"</span></button>"+u+"</div>"}),w.innerHTML=d}}function g(w){var d=":"+w.name+":";return'<div class="admin-stickers-tile"><img src="'+P(w.url)+'" alt="'+P(d)+'" width="56" height="56" loading="lazy" /><span class="label" title="'+P(d)+'">'+c(d)+"</span>"+(M.length>1?"<label>"+c(ServerI18n.t("stickerMovePack"))+'<select class="admin-ui-input" data-move-sticker="'+P(w.name)+'">'+M.map(i=>'<option value="'+P(i.id)+'"'+(i.id===w.pack_id?" selected":"")+">"+c(i.name)+"</option>").join("")+"</select></label>":"")+'<div class="actions"><button type="button" class="admin-ui-chip sticker-copy-btn" data-label="'+P(d)+'" title="'+P(ServerI18n.t("copyToClipboard"))+'">'+c(ServerI18n.t("copyBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sticker-delete-btn" data-name="'+P(w.name)+'" title="'+P(ServerI18n.t("deleteSticker"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function R(){var w=document.getElementById("stickerGrid"),d=document.getElementById("stickerCount");if(w){var i=document.getElementById("stickerSearchInput"),a=(i&&i.value||"").trim().toLowerCase(),s=B.filter(function(u){return!(T!==F&&u.pack_id!==T||a&&!(u.name||"").toLowerCase().includes(a))});if(s.length===0){w.innerHTML="";var r=window.AdminEmpty.renderCustom({icon:"\u25A6",title:ServerI18n.t("noStickersUploaded"),desc:ServerI18n.t("stickersEmptyDesc")});r.dataset.emptyKind="stickers",r.style.gridColumn="1 / -1",w.appendChild(r),d&&(d.textContent=ServerI18n.t("stickersItemCount",{n:0}));return}w.innerHTML=s.map(g).join(""),d&&(d.textContent=ServerI18n.t("stickersItemCount",{n:s.length}))}}async function $(){var w=document.getElementById("stickerGrid");if(w)try{var[d,i]=await Promise.all([fetch("/stickers",{method:"GET",credentials:"same-origin"}),window.csrfFetch("/admin/stickers/packs",{method:"GET"})]);if(!d.ok)throw new Error("HTTP "+d.status);B=(await d.json()).stickers||[],M=i.ok?(await i.json()).packs||[]:[],T!==F&&!M.some(function(a){return a.id===T})&&(T=F),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("assets","stickers",M.length?ServerI18n.t("tabCountPacks",{n:M.length}):""),y(),R()}catch(a){console.error("[admin-stickers] fetch failed:",a),w.innerHTML='<div class="admin-stickers-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadStickersFailed"))+"</div>"}}async function A(w,d){if(w==="select"){T=d,y(),R();return}if(w==="rename"){var i=M.find(function(C){return C.id===d}),a=prompt(ServerI18n.t("stickersPackNamePrompt"),i?i.name:"");if(!a)return;try{var s=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(d)+"/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a})}),r=await s.json();s.ok?(window.showToast(ServerI18n.t("stickersToastRenamed")),await $()):window.showToast(r.error||ServerI18n.t("stickersToastRenameFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(w==="toggle"){try{var u=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(d)+"/toggle",{method:"POST"});u.ok&&await $()}catch{}return}if(w==="delete"){if(!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeletePackTitle"),subtitle:ServerI18n.t("cfmSubDeletePack"),severity:"danger",body:ServerI18n.t("stickersDeletePackBody"),confirmLabel:ServerI18n.t("stickersDeletePackTitle")}))return;try{var h=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(d),{method:"DELETE"}),o=await h.json();h.ok?(window.showToast(ServerI18n.t("stickersToastPackDeleted")),T===d&&(T=F),await $()):window.showToast(o.error||ServerI18n.t("stickersToastDeleteFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(w==="up"||w==="down"){var e=M.slice().sort(function(C,b){return(C.order||0)-(b.order||0)}),t=e.findIndex(function(C){return C.id===d});if(t<0)return;var n=w==="up"?t-1:t+1;if(n<0||n>=e.length)return;var f=e[t],I=e[n];try{await Promise.all([window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(f.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:I.order||0})}),window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(I.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:f.order||0})})]),await $()}catch{}}}async function x(){var w=prompt(ServerI18n.t("stickersNewPackPrompt"));if(w)try{var d=await window.csrfFetch("/admin/stickers/packs/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:w})}),i=await d.json();d.ok?(window.showToast(ServerI18n.t("stickersToastPackCreated")),T=i.pack&&i.pack.id?i.pack.id:T,await $()):window.showToast(i.error||ServerI18n.t("stickersToastCreateFailed"),!1)}catch{window.showToast("Network error",!1)}}async function q(){var w=document.getElementById("stickerFileInput"),d=document.getElementById("stickerUploadBtn");if(!(!w||!d)){var i=w.files&&w.files[0];if(!i){window.showToast(ServerI18n.t("stickerFileRequired"),!1);return}var a=i.name.split(".").pop().toLowerCase();if(p.indexOf(a)===-1){window.showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}d.disabled=!0;var s=d.textContent;d.textContent=ServerI18n.t("uploadingStatus");try{var r=new FormData;r.append("file",i),T&&T!==F&&r.append("pack_id",T);var u=await window.csrfFetch("/admin/upload_sticker",{method:"POST",body:r}),h=await u.json();u.ok?(window.showToast(h.message||ServerI18n.t("stickerUploadFallback")),w.value="",await $()):window.showToast(h.error||ServerI18n.t("uploadFailed"),!1)}catch(o){console.error("[admin-stickers] upload error:",o),window.showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{d.disabled=!1,d.textContent=s}}}async function S(w){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSticker"),severity:"danger",bodyText:ServerI18n.t("deleteStickerConfirm").replace("{name}",w),confirmLabel:ServerI18n.t("stickersDeleteConfirm")}))try{var i=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(w),{method:"DELETE"}),a=await i.json();i.ok?(window.showToast(a.message||ServerI18n.t("stickerDeleteFallback")),await $()):window.showToast(a.error||ServerI18n.t("deleteFailed"),!1)}catch(s){console.error("[admin-stickers] delete error:",s),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function m(w){return window.AdminUtils.copyText(w,ServerI18n.t("copiedLabel").replace("{label}",w))}function l(){var w=document.getElementById("assets-grid");if(!(!w||document.getElementById(v))){w.insertAdjacentHTML("beforeend",D());var d=document.getElementById("stickerUploadBtn");d&&d.addEventListener("click",q);var i=document.getElementById("stickerPackAddBtn");i&&i.addEventListener("click",x);var a=document.getElementById("stickerSearchInput");a&&a.addEventListener("input",R);var s=document.getElementById("stickerPackList");s&&s.addEventListener("click",function(u){var h=u.target.closest("[data-pack-action]");if(!h){var o=u.target.closest("[data-pack]");o&&A("select",o.dataset.pack);return}var e=h.dataset.packAction,t=h.dataset.packId;e==="select"&&!t&&(t=h.closest("[data-pack]")&&h.closest("[data-pack]").dataset.pack),A(e,t)});var r=document.getElementById("stickerGrid");r&&(r.addEventListener("change",async u=>{let h=u.target.closest("[data-move-sticker]");if(!h||h.disabled)return;h.disabled=!0;let o=h.dataset.moveSticker;try{let e=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(o)+"/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack_id:h.value})});if(!e.ok)throw new Error((await e.json()).error||ServerI18n.t("updateFailed"));window.showToast(ServerI18n.t("stickerPackMoved")),await $()}catch(e){h.value=B.find(t=>t.name===o)?.pack_id||"default",window.showToast(e.message||ServerI18n.t("updateFailed"),!1)}finally{h.disabled=!1}}),r.addEventListener("click",function(u){var h=u.target.closest(".sticker-copy-btn");if(h){m(h.dataset.label);return}var o=u.target.closest(".sticker-delete-btn");o&&S(o.dataset.name)})),$()}}document.addEventListener("admin-route-mount",({detail:w})=>{w.route==="assets"&&l()})})()});var zt=we(()=>{(function(){"use strict";let c="sec-extensions-overview",v=window.AdminUtils.escapeHtml,p=15e3,_=[{id:"slido",name:"Slido Extension",version:"\u2014",descKey:"extSlidoDesc",status:"ready",sourceMatch:"slido",install:{steps:[{kind:"download",labelKey:"extSlidoStepDownload"},{kind:"config",labelKey:"extSlidoStepConfig",showOrigin:!0}]},hasFireTokenUI:!0,hasLiveStatus:!0},{id:"discord",name:"Discord Bridge",version:"\u2014",descKey:"extDiscordDesc",status:"soon",sourceMatch:"discord"},{id:"obs",name:"OBS Plugin",version:"\u2014",descKey:"extObsDesc",status:"soon",sourceMatch:"obs"},{id:"bookmarklet",name:"Bookmarklet",version:"\u2014",descKey:"extBookmarkletDesc",status:"soon",sourceMatch:"bookmarklet"}],F={fireToken:null,plainToken:null,sources:[],sourcesTimer:0,slidoStatus:null},B=["rate_limited","screen_full","no_overlay","rejected","captcha_required","token_invalid","feed_unrecognized","tracking_full","server_unreachable"];function M(m){let l=m&&!m.stale?m.report:null;if(!l&&m&&m.token_rejected)return{tone:"is-error",text:ServerI18n.t("extSlidoErr_token_invalid")};if(!l)return{tone:"",text:ServerI18n.t("extSlidoStatusNone")};if(l.state==="error"){let w=B.includes(l.error)?l.error:"rejected";return{tone:"is-error",text:ServerI18n.t("extSlidoErr_"+w)}}return{tone:"is-live",text:ServerI18n.t("extSlidoStatusWatching",{sent:l.sent||0,queued:l.queued||0,held:l.held||0,blocked:l.blocked||0,skipped:l.late_skipped||0})}}function T(){return`
      <div id="${c}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${_.map(P).join("")}
        </div>
      </div>`}function P(m){let l=m.status==="ready",w="is-cold",d=l?`<span class="admin-ext-flag is-ready">${ServerI18n.t("lbReady")}</span>`:`<span class="admin-ext-flag is-soon">${ServerI18n.t("extFlagSoon")}</span>`,i=l&&m.install?`<div class="admin-ext-install">
          <ol class="admin-ext-install-steps">
            ${m.install.steps.map(s=>{if(s.kind==="download")return`<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${v(ServerI18n.t(s.labelKey))} \u2193</a></li>`;let r=s.showOrigin?` <code class="admin-ext-step-code">${v(window.location.origin)}</code>`:"";return`<li>${v(ServerI18n.t(s.labelKey))}${r}</li>`}).join("")}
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
      </article>`}async function D(){try{let m=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!m.ok)return;F.fireToken=await m.json(),A()}catch{}}async function E(){try{let m=await fetch("/admin/integrations/sources/recent",{credentials:"same-origin"});if(!m.ok)return;let l=await m.json();F.sources=Array.isArray(l.sources)?l.sources:[],x()}catch{}}async function y(){try{let m=await fetch("/admin/integrations/slido/status",{credentials:"same-origin"});if(!m.ok)return;F.slidoStatus=await m.json(),q()}catch{}}function g(){E(),y()}async function R(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let l=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);let w=await l.json();F.fireToken={enabled:w.enabled,prefix:w.prefix,has_token:!0,rotated_at:w.rotated_at},F.plainToken=w.token,A(),window.AdminUtils.copyText(w.token,ServerI18n.t("extToastTokenGenerated"))}catch(l){console.warn("[ext] regen failed:",l),window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function $(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let l=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);F.fireToken=await l.json(),F.plainToken=null,A(),window.showToast&&window.showToast(ServerI18n.t("extToastTokenRevoked"),!0)}catch(l){console.warn("[ext] revoke failed:",l),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function A(){let m=document.querySelector("[data-fire-token-display]"),l=document.querySelector('[data-fire-token-action="copy"]'),w=document.querySelector('[data-fire-token-action="regen"]'),d=document.querySelector('[data-fire-token-action="revoke"]');if(!m)return;let i=F.fireToken;F.plainToken?(m.textContent=F.plainToken,m.classList.add("is-plain")):i&&i.has_token?(m.textContent=ServerI18n.t("extTokenPrefixHint",{prefix:i.prefix||""}),m.classList.remove("is-plain")):(m.textContent=ServerI18n.t("extTokenNotSetHint"),m.classList.remove("is-plain")),l&&(l.disabled=!F.plainToken),w&&(w.textContent=i&&i.has_token?ServerI18n.t("extTokenRegenerateLabel"):ServerI18n.t("firetokenGenerateBtn")),d&&(d.disabled=!(i&&i.has_token))}function x(){let m=new Set(F.sources.map(l=>l.source));document.querySelectorAll(".admin-ext-card").forEach(l=>{let w=_.find(a=>a.id===l.dataset.ext);if(!w)return;let d=l.querySelector("[data-ext-dot]");if(!d)return;let i=w.sourceMatch&&m.has(w.sourceMatch);d.classList.toggle("is-live",!!i),d.classList.toggle("is-cold",!i)})}function q(){let m=document.querySelector("[data-slido-status]");if(!m)return;let l=M(F.slidoStatus);m.textContent!==l.text&&(m.textContent=l.text),m.classList.toggle("is-live",l.tone==="is-live"),m.classList.toggle("is-error",l.tone==="is-error");let w=F.slidoStatus&&F.slidoStatus.extension,d=m.closest(".admin-ext-card"),i=d&&d.querySelector("[data-ext-download-step]"),a=d&&d.querySelector("[data-ext-download]"),s=d&&d.querySelector("[data-ext-version]");w&&w.download_url&&w.version?(a&&a.getAttribute("href")!==w.download_url&&a.setAttribute("href",w.download_url),i&&i.hidden&&(i.hidden=!1),s&&s.textContent!=="v"+w.version&&(s.textContent="v"+w.version)):i&&!i.hidden&&(i.hidden=!0)}function S(){let m=document.getElementById("settings-grid");if(!m||document.getElementById(c))return;m.insertAdjacentHTML("beforeend",T());let l=document.getElementById(c);l&&l.addEventListener("click",w=>{let d=w.target.closest("[data-fire-token-action]");if(!d)return;let i=d.dataset.fireTokenAction;i==="regen"?R():i==="revoke"?$():i==="copy"&&F.plainToken&&window.AdminUtils.copyText(F.plainToken,ServerI18n.t("firetokenToastCopied"))}),D(),F.stopPoll||(F.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(c)},intervalMs:p,tick:g}))}window.AdminExtensions={slidoStatusView:M},document.addEventListener("admin-route-mount",({detail:m})=>{m.route==="system"&&m.leaf==="integrations"&&S()})})()});var Jt=we(()=>{(function(){"use strict";let c="sec-firetoken-overview",v=window.AdminUtils.escapeHtml,p=15e3,_={token:null,plainToken:null,usage24h:[],ceilingPerMin:0,ips:[],audit:[],pollTimer:0};function F(){return`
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
    `}async function B(){await Promise.all([M(),T(),P()])}async function M(){try{let m=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!m.ok)return;_.token=await m.json(),R()}catch{}}async function T(){try{let m=await fetch("/admin/integrations/fire-token/usage",{credentials:"same-origin"});if(!m.ok)return;let l=await m.json();_.usage24h=Array.isArray(l.usage_24h)?l.usage_24h:[],_.ceilingPerMin=Number(l.ceiling_per_min)||0;let w=document.querySelector("[data-ft-ceiling]");w&&(w.textContent=_.ceilingPerMin>0?" \xB7 "+ServerI18n.t("firetokenCeilingPerMin",{n:_.ceilingPerMin}):""),_.ips=Array.isArray(l.ips)?l.ips:[],A(),x(),$()}catch{}}async function P(){try{let m=await fetch("/admin/integrations/fire-token/audit?limit=20",{credentials:"same-origin"});if(!m.ok)return;let l=await m.json();_.audit=Array.isArray(l.events)?l.events:[],q()}catch{}}async function D(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let l=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);let w=await l.json();_.token={enabled:w.enabled,prefix:w.prefix,has_token:!0,rotated_at:w.rotated_at,created_at:w.created_at||w.rotated_at},_.plainToken=w.token,R(),window.AdminUtils.copyText(w.token,ServerI18n.t("firetokenToastGenerated")),P()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function E(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let l=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);_.token=await l.json(),_.plainToken=null,R(),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevoked"),!0),P()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function y(m){if(!m)return"\u2014";let l=Date.now()/1e3-m;return l<60?ServerI18n.t("firetokenJustNow"):l<3600?ServerI18n.t("firetokenMinutesAgo",{n:Math.floor(l/60)}):l<86400?ServerI18n.t("firetokenHoursAgo",{n:Math.floor(l/3600)}):ServerI18n.t("firetokenDaysAgo",{n:Math.floor(l/86400)})}function g(m){if(!m)return"\u2014";try{return new Date(m*1e3).toISOString().replace("T"," ").slice(0,16)}catch{return"\u2014"}}function R(){let m=_.token,l=document.querySelector("[data-ft-token-display]"),w=document.querySelector("[data-ft-status]"),d=document.querySelector('[data-ft-action="copy"]'),i=document.querySelector('[data-ft-action="regen"]'),a=document.querySelector('[data-ft-action="revoke"]'),s=document.querySelector('[data-ft-stat="created"]'),r=document.querySelector('[data-ft-stat="rotated"]'),u=document.getElementById("adminFtCurl");if(l&&(_.plainToken?(l.textContent=_.plainToken,l.classList.add("is-plain")):m&&m.has_token?(l.textContent=(m.prefix||"")+" \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",l.classList.remove("is-plain")):(l.textContent=ServerI18n.t("firetokenNotSetHint"),l.classList.remove("is-plain")),w&&(m&&m.enabled&&m.has_token?(w.textContent=ServerI18n.t("firetokenStatusHealthy"),w.className="admin-ft-status is-good"):m&&m.has_token?(w.textContent=ServerI18n.t("firetokenStatusDisabled"),w.className="admin-ft-status is-warn"):(w.textContent=ServerI18n.t("firetokenStatusUnset"),w.className="admin-ft-status is-muted")),d&&(d.disabled=!_.plainToken),a&&(a.disabled=!(m&&m.has_token)),i&&(i.textContent=m&&m.has_token?ServerI18n.t("firetokenRegenBtn"):ServerI18n.t("firetokenGenerateBtn")),s&&(s.textContent=m?g(m.created_at):"\u2014"),r&&(r.textContent=m?y(m.rotated_at):"\u2014"),u)){let h=_.plainToken?_.plainToken:m&&m.prefix?m.prefix.replace("\u2026","\u2026<full token>"):"<your-token>";u.textContent=`curl -X POST https://${location.host}/fire \\
  -H 'Content-Type: application/json' \\
  -H 'X-Fire-Source: slido' \\
  -H 'X-Fire-Token: ${h}' \\
  -d '{"text":"${ServerI18n.t("firetokenCurlSampleText")}","color":"#7dd3fc","size":48}'`}}function $(){let m=_.usage24h.map(s=>Number(s)||0),l=m.reduce((s,r)=>s+r,0),w=m.length?Math.max(...m):0,d=document.querySelector('[data-ft-stat="hits"]'),i=document.querySelector('[data-ft-stat="peak"]'),a=document.querySelector("[data-ft-peak-meta]");d&&(d.textContent=l.toLocaleString()),i&&(i.textContent=w.toLocaleString()),a&&(a.textContent=ServerI18n.t("firetokenPeakMeta",{peak:w.toLocaleString()}))}function A(){let m=document.getElementById("adminFtChart24h");if(!m)return;let l=_.usage24h.map(a=>Number(a)||0);if(!l.length){m.innerHTML=`<div class="admin-ft-chart-empty">${ServerI18n.t("firetokenNoChartData")}</div>`;return}let w=Math.max(...l),d=(_.ceilingPerMin||0)*60,i=w>0?Math.min(100,d/Math.max(w,d)*100):100;m.innerHTML=`
      <div class="admin-ft-chart-bars">
        ${l.map((a,s)=>{let r=w>0?Math.max(2,a/w*100):2;return`<div class="bar ${w>0&&a===w?"is-peak":""}" style="height:${r}%" title="${s.toString().padStart(2,"0")}:00 \u2014 ${a}"></div>`}).join("")}
      </div>
      <div class="admin-ft-chart-axis">
        ${[0,4,8,12,16,20].map(a=>`<span>${String(a).padStart(2,"0")}:00</span>`).join("")}
      </div>`}function x(){let m=document.getElementById("adminFtIps"),l=document.querySelector("[data-ft-ip-count]");if(!m)return;let w=_.ips||[];if(l&&(l.textContent=w.length?`${w.length} IP`:"\u2014"),!w.length){m.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>`;return}let d=w[0]?.ip;m.innerHTML=w.map((i,a)=>{let s=a===0,r=i.source==="web"&&(i.ua||"").length<8;return`
        <div class="admin-ft-ip-row ${s?"is-top":""}">
          <span class="ip">${v(i.ip||"?")}</span>
          ${s?`<span class="tag is-top">${ServerI18n.t("uiTop")}</span>`:""}
          ${r?'<span class="tag is-warn">\u26A0 UA</span>':""}
          <span class="src">${v(i.source||"\u2014")}</span>
          <span class="cnt">${i.count||0} hits</span>
          <span class="when">${y(i.last_seen)}</span>
        </div>`}).join("")}function q(){let m=document.getElementById("adminFtAudit");if(!m)return;let l=_.audit||[];if(!l.length){m.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>`;return}let w={rotated:ServerI18n.t("firetokenKindRotated"),revoked:ServerI18n.t("firetokenKindRevoked"),toggled:ServerI18n.t("firetokenKindToggled")},d={rotated:"is-rotated",revoked:"is-revoked",toggled:"is-toggled"};m.innerHTML=l.map(i=>{let a=d[i.kind]||"is-info",s=w[i.kind]||i.kind,r=i.meta||{},u=r.prefix?` \xB7 prefix=${v(r.prefix)}`:r.enabled!=null?` \xB7 enabled=${r.enabled}`:"";return`
        <div class="admin-ft-audit-row ${a}">
          <span class="ts">${g(i.ts)}</span>
          <span class="kind">${v(s)}</span>
          <span class="detail">${u}</span>
        </div>`}).join("")}function S(){let m=document.getElementById("settings-grid");if(!m||document.getElementById(c))return;m.insertAdjacentHTML("beforeend",F());let l=document.getElementById(c);l&&l.addEventListener("click",w=>{let d=w.target.closest("[data-ft-action]");if(!d)return;let i=d.dataset.ftAction;i==="regen"?D():i==="revoke"?E():i==="copy"&&_.plainToken&&window.AdminUtils.copyText(_.plainToken,ServerI18n.t("firetokenToastCopied"))}),_.stopPoll||(_.stopPoll=window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:p,tick:B}))}document.addEventListener("admin-route-mount",({detail:m})=>{m.route==="system"&&m.leaf==="firetoken"&&S()})})()});var Yt=we(()=>{(function(){"use strict";let c="sec-about-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(S){return String(S).replace(/[&<>"']/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]})},p="Danmu Fire",_="https://github.com/guan4tou2/danmu-desktop",F=[{v:"5.3.1",d:"2026-05-20",tag:"current",notes:[{t:"fix",l:"Portable-only \u767C\u4F48\u6253\u5305 \xB7 Windows \u53EA\u51FA portable x64 \xB7 macOS \u53EA\u51FA arm64 ZIP \xB7 \u505C\u7528 NSIS/DMG"},{t:"fix",l:"Release notes \u8A3B\u660E portable-only \u653F\u7B56\u8207 macOS ad-hoc \u7C3D\u7AE0 / \u672A\u516C\u8B49\u9650\u5236"}]},{v:"5.3.0",d:"2026-05-20",tag:"",notes:[{t:"feat",l:"Desktop \u986F\u793A\u5BA2\u6236\u7AEF\u5B9A\u6848 \xB7 \u5C0D\u9F4A v3 \u8A2D\u8A08 \xB7 \u79FB\u9664\u9000\u5F79 setup-wizard / bridge / debug \u8DEF\u5F91"},{t:"feat",l:"WebSocket runtime \u7D71\u4E00\u81F3 Flask /ws \u8DEF\u7531 \xB7 CI \u79FB\u9664\u820A 4001 \u5047\u8A2D \xB7 Docker smoke \u8986\u84CB"},{t:"fix",l:"\u79FB\u9664 admin \u547D\u4EE4\u9762\u677F debug log fallback \xB7 sidebar IA + regression guard \u9396\u5B9A"},{t:"fix",l:"\u76F8\u4F9D\u4E0B\u9650\u63D0\u5347 idna>=3.15 \xB7 pip-audit \u4FDD\u7559 scoped flask-cors \u5FFD\u7565\u8A3B\u8A18"}]},{v:"5.2.0",d:"2026-05-19",tag:"",notes:[{t:"feat",l:"Danmu Redesign v5 finish \xB7 Batch 12 closes design coverage 22/28 \u2192 28/28"},{t:"feat",l:"BE audience module \xB7 risk score \xB7 flag / kick / unkick \xB7 /admin/audience/*"},{t:"feat",l:"BE backup pack \xB7 .tar.gz export / dry-run / atomic apply \xB7 /admin/backup/*"},{t:"feat",l:"Help Drawer v5 \xB7 360 px route-aware tips + shortcuts + glossary + resources"},{t:"feat",l:"Webhook event vocab 3 \u2192 10 \xB7 toggle endpoint \xB7 session/Desktop/plugin emit sites"},{t:"feat",l:"/admin/search filters \xB7 since/until/type/fp/status \xB7 custom date range"},{t:"fix",l:"\u25D0 \u986F\u793A\u8A2D\u5B9A retired \xB7 merged into viewer 4-tab (page/fields/defaults/limits)"}]},{v:"5.1.0",d:"2026-05-18",tag:"",notes:[{t:"feat",l:"Polestar pivot \xB7 #/broadcast \u2192 #/overlay \xB7 Desktop on/off \u5225\u540D \xB7 4-state UI (off/on/paused/ended)"},{t:"feat",l:"Brief 0518 \u7CFB\u5217 \xB7 replay annotations \xB7 time-bound bans \xB7 sessions bucket \xB7 \u591A\u984C polls + \u5716\u7247 \xB7 fonts subset"},{t:"feat",l:"Moderation 6 sub-tabs \xB7 \u5BE9\u6838\u4F47\u5217 / \u5C01\u7981 / \u9ED1\u540D\u55AE / \u654F\u611F\u5B57 / \u901F\u7387 / \u6307\u7D0B"},{t:"feat",l:"Viewer mobile hamburger sheet \xB7 \u684C\u6A5F \u263C/\u25D0/\u263E theme chip \xB7 \u66B1\u7A31\u6D6E\u52D5 popover"},{t:"feat",l:"P0-0 IA migration \xB7 sidebar 8-area flat \u2192 5-section grouped (\u7E3D\u89BD/\u4E92\u52D5/\u5BE9\u6838/\u8A2D\u5B9A/\u6574\u5408)"}]},{v:"5.0.0",d:"2026-04-25",tag:"",notes:[{t:"feat",l:"Design v2 retrofit \xB7 22 commit sprint \xB7 \u6574\u5957 admin shell + 10 \u500B page \u91CD\u69CB"},{t:"feat",l:"\u2318K \u547D\u4EE4\u9762\u677F \xB7 effects 8-card live preview \xB7 Edge state pages"},{t:"feat",l:"Slido extension v0.2.0 + Fire Token shared bearer + Audit timeline"},{t:"feat",l:"Sidebar \u6574\u4F75 \xB7 20 \u2192 17 row \xB7 history/viewer-config \u52A0 2-tab strip"}]},{v:"4.8.7",d:"2026-04-22",tag:"",notes:[{t:"feat",l:"Design tokens (shared/tokens.css) \xB7 type scale \xB7 4px spacing grid"},{t:"feat",l:"Effects .dme \u71B1\u63D2\u62D4 \xB7 8 \u500B\u5167\u5EFA\u6548\u679C \xB7 5 \u79D2\u6383\u76EE\u9304"},{t:"fix",l:"WebKit slider track \u986F\u793A cyan progress"}]},{v:"4.8.0",d:"2026-04-18",tag:"",notes:[{t:"feat",l:"WS Token live-state auth \xB7 \u6301\u4E45\u5316 + chmod 0o600"},{t:"feat",l:"ProxyFix wrapper \xB7 X-Forwarded-For \u4FE1\u4EFB"},{t:"fix",l:"graceful-degradation on unwritable disk"}]},{v:"4.6.0",d:"2026-04-19",tag:"",notes:[{t:"feat",l:"Electron build \xB7 macOS / Windows / Ubuntu \xB7 6 binaries"},{t:"feat",l:"auto-update flow \xB7 GitHub Release manifest"},{t:"feat",l:"skip-link \xB7 WCAG \xB7 prefers-reduced-motion"}]}],B=[{n:"Flask",v:"3.x",l:"BSD-3"},{n:"Electron",v:"32.x",l:"MIT"},{n:"Tailwind CSS",v:"3.x",l:"MIT"},{n:"Playwright",v:"1.x",l:"Apache-2.0"},{n:"Werkzeug",v:"3.x",l:"BSD-3"},{n:"websockets",v:"12.x",l:"BSD-3"},{n:"marshmallow",v:"3.x",l:"MIT"}],M="danmu.about.lastUpdateCheck",T={serverStartedAt:0,serverTime:0,appVersion:"\u2014",latestVersion:null,lastCheckedAt:0,isLatest:null};function P(){return`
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
            ${F.slice(0,4).map(S=>`
              <div class="admin-about-cl-entry" data-about-changelog-item>
                <div class="admin-about-cl-head">
                  <span class="ver">v${v(S.v)}</span>
                  ${S.tag==="current"?'<span class="cur">'+ServerI18n.t("aboutCurrentVersion")+"</span>":""}
                  <span class="date">${v(S.d)}</span>
                </div>
                <div class="admin-about-cl-notes">
                  ${S.notes.slice(0,3).map(m=>`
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
              ${B.slice(0,6).map(S=>`
                <div class="admin-about-oss-row">
                  <span class="n">${v(S.n)}</span>
                  <span class="v">${v(S.v)}</span>
                  <span class="l">${v(S.l)}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </div>`}function D(S){if(!S||S<0)return"\u2014";let m=Math.floor(S/86400),l=Math.floor(S%86400/3600),w=Math.floor(S%3600/60);return m>0?`${m}d ${l}h`:l>0?`${l}h ${w}m`:`${w}m`}function E(){let S=document.querySelector("[data-about-tag]"),m=document.querySelector("[data-about-build]"),l=document.querySelector("[data-about-uptime]"),w=document.querySelector("[data-about-update]"),d=document.querySelector("[data-about-checked]"),i=document.querySelector("[data-about-env]"),a=document.querySelector("[data-about-ws-path]");if(S&&(S.textContent=`v${T.appVersion}`),m){let s=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production";m.textContent=`BUILD \xB7 ${s} \xB7 stable channel`,i&&(i.textContent=s)}if(l){let s=T.serverStartedAt?T.serverTime-T.serverStartedAt:0;l.textContent=D(s)}if(w&&(T.isLatest===!0?w.textContent=ServerI18n.t("aboutIsLatestYes"):T.isLatest===!1?w.textContent=ServerI18n.t("aboutHasNewVersion",{v:T.latestVersion||""}):w.textContent="\u2014",w.style.color=T.isLatest===!0?"var(--hud-lime)":T.isLatest===!1?"var(--hud-amber)":""),d&&(d.textContent=T.lastCheckedAt?ServerI18n.t("aboutCheckedAgo",{t:y(T.lastCheckedAt)}):ServerI18n.t("aboutNeverChecked")),a){let s=window.DANMU_CONFIG||{};a.textContent=s.wsPath||"/ws"}}function y(S){let m=Number(S)||0;if(!m)return"\u2014";let l=String(m).length>12?m:m*1e3,w=(Date.now()-l)/1e3;return w<60?ServerI18n.t("aboutDeltaSec",{n:Math.floor(w)}):w<3600?ServerI18n.t("aboutDeltaMin",{n:Math.floor(w/60)}):w<86400?ServerI18n.t("aboutDeltaHour",{n:Math.floor(w/3600)}):ServerI18n.t("aboutDeltaDay",{n:Math.floor(w/86400)})}function g(S,m){let l=a=>String(a||"").replace(/^v/i,"").split("-")[0].split(".").map(function(s){return parseInt(s,10)||0}),w=l(S),d=l(m),i=Math.max(w.length,d.length);for(let a=0;a<i;a++){let s=w[a]||0,r=d[a]||0;if(s>r)return!0;if(s<r)return!1}return!1}async function R({silent:S}={}){S||window.showToast&&window.showToast(ServerI18n.t("aboutToastChecking"),!0);try{let m=await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(!m.ok)throw new Error("HTTP "+m.status);let w=((await m.json()).tag_name||"").replace(/^v/i,"");T.latestVersion=w,T.lastCheckedAt=Date.now(),T.isLatest=!g(w,T.appVersion);try{localStorage.setItem(M,JSON.stringify({ts:T.lastCheckedAt,latest:w,isLatest:T.isLatest}))}catch{}E(),S||window.showToast&&window.showToast(T.isLatest?ServerI18n.t("aboutToastLatest",{v:T.appVersion}):ServerI18n.t("aboutToastNewVersion",{tag:w}),!0)}catch(m){S||window.showToast&&window.showToast(ServerI18n.t("aboutToastCheckFailed",{msg:m.message||""}),!1)}}function $(){try{let S=localStorage.getItem(M);if(!S)return;let m=JSON.parse(S);T.latestVersion=m.latest,T.lastCheckedAt=Number(m.ts)||0,T.isLatest=!!m.isLatest}catch{}}async function A(){try{let S=await fetch("/admin/metrics",{credentials:"same-origin"});if(!S.ok)return;let m=await S.json();T.serverStartedAt=Number(m.server_started_at)||0,T.serverTime=Number(m.server_time)||Date.now()/1e3,E()}catch{}}function x(){let S=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",m=T.serverStartedAt?T.serverTime-T.serverStartedAt:0,l=(navigator.userAgent||"").slice(0,200),w=[`${p} v${T.appVersion}`,`Channel: ${S}`,`Uptime: ${D(m)}`,`User-Agent: ${l}`,`URL: ${location.origin}`].join(`
`);window.AdminUtils.copyText(w,ServerI18n.t("aboutToastCopied"))}function q(){let S=document.getElementById("settings-grid");if(!S||document.getElementById(c))return;S.insertAdjacentHTML("beforeend",P()),T.appVersion=window.DANMU_CONFIG&&(window.DANMU_CONFIG.appVersion||window.DANMU_CONFIG.app_version)||"\u2014",$(),E();let m=document.getElementById(c);m&&m.addEventListener("click",function(l){let w=l.target.closest("[data-about-action]");if(!w)return;let d=w.dataset.aboutAction;d==="copy"?x():d==="check-update"?R({silent:!1}):d==="setup-wizard"?window.AdminSetupWizard&&typeof window.AdminSetupWizard.open=="function"&&window.AdminSetupWizard.open():d==="onboarding"&&window.AdminOnboarding&&typeof window.AdminOnboarding.start=="function"&&(window.AdminOnboarding.reset(),window.AdminOnboarding.start())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",q),q(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:A}))})})()});var Qt=we(()=>{(function(){"use strict";let c="admin-setup-wizard-root",v="danmu.setupWizard.completed",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(o){return String(o).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},_=[{id:"server",labelKey:"setupWizardStepServer"},{id:"theme",labelKey:"setupWizardStepTheme"},{id:"moderation",labelKey:"setupWizardStepModeration"},{id:"done",labelKey:"setupWizardStepDone"}],F=[{name:"default",labelKey:"setupWizardThemeDefaultLabel",descriptionKey:"setupWizardThemeDefaultDesc",colors:["#7dd3fc","#e2e8f0","#fbbf24","#86efac"]},{name:"neon",labelKey:"setupWizardThemeNeonLabel",descriptionKey:"setupWizardThemeNeonDesc",colors:["#38bdf8","#fbbf24","#86efac","#f87171"]},{name:"retro",labelKey:"setupWizardThemeRetroLabel",descriptionKey:"setupWizardThemeRetroDesc",colors:["#f97316","#facc15","#fb7185","#60a5fa"]},{name:"cinema",labelKey:"setupWizardThemeCinemaLabel",descriptionKey:"setupWizardThemeCinemaDesc",colors:["#f5d08a","#fef3c7","#94a3b8","#e5e7eb"]}];function B(o){return o?o.label?o.label:o.labelKey?ServerI18n.t(o.labelKey):o.name||o.id||"\u2014":"\u2014"}function M(o){return o?o.descriptionKey?ServerI18n.t(o.descriptionKey):o.description||"":""}let T={open:!1,step:0,themes:F.slice(),activeTheme:F[0].name,selectedTheme:F[0].name,publicUrl:"",publicUrlWarning:"",moderationRules:[{id:"ratelimit",labelKey:"setupWizardModRateLimitLabel",descKey:"setupWizardModRateLimitDesc",route:"moderation/ratelimit"},{id:"words",labelKey:"setupWizardModSensitiveLabel",descKey:"setupWizardModSensitiveDesc",route:"moderation/blacklist"},{id:"bans",labelKey:"setupWizardModFingerprintLabel",descKey:"setupWizardModFingerprintDesc",route:"moderation/bans"}],readiness:null};function P(){T.publicUrl||(T.publicUrl=window.location.origin+"/"),fetch("/admin/qr/public",{credentials:"same-origin"}).then(o=>o.ok?o.json():null).then(o=>{if(!o||!o.url)return;let e=o.url+"/",t="";o.source==="unavailable"&&(t=o.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:o.blocked_host}):ServerI18n.t("joinUrlLocalOnly")),!(e===T.publicUrl&&t===T.publicUrlWarning)&&(T.publicUrl=e,T.publicUrlWarning=t,T.open&&$())}).catch(()=>{})}function D(){let o=(window.location.hash.match(/^#\/(\w[\w-]*)/)||[])[1]||"";o==="setup"&&!T.open?y():o!=="setup"&&T.open&&g({silent:!0})}let E;function y(){T.open||(E=document.activeElement),T.open=!0,T.step=0,P(),document.body.dataset.setupWizardOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",R()),d()),a(),x(),$(),document.querySelector(".admin-setup-close")?.focus({preventScroll:!0})}function g(o){let e=o&&o.silent;T.open=!1,document.body.dataset.setupWizardOpen="";let t=document.getElementById(c);if(t&&t.remove(),E?.isConnected&&E.focus({preventScroll:!0}),E=null,!e&&window.location.hash==="#/setup"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function R(){return`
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
      </div>`}function $(){let o=document.getElementById(c);if(!o)return;o.querySelectorAll(".admin-setup-step").forEach(function(L,O){L.classList.toggle("is-done",O<T.step),L.classList.toggle("is-active",O===T.step),O===T.step?L.setAttribute("aria-current","step"):L.removeAttribute("aria-current")}),o.querySelectorAll(".admin-setup-step-sep").forEach(function(L,O){L.classList.toggle("is-done",O<T.step)});let e=o.querySelector("[data-setup-meta]");e&&(e.textContent=ServerI18n.t("setupWizardStepMeta",{current:T.step+1,total:_.length}));let t=o.querySelector('[data-setup-action="prev"]');t&&(t.disabled=T.step===0);let n=o.querySelector('[data-setup-action="next"]');if(n){let L=_[T.step].id;n.textContent=ServerI18n.t("setupWizardNext")}let f=o.querySelector("[data-setup-foot]");f&&(f.hidden=_[T.step].id==="done");let I=o.querySelector("[data-setup-content]");if(!I)return;let C=_[T.step].id,b=I.contains(document.activeElement)&&document.activeElement.matches("[data-setup-theme]");C==="server"?I.innerHTML=A():C==="moderation"?I.innerHTML=q():C==="theme"?I.innerHTML=l():I.innerHTML=w(),i(C),b&&I.querySelector("[data-setup-theme].is-selected")?.focus({preventScroll:!0}),C==="done"&&I.querySelector("[data-setup-complete-cta]")?.focus()}function A(){let o=T.readiness,e=o?Number(o.overlay_count)||0:null,t=e!==null&&e>0,f=[{ok:!T.publicUrlWarning,title:ServerI18n.t("setupWizardReadyServer"),value:T.publicUrlWarning||T.publicUrl},{ok:t,unknown:e===null,title:ServerI18n.t("setupWizardReadyDisplay"),value:t?ServerI18n.t("setupWizardReadyDisplayOk",{n:e}):ServerI18n.t("setupWizardReadyDisplayNone"),goto:"#/overlay"},{ok:!!(T.activeTheme||T.selectedTheme),title:ServerI18n.t("setupWizardReadyTheme"),value:B(T.themes.filter(function(I){return(I.name||I.id)===(T.selectedTheme||T.activeTheme)})[0]||T.themes[0])},{ok:!1,title:ServerI18n.t("setupWizardReadyViewerTest"),value:ServerI18n.t("setupWizardReadyViewerTestDesc"),goto:"#/viewer"}].map(function(I){let C=I.unknown?"is-unknown":I.ok?"is-done":"is-pending",b=I.unknown?"?":I.ok?"\u2713":"!",L='<span class="admin-setup-ready-title">'+p(I.title)+'</span><span class="admin-setup-ready-value">'+p(I.value||"")+"</span>",O=I.goto?'<a class="admin-setup-ready-go" href="'+I.goto+'" data-setup-goto="'+I.goto+'">'+p(ServerI18n.t("setupWizardModGo"))+'<span aria-hidden="true">\u203A</span></a>':"";return'<div class="admin-setup-ready-row '+C+'"><span class="admin-setup-ready-mark" aria-hidden="true">'+b+"</span>"+L+O+"</div>"}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${p(ServerI18n.t("setupWizardStepServer"))}</h2>
        <p class="admin-setup-step-desc">${p(ServerI18n.t("setupWizardServerDesc"))}</p>
        <div class="admin-setup-ready-list">${f}</div>
      </div>`}async function x(){try{let o=await fetch("/overlay_status",{credentials:"same-origin"});if(!o.ok)throw new Error("HTTP "+o.status);let e=await o.json();T.readiness={overlay_count:Number(e.overlay_count)||0,mode:e.mode||""}}catch{T.readiness=null}T.open&&_[T.step].id==="server"&&$()}function q(){let o=T.moderationRules.map(function(e){return`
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
      </div>`}let S=["default","neon","retro","cinema"];function m(){let o={};return(T.themes||[]).forEach(function(e){o[e.name||e.id]=e}),S.map(function(e){let t=F.filter(function(f){return f.name===e})[0],n=o[e];return t?{name:e,label:n&&n.label,labelKey:t.labelKey,descriptionKey:t.descriptionKey,colors:t.colors}:n}).filter(Boolean)}function l(){let o=m();return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardThemeStepTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardThemeDesc")}</p>
        <div class="admin-setup-theme-grid">
          ${o.map(function(e){let t=e.name||e.id||"",n=(T.selectedTheme||T.activeTheme)===t,f=(e.colors||[]).slice(0,4);return`
              <button type="button" class="admin-setup-theme-card${n?" is-selected":""}" aria-pressed="${n}" data-setup-theme="${p(t)}">
                ${n?'<span class="admin-setup-theme-check">\u2713</span>':""}
                <div class="admin-setup-theme-swatch">
                  ${f.map(function(I,C){let b=["+1",ServerI18n.t("setupWizardThemeSwatchLaugh"),"\u{1F525}","\u2728"];return`<span class="admin-setup-theme-swatch-token" style="color:${p(I)};font-size:${10+C*2}px;text-shadow:0 0 6px ${p(I)}66;">${b[C]||"\xB7"}</span>`}).join("")}
                </div>
                <div class="admin-setup-theme-name">${p(B(e))}</div>
                <div class="admin-setup-theme-sub">${p(M(e))}</div>
              </button>`}).join("")}
        </div>
      </div>`}function w(){let o=(function(){for(let e=0;e<T.themes.length;e+=1){let t=T.themes[e];if((t.name||t.id)===(T.selectedTheme||T.activeTheme))return B(t)}return T.selectedTheme||T.activeTheme||"\u2014"})();return`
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
      </div>`}function d(){let o=document.getElementById(c);o&&(o.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),g();return}if(e.key!=="Tab")return;let t=[...o.querySelectorAll("button:enabled, a[href], input:enabled, select:enabled")].filter(I=>I.getClientRects().length&&I.tabIndex>=0),n=t[0],f=t[t.length-1];(e.shiftKey&&e.target===n||!e.shiftKey&&e.target===f)&&(e.preventDefault(),(e.shiftKey?f:n).focus())}),o.addEventListener("click",function(e){if(e.target===o){g();return}let t=e.target.closest("[data-setup-action]");if(t){if(t.dataset.setupAction==="close"){g();return}if(t.dataset.setupAction==="prev"&&T.step>0){T.step-=1,$();return}t.dataset.setupAction==="next"&&r()}}))}function i(o){let e=document.getElementById(c);if(e){if(o==="moderation"||o==="done"||o==="server"){if(e.querySelectorAll("[data-setup-goto]").forEach(function(t){t.addEventListener("click",function(){g();let n=t.dataset.setupGoto;n&&(window.location.hash=n)})}),o==="done"){let t=e.querySelector("[data-setup-complete-cta]");t&&t.addEventListener("click",u)}return}if(o==="theme"){e.querySelectorAll("[data-setup-theme]").forEach(function(t){t.addEventListener("click",function(){T.selectedTheme=t.dataset.setupTheme||T.selectedTheme,$()})});return}}}async function a(){try{let o=await fetch("/admin/themes",{credentials:"same-origin"});if(!o.ok)return;let e=await o.json(),t=Array.isArray(e.themes)?e.themes:[];if(!t.length)return;T.themes=t.map(function(n){return{name:n.name||n.id||"",label:n.label||n.display_name||n.name||"",description:n.description||"",colors:n.preview_colors||n.colors||n.palette||F[0].colors}}),T.activeTheme=e.active||T.themes[0]&&T.themes[0].name||T.activeTheme,T.selectedTheme||(T.selectedTheme=T.activeTheme),T.open&&_[T.step].id==="theme"&&$()}catch{}}async function s(){if(!T.selectedTheme||T.selectedTheme===T.activeTheme)return!0;try{let o=await window.csrfFetch("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:T.selectedTheme})});if(!o.ok)throw new Error("HTTP "+o.status);return T.activeTheme=T.selectedTheme,window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplied"),!0),!0}catch{return window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplyFailed"),!1),!1}}async function r(){if(!(_[T.step].id==="theme"&&!await s())){if(T.step<_.length-1){T.step+=1,$();return}u()}}function u(){try{localStorage.setItem(v,"1")}catch{}window.showToast&&window.showToast(ServerI18n.t("setupWizardToastComplete"),!0),g()}window.AdminSetupWizard={open:function(){try{history.replaceState(null,"","#/setup")}catch{}y()},close:function(){g()},isCompleted:function(){try{return!!localStorage.getItem(v)}catch{return!1}},__setCapabilityForTest:function(){}};function h(){window.addEventListener("hashchange",D),D()}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&h()})})()});var Xt=we(()=>{(function(){"use strict";let c="sec-poll-deepdive-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function($){return String($).replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})},p=null;function _(){return`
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
      </div>`}function F($){if($.innerHTML="",!window.AdminEmpty){$.innerHTML='<div class="admin-pdd-loading">'+ServerI18n.t("pollDeepdiveEmptyTitle")+"</div>";return}let A=window.AdminEmpty.renderCustom({icon:"\u25CC",title:ServerI18n.t("pollDeepdiveEmptyTitle"),desc:ServerI18n.t("pollDeepdiveEmptyDesc"),actionLabel:ServerI18n.t("pollDeepdiveEmptyActionLabel"),action:()=>{location.hash="#/polls"}});A.classList.add("lg:col-span-2"),A.dataset.emptyKind="poll-deepdive",$.appendChild(A)}let B=["var(--color-ink-success)","var(--color-ink-accent)","var(--color-ink-warning)","var(--color-danger)"];function M($){return $?new Date($*1e3).toLocaleTimeString(window.ServerI18n&&ServerI18n.dateLocale&&ServerI18n.dateLocale()||void 0,{hour:"2-digit",minute:"2-digit"}):""}function T($){if(!$||$.length<2)return"";let A=Math.max.apply(null,$.map(function(l){return l.n}).concat([1])),x=100,q=32,S=x/($.length-1),m=$.map(function(l,w){let d=(w*S).toFixed(2),i=(q-l.n/A*(q-2)-1).toFixed(2);return d+","+i});return'<svg class="admin-pdd-timeline-svg" viewBox="0 0 '+x+" "+q+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+m.join(" ")+'" /></svg>'}function P($){let A=$.state||($.active?"active":"ended"),x=$.question||"\u2014",q=Array.isArray($.options)?$.options:[],S=function(o){return Number(o.votes!=null?o.votes:o.count)||0},m=q.reduce(function(o,e){return o+S(e)},0),l=A==="active"?ServerI18n.t("pollDeepdiveStateActive"):ServerI18n.t("pollDeepdiveStateEnded",{time:M($.ended_at)}),w=(function(){let o=Number($.started_at)||0;if(!o)return"\u2014";let e=A==="active"?Date.now()/1e3:Number($.ended_at)||o,t=Math.max(0,Math.floor(e-o));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")})(),d=Number(window._lastOverlayCount)||0,i=d>0?Math.round(m/d*100)+"%":"\u2014",a=d>0?ServerI18n.t("pollDeepdiveParticipationSub",{total:m,audience:d}):ServerI18n.t("pollDeepdiveParticipationUnknown"),s=(function(){let o=Array.isArray($.questions)?$.questions:[],e=0;for(let t of o)e+=Number(t.duplicate_attempts)||0;return o.length||(e=Number($.duplicate_attempts)||0),e})(),r=q.map(function(o,e){let t=S(o),n=m>0?t/m*100:0,f=B[e%B.length];return`
        <div class="admin-pdd-row">
          <div class="admin-pdd-row-head">
            <span class="lbl">${v(o.label||o.text||o.key||ServerI18n.t("pollDeepdiveOptionFallbackLabel",{n:e+1}))}</span>
            <span class="votes">${t} \xB7 ${n.toFixed(0)}%</span>
          </div>
          <div class="admin-pdd-row-bar">
            <div class="admin-pdd-row-fill" style="width:${n.toFixed(2)}%;background:${f}"></div>
          </div>
        </div>`}).join(""),u=Array.isArray($.vote_timeline)?$.vote_timeline:[],h=u.length>=2?T(u):'<div class="admin-pdd-timeline-empty">'+ServerI18n.t("pollDeepdiveTimelineTooShort")+"</div>";return`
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
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuplicates")}</div><div class="v">${s}</div><div class="sub">${ServerI18n.t("pollDeepdiveKpiDuplicatesSub")}</div></div>
        </div>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecDistribution")}</div>
          <div class="admin-pdd-rows">
            ${q.length?r:'<div class="admin-pdd-empty-rows">'+ServerI18n.t("pollDeepdiveNoOptions")+"</div>"}
          </div>
        </article>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecTimeline")}</div>
          <div class="admin-pdd-timeline">${h}</div>
        </article>
      </div>`}function D(){let $=document.querySelector("[data-pdd-grid]");if($){if(!p||!p.poll_id){F($);return}$.innerHTML=P(p)}}async function E(){try{let $=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!$.ok)return;p=await $.json(),D()}catch{}}function y(){if(!p||!Array.isArray(p.options)){window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastNoData"),!1);return}let $=[["option_label","votes","percentage"]],A=p.options.reduce(function(l,w){return l+(Number(w.votes!=null?w.votes:w.count)||0)},0);p.options.forEach(function(l,w){let d=Number(l.votes!=null?l.votes:l.count)||0,i=A>0?(d/A*100).toFixed(2):"0.00";$.push([l.label||"option_"+(w+1),d,i])});let x=$.map(function(l){return l.map(window.AdminUtils.csvCell).join(",")}).join(`
`),q=new Blob([x],{type:"text/csv;charset=utf-8"}),S=URL.createObjectURL(q),m=document.createElement("a");m.href=S,m.download="poll-"+(p.poll_id||"current")+".csv",document.body.appendChild(m),m.click(),document.body.removeChild(m),setTimeout(function(){URL.revokeObjectURL(S)},1e3),window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastCsvExported"),!0)}async function g(){try{let $=await window.csrfFetch("/admin/poll/broadcast",{method:"POST"});if(!$.ok)throw new Error("HTTP "+$.status);window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushDone"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushFailed"),!1)}}function R(){let $=document.getElementById("settings-grid");if(!$||document.getElementById(c))return;$.insertAdjacentHTML("beforeend",_());let A=document.getElementById(c);A&&A.addEventListener("click",function(x){let q=x.target.closest("[data-pdd-action]");q&&(q.dataset.pddAction==="export-csv"?y():q.dataset.pddAction==="push"&&g())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",R),R(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:5e3,tick:E}))})})()});var Zt=we(()=>{(function(){"use strict";let c="admin-message-drawer-root",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},_={open:!1,entry:null,fingerprintRecord:null,sameFpEntries:[]},F=null;function B(a){let s=a.detail&&a.detail.entry;s&&(_.open||(F=document.activeElement),_.entry=s,M(),s.data&&s.data.fingerprint&&E(s.data.fingerprint),y(s))}function M(){_.open=!0,document.body.dataset.messageDrawerOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",g()),R()),$();let a=document.querySelector("#"+c+" .admin-msgd-v4__close")||document.querySelector("#"+c+" button");if(a)try{a.focus({preventScroll:!0})}catch{}}function T(){_.open=!1,document.body.dataset.messageDrawerOpen="";let a=document.getElementById(c);if(a&&a.remove(),F&&typeof F.focus=="function"&&document.contains(F))try{F.focus({preventScroll:!0})}catch{}F=null}function P(a){if(!_.open)return;if(a.key==="Escape"){T();return}let s=document.activeElement,r=s?(s.tagName||"").toLowerCase():"";if(!(s&&(s.isContentEditable||r==="input"||r==="textarea"||r==="select"))){if(a.key==="ArrowLeft"||a.key==="k"){D(-1),a.preventDefault();return}if(a.key==="ArrowRight"||a.key==="j"){D(1),a.preventDefault();return}}}function D(a){if(!_.entry)return;let s=[];if(window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(s=window.AdminLiveFeed.getEntries()),!s.length)return;let r=s.findIndex(function(o){return o.id===_.entry.id});if(r<0)return;let u=r+-a;if(u<0||u>=s.length){window.showToast&&window.showToast(a<0?ServerI18n.t("msgDrawerNavAtNewest"):ServerI18n.t("msgDrawerNavAtOldest"),!1);return}let h=s[u];_.entry=h,_.fingerprintRecord=null,y(h),$(),h.data&&h.data.fingerprint&&E(h.data.fingerprint)}async function E(a){try{let s=await fetch("/admin/fingerprints?limit=500",{credentials:"same-origin"});if(!s.ok)return;let r=await s.json(),h=(Array.isArray(r.records)?r.records:[]).find(function(o){return o.fingerprint===a});_.fingerprintRecord=h||null,$()}catch{}}function y(a){let s=a.data&&a.data.fingerprint;if(!s){_.sameFpEntries=[];return}let r=[];window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(r=window.AdminLiveFeed.getEntries()),_.sameFpEntries=r.filter(function(u){return(u.data&&u.data.fingerprint||u.fingerprint||"")===s}).slice(0,8)}function g(){return`
      <div id="${c}" class="admin-msgd-overlay" role="dialog" aria-modal="true" aria-labelledby="msgd-title">
        <div class="admin-msgd-backdrop" data-msgd-action="close"></div>
        <aside class="admin-msgd-drawer" data-msgd-body></aside>
      </div>`}function R(){let a=document.getElementById(c);a&&a.addEventListener("click",function(s){let r=s.target.closest("[data-msgd-action]");if(!r)return;s.stopPropagation();let u=r.dataset.msgdAction;u==="close"?T():u==="ban-fp"?m():u==="ban-fp-quick"?S():u==="recall-msg"?w():u==="blacklist-kw"?d():u==="reply"?i():u==="prev"?D(-1):u==="next"&&D(1)})}function $(){let a=document.getElementById(c);if(!a)return;let s=a.querySelector("[data-msgd-body]");s&&(s.innerHTML=A())}function A(){let a=_.entry;if(!a)return`<div class="admin-msgd-empty">${ServerI18n.t("msgDrawerEmptyState")}</div>`;let s=a.data||{},r=s.fingerprint||"\u2014",u=r==="\u2014"?"\u2014":r.slice(0,8),h=r==="\u2014"?"\u2014":r.slice(0,12),o=a.ts?x(a.ts):"\u2014",e=s.nickname||ServerI18n.t("msgDrawerAnonymous"),t=_.fingerprintRecord||{},n=Number(t.message_count)||0,f=Number(t.violation_count)||0,I=_.sameFpEntries||[],C=I.length?Math.round(I.reduce((L,O)=>L+((O.data||O).text||"").length,0)/I.length):(s.text||"").length,b=0;for(let L=0;L<r.length;L++)b=b*31+r.charCodeAt(L)&65535;return b=b%360,`
      <header class="admin-msgd-v4__topbar">
        <span class="admin-msgd-v4__spacer"></span>
        <button type="button" class="admin-msgd-v4__close" data-msgd-action="close" title="${ServerI18n.t("msgDrawerCloseTitle")}">${window.AdminUtils.closeIcon}</button>
      </header>

      <div class="admin-msgd-v4__header">
        <span class="admin-msgd-v4__avatar" style="background: oklch(0.65 0.18 ${b})">${p((e||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-msgd-v4__id">
          <div class="admin-msgd-v4__nick">@${p(e)}</div>
          <div class="admin-msgd-v4__fp">fp:${p(h)}</div>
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
          <div><div class="k">${ServerI18n.t("msgDrawerStatTotalMessages")}</div><div class="v">${n||I.length}</div></div>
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
          <button type="button" class="admin-msgd-v4__modbtn is-ban" data-msgd-action="ban-fp" ${r==="\u2014"?"disabled":""}>${p(ServerI18n.t("msgdBanFpBtn"))}</button>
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
    `}function x(a){try{let s=new Date(a),r=String(s.getHours()).padStart(2,"0"),u=String(s.getMinutes()).padStart(2,"0"),h=String(s.getSeconds()).padStart(2,"0");return r+":"+u+":"+h}catch{return"\u2014"}}function q(a){let s;if(typeof a=="number")s=a*1e3;else if(typeof a=="string")s=new Date(a).getTime();else return"\u2014";if(!s)return"\u2014";let r=(Date.now()-s)/1e3;return r<60?ServerI18n.t("msgDrawerSecAgo",{n:Math.floor(r)}):r<3600?ServerI18n.t("msgDrawerMinAgo",{n:Math.floor(r/60)}):r<86400?ServerI18n.t("msgDrawerHourAgo",{n:Math.floor(r/3600)}):ServerI18n.t("msgDrawerDayAgo",{n:Math.floor(r/86400)})}async function S(a,s,r){let u=_.entry&&_.entry.data&&_.entry.data.fingerprint;if(!u)return;let h=parseInt(s||0,10)||0,o=await window.AdminModeration.applyFingerprintBan(u,{seconds:h,reason:a});if(!o.ok){window.showToast&&window.showToast(ServerI18n.t("msgDrawerBanFailed",{msg:o.error||""}),!1);return}let e=r||(h>0?ServerI18n.t("msgDrawerSecondsLabel",{n:h}):ServerI18n.t("msgDrawerPermanent"));window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:u.slice(0,8),label:e}),!0),T()}async function m(){let a=_.entry&&_.entry.data||{},s=a.fingerprint||"\u2014";if(s==="\u2014")return;let r=await window.AdminModeration.chooseFingerprintBan({fp:s,nick:a.nickname||ServerI18n.t("msgDrawerAnonymous"),meta:"IP \xB7 "+(a.ip||"\u2014")+" \xB7 "+(a.user_agent||a.ua||"\u2014")});if(r)return S(r.reason,r.seconds,r.label)}function l(){}async function w(){let a=_.entry,s=a&&a.data&&a.data.message_id;if(!s)return;if(!(await window.AdminModeration.recall(s)).ok){window.showToast&&window.showToast(ServerI18n.t("lfRecallFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("lfRecallDone"),!0),T()}async function d(){let a=_.entry&&_.entry.data&&_.entry.data.text;if(!a)return;await window.AdminModeration.blockKeyword(a)&&T()}async function i(){let a=document.querySelector("[data-msgd-reply]"),s=a?a.value.trim():"";if(s)try{let r=await window.csrfFetch("/admin/broadcast/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:s})});if(!r.ok)throw new Error("HTTP "+r.status);window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplySent"),!0),a&&(a.value="")}catch(r){window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplyFailed",{msg:r.message||""}),!1)}}window.AdminMessageDrawer={open:function(a){document.dispatchEvent(new CustomEvent("admin:message-detail-open",{detail:{entry:a}}))},close:T},document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(document.addEventListener("admin:message-detail-open",B),document.addEventListener("keydown",P))})})()});var en=we(()=>{(function(){"use strict";let c="danmu.notifications.read",v="danmu.notifications.archived",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(o){return String(o).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},_={items:[],refreshTimer:0};function F(o){try{let e=localStorage.getItem(o);if(!e)return new Set;let t=JSON.parse(e);return new Set(Array.isArray(t)?t:[])}catch{return new Set}}function B(o,e){try{localStorage.setItem(o,JSON.stringify(Array.from(e)))}catch{}}function M(o){let e=F(c);e.add(o),B(c,e)}async function T(){let o=[P().catch(function(){return[]}),y().catch(function(){return[]}),g().catch(function(){return[]}),R().catch(function(){return[]})],t=(await Promise.all(o)).flat();t.sort(function(n,f){return(f.ts||0)-(n.ts||0)}),_.items=t,S(),w()&&m()}async function P(){let o=await fetch("/admin/integrations/fire-token/audit",{credentials:"same-origin"});if(!o.ok)return[];let e=await o.json();return(Array.isArray(e.events)?e.events:[]).map(function(n,f){let I=(Number(n.ts)||0)*1e3,C="tok-"+(n.ts||f)+"-"+(n.kind||"x"),b=n.kind||"?",L="info",O=ServerI18n.t("notifTitleFireTokenEvent");if(b==="rotated")L="info",O=ServerI18n.t("notifTitleFireTokenRotated");else if(b==="revoked")L="warn",O=ServerI18n.t("notifTitleFireTokenRevoked");else if(b==="toggled"){let Y=n.meta&&n.meta.enabled;L=Y?"good":"warn",O=ServerI18n.t("notifTitleFireTokenToggled",{state:Y?ServerI18n.t("notifStateEnabled"):ServerI18n.t("notifStateDisabled")})}return{id:C,sev:L,src:"Fire Token",ts:I,title:O,desc:ServerI18n.t("notifDescEventType",{kind:b})+(n.meta?" \xB7 "+JSON.stringify(n.meta):""),raw:n}})}function D(o){let e=typeof o=="string"?o:JSON.stringify(o||""),t=5381;for(let n=0;n<e.length;n++)t=(t<<5)+t+e.charCodeAt(n)>>>0;return t.toString(36)}function E(o,e,t){return o+(e.id?String(e.id):t)}async function y(){let o=await fetch("/admin/filters/events",{credentials:"same-origin"});if(!o.ok)return[];let e=await o.json();return(Array.isArray(e.events)?e.events:[]).map(function(n,f){let I=(Number(n.ts)||0)*1e3,C="flt-"+(n.ts||0)+"-"+(n.seq!=null?"s"+n.seq:(n.action||"x")+"-"+D([n.rule_id,n.text_excerpt])),b=n.action||"match";return{id:C,sev:b==="drop"?"warn":"info",src:"Moderation",ts:I,title:ServerI18n.t("notifTitleFilterHit",{action:b}),desc:ServerI18n.t("notifDescFilterHit",{rule:n.rule_id||"?",text:(n.text_excerpt||"").slice(0,60)}),raw:n}})}async function g(){let o=await fetch("/admin/audit?source=webhooks&limit=100",{credentials:"same-origin"});if(!o.ok)return[];let e=await o.json();return(Array.isArray(e.events)?e.events:[]).map(function(n,f){let I=(Number(n.ts)||0)*1e3,C=String(n.kind||"?");return{id:E("wh-",n,(n.ts||0)+"-"+C+"-"+D([n.actor,n.meta])),sev:C==="unregister"?"warn":"info",src:"Webhooks",ts:I,title:ServerI18n.t("notifTitleWebhookEvent",{kind:C}),desc:ServerI18n.t("notifDescWebhookEvent",{actor:n.actor||"system"})+(n.meta?" \xB7 "+JSON.stringify(n.meta):""),raw:n}})}async function R(){let o=await fetch("/admin/audit?limit=120",{credentials:"same-origin"});if(!o.ok)return[];let e=await o.json(),t=Array.isArray(e.events)?e.events:[],n=new Set(["auth","broadcast","system","session","sessions"]);return t.filter(function(f){return n.has(String(f.source||""))?!(String(f.source)==="auth"&&(f.kind==="login"||f.kind==="logout")):!1}).map(function(f){let I=(Number(f.ts)||0)*1e3,C=String(f.kind||"?"),b=E("sys-",f,(f.ts||0)+"-"+(f.source||"x")+"-"+C+"-"+D([f.actor,f.meta])),L=C==="login_failed"?"warn":"info",O=f.source==="broadcast"&&C==="mode_changed"?f.meta?.to:null;return{id:b,sev:L,src:"System",ts:I,title:O==="live"?ServerI18n.t("uiDisplayEnabled"):O==="standby"?ServerI18n.t("uiDisplayOff"):ServerI18n.t("notifTitleSystemEvent",{kind:C}),desc:ServerI18n.t("notifDescSystemEvent",{source:f.source||"?",actor:f.actor||"system"}),raw:f}})}let $="admin-notif-panel",A={Moderation:{key:"adminNavModeration",hash:"#/moderation"},Webhooks:{key:"adminNavIntegrations",hash:"#/system/webhooks"},"Fire Token":{key:"adminNavIntegrations",hash:"#/system/integrations"},System:{key:"adminNavSystem",hash:"#/events"}};function x(o){let e=A[o];return e?ServerI18n.t(e.key):o}function q(){let o=F(c),e=F(v);return _.items.filter(t=>!o.has(t.id)&&!e.has(t.id))}function S(){let o=document.querySelector("[data-notif-badge]");if(!o)return;let e=q().length;o.textContent=e>99?"99+":String(e),o.hidden=e===0}function m(){let o=document.getElementById($);if(!o)return;let e=o.contains(document.activeElement)?document.activeElement:null,t=q().slice(0,20),n=t.length?t.map(f=>{let I=A[f.src];return'<li class="admin-notif__item" data-sev="'+p(f.sev)+'"><div class="admin-notif__text">'+p(f.title)+'</div><div class="admin-notif__meta">'+p(x(f.src))+" \xB7 "+p(l(f.ts))+"</div>"+(I?'<button type="button" class="admin-notif__action" data-notif-go="'+p(I.hash)+'" data-notif-id="'+p(f.id)+'">'+p(ServerI18n.t("notifViewBtn"))+"</button>":"")+"</li>"}).join(""):'<li class="admin-notif__empty">'+p(ServerI18n.t("notifEmpty"))+"</li>";o.innerHTML='<div class="admin-notif__head"><span class="admin-notif__title">'+p(ServerI18n.t("adminRouteTitle_notifications"))+'</span><button type="button" class="admin-notif__readall" data-notif-readall>'+p(ServerI18n.t("notifMarkAllRead"))+'</button></div><ul class="admin-notif__list">'+n+"</ul>",e&&(Array.from(o.querySelectorAll("[data-notif-id]")).find(I=>I.dataset.notifId===e.dataset.notifId)||o.querySelector("[data-notif-readall]")).focus({preventScroll:!0})}function l(o){if(!o)return"\u2014";let e=(Date.now()-o)/1e3;return e<60?ServerI18n.t("notifTimeSecAgo",{n:Math.floor(e)}):e<3600?ServerI18n.t("notifTimeMinAgo",{n:Math.floor(e/60)}):e<86400?ServerI18n.t("notifTimeHourAgo",{n:Math.floor(e/3600)}):ServerI18n.t("notifTimeDayAgo",{n:Math.floor(e/86400)})}function w(){let o=document.getElementById($);return!!o&&!o.hidden}function d(){let o=document.getElementById($);o&&(m(),o.hidden=!1,document.getElementById("admin-notif-bell")?.setAttribute("aria-expanded","true"),o.querySelector("[data-notif-readall]").focus({preventScroll:!0}),_.refreshTimer||(_.refreshTimer=setInterval(T,3e4)))}function i(){(location.hash||"").replace(/^#\/?/,"").split("/")[0]==="notifications"&&d()}function a(){let o=document.getElementById($),e=document.getElementById("admin-notif-bell");e?.setAttribute("aria-expanded","false"),o?.contains(document.activeElement)&&e?.focus({preventScroll:!0}),o&&(o.hidden=!0),_.refreshTimer&&(clearInterval(_.refreshTimer),_.refreshTimer=0)}function s(){w()?a():d()}function r(){let o=document.querySelector(".admin-dash-topbar-actions");if(!o||document.getElementById("admin-notif-bell"))return;let e=document.createElement("button");if(e.id="admin-notif-bell",e.type="button",e.className="admin-dash-search is-icon-only admin-notif-bell",e.setAttribute("aria-haspopup","dialog"),e.setAttribute("aria-controls",$),e.setAttribute("aria-expanded",String(w())),e.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),e.title=ServerI18n.t("adminRouteTitle_notifications"),e.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10a6.5 6.5 0 0 1 13 0c0 4 2 5 2 7h-17c0-2 2-3 2-7ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1.5"/></svg><span class="admin-notif-bell__badge" data-notif-badge hidden>0</span>',o.insertBefore(e,o.firstChild),!document.getElementById($)){let t=document.createElement("div");t.id=$,t.className="admin-notif",t.setAttribute("role","dialog"),t.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),t.hidden=!0,document.body.appendChild(t)}S(),i()}function u(){document.addEventListener("click",o=>{if(o.target.closest("#admin-notif-bell")){o.preventDefault(),s();return}let e=o.target.closest("[data-notif-go]");if(e){M(e.dataset.notifId),a(),location.hash=e.dataset.notifGo,S();return}if(o.target.closest("[data-notif-readall]")){q().forEach(t=>M(t.id)),m(),S();return}w()&&!o.target.closest("#"+$)&&a()}),document.addEventListener("keydown",o=>{o.key==="Escape"&&w()&&a()}),window.addEventListener("hashchange",i),i()}function h(){r(),T()}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(r).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),u(),h()})})()});var tn=we(()=>{(function(){"use strict";let c="sec-audit-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(d){return String(d).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},p={auth:{label:"Auth"},fire_token:{label:"Fire Token"},broadcast:{label:"Desktop"},moderation:{label:"Moderation"},session:{label:"Session"}},_={events:[],filterActor:"all",filterSeverity:"all"};function F(){return`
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
      </div>`}function B(d){if(!d)return"\u2014";try{let i=new Date(Number(d)*1e3),a=String(i.getHours()).padStart(2,"0"),s=String(i.getMinutes()).padStart(2,"0"),r=String(i.getSeconds()).padStart(2,"0");return`${a}:${s}:${r}`}catch{return"\u2014"}}function M(d){let i=String(d.action||d.kind||"").toLowerCase();return/(block|ban|revoke|delete|kick|reject|drop)/.test(i)?"danger":/(fail|error|timeout|warn|rate|deny|denied|limit)/.test(i)?"warn":"info"}function T(d){return d==="danger"?"var(--hud-crimson, #f87171)":d==="warn"?"var(--hud-amber, #fbbf24)":"var(--color-text-muted, #94a3b8)"}function P(d){return _.filterActor==="all"||String(d.actor||"").toLowerCase()===_.filterActor}function D(d){return _.filterSeverity==="all"||M(d)===_.filterSeverity}function E(){return _.events.filter(function(d){return P(d)&&D(d)})}function y(d){let i=d&&d.meta&&typeof d.meta=="object"?d.meta:{};return i.target||i.keyword||i.fp||i.fingerprint||i.name||i.mode||i.session||i.hook_id||d.target||""}function g(d,i){let a=d!=null,s=i!=null;if(!a&&!s)return"";let r=a?v(JSON.stringify(d)):"",u=s?v(JSON.stringify(i)):"";return a?`<span class="admin-audit-diff"><span class="admin-audit-diff-b">${r}</span> \u2192 <span class="admin-audit-diff-a">${u}</span></span>`:`<span class="admin-audit-diff"><span class="admin-audit-diff-a">${u}</span></span>`}function R(d){let i=d&&d.meta&&typeof d.meta=="object"?d.meta:{},a=[];d.detail&&a.push(`<span>${v(String(d.detail))}</span>`);let s=g(d.before,d.after);s&&a.push(s);let r=Object.assign({},i);if(["target","keyword","fp","fingerprint","name","mode","session","hook_id"].forEach(function(h){delete r[h]}),Object.keys(r).length&&a.push(`<code class="admin-ui-code admin-audit-meta-extra">${v(JSON.stringify(r))}</code>`),!a.length){let h=p[d.source]&&p[d.source].label||d.source||"system";a.push(`<span>${v(String(h))}</span>`)}return a.join(" ")}function $(d){return d==="admin"?"admin-ui-pill admin-audit-row-pill is-admin":d==="system"?"admin-ui-pill admin-audit-row-pill":"admin-ui-pill admin-audit-row-pill is-generic"}function A(){let d=document.querySelector("[data-audit-rows]");if(!d)return;let i=E();if(!i.length){d.innerHTML=`<div class="admin-audit-empty">${ServerI18n.t("auditNoMatch")}</div>`;return}d.innerHTML=i.map(function(a){let s=M(a),r=T(s),u=String(a.actor||"system"),h=y(a);return`
        <div class="admin-ui-timeline-row admin-audit-timeline-row" data-severity="${s}">
          <div class="admin-ui-stamp admin-audit-cell-stamp">
            <span class="admin-ui-time admin-audit-ts">${v(B(a.ts))}</span>
            <span class="admin-ui-dot admin-audit-sev-dot" style="background:${r};box-shadow:0 0 6px ${r}"></span>
          </div>
          <div class="admin-ui-row-body admin-audit-cell-body">
            <div class="admin-ui-row-head admin-audit-row-head">
              <span class="${$(u)}">${v(u)}</span>
              <span class="admin-ui-row-action admin-audit-event-action">${v(String(a.action||a.kind||"\u2014"))}</span>
              ${h?`<span class="admin-ui-target admin-audit-target">\u2192 ${v(String(h))}</span>`:""}
            </div>
            <div class="admin-ui-row-detail admin-audit-row-detail">${R(a)}</div>
          </div>
        </div>`}).join("")}function x(){let d=document.querySelector("[data-audit-summary]");if(!d)return;let i=E().length,a=_.filterActor==="all"?ServerI18n.t("auditAllRoles"):_.filterActor,s=_.filterSeverity==="all"?ServerI18n.t("auditAllLevels"):_.filterSeverity.toUpperCase();d.textContent=ServerI18n.t("auditSummaryLine",{n:i,actor:a,sev:s})}function q(){document.querySelectorAll("[data-audit-actor-filter]").forEach(function(d){d.classList.toggle("is-active",d.dataset.auditActorFilter===_.filterActor)}),document.querySelectorAll("[data-audit-severity-filter]").forEach(function(d){d.classList.toggle("is-active",d.dataset.auditSeverityFilter===_.filterSeverity)})}async function S(){try{let d=await fetch("/admin/audit?limit=200",{credentials:"same-origin"});if(!d.ok)return;let i=await d.json(),a=Array.isArray(i.events)?i.events.slice():[];a.sort(function(s,r){return Number(r.ts||0)-Number(s.ts||0)}),_.events=a,q(),A(),x()}catch{}}function m(){let d=E();if(!d.length){window.showToast&&window.showToast(ServerI18n.t("auditNothingToExport"),!1);return}let i=new Blob([JSON.stringify(d,null,2)],{type:"application/json;charset=utf-8"}),a=URL.createObjectURL(i),s=document.createElement("a");s.href=a,s.download="audit-"+new Date().toISOString().slice(0,10)+".json",document.body.appendChild(s),s.click(),document.body.removeChild(s),setTimeout(function(){URL.revokeObjectURL(a)},1e3),window.showToast&&window.showToast(ServerI18n.t("auditToastExported",{n:d.length}),!0)}function l(){let d=document.getElementById(c);d&&d.addEventListener("click",function(i){let a=i.target.closest("[data-audit-actor-filter]");if(a){_.filterActor=a.dataset.auditActorFilter||"all",q(),A(),x();return}let s=i.target.closest("[data-audit-severity-filter]");if(s){let r=s.dataset.auditSeverityFilter||"all";_.filterSeverity=_.filterSeverity===r?"all":r,q(),A(),x();return}if(i.target.closest("[data-audit-export]")){m();return}i.target.closest("[data-audit-refresh]")&&S()})}function w(){let d=document.getElementById("settings-grid");!d||document.getElementById(c)||(d.insertAdjacentHTML("beforeend",F()),l())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",w),w(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:S}))})})()});var nn=we(()=>{(function(){"use strict";let c="sec-audience-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(e){return String(e).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},p=["#38bdf8","#fbbf24","#86efac","#f87171","#94a3b8","#64748b","#334155","#1e293b"],_=20,F={records:[],filter:"all",shown:_,search:"",sort:"msgs",selectedFp:null,detailMessages:[],detailLoading:!1};function B(e){if(!e)return p[0];let t=0;for(let n=0;n<e.length;n++)t=t*31+e.charCodeAt(n)>>>0;return p[t%p.length]}function M(e){if(!e)return"\u2014";let t=typeof e=="number"?e*1e3:new Date(e).getTime();if(!t)return"\u2014";let n=Math.max(0,(Date.now()-t)/1e3);return n<60?Math.floor(n)+"s":n<3600?Math.floor(n/60)+"m":n<86400?Math.floor(n/3600)+"h":Math.floor(n/86400)+"d"}function T(e){return e==="blocked"||e==="high"?"is-danger":e==="mid"?"is-warn":"is-success"}function P(){return`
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
      </div>`}function D(){let e=F.search.trim().toLowerCase(),t=F.records.slice();return e&&(t=t.filter(function(n){return String(n.nickname||"").toLowerCase().indexOf(e)!==-1||String(n.hash||"").toLowerCase().indexOf(e)!==-1})),t.sort(function(n,f){return F.sort==="last_seen"?(Number(f.last_seen)||0)-(Number(n.last_seen)||0):(Number(f.msgs)||0)-(Number(n.msgs)||0)}),F.filter==="all"?t:F.filter==="flagged"?t.filter(function(n){return n.state==="flagged"||n.state==="blocked"}):F.filter==="extension"?t.filter(function(n){return n.fingerprint&&(n.fingerprint.indexOf("slido")===0||n.fingerprint.indexOf("ext_")===0)}):t}function E(){let e=document.querySelector("[data-aud-stats]");if(!e)return;let t=F.records,n=t.length,f=t.filter(function(L){return L.state==="flagged"}).length,I=t.filter(function(L){return L.state==="blocked"}).length,C=t.reduce(function(L,O){return L+(Number(O.msgs)||0)},0),b=t.filter(function(L){let O=L.last_seen;if(!O)return!1;let Y=typeof O=="number"?O*1e3:new Date(O).getTime();return(Date.now()-Y)/1e3<300}).length;e.innerHTML=`
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatCurrentFp")}</div><div class="v">${n}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatActive5min")}</div><div class="v" style="color: var(--color-ink-success)">${b}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatTotalMsgs")}</div><div class="v" style="color: var(--color-ink-accent)">${C}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatFlagged")}</div><div class="v" style="color: var(--color-ink-warning)">${f}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatBlocked")}</div><div class="v" style="color: var(--color-ink-error)">${I}</div></div>`}function y(){let e=document.querySelector("[data-aud-filters]");if(!e)return;let t=F.records.length,n=F.records.filter(function(f){return f.state==="flagged"||f.state==="blocked"}).length;e.innerHTML=`
      <button type="button" class="admin-ui-chip admin-aud-filter ${F.filter==="all"?"is-active":""}" data-aud-filter="all">${ServerI18n.t("audienceFilterAll",{n:t})}</button>
      <button type="button" class="admin-ui-chip admin-aud-filter ${F.filter==="flagged"?"is-active":""}" data-aud-filter="flagged">${ServerI18n.t("audienceFilterFlagged",{n})}</button>`}let g="__anon__";function R(e){let t=(e.nickname||"").trim();return!t||t==="\u533F\u540D"}function $(e){let t=e.hash||e.fingerprint||"";return t?t.length>9?t.slice(0,4)+"\u2026"+t.slice(-4):t:"\u2014"}function A(){let e=[],t=[];return D().forEach(function(n){R(n)?t.push(n):e.push(n)}),t.length&&e.push({_anonGroup:!0,_count:t.length,fingerprint:g,msgs:t.reduce(function(n,f){return n+(Number(f.msgs)||0)},0),blocked:t.reduce(function(n,f){return n+(Number(f.blocked)||0)},0),last_seen:Math.max.apply(null,t.map(function(n){return n.last_seen||0})),state:t.some(function(n){return n.state==="blocked"})?"blocked":"active"}),e}function x(){let e=document.querySelector("[data-aud-list]"),t=document.querySelector("[data-aud-summary]");if(!e)return;let n=A(),f=Math.min(n.length,F.shown);if(t&&(t.textContent=ServerI18n.t("audienceShownOfTotal",{n:f,total:n.length})),n.length===0){e.innerHTML="";let L=window.AdminEmpty.render("audience");L.dataset.emptyKind="audience",e.appendChild(L);return}let I=`
      <div class="admin-aud-row admin-aud-row--head">
        <span class="col col-avatar"></span>
        <span class="col col-nick">${ServerI18n.t("audienceColViewer")}</span>
        <span class="col col-fp">${ServerI18n.t("audienceColDeviceId")}</span>
        <span class="col col-msgs">${ServerI18n.t("audienceColMsgs")}</span>
        <span class="col col-blocked">${ServerI18n.t("audienceColBlocked")}</span>
        <span class="col col-seen">${ServerI18n.t("audienceColLastSeen")}</span>
        <span class="col col-actions"></span>
      </div>`,C=n.slice(0,f).map(function(L){let O=L.fingerprint||"\u2014",Y=L.state==="blocked",H=L._anonGroup?ServerI18n.t("audienceAnonymous"):(L.nickname||"").trim(),G=L._anonGroup?"?":H.slice(0,1),k=B(O);return`
        <div class="admin-aud-row${F.selectedFp===O?" is-selected":""}" data-aud-row data-aud-fp="${v(O)}">
          <span class="col col-avatar">
            <span class="avatar" style="background:${k}">${v(G)}</span>
          </span>
          <span class="col col-nick">
            <span class="nick">${v(H)}</span>
            ${L._anonGroup?`<span class="admin-aud-count">${ServerI18n.t("audienceAnonCount",{n:L._count})}</span>`:""}
            ${Y&&!L._anonGroup?`<span class="admin-aud-blockedtag">${ServerI18n.t("audienceBlockedTag")}</span>`:""}
          </span>
          <span class="col col-fp">${L._anonGroup?"\u2014":v($(L))}</span>
          <span class="col col-msgs">${Number(L.msgs)||0}</span>
          <span class="col col-blocked">${Number(L.blocked)||0}</span>
          <span class="col col-seen">${v(M(L.last_seen))}</span>
          <span class="col col-actions">
            ${L._anonGroup?"":`<button type="button" class="admin-ui-action is-danger admin-aud-action" data-aud-action="ban" data-aud-fp="${v(O)}">${ServerI18n.t("audienceBanBtn")}</button>`}
          </span>
        </div>`}).join(""),b=n.length>f?`<button type="button" class="admin-aud-more" data-aud-action="more">${ServerI18n.t("audienceLoadMore")}</button>`:"";e.innerHTML=I+C+b}function q(e){return e&&F.records.find(function(t){return t.fingerprint===e})||null}function S(e){if(!e)return{level:"normal",color:"var(--hud-lime)",label:"NORMAL",rules:[]};let t=[],n=Number(e.msgs)||0,f=e.fingerprint||"";e.state==="blocked"&&t.push(ServerI18n.t("audienceRuleBlocked")),e.state==="flagged"&&t.push(ServerI18n.t("audienceRuleFlagged")),n>=25?t.push(ServerI18n.t("audienceRuleMsgOver",{n})):n>=15&&t.push(ServerI18n.t("audienceRuleMsgNear",{n}));let I=F.records.filter(function(O){return O.ip&&e.ip&&O.ip===e.ip}).length;I>=3&&t.push(ServerI18n.t("audienceRuleSameIp",{n:I})),(f.indexOf("slido")===0||f.indexOf("ext_")===0)&&t.push(ServerI18n.t("audienceRuleBridge")),(e.nickname==="\u533F\u540D"||!e.nickname)&&t.push(ServerI18n.t("audienceRuleNoNick"));let C="normal",b="var(--hud-lime)",L="NORMAL";return e.state==="blocked"?(C="blocked",b="var(--hud-crimson)",L="BLOCKED"):e.state==="flagged"||n>=25?(C="high",b="var(--hud-crimson)",L="HIGH RISK"):(n>=15||I>=3)&&(C="mid",b="var(--hud-amber)",L="MID"),{level:C,color:b,label:L,rules:t}}async function m(e){F.detailLoading=!0;try{let t=await fetch("/admin/history?hours=1&limit=200",{credentials:"same-origin"});if(!t.ok){F.detailMessages=[];return}let n=await t.json(),f=Array.isArray(n.records)?n.records:[],I=Date.now()-300*1e3;F.detailMessages=f.filter(function(C){return(C.fingerprint||"")!==e?!1:(C.timestamp?new Date(C.timestamp).getTime():0)>=I}).slice(0,8)}catch{F.detailMessages=[]}finally{F.detailLoading=!1}}function l(){let e=document.querySelector("[data-aud-detail]");if(!e)return;let t=F.selectedFp;if(!t){e.hidden=!0,e.innerHTML="";return}let n=q(t);if(!n){F.selectedFp=null,e.hidden=!0;return}e.hidden=!1;let f=S(n);e.dataset.riskLevel=f.level;let I=B(t),C=!n.nickname||n.nickname==="\u533F\u540D",b=C?ServerI18n.t("audienceAnonymous"):n.nickname,L=C?"?":b.slice(0,1),O="fp:"+(t||"").slice(0,8),Y=f.rules.length?f.rules.map(function(G){return"<li>"+v(G)+"</li>"}).join(""):'<li class="ok">'+ServerI18n.t("audienceNoFlags")+"</li>",H="";F.detailLoading?H='<div class="admin-aud-detail-loading">'+ServerI18n.t("audienceDetailLoadingMsgs")+"</div>":F.detailMessages.length===0?H='<div class="admin-aud-detail-empty">'+ServerI18n.t("audienceDetailNoMsgs")+"</div>":H=F.detailMessages.map(function(G){let k=G.muted?"MASKED":G.banned?"BLOCKED":"SHOWN",N=G.muted?"var(--hud-amber)":G.banned?"var(--hud-crimson)":"var(--hud-lime)",K=G.timestamp?new Date(G.timestamp).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014";return'<div class="admin-aud-detail-msg"><span class="ts">'+v(K)+'</span><span class="m">'+v(G.text||"")+'</span><span class="s" style="color:'+N+'">'+k+"</span></div>"}).join(""),e.innerHTML='<div class="admin-aud-detail-head"><span class="admin-ui-pill admin-aud-risk-pill '+T(f.level)+'">'+v(f.label)+'</span><button type="button" class="admin-ui-action admin-aud-detail-close" data-aud-action="close-detail" aria-label="'+ServerI18n.t("audienceCloseAria")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-aud-detail-id"><span class="avatar" style="background:'+I+'">'+v(L)+'</span><div><div class="nick">'+v(b)+'</div><div class="fp">'+v(O)+'</div></div></div><div class="admin-aud-detail-flag" data-risk="'+f.level+'"><div class="hd">'+ServerI18n.t("audienceFlagHeader",{n:f.rules.length})+"</div><ul>"+Y+'</ul></div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailMsgsLabel")+'</div><div class="admin-aud-detail-messages">'+H+'</div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailActionsLabel")+'</div><div class="admin-aud-detail-actions"><button type="button" class="admin-ui-action is-danger is-block admin-aud-detail-action" data-aud-action="detail-ban" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionBanFp")+"</button>"+(n.is_kicked?'<button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="unkick" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionUnkick")+"</button>":'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="kick" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionKick")+"</button>")+'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="flag" data-aud-fp="'+v(t)+'" data-aud-flagged="'+(n.is_flagged?"true":"false")+'">'+(n.is_flagged?ServerI18n.t("audienceActionUnflag"):ServerI18n.t("audienceActionFlag"))+'</button><button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="detail-safe" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionSafe")+"</button></div>"}function w(e){F.selectedFp=e,F.detailMessages=[],l(),m(e).then(l)}async function d(){try{let e=await fetch("/admin/audience/list?limit=500",{credentials:"same-origin"});if(!e.ok)return;let t=await e.json();F.records=Array.isArray(t.entries)?t.entries:[],F.serverStats=t&&t.stats||null,E(),y(),x(),F.selectedFp&&l()}catch{}}async function i(e,t,n){if(e)try{let f=await window.csrfFetch("/admin/audience/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e,flagged:!!t,note:n||""})});if(!f.ok)throw new Error("HTTP "+f.status);window.showToast&&window.showToast(t?ServerI18n.t("audienceToastFlagged",{fp:e.slice(0,8)}):ServerI18n.t("audienceToastUnflagged",{fp:e.slice(0,8)}),!0),d()}catch(f){window.showToast&&window.showToast(ServerI18n.t("audienceToastFlagFailed",{msg:f.message||""}),!1)}}async function a(e,t){if(!e||e==="\u2014")return;let n=t??(window.prompt(ServerI18n.t("audienceKickPrompt",{fp:e.slice(0,8)}),"")||"");if(n!==null)try{let f=await window.csrfFetch("/admin/audience/kick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e,reason:n})});if(!f.ok)throw new Error("HTTP "+f.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastKicked",{fp:e.slice(0,8)}),!0),d()}catch(f){window.showToast&&window.showToast(ServerI18n.t("audienceToastKickFailed",{msg:f.message||""}),!1)}}async function s(e){if(!(!e||!await window.HudConfirm?.open({icon:"\u21A9",title:ServerI18n.t("audienceUnkickTitle"),subtitle:ServerI18n.t("cfmSubUnkick"),severity:"warn",body:ServerI18n.t("audienceUnkickBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+v(e.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceUnkickTitle")})))try{let n=await window.csrfFetch("/admin/audience/unkick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:e})});if(!n.ok)throw new Error("HTTP "+n.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkicked"),!0),d()}catch(n){window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkickFailed",{msg:n.message||""}),!1)}}async function r(e){if(!(!e||e==="\u2014"))try{let t=await fetch("/admin/filters/list",{credentials:"same-origin"});if(!t.ok)throw new Error("HTTP "+t.status);let n=await t.json(),I=(Array.isArray(n.rules)?n.rules:[]).filter(function(O){return O&&O.type==="fingerprint"&&O.pattern===e}),C=q(e),b=0;if(C&&C.is_kicked||((await fetch("/admin/mod/bans/list",{credentials:"same-origin"}).then(function(H){return H.ok?H.json():{bans:[]}}).catch(function(){return{bans:[]}})).bans||[]).some(function(H){return H.target_kind==="fingerprint"&&H.target===e&&H.status==="active"})&&(await window.csrfFetch("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:e,reason:"marked safe"})}).catch(function(){return{ok:!1}})).ok&&(b=1),I.length===0&&!b){window.showToast&&window.showToast(ServerI18n.t("audienceToastNoRules"),!0);return}let L=0;for(let O of I)(await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:O.rule_id||O.id})}).catch(function(){return{ok:!1}})).ok&&(L+=1);window.showToast&&window.showToast(ServerI18n.t("audienceToastRulesCleared",{n:L+b,fp:e.slice(0,8)}),!0),d()}catch(t){window.showToast&&window.showToast(ServerI18n.t("audienceToastClearFailed",{msg:t.message||""}),!1)}}async function u(e){if(!e||e==="\u2014")return;let t=q(e),n=await window.AdminModeration.chooseFingerprintBan({fp:e,nick:t&&t.nickname?t.nickname:ServerI18n.t("audienceAnonymous"),permanentOnly:!!(t&&t.is_kicked)});if(!n)return;let f=await window.AdminModeration.applyFingerprintBan(e,n);if(!f.ok){window.showToast&&window.showToast(ServerI18n.t("audienceToastBanFailed",{msg:f.error||""}),!1);return}window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:e.slice(0,8),label:n.label}),!0),d()}function h(){let e=document.getElementById(c);e&&(e.addEventListener("input",function(t){let n=t.target.closest("[data-aud-search]");n&&(F.search=n.value||"",F.shown=_,x())}),e.addEventListener("change",function(t){let n=t.target.closest("[data-aud-sort]");n&&(F.sort=n.value,x())}),e.addEventListener("click",function(t){let n=t.target.closest("[data-aud-filter]");if(n){F.filter=n.dataset.audFilter,F.shown=_,y(),x();return}let f=t.target.closest("[data-aud-action='ban']");if(f){t.stopPropagation(),u(f.dataset.audFp);return}if(t.target.closest("[data-aud-action='refresh']")){d();return}if(t.target.closest("[data-aud-action='more']")){F.shown+=_,x();return}if(t.target.closest("[data-aud-action='close-detail']")){F.selectedFp=null,l();return}let L=t.target.closest("[data-aud-action='detail-ban']");if(L){u(L.dataset.audFp);return}let O=t.target.closest("[data-aud-action='detail-safe']");if(O){r(O.dataset.audFp);return}let Y=t.target.closest("[data-aud-action='flag']");if(Y){t.stopPropagation(),i(Y.dataset.audFp,Y.dataset.audFlagged!=="true");return}let H=t.target.closest("[data-aud-action='kick']");if(H){t.stopPropagation(),a(H.dataset.audFp);return}let G=t.target.closest("[data-aud-action='unkick']");if(G){t.stopPropagation(),s(G.dataset.audFp);return}let k=t.target.closest("[data-aud-row]");if(!(k&&k.dataset.audFp===g)&&k&&!t.target.closest("button")){w(k.dataset.audFp);return}}))}function o(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",P()),h())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",o),o(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:15e3,tick:d}))})})()});var an=we(()=>{(function(){"use strict";let c=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],v={ArrowUp:"\u25B2",ArrowDown:"\u25BC",ArrowLeft:"\u25C0",ArrowRight:"\u25B6",b:"B",a:"A"},p=2500,_=0,F=0,B=null;function M(){if(B)return B;let y=document.createElement("div");return y.className="admin-konami-hud",y.setAttribute("aria-hidden","true"),y.innerHTML=`
      <div class="admin-konami-hud-label">Konami</div>
      <div class="admin-konami-hud-keys"></div>
      <div class="admin-konami-hud-progress"></div>
    `,document.body.appendChild(y),B=y,y}function T(){if(_===0){B&&B.classList.remove("is-on");return}let y=M();y.classList.add("is-on");let g=y.querySelector(".admin-konami-hud-keys");g&&(g.innerHTML=c.map(($,A)=>`<span class="admin-konami-hud-key ${A<_?"is-filled":""}">${v[$]}</span>`).join(""));let R=y.querySelector(".admin-konami-hud-progress");if(R){let $=Math.round(_/c.length*100);R.style.width=$+"%"}}function P(y){_=0,F&&(clearTimeout(F),F=0),y||T()}function D(){F&&clearTimeout(F),F=setTimeout(()=>P(),p)}async function E(){try{let y=await window.csrfFetch("/admin/konami/trigger",{method:"POST"});if(!y.ok)throw new Error("HTTP "+y.status);window.showToast&&window.showToast(ServerI18n.t("konamiToastFired"),!0)}catch(y){console.warn("[konami] trigger failed:",y&&y.message),window.showToast&&window.showToast(ServerI18n.t("konamiToastFailed"),!1)}}document.addEventListener("keydown",y=>{let g=y.target;if(g&&(g.tagName==="INPUT"||g.tagName==="TEXTAREA"||g.isContentEditable))return;let R=c[_];if(!(y.key===R||R==="b"&&y.key.toLowerCase()==="b"||R==="a"&&y.key.toLowerCase()==="a")){_=y.key===c[0]?1:0,T(),_>0?D():F&&(clearTimeout(F),F=0);return}if(_++,T(),_>=c.length){P(!0),E();return}D()}),window.AdminKonami={trigger:E}})()});var sn=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(r){return r==="default"?`<span class="hud-pill is-default">${ServerI18n.t("fontTypeDefault")}</span>`:r==="enabled"?`<span class="hud-pill is-lime">${ServerI18n.t("fontsPillOn")}</span>`:r==="system"?`<span class="hud-pill">${ServerI18n.t("fontsPillSystem")}</span>`:`<span class="hud-pill">${ServerI18n.t("fontsPillOff")}</span>`}function p(){let r=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,u=r?'<input type="file" id="adminFontFileInput" accept=".ttf,.otf,.woff2" class="hidden" />':"";return`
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
                ${r?`<label for="adminFontFileInput" class="admin-ui-action admin-font-upload-action" style="cursor:pointer" title="${c(ServerI18n.t("uploadFont"))}">${ServerI18n.t("uploadFont")}</label>${u}`:""}
                <span id="fontsTotalSize" style="margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted);letter-spacing:0.12em">${ServerI18n.t("fontsTotalPlaceholder")}</span>
              </div>
            </div>
            <div id="adminFontEmptyStateHost"></div>
            ${r?`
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
    `}var _=null,F=[];function B(r,u){var h=document.getElementById("adminFontEmptyStateHost");if(!h)return;if((r||[]).some(t=>t.type==="uploaded")){h.innerHTML="";return}h.innerHTML="";var e=window.AdminEmpty.renderCustom({icon:"\u2302",title:ServerI18n.t("fontsEmptyTitle"),desc:ServerI18n.t("fontsEmptyDesc"),actionLabel:u?"\u21EA "+ServerI18n.t("uploadFont"):void 0,action:function(){var t=document.getElementById("adminFontFileInput");t&&t.click()},extra:ServerI18n.t("fontsSupportedFormats")+" \xB7 WOFF2 \xB7 WOFF \xB7 TTF \xB7 OTF"});e.dataset.emptyKind="fonts",h.appendChild(e)}function M(r,u){let h=r.weight||"\u2014",o=r.sizeLabel||"\u2014",e=r.foundry||(r.type==="system"?"System":r.type==="default"?"Google / Noto":"Uploaded"),t=r.format||"\u2014",n=r.status||r.type,f=`font-family: "${c(r.name)}", sans-serif;`,I=v(n),C=[];if(u){if(n!=="default"&&C.push(`<button class="admin-font-default-btn admin-ui-action" data-name="${c(r.name)}">${ServerI18n.t("fontsSetDefaultBtn")}</button>`),n!=="default"){let b=n==="enabled"||n==="system",L=b?ServerI18n.t("fontsToggleOff"):ServerI18n.t("fontsToggleOn");C.push(`<button class="admin-font-toggle-btn admin-ui-action" data-name="${c(r.name)}" data-enabled="${b?"true":"false"}">${L}</button>`)}r.type==="uploaded"&&(C.push(`<button class="admin-font-subset-btn admin-ui-action" data-name="${c(r.name)}" title="${c(ServerI18n.t("fontsSubsetBtnTitle"))}">${ServerI18n.t("fontsSubsetBtn")}</button>`),C.push(`<button class="admin-font-delete-btn admin-ui-action is-danger" data-name="${c(r.name)}">${c(ServerI18n.t("deleteBtn"))}</button>`))}return`<div class="hud-table-row" data-font="${c(r.name)}"><div class="min-w-0"><div style="font-size:16px;color:var(--color-text-strong);${f}" class="truncate">${c(r.name)}</div><div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;font-family:var(--font-mono)">${ServerI18n.t("fontsRowSample")}</div>`+(C.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${C.join("")}</div>`:"")+`</div><span style="font-size:13px;color:var(--color-text-strong)">${c(e)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">${c(h)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong)">${c(o)}</span><span class="hud-pill" style="text-transform:uppercase;justify-self:start">${c(t)}</span><div style="text-align:right">${I}</div></div>`}let T=null,P={latin:{label:"Latin",glyphs:"224",estSize:"48 KB"},latin_ext:{label:"Latin Ext",glyphs:"608",estSize:"120 KB"},cjk_common:{labelKey:"fontsSubsetLabelCjkCommon",glyphs:"20,992",estSize:"1.8 MB"},cjk_full:{labelKey:"fontsSubsetLabelCjkFull",glyphs:"29,810",estSize:"2.6 MB"},kana:{labelKey:"fontsSubsetLabelKana",glyphs:"352",estSize:"84 KB"},hangul:{labelKey:"fontsSubsetLabelHangul",glyphs:"11,400",estSize:"1.4 MB"}};async function D(){if(T)return T;try{let r=await fetch("/admin/fonts/subset/presets",{credentials:"same-origin"});return r.ok?(T=(await r.json()).presets||{},T):{}}catch{return{}}}function E(r){return!r||!Number.isFinite(r)?"\u2014":r<1024?r+" B":r<1024*1024?(r/1024).toFixed(1)+" KB":(r/(1024*1024)).toFixed(2)+" MB"}async function y(r){if(!window.HudConfirm){window.showToast?.(ServerI18n.t("fontsToastNeedsModal"),!1);return}let u=await D();if(!Object.keys(u).length){window.showToast?.(ServerI18n.t("fontsToastNoPresets"),!1);return}let h=new Set(["cjk_common","latin"]),o="",e=document.createElement("div");e.className="admin-font-subset-modal-body";let t=()=>{let I=Object.keys(u).map(b=>{let L=P[b]||{label:b,glyphs:"\u2014",estSize:"\u2014"},O=L.labelKey?ServerI18n.t(L.labelKey):L.label,Y=h.has(b);return`
          <label class="admin-font-subset-chip${Y?" is-active":""}" data-subset-preset="${b}">
            <span class="admin-font-subset-chip-check">${Y?"\u2713":""}</span>
            <span class="admin-font-subset-chip-label">${c(O)}</span>
            <span class="admin-font-subset-chip-range">${c(u[b])}</span>
            <span class="admin-font-subset-chip-meta">${L.glyphs} glyphs \xB7 ${L.estSize}</span>
          </label>`}).join("");e.innerHTML=`
        <div class="admin-font-subset-target">
          <span class="admin-font-subset-target-glyph">${ServerI18n.t("fontsSubsetTargetGlyph")}</span>
          <div>
            <div class="admin-ui-monolabel">${ServerI18n.t("mlFont")}</div>
            <div class="admin-font-subset-target-name">${c(r)}</div>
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
        <div class="admin-font-subset-warn">${ServerI18n.t("fontsSubsetWarn")}</div>`,e.querySelectorAll("[data-subset-preset]").forEach(b=>{b.addEventListener("click",L=>{L.preventDefault();let O=b.dataset.subsetPreset;h.has(O)?h.delete(O):h.add(O),t()})});let C=e.querySelector("[data-subset-custom]");C&&C.addEventListener("input",()=>{o=C.value})};if(t(),!await window.HudConfirm.open({icon:"\u2297",title:ServerI18n.t("fontsSubsetModalTitle"),subtitle:ServerI18n.t("cfmSubFontSubset"),severity:"warn",confirmLabel:ServerI18n.t("fontsSubsetGenerateBtn"),cancelLabel:ServerI18n.t("cancel"),body:e,width:540}))return;let f=[];if(h.forEach(I=>{u[I]&&f.push(u[I])}),o.trim()&&f.push(o.trim()),!f.length){window.showToast?.(ServerI18n.t("fontsToastNeedPresetOrRange"),!1);return}await g(r,f.join(","))}async function g(r,u){try{window.showToast?.(ServerI18n.t("fontsToastSubsetting",{name:r}),!0);let h=await window.csrfFetch(`/admin/fonts/${encodeURIComponent(r)}/subset`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({unicode_range:u})}),o=await h.json().catch(()=>({}));if(h.status===503){window.showToast?.(ServerI18n.t("fontsToastMissingFontTools"),!1);return}if(!h.ok){window.showToast?.(o.error||ServerI18n.t("fontsToastSubsetFailedHttp",{status:h.status}),!1);return}let e=o.saved_bytes||0,t=Math.round((o.saved_ratio||0)*100);window.showToast?.(ServerI18n.t("fontsToastSubsetDone",{name:r,before:E(o.original_size),after:E(o.new_size),pct:t}),!0),A()}catch(h){window.showToast?.(ServerI18n.t("fontsToastSubsetFailed",{msg:h.message||ServerI18n.t("fontsUnknownError")}),!1)}}async function R(r){try{let u=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"FontFamily",index:3,value:r})});if(!u.ok)throw new Error("HTTP "+u.status);_=r,window.showToast(ServerI18n.t("fontsSetDefaultToast",{name:r}),!0),A()}catch(u){console.error("[admin-fonts] set default failed:",u),window.showToast(ServerI18n.t("fontsSetDefaultFailed"),!1)}}async function $(r,u){try{let h=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(r)+"/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!u})});if(!h.ok)throw new Error("HTTP "+h.status);window.showToast(ServerI18n.t(u?"fontsToggleOffToast":"fontsToggleOnToast",{name:r}),!0),A()}catch(h){console.error("[admin-fonts] toggle failed:",h),window.showToast(ServerI18n.t("fontsToggleFailed"),!1)}}async function A(){var r=document.getElementById("adminFontList");if(!r)return;let u=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in;try{var h=await window.csrfFetch("/admin/fonts",{method:"GET"});if(!h.ok)throw new Error("HTTP "+h.status);var o=await h.json(),e=o.fonts||[];if(F=e,window.AdminTabs?.setTabCount?.("assets","fonts",e.length||""),B(e,u),e.length===0){r.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("noFontsUploaded")}</span></div>`,l(e);return}r.innerHTML=e.map(t=>M(t,u)).join(""),l(e),w()}catch(t){console.error("[admin-fonts] fetch failed:",t),r.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color: var(--color-ink-error)">${ServerI18n.t("loadFontsFailed")}</span></div>`,B([],u)}}async function x(r){try{let u=await r.slice(0,4).arrayBuffer(),h=new Uint8Array(u);return h[0]===0&&h[1]===1&&h[2]===0&&h[3]===0?"TTF":h[0]===79&&h[1]===84&&h[2]===84&&h[3]===79?"OTF":h[0]===119&&h[1]===79&&h[2]===70&&h[3]===50?"WOFF2":h[0]===116&&h[1]===114&&h[2]===117&&h[3]===101?"TTF":h[0]===116&&h[1]===116&&h[2]===99&&h[3]===102?"TTC":null}catch{return null}}function q(r,u){let h=document.getElementById("adminFontDropStatus");if(h){if(!r){h.textContent="",h.hidden=!0,h.classList.remove("is-good","is-bad");return}h.hidden=!1,h.textContent=r,h.classList.toggle("is-good",u==="good"),h.classList.toggle("is-bad",u==="bad")}}function S(r){let u=document.getElementById("adminFontUploadError");if(!u)return;if(!r){u.hidden=!0,u.innerHTML="";return}u.hidden=!1,u.innerHTML=`
      <div class="admin-error-panel" data-error-kind="font-upload">
        <div class="admin-error-panel-title">${ServerI18n.t("fontsUploadErrorTitle")}</div>
        <div class="admin-error-panel-desc">${c(r)}</div>
        <button type="button" class="admin-error-panel-cta" data-font-error-retry>${ServerI18n.t("fontsRetrySelectFile")}</button>
      </div>
    `;let h=u.querySelector("[data-font-error-retry]");h&&h.addEventListener("click",function(){let o=document.getElementById("adminFontFileInput");o&&o.click()})}async function m(r){if(!r)return;S("");let u=r.name.toLowerCase();if(!/\.(ttf|otf|woff2)$/.test(u)){window.showToast(ServerI18n.t("invalidFileType"),!1),q(ServerI18n.t("fontsExtNotSupportedShort"),"bad"),S(ServerI18n.t("fontsExtNotSupportedFull"));return}if(r.size>5*1024*1024){window.showToast(ServerI18n.t("fontsFileTooLarge"),!1),q(ServerI18n.t("fontsFileTooLarge"),"bad"),S(ServerI18n.t("fontsFileTooLargeFull"));return}let h=await x(r);if(!h){window.showToast(ServerI18n.t("fontsInvalidFontToast"),!1),q(ServerI18n.t("fontsMagicInvalid"),"bad"),S(ServerI18n.t("fontsMagicValidationFailed"));return}q(ServerI18n.t("fontsUploadValidated",{magic:h,size:(r.size/1024).toFixed(1)}),"good");try{var o=new FormData;o.append("fontfile",r);var e=await window.csrfFetch("/admin/upload_font",{method:"POST",body:o}),t=await e.json();e.ok?(window.showToast(t.message||ServerI18n.t("fontUploadFallback")),q(ServerI18n.t("fontsUploadedStatus",{filename:r.name}),"good"),S(""),await A()):(window.showToast(t.error||ServerI18n.t("uploadFailed"),!1),q(t.error||ServerI18n.t("uploadFailed"),"bad"),S(t.error||ServerI18n.t("fontsUploadFailedRetry")))}catch(n){console.error("[admin-fonts] upload error:",n),window.showToast(ServerI18n.t("uploadNetworkError"),!1),q(ServerI18n.t("fontsNetworkErrorShort"),"bad"),S(ServerI18n.t("fontsNetworkDisconnected"))}}function l(r){let u=document.getElementById("fontsTotalSize");u&&(u.textContent=ServerI18n.t("fontsTotalCount",{n:r.length}))}function w(){document.querySelectorAll("#adminFontList .hud-table-row[data-font]").forEach(r=>{r.addEventListener("click",u=>{if(u.target.closest(".admin-font-delete-btn"))return;let h=r.dataset.font,o=document.getElementById("fontsPreviewFamily"),e=document.getElementById("fontsPreviewHeadline"),t=document.getElementById("fontsPreviewLatin"),n=document.getElementById("fontsPreviewCJK");o&&(o.textContent=h);let f=`"${h}", sans-serif`;e&&(e.style.fontFamily=f),t&&(t.style.fontFamily=f),n&&(n.style.fontFamily=f)})})}async function d(){var r=document.getElementById("adminFontFileInput");if(r){var u=r.files&&r.files[0];if(!u){window.showToast(ServerI18n.t("selectTTFFile"),!1);return}await m(u),r.value=""}}function i(){let r=document.getElementById("adminFontDrop"),u=document.getElementById("adminFontFileInput");!r||!u||(r.addEventListener("click",h=>{h.target!==u&&u.click()}),r.addEventListener("keydown",h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),u.click())}),["dragenter","dragover"].forEach(h=>{r.addEventListener(h,o=>{o.preventDefault(),o.stopPropagation(),r.classList.add("is-drag")})}),["dragleave","drop"].forEach(h=>{r.addEventListener(h,o=>{o.preventDefault(),o.stopPropagation(),r.classList.remove("is-drag")})}),r.addEventListener("drop",async h=>{let o=h.dataTransfer&&h.dataTransfer.files;o&&o[0]&&await m(o[0])}))}async function a(r){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("fontsDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteFont"),severity:"danger",bodyText:ServerI18n.t("deleteFontConfirm").replace("{name}",r),confirmLabel:ServerI18n.t("deleteBtn")}))try{var h=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(r),{method:"DELETE"}),o=await h.json();h.ok?(window.showToast(o.message||ServerI18n.t("fontDeleteFallback")),await A()):window.showToast(o.error||ServerI18n.t("deleteFailed"),!1)}catch(e){console.error("[admin-fonts] delete error:",e),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function s(){var r=document.getElementById("assets-grid");if(!(!r||document.getElementById("sec-fonts"))){r.insertAdjacentHTML("beforeend",p());var u=document.getElementById("adminFontFileInput");u&&u.addEventListener("change",d),i();var h=document.getElementById("adminFontList");h&&h.addEventListener("click",function(o){var e=o.target.closest(".admin-font-delete-btn");if(e){o.stopPropagation(),a(e.dataset.name);return}var t=o.target.closest(".admin-font-default-btn");if(t){o.stopPropagation(),R(t.dataset.name);return}var n=o.target.closest(".admin-font-toggle-btn");if(n){o.stopPropagation();let I=n.dataset.enabled==="true";$(n.dataset.name,I);return}var f=o.target.closest(".admin-font-subset-btn");f&&(o.stopPropagation(),y(f.dataset.name))}),fetch("/get_settings",{credentials:"same-origin"}).then(o=>o.ok?o.json():null).then(o=>{o&&Array.isArray(o.FontFamily)&&(_=o.FontFamily[3]||null)}).catch(()=>{}).finally(A)}}document.addEventListener("admin-route-mount",({detail:r})=>{r.route==="assets"&&s()})})()});var on=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let v="sec-scheduler",p=5e3,_=null;function F(d,i,a,s){return`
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
          value="${s||48}" />
        <button type="button" class="admin-ui-action is-danger scheduler-remove-msg" title="${T(ServerI18n.t("remove"))}" aria-label="${T(ServerI18n.t("remove"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function B(d){var i=d==="active"?"is-success":d==="paused"?"is-warn":"is-muted";return'<span class="admin-ui-dot '+i+'" title="'+T(d)+'"></span>'}function M(d){let i=d.state==="paused",a=d.repeat_count===void 0?"\u2014":d.repeat_count===-1?"\u221E":String(d.repeat_count),s=d.repeat_count>0&&typeof d.remaining=="number"?String(d.repeat_count-d.remaining):"\u2014";return`
      <div class="admin-scheduler-job" data-job-id="${T(d.id)}">
        ${B(d.state)}
        <div>
          <div class="admin-scheduler-job-title">#${c(d.id)}</div>
          <div class="admin-scheduler-job-meta">${c(ServerI18n.t("schedulerMessages"))} ${d.messages?d.messages.length:"?"}</div>
        </div>
        <span class="admin-scheduler-job-val">${d.interval_sec??"?"}s</span>
        <span class="admin-scheduler-job-val">${c(s)}</span>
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
      </div>`}function T(d){return c(d)}function P(){let d=document.querySelectorAll("#schedulerMessages [data-msg-index]"),i=[];return d.forEach(function(a){let s=a.querySelector(".scheduler-msg-text").value.trim(),r=a.querySelector(".scheduler-msg-color").value,u=parseInt(a.querySelector(".scheduler-msg-size").value,10)||48;s&&i.push({text:s,color:r,size:u})}),i}function D(d,i,a){let s=document.getElementById("schedulerMessages");if(!s)return;let r=s.children.length;s.insertAdjacentHTML("beforeend",F(r,d||"",i||"#ffffff",a||48))}function E(d){let i=d.closest("[data-msg-index]");i&&i.remove();let a=document.getElementById("schedulerMessages");a&&a.querySelectorAll("[data-msg-index]").forEach(function(s,r){s.dataset.msgIndex=r})}async function y(){let d=P();if(d.length===0){showToast(ServerI18n.t("schedulerNoMessages")||"Add at least one message",!1);return}let i=parseInt(document.getElementById("schedulerInterval").value,10);if(!i||i<1||i>3600){showToast(ServerI18n.t("schedulerBadInterval")||"Interval must be 1-3600 seconds",!1);return}let a=parseInt(document.getElementById("schedulerRepeat").value,10);if(isNaN(a)||a<-1||a>1e4){showToast(ServerI18n.t("schedulerBadRepeat")||"Repeat must be -1 to 10000",!1);return}let s=document.getElementById("schedulerCreateBtn");s&&(s.disabled=!0);try{let r=await csrfFetch("/admin/scheduler/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:d,interval_sec:i,repeat_count:a})}),u=await r.json();r.ok?(showToast(ServerI18n.t("schedulerCreated")||"Job created"),await S()):showToast(u.error||ServerI18n.t("schedulerCreateFailed"),!1)}catch(r){console.error("Scheduler create error:",r),showToast(ServerI18n.t("schedulerCreateFailed")||"Failed to create job",!1)}finally{s&&(s.disabled=!1)}}function g(d){return"msg"}function R(d){return{poll:"\u22B7",msg:"\u25C8",theme:"\u2756",mute:"\u2225",webhook:"\u21CC"}[d]||"\u25C8"}function $(d){return d.next_run_at?new Date(d.next_run_at*1e3).getHours():new Date().getHours()}function A(d){if(d.next_run_at){let i=new Date(d.next_run_at*1e3);return String(i.getHours()).padStart(2,"0")+":"+String(i.getMinutes()).padStart(2,"0")}return"--:--"}function x(d){let i=d.id||"job",a=Array.isArray(d.messages)?d.messages.length:null;return a!=null?ServerI18n.t("schJobDesc",{id:i,n:a}):"#"+i}function q(d){let i=document.querySelector("[data-sch-timeline]");if(!i)return;let a=[],s=new Date().getHours();for(let u=0;u<24;u++){let h=u>=Math.max(0,s-1)&&u<=Math.min(23,s+2);a.push('<div class="admin-sch-timeline-hour'+(h?" is-peak":"")+'">'+String(u).padStart(2,"0")+"</div>")}let r=(d||[]).map(function(u){let h=g(u),o=R(h),e=u.state!=="paused";return'<div class="admin-sch-timeline-row'+(e?"":" is-off")+'"><div class="admin-sch-timeline-row-time">'+c(A(u))+'</div><div class="admin-sch-timeline-row-body"><span class="admin-sch-evt-icon is-'+h+'">'+o+'</span><span class="admin-sch-evt-desc">'+c(x(u))+"</span>"+(!1?'<span class="admin-sch-evt-conflict">\u26A0 '+ServerI18n.t("schConflict")+"</span>":"")+'<span class="admin-sch-evt-state'+(e?" is-on":"")+'">'+ServerI18n.t(e?"uiOn":"uiOff")+"</span></div></div>"}).join("");i.innerHTML='<div class="admin-sch-timeline-head"><div class="admin-sch-timeline-head-label">'+ServerI18n.t("schHour")+'</div><div class="admin-sch-timeline-hours">'+a.join("")+"</div></div>"+r}async function S(){let d=document.getElementById("schedulerJobsList"),i=document.getElementById("schedulerJobsCount");if(d)try{let a=await csrfFetch("/admin/scheduler/list",{method:"GET"});if(!a.ok){d.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",i&&(i.textContent="\u2014");return}let s=await a.json();if(!Array.isArray(s.jobs)){d.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",i&&(i.textContent="\u2014");return}i&&(i.textContent=ServerI18n.t("schItemCount",{n:s.jobs.length})),q(s.jobs);let r=document.querySelector("[data-sch-meta]");if(r){let u=new Date().toISOString().slice(0,10);r.textContent=ServerI18n.t("schTodayMeta",{date:u,n:s.jobs.length})}if(s.jobs.length===0){d.innerHTML="";let u=window.AdminEmpty.render("scheduler");u.dataset.emptyKind="scheduler",d.appendChild(u);return}d.innerHTML='<div class="admin-scheduler-jobs-head"><span></span><span>'+c(ServerI18n.t("schJobsHeadMsg"))+"</span><span>"+c(ServerI18n.t("schColInterval"))+"</span><span>"+c(ServerI18n.t("schColSent"))+"</span><span>"+c(ServerI18n.t("schColRepeat"))+"</span><span></span></div>"+s.jobs.map(M).join("")}catch(a){console.error("Scheduler fetch error:",a),d.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadJobsError"))+"</div>"}}async function m(d,i){try{let a=await csrfFetch("/admin/scheduler/"+encodeURIComponent(i),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:d})}),s=await a.json();a.ok?(showToast(i==="pause"?ServerI18n.t("jobPaused"):ServerI18n.t("jobResumed")),await S()):showToast(s.error||ServerI18n.t("actionFailed"),!1)}catch(a){console.error("Scheduler toggle error:",a),showToast(ServerI18n.t("actionFailed"),!1)}}async function l(d){try{let i=await csrfFetch("/admin/scheduler/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:d})}),a=await i.json();i.ok?(showToast(ServerI18n.t("schedulerCancelled")||"Job cancelled"),await S()):showToast(a.error||ServerI18n.t("cancelFailed"),!1)}catch(i){console.error("Scheduler cancel error:",i),showToast(ServerI18n.t("cancelFailed"),!1)}}function w(){let d=document.getElementById("settings-grid");if(!d||document.getElementById(v))return;d.insertAdjacentHTML("beforeend",`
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
    `),D("","#ffffff",48);let i=document.getElementById("schedulerMessages");i&&i.addEventListener("click",function(u){let h=u.target.closest(".scheduler-remove-msg");h&&E(h)});let a=document.getElementById("schedulerAddMsg");a&&a.addEventListener("click",function(){D("","#ffffff",48)});let s=document.getElementById("schedulerCreateBtn");s&&s.addEventListener("click",y);let r=document.getElementById("schedulerJobsList");r&&r.addEventListener("click",function(u){let h=u.target.closest(".scheduler-job-toggle");if(h){m(h.dataset.jobId,h.dataset.action);return}let o=u.target.closest(".scheduler-job-cancel");o&&l(o.dataset.jobId)}),_||(_=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(v)},intervalMs:p,tick:S}),window.addEventListener("beforeunload",function(){_&&(_(),_=null)}))}document.addEventListener("admin-route-mount",({detail:d})=>{d.route==="system"&&d.leaf==="integrations"&&w()})})()});var rn=we(()=>{(function(){"use strict";let c="admin-security-v2-page";var v=window.AdminUtils.escapeHtml;let p=null,_=!1,F=!1,B=0;function M(){let e=t=>ServerI18n.t(t);return`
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
      </div>`}function T(e){if(!e)return 0;let t=0;e.length>=8&&t++,e.length>=12&&t++;let n=(/[a-z]/.test(e)?1:0)+(/[A-Z]/.test(e)?1:0)+(/\d/.test(e)?1:0)+(/[^\w]/.test(e)?1:0);return n>=2&&t++,n>=3&&t++,Math.min(4,t)}function P(e){let t=document.getElementById("sec2-pw-meter"),n=document.getElementById("sec2-pw-label");if(!t||!n)return;let f=T(e),I=[0,25,50,75,100],C=["","is-bad","is-warn","is-warn","is-good"],b=["\u2014",ServerI18n.t("security2PwWeak"),ServerI18n.t("security2PwFair"),ServerI18n.t("security2PwGood"),ServerI18n.t("security2PwStrong")];t.style.width=I[f]+"%",t.className=C[f],n.textContent=b[f]}async function D(e){e.preventDefault();let t=document.getElementById("sec2-pw-current").value,n=document.getElementById("sec2-pw-new").value,f=document.getElementById("sec2-pw-confirm").value;if(!t||!n||!f){window.showToast&&showToast(ServerI18n.t("security2ToastFillAllFields"),!1);return}if(n.length<8){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMinLength"),!1);return}if(n!==f){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMismatch"),!1);return}try{let I=await window.csrfFetch("/admin/change_password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:t,new_password:n,confirm_password:f})}),C=await I.json().catch(()=>({}));I.ok?(window.showToast&&showToast(ServerI18n.t("security2ToastPasswordChanged"),!0),document.getElementById("sec2-pw-form").reset(),P(""),C.reauthenticate&&window.AdminSessionExpired?.open()):window.showToast&&showToast(C.error||ServerI18n.t("security2ToastChangeFailed"),!1)}catch(I){console.error("Password change error:",I),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function E(){let e=++B,t=document.getElementById("sec2-wsa-status");F=!0,y(!0),t.textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0;try{let n=await fetch("/admin/ws-auth",{credentials:"same-origin"});if(!n.ok)throw new Error(n.status);let f=await n.json();if(e!==B)return!1;p={require_token:!!f.require_token,token:f.token||""},document.getElementById("sec2-wsa-toggle").checked=!!f.require_token,document.getElementById("sec2-wsa-token").value=f.token||"",t.textContent=f.require_token?ServerI18n.t("security2StatusEnabled"):ServerI18n.t("security2StatusDisabled"),t.className="admin-ui-chip admin-sec-status-chip "+(f.require_token?"is-active":""),document.getElementById("sec2-wsa-load-error").hidden=!0,$();let I=localStorage.getItem("ws-auth-last-rotation");return document.getElementById("sec2-wsa-lastrot").textContent=I?new Date(parseInt(I,10)).toLocaleString():"\u2014",!0}catch{return e!==B||(p=null,y(!0),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-load-error").hidden=!1,t.textContent=ServerI18n.t("security2LoadFailed"),t.className="admin-ui-chip is-danger admin-sec-status-chip"),!1}finally{e===B&&(F=!1,y(_||!p),_||$())}}function y(e){["toggle","token","save","rotate","copy","reveal"].forEach(t=>{document.getElementById("sec2-wsa-"+t).disabled=e}),document.querySelector('[data-sec-danger="reset-ws"]')?.toggleAttribute("disabled",e)}function g(){return _||F||!p?!1:(_=!0,++B,y(!0),document.getElementById("sec2-wsa-status").textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-saving-hint").hidden=!1,!0)}function R(){if(_=!1,document.getElementById("sec2-wsa-saving-hint").hidden=!0,y(F||!p),p&&!F){let e=document.getElementById("sec2-wsa-status");e.textContent=ServerI18n.t(p.require_token?"security2StatusEnabled":"security2StatusDisabled"),e.className="admin-ui-chip admin-sec-status-chip "+(p.require_token?"is-active":""),$()}}function $(){if(_||F||!p)return;document.getElementById("sec2-wsa-disabled-warning").hidden=p.require_token;let e=document.getElementById("sec2-wsa-toggle").checked!==p.require_token||document.getElementById("sec2-wsa-token").value.trim()!==p.token;document.getElementById("sec2-wsa-draft-hint").hidden=!e}function A(e){return String(e||"").split(/\n+/).map(t=>t.trim()).filter(Boolean)}function x(e){return String(e||"").split(",").map(t=>t.trim().toUpperCase()).filter(Boolean)}function q(e,t){let n=document.getElementById(e);n&&(n.textContent=t==null||t===""?"\u2014":String(t))}async function S(){try{let e=await fetch("/admin/security/settings",{credentials:"same-origin"}),t=await e.json().catch(()=>({}));if(!e.ok)throw new Error(t.error||e.status);let n=t.ip_allowlist||{},f=t.cors||{},I=t.tls||{},C=!!n.enabled,b=Array.isArray(n.entries)?n.entries:[],L=document.getElementById("sec2-ip-dot"),O=document.getElementById("sec2-ip-status-chip"),Y=document.getElementById("sec2-ip-toggle"),H=document.getElementById("sec2-ip-entries");L&&(L.classList.toggle("is-lime",C),L.classList.toggle("is-amber",!C)),O&&(O.textContent=C?ServerI18n.t("security2IpRestricted"):ServerI18n.t("security2StatusDisabled"),O.className="admin-ui-chip admin-sec-status-chip "+(C?"is-active":"is-warn")),Y&&(Y.checked=C),H&&(H.value=b.join(`
`)),q("sec2-ip-current",n.current_ip||"\u2014"),q("sec2-ip-status-line",C?ServerI18n.t("security2IpStatusEnabled",{n:b.length}):ServerI18n.t("security2IpStatusDisabled"));let G=Array.isArray(f.origins)?f.origins:["*"],k=Array.isArray(f.methods)?f.methods:[],N=document.getElementById("sec2-cors-origins"),K=document.getElementById("sec2-cors-credentials"),U=document.getElementById("sec2-cors-methods"),W=document.getElementById("sec2-cors-cred-dot");N&&(N.value=G.join(`
`)),K&&(K.checked=!!f.supports_credentials),U&&(U.value=k.join(", ")),W&&(W.classList.toggle("is-lime",!f.supports_credentials),W.classList.toggle("is-amber",!!f.supports_credentials)),q("sec2-cors-origins-line",G.join(", ")),q("sec2-cors-credentials-line",f.supports_credentials?"true":"false"),q("sec2-cors-methods-line",k.join(", "));let ie=I.hsts_enabled?ServerI18n.t("security2HstsConfigured",{header:I.hsts_header||"Strict-Transport-Security"}):ServerI18n.t("security2NotConfigured");q("sec2-hsts-status",ie)}catch(e){console.error("Security settings load error:",e);let t=document.getElementById("sec2-ip-status-chip");t&&(t.textContent=ServerI18n.t("security2LoadFailed"),t.className="admin-ui-chip is-danger admin-sec-status-chip")}}async function m(e){let t={};if(e==="ip")t.ip_allowlist={enabled:!!document.getElementById("sec2-ip-toggle")?.checked,entries:A(document.getElementById("sec2-ip-entries")?.value||"")};else if(e==="cors"){let n=A(document.getElementById("sec2-cors-origins")?.value||"");t.cors={origins:n.length?n:["*"],supports_credentials:!!document.getElementById("sec2-cors-credentials")?.checked,methods:x(document.getElementById("sec2-cors-methods")?.value||"")}}try{let n=await window.csrfFetch("/admin/security/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}),f=await n.json().catch(()=>({}));if(!n.ok){window.showToast&&showToast(f.error||ServerI18n.t("security2ToastSaveFailed"),!1);return}window.showToast&&showToast(ServerI18n.t("security2ToastSecuritySettingsSaved"),!0),await S()}catch(n){console.error("Security settings save error:",n),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function l(){if(_||F||!p)return;let e=document.getElementById("sec2-wsa-toggle").checked,t=document.getElementById("sec2-wsa-token").value.trim();if(e&&!t){window.showToast&&showToast(ServerI18n.t("security2ToastTokenRequiredWhenEnabled"),!1);return}if(g())try{let n=await window.csrfFetch("/admin/ws-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({require_token:e,token:t})}),f=await n.json().catch(()=>({}));n.ok?await E()&&window.showToast&&showToast(ServerI18n.t("security2ToastWsAuthSaved"),!0):window.showToast&&showToast(f.error||ServerI18n.t("security2ToastSaveFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{R()}}async function w(){if(!(_||F||!p||!await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("security2ResetWsTokenTitle"),subtitle:ServerI18n.t("cfmSubRotateWsToken"),severity:"warn",body:ServerI18n.t("security2RotateConfirmBody"),confirmLabel:ServerI18n.t("security2GenerateNewTokenLabel")}))&&g())try{let t=await window.csrfFetch("/admin/ws-auth/rotate",{method:"POST"}),n=await t.json().catch(()=>({}));if(t.ok){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}await E()&&window.showToast&&showToast(ServerI18n.t("security2ToastNewTokenGenerated"),!0)}else window.showToast&&showToast(n.error||ServerI18n.t("security2ToastRegenerateFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{R()}}function d(){let e=document.getElementById("sec2-wsa-token").value;if(!e){window.showToast&&showToast(ServerI18n.t("security2ToastTokenEmpty"),!1);return}window.AdminUtils.copyText(e,ServerI18n.t("security2ToastCopied"))}function i(){let e=document.getElementById("sec2-wsa-token");e.type=e.type==="password"?"text":"password";let t=e.type==="text",n=document.getElementById("sec2-wsa-reveal");n.setAttribute("aria-pressed",String(t)),n.textContent=ServerI18n.t(t?"security2WsAuthHideLabel":"security2WsAuthRevealLabel"),n.setAttribute("aria-label",n.textContent)}async function a(e){if(e==="reset-ws"&&(_||F||!p))return;let t={"revoke-tokens":{confirm:ServerI18n.t("security2ConfirmRevokeApiTokens"),url:"/admin/security/revoke-api-tokens",ok:f=>ServerI18n.t("security2ToastApiTokensRevoked",{n:f.revoked||0})},"revoke-firetoken":{confirm:ServerI18n.t("security2ConfirmRevokeFireToken"),url:"/admin/integrations/fire-token/revoke",ok:()=>ServerI18n.t("security2ToastFireTokenRevoked")},"reset-ws":{confirm:ServerI18n.t("security2ConfirmResetWsToken"),url:"/admin/ws-auth/rotate",ok:()=>ServerI18n.t("security2ToastWsTokenReset")}}[e];if(!(!t||!await window.HudConfirm?.open({icon:"\u26A0",title:t.title||ServerI18n.t("security2ConfirmDefaultTitle"),subtitle:t.subtitle||ServerI18n.t("cfmSubSecurityAction"),severity:t.severity||"warn",body:t.confirm,confirmLabel:t.confirmLabel||ServerI18n.t("security2ConfirmDefaultLabel")}))&&!(e==="reset-ws"&&!g()))try{let f=await window.csrfFetch(t.url,{method:"POST"}),I=await f.json().catch(()=>({}));if(!f.ok){window.showToast&&showToast(I.error||ServerI18n.t("security2ToastActionFailed"),!1);return}if(e==="reset-ws"){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}if(!await E())return}window.showToast&&showToast(t.ok(I),!0)}catch(f){console.error("Security danger action error:",f),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{e==="reset-ws"&&R()}}function s(){let e=document.getElementById("sec2-session-self-line");if(e){let f=(navigator.userAgent||"").match(/(Chrome|Firefox|Safari|Edg|Opera)\/[\d.]+/),I=navigator.platform||navigator.userAgentData?.platform||"",C=f?f[0].split("/")[0]:"Browser";e.textContent=ServerI18n.t("security2SessionSelfLine",{browser:C,platform:I})}let t=document.getElementById("sec2-tls-dot"),n=document.getElementById("sec2-tls-status");if(t&&n){let f=location.protocol==="https:";t.classList.add(f?"is-lime":"is-crimson"),n.textContent=f?ServerI18n.t("security2TlsEnabledHttps"):ServerI18n.t("security2TlsDisabledHttp")}}function r(){let e=document.getElementById("sec2-pw-form");e&&e.addEventListener("submit",D);let t=document.getElementById("sec2-pw-new");t&&t.addEventListener("input",n=>P(n.target.value)),document.getElementById("sec2-wsa-save")?.addEventListener("click",l),document.getElementById("sec2-wsa-rotate")?.addEventListener("click",w),document.getElementById("sec2-wsa-copy")?.addEventListener("click",d),document.getElementById("sec2-wsa-reveal")?.addEventListener("click",i),document.getElementById("sec2-wsa-toggle")?.addEventListener("change",$),document.getElementById("sec2-wsa-token")?.addEventListener("input",$),document.getElementById("sec2-ip-save")?.addEventListener("click",()=>m("ip")),document.getElementById("sec2-cors-save")?.addEventListener("click",()=>m("cors")),document.querySelectorAll("[data-sec-disclose]").forEach(n=>{n.addEventListener("click",()=>{let f=document.querySelector(`[data-sec-disclosure="${n.dataset.secDisclose}"]`);f&&(f.hidden=!f.hidden,n.setAttribute("aria-expanded",f.hidden?"false":"true"),f.hidden||document.getElementById("sec2-pw-current")?.focus())})}),document.querySelectorAll("[data-sec-danger]").forEach(n=>{n.dataset.secBound!=="1"&&(n.dataset.secBound="1",n.addEventListener("click",()=>a(n.dataset.secDanger)))}),s(),E(),S()}function u(){let e=document.querySelector(".admin-dash-grid"),t=document.getElementById(c);if(!e||!t)return;let n=(e.dataset.activeLeaf||e.dataset.activeRoute)==="security";t.style.display=n?"":"none",!(!n||t.dataset.bound)&&(t.dataset.bound="1",r())}function h(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",M()),u())}function o(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",h),document.addEventListener("admin-route-applied",u),h())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",o):o()})()});var ln=we(()=>{(function(){"use strict";let c="admin-backup-v2-page";var v=window.AdminUtils.escapeHtml;function p(){let o=e=>ServerI18n.t(e);return`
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
      </div>`}async function _(){try{let o=await fetch("/get_settings",{credentials:"same-origin"});if(!o.ok)throw new Error(o.status);let e=await o.json(),t=["password","token","secret","hash"],n={};Object.keys(e||{}).forEach(L=>{t.some(O=>L.toLowerCase().includes(O))||(n[L]=e[L])});let f=new Blob([JSON.stringify({exported_at:new Date().toISOString(),version:1,settings:n},null,2)],{type:"application/json"}),I=URL.createObjectURL(f),C=new Date().toISOString().replace(/[:.]/g,"-"),b=document.createElement("a");b.href=I,b.download="danmu-settings-"+C+".json",document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>URL.revokeObjectURL(I),4e3),window.showToast&&showToast(ServerI18n.t("backupSettingsSnapshotDownloaded"),!0)}catch(o){console.error("Settings snapshot error:",o),window.showToast&&showToast(ServerI18n.t("backupSnapshotFailed"),!1)}}let F=null;function B(){F=null;let o=document.getElementById("bk2-settings-apply");o&&(o.disabled=!0,o.title=ServerI18n.t("backupApplyDisabledTitle"))}async function M(){let o=document.getElementById("bk2-settings-upload"),e=document.getElementById("bk2-settings-diff"),t=document.getElementById("bk2-settings-apply"),n=o&&o.files&&o.files[0];if(!n){B(),window.showToast&&showToast(ServerI18n.t("backupSelectJsonFirst"),!1);return}try{let f=await n.text(),I=JSON.parse(f),C=I.settings||I;if(!C||typeof C!="object"||Array.isArray(C))throw new Error(ServerI18n.t("backupSettingsMustBeObject"));let b=await fetch("/get_settings",{credentials:"same-origin"}),L=b.ok?await b.json():{},O=[];new Set([...Object.keys(L),...Object.keys(C)]).forEach(H=>{let G=JSON.stringify(L[H]),k=JSON.stringify(C[H]);G!==k&&(G===void 0?O.push("+ "+H+": "+k):k===void 0?O.push("- "+H+": "+G):O.push("~ "+H+": "+G+" \u2192 "+k))}),e.textContent=O.length?O.join(`
`):ServerI18n.t("backupNoDiff"),e.hidden=!1,F=C,t&&(t.disabled=!1,t.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast&&showToast(ServerI18n.t("backupDiffCount",{n:O.length}),!0)}catch(f){console.error("Dry-run error:",f),B(),e.textContent=ServerI18n.t("backupParseFailedDetail",{msg:f&&f.message?f.message:String(f)}),e.hidden=!1,window.showToast&&showToast(ServerI18n.t("backupParseFailed"),!1)}}async function T(){let o=document.getElementById("bk2-settings-diff"),e=document.getElementById("bk2-settings-apply");if(!F){window.showToast&&showToast(ServerI18n.t("backupDryRunFirst"),!1);return}if(await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplySettingsConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreSettings"),severity:"danger",body:ServerI18n.t("backupApplySettingsConfirmBody"),confirmLabel:ServerI18n.t("backupApplyBtn")}))try{let n=await window.csrfFetch("/admin/settings/restore",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings:F})}),f=await n.json().catch(()=>({}));if(!n.ok){o&&(o.hidden=!1,o.textContent=ServerI18n.t("backupApplyFailedDetail",{details:JSON.stringify(f.details||f,null,2)})),window.showToast&&showToast(ServerI18n.t("backupSettingsApplyFailed"),!1);return}o&&(o.hidden=!1,o.textContent=ServerI18n.t("backupApplyCompleteHeader")+`
Applied `+(f.applied||[]).length+" settings"),F=null,e&&(e.disabled=!0,e.title=ServerI18n.t("backupApplyDisabledTitle")),window.showToast&&showToast(ServerI18n.t("backupSettingsApplied"),!0)}catch(n){o&&(o.hidden=!1,o.textContent=ServerI18n.t("backupApplyErrorDetail",{msg:n&&n.message?n.message:String(n)})),window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}async function P(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("backupClearHistoryConfirmTitle"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("backupClearHistoryConfirmBody"),confirmLabel:ServerI18n.t("backupClearHistoryConfirmLabel")}))try{(await window.csrfFetch("/admin/history/clear",{method:"POST"})).ok?window.showToast&&showToast(ServerI18n.t("backupHistoryCleared"),!0):window.showToast&&showToast(ServerI18n.t("backupClearFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}function D(){let o=document.getElementById("bk2-factory-confirm"),e=document.getElementById("bk2-factory-reset");!o||!e||(o.addEventListener("input",()=>{let t=o.value.trim()==="reset";e.classList.toggle("is-ready",t),e.disabled=!t}),e.addEventListener("click",E))}async function E(){let o=document.getElementById("bk2-factory-confirm"),e=document.getElementById("bk2-factory-reset");if((o?.value||"").trim()!=="reset"){window.showToast&&showToast(ServerI18n.t("backupEnterResetToConfirm"),!1);return}if(await window.HudConfirm?.open({icon:"\u2298",title:"Factory reset",subtitle:ServerI18n.t("cfmSubFactoryReset"),severity:"danger",body:ServerI18n.t("backupFactoryResetConfirmBody"),confirmLabel:ServerI18n.t("backupFactoryResetConfirmLabel")}))try{e&&(e.disabled=!0);let n=await window.csrfFetch("/admin/backup/factory-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:"reset"})}),f=await n.json().catch(()=>({}));if(!n.ok||!f.ok){window.showToast&&showToast(ServerI18n.t("backupFactoryResetFailed"),!1),e&&(e.disabled=!1);return}o&&(o.value=""),e&&(e.classList.remove("is-ready"),e.disabled=!0),window.showToast&&showToast(ServerI18n.t("backupFactoryResetDone"),!0),$()}catch{e&&(e.disabled=!1),window.showToast&&showToast(ServerI18n.t("backupFactoryResetNetworkError"),!1)}}function y(){document.getElementById("bk2-settings-download")?.addEventListener("click",_),document.getElementById("bk2-settings-dryrun")?.addEventListener("click",M),document.getElementById("bk2-settings-apply")?.addEventListener("click",T),document.getElementById("bk2-clear-history")?.addEventListener("click",P),document.getElementById("bk2-pack-export")?.addEventListener("click",A),document.getElementById("bk2-pack-dryrun")?.addEventListener("click",d),document.getElementById("bk2-pack-apply")?.addEventListener("click",i),document.getElementById("bk2-assets-export")?.addEventListener("click",q),document.getElementById("bk2-assets-dryrun")?.addEventListener("click",a),document.getElementById("bk2-assets-apply")?.addEventListener("click",s),D(),$(),x()}let g=null,R=null;async function $(){let o=document.getElementById("bk2-pack-summary");if(o)try{let e=await fetch("/admin/backup/manifest",{credentials:"same-origin"});if(!e.ok){o.textContent=ServerI18n.t("backupPreviewUnavailable");return}let t=await e.json(),n=(t.total_bytes/(1024*1024)).toFixed(2);o.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:t.file_count||0,mb:n})}catch{o.textContent=ServerI18n.t("backupPreviewFailedNetwork")}}function A(){let o=document.getElementById("bk2-pack-include-credentials")?.checked;window.location.href="/admin/backup/export"+(o?"?include_credentials=1":""),window.showToast?.(ServerI18n.t("backupDownloadingFullSnapshot"),!0)}async function x(){let o=document.getElementById("bk2-assets-summary");if(o)try{let e=await fetch("/admin/backup/assets/manifest",{credentials:"same-origin"});if(!e.ok){o.textContent=ServerI18n.t("backupAssetPreviewUnavailable");return}let t=await e.json(),n=(t.total_bytes/(1024*1024)).toFixed(2);o.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:t.file_count||0,mb:n})}catch{o.textContent=ServerI18n.t("backupAssetPreviewFailedNetwork")}}function q(){window.location.href="/admin/backup/assets/export",window.showToast?.(ServerI18n.t("backupDownloadingAssetPack"),!0)}let S={unsafe_path:"backupSkipUnsafePath",not_backup_file:"backupSkipNotBackupFile",admin_password:"backupSkipAdminPassword",read_failed:"backupSkipReadFailed",plugin_upload_disabled:"backupSkipPluginUploadDisabled",webhook_no_credentials:"backupSkipWebhookNoCredentials",webhook_invalid:"backupSkipWebhookInvalid",credential_invalid:"backupSkipCredentialInvalid",webhook_store_mismatch:"backupSkipWebhookStoreMismatch"},m={webhook_updated:"backupMergeWebhookUpdated",webhook_kept:"backupMergeWebhookKept",unreadable_file_kept:"backupMergeUnreadableKept",fire_token_legacy_ignored:"backupMergeFireTokenLegacy",ws_auth_turned_off:"backupMergeWsAuthOff"};function l(o){return!o||!o.length?[]:[""].concat(ServerI18n.t("backupMergedHeader")).concat(o.map(e=>{let t=e&&m[e.code];return"  "+e.path+" \u2014 "+(t?ServerI18n.t(t):e.reason)}))}function w(o){return(o||[]).map(e=>{let t=e&&S[e.code];return"  "+e.path+" \u2014 "+(t?ServerI18n.t(t):e.reason)})}async function d(){let e=document.getElementById("bk2-pack-upload")?.files?.[0];if(!e){window.showToast?.(ServerI18n.t("backupSelectTarGzFirst"),!1);return}if(e.size>16*1024*1024){window.showToast?.(ServerI18n.t("backupFileOver16MB"),!1);return}let t=new FormData;t.append("file",e);let n=document.getElementById("bk2-pack-diff"),f=document.getElementById("bk2-pack-apply");try{let I=await window.csrfFetch("/admin/backup/import?dry_run=true",{method:"POST",body:t}),C=await I.json().catch(()=>({}));if(!I.ok||!C.ok){n&&(n.hidden=!1,n.textContent=ServerI18n.t("backupValidateFailedDetail",{details:JSON.stringify(C.errors||C,null,2)})),window.showToast?.(ServerI18n.t("backupDryRunFailed"),!1),f&&(f.disabled=!0),g=null;return}if(n){n.hidden=!1;let b=[],L=C.manifest||{};b.push("manifest version: "+(L.version||"?")),b.push("generated_at: "+(L.generated_at?new Date(L.generated_at*1e3).toISOString():"\u2014")),C.credentials==="omitted"&&b.push(ServerI18n.t("backupCredentialsKept")),b.push(""),b.push("Will write "+(C.members?.length||0)+" files:"),(C.members||[]).forEach(O=>{b.push("  "+O.label+"/"+O.path.split("/").slice(1).join("/")+" ("+(O.size||0)+" B)")}),C.skipped?.length&&(b.push(""),b.push("Skipped "+C.skipped.length+" entries:"),b.push(...w(C.skipped))),b.push(...l(C.merged)),n.textContent=b.join(`
`)}g=e,f&&(f.disabled=!1,f.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupDryRunPassedCount",{n:C.members?.length||0}),!0)}catch(I){window.showToast?.(ServerI18n.t("backupDryRunErrorDetail",{msg:I.message||""}),!1)}}async function i(){if(!g){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyFullPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestorePack"),severity:"danger",body:ServerI18n.t("backupApplyFullPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyPackConfirmLabel")}))return;let e=new FormData;e.append("file",g);try{let n=await(await window.csrfFetch("/admin/backup/import",{method:"POST",body:e})).json().catch(()=>({})),f=document.getElementById("bk2-pack-diff");if(f){f.hidden=!1;let I=[];n.ok?(I.push("\u2713 "+ServerI18n.t("backupApplyCompleteHeader")),I.push(""),I.push("Applied "+(n.applied||0)+" files"),n.restart_required&&I.push("\u26A0 "+ServerI18n.t("backupRestartRequired")),n.skipped?.length&&(I.push("Skipped "+n.skipped.length+" entries:"),I.push(...w(n.skipped))),I.push(...l(n.merged))):(I.push("\u2717 "+ServerI18n.t("backupApplyFailedHeader")),n.restart_required&&I.push(ServerI18n.t("backupRestartRequired")),I.push(JSON.stringify(n.errors||n,null,2))),f.textContent=I.join(`
`)}if(n.ok){let I=n.restart_required?"backupPackAppliedRestartHint":"backupPackApplied";window.showToast?.(ServerI18n.t(I,{n:n.applied}),!0),g=null;let C=document.getElementById("bk2-pack-apply");C&&(C.disabled=!0)}else window.showToast?.(ServerI18n.t("backupApplyFailedHeader"),!1)}catch(t){window.showToast?.(ServerI18n.t("backupApplyErrorToast",{msg:t.message||""}),!1)}}async function a(){let e=document.getElementById("bk2-assets-upload")?.files?.[0];if(!e){window.showToast?.(ServerI18n.t("backupSelectAssetTarGzFirst"),!1);return}if(e.size>64*1024*1024){window.showToast?.(ServerI18n.t("backupAssetPackOver64MB"),!1);return}let t=new FormData;t.append("file",e);let n=document.getElementById("bk2-assets-diff"),f=document.getElementById("bk2-assets-apply");try{let I=await window.csrfFetch("/admin/backup/assets/import?dry_run=true",{method:"POST",body:t}),C=await I.json().catch(()=>({}));if(!I.ok||!C.ok){n&&(n.hidden=!1,n.textContent=ServerI18n.t("backupAssetValidateFailedDetail",{details:JSON.stringify(C.errors||C,null,2)})),window.showToast?.(ServerI18n.t("backupAssetDryRunFailed"),!1),f&&(f.disabled=!0),R=null;return}if(n){n.hidden=!1;let b=[],L=C.manifest||{};b.push("manifest version: "+(L.version||"?")),b.push("generated_at: "+(L.generated_at?new Date(L.generated_at*1e3).toISOString():"\u2014")),b.push(""),b.push("Will write "+(C.members?.length||0)+" asset files:"),(C.members||[]).forEach(O=>{b.push("  "+O.path+" ("+(O.size||0)+" B)")}),C.skipped?.length&&(b.push(""),b.push("Skipped "+C.skipped.length+" entries:"),C.skipped.forEach(O=>b.push("  "+O.path+" \u2014 "+O.reason))),n.textContent=b.join(`
`)}R=e,f&&(f.disabled=!1,f.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupAssetDryRunPassedCount",{n:C.members?.length||0}),!0)}catch(I){window.showToast?.(ServerI18n.t("backupAssetDryRunErrorDetail",{msg:I.message||""}),!1)}}async function s(){if(!R){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyAssetPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreAssets"),severity:"danger",body:ServerI18n.t("backupApplyAssetPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyAssetPackConfirmTitle")}))return;let e=new FormData;e.append("file",R);try{let n=await(await window.csrfFetch("/admin/backup/assets/import",{method:"POST",body:e})).json().catch(()=>({})),f=document.getElementById("bk2-assets-diff");if(f){f.hidden=!1;let I=[];n.ok?(I.push("\u2713 "+ServerI18n.t("backupAssetApplyCompleteHeader")),I.push(""),I.push("Applied "+(n.applied||0)+" files"),n.skipped?.length&&I.push("Skipped "+n.skipped.length+" (see above)")):(I.push("\u2717 "+ServerI18n.t("backupAssetApplyFailedHeader")),I.push(JSON.stringify(n.errors||n,null,2))),f.textContent=I.join(`
`)}if(n.ok){window.showToast?.(ServerI18n.t("backupAssetPackApplied",{n:n.applied}),!0),R=null;let I=document.getElementById("bk2-assets-apply");I&&(I.disabled=!0),x()}else window.showToast?.(ServerI18n.t("backupAssetApplyFailedHeader"),!1)}catch(t){window.showToast?.(ServerI18n.t("backupAssetApplyErrorToast",{msg:t.message||""}),!1)}}function r(){let o=document.querySelector(".admin-dash-grid"),e=document.getElementById(c);if(!o||!e)return;let t=(o.dataset.activeLeaf||o.dataset.activeRoute)==="backup";e.style.display=t?"":"none",!(!t||e.dataset.bound)&&(e.dataset.bound="1",y())}function u(){let o=document.getElementById("settings-grid");!o||document.getElementById(c)||(o.insertAdjacentHTML("beforeend",p()),r())}function h(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",u),document.addEventListener("admin-route-applied",r),u())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",h):h()})()});var dn=we(()=>{(function(){let c=p=>ServerI18n.t(p);function v(p,_,{act:F,order:B="votes",spotlight:M,liked:T=new Set,find:P="",unanswered:D=!1}){let E=M!==void 0,y=JSON.stringify([_,B,M,[...T],P,D,document.documentElement.lang]);if(p._snapshot===y)return;let g=p.contains(document.activeElement)&&document.activeElement.dataset.control;p._snapshot=y,p.replaceChildren();let R=_.filter(A=>E&&A.id===M||(!D||A.state!=="answered")&&(!P||A.text.toLowerCase().includes(P)));R.length||(p.textContent=_.length?ServerI18n.t("liveFeedNoMatches"):c("stageEmpty")),R.sort((A,x)=>E&&(x.id===M)-(A.id===M)||x.pinned-A.pinned||(A.state==="answered")-(x.state==="answered")||(B==="votes"?x.votes-A.votes:0)||x.created-A.created);for(let A of R){let l=function(w,d,i=!1){let a=document.createElement("button");a.type="button",a.dataset.control=A.id+d,a.textContent=w,a.disabled=i,a.onclick=()=>F(A.id,d,_),m.appendChild(a)};var $=l;let x=document.createElement("article"),q=document.createElement("strong");q.textContent=A.text;let S=document.createElement("small");E&&A.id===M&&(x.className="is-projected"),S.textContent=[E&&A.id===M&&c("stageOnAir"),A.pinned&&c("stagePinned"),A.source==="slido"&&"Slido",A.state!=="open"&&c("stage"+A.state),A.copies>1&&"\xD7 "+A.copies].filter(Boolean).join(" \xB7 "),x.append(q,S);let m=document.createElement("div");m.className="stage-line",E?(m.append(c("stageLikes")+" "+A.votes),l(c(A.pinned?"stageUnpin":"stagePin"),"pin"),l(c(M===A.id?"stageHide":"stageProject"),"project"),A.state!=="answered"&&l(c("stageanswered"),"answered"),A.state!=="later"&&l(c("stagelater"),"later"),A.state!=="open"&&l(c("stageReopen"),"open"),_.length>1&&l(c("stageMerge"),"merge")):l(c(T.has(A.id)?"stageLiked":"stageLike")+" \xB7 "+A.votes,"vote",T.has(A.id)||A.state==="answered"),x.append(m),p.append(x)}g&&Array.from(p.querySelectorAll("button")).find(A=>A.dataset.control===g)?.focus({preventScroll:!0})}window.StageBoard={render:v}})()});var cn=we(()=>{(function(){let c=B=>ServerI18n.t(B),v=(B,M,T=!1)=>`<button type="button" data-stage="${B}" class="admin-ui-action${T?" is-danger":""}">${c("stage"+M)}</button>`,p=(B,M)=>`<details><summary><span>${c("stage"+B)}</span><small data-summary="${B}"></small></summary>${M}</details>`;function _(){return`<div class="stage-tools" id="stage-tools">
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
          <div class="stage-list"></div>
        </div>`)}
      ${p("Density",`<label><input type="checkbox" data-auto> ${c("stageAdaptive")}</label>
        <p>${c("stageDensityNote")}</p>
        <div class="stage-line"><label>${c("stageExpiry")} <input data-age type="number" min="5" max="60" value="60"></label>
        ${v("density","Apply")}</div>`)}
    </div>`}function F(B,M){let T=m=>B.querySelector(m),P=T("[data-notice]"),D=T('[data-stage="notice"]'),E=B.closest(".admin-broadcast-page").querySelector("[data-pressure]"),y,g=!1;function R(){T("[data-length]").textContent=P.value.length+" / 500",D.disabled=g||!y||y.stopped||y.stage.rehearsing||!P.value.trim()}P.addEventListener("input",R),R();async function $(m,l="control"){try{let w=await window.csrfFetch("/admin/broadcast/"+l,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m)});if(w.status===409)return window.showToast?.(c("stageChanged"),!1),M();if(!w.ok)throw new Error;l==="send"?(P.value.trim()===m.text&&(P.value=""),window.showToast?.(c("stageSent"),!0)):m.action==="density"&&window.showToast?.(c("stageDone"),!0)}catch{window.showToast?.(c("stageFailed"),!1)}await M()}async function A(m,l,w){let d=y?.control_version??null,i;if(l==="merge"){let a=document.createElement("select");if(a.className="admin-ui-select",a.setAttribute("aria-label",c("stageMergeInto")),w.filter(s=>s.id!==m).forEach(s=>a.add(new Option(s.text,s.id))),!await window.HudConfirm.open({title:c("stageMergeInto"),body:a,confirmLabel:c("stageMerge")}))return;i=a.value}return $({action:"question",id:m,operation:l,target:i,expected_version:d})}B.addEventListener("click",async m=>{let l=m.target.closest("[data-stage]");if(!l||!y)return;let w=l.dataset.stage,d=y?.control_version??null;if((w==="stop"||w==="discard")&&!await window.HudConfirm.open({titleText:l.textContent,severity:"danger",bodyText:c(w==="stop"?"stageStopNote":"stageDiscardNote"),confirmLabel:l.textContent}))return;let i={action:w,expected_version:d};if(w==="notice"){let a=P.value.trim();if(!a||g)return;let s=T("[data-kind]").value;g=!0,R();try{await $({text:a,expected_version:d,layout:s==="local"?"scroll":s,localOnly:s==="local"},"send")}finally{g=!1,R()}return}w==="sample"&&Object.assign(i,{count:Number(T("[data-count]").value),size:Number(T("[data-size]").value),text:T("[data-sample-text]").value||c("stageSample"),color:T("[data-color]").value,effect:T("[data-effect]").checked}),w==="questions"&&(i.enabled=l.checked),w==="density"&&Object.assign(i,{enabled:T("[data-auto]").checked,seconds:Number(T("[data-age]").value)}),l.disabled=!0;try{await $(i)}finally{l.disabled=!1,y&&S(y)}});function x(){if(!y)return;let m=y.stage;window.StageBoard.render(T(".stage-list"),m.questions,{act:A,order:T("[data-sort]").value,spotlight:m.spotlight,find:T("[data-find]").value.trim().toLowerCase(),unanswered:T("[data-unanswered]").checked})}T("[data-sort]").onchange=x,T("[data-find]").oninput=x,T("[data-unanswered]").onchange=x;let q;function S(m){if(!m?.stage)return;y=m;let l=m.stage,w=l.pending,d=m.queue_size+w.count;E.textContent=[m.stopped?c("stageStopped"):l.rehearsing?c("stageRehearsal"):"",l.confirmed!=null?c("stageConfirmed")+" "+l.confirmed+" / "+m.overlay_count:"",c("stageWaiting")+" "+d,w.count>(w.expiring||0)?c("stageEstimate")+" "+w.seconds+" s":"",w.expiring?c("stageExpiring")+" "+w.expiring:"",c("stageActive")+" "+w.active+" / "+(w.cap||"\u221E")].filter(Boolean).join(" \xB7 ");let i=E.closest(".admin-broadcast-page")?.querySelector("[data-bc-lost]");i&&(i.hidden=!w.lost,w.lost&&(i.querySelector("[data-bc-lost-text]").textContent=ServerI18n.t("stageLost",{n:w.lost}))),T('[data-stage="discard"]').disabled=!d,T('[data-stage="stop"]').disabled=!!m.stopped,T('[data-stage="rehearse"]').hidden=l.rehearsing,T('[data-stage="rehearse"]').disabled=!!m.stopped||!m.overlay_count||m.session?.status==="live",T('[data-stage="finish"]').hidden=!l.rehearsing,T("[data-samples]").hidden=!l.rehearsing,R();let a=m.stopped?c("stageStopped"):m.session?.status==="live"?c("stageLiveNote"):m.overlay_count?"":ServerI18n.t("uiDisplayNoClients");T("[data-practice-note]").textContent=!l.rehearsing&&a||c("stagePracticeNote");let s=m.stopped?c("stageStopped"):l.rehearsing?c("stageRehearsal"):m.mode==="standby"?c("stageStandbyNotice"):"";T("[data-notice-note]").hidden=!s,T("[data-notice-note]").textContent=s,T('[data-summary="Board"]').textContent=l.questions_enabled?(l.spotlight?c("stageOnAir")+" \xB7 ":"")+l.questions.length:ServerI18n.t("notifStateDisabled"),T('[data-summary="Density"]').textContent=l.adaptive?l.max_age+" s":ServerI18n.t("notifStateDisabled"),T('[data-stage="questions"]').checked=l.questions_enabled,T("[data-questions]").hidden=!l.questions_enabled,q!==String(l.adaptive)+l.max_age&&(T("[data-auto]").checked=l.adaptive,T("[data-age]").value=l.max_age,q=String(l.adaptive)+l.max_age),x()}return S}window.AdminStage={template:_,bind:F}})()});var un=we(()=>{(function(){"use strict";let c="admin-broadcast-v2-page",v="/admin/broadcast/status",p="/admin/broadcast/toggle",_={mode:null},F=0,B=null,M,T,P;async function D(){let e=++F;try{let t=await fetch(v,{credentials:"same-origin"});if(!t.ok)return!1;let n=await t.json();return e!==F||!["live","standby"].includes(n.mode)?!1:(B=n.session||null,_=n,M?.(n),Number.isInteger(n.overlay_count)&&n.overlay_count>=0?P=n.overlay_count:E(e),y(),s(),!0)}catch{return!1}}async function E(e){let t=null;try{let n=await fetch("/overlay_status",{credentials:"same-origin"});if(n.ok){let f=(await n.json()).overlay_count;Number.isInteger(f)&&f>=0&&(t=f)}}catch{}e===F&&(P=t,y(),s())}function y(){document.dispatchEvent(new CustomEvent("admin-overlay-state",{detail:{session:B,live:_.mode==null?null:_.mode==="live",count:P,lost:_.stage?.pending?.lost??null}}))}async function g(e,t){try{let n=await window.csrfFetch(p,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:e,...t})});if(!n.ok){if(n.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),!1;let f=await n.json().catch(()=>({}));throw new Error(f&&f.error?f.error:`HTTP ${n.status}`)}return _={..._,...await n.json(),stopped:!1},M?.(_),F+=1,y(),!0}catch(n){return console.warn("[admin-broadcast] toggle failed:",n),window.showToast&&window.showToast(ServerI18n.t("broadcastToastToggleFailed",{msg:n&&n.message||""}),!1),!1}}function R(e,t){let n=e==null?"uiDisplayUnknown":e?t>0?"uiDisplayOn":"uiDisplayEnabled":"uiDisplayOff",f=t==null?ServerI18n.t("uiDisplayCountUnknown"):t===0?ServerI18n.t("uiDisplayNoClients"):ServerI18n.t("setupWizardReadyDisplayOk",{n:t});return ServerI18n.t(n)+" \xB7 "+f}function $(e){return e?"broadcastBigPause":"broadcastBigResume"}async function A(e){let t=e?"standby":"live";if(!await D()||_.mode!==t||_.stage?.rehearsing)return window.showToast?.(ServerI18n.t("stageFailed"),!1),!1;let n={expected:t,expected_version:_.control_version},f=!!_.stopped,I=_.queue_size+(_.stage?.pending?.count||0);if(e&&(I||_.stopped)){let b=document.createElement("select");if(b.className="admin-ui-select",b.setAttribute("aria-label",ServerI18n.t("stageWaiting")),b.add(new Option(ServerI18n.t("stageKeep")+" \xB7 "+I,"play")),b.add(new Option(ServerI18n.t("stageDiscard"),"discard")),!await window.HudConfirm?.open({titleText:ServerI18n.t("stageResume"),body:I?b:ServerI18n.t("stageStopped"),confirmLabel:ServerI18n.t("stageResume")}))return!1;n.discard=b.value==="discard",n.resume=f}let C=await g(e?"live":"standby",n);return C||await D(),C&&window.showToast&&window.showToast(ServerI18n.t(e?"broadcastToastResumed":"broadcastToastPaused"),!0),s(),C}async function x(){return await D()?A(_.mode!=="live"):(window.showToast?.(ServerI18n.t("uiDisplayUnknown"),!1),!1)}async function q(){if(!_.control_version&&!await D()){window.showToast?.(ServerI18n.t("stageFailed"),!1);return}let e=_.control_version??null;if(await window.HudConfirm?.open({icon:"\u232B",title:ServerI18n.t("broadcastClearModalTitle"),subtitle:ServerI18n.t("cfmSubClearScreen"),severity:"danger",body:ServerI18n.t("broadcastClearModalBody"),confirmLabel:ServerI18n.t("broadcastClearScreenBtn")}))try{let n=await window.csrfFetch("/admin/overlay/clear",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_version:e})});if(n.status===409){window.showToast?.(ServerI18n.t("stageChanged"),!1),await D();return}n.ok?window.showToast&&showToast(ServerI18n.t("broadcastToastCleared"),!0):window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailedHttp",{status:n.status}),!1)}catch{window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailed"),!1)}}window.AdminOverlayControl={setDisplay:A,toggleDisplay:x,clearScreen:q,statusText:R,toggleKey:$};function S(){let e=t=>ServerI18n.t(t);return`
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
      </div>`}let m=0,l=!1,w=0,d=3e4;function i(){T&&window.EventSource&&T.readyState===window.EventSource.OPEN&&Date.now()-w<d||a()}async function a(){if(!l){l=!0,w=Date.now();try{!await D()&&_.mode==null&&(P=null,s())}finally{l=!1}}}function s(){let e=document.getElementById(c);if(!e)return;let t=_.mode==null?null:_.mode==="live",n=t&&P>0?"live":t===!1?"standby":"unavailable",f=(H,G)=>{H&&H.textContent!==G&&(H.textContent=G)};e.dataset.bcState=n;let I=e.querySelector("[data-bc-statedot]");I&&(I.dataset.state=n);let C=e.querySelector("[data-bc-statelabel]");C&&(f(C,R(t,P)),C.dataset.state=n);let b=e.querySelector("[data-bc-big]");b&&(b.disabled=t==null||!!_.stage?.rehearsing,b.dataset.i18n=b.disabled?P===void 0?"loading":"uiDisplayRetrying":$(t),_.stage?.rehearsing&&(b.dataset.i18n="stageRehearsal"),_.stopped&&(b.dataset.i18n="stageResume"),f(b,ServerI18n.t(b.dataset.i18n)));let L=B||{},O=!!(L.id||L.name),Y=e.querySelector("[data-bc-session-ctx]");Y&&(Y.hidden=!O),O&&f(e.querySelector("[data-bc-session-id]"),String(L.name||L.id))}function r(){let e=document.getElementById(c);e&&(M=window.AdminStage?.bind(e.querySelector("#stage-tools"),D),e.querySelector("[data-bc-big]")?.addEventListener("click",()=>A(_.mode!=="live")),e.querySelector("[data-bc-clear]")?.addEventListener("click",q))}function u(){let e=document.getElementById(c),t=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf,n=t==="overlay"||t==="broadcast";if(!document.hidden&&e&&(n||t==="live")?!T&&window.EventSource&&(T=new EventSource("/admin/broadcast/events"),T.onmessage=a):T&&(T.close(),T=null),e&&(e.style.display=n?"":"none"),!n&&t!=="live"||!e||document.hidden){clearInterval(m),m=0;return}s(),!m&&(a(),m=setInterval(i,5e3))}function h(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("afterbegin",S()),r(),u())}function o(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",h),document.addEventListener("admin-route-applied",u),document.addEventListener("visibilitychange",u),h())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",o):o()})()});var mn=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(X,ee){return window.ServerI18n?window.ServerI18n.t(X,ee):X}let p=["keyword","regex","rate_limit","fingerprint"],_={keyword:"ulWord",regex:"ulRegex",rate_limit:"ulRate",fingerprint:"blkMatchFingerprint"},F=["block","replace","allow","review"],B={block:"fltActBlock",replace:"fltActReplace",allow:"fltActAllow",review:"fltActReview"},M={keyword:["block","allow","review"],regex:["block","replace","allow","review"],rate_limit:["block"],fingerprint:["block"]},T={keyword:"modAddWordPlaceholder",regex:"blkPhRegex",rate_limit:"blkPhRate",fingerprint:"blkPhFingerprint"},P=[{value:"permanent",key:"msgDrawerPermanent"},{value:"session",key:"blkLifeSession"},{value:"3600",key:"msgDrawerDurationHour1"},{value:"86400",key:"msgDrawerDurationHour24"},{value:"604800",key:"msgDrawerDurationDay7"}];function D(X){switch(X.type){case"word":return{match:"keyword",action:"block"};case"keyword":return{match:"keyword",action:X.action};case"replace":return{match:"regex",action:"replace"};case"regex":return{match:"regex",action:X.action};case"rate_limit":return{match:"rate_limit",action:"block"};case"fingerprint":return{match:"fingerprint",action:"block"};default:return{match:"keyword",action:X.action||"block"}}}function E(X,ee){return X==="keyword"?ee==="block"?"word":"keyword":X==="regex"?ee==="replace"?"replace":"regex":X}function y(X){return X==="permanent"||X==="session"?{lifetime:X}:X==="keep"?{lifetime:"timed"}:{lifetime:"timed",duration_sec:parseInt(X,10)}}function g(X){let ee=new Date(X*1e3),oe=ae=>String(ae).padStart(2,"0"),V=`${oe(ee.getHours())}:${oe(ee.getMinutes())}`,Z=new Date;return ee.toDateString()===Z.toDateString()?V:`${ee.getMonth()+1}/${ee.getDate()} ${V}`}function R(X){return X.lifetime==="session"?v("blkLifeSession"):X.lifetime==="timed"&&X.expires_at?v("blkLifeUntil",{time:g(X.expires_at)}):v("msgDrawerPermanent")}function $(X){return X.type==="rate_limit"?v("blkRateSummary",{n:X.max_count||5,s:X.window_sec||60}):X.type==="replace"?`${X.pattern}  \u2192  ${X.replacement||""}`:X.pattern}let A=[{id:"url",key:"fltPresetUrl",pattern:"https?://[^\\s]+",action:"block"},{id:"allcaps",key:"fltPresetAllcaps",pattern:"^(?-i:(?!.*[a-z])(?=.*[A-Z][A-Z][A-Z])(?:.*?[A-Z]){8})",action:"review"},{id:"repeat",key:"fltPresetRepeat",pattern:"(.)\\1{6,}",action:"review"},{id:"emojionly",key:"blkPresetEmojiOnly",pattern:"^(?!\\s*$)(?:[\\U0001F000-\\U0001FAFF]\\uFE0F?|[\\u231A\\u231B\\u23E9-\\u23EC\\u23F0\\u23F3\\u25FD\\u25FE\\u2614\\u2615\\u2648-\\u2653\\u267F\\u2693\\u26A1\\u26AA\\u26AB\\u26BD\\u26BE\\u26C4\\u26C5\\u26CE\\u26D4\\u26EA\\u26F2\\u26F3\\u26F5\\u26FA\\u26FD\\u2705\\u270A\\u270B\\u2728\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2795-\\u2797\\u27B0\\u27BF\\u2B1B\\u2B1C\\u2B50\\u2B55]|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u21AA\\u2300-\\u23FF\\u25AA-\\u25FE\\u2600-\\u27BF\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299]\\uFE0F|[0-9#*]\\uFE0F?\\u20E3|\\u200D|\\s)+$",action:"block"}];function x(X,ee){return ee.find(oe=>oe.type==="regex"&&oe.pattern===X.pattern&&oe.action===X.action)}let q=[],S="all",m=null,l=!1,w=new Set,d=0,i=0,a=!0;function s(X,ee,oe){return X.map(V=>`<option value="${c(V)}"${V===oe?" selected":""}>${c(ee(V))}</option>`).join("")}function r(){return`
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
              ${s(p,X=>v(_[X]),"keyword")}
            </select>
            <select id="blockRuleAction" class="admin-ui-select" aria-label="${c(v("blkActionLabel"))}">
              ${s(F,X=>v(B[X]),"block")}
            </select>
            <select id="blockRuleLifetime" class="admin-ui-select" aria-label="${c(v("blkLifetimeLabel"))}">
              ${P.map(X=>`<option value="${X.value}">${c(v(X.key))}</option>`).join("")}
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
            ${["all"].concat(p).map(X=>`
              <button type="button" class="seg-item${X==="all"?" is-active":""}" data-scope="${X}">
                ${c(v(X==="all"?"fltChipAll":_[X]))}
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
      </div>`}function u(X){let ee=D(X),oe=c(X.id);return`
      <div class="hud-rule-row admin-block-row${X.enabled?"":" is-off"}" data-rule-id="${oe}" data-rule-type="${c(X.type)}"
        style="${X.enabled?"":"opacity:0.45"}">
        <span class="admin-block-row__pattern">${c($(X))}</span>
        <span class="admin-block-row__meta">
          <span>${c(v(_[ee.match]))}</span>
          <span class="admin-block-row__action" data-action="${c(ee.action)}">${c(v(B[ee.action]||"fltActBlock"))}</span>
          <span>${c(R(X))}</span>
          ${X.timeouts?`<span class="admin-block-row__warn" title="${c(v("blkTimedOutHint"))}">${c(v("blkTimedOut",{n:X.timeouts}))}</span>`:""}
        </span>
        <label class="admin-block-row__toggle" title="${c(X.enabled?v("enabled"):v("disabled"))}">
          <input type="checkbox" class="sr-only filter-toggle-cb" data-rule-id="${oe}" ${X.enabled?"checked":""} />
          <span class="admin-filter-toggle-dot ${X.enabled?"is-on":"is-off"}"></span>
        </label>
        <button class="admin-ui-chip block-rule-edit" type="button" data-rule-id="${oe}">${c(v("blkEdit"))}</button>
        <button class="filter-delete-btn" type="button" data-rule-id="${oe}" title="${c(v("deleteRule"))}" aria-label="${c(v("deleteRule"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function h(){let X=document.getElementById("blockRuleList");if(!X)return;let ee={all:q.length,keyword:0,regex:0,rate_limit:0,fingerprint:0};q.forEach(ae=>{ee[D(ae).match]+=1}),Object.keys(ee).forEach(ae=>{let fe=document.querySelector(`[data-scope-count="${ae}"]`);fe&&(fe.textContent=String(ee[ae]))}),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("moderation","blacklist",q.length||"");let oe=q.filter(ae=>ae.lifetime==="session").length,V=document.getElementById("blockRuleClearSession");V&&(V.hidden=oe===0);let Z=S==="all"?q:q.filter(ae=>D(ae).match===S);X.innerHTML=Z.map(u).join(""),o(Z.length===0),e()}function o(X){let ee=document.querySelector("[data-block-list-group]"),oe=document.querySelector("[data-block-empty]");if(!(!ee||!oe)&&(ee.hidden=X,oe.hidden=!X,oe.innerHTML="",!!X))if(window.AdminEmpty){let V=window.AdminEmpty.renderCustom({icon:"\u2298",title:v("blkEmpty"),accent:"var(--color-ink-error)"});V.dataset.emptyKind="filters",oe.appendChild(V)}else oe.innerHTML=`<div class="admin-block-empty" data-empty-kind="filters">${c(v("blkEmpty"))}</div>`}function e(){A.forEach(X=>{let ee=document.querySelector(`[data-flt-quick-id="${X.id}"]`);if(!ee)return;let oe=x(X,q),V=!!oe&&oe.enabled!==!1;ee.classList.toggle("is-active",V),ee.setAttribute("aria-pressed",V?"true":"false")})}let t=0;async function n(){let X=++t;try{let ee=await window.csrfFetch("/admin/filters/list");if(!ee.ok)throw new Error("HTTP "+ee.status);let oe=await ee.json();if(X!==t)return;q=Array.isArray(oe.rules)?oe.rules:[],a=oe.session_live!==!1}catch(ee){if(X!==t)return;console.error("Failed to fetch block rules:",ee),window.showToast(v("fetchFiltersFailed"),!1)}h(),f()}function f(){let X=I("blockRuleLifetime");if(!X)return;let ee=X.querySelector('option[value="session"]'),oe=a||!!(m&&m.lifetime==="session");ee&&(ee.hidden=!oe,ee.disabled=!oe),!oe&&X.value==="session"&&(X.value="permanent")}function I(X){return document.getElementById(X)}function C(){let X=I("blockRuleMatch").value,ee=I("blockRuleAction"),oe=M[X];Array.from(ee.options).forEach(V=>{V.disabled=oe.indexOf(V.value)===-1}),oe.indexOf(ee.value)===-1&&(ee.value=oe[0]),ee.disabled=oe.length===1,I("blockRuleInput").placeholder=v(T[X]),I("blockRuleReplacement").hidden=ee.value!=="replace",document.querySelectorAll("[data-block-rate]").forEach(V=>{V.hidden=X!=="rate_limit"})}function b(){let X=I("blockRuleMatch").value,ee=I("blockRuleAction").value,oe=I("blockRuleInput").value||"",V={type:E(X,ee),pattern:X==="regex"?oe:oe.trim(),action:ee,priority:parseInt(I("blockRulePriority").value,10)||0};return m&&m.type===V.type&&(V.type==="fingerprint"||V.type==="rate_limit")&&(V.action=m.action||ee),V.type==="replace"&&(V.replacement=I("blockRuleReplacement").value||""),V.type==="rate_limit"&&(V.max_count=parseInt(I("blockRuleMaxCount").value,10)||5,V.window_sec=parseFloat(I("blockRuleWindowSec").value)||60),Object.assign(V,y(I("blockRuleLifetime").value))}function L(X,ee){let oe=X&&X.code;return v(oe==="duplicate"?"blkErrDuplicate":oe==="invalid_regex"?"blkErrRegex":oe==="unsafe_regex"?"blkErrUnsafe":oe==="regex_timeout"?"blkErrTimeout":oe==="no_session"?"blkErrNoSession":oe==="save_failed"?"blkErrNotSaved":oe==="conflict"?"blkErrConflict":oe==="regex_busy"?"blkErrBusy":ee)}let O=0,Y=0;function H(){let X=I("blockRulePreview");X&&(X.textContent="",X.dataset.state="")}function G(){clearTimeout(O),O=setTimeout(k,500)}async function k(){let X=I("blockRulePreview");if(!X)return;let ee=I("blockRuleMatch").value,oe=b();if(!oe.pattern||ee==="rate_limit"||ee==="fingerprint"){H();return}let V=++Y;try{let Z=await window.csrfFetch("/admin/filters/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:oe})}),ae=await Z.json().catch(()=>({}));if(V!==Y)return;Z.ok?ae.timed_out?(X.dataset.state="fail",X.textContent=v("blkPreviewTimedOut")):ae.checked?(X.dataset.state=ae.matched?"hit":"",X.textContent=v("blkPreviewResult",{checked:ae.checked,matched:ae.matched})+(ae.samples&&ae.samples[0]?" "+v("blkPreviewExample",{text:ae.samples[0]}):"")):(X.dataset.state="",X.textContent=v("blkPreviewNoMessages")):(X.dataset.state="fail",X.textContent=L(ae,"testError"))}catch{V===Y&&H()}}function N(){d+=1,clearTimeout(O),Y+=1,H(),m=null,I("blockRuleInput").value="",I("blockRuleReplacement").value="",I("blockRuleMatch").value="keyword",I("blockRuleAction").value="block";let X=I("blockRuleLifetime"),ee=X.querySelector('option[value="keep"]');ee&&ee.remove(),X.value="permanent",I("blockRulePriority").value="0",I("blockRuleSubmit").textContent=v("modAddWordBtn"),I("blockRuleCancel").hidden=!0,C(),f()}function K(X){d+=1,m=X;let ee=D(X);I("blockRuleMatch").value=ee.match,C(),I("blockRuleAction").value=ee.action,I("blockRuleInput").value=X.pattern||"",I("blockRuleReplacement").value=X.replacement||"",I("blockRuleMaxCount").value=String(X.max_count||5),I("blockRuleWindowSec").value=String(X.window_sec||60),I("blockRulePriority").value=String(X.priority||0);let oe=I("blockRuleLifetime"),V=oe.querySelector('option[value="keep"]');if(V&&V.remove(),X.lifetime==="timed"&&X.expires_at){let Z=document.createElement("option");Z.value="keep",Z.textContent=R(X),oe.insertBefore(Z,oe.firstChild),oe.value="keep"}else oe.value=X.lifetime==="session"?"session":"permanent";C(),f(),I("blockRuleSubmit").textContent=v("blkSave"),I("blockRuleCancel").hidden=!1,I("blockRuleInput").focus()}async function U(){if(l)return;let X=b();if(!X.pattern&&X.type!=="rate_limit"){window.showToast(v("patternRequired"),!1),I("blockRuleInput").focus();return}let ee=m,oe=d,V=()=>oe===d,Z=ee?"/admin/filters/update":"/admin/filters/add",ae=ee?{rule_id:ee.id,updates:X}:X,fe=I("blockRuleSubmit"),Te=++i;l=!0,ee&&w.add(ee.id),fe&&(fe.disabled=!0);try{let Pe=await window.csrfFetch(Z,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ae)}),qe=await Pe.json().catch(()=>({}));if(ee&&Pe.status===404){V()&&N(),await n(),window.showToast(v("blkErrGone"),!1);return}if(!Pe.ok){window.showToast(L(qe,ee?"updateRuleFailed":"addRuleFailed"),!1);return}V()&&N(),await n(),ee?window.showToast(v("blkUpdated"),!0):window.AdminQuickAction&&qe.rule_id?window.AdminQuickAction.fire({label:v("blkAdded",{pattern:X.pattern||$(X)}),undo:{label:v("histUndo"),run:async()=>{if(!await W(qe.rule_id))throw new Error("remove failed")}}}):window.showToast(v("ruleAdded"),!0)}catch(Pe){console.error("Save block rule error:",Pe),window.showToast(v(ee?"updateRuleFailed":"addRuleFailed"),!1)}finally{ee&&w.delete(ee.id),Te===i&&(l=!1),fe&&(fe.disabled=!1)}}async function W(X){let ee=await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:X})});return ee.ok&&await n(),ee.ok}async function ie(X){let ee=q.find(V=>V.id===X);if(await window.HudConfirm?.open({icon:"\u2298",title:v("filtersDeleteTitle"),severity:"danger",bodyText:ee?$(ee):"",confirmLabel:v("filtersDeleteConfirm")}))try{await W(X)?(m&&m.id===X&&N(),window.showToast(v("ruleDeleted"),!0)):window.showToast(v("deleteRuleFailed"),!1)}catch(V){console.error("Delete block rule error:",V),window.showToast(v("deleteRuleFailed"),!1)}}let se={};async function de(X,ee){try{let oe=await window.csrfFetch("/admin/filters/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:X,updates:{enabled:ee}})}),V=await oe.json().catch(()=>({}));if(!oe.ok)return window.showToast(L(V,"updateRuleFailed"),!1),!1;let Z=q.find(ae=>ae.id===X);return Z&&(Z.enabled=ee),e(),!0}catch(oe){return console.error("Toggle block rule error:",oe),window.showToast(v("updateRuleFailed"),!1),!1}}function ge(X,ee){let oe=Array.from(document.querySelectorAll("#blockRuleList .admin-block-row")).find(ae=>ae.dataset.ruleId===X);if(!oe)return;let V=oe.querySelector(".filter-toggle-cb");V&&(V.checked=ee);let Z=oe.querySelector(".admin-filter-toggle-dot");Z&&(Z.classList.toggle("is-on",ee),Z.classList.toggle("is-off",!ee)),oe.classList.toggle("is-off",!ee),oe.style.opacity=ee?"":"0.45"}async function be(X,ee){let oe=se[X]||(se[X]={want:ee,busy:!1});if(oe.want=ee,oe.busy)return null;oe.busy=!0;try{let V;do if(V=oe.want,!await de(X,V))return await n(),!1;while(oe.want!==V);return ge(X,V),!0}finally{delete se[X]}}async function $e(){let X=q.filter(oe=>oe.lifetime==="session").length;if(await window.HudConfirm?.open({icon:"\u2298",title:v("blkClearSessionTitle"),severity:"danger",bodyText:v("blkClearSessionBody",{n:X}),confirmLabel:v("blkClearSession")}))try{let oe=await window.csrfFetch("/admin/filters/clear-session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),V=await oe.json().catch(()=>({}));if(!oe.ok)throw new Error("HTTP "+oe.status);window.showToast(v("blkClearedSession",{n:V.removed||0}),!0),await n()}catch(oe){console.error("Clear session rules error:",oe),window.showToast(v("deleteRuleFailed"),!1)}}async function Le(X){let ee=A.find(Z=>Z.id===X);if(!ee)return;let oe=v(ee.key),V=x(ee,q);if(V&&V.enabled===!1){await be(V.id,!0)&&(window.showToast(v("filtersToastEnabled",{label:oe}),!0),await n());return}if(V){let Z=await W(V.id).catch(()=>!1);window.showToast(Z?v("filtersToastDisabled",{label:oe}):v("filtersToastDisableFailed"),Z);return}try{let Z=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"regex",pattern:ee.pattern,action:ee.action,priority:50,lifetime:a?"session":"permanent"})});if(!Z.ok){let ae=await Z.json().catch(()=>({}));window.showToast(v("filtersToastEnableFailed",{msg:L(ae,"addRuleFailed")}),!1);return}window.showToast(v("filtersToastEnabled",{label:oe}),!0),await n()}catch{window.showToast(v("filtersToastEnableFailed",{msg:""}),!1)}}async function Q(){let X=I("filterTestText"),ee=I("filterTestResult"),oe=(X.value||"").trim();if(!oe){window.showToast(v("sampleTextRequired"),!1),X.focus();return}let V=b();if(!V.pattern&&V.type!=="rate_limit"){window.showToast(v("patternRequired"),!1),I("blockRuleInput").focus();return}ee.textContent=v("testing");try{let Z=await window.csrfFetch("/admin/filters/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:V,text:oe})}),ae=await Z.json().catch(()=>({}));if(!Z.ok){ee.textContent=L(ae,"testError");return}let fe={block:v("blocked"),replace:v("replaced"),allow:v("allowed"),review:v("fltActReview")}[ae.action]||v("noMatch");ee.dataset.verdict=ae.action||"pass",ee.textContent=ae.action==="replace"?`${fe} \u2192 ${ae.text||""}`:fe}catch(Z){console.error("Test block rule error:",Z),ee.textContent=v("testError")}}let te=6,le=[],ce=0,re=null;function pe(X){let ee=new Date(X*1e3),oe=V=>String(V).padStart(2,"0");return`${oe(ee.getHours())}:${oe(ee.getMinutes())}:${oe(ee.getSeconds())}`}let ve={BLOCK:"fltActBlock",REPLACE:"fltActReplace",MASK:"fltActReplace",ALLOW:"fltActAllow",REVIEW:"fltActReview"};function Ie(){let X=I("filterLiveLog");if(X){if(le.length===0){X.innerHTML=`<div class="admin-block-empty">${c(v("fltNoEvents"))}</div>`;return}X.innerHTML=le.map(ee=>{let oe=String(ee.action||"").toUpperCase(),V=ve[oe]?v(ve[oe]):oe,Z=String(ee.source||"").slice(0,16);return`<div class="admin-filter-log-row" data-action="${c(oe)}">
        <span class="admin-filter-log-row__time">${c(pe(ee.ts))}</span>
        <span class="admin-filter-log-row__action">${c(V)}</span>
        <span class="admin-filter-log-row__text">\u300C${c(ee.text_excerpt||"")}\u300D<span class="admin-filter-log-row__rule"> \u2014 ${c(v("blkLogRule",{pattern:ee.pattern||""}))}${Z?" \xB7 "+c(Z):""}</span></span>
      </div>`}).join("")}}async function Ae(){try{let X=await fetch(`/admin/filters/events?since=${ce}`,{credentials:"same-origin"});if(!X.ok)return;let ee=await X.json();if(!Array.isArray(ee.events)||ee.events.length===0)return;for(le.unshift(...ee.events);le.length>te;)le.pop();ce=ee.latest_seq||ce,Ie()}catch{}}function Me(X){I("blockRuleMatch").addEventListener("change",C),I("blockRuleAction").addEventListener("change",C),I("blockRuleMatch").addEventListener("change",G),I("blockRuleAction").addEventListener("change",G),I("blockRuleInput").addEventListener("input",G),I("blockRuleSubmit").addEventListener("click",U),I("blockRuleCancel").addEventListener("click",N),I("blockRuleInput").addEventListener("keydown",V=>{V.key==="Enter"&&!V.isComposing&&(V.preventDefault(),U())}),I("filterTestBtn").addEventListener("click",Q),I("filterTestText").addEventListener("keydown",V=>{V.key==="Enter"&&!V.isComposing&&(V.preventDefault(),Q())}),I("blockRuleClearSession").addEventListener("click",$e),X.querySelector("[data-flt-quick]").addEventListener("click",V=>{let Z=V.target.closest("[data-flt-quick-id]");Z&&Le(Z.dataset.fltQuickId)});let ee=I("blockRuleScope");ee.addEventListener("click",V=>{let Z=V.target.closest("[data-scope]");Z&&(S=Z.dataset.scope,ee.querySelectorAll("[data-scope]").forEach(ae=>ae.classList.toggle("is-active",ae===Z)),h())});let oe=I("blockRuleList");oe.addEventListener("change",V=>{let Z=V.target.closest(".filter-toggle-cb");if(!Z)return;be(Z.dataset.ruleId,Z.checked);let ae=Z.closest(".admin-block-row"),fe=ae?.querySelector(".admin-filter-toggle-dot");fe&&(fe.classList.toggle("is-on",Z.checked),fe.classList.toggle("is-off",!Z.checked)),ae&&(ae.style.opacity=Z.checked?"":"0.45")}),oe.addEventListener("click",V=>{let Z=V.target.closest(".filter-delete-btn");if(Z)return ie(Z.dataset.ruleId);let ae=V.target.closest(".block-rule-edit");if(ae){let fe=q.find(Te=>Te.id===ae.dataset.ruleId);fe&&!w.has(fe.id)&&K(fe)}}),re&&re(),re=window.AdminUtils.pollWhileVisible({el:()=>I("filterLiveLog"),intervalMs:4e3,tick:Ae})}function De(){let X=document.getElementById("settings-grid");if(!X)return;m=null,S="all",l=!1,i+=1,d+=1,X.insertAdjacentHTML("beforeend",r());let ee=document.getElementById("sec-blacklist");Me(ee),C(),Ie(),n()}let Be=!1;document.addEventListener("admin-route-applied",X=>{let ee=!!(X.detail&&X.detail.route==="moderation"&&X.detail.leaf==="blacklist");ee&&!Be&&document.getElementById("blockRuleList")&&n(),Be=ee});function Ce(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let X=()=>document.getElementById("settings-grid")&&!document.getElementById("sec-blacklist");new MutationObserver(()=>{X()&&De()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),X()&&De()}window.AdminBlockRules={viewOf:D,typeFor:E,lifetimePayload:y,ACTIONS_FOR_MATCH:M,QUICK:A,refresh:n},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ce):Ce()})()});var pn=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function v(){return`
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
    `}function p(P){var D=ServerI18n.t("fingerprintState_"+P),E="";return P==="blocked"?E=" is-crimson":P==="flagged"?E=" is-amber":P==="active"?E=" is-cyan":E=" is-mute",'<span class="admin-fp-state'+E+'">'+c(D)+"</span>"}function _(P){if(!P)return"\u2014";try{var D=new Date(P*1e3);return D.toLocaleTimeString()}catch{return String(P)}}function F(P){var D=document.getElementById("adminFingerprintTableWrap");if(D){if(!P||P.length===0){D.innerHTML="";var E=window.AdminEmpty.render("audience");E.dataset.emptyKind="fingerprints",D.appendChild(E);return}var y='<div class="admin-fp-row admin-fp-row--head"><span>'+c(ServerI18n.t("fingerprintCol_hash"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ip"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ua"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_msgs"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_rate"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_blocked"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_state"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_lastSeen"))+"</span></div>",g=P.map(function(R){var $=R.blocked|0,A=R.hash||"",x=A.slice(0,8);return'<div class="admin-fp-row admin-fp-data" data-fp-hash="'+c(A)+'"><span class="admin-fp-hash admin-identity-fp" title="'+c(A)+'">fp:'+c(x)+'</span><span class="admin-fp-ip admin-identity-ip">'+c(R.ip||"\u2014")+'</span><span class="admin-fp-ua" title="'+c(R.ua||"")+'">'+c(R.ua||"\u2014")+'</span><span class="admin-fp-num">'+(R.msgs|0)+'</span><span class="admin-fp-num">'+(R.rate_per_min|0)+'/m</span><span class="admin-fp-num '+($>0?"is-crimson":"is-mute")+'">'+$+"</span><span>"+p(R.state||"active")+'</span><span class="admin-fp-ts">'+c(_(R.last_seen))+"</span></div>"}).join("");D.innerHTML=y+g}}async function B(){var P=document.getElementById("adminFingerprintCount");try{var D=await fetch("/admin/fingerprints?limit=100",{method:"GET",credentials:"same-origin"});if(!D.ok)throw new Error("HTTP "+D.status);var E=await D.json(),y=E.records||[];if(F(y),P){var g=E.count||y.length,R=E.flagged!=null?E.flagged:y.filter(function(A){return A.state==="flagged"||A.state==="blocked"}).length;P.textContent=ServerI18n.t("fpCountSummary",{unique:g,flagged:R})}}catch(A){console.error("[admin-fingerprints] fetch failed:",A);var $=document.getElementById("adminFingerprintTableWrap");$&&($.innerHTML='<span class="hud-pill is-danger">'+c(ServerI18n.t("loadFingerprintsFailed"))+"</span>")}}async function M(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("fpResetTitle"),subtitle:ServerI18n.t("cfmSubResetFingerprints"),severity:"danger",body:ServerI18n.t("fingerprintResetConfirm"),confirmLabel:ServerI18n.t("fpResetConfirm")}))try{var D=await window.csrfFetch("/admin/fingerprints/reset",{method:"POST"});if(D.ok)window.showToast(ServerI18n.t("fingerprintResetOk")),await B();else{var E=await D.json().catch(function(){return{}});window.showToast(E.error||ServerI18n.t("fingerprintResetFailed"),!1)}}catch(y){console.error("[admin-fingerprints] reset error:",y),window.showToast(ServerI18n.t("fingerprintResetFailed"),!1)}}function T(){var P=document.getElementById("moderation-grid")||document.getElementById("settings-grid");if(!(!P||document.getElementById("sec-fingerprints"))){P.insertAdjacentHTML("beforeend",v());var D=document.getElementById("adminFingerprintRefreshBtn");D&&D.addEventListener("click",B);var E=document.getElementById("adminFingerprintResetBtn");E&&E.addEventListener("click",M)}}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",T),T(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById("sec-fingerprints"),intervalMs:1e4,tick:B}))})})()});var fn=we(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;let v=(r,u)=>{let h=window.ServerI18n?.t?.(r);return h&&h!==r?h:u||r};document.addEventListener("admin-route-mount",({detail:r})=>{if(r.route!=="widgets"||document.getElementById("sec-widgets"))return;let u=document.getElementById("assets-grid");u&&p(u)});function p(r){let u=document.createElement("div");u.id="sec-widgets",u.className="admin-widgets-page hud-page-stack lg:col-span-2";let h=location.origin+"/overlay";u.dataset.tpl="B",u.innerHTML=`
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
        </div>`,r.appendChild(u);let o=document.getElementById("widget-add"),e=u.querySelector("[data-ow-addmenu]");o.addEventListener("click",t=>{t.stopPropagation(),e.hidden=!e.hidden}),e.addEventListener("click",t=>{let n=t.target.closest("[data-ow-add]")?.dataset.owAdd;n&&(e.hidden=!0,B(n))}),document.addEventListener("click",t=>{!e.hidden&&!t.target.closest(".admin-ui-page-actions")&&(e.hidden=!0)}),document.getElementById("widget-clear-all").addEventListener("click",D),u.querySelector("[data-ow-copy]")?.addEventListener("click",()=>{let t=u.querySelector("[data-ow-obs-url]")?.textContent||"";window.AdminUtils.copyText(t,ServerI18n.t("widgetsToastUrlCopied"))}),F()}async function _(r,u="GET",h=null){let o={method:u,headers:{"Content-Type":"application/json"},credentials:"same-origin"};if(h){let t=document.querySelector('meta[name="csrf-token"]');t&&(o.headers["X-CSRF-Token"]=t.content),o.body=JSON.stringify(h)}return(await fetch("/admin/widgets/"+r,o)).json()}async function F(){try{let r=await _("list");y(r.widgets||[])}catch(r){console.error("[admin-widgets] Load failed:",r)}}async function B(r){let u={scoreboard:{title:"Score",teams:[{name:"Team A",score:0,color:"#38bdf8"},{name:"Team B",score:0,color:"#fbbf24"}],position:"top-left"},ticker:{messages:["Welcome!","Subscribe for updates"],speed:60,position:"bottom-center"},label:{text:"Hello World",fontSize:28,position:"top-right"}};try{await _("create","POST",{type:r,config:u[r]||{}}),F()}catch(h){console.error("[admin-widgets] Create failed:",h)}}async function M(r){let u=ServerI18n.t("widgetDeleteConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteWidget"),severity:"danger",body:u,confirmLabel:ServerI18n.t("widgetsDeleteConfirmBtn")}))try{await _("delete","POST",{id:r}),F()}catch(o){console.error("[admin-widgets] Delete failed:",o)}}async function T(r,u){try{await _("update","POST",{id:r,config:u}),F()}catch(h){console.error("[admin-widgets] Update failed:",h)}}async function P(r,u,h){try{await _("score","POST",{id:r,team_index:u,delta:h}),F()}catch(o){console.error("[admin-widgets] Score update failed:",o)}}async function D(){let r=ServerI18n.t("widgetClearConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsClearTitle"),subtitle:ServerI18n.t("cfmSubClearWidgets"),severity:"danger",body:r,confirmLabel:ServerI18n.t("clearAll")}))try{await _("clear","POST",{}),F()}catch(h){console.error("[admin-widgets] Clear failed:",h)}}let E=["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right","center"];function y(r){let u=document.getElementById("widgets-list");if(u){if(u.innerHTML="",l(r),r.length===0){let h=window.AdminEmpty.renderCustom({icon:"\u2B1A",title:ServerI18n.t("widgetNone"),desc:ServerI18n.t("widgetsEmptyDesc"),actionLabel:ServerI18n.t("widgetsEmptyAction"),action:()=>document.getElementById("widget-add")?.click()});h.dataset.emptyKind="widgets",u.appendChild(h);return}r.forEach(h=>{u.appendChild(x(h))})}}let g={scoreboard:"\u25A6",ticker:"\u224B",label:"\u25AD"};function R(r){return v("widgetPos_"+String(r||"top-left").replace("-","_"),r||"")}function $(r){let u=r.config||{},h="";r.type==="scoreboard"?h=(u.teams||[]).map(e=>`${e.name} ${e.score}`).join(" \xB7 "):r.type==="ticker"?(h=(u.messages||[])[0]||"",h&&(h=`\u300C${h}\u300D`)):r.type==="label"&&(h=u.text?`\u300C${u.text}\u300D`:"");let o=R(r.position);return h?`${h} \xB7 ${o}`:o}function A(r){return r==="scoreboard"?v("widgetScoreboard"):r==="ticker"?v("widgetTicker"):r==="label"?v("widgetLabel"):r}function x(r){let u=document.createElement("div");u.className="admin-widget-card",r.visible!==!1&&u.classList.add("is-on");let h=document.createElement("button");h.type="button",h.className="admin-widget-summary",h.setAttribute("aria-expanded","false"),h.innerHTML='<span class="admin-widget-summary-icon" aria-hidden="true">'+c(g[r.type]||"\u25AB")+'</span><span class="admin-widget-summary-name">'+c(A(r.type))+'</span><span class="admin-widget-summary-text">'+c($(r))+"</span>"+(r.visible===!1?'<span class="admin-widget-summary-off">'+c(v("widgetHiddenChip"))+"</span>":"")+'<span class="admin-widget-summary-chev" aria-hidden="true">\u203A</span>',u.appendChild(h);let o=document.createElement("div");o.className="admin-widget-card-body",o.hidden=!0,h.addEventListener("click",()=>{o.hidden=!o.hidden,h.setAttribute("aria-expanded",o.hidden?"false":"true"),u.classList.toggle("is-open",!o.hidden)});let e=s(v("widgetPosition"),E,r.position,I=>T(r.id,{position:I}));o.appendChild(e),r.type==="scoreboard"?w(o,r):r.type==="ticker"?d(o,r):r.type==="label"&&i(o,r);let t=document.createElement("div");t.className="admin-widget-card-actions";let n=document.createElement("button");n.type="button",n.className="admin-ui-action admin-widget-card-action",n.textContent=r.visible?v("widgetHide"):v("widgetShow"),n.addEventListener("click",()=>T(r.id,{visible:!r.visible})),t.appendChild(n);let f=document.createElement("button");return f.type="button",f.className="admin-ui-action is-danger admin-widget-card-action",f.textContent=v("remove"),f.addEventListener("click",()=>M(r.id)),t.appendChild(f),o.appendChild(t),u.appendChild(o),u}let q={"top-left":[0,0],"top-center":[1,0],"top-right":[2,0],center:[1,1],"bottom-left":[0,2],"bottom-center":[1,2],"bottom-right":[2,2]};function S(r,u){let h="top-left",o=1/0;for(let[e,[t,n]]of Object.entries(q)){let f=r-t/2,I=u-n/2,C=f*f+I*I;C<o&&(o=C,h=e)}return h}function m(r){let u=r.config||{};return r.type==="scoreboard"?(u.teams||[]).map(h=>`${h.name} ${h.score}`).join("  ")||v("widgetScoreboard"):r.type==="ticker"?(u.messages||[])[0]||v("widgetTicker"):r.type==="label"?u.text||v("widgetLabel"):r.type}function l(r){let u=document.querySelector("[data-ow-stage]");if(u){if(u.innerHTML="",!r.length){u.innerHTML='<span class="admin-ow-stage-empty">'+c(v("widgetsStageEmpty"))+"</span>";return}r.forEach(h=>{let o=document.createElement("div");o.className="admin-ow-box is-"+(h.position||"top-left"),h.visible===!1&&o.classList.add("is-off"),o.dataset.owBox=h.id,o.draggable=!0,o.textContent=m(h),o.title=A(h.type),o.addEventListener("dragend",e=>{let t=u.getBoundingClientRect();if(!t.width||!t.height)return;let n=(e.clientX-t.left)/t.width,f=(e.clientY-t.top)/t.height;if(n<0||n>1||f<0||f>1)return;let I=S(n,f);I!==h.position&&T(h.id,{position:I})}),u.appendChild(o)})}}function w(r,u){let h=u.config||{},o=a(window.ServerI18n?.t?.("widgetScoreboardTitle")||"TITLE",h.title||"",e=>T(u.id,{title:e}));r.appendChild(o),(h.teams||[]).forEach((e,t)=>{let n=document.createElement("div");n.className="admin-widget-team";let f=document.createElement("input");f.type="color",f.value=e.color||"#38bdf8",f.className="admin-widget-team-color",f.addEventListener("change",()=>{let O=[...h.teams];O[t]={...O[t],color:f.value},T(u.id,{teams:O})}),n.appendChild(f);let I=document.createElement("input");I.type="text",I.value=e.name,I.className="admin-widget-input",I.addEventListener("change",()=>{let O=[...h.teams];O[t]={...O[t],name:I.value},T(u.id,{teams:O})}),n.appendChild(I);let C=document.createElement("span");C.className="admin-widget-team-score",C.textContent=e.score,n.appendChild(C);let b=document.createElement("button");b.type="button",b.className="admin-widget-step",b.textContent="\u2212",b.addEventListener("click",()=>P(u.id,t,-1)),n.appendChild(b);let L=document.createElement("button");L.type="button",L.className="admin-widget-step",L.textContent="+",L.addEventListener("click",()=>P(u.id,t,1)),n.appendChild(L),r.appendChild(n)})}function d(r,u){let h=u.config||{},o=document.createElement("div");o.className="admin-widget-row";let e=document.createElement("span");e.className="lbl",e.textContent=window.ServerI18n?.t?.("speed")||"SPEED",o.appendChild(e);let t=document.createElement("input");t.type="range",t.min="10",t.max="200",t.value=h.speed||60,t.style.flex="1",t.addEventListener("change",()=>{T(u.id,{speed:parseInt(t.value)})}),o.appendChild(t);let n=document.createElement("span");n.style.cssText="min-width:38px;font-family:var(--font-mono);font-size:13px;color: var(--color-ink-accent);text-align:right",n.textContent=t.value,t.addEventListener("input",()=>{n.textContent=t.value}),o.appendChild(n),r.appendChild(o);let f=document.createElement("div");f.className="admin-widget-row",f.style.alignItems="flex-start";let I=document.createElement("span");I.className="lbl",I.textContent=window.ServerI18n?.t?.("widgetTickerMessages")||"MESSAGES",f.appendChild(I);let C=document.createElement("textarea");C.className="admin-widget-textarea",C.value=(h.messages||[]).join(`
`),C.rows=3,C.placeholder=ServerI18n.t("widgetTickerPlaceholder"),C.addEventListener("change",()=>{let b=C.value.split(`
`).filter(L=>L.trim());T(u.id,{messages:b})}),f.appendChild(C),r.appendChild(f)}function i(r,u){let h=u.config||{};r.appendChild(a(window.ServerI18n?.t?.("widgetLabelText")||"TEXT",h.text||"",o=>T(u.id,{text:o}))),r.appendChild(a(window.ServerI18n?.t?.("size")||"SIZE",String(h.fontSize||24),o=>T(u.id,{fontSize:parseInt(o)||24}),"number"))}function a(r,u,h,o="text"){let e=document.createElement("div");e.className="admin-widget-row";let t=document.createElement("span");t.className="lbl",t.textContent=r,e.appendChild(t);let n=document.createElement("input");return n.type=o,n.value=u,n.className="admin-widget-input",n.addEventListener("change",()=>h(n.value)),e.appendChild(n),e}function s(r,u,h,o){let e=document.createElement("div");e.className="admin-widget-row";let t=document.createElement("span");t.className="lbl",t.textContent=r,e.appendChild(t);let n=document.createElement("select");return n.className="admin-widget-select",u.forEach(f=>{let I=document.createElement("option");I.value=f,I.textContent=f,f===h&&(I.selected=!0),n.appendChild(I)}),n.addEventListener("change",()=>o(n.value)),e.appendChild(n),e}})})()});var vn=we(()=>{(function(){"use strict";if(!document.body||!document.body.classList.contains("admin-body"))return;let c=["live","polls","moderation","viewer","widgets","effects","assets","system","history","notifications","audience","overlay","about"];function v(){let H=window.ADMIN_ROUTES||{},G={};return c.forEach(k=>{let N=H[k];N&&N.title&&(G[k]={title:N.title})}),G}let p=[{labelKey:"styleThemePacks",route:"viewer/themes",section:"sec-themes"},{labelKey:"cmdkSettingViewerDefaults",route:"viewer/defaults",section:"sec-viewer-config-defaults"},{labelKey:"cmdkSettingViewerTheme",route:"viewer/page",section:"sec-viewer-theme"},{labelKey:"cmdkSettingViewerLimits",route:"viewer/limits",section:"sec-viewer-config-limits"},{labelKey:"overlayLayoutFoldTitle",route:"overlay",section:"sec-overlay-layout"},{labelKey:"cmdkSettingBlacklist",route:"moderation/blacklist",section:"sec-blacklist"},{labelKey:"cmdkSettingRatelimit",route:"moderation/ratelimit",section:"sec-ratelimit"},{labelKey:"cmdkSettingEffects",route:"effects",section:"sec-effects"},{labelKey:"cmdkSettingEffectsMgmt",route:"effects",section:"sec-effects-mgmt"},{labelKey:"adminRouteTitle_security",route:"system/security",section:"admin-security-v2-page"},{labelKey:"adminRouteTitle_backup",route:"system/backup",section:"admin-backup-v2-page"},{labelKey:"adminRouteTitle_integrations",route:"system/integrations",section:"sec-extensions-overview"},{labelKey:"tabExtPlugins",route:"system/plugins",section:"sec-plugins"},{labelKey:"tabExtApiKeys",route:"system/api-tokens",section:"sec-api-tokens-overview"},{labelKey:"adminRouteTitle_firetoken",route:"system/firetoken",section:"sec-firetoken-overview"},{label:"Emoji",route:"assets/emojis",section:"sec-emojis"},{label:"Stickers",route:"assets/stickers",section:"sec-stickers"},{label:"Sounds",route:"assets/sounds",section:"sec-sounds"},{labelKey:"adminRouteTitle_fonts",route:"assets/fonts",section:"sec-fonts"},{labelKey:"tabExtWebhooks",route:"system/webhooks",section:"sec-webhooks"},{labelKey:"tabExtScheduler",route:"system/scheduler",section:"sec-scheduler"},{label:"Fingerprints",route:"moderation/bans",section:"sec-fingerprints"},{labelKey:"cmdkSettingSystemOverview",route:"system",section:"sec-system-overview"}],_=[{id:"actions",labelKey:"cmdkGroupActions",types:["action"]},{id:"pages",labelKey:"cmdkGroupPages",types:["route","setting","theme"]},{id:"messages",labelKey:"cmdkGroupMessages",types:["message","user"]}];function F(){let H=document.querySelector('meta[name="csrf-token"]');return H&&H.content||""}function B(H,G){if(typeof window.csrfFetch=="function")return window.csrfFetch(H,G);let k=Object.assign({credentials:"same-origin"},G||{}),N=new Headers(G&&G.headers||{});return N.set("X-CSRF-Token",F()),k.headers=N,fetch(H,k)}function M(H,G){typeof window.showToast=="function"&&window.showToast(H,G!==!1)}let T=[{id:"restart-effects",labelKey:"cmdkActionReloadEffects",subKey:"adminNavEffects",action:()=>B("/effects/reload",{method:"POST"}).then(H=>M(H.ok?ServerI18n.t("effectsReloadFallback"):ServerI18n.t("cmdkToastEffectsReloadFailed"),H.ok)).catch(()=>M(ServerI18n.t("cmdkToastEffectsReloadFailed"),!1))},{id:"overlay-off",labelKey:"broadcastBigPause",subKey:"adminNavOverlay",action:()=>window.AdminOverlayControl?.setDisplay(!1)},{id:"reset-poll",labelKey:"cmdkActionResetPoll",subKey:"adminNavPolls",action:()=>B("/admin/poll/reset",{method:"POST"}).then(H=>M(H.ok?ServerI18n.t("cmdkToastPollReset"):ServerI18n.t("cmdkToastPollResetFailed"),H.ok)).catch(()=>M(ServerI18n.t("cmdkToastPollResetFailed"),!1))},{id:"clear-history",labelKey:"cmdkActionClearHistory",subKey:"adminNavHistory",action:async()=>{if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("cmdkActionClearHistory"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("cmdkClearHistoryBody"),confirmLabel:ServerI18n.t("cmdkClearHistoryConfirm")}))return B("/admin/history/clear",{method:"POST"}).then(G=>M(G.ok?ServerI18n.t("cmdkToastHistoryCleared"):ServerI18n.t("cmdkToastHistoryClearFailed"),G.ok)).catch(()=>M(ServerI18n.t("cmdkToastHistoryClearFailed"),!1))}},{id:"logout",labelKey:"logout",sub:"",action:()=>fetch("/logout",{method:"POST",credentials:"same-origin"}).finally(()=>location.reload())},{id:"reload-page",labelKey:"cmdkActionReloadPage",sub:"",action:()=>location.reload()}],P=null,D=null,E=null,y="",g=[],R=[],$=0,A=null,x=null,q=null,S=15e3;function m(H){return String(H??"").replace(/[&<>"']/g,G=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[G])}function l(H,G){if(!G)return 0;let k=String(H||"").toLowerCase(),N=G.toLowerCase(),K=0,U=0,W=0,ie=0;for(;K<k.length&&U<N.length;)k[K]===N[U]?(U++,ie++,W+=2+ie):ie=0,K++;return U<N.length?-1:(k.startsWith(N)&&(W+=10),W)}function w(){let H=document.createElement("div");H.className="admin-cmdk",H.setAttribute("hidden",""),H.setAttribute("aria-hidden","true"),H.innerHTML=`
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
    `,document.body.appendChild(H),P=H,D=H.querySelector(".admin-cmdk-input"),E=H.querySelector(".admin-cmdk-list"),H.addEventListener("click",G=>{G.target.matches("[data-cmdk-close]")&&O()}),D.addEventListener("input",G=>{y=G.target.value,C()}),D.addEventListener("keydown",d),E.addEventListener("click",G=>{let k=G.target.closest("[data-cmdk-idx]");k&&($=parseInt(k.dataset.cmdkIdx,10)||0,a())})}function d(H){if(H.key==="Escape"){H.preventDefault(),O();return}if(H.key==="ArrowDown"){H.preventDefault(),i(1);return}if(H.key==="ArrowUp"){H.preventDefault(),i(-1);return}if(H.key==="Enter"){H.preventDefault(),a();return}}function i(H){if(!g.length)return;$=($+H+g.length)%g.length,b();let G=E.querySelector(`[data-cmdk-idx="${$}"]`);G&&G.scrollIntoView({block:"nearest"})}function a(){let H=g[$];if(H){if(H.type==="route")window.location.hash="#/"+H.route,O();else if(H.type==="setting")window.location.hash="#/"+H.route,setTimeout(()=>window.dispatchEvent(new Event("hashchange")),20),setTimeout(()=>{let G=document.getElementById(H.section);G&&(G.scrollIntoView({behavior:"smooth",block:"start"}),G.tagName==="DETAILS"&&!G.open&&(G.open=!0))},80),O();else if(H.type==="message")window.location.hash="#/live",O();else if(H.type==="user")window.location.hash="#/moderation/bans",setTimeout(()=>{let G=document.getElementById("sec-fingerprints");G&&G.scrollIntoView({behavior:"smooth",block:"start"})},80),O();else if(H.type==="theme"){let G=window.AdminThemes;(G&&G.activate?G.activate(H.id):Promise.resolve({ok:!1})).then(k=>{k.ok?(M(ServerI18n.t("cmdkThemeApplied",{name:H.label}),!0),q=null):M(ServerI18n.t("cmdkThemeApplyFailed"),!1)}).catch(()=>M(ServerI18n.t("cmdkThemeApplyFailed"),!1)),O()}else if(H.type==="action"){try{let G=H.action&&H.action();G&&typeof G.then=="function"&&G.catch(()=>{})}catch{}O()}}}let s={live:"adminNavGroupLive",overlay:"adminNavGroupLive",polls:"adminNavGroupLive",moderation:"adminNavGroupLive",viewer:"adminNavGroupAppearance",effects:"adminNavGroupAppearance",assets:"adminNavGroupAppearance",widgets:"adminNavGroupAppearance",system:"adminNavGroupSystem",history:"adminNavGroupSystem"};function r(H){return Object.entries(v()).map(([G,k])=>{let N=Math.max(l(k.title,H),l(G,H)),K=s[G];return{type:"route",route:G,label:k.title,sub:K?ServerI18n.t(K):"",score:N}}).filter(G=>G.score>=0)}function u(H){let G=v()[H];if(!G)return"";let k="adminRouteTitle_"+H,N=ServerI18n.t(k);return N!==k?N:G.title}function h(H){return p.map(G=>{let k=G.labelKey?ServerI18n.t(G.labelKey):G.label;return{type:"setting",route:G.route,tab:G.tab,section:G.section,label:u(G.route.split("/")[0])?`${u(G.route.split("/")[0])} \u203A ${k}`:k,sub:"",score:l(k,H)}}).filter(G=>G.score>=0)}function o(H){return A?(A.records||[]).map(k=>{let N=k.text||k.message||"",K=k.nickname||k.user||"guest",U=(k.timestamp||"").slice(11,19)||"\u2014",W=(k.fingerprint||k.fp||"").slice(0,8);return{type:"message",label:`${N}  \xB7  @${K}`,sub:W?`${U} \xB7 fp:${W}`:U,score:Math.max(l(N,H),l(K,H))}}).filter(k=>k.score>=0):[]}function e(H){if(!q)return[];let G=q.records||[],k=q.active||"";return G.map(N=>{let K=N.label||N.display_name||N.name||"",U=N.description||ServerI18n.t("cmdkThemeDefaultDesc"),W=N.name===k;return{type:"theme",id:N.name,label:W?ServerI18n.t("cmdkThemeActive",{name:K}):K,sub:U,score:Math.max(l(K,H),l(N.name||"",H),l(U,H))}}).filter(N=>N.score>=0)}function t(H){return T.map(G=>{let k=ServerI18n.t(G.labelKey),N=G.subKey?ServerI18n.t(G.subKey):G.sub;return{type:"action",id:G.id,label:k,sub:N,action:G.action,score:Math.max(l(k,H),l(G.id,H),l(N,H))}}).filter(G=>G.score>=0)}function n(H){return x?(x.records||[]).map(k=>{let N=k.fingerprint||k.fp||k.id||"",K=k.ip||k.last_ip||"",U=k.nickname||"";return{type:"user",label:U?`@${U}  \xB7  ${N.slice(0,12)}\u2026`:`${N.slice(0,12)}\u2026`,sub:`user \xB7 ${K||ServerI18n.t("cmdkIpUnknown")}`,score:Math.max(l(N,H),l(K,H),l(U,H))}}).filter(k=>k.score>=0):[]}async function f(){let H=Date.now(),G=[];(!A||H-A.at>S)&&G.push(fetch("/admin/history?hours=24&limit=50",{credentials:"same-origin"}).then(k=>k.ok?k.json():null).then(k=>{A={at:H,records:k&&k.records||[]}}).catch(()=>{A={at:H,records:[]}})),(!x||H-x.at>S)&&G.push(fetch("/admin/fingerprints?limit=50",{credentials:"same-origin"}).then(k=>k.ok?k.json():null).then(k=>{x={at:H,records:k&&k.records||[]}}).catch(()=>{x={at:H,records:[]}})),(!q||H-q.at>S)&&G.push(fetch("/admin/themes",{credentials:"same-origin"}).then(k=>k.ok?k.json():null).then(k=>{q={at:H,records:k&&k.themes||[],active:k&&k.active||""}}).catch(()=>{q={at:H,records:[],active:""}})),G.length&&await Promise.all(G)}let I={actions:5,pages:5,messages:4};async function C(){await f();let H=y.trim(),G={action:t(H),route:r(H),setting:h(H),theme:e(H),message:o(H),user:n(H)};g=[],R=[],_.forEach(k=>{let N=k.types.reduce((K,U)=>K.concat(G[U]||[]),[]).sort((K,U)=>U.score-K.score).slice(0,I[k.id]||5);N.length&&(R.push({id:k.id,labelKey:k.labelKey,from:g.length,count:N.length}),g=g.concat(N))}),$=0,b()}function b(){if(!g.length){E.innerHTML=`<li class="admin-cmdk-empty">${ServerI18n.t("cmdkEmptyResults")}</li>`;return}let H=[];R.forEach(G=>{H.push(`<li class="admin-cmdk-group" role="presentation">${m(ServerI18n.t(G.labelKey))}</li>`);for(let k=G.from;k<G.from+G.count;k++){let N=g[k],K=k===$;H.push(`
        <li class="admin-cmdk-row ${K?"is-active":""}"
            data-cmdk-idx="${k}" role="option" aria-selected="${K}">
          <span class="admin-cmdk-label">${m(N.label)}</span>
          <span class="admin-cmdk-sub">${m(N.sub||"")}</span>
          <span class="admin-cmdk-shortcut" aria-hidden="true">${K?"\u21B5":""}</span>
        </li>`)}}),E.innerHTML=H.join("")}function L(){P||w(),P.removeAttribute("hidden"),P.setAttribute("aria-hidden","false"),P.classList.add("is-open"),y="",D.value="",C(),setTimeout(()=>D.focus(),20)}function O(){P&&(P.setAttribute("hidden",""),P.setAttribute("aria-hidden","true"),P.classList.remove("is-open"))}function Y(){return!!(P&&!P.hasAttribute("hidden"))}window.AdminCommandPalette={open:L,close:O,isOpen:Y,toggle:()=>Y()?O():L()}})()});var hn=we(()=>{(function(){"use strict";let c="sec-sessions-overview";var v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},p={sessions:[],total:0,exportId:null,exportFormat:"csv",exportPii:!1,loading:!0};function _(a){if(a=Number(a)||0,a<=0)return"\u2014";var s=Math.floor(a/3600),r=Math.floor(a%3600/60),u=a%60;return s>0?s+"h "+r+"m":r>0?r+"m":u+"s"}function F(a){if(!a)return"\u2014";try{var s=typeof a=="number"?new Date(a<1e12?a*1e3:a):new Date(a);return s.toLocaleString(ServerI18n.dateLocale(),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return String(a)}}function B(){return'<div id="'+c+'" class="admin-sessions-page hud-page-stack lg:col-span-2" data-tpl="B"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("adminRouteTitle_sessions")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("sessionsPageNote")+'</p></div><form action="/admin/history/export" method="get" class="admin-ui-card"><label>'+ServerI18n.t("historyExportHours")+' <input class="admin-ui-input" type="number" name="hours" min="1" max="168" value="24" required></label> <select class="admin-ui-input" name="format" aria-label="'+ServerI18n.t("historyFileFormat")+'"><option value="csv">CSV</option><option value="json">JSON</option><option value="srt">SRT</option></select> <button class="admin-ui-action" type="submit">'+ServerI18n.t("backupDownloadBtn")+'</button></form><div class="admin-sessions-table" id="admin-sessions-table-body"></div><div class="admin-sx-export" data-sessions-export hidden></div></div>'}function M(){return'<div class="admin-sessions-th"><span>'+v(ServerI18n.t("sessionsColSession"))+"</span><span>"+v(ServerI18n.t("sessionsColMessages"))+"</span><span>"+v(ServerI18n.t("sessionsColViewers"))+"</span><span>"+v(ServerI18n.t("sessionsLabelDuration"))+"</span><span></span></div>"}function T(a){return a.name||ServerI18n.t("sessionsFallbackName",{id:(a.id||"").slice(0,12)})}function P(){var a=document.getElementById("admin-sessions-table-body");if(a){if(p.loading){window.AdminSkeletons?(a.innerHTML="",a.appendChild(window.AdminSkeletons.listRows({rows:5}))):a.innerHTML='<div class="admin-sessions-loading">'+ServerI18n.t("sessionsLoadingText")+"</div>";return}if(!p.sessions.length){a.innerHTML="";var s=window.AdminEmpty.render("sessions");s.dataset.emptyKind="sessions",a.appendChild(s);return}var r=p.sessions.map(function(u){var h=v(u.id||"");return'<div class="admin-sessions-tr'+(u.is_live?" is-live":"")+'" data-session-id="'+h+'" role="button" tabindex="0"><span class="admin-sessions-td-name">'+(u.is_live?'<span class="admin-sessions-livedot" aria-hidden="true"></span>':"")+v(T(u))+'<span class="admin-sessions-td-sub">'+v(F(u.started_at))+'</span></span><span class="admin-sessions-td-num">'+$(u.msg_count)+'</span><span class="admin-sessions-td-num">'+$(u.viewer_count)+'</span><span class="admin-sessions-td-num">'+v(_(u.duration_s))+'</span><button type="button" class="admin-sessions-export-btn" data-sessions-export-open="'+h+'">'+v(ServerI18n.t("sessionsExportBtn"))+" \u203A</button></div>"}).join("");a.innerHTML=M()+r}}var D=[{id:"csv",labelKey:"sessionsExportFmtCsv"},{id:"json",labelKey:"sessionsExportFmtJson"},{id:"srt",labelKey:"sessionsExportFmtSrt"}];function E(){var a=document.querySelector("[data-sessions-export]");if(a){if(!p.exportId){a.hidden=!0,a.innerHTML="";return}var s=p.sessions.find(function(u){return u.id===p.exportId});if(!s){p.exportId=null,a.hidden=!0,a.innerHTML="";return}var r=D.map(function(u){return'<button type="button" class="admin-sx-export__seg'+(u.id===p.exportFormat?" is-active":"")+'" data-sessions-export-fmt="'+u.id+'" aria-pressed="'+(u.id===p.exportFormat?"true":"false")+'">'+v(ServerI18n.t(u.labelKey))+"</button>"}).join("");a.hidden=!1,a.innerHTML='<div class="admin-sx-export__head"><h3 class="admin-sx-export__title">'+v(ServerI18n.t("sessionsExportTitle",{name:T(s)}))+'</h3><button type="button" class="admin-sx-export__close" data-sessions-export-close aria-label="'+v(ServerI18n.t("close"))+'">\xD7</button></div><div class="admin-sx-export__segs" role="group">'+r+'</div><label class="admin-sx-export__pii"><input type="checkbox" data-sessions-export-pii'+(p.exportPii?" checked":"")+' /><span><span class="admin-sx-export__pii-label">'+v(ServerI18n.t("sessionsExportPii"))+'</span><span class="admin-sx-export__pii-warn">'+v(ServerI18n.t("sessionsExportPiiWarn"))+'</span></span></label><div class="admin-sx-export__actions"><button type="button" class="admin-sx-export__secondary" data-sessions-replay>'+v(ServerI18n.t("sessionsReplayBtn"))+'</button><button type="button" class="admin-sx-export__primary" data-sessions-download>'+v(ServerI18n.t("sessionsDownloadBtn",{fmt:p.exportFormat.toUpperCase()}))+"</button></div>"}}function y(){if(p.exportId){var a="/admin/sessions/"+encodeURIComponent(p.exportId)+"/export?format="+encodeURIComponent(p.exportFormat)+"&include_pii="+(p.exportPii?"1":"0"),s=document.createElement("a");s.href=a,s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}}async function g(){var a=p.exportId;if(a)try{var s=await fetch("/admin/sessions/"+encodeURIComponent(a)+"/export?format=json",{credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status);var r=await s.json(),u=(r.records||[]).slice(0,500);if(!u.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}var h=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:u,speedMultiplier:1})});if(h.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!h.ok)throw new Error("HTTP "+h.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0),window.AdminReplayControls&&window.AdminReplayControls.notifyStarted()}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function R(){P(),E()}function $(a){return a==null||a===""||!isFinite(Number(a))?"\u2014":Number(a).toLocaleString()}function A(a){return a==null||a===""?NaN:typeof a=="number"?a*1e3:Date.parse(a)}function x(a){var s=Date.now(),r=a.filter(function(u){return u._explicit&&u.msg_count!=null}).map(function(u){var h=A(u.started_at),o=u.ended_at==null?s:A(u.ended_at);return[h,isNaN(o)?s:o]}).filter(function(u){return!isNaN(u[0])});return a.filter(function(u){if(u._explicit)return!0;var h=A(u.started_at),o=A(u.ended_at);return isNaN(h)?!0:(isNaN(o)&&(o=h),!r.some(function(e){return h<=e[1]&&o>=e[0]}))})}async function q(){p.loading=!0,P();try{var[a,s]=await Promise.all([fetch("/admin/session/archive?limit=100",{credentials:"same-origin"}),fetch("/admin/sessions?hours=168",{credentials:"same-origin"})]),r=[],u=[];if(a.ok){var h=await a.json();r=Array.isArray(h.sessions)?h.sessions:[],r.forEach(function(C){C._explicit=!0})}if(s.ok){var o=await s.json();u=Array.isArray(o.sessions)?o.sessions:[]}var e=r.slice(),t=new Set(r.map(function(C){return C.id}));u.forEach(function(C){t.has(C.id)||e.push(C)}),e.sort(function(C,b){return(A(b.started_at)||0)-(A(C.started_at)||0)});try{var n=await fetch("/admin/session/current",{credentials:"same-origin"});if(n.ok){var f=await n.json();if(f.status==="live"){var I=Object.assign({},f,{id:f.id,ended_at:null,is_live:!0,msg_count:f.message_count,viewer_count:f.viewer_count,duration_s:f.started_at?Math.max(0,Math.floor(Date.now()/1e3-Number(f.started_at))):null,_explicit:!0});e.unshift(I)}}}catch{}e=x(e),p.sessions=e,p.total=e.length}catch(C){console.error("[admin-sessions] fetch error:",C),p.sessions=[],p.total=0,window.showToast&&window.showToast(ServerI18n.t("sessionsToastLoadFailed",{msg:C.message||""}),!1)}finally{p.loading=!1,R()}}function S(a){a&&(window.location.hash="#/session-detail?id="+encodeURIComponent(a))}function m(a){p.exportId=a,E();var s=document.querySelector("[data-sessions-export]");s&&s.scrollIntoView({block:"nearest"})}function l(){var a=document.getElementById(c);a&&(a.addEventListener("click",function(s){var r=s.target.closest("[data-sessions-export-open]");if(r){s.stopPropagation(),m(r.dataset.sessionsExportOpen);return}if(s.target.closest("[data-sessions-export-close]")){p.exportId=null,E();return}var u=s.target.closest("[data-sessions-export-fmt]");if(u){p.exportFormat=u.dataset.sessionsExportFmt,E();return}if(s.target.closest("[data-sessions-replay]")){g();return}if(s.target.closest("[data-sessions-download]")){y();return}var h=s.target.closest(".admin-sessions-tr");h&&S(h.dataset.sessionId||null)}),a.addEventListener("change",function(s){var r=s.target.closest("[data-sessions-export-pii]");r&&(p.exportPii=!!r.checked)}),a.addEventListener("keydown",function(s){if(!(s.key!=="Enter"&&s.key!==" ")){var r=s.target.closest(".admin-sessions-tr");r&&(s.preventDefault(),S(r.dataset.sessionId||null))}}))}function w(){let a=document.getElementById(c);if(!a)return;let s=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf==="sessions";a.style.display=s?"":"none",s&&!a.dataset.active&&q(),a.dataset.active=s?"1":""}function d(){let a=document.getElementById("settings-grid");!a||document.getElementById(c)||(a.insertAdjacentHTML("beforeend",B()),l(),w())}function i(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",d),document.addEventListener("admin-route-applied",w),d())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i):i()})()});var gn=we(()=>{(function(){"use strict";let c="sec-session-detail-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(b){return String(b).replace(/[&<>"']/g,function(L){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[L]})},p={sessionId:null,session:null,records:[],density:[],loading:!1,error:null,msgQuery:"",msgFilter:"all",annotations:[],activeAnnId:null,hoverTsMs:null},_=!1,F={highlight:{icon:"\u2605",color:"var(--color-primary)",label:"HIGHLIGHT",shape:"star"},vote:{icon:"\u22B7",color:"var(--hud-amber)",label:"VOTE",shape:"circle"},note:{icon:"\u25CF",color:"var(--color-text-muted)",label:"NOTE",shape:"circle"},warning:{icon:"!",color:"var(--hud-crimson)",label:"WARNING",shape:"square"}};function B(){let b=window.location.hash||"",L=b.indexOf("?");if(L===-1)return null;let O=b.slice(L+1);return new URLSearchParams(O).get("id")||null}function M(b){if(!b)return"\u2014";try{let L=new Date(b);if(isNaN(L.getTime()))return String(b);let O=Y=>String(Y).padStart(2,"0");return`${L.getFullYear()}-${O(L.getMonth()+1)}-${O(L.getDate())} ${O(L.getHours())}:${O(L.getMinutes())}:${O(L.getSeconds())}`}catch{return String(b)}}function T(b){if(!b||b<0)return"\u2014";let L=Math.round(Number(b)),O=Math.floor(L/3600),Y=Math.floor(L%3600/60),H=L%60;return O>0?`${O}h ${Y}m ${H}s`:Y>0?`${Y}m ${H}s`:`${H}s`}function P(b,L){if(!b||!L)return"";try{let O=Math.max(0,Math.round((new Date(b)-new Date(L))/1e3)),Y=Math.floor(O/60),H=O%60;return`+${String(Y).padStart(2,"0")}:${String(H).padStart(2,"0")}`}catch{return""}}function D(b){let L=Number(b);return isNaN(L)?"\u2014":L.toLocaleString()}function E(b){if(!b)return"#64748b";let L=0;for(let Y=0;Y<b.length;Y++)L=L*31+b.charCodeAt(Y)>>>0;return`hsl(${L%360}, 60%, 60%)`}function y(){return`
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
    `}async function g(b){if(!b){S(ServerI18n.t("sessionDetailErrMissingId"));return}q(!0);try{let L=await fetch(`/admin/sessions/${encodeURIComponent(b)}`,{credentials:"same-origin"});if(L.status===404&&(L=await fetch(`/admin/session/archive/${encodeURIComponent(b)}`,{credentials:"same-origin"})),!L.ok)throw new Error(`HTTP ${L.status}`);let O=await L.json();p.session=O.session||null,p.records=O.records||[],p.density=O.density||[],q(!1),m(),R()}catch(L){q(!1),S(ServerI18n.t("sessionDetailErrLoadFailed",{msg:L.message||ServerI18n.t("sessionDetailUnknownError")}))}}async function R(){if(p.sessionId)try{let b=await fetch(`/admin/replay/annotations?session_id=${encodeURIComponent(p.sessionId)}`,{credentials:"same-origin"});if(!b.ok)return;let L=await b.json();p.annotations=Array.isArray(L.annotations)?L.annotations:[],s()}catch{}}function $(){let b=p.session;if(!b)return 0;if(b.duration_s)return Math.round(b.duration_s*1e3);if(b.duration)return Math.round(b.duration*1e3);let L=b.started_at||b.start_time,O=b.ended_at||b.end_time;if(L&&O)try{return Math.max(0,new Date(O)-new Date(L))}catch{return 0}return p.density&&p.density.length?p.density.length*60*1e3:0}function A(b){let L=Date.parse(b||0);if(Number.isNaN(L))return"\u2014";let O=new Date(L),Y=H=>String(H).padStart(2,"0");return`${Y(O.getHours())}:${Y(O.getMinutes())}:${Y(O.getSeconds())}`}function x(b){let L=Math.floor(b/1e3),O=Math.floor(L/3600),Y=Math.floor(L%3600/60),H=L%60,G=k=>String(k).padStart(2,"0");return O>0?`${G(O)}:${G(Y)}:${G(H)}`:`${G(Y)}:${G(H)}`}function q(b){p.loading=b;let L=document.querySelector("[data-sd-loading]"),O=document.querySelector("[data-sd-error]");L&&(L.hidden=!b),O&&b&&(O.hidden=!0);let Y=document.querySelector("[data-sd-timeline-wrap]");if(Y&&window.AdminSkeletons){let H=Y.querySelector("[data-sd-timeline-skel]");b?(Y.hidden=!1,H||(H=window.AdminSkeletons.chart(),H.setAttribute("data-sd-timeline-skel","1"),Y.appendChild(H))):H&&H.remove()}}function S(b){p.error=b;let L=document.querySelector("[data-sd-error]"),O=document.querySelector("[data-sd-error-msg]");L&&(L.hidden=!1),O&&(O.textContent=b),["data-sd-session-header","data-sd-kpis","data-sd-timeline-wrap","data-sd-msgs-wrap"].forEach(function(Y){let H=document.querySelector(`[${Y}]`);H&&(H.hidden=!0)})}function m(){l(),w(),d(),a(),s();let b=document.querySelector("[data-sd-error]");b&&(b.hidden=!0)}function l(){let b=p.session,L=document.querySelector("[data-sd-session-header]");if(!L)return;L.hidden=!1;let O=document.querySelector("[data-sd-session-id]"),Y=document.querySelector("[data-sd-meta-start]"),H=document.querySelector("[data-sd-meta-duration]"),G=document.querySelector("[data-sd-title]"),k=b&&(b.session_id||b.id)||p.sessionId||"\u2014";O&&(O.textContent=k),Y&&(Y.textContent=M(b&&(b.started_at||b.start_time))),H&&(H.textContent=T(b&&(b.duration_s||b.duration))),G&&(G.textContent=ServerI18n.t("sessionDetailTitleWithId",{id:String(k).slice(-8)}))}function w(){let b=p.session;if(!b)return;let L=document.querySelector("[data-sd-kpis]");L&&(L.hidden=!1);let O=function(k,N,K){let U=document.querySelector(`[data-sd-stat="${k}"]`);U&&(U.textContent=N);let W=document.querySelector(`[data-sd-stat-sub="${k}"]`);W&&(W.textContent=K||"")};O("msg_count",D(b.msg_count)),O("viewer_count",D(b.viewer_count));let Y=Array.isArray(p.density)?p.density:[];if(Y.length){let k=0,N=0;Y.forEach(function(W,ie){W>k&&(k=W,N=ie)});let K=Date.parse(b.started_at||b.start_time||0),U="";if(!Number.isNaN(K)){let W=new Date(K+N*6e4),ie=se=>String(se).padStart(2,"0");U=`${ie(W.getHours())}:${ie(W.getMinutes())}`}O("peak",D(k),U)}else O("peak","\u2014","");let H=Number(b.blocked_count)||0;O("blocked",D(H));let G=document.querySelector("[data-sd-blocked-btn]");G&&(G.textContent=ServerI18n.t("sessionDetailStatBlocked")+(H?" "+H:""),G.disabled=H===0)}function d(){let b=document.querySelector("[data-sd-timeline-wrap]"),L=document.querySelector("[data-sd-timeline]"),O=document.querySelector("[data-sd-timeline-axis]"),Y=document.querySelector("[data-sd-peak-label]");if(!b||!L||!O)return;let H=p.density;if(!H||H.length===0){b.hidden=!0;return}b.hidden=!1;let G=Math.max(1,...H),k=0;H.forEach(function(se,de){se>H[k]&&(k=de)});let N=H.map(function(se,de){let ge=Math.max(2,Math.round(se/G*100));return`<div class="admin-sd-bar${de===k?" is-peak":""}" style="height:${ge}%" title="${ServerI18n.t("sessionDetailBarTitle",{count:se,minute:de+1})}" aria-label="${ServerI18n.t("sessionDetailBarAriaLabel",{count:se})}"></div>`}).join("");L.innerHTML=N;let K=p.session,U=M(K&&(K.started_at||K.start_time)).slice(11,16)||"00:00",W=M(K&&(K.ended_at||K.end_time)).slice(11,16)||"",ie=H.length>2?`+${Math.round(H.length/2)}min`:"";O.innerHTML=`
      <span class="admin-sd-axis-label">${v(U)}</span>
      <span class="admin-sd-axis-label" style="text-align:center">${v(ie)}</span>
      <span class="admin-sd-axis-label" style="text-align:right">${v(W)}</span>
    `,Y&&(Y.textContent=ServerI18n.t("sessionDetailPeakLabel",{count:H[k],minute:k}))}function i(){let b=(p.msgQuery||"").trim().toLowerCase();return p.records.filter(function(L){let O=(L.status||"shown")==="blocked";return p.msgFilter==="blocked"&&!O?!1:b?String(L.text||"").toLowerCase().indexOf(b)!==-1||String(L.nickname||"").toLowerCase().indexOf(b)!==-1:!0})}function a(){let b=document.querySelector("[data-sd-msgs-wrap]"),L=document.querySelector("[data-sd-msgs-list]");if(!b||!L)return;if(!p.records.length){b.hidden=!0;return}b.hidden=!1;let O=i().slice(0,300);if(!O.length){L.innerHTML='<div class="admin-sd-msgs-empty">'+v(ServerI18n.t("sessionDetailNoMatch"))+"</div>";return}L.innerHTML=O.map(function(Y){let H=(Y.status||"shown")==="blocked",G=E(Y.fingerprint||Y.fp||""),k=A(Y.timestamp||Y.created_at),N=String(Y.nickname||"").trim();return`
        <div class="admin-sd-msg-row${H?" is-blocked":""}">
          <span class="admin-sd-msg-time">${v(k)}</span>
          <span class="admin-sd-msg-dot" style="background:${G}" aria-hidden="true"></span>
          <span class="admin-sd-msg-text">${v(Y.text||"")}</span>
          <span class="admin-sd-msg-status">
            ${v(ServerI18n.t("deliveryStatus_"+(Y.status||"shown")))}
            ${Y.delivery_reason?`<span class="admin-sd-msg-rule">${v(ServerI18n.t("deliveryReason_"+Y.delivery_reason))}</span>`:""}
            ${H&&Y.blockedBy?`<span class="admin-sd-msg-rule">${v(ServerI18n.t("sessionDetailBlockedBy",{rule:Y.blockedBy}))}</span>`:""}
          </span>
          <span class="admin-sd-msg-nick">${v(N||ServerI18n.t("audienceAnonymous"))}</span>
        </div>`}).join("")}function s(){let b=p.annotations||[],L=$(),O=document.querySelector("[data-sd-ann-count]");O&&(O.textContent=b.length?`${b.length} ANNOTATIONS`:"");let Y=document.querySelector("[data-sd-ann-head]");Y&&(Y.textContent=b.length?`ANNOTATIONS \xB7 ${b.length}`:"ANNOTATIONS");let H=document.querySelector("[data-sd-ann-layer]");H&&(!L||b.length===0?H.innerHTML="":H.innerHTML=b.map(function(N){let K=F[N.label]||F.note,U=Math.min(100,Math.max(0,N.ts_ms/L*100)),W=N.id===p.activeAnnId;return`
            <button type="button"
              class="admin-sd-ann-marker is-shape-${K.shape}${W?" is-active":""}"
              data-sd-ann-marker="${v(N.id)}"
              style="left:${U.toFixed(2)}%;--ann-color:${K.color}"
              title="${v(K.label)} \xB7 ${x(N.ts_ms)}"
              aria-label="${v(K.label)} at ${x(N.ts_ms)}: ${v(N.note||"")}">
              ${K.shape==="square"?'<span class="admin-sd-ann-marker-glyph">!</span>':""}
              ${W?`<span class="admin-sd-ann-tip"><span style="color:${K.color}">${K.icon}</span> ${v((N.note||"").slice(0,40))}${(N.note||"").length>40?"\u2026":""}</span>`:""}
            </button>`}).join(""));let G=document.querySelector("[data-sd-ann-legend]");G&&(G.innerHTML=Object.keys(F).map(function(N){let K=F[N],U=K.shape==="square"?"2px":K.shape==="star"?"0":"50%";return`<span class="admin-sd-ann-legend-item">
          <span class="admin-sd-ann-legend-dot" style="background:${K.color};border-radius:${U}"></span>
          <span class="admin-sd-ann-legend-label">${K.label}</span>
        </span>`}).join(""));let k=document.querySelector("[data-sd-ann-list]");if(k){if(b.length===0){k.innerHTML="";let N=window.AdminEmpty.renderCustom({icon:"\u25C6",title:ServerI18n.t("sessionDetailAnnEmptyTitle"),desc:ServerI18n.t("sessionDetailAnnEmptyDesc")});N.dataset.emptyKind="session-annotations",k.appendChild(N);return}k.innerHTML=b.map(function(N){let K=F[N.label]||F.note,U=N.id===p.activeAnnId,ie=(N.note||"").length>80?(N.note||"").slice(0,80)+"\u2026":N.note||"";return`
        <div class="admin-sd-ann-row${U?" is-active":""}" data-sd-ann-row="${v(N.id)}">
          <span class="admin-sd-ann-ts" style="color:${K.color}">${x(N.ts_ms)}</span>
          <span class="admin-sd-ann-chip" style="--ann-color:${K.color}">${K.icon} ${K.label}</span>
          <span class="admin-sd-ann-note">${v(ie)}</span>
          <button type="button" class="admin-sd-ann-del" data-sd-ann-del="${v(N.id)}" aria-label="${ServerI18n.t("sessionDetailAnnDeleteAria")}" title="${ServerI18n.t("sessionDetailAnnDeleteTitle")}">\u{1F5D1}</button>
        </div>`}).join("")}}function r(b){if(!p.sessionId)return;let L=window.HudConfirm;if(!L){let K=window.prompt(ServerI18n.t("sessionDetailPromptFallback",{time:x(b)}),"");K!=null&&K.trim()&&u(b,"note",K.trim());return}let Y="highlight",H="",G=document.createElement("div");G.className="admin-sd-ann-modal-body",G.innerHTML=`
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlTime")}</div>
        <div class="admin-sd-ann-modal-time">${x(b)}</div>
        <div class="admin-sd-ann-modal-hint">${ServerI18n.t("sdAnnPrefilled")}</div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlLabel")}</div>
        <div class="admin-sd-ann-modal-labels" data-ann-modal-labels>
          ${Object.keys(F).map(function(K){let U=F[K];return`
              <button type="button" class="admin-sd-ann-modal-lbl${K==="highlight"?" is-active":""}"
                data-ann-label="${K}" style="--ann-color:${U.color}">
                <span class="admin-sd-ann-modal-lbl-icon">${U.icon}</span>
                <span class="admin-sd-ann-modal-lbl-text">${U.label}</span>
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
      </div>`,G.addEventListener("click",function(K){let U=K.target.closest("[data-ann-label]");U&&(Y=U.dataset.annLabel,G.querySelectorAll(".admin-sd-ann-modal-lbl").forEach(function(W){W.classList.toggle("is-active",W===U)}))});let k=G.querySelector("[data-ann-modal-note]"),N=G.querySelector("[data-ann-modal-counter]");k.addEventListener("input",function(){H=k.value,N.textContent=`${H.length} / 280`}),setTimeout(function(){k&&k.focus()},50),L.open({icon:"\u25C6",title:ServerI18n.t("sessionDetailAddAnnotationModalTitle"),subtitle:ServerI18n.t("cfmSubAddAnnotation"),severity:"info",confirmLabel:ServerI18n.t("sessionDetailConfirmAdd"),cancelLabel:ServerI18n.t("cancel"),body:G,width:460}).then(function(K){K&&u(b,Y,k.value.trim())})}async function u(b,L,O){if(p.sessionId)try{let Y=await(window.csrfFetch||fetch)("/admin/replay/annotations",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({session_id:p.sessionId,ts_ms:Math.max(0,Math.round(b)),label:L||"note",note:O||""})});if(!Y.ok)throw new Error(`HTTP ${Y.status}`);let H=await Y.json();H.annotation&&(p.annotations.push(H.annotation),p.annotations.sort(function(G,k){return G.ts_ms-k.ts_ms}),p.activeAnnId=H.annotation.id,s(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastAdded"),!0))}catch(Y){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrAddFailed",{msg:Y.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}async function h(b){if(b)try{let L=await(window.csrfFetch||fetch)(`/admin/replay/annotations/${encodeURIComponent(b)}`,{method:"DELETE",credentials:"same-origin"});if(!L.ok)throw new Error(`HTTP ${L.status}`);p.annotations=p.annotations.filter(function(O){return O.id!==b}),p.activeAnnId===b&&(p.activeAnnId=null),s(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastDeleted"),!0)}catch(L){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrDeleteFailed",{msg:L.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}function o(b){let L=document.querySelector("[data-sd-timeline-inner]"),O=document.querySelector("[data-sd-ann-hover]");if(!L||!O)return;let Y=L.getBoundingClientRect();if(!Y.width)return;let H=b.clientX-Y.left,G=Math.min(1,Math.max(0,H/Y.width)),k=$();if(!k){O.hidden=!0;return}let N=Math.round(G*k);p.hoverTsMs=N,O.hidden=!1,O.style.left=`${(G*100).toFixed(2)}%`,O.textContent=ServerI18n.t("sessionDetailHoverAddCta",{time:x(N)})}function e(){let b=document.querySelector("[data-sd-ann-hover]");b&&(b.hidden=!0),p.hoverTsMs=null}function t(b){if(b.target.closest("[data-sd-ann-marker]"))return;let L=document.querySelector("[data-sd-timeline-inner]");if(!L)return;let O=L.getBoundingClientRect();if(!O.width)return;let Y=b.clientX-O.left,H=Math.min(1,Math.max(0,Y/O.width)),G=$();G&&r(Math.round(H*G))}async function n(){if(p.sessionId)try{let b=p.records.slice(0,500);if(!b.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}let L=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:b,speedMultiplier:1})});if(L.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!L.ok)throw new Error("HTTP "+L.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function f(b,L){if(b==="back")window.location.hash="#/history/sessions";else if(b==="retry")p.sessionId&&g(p.sessionId);else if(b==="export"){if(!p.sessionId)return;let O=document.createElement("a");O.href="/admin/sessions/"+encodeURIComponent(p.sessionId)+"/export?format=csv",O.rel="noopener",document.body.appendChild(O),O.click(),O.remove()}else if(b==="replay")n();else if(b==="add-annotation"){let O=$(),Y=p.hoverTsMs!=null?p.hoverTsMs:Math.round(O/2);r(Y)}}function I(){if((window.location.hash||"").indexOf("/session-detail")===-1)return;let L=B();if(!L){p.sessionId=null,S(ServerI18n.t("sessionDetailErrNoSessionSelected"));return}p.sessionId=L,g(L)}function C(){let b=document.getElementById("settings-grid");if(!b)return;let L=document.getElementById(c);L||(b.insertAdjacentHTML("beforeend",y()),L=document.getElementById(c),s()),L&&L.dataset.sdBound!=="1"&&(L.dataset.sdBound="1",L.addEventListener("click",function(O){let Y=O.target.closest("[data-sd-ann-del]");if(Y){O.stopPropagation(),h(Y.dataset.sdAnnDel);return}let H=O.target.closest("[data-sd-ann-marker]");if(H){O.stopPropagation(),p.activeAnnId=H.dataset.sdAnnMarker,s();let U=document.querySelector(`[data-sd-ann-row="${p.activeAnnId}"]`);U&&U.scrollIntoView&&U.scrollIntoView({block:"nearest",behavior:"smooth"});return}let G=O.target.closest("[data-sd-ann-row]");if(G){p.activeAnnId=G.dataset.sdAnnRow,s();return}if(O.target.closest("[data-sd-timeline-inner]")){t(O);return}let N=O.target.closest("[data-sd-action]");if(N){O.preventDefault(),f(N.dataset.sdAction,N);return}let K=O.target.closest("[data-sd-filter]");K&&(p.msgFilter=K.dataset.sdFilter,L.querySelectorAll("[data-sd-filter]").forEach(function(U){U.classList.toggle("is-active",U===K)}),a())}),L.addEventListener("input",function(O){let Y=O.target.closest("[data-sd-search]");Y&&(p.msgQuery=Y.value||"",a())}),L.addEventListener("mousemove",function(O){O.target.closest("[data-sd-timeline-inner]")&&o(O)}),L.addEventListener("mouseleave",function(O){O.target.closest&&O.target.closest("[data-sd-timeline-inner]")&&e()},!0)),p.sessionId=B(),p.sessionId?g(p.sessionId):S(ServerI18n.t("sessionDetailErrNoSessionSelected")),_||(_=!0,window.addEventListener("hashchange",I))}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&(window.location.hash||"").indexOf("/session-detail")!==-1&&C()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});let L=window.location.hash||"";document.getElementById("settings-grid")&&!document.getElementById(c)&&L.indexOf("/session-detail")!==-1&&C(),window.addEventListener("admin-route-changed",function(O){(O&&O.detail&&O.detail.route)==="session-detail"&&C()}),window.addEventListener("hashchange",function(){(window.location.hash||"").indexOf("/session-detail")!==-1&&C()})})})()});var bn=we(()=>{(function(){"use strict";let c="sec-search-overview";var v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},p=20,_={query:"",scope:"session",blockedOnly:!1,who:"",shown:p,results:[],total:0,loading:!1,searched:!1},F=0;function B(){return'<div id="'+c+'" class="admin-search-page hud-page-stack lg:col-span-2"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("searchPageTitle")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("searchPageNote")+'</p></div><div class="admin-search-bar"><input id="admin-search-input" type="search" class="admin-ui-input admin-search-input" placeholder="'+v(ServerI18n.t("searchInputPlaceholder"))+'" autocomplete="off" spellcheck="false" /><span id="admin-search-count" class="admin-search-count"></span></div><div class="admin-search-filters"><button type="button" class="admin-ui-chip admin-search-chip is-active" data-search-scope="session">'+v(ServerI18n.t("searchScopeSession"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-scope="all">'+v(ServerI18n.t("searchScopeAll"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-blocked>'+v(ServerI18n.t("searchOnlyBlocked"))+'</button><select class="admin-ui-select admin-search-who" data-search-who aria-label="'+v(ServerI18n.t("searchWhoAria"))+'"><option value="">'+v(ServerI18n.t("searchWhoAnyone"))+'</option></select><span class="admin-ui-spacer"></span><button type="button" id="admin-search-export-btn" class="admin-ui-action" hidden>'+v(ServerI18n.t("searchExportCsv"))+'</button></div><div id="admin-search-results" class="admin-search-results"><div id="admin-search-empty-state" class="admin-search-empty">'+v(ServerI18n.t("searchPromptStart"))+"</div></div></div>"}function M(i){if(!i)return 200;for(var a=0,s=0;s<Math.min(i.length,6);s++)a=a*31+i.charCodeAt(s)&65535;return a%360}function T(i,a){if(!a||!i)return v(i||"");var s=v(i),r=v(a);try{var u=new RegExp("("+r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return s.replace(u,'<mark class="admin-search-hit">$1</mark>')}catch{return s}}function P(i){if(!i)return"\u2014";try{var a=new Date(i);return a.toLocaleString(ServerI18n.dateLocale(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return i}}function D(){var i=_.results;return _.blockedOnly&&(i=i.filter(function(a){return(a.status||"shown")==="blocked"})),_.who&&(i=i.filter(function(a){return(a.nickname||"")===_.who})),i}function E(){var i=document.getElementById("admin-search-count");if(i){if(!_.searched||!_.query.trim()){i.textContent="";return}i.textContent=ServerI18n.t("searchResultCount",{n:D().length})}}function y(){var i=document.querySelector("[data-search-who]");if(i){var a=[];_.results.forEach(function(r){var u=(r.nickname||"").trim();u&&a.indexOf(u)===-1&&a.push(u)}),a.sort();var s=_.who;i.innerHTML='<option value="">'+v(ServerI18n.t("searchWhoAnyone"))+"</option>"+a.map(function(r){return'<option value="'+v(r)+'"'+(r===s?" selected":"")+">"+v(r)+"</option>"}).join("")}}function g(){var i=document.getElementById("admin-search-results"),a=document.getElementById("admin-search-empty-state"),s=document.getElementById("admin-search-export-btn");if(i){i.querySelectorAll(".admin-search-row, .admin-search-more").forEach(function(t){t.remove()});var r=function(t){a&&(a.style.display="block",a.textContent=t),s&&(s.hidden=!0)};if(_.loading)return r(ServerI18n.t("searchSearching"));if(!_.searched)return r(ServerI18n.t("searchPromptStart"));var u=D();if(u.length===0)return r(ServerI18n.t("searchNoMatch"));a&&(a.style.display="none"),s&&(s.hidden=!1);var h=Math.min(u.length,_.shown),o=document.createDocumentFragment();if(u.slice(0,h).forEach(function(t){var n=document.createElement("div");n.className="admin-search-row",n.innerHTML='<span class="admin-search-row__ts">'+v(P(t.timestamp))+'</span><span class="admin-search-row__text">'+T(t.text||"",_.query)+'</span><span class="admin-search-row__nick">'+v((t.nickname||"").trim()||ServerI18n.t("audienceAnonymous"))+'<span class="admin-search-row__delivery">'+v(ServerI18n.t("deliveryStatus_"+(t.status||"shown")))+(t.delivery_reason?"<br>"+v(ServerI18n.t("deliveryReason_"+t.delivery_reason)):"")+"</span></span>",o.appendChild(n)}),i.appendChild(o),u.length>h){var e=document.createElement("button");e.type="button",e.className="admin-search-more",e.dataset.searchMore="1",e.textContent=ServerI18n.t("searchMoreLeft",{n:u.length-h}),i.appendChild(e)}}}function R(){E(),y(),g()}async function $(){var i=_.query.trim();if(!i){_.loading=!1,_.searched=!1,_.results=[],_.total=0,R();return}_.loading=!0,R();try{var a="/admin/search?q="+encodeURIComponent(i);if(_.scope==="session"){var s=await x();s&&(a+="&since="+encodeURIComponent(s))}var r=Date.now(),u=await fetch(a,{credentials:"same-origin"}),h=Date.now()-r;if(!u.ok)throw new Error("HTTP "+u.status);var o=await u.json();_.results=Array.isArray(o.results)?o.results:[],_.total=typeof o.total=="number"?o.total:_.results.length,_.shown=p}catch(e){console.error("[admin-search] fetch error:",e),_.results=[],_.total=0,window.showToast&&window.showToast(ServerI18n.t("searchToastFailed",{msg:e.message||""}),!1)}finally{_.loading=!1,_.searched=!0,R()}}var A=null;async function x(){if(A!==null)return A;try{var i=await fetch("/admin/session/current",{credentials:"same-origin"});if(i.ok){var a=await i.json();if(a.status==="live"&&a.started_at)return A=new Date(a.started_at*1e3).toISOString(),A}}catch{}return A="",""}function q(){clearTimeout(F),F=setTimeout($,300)}function S(){if(_.results.length){var i=[["nickname","fingerprint","timestamp","status","text","delivery_reason"].join(",")];_.results.forEach(function(u){var h=[u.nickname||"",u.fingerprint||"",u.timestamp||"",u.status||"",u.text||"",u.delivery_reason||""].map(function(o){return'"'+window.AdminUtils.csvSafeText(o).replace(/"/g,'""')+'"'});i.push(h.join(","))});var a=new Blob(["\uFEFF"+i.join(`
`)],{type:"text/csv;charset=utf-8"}),s=URL.createObjectURL(a),r=document.createElement("a");r.href=s,r.download="danmu-search-"+(_.query||"export")+".csv",document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(s)}}function m(){var i=document.getElementById(c);if(i){var a=document.getElementById("admin-search-input");a&&(a.addEventListener("input",function(){_.query=a.value,q()}),a.addEventListener("keydown",function(r){r.key==="Enter"&&(clearTimeout(F),_.query=a.value,$())})),i.addEventListener("click",function(r){var u=r.target.closest("[data-search-scope]");if(u){_.scope=u.dataset.searchScope,i.querySelectorAll("[data-search-scope]").forEach(function(o){o.classList.toggle("is-active",o===u)}),_.query.trim()&&q();return}var h=r.target.closest("[data-search-blocked]");if(h){_.blockedOnly=!_.blockedOnly,h.classList.toggle("is-active",_.blockedOnly),_.shown=p,R();return}if(r.target.closest("[data-search-more]")){_.shown+=p,g();return}}),i.addEventListener("change",function(r){var u=r.target.closest("[data-search-who]");u&&(_.who=u.value||"",_.shown=p,R())});var s=document.getElementById("admin-search-export-btn");s&&s.addEventListener("click",S)}}function l(){var i=document.querySelector(".admin-dash-grid"),a=document.getElementById(c);if(!(!i||!a)){var s=i.dataset.activeLeaf||"live";a.style.display=s==="search"?"":"none"}}function w(){var i=document.getElementById("settings-grid");!i||document.getElementById(c)||(i.insertAdjacentHTML("beforeend",B()),m(),l())}function d(){if(window.DANMU_CONFIG?.session?.logged_in){var i=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&w(),l()});i.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",l),document.addEventListener("admin-panel-rendered",function(){w(),l()}),w()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d):d()})()});var wn=we(()=>{(function(){"use strict";let c="sec-api-tokens-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(t){return String(t).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},p=[{id:"read:history",labelKey:"apiTokensScopeReadHistory",badge:"green",badgeTxt:"read:history"},{id:"read:stats",labelKey:"apiTokensScopeReadStats",badge:"cyan",badgeTxt:"read:stats"},{id:"fire:danmu",labelKey:"apiTokensScopeFireDanmu",badge:"amber",badgeTxt:"fire:danmu"},{id:"admin:*",labelKey:"apiTokensScopeAdminAll",badge:"red",badgeTxt:"admin:*"}],_=[{labelKey:"apiTokensExpiry7d",days:7},{labelKey:"apiTokensExpiry30d",days:30},{labelKey:"apiTokensExpiry90d",days:90,default:!0},{labelKey:"apiTokensExpiryPermanent",days:null}],F={tokens:[],loading:!1,creating:!1,newTokenRaw:null,formError:null};function B(t){if(!t)return"\u2014";try{let n=new Date(t);if(isNaN(n.getTime()))return String(t);let f=I=>String(I).padStart(2,"0");return`${n.getFullYear()}-${f(n.getMonth()+1)}-${f(n.getDate())}`}catch{return String(t)}}function M(t){if(!t)return null;try{let n=new Date(t);if(isNaN(n.getTime()))return null;let f=I=>String(I).padStart(2,"0");return`${n.getFullYear()}-${f(n.getMonth()+1)}-${f(n.getDate())} ${f(n.getHours())}:${f(n.getMinutes())}`}catch{return null}}function T(t){let n=Number(t);return isNaN(n)?"0":n.toLocaleString()}function P(t){if(!t||t.enabled===!1)return"inactive";if(!t.expires_at)return"active";try{let n=new Date(t.expires_at).getTime(),f=Date.now();if(n<f)return"expired";if(n-f<168*3600*1e3)return"expiring"}catch{}return"active"}function D(t){if(!t)return 1/0;try{return Math.floor((Date.now()-new Date(t).getTime())/864e5)}catch{return 1/0}}function E(t){return!t||!t.length?'<span class="admin-ui-pill admin-at-scope-badge is-muted">\u2014</span>':t.map(function(n){let f="admin-ui-pill admin-at-scope-badge";return n==="admin:*"?f+=" is-danger":n.startsWith("fire:")?f+=" is-warn":n.startsWith("read:stats")?f+=" is-cyan":f+=" is-success",`<span class="${f}">${v(n)}</span>`}).join(" ")}function y(t){let n="admin-ui-dot admin-at-dot";return t==="active"?n+=" is-success":t==="expiring"?n+=" is-warn":t==="expired"?n+=" is-danger":n+=" is-muted",`<span class="${n}" aria-hidden="true"></span>`}function g(){let t=p.map(function(f){let I=f.id==="admin:*"?`<span class="admin-at-scope-warn" id="adminAtAdminWarn" hidden>${ServerI18n.t("apiTokensAdminScopeWarn")}</span>`:"",b=`admin-ui-pill admin-at-scope-badge is-${f.badge==="red"?"danger":f.badge==="amber"?"warn":f.badge==="green"?"success":f.badge}`;return`
        <label class="admin-ui-option-row admin-at-scope-row" for="adminAtScope_${f.id.replace(/[^a-z0-9]/g,"_")}">
          <input
            type="checkbox"
            id="adminAtScope_${f.id.replace(/[^a-z0-9]/g,"_")}"
            class="admin-ui-checkbox admin-at-scope-cb"
            value="${v(f.id)}"
          >
          <span class="${b}">${v(f.badgeTxt)}</span>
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
    `}async function R(){q(!0);try{let t=await fetch("/admin/api-tokens",{credentials:"same-origin"});if(!t.ok)throw new Error(`HTTP ${t.status}`);let n=await t.json();F.tokens=n.tokens||n||[],m()}catch(t){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastLoadFailed",{msg:t.message||ServerI18n.t("apiTokensUnknownError")}),!1)}finally{q(!1)}}async function $(t){F.creating=!0,S(!0),a();try{let n=await csrfFetch("/admin/api-tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!n.ok){let C=await n.json().catch(()=>({}));throw new Error(C.error||C.message||`HTTP ${n.status}`)}let f=await n.json(),I=f.token||f.raw_token||f.access_token||null;F.newTokenRaw=I,l(I),d(),await R(),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreated"),!0)}catch(n){i(ServerI18n.t("apiTokensFormErrCreateFailed",{msg:n.message||ServerI18n.t("apiTokensUnknownError")})),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreateFailed",{msg:n.message||""}),!1)}finally{F.creating=!1,S(!1)}}async function A(t,n){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("apiTokensRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeUndone"),severity:"danger",body:`<div style="line-height:1.7">${ServerI18n.t("apiTokensRevokeBody")}</div><div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">${v(n||t)}</div>`,confirmLabel:ServerI18n.t("apiTokensRevoke")}))try{let I=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(t)}`,{method:"DELETE"});if(!I.ok){let C=await I.json().catch(()=>({}));throw new Error(C.error||C.message||`HTTP ${I.status}`)}window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevoked"),!0),await R()}catch(I){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevokeFailed",{msg:I.message||""}),!1)}}async function x(t,n){try{let f=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(t)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:n})});if(!f.ok){let I=await f.json().catch(()=>({}));throw new Error(I.error||I.message||`HTTP ${f.status}`)}window.showToast&&window.showToast(n?ServerI18n.t("apiTokensToastEnabled"):ServerI18n.t("apiTokensToastDisabled"),!0),await R()}catch(f){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastActionFailed",{msg:f.message||""}),!1)}}function q(t){let n=document.querySelector("[data-at-list-loading]");n&&(n.hidden=!t)}function S(t){let n=document.getElementById("adminAtSubmitBtn");n&&(n.disabled=t,n.textContent=t?ServerI18n.t("apiTokensGenerating"):ServerI18n.t("apiTokensGenerateBtn"))}function m(){let t=F.tokens,n=document.querySelector("[data-at-empty]"),f=document.querySelector("[data-at-table-wrap]"),I=document.querySelector("[data-at-tbody]");if(!(!n||!f||!I)){if(!t||t.length===0){if(!n.firstElementChild&&window.AdminEmpty){let C=window.AdminEmpty.renderCustom({icon:"\u26BF",title:ServerI18n.t("apiTokensEmptyTitle"),desc:ServerI18n.t("apiTokensEmptyDesc")});C.dataset.emptyKind="api-tokens",n.appendChild(C)}n.hidden=!1,f.hidden=!0;return}n.hidden=!0,f.hidden=!1,I.innerHTML=t.map(function(C){let b=P(C),L=y(b),O=C.scopes||C.scope||[],Y=Array.isArray(O)?O:String(O).split(",").map(U=>U.trim()).filter(Boolean),G=D(C.last_used_at)>=90?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensUnusedWarn")}</span>`:"",k=b==="expired"?`<span class="admin-ui-pill admin-at-badge is-danger">${ServerI18n.t("apiTokensExpiredBadge")}</span>`:"",N=b==="expiring"?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensExpiringBadge")}</span>`:"",K=C.last_used_at?`${M(C.last_used_at)||B(C.last_used_at)}<br><span class="admin-at-ip">${v(C.last_used_ip||"")}</span>`:ServerI18n.t("apiTokensNeverUsed");return`
        <tr class="admin-at-row" data-token-id="${v(C.id||C.token_id||"")}">
          <td class="admin-at-td-label">
            ${L}
            <span class="admin-at-label-text">${v(C.label||C.name||"\u2014")}</span>
            ${G}${k}${N}
          </td>
          <td class="admin-at-td-prefix">
            <span class="admin-at-prefix">${v(C.prefix||C.id_prefix||"\u2014")}</span>
            <div class="admin-at-scopes-cell">${E(Y)}</div>
          </td>
          <td class="admin-at-td-used">${K}</td>
          <td class="admin-at-td-usage">${T(C.usage_count||C.use_count)}</td>
          <td class="admin-at-td-created">${B(C.created_at)}</td>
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
      `}).join("")}}function l(t){let n=document.getElementById("adminAtSuccessBanner"),f=document.getElementById("adminAtTokenDisplay"),I=document.getElementById("adminAtCreateForm");n&&(n.hidden=!1),f&&t&&(f.value=t),I&&(I.style.opacity="0.5"),n&&n.scrollIntoView({behavior:"smooth",block:"nearest"})}function w(){let t=document.getElementById("adminAtSuccessBanner"),n=document.getElementById("adminAtCreateForm");t&&(t.hidden=!0),n&&(n.style.opacity=""),F.newTokenRaw=null}function d(){let t=document.getElementById("adminAtCreateForm");t&&t.reset(),document.querySelectorAll(".admin-at-expiry-btn").forEach(function(I){I.classList.remove("is-active")});let n=document.querySelector("input[name='adminAtExpiry'][value='90']");if(n){n.checked=!0;let I=n.closest(".admin-at-expiry-btn");I&&I.classList.add("is-active")}let f=document.getElementById("adminAtAdminWarn");f&&(f.hidden=!0),a()}function i(t){let n=document.getElementById("adminAtFormError");n&&(n.hidden=!1,n.textContent=t)}function a(){let t=document.getElementById("adminAtFormError");t&&(t.hidden=!0,t.textContent="")}function s(){let t=document.getElementById("adminAtLabel"),n=t?t.value.trim():"",f=[];document.querySelectorAll(".admin-at-scope-cb:checked").forEach(function(L){f.push(L.value)});let I=document.querySelector("input[name='adminAtExpiry']:checked"),C=I?I.value:"90",b=C==="null"?null:parseInt(C,10);return{label:n,scopes:f,expiry_days:b}}function r(t){return t.label?t.label.length>80?ServerI18n.t("apiTokensErrLabelTooLong"):!t.scopes||t.scopes.length===0?ServerI18n.t("apiTokensErrNeedScope"):null:ServerI18n.t("apiTokensErrNeedLabel")}function u(t){if(t.preventDefault(),F.creating)return;a();let n=s(),f=r(n);if(f){i(f);return}$(n)}function h(){let t=F.newTokenRaw;if(!t)return;let n=document.getElementById("adminAtCopyBtn");window.AdminUtils.copyText(t,ServerI18n.t("apiTokensToastCopied")).then(function(f){!f||!n||(n.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){n.textContent=ServerI18n.t("apiTokensCopyBtn")},2500))})}function o(){let t=document.getElementById(c);if(!t)return;t.addEventListener("click",function(C){let b=C.target.closest("[data-at-action]");if(b){let O=b.dataset.atAction;if(O==="revoke"){let Y=b.dataset.tokenId,H=b.dataset.tokenLabel;A(Y,H)}else if(O==="toggle"){let Y=b.dataset.tokenId,H=b.dataset.tokenEnabled==="1";x(Y,!H)}else O==="copy-token"&&h();return}let L=C.target.closest(".admin-at-expiry-btn");L&&(document.querySelectorAll(".admin-at-expiry-btn").forEach(function(O){O.classList.remove("is-active")}),L.classList.add("is-active"))});let n=document.getElementById("adminAtScope_admin__");n&&n.addEventListener("change",function(){let C=document.getElementById("adminAtAdminWarn");C&&(C.hidden=!n.checked)});let f=document.getElementById("adminAtCreateForm");f&&f.addEventListener("submit",u);let I=document.querySelector("input[name='adminAtExpiry'][value='90']");if(I){let C=I.closest(".admin-at-expiry-btn");C&&C.classList.add("is-active")}}function e(){let t=document.getElementById("settings-grid");if(!t||document.getElementById(c))return;t.insertAdjacentHTML("beforeend",g()),o();let n=document.getElementById(c);n.addEventListener("toggle",()=>{n.open&&R()})}document.addEventListener("admin-route-mount",({detail:t})=>{t.route==="system"&&t.leaf==="integrations"&&e()})})()});var yn=we(()=>{(function(){"use strict";let c="sec-wcag-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(d){return String(d).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})};function p(d){let i=d.replace(/^#/,""),a=i.length===3?i.split("").map(function(s){return s+s}).join(""):i;return[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}function _(d){return d<=.04045?d/12.92:Math.pow((d+.055)/1.055,2.4)}function F(d){let i=p(d);return .2126*_(i[0])+.7152*_(i[1])+.0722*_(i[2])}function B(d,i){let a=F(d),s=F(i),r=Math.max(a,s),u=Math.min(a,s);return(r+.05)/(u+.05)}function M(d){return d>=7?"AAA":d>=4.5?"AA":d>=3?"AA-large":"fail"}function T(d,i){let a=F(i),s=[],r=p(d);for(let u=.05;u<=.6&&s.length<3;u+=.05){let o="#"+r.map(function(t){return Math.min(1,t+u)}).map(function(t){return Math.round(t*255).toString(16).padStart(2,"0")}).join("").toUpperCase(),e=B(o,i);e>=4.5&&s.push({hex:o,ratio:e})}return s}let P=[{nameKey:"wcagPairWhiteBlack",fg:"#FFFFFF",bg:"#000000"},{nameKey:"wcagPairCyanBlack",fg:"#38BDF8",bg:"#000000"},{nameKey:"wcagPairYellowBlack",fg:"#FBBF24",bg:"#000000"},{nameKey:"wcagPairRedBlack",fg:"#F87171",bg:"#000000"},{nameKey:"wcagPairSystemRedWhite",fg:"#DC2626",bg:"#FFFFFF"},{nameKey:"wcagPairGreenProjection",fg:"#86EFAC",bg:"#0F172A"},{nameKey:"wcagPairSystemMessagePanel",fg:"#94A3B8",bg:"#1E293B"},{nameKey:"wcagPairAuxGrayCard",fg:"#64748B",bg:"#1E293B"}],D={fg:"#FB7185",bg:"#000000"},E="minmax(0, 1.2fr) minmax(0, 1.6fr) 68px 88px",y={AAA:{mod:"is-pass",label:"\u2713 AAA"},AA:{mod:"is-pass",label:"\u2713 AA"},"AA-large":{mod:"is-large",labelKey:"wcagPillLevelAALarge"},fail:{mod:"is-fail",label:"\u2717 FAIL"}};function g(){let d=P.filter(function(s){return M(B(s.fg,s.bg))!=="fail"}).length,i=P.length-d,a=Math.round(d/P.length*100);return`
      <div id="${c}" class="admin-wcag-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("wcagPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("wcagPageNote")}</p>
        </div>

        <div class="hud-page-grid-2-wide">
          <!-- Left: pairs table -->
          <div class="hud-page-col-gap">
            <div class="hud-stats-strip">
              ${R("PASS AA+",d,ServerI18n.t("wcagStatPassLabel"))}
              ${R("BELOW AA",i,ServerI18n.t("wcagStatFailLabel"))}
              ${R("PAIRS",P.length,ServerI18n.t("wcagStatPairsLabel"))}
              ${R("PASS RATE",a+"%",ServerI18n.t("wcagStatRateLabel"))}
              <div class="admin-wcag-meter" role="img" aria-label="${ServerI18n.t("wcagMeterAriaLabel",{rate:a})}">
                <div class="admin-wcag-meter-fill" style="width:${a}%"></div>
              </div>
            </div>

            <div class="hud-table" data-wcag-pairs>
              <div class="hud-table-head" style="grid-template-columns:${E}">
                <span>${ServerI18n.t("wcagColHeadTheme")}</span>
                <span>${ServerI18n.t("wcagColHeadSample")}</span>
                <span class="admin-wcag-col-num">${ServerI18n.t("wcagColHeadContrast")}</span>
                <span>${ServerI18n.t("wcagColHeadLevel")}</span>
              </div>
              ${P.map(function(s,r){return $(s,r)}).join("")}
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
      </div>`}function R(d,i,a){return`
      <div class="hud-stat-tile">
        <span class="hud-stat-tile-value">${v(String(i))}</span>
        <span class="hud-stat-tile-label">${v(a)}</span>
      </div>`}function $(d,i){let a=B(d.fg,d.bg),s=M(a),r=y[s],u=ServerI18n.t(d.nameKey),h=r.labelKey?ServerI18n.t(r.labelKey):r.label,o=s==="fail"?ServerI18n.t("wcagWarnFail"):s==="AA-large"?ServerI18n.t("wcagWarnLargeOnly"):"";return`
      <div class="hud-table-row admin-wcag-pair-row" style="grid-template-columns:${E}"
        data-wcag-pair-idx="${i}" role="button" tabindex="0"
        aria-label="${v(ServerI18n.t("wcagPairAriaLabel",{name:u,ratio:a.toFixed(2),level:h.slice(2)}))}">
        <span class="admin-wcag-pair-name">${v(u)}</span>
        <span class="admin-wcag-swatch" data-wcag-specimen style="background:${v(d.bg)}">
          <span class="admin-wcag-swatch-aa" style="color:${v(d.fg)}">${ServerI18n.t("wcagSwatchSample")}</span>
          <span class="admin-wcag-swatch-hex" style="color:${v(d.fg)}">${v(d.fg)} / ${v(d.bg)}</span>
        </span>
        <span class="admin-wcag-ratio">${a.toFixed(2)}<span class="unit">:1</span></span>
        <span class="hud-pill admin-wcag-pill ${r.mod}">${h}</span>
        ${o?`<span class="admin-wcag-warn">\u26A0 ${o}</span>`:""}
      </div>`}function A(){let d=B(D.fg,D.bg),i=M(d),a=y[i],s=a.labelKey?ServerI18n.t(a.labelKey):a.label,r=T(D.fg,D.bg);return`
      <div class="admin-ui-section-head">
        <span class="admin-ui-monolabel">${ServerI18n.t("wcagSinglePairTesterLabel")}</span>
      </div>

      <div class="admin-wcag-fields">
        ${x(ServerI18n.t("wcagForegroundLabel"),D.fg,"fg")}
        ${x(ServerI18n.t("wcagBackgroundLabel"),D.bg,"bg")}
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
        <span class="hud-pill admin-wcag-pill ${a.mod}">${s}</span>
      </div>

      <div class="admin-wcag-levels">
        ${q(ServerI18n.t("wcagCheckAANormal"),d>=4.5)}
        ${q(ServerI18n.t("wcagCheckAALarge"),d>=3)}
        ${q(ServerI18n.t("wcagCheckAAANormal"),d>=7)}
        ${q(ServerI18n.t("wcagCheckAAALarge"),d>=4.5)}
      </div>

      ${r.length?`
        <div class="admin-wcag-sugg">
          <div class="admin-ui-monolabel">${ServerI18n.t("wcagSuggForegroundLabel")}</div>
          <div class="admin-wcag-sugg-chips">
            ${r.map(function(u){return`<button type="button" class="admin-wcag-sugg-chip" data-wcag-sugg="${v(u.hex)}"
                title="${v(ServerI18n.t("wcagSuggApplyTitle",{ratio:u.ratio.toFixed(2)}))}">
                <span class="admin-wcag-sugg-plate" data-wcag-specimen
                  style="background:${v(D.bg)};color:${v(u.hex)}">${v(u.hex)}</span>
                <span class="admin-wcag-sugg-ratio">${u.ratio.toFixed(1)}:1</span>
              </button>`}).join("")}
          </div>
        </div>`:""}`}function x(d,i,a){let s="wcag-tester-"+a;return`
      <div class="admin-wcag-field">
        <label class="admin-ui-monolabel" for="${s}">${v(d)}</label>
        <div class="admin-wcag-field-row">
          <span class="admin-wcag-dot" style="background:${v(i)}"></span>
          <input type="text" id="${s}" class="admin-ui-input" data-wcag-tester-${a}
            aria-label="${v(ServerI18n.t("wcagHexAria",{label:d}))}"
            value="${v(i)}" placeholder="#RRGGBB" maxlength="7" />
        </div>
      </div>`}function q(d,i){return`<div class="admin-wcag-level ${i?"is-pass":"is-fail"}">
      <span class="admin-wcag-level-icon">${i?"\u2713":"\u2717"}</span>
      <span>${v(d)}</span>
    </div>`}function S(){let d=document.getElementById(c);d&&(d.addEventListener("click",function(i){let a=i.target.closest("[data-wcag-pair-idx]");if(a){m(a);return}let s=i.target.closest("[data-wcag-sugg]");s&&(D.fg=s.dataset.wcagSugg,l())}),d.addEventListener("keydown",function(i){if(i.key!=="Enter"&&i.key!==" "&&i.key!=="Spacebar")return;let a=i.target.closest("[data-wcag-pair-idx]");a&&(i.preventDefault(),m(a))}),d.addEventListener("input",function(i){let a=i.target.closest("[data-wcag-tester-fg]"),s=i.target.closest("[data-wcag-tester-bg]");a&&/^#[0-9A-Fa-f]{6}$/.test(a.value)&&(D.fg=a.value.toUpperCase(),l()),s&&/^#[0-9A-Fa-f]{6}$/.test(s.value)&&(D.bg=s.value.toUpperCase(),l())}))}function m(d){let i=P[parseInt(d.dataset.wcagPairIdx,10)];i&&(D.fg=i.fg,D.bg=i.bg,l())}function l(){let d=document.querySelector("[data-wcag-tester]");d&&(d.innerHTML=A())}function w(){let d=document.getElementById("settings-grid");!d||document.getElementById(c)||(d.insertAdjacentHTML("beforeend",g()),S())}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&w()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(c)&&w()})})()});var Sn=we(()=>{(function(){"use strict";let c="danmu.onboarding.done",v="admin-onboarding-root",F=[{titleKey:"obStep1Title",bodyKey:"obStep1Body",labelKey:"obStep1Label",target:".admin-cockpit-overlay",side:"bottom"},{titleKey:"obStep2Title",bodyKey:"obStep2Body",labelKey:"obStep2Label",target:".admin-cockpit-stats-actions",side:"bottom"},{titleKey:"obStep3Title",bodyKey:"obStep3Body",labelKey:"obStep3Label",target:"#sec-live-feed .admin-lf-v4__card, #sec-live-feed",side:"top"}],B=0,M=!1,T=null;window.AdminOnboarding={start:g,isDone:function(){try{return!!localStorage.getItem(c)}catch{return!1}},reset:function(){try{localStorage.removeItem(c)}catch{}}};let P=new Set(["live"]);function D(){if(M||window.AdminOnboarding.isDone()||!P.has(E()))return;let d=()=>!!document.querySelector(".admin-session-banner-live");d()||setTimeout(()=>{if(M||window.AdminOnboarding.isDone()||d()||!P.has(E())||document.activeElement?.matches("input, textarea, select, [contenteditable=true]")||document.querySelector("[data-sess-name]")?.value)return;let i=document.querySelectorAll('dialog[open], [role="dialog"]:not([aria-hidden="true"])');Array.from(i).some(a=>a.getClientRects().length)||g()},1200)}function E(){let d=document.querySelector(".admin-dash-grid");return d&&d.dataset.activeRoute||"live"}function y(){((window.location.hash.match(/^#\/(\S+)/)||[])[1]||"")==="onboarding-tour"&&g()}function g(){M||(T=document.activeElement,M=!0,B=0,q())}function R(d){if(!M)return;M=!1,document.body.removeEventListener("click",A),document.removeEventListener("keydown",x),window.removeEventListener("resize",S);let i=document.getElementById(v);if(i&&i.remove(),T?.isConnected&&T.focus({preventScroll:!0}),T=null,d)try{localStorage.setItem(c,"1")}catch{}if(window.location.hash==="#/onboarding-tour"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function $(){B<F.length-1?(B++,S()):R(!0)}function A(d){let i=d.target.closest("[data-ob-action]");i&&(d.stopPropagation(),i.dataset.obAction==="next"?$():i.dataset.obAction==="skip"&&R(!1))}function x(d){M&&d.key==="Escape"&&(d.preventDefault(),R(!1))}function q(){let d=document.getElementById(v);d&&d.remove();let i=document.createElement("div");i.id=v,i.className="admin-ob-root",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","false"),i.setAttribute("aria-label",ServerI18n.t("obAriaLabel")),document.body.appendChild(i),document.body.addEventListener("click",A),document.addEventListener("keydown",x),window.addEventListener("resize",S),S()}function S(){let d=document.getElementById(v);if(!d)return;let i=F[B],a=F.length,s=l(i.target),r=window.innerWidth,u=window.innerHeight,h=Math.min(360,r-32),o="";s?o='<div class="admin-ob-spot" style="left:'+(s.left-8)+"px;top:"+(s.top-8)+"px;width:"+(s.width+16)+"px;height:"+(s.height+16)+'px;"></div>':o='<div class="admin-ob-scrim"></div>';let e=(r-h)/2,t=u/2-110,n="none";if(s){let O=s.left+s.width/2;i.side==="top"?(e=O-h/2,t=s.top-16,n="bottom"):i.side==="right"?(e=s.right+16+8,t=s.top,n="left"):(e=O-h/2,t=s.bottom+16+8,n="top"),e=Math.max(16,Math.min(r-h-16,e))}let f=F.map(function(O,Y){return'<span class="admin-ob-progress-item'+(Y===B?" is-current":"")+'">'+(Y+1)+" "+w(ServerI18n.t(O.labelKey))+"</span>"+(Y<a-1?'<span class="admin-ob-progress-sep">\xB7</span>':"")}).join(""),I=d.contains(document.activeElement)?document.activeElement.dataset.obAction:null;d.innerHTML=o+'<div class="admin-ob-bubble" data-arrow="'+n+'" style="left:'+e+"px;top:"+t+'px"><div class="admin-ob-count">'+(B+1)+" / "+a+'</div><div class="admin-ob-title">'+w(ServerI18n.t(i.titleKey))+'</div><div class="admin-ob-body">'+w(ServerI18n.t(i.bodyKey))+'</div><div class="admin-ob-foot"><button type="button" class="admin-ob-skip" data-ob-action="skip">'+w(ServerI18n.t("obSkip"))+'</button><div class="admin-ob-foot-spacer"></div><button type="button" class="admin-ob-next" data-ob-action="next">'+w(ServerI18n.t(B===a-1?"obDone":"obNext"))+'</button></div><div class="admin-ob-progress">'+f+"</div></div>";let C=d.querySelector(".admin-ob-bubble");if(!C)return;C.querySelector(I==="skip"?".admin-ob-skip":".admin-ob-next")?.focus({preventScroll:!0}),C.scrollHeight>u-32&&(C.style.maxHeight=u-32+"px",C.style.overflowY="auto");let L=C.offsetHeight;if(!s){C.style.top=Math.max(16,(u-L)/2)+"px";return}if(i.side==="top")C.style.top=Math.max(16,Math.min(u-16-L,s.top-16-8-L))+"px";else if(t+L>u-16){let O=s.top-16-8-L;O>=16?(C.style.top=O+"px",C.setAttribute("data-arrow","bottom")):(C.style.top=Math.max(16,u-L-16)+"px",C.setAttribute("data-arrow","none"))}m(C,s)}function m(d,i){let a=d.getAttribute("data-arrow");if(a==="none")return;let s=d.getBoundingClientRect(),r=a==="top"||a==="bottom",u=r?i.left+i.width/2-s.left:i.top+i.height/2-s.top,h=r?s.width:s.height,o=Math.max(16,Math.min(h-32,u-8));d.style.setProperty("--ob-arrow",o+"px")}function l(d){if(!d)return null;let i=document.querySelector(d);if(!i)return null;let a=i.getBoundingClientRect();return a.width<8||a.height<8||a.bottom<0||a.top>window.innerHeight?null:a}function w(d){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(d):d==null?"":String(d).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(window.addEventListener("hashchange",y),y(),window.addEventListener("hashchange",function(){P.has(E())&&setTimeout(D,600)}),setTimeout(D,800))})})()});var xn=we(()=>{var cs=ye(it()),us=ye(st()),ms=ye(ot()),ps=ye(rt()),fs=ye(lt()),vs=ye(dt()),hs=ye(ct()),gs=ye(ut()),bs=ye(mt()),ws=ye(pt()),ys=ye(ft()),Ss=ye(vt()),ks=ye(ht()),Is=ye(gt()),_s=ye(bt()),Ts=ye(wt()),Es=ye(yt()),$s=ye(St()),xs=ye(kt()),Ls=ye(It()),As=ye(_t()),Cs=ye(Tt()),Bs=ye(Et()),Fs=ye($t()),Ds=ye(xt()),Ms=ye(Lt()),Ns=ye(At()),Ps=ye(Ct()),Rs=ye(Bt()),Os=ye(Ft()),qs=ye(Dt()),Hs=ye(Mt()),js=ye(Nt()),Us=ye(Pt()),Ks=ye(Rt()),Ws=ye(Ot()),Gs=ye(qt()),Vs=ye(Ht()),zs=ye(jt()),Js=ye(Ut()),Ys=ye(Kt()),Qs=ye(Wt()),Xs=ye(Gt()),Zs=ye(Vt()),eo=ye(zt()),to=ye(Jt()),no=ye(Yt()),ao=ye(Qt()),io=ye(Xt()),so=ye(Zt()),oo=ye(en()),ro=ye(tn()),lo=ye(nn()),co=ye(an()),uo=ye(sn()),mo=ye(on()),po=ye(rn()),fo=ye(ln()),vo=ye(dn()),ho=ye(cn()),go=ye(un()),bo=ye(mn()),wo=ye(pn()),yo=ye(fn()),So=ye(vn()),ko=ye(hn()),Io=ye(gn()),_o=ye(bn()),To=ye(wn()),Eo=ye(yn()),$o=ye(Sn())});xn();})();
