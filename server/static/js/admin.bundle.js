/* AUTO-GENERATED — do NOT edit. Source: the <script> list in templates/admin.html
 * Regenerate: npm run build:admin-js  (see scripts/build-admin-bundle.mjs) */
(()=>{var kn=Object.create;var at=Object.defineProperty;var In=Object.getOwnPropertyDescriptor;var _n=Object.getOwnPropertyNames;var Tn=Object.getPrototypeOf,En=Object.prototype.hasOwnProperty;var we=(c,h)=>()=>{try{return h||c((h={exports:{}}).exports,h),h.exports}catch(f){throw h=0,f}};var $n=(c,h,f,T)=>{if(h&&typeof h=="object"||typeof h=="function")for(let B of _n(h))!En.call(c,B)&&B!==f&&at(c,B,{get:()=>h[B],enumerable:!(T=In(h,B))||T.enumerable});return c};var ye=(c,h,f)=>(f=c!=null?kn(Tn(c)):{},$n(h||!c||!c.__esModule?at(f,"default",{value:c,enumerable:!0}):f,c));var it=we(()=>{(function(){"use strict";var c=4,h=2500,f=3e3,T=Object.create(null);function B(){return Date.now()}function A(k,x){return(x?"ok:":"err:")+k}function N(k,x){return"var("+k+", "+x+")"}function E(k){return k?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>'}function R(k){for(var x=Array.prototype.slice.call(k.children);x.length>c;){var P=x.shift();P&&P.parentNode&&P.parentNode.removeChild(P)}}function F(k,x){k.remaining=x,k.startedAt=B(),k.timer=setTimeout(function(){w(k)},x)}function $(k){k.timer&&(clearTimeout(k.timer),k.timer=null,k.remaining=Math.max(600,k.remaining-(B()-k.startedAt)))}function y(k){k.timer||!k.el.parentNode||F(k,k.remaining)}function w(k){clearTimeout(k.timer),k.timer=null,k.key&&T[k.key]===k&&delete T[k.key];var x=k.el;!x||!x.parentNode||(x.style.opacity="0",x.style.transform="translateX(8px)",setTimeout(function(){x.parentNode&&x.parentNode.removeChild(x)},180))}function D(k,x){var P=document.getElementById("toast-container");if(P){x=x!==!1;var U=A(String(k),x),_=T[U];if(_&&_.el.parentNode&&B()-_.startedAt<h){_.count+=1,_.countEl&&(_.countEl.textContent="\xD7"+_.count,_.countEl.hidden=!1),$(_),y(_);return}var p=x?N("--color-ink-success","#639922"):N("--color-ink-error","#e24b4a"),r=N("--color-surface","#ffffff"),v=N("--color-text-primary","#1a1a1a"),s=N("--color-border-soft","rgba(0,0,0,.12)"),a=document.createElement("div");a.style.cssText=["display:flex","align-items:center","gap:10px","min-width:220px","max-width:340px","padding:10px 12px","background:"+r,"color:"+v,"border:1px solid "+s,"border-left:3px solid "+p,"border-radius:10px","box-shadow:0 8px 24px rgba(0,0,0,.18)","font-size:13px","line-height:1.45","opacity:0","transform:translateX(8px)","transition:opacity 180ms ease-out, transform 180ms ease-out","pointer-events:auto"].join(";");var i=document.createElement("span");i.style.cssText="display:inline-flex;color:"+p+";flex:0 0 auto",i.innerHTML=E(x);var l=document.createElement("span");l.style.cssText="flex:1 1 auto;min-width:0;overflow-wrap:anywhere",l.textContent=k;var d=document.createElement("span");d.hidden=!0,d.style.cssText="flex:0 0 auto;font-variant-numeric:tabular-nums;font-size:12px;opacity:.65",a.appendChild(i),a.appendChild(l),a.appendChild(d),P.appendChild(a),R(P),requestAnimationFrame(function(){a.style.opacity="1",a.style.transform="translateX(0)"});var m={key:U,el:a,countEl:d,count:1,timer:null,remaining:f,startedAt:B()};T[U]=m,F(m,f),a.addEventListener("mouseenter",function(){$(m)}),a.addEventListener("mouseleave",function(){y(m)}),a.addEventListener("focusin",function(){$(m)}),a.addEventListener("focusout",function(){y(m)})}}window.showToast=D})()});var st=we(()=>{(function(){"use strict";var c="admin-details-open-state";function h(){try{return JSON.parse(localStorage.getItem(c))||{}}catch{return{}}}function f(_){try{localStorage.setItem(c,JSON.stringify(_))}catch{}}var T={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function B(_){return _==null?"":String(_).replace(/[&<>"']/g,function(p){return T[p]})}function A(){var _=document.querySelector("script[nonce]");return _&&_.nonce||""}function N(_,p){var r=A();return"<style"+(_?' id="'+B(_)+'"':"")+(r?' nonce="'+B(r)+'"':"")+">"+(p||"")+"</style>"}var E='<svg class="admin-icon-close" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:middle" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',R=[],F=null;function $(_){if(!_)return!1;for(var p=_,r=null;p&&p!==document.documentElement;r=p,p=p.parentElement)if(p.style&&p.style.display==="none"||p.tagName==="DETAILS"&&!p.open&&!(r&&r.tagName==="SUMMARY"))return!1;return!!(_.offsetParent||_.getClientRects().length)}function y(){var _=document.hidden;R.forEach(function(p){var r=typeof p.el=="function"?p.el():p.el,v=!_&&$(r);if(v&&!p.timer){if(p.immediate!==!1)try{p.tick()}catch{}p.timer=setInterval(p.tick,p.intervalMs)}else!v&&p.timer&&(clearInterval(p.timer),p.timer=0)})}function w(_){var p={el:_.el,intervalMs:_.intervalMs,tick:_.tick,immediate:_.immediate,timer:0};return R.push(p),F||(F=new MutationObserver(function(){y()}),F.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style","class","hidden","open"]}),window.addEventListener("hashchange",y),document.addEventListener("visibilitychange",y),document.addEventListener("admin-panel-rendered",y)),y(),function(){p.timer&&clearInterval(p.timer);var v=R.indexOf(p);v!==-1&&R.splice(v,1)}}function D(_){let p=document.createElement("textarea");p.value=_,p.setAttribute("readonly",""),p.style.position="fixed",p.style.opacity="0",document.body.appendChild(p),p.select();let r=!1;try{r=!!document.execCommand("copy")}catch{r=!1}return document.body.removeChild(p),r}function k(_,p){let r=a=>window.ServerI18n?window.ServerI18n.t(a):a,v=a=>(window.showToast&&window.showToast(a?p||r("sohCopied"):r("sohCopyFailed"),a),a);if(!_)return Promise.resolve(v(!1));let s=navigator.clipboard;return s&&typeof s.writeText=="function"?s.writeText(_).then(()=>v(!0),()=>v(D(_))):Promise.resolve(v(D(_)))}let x=/^[=+\-@\t\r\n]/;function P(_){let p=_==null?"":String(_);return typeof _=="string"&&x.test(p)?"'"+p:p}function U(_){let p=P(_);return/[",\r\n]/.test(p)?'"'+p.replace(/"/g,'""')+'"':p}window.AdminUtils={csvCell:U,csvSafeText:P,copyText:k,DETAILS_STATE_KEY:c,loadDetailsState:h,saveDetailsState:f,escapeHtml:B,cspNonce:A,styleTag:N,closeIcon:E,pollWhileVisible:w}})()});var ot=we(()=>{(function(c){"use strict";let h={moderation:{defaultTab:"blacklist",tabs:[{slug:"queue",labelKey:"tabModQueue",en:"QUEUE",section:"sec-modqueue"},{slug:"blacklist",labelKey:"tabModBlockedWords",en:"WORDS",section:"sec-blacklist"},{slug:"bans",labelKey:"tabModBlockedViewers",en:"VIEWERS",sections:["sec-modbans-overview","sec-fingerprints"]},{slug:"ratelimit",labelKey:"tabModSendLimits",en:"LIMITS",section:"sec-ratelimit"}]},assets:{defaultTab:"emojis",tabs:[{slug:"emojis",labelKey:"tabAssetsEmojis",en:"EMOJIS",section:"sec-emojis"},{slug:"stickers",labelKey:"tabAssetsStickers",en:"STICKERS",section:"sec-stickers"},{slug:"fonts",labelKey:"tabAssetsFonts",en:"FONTS",section:"sec-fonts"},{slug:"sounds",labelKey:"tabAssetsSounds",en:"SOUNDS",section:"sec-sounds"}]},system:{defaultTab:"overview",tabs:[{slug:"overview",labelKey:"tabSystemOverview",en:"OVERVIEW",section:"sec-system-overview"},{slug:"security",labelKey:"tabSystemSecurity",en:"SECURITY",section:"admin-security-v2-page"},{slug:"backup",labelKey:"adminNavBackup",sections:["admin-backup-v2-page","sec-timeline-export"]},{slug:"integrations",labelKey:"adminNavIntegrations",sections:["sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler"],folds:{webhooks:"sec-webhooks",plugins:"sec-plugins","api-tokens":"sec-api-tokens-overview",scheduler:"sec-scheduler"}},{slug:"firetoken",label:"Fire Token",en:"FIRETOKEN",section:"sec-firetoken-overview"},{slug:"wcag",labelKey:"tabSystemWcag",en:"WCAG",section:"sec-wcag-overview"},{slug:"about",labelKey:"tabSystemAbout",en:"ABOUT",section:"sec-about-overview"}]},history:{defaultTab:"sessions",tabs:[{slug:"sessions",labelKey:"tabHistorySessions",en:"SESSIONS",section:"sec-sessions-overview"},{slug:"audience",labelKey:"tabHistoryAudience",en:"AUDIENCE",section:"sec-audience-overview"},{slug:"search",labelKey:"tabHistorySearch",en:"SEARCH",section:"sec-search-overview"},{slug:"audit",labelKey:"tabHistoryAudit",en:"AUDIT",section:"sec-audit-overview"}]}};function f(D){return Array.isArray(D.sections)?D.sections:D.section?[D.section]:[]}function T(D){return!!h[D]}function B(D){return h[D]||null}let A={moderation:{filters:"blacklist",fingerprints:"bans"}},N={viewer:{themes:"sec-themes",defaults:"sec-viewer-config-defaults",fields:"sec-viewer-config-defaults",page:"sec-viewer-theme",limits:"sec-viewer-config-limits"}};function E(D,k){if(!k)return null;let x=N[D]&&N[D][k];if(x)return{tab:null,section:x};let P=h[D];if(!P)return null;let U=P.tabs.find(_=>_.folds&&_.folds[k]);return U?{tab:U.slug,section:U.folds[k]}:null}function R(D,k){let x=h[D];if(!x)return null;let P=r=>x.tabs.some(v=>v.slug===r),U=E(D,k);if(U)return U.tab;let _=A[D]?.[k];if(_&&P(_))return _;if(k&&P(k))return k;let p=c.AdminRouter?.tabMemory?.get?.(D);return p&&P(p)?p:x.defaultTab}function F(D,k,x){let P=h[D];if(!P)return null;let U=document.createElement("div");return U.className="admin-tabs-strip",U.dataset.nav=D,U.setAttribute("role","tablist"),U.setAttribute("aria-label",D+" tabs"),P.tabs.forEach(_=>{let p=document.createElement("button");p.type="button",p.className="admin-tabs-btn"+(_.slug===k?" is-active":""),p.dataset.nav=D,p.dataset.tab=_.slug,p.tabIndex=_.slug===k?0:-1,p.setAttribute("role","tab"),p.setAttribute("aria-selected",_.slug===k?"true":"false");let r=document.createElement("span");r.className="admin-tabs-btn-label",r.textContent=_.labelKey?ServerI18n.t(_.labelKey):_.label,p.appendChild(r);let v=document.createElement("span");v.className="admin-tabs-btn-count",v.dataset.tabCount=_.slug,v.textContent=$[D]&&$[D][_.slug]?$[D][_.slug]:"",p.appendChild(v),p.addEventListener("click",()=>{typeof x?.onSelect=="function"&&x.onSelect(_.slug)}),U.appendChild(p)}),U.addEventListener("keydown",_=>{let p=Array.from(U.querySelectorAll('[role="tab"]')),r=p.indexOf(_.target);if(r<0)return;let v={ArrowLeft:(r+p.length-1)%p.length,ArrowRight:(r+1)%p.length,Home:0,End:p.length-1}[_.key];Number.isInteger(v)&&(_.preventDefault(),p[v].click())}),U}let $={};function y(D,k,x){if(!h[D])return;$[D]=$[D]||{},$[D][k]=x==null?"":String(x);let P=document.querySelector('.admin-tabs-strip[data-nav="'+D+'"] [data-tab-count="'+k+'"]');P&&(P.textContent=$[D][k])}function w(D,k,x){let P=h[D];!P||!x||P.tabs.forEach(U=>{let _=U.slug===k,p=new Map;f(U).forEach(r=>{let v=x.querySelector("#"+r);if(!v)return;v.style.display=_?"":"none";let s=p.get(v.parentElement);_&&U.folds&&s&&s.nextElementSibling!==v&&s.after(v),p.set(v.parentElement,v)})})}c.AdminTabs={hasTabsFor:T,getConfig:B,foldFor:E,resolveActiveTab:R,renderTabStrip:F,applyTabSectionVisibility:w,setTabCount:y}})(window)});var rt=we(()=>{(function(){"use strict";let c={live:{title:"\u63A7\u5236\u53F0",sections:["sec-live-feed"],showKpi:!0},viewer:{title:"\u5F48\u5E55\u6A23\u5F0F",sections:["sec-themes","sec-viewer-config-defaults","sec-viewer-theme","sec-viewer-config-limits"]},history:{title:"\u7D00\u9304\u8207\u532F\u51FA",sections:["sec-sessions-overview","sec-search-overview","sec-audit-overview","sec-audience-overview"]},polls:{title:"\u6295\u7968",sections:["sec-polls"]},widgets:{title:"\u5C0F\u5DE5\u5177",sections:["sec-widgets"]},assets:{title:"\u7D20\u6750",sections:["sec-emojis","sec-stickers","sec-sounds","sec-fonts"]},moderation:{title:"\u5BE9\u6838",sections:["sec-modqueue","sec-modbans-overview","sec-blacklist","sec-ratelimit","sec-fingerprints"]},effects:{title:"\u52D5\u756B\u6548\u679C",sections:["sec-effects","sec-effects-mgmt"]},system:{title:"\u7CFB\u7D71",sections:["sec-system-overview","admin-security-v2-page","admin-backup-v2-page","sec-timeline-export","sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler","sec-firetoken-overview","sec-wcag-overview","sec-about-overview"]},notifications:{title:"\u901A\u77E5",sections:[]},audience:{title:"\u89C0\u773E",sections:["sec-audience-overview"]},events:{title:"\u7CFB\u7D71\u4E8B\u4EF6",sections:["sec-events"]},about:{title:"\u95DC\u65BC",sections:["sec-about-overview"]},setup:{title:"\u8A2D\u5B9A\u7CBE\u9748",sections:[]},"poll-deepdive":{title:"\u6295\u7968\u6DF1\u5EA6\u5206\u6790",sections:["sec-poll-deepdive-overview"]},overlay:{title:"\u986F\u793A\u5C64",sections:["admin-broadcast-v2-page","sec-overlay-layout"]},sessions:{title:"\u5834\u6B21",sections:["sec-sessions-overview"]},"session-detail":{title:"\u5834\u6B21\u8A73\u60C5",sections:["sec-session-detail-overview"]},search:{title:"\u641C\u5C0B",sections:["sec-search-overview"]},wcag:{title:"WCAG \u5C0D\u6BD4\u5EA6",sections:["sec-wcag-overview"]},"onboarding-tour":{title:"\u65B0\u624B\u5C0E\u89BD",sections:[]}};window.ADMIN_ROUTES=c;let h={_key:A=>"admin:tab:"+A,get(A){try{return sessionStorage.getItem(this._key(A))||null}catch{return null}},set(A,N){try{N?sessionStorage.setItem(this._key(A),N):sessionStorage.removeItem(this._key(A))}catch{}}};function f(A){let N=(A||"").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);return N?{nav:N[1],tab:N[2]||null}:null}function T(A,N){return N?"#/"+A+"/"+N:"#/"+A}function B(A,N){let E=c[A]?A:"live";E!==A&&(N=null);let R=window.AdminTabs,F=R?.hasTabsFor?.(E)?R.resolveActiveTab(E,N):null,$=R?.foldFor?R.foldFor(E,N):null;return{route:E,tab:F,fold:$?N:null,foldSection:$?$.section:null}}window.AdminRouter=window.AdminRouter||{},Object.assign(window.AdminRouter,{tabMemory:h,parseHash:f,buildHash:T,resolveRoute:B,resolve(A){let N=f(A);return N?B(N.nav,N.tab):null}})})()});var lt=we(()=>{(function(){"use strict";let c=window.ADMIN_ROUTES,h=window.AdminRouter.parseHash,f=window.AdminRouter.buildHash,T=window.AdminRouter.resolveRoute,B=null,A=null,N={moderation:{containerId:"moderation-grid",orderedIds:["sec-live-feed","sec-modqueue","sec-modbans-overview","sec-blacklist","sec-polls","sec-security","sec-ws-auth"]},assets:{containerId:"assets-grid",orderedIds:["sec-emojis","sec-stickers","sec-sounds","sec-widgets"]}};function E(){Object.values(N).forEach(F=>{let $=document.getElementById(F.containerId);$&&F.orderedIds.forEach(y=>{let w=document.getElementById(y);w&&w.parentElement!==$&&$.appendChild(w)})})}function R(){let F=document.querySelector(".admin-dash-grid");if(!F)return;let $="live",y=null;function w(g){return N.moderation.orderedIds.indexOf(g)!==-1?"moderation-grid":N.assets.orderedIds.indexOf(g)!==-1?"assets-grid":"settings-grid"}function D(){let g=F.querySelector("[data-route-title]")?.textContent?.trim().replace(/\s+/g," "),o=F.querySelector("[data-route-note]"),e=F.querySelector("[data-route-action]"),n=e?Array.prototype.slice.call(e.children):[],t=H=>H.querySelector(".admin-ui-page-actions")||n.find(G=>G._adminHomeHead===H)||null,u=(H,G)=>{e&&(n.forEach(I=>{I!==H&&(I._adminHomeHead?I._adminHomeHead.appendChild(I):I.remove())}),H&&H.parentNode!==e&&(H._adminHomeHead=G,e.appendChild(H)))};if(!g){u(null,null);return}let S=!!(window.AdminTabs&&window.AdminTabs.hasTabsFor&&window.AdminTabs.hasTabsFor($)),C=Array.prototype.slice.call(F.querySelectorAll(".admin-ui-page-head"));C.forEach(H=>H.classList.remove("is-merged-into-topbar"));let b=(c[$]?.title||"").trim().replace(/\s+/g," "),L=null,O=null,Y=null;if(C.forEach(H=>{let G=H.querySelector(".admin-ui-page-title"),I=G&&G.textContent.trim().replace(/\s+/g," ");if(I&&(S||I===g||I===b)){if(H.offsetParent!==null){L===null&&(L=H.querySelector(".admin-ui-page-note")?.innerHTML||"");let K=t(H);K&&!O&&(O=K,Y=H)}H.classList.add("is-merged-into-topbar")}}),u(O,Y),o){let H=L||"";o.innerHTML!==H&&(o.innerHTML=H),o.toggleAttribute("hidden",!L)}}function k(){let g=c[$],o=new Set((g.sections||[]).map(w)),e=n=>Array.from(n.children).some(t=>getComputedStyle(t).display!=="none");F.querySelectorAll(".admin-route-sections").forEach(n=>{if(!o.has(n.id)){n.style.display="none";return}n.style.display="",n.style.display=e(n)?"":"none"})}let x=()=>{let g=c[$],o=new Set(g.sections);F.querySelectorAll('[id^="sec-"]').forEach(e=>{e.id&&(e.style.display=o.has(e.id)?"":"none")}),y&&window.AdminTabs?.hasTabsFor?.($)&&window.AdminTabs.applyTabSectionVisibility($,y,F),k(),D()},P=null,U=null;function _(){let g=U&&document.getElementById(U);!g||!g.getClientRects().length||(U=null,g.tagName==="DETAILS"&&(g.open=!0),g.scrollIntoView({block:"start"}))}function p(g){let o=window.location.hash||"",e=o.indexOf("?");if(e===-1)return"";let n=h(o);if(!n)return"";let t=T(n.nav,n.tab);return t.route===g.route&&(t.tab||null)===(g.tab||null)&&(t.fold||null)===(g.fold||null)?o.slice(e):""}let r=(g,o)=>{let e=T(g,o);$=e.route,F.dataset.activeRoute=$;let n=e.tab,t=(e.fold?f($,e.fold):f($,n))+p(e);if(window.location.hash!==t){try{history.replaceState(null,"",t)}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}let u=c[$];Array.from(F.querySelectorAll(".admin-dash-nav-row[data-route]")).forEach(H=>{let G=H.dataset.route===$;H.classList.toggle("is-active",G),H.setAttribute("aria-selected",G?"true":"false")});let C=F.querySelector("[data-route-title]");var b=window.ServerI18n?window.ServerI18n.t.bind(window.ServerI18n):function(H){return H},L="adminRouteTitle_"+$,O=b(L);C&&(C.textContent=O!==L?O:u.title);let Y=$==="live";F.querySelectorAll('[data-route-view="dashboard"]').forEach(H=>{H.style.display=Y?"":"none"}),y=n,n&&window.AdminRouter?.tabMemory?.set?.($,n),F.dataset.activeLeaf=n||$,document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:$,leaf:n}})),x(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:$,leaf:n}})),k(),D(),v($,n),e.fold!==P&&(P=e.fold,U=e.foldSection),_();try{history.replaceState(null,"",t)}catch{}};function v(g,o){let e=F.querySelector("[data-admin-tabs-host]");if(!e){let t=F.querySelector(".admin-dash-topbar");if(!t)return;e=document.createElement("div"),e.dataset.adminTabsHost="",t.insertAdjacentElement("afterend",e)}let n=e.contains(document.activeElement);if(e.innerHTML="",window.AdminTabs?.hasTabsFor?.(g)&&o){e.hidden=!1;let t=window.AdminTabs.renderTabStrip(g,o,{onSelect:u=>r(g,u)});if(t){e.appendChild(t);let u=t.querySelector('[aria-selected="true"]');if(u){n&&u.focus({preventScroll:!0});let S=u.getBoundingClientRect(),C=t.getBoundingClientRect();(S.right>C.right||S.left<C.left)&&(t.scrollLeft+=S.left-C.left-(C.width-S.width)/2)}}e.classList.remove("admin-tabs-host--accordion");return}e.classList.remove("admin-tabs-host--accordion"),e.hidden=!0}A&&window.removeEventListener("hashchange",A),A=()=>{if(!F.isConnected)return;let g=h(window.location.hash);g&&r(g.nav,g.tab)},window.addEventListener("hashchange",A),F.querySelectorAll("[data-route]").forEach(g=>{g.addEventListener("click",o=>{o.preventDefault(),r(g.dataset.route)})});let s=h(window.location.hash);r(s?.nav||"live",s?.tab||null),window._adminNavigateTo=()=>r($,P||y);let a=!1,i=0,l=0;function d(){if(a)return;a=!0;let g=()=>{a&&(a=!1,i&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(i),clearTimeout(l),i=0,l=0,F.isConnected&&(x(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:$,leaf:y}})),_()))};typeof requestAnimationFrame=="function"&&document.visibilityState!=="hidden"?(i=requestAnimationFrame(g),l=setTimeout(g,100)):l=setTimeout(g,0)}let m=F.querySelector(".admin-dash-main");m&&typeof MutationObserver=="function"&&(B?.disconnect(),B=new MutationObserver(g=>{let o=g.some(({target:e})=>e.matches(".admin-route-sections"));o&&E(),(o||g.some(({target:e})=>e.closest(".admin-ui-page-head")||e.parentElement?.matches(".admin-route-sections")))&&d()}),B.observe(m,{childList:!0,subtree:!0}),d())}window.addEventListener("beforeunload",()=>{B&&(B.disconnect(),B=null)}),Object.assign(window.AdminRouter,{init:R,syncSectionLayout:E})})()});var dt=we(()=>{(function(c,h){"use strict";let f="data-quick-action-host",T="admin-quick-action-bar";function B(F){if(F?.host instanceof HTMLElement)return F.host;let $=h.querySelector(".admin-dash-main");if(!$)return h.body;let y=$.querySelector(`[${f}]`);if(!y){y=h.createElement("div"),y.setAttribute(f,"");let w=$.querySelector(".admin-dash-topbar"),k=$.querySelector("[data-admin-tabs-host]")||w;k&&k.parentNode?k.insertAdjacentElement("afterend",y):$.prepend(y)}return y}function A(F,$){typeof c.showToast=="function"&&c.showToast(F,$!==!1)}function N({label:F,undoLabel:$,onUndo:y,windowMs:w}){let D=B(),k=D.querySelector("."+T);k&&k.remove();let x=h.createElement("div");x.className=T,x.setAttribute("role","status"),x.setAttribute("aria-live","polite");let P=h.createElement("span");P.className=T+"-text",P.textContent="\u2713 "+F,x.appendChild(P);let U=h.createElement("button");U.type="button",U.className=T+"-undo",U.textContent="\u21B6 "+($||ServerI18n.t("qaUndoLabel")),x.appendChild(U);let _=()=>{x.classList.add("is-leaving"),setTimeout(()=>x.remove(),200)},p=setTimeout(_,w||5e3);return U.addEventListener("click",async()=>{clearTimeout(p),U.disabled=!0,U.textContent=ServerI18n.t("qaUndoing");try{await y(),A(ServerI18n.t("qaUndone"),!0)}catch(r){A(ServerI18n.t("qaUndoFailed",{msg:r?.message||String(r)}),!1)}finally{_()}}),D.appendChild(x),requestAnimationFrame(()=>x.classList.add("is-entering")),x}function E(F){if(!F||typeof F!="object")return;let $=F.label||ServerI18n.t("qaDone");F.toast!==!1&&A($,!0),F.undo&&typeof F.undo.run=="function"&&N({label:$,undoLabel:F.undo.label,onUndo:F.undo.run,windowMs:F.undo.window})}function R(){h.querySelectorAll("."+T).forEach(F=>F.remove())}c.AdminQuickAction={fire:E,dismissAll:R}})(window,document)});var ct=we(()=>{(function(){"use strict";let c="admin-hud-modal-root",h=null,f=null,T='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function B(){let R=document.getElementById(c);return R?Array.prototype.slice.call(R.querySelectorAll(T)).filter(F=>F.offsetParent!==null||F===document.activeElement):[]}function A(R){let F=document.getElementById(c);if(F&&F.remove(),h&&(h(R),h=null),document.removeEventListener("keydown",N),f&&typeof f.focus=="function")try{f.focus()}catch{}f=null}function N(R){if(R.key==="Escape"){R.preventDefault(),A(!1);return}if(R.key==="Tab"){let F=B();if(!F.length){R.preventDefault();return}let $=F[0],y=F[F.length-1],w=document.activeElement;R.shiftKey?(w===$||!F.includes(w))&&(R.preventDefault(),y.focus()):(w===y||!F.includes(w))&&(R.preventDefault(),$.focus())}}function E(R){return new Promise(F=>{h&&A(!1),h=F,f=document.activeElement;let{icon:$="\u26A0",title:y=ServerI18n.t("hudConfirmTitle"),subtitle:w="",severity:D="warn",body:k="",titleText:x,bodyText:P,confirmLabel:U=ServerI18n.t("hudConfirmLabel"),cancelLabel:_=ServerI18n.t("cancel"),width:p=480}=R||{},r=document.createElement("div");r.id=c,r.className=`admin-hud-modal admin-hud-modal--${D}`,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-labelledby","admin-hud-modal-title");let v=w?`<div class="admin-hud-modal__subtitle">${w}</div>`:"",s=typeof k=="string"?k:"",a=typeof k!="string"&&k&&k.nodeType;if(r.innerHTML=`
        <div class="admin-hud-modal__backdrop" data-modal-action="cancel"></div>
        <div class="admin-hud-modal__panel" style="width:${p}px;max-width:calc(100% - 32px)">
          <div class="admin-hud-modal__head">
            <span class="admin-hud-modal__icon">${$}</span>
            <div>
              <div class="admin-hud-modal__title" id="admin-hud-modal-title">${y}</div>
              ${v}
            </div>
          </div>
          <div class="admin-hud-modal__body" data-modal-body>${s}</div>
          <div class="admin-hud-modal__foot">
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--cancel" data-modal-action="cancel">${_}</button>
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--confirm" data-modal-action="confirm">${U}</button>
          </div>
        </div>`,x!=null){let l=r.querySelector(".admin-hud-modal__title");l&&(l.textContent=String(x))}if(P!=null){let l=r.querySelector("[data-modal-body]");l&&(l.textContent=String(P))}if(a){let l=r.querySelector("[data-modal-body]");l.innerHTML="",l.appendChild(k)}r.addEventListener("click",function(l){let d=l.target.closest("[data-modal-action]");d&&(l.stopPropagation(),A(d.dataset.modalAction==="confirm"))}),document.body.appendChild(r),document.addEventListener("keydown",N);let i=D==="danger"?"cancel":"confirm";requestAnimationFrame(()=>{r.querySelector(`.admin-hud-modal__btn--${i}`)?.focus({focusVisible:!0})})})}window.HudConfirm={open:E}})()});var ut=we(()=>{(function(){"use strict";var c=8,h=30;function f(D,k){return window.ServerI18n?window.ServerI18n.t(D,k):D}function T(D,k){return D?D.length>k?D.slice(0,k)+"\u2026":D:""}function B(D){return f(D==="keyword"?"blockLabelKeyword":"blockLabelFingerprint")}function A(D,k){return D==="keyword"?T(k,h):k.slice(0,c)}async function N(D,k,x){if(!k)return{ok:!1,error:"empty-value"};try{var P={type:D==="keyword"?"keyword":"fingerprint",value:k};x&&(P.reason=x);var U=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(P)});return U.ok?{ok:!0}:{ok:!1,error:"HTTP "+U.status}}catch(_){return{ok:!1,error:_&&_.message||"network"}}}async function E(D,k,x){if(!D)return{ok:!1,error:"empty-fingerprint"};var P=parseInt(k||0,10)||0;try{var U=await window.csrfFetch("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:D,duration_s:P,reason:x||"",kind:"ban"})});return U.ok?{ok:!0}:{ok:!1,error:"HTTP "+U.status}}catch(_){return{ok:!1,error:_&&_.message||"network"}}}async function R(D){if(!D)return{ok:!1,error:"empty-message-id"};try{var k=await window.csrfFetch("/admin/overlay/recall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:D})});return k.ok?{ok:!0}:{ok:!1,error:"HTTP "+k.status}}catch(x){return{ok:!1,error:x&&x.message||"network"}}}function F(D,k){return window.HudConfirm?window.HudConfirm.open({icon:"\u2298",title:f("lfBlockTitle"),subtitle:f("cfmSubBlockFuture"),severity:"danger",bodyText:f("blockConfirm").replace("{label}",B(D)).replace("{display}",A(D,k)),confirmLabel:f("lfBlockTitle")}):(window.showToast&&window.showToast(f("blockFailed"),!1),Promise.resolve(!1))}function $(D,k,x){window.showToast&&window.showToast(D?f(k,x||{}):f("blockFailed"),!!D)}async function y(D,k){if(!D||(k=k||{},!k.skipConfirm&&!await F("keyword",D)))return!1;var x=await N("keyword",D);return $(x.ok,"blockFallback",{label:B("keyword"),display:A("keyword",D)}),x.ok}async function w(D,k){if(!D||(k=k||{},!k.skipConfirm&&!await F("fingerprint",D)))return!1;var x=await N("fingerprint",D,k.reason);return $(x.ok,"blockFallback",{label:B("fingerprint"),display:A("fingerprint",D)}),x.ok}window.AdminModeration={callBlock:N,banFingerprint:E,recall:R,blockKeyword:y,blockFingerprint:w}})()});var mt=we(()=>{(function(){"use strict";function h(E){let R=document.createElement("div");return R.className="admin-skel-slow",R.hidden=!0,R.textContent=window.ServerI18n&&ServerI18n.t("skeletonSlowHint")||"\u9023\u7DDA\u8F03\u6162\u2026",E.appendChild(R),setTimeout(function(){R.isConnected&&(R.hidden=!1)},3e3),E}function f(E,R){let F=document.createElement("div");if(F.className="admin-skel "+(E||""),R)for(let $ in R)F.style[$]=R[$];return F}function T({rows:E=8}={}){let R=document.createElement("div");R.className="admin-skel-card admin-skel-list";let F=document.createElement("div");F.className="admin-skel-list__head",[60,80,140,200,80].forEach($=>{F.appendChild(f("admin-skel-bar",{width:$+"px",height:"10px"}))}),R.appendChild(F);for(let $=0;$<E;$++){let y=document.createElement("div");y.className="admin-skel-list__row",y.appendChild(f("admin-skel-circle",{width:"24px",height:"24px"}));let w=document.createElement("div");w.className="admin-skel-list__col",w.appendChild(f("admin-skel-bar",{width:50+$*13%40+"%",height:"10px"})),w.appendChild(f("admin-skel-bar",{width:30+$*7%30+"%",height:"8px"})),y.appendChild(w),y.appendChild(f("admin-skel-bar",{width:"60px",height:"10px"})),R.appendChild(y)}return h(R)}function B({cols:E=4}={}){let R=document.createElement("div");R.className="admin-skel-stats",R.style.gridTemplateColumns=`repeat(${E}, 1fr)`;for(let F=0;F<E;F++){let $=document.createElement("div");$.className="admin-skel-card admin-skel-tile",$.appendChild(f("admin-skel-bar",{width:"60px",height:"8px"})),$.appendChild(f("admin-skel-bar",{width:"80px",height:"28px"})),$.appendChild(f("admin-skel-bar",{width:"100%",height:"18px"})),$.appendChild(f("admin-skel-bar",{width:"90px",height:"8px"})),R.appendChild($)}return h(R)}function A(){let E=document.createElement("div");E.className="admin-skel-card admin-skel-chart";let R=document.createElement("div");R.className="admin-skel-chart__head",R.appendChild(f("admin-skel-bar",{width:"120px",height:"10px"}));let F=document.createElement("span");F.style.flex="1",R.appendChild(F),R.appendChild(f("admin-skel-bar",{width:"80px",height:"10px"})),E.appendChild(R);let $=document.createElement("div");$.className="admin-skel-chart__body";let y=document.createElement("div");y.className="admin-skel-chart__y",[100,75,50,25,0].forEach(()=>y.appendChild(f("admin-skel-bar",{width:"24px",height:"6px"}))),$.appendChild(y);let w=document.createElement("div");return w.className="admin-skel-chart__bars",[38,55,22,70,48,33,62,45,78,28,52,41,67,31,58,49,73,36,51,64,29,47,56,39].forEach(k=>w.appendChild(f("admin-skel-bar admin-skel-chart__bar",{height:k+"%"}))),$.appendChild(w),E.appendChild($),h(E)}function N(E,R){let F={listRows:T,statsTiles:B,chart:A}[E];return F?F(R||{}).outerHTML:""}window.AdminSkeletons={listRows:T,statsTiles:B,chart:A,html:N}})()});var pt=we(()=>{(function(){"use strict";let c={cyan:"var(--color-ink-accent)",amber:"var(--color-ink-warning)",lime:"var(--color-ink-success)",crimson:"var(--color-ink-error)",textDim:"var(--color-text-muted)"},h={sessions:{icon:"\u25F7",titleKey:"emptySessionsTitle",descKey:"emptySessionsDesc",actionLabelKey:"emptySessionsAction",action:()=>{location.hash="#/overlay"},accent:c.cyan},polls:{icon:"\u22B7",titleKey:"emptyPollsTitle",descKey:"emptyPollsDesc",actionLabelKey:"emptyPollsAction",action:()=>{location.hash="#/polls"},accent:c.amber},audience:{icon:"\u25C9",titleKey:"emptyAudienceTitle",descKey:"emptyAudienceDesc",accent:c.lime},events:{icon:"\u2299",titleKey:"emptyEventsTitle",descKey:"emptyEventsDesc",accent:c.lime},messages:{icon:"\u2261",titleKey:"emptyMessagesTitle",descKey:"emptyMessagesDesc",accent:c.cyan},blacklist:{icon:"\u2298",titleKey:"emptyBlacklistTitle",descKey:"emptyBlacklistDesc",actionLabelKey:"emptyBlacklistAction",action:()=>{location.hash="#/moderation/blacklist"},accent:c.crimson},filters:{icon:"\u26A1",titleKey:"emptyFiltersTitle",descKey:"emptyFiltersDesc",actionLabelKey:"emptyFiltersAction",action:()=>{location.hash="#/moderation"},accent:c.amber},scheduler:{icon:"\u25F7",titleKey:"emptySchedulerTitle",descKey:"emptySchedulerDesc",actionLabelKey:"emptySchedulerAction",action:()=>{location.hash="#/system/scheduler"},accent:c.cyan}};function f(B){let{icon:A="\xB7",title:N="",desc:E="",accent:R=c.cyan,ctaAccent:F,actionLabel:$,action:y,extra:w}=B||{},D=document.createElement("div");D.className="admin-empty",D.dataset.empty="1",D.style.setProperty("--admin-empty-accent",R),F&&D.style.setProperty("--admin-empty-cta",F);let k=document.createElement("div");if(k.className="admin-empty__icon",k.textContent=A,D.appendChild(k),N){let x=document.createElement("div");x.className="admin-empty__title",x.textContent=N,D.appendChild(x)}if(E){let x=document.createElement("div");x.className="admin-empty__desc",x.textContent=E,D.appendChild(x)}if($){let x=document.createElement("button");x.type="button",x.className="admin-empty__btn",x.textContent=$,typeof y=="function"&&x.addEventListener("click",y),D.appendChild(x)}if(w){let x=document.createElement("div");x.className="admin-empty__extra",typeof w=="string"?x.innerHTML=w:x.appendChild(w),D.appendChild(x)}return D}function T(B){let A=h[B];if(!A)return f({title:ServerI18n.t("emptyNoData"),desc:""});let N=Object.assign({},A,{title:A.titleKey?ServerI18n.t(A.titleKey):A.title,desc:A.descKey?ServerI18n.t(A.descKey):A.desc,actionLabel:A.actionLabelKey?ServerI18n.t(A.actionLabelKey):A.actionLabel});return f(N)}window.AdminEmpty={render:T,renderCustom:f,PRESETS:h}})()});var ft=we(()=>{(function(){"use strict";var c=8;function h(N){return N?String(N).slice(0,c):""}function f(N){if(!N||typeof N!="object")return{nickname:"",fp:"",ip:""};var E=N.fingerprint||N.fp||N.hash||"",R=N.clientIp||N.client_ip||N.ip||"",F=N.nickname||N.nick||"";return{nickname:String(F||""),fp:String(E||""),ip:String(R||"")}}function T(N){if(!N||!window.crypto||!window.crypto.subtle||!window.TextEncoder)return Promise.resolve(null);try{var E=new TextEncoder().encode(String(N));return window.crypto.subtle.digest("SHA-256",E).then(function(R){var F=Array.from(new Uint8Array(R));return F.map(function($){return $.toString(16).padStart(2,"0")}).join("").slice(0,12)}).catch(function(){return null})}catch{return Promise.resolve(null)}}function B(N){if(location.hash!=="#/system")try{location.hash="#/system"}catch{}var E=document.getElementById("sec-fingerprints");if(E&&!E.open&&(E.open=!0),E)try{E.scrollIntoView({behavior:"smooth",block:"start"})}catch{}T(N).then(function(R){if(R)var F=0,$=setInterval(function(){F+=1;var y=document.querySelector('[data-fp-hash="'+R+'"]');if(y){clearInterval($),y.classList.add("admin-identity-flash"),setTimeout(function(){y.classList.remove("admin-identity-flash")},2e3);try{y.scrollIntoView({behavior:"smooth",block:"center"})}catch{}}else F>12&&clearInterval($)},250)})}function A(N){N=N||{};var E=N.nickname||"",R=N.fp||"",F=N.ip||"",$=!!N.compact,y=typeof N.onNicknameClick=="function"?N.onNicknameClick:null,w=typeof N.onFpClick=="function"?N.onFpClick:B,D=document.createElement("span");D.className="admin-identity-row";var k;if(y?(k=document.createElement("button"),k.type="button",k.className="admin-identity-nick is-clickable",k.addEventListener("click",function(r){r.stopPropagation(),y(E)})):(k=document.createElement("span"),k.className="admin-identity-nick"),E)k.textContent="@"+E;else{var x="guest";try{if(typeof ServerI18n<"u"&&ServerI18n.t){var P=ServerI18n.t("anonymousPlaceholder");P&&P!=="anonymousPlaceholder"&&(x=P)}}catch{}k.textContent="@"+x,k.classList.add("is-guest")}if(E&&(k.title=E),D.appendChild(k),R){var U;if(w?(U=document.createElement("button"),U.type="button",U.className="admin-identity-fp is-clickable",U.addEventListener("click",function(r){r.stopPropagation(),w(R)})):(U=document.createElement("span"),U.className="admin-identity-fp"),R==="new"){var _=document.createElement("span");_.className="admin-identity-dot",U.appendChild(_),U.appendChild(document.createTextNode("fp:new"))}else U.textContent="fp:"+h(R);U.title=R,D.appendChild(U)}if(F&&!$){var p=document.createElement("span");p.className="admin-identity-ip",p.textContent=F,p.title=F,D.appendChild(p)}return D}window.AdminIdentity={render:A,parse:f,focusFingerprint:B,hashFp:T,FP_DISPLAY_LEN:c}})()});var vt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function h(t,u){return window.csrfFetch(t,u)}function f(t,u){return window.showToast(t,u)}let T="default",B=[],A={},N=null,E=!1,R="sec-themes";function F(){let t=u=>c(ServerI18n.t(u));return`
      <div id="${R}" class="admin-style-themes lg:col-span-2">
        <div class="admin-style-themes-head">
          <span class="admin-ui-group-label" data-i18n="styleThemePacks">${t("styleThemePacks")}</span>
          <span class="admin-style-themes-actions">
            <button type="button" class="admin-ui-action" id="themeNewBtn">${t("themesNewBtn")}</button>
            <button type="button" id="themeReloadBtn" class="admin-ui-action admin-theme-reload-action">${t("themesReloadBtn")}</button>
          </span>
        </div>
        <div id="themesList">
          <span class="theme-pack-muted" style="padding:14px">${t("themesLoading")}</span>
        </div>
        <!-- \u300C<\u4E3B\u984C> \xB7 \u7D30\u90E8\u8A2D\u5B9A\u300D\uFF08\u8A2D\u8A08\u7A3F 08 \xB7 T1\uFF09\u3002\u4E3B\u984C\u6A94\u672C\u8EAB\u662F repo \u88E1\u7684
             YAML\uFF0C\u6539\u5B83\u7B49\u65BC\u6539\u7A0B\u5F0F\u78BC\uFF1B\u9019\u88E1\u8ABF\u7684\u503C\u5B58\u6210\u4E00\u5C64\u8986\u5BEB\uFF0C\u758A\u5728 YAML \u4E4B\u4E0A\u3002
             \u63CF\u908A\u8207\u9670\u5F71\u662F\u6A23\u5F0F\u8868\u7684\u5169\u5217\uFF0C\u9019\u88E1\u5269\u4E0B\u5C11\u7528\u7684\u5B57\u578B\u8207\u9810\u8A2D\u984F\u8272\u3002 -->
        <details class="admin-dsp2-fold admin-style-themes-detail" data-theme-detail-fold>
          <summary id="themeDetailLabel">\u2014</summary>
          <div class="admin-ui-group" id="themeDetail" data-theme-detail>
            <div class="admin-ui-group-row is-tall">
              <label class="lbl" for="themeOvFont">${t("themeDetailFont")}</label>
              <span class="val">
                <select class="admin-ui-input" data-theme-ov="font_family" id="themeOvFont"></select>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <label class="lbl" for="themeOvColor">${t("themeDetailColor")}
                <span class="sub">${t("themeDetailColorHint")}</span>
              </label>
              <span class="val">
                <input type="color" class="admin-ui-input" data-theme-ov="color" id="themeOvColor" />
                <button type="button" class="admin-ui-action" data-theme-ov-clear="color" hidden>${t("themeDetailFontInherit")}</button>
              </span>
            </div>
          </div>
          <div class="theme-pack-sample" id="themeDetailPreview">
            <span class="theme-pack-sample-label">${t("themesSampleLabel")}</span>
            <span class="theme-pack-sample-line" data-theme-preview-line>
              <span class="theme-pack-sample-nick">${c(x)}</span>${c(ServerI18n.t("viewerPreviewSample"))}
            </span>
          </div>
        </details>
      </div>`}function $(){if(document.getElementById(R))return!1;let t=document.getElementById("settings-grid");return t?(t.insertAdjacentHTML("beforeend",F()),!0):!1}function y(){document.dispatchEvent(new CustomEvent("admin-themes-changed",{detail:{active:T}}))}function w(){let t=document.getElementById("themesList");t&&window.AdminSkeletons&&(t.innerHTML="",t.appendChild(window.AdminSkeletons.listRows({rows:4})))}async function D(t){t&&E||w();try{let u=await h("/admin/themes");if(!u.ok)return!1;let S=await u.json();return T=S.active||"default",B=S.themes||[],A=S.overrides||{},N=S.style_defaults||null,E=!0,v(B,T),i(),y(),!0}catch(u){return console.warn("[Themes] Failed to fetch themes:",u),!1}}async function k(t){let u;try{u=await h("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:t})})}catch{return{ok:!1,error:""}}return u.ok?(T=t,await D(!0)||(N=null,v(B,t),i(),y()),{ok:!0,error:""}):{ok:!1,error:(await u.json().catch(()=>({}))).error||""}}var x="guest";function P(t,u){var S=String(t||"").trim();return/^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\))$/.test(S)?S:u}function U(t){var u=String(t||"").trim(),S=u.match(/^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/);return S&&(u="#"+S[1]+S[1]+S[2]+S[2]+S[3]+S[3]),/^[0-9a-fA-F]{6}$/.test(u)&&(u="#"+u),/^#[0-9a-fA-F]{6}$/.test(u)?u.toLowerCase():null}function _(t){var u=A[t.name]||{},S=N&&N.Color&&N.Color.global;return U(u.color)||U(S)||"#ffffff"}function p(t){var u=t.styles||{},S=_(t),C=["color:"+S];if(u.textStroke){var b=Math.max(0,Math.min(6,Number(u.strokeWidth)||0));C.push("-webkit-text-stroke:"+b+"px "+P(u.strokeColor,"#000000")),C.push("paint-order:stroke fill")}if(u.textShadow){var L=Math.max(0,Math.min(40,Number(u.shadowBlur)||0));C.push("text-shadow:0 0 "+L+"px "+S)}var O=(A[t.name]||{}).font_family||N&&N.FontFamily&&N.FontFamily.global;return O&&/^[\w\s-]{1,40}$/.test(O)&&C.push("font-family:'"+O+"', var(--font-sans)"),t.font&&Number(t.font.weight)&&C.push("font-weight:"+Math.max(100,Math.min(900,Number(t.font.weight)))),C.join(";")}function r(t){var u=t.bg&&t.bg.gradient;return u&&/^linear-gradient\([^;"'<>]{1,200}\)$/.test(String(u).trim())?"background:"+String(u).trim():""}function v(t,u){let S=document.getElementById("themesList");if(S){if(S.innerHTML="",t.length===0){S.innerHTML='<span class="theme-pack-muted" style="padding:14px">'+ServerI18n.t("noThemesFound")+"</span>";return}t.forEach(C=>{let b=C.name===u,L=c(ServerI18n.t("theme_"+C.name)!=="theme_"+C.name?ServerI18n.t("theme_"+C.name):C.label||C.name),O=document.createElement("div");O.className=`theme-pack-card${b?" is-active":""}`,O.innerHTML=`
        <div class="theme-pack-name">${L}</div>
        <div class="theme-pack-sample" style="${c(r(C))}">
          <span class="theme-pack-sample-label">${ServerI18n.t("themesSampleLabel")}</span>
          <span class="theme-pack-sample-line" style="${c(p(C))}">
            <span class="theme-pack-sample-nick">${c(x)}</span>
            ${c(ServerI18n.t("viewerPreviewSample"))}
          </span>
        </div>
        <div class="theme-pack-actions">
          ${C.custom?`<button class="admin-ui-action theme-delete-btn" data-theme="${c(C.name)}">${ServerI18n.t("themesDeleteBtn")}</button>`:""}
          ${b?'<span class="admin-ui-chip admin-theme-pack-status is-active">'+ServerI18n.t("themesActiveChip")+"</span>":`<button class="admin-ui-action is-primary admin-theme-pack-action theme-activate-btn" data-theme="${c(C.name)}">${ServerI18n.t("themesActivateBtn")}</button>`}
        </div>
      `,S.appendChild(O)}),S.querySelectorAll(".theme-delete-btn").forEach(C=>{C.addEventListener("click",async()=>{let b=C.dataset.theme;if(await window.HudConfirm.open({title:ServerI18n.t("themesDeleteBtn"),severity:"danger",body:ServerI18n.t("themesDeleteConfirm"),confirmLabel:ServerI18n.t("themesDeleteBtn"),cancelLabel:ServerI18n.t("cancel")}))try{let O=await h("/admin/themes/"+encodeURIComponent(b),{method:"DELETE"});if(!O.ok)throw new Error("HTTP "+O.status);f(ServerI18n.t("themeDeleted"),!0),D()}catch{f(ServerI18n.t("themesDeleteFailed"),!1)}})}),S.querySelectorAll(".theme-activate-btn").forEach(C=>{C.addEventListener("click",async()=>{let b=await k(C.dataset.theme);b.ok?f(ServerI18n.t("themeActivated"),!0):f(b.error||ServerI18n.t("setThemeFailed"),!1)})})}}function s(){return B.find(t=>t.name===T)||null}function a(t,u){let S=A[T]||{};if(S[t])return S[t];let C=u&&u.styles||{};return t==="stroke"?C.textStroke?Number(C.strokeWidth)>=3?"thick":"thin":"none":C.textShadow?Number(C.shadowBlur)>=10?"strong":"soft":"none"}function i(){let t=document.getElementById("themeDetail"),u=document.getElementById("themeDetailLabel");if(!t||!u)return;let S=s();if(!S)return;let C=ServerI18n.t("theme_"+S.name)!=="theme_"+S.name?ServerI18n.t("theme_"+S.name):S.label||S.name;u.textContent=ServerI18n.t("themeDetailGroup",{name:C});let b=A[T]||{},L=t.querySelector('[data-theme-ov="color"]');L&&(L.value=U(b.color)||_(S));let O=t.querySelector('[data-theme-ov-clear="color"]');O&&(O.hidden=!b.color),d(),m(S)}var l=[];function d(){let t=document.getElementById("themeOvFont");if(!t)return;let S=(A[T]||{}).font_family||"";t.innerHTML=`<option value="">${c(ServerI18n.t("themeDetailFontInherit"))}</option>`+l.map(C=>{let b=String(C.name||C);return`<option value="${c(b)}"${b===S?" selected":""}>${c(b)}</option>`}).join("")}function m(t){let u=document.querySelector("[data-theme-preview-line]");u&&u.setAttribute("style",p(t))}async function g(t){try{let u=await h("/admin/themes/"+encodeURIComponent(T)+"/overrides",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!u.ok)throw new Error("HTTP "+u.status);f(ServerI18n.t("themeDetailSaved"),!0),await D(!0)}catch{f(ServerI18n.t("themeDetailSaveFailed"),!1)}}function o(){let t=document.getElementById("themeDetail");t&&(t.addEventListener("change",u=>{let S=u.target.closest("[data-theme-ov]");S&&g({[S.getAttribute("data-theme-ov")]:S.value})}),t.addEventListener("click",u=>{let S=u.target.closest("[data-theme-ov-clear]");S&&g({[S.getAttribute("data-theme-ov-clear")]:""})}))}function e(){let t=document.getElementById("themeNewBtn");t&&t.addEventListener("click",async()=>{let u=window.prompt(ServerI18n.t("themesNewPrompt"),"");if(!(!u||!u.trim()))try{let S=await h("/admin/themes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:u.trim(),base:T})});if(!S.ok)throw new Error("HTTP "+S.status);f(ServerI18n.t("themeCreated"),!0),D()}catch{f(ServerI18n.t("themesNewFailed"),!1)}})}function n(){let t=$();if(D(),!t)return;o(),e();let u=document.getElementById("themeReloadBtn");u&&u.addEventListener("click",async()=>{try{(await h("/admin/themes/reload",{method:"POST",headers:{"Content-Type":"application/json"}})).ok?(f(ServerI18n.t("themesReloaded")),D()):f(ServerI18n.t("themesReloadFailed"),!1)}catch{f(ServerI18n.t("themesReloadFailed"),!1)}})}window.AdminThemes={init:n,setFontOptions(t){l=t,d()},segOf(t){let u=s();return E&&u?a(t,u):null},activeStyles(){let t=s();return t&&t.styles||{}},styleDefaults(){return N},activate:k,refresh(){return D(!0)},setSeg(t,u){return t!=="stroke"&&t!=="shadow"?Promise.resolve():g({[t]:u})}}})()});var ht=we(()=>{(function(){"use strict";function c(I,M){return window.csrfFetch(I,M)}function h(I,M){return window.showToast(I,M)}var f=window.ServerI18n;function T(I,M){return window.AdminUtils.styleTag(I,M)}let B=null;function A(){let I=document.getElementById("effectEditModal");return I?Array.from(I.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(M=>!M.hasAttribute("disabled")&&M.getAttribute("aria-hidden")!=="true"):[]}function N(I){let M=document.getElementById("effectEditModal");if(!M||M.classList.contains("hidden"))return;if(I.key==="Escape"){I.preventDefault(),E();return}if(I.key!=="Tab")return;let K=A();if(K.length===0){I.preventDefault();return}let j=K[0],W=K[K.length-1],ie=document.activeElement;I.shiftKey&&ie===j?(I.preventDefault(),W.focus()):!I.shiftKey&&ie===W&&(I.preventDefault(),j.focus())}function E(){let I=document.getElementById("effectEditModal");I&&(I.classList.add("hidden"),I.classList.remove("flex"),I.removeEventListener("keydown",N),B&&(B.focus(),B=null))}let R={blink:"dme-blink 0.6s step-start infinite",bounce:"dme-bounce 0.6s ease-in-out infinite",glow:"dme-glow-medium 1.2s ease-in-out infinite",rainbow:"dme-rainbow 2s linear infinite",shake:"dme-shake 0.25s ease-in-out infinite",spin:"dme-spin 1.5s linear infinite normal",wave:"dme-wave 0.5s ease-in-out infinite",zoom:"dme-zoom 0.8s ease-in-out infinite"};window.AdminEffectsMeta={isBuiltin:function(I){return!!R[I]}};let F=new Map,$=new Map;function y(I){if(!I||!I.styleId||!I.keyframes)return;let M="dme-user-"+I.styleId;if(document.getElementById(M))return;let K=document.createElement("style");K.id=M,K.textContent=I.keyframes,document.head.appendChild(K)}async function w(I){if(F.has(I))return F.get(I);if($.has(I))return $.get(I);let M=(async()=>{try{let K=await c(`/admin/effects/${encodeURIComponent(I)}/content`);if(!K.ok)throw new Error("content fetch failed");let j=await K.json(),W=j&&j.content||"";if(!W)throw new Error("empty content");let ie=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:W,params:{}})});if(!ie.ok)throw new Error("preview failed");let se=await ie.json();if(!se||!se.animation)throw new Error("no animation");return y(se),F.set(I,se),se}catch{return F.set(I,"failed"),null}finally{$.delete(I)}})();return $.set(I,M),M}function D(I,M){let K=I.querySelector(".effect-demo-text");if(!K)return;K.style.animation=M.animation||"",M.animationComposition&&(K.style.animationComposition=M.animationComposition),K.style.animationPlayState="paused";let j=x();j&&j.observe(I)}let k=null;function x(){return k||(typeof IntersectionObserver>"u"?null:(k=new IntersectionObserver(I=>{I.forEach(M=>{let K=M.target.querySelector(".effect-demo-text");K&&(K.style.animationPlayState=M.intersectionRatio>=.5?"running":"paused")})},{threshold:[0,.5,1]}),k))}let P=null;function U(I){let M=document.getElementById("effectPreviewParams");if(!M)return{};let K;try{let W=I.split(`
`),ie=!1,se=0,de=null,ge=0,be={};for(let $e of W){let Le=$e.trimStart(),Q=$e.length-Le.length;if(Le.startsWith("params:")){ie=!0,se=Q;continue}if(!ie||Le===""||Le.startsWith("#"))continue;if(Q<=se&&!Le.startsWith("params:")){ie=!1;continue}let te=Le.match(/^([a-zA-Z0-9_]+):\s*$/);if(te&&Q===se+2){de=te[1],ge=Q,be[de]={};continue}if(de&&Q>ge){let le=Le.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);if(le){let ce=le[1],re=le[2].trim();if((re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),ce!=="options"){let pe=Number(re);be[de][ce]=isNaN(pe)?re:pe}}if(Le.startsWith("- value:")){be[de].options||(be[de].options=[]);let ce=Le.match(/^- value:\s*(.+)$/);if(ce){let re=ce[1].trim();(re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),be[de].options.push({value:re,label:re})}}if(Le.startsWith("label:")&&be[de].options&&be[de].options.length>0){let ce=Le.match(/^label:\s*(.+)$/);if(ce){let re=ce[1].trim();(re.startsWith('"')&&re.endsWith('"')||re.startsWith("'")&&re.endsWith("'"))&&(re=re.slice(1,-1)),be[de].options[be[de].options.length-1].label=re}}}}K=be}catch{K={}}M.innerHTML="";let j={};for(let[W,ie]of Object.entries(K||{})){let se=ie.type||"float",de=document.createElement("div");de.className="flex flex-col gap-0.5";let ge=document.createElement("label");if(ge.className="font-mono",ge.style.cssText="font-size:0.65rem;color:var(--color-text-muted)",ge.textContent=`${W} (${se})`,de.appendChild(ge),se==="select"&&Array.isArray(ie.options)){let be=document.createElement("select");be.className="admin-ui-select",be.style.cssText="font-size:13px;padding:4px 8px",be.dataset.paramKey=W;for(let $e of ie.options){let Le=document.createElement("option");Le.value=$e.value,Le.textContent=$e.label||$e.value,$e.value===String(ie.default)&&(Le.selected=!0),be.appendChild(Le)}j[W]=String(ie.default||ie.options[0]&&ie.options[0].value||""),be.addEventListener("change",()=>{r()}),de.appendChild(be)}else{let be=ie.min!=null?ie.min:0,$e=ie.max!=null?ie.max:10,Le=ie.step!=null?ie.step:se==="int"?1:.1,Q=ie.default!=null?ie.default:be,te=document.createElement("div");te.className="flex items-center gap-2";let le=document.createElement("input");le.type="range",le.min=be,le.max=$e,le.step=Le,le.value=Q,le.dataset.paramKey=W,le.className="flex-1",le.style.accentColor="var(--color-primary)";let ce=document.createElement("span");ce.className="font-mono",ce.style.cssText="font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right",ce.textContent=String(Q),le.addEventListener("input",()=>{ce.textContent=le.value,r()}),te.appendChild(le),te.appendChild(ce),de.appendChild(te),j[W]=Q}M.appendChild(de)}return j}function _(){let I=document.getElementById("effectPreviewParams");if(!I)return{};let M={};return I.querySelectorAll("[data-param-key]").forEach(K=>{M[K.dataset.paramKey]=K.type==="range"?Number(K.value):K.value}),M}async function p(){let I=document.getElementById("effectEditModalTextarea"),M=document.getElementById("effectPreviewText"),K=document.getElementById("effectPreviewStyle"),j=document.getElementById("effectPreviewError");if(!I||!M||!K)return;let W=I.value;if(!W||W===f.t("effectLoadContent")||W===f.t("effectsNetworkError"))return;let ie=_();j?.classList.add("hidden");try{let se=await c("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:W,params:ie})}),de=await se.json().catch(()=>({}));se.ok?(K.textContent=de.keyframes||"",M.style.animation=de.animation||"none",M.style.animationComposition=de.animationComposition||""):(M.style.animation="none",K.textContent="",j&&(j.textContent=de.error||f.t("previewFailed"),j.classList.remove("hidden")))}catch{M.style.animation="none",K.textContent="",j&&(j.textContent=f.t("effectsNetworkError"),j.classList.remove("hidden"))}}function r(){clearTimeout(P),P=setTimeout(()=>p(),500)}async function v(){document.getElementById("effectEditModal")||(document.body.insertAdjacentHTML("beforeend",`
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
      `),document.getElementById("effectEditModalClose").addEventListener("click",E),document.getElementById("effectEditModalCancel").addEventListener("click",E),document.getElementById("effectEditModal").addEventListener("click",W=>{W.target===W.currentTarget&&E()}),document.getElementById("effectEditModalTextarea").addEventListener("input",()=>{let W=document.getElementById("effectEditModalTextarea");W&&(U(W.value),r())}),document.getElementById("effectPreviewRefreshBtn").addEventListener("click",()=>{p()}),document.getElementById("effectEditModalSave").addEventListener("click",async()=>{let W=document.getElementById("effectEditModal"),ie=document.getElementById("effectEditModalTextarea"),se=document.getElementById("effectEditModalSave"),de=W?.dataset.effectName;if(!(!de||!ie)){se.disabled=!0;try{let ge=await c("/admin/effects/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:de,content:ie.value})}),be=await ge.json().catch(()=>({}));ge.ok?(h(be.message||f.t("effectSaveFallback"),!0),E(),await i()):h(be.error||f.t("saveFailed"),!1)}catch{h(f.t("effectsNetworkError"),!1)}finally{se.disabled=!1}}})),await i(),document.getElementById("effectReloadBtn")?.addEventListener("click",async()=>{let W=document.getElementById("effectReloadBtn");W&&(W.disabled=!0);try{let ie=await c("/admin/effects/reload",{method:"POST"}),se=await ie.json().catch(()=>({}));ie.ok?(h(se.message||f.t("effectsReloadFallback")),await i()):h(se.error||f.t("reloadFailed"),!1)}catch{h(f.t("effectsNetworkError"),!1)}finally{W&&(W.disabled=!1)}});async function I(W){if(!W)return;let ie=new FormData;ie.append("effectfile",W);try{let se=await c("/admin/effects/upload",{method:"POST",body:ie}),de=await se.json().catch(()=>({}));se.ok?(h(de.message||f.t("effectUploadFallback")),await i()):h(de.error||f.t("uploadFailed"),!1)}catch{h(f.t("effectsNetworkError"),!1)}}let M=document.getElementById("effectUploadInput"),K=M&&!M.dataset.uploadWired;K&&(M.dataset.uploadWired="1"),(K?M:null)?.addEventListener("change",async W=>{await I(W.target.files?.[0]),W.target.value=""});let j=document.getElementById("sec-effects-mgmt");if(j){let W=0,ie=be=>{be.preventDefault(),W++,j.classList.add("is-drag")},se=be=>{be.preventDefault()},de=be=>{be.preventDefault(),W=Math.max(0,W-1),W===0&&j.classList.remove("is-drag")},ge=async be=>{be.preventDefault(),W=0,j.classList.remove("is-drag");let $e=be.dataTransfer?.files?.[0];if($e){if(!/\.(dme|dme\.zip)$/i.test($e.name)){h(f.t("fxToastBadExt"),!1);return}await I($e)}};j.addEventListener("dragenter",ie),j.addEventListener("dragover",se),j.addEventListener("dragleave",de),j.addEventListener("drop",ge)}}function s(I){let M=(I||"").toLowerCase();return M.startsWith("glow")||M.includes("neon")?"GLOW":M.startsWith("shake")?"SHAKE":M.startsWith("wave")||M.startsWith("spin")||M.startsWith("bounce")||M.startsWith("zoom")||M.startsWith("fire")||M.includes("motion")?"MOTION":M.startsWith("rainbow")||M.startsWith("blink")||M.includes("color")?"COLOR":M.startsWith("type")||M.includes("text")?"TEXT":"MISC"}let a={all:[],filter:"ALL",selected:null};async function i(){let I=document.getElementById("effectsList");if(I)try{let M=await c("/admin/effects");if(!M.ok){I.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+f.t("effectsLoadFailed")+"</span>";return}let K=await M.json();a.all=K.effects||[],l(),m()}catch{I.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+f.t("effectsNetworkError")+"</span>"}}function l(){let I=document.getElementById("effectsFilterRow");if(!I)return;let M={GLOW:0,MOTION:0,COLOR:0,SHAKE:0,TEXT:0,MISC:0};a.all.forEach(se=>{M[s(se.name)]+=1});let K=a.all.length,j=[["ALL",f.t("fxChipAll"),K],["GLOW",f.t("fxCatGlow"),M.GLOW],["MOTION",f.t("fxCatMotion"),M.MOTION],["COLOR",f.t("fxCatColor"),M.COLOR],["SHAKE",f.t("fxCatShake"),M.SHAKE],["TEXT",f.t("fxCatText"),M.TEXT]];M.MISC>0&&j.push(["MISC",f.t("fxCatMisc"),M.MISC]);let W=j.map(([se,de,ge])=>`<span class="hud-filter-chip ${a.filter===se?"is-active":""}" data-effect-filter="${se}">${de} ${ge}</span>`).join(""),ie=I.querySelector("[data-toolbar-spacer]");ie?(I.querySelectorAll("[data-effect-filter]").forEach(se=>se.remove()),ie.insertAdjacentHTML("beforebegin",W)):I.innerHTML=W,I.querySelectorAll("[data-effect-filter]").forEach(se=>{se.addEventListener("click",()=>{a.filter=se.dataset.effectFilter,l(),m()})})}function d(I){let M=(se,de)=>{let ge=document.querySelector(se);ge&&(ge.textContent=de==null?"\u2014":String(de))},K=I.length,j=I.filter(se=>se.enabled!==!1).length,W=new Set(I.map(se=>s(se.name))),ie=I.filter(se=>!R[se.name]).length;M("[data-eflib-total]",K),M("[data-eflib-active]",j),M("[data-eflib-cats]",W.size),M("[data-eflib-user]",ie)}function m(){let I=document.getElementById("effectsList");if(!I)return;let M=a.all;d(M);let K=a.filter==="ALL"?M:M.filter(j=>s(j.name)===a.filter);if(!K.length){I.innerHTML='<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">'+(M.length?f.t("fxNoFilterMatch"):f.t("noEffectsLoaded"))+"</span>";return}k&&k.disconnect(),I.innerHTML="",K.forEach(j=>{let W=s(j.name),ie=W==="GLOW"?"is-glow":W==="COLOR"?"is-color":W==="TEXT"?"is-text":"",se=R[j.name]||"",de=!!se,ge=document.createElement("div");ge.className="hud-effect-card"+(a.selected===j.name?" is-selected":""),ge.dataset.effectName=j.name,ge.title=[j.description,`file: ${j.filename}`].filter(Boolean).join(`
`);var be="effect_"+j.name;let $e=f.t(be)!==be?f.t(be):j.label||j.name,Le=de?"built-in":"user",Q=se?`animation:${se};animation-play-state:paused;`:"";if(ge.innerHTML=`
        <div class="hud-effect-card-preview effect-card-preview ${ie}"><span class="effect-demo-text" style="${Q}">ABC</span></div>
        <div>
          <div class="hud-effect-card-name">${g($e)}</div>
          <div class="hud-effect-card-meta">${g(f.t("fxCat"+W.charAt(0)+W.slice(1).toLowerCase())||W)} \xB7 ${g(Le)} \xB7 ${g(j.name)}</div>
        </div>
        <div class="hud-effect-card-actions">
          <span class="hud-effect-chip is-on" data-role="on">ON</span>
          <button type="button" class="admin-ui-action" data-role="fire">${f.t("effectBroadcastNow")}</button>
          <button type="button" class="admin-ui-action" data-role="edit">${f.t("lbEdit")}</button>
          <button type="button" class="admin-ui-action is-danger" data-role="delete" style="margin-left:auto">${f.t("lbDelete")}</button>
        </div>
      `,I.appendChild(ge),se){let re=x();re&&re.observe(ge)}else{let re=F.get(j.name);re&&re!=="failed"?(y(re),D(ge,re)):re!=="failed"&&w(j.name).then(pe=>{if(!pe)return;let ve=I.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(j.name)}"]`);ve&&D(ve,pe)})}ge.addEventListener("click",re=>{re.target.closest("[data-role]")||S(j)});let te=ge.querySelector('[data-role="fire"]');te.addEventListener("click",async()=>{if(!te.disabled){te.disabled=!0;try{let re=await c("/admin/effects/"+encodeURIComponent(j.name)+"/fire",{method:"POST"}),pe=await re.json();if(!re.ok||!pe.fired)throw new Error(pe.error||f.t("updateFailed"));h(f.t("effectBroadcastSent"),!0)}catch(re){h(re.message||f.t("effectsNetworkError"),!1)}finally{te.disabled=!1}}});let le=ge.querySelector('[data-role="edit"]'),ce=ge.querySelector('[data-role="delete"]');le.addEventListener("click",async()=>{let re=document.getElementById("effectEditModal"),pe=document.getElementById("effectEditModalTitle"),ve=document.getElementById("effectEditModalFile"),Ie=document.getElementById("effectEditModalTextarea"),Ae=document.getElementById("effectEditModalSave");if(!re)return;B=document.activeElement instanceof HTMLElement?document.activeElement:null,pe.textContent=j.label||j.name,ve.textContent=j.filename,Ie.value=f.t("effectLoadContent"),Ie.disabled=!0,Ae.disabled=!0,re.dataset.effectName=j.name,re.classList.remove("hidden"),re.classList.add("flex"),re.addEventListener("keydown",N),Ie.focus();let Me=document.getElementById("effectPreviewText"),De=document.getElementById("effectPreviewStyle"),Be=document.getElementById("effectPreviewError"),Ce=document.getElementById("effectPreviewParams");Me&&(Me.style.animation="none"),De&&(De.textContent=""),Be&&Be.classList.add("hidden"),Ce&&(Ce.innerHTML="");try{let X=await c(`/admin/effects/${encodeURIComponent(j.name)}/content`),ee=await X.json().catch(()=>({}));X.ok?(Ie.value=ee.content||"",Ie.disabled=!1,Ae.disabled=!1,Ie.focus(),U(Ie.value),p()):(Ie.value=ee.error||f.t("effectLoadContentFailed"),h(ee.error||f.t("effectLoadContentFailed"),!1))}catch{Ie.value=f.t("effectsNetworkError"),h(f.t("effectsNetworkError"),!1)}}),ce.addEventListener("click",async()=>{let re=j.label||j.name;if(await window.HudConfirm?.open({icon:"\u2297",title:f.t("fxDeleteTitle"),subtitle:f.t("cfmSubDeleteUndone"),severity:"danger",body:`
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${f.t("fxDeleteBody",{name:`<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${re}.dme</span>`})}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${f.t("fxDeleteWarn")}
                </div>`,confirmLabel:f.t("fxDeleteConfirm"),cancelLabel:f.t("cancel"),width:400}))try{let ve=await c("/admin/effects/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:j.name})}),Ie=await ve.json().catch(()=>({}));ve.ok?(h(Ie.message||f.t("effectDeleteFallback"),!0),await i()):h(Ie.error||f.t("deleteFailed"),!1)}catch{h(f.t("effectsNetworkError"),!1)}})})}function g(I){return String(I??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function o(I){let M={name:"",label:"",description:"",params:[]};if(!I)return M;let K=I.split(`
`),j="top",W=null;for(let ie of K){let se=ie.replace(/\r$/,""),de=se.trimStart();if(!de||de.startsWith("#"))continue;let ge=se.length-de.length;if(ge===0){if(j="top",W&&(M.params.push(W),W=null),de==="params:"){j="params";continue}let be=de.match(/^([a-z_]+):\s*(.+)$/);be&&(be[1]==="name"?M.name=be[2].trim():be[1]==="label"?M.label=be[2].trim():be[1]==="description"&&(M.description=be[2].trim()));continue}if(!(j!=="params"&&j!=="param-fields"&&j!=="options")){if(ge===2&&(j==="params"||j==="param-fields"||j==="options")){W&&(M.params.push(W),W=null);let be=de.match(/^(\w+):$/);be&&(W={key:be[1]},j="param-fields");continue}if(ge===4&&j==="param-fields"&&W){let be=de.match(/^(\w+):\s*(.*)$/);if(be){let $e=be[1],Le=be[2].trim();$e==="label"?W.label=Le:$e==="type"?W.type=Le:$e==="default"?W.default=Le:$e==="min"?W.min=parseFloat(Le):$e==="max"?W.max=parseFloat(Le):$e==="step"?W.step=parseFloat(Le):$e==="options"&&(W.options=[],j="options")}continue}if(j==="options"&&W&&ge>=6){let be=de.match(/^-\s*value:\s*(.+)$/);be&&(W.options||(W.options=[]),W.options.push({value:be[1].trim(),label:be[1].trim()}));let $e=de.match(/^label:\s*(.+)$/);$e&&W.options&&W.options.length>0&&(W.options[W.options.length-1].label=$e[1].trim())}}}return W&&M.params.push(W),M}function e(I,M){let K=I.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms),j=K?K[1]:"",W=I.match(/^animation:\s*["']?(.+?)["']?\s*$/m),ie=W?W[1].trim():"";for(let se of M.params){let de=se.default!==void 0?se.default:"",ge=new RegExp(`\\{${se.key}\\}`,"g");j=j.replace(ge,de),ie=ie.replace(ge,de)}return{keyframes:j,animation:ie}}function n(I,M){if(I==="COLOR"){let K=M.find(j=>j.key==="duration");if(K&&K.default){let j=parseFloat(K.default);if(j<.25)return"crimson";if(j<.33)return"amber"}}if(I==="MOTION"){let K=M.find(j=>j.key==="height");if(K&&K.default){let j=parseFloat(K.default);if(j>30)return"crimson";if(j>24)return"amber"}}return"lime"}function t(I,M){return I==="COLOR"?M==="crimson"?f.t("fxHintFlashBlock"):M==="amber"?f.t("fxHintFlashWarn"):f.t("fxHintFlashOk"):M==="crimson"?f.t("fxHintAmpBlock"):M==="amber"?f.t("fxHintAmpWarn"):f.t("fxHintAmpOk")}function u(I,M){let K=o(M),{keyframes:j,animation:W}=e(M,K),ie=s(I.name),se=K.params.filter(ve=>ve.type!=="select"),de=K.params.filter(ve=>ve.type==="select"),ge=n(ie,K.params),be=ge==="crimson"?"BLOCK":ge==="amber"?"WARN":"OK",$e=t(ie,ge),Le="fx-anim-"+I.name.replace(/[^a-z0-9]/gi,"-"),Q=j&&W?T(Le,j):"",te=W?`animation:${W};animation-play-state:running;`:"",le=se.map(ve=>{let Ie=parseFloat(ve.default)||0,Ae=ve.min??0,Me=ve.max??100,De=Math.max(0,Math.min(100,(Ie-Ae)/(Me-Ae)*100)),Be=(ve.label||"").match(/\(([^)]+)\)$/),Ce=Be?Be[1]:"",X=ve.label||ve.key;return`<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${g(X)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${Ie}<span style="color:var(--color-text-muted);margin-left:2px">${g(Ce)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${De}%"></div>
          <div class="fx-slider-knob" style="left:${De}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${Ae}${g(Ce)}</span><span>${Me}${g(Ce)}</span>
        </div>
      </div>`}).join("")||`<span style="font-size:11px;color:var(--color-text-muted)">${f.t("fxNoNumericParams")}</span>`,ce=de.map(ve=>{let Ie=ve.options||[],Ae=String(ve.default||""),Me=Ie.map(De=>`<span class="fx-radio-btn${De.value===Ae||De.label===Ae?" is-active":""}">${g(De.label)}</span>`).join("");return`<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${g(ve.label||ve.key)}</div>
        <div class="fx-radio-group">${Me||"<span>\u2014</span>"}</div>
      </div>`}).join(""),re=["dark","light","photo"].map(ve=>{let Ie=ve==="light"?"#0F172A":"#ffffff";return`<div class="fx-preview-cell is-${ve}">
        <span class="fx-preview-bg-label">${ve.toUpperCase()}</span>
        <span class="fx-preview-text" style="${te}color:${Ie}">ABC</span>
      </div>`}).join(""),pe=`${Q}<div class="fx-param-body">
      <div>
        <div class="fx-section-head">${f.t("fxSectionParams")}</div>
        <div style="display:flex;flex-direction:column;gap:14px">${le}</div>
      </div>`;return ce&&(pe+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${f.t("fxSectionControls")}</div>
        <div style="display:flex;flex-direction:column;gap:12px">${ce}</div>
      </div>`),pe+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${f.t("uiLivePreview")}</div>
        <div class="fx-preview-3">${re}</div>
      </div>
      <div class="fx-warn-box${ge!=="lime"?" is-"+ge:""}">
        <span class="fx-warn-chip${ge!=="lime"?" is-"+ge:""}">${be}</span>
        <span class="fx-warn-text">${g($e)}</span>
      </div>
    </div>`,pe}async function S(I){a.selected=I.name;let M=document.getElementById("effectsInspector"),K=document.getElementById("effectsInspectorTitle"),j=document.getElementById("effectsInspectorKicker"),W=document.getElementById("effectsInspectorBody");if(M){document.getElementById("effectsInspectorReload")?.removeAttribute("disabled"),document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled"),K&&(K.textContent=I.label||I.name),j&&(j.textContent="LOADING"),W&&(W.className="hud-inspector-body",W.textContent="# "+f.t("fxYamlLoading")),document.querySelectorAll(".hud-effect-card").forEach(ie=>{ie.classList.toggle("is-selected",ie.dataset.effectName===I.name)});try{let ie=await c(`/admin/effects/${encodeURIComponent(I.name)}/content`),se=await ie.json().catch(()=>({}));if(ie.ok){let de=se.content||"";W&&(W.className="hud-inspector-body has-param-panel",W.innerHTML=u(I,de)),j&&(j.textContent=s(I.name))}else W&&(W.className="hud-inspector-body",W.textContent="# "+(se.error||f.t("effectLoadContentFailed"))),j&&(j.textContent="ERROR")}catch{W&&(W.className="hud-inspector-body",W.textContent="# "+f.t("effectsNetworkError")),j&&(j.textContent="NETWORK")}}}function C(){let I=document.getElementById("effectsInspectorReload"),M=document.getElementById("effectsInspectorEdit");I?.addEventListener("click",async()=>{if(!a.selected){h(f.t("fxSelectFirst"),!1);return}let K=a.all.find(j=>j.name===a.selected);K&&await S(K)}),M?.addEventListener("click",()=>{if(!a.selected){h(f.t("fxSelectFirst"),!1);return}document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(a.selected)}"]`)?.querySelector('[data-role="edit"]')?.click()})}new MutationObserver(()=>{document.getElementById("effectsInspector")&&!document.getElementById("effectsInspector").dataset.wired&&(document.getElementById("effectsInspector").dataset.wired="1",C())}).observe(document.body,{childList:!0,subtree:!0});function L(I){let M=K=>f.t(K);return`
      <div id="sec-effects" class="admin-ui-group admin-master-toggle admin-master-toggle--slim lg:col-span-2">
        <div class="admin-ui-group-row is-tall admin-master-toggle__row">
          <span class="lbl">${M("effectsSetting")}
            <span class="sub admin-master-toggle__state" data-on="${I}">${M(I?"effectsEnabledMsg":"effectsDisabledMsg")}</span>
          </span>
          <span class="admin-master-toggle__spacer"></span>
          <div class="relative inline-block w-12 align-middle select-none transition duration-200 ease-in flex-shrink-0">
            <input type="checkbox" name="Effects" id="toggle-Effects" role="switch" aria-checked="${I}" aria-label="${M("effectsSetting")}" class="toggle-checkbox absolute block w-7 h-7 rounded-full bg-white border-4 appearance-none cursor-pointer" ${I?"checked":""} />
            <label for="toggle-Effects" class="toggle-label block overflow-hidden h-7 rounded-full cursor-pointer" style="background:var(--color-bg-elevated)"></label>
          </div>
        </div>
      </div>`}function O(){let I=M=>f.t(M);return`
      <div id="sec-effects-mgmt" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${I("adminRouteTitle_effects")}</h2>
          <p class="admin-ui-page-note">${I("fxPageNote")}</p>
          <div class="admin-ui-page-actions">
            <span class="admin-ui-summary"><span data-eflib-active>\u2014</span> / <span data-eflib-total>\u2014</span> ${I("fxOpenToAudience")}</span>
            <span hidden data-eflib-cats>\u2014</span><span hidden data-eflib-user>\u2014</span>
          </div>
        </div>
        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:16px">
            <div class="hud-filter-row admin-effects-toolbar" id="effectsFilterRow">
              <span class="hud-filter-chip is-active" data-effect-filter="ALL">${I("fxChipAll")} \u2014</span>
              <span class="admin-effects-toolbar__spacer" data-toolbar-spacer></span>
              <label for="effectUploadInput" class="admin-ui-action is-primary admin-effects-action admin-effects-upload-btn" title="${I("fxUploadTitle")}">${I("fxUploadBtn")}</label>
              <input type="file" id="effectUploadInput" accept=".dme" class="hidden">
              <button id="effectReloadBtn" class="admin-ui-action admin-effects-action" type="button">${I("reload")}</button>
            </div>
            <div id="effectsList" class="hud-effects-grid">
              <span class="text-xs" style="color:var(--admin-text-dim);grid-column:1 / -1">${I("loadingEffectsAdmin")}</span>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:14px;position:sticky;top:0">
            <div class="hud-inspector" id="effectsInspector">
              <div class="hud-inspector-head">
                <span id="effectsInspectorTitle" style="font-size:13px;font-weight:600;color:var(--color-text-strong)">\u2014</span>
              </div>
              <pre class="hud-inspector-body" id="effectsInspectorBody"># ${I("fxYamlIdle")}</pre>
              <div class="hud-inspector-foot">
                <button type="button" class="admin-ui-action admin-effects-inspector-action" id="effectsInspectorReload" style="flex:1" disabled>${I("uiReload")}</button>
                <button type="button" class="admin-ui-action is-primary admin-effects-inspector-action" id="effectsInspectorEdit" style="flex:1" disabled>${I("lbEdit")}</button>
              </div>
            </div>

            <div class="admin-ui-group admin-eflib-card">
              <div class="admin-eflib-label">${I("fxStackingRulesLabel")}</div>
              <ul class="admin-eflib-rules">
                <li>\xB7 ${I("fxStackSameType")}</li>
                <li>\xB7 ${I("fxStackCrossType")}</li>
                <li>\xB7 ${I("fxStackViewerPick")}</li>
                <li>\xB7 ${I("fxStackPriority")}</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>`}function Y(I,M){I.checked=M,I.setAttribute("aria-checked",String(M));let K=document.querySelector("#sec-effects .admin-master-toggle__state");K&&(K.dataset.on=String(M),K.textContent=f.t(M?"effectsEnabledMsg":"effectsDisabledMsg"))}function H(I){let M=document.getElementById("toggle-Effects");M&&M.addEventListener("change",async()=>{let K=M.checked,j=f.t("settingsUpdated");try{let W=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:"Effects",enabled:K})}),ie=await W.json().catch(()=>({}));if(!W.ok){Y(M,!K),window.showToast(ie.error||f.t("updateFailed"),!1);return}I&&(Array.isArray(I.Effects)||(I.Effects=[!1,"","",""]),I.Effects[0]=K),Y(M,K),window.showToast(j,!0)}catch(W){console.error("Effects toggle failed:",W),Y(M,!K),window.showToast(f.t("updateFailed"),!1)}})}function G(I,M){if(!I)return;let K=M&&M.Effects?M.Effects[0]!==!1:!0;I.insertAdjacentHTML("beforeend",L(K)),I.insertAdjacentHTML("beforeend",O()),H(M)}window.AdminEffects={init:v,renderPage:G}})()});var gt=we(()=>{(function(){"use strict";var c={};window.DanmuEvents={on:function(h,f){c[h]||(c[h]=[]),c[h].push(f)},off:function(h,f){c[h]=(c[h]||[]).filter(function(T){return T!==f})},emit:function(h,f){(c[h]||[]).forEach(function(T){T(f)})}}})()});var bt=we(()=>{(function(){"use strict";let c="sec-events",h="/admin/audit?limit=200",T=window.AdminUtils&&window.AdminUtils.escapeHtml||function(_){return String(_).replace(/[&<>"']/g,function(p){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[p]})},B={events:[],filterSev:"all",filterCat:"all",timer:0};function A(_){let p=(_.source||_.kind||"").toLowerCase(),r=(_.action||"").toLowerCase();return p.includes("plugin")||r.includes("plugin")?"plugin":p.includes("webhook")||r.includes("webhook")?"webhook":p.includes("rate")||r.includes("rate")||r.includes("limit")?"rate":p.includes("filter")||r.includes("filter")?"filter":p.includes("overlay")||r.includes("overlay")||p==="broadcast"?"overlay":p.includes("backup")||r.includes("backup")?"backup":p.includes("msg")||p==="messaging"?"msg":p.includes("ws")||p==="websocket"?"ws":"system"}let N=/(fail|error|revoke|ban|kill|denied|reject|oom)/i,E=/(warn|timeout|degraded|retry|slow|throttle|standby)/i;function R(_){let p=(_.action||_.kind||"").toLowerCase();return _.severity?_.severity:N.test(p)?"error":E.test(p)?"warn":"info"}function F(_){let p=_.source||"system",r=_.action||_.kind||"";return r?`${p.toUpperCase()}_${r.toUpperCase()}`:p.toUpperCase()}function $(_){if(!_)return"\u2014";let p=new Date(_*1e3),r=v=>String(v).padStart(2,"0");return`${r(p.getHours())}:${r(p.getMinutes())}:${r(p.getSeconds())}`}function y(_){if(_.message)return _.message;let p=_.meta||{},r=[];if(p.from&&p.to)r.push(`${p.from} \u2192 ${p.to}`);else if(p.text_preview)r.push(`"${p.text_preview.slice(0,60)}"`);else if(Object.keys(p).length){let v=Object.keys(p).slice(0,3);for(let s of v)r.push(`${s}=${JSON.stringify(p[s]).slice(0,30)}`)}return r.length?r.join(" \xB7 "):`${_.source||"system"}.${_.action||_.kind||"?"}`}function w(){return`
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
      </div>`}function D(){let _=document.querySelector("[data-ev-rows]");if(!_)return;let p=B.events,r=p.filter(a=>!(B.filterSev!=="all"&&R(a)!==B.filterSev||B.filterCat!=="all"&&A(a)!==B.filterCat));r.length===0?(_.innerHTML="",window.AdminEmpty?_.appendChild(window.AdminEmpty.render("events")):_.innerHTML='<div class="admin-ev-v4__empty">'+ServerI18n.t("evNoEvents")+"</div>"):_.innerHTML=r.map(a=>{let i=R(a);return`
          <div class="admin-ev-v4__row" data-sev="${i}">
            <span class="admin-ev-v4__cell admin-ev-v4__time">${T($(a.ts))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__sev">
              <span class="admin-ev-v4__sev-dot" data-sev="${i}"></span>
            </span>
            <span class="admin-ev-v4__cell admin-ev-v4__type" data-sev="${i}">${T(F(a))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__actor">${T(a.actor||"system")}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__msg">${T(y(a))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__link"></span>
          </div>`}).join("");let v={all:p.length,info:0,warn:0,error:0};for(let a of p)v[R(a)]+=1;Object.keys(v).forEach(a=>{let i=document.querySelector(`[data-ev-cnt="${a}"]`);i&&(i.textContent=String(v[a]))});let s=document.querySelector("[data-ev-total]");s&&(s.textContent=`${r.length} / ${p.length}`)}async function k(){try{let _=await fetch(h,{credentials:"same-origin"});if(!_.ok)return;let p=await _.json();B.events=Array.isArray(p.events)?p.events:[],D()}catch{}}function x(){let _=document.getElementById(c);_&&_.addEventListener("click",p=>{let r=p.target.closest("[data-ev-sev]");if(r){_.querySelectorAll("[data-ev-sev]").forEach(a=>a.classList.toggle("is-active",a===r)),B.filterSev=r.dataset.evSev,D();return}let v=p.target.closest("[data-ev-cat]");if(v){_.querySelectorAll("[data-ev-cat]").forEach(a=>a.classList.toggle("is-active",a===v)),B.filterCat=v.dataset.evCat,D();return}let s=p.target.closest("[data-ev-action]");if(s){if(s.dataset.evAction==="refresh")k();else if(s.dataset.evAction==="export"){let a=new Blob([JSON.stringify(B.events,null,2)],{type:"application/json"}),i=URL.createObjectURL(a),l=document.createElement("a");l.href=i,l.download=`events-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"")}.json`,document.body.appendChild(l),l.click(),l.remove(),URL.revokeObjectURL(i),window.showToast?.(ServerI18n.t("evToastDownloaded"),!0)}}})}function P(){let _=document.querySelector(".admin-dash-grid"),p=document.getElementById(c);if(!p)return;let v=(_?.dataset.activeLeaf||(location.hash||"").replace("#/","")||"")==="events";p.style.display=v?"":"none",v?(k(),B.timer||(B.timer=setInterval(k,15e3))):B.timer&&(clearInterval(B.timer),B.timer=0)}function U(){let _=document.getElementById("settings-grid");!_||document.getElementById(c)||(_.insertAdjacentHTML("beforeend",w()),x(),P())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&U(),P()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",P),document.addEventListener("admin-panel-rendered",()=>{U(),P()}),U()})})()});var wt=we(()=>{(function(){"use strict";let c="sec-modqueue",h="/admin/modqueue/list",B=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(l){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[l]})},A=new Set,N={pending:[],approved:[],rejected:[],stats:{throughput:0,avg_review_sec:0,auto_reject_pct:0},timer:0,countdownTimer:0,lastUpdated:null,readFailed:!1,autoRejectSec:30},E={high:"var(--color-danger, #ff4d4f)",medium:"var(--color-warning, #fbbf24)",low:"var(--color-text-muted, #94a3b8)"},R={high:"modqueueSevHigh",medium:"modqueueSevMedium",low:"modqueueSevLow"};function F(i){let l=0,d=String(i||"");for(let m=0;m<d.length;m++)l=l*31+d.charCodeAt(m)&65535;return l%360}function $(i){let l=i.created_at_ms??i.created_at*1e3;if(!Number.isFinite(l))return null;let d=(Date.now()-l)/1e3,m=Math.max(0,N.autoRejectSec-d);return Math.ceil(m)}function y(i,l){let d=(i.severity||"low").toLowerCase(),m=E[d]||E.low,g=F(i.fp),o=String(i.fp||"\u2014").slice(0,8),e=i.nick||i.nickname||ServerI18n.t("audienceAnonymous"),n=(e||"?").slice(0,2).toUpperCase(),t=l==="pending"?$(i):null,u=l==="pending"?`
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${B(i.id||"")}">${B(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${B(i.id||"")}">${B(ServerI18n.t("modqueueRejectBtn"))}</button>

      </div>`:"",S=l==="approved"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${B(ServerI18n.t("modqueueStampApproved"))} \xB7 ${B(i.resolved_by||"admin")} \xB7 ${B(i.resolved_ago||"")}
        </div>`:l==="rejected"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${i.auto_rejected?`${B(ServerI18n.t("modqueueStampAutoRejected"))} \xB7 ${B(ServerI18n.t("modqueueAutoRejectTimeout",{n:N.autoRejectSec}))}`:`${B(ServerI18n.t("modqueueStampRejected"))} \xB7 ${B(i.resolved_by||"admin")} \xB7 ${B(i.resolved_ago||"")}`}
        </div>`:"",C=l==="pending"&&t!=null?`
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span><span data-mq-seconds>${t}s</span>
      </span>`:"";return`
      <div class="admin-mq-card" data-mq-id="${B(i.id||"")}" data-mq-sev="${B(d)}" style="--mq-sev:${m}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${g})">${B(n)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${B(e)}</div>
            ${i.fp?`<div class="admin-mq-card__fp">fp:${B(o)}</div>`:""}
          </div>
          <div class="admin-mq-card__time">${B(i.time||"")}</div>
        </div>
        <div class="admin-mq-card__body">${B(i.content||i.text||"")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${m}">${B(ServerI18n.t(R[d]||R.low))}</span>
          <span class="admin-mq-card__rule">${B(ServerI18n.t("modqueueRuleLabel"))}: ${B(i.rule||i.matched_rule||"?")}</span>
          ${C}
        </div>
        ${u}
        ${S}
      </div>`}function w(i,l,d){if(!i)return;let m=JSON.stringify([document.documentElement.lang,N.autoRejectSec,l]);i._snapshot!==m&&(i._snapshot=m,i.innerHTML=l.map(g=>y(g,d)).join(""))}function D(){let i=document.querySelector("[data-mq-col-pending]");i&&N.pending.forEach((l,d)=>{let m=i.children[d]?.querySelector("[data-mq-seconds]");if(m){let g=$(l)+"s";m.textContent!==g&&(m.textContent=g)}})}function k(){let i=document.getElementById(c);if(!i)return;i.querySelectorAll("[data-mq-bulk]").forEach(d=>{d.disabled=!0}),i.querySelector(".admin-mq__body").hidden=!0;let l=i.querySelector("[data-mq-empty]");l&&window.AdminEmpty&&(l.hidden||!l.childElementCount)&&(l.hidden=!1,l.innerHTML="",l.appendChild(window.AdminEmpty.renderCustom({icon:"\u2713",title:ServerI18n.t("modqueueEmptyTitle"),desc:ServerI18n.t("modqueueEmptyDesc"),accent:"var(--color-ink-success)",actionLabel:ServerI18n.t("modqueueEmptyAction"),action:function(){location.hash="#/live"},extra:'<a href="#/history/audit" style="color: var(--color-ink-accent); text-decoration:underline">'+ServerI18n.t("modqueueEmptyAuditLink")+"</a>"})))}function x(){let i=document.getElementById(c);if(!i)return;let l=N.pending.length+N.approved.length+N.rejected.length,d=i.querySelector("[data-mq-status]"),m=N.readFailed?N.lastUpdated?ServerI18n.t("mqReadStale",{time:N.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.())}):ServerI18n.t("mqReadFailed"):ServerI18n.t(N.lastUpdated?"mqQueueHealthy":"loading");if(d.textContent!==m&&(d.textContent=m),d.classList.toggle("is-stale",N.readFailed),l===0&&(N.readFailed||!N.lastUpdated)){N.lastUpdated||i.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(n=>{n.textContent!=="\u2014"&&(n.textContent="\u2014")}),i.querySelector("[data-mq-empty]").hidden=!0,i.querySelector(".admin-mq__body").hidden=!0,i.querySelectorAll("[data-mq-bulk]").forEach(n=>{n.disabled=!0});return}i.querySelector(".admin-mq__body").hidden=!1;let g=i.querySelector("[data-mq-empty]");g&&l&&(g.hidden=!0),w(i.querySelector("[data-mq-col-pending]"),N.pending,"pending"),w(i.querySelector("[data-mq-col-approved]"),N.approved,"approved"),w(i.querySelector("[data-mq-col-rejected]"),N.rejected,"rejected");let o=(n,t)=>{i.querySelectorAll(n).forEach(u=>{u.textContent=String(t)})};o("[data-mq-cnt-pending]",N.pending.length),o("[data-mq-cnt-approved]",N.approved.length),o("[data-mq-cnt-rejected]",N.rejected.length);let e=N.readFailed||N.pending.length===0;o("[data-mq-autoreject]",N.autoRejectSec+"s"),i.querySelectorAll("[data-mq-action]").forEach(n=>{n.disabled=N.readFailed||A.has(n.dataset.mqId)}),i.querySelectorAll("[data-mq-bulk]").forEach(n=>{n.disabled=e}),o("[data-mq-throughput]",N.stats.throughput.toFixed?N.stats.throughput.toFixed(1):N.stats.throughput),o("[data-mq-avg-review]",N.stats.avg_review_sec.toFixed?N.stats.avg_review_sec.toFixed(1):N.stats.avg_review_sec),o("[data-mq-auto-rate]",Math.round(N.stats.auto_reject_pct||0)+"%"),l===0&&k()}let P=0,U=0;async function _(){let i=++P;try{let l=await fetch(h,{credentials:"same-origin"});if(!l.ok)throw new Error("HTTP "+l.status);let d=await l.json();if(![d.pending,d.approved,d.rejected].every(Array.isArray))throw new Error("Invalid queue");if(i<U)return;N.version=d.control_version,N.pending=d.pending,N.approved=d.approved,N.rejected=d.rejected,N.lastUpdated=new Date,N.readFailed=!1,Object.assign(N.stats,d.stats),typeof d.auto_reject_sec=="number"&&(N.autoRejectSec=d.auto_reject_sec)}catch{if(i<U)return;N.readFailed=!0}U=i,!N.readFailed&&N.timer&&window.AdminLiveFeed?.updatePending?.(N.pending.length),x()}async function p(i,l,d){if(window.csrfFetch)try{let m=await window.csrfFetch("/admin/modqueue/"+l,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:i,...d||{}})});if(m.ok){let g=(d?.action||l)==="approve",o=l==="bulk"?ServerI18n.t(g?"mqBulkApproved":"mqBulkRejected",{n:(await m.json()).applied}):ServerI18n.t(g?"modqueueToastApproved":"modqueueToastRejected");return window.showToast?.(o,!0),_()}else{if(m.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),_();let g=await m.json().catch(()=>({}));window.showToast&&window.showToast(ServerI18n.t("modqueueToastActionFailed",{msg:g.error||""}),!1)}}catch{window.showToast&&window.showToast(ServerI18n.t("modqueueToastNetworkError"),!1)}}function r(){return`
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
      </div>`}function v(){let i=document.getElementById(c);i&&i.addEventListener("click",async l=>{let d=l.target.closest("[data-mq-action]");if(d){let g=d.dataset.mqId,o=d.dataset.mqAction;if(N.readFailed||A.has(g))return;A.add(g),d.parentNode.querySelectorAll("button").forEach(e=>{e.disabled=!0});try{await p(g,o)}finally{A.delete(g),i.querySelectorAll("[data-mq-action]").forEach(e=>{e.dataset.mqId===g&&(e.disabled=N.readFailed)})}return}let m=l.target.closest("[data-mq-bulk]");if(m){let g=N.version??null,o=m.dataset.mqBulk,e=o==="approve-low";if(!await window.HudConfirm?.open({icon:e?"\u2713":"\u2298",title:e?ServerI18n.t("modqueueBulkApproveTitle"):ServerI18n.t("modqueueBulkRejectTitle"),subtitle:ServerI18n.t("cfmSubBulkModeration"),severity:e?"warn":"danger",body:e?ServerI18n.t("modqueueBulkApproveBody"):ServerI18n.t("modqueueBulkRejectBody"),confirmLabel:e?ServerI18n.t("modqueueBulkApproveConfirm"):ServerI18n.t("modqueueBulkRejectConfirm")})||N.readFailed)return;let t=o.startsWith("approve")?"approve":"reject",u=o.endsWith("low")?"low":"high";p(null,"bulk",{action:t,severity:u,expected_version:g})}})}function s(){let i=document.querySelector(".admin-dash-grid"),l=document.getElementById(c);if(!l)return;let d=(location.hash||"").replace("#/","").split("/"),m=i?.dataset.activeRoute||d[0]||"",g=i?.dataset.activeLeaf||d[1]||"",o=m==="modqueue"||m==="moderation"&&(g==="queue"||g===""||g==="moderation");l.style.display=o?"":"none",o&&!document.hidden?(N.timer||(_(),N.timer=setInterval(_,4e3)),N.countdownTimer||(N.countdownTimer=setInterval(D,1e3))):(N.timer&&(clearInterval(N.timer),N.timer=0),N.countdownTimer&&(clearInterval(N.countdownTimer),N.countdownTimer=0))}function a(){let i=document.getElementById("moderation-grid")||document.getElementById("settings-grid");!i||document.getElementById(c)||(i.insertAdjacentHTML("beforeend",r()),v(),x(),s())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){(document.getElementById("moderation-grid")||document.getElementById("settings-grid"))&&!document.getElementById(c)&&a(),s()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",s),document.addEventListener("visibilitychange",s),document.addEventListener("admin-panel-rendered",()=>{a(),s()}),a()})})()});var yt=we(()=>{(function(){"use strict";let c="sec-modbans-overview",h=window.AdminUtils&&window.AdminUtils.escapeHtml||function(x){return String(x).replace(/[&<>"']/g,function(P){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[P]})},f=[{label:"1h",val:3600},{label:"6h",val:21600},{label:"24h",val:86400,defaultPick:!0},{label:"7d",val:604800},{labelKey:"modbansPermanent",val:0,permanent:!0}],T={fingerprint:"\u25C9",ip:"\u2299",nick:"@"},B={fingerprint:"FP",ip:"IP",nick:"NICK"};async function A(){try{let x=await fetch("/admin/mod/bans/list",{credentials:"same-origin"});if(!x.ok)return;let P=await x.json();R(Array.isArray(P.bans)?P.bans:[])}catch{}}function N(x){if(!x||x<=0)return"\u2014";let P=Math.floor(x/86400),U=Math.floor(x%86400/3600),_=Math.floor(x%3600/60);return P>0?`${P}d ${U}h`:U>0?`${U}h ${_}m`:`${_}m`}function E(x){let P=x.target_kind;return P==="fingerprint"?`fp:${(x.target||"").slice(0,8)}`:P==="nick"?`@${x.target}`:x.target||"\u2014"}function R(x){let P=document.querySelector("[data-modbans-list]");if(!P)return;let U=document.querySelector("[data-modbans-count]");if(U&&(U.textContent=String(x.length)),x.length===0){P.innerHTML="";let _=window.AdminEmpty.render("blacklist");_.dataset.emptyKind="modbans",P.appendChild(_);return}P.innerHTML=x.map(function(_){let p=_.status==="expired",r=_.status==="permanent",v="admin-modbans-chip is-"+_.status,s=r?ServerI18n.t("modbansPermanent"):p?ServerI18n.t("modbansExpiredAuto"):ServerI18n.t("modbansRemaining",{time:N(_.remaining_s)}),a=encodeURIComponent(_.target_kind)+"|"+encodeURIComponent(_.target);return`
        <div class="admin-modbans-row ${p?"is-expired":""}">
          <span class="admin-modbans-target">${h(E(_))}</span>
          <span class="admin-modbans-kind">${h(B[_.target_kind]||_.target_kind)}</span>
          <span class="admin-modbans-reason">${h(_.reason||"\u2014")}</span>
          <span class="${v}">
            ${_.status==="active"?'<span class="admin-modbans-chip-pulse"></span>':""}
            ${h(s)}
          </span>
          <button type="button" class="admin-modbans-unban" data-modbans-unban="${a}"
            ${p?"disabled":""}
            title="${p?ServerI18n.t("modbansAutoUnbanned"):ServerI18n.t("modbansUnbanTitle")}">
            ${p?"\u2014":ServerI18n.t("modbansUnban")}
          </button>
        </div>`}).join("")}function F(x){let P=x||{},U=P.kind||"ban",_=window.HudConfirm,p=!P.target,r=P.target_kind||"fingerprint",v=P.target||"";return new Promise(function(s){if(!_){s(!1);return}let a=86400,i=!1,l=12,d="hour",m=document.createElement("div");m.className="admin-modbans-modal-body",m.innerHTML=`
        <div class="admin-modbans-modal-target">
          <span class="admin-modbans-modal-target-icon" data-modbans-target-icon>${h(T[r]||"?")}</span>
          <div>
            <div class="admin-ui-monolabel" data-modbans-target-label>${h(B[r]||"?")} ${h((U||"ban").toUpperCase())}</div>
            <div class="admin-modbans-modal-target-val" data-modbans-target-val>${h(v?E({target_kind:r,target:v}):"\u2014")}</div>
          </div>
        </div>
        ${p?`
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansTargetLabel")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-kinds>
            ${["fingerprint","ip","nick"].map(function(j){return`<button type="button" class="admin-modbans-modal-preset${j===r?" is-active":""}"
                data-modbans-target-kind="${j}">${h(T[j])} ${h(B[j])}</button>`}).join("")}
          </div>
          <input type="text" class="admin-modbans-modal-target-input" data-modbans-target
            placeholder="${ServerI18n.t("modbansTargetPlaceholder")}" maxlength="120" autocomplete="off" />
        </div>`:""}
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("mlBanDuration")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-presets>
            ${f.map(function(j){return`<button type="button" class="${"admin-modbans-modal-preset"+(j.defaultPick?" is-active":"")+(j.permanent?" is-permanent":"")}" data-modbans-duration="${j.val}">${j.labelKey?ServerI18n.t(j.labelKey):j.label}</button>`}).join("")}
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
        <div class="admin-modbans-modal-hint">${ServerI18n.t("modbansHint")}</div>`;let g=m.querySelector("[data-modbans-custom-row]"),o=m.querySelector("[data-modbans-custom-input]"),e=m.querySelector("[data-modbans-custom-seconds]"),n=m.querySelector("[data-modbans-when]"),t=m.querySelector("[data-modbans-custom]"),u=m.querySelector("[data-modbans-target]"),S=m.querySelector("[data-modbans-target-icon]"),C=m.querySelector("[data-modbans-target-label]"),b=m.querySelector("[data-modbans-target-val]"),L=function(){S.textContent=T[r]||"?",C.textContent=`${B[r]||"?"} ${(U||"ban").toUpperCase()}`,b.textContent=v?E({target_kind:r,target:v}):"\u2014"},O=function(){return Math.max(1,parseInt(o.value,10)||1)*(d==="day"?86400:3600)},Y=function(){if(a===0){n.textContent=ServerI18n.t("modbansWhenPermanent"),n.classList.remove("is-custom");return}let j=new Date(Date.now()+a*1e3),W=se=>String(se).padStart(2,"0"),ie=`${j.getFullYear()}-${W(j.getMonth()+1)}-${W(j.getDate())} ${W(j.getHours())}:${W(j.getMinutes())}`;i?(n.textContent=ServerI18n.t("modbansWhenCustom",{n:l,unit:ServerI18n.t(d==="day"?"modbansDay":"modbansHour"),stamp:ie}),n.classList.add("is-custom")):(n.textContent=ServerI18n.t("modbansWhenPreset",{dur:N(a),stamp:ie}),n.classList.remove("is-custom"))},H=function(){let j=O();e.textContent=`= ${j.toLocaleString()}s`,i&&(l=Math.max(1,parseInt(o.value,10)||1),a=j,Y())},G=m.querySelector("[data-modbans-presets]"),I=function(){i=!0,g.hidden=!1,G.querySelectorAll(".admin-modbans-modal-preset").forEach(function(j){j.classList.toggle("is-active",j===t)}),H()},M=function(j){i=!1,g.hidden=!0,G.querySelectorAll(".admin-modbans-modal-preset").forEach(function(W){W.classList.toggle("is-active",W===j)})};L(),Y(),H(),m.addEventListener("click",function(j){let W=j.target.closest("[data-modbans-target-kind]");if(W){r=W.dataset.modbansTargetKind,W.parentElement.querySelectorAll("[data-modbans-target-kind]").forEach(function(de){de.classList.toggle("is-active",de===W)}),L();return}if(j.target.closest("[data-modbans-custom]")){I();return}let ie=j.target.closest("[data-modbans-custom-unit]");if(ie){d=ie.dataset.modbansCustomUnit||"hour",m.querySelectorAll("[data-modbans-custom-unit]").forEach(function(de){de.classList.toggle("is-active",de===ie)}),H();return}let se=j.target.closest("[data-modbans-duration]");se&&(a=parseInt(se.dataset.modbansDuration,10)||0,M(se),Y())}),o.addEventListener("input",H),u&&u.addEventListener("input",function(){v=u.value.trim(),L()});let K=m.querySelector("[data-modbans-reason]");_.open({icon:"\u2298",title:ServerI18n.t("modbansModalTitle"),subtitle:ServerI18n.t("cfmSubBanTimed"),severity:"danger",confirmLabel:ServerI18n.t("modbansConfirmBan"),cancelLabel:ServerI18n.t("cancel"),body:m,width:480}).then(function(j){if(!j){s(!1);return}if(!v){window.showToast&&window.showToast(ServerI18n.t("modbansToastNeedTarget"),!1),s(!1);return}a===0?_.open({icon:"\u26A0",title:ServerI18n.t("modbansConfirmPermTitle"),subtitle:ServerI18n.t("cfmSubBanPermanent"),severity:"warn",confirmLabel:ServerI18n.t("modbansConfirmPermLabel"),cancelLabel:ServerI18n.t("modbansBack"),body:ServerI18n.t("modbansConfirmPermBody",{target:`<b>${h(E({target_kind:r,target:v}))}</b>`})}).then(function(W){if(!W){s(!1);return}$(r,v,a,K.value.trim(),U).then(s)}):$(r,v,a,K.value.trim(),U).then(s)})})}async function $(x,P,U,_,p){try{let r=await(window.csrfFetch||fetch)("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:x,target:P,duration_s:U,reason:_||"",kind:p||"ban"})});if(!r.ok)throw new Error(`HTTP ${r.status}`);return window.showToast&&window.showToast(U===0?ServerI18n.t("modbansToastPermBanned"):ServerI18n.t("modbansToastBanned",{dur:N(U)}),!0),A(),!0}catch(r){return window.showToast&&window.showToast(ServerI18n.t("modbansToastBanFailed",{msg:r.message||ServerI18n.t("modbansUnknownError")}),!1),!1}}async function y(x){let P=(x||"").split("|");if(P.length!==2)return;let U=decodeURIComponent(P[0]),_=decodeURIComponent(P[1]);try{let p=await(window.csrfFetch||fetch)("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:U,target:_})});if(!p.ok)throw new Error(`HTTP ${p.status}`);window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanned"),!0),A()}catch(p){window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanFailed",{msg:p.message||ServerI18n.t("modbansUnknownError")}),!1)}}function w(){return`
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
      </div>`}function D(){let x=document.getElementById(c);if(!x||x.dataset.modbansBound==="1")return;x.dataset.modbansBound="1",x.addEventListener("click",function(U){if(U.target.closest("[data-modbans-add]")){F({kind:"ban"});return}let _=U.target.closest("[data-modbans-unban]");_&&!_.disabled&&y(_.dataset.modbansUnban)});let P=x.querySelector("[data-modbans-list]");P&&window.AdminSkeletons&&!P.children.length&&P.appendChild(window.AdminSkeletons.listRows({rows:4}))}function k(){let x=document.getElementById("settings-grid");!x||document.getElementById(c)||(x.insertAdjacentHTML("beforeend",w()),D())}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",k),k(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:A}))}),window.ModBans={openPicker:F,refreshList:A,formatTarget:E,formatRemaining:N}})()});var St=we(()=>{(function(){"use strict";let c="admin-mobile-nav-root",h=[{id:"live",route:"live",icon:"\u25B6",label:"Live"},{id:"moderation",route:"moderation",icon:"\u2298",labelKey:"adminRouteTitle_moderation",badgeKey:"pending"},{id:"polls",route:"polls",icon:"\u22B7",labelKey:"adminRouteTitle_polls"},{id:"assets",route:"assets",icon:"\u229E",labelKey:"mnavTabAssets"},{id:"more",route:null,icon:"\u22EF",labelKey:"mnavMore"}],f=[{route:"overlay",icon:"\u25A3",labelKey:"adminRouteTitle_overlay",descKey:"mnavDescOverlay"},{route:"viewer",icon:"\u25D0",labelKey:"adminRouteTitle_viewer",descKey:"mnavDescViewer"},{route:"effects",icon:"\u2726",labelKey:"mnavEffects",descKey:"mnavDescEffects"},{route:"widgets",icon:"\u25A5",labelKey:"adminNavWidgets"},{route:"history",icon:"\u25F7",labelKey:"adminRouteTitle_history",descKey:"mnavDescHistory"},{route:"system",icon:"\u25EB",labelKey:"adminNavSystem",descKey:"mnavDescSystem"}],T=!1;function B(){return`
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
          ${h.map(y=>`
            <button type="button" class="admin-mobile-nav__tab" data-mn-tab="${y.id}" data-mn-route="${y.route||""}" ${y.id==="more"?'aria-expanded="false" aria-controls="admin-mobile-more-menu"':'aria-current="false"'}>
              <span class="admin-mobile-nav__icon">${y.icon}</span>
              <span class="admin-mobile-nav__label" ${y.labelKey?`data-i18n="${y.labelKey}"`:""}>${y.labelKey?ServerI18n.t(y.labelKey):y.label}</span>
              ${y.badgeKey?`<span class="admin-mobile-nav__badge" data-mn-badge="${y.badgeKey}" hidden>0</span>`:""}
              <span class="admin-mobile-nav__active-line"></span>
            </button>`).join("")}
        </div>
      </nav>`}function A(){let y=(location.hash||"").replace(/^#\//,"").split(/[/?]/)[0]||"";return h.some(w=>w.id===y)?y:f.some(w=>w.route===y)?"more":""}function N(){let y=document.getElementById(c);if(!y)return;let w=A();y.querySelectorAll("[data-mn-tab]").forEach(D=>{D.classList.toggle("is-active",D.dataset.mnTab===w),D.dataset.mnTab!=="more"&&D.setAttribute("aria-current",D.dataset.mnTab===w?"page":"false")})}function E(y){let w=document.getElementById(c);if(!w)return;T=y,w.dataset.overflow=y?"open":"closed",w.querySelector("[data-mn-overflow]").hidden=!y,w.querySelector("[data-mn-backdrop]").hidden=!y;let D=w.querySelector("[data-mn-tab='more']");D?.classList.toggle("is-active",y),D?.setAttribute("aria-expanded",y?"true":"false")}function R(y){if(y.target.closest("[data-mn-backdrop]")){E(!1);return}if(y.target.closest("[data-mn-logout]")){E(!1);let k=document.getElementById("logoutButton");k&&k.click();return}let w=y.target.closest("[data-mn-tab]");if(w){if(w.dataset.mnTab==="more"){E(!T);return}if(E(!1),w.dataset.mnRoute){let x=w.querySelector('[data-mn-badge="pending"]:not([hidden])');location.hash="#/"+(x?"moderation/queue":w.dataset.mnRoute)}return}let D=y.target.closest("[data-mn-route]");D&&D.classList.contains("admin-mobile-nav__o-row")&&(E(!1),location.hash="#/"+D.dataset.mnRoute)}function F(){let y=0;function w(){let D=document.activeElement,k=D&&!D.readOnly&&(D.isContentEditable||D.tagName==="TEXTAREA"||D.tagName==="INPUT"&&/^(text|search|tel|email|url|password|number)$/.test(D.type));document.body.classList.toggle("admin-mobile-nav--hidden",!!k)}document.addEventListener("focusin",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(w)}),document.addEventListener("focusout",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(()=>setTimeout(w,50))})}function $(){document.getElementById(c)||window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&(document.body.insertAdjacentHTML("beforeend",B()),document.addEventListener("click",R),window.addEventListener("hashchange",()=>{E(!1),N()}),N(),F())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",$):$()})()});var kt=we(()=>{(function(){"use strict";var c="admin-session-expired-root",h=!1,f=null;function T(R,F){try{var $=window.ServerI18n&&ServerI18n.t(R);return $&&$!==R?$:F}catch{return F}}function B(){var R=document.getElementById(c);if(R&&R.remove(),document.body.classList.remove("is-session-expired"),h=!1,f&&f.focus)try{f.focus()}catch{}f=null}function A(R){if(R.key==="Tab"){var F=document.getElementById(c);if(F){var $=F.querySelectorAll("input, button");if($.length){var y=$[0],w=$[$.length-1];R.shiftKey&&document.activeElement===y?(R.preventDefault(),w.focus()):!R.shiftKey&&document.activeElement===w&&(R.preventDefault(),y.focus())}}}}function N(){if(!(h||document.getElementById(c))){h=!0,f=document.activeElement,document.body.classList.add("is-session-expired");var R=document.createElement("div");R.id=c,R.className="admin-sx",R.setAttribute("role","alertdialog"),R.setAttribute("aria-modal","true"),R.setAttribute("aria-labelledby","admin-sx-title"),R.setAttribute("aria-describedby","admin-sx-body"),R.innerHTML='<div class="admin-sx__backdrop"></div><div class="admin-sx__panel"><h2 class="admin-sx__title" id="admin-sx-title" data-i18n="sxTitle">'+T("sxTitle","\u767B\u5165\u5DF2\u904E\u671F")+'</h2><p class="admin-sx__body" id="admin-sx-body" data-i18n="sxBody">'+T("sxBody","\u8ACB\u91CD\u65B0\u767B\u5165\u3002\u5927\u87A2\u5E55\u8207\u89C0\u773E\u4E0D\u53D7\u5F71\u97FF\uFF0C\u91CD\u65B0\u8F38\u5165\u5BC6\u78BC\u5373\u53EF\u56DE\u5230\u525B\u624D\u7684\u9801\u9762\u3002")+'</p><form class="admin-sx__form" data-sx-form><label class="admin-sx__label" for="admin-sx-password" data-i18n="sxPasswordLabel">'+T("sxPasswordLabel","\u7BA1\u7406\u5BC6\u78BC")+'</label><input class="admin-sx__input" type="password" id="admin-sx-password" name="password" autocomplete="current-password" required /><label class="admin-login-remember" for="admin-sx-remember"><input type="checkbox" id="admin-sx-remember" name="remember" value="1" /><span data-i18n="adminLoginRemember">'+T("adminLoginRemember","\u5728\u9019\u53F0\u88DD\u7F6E\u4FDD\u6301\u767B\u5165 30 \u5929")+'</span></label><p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">'+T("adminLoginRememberNote","\u53EA\u5728\u81EA\u5DF1\u7684\u88DD\u7F6E\u52FE\u9078\uFF1B\u5171\u7528\u88DD\u7F6E\u8ACB\u4FDD\u6301\u672A\u52FE\u9078\u3002")+'</p><p class="admin-sx__error" data-sx-error role="alert" hidden></p><button type="submit" class="admin-sx__submit" data-i18n="sxSubmit">'+T("sxSubmit","\u91CD\u65B0\u767B\u5165")+"</button></form></div>",document.body.appendChild(R),document.addEventListener("keydown",A,!0);var F=R.querySelector("#admin-sx-password");setTimeout(function(){try{F.focus()}catch{}},30),R.querySelector("[data-sx-form]").addEventListener("submit",function($){$.preventDefault(),E(R,F)})}}function E(R,F){var $=R.querySelector("[data-sx-error]"),y=R.querySelector(".admin-sx__submit");$.hidden=!0,y.disabled=!0;var w=new URLSearchParams;w.set("password",F.value),R.querySelector("#admin-sx-remember").checked&&w.set("remember","1");var D=window.__adminRawFetch||window.fetch;D.call(window,"/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"fetch",Accept:"application/json"},body:w.toString()}).then(function(k){return k.json().then(function(x){return{status:k.status,data:x}},function(){return{status:k.status,data:{}}})}).then(function(k){if(y.disabled=!1,k.status===200&&k.data&&k.data.ok){var x=document.querySelector('meta[name="csrf-token"]');x&&k.data.csrf_token&&(x.content=k.data.csrf_token),document.removeEventListener("keydown",A,!0),B(),document.dispatchEvent(new CustomEvent("admin:session-restored")),window.showToast&&window.showToast(T("sxToastBack","\u5DF2\u91CD\u65B0\u767B\u5165"),!0);return}k.status===429?$.textContent=T("sxLockedOut","\u5617\u8A66\u592A\u591A\u6B21\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u518D\u8A66\u3002"):$.textContent=T("sxWrongPassword","\u5BC6\u78BC\u4E0D\u6B63\u78BA\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),$.hidden=!1,F.select()}).catch(function(){y.disabled=!1,$.textContent=T("sxNetworkError","\u9023\u4E0D\u4E0A\u4F3A\u670D\u5668\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002"),$.hidden=!1})}window.AdminSessionExpired={open:N,close:B,isOpen:function(){return h}}})()});var It=we(()=>{(function(){"use strict";let c="admin-reconnect-banner",B=0,A=0,N="ok",E=0,R=5e3,F=!1,$=0;function y(s){if(N!==s){if(N=s,s==="ok"||s==="dismissed"){D(),s==="ok"&&(B=0,A=0,R=5e3);return}w()}}function w(){let s=document.getElementById(c);s||(s=document.createElement("div"),s.id=c,s.className="admin-rcb",s.setAttribute("role","status"),s.setAttribute("aria-live","polite"),document.body.insertBefore(s,document.body.firstChild)),s.dataset.state=N;let a=N==="exhausted",i=a?"admin-rcb--crimson":"admin-rcb--amber";s.className=`admin-rcb ${i}`,s.innerHTML=a?x():k(),s.querySelector("[data-rcb-action='retry']")?.addEventListener("click",U),s.querySelector("[data-rcb-action='dismiss']")?.addEventListener("click",()=>y("dismissed")),document.body.classList.toggle("admin-rcb-active",!0),document.body.classList.toggle("admin-rcb-exhausted",a),$||($=setInterval(P,250))}function D(){let s=document.getElementById(c);s&&s.remove(),document.body.classList.remove("admin-rcb-active","admin-rcb-exhausted"),$&&(clearInterval($),$=0)}function k(){let s=Math.max(0,(E-Date.now())/1e3),a=R/1e3,i=Math.min(100,(a-s)/a*100);return`
      <span class="admin-rcb__dot"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbReconnectingTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbReconnectingBody",{n:A})}</span>
      <div class="admin-rcb__progress"><div class="admin-rcb__progress-fill" style="width:${i}%"></div></div>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function x(){return`
      <span class="admin-rcb__dot admin-rcb__dot--static"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbLostTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbLostBody")}</span>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function P(){if(N!=="reconnecting")return;let s=document.getElementById(c);if(!s)return;let a=Math.max(0,(E-Date.now())/1e3),i=R/1e3,l=Math.min(100,(i-a)/i*100),d=s.querySelector(".admin-rcb__progress-fill");d&&(d.style.width=l+"%")}function U(){A=0,B=0,R=5e3,y("reconnecting"),_()}async function _(){try{let s=await fetch("/admin/bootstrap",{credentials:"same-origin"});s.ok?p():s.status===401||s.status===403?y("ok"):r()}catch{r()}}function p(){y("ok")}function r(){if(B+=1,A+=1,A>=10){y("exhausted");return}B>=3&&(R=Math.min(3e4,5e3*Math.pow(1.5,Math.max(0,A-1))),E=Date.now()+R,y("reconnecting"),setTimeout(_,R))}function v(){if(!window.DANMU_CONFIG?.session?.logged_in||!document.body.classList.contains("admin-body"))return;let s=window.csrfFetch,a=window.fetch;window.__adminRawFetch=a,document.addEventListener("admin:session-restored",()=>{F=!1,p()});async function i(l){try{let d=await l;return d&&d.ok?N!=="ok"&&N!=="dismissed"&&p():d&&d.status===401&&!F?(F=!0,window.AdminSessionExpired?window.AdminSessionExpired.open():location.reload()):d&&d.status>=500&&r(),d}catch(d){throw r(),d}}typeof s=="function"&&(window.csrfFetch=function(){return i(s.apply(this,arguments))}),window.fetch=function(l,d){let m=typeof l=="string"?l:l&&l.url||"",g=a.call(this,l,d);return m.startsWith("/admin/")||m.indexOf("//")===-1&&m.startsWith("admin/")?i(g):g}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",v):v()})()});var _t=we(()=>{(function(){"use strict";let c="admin-help-drawer-root",h={_default:{title:"Danmu Fire",tipKeys:["helpDrawerDefaultTip1","helpDrawerDefaultTip2","helpDrawerDefaultTip3"]},live:{titleKey:"helpDrawerLiveTitle",tipKeys:["helpDrawerLiveTip1","helpDrawerLiveTip2","helpDrawerLiveTip3"]},polls:{titleKey:"helpDrawerPollsTitle",tipKeys:["helpDrawerPollsTip1","helpDrawerPollsTip2","helpDrawerPollsTip3","helpDrawerPollsTip4"]},widgets:{titleKey:"adminNavWidgets",tipKeys:["helpDrawerWidgetsTip1","helpDrawerWidgetsTip2","helpDrawerWidgetsTip3"]},moderation:{titleKey:"helpDrawerModerationTitle",fieldTipKey:"helpDrawerModerationFieldTip",tipKeys:["helpDrawerModerationTip1","helpDrawerModerationTip2","helpDrawerModerationTip3"]},webhooks:{title:"Webhooks",tipKeys:["helpDrawerWebhooksTip1","helpDrawerWebhooksTip2","helpDrawerWebhooksTip3"]},"api-tokens":{title:"API Tokens",tipKeys:["helpDrawerApiTokensTip1","helpDrawerApiTokensTip2","helpDrawerApiTokensTip3"]},plugins:{titleKey:"helpDrawerPluginsTitle",tipKeys:["helpDrawerPluginsTip1","helpDrawerPluginsTip2","helpDrawerPluginsTip3"]},overlay:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},broadcast:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},viewer:{titleKey:"helpDrawerViewerTitle",tipKeys:["helpDrawerViewerTip1","helpDrawerViewerTip2","helpDrawerViewerTip3"]},modqueue:{titleKey:"helpDrawerModqueueTitle",tipKeys:["helpDrawerModqueueTip1","helpDrawerModqueueTip2","helpDrawerModqueueTip3","helpDrawerModqueueTip4"]},sessions:{titleKey:"helpDrawerSessionsTitle",tipKeys:["helpDrawerSessionsTip1","helpDrawerSessionsTip2","helpDrawerSessionsTip3"]},system:{titleKey:"helpDrawerSystemTitle",tipKeys:["helpDrawerSystemTip1","helpDrawerSystemTip2","helpDrawerSystemTip3","helpDrawerSystemTip4"]}},f=[{term:"Desktop",defKey:"helpDrawerGlossaryDesktopDef"},{term:"Session",defKey:"helpDrawerGlossarySessionDef"},{term:"Fire Token",defKey:"helpDrawerGlossaryFireTokenDef"},{term:"Fingerprint (fp)",defKey:"helpDrawerGlossaryFingerprintDef"},{term:".dme",defKey:"helpDrawerGlossaryDmeDef"}],T=[{label:"GitHub Repo",url:"https://github.com/guan4tou2/danmu-desktop"},{label:"Issues",url:"https://github.com/guan4tou2/danmu-desktop/issues"},{label:"CHANGELOG",url:"https://github.com/guan4tou2/danmu-desktop/blob/main/CHANGELOG.md"},{label:"Plugin SDK",url:"https://github.com/guan4tou2/danmu-desktop/tree/main/server/plugins"}];function B(k){return k==null?"":String(k).replace(/[&<>"']/g,function(x){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]})}function A(){let k=(location.hash||"").replace("#/","").split("/")[0]||"";return h[k]?k:"_default"}function N(){return`
      <div id="${c}" class="admin-help" role="complementary" aria-labelledby="admin-help-title">
        <aside class="admin-help__drawer" data-help-body></aside>
      </div>`}function E(){let k=h[A()],x=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",P=k.titleKey?ServerI18n.t(k.titleKey):k.title,U=k.tipKeys.map(v=>`
      <div class="admin-help__tip">
        <span class="admin-help__tip-arrow">\u2192</span>
        <span>${B(typeof v=="string"?ServerI18n.t(v):v.literal)}</span>
      </div>`).join(""),_=k.fieldTipKey?`
      <div class="admin-help__fieldtip">
        <span class="admin-help__fieldtip-label">${ServerI18n.t("helpDrawerFieldTipLabel")}</span>
        <span>${B(ServerI18n.t(k.fieldTipKey))}</span>
      </div>`:"",p=f.map(v=>`
      <div class="admin-help__glossary-row">
        <div class="admin-help__glossary-term">${B(v.term)}</div>
        <div class="admin-help__glossary-def">${B(ServerI18n.t(v.defKey))}</div>
      </div>`).join(""),r=T.map(v=>`
      <a class="admin-help__resource" href="${B(v.url)}" target="_blank" rel="noopener noreferrer">
        <span class="admin-help__resource-label">${B(v.label)}</span>
        <span class="admin-help__resource-url">${B(v.url.replace(/^https?:\/\//,""))}</span>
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
            <span class="admin-help__route-title">${B(P)}</span>
            <span class="admin-help__route-tag">${ServerI18n.t("helpDrawerCurrentPageTag")}</span>
          </div>
          <div class="admin-help__tips">${U}</div>
          ${_}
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
          <div class="admin-help__glossary">${p}</div>
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerResourcesLabel")}</div>
          <div class="admin-help__resources">${r}</div>
        </section>

      </div>
      <footer class="admin-help__foot">
        Danmu Fire ${x?"v"+B(x):""} \xB7 ${ServerI18n.t("helpDrawerFooterHint")}
      </footer>`}function R(){let k=document.getElementById(c);k||(document.body.insertAdjacentHTML("beforeend",N()),k=document.getElementById(c),k.addEventListener("click",x=>{if(x.target.closest("[data-help-close]")){F();return}x.target.closest("[data-help-shortcuts]")&&(F(),window.AdminShortcuts&&window.AdminShortcuts.open())})),k.querySelector("[data-help-body]").innerHTML=E(),document.body.classList.add("is-help-open"),document.addEventListener("keydown",y)}function F(){let k=document.getElementById(c);k&&k.remove(),document.body.classList.remove("is-help-open"),document.removeEventListener("keydown",y)}function $(){document.getElementById(c)?F():R()}function y(k){k.key==="Escape"&&(k.preventDefault(),F())}function w(k){let x=k.target;x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA"||x.isContentEditable)||k.key==="F1"&&(k.preventDefault(),$())}function D(){window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&document.addEventListener("keydown",w)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",D):D(),window.AdminHelp={open:R,close:F,toggle:$}})()});var Tt=we(()=>{(function(){"use strict";var c="admin-shortcuts-root",h=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||"");function f(r,v){try{var s=window.ServerI18n&&ServerI18n.t(r);return s&&s!==r?s:v}catch{return v}}function T(r,v){window.showToast&&window.showToast(r,v!==!1)}function B(r,v){return(window.csrfFetch||window.fetch)(r,v||{})}function A(){window.AdminCommandPalette&&window.AdminCommandPalette.toggle()}function N(){window.AdminOverlayControl&&window.AdminOverlayControl.toggleDisplay()}function E(){window.AdminOverlayControl&&window.AdminOverlayControl.clearScreen()}async function R(){var r="idle";try{var v=await fetch("/admin/poll/status",{credentials:"same-origin"});v.ok&&(r=(await v.json()).state||"idle")}catch{}if(r==="idle"){location.hash="#/polls",T(f("ksToastNoPoll","\u9084\u6C92\u6709\u6295\u7968\uFF0C\u5148\u5EFA\u7ACB\u4E00\u500B"),!1);return}var s=r==="active";try{var a=await B(s?"/admin/poll/end":"/admin/poll/start",{method:"POST"});if(!a.ok)throw new Error("HTTP "+a.status);T(f(s?"ksToastPollEnded":"ksToastPollStarted",s?"\u5DF2\u7D50\u675F":"\u5DF2\u958B\u59CB"))}catch{T(f("ksToastPollFailed","\u6295\u7968\u64CD\u4F5C\u5931\u6557"),!1)}}function F(r){return h?r.metaKey:r.ctrlKey}var $=h?"\u2318":"Ctrl",y=[{group:"global",keys:[$,"K"],labelKey:"ksOpenPalette",fallback:"\u958B\u555F\u547D\u4EE4\u9762\u677F",match:function(r){return F(r)&&(r.key==="k"||r.key==="K")},run:A},{group:"global",keys:["?"],labelKey:"ksThisSheet",fallback:"\u9019\u4EFD\u5FEB\u901F\u9375",match:function(r){return r.key==="?"&&!F(r)&&!r.altKey||r.key==="/"&&F(r)},run:function(){U()}},{group:"global",keys:[$,"\u21E7","D"],labelKey:"ksToggleDisplay",fallback:"\u66AB\u505C\u986F\u793A\uFF0F\u7E7C\u7E8C\u986F\u793A",match:function(r){return F(r)&&r.shiftKey&&(r.key==="d"||r.key==="D")},run:N},{group:"global",keys:[$,"\u21E7","\u232B"],labelKey:"ksClearScreen",fallback:"\u6E05\u7A7A\u756B\u9762",match:function(r){return F(r)&&r.shiftKey&&r.key==="Backspace"},run:E},{group:"feed",keys:["J","/","K"],labelKey:"ksFeedMove",fallback:"\u4E0A\uFF0F\u4E0B\u4E00\u5247",match:function(r){return!F(r)&&"jkJK".indexOf(r.key)>=0},run:function(r){window.AdminLiveFeed.moveFocus(r.key==="j"||r.key==="J"?1:-1)}},{group:"feed",keys:["B","/","\u21E7B"],labelKey:"ksFeedBlock",fallback:"\u5C01\u9396\u9019\u5247\u7684\u5B57\uFF0F\u4EBA",match:function(r){return!F(r)&&(r.key==="b"||r.key==="B")},run:function(r){window.AdminLiveFeed.blockFocused(r.shiftKey?"fingerprint":"keyword")}},{group:"feed",keys:["Space"],labelKey:"ksFeedPause",fallback:"\u66AB\u505C\uFF0F\u7E7C\u7E8C\u6372\u52D5",match:function(r){return!F(r)&&r.key===" "},run:function(){window.AdminLiveFeed.togglePause()}},{group:"feed",keys:["P"],labelKey:"ksFeedPoll",fallback:"\u958B\u59CB\uFF0F\u7D50\u675F\u6295\u7968",match:function(r){return!F(r)&&(r.key==="p"||r.key==="P")},run:R}];function w(r){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(r):r==null?"":String(r).replace(/[&<>"']/g,function(v){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[v]})}function D(r){return y.filter(function(v){return v.group===r}).map(function(v){var s=v.keys.map(function(a){return a==="/"?'<span class="admin-ks__sep">/</span>':'<kbd class="admin-ks__key">'+w(a)+"</kbd>"}).join("");return'<div class="admin-ks__row"><span class="admin-ks__desc">'+w(f(v.labelKey,v.fallback))+'</span><span class="admin-ks__keys">'+s+"</span></div>"}).join("")}function k(){var r=document.getElementById(c);r&&r.remove(),document.removeEventListener("keydown",x,!0)}function x(r){(r.key==="Escape"||r.key==="?")&&(r.preventDefault(),k())}function P(){if(!document.getElementById(c)){var r=document.createElement("div");r.id=c,r.className="admin-ks",r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-labelledby","admin-ks-title"),r.innerHTML='<div class="admin-ks__backdrop" data-ks-close></div><div class="admin-ks__panel"><h2 class="admin-ks__title" id="admin-ks-title">'+w(f("ksTitle","\u9375\u76E4\u5FEB\u901F\u9375"))+'</h2><div class="admin-ks__group-label">'+w(f("ksGroupGlobal","\u5168\u57DF"))+'</div><div class="admin-ks__group">'+D("global")+'</div><div class="admin-ks__group-label">'+w(f("ksGroupFeed","\u63A7\u5236\u53F0\u8A0A\u606F\u6D41"))+'</div><div class="admin-ks__group">'+D("feed")+'</div><p class="admin-ks__note">'+w(f("ksNote","Windows \u4EE5 Ctrl \u53D6\u4EE3 \u2318\u3002"))+'</p><button type="button" class="admin-ks__close" data-ks-close>'+w(f("closeBtn","\u95DC\u9589"))+"</button></div>",document.body.appendChild(r),r.addEventListener("click",function(s){s.target.closest("[data-ks-close]")&&k()}),document.addEventListener("keydown",x,!0);var v=r.querySelector(".admin-ks__close");v&&setTimeout(function(){try{v.focus()}catch{}},30)}}function U(){document.getElementById(c)?k():P()}function _(r){if(!r)return!1;if(r.isContentEditable)return!0;var v=(r.tagName||"").toLowerCase();return v==="input"||v==="textarea"||v==="select"}function p(){return!(!(window.AdminLiveFeed&&window.AdminLiveFeed.isVisible&&window.AdminLiveFeed.isVisible())||document.body.dataset.messageDrawerOpen==="1"||document.getElementById("admin-hud-modal-root"))}document.addEventListener("keydown",function(r){if(document.body.classList.contains("admin-body")&&window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&!document.getElementById("admin-session-expired-root"))for(var v=_(document.activeElement),s=0;s<y.length;s++){var a=y[s];if(a.group==="feed"){if(v||!p())continue}else if(v&&!F(r))continue;if(a.match(r)){r.preventDefault(),a.run(r);return}}}),window.AdminShortcuts={open:P,close:k,toggle:U,list:function(){return y.slice()}}})()});var Et=we(()=>{(function(){"use strict";let c="theme-mode",h="admin-theme-mode",f="admin-theme-toggle";(function(){try{if(localStorage.getItem(c)!=null)return;let w=localStorage.getItem(h);(w==="light"||w==="dark"||w==="auto")&&(localStorage.setItem(c,w),localStorage.removeItem(h))}catch{}})();function B(){try{let y=localStorage.getItem(c);if(y==="light"||y==="dark"||y==="auto")return y}catch{}return"auto"}function A(y){try{localStorage.setItem(c,y)}catch{}}function N(y){let w=document.documentElement;y==="auto"?w.removeAttribute("data-theme"):w.setAttribute("data-theme",y),R(y)}function E(y){return y==="light"||y==="dark"?y:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function R(y){let w=document.getElementById(f);if(!w)return;let D=E(y);w.dataset.mode=y,w.dataset.effective=D,w.textContent=y==="auto"?"\u25D0":D==="light"?"\u2600":"\u263E",w.title=y==="auto"?ServerI18n.t("themeModeFollowSystem",{mode:D==="light"?ServerI18n.t("themeModeLightShort"):ServerI18n.t("themeModeDarkShort")}):y==="light"?ServerI18n.t("themeModeLight"):ServerI18n.t("themeModeDark")}function F(){let y=B(),w=y==="auto"?"light":y==="light"?"dark":"auto";A(w),N(w)}function $(){if(!document.body.classList.contains("admin-body")||!window.DANMU_CONFIG?.session?.logged_in)return;let y=document.querySelector(".admin-dash-broadcast")||document.querySelector("#logoutButton")||null,w=document.getElementById(f);if(w){y&&w.classList.contains("admin-theme-toggle--floating")&&y.parentNode&&!y.parentNode.contains(w)&&(w.classList.remove("admin-theme-toggle--floating"),y.parentNode.insertBefore(w,y));return}let D=document.createElement("button");D.id=f,D.type="button",D.className="admin-theme-toggle",D.addEventListener("click",F),y&&y.parentNode?y.parentNode.insertBefore(D,y):(D.classList.add("admin-theme-toggle--floating"),document.body.appendChild(D)),R(B())}if(N(B()),window.matchMedia)try{window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{B()==="auto"&&R("auto")})}catch{}window.addEventListener("storage",y=>{y.key===c&&N(B())}),window.AdminThemeSwitcher={getMode:B,setMode:function(y){y!=="auto"&&y!=="light"&&y!=="dark"||(A(y),N(y),R(y),document.dispatchEvent(new CustomEvent("admin:theme-mode",{detail:{mode:y}})))}},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{$(),new MutationObserver($).observe(document.body,{childList:!0,subtree:!0})}):($(),new MutationObserver($).observe(document.body,{childList:!0,subtree:!0}))})()});var $t=we(()=>{(function(){"use strict";var c={csrfToken:null,settings:{},session:{logged_in:!1},fontCache:[],wsConnected:!1},h=[];window.DanmuStore={get:function(f){return c[f]},set:function(f,T){c[f]=T,h.forEach(function(B){B(f,T)}),window.DanmuEvents&&window.DanmuEvents.emit("store:"+f,T)},subscribe:function(f){h.push(f)},getAll:function(){return Object.assign({},c)}}})()});var xt=we(()=>{(function(){"use strict";let c=window.DANMU_CONFIG||{},h=Number(c.loginLimit)>0?Number(c.loginLimit):5,f=Number(c.loginWindow)>0?Number(c.loginWindow):300,T=0;function B(){return window.__adminCtx||{}}function A(){let F=B();return typeof F.getSettings=="function"?F.getSettings()||{}:{}}function N(){let F=A();if(F&&typeof F.OpsContact<"u"){let $=F.OpsContact;if(Array.isArray($))return $[3]||$[0]||null;if(typeof $=="string")return $}return null}function E(){let F=B().appContainer||document.getElementById("app-container");if(!F)return;let $=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"";F.innerHTML=`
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
              <span data-i18n="adminLoginServerOnline">${ServerI18n.t("adminLoginServerOnline")}</span>${$?` \xB7 v${$}`:""}
            </span>
          </div>
        </div>
      </div>
    `;let y=F.querySelector("[data-login-reveal]");y&&y.addEventListener("click",()=>{let x=document.getElementById("password");if(!x)return;let P=x.type==="text";x.type=P?"password":"text",y.textContent=ServerI18n.t(P?"adminLoginReveal":"adminLoginHide");try{x.focus()}catch{}});let w=document.getElementById("loginForm"),D=document.getElementById("password"),k=document.getElementById("loginAttemptsHint");if(w){try{let x=parseInt(sessionStorage.getItem("admin_login_attempts")||"0",10);if(Number.isFinite(x)&&x>0){T=x;let P=Math.max(0,h-T);if(k&&T>0&&P>0){k.hidden=!1;let U=document.getElementById("password");U&&U.classList.add("is-error"),k.textContent=ServerI18n.t("loginAttemptsRemaining",{n:P,min:Math.max(1,Math.ceil(f/60))})}}}catch{}w.addEventListener("submit",async x=>{if(x.preventDefault(),!D)return;let P=new URLSearchParams;P.set("password",D.value),document.getElementById("admin-login-remember")?.checked&&P.set("remember","1");try{let U=await fetch("/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:P.toString(),redirect:"manual"});if(U.status===429){let _=U.headers.get("Retry-After"),p=parseInt(_,10),r=Number.isFinite(p)&&p>0?p:f;R(r);return}T+=1;try{sessionStorage.setItem("admin_login_attempts",String(T))}catch{}window.location.reload()}catch(U){console.error("Login submit failed:",U),k&&(k.hidden=!1,k.textContent=ServerI18n.t("networkError"))}})}}function R(F){let $=document.getElementById("adminLoginCard");if(!$)return;let y=N(),w=y?`<a class="admin-lockout-contact" href="${y}" target="_blank" rel="noopener noreferrer">${ServerI18n.t("lockoutContactAdmin")}</a>`:"";$.classList.add("admin-lockout-card"),$.innerHTML=`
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
        ${w}
      </div>
    `;let D=document.getElementById("lockoutCountdown"),k=F,x=U=>{let _=Math.floor(U/60),p=U%60;return`${String(_).padStart(2,"0")}:${String(p).padStart(2,"0")}`};D&&(D.textContent=x(k));let P=setInterval(()=>{k-=1,D&&(D.textContent=x(Math.max(0,k))),k<=0&&(clearInterval(P),T=0,E(),ServerI18n.updateUI())},1e3)}window.AdminLogin={render:E,renderLockout:R}})()});var Lt=we(()=>{(function(){"use strict";function c(){return window.__danmuAdminBootstrap||{prime:()=>Promise.resolve(null),get:()=>null}}function h(b){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(b):String(b??"").replace(/[&<>"']/g,L=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[L])}async function f(){let b=document.querySelector('[data-kpi="peak"]');if(!(!b||b.dataset.loaded)){b.dataset.loaded="1";try{let L=c();await L.prime();let O=L.get("history_stats"),[Y,H]=await Promise.all([O?null:fetch("/admin/history?hours=24&limit=200",{credentials:"same-origin"}),fetch("/admin/stats/hourly?hours=24",{credentials:"same-origin"})]);if(!H.ok){delete b.dataset.loaded;return}let G=O||(Y&&Y.ok?await Y.json():null);if(!G){delete b.dataset.loaded;return}let M=((await H.json()).distribution||[]).reduce((W,ie)=>ie.count>(W?.count||-1)?ie:W,null),K=M?M.count:0;b.querySelector("[data-kpi-value]").textContent=K.toLocaleString();let j=document.querySelector('[data-kpi="unique-fp"]');if(j){let W=new Set;(G.records||[]).forEach(ie=>{let se=ie.fingerprint||ie.fp||ie.user_fingerprint;se&&W.add(se)}),j.querySelector("[data-kpi-value]").textContent=W.size.toLocaleString()}}catch{delete b.dataset.loaded}}}let T=null,B=null,A=0;function N(){return++A}function E(b){return b===A}function R(){let b=T?k(T):"\u2014";for(let L of document.querySelectorAll('[data-kpi="session"] [data-kpi-value], [data-sess-timer]'))L.textContent!==b&&(L.textContent=b)}function F(b){let L=!!(b&&b.status==="live"&&b.started_at),O=document.querySelector('[data-kpi="messages"] [data-kpi-value]');if(O){let Y=L&&typeof b.message_count=="number"?b.message_count.toLocaleString():"\u2014";O.textContent!==Y&&(O.textContent=Y)}T=L?b.started_at:null,R(),L&&!document.hidden&&!B?B=setInterval(R,1e3):!L&&B&&(clearInterval(B),B=null)}function $(b,L){let O=document.querySelector(b);if(O){if(typeof L!="number"||L<=0){O.hidden=!0;return}O.hidden=!1,O.textContent=L>999?"999+":String(L)}}async function y(){try{let b=c();await b.prime();let L=b.get("blacklist"),O=b.get("history_stats"),Y=b.get("effects");$("[data-count-blacklist]",Array.isArray(L)?L.length:0),$("[data-count-messages]",O?.stats?.last_24h||0),$("[data-count-effects]",Array.isArray(Y?.effects)?Y.effects.length:0)}catch{}}let w=null,D=null;function k(b){let L=Math.max(0,Math.floor(Date.now()/1e3-b)),O=Math.floor(L/3600),Y=Math.floor(L%3600/60),H=L%60;return O>0?`${O}:${String(Y).padStart(2,"0")}:${String(H).padStart(2,"0")}`:`${String(Y).padStart(2,"0")}:${String(H).padStart(2,"0")}`}function x(b){let L=document.getElementById("admin-session-banner"),O=document.getElementById("sec-live-feed");if(O&&O.classList.toggle("is-idle-collapsed",!(b&&b.status==="live")),L&&L.classList.toggle("is-hero",!(b&&b.status==="live")),!L)return;let Y=b&&b.status==="live",H=w;w=b,!(!Y&&L.querySelector("[data-sess-name]"))&&(Y&&H?.status==="live"&&H.id===b.id&&H.started_at===b.started_at&&H.name===b.name&&H.viewer_end_behavior===b.viewer_end_behavior&&L.querySelector("[data-sess-timer]")||(Y?(L.hidden=!1,L.innerHTML=`
        <div class="admin-session-banner-live">
          <div class="admin-ui-dot is-success admin-session-live-dot"></div>
          <div class="admin-session-live-info">
            <span class="admin-session-live-name">${h(b.name||ServerI18n.t("dashSessFallbackName"))}</span>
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
        </div>`),L.dataset.bound||(L.dataset.bound="1",L.addEventListener("click",P),L.addEventListener("keydown",G=>{G.key!=="Enter"||G.isComposing||G.keyCode===229||!G.target.matches("[data-sess-name]")||(G.preventDefault(),L.querySelector('[data-sess-action="open"]')?.click())}))))}async function P(b){let L=b.target.closest("[data-sess-action]");if(!L)return;let O=L.dataset.sessAction;if(O==="open"){let Y=document.querySelector("[data-sess-name]"),H=(Y?Y.value:"").trim();if(!H){Y&&Y.focus(),window.showToast&&window.showToast(ServerI18n.t("dashToastNeedName"),!1);return}L.disabled=!0;try{let G=await window.csrfFetch("/admin/session/open",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:H})}),I=await G.json();if(!G.ok){window.showToast&&window.showToast(I.error||ServerI18n.t("dashToastOpenFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessOpened",{name:H}),!0),N(),x(I.session),d(),F(Object.assign({message_count:0},I.session))}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastOpenSessFailed"),!1)}finally{L.disabled=!1}}else if(O==="close"){let Y=w?.id,H=L.closest("[data-current-behavior]")?.dataset.currentBehavior||"continue",G=(K,j)=>`<option value="${K}"${K===H?" selected":""}>${j}</option>`,I=window.HudConfirm?.open({icon:"\u25A0",title:ServerI18n.t("dashCloseTitle"),subtitle:ServerI18n.t("cfmSubCloseSession"),severity:"danger",body:`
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
          </label>`,confirmLabel:ServerI18n.t("dashCloseTitle")}),M=document.getElementById("sessCloseBehavior");if(!await I)return;L.disabled=!0;try{let K=await window.csrfFetch("/admin/session/close",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_id:Y,viewer_end_behavior:M?.value})}),j=await K.json();if(!K.ok){window.showToast&&window.showToast(j.error||ServerI18n.t("dashToastCloseFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessClosed"),!0),N(),x({status:"idle",viewer_end_behavior:j.archived&&j.archived.viewer_end_behavior||"continue"}),F(null),d()}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastCloseSessFailed"),!1)}finally{L.disabled=!1}}}async function U(){try{let b=N(),L=await fetch("/admin/session/current",{credentials:"same-origin"});if(!L.ok)return;let O=await L.json();if(!E(b))return;x(O),F(O)}catch{}}function _(){D||(U(),D=setInterval(U,1e4))}function p(){N(),clearInterval(D),clearInterval(B),D=B=null}let r=null,v=null,s=0;function a(){let b=document.querySelector("[data-overlay-pill]"),L=v;if(!b||!L)return;let O=L.live&&L.count>0;b.classList.toggle("is-on",!!O),b.classList.toggle("is-off",!O);let Y=b.querySelector("[data-overlay-pill-state]");if(Y){let H=L.live==null?"uiDisplayUnavailable":L.live?L.count===0?"uiDisplayDisconnected":"statusOn":"statePaused",G=ServerI18n.t(H);Y.dataset.i18n=H,Y.textContent!==G&&(Y.textContent=G)}}async function i(){document.querySelector("[data-overlay-pill]")&&await n(!1)}function l(){a();let b=document.querySelector("[data-cockpit-overlay]"),L=window.AdminOverlayControl,O=v;if(!b||!L||!O)return;b.classList.toggle("is-on",O.live&&O.count>0);let Y=(M,K)=>{M.textContent!==K&&(M.textContent=K)},H=b.querySelector("[data-cockpit-status]");H&&Y(H,L.statusText(O.live,O.count));let G=b.querySelector("[data-cockpit-lost]");G&&(G.hidden=!O.lost,O.lost&&Y(G.querySelector("[data-cockpit-lost-text]"),ServerI18n.t("stageLost",{n:O.lost})));let I=b.querySelector('[data-cockpit-action="toggle"]');I&&(I.disabled=O.live==null,I.dataset.i18n=I.disabled?"uiDisplayRetrying":L.toggleKey(O.live),Y(I,ServerI18n.t(I.dataset.i18n)),I.dataset.next=I.disabled?"":O.live?"standby":"live")}async function d(){let b=document.querySelector("[data-cockpit-overlay]");!b||b.offsetParent===null||await n()}let m=0,g=35e3;function o(){Date.now()-m<g||d()}let e=0;async function n(b=!0){let L=s,O=++e,Y=null,H;try{let I=await fetch("/overlay_status",{credentials:"same-origin"});if(I.ok){let M=await I.json();Number.isInteger(M.overlay_count)&&M.overlay_count>=0&&(Y=M.overlay_count),H=M.mode}}catch{}if(b&&H!=="live"&&H!=="standby")try{let I=await fetch("/admin/broadcast/status",{credentials:"same-origin"});I.ok&&(H=(await I.json()).mode)}catch{}if(L!==s||O!==e)return;let G=H==="live"||H==="standby";v={live:G?H==="live":v?.live??null,count:G?Y:Y??v?.count??null,lost:v?.lost??0},l()}document.addEventListener("admin-overlay-state",b=>{m=Date.now();let L=b&&b.detail||{};L.session&&L.session.id!==w?.id&&(N(),x(L.session),U()),s+=1,v={live:L.live??null,count:L.count===void 0?v?.count??null:L.count,lost:L.lost===void 0||L.lost===null?v?.lost??0:L.lost},l()});let t=null;function u(b){if(b!==t&&(t=b,p(),clearInterval(r),r=null,!!b)){if(b!=="live"){b!=="overlay"&&i();return}S(),f(),document.getElementById("admin-session-banner")&&_(),d(),r=setInterval(o,5e3)}}document.addEventListener("admin-panel-rendered",()=>u(null)),document.addEventListener("admin-route-applied",b=>{u(document.hidden?null:b.detail.route),b.detail.route==="live"&&l()}),document.addEventListener("visibilitychange",()=>{let b=document.querySelector(".admin-dash-grid")?.dataset.activeRoute;u(document.hidden?null:b)});function S(){let b=document.querySelector("[data-cockpit-overlay]");if(!b||b.dataset.bound)return;b.dataset.bound="1",b.addEventListener("click",async Y=>{let H=Y.target.closest("[data-cockpit-action]");if(!H)return;let G=H.dataset.cockpitAction;if(G==="clear"){window.AdminOverlayControl?.clearScreen();return}G==="toggle"&&(await window.AdminOverlayControl?.setDisplay(H.dataset.next==="live"),d())});let L=b.parentElement&&b.parentElement.querySelector('[data-cockpit-action="idle-qr"]');L&&L.addEventListener("click",C);let O=b.parentElement&&b.parentElement.querySelector('[data-cockpit-action="poll"]');O&&O.addEventListener("click",()=>{location.hash="#/polls"})}async function C(){let b;try{let H=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!H.ok)throw new Error("HTTP "+H.status);b=await H.json()}catch{window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1);return}let L=document.createElement("div"),O=document.createElement("div");if(O.className="admin-soh-qr",O.innerHTML=b.svg,L.appendChild(O),b.source==="unavailable"){let H=document.createElement("p");H.className="admin-soh-urlwarn",H.textContent=b.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:b.blocked_host}):ServerI18n.t("joinUrlLocalOnly"),L.appendChild(H)}await window.HudConfirm?.open({icon:"\u25A6",titleText:b.url,body:L,severity:"info",confirmLabel:ServerI18n.t("copyBtn"),cancelLabel:ServerI18n.t("close"),width:360})&&window.AdminUtils.copyText(b.url)}window.AdminDashboard={refreshSidebarBadges:y,refreshSessionBanner:U,startSessionPolling:_,stopSessionPolling:p,refreshCockpitOverlay:d,renderCockpitOverlay:l}})()});var At=we(()=>{(function(){"use strict";let c="sec-viewer-config-defaults",h="sec-overlay-layout",f="sec-viewer-config-limits",T=["sec-themes",c,"sec-viewer-theme",f],B=["sec-color","sec-opacity","sec-fontsize","sec-speed","sec-fontfamily","sec-layout"],A=window.AdminUtils&&window.AdminUtils.escapeHtml||function(q){return String(q).replace(/[&<>"']/g,function(V){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[V]})},N=window.DANMU_CONFIG?.settingRanges||{},E=Object.fromEntries(Object.entries({Opacity:{min:20,max:100,step:1,unit:"%"},FontSize:{min:16,max:64,step:2,unit:"px"},Speed:{min:.5,max:3,step:.1,unit:"\xD7"}}).map(([q,V])=>{let J=N[q]||{};return[q,{...V,min:Number.isFinite(Number(J.min))?Number(J.min):V.min,max:Number.isFinite(Number(J.max))?Number(J.max):V.max}]})),R=[14,20,32,44,64],F=window.DANMU_CONFIG?.defaultColorPalette||[],$=[{value:"scroll",labelKey:"layoutPresetScroll",icon:"\u2192"},{value:"top_fixed",labelKey:"layoutPresetTop",icon:"\u2580"},{value:"bottom_fixed",labelKey:"layoutPresetBottom",icon:"\u2584"},{value:"float",labelKey:"layoutPresetCenter",icon:"\u25A0"},{value:"rise",labelKey:"layoutPresetSide",icon:"\u258C"}],y={stroke:[{value:"none",labelKey:"themeStrokeNone"},{value:"thin",labelKey:"themeStrokeThin"},{value:"thick",labelKey:"themeStrokeThick"}],shadow:[{value:"none",labelKey:"themeShadowNone"},{value:"soft",labelKey:"themeShadowSoft"},{value:"strong",labelKey:"themeShadowStrong"}]};function w(q,V){if(window.ServerI18n&&typeof window.ServerI18n.t=="function"){let J=window.ServerI18n.t(q,V);if(J&&J!==q)return J}return q}let D={};function k(q){if(D[q]!=null)return D[q];let V=E[q];return V?V.step:1}function x(q,V){D[q]=Number(V)||k(q)}let P={options:null,fonts:[],allowlistEdit:{},paletteBusy:!1,paletteDraft:"#38BDF8",paletteInvalid:!1,palettePreview:null,paletteNotice:null},U=[{value:"png",label:"PNG"},{value:"jpg",label:"JPG"},{value:"gif",label:"GIF"},{value:"webp",label:"WebP"}],_=["Color","FontFamily","Layout"];function p(q){return _.indexOf(q)!==-1}function r(q){let V=P.options&&P.options[q],J=V&&V[1];return Array.isArray(J)?J.slice():[]}function v(q){return q==="Color"?F.map(V=>V.replace(/^#/,"").toUpperCase()):q==="Layout"?$.map(V=>V.value):q==="FontFamily"?(P.fonts&&P.fonts.length?P.fonts:["NotoSansTC","Inter"]).map(J=>typeof J=="string"?J:J.name||J.family||"").filter(Boolean):[]}function s(q,V){return q==="Color"?String(V||"").replace(/^#/,"").toUpperCase():String(V||"")}function a(){return`
      <div id="${c}" class="admin-dsp2-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-dsp2-grid">
          <div class="admin-dsp2-list" id="dsp2-list">
            <div class="admin-dsp2-list-head" aria-hidden="true">
              <span>${A(w("displayColParam"))}</span>
              <span>${A(w("displayColValue"))}</span>
              <span class="admin-dsp2-list-head-right">${A(w("displayColAudience"))}</span>
            </div>
            <div id="dsp2-rows">
              ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):A(w("loading"))}
            </div>
          </div>

          <div class="admin-dsp2-rail">
            <div class="admin-dsp2-card admin-dsp2-preview" id="dsp2-preview">
              <div class="admin-dsp2-preview-head">
                <span class="admin-ui-monolabel">${A(w("mlLivePreview"))}</span>
              </div>
              <div class="admin-dsp2-preview-stage" data-preview-stage>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-1" data-preview-pill="1">
                  <span class="admin-dsp2-preview-tag">@guest1</span>
                  <span data-preview-text>${A(w("displayPreviewSample1"))}</span>
                </div>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-2" data-preview-pill="2">
                  <span class="admin-dsp2-preview-tag">@guest2</span>
                  <span>${A(w("displayPreviewSample2"))}</span>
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
                \u21BA ${A(w("displayDeployRevert"))}
              </button>
              <button type="button" class="admin-dsp2-btn admin-dsp2-btn-ghost" id="dsp2-export">
                \u2197 ${A(w("displayExportJson"))}
              </button>
            </div>
          </div>
        </div>

        <!-- \u89C0\u773E\u5916\u90E8\u5716\u7247\uFF085.8.0\uFF09\u3002\u9810\u8A2D\u95DC\u9589\uFF1B\u5224\u65B7\u5728\u4F3A\u670D\u5668\uFF08/fire\uFF09\uFF0C\u9019\u88E1\u53EA\u8B80\u5BEB
             /admin/viewer-images\u3002\u95DC\u9589\u6642\u7DB2\u7AD9\u8207\u683C\u5F0F\u5169\u5217\u6536\u8D77\u4F86\u3002 -->
        <div id="viewer-images-group">
          <div class="admin-ui-group-label">${A(w("viGroupLabel"))}</div>
          <div class="admin-ui-group">
            <label class="admin-ui-group-row" for="viewer-images-enabled">
              <span class="lbl">${A(w("viAllowExternal"))}</span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" id="viewer-images-enabled" data-vi-toggle />
              </span>
            </label>
            <div class="admin-ui-group-row is-tall admin-vi-row" data-vi-row style="display:none">
              <label class="lbl" for="viewer-images-hosts">${A(w("viHosts"))}</label>
              <span class="val admin-vi-hosts">
                <textarea id="viewer-images-hosts" class="admin-ui-input" rows="3" spellcheck="false"
                  autocapitalize="off" autocomplete="off"
                  placeholder="${A(w("viHostsPlaceholder"))}"></textarea>
              </span>
            </div>
            <div class="admin-ui-group-row admin-vi-row" data-vi-row style="display:none" role="group"
                 aria-labelledby="viewer-images-ext-label">
              <span class="lbl" id="viewer-images-ext-label">${A(w("viExtensions"))}</span>
              <span class="val admin-vi-exts" id="viewer-images-extensions">
                ${U.map(q=>`
                <label class="admin-vi-ext">
                  <input type="checkbox" class="admin-ui-checkbox" data-vi-ext="${q.value}" />
                  <span>${q.label}</span>
                </label>`).join("")}
              </span>
            </div>
          </div>
        </div>
      </div>`}function i(){return`
      <details id="${h}" class="admin-dsp2-fold lg:col-span-2" data-dsp-fold data-tpl="C">
        <summary class="admin-ui-page-title">${A(w("overlayLayoutFoldTitle"))}</summary>
        <div class="admin-dsp2-page hud-page-stack">
          <div class="admin-ui-group-label">${A(w("dlGroupLayout"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${A(w("dlMaxTracks"))}
                <span class="sub">${A(w("dlMaxTracksHint"))}</span>
              </span>
              <span class="val admin-ui-stepper" data-dl-stepper="max_tracks">
                <button type="button" data-dl-step="-1">\u2212</button>
                <span class="stepper-val" data-dl-value="max_tracks">\u2014</span>
                <button type="button" data-dl-step="1">+</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${A(w("dlAvoidOverlap"))}
                <span class="sub">${A(w("dlAvoidOverlapHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="avoid_overlap" />
              </span>
            </div>
          </div>

          <div class="admin-ui-group-label">${A(w("dlGroupArea"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${A(w("dlAreaTop"))}</span>
              <span class="val">
                <input type="range" min="0" max="90" step="5" data-dl-range="area_top" />
                <span class="stepper-val" data-dl-value="area_top">\u2014</span>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${A(w("dlAreaHeight"))}</span>
              <span class="val">
                <input type="range" min="10" max="100" step="5" data-dl-range="area_height" />
                <span class="stepper-val" data-dl-value="area_height">\u2014</span>
              </span>
            </div>
          </div>

          <!-- \u6295\u5F71\u5B89\u5168\u5340\u8207\u6DFA\u5E95\u63CF\u908A\uFF08\u8A2D\u8A08\u7A3F 16 \xB7 OS1\uFF0FOS2\uFF09\u3002 -->
          <div class="admin-ui-group-label">${A(w("dlGroupStage"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${A(w("dlSafeArea"))}
                <span class="sub">${A(w("dlSafeAreaHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="safe_area">
                <button type="button" data-dl-opt="0">0%</button>
                <button type="button" data-dl-opt="5">5%</button>
                <button type="button" data-dl-opt="8">8%</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${A(w("dlStrokeMode"))}
                <span class="sub">${A(w("dlStrokeModeHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="stroke_mode">
                <button type="button" data-dl-opt="auto">${A(w("dlStrokeAuto"))}</button>
                <button type="button" data-dl-opt="always">${A(w("dlStrokeAlways"))}</button>
                <button type="button" data-dl-opt="never">${A(w("dlStrokeNever"))}</button>
              </span>
            </div>
            <!-- 2026-09-08\uFF1A\u6253\u5B57\u6295\u7968\u6703\u8B93\u5927\u87A2\u5E55\u51FA\u73FE\u4E00\u6574\u7247 A / B / C / D\u3002\u4E0D\u85CF\u8D77\u4F86\uFF0C
                 \u800C\u662F\u8ABF\u6697\u3002\u4E00\u6B21\u6309\u4E0B\u5373\u6295\u7968\uFF08POST /poll/vote\uFF09\u4E0D\u7522\u751F\u5F48\u5E55\uFF0C\u4E0D\u53D7\u5F71\u97FF\u3002 -->
            <div class="admin-ui-group-row">
              <span class="lbl">${A(w("dlDimPollVotes"))}
                <span class="sub">${A(w("dlDimPollVotesHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="dim_poll_votes" />
              </span>
            </div>
            <div class="admin-ui-group-row is-tall" data-dl-row="poll_vote_opacity">
              <span class="lbl">${A(w("dlPollVoteOpacity"))}
                <span class="sub">${A(w("dlPollVoteOpacityHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="poll_vote_opacity">
                <button type="button" data-dl-opt="15">15%</button>
                <button type="button" data-dl-opt="25">25%</button>
                <button type="button" data-dl-opt="40">40%</button>
              </span>
            </div>
          </div>
        </div>
      </details>`}let l=[{key:"Opacity",labelKey:"displayLabelOpacity",kind:"slider",fmt:q=>`${Math.round(q)}%`},{key:"FontSize",labelKey:"displayLabelFontSize",kind:"size",fmt:q=>`${q}px`},{key:"Speed",labelKey:"displayLabelSpeed",kind:"slider",fmt:q=>`${(+q).toFixed(1)}\xD7`},{key:"Color",labelKey:"displayLabelColor",kind:"color",fmt:q=>`#${String(q||"").replace(/^#/,"").toUpperCase()||"\u2014"}`},{key:"FontFamily",labelKey:"displayLabelFontFamily",kind:"pick",fmt:q=>q||"\u2014"},{key:"Layout",labelKey:"displayLabelLayout",kind:"pick",fmt:q=>d(q)},{key:"Effects",labelKey:"displayLabelEffect",kind:"effects",fixed:!0},{key:"stroke",labelKey:"themeDetailStroke",kind:"theme",fixed:!0},{key:"shadow",labelKey:"themeDetailShadow",kind:"theme",fixed:!0}];function d(q){let V=$.find(J=>J.value===q);return V?w(V.labelKey):q||"\u2014"}function m(q){let V=window.AdminThemes;return V&&typeof V.segOf=="function"?V.segOf(q):null}function g(q){let V=P.options||{};if(q.kind==="theme")return!1;if(q.kind==="effects")return!V.Effects||V.Effects[0]!==!1;let J=V[q.key];return!!(J&&J[0]!==!1)}function o(q){let V=window.AdminThemes,J=V&&typeof V.styleDefaults=="function"?V.styleDefaults():null;return J&&J[q]||null}function e(q){let V=o(q);return V&&V.source==="theme"?V.value:(P.options&&P.options[q]||[])[3]}function n(q){if(q.key!=="Color"&&q.key!=="FontFamily")return"";let V=o(q.key);return V?V.source==="theme"?`<span class="admin-ui-chip" data-source-chip="theme">${A(w("styleFromTheme"))}</span>`:V.rejected?`<span class="admin-ui-chip is-warn" data-source-chip="rejected"
        title="${A(String(V.theme_value||""))}">${A(w("styleThemeValueUnused"))}</span>`:"":""}function t(q){let V=g(q),J=u(q);return(J?`<div class="admin-dsp2-value-badge ${V?"is-on":""}" data-value-badge>${A(J)}</div>`:"")+n(q)}function u(q){if(q.key==="Color"||q.key==="FontFamily")return q.fmt(e(q.key));if(q.kind==="theme"){let ne=m(q.key),ue=y[q.key].find(me=>me.value===ne);return ue?w(ue.labelKey):"\u2014"}if(q.kind==="effects")return"";let J=(P.options&&P.options[q.key]||[])[3];return q.fmt?q.fmt(J):J!=null?String(J):"\u2014"}function S(q,V){let J=V[3],ne=E[q.key],ue=g(q);if(q.kind==="slider"){let me=ne,he=J!=null?Number(J):me.min,Se=isFinite(he)?he:me.min,Ee=(Se-me.min)/Math.max(1e-6,me.max-me.min)*100,_e=A(w(q.labelKey));return`
        <div class="admin-dsp2-track" data-track="${q.key}">
          <input type="number" class="admin-dsp2-num" data-num-key="${q.key}" data-num-index="3"
            aria-label="${_e}"
            min="${me.min}" max="${me.max}" step="${k(q.key)}" value="${A(String(Se))}" />
          <div class="admin-dsp2-slider">
            <div class="admin-dsp2-slider-track">
              <div class="admin-dsp2-slider-fill" style="width:${Ee.toFixed(2)}%"></div>
              <div class="admin-dsp2-slider-thumb" style="left:calc(${Ee.toFixed(2)}% - 8px)"></div>
            </div>
            <input type="range" class="admin-dsp2-range" data-range-key="${q.key}" aria-label="${_e}"
              min="${me.min}" max="${me.max}" step="${k(q.key)}" value="${A(String(Se))}" />
            <div class="admin-dsp2-slider-axis">
              <span>${me.min}${me.unit}</span><span>${me.max}${me.unit}</span>
            </div>
          </div>
        </div>`}if(q.kind==="size"){let me=Number(J);return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${R.map(he=>{let Se=me===he;return`<button type="button" class="admin-dsp2-fchip ${Se?"is-active":""}"
              data-chip-key="FontSize" data-chip-value="${he}" aria-pressed="${Se}">${he}</button>`}).join("")}
        </div>`}if(q.kind==="color"){let me="#"+String(J||"FFFFFF").replace(/^#/,"").toUpperCase();return`
        <div class="admin-dsp2-swatches">
          ${G().map(he=>{let Se=he.slice(1),Ee=he.toUpperCase()===me;return`<button type="button" class="admin-dsp2-swatch ${Ee?"is-active":""}"
              data-chip-key="Color" data-chip-value="${Se}"
              style="background:${he}" aria-label="${he}" aria-pressed="${Ee}"></button>`}).join("")}
          <label class="admin-dsp2-swatch-custom" title="${A(w("specificColor"))}">
            <span class="sr-only">${A(w("specificColor"))}</span>
            <input type="color" data-num-key="Color" data-num-index="3"
              value="${A(me)}" />
          </label>
        </div>
      `}if(q.key==="FontFamily"){let me=(P.fonts&&P.fonts.length?P.fonts:["NotoSansTC","Inter"]).map(ke=>{let Fe=typeof ke=="string"?ke:ke.name||ke.family||"",Oe=typeof ke=="string"?ke:ke.label||ke.name||ke.family||"";return{value:Fe,label:Oe}}).filter(ke=>ke.value),he=String(J||""),Se=ue&&!!P.allowlistEdit.FontFamily,Ee=Se?P.allowlistEdit.FontFamily:new Set(r("FontFamily").map(ke=>s("FontFamily",ke))),_e=!Se&&Ee.size===0;return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${me.map(ke=>{let Fe=ke.value===he,Oe=Se?Ee.has(ke.value):_e||Ee.has(ke.value),He=["admin-dsp2-tchip",Fe?"is-active":"",Se?"is-editing":"",ue&&!Oe?"is-blocked":""].filter(Boolean).join(" "),Ge=Se?`data-allow-key="FontFamily" data-allow-value="${A(ke.value)}"`:`data-chip-key="FontFamily" data-chip-value="${A(ke.value)}"`;return`<button type="button" class="${He}" ${Ge}
              aria-pressed="${Se?Oe?"true":"false":Fe?"true":"false"}">
              ${Se?`<span class="admin-dsp2-allow-mark">${Oe?"\u2713 ":""}</span>`:""}${A(ke.label)}
            </button>`}).join("")}
          <a class="admin-dsp2-link" href="#/assets/fonts">${A(w("adminRouteTitle_fonts"))} \u203A</a>
        </div>
        ${C(q)}
      `}if(q.key==="Layout"){let me=String(J||"scroll"),he=ue&&!!P.allowlistEdit.Layout,Se=he?P.allowlistEdit.Layout:new Set(r("Layout").map(_e=>s("Layout",_e))),Ee=!he&&Se.size===0;return`
        <div class="admin-dsp2-tiles">
          ${$.map(_e=>{let ke=_e.value===me,Fe=he?Se.has(_e.value):Ee||Se.has(_e.value),Oe=["admin-dsp2-tile",ke?"is-active":"",he?"is-editing":"",ue&&!Fe?"is-blocked":""].filter(Boolean).join(" "),He=he?`data-allow-key="Layout" data-allow-value="${_e.value}"`:`data-chip-key="Layout" data-chip-value="${_e.value}"`;return`<button type="button" class="${Oe}" ${He}
              aria-pressed="${he?Fe?"true":"false":ke?"true":"false"}">
              <span class="admin-dsp2-tile-icon" aria-hidden="true">${_e.icon}</span>
              <span class="admin-dsp2-tile-label">${w(_e.labelKey)}</span>
              ${he?`<span class="admin-dsp2-allow-mark">${Fe?"\u2713":""}</span>`:""}
            </button>`}).join("")}
        </div>
        ${C(q)}
      `}if(q.kind==="effects")return`<a class="admin-dsp2-link" href="#/effects">${A(w("adminNavEffects"))} \u203A</a>`;if(q.kind==="theme"){let me=m(q.key);return`
        <span class="admin-ui-seg admin-dsp2-seg" data-theme-seg="${q.key}" role="group"
              aria-label="${A(w(q.labelKey))}">
          ${y[q.key].map(he=>{let Se=he.value===me;return`<button type="button" data-theme-opt="${he.value}" class="${Se?"is-active":""}"
              aria-pressed="${Se?"true":"false"}">${A(w(he.labelKey))}</button>`}).join("")}
        </span>`}return""}function C(q){if(!p(q.key)||!g(q))return"";let V=!!P.allowlistEdit[q.key],J=r(q.key),ne=v(q.key).length||0,ue=J.length>0?w("displayAllowSummaryPartial",{n:J.length,total:ne,label:b(q.key)}):w("displayAllowSummaryAll",{total:ne});return`
      <div class="admin-dsp2-allow-controls" data-allow-controls="${q.key}">
        <span class="admin-dsp2-allow-summary" data-allow-summary="${q.key}">${A(ue)}</span>
        ${V?`
          <button type="button" class="admin-dsp2-allow-btn is-apply" data-allow-action="apply" data-allow-key="${q.key}">${A(w("displayApply"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-cancel" data-allow-action="cancel" data-allow-key="${q.key}">${A(w("cancel"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-clear" data-allow-action="clear" data-allow-key="${q.key}">${A(w("displayAllowAllBtn"))}</button>
        `:`
          <button type="button" class="admin-dsp2-allow-btn" data-allow-action="edit" data-allow-key="${q.key}">${A(w("displayEditAllowlistTitle"))}</button>
        `}
      </div>`}function b(q){return w(q==="Color"?"displayLabelColor":q==="FontFamily"?"displayLabelFontFamily":q==="Layout"?"displayLabelLayout":"displayLabelOption")}function L(q,V){if(q.kind!=="slider"&&q.kind!=="size"||!g(q))return"";let J=E[q.key],ne=V[1]!=null?V[1]:J.min,ue=V[2]!=null?V[2]:J.max,me=k(q.key),he=(Se,Ee,_e,ke)=>`
        <label class="admin-dsp2-band-cell">
          <span class="admin-ui-monolabel">${A(w(Se))}</span>
          <span class="admin-dsp2-band-input">
            <input type="number" data-num-key="${q.key}" data-num-index="${Ee}" ${ke}
              value="${A(String(_e))}" />
            ${J.unit?`<span>${J.unit}</span>`:""}
          </span>
        </label>`;return`
      <div class="admin-dsp2-band">
        ${he("displayMinAudience",1,ne,`min="${J.min}" max="${J.max}" step="${me}"`)}
        ${he("displayMaxAudience",2,ue,`min="${J.min}" max="${J.max}" step="${me}"`)}
        ${he("mlStep","step",me,'min="0.1" step="0.1"')}
      </div>`}function O(q){let V=g(q),J=A(w(q.labelKey)+" \xB7 "+w("displayColAudience")),ne=A(w(V?"displayCustomizable":"displayLocked")),ue=q.fixed?`disabled aria-disabled="true" data-fixed-toggle="${q.key}"`:`data-toggle-key="${q.key}"`;return`
      <button type="button" class="admin-dsp2-pill ${V?"is-on":""}" ${ue}
        aria-pressed="${V?"true":"false"}" aria-label="${J}">
        <span class="admin-dsp2-pill-track" aria-hidden="true"><span class="admin-dsp2-pill-thumb"></span></span>
        <span class="admin-dsp2-pill-label">${ne}</span>
      </button>`}function Y(q){let V=P.options&&P.options[q.key]||[!1,"","",""],J=g(q),ne=q.kind==="color"&&J?'<div class="admin-dsp2-row-ext admin-color-palette" data-row-ext="Color" data-admin-color-palette></div>':"";return`
      <div class="admin-dsp2-row ${J?"is-on":"is-off"} ${q.fixed?"is-fixed":""}" data-row-key="${q.key}">
        <div class="admin-dsp2-cell-label">
          <div class="admin-dsp2-cell-label-name">${A(w(q.labelKey))}</div>
          <div class="admin-dsp2-cell-badges" data-row-badges>${t(q)}</div>
        </div>
        <div class="admin-dsp2-cell-center">
          <div class="admin-dsp2-picker" data-picker-host>${S(q,V)}</div>
          <div class="admin-dsp2-band-host" data-band-host>${L(q,V)}</div>
        </div>
        <div class="admin-dsp2-cell-toggle">${O(q)}</div>
      </div>${ne}`}function H(){let q=document.getElementById("dsp2-rows");if(q){if(!P.options){q.innerHTML=`${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):A(w("loading"))}`;return}q.innerHTML=l.map(Y).join(""),j(),se()}}function G(){let q=r("Color");return[...new Set((q.length?q:F).map(V=>"#"+String(V).replace(/^#/,"").toUpperCase()).filter(V=>/^#[0-9A-F]{6}$/.test(V)))]}function I(q){let V=q.slice(1).match(/.{2}/g).map(J=>{let ne=parseInt(J,16)/255;return ne<=.04045?ne/12.92:((ne+.055)/1.055)**2.4});return V[0]*.2126+V[1]*.7152+V[2]*.0722>.179?"var(--slate-950)":"var(--color-white)"}function M(q,V="error"){P.paletteNotice={message:q,type:V};let J=document.querySelector("[data-palette-feedback]");J&&(J.textContent=q,J.classList.toggle("is-error",V==="error"))}function K(q,V=!0){let J=document.querySelector("[data-admin-color-palette]"),ne=J?.querySelector("[data-palette-preview-text]");!ne||!/^#[0-9A-F]{6}$/i.test(q)||(P.palettePreview=q.toUpperCase(),ne.style.color=q,J.querySelector("[data-palette-preview-code]").textContent=q.toUpperCase(),J.querySelectorAll("[data-palette-preview]").forEach(ue=>{let me=ue.dataset.palettePreview===q.toUpperCase();ue.setAttribute("aria-pressed",String(me)),ue.closest(".admin-color-palette-chip").classList.toggle("is-previewing",me)}),V&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(ne.getAnimations().forEach(ue=>ue.cancel()),ne.animate([{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.7,.2,1)"})))}function j(){let q=document.querySelector("[data-admin-color-palette]");if(!q||!P.options)return;let V=G(),J=(P.options.ViewerColorPicker||[!0])[0]!==!1,ne=P.paletteBusy?"disabled":"",ue=P.palettePreview||V[0],me=A(P.paletteDraft),he=P.paletteNotice;q.setAttribute("aria-busy",String(P.paletteBusy)),q.innerHTML=`
      <div class="admin-color-palette-head">
        <div>
          <h3 class="admin-color-palette-title">${A(w("viewerPaletteTitle"))}</h3>
          <p class="admin-color-palette-note">${A(w("viewerPaletteHint"))}</p>
        </div>
        <span class="admin-color-palette-count"><strong data-palette-count>${V.length}</strong><span>${A(w("viewerPaletteCountUnit"))}</span></span>
      </div>
      <div class="admin-color-palette-body">
        <div class="admin-color-palette-editor">
          <div class="admin-color-palette-list">
            ${V.map((Se,Ee)=>`<div class="admin-color-palette-chip" style="--palette-color:${Se};--palette-ink:${I(Se)}">
              <button type="button" class="admin-color-palette-sample" data-palette-preview="${Se}"
                aria-label="${A(w("viewerPalettePreviewColor",{color:Se}))}" aria-pressed="${Se===ue}" ${ne}>
                <span class="admin-color-palette-number" aria-hidden="true">${String(Ee+1).padStart(2,"0")}</span>
                <span class="admin-color-palette-tick" aria-hidden="true">\u2713</span>
              </button>
              <code>${Se}</code>
              <button type="button" class="admin-color-palette-remove" data-palette-remove="${Se}" ${V.length<=1?"disabled":ne}
                aria-label="${A(w("viewerPaletteRemove",{color:Se}))}"><span aria-hidden="true">\xD7</span></button>
            </div>`).join("")}
          </div>
          <div class="admin-color-palette-compose">
            <label class="admin-color-palette-compose-label" for="adminPaletteHex">${A(w("viewerPaletteAdd"))}</label>
            <div class="admin-color-palette-add">
              <label class="admin-color-palette-picker">
                <span class="sr-only">${A(w("viewerCustomColor"))}</span>
                <input type="color" value="${/^#[0-9A-F]{6}$/i.test(P.paletteDraft)?me:"#38bdf8"}" data-palette-picker ${ne} />
              </label>
              <input id="adminPaletteHex" class="admin-color-palette-code" type="text" data-palette-hex value="${me}"
                ${P.paletteInvalid?'aria-invalid="true"':""}
                placeholder="#RRGGBB" maxlength="7" spellcheck="false" autocomplete="off" ${ne} />
              <button type="button" class="admin-color-palette-add-btn" data-palette-add ${V.length>=64?"disabled":ne}>
                <span aria-hidden="true">\uFF0B</span> ${A(w("viewerPaletteAdd"))}
              </button>
            </div>
            <p class="admin-color-palette-note">${A(w(V.length>=64?"viewerPaletteLimit":"viewerPaletteMinimum"))}</p>
            <p class="admin-color-palette-feedback ${he?.type==="error"?"is-error":""}" data-palette-feedback role="status" aria-live="polite">${he?A(he.message):""}</p>
          </div>
        </div>
        <aside class="admin-color-palette-aside">
          <div class="admin-color-palette-stage">
            <div class="admin-color-palette-stage-head"><span>${A(w("viewerPalettePreview"))}</span><span class="admin-color-palette-stage-dot" aria-hidden="true"></span></div>
            <div class="admin-color-palette-stage-content"><span data-palette-preview-text>${A(w("viewerPreviewSample"))}</span></div>
            <div class="admin-color-palette-stage-foot"><span data-palette-preview-code>${ue}</span><span aria-hidden="true">\u2192</span></div>
          </div>
          <p class="admin-color-palette-note admin-color-palette-preview-hint">${A(w("viewerPalettePreviewHint"))}</p>
          <label class="admin-color-palette-policy">
            <span><strong>${A(w("viewerPaletteAllowPicker"))}</strong>
              <span class="admin-color-palette-note">${A(w("viewerPaletteAllowPickerHint"))}</span></span>
            <span class="admin-color-palette-switch">
              <input type="checkbox" data-viewer-color-picker ${J?"checked":""} ${ne} />
              <span class="admin-color-palette-switch-track" aria-hidden="true"></span>
            </span>
          </label>
          <div class="admin-color-palette-sync" role="status"><span aria-hidden="true"></span><span data-palette-sync-status>${A(w("viewerPaletteSync"))}</span></div>
        </aside>
      </div>`,K(ue,!1)}async function W(q,V){if(P.paletteBusy)return;let J=document.querySelector("[data-admin-color-palette]");P.paletteBusy=!0,J.setAttribute("aria-busy","true"),J.querySelector("[data-palette-sync-status]").textContent=w("viewerPaletteSaving"),J.querySelectorAll("input, button").forEach(me=>{me.disabled=!0});let ne=await Le("Color",q);P.paletteBusy=!1,P.paletteNotice={type:ne?"success":"error",message:w(ne?"viewerPaletteSaved":"updateFailed")},ne&&V&&(P.palettePreview=V),j(),(V&&ne?J.querySelector(`[data-palette-preview="${V}"]`):J.querySelector("[data-palette-hex]"))?.focus({preventScroll:!0})}function ie(q,V){let J=P.options&&P.options[q];return J&&J[3]!=null?J[3]:V}function se(){let q=document.querySelector("[data-preview-stage]"),V=document.querySelector("[data-preview-pill='1']"),J=document.querySelector("[data-preview-pill='2']"),ne=document.querySelector("[data-preview-foot-l]"),ue=document.querySelector("[data-preview-foot-r]");if(!q||!V||!J||!P.options)return;let me=Number(ie("FontSize",32)),he=Number(ie("Opacity",92)),Se=Number(ie("Speed",1)),Ee="#"+String(e("Color")||ie("Color","7DD3FC")).replace(/^#/,""),_e=String(e("FontFamily")||ie("FontFamily","NotoSansTC")),ke=String(ie("Layout","scroll")),Fe=Math.min(me,36),Oe=Math.max(0,Math.min(100,he))/100,He=window.AdminThemes&&window.AdminThemes.activeStyles&&window.AdminThemes.activeStyles()||{},Ge=He.textStroke?Math.max(0,Math.min(6,Number(He.strokeWidth)||0)):0,Ze=/^#[0-9a-fA-F]{3,8}$/.test(String(He.strokeColor||""))?He.strokeColor:"#000000",nt=He.textShadow?Math.max(0,Math.min(40,Number(He.shadowBlur)||0)):0;V.style.fontSize=Fe+"px",V.style.color=Ee,V.style.opacity=Oe.toFixed(2),V.style.fontFamily=_e+", system-ui, sans-serif",V.style.webkitTextStroke=Ge?`${Ge}px ${Ze}`:"",V.style.paintOrder=Ge?"stroke fill":"",V.style.textShadow=nt?`0 0 ${nt}px ${Ee}`:"none",J.style.fontSize=(Fe*.78).toFixed(0)+"px",J.style.opacity=(Oe*.9).toFixed(2),J.style.fontFamily=_e+", system-ui, sans-serif",q.dataset.layout=ke,ne&&(ne.textContent=`${d(ke)} \xB7 ${me}px \xB7 ${(+Se).toFixed(1)}\xD7`),ue&&(ue.textContent=w("displayOpacitySuffix",{n:Math.round(he)}))}let de=["Color","ViewerColorPicker","FontFamily"];function ge(q){de.includes(q)&&window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh()}async function be(q,V){try{let J=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:q,enabled:!!V})});if(!J.ok)throw new Error("toggle "+J.status);Array.isArray(P.options[q])||(P.options[q]=[!1,"","",""]),P.options[q][0]=!!V,V||delete P.allowlistEdit[q],H(),ge(q),q==="ViewerColorPicker"?document.querySelector("[data-viewer-color-picker]")?.focus({preventScroll:!0}):document.querySelector(`[data-toggle-key="${q}"]`)?.focus({preventScroll:!0});let ne=l.find(me=>me.key===q),ue=q==="ViewerColorPicker"?w("viewerPaletteAllowPicker"):ne?w(ne.labelKey):q;window.showToast&&window.showToast(`${ue} ${w("settingsUpdated")}`,!0)}catch(J){console.warn("[admin-display] toggle failed:",J),window.showToast&&window.showToast(w("updateFailed"),!1),await te(),H()}}async function $e(q,V,J){try{let ne=J;if(q==="Color"){let me=String(ne).replace(/^#/,"");if(!/^[0-9A-Fa-f]{6}$/.test(me)){window.showToast&&window.showToast(w("colorFormatError"),!1);return}ne=me.toUpperCase()}else if(q==="Opacity"||q==="FontSize"||q==="Speed"){ne=q==="Speed"?parseFloat(ne):parseInt(ne,10);let me=E[q];if(Number.isNaN(ne)||me&&(ne<me.min||ne>me.max)){window.showToast&&window.showToast(`${q} ${me.min}\u2013${me.max}`,!1);return}}let ue=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:q,value:ne,index:V})});if(!ue.ok)throw new Error("update "+ue.status);Array.isArray(P.options[q])||(P.options[q]=[!1,"","",""]),P.options[q][V]=ne,Q(q),se(),ge(q)}catch(ne){console.warn("[admin-display] update failed:",ne),window.showToast&&window.showToast(w("updateFailed"),!1)}}async function Le(q,V){try{let J=await window.csrfFetch(`/admin/options/${encodeURIComponent(q)}/allowlist`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({allowlist:V})});if(!J.ok)throw new Error("allowlist "+J.status);let ne=await J.json().catch(()=>({}));ne&&Array.isArray(ne.option)?P.options[q]=ne.option:Array.isArray(P.options[q])&&(P.options[q][1]=V.slice()),Q(q),se(),ge(q);let ue=v(q).length||0,me=q==="Color"?w("settingsUpdated"):V.length>0?w("displayAllowlistToastPartial",{key:q,n:V.length,total:ue}):w("displayAllowlistToastAll",{key:q});return q!=="Color"&&window.showToast&&window.showToast(me,!0),!0}catch(J){return console.warn("[admin-display] allowlist failed:",J),q!=="Color"&&window.showToast&&window.showToast(w("updateFailed"),!1),!1}}function Q(q){let V=document.querySelector(`#${c} [data-row-key="${q}"]`);if(!V||!P.options)return;let J=l.find(he=>he.key===q);if(!J)return;let ne=P.options[q]||[!1,"","",""],ue=ne[3],me=V.querySelector("[data-row-badges]");if(me&&(me.innerHTML=t(J)),p(q)||J.kind==="theme"){let he=V.querySelector("[data-picker-host]");he&&(he.innerHTML=S(J,ne));return}if(q==="FontSize"){V.querySelectorAll(`[data-chip-key="${q}"]`).forEach(Se=>{let Ee=String(Se.getAttribute("data-chip-value"))===String(ue??"");Se.classList.toggle("is-active",Ee),Se.setAttribute("aria-pressed",Ee?"true":"false")});let he=V.querySelector("[data-band-host]");he&&!he.contains(document.activeElement)&&(he.innerHTML=L(J,ne))}if(J.kind==="slider"){let he=E[q],Se=Number(ue??he.min),Ee=(Se-he.min)/Math.max(1e-6,he.max-he.min)*100,_e=V.querySelector(".admin-dsp2-slider-fill"),ke=V.querySelector(".admin-dsp2-slider-thumb");_e&&(_e.style.width=Ee.toFixed(2)+"%"),ke&&(ke.style.left=`calc(${Ee.toFixed(2)}% - 8px)`);let Fe=V.querySelector(".admin-dsp2-range");Fe&&document.activeElement!==Fe&&(Fe.value=String(Se));let Oe=V.querySelector(".admin-dsp2-num");Oe&&document.activeElement!==Oe&&(Oe.value=String(Se));let He=V.querySelector("[data-band-host]");He&&!He.contains(document.activeElement)&&(He.innerHTML=L(J,ne))}}async function te(){try{let q=await fetch("/get_settings",{credentials:"same-origin"});if(!q.ok)throw new Error(q.status);P.options=await q.json()}catch(q){console.warn("[admin-display] /get_settings failed:",q),P.options=P.options||{}}}async function le(){try{let q=await fetch("/fonts",{credentials:"same-origin"});if(!q.ok)throw new Error(q.status);let V=await q.json();P.fonts=Array.isArray(V)?V:V.fonts||[],window.AdminThemes?.setFontOptions?.(P.fonts)}catch{P.fonts=["NotoSansTC","Inter"]}}function ce(){if(!P.options){window.showToast&&window.showToast(w("loading"),!1);return}let q={exported_at:new Date().toISOString(),app_version:window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",options:P.options},V=new Blob([JSON.stringify(q,null,2)],{type:"application/json"}),J=URL.createObjectURL(V),ne=document.createElement("a");ne.href=J,ne.download=`danmu-display-settings-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(ne),ne.click(),document.body.removeChild(ne),URL.revokeObjectURL(J),window.showToast&&window.showToast(w("displayExportDone"),!0)}let re=["Opacity","FontSize","Speed","Color","FontFamily","Layout"],pe=["Color","FontFamily","Layout"];function ve(){let q=window.DANMU_CONFIG?.settingDefaults||{},V=window.DANMU_CONFIG?.settingRanges||{},J=[];for(let ne of re){let ue=q[ne];if(!Array.isArray(ue)||ue.length<4)return null;if(J.push({url:"/admin/Set",body:{key:ne,enabled:!!ue[0]}}),pe.includes(ne)){if(ue[3]!==""&&ue[3]!=null){let me=ne==="Color"?String(ue[3]).replace(/^#/,"").toUpperCase():ue[3];J.push({url:"/admin/update",body:{type:ne,value:me,index:3}})}}else{let me=V[ne];if(!me)return null;let he=Se=>Math.min(me.max,Math.max(me.min,Number(Se)));J.push({url:"/admin/update",body:{type:ne,value:me.min,index:1}}),J.push({url:"/admin/update",body:{type:ne,value:me.max,index:2}}),J.push({url:"/admin/update",body:{type:ne,value:he(ue[3]),index:3}})}}return J}async function Ie(){if(!await window.HudConfirm?.open({icon:"\u21A9",title:w("displayRevertConfirmTitle"),subtitle:w("cfmSubRevertDefaults"),severity:"danger",body:w("displayRevertConfirm"),confirmLabel:w("displayDeployRevert")}))return;let V=!1;try{let J=ve();if(!J)throw new Error("server defaults unavailable");for(let ne of J){let ue=await window.csrfFetch(ne.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ne.body)});if(!ue||!ue.ok)throw new Error(`${ne.url} ${ue?ue.status:"?"}`)}}catch(J){V=!0,console.warn("[admin-display] revert failed:",J)}await te(),H(),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh(),window.showToast&&window.showToast(w(V?"updateFailed":"displayRevertDone"),!V)}function Ae(q){q.addEventListener("click",V=>{let J=V.target.closest("[data-palette-preview]");if(J){K(J.dataset.palettePreview);return}let ne=V.target.closest("[data-palette-remove]");if(ne){let _e=G();if(_e.length>1){let ke=_e.filter(Fe=>Fe!==ne.dataset.paletteRemove);W(ke,ke.includes(P.palettePreview)?P.palettePreview:ke[0])}return}if(V.target.closest("[data-palette-add]")){let _e=q.querySelector("[data-palette-hex]"),ke=String(_e.value).trim().replace(/^#/,"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(ke)){P.paletteInvalid=!0,_e.setAttribute("aria-invalid","true"),M(w("colorFormatError"));return}let Fe=G();if(Fe.includes("#"+ke)){M(w("viewerPaletteDuplicate"));return}Fe.length<64&&W([...Fe,"#"+ke],"#"+ke);return}let ue=V.target.closest("[data-toggle-key]");if(ue){let _e=ue.getAttribute("data-toggle-key"),ke=!!(P.options[_e]||[])[0];be(_e,!ke);return}let me=V.target.closest("[data-theme-opt]");if(me){let _e=me.closest("[data-theme-seg]");_e&&window.AdminThemes&&window.AdminThemes.setSeg&&window.AdminThemes.setSeg(_e.getAttribute("data-theme-seg"),me.getAttribute("data-theme-opt"));return}let he=V.target.closest("[data-allow-action]");if(he){let _e=he.getAttribute("data-allow-action"),ke=he.getAttribute("data-allow-key");if(!ke)return;if(_e==="edit"){let Fe=r(ke).map(Oe=>s(ke,Oe));P.allowlistEdit[ke]=new Set(Fe.length?Fe:v(ke)),Q(ke);return}if(_e==="cancel"){delete P.allowlistEdit[ke],Q(ke);return}if(_e==="clear"){delete P.allowlistEdit[ke],Le(ke,[]);return}if(_e==="apply"){let Fe=P.allowlistEdit[ke]||new Set,Oe=v(ke),He=Array.from(Fe),Ge=Oe.length>0&&He.length===Oe.length&&Oe.every(Ze=>Fe.has(Ze));delete P.allowlistEdit[ke],Le(ke,Ge?[]:He);return}}let Se=V.target.closest("[data-allow-key][data-allow-value]");if(Se){let _e=Se.getAttribute("data-allow-key"),ke=P.allowlistEdit[_e];if(ke){let Fe=s(_e,Se.getAttribute("data-allow-value"));ke.has(Fe)?ke.delete(Fe):ke.add(Fe),Q(_e)}return}let Ee=V.target.closest("[data-chip-key]");if(Ee){let _e=Ee.getAttribute("data-chip-key"),ke=Ee.getAttribute("data-chip-value");q.querySelectorAll(`[data-chip-key="${_e}"]`).forEach(Fe=>Fe.classList.remove("is-active")),Ee.classList.add("is-active"),$e(_e,3,ke);return}if(V.target.closest("#dsp2-revert")){Ie();return}if(V.target.closest("#dsp2-export")){ce();return}}),q.addEventListener("keydown",V=>{V.key==="Enter"&&V.target.matches("[data-palette-hex]")&&!V.isComposing&&(V.preventDefault(),q.querySelector("[data-palette-add]")?.click())}),q.addEventListener("change",V=>{let J=V.target;if(!J)return;if(J.matches("[data-viewer-color-picker]")){J.disabled=!0,be("ViewerColorPicker",J.checked);return}if(J.closest("[data-vi-toggle]")){qe({enabled:J.checked});return}if(J.closest("[data-vi-ext]")){let Se=Array.from(q.querySelectorAll("[data-vi-ext]")).filter(Ee=>Ee.checked).map(Ee=>Ee.getAttribute("data-vi-ext"));qe({extensions:Se});return}if(J.id==="viewer-images-hosts"){qe({hosts:J.value.split(/[\s,]+/).filter(Boolean)});return}if(J.classList&&J.classList.contains("admin-dsp2-range")){$e(J.getAttribute("data-range-key"),3,J.value);return}let ne=J.getAttribute("data-num-key");if(!ne)return;let ue=J.getAttribute("data-num-index");if(ue==="step"){x(ne,J.value);let Se=J.closest("[data-row-key]"),Ee=l.find(ke=>ke.key===ne),_e=Se&&Se.querySelector("[data-band-host]");_e&&Ee&&(_e.innerHTML=L(Ee,P.options[ne]||[])),Q(ne);return}let me=parseInt(ue,10);if(Number.isNaN(me))return;let he=J.value;ne==="Color"&&(he=String(he).replace(/^#/,"").toUpperCase()),$e(ne,me,he)}),q.addEventListener("input",V=>{let J=V.target;if(J){if(J.matches("[data-palette-picker]")){P.paletteDraft=J.value.toUpperCase(),P.paletteInvalid=!1;let ne=q.querySelector("[data-palette-hex]");ne.value=P.paletteDraft,ne.removeAttribute("aria-invalid"),M("","success"),K(P.paletteDraft);return}if(J.matches("[data-palette-hex]")){P.paletteDraft=J.value,P.paletteInvalid=!1;let ne=J.value.replace(/^#/,"");J.removeAttribute("aria-invalid"),M("","success"),/^[0-9a-fA-F]{6}$/.test(ne)&&(q.querySelector("[data-palette-picker]").value="#"+ne,K("#"+ne));return}if(J.classList&&J.classList.contains("admin-dsp2-range")){let ne=J.getAttribute("data-range-key"),ue=E[ne],me=Number(J.value),he=(me-ue.min)/Math.max(1e-6,ue.max-ue.min)*100,Se=J.closest("[data-row-key]");if(Se){let Ee=Se.querySelector(".admin-dsp2-slider-fill"),_e=Se.querySelector(".admin-dsp2-slider-thumb");Ee&&(Ee.style.width=he.toFixed(2)+"%"),_e&&(_e.style.left=`calc(${he.toFixed(2)}% - 8px)`);let ke=Se.querySelector(".admin-dsp2-num");ke&&(ke.value=String(me))}Array.isArray(P.options[ne])&&(P.options[ne][3]=me),se();return}if(J.classList&&J.classList.contains("admin-dsp2-num")){let ne=J.getAttribute("data-num-key"),ue=parseInt(J.getAttribute("data-num-index"),10);if(Number.isNaN(ue)||!Array.isArray(P.options[ne]))return;P.options[ne][ue]=J.type==="number"?Number(J.value):J.value,se()}}})}function Me(q){q.addEventListener("click",V=>{let J=V.target.closest("[data-dl-step]");if(J){let ue=J.closest("[data-dl-stepper]");if(!ue)return;let me=ue.getAttribute("data-dl-stepper"),he=Number(Ne[me]??0);je(me,he+Number(J.getAttribute("data-dl-step")));return}let ne=V.target.closest("[data-dl-opt]");if(ne){let ue=ne.closest("[data-dl-seg]");if(!ue)return;let me=ue.getAttribute("data-dl-seg"),he=ne.getAttribute("data-dl-opt");je(me,["safe_area","poll_vote_opacity"].indexOf(me)!==-1?Number(he):he)}}),q.addEventListener("change",V=>{let J=V.target.closest("[data-dl-toggle]");if(J){je(J.getAttribute("data-dl-toggle"),J.checked);return}let ne=V.target.closest("[data-dl-range]");ne&&je(ne.getAttribute("data-dl-range"),Number(ne.value))}),q.addEventListener("input",V=>{let J=V.target.closest("[data-dl-range]");if(!J)return;let ne=J.getAttribute("data-dl-range"),ue=q.querySelector(`[data-dl-value="${ne}"]`);ue&&(ue.textContent=J.value+"%")})}let De=null,Be=null,Ce={},X=0,ee="",oe=q=>(q&&q.hosts||[]).join(`
`);function z(){return Object.assign({},De||{},Be||{},Ce)}function Z(){let q=document.getElementById(c);if(!q||!De)return;let V=z(),J=q.querySelector("[data-vi-toggle]");J&&(J.checked=!!V.enabled),ae(q,!!V.enabled);let ne=q.querySelector("#viewer-images-hosts"),ue=Be&&"hosts"in Be||"hosts"in Ce;ne&&!ue&&document.activeElement!==ne&&ne.value===ee&&(ne.value=oe(De),ee=ne.value);let me=V.extensions||[];q.querySelectorAll("[data-vi-ext]").forEach(he=>{he.checked=me.indexOf(he.getAttribute("data-vi-ext"))!==-1})}function ae(q,V){q.querySelectorAll("[data-vi-row]").forEach(J=>{J.style.display=V?"":"none"})}async function fe(q){try{let V=await q(),J=null;try{J=await V.json()}catch{J=null}return{ok:!!(V.ok&&J),body:J}}catch(V){return console.warn("[admin-display] viewer-images request failed:",V),{ok:!1,body:null}}}async function Te(){let q=X,V=await fe(()=>fetch("/admin/viewer-images",{credentials:"same-origin"})),J=!Be&&!Object.keys(Ce).length;V.ok&&J&&q===X&&(De=V.body,Z())}function Pe(q){let V=q&&q.code;return V==="invalid_host"?w("viErrInvalidHost",{host:String(q.detail||"")}):V==="too_many_hosts"?w("viErrTooManyHosts",{max:q.max}):w("updateFailed")}function qe(q){X+=1;let V=document.getElementById("viewer-images-hosts");if("hosts"in q&&V&&(ee=V.value),"enabled"in q){let J=document.getElementById(c);J&&ae(J,!!q.enabled)}Object.assign(Ce,q),Be||Ke()}async function Ke(){if(Be||!Object.keys(Ce).length)return;let q=Ce;Ce={},Be=q;let V=await fe(()=>window.csrfFetch("/admin/viewer-images",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(q)}));if(Be=null,V.ok){De=V.body,Z(),Ke();return}let J=Ce;Ce={},window.showToast&&window.showToast(Pe(V.body),!1),("hosts"in q||"hosts"in J)&&(ee=null),Z(),Te()}let Ne={};function Re(){let q=document.getElementById(h);q&&Object.entries(Ne).forEach(([V,J])=>{let ne=q.querySelector(`[data-dl-value="${V}"]`);ne&&(ne.textContent=V==="max_tracks"?Number(J)===0?w("dlMaxTracksAuto"):String(J):String(J)+"%");let ue=q.querySelector(`[data-dl-range="${V}"]`);ue&&document.activeElement!==ue&&(ue.value=String(J));let me=q.querySelector(`[data-dl-toggle="${V}"]`);me&&(me.checked=!!J);let he=q.querySelector(`[data-dl-seg="${V}"]`);he&&he.querySelectorAll("[data-dl-opt]").forEach(Se=>{let Ee=Se.getAttribute("data-dl-opt")===String(J);Se.classList.toggle("is-active",Ee),Se.setAttribute("aria-pressed",Ee?"true":"false")})})}async function xe(){try{let q=await fetch("/admin/display-layer",{credentials:"same-origin"});if(!q.ok)throw new Error("HTTP "+q.status);Ne=await q.json(),Re()}catch(q){let V=document.getElementById(h);V&&delete V.dataset.loaded,console.warn("[admin-display] display-layer fetch failed:",q)}}async function je(q,V){let J=Ne[q];Ne[q]=V,Re();try{let ne=await window.csrfFetch("/admin/display-layer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[q]:V})});if(!ne.ok)throw new Error("display-layer "+ne.status);Ne=await ne.json(),Re()}catch(ne){Ne[q]=J,Re(),console.warn("[admin-display] display-layer update failed:",ne),window.showToast&&window.showToast(w("updateFailed"),!1)}}let Ue=!1;async function Ve(){let q=document.getElementById("sec-viewer-config-limits");if(!q||Ue)return;Ue=!0;let V=(J,ne)=>{let ue=q.querySelector(J);ue&&(ue.textContent=ne==null?"\u2014":String(ne))};try{let J=await fetch("/admin/metrics",{credentials:"same-origin"});if(!J.ok)return;let ne=await J.json(),ue=ne.rate_limits&&ne.rate_limits.fire||{},me=ne.rate_limits&&ne.rate_limits.totals||{},he=Math.max(1,(ne.server_time||0)-(ne.server_started_at||0));V("[data-vc-msg-len]",100),V("[data-vc-nick-len]","\u2014"),V("[data-vc-dedup]","\u2014");let Se=(ue.hits||0)/he;V("[data-vc-avg-rate]",Se.toFixed(2)+"/s"),V("[data-vc-throttled]",ue.violations||0),V("[data-vc-blocked]",me.locked_sources||0),V("[data-vc-deduped]",0)}catch{}finally{Ue=!1}}function ze(){B.forEach(q=>{let V=document.getElementById(q);V&&V.setAttribute("data-admin-ui-replaced","1")})}function Je(){let q=null;T.forEach(V=>{let J=document.getElementById(V);J&&(q&&q.parentElement===J.parentElement&&q.nextElementSibling!==J&&q.after(J),q=J)})}let We=null;function Ye(){let q=window.ServerI18n&&window.ServerI18n.currentLang;if(!q||q===We)return;let V=We===null;if(We=q,V)return;let J=document.createElement("div"),ne=document.getElementById(c);ne&&(J.innerHTML=a(),ne.replaceChildren(...J.firstElementChild.childNodes),H(),ee="",Z());let ue=document.getElementById(h);if(ue){let me=ue.open;J.innerHTML=i(),ue.replaceChildren(...J.firstElementChild.childNodes),ue.open=me,Re()}}function Qe(){if(document.getElementById(f))return;let q=document.getElementById("settings-grid");if(!q)return;function V(ne,ue,me,he,Se,Ee){let _e=Ee?"var(--color-crimson, #f87171)":"var(--color-text-strong)";return'<div class="admin-vc-limit-row"><div class="admin-vc-limit-row__label"><div class="admin-vc-limit-row__zh">'+ne+'</div></div><div class="admin-vc-limit-row__value" style="color:'+_e+'">'+me+'<span class="admin-vc-limit-row__unit">'+(he||"")+"</span></div>"+(Se?'<div class="admin-vc-limit-row__hint">'+Se+"</div>":"")+"</div>"}let J=document.createElement("details");J.id=f,J.className="admin-dsp2-fold lg:col-span-2",J.innerHTML='<summary class="admin-ui-page-title">'+A(w("displayContentLimitsTitle"))+'</summary><div class="admin-vc-limits-grid"><div class="admin-vc-limit-card">'+V(A(w("displayMsgLenLabel")),"MAX LENGTH","<span data-vc-msg-len>\u2014</span>",A(w("displayMsgLenUnit")),A(w("displayMsgLenHint")))+V(A(w("displayNickLenLabel")),"NICK MAX","<span data-vc-nick-len>\u2014</span>",A(w("displayNickLenUnit")),A(w("displayNickLenHint")))+V(A(w("displayDedupLabel")),"DEDUP WINDOW","<span data-vc-dedup>\u2014</span>","s",A(w("displayDedupHint")))+V(A(w("displayProfanityLabel")),"PROFANITY ACTION","<span data-vc-profanity>"+A(w("displayProfanityDefaultValue"))+"</span>","",A(w("displayProfanityHint")))+'<div class="admin-vc-limit-card__deferred"><div class="admin-vc-limit-card__deferred-row"><span>'+A(w("displayAttachmentLimitLabel"))+'</span><span class="admin-vc-limit-card__deferred-tag">'+A(w("displayComingSoonTag"))+'</span></div><div class="admin-vc-limit-card__deferred-row"><span>'+A(w("displayLinkDetectionLabel"))+'</span><span class="admin-vc-limit-card__deferred-tag">'+A(w("displayComingSoonTag"))+'</span></div></div></div><div class="admin-vc-limit-status"><span class="admin-vc-limit-status__label">'+ServerI18n.t("lbCurrentSession")+'</span><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val" data-vc-avg-rate>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-amber" data-vc-throttled>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-crimson" data-vc-blocked>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-mute" data-vc-deduped>\u2014</span></div><span class="admin-vc-limit-status__spacer"></span><a href="#/history/audit" class="admin-vc-limit-status__detail">'+A(w("displayAuditLogLink"))+"</a></div></div>",q.appendChild(J),Je()}let Xe=!1;function et(q){let V=document.getElementById("settings-grid");if(!V)return;let J=q==="viewer"&&!Xe;if(Xe=q==="viewer",!(!Xe&&q!=="overlay")){if(Ye(),document.getElementById(h)||(V.insertAdjacentHTML("beforeend",i()),Me(document.getElementById(h))),q==="overlay"){let ne=document.getElementById(h);ne.dataset.loaded||(ne.dataset.loaded="1",xe());return}!J&&document.getElementById(c)||(document.getElementById(c)||(V.insertAdjacentHTML("beforeend",a()),Ae(document.getElementById(c)),Qe(),ze(),Te()),document.getElementById("sec-themes")?window.AdminThemes?.refresh():window.AdminThemes?.init(),Je(),Ve(),Promise.all([te(),le()]).then(H))}}function tt(){if(!window.DANMU_CONFIG?.session?.logged_in)return;document.addEventListener("admin-route-mount",({detail:V})=>et(V.route)),document.addEventListener("admin-themes-changed",()=>{Q("stroke"),Q("shadow"),Q("Color"),Q("FontFamily"),se()});let q=document.querySelector(".admin-dash-grid");document.getElementById("settings-grid")&&et(q?.dataset.activeRoute||"viewer")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",tt):tt()})()});var Ct=we(()=>{(function(){"use strict";let c=window.AdminUtils.escapeHtml;function h(){return`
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
                `}window.AdminShell={html:h}})()});var Bt=we(()=>{document.addEventListener("DOMContentLoaded",()=>{function c(){let p=document.querySelector('meta[name="csrf-token"]');return p&&p.content||""}let f=(window.DANMU_CONFIG||{}).session||{logged_in:!1};function T(p,r={}){let v={credentials:"same-origin",...r},s=new Headers(r.headers||{});return s.set("X-CSRF-Token",c()),v.headers=s,fetch(p,v)}window.csrfFetch=T;let B=5e3,A={at:0,data:null,promise:null};function N(){return A.data&&Date.now()-A.at<B}function E(){return N()?Promise.resolve(A.data):(A.promise||(A.promise=fetch("/admin/bootstrap",{credentials:"same-origin"}).then(p=>p.ok?p.json():null).then(p=>(p&&(A.data=p,A.at=Date.now()),A.promise=null,p)).catch(()=>(A.promise=null,null))),A.promise)}function R(p){if(!N())return null;let r=A.data[p];return r&&typeof r=="object"&&"_error"in r?null:r}window.__danmuAdminBootstrap={prime:E,get:R},E();let F={};var $=window.AdminUtils.escapeHtml;window.AdminBootstrap={primeBootstrap:E,bootstrapSection:R};async function y(){try{let p=await fetch("/get_settings",{method:"GET",credentials:"same-origin"});if(!p.ok)throw new Error("get_settings "+p.status);F=await p.json()}catch(p){console.error("Get settings failed:",p),showToast(ServerI18n.t("getSettingsFailed"),!1)}}let w=document.getElementById("app-container"),D=(p,r=500)=>"requestIdleCallback"in window?window.requestIdleCallback(p,{timeout:r}):setTimeout(p,r);window.__adminCtx=window.__adminCtx||{},window.__adminCtx.appContainer=w,window.__adminCtx.getSettings=()=>F;function k(){w&&(w.innerHTML=`
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">${$(ServerI18n.t("adminLoginSignIn"))}</button>
        </form>
      </div></div>`)}function x(){window.AdminLogin&&typeof window.AdminLogin.render=="function"?window.AdminLogin.render():k()}function P(){w.innerHTML=window.AdminShell.html(),window.AdminEffects?.renderPage(document.getElementById("settings-grid"),F),U(),D(()=>window.AdminEffects?.init()),document.dispatchEvent(new CustomEvent("admin-panel-rendered")),window.AdminRouter.syncSectionLayout(),window.AdminRouter.init(),setTimeout(()=>{window.AdminDashboard?.refreshSidebarBadges?.()},3e3)}function U(){window.ServerI18n&&typeof window.ServerI18n.bindLanguageSelector=="function"&&window.ServerI18n.bindLanguageSelector();let p=document.querySelector("[data-open-help]");p&&p.addEventListener("click",()=>{window.AdminHelp&&window.AdminHelp.toggle()});let r=document.querySelector("[data-open-palette]");if(r){let s=()=>{window.AdminCommandPalette&&window.AdminCommandPalette.open()};r.addEventListener("click",s),r.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),s())})}let v=document.getElementById("logoutButton");v&&v.addEventListener("click",async()=>{try{let s=await T("/logout",{method:"POST"});s.redirected&&(window.location.href=s.url),showToast(ServerI18n.t("logoutSuccess"))}catch(s){console.error("Logout Failed:",s),showToast(ServerI18n.t("logoutFailed"),!1)}})}async function _(){if(f.logged_in){try{sessionStorage.removeItem("admin_login_attempts")}catch{}await y(),P()}else x();window.ServerI18n&&typeof ServerI18n.updateUI=="function"&&ServerI18n.updateUI()}_()},{once:!0})});var Ft=we(()=>{(function(){"use strict";var c=null,h=null;function f($){return window.csrfFetch("/admin/poll/"+$,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:h})})}async function T(){var $=(document.getElementById("pollQuestion")?.value||"").trim(),y=document.querySelectorAll(".poll-option-input"),w=Array.from(y).map(function(x){return x.value.trim()}).filter(Boolean);if(!$){window.showToast(ServerI18n.t("pollEnterQuestion"),!1);return}if(w.length<2){window.showToast(ServerI18n.t("pollMinOptions"),!1);return}try{var D=await window.csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:$,options:w})}),k=await D.json();if(!D.ok){window.showToast(k.error||ServerI18n.t("pollCreateFailed"),!1);return}window.showToast(ServerI18n.t("pollCreated"),!0),R(k),N()}catch{window.showToast(ServerI18n.t("pollCreateFailed"),!1)}}async function B(){try{var $=await f("end"),y=await $.json();if(!$.ok){window.showToast(y.error||ServerI18n.t("pollEndFailed"),!1);return}window.showToast(ServerI18n.t("pollEnded"),!0),R(y),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollEndFailed"),!1)}}async function A(){try{var $=await f("reset"),y=await $.json();if(!$.ok){window.showToast(y.error||ServerI18n.t("pollResetFailed"),!1);return}window.showToast(ServerI18n.t("pollResetDone"),!0),R(y),c&&(clearInterval(c),c=null)}catch{window.showToast(ServerI18n.t("pollResetFailed"),!1)}}function N(){c&&(clearInterval(c),c=null);var $=async function(){try{var y=await fetch("/admin/poll/status",{credentials:"same-origin"});if(y.ok){var w=await y.json(),D=document.getElementById("sec-polls");w.active&&D&&D.dispatchEvent(new CustomEvent("admin-poll-active",{detail:w})),D?.dataset.pollView==="builder"&&R(w),(w.state!=="active"||D?.dataset.pollView==="live")&&c&&(clearInterval(c),c=null)}}catch{}};$(),c=setInterval($,2e3)}function E(){var $=window.AdminEmpty.renderCustom({icon:"\u22B7",title:ServerI18n.t("pollEmptyTitle"),desc:ServerI18n.t("pollEmptyDesc"),actionLabel:ServerI18n.t("pollEmptyAction"),action:function(){var y=document.querySelector('#sec-polls [data-poll-action="add"]');y&&y.click()},extra:`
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
      </div>`});return $.dataset.emptyKind="poll",$}function R($){h=$?.poll_id??null;var y=document.getElementById("pollStatusDisplay");if(y){if(y.textContent="",!$||$.state==="idle"){y.appendChild(E());return}var w=$.total_votes||0,D=Math.max(1,...$.options.map(function(r){return r.count})),k=document.createElement("div");k.className="admin-poll-status-card";var x=document.createElement("div");x.className="admin-poll-status-header";var P=document.createElement("span");P.className="admin-poll-status-dot"+($.state==="active"?" is-active":" is-ended"),x.appendChild(P);var U=document.createElement("span");U.className="admin-poll-status-question",U.textContent=$.question||"",x.appendChild(U);var _=document.createElement("span");_.className="admin-poll-status-state",_.textContent=$.state,x.appendChild(_),k.appendChild(x),$.options.forEach(function(r){var v=document.createElement("div");v.className="admin-poll-status-row";var s=document.createElement("div");s.className="admin-poll-status-label";var a=document.createElement("span"),i=document.createElement("b");i.textContent=r.key+".",a.appendChild(i),a.appendChild(document.createTextNode(" "+r.text));var l=document.createElement("span");l.textContent=r.count+" ("+r.percentage+"%)",s.appendChild(a),s.appendChild(l);var d=document.createElement("div");d.className="admin-poll-status-bar";var m=document.createElement("div");m.className="admin-poll-status-bar-fill",m.style.width=r.count/D*100+"%",d.appendChild(m),v.appendChild(s),v.appendChild(d),k.appendChild(v)});var p=document.createElement("div");p.className="admin-poll-status-footer",p.textContent=ServerI18n.t("pollTotalVotes").replace("{0}",w),k.appendChild(p),y.appendChild(k)}}function F(){var $=document.getElementById("sec-polls");if($&&$.dataset.pollLegacyBound!=="1"){$.dataset.pollLegacyBound="1";var y=document.getElementById("pollCreateBtn");y&&y.addEventListener("click",T);var w=document.getElementById("pollEndBtn");w&&w.addEventListener("click",B);var D=document.getElementById("pollResetBtn");D&&D.addEventListener("click",A);var k=document.getElementById("pollAddOptionBtn");k&&k.addEventListener("click",function(){var U=document.getElementById("pollOptionsContainer");if(U){var _=U.querySelectorAll(".poll-option-input").length;if(_>=6){window.showToast(ServerI18n.t("maxPollOptions"),!1);return}var p=document.createElement("input");p.type="text",p.className="poll-option-input admin-ui-input",p.placeholder=String.fromCharCode(65+_)+". Option "+(_+1),p.maxLength=100,U.appendChild(p)}});var x=document.getElementById("pollRemoveOptionBtn");x&&x.addEventListener("click",function(){var U=document.getElementById("pollOptionsContainer");if(U){var _=U.querySelectorAll(".poll-option-input");if(_.length<=2){window.showToast(ServerI18n.t("minPollOptions"),!1);return}_[_.length-1].remove()}});var P=$;P&&(P.addEventListener("toggle",function(){P.open&&N()}),N()),window.addEventListener("beforeunload",function(){c&&(clearInterval(c),c=null)})}}document.addEventListener("admin-poll-ready",F),document.addEventListener("admin-panel-rendered",function(){F()}),document.addEventListener("DOMContentLoaded",function(){F()}),window.addEventListener("hashchange",function(){var $=window.location.hash||"";$.indexOf("/polls")!==-1&&F()})})()});var Dt=we(()=>{(function(){"use strict";var c="sec-timeline-export",h="danmu.adminHistoryExports.v1",f=10,T={rawText:!0,polls:!0,masked:!1,metadata:!1},B=[{k:"live",labelKey:"historyV2RangeLive",hours:null},{k:"1h",labelKey:"historyV2Range1h",hours:1},{k:"24h",labelKey:"historyV2Range24h",hours:24},{k:"today",labelKey:"sessionsBucketToday",hours:null},{k:"yest",labelKey:"sessionsBucketYesterday",hours:null},{k:"7d",labelKey:"historyV2Range7d",hours:168},{k:"custom",labelKey:"historyV2RangeCustom",hours:null}],A=[{k:"JSON",descKey:"historyV2FormatJsonDesc"},{k:"CSV",descKey:"historyV2FormatCsvDesc"},{k:"SRT",descKey:"historyV2FormatSrtDesc",badgeKey:"historyV2FormatSrtBadge"}],N={range:"24h",filters:Object.assign({},T),format:"JSON"};function E(){return document.getElementById(c)}function R(){try{return JSON.parse(localStorage.getItem(h)||"[]")}catch{return[]}}function F(e){try{localStorage.setItem(h,JSON.stringify(e.slice(0,f)))}catch{}}function $(e){var n=R();n.unshift(e),F(n)}function y(e){return e?e<1024?e+" B":e<1024*1024?(e/1024).toFixed(1)+" KB":(e/1024/1024).toFixed(1)+" MB":"0 B"}function w(e){try{var n=new Date(e),t=new Date,u=n.toDateString()===t.toDateString();if(u)return ServerI18n.t("historyV2TodayAt",{time:String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")});var S=new Date(t);return S.setDate(t.getDate()-1),n.toDateString()===S.toDateString()?ServerI18n.t("historyV2YesterdayAt",{time:String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")}):n.getMonth()+1+"-"+String(n.getDate()).padStart(2,"0")+" "+String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")}catch{return e||""}}function D(){var e=new URLSearchParams({format:N.format.toLowerCase()});if(Object.entries(N.filters).forEach(function([S,C]){e.set(S,C?"1":"0")}),N.range==="live")return e.set("range","live"),e;var n=new Date,t;if(N.range==="custom"){if(t=new Date(document.getElementById("histv2-from").value),n=new Date(document.getElementById("histv2-until").value),!(t<n))throw new Error(ServerI18n.t("historyV2InvalidRange"))}else if(N.range==="today"||N.range==="yest")t=new Date(n.getFullYear(),n.getMonth(),n.getDate()),N.range==="yest"&&(n=new Date(t),t.setDate(t.getDate()-1));else{var u=B.find(function(S){return S.k===N.range});t=new Date(n.getTime()-u.hours*36e5)}return e.set("since",t.toISOString()),e.set("until",n.toISOString()),e}async function k(e){var n=await fetch("/admin/history/selection?"+e,{credentials:"same-origin",cache:"no-store"});if(!n.ok){var t=await n.json().catch(function(){return{}});throw new Error(t.error&&t.error.startsWith("historyV2")?ServerI18n.t(t.error):"HTTP "+n.status)}return n}function x(e,n){var t=URL.createObjectURL(e),u=document.createElement("a");u.href=t,u.download=n,u.click(),URL.revokeObjectURL(t)}async function P(){var e=document.getElementById("histv2-go"),n=N.format;e.disabled=!0;try{var t=await k(D()),u=await t.blob(),S=Number(t.headers.get("X-Record-Count")),C="danmu-history-"+new Date().toISOString().replace(/[:.]/g,"-")+"."+n.toLowerCase();x(u,C),$({name:C,fmt:n,size:u.size,when:new Date().toISOString(),count:S}),U(),window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExported",{n:S}),!0)}catch(b){window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExportFailed",{msg:b.message}),!1)}finally{e.disabled=!1}}function U(){var e=document.getElementById("histv2-recent-list");if(e){var n=R();if(n.length===0){e.innerHTML='<div class="histv2-recent-empty">'+ServerI18n.t("historyV2RecentEmpty")+"</div>";return}e.innerHTML=n.map(function(t){return'<div class="histv2-recent-row"><span class="histv2-recent-fmt">'+t.fmt+'</span><div class="histv2-recent-meta"><div class="histv2-recent-name">'+_(t.name)+'</div><div class="histv2-recent-sub">admin \xB7 '+_(w(t.when))+" \xB7 "+y(t.size)+"</div></div></div>"}).join("")}}function _(e){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(e):e==null?"":String(e).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})}function p(){return B.map(function(e){var n=N.range===e.k;return'<button type="button" class="histv2-chip'+(n?" is-active":"")+'" data-histv2-range="'+e.k+'">'+_(ServerI18n.t(e.labelKey))+"</button>"}).join("")}function r(){var e=[{k:"rawText",labelKey:"historyV2ToggleRawText"},{k:"polls",labelKey:"historyV2TogglePolls"},{k:"masked",labelKey:"historyV2ToggleMasked"},{k:"metadata",labelKey:"historyV2ToggleMetadata"}];return e.map(function(n){var t=!!N.filters[n.k];return'<button type="button" class="histv2-toggle'+(t?" is-on":"")+'" aria-pressed="'+t+'" data-histv2-toggle="'+n.k+'"><span class="histv2-toggle-mark">'+(t?"\u2713":"\u25CB")+"</span><span>"+_(ServerI18n.t(n.labelKey))+"</span></button>"}).join("")}function v(){return A.map(function(e){var n=N.format===e.k;return'<button type="button" class="histv2-fmt'+(n?" is-selected":"")+'" data-histv2-fmt="'+e.k+'">'+(n?'<span class="histv2-fmt-check">\u2713</span>':"")+(e.badgeKey?'<span class="histv2-fmt-badge">'+_(ServerI18n.t(e.badgeKey))+"</span>":"")+'<div class="histv2-fmt-ext">'+e.k+'</div><div class="histv2-fmt-desc">'+_(ServerI18n.t(e.descKey))+"</div></button>"}).join("")}function s(){var e=E();e&&(e.innerHTML='<div class="histv2-grid"><div class="histv2-pane histv2-picker"><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepTime")+'</div><div class="histv2-chips" id="histv2-chips">'+p()+'</div><div id="histv2-custom" hidden><label>'+_(ServerI18n.t("historyV2From"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-from"></label> <label>'+_(ServerI18n.t("historyV2Until"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-until"></label></div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFilter")+'</div><div class="histv2-toggles" id="histv2-toggles">'+r()+'</div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFormat")+'</div><div class="histv2-formats" id="histv2-formats">'+v()+'</div><div class="histv2-actions"><button type="button" id="histv2-go" class="histv2-go">'+ServerI18n.t("historyV2GoButton")+'</button><span id="histv2-estimate" class="histv2-estimate" role="status"></span></div></div><div class="histv2-pane histv2-recent"><div class="histv2-recent-hd"><span class="histv2-recent-label">'+ServerI18n.t("historyV2RecentLabel")+'</span><span class="histv2-recent-period">'+ServerI18n.t("historyV2RecentPeriod")+'</span></div><div id="histv2-recent-list" class="histv2-recent-list"></div><div class="histv2-privacy"><div class="histv2-privacy-hd">'+ServerI18n.t("historyV2PrivacyTitle")+"</div>"+ServerI18n.t("historyV2PrivacyBody")+"</div></div></div>",e.addEventListener("click",a),e.addEventListener("input",o),document.getElementById("histv2-custom").hidden=N.range!=="custom",U(),o())}function a(e){var n=e.target.closest("[data-histv2-range]");if(n){N.range=n.dataset.histv2Range,document.getElementById("histv2-custom").hidden=N.range!=="custom",i(),o();return}var t=e.target.closest("[data-histv2-toggle]");if(t){var u=t.dataset.histv2Toggle;N.filters[u]=!N.filters[u],l(),o();return}var S=e.target.closest("[data-histv2-fmt]");if(S){N.format=S.dataset.histv2Fmt,d(),o();return}var C=e.target.closest("#histv2-go");if(C&&!C.disabled){P();return}}function i(){var e=document.getElementById("histv2-chips");e&&(e.innerHTML=p())}function l(){var e=document.getElementById("histv2-toggles");e&&(e.innerHTML=r())}function d(){var e=document.getElementById("histv2-formats");e&&(e.innerHTML=v())}var m=0,g;function o(){var e=++m,n=document.getElementById("histv2-estimate");n&&(clearTimeout(g),n.textContent="",g=setTimeout(async function(){try{var t=D();t.set("preview","1");var u=await k(t),S=await u.json();if(e!==m)return;n.textContent=S.count?ServerI18n.t("historyV2Coverage",{count:S.count,first:new Date(S.first).toLocaleString(),last:new Date(S.last).toLocaleString()}):ServerI18n.t("historyV2NoMatchingRecords")}catch(C){e===m&&(n.textContent=C.message)}},250))}document.addEventListener("admin-route-mount",({detail:e})=>{if(e.route!=="system"||e.leaf!=="backup"||E())return;let n=document.getElementById("admin-backup-v2-page");if(!n)return;let t=document.createElement("div");t.id=c,t.className="admin-ui-card lg:col-span-2 history-v2-section",n.after(t),s()}),window.AdminHistoryV2={refresh:o,state:N}})()});var Mt=we(()=>{(function(){"use strict";let c="admin-replay-bar";function h(){let T=document.getElementById(c);return T||(document.body?(T=document.createElement("div"),T.id=c,T.className="admin-replay-bar",T.hidden=!0,T.setAttribute("role","status"),T.setAttribute("aria-live","polite"),T.innerHTML='<span class="admin-replay-bar__dot" aria-hidden="true"></span><span class="admin-replay-bar__label">'+ServerI18n.t("replayBarLabel")+'</span><span id="replayProgress" class="admin-replay-bar__progress hidden"></span><span class="admin-replay-bar__spacer"></span><button type="button" id="replayPauseBtn" class="admin-ui-action admin-replay-control-action hidden">'+ServerI18n.t("pause")+'</button><button type="button" id="replayResumeBtn" class="admin-ui-action is-primary admin-replay-control-action hidden">'+ServerI18n.t("resume")+'</button><button type="button" id="replayStopBtn" class="admin-ui-action is-danger admin-replay-control-action hidden">'+ServerI18n.t("stop")+"</button>",document.body.insertBefore(T,document.body.firstChild),T):null)}function f(T){let B=h();B&&(B.hidden=!T)}window.AdminReplayBar={ensure:h,setActive:f},document.addEventListener("admin-panel-rendered",h)})()});var Nt=we(()=>{(function(){"use strict";let c=null;function h(w){window.AdminReplayBar&&window.AdminReplayBar.ensure();let D=document.getElementById("replayPauseBtn"),k=document.getElementById("replayResumeBtn"),x=document.getElementById("replayStopBtn"),P=document.getElementById("replayProgress"),U=(r,v)=>{r&&r.classList.toggle("hidden",!v)},_=w==="playing",p=w==="paused";U(D,_),U(k,p),U(x,_||p),U(P,_||p),!_&&!p&&P&&(P.textContent=""),window.AdminReplayBar&&window.AdminReplayBar.setActive(_||p)}function f(){c&&clearInterval(c),c=setInterval(async()=>{try{let w=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!w.ok)return;let D=await w.json(),k=document.getElementById("replayProgress");k&&(k.textContent=ServerI18n.t("replayingProgress").replace("{sent}",D.sent).replace("{total}",D.total)),h(D.state),D.state==="stopped"&&(clearInterval(c),c=null)}catch{}},500)}async function T(){try{await window.csrfFetch("/admin/replay/pause",{method:"POST"}),h("paused")}catch{window.showToast(window.ServerI18n.t("replayPauseFailed"),!1)}}async function B(){try{await window.csrfFetch("/admin/replay/resume",{method:"POST"}),h("playing")}catch{window.showToast(window.ServerI18n.t("replayResumeFailed"),!1)}}async function A(){try{await window.csrfFetch("/admin/replay/stop",{method:"POST"}),h("stopped"),c&&(clearInterval(c),c=null)}catch{window.showToast(window.ServerI18n.t("replayStopFailed"),!1)}}let N=null,E=null,R=0,F=null;function $(){[["replayPauseBtn",T],["replayResumeBtn",B],["replayStopBtn",A]].forEach(function([D,k]){let x=document.getElementById(D);x&&!x.dataset.replayCtrlsBound&&(x.addEventListener("click",k),x.dataset.replayCtrlsBound="1")})}async function y(){try{let w=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!w.ok)return;let D=await w.json();(D.state==="playing"||D.state==="paused")&&(h(D.state),f())}catch{}}window.AdminReplayControls={notifyStarted:function(){h("playing"),f()}},document.addEventListener("admin-panel-rendered",function(){$(),y()}),document.addEventListener("DOMContentLoaded",function(){setTimeout($,800)})})()});var Pt=we(()=>{(function(){"use strict";let c="sec-ratelimit",h=window.AdminUtils&&window.AdminUtils.escapeHtml||function(y){return String(y).replace(/[&<>"']/g,function(w){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[w]})},f=(y,w)=>ServerI18n.t(y,w),T=(y,w)=>{typeof showToast=="function"&&showToast(y,w)},B={viewer:{targets:["fire","fire_fingerprint","fire_global"],unitKey:"rlMaxMessages"},other:{targets:["api","admin","login","fire_admin"],unitKey:"rlMaxRequests"}},A={fire:"rlTargetViewer",fire_fingerprint:"rlTargetDevice",fire_global:"rlTargetRoom",api:"ratelimitScopeApiDesc",admin:"ratelimitScopeAdminDesc",login:"ratelimitScopeLoginDesc",fire_admin:"rlTargetTokenLane"},N=[10,30,60,300,3600];function E(y){return y>=3600&&y%3600===0?f("rlHours",{n:y/3600}):y>60&&y%60===0?f("rlMinutes",{n:y/60}):f("rlSeconds",{n:y})}function R(y){let w=B[y];return`
            <div class="admin-ratelimit-form" data-rl-form="${y}">
              <div class="admin-ratelimit-row-body admin-ratelimit-row-body--form">
                <label class="admin-ratelimit-field">
                  <span>${f("rlTargetLabel")}</span>
                  <select data-rl-target>
                    ${w.targets.map(D=>`<option value="${D}">${h(f(A[D]))}</option>`).join("")}
                  </select>
                </label>
                <label class="admin-ratelimit-field">
                  <span>${f(w.unitKey)}</span>
                  <input type="number" step="1" inputmode="numeric" data-rl-limit />
                </label>
                <label class="admin-ratelimit-field">
                  <span>${f("rlPer")}</span>
                  <select data-rl-window>
                    ${N.map(D=>`<option value="${D}">${h(E(D))}</option>`).join("")}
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
            </div>`}function F(){return`
      <div id="${c}" class="admin-ratelimit-page hud-page-stack lg:col-span-2">
        <div class="admin-ratelimit-rows">
          <div class="admin-ratelimit-row" data-rl-pace>
            ${R("viewer")}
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
            ${R("other")}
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
      </div>`}function $(y){let w={},D={},k=!1,x=0,P=Array.from(y.querySelectorAll("[data-rl-form]")),U=I=>({target:I.querySelector("[data-rl-target]"),limit:I.querySelector("[data-rl-limit]"),window:I.querySelector("[data-rl-window]"),current:I.querySelector("[data-rl-current]"),barWrap:I.querySelector("[data-rl-bar-wrap]"),bar:I.querySelector("[data-rl-bar]"),spark:I.querySelector("[data-rl-spark]")}),_=I=>f(A[I]||I);function p(I){let M=U(I);M.window.disabled=M.limit.value.trim()!==""&&Number(M.limit.value)===0}function r(I){let M=U(I),K=w[M.target.value];if(K){if(M.limit.min=K.min,M.limit.max=K.max,M.limit.value=K.limit,M.window.querySelectorAll("option[data-rl-custom]").forEach(j=>j.remove()),!M.window.querySelector(`option[value="${K.window}"]`)){let j=document.createElement("option");j.value=String(K.window),j.textContent=E(K.window),j.dataset.rlCustom="1",M.window.appendChild(j)}M.window.value=String(K.window),p(I)}}function v(I){let M=U(I),K=D[M.target.value],j=K&&K.hits||0,W=K&&K.violations||0;M.current.textContent=K?f("ratelimitHitsViolations",{hits:j.toLocaleString(),viol:W.toLocaleString()}):"\u2014",M.barWrap.hidden=j+W===0,M.bar.style.width=j+W===0?"0":(W/(j+W)*100).toFixed(1)+"%",s(M.spark,K&&(K.bucket_history||K.history))}function s(I,M){if(!I)return;let K=96,j=24,W=Array.isArray(M)&&M.length?M.slice(-24):new Array(24).fill(0),ie=Math.max(1,...W),se=K/Math.max(1,W.length-1),de=W.map((be,$e)=>`${($e*se).toFixed(1)},${(j-2-be/ie*(j-4)).toFixed(1)}`).join(" "),ge=I.querySelector("polyline");ge&&ge.setAttribute("points",de)}async function a(){let I=x;try{let M=await fetch("/admin/ratelimit/config",{credentials:"same-origin"});if(!M.ok)return;let K=await M.json();if(I!==x){await a();return}w=K&&K.scopes||{},P.forEach(r)}catch{}}let i=!1;async function l(){if(i)return;i=!0;let I=null;try{let ie=await fetch("/admin/metrics",{credentials:"same-origin"});ie.ok&&(I=await ie.json())}catch{}finally{i=!1}let M=I&&I.rate_limits;if(D=M||{},P.forEach(v),!I)return;g(),m(I.recent_violations);let K=y.querySelector("[data-rl-sum-viol]"),j=y.querySelector("[data-rl-sum-viol-rate]"),W=y.querySelector("[data-rl-sum-locked]");if(M&&M.totals){let ie=M.totals.hits||0,se=M.totals.violations||0;K&&(K.textContent=se.toLocaleString()),j&&(j.textContent=ie+se>0?f("ratelimitBlockRateValue",{rate:(se/(ie+se)*100).toFixed(1)}):"\u2014"),W&&(W.textContent=f("ratelimitLockedSources",{n:(M.totals.locked_sources||0).toLocaleString()}))}else K&&(K.textContent="\u2014"),j&&(j.textContent="\u2014"),W&&(W.textContent="\u2014")}async function d(){try{let I=window.AdminBootstrap;I&&typeof I.primeBootstrap=="function"&&await I.primeBootstrap();let M=I&&I.bootstrapSection?I.bootstrapSection("history_stats"):null,K=I&&I.bootstrapSection?I.bootstrapSection("blacklist"):null,[j,W]=await Promise.all([M?null:fetch("/admin/history?hours=24&limit=1",{credentials:"same-origin"}),K?null:fetch("/admin/blacklist/get",{credentials:"same-origin"})]),ie=M||(j&&j.ok?await j.json():null);if(ie){let de=y.querySelector("[data-rl-sum-hits]"),ge=y.querySelector("[data-rl-sum-hits-delta]");de&&(de.textContent=(ie.stats&&ie.stats.last_24h||0).toLocaleString()),ge&&(ge.textContent=f("ratelimitSumTotal",{n:(ie.stats&&ie.stats.total||0).toLocaleString()}))}let se=K||(W&&W.ok?await W.json():null);if(se){let de=Array.isArray(se)?se:se.entries||se.keywords||[],ge=y.querySelector("[data-rl-sum-black]");ge&&(ge.textContent=de.length?f("ratelimitCountUnit",{n:de.length}):"0")}}catch{}}function m(I){let M=y.querySelector("[data-rl-vbody]"),K=y.querySelector("[data-rl-vcount]");if(!M)return;let j=Array.isArray(I)?I:[];if(K&&(K.textContent=j.length?String(j.length):""),j.length===0){M.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${f("ratelimitNoViolationsYet")}</div>`;return}let W=se=>String(se).padStart(2,"0"),ie=se=>{let de=new Date(se*1e3);return`${W(de.getHours())}:${W(de.getMinutes())}:${W(de.getSeconds())}`};M.innerHTML=j.slice(0,30).map(se=>`
        <div class="admin-ratelimit-vfeed-row">
          <span class="admin-ratelimit-vfeed-time">${ie(se.ts)}</span>
          <span class="admin-ratelimit-vfeed-scope">${h(_(se.scope||""))}</span>
          <span class="admin-ratelimit-vfeed-ip">${h(se.ip||"")}</span>
        </div>
      `).join("")}function g(){let I=y.querySelector("[data-rl-suggestions]");if(I&&(I.innerHTML=Object.keys(A).map(M=>{let K=D[M],j=K&&K.suggestion;if(!j)return"";let W=f("ratelimitSuggestDetail",{p95:Number(j.p95_per_second||0).toFixed(2),limit:K.limit||"\u2014",window:K.window||"\u2014",suggLimit:j.suggested_limit,suggWindow:j.suggested_window});return`
          <div class="admin-ratelimit-suggest" data-rl-suggest="${M}">
            <span class="admin-ratelimit-suggest-icon" aria-hidden="true">\u25B2</span>
            <span class="admin-ratelimit-suggest-body">
              <span class="admin-ratelimit-suggest-title">${h(_(M))}</span>
              <span class="admin-ratelimit-suggest-detail">${h(W)}</span>
            </span>
            <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="apply-suggest" data-rl-apply="${M}" data-rl-suggest-limit="${Number(j.suggested_limit)}" data-rl-suggest-window="${Number(j.suggested_window)}">${f("ratelimitApplySuggestBtn")}</button>
          </div>`}).join(""),I.children.length&&!k)){k=!0;let M=I.closest("details");M&&(M.open=!0)}}async function o(I,M,K,j){I.disabled=!0;try{let W=await window.csrfFetch("/admin/ratelimit/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scope:M,limit:K,window:j})});if(W.ok){let se=await W.json();return x+=1,w[M]=Object.assign({},w[M],{limit:se.limit,window:se.window,saved:!0}),se.persisted===!1?T(f("rlNotPersisted"),!1):T(f("ratelimitPaceSavedToast"),!0),!0}let ie=await W.clone().json().catch(()=>({}));T(f("ratelimitApplyFailedToast",{msg:ie&&ie.error||`HTTP ${W.status}`}),!1)}catch{T(f("ratelimitApplyFailedToast",{msg:f("ratelimitNetworkError")}),!1)}finally{I.disabled=!1}return!1}let e={cooldown:y.querySelector("[data-rl-cooldown]"),max:y.querySelector("[data-rl-onscreen-max]"),mode:y.querySelector("[data-rl-onscreen-mode]")};async function n(){try{let I=await fetch("/get_settings",{credentials:"same-origin"});if(I.ok){let M=(await I.json()).ViewerFireCooldownSec;e.cooldown&&Array.isArray(M)&&(e.cooldown.value=M[1])}}catch{}try{let I=await fetch("/admin/api/onscreen-limits",{credentials:"same-origin"});if(I.ok){let M=await I.json();e.max&&(e.max.value=M.max_onscreen_danmu),e.mode&&(e.mode.value=M.overflow_mode),t()}}catch{}}function t(){!e.max||!e.mode||(e.mode.disabled=Number(e.max.value)===0)}e.max&&e.max.addEventListener("input",t);async function u(I,M,K){I.disabled=!0;try{let j=await window.csrfFetch(M,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(K)});if(j.ok)T(f("ratelimitPaceSavedToast"),!0);else{let W=await j.clone().json().catch(()=>({}));T(f("ratelimitApplyFailedToast",{msg:W&&W.error||`HTTP ${j.status}`}),!1)}}catch{T(f("ratelimitApplyFailedToast",{msg:f("ratelimitNetworkError")}),!1)}finally{I.disabled=!1}}y.addEventListener("click",async I=>{let M=I.target.closest("[data-rl-action]");if(!M)return;let K=M.dataset.rlAction;if(K==="save"){let j=M.closest("[data-rl-form]"),W=U(j),ie=W.limit.value.trim(),se=Number(ie),de=parseInt(W.window.value,10);if(ie===""||!Number.isInteger(se)||se<0||!Number.isFinite(de)){T(f("ratelimitInvalidInputToast"),!1);return}let ge=w[W.target.value];if(ge&&(se<ge.min||se>ge.max)){T(f("rlOutOfRange",{min:ge.min,max:ge.max}),!1);return}await o(M,W.target.value,se,de)&&(r(j),l());return}if(K==="apply-suggest"){let j=M.dataset.rlApply,W=parseInt(M.dataset.rlSuggestLimit,10),ie=parseInt(M.dataset.rlSuggestWindow,10);if(!j||!Number.isFinite(W)||!Number.isFinite(ie))return;let se=w[j];if(se&&(W<se.min||W>se.max)){T(f("rlOutOfRange",{min:se.min,max:se.max}),!1);return}await o(M,j,W,ie)&&(P.forEach(de=>{U(de).target.value===j&&r(de)}),l());return}if(K==="save-cooldown"){let j=parseFloat(e.cooldown&&e.cooldown.value);if(!Number.isFinite(j)||j<0||j>10){T(f("ratelimitInvalidInputToast"),!1);return}await u(M,"/admin/update",{type:"ViewerFireCooldownSec",value:j,index:1});return}if(K==="save-onscreen"){let j=e.max?e.max.value.trim():"",W=Number(j);if(j===""||!Number.isInteger(W)||W<0||W>200){T(f("ratelimitInvalidInputToast"),!1);return}await u(M,"/admin/api/onscreen-limits",{max_onscreen_danmu:W,overflow_mode:e.mode&&e.mode.value==="queue"?"queue":"drop"});return}if(K==="reset"){M.disabled=!0;try{let j=await window.csrfFetch("/admin/ratelimit/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(j.ok){let W=await j.json();x+=1,w=W&&W.scopes||w,P.forEach(r),l(),W&&W.persisted===!1?T(f("rlNotPersisted"),!1):T(f("ratelimitResetDoneToast"),!0)}else T(f("ratelimitApplyFailedToast",{msg:`HTTP ${j.status}`}),!1)}catch{T(f("ratelimitApplyFailedToast",{msg:f("ratelimitNetworkError")}),!1)}finally{M.disabled=!1}}}),y.addEventListener("change",I=>{let M=I.target.closest&&I.target.closest("[data-rl-form]");!M||!I.target.matches("[data-rl-target]")||(r(M),v(M),l())}),y.addEventListener("input",I=>{let M=I.target.closest&&I.target.closest("[data-rl-form]");M&&I.target.matches("[data-rl-limit]")&&p(M)});let S=/^([0-9a-f:.]+)(\/\d{1,3})?$/i,C={allowlist:[],denylist:[]},b={input:y.querySelector("[data-rl-ip-input]"),select:y.querySelector("[data-rl-ip-select]"),addBtn:y.querySelector("[data-rl-ip-add]"),summary:y.querySelector("[data-rl-ip-summary]"),error:y.querySelector("[data-rl-ip-error]"),allowCount:y.querySelector("[data-rl-ip-allow-count]"),denyCount:y.querySelector("[data-rl-ip-deny-count]"),allowBody:y.querySelector('[data-rl-ip-body="allowlist"]'),denyBody:y.querySelector('[data-rl-ip-body="denylist"]')};function L(I){if(b.error){if(!I){b.error.hidden=!0,b.error.textContent="";return}b.error.hidden=!1,b.error.textContent=I}}function O(I){let M=I==="allowlist"?b.allowBody:b.denyBody,K=I==="allowlist"?b.allowCount:b.denyCount;if(!M||!K)return;let j=Array.isArray(C[I])?C[I]:[];if(K.textContent=String(j.length),j.length===0){let W=ServerI18n.t(I==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName");M.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${ServerI18n.t("ratelimitNoEntriesYet",{list:W})}</div>`;return}M.innerHTML=j.map(W=>{let ie=ServerI18n.t("ratelimitRemoveEntryTitle",{entry:h(W)});return`
        <div class="admin-ratelimit-ip-chip" data-rl-ip-entry="${h(W)}">
          <span class="admin-ratelimit-ip-chip-cidr">${h(W)}</span>
          <button type="button" class="admin-ratelimit-ip-chip-remove" data-rl-ip-remove="${h(W)}" data-rl-ip-remove-kind="${I}" title="${ie}" aria-label="${ie}">\xD7</button>
        </div>
      `}).join("")}function Y(){if(O("allowlist"),O("denylist"),b.summary){let I=(C.allowlist||[]).length,M=(C.denylist||[]).length;b.summary.textContent=ServerI18n.t("ratelimitIpCounts",{allow:I,deny:M})}}async function H(){try{let I=await fetch("/admin/ratelimit/ip-rules",{credentials:"same-origin"});if(!I.ok){b.summary&&(b.summary.textContent=ServerI18n.t("ratelimitLoadFailedStatus",{status:I.status}));return}let M=await I.json();M&&typeof M=="object"&&(C={allowlist:Array.isArray(M.allowlist)?M.allowlist:[],denylist:Array.isArray(M.denylist)?M.denylist:[]},Y())}catch{b.summary&&(b.summary.textContent=ServerI18n.t("ratelimitNetworkError"))}}async function G(I,{toastLabel:M}={}){try{let K=await window.csrfFetch("/admin/ratelimit/ip-rules",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(I)});if(K.ok){let ie=await K.json();return C={allowlist:Array.isArray(ie.allowlist)?ie.allowlist:[],denylist:Array.isArray(ie.denylist)?ie.denylist:[]},Y(),L(""),M&&typeof showToast=="function"&&showToast(M,!0),!0}let j=await K.json().catch(()=>({})),W=j&&j.error||`HTTP ${K.status}`;return L(W),!1}catch{return L(ServerI18n.t("ratelimitNetworkError")),!1}}b.addBtn&&b.addBtn.addEventListener("click",async()=>{if(!b.input||!b.select)return;let I=(b.input.value||"").trim();if(!I){L(ServerI18n.t("ratelimitIpRequiredError"));return}if(!S.test(I)){L(ServerI18n.t("ratelimitIpFormatError"));return}let M=b.select.value==="denylist"?"denylist":"allowlist",K=Array.from(new Set([...C[M]||[],I]));await G({[M]:K},{toastLabel:ServerI18n.t("ratelimitToastAdded",{list:ServerI18n.t(M==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:I})})&&(b.input.value="")}),b.input&&(b.input.addEventListener("keydown",I=>{I.key==="Enter"&&(I.preventDefault(),b.addBtn&&b.addBtn.click())}),b.input.addEventListener("input",()=>{b.error&&!b.error.hidden&&L("")})),y.addEventListener("click",async I=>{let M=I.target.closest("[data-rl-ip-remove]");if(!M)return;let K=M.dataset.rlIpRemove,j=M.dataset.rlIpRemoveKind==="denylist"?"denylist":"allowlist",W=(C[j]||[]).filter(ie=>ie!==K);await G({[j]:W},{toastLabel:ServerI18n.t("ratelimitToastRemoved",{list:ServerI18n.t(j==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:K})})}),H(),a(),n(),l(),d()}document.addEventListener("admin-panel-rendered",()=>{let y=document.getElementById("settings-grid");y&&!document.getElementById(c)&&y.insertAdjacentHTML("beforeend",F())}),document.addEventListener("admin-route-applied",({detail:y})=>{if(y.route!=="moderation"||y.leaf!=="ratelimit")return;let w=document.getElementById(c);!w||w.dataset.bound||(w.dataset.bound="1",$(w))})})()});var Rt=we(()=>{(function(){"use strict";let c="sec-viewer-theme",h="danmu.viewerTheme.v1",f=[{id:"default",nameKey:"viewerThemePresetDefaultName",bg:"#050910",primary:"#7DD3FC",hero:"#FCD34D",mode:"dark",font:"Zen Kaku Gothic New"},{id:"daylight",nameKey:"viewerThemePresetDaylightName",bg:"#F8FAFC",primary:"#0284C7",hero:"#D97706",mode:"light",font:"Zen Kaku Gothic New"},{id:"cinema",nameKey:"viewerThemePresetCinemaName",bg:"#0A0A0F",primary:"#FBBF24",hero:"#FCD34D",mode:"dark",font:"Chakra Petch"},{id:"retro",nameKey:"viewerThemePresetRetroName",bg:"#1A1511",primary:"#FB923C",hero:"#FDE68A",mode:"dark",font:"Bebas Neue"}];function T(){return`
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
      </details>`}let B=/^#[0-9a-f]{6}$/i,A=/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i;function N($){return String($??"").replace(/[&<>"']/g,y=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[y])}function E($){let y={};return!$||typeof $!="object"||(["bg","primary","hero"].forEach(w=>{typeof $[w]=="string"&&B.test($[w])&&(y[w]=$[w])}),($.mode==="dark"||$.mode==="light")&&(y.mode=$.mode),typeof $.font=="string"&&/^[\w .-]{1,64}$/.test($.font)&&(y.font=$.font),($.logo===null||typeof $.logo=="string"&&A.test($.logo))&&(y.logo=$.logo)),y}function R($){let y={...f[0],logo:null};try{let u=localStorage.getItem(h);u&&(y={...y,...E(JSON.parse(u))})}catch{}let w=window.DANMU_CONFIG?.hasEventLogo?"/admin/logo":null,D=!1,k="default";function x(){try{localStorage.setItem(h,JSON.stringify(y))}catch{}}function P(u){let S=/^#?([0-9a-f]{6})$/i.exec(u);if(!S)return[0,0,0];let C=parseInt(S[1],16);return[C>>16&255,C>>8&255,C&255]}function U([u,S,C]){let b=[u,S,C].map(L=>(L/=255,L<=.03928?L/12.92:Math.pow((L+.055)/1.055,2.4)));return .2126*b[0]+.7152*b[1]+.0722*b[2]}function _(u,S){let C=U(P(u)),b=U(P(S)),[L,O]=C>b?[C,b]:[b,C];return(L+.05)/(O+.05)}function p(u){return u>=7?{label:"AAA",cls:"is-good"}:u>=4.5?{label:"AA",cls:"is-ok"}:u>=3?{label:"AA/LG",cls:"is-meh"}:{label:"FAIL",cls:"is-fail"}}function r(){let u=$.querySelector("[data-vt-presets]");u.innerHTML="",f.forEach(S=>{let C=document.createElement("button");C.type="button",C.className="admin-vt-preset"+(k===S.id?" is-active":""),C.innerHTML=`
          <div class="swatch" style="background:${S.bg}">
            <span style="background:${S.primary}"></span>
            <span style="background:${S.hero}"></span>
          </div>
          <div class="name">${ServerI18n.t(S.nameKey)}</div>
          <div class="mode">${ServerI18n.t(S.mode==="dark"?"lbDark":"lbLight")}</div>
        `,C.addEventListener("click",()=>{y={...y,...S},k=S.id,x(),t()}),u.appendChild(C)})}function v(){$.querySelectorAll("[data-vt-mode-btn]").forEach(u=>{u.classList.toggle("is-active",y.mode===u.dataset.vtModeBtn)})}function s(){let u=$.querySelector("[data-vt-colors]"),S=y.mode==="dark"?"#F8FAFC":"#0F172A",C=[{key:"bg",label:ServerI18n.t("viewerThemeColorLabelBg"),en:"BG",vs:S,vsLbl:ServerI18n.t("viewerThemeColorLabelText")},{key:"primary",label:ServerI18n.t("viewerThemeColorLabelPrimary"),en:"PRIMARY",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")},{key:"hero",label:ServerI18n.t("viewerThemeColorLabelHero"),en:"HERO",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")}];u.innerHTML=C.map(b=>{let L=_(y[b.key],b.vs),O=p(L),Y=N(y[b.key]);return`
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
          </div>`}).join("")}function a(){let u=$.querySelector("[data-vt-logo-preview]"),S=$.querySelector(".hint-empty"),C=$.querySelector("[data-vt-logo-actions]");$.querySelector("[data-vt-logo-publish]").hidden=!y.logo,$.querySelector("[data-vt-logo-input]").disabled=D,C.querySelector("[data-vt-logo-remove]").textContent=ServerI18n.t(y.logo?"eventLogoDiscard":"viewerThemeLogoRemove"),C.querySelectorAll("button").forEach(b=>{b.disabled=D}),y.logo||w?(u.src=y.logo||w,u.hidden=!1,S.style.display="none",C.hidden=!1):(u.hidden=!0,S.style.display="",C.hidden=!0)}function i(){let u=$.querySelector("[data-vt-font]");u.value=y.font;let S=$.querySelector("[data-vt-font-specimen]");S.style.fontFamily=y.font}function l(){let u=y.mode==="dark"?"#F8FAFC":"#0F172A",S=[{lbl:ServerI18n.t("viewerThemeColorLabelText")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:_(u,y.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelPrimary")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:_(y.primary,y.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelHero")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:_(y.hero,y.bg)}];$.querySelector("[data-vt-contrast]").innerHTML=S.map(C=>{let b=p(C.ratio);return`<span class="vt-contrast-chip ${b.cls}">${C.lbl} \xB7 ${b.label} ${C.ratio.toFixed(1)}</span>`}).join("")}function d(){let u=$.querySelector("[data-vt-stage]"),S=y.mode==="dark"?"#F8FAFC":"#0F172A";u.style.setProperty("--vt-bg",y.bg),u.style.setProperty("--vt-primary",y.primary),u.style.setProperty("--vt-hero",y.hero),u.style.setProperty("--vt-fg",S),u.style.fontFamily=y.font;let C=$.querySelector("[data-vt-preview-logo]");if(y.logo||w){let b=document.createElement("img");b.src=y.logo||w,b.style.maxHeight="40px",C.replaceChildren(b)}else C.textContent="Danmu Fire"}let m=window.__adminCtx?.getSettings?.(),g=m?.ViewerThemeMode?.[1]||"auto",o=m?.ViewerLangMode?.[1]||"auto";function e(){$.querySelectorAll("[data-vt-theme-btn]").forEach(u=>{u.classList.toggle("is-active",u.dataset.vtThemeBtn===g)}),$.querySelectorAll("[data-vt-lang-btn]").forEach(u=>{u.classList.toggle("is-active",u.dataset.vtLangBtn===o)})}async function n(u,S){if(window.csrfFetch)try{let C=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:u,value:S,index:1})});if(!C.ok)throw new Error(C.status);window.showToast&&window.showToast(`${u} = ${S}`,!0)}catch(C){console.warn("[admin-viewer-theme] force-mode update failed:",C),window.showToast&&window.showToast(ServerI18n.t("viewerThemeForceUpdateFailed",{field:u}),!1)}}function t(){r(),v(),s(),a(),i(),l(),d(),e()}$.addEventListener("input",u=>{if(u.target.matches("[data-vt-color]")){let S=u.target.dataset.vtColor;B.test(u.target.value)&&(y[S]=u.target.value,k="custom",x(),t())}else if(u.target.matches("[data-vt-hex]")){let S=u.target.dataset.vtHex;/^#[0-9a-f]{6}$/i.test(u.target.value)&&(y[S]=u.target.value,k="custom",x(),t())}else u.target.matches("[data-vt-font]")&&(y.font=u.target.value,x(),t())}),$.addEventListener("change",u=>{if(u.target.matches("[data-vt-logo-input]")){let S=u.target.files&&u.target.files[0];if(!S)return;if(S.size>500*1024){typeof showToast=="function"&&showToast("Logo \u2264 500 KB",!1);return}let C=new FileReader;C.onload=()=>{u.target.files?.[0]===S&&(y.logo=String(C.result||""),x(),t())},C.readAsDataURL(S)}}),$.addEventListener("click",async u=>{let S=u.target.closest("[data-vt-mode-btn]");if(S){y.mode=S.dataset.vtModeBtn,k="custom",x(),t();return}let C=u.target.closest("[data-vt-theme-btn]");if(C){g=C.dataset.vtThemeBtn,e(),n("ViewerThemeMode",g);return}let b=u.target.closest("[data-vt-lang-btn]");if(b){o=b.dataset.vtLangBtn,e(),n("ViewerLangMode",o);return}let L=u.target.closest("[data-vt-logo-remove], [data-vt-logo-publish]");if(L){if(D)return;let H=L.hasAttribute("data-vt-logo-publish");if(!H&&y.logo){y.logo=null,$.querySelector("[data-vt-logo-input]").value="",x(),t();return}D=!0,a();try{let G={method:H?"POST":"DELETE"};if(H){let[K,j]=y.logo.split(","),W=K.slice(5,K.indexOf(";")),ie=Uint8Array.from(atob(j),se=>se.charCodeAt(0));G.body=new FormData,G.body.append("logo",new Blob([ie],{type:W}),"logo")}let I=await window.csrfFetch("/admin/logo",G),M=await I.json();if(!I.ok)throw new Error(M.error||ServerI18n.t("updateFailed"));w=H?"/admin/logo?v="+Date.now():null,window.DANMU_CONFIG.hasEventLogo=H,y.logo=null,$.querySelector("[data-vt-logo-input]").value="",x(),window.showToast(ServerI18n.t(H?"eventLogoPublished":"viewerThemeLogoRemoved"))}catch(G){window.showToast(G.message||ServerI18n.t("updateFailed"),!1)}finally{D=!1,t()}return}let O=u.target.closest("[data-vt-device-btn]");if(O){$.querySelectorAll("[data-vt-device-btn]").forEach(H=>H.classList.toggle("is-active",H===O)),$.querySelector("[data-vt-frame]").dataset.device=O.dataset.vtDeviceBtn;return}let Y=u.target.closest("[data-vt-action]");Y&&Y.dataset.vtAction==="reset"&&(y={...f[0],logo:null},k="default",x(),t())}),t()}document.addEventListener("click",function($){let y=$.target.closest("[data-vt-jump]");if(!y)return;let w=y.dataset.vtJump;if(w){$.preventDefault();try{location.hash="#/"+w}catch{}}});function F(){let $=document.getElementById("settings-grid");if(!$||document.getElementById(c))return;$.insertAdjacentHTML("beforeend",T());let y=document.getElementById(c);y&&R(y)}document.addEventListener("admin-route-mount",({detail:$})=>{$.route==="viewer"&&F()})})()});var Ot=we(()=>{(function(){"use strict";let c="sec-system-overview";function h(){return`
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
          ${[{id:"uptime",label:ServerI18n.t("sohMetricUptime")},{id:"conn",label:ServerI18n.t("sohMetricConnected")},{id:"ram",label:ServerI18n.t("sohMetricMemory")},{id:"ver",label:ServerI18n.t("sohMetricVersion")}].map(F=>`
            <div class="admin-soh-kpi" data-m="${F.id}">
              <div class="admin-soh-kpi__label">${F.label}</div>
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
      </div>`}function f(F){let $=Math.floor(F/86400),y=Math.floor(F%86400/3600),w=Math.floor(F%3600/60);return $>0?`${$}d ${String(y).padStart(2,"0")}h ${String(w).padStart(2,"0")}m`:y>0?`${y}h ${String(w).padStart(2,"0")}m`:`${w}m ${String(F%60).padStart(2,"0")}s`}function T(F,$,y){let w=document.querySelector(`[data-m="${F}"]`);if(!w)return;let D=w.querySelector("[data-m-v]");D&&(D.textContent=$);let k=w.querySelector("[data-m-sub]");k&&(k.textContent=y||"")}function B(F){let $=document.querySelector("[data-soh-banner-dot]"),y=document.querySelector("[data-soh-banner-title]"),w=document.querySelector("[data-soh-chip]"),k=!(F.queue_size!=null&&F.queue_capacity!=null&&F.queue_size>=F.queue_capacity);w&&w.classList.toggle("is-warn",!k),$&&$.classList.toggle("is-warn",!k),y&&(y.textContent=k?ServerI18n.t("sohAllHealthy"):ServerI18n.t("sohOneUnhealthy"))}function A(){(async()=>{try{let y=await window.csrfFetch("/admin/metrics");if(!y.ok)return;let w=await y.json(),D=r=>Array.isArray(r)&&r.length?r[r.length-1]:null,k=w.server_started_at?Math.max(0,Math.floor(Date.now()/1e3-w.server_started_at)):0;T("uptime",k>0?f(k):"\u2014","");let x=null;try{let r=await fetch("/admin/audience/stats",{credentials:"same-origin"});r.ok&&(x=(await r.json()).total_live)}catch{}let P=w.ws_clients??0;T("conn",String(P+(x||0)),x==null?ServerI18n.t("sohConnOverlaysOnly",{n:P}):ServerI18n.t("sohConnBreakdown",{overlays:P,viewers:x}));let U=D(w.mem_series||[]),_=w.mem_total_mb?(w.mem_total_mb/1024).toFixed(0):null;T("ram",U!=null?`${Number(U).toFixed(0)}%`:"\u2014",_?ServerI18n.t("sohMemorySub",{total:_}):"");let p=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"?";T("ver",`v${p}`,ServerI18n.t("sohVersionSub")),B(w)}catch{}})();let F=document.getElementById(c);if(!F)return;let $=()=>{let y=window.AdminThemeSwitcher&&window.AdminThemeSwitcher.getMode()||"auto";F.querySelectorAll("[data-soh-mode]").forEach(w=>{let D=w.dataset.sohMode===y;w.classList.toggle("is-active",D),w.setAttribute("aria-pressed",D?"true":"false")})};$(),document.addEventListener("admin:theme-mode",$),F.addEventListener("click",function(y){let w=y.target.closest("[data-soh-mode]");if(w){window.AdminThemeSwitcher&&window.AdminThemeSwitcher.setMode(w.dataset.sohMode),$();return}let D=y.target.closest("[data-soh-action]");if(!(!D||D.disabled)){if(D.dataset.sohAction==="copy-url"){let k=document.getElementById("sysoPublicUrl")?.textContent||"";window.AdminUtils.copyText(k);return}if(D.dataset.sohAction==="show-qr"){let k=F.querySelector("[data-soh-qr]");if(!k)return;if(!k.hidden){k.hidden=!0;return}fetch("/admin/qr/public",{credentials:"same-origin"}).then(x=>x.ok?x.json():Promise.reject(x)).then(x=>{N(F,x),k.innerHTML=x.svg,k.hidden=!1}).catch(()=>window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1))}}}),E(F)}function N(F,$){let y=F.querySelector("#sysoPublicUrl"),w=F.querySelector("[data-soh-urlwarn]");y&&$&&$.url&&(y.textContent=$.url),w&&(w.hidden=!($&&$.source==="unavailable"),w.textContent=$&&$.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:$.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}function E(F){fetch("/admin/qr/public",{credentials:"same-origin"}).then($=>$.ok?$.json():null).then($=>{$&&N(F,$)}).catch(()=>{})}function R(){let F=document.getElementById("settings-grid");!F||document.getElementById(c)||(F.insertAdjacentHTML("beforeend",h()),window.ServerI18n.bindLanguageSelector(),A())}document.addEventListener("admin-route-applied",({detail:F})=>{F.route==="system"&&F.leaf==="overview"&&R()})})()});var qt=we(()=>{(function(){"use strict";let c="sec-polls",h=window.AdminUtils&&window.AdminUtils.escapeHtml||function(A){return String(A).replace(/[&<>"']/g,function(N){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[N]})};function f(){return`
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
  `}function T(){let A=document.getElementById("sec-polls");if(!A)return;let N=A.querySelector("[data-poll-queue]"),E=A.querySelector("[data-poll-editor]"),R=A.querySelector("[data-poll-view-builder]"),F=A.querySelector("[data-poll-view-live]"),$=A.querySelector("[data-poll-view-results]"),y="danmu.adminPollQueue.v2";function w(){return"q_"+Math.random().toString(36).slice(2,8)}function D(){return"o_"+Math.random().toString(36).slice(2,6)}function k(Q){return{id:D(),label:""}}function x(){return{id:w(),text:"",timer:90,image_url:"",server_q_id:"",options:[k("A"),k("B")]}}let P=null,U="builder",_=null,p=0,r=!1,v="danmu.poll.autoAdvance";function s(Q){r=Q;try{Q?sessionStorage.setItem(v,e.pollId):sessionStorage.removeItem(v)}catch{}}let a=!1,i=null,l=[];try{let Q=localStorage.getItem(y);if(Q){let te=JSON.parse(Q);Array.isArray(te)?l=te:te&&Array.isArray(te.queue)&&(l=te.queue)}}catch{}(!Array.isArray(l)||l.length===0)&&(l=[x()]),l.forEach(Q=>{typeof Q.image_url!="string"&&(Q.image_url=""),typeof Q.server_q_id!="string"&&(Q.server_q_id="")});let d=l[0].id,m="manual",g=null,o=null,e={pollId:"",active:!1,currentIndex:-1,statusTimer:null};function n(){try{localStorage.setItem(y,JSON.stringify({queue:l,activeId:d,mode:m}))}catch{}}function t(Q){return l.find(te=>te.id===Q)}function u(Q,te){let le=t(Q);le&&Object.assign(le,te)}function S(Q,te,le){let ce=Q.slice(),[re]=ce.splice(te,1);return ce.splice(le,0,re),ce}function C(){N.innerHTML="",l.forEach((Q,te)=>{let le=document.createElement("div");le.className="admin-poll-qrow",Q.id===d&&le.classList.add("is-active");let ce=e.active&&e.currentIndex===te;ce&&le.classList.add("is-running"),le.dataset.qid=Q.id,le.draggable=!0;let re=!!Q.image_url;le.innerHTML=`
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">\u22EE\u22EE</span>
            <span class="idx">${te+1}</span>
            <div class="info">
              <div class="text">${h(Q.text||ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount",{n:Q.options.length})} \xB7 ${Q.timer===0?ServerI18n.t("pollBuilderNoTimeLimit"):Q.timer+"s"} \xB7 ${re?ServerI18n.t("pollBuilderHasImage"):ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${ce?'<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">\u25CF '+ServerI18n.t("uiLive")+"</span>":Q.id===d?`<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>`:""}
          `,N.appendChild(le)})}function b(){let Q=t(d)||l[0];if(!Q){E.innerHTML="";return}let te=l.indexOf(Q);E.innerHTML=`
          <div class="admin-poll-edit-head">
            <span class="idx">${te+1}</span>
            <div class="head-info">
              <span class="title">${ServerI18n.t("pollBuilderEditQuestionTitle",{n:te+1})}</span>
            </div>
            <span class="progress">Q${te+1} / ${l.length}</span>
          </div>

          <div class="admin-poll-field-label">${ServerI18n.t("pollQuestion")}</div>
          <input type="text" class="admin-poll-q-text" data-ed-text value="${h(Q.text||"")}" placeholder="${ServerI18n.t("pollBuilderQuestionPlaceholder")}" maxlength="200" />

          <div class="admin-poll-field-label">${ServerI18n.t("pollBuilderFieldQuestionImage")}</div>
          <div class="admin-poll-q-image">
            ${Q.image_url?`
              <img class="admin-poll-q-image-thumb" src="${h(Q.image_url)}" alt="" />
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
                <input type="text" data-ed-opt-text="${le.id}" value="${h(le.label||"")}" placeholder="${ServerI18n.t("pollBuilderOptionPlaceholder",{letter:String.fromCharCode(65+ce)})}" maxlength="100" />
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
        `}function L(){P&&P.active?U="live":_?U="results":U="builder",A.dataset.pollView=U;let Q=A.querySelector("#pollStatusDisplay");Q&&(Q.hidden=U!=="builder"),R.hidden=U!=="builder",F.hidden=U!=="live",$.hidden=U!=="results",C(),b(),ie(),U==="live"?I():U==="results"&&K(),U==="live"?O():Y()}function O(){i||(i=setInterval(()=>{U!=="live"||!P||!P.active||M()},1e3))}function Y(){i&&(clearInterval(i),i=null)}function H(Q,te){if(!Q||!Q.time_limit_seconds)return null;if(!te)return Q.time_limit_seconds;let le=Date.now()/1e3-te;return Math.max(0,Math.ceil(Q.time_limit_seconds-Math.max(0,le)))}function G(Q){if(Q==null)return"\u221E";let te=String(Math.floor(Q/60)).padStart(2,"0"),le=String(Q%60).padStart(2,"0");return`${te}:${le}`}function I(){if(!P||!P.questions||P.questions.length===0){F.innerHTML="";return}let Q=P.current_index>=0?P.current_index:0,te=P.questions.length,le=P.questions[Q],ce=H(le,P.question_started_at??P.started_at),re=le.time_limit_seconds||0,pe=re>0&&ce!=null?Math.max(0,Math.min(1,ce/re)):1,ve=re>0&&ce!=null&&ce<=Math.max(5,re*.15),Ie=le.options.reduce((oe,z)=>oe+(z.count||0),0),Ae=[...le.options].sort((oe,z)=>(z.count||0)-(oe.count||0)),Me=Ae[0]?Ae[0].count:0,De=P.questions[Q+1],Be=110,Ce=Be/2-6,X=2*Math.PI*Ce,ee=X*pe;F.innerHTML=`
          <div class="admin-polls-live-grid">
            <!-- LEFT \xB7 big HUD -->
            <div class="admin-polls-live-card">
              <div class="admin-polls-live-strip">
                <span class="admin-polls-live-chip">
                  <span class="dot"></span>${ServerI18n.t("uiLive")} \xB7 #${h((P.poll_id||"").slice(-6))}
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
                <div class="text">${h(le.text||"")}</div>
              </div>

              <div class="admin-polls-live-bars">
                ${Ae.map(oe=>{let z=Ie>0?oe.count/Ie*100:0,Z=(oe.count||0)>0&&oe.count===Me;return`
                    <div class="admin-polls-live-bar ${Z?"is-leader":""}">
                      <div class="row">
                        <span class="tag">${h(oe.key)}</span>
                        <span class="lbl">${h(oe.text||"")}</span>
                        ${Z?`<span class="lead">${ServerI18n.t("pollBuilderLeadingBadge")}</span>`:""}
                        <span class="pct">${z.toFixed(0)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:oe.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${z.toFixed(1)}%"></div></div>
                    </div>
                  `}).join("")}
              </div>

              <div class="admin-polls-live-foot">
                <span class="meta">${ServerI18n.t("pollBuilderTotalVotesLabel",{total:`<strong data-live-total>${Ie}</strong>`})}</span>
                ${De?`<span class="sep"></span><span class="meta">${ServerI18n.t("pollBuilderNextQuestionLabel",{text:`<em>${h(De.text||"")}</em>`})}</span>`:""}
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
                  ${P.questions.map((oe,z)=>{let Z=z<Q?"done":z===Q?"active":"queued";return`
                      <div class="admin-polls-live-qmini is-${Z}">
                        <span class="idx">${Z==="done"?"\u2713":z+1}</span>
                        <span class="t">${h(oe.text||ServerI18n.t("pollBuilderEmptyShort"))}</span>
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
                  <button type="button" role="switch" aria-checked="${r}"
                    class="admin-polls-live-toggle ${r?"is-on":""}" data-live-toggle="autoAdvance">
                    <span class="lbl">${ServerI18n.t("pollBuilderAutoAdvanceDesc")}</span>
                    <span class="sw"><span class="knob"></span></span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        `}function M(){if(!P||!P.active)return;let Q=P.current_index>=0?P.current_index:0,te=P.questions[Q];if(!te)return;let le=H(te,P.question_started_at??P.started_at),ce=te.time_limit_seconds||0,re=F.querySelector("[data-live-mmss]"),pe=F.querySelector("[data-live-ring]");if(re&&(re.textContent=le==null?ServerI18n.t("pollBuilderNoTimeLimit"):G(le),re.classList.toggle("is-low",ce>0&&le!=null&&le<=Math.max(5,ce*.15))),pe&&ce>0&&le!=null){let ve=+pe.getAttribute("r"),Ie=2*Math.PI*ve,Ae=Math.max(0,Math.min(1,le/ce));pe.setAttribute("stroke-dasharray",`${Ie*Ae} ${Ie}`);let Me=le<=Math.max(5,ce*.15);pe.setAttribute("stroke",Me?"var(--hud-crimson)":"var(--color-primary)")}r&&ce>0&&le===0&&(Q>=P.questions.length-1?$e():be())}function K(){let Q=_;if(!Q||!Q.questions||Q.questions.length===0){$.innerHTML="";return}let te=Q.questions.length,le=Math.max(0,Math.min(p,te-1)),ce=Q.questions[le],re=ce.options.reduce((ee,oe)=>ee+(oe.count||0),0),pe=[...ce.options].sort((ee,oe)=>(oe.count||0)-(ee.count||0)),ve=pe[0]||{key:"-",text:"\u2014",count:0},Ie=pe.filter(ee=>ee.count>0&&ee.count===ve.count),Ae=pe[1],Me=re>0?ve.count/re*100:0,De=Ae?Math.max(0,ve.count-Ae.count):ve.count,Be=Q.started_at||0,Ce=Q.ended_at||Date.now()/1e3,X=Math.max(0,Math.round(Ce-Be));$.innerHTML=`
          <div class="admin-polls-results-grid">
            <div class="admin-polls-results-main">
              <!-- Tabs for per-question pagination -->
              ${te>1?`
                <div class="admin-polls-results-tabs" role="group">
                  ${Q.questions.map((ee,oe)=>`
                    <button type="button" aria-pressed="${oe===le}" class="${oe===le?"is-active":""}" data-results-tab="${oe}">
                      Q${oe+1}<span class="t">${h((ee.text||"").slice(0,24))}</span>
                    </button>
                  `).join("")}
                </div>`:""}

              <div class="admin-polls-results-head">
                <div class="meta">
                  <span class="admin-ui-chip admin-poll-result-state">${ServerI18n.t("pollStateEnded")}</span>
                  <span>Q${le+1}/${te} \xB7 ${ServerI18n.t("pollBuilderResultsMetaLine",{dur:G(X),n:re})}</span>
                </div>
                <div class="text">${h(ce.text||"")}</div>
              </div>

              <div class="admin-polls-results-winner">
                ${Ie.length===1?`<div class="badge">${h(ve.key)}</div>
                <div class="info">
                  <div class="lbl">${h(ve.text||"\u2014")}</div>
                  <div class="sub">${ServerI18n.t("pollBuilderVoteCount",{n:ve.count})} \xB7 ${Me.toFixed(1)}% ${Ae?ServerI18n.t("pollBuilderLeadOverRunnerUp",{lead:De}):""}</div>
                </div>
                <div class="pct">${Me.toFixed(0)}<span>%</span></div>`:`
                <div class="info">
                  <div class="lbl">${ServerI18n.t(Ie.length?"pollResultsTie":"pollResultsEmpty")}</div>
                  ${Ie.length?`<div class="sub">${Ie.map(ee=>h(ee.key)).join(" \xB7 ")}</div>`:""}
                </div>`}
              </div>

              <div class="admin-polls-results-list">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderFullResultsTitle")}</span>
                  <span class="poll-caption">${ServerI18n.t("uiResults")} \xB7 ${ServerI18n.t("pollBuilderVoteCount",{n:re})}</span>
                </div>
                ${pe.map(ee=>{let oe=re>0?ee.count/re*100:0,z=Ie.includes(ee),Z=pe.findIndex(ae=>ae.count===ee.count)+1;return`
                    <div class="admin-polls-results-bar ${z?"is-winner":""}">
                      <div class="row">
                        <span class="rank">${re?"#"+Z:"\u2014"}</span>
                        <span class="tag">${h(ee.key)}</span>
                        <span class="lbl">${h(ee.text||"")}</span>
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
        `}function j(Q){let te=[["question_index","question","option_key","option_text","count","percentage"]];return Q.questions.forEach((le,ce)=>{let re=le.options.reduce((pe,ve)=>pe+(ve.count||0),0);le.options.forEach(pe=>{let ve=re>0?(pe.count/re*100).toFixed(1):"0";te.push([ce+1,le.text,pe.key,pe.text,pe.count,ve])})}),te.map(le=>le.map(window.AdminUtils.csvCell).join(",")).join(`
`)}function W(Q,te,le){let ce=new Blob([le],{type:te}),re=document.createElement("a");re.href=URL.createObjectURL(ce),re.download=Q,document.body.appendChild(re),re.click(),setTimeout(()=>{URL.revokeObjectURL(re.href),re.remove()},0)}A.addEventListener("click",Q=>{let te=Q.target.closest("[data-live-action]");if(te){let pe=te.dataset.liveAction;pe==="advance"?be():pe==="end"?$e():pe==="pause"&&(s(!1),I());return}let le=Q.target.closest("[data-live-toggle]");if(le){s(!r),le.classList.toggle("is-on",r),le.setAttribute("aria-checked",String(r));return}let ce=Q.target.closest("[data-results-tab]");if(ce){p=+ce.dataset.resultsTab||0,K(),$.querySelector(`[data-results-tab="${p}"]`)?.focus({preventScroll:!0});return}let re=Q.target.closest("[data-results-action]");if(re){let pe=re.dataset.resultsAction,ve=_;if(!ve)return;if(pe==="copy"){let Ie=ve.questions.map((Ae,Me)=>{let De=Ae.options.reduce((Ce,X)=>Ce+(X.count||0),0),Be=Ae.options.map(Ce=>{let X=De>0?(Ce.count/De*100).toFixed(1):"0.0";return`  ${Ce.key}. ${Ce.text} \u2014 ${ServerI18n.t("pollBuilderVoteCount",{n:Ce.count})} (${X}%)`});return`Q${Me+1}: ${Ae.text}
${Be.join(`
`)}`}).join(`

`);window.AdminUtils.copyText(Ie,ServerI18n.t("pollBuilderToastResultsCopied"))}else pe==="csv"?W(`poll_${(ve.poll_id||"results").slice(-8)}.csv`,"text/csv;charset=utf-8",j(ve)):pe==="json"?W(`poll_${(ve.poll_id||"results").slice(-8)}.json`,"application/json",JSON.stringify(ve,null,2)):pe==="reset"&&(_=null,p=0,L());return}}),N.addEventListener("dragstart",Q=>{let te=Q.target.closest(".admin-poll-qrow");te&&(g=te.dataset.qid,te.classList.add("is-dragging"))}),N.addEventListener("dragend",Q=>{let te=Q.target.closest(".admin-poll-qrow");te&&te.classList.remove("is-dragging"),g=null,N.querySelectorAll(".is-drag-over").forEach(le=>le.classList.remove("is-drag-over"))}),N.addEventListener("dragover",Q=>{Q.preventDefault();let te=Q.target.closest(".admin-poll-qrow");!te||!g||te.dataset.qid===g||(N.querySelectorAll(".is-drag-over").forEach(le=>le.classList.remove("is-drag-over")),te.classList.add("is-drag-over"))}),N.addEventListener("drop",Q=>{Q.preventDefault();let te=Q.target.closest(".admin-poll-qrow");if(!te||!g)return;let le=l.findIndex(re=>re.id===g),ce=l.findIndex(re=>re.id===te.dataset.qid);le<0||ce<0||le===ce||(l=S(l,le,ce),n(),L())}),N.addEventListener("click",Q=>{let te=Q.target.closest(".admin-poll-qrow");te&&(d=te.dataset.qid,n(),L())}),E.addEventListener("input",Q=>{let te=t(d);if(te){if(Q.target.matches("[data-ed-text]")){te.text=Q.target.value,n(),C();return}if(Q.target.matches("[data-ed-opt-text]")){let le=Q.target.dataset.edOptText,ce=te.options.find(re=>re.id===le);ce&&(ce.label=Q.target.value,n(),C())}}}),E.addEventListener("change",Q=>{let te=t(d);te&&Q.target.matches("[data-ed-timer]")&&(te.timer=+Q.target.value,n(),C())}),E.addEventListener("click",async Q=>{let te=t(d);if(!te)return;let le=Q.target.closest("[data-ed-opt-remove]");if(le){let re=le.dataset.edOptRemove;te.options.length>2&&(te.options=te.options.filter(pe=>pe.id!==re),n(),b(),C());return}if(Q.target.closest("[data-ed-opt-add]")){te.options.length<6&&(te.options.push(k()),n(),b(),C());return}let ce=Q.target.closest("[data-ed-action]");if(ce)if(ce.dataset.edAction==="remove-q"){if(l.length>1&&await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("pollBuilderRemoveQConfirmTitle"),subtitle:ServerI18n.t("cfmSubRemoveQuestion"),severity:"warn",body:ServerI18n.t("pollBuilderRemoveQConfirmBody"),confirmLabel:ServerI18n.t("pollBuilderRemoveQConfirmTitle")})){let pe=l.findIndex(ve=>ve.id===d);l=l.filter(ve=>ve.id!==d),d=l[Math.min(pe,l.length-1)].id,n(),L()}}else if(ce.dataset.edAction==="upload-q-image"){let re=E.querySelector("[data-ed-q-image-input]");re&&re.click()}else ce.dataset.edAction==="remove-q-image"&&(te.image_url="",n(),b(),C())}),E.addEventListener("change",async Q=>{if(!Q.target.matches("[data-ed-q-image-input]"))return;let te=Q.target.files&&Q.target.files[0];if(!te)return;let le=t(d);if(!le)return;if(!e.pollId){showToast&&showToast(ServerI18n.t("pollBuilderToastNeedSession"),!1),Q.target.value="";return}if(!le.server_q_id){showToast&&showToast(ServerI18n.t("pollBuilderToastNotSynced"),!1),Q.target.value="";return}if(te.size>2*1024*1024){showToast&&showToast(ServerI18n.t("pollBuilderToastImageTooLarge"),!1),Q.target.value="";return}let ce=new FormData;ce.append("file",te);try{let re=await csrfFetch(`/admin/poll/${encodeURIComponent(e.pollId)}/upload-image/${encodeURIComponent(le.server_q_id)}`,{method:"POST",body:ce}),pe=await re.json().catch(()=>({}));if(!re.ok)throw new Error(pe.error||"upload failed");le.image_url=pe.image_url,n(),b(),C(),showToast&&showToast(ServerI18n.t("pollBuilderToastImageUploaded"),!0)}catch(re){showToast&&showToast(String(re.message||re),!1)}finally{Q.target.value=""}}),E.addEventListener("dragstart",Q=>{let te=Q.target.closest(".admin-poll-opt");te&&(o=te.dataset.oid,te.classList.add("is-dragging"))}),E.addEventListener("dragend",Q=>{E.querySelectorAll(".is-dragging, .is-drag-over").forEach(te=>te.classList.remove("is-dragging","is-drag-over")),o=null}),E.addEventListener("dragover",Q=>{let te=Q.target.closest(".admin-poll-opt");!te||!o||te.dataset.oid===o||(Q.preventDefault(),E.querySelectorAll(".is-drag-over").forEach(le=>le.classList.remove("is-drag-over")),te.classList.add("is-drag-over"))}),E.addEventListener("drop",Q=>{Q.preventDefault();let te=Q.target.closest(".admin-poll-opt"),le=t(d);if(!te||!o||!le)return;let ce=le.options.findIndex(pe=>pe.id===o),re=le.options.findIndex(pe=>pe.id===te.dataset.oid);ce<0||re<0||ce===re||(le.options=S(le.options,ce,re),n(),b())}),A.addEventListener("click",Q=>{if(Q.target.closest("[data-poll-action='add']")){let pe=x();l.push(pe),d=pe.id,n(),L();return}let le=Q.target.closest("[data-poll-template]");if(le){let pe=x(),ve=le.dataset.pollTemplate,Ie=["A","B","C","D","E"],Ae=Me=>Me.map((De,Be)=>{let Ce=k(Ie[Be]);return Ce.label=De,Ce});ve==="yesno"?(pe.text="",pe.options=Ae([ServerI18n.t("pollTemplateYes"),ServerI18n.t("pollTemplateNo")])):ve==="stars"?(pe.timer=60,pe.options=Ae(["1","2","3","4","5"])):ve==="four"&&(pe.options=Ae(["","","",""])),l.push(pe),d=pe.id,n(),L();return}let ce=Q.target.closest("[data-poll-mode]");ce&&(m=ce.dataset.pollMode,A.querySelectorAll("[data-poll-mode]").forEach(pe=>pe.classList.toggle("is-active",pe===ce)),n());let re=Q.target.closest("[data-poll-session-action]");if(re){let pe=re.dataset.pollSessionAction;pe==="start"?ge():pe==="advance"?be():pe==="end"&&$e()}});function ie(){let Q=A.querySelector("[data-poll-session]");if(!Q)return;let te=Q.querySelector("[data-poll-session-status]"),le=Q.querySelector("[data-poll-session-action='start']"),ce=Q.querySelector("[data-poll-session-action='advance']"),re=Q.querySelector("[data-poll-session-action='end']");if(!e.pollId||!e.active){te.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`,le.hidden=!1,ce.hidden=!0,re.hidden=!0;return}let pe=P?.questions.length??l.length,ve=e.currentIndex+1,Ie=e.currentIndex>=pe-1;te.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${ve} / ${pe}</span>`,le.hidden=!0,ce.hidden=Ie,re.hidden=!1}function se(Q,te){e.pollId=Q.poll_id,e.active=!0,e.currentIndex=Q.current_index,P=Q,_=null,s(te),L(),Le()}A.addEventListener("admin-poll-active",({detail:Q})=>{if(a||e.active||_||!Q.poll_id||!Q.questions?.[Q.current_index])return;let te=!1;try{te=sessionStorage.getItem(v)===Q.poll_id}catch{}se(Q,te)});function de(Q){return csrfFetch("/admin/poll/"+Q,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:e.pollId})})}async function ge(){if(!a){a=!0;try{let Q=l.map((ve,Ie)=>{let Ae=(ve.text||"").trim(),Me=ve.options.map(De=>(De.label||"").trim()).filter(Boolean);if(!Ae)throw new Error(ServerI18n.t("pollBuilderErrMissingText",{n:Ie+1}));if(Me.length<2)throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions",{n:Ie+1}));return{text:Ae,options:Me,time_limit_seconds:ve.timer&&ve.timer>0?ve.timer:null}});if(!Q.length)throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));let te=(()=>{let ve=l.map(Ie=>Number(Ie.timer)||0).filter(Ie=>Ie>0);return ve.length?Math.round(ve.reduce((Ie,Ae)=>Ie+Ae,0)/ve.length):null})(),le=await csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questions:Q,mode:m||"manual",default_duration_s:te})}),ce=await le.json().catch(()=>({}));if(!le.ok)throw new Error(ce.error||ServerI18n.t("pollBuilderErrCreateFailed"));e.pollId=ce.poll_id,(ce.questions||[]).forEach((ve,Ie)=>{l[Ie]&&(l[Ie].server_q_id=ve.id)}),n();let re=await de("start"),pe=await re.json().catch(()=>({}));if(!re.ok)throw new Error(pe.error||ServerI18n.t("pollBuilderErrStartFailed"));se(pe,pe.mode==="auto"),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionStarted"),!0)}catch(Q){showToast&&showToast(String(Q.message||Q),!1)}finally{a=!1}}}async function be(){if(!a){a=!0;try{let Q=await de("advance"),te=await Q.json().catch(()=>({}));if(!Q.ok)throw new Error(te.error||ServerI18n.t("pollBuilderErrAdvanceFailed"));e.currentIndex=te.current_index,e.active=!!te.active,P=te,L(),showToast&&showToast(ServerI18n.t("pollBuilderToastAdvanced",{n:e.currentIndex+1}),!0)}catch(Q){showToast&&showToast(String(Q.message||Q),!1)}finally{a=!1}}}async function $e(){if(!a){a=!0;try{let Q=await de("end"),te=await Q.json();if(!Q.ok)throw new Error(te.error||ServerI18n.t("pollBuilderErrEndFailed"));te.questions&&(_=te,p=Math.max(0,te.current_index??0)),s(!1),e.active=!1,e.pollId="",e.currentIndex=-1,P=null,e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),L(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionEnded"),!0)}catch(Q){showToast&&showToast(String(Q.message||Q),!1)}finally{a=!1}}}function Le(){e.statusTimer&&clearInterval(e.statusTimer),e.statusTimer=setInterval(async()=>{if(e.pollId)try{let Q=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!Q.ok)return;let te=await Q.json();if(!e.active||a)return;if(te.state==="idle"){clearInterval(e.statusTimer),e.statusTimer=null,s(!1),e.active=!1,e.pollId="",e.currentIndex=-1,P=null,L();return}if(te.poll_id!==e.pollId||te.current_index<e.currentIndex)return;e.active=!!te.active,e.currentIndex=te.current_index??-1;let le=P,ce=!!le?.active;if(P=te,te.active||(s(!1),clearInterval(e.statusTimer),e.statusTimer=null,ce&&te.questions&&!_&&(_=te,p=te.current_index>=0?te.current_index:0),P=null),U==="live"&&te.active){if(le?.current_index===te.current_index&&le?.total_votes===te.total_votes)return;let re=F.contains(document.activeElement)?document.activeElement:null;I(),re?.dataset.liveToggle&&F.querySelector("[data-live-toggle]")?.focus({preventScroll:!0}),re?.dataset.liveAction&&F.querySelector(`[data-live-action="${re.dataset.liveAction}"]`)?.focus({preventScroll:!0})}else L()}catch{}},2e3)}window.addEventListener("beforeunload",()=>{e.statusTimer&&(clearInterval(e.statusTimer),e.statusTimer=null),Y()}),L(),document.dispatchEvent(new Event("admin-poll-ready"))}function B(){let A=document.getElementById("settings-grid");!A||document.getElementById(c)||(A.insertAdjacentHTML("beforeend",f()),document.getElementById(c)&&T())}document.addEventListener("admin-panel-rendered",B),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&B()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),B()})})()});var Ht=we(()=>{(function(){"use strict";let T="sec-live-feed",B={slido:"Slido",discord:"Discord",obs:"OBS",bookmarklet:"Bookmarklet"},A=[],N=[],E=!1,R="",F="all",$=0,y=0,w=null,D=null,k=null;function x(z){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(z):String(z??"").replace(/[&<>"']/g,function(Z){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[Z]})}function P(z,Z){return z?z.length>Z?z.slice(0,Z)+"\u2026":z:""}function U(z){let Z=new Date(z),ae=fe=>String(fe).padStart(2,"0");return`${ae(Z.getHours())}:${ae(Z.getMinutes())}:${ae(Z.getSeconds())}`}function _(z){if(!R)return!0;let Z=R.toLowerCase(),ae=z.data;return ae.text&&ae.text.toLowerCase().includes(Z)||ae.nickname&&ae.nickname.toLowerCase().includes(Z)||ae.fingerprint&&ae.fingerprint.toLowerCase().includes(Z)||ae.layout&&ae.layout.toLowerCase().includes(Z)}function p(z){return F==="muted"?!!z.muted:!0}function r(){F="all",document.querySelectorAll(".admin-live-feed-tab").forEach(z=>z.classList.toggle("is-active",z.dataset.tab==="all"))}function v(){R="",k&&(k.value=""),r()}function s(z,Z){if(window.AdminEmpty&&typeof window.AdminEmpty.renderCustom=="function"){let fe;return z==="paused"?fe=window.AdminEmpty.renderCustom({icon:"\u23F8",title:ServerI18n.t("lfPausedTitle"),desc:Z||ServerI18n.t("lfPausedDesc"),accent:"var(--color-ink-warning)"}):z==="no-result"?fe=window.AdminEmpty.renderCustom({icon:"\u25CB",title:ServerI18n.t("lfNoMatchTitle"),desc:Z||ServerI18n.t("lfNoMatchDesc")}):fe=window.AdminEmpty.render("messages"),fe.classList.add("admin-proto-placeholder-box","admin-live-feed-empty-placeholder"),fe.setAttribute("data-empty-kind","live-feed"),fe}let ae=document.createElement("div");return ae.className="admin-proto-placeholder-box admin-live-feed-empty-placeholder",ae.setAttribute("data-empty-kind","live-feed"),ae.innerHTML=`<div class="admin-proto-placeholder-title">${x(z)}</div><div class="admin-proto-placeholder-body">${x(Z||"")}</div>`,ae}function a(z){let Z=z.data,ae=document.createElement("div");ae.className="admin-live-feed-row"+(z.muted?" is-muted":""),ae.dataset.id=z.id,ae.tabIndex=-1;let fe=document.createElement("span");fe.className="admin-live-feed-time",fe.textContent=U(z.ts),ae.appendChild(fe);let Te=[B[Z.integration]];Z.layout&&Z.layout.toLowerCase()!=="scroll"&&Te.push(Z.layout);let Pe=Te.filter(Boolean).join(" \xB7 ");if(Pe){let xe=document.createElement("span");xe.className="admin-ui-chip admin-live-feed-tag",xe.textContent=Pe,ae.appendChild(xe)}let qe=document.createElement("span");qe.className="admin-live-feed-text",qe.textContent=P(Z.text||"",80),qe.title=Z.text||"",ae.appendChild(qe);let Ke=document.createElement("span");Ke.className="admin-live-feed-identity",window.AdminIdentity&&Ke.appendChild(AdminIdentity.render({nickname:Z.nickname||"",fp:"",onNicknameClick:function(xe){!xe||!k||(k.value=xe,k.dispatchEvent(new Event("input",{bubbles:!0})),k.focus())}})),ae.appendChild(Ke);let Ne=document.createElement("span");if(Ne.className="admin-live-feed-actions is-hover-reveal",Z.message_id){let xe=document.createElement("button");xe.type="button",xe.className="admin-ui-chip admin-live-feed-action",xe.textContent=ServerI18n.t("lfRecallBtn"),xe.title=ServerI18n.t("lfRecallTitle"),xe.addEventListener("click",je=>{je.stopPropagation(),l(z)}),Ne.appendChild(xe)}let Re=document.createElement("button");if(Re.type="button",Re.className="admin-ui-chip is-danger admin-live-feed-action",Re.textContent=ServerI18n.t("blockKeywordBtn"),Re.title=ServerI18n.t("blockKeywordTitle"),Re.addEventListener("click",xe=>{xe.stopPropagation(),d("keyword",Z.text,z.id)}),Ne.appendChild(Re),Z.fingerprint){let xe=document.createElement("button");xe.type="button",xe.className="admin-ui-chip is-warn admin-live-feed-action",xe.textContent=ServerI18n.t("blockFpBtn"),xe.title=ServerI18n.t("blockFpTitle").replace("{fp}",Z.fingerprint),xe.addEventListener("click",je=>{je.stopPropagation(),d("fingerprint",Z.fingerprint,z.id)}),Ne.appendChild(xe)}return ae.appendChild(Ne),ae.classList.add("is-clickable"),ae.addEventListener("click",xe=>{xe.target.closest(".admin-live-feed-actions")||i(z)}),ae.addEventListener("keydown",xe=>{xe.key!=="Enter"||xe.target.closest("button")||(xe.preventDefault(),i(z))}),ae}function i(z){window.AdminMessageDrawer&&typeof window.AdminMessageDrawer.open=="function"&&window.AdminMessageDrawer.open(z)}async function l(z){let Z=z&&z.data&&z.data.message_id;if(!Z)return;let ae=await window.AdminModeration.recall(Z);if(!ae.ok){console.error("[LiveFeed] Recall failed:",ae.error),showToast(ServerI18n.t("lfRecallFailed"),!1);return}z.recalled=!0;let fe=m(z.id);fe&&fe.classList.add("is-recalled"),showToast(ServerI18n.t("lfRecallDone"))}async function d(z,Z,ae){if(!(!Z||!await(z==="keyword"?window.AdminModeration.blockKeyword:window.AdminModeration.blockFingerprint).call(window.AdminModeration,Z))){if(ae){let Pe=A.find(qe=>qe.id===ae);Pe&&(Pe.muted=!0)}else A.forEach(Pe=>{z==="keyword"&&Pe.data.text===Z&&(Pe.muted=!0),z==="fingerprint"&&Pe.data.fingerprint===Z&&(Pe.muted=!0)});e()}}function m(z){if(!w||!z)return null;let Z=w.children;for(let ae=0;ae<Z.length;ae++)if(Z[ae].dataset&&Z[ae].dataset.id===z)return Z[ae];return null}function g(){let z=document.activeElement,Z=z&&z.closest?z.closest(".admin-live-feed-row"):null;return Z?Z.dataset.id:null}function o(z){if(!z)return;let Z=m(z);Z&&document.activeElement!==Z&&Z.focus({preventScroll:!0})}function e(){if(!w)return;let z=g(),Z=document.createDocumentFragment(),ae=A.filter(fe=>_(fe)&&p(fe));for(let fe=ae.length-1;fe>=0;fe--)Z.appendChild(a(ae[fe]));if(w.textContent="",Z.childNodes.length===0){let fe=E?s("paused"):A.length===0?s("empty"):s("no-result");w.appendChild(fe)}else w.appendChild(Z);u(),o(z)}function n(z){if(!w||!_(z)||!p(z))return null;let Z=w.querySelector("[data-empty-kind='live-feed']");Z&&Z.remove();let ae=w.scrollTop<=8,fe=a(z);if(ae)w.insertBefore(fe,w.firstChild);else{let Te=w.scrollHeight;w.insertBefore(fe,w.firstChild),w.scrollTop+=w.scrollHeight-Te,y+=1}return fe}function t(){let z=A.length-200;if(z<=0)return;A.splice(0,z).forEach(ae=>{let fe=m(ae.id);fe&&fe.remove()})}function u(){L(),O(),C()}function S(z,Z){let ae={ts:typeof Z=="number"&&Z>0?Z*1e3:Date.now(),data:z,id:z&&z.message_id?"m"+z.message_id:"e"+ ++$};if(z&&z.status==="blocked"&&(ae.muted=!0),E){N.push(ae),O(),C();return}A.push(ae),n(ae),t(),u()}function C(){let z=document.querySelector("[data-lf-jump]"),Z=document.querySelector("[data-lf-jump-n]");if(!z||!Z)return;let ae=N.length,fe=ae>0?ae:y;fe>0?(z.hidden=!1,Z.textContent=String(fe)):z.hidden=!0}function b(){E&&Y(),y=0,w&&(w.scrollTop=0),C()}function L(){let z=document.querySelector("[data-lf-state]");z&&(z.className=E?"ui-status is-warning":"ui-status is-success",z.textContent=E?ServerI18n.t("lfAutoScrollPaused"):ServerI18n.t("lfAutoScrollOn"))}function O(){let z=document.getElementById(T)||document,Z=(ae,fe)=>{let Te=z.querySelector(ae);Te&&(Te.textContent=String(fe))};Z("[data-cnt-all]",A.length),Z("[data-cnt-mut]",A.filter(ae=>ae.muted).length)}function Y(){if(E=!E,w&&w.setAttribute("aria-live",E?"off":"polite"),D&&(D.textContent=E?ServerI18n.t("resumeBtn"):ServerI18n.t("pauseBtn"),D.classList.toggle("is-primary",E),D.classList.toggle("is-ghost",!E)),E)O(),C();else{for(let z of N)A.push(z);N=[],A.length>200&&A.splice(0,A.length-200),y=0,e()}}function H(){let z=document.getElementById("settings-grid");if(!z)return!1;let Z=`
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
              placeholder="${x(ServerI18n.t("liveFeedSearchPlaceholder"))}"
              class="admin-lf-v4__search" />
            <button id="liveFeedPauseBtn" type="button" class="admin-lf-v4__pausebtn">${x(ServerI18n.t("pauseBtn"))}</button>
            <button id="liveFeedClearBtn" type="button" class="admin-lf-v4__pausebtn">${x(ServerI18n.t("clearBtn"))}</button>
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
      </div>`;return z.insertAdjacentHTML("beforeend",Z),!0}let G=!1,I=null,M=0,K=1500,j=15e3,W=null,ie=!1,se=3e4,de=null,ge=!1,be=0;function $e(){return!!(de&&window.EventSource&&de.readyState===window.EventSource.OPEN)}function Le(){$e()&&Date.now()-be<se||Q()}async function Q(){if(ie){ge=!0;return}ie=!0,be=Date.now();try{let z=await fetch("/admin/live-feed/recent?since="+encodeURIComponent(M),{credentials:"same-origin"});if(!z.ok)return;let Z=await z.json();if(Array.isArray(Z.entries)){for(let ae of Z.entries)if(!(!ae||!ae.data)){if(typeof ae.seq=="number"){if(ae.seq<=M)continue;M=ae.seq}S(ae.data,ae.ts)}}typeof Z.next_since=="number"&&Z.next_since>M&&(M=Z.next_since)}catch{}finally{ie=!1,ge&&(ge=!1,Q())}}function te(){let z=W&&!document.hidden&&window.EventSource;z&&!de?(de=new EventSource("/admin/live-feed/events"),de.onmessage=Z=>{let ae=Number(Z.data);(!Number.isFinite(ae)||ae>M)&&Q()}):!z&&de&&(de.close(),de=null)}function le(){let z=document.getElementById("admin-mobile-nav-root");return z&&getComputedStyle(z).display!=="none"}let ce=null,re=!1;function pe(){return!!document.querySelector('.admin-dash-grid[data-active-leaf="queue"]')}function ve(z){let Z=document.querySelector("[data-mn-badge='pending']");Z&&(Z.textContent!==String(z)&&(Z.textContent=String(z)),Z.toggleAttribute("hidden",z===0));let ae=document.getElementById(T);if(!ae)return;let fe=ae.querySelector("[data-cnt-q]");fe&&fe.textContent!==String(z)&&(fe.textContent=String(z));let Te=ae.querySelector("[data-lf-pending-link]");Te&&Te.classList.toggle("has-pending",z>0)}async function Ie(){if(!(re||pe()||document.hidden||!(W||le()))){re=!0;try{let z=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!z.ok)return;let Z=await z.json(),ae=Array.isArray(Z.pending)?Z.pending.length:0;pe()||ve(ae)}catch{}finally{re=!1}}}function Ae(){if(G)return;G=!0;function z(){clearInterval(I),clearInterval(ce),te()}function Z(){clearInterval(ce),!(document.hidden||!(W||le()))&&(Ie(),ce=setInterval(Ie,W?5e3:8e3))}function ae(Te=!1){z(),!document.hidden&&((W||Te)&&Q(),te(),I=setInterval(Le,W?K:j),Z())}function fe(Te){if(W===Te)return;let Pe=W===null;W=Te,ae(Pe)}document.addEventListener("admin-route-applied",({detail:Te})=>{fe(Te.route==="live")}),queueMicrotask(()=>{W===null&&fe(!0)}),document.addEventListener("visibilitychange",()=>ae()),window.matchMedia?.("(max-width: 768px)")?.addEventListener?.("change",Z),window.addEventListener("beforeunload",z)}function Me(){window.DANMU_CONFIG?.session?.logged_in&&!document.getElementById(T)&&H()&&(De(),e())}function De(){w=document.getElementById("liveFeedList"),D=document.getElementById("liveFeedPauseBtn"),k=document.getElementById("liveFeedSearch");let z=document.getElementById("liveFeedClearBtn"),Z=document.querySelectorAll(".admin-live-feed-tab");D&&D.addEventListener("click",Y),z&&z.addEventListener("click",()=>{A=[],N=[],y=0,e()});let ae=document.querySelector("[data-lf-jump-btn]");if(ae&&ae.addEventListener("click",b),w&&w.addEventListener("scroll",()=>{w.scrollTop<=8&&y>0&&(y=0,C())},{passive:!0}),Z.forEach(fe=>{fe.addEventListener("click",()=>{Z.forEach(Te=>Te.classList.remove("is-active")),fe.classList.add("is-active"),F=fe.dataset.tab||"all",e()})}),k){let fe=null;k.addEventListener("input",()=>{clearTimeout(fe),fe=setTimeout(()=>{R=k.value.trim(),e()},200)})}Ae()}function Be(z){if(!("ontouchstart"in window))return;let Z=0,ae=0,fe=0,Te=null,Pe=null,qe=!1;function Ke(Ne){if(Ne.querySelector(".admin-live-feed-row__swipe-actions"))return;let Re=Ne.dataset.id,xe=A.find(Ve=>Ve.id===Re),je=!!(xe&&xe.data&&xe.data.message_id),Ue=document.createElement("div");Ue.className="admin-live-feed-row__swipe-actions",Ue.innerHTML=`
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--mask" data-swipe-act="recall" ${je?"":"disabled"}>
          <span class="admin-live-feed-row__swipe-btn-icon">\u25CC</span>${ServerI18n.t("lfRecallBtn")}
        </button>
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--ban" data-swipe-act="ban">
          <span class="admin-live-feed-row__swipe-btn-icon">\u2298</span>${ServerI18n.t("lfSwipeBan")}
        </button>`,Ue.addEventListener("click",function(Ve){let ze=Ve.target.closest("[data-swipe-act]");if(!ze||ze.disabled)return;let Je=Ne.dataset.id,We=A.find(Qe=>Qe.id===Je);if(!We||!We.data)return;let Ye=ze.dataset.swipeAct;Ye==="ban"?We.data.fingerprint&&d("fingerprint",We.data.fingerprint,Je):Ye==="recall"&&l(We),Ne.classList.remove("is-swiped")}),Ne.appendChild(Ue)}z.addEventListener("touchstart",function(Ne){let Re=Ne.target.closest(".admin-live-feed-row");Re&&(Ne.target.closest(".admin-live-feed-row__swipe-actions")||(Te=Re,qe=!1,Z=Ne.touches[0].clientX,ae=Ne.touches[0].clientY,fe=0))},{passive:!0}),z.addEventListener("touchmove",function(Ne){if(!Te||qe)return;let Re=Ne.touches[0],xe=Re.clientX-Z,je=Re.clientY-ae;if(Math.abs(je)>Math.abs(xe)&&Math.abs(je)>12){qe=!0;return}if(fe=xe,xe<-10){Ke(Te),Pe=Te,Te.classList.add("is-swiping");let Ue=Math.max(-180,xe);Te.style.transform=`translateX(${Ue}px)`}else xe>10&&Te.classList.contains("is-swiped")&&(Te.style.transform="")},{passive:!0}),z.addEventListener("touchend",function(){Te&&(Te.classList.remove("is-swiping"),Te.style.transform="",fe<=-60?Te.classList.add("is-swiped"):Te.classList.remove("is-swiped"),Te=null,Pe=null,fe=0)},{passive:!0})}function Ce(){return w?Array.from(w.querySelectorAll(".admin-live-feed-row")):[]}function X(){let z=Ce(),Z=document.activeElement;for(let ae of z)if(ae===Z||ae.contains(Z))return ae;return null}function ee(z){let Z=Ce();if(!Z.length)return!1;let ae=X(),fe=ae?Z.indexOf(ae)+z:z>0?0:Z.length-1;return fe=Math.max(0,Math.min(Z.length-1,fe)),Z[fe].focus(),Z[fe].scrollIntoView({block:"nearest"}),!0}function oe(z){let Z=X();if(!Z)return!1;let ae=A.find(Te=>Te.id===Z.dataset.id);if(!ae)return!1;let fe=z==="keyword"?ae.data.text:ae.data.fingerprint;return fe?(d(z,fe,ae.id),!0):!1}window.AdminLiveFeed={updatePending:ve,getEntries:function(){return A.slice()},isVisible:function(){return!!(w&&w.offsetParent!==null)},isPaused:function(){return E},moveFocus:ee,blockFocused:oe,togglePause:function(){Y()}},document.addEventListener("admin-panel-rendered",Me),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Me):Me()})()});var jt=we(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;document.addEventListener("admin-route-mount",({detail:i})=>{if(i.route!=="system"||i.leaf!=="integrations")return;let l=document.getElementById("settings-grid");l&&!document.getElementById("sec-plugins")&&h(l)});function h(i){let l=`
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
      `;i.insertAdjacentHTML("beforeend",l);let d=document.querySelector("[data-console-filters]");d&&d.addEventListener("click",g=>{let o=g.target.closest("[data-console-filter]");o&&(d.querySelectorAll("[data-console-filter]").forEach(e=>e.classList.toggle("is-active",e===o)),B=o.dataset.consoleFilter,F())}),document.getElementById("pluginsReloadBtn").addEventListener("click",a);let m=document.getElementById("sec-plugins");m.addEventListener("toggle",()=>{m.open&&w()}),y()}let f=0,T=0,B="all",A=[],N=80;function E(i){let l=(i||"INFO").toUpperCase();return l==="ERROR"?"is-error":l==="WARN"?"is-warn":l==="DEBUG"?"is-debug":"is-info"}function R(i){let l=new Date(i*1e3),d=m=>String(m).padStart(2,"0");return`${d(l.getHours())}:${d(l.getMinutes())}:${d(l.getSeconds())}`}function F(){let i=document.getElementById("pluginsConsoleBody");if(!i)return;let l=B==="all"?A:A.filter(d=>(d.level||"INFO").toUpperCase()===B);if(l.length===0){let d=B==="all"?"Console stream becomes live when plugins emit stdout/stderr.":`No ${B} lines yet \xB7 waiting\u2026`;i.innerHTML=`
          <div class="admin-plugins-console-line">
            <span class="ts">\u2014</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${d}</span>
          </div>`;return}i.innerHTML=l.map(d=>{let m=R(d.ts),g=(d.msg||"").replace(/[<>&"]/g,n=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[n]),o=(d.plugin||"\u2014").replace(/[<>&"]/g,n=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[n]),e=(d.level||"INFO").toUpperCase();return`<div class="admin-plugins-console-line">
          <span class="ts">${m}</span>
          <span class="lv ${E(d.level)}">${e}</span>
          <span class="plg">${o}</span>
          <span class="msg">${g}</span>
        </div>`}).join("")}async function $(){try{let i=await fetch(`/admin/plugins/console?since=${f}`,{credentials:"same-origin"});if(!i.ok)return;let l=await i.json();if(!Array.isArray(l.events)||l.events.length===0)return;for(A.unshift(...l.events);A.length>N;)A.pop();f=l.latest_seq||f,F()}catch{}}function y(){T||(T=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById("sec-plugins")},intervalMs:5e3,tick:$}))}async function w(){let i=document.getElementById("pluginsList");if(i)try{let l=await csrfFetch("/admin/plugins/list");if(!l.ok)throw new Error(`HTTP ${l.status}`);let d=await l.json(),m=d.plugins||[];if(D(d.upload_allowed!==!1),m.length===0){i.innerHTML='<div class="admin-plugins-row admin-plugins-empty"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("noPluginsFound")+"</span></div>",k([]);return}i.innerHTML=m.map(x).join(""),v(i),k(m)}catch(l){console.error("Failed to load plugins:",l),i.innerHTML='<div class="admin-plugins-row admin-plugins-empty is-error"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("loadPluginsFailed")+"</span></div>"}}function D(i){let l=document.getElementById("pluginsUploadBtn");l&&(l.disabled=!i,l.toggleAttribute("data-upload-disabled",!i),l.textContent=ServerI18n.t(i?"pluginsUploadBtnLabel":"pluginsUploadDisabled"),i?l.removeAttribute("title"):l.title="ALLOW_PLUGIN_UPLOAD")}function k(i){let l=i.length,d=i.filter(n=>n.enabled).length,m=l-d,g=i.map(n=>n.priority).filter(n=>typeof n=="number"),o=g.length?Math.round(g.reduce((n,t)=>n+t,0)/g.length):null,e=(n,t)=>{document.querySelectorAll(`[data-plugins-stat="${n}"]`).forEach(u=>{u.textContent=t})};e("loaded",l),e("running",d),e("paused",m),e("priority",o??"\u2014"),document.querySelectorAll("[data-plugins-count]").forEach(n=>{n.textContent=l})}function x(i){let{name:l,version:d,description:m,priority:g,enabled:o,is_user:e,file:n}=i,t=`plugin-toggle-${l}`,u=_(g),S=r(g),C=U(i),b=e&&n?`<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${c(n)}"
            data-plugin-name="${c(l)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${c(l)}">\u2298</button>`:"";return`
        <div class="admin-plugins-row" data-plugin="${c(l)}">
          <span class="admin-plugins-dot ${o?"is-running":"is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${c(l)}</div>
            ${m?`<div class="desc">${c(m)}</div>`:""}
          </div>
          <span class="admin-plugins-ver">${d?"v"+c(d):"\u2014"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${u}">${g??"\u2014"}${S?" \xB7 "+S:""}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${p(C)}">${C}</span>
          <div class="admin-plugins-toggle-cell">
            ${b}
            <label class="admin-plugins-switch" for="${t}">
              <input type="checkbox" id="${t}" role="switch"
                aria-checked="${!!o}" aria-label="Toggle plugin ${c(l)}"
                class="plugin-toggle admin-plugins-switch-input"
                data-plugin-name="${c(l)}"
                ${o?"checked":""} />
              <span class="admin-plugins-switch-track">
                <span class="admin-plugins-switch-thumb"></span>
              </span>
            </label>
          </div>
        </div>
      `}async function P(i,l){if(await window.HudConfirm?.open({icon:"\u2298",titleText:ServerI18n.t("pluginsRemoveModalTitle",{name:i}),subtitle:ServerI18n.t("cfmSubUninstallPlugin"),severity:"danger",bodyText:ServerI18n.t("pluginsRemoveBody",{filename:l}),confirmLabel:ServerI18n.t("pluginsRemoveConfirm")}))try{let m=await csrfFetch("/admin/plugins/uninstall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:l})}),g=await m.json().catch(()=>({}));if(!m.ok){showToast(g.error||ServerI18n.t("pluginsToastRemoveFailed",{status:m.status}),!1);return}showToast(ServerI18n.t("pluginsToastRemoved",{name:i}),!0),await w()}catch(m){showToast(ServerI18n.t("pluginsToastNetError",{msg:m.message||""}),!1)}}function U(i){let l=i.file||i.path||i.source||"";if(typeof l=="string"){if(l.endsWith(".py"))return"PY";if(l.endsWith(".js"))return"JS"}return(i.language||"PY").toUpperCase()}function _(i){return i==null?"is-muted":i<=10?"is-danger":i<=50?"is-warn":"is-cyan"}function p(i){return i==="JS"?"is-cyan":i==="PY"?"is-warn":"is-muted"}function r(i){return i==null?"":i<=10?"CRITICAL":i<=50?"HIGH":"NORMAL"}function v(i){i.querySelectorAll(".plugin-toggle").forEach(l=>{l.addEventListener("change",async function(){let d=this.dataset.pluginName,m=this.checked;await s(d,m,this)})}),i.querySelectorAll(".plugin-uninstall").forEach(l=>{l.addEventListener("click",function(){P(this.dataset.pluginName,this.dataset.pluginFilename)})})}async function s(i,l,d){let m=l?"/admin/plugins/enable":"/admin/plugins/disable";try{let g=await csrfFetch(m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i})});if(!g.ok){let o=await g.json().catch(()=>({}));throw new Error(o.error||`HTTP ${g.status}`)}showToast(l?ServerI18n.t("pluginEnabled").replace("{name}",i):ServerI18n.t("pluginDisabled").replace("{name}",i),!0)}catch(g){console.error(`Failed to ${l?"enable":"disable"} plugin:`,g),showToast(g.message||ServerI18n.t("operationFailed"),!1),d&&(d.checked=!l)}}async function a(){let i=document.getElementById("pluginsReloadBtn");i&&(i.disabled=!0);try{let l=await csrfFetch("/admin/plugins/reload",{method:"POST"});if(!l.ok){let d=await l.json().catch(()=>({}));throw new Error(d.error||`HTTP ${l.status}`)}showToast(ServerI18n.t("pluginsReloaded"),!0),await w()}catch(l){console.error("Failed to reload plugins:",l),showToast(l.message||ServerI18n.t("reloadFailed"),!1)}finally{i&&(i.disabled=!1)}}})})()});var Ut=we(()=>{(function(){"use strict";let c=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},h={"messages.read":"pluginsUploadPermMessagesRead","messages.block":"pluginsUploadPermMessagesBlock","filters.add":"pluginsUploadPermFiltersAdd","session.read":"pluginsUploadPermSessionRead","overlay.write":"pluginsUploadPermOverlayWrite"},f=null,T=null;function B(){return f||(f=document.createElement("div"),f.className="admin-pu-backdrop",f.hidden=!0,f.innerHTML=`
      <div class="admin-pu-modal" role="dialog" aria-label="${ServerI18n.t("pluginsUploadTitle")}">
        <header class="admin-pu-head">
          <span class="admin-ui-monolabel" style="color: var(--color-ink-accent)">${ServerI18n.t("pluginsUploadTitle")}</span>
          <button type="button" class="admin-pu-close" aria-label="${ServerI18n.t("pluginsUploadCloseAriaLabel")}" data-pu-close>${window.AdminUtils.closeIcon}</button>
        </header>
        <nav class="admin-pu-steps" data-pu-steps aria-label="${ServerI18n.t("pluginsUploadProgressAriaLabel")}"></nav>
        <div class="admin-pu-body" data-pu-body></div>
      </div>`,document.body.appendChild(f),f.addEventListener("click",a=>{(a.target.matches("[data-pu-close]")||a.target===f)&&s()}),f)}function A(a){return[ServerI18n.t("pluginsUploadStepPick"),ServerI18n.t("pluginsUploadStepValidate"),ServerI18n.t("pluginsUploadStepConfirm"),ServerI18n.t("pluginsUploadStepInstall")].map((l,d)=>{let m=d+1,g=m<a,e=g?"is-done":m===a?"is-active":"";return(d>0?`<span class="admin-pu-step-line ${g?"is-done":""}"></span>`:"")+`<div class="admin-pu-step ${e}">
          <span class="circle">${g?"\u2713":m}</span>
          <span class="label">${l}</span>
        </div>`}).join("")}function N(a,i){T.step=a;let l=f.querySelector("[data-pu-steps]");l&&(l.innerHTML=A(a));let d=f.querySelector("[data-pu-body]");d&&(d.innerHTML=i)}function E(a){let i=a==="error-type"?ServerI18n.t("pluginsUploadErrorType"):a==="error-size"?ServerI18n.t("pluginsUploadErrorSize"):a==="error-multi"?ServerI18n.t("pluginsUploadErrorMulti"):a==="dragover"?ServerI18n.t("pluginsUploadDragoverMsg"):ServerI18n.t("pluginsUploadDropzoneMsg"),l=(a||"").startsWith("error")?"\u2715":a==="dragover"?"\u2193":"\u2191";return`
      <div class="admin-pu-step1">
        <div class="admin-pu-dropzone ${(a||"").startsWith("error")?"is-error":a==="dragover"?"is-over":""}" data-pu-dropzone>
          <div class="admin-pu-dropzone-icon">${l}</div>
          <div class="admin-pu-dropzone-msg">${c(i)}</div>
          <div class="admin-pu-dropzone-hint">${ServerI18n.t("pluginsUploadDropzoneHint")}</div>
          <input type="file" accept=".py" data-pu-file hidden />
        </div>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-close>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-primary admin-pu-btn" data-pu-browse>${ServerI18n.t("pluginsUploadBrowseFile")}</button>
        </footer>
      </div>`}function R(){let a=f.querySelector("[data-pu-dropzone]"),i=f.querySelector("[data-pu-file]"),l=f.querySelector("[data-pu-browse]");l&&l.addEventListener("click",()=>i&&i.click()),i&&i.addEventListener("change",()=>{i.files&&i.files[0]&&F(i.files[0])}),a&&(a.addEventListener("click",()=>i&&i.click()),a.addEventListener("dragover",d=>{d.preventDefault(),a.classList.add("is-over")}),a.addEventListener("dragleave",()=>a.classList.remove("is-over")),a.addEventListener("drop",d=>{d.preventDefault(),a.classList.remove("is-over");let m=d.dataTransfer&&d.dataTransfer.files;if(!(!m||m.length===0)){if(m.length>1){N(1,E("error-multi")),R();return}F(m[0])}}))}function F(a){if(!a.name.match(/\.py$/i)){N(1,E("error-type")),R();return}if(a.size>256*1024){N(1,E("error-size")),R();return}T.file=a,N(2,$(a.name)),y(a)}function $(a){return`
      <div class="admin-pu-step2-loading">
        <div class="admin-pu-spinner"></div>
        <div class="admin-pu-loading-msg">${ServerI18n.t("pluginsUploadAnalyzing")}</div>
        <div class="admin-pu-loading-hint">${c(a)}</div>
      </div>`}async function y(a){try{let i=new FormData;i.append("file",a);let l=await window.csrfFetch("/admin/plugins/upload?dry_run=true",{method:"POST",body:i}),d=await l.json().catch(()=>({}));if(!l.ok&&!d.validation){window.showToast?.(d.error||ServerI18n.t("pluginsUploadToastUploadFailed",{status:l.status}),!1),N(1,E()),R();return}T.manifest=d.manifest||{},T.validation=d.validation||{},T.filename=d.filename||a.name,w(T)}catch(i){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:i.message||""}),!1),N(1,E()),R()}}function w(a){let i=a.manifest||{},l=a.validation||{},d="";if(!l.syntax_ok)d=D(l.syntax_err,a);else if(Object.keys(i).length===0)d=k(a);else{let m=(l.deps||[]).some(g=>g.status==="missing");d=U(i,l,a,m)}N(2,`<div class="admin-pu-step2">${d}</div>`),_()}function D(a,i){let l=a&&a.line?a.line:"?",d=a&&a.msg?a.msg:"syntax error";return`
      <div class="admin-pu-syntax-card">
        <div class="admin-pu-syntax-head">
          <span class="dot"></span>
          <span>SyntaxError \xB7 Line ${l}</span>
        </div>
        <pre class="admin-pu-syntax-body">${c(`>>> ${i.filename}
${d}`)}</pre>
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="admin-ui-action admin-pu-btn" disabled>${ServerI18n.t("pluginsUploadCannotContinue")}</button>
      </footer>`}function k(a){return`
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
      </footer>`}function x(a){return a==null?"is-muted":a<=10?"is-danger":a<=50?"is-warn":"is-cyan"}function P(a){if(a==null)return'<span class="admin-ui-pill admin-pu-pill is-muted">\u2014</span>';let i=x(a),l=a<=10?"CRITICAL":a<=50?"HIGH":"NORMAL";return`<span class="admin-ui-pill admin-pu-pill ${i}">${a} \xB7 ${l}</span>`}function U(a,i,l,d){let m=a.name||l.filename.replace(/\.(py|js)$/i,""),g=a.version?`v${c(a.version)}`:"\u2014",o=a.author?`@${c(a.author.replace(/^@/,""))}`:"\u2014",e=a.description||ServerI18n.t("pluginsUploadNoDescription"),n="PY",t="is-warn",u=Array.isArray(a.permissions)?a.permissions:[],S=Object.keys(h).map(Y=>{let H=u.includes(Y);return`
        <div class="admin-pu-perm-row ${H?"is-req":"is-not"}">
          <span class="dot">${H?"\u25CF":"\u25CB"}</span>
          <span class="key">${c(Y)}</span>
          <span class="label">${c(ServerI18n.t(h[Y]))}</span>
        </div>`}).join(""),C=i.deps||[],b=C.map(Y=>{let H=Y.status==="ok"?"is-ok":Y.status==="warn"?"is-warn":"is-err",G=Y.status==="ok"?"\u2713":Y.status==="warn"?"\u26A0":"\u2717";return`
        <div class="admin-pu-dep-row ${H}">
          <span class="dot">${G}</span>
          <span class="name">${c(Y.name)}</span>
          <span class="note">${c(Y.note||"")}</span>
        </div>`}).join(""),L=i.duplicate_name?`
      <div class="admin-pu-dup-banner">
        ${ServerI18n.t("pluginsUploadDupWarning",{name:`<span class="mono">${c(m)}</span>`})}
      </div>`:"",O=C.length===0?"":`
      <section class="admin-pu-section">
        <span class="admin-ui-monolabel">${ServerI18n.t("mlDependencies")}</span>
        <div class="admin-pu-dep-list">${b}</div>
      </section>`;return`
      ${L}
      <div class="admin-pu-manifest-card">
        <div class="admin-pu-manifest-head">
          <span class="name">${c(m)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${g}</span>
          <span class="author">${o}</span>
          <span class="admin-ui-pill admin-pu-pill ${t}" style="margin-left:auto">${n}</span>
        </div>
        <div class="admin-pu-manifest-desc">${c(e)}</div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPriority")}</span>
          ${P(a.priority)}
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPermissions")}</span>
          <div class="admin-pu-perm-list">${S}</div>
        </section>
        ${O}
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="${d?"admin-ui-action admin-pu-btn":"admin-ui-action is-warn admin-pu-btn"}" ${d?"disabled":""} data-pu-confirm>${d?ServerI18n.t("pluginsUploadFixDeps"):ServerI18n.t("pluginsUploadContinueInstall")}</button>
      </footer>`}function _(){let a=f.querySelector("[data-pu-back]");a&&a.addEventListener("click",()=>{T.file=null,T.manifest=null,T.validation=null,N(1,E()),R()});let i=f.querySelector("[data-pu-confirm]");i&&i.addEventListener("click",()=>p());let l=f.querySelector("[data-pu-no-manifest-ack]");l&&i&&l.addEventListener("change",()=>{i.disabled=!l.checked})}function p(){let a=T.manifest||{},i=a.name||(T.filename||"").replace(/\.(py|js)$/i,""),l=a.version?`v${c(a.version)}`:"\u2014",d=Array.isArray(a.permissions)?a.permissions:[],m=d.length===0?`<div class="admin-pu-confirm-empty">${ServerI18n.t("pluginsUploadNoPermsDeclared")}</div>`:d.map(e=>`<div class="admin-pu-confirm-perm">\u25CF <span class="mono">${c(e)}</span></div>`).join("");N(3,`
      <div class="admin-pu-confirm">
        <div class="admin-pu-confirm-icon">\u26A0</div>
        <div class="admin-pu-confirm-title">${ServerI18n.t("pluginsUploadConfirmTitle")}</div>
        <div class="admin-pu-confirm-hint">${ServerI18n.t("pluginsUploadConfirmHint")}</div>
        <div class="admin-pu-confirm-target">
          <span class="name">${c(i)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${l}</span>
        </div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadWillAccess")}</span>
          <div class="admin-pu-confirm-perms">${m}</div>
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadInstallSteps")}</span>
          <ol class="admin-pu-confirm-steps">
            <li>${ServerI18n.t("pluginsUploadStepWrite",{path:`server/user_plugins/${c(T.filename||"")}`})}</li>
            <li>${ServerI18n.t("pluginsUploadStepHotReload")}</li>
            <li>${ServerI18n.t("pluginsUploadStepDefaultEnable",{priority:a.priority!=null?a.priority:100})}</li>
          </ol>
        </section>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-warn admin-pu-btn" data-pu-install>${ServerI18n.t("pluginsUploadConfirmInstall")}</button>
        </footer>
      </div>`);let g=f.querySelector("[data-pu-install]");g&&g.addEventListener("click",r);let o=f.querySelector("[data-pu-back]");o&&o.addEventListener("click",()=>w(T))}async function r(){N(4,`
      <div class="admin-pu-installing">
        <div class="admin-pu-spinner is-large"></div>
        <div class="admin-pu-installing-title">${ServerI18n.t("pluginsUploadInstalling")}</div>
        <div class="admin-pu-installing-progress" data-pu-progress>${ServerI18n.t("pluginsUploadProgressSteps")}</div>
        <div class="admin-pu-installing-hint">${ServerI18n.t("pluginsUploadDontClose")}</div>
      </div>`);try{let a=new FormData;a.append("file",T.file);let i=await window.csrfFetch("/admin/plugins/upload",{method:"POST",body:a}),l=await i.json().catch(()=>({}));if(!i.ok){window.showToast?.(l.error||ServerI18n.t("pluginsUploadToastInstallFailed",{status:i.status}),!1),w(T);return}window.showToast?.(ServerI18n.t("pluginsUploadToastInstalled",{name:l.name||T.filename}),!0),s();let d=document.getElementById("pluginsReloadBtn");d&&d.click()}catch(a){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:a.message||""}),!1),w(T)}}function v(){B(),T={step:1,file:null,manifest:null,validation:null,filename:null},N(1,E()),R(),f.hidden=!1,document.body.classList.add("admin-pu-open")}function s(){f&&(f.hidden=!0,document.body.classList.remove("admin-pu-open"),T=null)}window.AdminPluginUpload={open:v,close:s},document.addEventListener("click",a=>{let i=a.target.closest("#pluginsUploadBtn");i&&!i.disabled&&(a.preventDefault(),v())})})()});var Kt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let h="sec-webhooks",f=12e3,T=[{slug:"on_danmu",labelKey:"webhooksEvtOnDanmu"},{slug:"on_danmu_blocked",labelKey:"webhooksEvtOnDanmuBlocked"},{slug:"on_poll_create",labelKey:"webhooksEvtOnPollCreate"},{slug:"on_poll_vote",labelKey:"webhooksEvtOnPollVote"},{slug:"on_poll_end",labelKey:"webhooksEvtOnPollEnd"},{slug:"on_session_start",labelKey:"webhooksEvtOnSessionStart"},{slug:"on_session_end",labelKey:"webhooksEvtOnSessionEnd"},{slug:"on_overlay_clear",labelKey:"webhooksEvtOnOverlayClear"},{slug:"on_audit_alert",labelKey:"webhooksEvtOnAuditAlert"},{slug:"on_plugin_change",labelKey:"webhooksEvtOnPluginChange"}];function B(m,g){return m?m.length>g?m.slice(0,g)+"\u2026":m:""}function A(m){if(!m)return"\u2014";try{let g=new Date(m),o=Math.max(0,(Date.now()-g.getTime())/1e3);return o<60?ServerI18n.t("webhooksTimeAgoSeconds",{n:Math.floor(o)}):o<3600?ServerI18n.t("webhooksTimeAgoMinutes",{n:Math.floor(o/60)}):o<86400?ServerI18n.t("webhooksTimeAgoHours",{n:Math.floor(o/3600)}):ServerI18n.t("webhooksTimeAgoDays",{n:Math.floor(o/86400)})}catch{return"\u2014"}}function N(m){if(!m)return"\u2014";try{return new URL(m).hostname}catch{return B(m,30)}}function E(m){return m==="active"?"is-success":m==="degraded"?"is-warn":"is-muted"}let R={hooks:[],deliveries:[],stats:null,selectedHookId:null,deliveryFilter:"all",pollTimer:0,eventCatalog:T,eventCatalogLoaded:!1};function F(){let m=document.getElementById("settings-grid");!m||document.getElementById(h)||(m.insertAdjacentHTML("beforeend",`
      <details id="${h}" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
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
    `),$())}function $(){let m=document.getElementById(h);if(!m)return;let g=document.getElementById("wh-register-form");g&&g.addEventListener("submit",async e=>{e.preventDefault();let n=document.getElementById("wh-url").value.trim();if(!n)return;let t=Array.from(g.querySelectorAll('input[name="wh-event"]:checked')).map(b=>b.value);if(t.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let u=document.getElementById("wh-format").value,S=document.getElementById("wh-secret").value.trim(),C={url:n,events:t,format:u};S&&(C.secret=S);try{let b=await csrfFetch("/admin/webhooks/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(C)}),L=await b.json();b.ok&&L.hook_id?(showToast(ServerI18n.t("webhookRegistered")),g.reset(),P(),g.hidden=!0,await y()):showToast(L.error||ServerI18n.t("registrationFailed"),!1)}catch(b){console.error("Webhook register error:",b),showToast(ServerI18n.t("registrationFailed"),!1)}});async function o(e){let n=m.querySelector("[data-wh-try-result]"),t=document.getElementById("wh-url").value.trim(),u=Array.from(g.querySelectorAll('input[name="wh-event"]:checked')).map(b=>b.value);if(!t){document.getElementById("wh-url").focus();return}if(u.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let S={url:t,events:u,format:document.getElementById("wh-format").value},C=document.getElementById("wh-secret").value.trim();C&&(S.secret=C),e.disabled=!0,n.hidden=!1,n.dataset.state="pending",n.textContent=ServerI18n.t("webhooksTrySending");try{let b=await csrfFetch("/admin/webhooks/try",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(S)}),L=await b.json().catch(()=>({}));if(b.ok&&L.ok)n.dataset.state="ok",n.textContent=ServerI18n.t("webhooksTryOk",{status:L.status});else{n.dataset.state="fail";let O=L.error==="Validation failed"?ServerI18n.t("webhooksTryInvalid"):L.error||"";n.textContent=ServerI18n.t("webhooksTryFail",{reason:O})}}catch(b){n.dataset.state="fail",n.textContent=ServerI18n.t("webhooksTryFail",{reason:String(b&&b.message||b)})}finally{e.disabled=!1}}m.addEventListener("click",e=>{if(e.target.closest("[data-wh-action='show-add']")){g&&(g.hidden=!1);return}if(e.target.closest("[data-wh-action='hide-add']")){g&&(g.hidden=!0);return}let u=e.target.closest("[data-wh-action='try']");if(u){o(u);return}let S=e.target.closest("[data-wh-log-filter]");if(S){R.deliveryFilter=S.dataset.whLogFilter,m.querySelectorAll("[data-wh-log-filter]").forEach(I=>{I.classList.toggle("is-active",I.dataset.whLogFilter===R.deliveryFilter)}),v();return}let C=e.target.closest("[data-wh-action='test']");if(C){e.stopPropagation(),i(C.dataset.whHookId);return}let b=e.target.closest("[data-wh-action='settings']");if(b){e.stopPropagation(),s(b.dataset.whHookId);return}if(e.target.closest("[data-wh-action='close-detail']")){R.selectedHookId=null,a(),p();return}let O=e.target.closest("[data-wh-action='detail-ping']");if(O){i(O.dataset.whHookId);return}let Y=e.target.closest("[data-wh-action='detail-toggle']");if(Y){l(Y.dataset.whHookId,Y.dataset.whNextEnabled==="1");return}let H=e.target.closest("[data-wh-action='detail-delete']");if(H){d(H.dataset.whHookId);return}let G=e.target.closest("[data-wh-hook-row]");if(G&&!e.target.closest("button")){s(G.dataset.whHookId);return}}),R.stopPoll||(R.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(h)},intervalMs:f,tick:y}))}async function y(){await k(),await Promise.all([w(),D()]),U(),p(),v(),a()}async function w(){try{let g=await(await csrfFetch("/admin/webhooks/list")).json();R.hooks=Array.isArray(g.webhooks)?g.webhooks:[]}catch{R.hooks=[]}}async function D(){try{let m=await fetch("/admin/webhooks/deliveries?limit=50",{credentials:"same-origin"});if(!m.ok)return;let g=await m.json();R.deliveries=Array.isArray(g.deliveries)?g.deliveries:[],R.stats=g.stats||null}catch{}}async function k(){if(!R.eventCatalogLoaded)try{let m=await fetch("/admin/webhooks/events",{credentials:"same-origin"});if(m.ok){let g=await m.json(),o=Array.isArray(g.events)?g.events:[];o.length&&(R.eventCatalog=o)}}catch{}finally{R.eventCatalogLoaded=!0,P()}}function x(m){let g=m&&m.slug?String(m.slug):"";if(m&&m.labelKey){let u=ServerI18n.t(m.labelKey);return{slug:g,label:u?u+" \xB7 "+g:g,title:u}}let o=m&&m.zh?String(m.zh):"",e=m&&m.en?String(m.en):"",n=window.ServerI18n&&ServerI18n.currentLang||"zh",t=(m&&m[n]?String(m[n]):"")||e||o;return{slug:g,label:t?t+" \xB7 "+g:g,title:o&&e?o+" \xB7 "+e:o||e}}function P(){let m=document.querySelector("[data-wh-register-events]");m&&(m.innerHTML=R.eventCatalog.map(function(g){let o=x(g);if(!o.slug)return"";let e=o.slug==="on_danmu"?" checked":"";return'<label title="'+c(o.title)+'"><input type="checkbox" name="wh-event" value="'+c(o.slug)+'"'+e+" /> "+c(o.label)+"</label>"}).join(""))}function U(){let m=document.querySelector("[data-wh-stats]");if(!m)return;let g=R.stats||{endpoints_enabled:0,endpoints_total:0,deliveries_24h:0,failed_pending_retry:0,dropped_24h:0};m.innerHTML=`
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatEnabledLabel")}</div>
        <div class="v">${g.endpoints_enabled} / ${g.endpoints_total}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDeliveries24hLabel")}</div>
        <div class="v" style="color: var(--color-ink-success)">${g.deliveries_24h.toLocaleString?g.deliveries_24h.toLocaleString():g.deliveries_24h}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatFailedLabel")}</div>
        <div class="v" style="color:${g.failed_pending_retry>0?"var(--hud-amber)":"var(--color-text-secondary)"}">${g.failed_pending_retry}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDroppedLabel",{n:_()})}</div>
        <div class="v" style="color:${g.dropped_24h>0?"var(--hud-crimson)":"var(--color-text-secondary)"}">${g.dropped_24h}</div>
      </div>`}function _(){return R.hooks.length&&R.hooks[0].retry_count||3}function p(){let m=document.getElementById("wh-list"),g=document.querySelector("[data-wh-count]");if(m){if(g&&(g.textContent=String(R.hooks.length)),R.hooks.length===0){m.innerHTML="";let o=window.AdminEmpty.renderCustom({icon:"\u21CC",title:ServerI18n.t("webhooksEmptyTitle"),desc:ServerI18n.t("webhooksEmptyDesc"),actionLabel:ServerI18n.t("webhooksEmptyActionLabel"),action:()=>{let e=document.getElementById("wh-register-form");e&&(e.hidden=!1),document.getElementById("wh-url")?.focus()}});o.dataset.emptyKind="webhooks",m.appendChild(o);return}m.innerHTML=R.hooks.map(r).join("")}}function r(m){let g=c(m.id||""),o=Number(m.success_count)||0,e=Number(m.fail_count)||0,n=o+e,t=n>0?Math.round(o/n*1e3)/10:100,u=m.enabled!==!1,S=Number(m.last_status)||null,C=u?S&&S>=400||m.last_error?"degraded":"active":"paused",b=C==="active"?"var(--hud-lime)":C==="degraded"?"var(--hud-amber)":"var(--color-text-secondary)",L=C==="active"?"ACTIVE":C==="degraded"?"DEGRADED":"PAUSED",O=R.selectedHookId===m.id?" is-selected":"",Y=E(C),H=(m.events||[]).map(function(I){return'<span class="admin-ui-pill admin-wh-evt-chip">'+c(I)+"</span>"}).join(""),G=m.last_error?'<div class="admin-wh-card-warn">\u26A0 '+c(B(m.last_error,90))+"</div>":"";return`
      <article class="admin-wh-card${O}" data-wh-hook-row data-wh-hook-id="${g}">
        <div class="admin-wh-card-head">
          <span class="dot" style="background:${b};box-shadow:${u?"0 0 6px "+b:"none"}"></span>
          <span class="name">${c(N(m.url))}</span>
          <span class="admin-ui-pill admin-wh-status-pill ${Y}">${L}</span>
          <span class="last">last \xB7 ${c(A(m.last_delivery_at))}</span>
        </div>
        <div class="admin-wh-card-url">${c(m.url)}</div>
        <div class="admin-wh-card-events">${H}</div>
        ${G}
        <div class="admin-wh-card-foot">
          <div class="admin-wh-card-rate">
            <span class="lbl">${ServerI18n.t("whSuccessRate")}</span>
            <div class="bar"><div class="fill" style="width:${t}%;background:${b}"></div></div>
            <span class="pct" style="color:${b}">${t}%</span>
          </div>
          <span class="counter ok">\u2713 ${o.toLocaleString()}</span>
          <span class="counter ${e>0?"fail":"fail-zero"}">\u2717 ${e}</span>
          <button type="button" class="admin-ui-action admin-wh-card-btn" data-wh-action="test" data-wh-hook-id="${g}">${ServerI18n.t("webhooksCardTestBtn")}</button>
          <button type="button" class="admin-ui-action is-primary admin-wh-card-btn" data-wh-action="settings" data-wh-hook-id="${g}">${ServerI18n.t("webhooksCardSettingsBtn")}</button>
        </div>
      </article>`}function v(){let m=document.getElementById("wh-log-list");if(!m)return;let g=R.deliveries.filter(function(o){return R.deliveryFilter==="all"?!0:R.deliveryFilter==="failed"?!o.ok:R.deliveryFilter==="2xx"?o.code&&o.code>=200&&o.code<300:R.deliveryFilter==="5xx"?o.code&&o.code>=500:!0});if(g.length===0){m.innerHTML=`<div class="admin-wh-empty">${ServerI18n.t("webhooksLogEmpty")}</div>`;return}m.innerHTML=g.map(function(o){let e=o.ts?new Date(o.ts).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014",n=o.code?String(o.code):"\u2014",t=o.ok?"var(--hud-lime)":"var(--hud-crimson)",u=o.duration_ms?o.duration_ms>=1e3?(o.duration_ms/1e3).toFixed(1)+"s":o.duration_ms+"ms":"\u2014",S=o.ok?"var(--color-text-strong)":"var(--hud-amber)",C=c(N(o.hook_url||"")),b=(o.retries||0)===0?"\u2014":"\xD7"+o.retries,L=(o.retries||0)>0?"var(--hud-amber)":"var(--color-text-muted)";return`
        <div class="admin-wh-log-row${o.dropped?" is-dropped":""}">
          <span class="time">${c(e)}</span>
          <span class="code" style="color:${t};border-color:${t}55;background:${t}15;">${n}</span>
          <span class="dur" style="color:${S}">${c(u)}</span>
          <span class="ep">${C}</span>
          <span class="evt">${c(o.event||"")}</span>
          <span class="retry" style="color:${L}">${b}</span>
        </div>`}).join("")}function s(m){R.selectedHookId=m,p(),a()}function a(){let m=document.querySelector("[data-wh-detail]");if(!m)return;let g=R.hooks.find(function(C){return C.id===R.selectedHookId});if(!g){m.hidden=!0,m.innerHTML="";return}m.hidden=!1;let o=g.enabled!==!1,e=Number(g.last_status)||null,n=o?e&&e>=400||g.last_error?"var(--hud-amber)":"var(--hud-lime)":"var(--color-text-secondary)",t=new Set(g.events||[]),u=R.eventCatalog.map(function(C){let b=x(C),L=t.has(b.slug);return'<label class="admin-ui-chip admin-wh-detail-evt '+(L?"is-active is-on":"")+'" title="'+c(b.title)+'"><span aria-hidden="true">'+(L?"\u2713":"\u25CB")+"</span><span>"+c(b.label)+"</span></label>"}).join(""),S={event:g.events&&g.events[0]||"on_danmu",ts:Math.floor(Date.now()/1e3),hook_id:g.id,data:{text:ServerI18n.t("webhooksSamplePayloadText"),color:"#ffffff",size:50}};m.innerHTML='<div class="admin-wh-detail-head"><span class="dot" style="background:'+n+";box-shadow:0 0 6px "+n+'"></span><span class="name">'+c(N(g.url))+'</span><span class="admin-ui-spacer" aria-hidden="true"></span><button type="button" class="admin-ui-action admin-wh-detail-close" data-wh-action="close-detail" aria-label="'+ServerI18n.t("webhooksCloseAriaLabel")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("webhooksEventSubscriptionsLabel")+'</div><div class="admin-wh-detail-events">'+u+'</div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whRetryPolicy")+'</div><div class="admin-wh-detail-policy"><div><span class="k">Max retries</span><span class="v">'+(g.retry_count!=null?g.retry_count:3)+'</span></div><div><span class="k">Backoff</span><span class="v">exponential \xB7 1s \u2192 2s \u2192 4s</span></div><div><span class="k">Timeout</span><span class="v">5,000 ms</span></div><div><span class="k">HMAC sign</span><span class="v" style="color: var(--color-ink-success)">'+(g.secret?"SHA-256 \xB7 X-Webhook-Signature":ServerI18n.t("webhooksSecretNotSet"))+'</span></div></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whPayloadSample")+'</div><pre class="admin-wh-detail-payload">'+c(JSON.stringify(S,null,2))+'</pre><div class="admin-wh-detail-actions"><button type="button" class="admin-ui-action is-primary admin-wh-detail-action" data-wh-action="detail-ping" data-wh-hook-id="'+c(g.id)+'">'+ServerI18n.t("webhooksDetailPingBtn")+'</button><button type="button" class="admin-ui-action is-warn admin-wh-detail-action" data-wh-action="detail-toggle" data-wh-hook-id="'+c(g.id)+'" data-wh-next-enabled="'+(o?"0":"1")+'">'+(o?ServerI18n.t("webhooksDetailPauseBtn"):ServerI18n.t("webhooksDetailEnableBtn"))+'</button><button type="button" class="admin-ui-action is-danger admin-wh-detail-action" data-wh-action="detail-delete" data-wh-hook-id="'+c(g.id)+'">'+ServerI18n.t("webhooksDetailDeleteBtn")+"</button></div>"}async function i(m){if(m)try{let g=await csrfFetch("/admin/webhooks/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:m})}),o=await g.json();g.ok?showToast(ServerI18n.t("testPayloadSent")):showToast(o.error||ServerI18n.t("testFailed"),!1),setTimeout(y,1500)}catch(g){console.error("Webhook test error:",g),showToast(ServerI18n.t("testFailed"),!1)}}async function l(m,g){if(m)try{let o=await csrfFetch("/admin/webhooks/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:m,enabled:g})}),e=await o.json();if(!o.ok){showToast(e.error||ServerI18n.t("webhooksToggleFailed"),!1);return}let n=R.hooks.find(function(t){return t.id===m});n&&(n.enabled=e.enabled),showToast(e.enabled?ServerI18n.t("webhooksEnabledToast"):ServerI18n.t("webhooksPausedToast")),U(),p(),a()}catch(o){console.error("Webhook toggle error:",o),showToast(ServerI18n.t("webhooksToggleFailed"),!1)}}async function d(m){if(!(!m||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("webhooksDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteWebhook"),severity:"danger",body:ServerI18n.t("deleteWebhookConfirm"),confirmLabel:ServerI18n.t("webhooksConfirmDeleteLabel")})))try{let o=await csrfFetch("/admin/webhooks/unregister",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:m})}),e=await o.json();o.ok?(showToast(ServerI18n.t("webhookDeleted")),R.selectedHookId===m&&(R.selectedHookId=null),y()):showToast(e.error||ServerI18n.t("deleteFailed"),!1)}catch(o){console.error("Webhook delete error:",o),showToast(ServerI18n.t("deleteFailed"),!1)}}document.addEventListener("admin-route-mount",({detail:m})=>{m.route==="system"&&m.leaf==="integrations"&&F()})})()});var Wt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let h="sec-sounds",f=null,T=[],B=[];async function A(){try{let r=await window.csrfFetch("/admin/sounds/list",{method:"GET"});if(!r.ok)throw new Error(await r.text());let v=await r.json();T=v.sounds||[],B=v.rules||[],window.AdminTabs?.setTabCount?.("assets","sounds",T.length||"")}catch(r){console.error("Failed to fetch sounds:",r),window.showToast(ServerI18n.t("loadSoundsFailed"),!1),T=[],B=[]}}async function N(r,v){let s=new FormData;s.append("file",r),s.append("name",v);let a=await window.csrfFetch("/admin/sounds/upload",{method:"POST",body:s}),i=await a.json();if(!a.ok)throw new Error(i.error||"Upload failed");return i}async function E(r){let v=await window.csrfFetch("/admin/sounds/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:r})}),s=await v.json();if(!v.ok)throw new Error(s.error||"Delete failed");return s}async function R(r){let v=await window.csrfFetch("/admin/sounds/rules/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)}),s=await v.json();if(!v.ok)throw new Error(s.error||"Failed to add rule");return s}async function F(r){let v=await window.csrfFetch("/admin/sounds/rules/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:r})}),s=await v.json();if(!v.ok)throw new Error(s.error||"Failed to delete rule");return s}function $(){let r=document.getElementById("soundsList");if(r){if(T.length===0){r.innerHTML="";var v=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundsUploaded"),desc:ServerI18n.t("soundsEmptyDesc")});v.dataset.emptyKind="sounds",v.style.gridColumn="1 / -1",r.appendChild(v);return}r.innerHTML=T.map(function(a){var i=c(a.name),l=Math.round((a.volume!=null?a.volume:1)*100);return'<div class="admin-sounds-tile" data-sound-name="'+c(a.name)+'"><div class="name" title="'+i+'">'+i+'</div><div class="admin-sounds-tile-volume" style="display:flex;align-items:center;gap:6px;margin-top:6px"><span class="admin-ui-monolabel" style="font-size:11px">'+ServerI18n.t("mlVolume")+'</span><input type="range" class="sound-volume-slider" data-name="'+c(a.name)+'" min="0" max="100" step="1" value="'+l+'" style="flex:1;min-width:80px;max-width:120px;accent-color:var(--color-primary)" /><span class="admin-ui-monolabel sound-volume-label" data-name="'+c(a.name)+'" style="min-width:32px;text-align:right">'+l+'%</span></div><div class="actions" style="margin-top:6px"><button type="button" class="admin-ui-chip is-active sound-play-btn" data-name="'+c(a.name)+'">'+c(ServerI18n.t("previewBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sound-delete-btn" data-name="'+c(a.name)+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}).join(""),r.querySelectorAll(".sound-play-btn").forEach(function(a){a.addEventListener("click",function(){var i=a.dataset.name,l=T.find(function(d){return d.name===i});l&&(f&&(f.pause(),f=null),f=new Audio(l.url),f.volume=.5,f.play().catch(function(d){console.warn("Audio preview failed:",d)}))})}),r.querySelectorAll(".sound-delete-btn").forEach(function(a){a.addEventListener("click",async function(){var i=a.dataset.name;if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("soundsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSound"),severity:"danger",bodyText:ServerI18n.t("deleteSoundConfirm").replace("{name}",i),confirmLabel:ServerI18n.t("soundsDeleteConfirm")}))try{await E(i),window.showToast(ServerI18n.t("soundDeleted").replace("{name}",i),!0),await A(),$(),w()}catch(d){window.showToast(d.message,!1)}})});var s={};r.querySelectorAll(".sound-volume-slider").forEach(function(a){var i=a.dataset.name,l=r.querySelector('.sound-volume-label[data-name="'+CSS.escape(i)+'"]');a.addEventListener("input",function(){l&&(l.textContent=a.value+"%"),clearTimeout(s[i]),s[i]=setTimeout(function(){y(i,Number(a.value)/100)},300)}),a.addEventListener("change",function(){clearTimeout(s[i]),y(i,Number(a.value)/100)})})}}async function y(r,v){try{var s=await window.csrfFetch("/admin/sounds/"+encodeURIComponent(r)+"/volume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({volume:v})}),a=await s.json();if(!s.ok){window.showToast(a.error||"Volume update failed",!1);return}var i=T.find(function(l){return l.name===r});i&&(i.volume=v),window.showToast(ServerI18n.t("soundsToastVolumeSaved",{pct:Math.round(v*100)}),!0)}catch(l){console.warn("[admin-sounds] volume save failed:",l),window.showToast("Network error",!1)}}function w(){let r=document.getElementById("ruleSoundName");if(!r)return;let v=r.value;if(r.innerHTML="",T.length===0){let s=document.createElement("option");s.value="",s.textContent=ServerI18n.t("noSoundsAvailable"),s.disabled=!0,r.appendChild(s);return}T.forEach(s=>{let a=document.createElement("option");a.value=s.name,a.textContent=s.name,r.appendChild(a)}),v&&[...r.options].some(s=>s.value===v)&&(r.value=v)}function D(){let r=document.getElementById("rulesList");if(r){if(B.length===0){r.innerHTML="";var v=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundRules"),desc:ServerI18n.t("soundsRulesEmptyDesc")});v.dataset.emptyKind="sound-rules",r.appendChild(v);return}r.innerHTML=B.map(function(s){var a=s.trigger_type==="all"?ServerI18n.t("triggerAllMessages"):s.trigger_type==="keyword"?ServerI18n.t("triggerKeywordPrefix").replace("{value}",s.trigger_value):ServerI18n.t("triggerEffectPrefix").replace("{value}",s.trigger_value),i=Math.round((s.volume!=null?s.volume:1)*100),l=ServerI18n.t("soundDetailLine").replace("{sound}",s.sound_name).replace("{vol}",i).replace("{cd}",s.cooldown!=null?s.cooldown:0);return'<div class="admin-sounds-rule" data-rule-id="'+c(String(s.id))+'"><div class="admin-sounds-rule-body"><div class="admin-sounds-rule-trigger">'+c(a)+'</div><div class="admin-sounds-rule-detail">'+c(l)+'</div></div><button type="button" class="admin-ui-chip is-danger sound-rule-del-btn" data-rule-id="'+c(String(s.id))+'">'+window.AdminUtils.closeIcon+"</button></div>"}).join(""),r.querySelectorAll(".sound-rule-del-btn").forEach(function(s){s.addEventListener("click",async function(){try{await F(s.dataset.ruleId),window.showToast(ServerI18n.t("soundRuleDeleted"),!0),await A(),D()}catch(a){window.showToast(a.message,!1)}})})}}function k(){let r=document.getElementById("soundUploadBtn");r&&r.addEventListener("click",async()=>{let v=document.getElementById("soundFileInput"),s=document.getElementById("soundNameInput"),a=v.files[0];if(!a){window.showToast(ServerI18n.t("selectAudioFile"),!1);return}let i=s.value.trim();if(!i){window.showToast(ServerI18n.t("enterSoundName"),!1);return}r.disabled=!0,r.textContent=ServerI18n.t("uploadingStatus");try{await N(a,i),window.showToast(ServerI18n.t("soundUploaded").replace("{name}",i),!0),v.value="",s.value="",await A(),$(),w()}catch(l){window.showToast(l.message,!1)}finally{r.disabled=!1,r.textContent=ServerI18n.t("soundsUploadIdle")}})}function x(){let r=document.getElementById("addRuleBtn");r&&r.addEventListener("click",async()=>{let v=document.getElementById("ruleTriggerType").value,s=document.getElementById("ruleTriggerValue").value.trim(),a=document.getElementById("ruleSoundName").value,i=document.getElementById("ruleVolume"),l=document.getElementById("ruleCooldown");if(v!=="all"&&!s){window.showToast(ServerI18n.t("enterTriggerValue"),!1);return}if(!a){window.showToast(ServerI18n.t("selectSound"),!1);return}let d=parseInt(i.value,10)/100,m=parseInt(l.value,10)||0,g={trigger_type:v,trigger_value:v==="all"?"":s,sound_name:a,volume:Math.max(0,Math.min(1,d)),cooldown:Math.max(0,m)};r.disabled=!0;try{await R(g),window.showToast(ServerI18n.t("soundRuleAdded"),!0),document.getElementById("ruleTriggerValue").value="",await A(),D()}catch(o){window.showToast(o.message,!1)}finally{r.disabled=!1}})}function P(){let r=document.getElementById("ruleTriggerType"),v=document.getElementById("ruleTriggerValue");if(!r||!v)return;function s(){r.value==="all"?(v.disabled=!0,v.placeholder=ServerI18n.t("triggerValueAllPlaceholder"),v.value=""):r.value==="keyword"?(v.disabled=!1,v.placeholder=ServerI18n.t("triggerValueKeywordPlaceholder")):r.value==="effect"&&(v.disabled=!1,v.placeholder=ServerI18n.t("triggerValueEffectPlaceholder"))}r.addEventListener("change",s),s()}function U(){let r=document.getElementById("ruleVolume"),v=document.getElementById("ruleVolumeLabel");!r||!v||r.addEventListener("input",()=>{v.textContent=r.value+"%"})}function _(){return`
      <div id="${h}" class="admin-sounds-page hud-page-stack lg:col-span-2" data-tpl="B">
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
    `}async function p(){let r=document.getElementById("assets-grid");if(!(!r||document.getElementById(h))){if(r.insertAdjacentHTML("beforeend",_()),window.AdminSkeletons){let v=document.getElementById("soundsList");v&&(v.innerHTML="",v.appendChild(window.AdminSkeletons.listRows({rows:3})));let s=document.getElementById("rulesList");s&&(s.innerHTML="",s.appendChild(window.AdminSkeletons.listRows({rows:3})))}await A(),$(),w(),D(),k(),x(),P(),U()}}document.addEventListener("admin-route-mount",({detail:r})=>{r.route==="assets"&&p()})})()});var Gt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let h=/^[a-zA-Z0-9_]{1,32}$/,f=".png,.gif,.webp",T="sec-emojis",B=[];function A(){return`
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
    `}function N(_){let p=":"+_.name+":",r=Number(_.used)||0,v=r>0?ServerI18n.t("emojisUsedCount",{n:r}):ServerI18n.t("emojisNeverUsed");return'<div class="admin-em-v4__tile" data-em-name="'+F(_.name)+'"><div class="admin-em-v4__tile-thumb"><img src="'+F(_.url)+'" alt="'+F(p)+'" loading="lazy" /></div><div class="admin-em-v4__tile-name">'+c(p)+'</div><div class="admin-em-v4__tile-meta">'+c(v)+'</div><span class="admin-em-v4__tile-dot" aria-label="enabled"></span><div class="admin-em-v4__tile-actions"><button type="button" class="emoji-copy-btn" data-label="'+F(p)+'" title="'+F(ServerI18n.t("copyToClipboard"))+'">'+ServerI18n.t("emojisCopyBtn")+'</button><button type="button" class="emoji-delete-btn" data-name="'+F(_.name)+'" title="'+F(ServerI18n.t("deleteEmoji"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function E(_){let p=document.querySelector("[data-em-quota-label]"),r=document.querySelector("[data-em-quota-fill]");if(!p||!r)return;let v=_.length,s=100;p.textContent=ServerI18n.t("emojisQuotaUsed",{n:v,max:s}),r.style.width=Math.min(100,v/s*100)+"%"}function R(_){let p=document.querySelector("[data-em-preview-body]");if(!p)return;if(!_||_.length===0){p.innerHTML='<span class="admin-em-v4__preview-empty">'+ServerI18n.t("emojisPreviewEmpty")+"</span>";return}let v=_.slice(0,3).map(s=>`<span class="admin-em-v4__preview-pair"><code>:${c(s.name)}:</code> \u2192 <img src="${F(s.url)}" alt=":${F(s.name)}:" /></span>`);p.innerHTML=ServerI18n.t("emojisPreviewTyping",{pairs:v.join(" \xB7 ")})}function F(_){return c(_)}function $(_){var p=document.getElementById("emojiGrid"),r=document.getElementById("emojiCount");p&&(!_||_.length===0?(window.AdminEmpty?(p.innerHTML="",p.appendChild(window.AdminEmpty.renderCustom({icon:"\u229E",title:ServerI18n.t("emojisEmptyTitle"),desc:ServerI18n.t("emojisEmptyDesc"),actionLabel:ServerI18n.t("emojisEmptyAction"),action:function(){var v=document.getElementById("emojiFileInput");v&&v.click()}}))):p.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("noEmojisUploaded"))+"</div>",r&&(r.textContent="0")):(p.innerHTML=_.map(N).join(""),r&&(r.textContent=String(_.length))),E(B),R(B))}function y(){var _=document.getElementById("emojiGrid");if(_)if(window.AdminSkeletons){_.innerHTML="";for(var p=0;p<8;p++){var r=document.createElement("div");r.className="admin-em-v4__tile admin-em-v4__tile--skel";var v=document.createElement("div");v.className="admin-em-v4__tile-thumb";var s=document.createElement("div");s.className="admin-skel",s.style.width="100%",s.style.height="100%",v.appendChild(s),r.appendChild(v);var a=document.createElement("div");a.className="admin-skel admin-skel-bar",a.style.width="60%",a.style.height="8px",a.style.margin="6px auto",r.appendChild(a),_.appendChild(r)}}else _.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadingEmojis"))+"</div>"}async function w(){try{var _=await fetch("/admin/emojis/list",{method:"GET",credentials:"same-origin"});if(!_.ok)throw new Error("HTTP "+_.status);var p=await _.json();B=p.emojis||[],window.AdminTabs?.setTabCount?.("assets","emojis",B.length||""),D()}catch(v){console.error("[admin-emojis] fetch failed:",v);var r=document.getElementById("emojiGrid");r&&(r.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadEmojiFailed"))+"</div>")}}function D(){var _=document.getElementById("emojiSearchInput"),p=(_&&_.value||"").trim().toLowerCase(),r=p?B.filter(function(v){return(v.name||"").toLowerCase().includes(p)}):B;$(r)}async function k(){var _=document.getElementById("emojiNameInput"),p=document.getElementById("emojiFileInput"),r=document.getElementById("emojiUploadBtn");if(!(!_||!p||!r)){var v=_.value.trim(),s=p.files&&p.files[0];if(!v){showToast(ServerI18n.t("emojiNameRequired"),!1),_.focus();return}if(!h.test(v)){showToast(ServerI18n.t("emojiNameInvalid"),!1),_.focus();return}if(!s){showToast(ServerI18n.t("emojiFileRequired"),!1);return}var a=s.name.split(".").pop().toLowerCase();if(!["png","gif","webp"].includes(a)){showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}r.disabled=!0,r.textContent=ServerI18n.t("uploadingStatus");try{var i=new FormData;i.append("name",v),i.append("emojifile",s);var l=await csrfFetch("/admin/emojis/upload",{method:"POST",body:i}),d=await l.json();l.ok?(showToast(d.message||ServerI18n.t("emojiUploadFallback")),_.value="",p.value="",await w()):showToast(d.error||ServerI18n.t("uploadFailed"),!1)}catch(m){console.error("[admin-emojis] upload error:",m),showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{r.disabled=!1,r.textContent=ServerI18n.t("emojisUploadBtnIdle")}}}async function x(_){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("emojisDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteEmoji"),severity:"danger",bodyText:ServerI18n.t("deleteEmojiConfirm").replace("{name}",_),confirmLabel:ServerI18n.t("emojisDeleteConfirm")}))try{var r=await csrfFetch("/admin/emojis/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:_})}),v=await r.json();r.ok?(showToast(v.message||ServerI18n.t("emojiDeleteFallback")),await w()):showToast(v.error||ServerI18n.t("deleteFailed"),!1)}catch(s){console.error("[admin-emojis] delete error:",s),showToast(ServerI18n.t("deleteNetworkError"),!1)}}function P(_){return window.AdminUtils.copyText(_,ServerI18n.t("copiedLabel").replace("{label}",_))}function U(){var _=document.getElementById("assets-grid");if(!(!_||document.getElementById(T))){_.insertAdjacentHTML("beforeend",A());var p=document.getElementById("emojiUploadBtn");p&&p.addEventListener("click",k);var r=document.getElementById("emojiNameInput");r&&r.addEventListener("keydown",function(l){l.key==="Enter"&&(l.preventDefault(),k())});var v=document.getElementById("emojiSearchInput");v&&v.addEventListener("input",D);var s=document.getElementById("emojiGrid");s&&s.addEventListener("click",function(l){var d=l.target.closest(".emoji-copy-btn");if(d){P(d.dataset.label);return}var m=l.target.closest(".emoji-delete-btn");m&&x(m.dataset.name)});var a=document.querySelector("[data-em-dropzone]"),i=document.getElementById("emojiFileInput");a&&i&&(["dragenter","dragover"].forEach(function(l){a.addEventListener(l,function(d){d.preventDefault(),a.classList.add("is-dragover")})}),["dragleave","drop"].forEach(function(l){a.addEventListener(l,function(d){d.preventDefault(),a.classList.remove("is-dragover")})}),a.addEventListener("drop",function(l){var d=l.dataTransfer&&l.dataTransfer.files&&l.dataTransfer.files[0];if(d){var m=new DataTransfer;m.items.add(d),i.files=m.files;var g=document.getElementById("emojiNameInput");if(g&&!g.value){var o=d.name.replace(/\.[a-z0-9]+$/i,"").replace(/[^a-zA-Z0-9_]/g,"_");g.value=o.slice(0,32),g.focus()}a.classList.add("is-dropping"),setTimeout(function(){a.classList.remove("is-dropping")},1200)}})),y(),w()}}document.addEventListener("admin-route-mount",({detail:_})=>{_.route==="assets"&&U()})})()});var Vt=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml,h="sec-stickers",f=["png","gif","webp"],T=".gif,.png,.webp",B="__all__",A=[],N=[],E=B;function R(v){return c(v)}function F(){var v=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,s=v?`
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
      <div id="${h}" class="admin-stickers-page hud-page-stack lg:col-span-2" data-tpl="B">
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
            ${v?`<div class="admin-ui-card">${s}</div>`:""}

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
    `}function $(v){return v===B?A.length:A.filter(function(s){return s.pack_id===v}).length}function y(){var v=document.getElementById("stickerPackList");if(v){var s='<button type="button" class="admin-stickers-pack'+(E===B?" is-active":"")+'" data-pack="'+B+'"><span class="admin-ui-dot is-success"></span><span class="admin-stickers-pack-name">'+ServerI18n.t("stickersAllPacks")+'</span><span class="admin-stickers-pack-count">'+$(B)+"</span></button>";N.forEach(function(a){var i=a.enabled?"is-success":"is-muted",l="admin-stickers-pack"+(a.id===E?" is-active":""),d=a.id==="default",m=d?"":'<div class="admin-stickers-pack-actions" style="display:flex;gap:4px;flex-wrap:wrap;padding-left:14px"><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="rename" data-pack-id="'+R(a.id)+'" title="'+ServerI18n.t("stickersRenameTitle")+'">\u270E</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="up" data-pack-id="'+R(a.id)+'" title="'+ServerI18n.t("stickersMoveUp")+'">\u2191</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="down" data-pack-id="'+R(a.id)+'" title="'+ServerI18n.t("stickersMoveDown")+'">\u2193</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="toggle" data-pack-id="'+R(a.id)+'" title="'+(a.enabled?ServerI18n.t("stickersDisable"):ServerI18n.t("stickersEnable"))+'">'+ServerI18n.t(a.enabled?"uiOn":"uiOff")+'</button><button type="button" class="admin-ui-chip is-danger admin-sticker-pack-action" data-pack-action="delete" data-pack-id="'+R(a.id)+'" title="'+ServerI18n.t("stickersDeletePackTitle")+'">'+window.AdminUtils.closeIcon+"</button></div>";s+='<div class="'+l+'" data-pack="'+R(a.id)+'" style="display:flex;flex-direction:column;gap:4px"><button type="button" class="admin-stickers-pack-row" data-pack-action="select" data-pack-id="'+R(a.id)+'" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:inherit;text-align:left;padding:0;cursor:pointer;width:100%"><span class="admin-ui-dot '+i+'"></span><span class="admin-stickers-pack-name" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+c(a.name)+'</span><span class="admin-stickers-pack-count">'+$(a.id)+"</span></button>"+m+"</div>"}),v.innerHTML=s}}function w(v){var s=":"+v.name+":";return'<div class="admin-stickers-tile"><img src="'+R(v.url)+'" alt="'+R(s)+'" width="56" height="56" loading="lazy" /><span class="label" title="'+R(s)+'">'+c(s)+"</span>"+(N.length>1?"<label>"+c(ServerI18n.t("stickerMovePack"))+'<select class="admin-ui-input" data-move-sticker="'+R(v.name)+'">'+N.map(a=>'<option value="'+R(a.id)+'"'+(a.id===v.pack_id?" selected":"")+">"+c(a.name)+"</option>").join("")+"</select></label>":"")+'<div class="actions"><button type="button" class="admin-ui-chip sticker-copy-btn" data-label="'+R(s)+'" title="'+R(ServerI18n.t("copyToClipboard"))+'">'+c(ServerI18n.t("copyBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sticker-delete-btn" data-name="'+R(v.name)+'" title="'+R(ServerI18n.t("deleteSticker"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function D(){var v=document.getElementById("stickerGrid"),s=document.getElementById("stickerCount");if(v){var a=document.getElementById("stickerSearchInput"),i=(a&&a.value||"").trim().toLowerCase(),l=A.filter(function(m){return!(E!==B&&m.pack_id!==E||i&&!(m.name||"").toLowerCase().includes(i))});if(l.length===0){v.innerHTML="";var d=window.AdminEmpty.renderCustom({icon:"\u25A6",title:ServerI18n.t("noStickersUploaded"),desc:ServerI18n.t("stickersEmptyDesc")});d.dataset.emptyKind="stickers",d.style.gridColumn="1 / -1",v.appendChild(d),s&&(s.textContent=ServerI18n.t("stickersItemCount",{n:0}));return}v.innerHTML=l.map(w).join(""),s&&(s.textContent=ServerI18n.t("stickersItemCount",{n:l.length}))}}async function k(){var v=document.getElementById("stickerGrid");if(v)try{var[s,a]=await Promise.all([fetch("/stickers",{method:"GET",credentials:"same-origin"}),window.csrfFetch("/admin/stickers/packs",{method:"GET"})]);if(!s.ok)throw new Error("HTTP "+s.status);A=(await s.json()).stickers||[],N=a.ok?(await a.json()).packs||[]:[],E!==B&&!N.some(function(i){return i.id===E})&&(E=B),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("assets","stickers",N.length?ServerI18n.t("tabCountPacks",{n:N.length}):""),y(),D()}catch(i){console.error("[admin-stickers] fetch failed:",i),v.innerHTML='<div class="admin-stickers-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadStickersFailed"))+"</div>"}}async function x(v,s){if(v==="select"){E=s,y(),D();return}if(v==="rename"){var a=N.find(function(C){return C.id===s}),i=prompt(ServerI18n.t("stickersPackNamePrompt"),a?a.name:"");if(!i)return;try{var l=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(s)+"/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i})}),d=await l.json();l.ok?(window.showToast(ServerI18n.t("stickersToastRenamed")),await k()):window.showToast(d.error||ServerI18n.t("stickersToastRenameFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(v==="toggle"){try{var m=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(s)+"/toggle",{method:"POST"});m.ok&&await k()}catch{}return}if(v==="delete"){if(!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeletePackTitle"),subtitle:ServerI18n.t("cfmSubDeletePack"),severity:"danger",body:ServerI18n.t("stickersDeletePackBody"),confirmLabel:ServerI18n.t("stickersDeletePackTitle")}))return;try{var g=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(s),{method:"DELETE"}),o=await g.json();g.ok?(window.showToast(ServerI18n.t("stickersToastPackDeleted")),E===s&&(E=B),await k()):window.showToast(o.error||ServerI18n.t("stickersToastDeleteFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(v==="up"||v==="down"){var e=N.slice().sort(function(C,b){return(C.order||0)-(b.order||0)}),n=e.findIndex(function(C){return C.id===s});if(n<0)return;var t=v==="up"?n-1:n+1;if(t<0||t>=e.length)return;var u=e[n],S=e[t];try{await Promise.all([window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(u.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:S.order||0})}),window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(S.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:u.order||0})})]),await k()}catch{}}}async function P(){var v=prompt(ServerI18n.t("stickersNewPackPrompt"));if(v)try{var s=await window.csrfFetch("/admin/stickers/packs/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:v})}),a=await s.json();s.ok?(window.showToast(ServerI18n.t("stickersToastPackCreated")),E=a.pack&&a.pack.id?a.pack.id:E,await k()):window.showToast(a.error||ServerI18n.t("stickersToastCreateFailed"),!1)}catch{window.showToast("Network error",!1)}}async function U(){var v=document.getElementById("stickerFileInput"),s=document.getElementById("stickerUploadBtn");if(!(!v||!s)){var a=v.files&&v.files[0];if(!a){window.showToast(ServerI18n.t("stickerFileRequired"),!1);return}var i=a.name.split(".").pop().toLowerCase();if(f.indexOf(i)===-1){window.showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}s.disabled=!0;var l=s.textContent;s.textContent=ServerI18n.t("uploadingStatus");try{var d=new FormData;d.append("file",a),E&&E!==B&&d.append("pack_id",E);var m=await window.csrfFetch("/admin/upload_sticker",{method:"POST",body:d}),g=await m.json();m.ok?(window.showToast(g.message||ServerI18n.t("stickerUploadFallback")),v.value="",await k()):window.showToast(g.error||ServerI18n.t("uploadFailed"),!1)}catch(o){console.error("[admin-stickers] upload error:",o),window.showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{s.disabled=!1,s.textContent=l}}}async function _(v){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSticker"),severity:"danger",bodyText:ServerI18n.t("deleteStickerConfirm").replace("{name}",v),confirmLabel:ServerI18n.t("stickersDeleteConfirm")}))try{var a=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(v),{method:"DELETE"}),i=await a.json();a.ok?(window.showToast(i.message||ServerI18n.t("stickerDeleteFallback")),await k()):window.showToast(i.error||ServerI18n.t("deleteFailed"),!1)}catch(l){console.error("[admin-stickers] delete error:",l),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function p(v){return window.AdminUtils.copyText(v,ServerI18n.t("copiedLabel").replace("{label}",v))}function r(){var v=document.getElementById("assets-grid");if(!(!v||document.getElementById(h))){v.insertAdjacentHTML("beforeend",F());var s=document.getElementById("stickerUploadBtn");s&&s.addEventListener("click",U);var a=document.getElementById("stickerPackAddBtn");a&&a.addEventListener("click",P);var i=document.getElementById("stickerSearchInput");i&&i.addEventListener("input",D);var l=document.getElementById("stickerPackList");l&&l.addEventListener("click",function(m){var g=m.target.closest("[data-pack-action]");if(!g){var o=m.target.closest("[data-pack]");o&&x("select",o.dataset.pack);return}var e=g.dataset.packAction,n=g.dataset.packId;e==="select"&&!n&&(n=g.closest("[data-pack]")&&g.closest("[data-pack]").dataset.pack),x(e,n)});var d=document.getElementById("stickerGrid");d&&(d.addEventListener("change",async m=>{let g=m.target.closest("[data-move-sticker]");if(!g||g.disabled)return;g.disabled=!0;let o=g.dataset.moveSticker;try{let e=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(o)+"/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack_id:g.value})});if(!e.ok)throw new Error((await e.json()).error||ServerI18n.t("updateFailed"));window.showToast(ServerI18n.t("stickerPackMoved")),await k()}catch(e){g.value=A.find(n=>n.name===o)?.pack_id||"default",window.showToast(e.message||ServerI18n.t("updateFailed"),!1)}finally{g.disabled=!1}}),d.addEventListener("click",function(m){var g=m.target.closest(".sticker-copy-btn");if(g){p(g.dataset.label);return}var o=m.target.closest(".sticker-delete-btn");o&&_(o.dataset.name)})),k()}}document.addEventListener("admin-route-mount",({detail:v})=>{v.route==="assets"&&r()})})()});var zt=we(()=>{(function(){"use strict";let c="sec-extensions-overview",h=window.AdminUtils.escapeHtml,f=15e3,T=[{id:"slido",name:"Slido Extension",version:"\u2014",descKey:"extSlidoDesc",status:"ready",sourceMatch:"slido",install:{steps:[{kind:"download",labelKey:"extSlidoStepDownload"},{kind:"config",labelKey:"extSlidoStepConfig",showOrigin:!0}]},hasFireTokenUI:!0,hasLiveStatus:!0},{id:"discord",name:"Discord Bridge",version:"\u2014",descKey:"extDiscordDesc",status:"soon",sourceMatch:"discord"},{id:"obs",name:"OBS Plugin",version:"\u2014",descKey:"extObsDesc",status:"soon",sourceMatch:"obs"},{id:"bookmarklet",name:"Bookmarklet",version:"\u2014",descKey:"extBookmarkletDesc",status:"soon",sourceMatch:"bookmarklet"}],B={fireToken:null,plainToken:null,sources:[],sourcesTimer:0,slidoStatus:null},A=["rate_limited","screen_full","no_overlay","rejected","captcha_required","token_invalid","feed_unrecognized","tracking_full","server_unreachable"];function N(p){let r=p&&!p.stale?p.report:null;if(!r&&p&&p.token_rejected)return{tone:"is-error",text:ServerI18n.t("extSlidoErr_token_invalid")};if(!r)return{tone:"",text:ServerI18n.t("extSlidoStatusNone")};if(r.state==="error"){let v=A.includes(r.error)?r.error:"rejected";return{tone:"is-error",text:ServerI18n.t("extSlidoErr_"+v)}}return{tone:"is-live",text:ServerI18n.t("extSlidoStatusWatching",{sent:r.sent||0,queued:r.queued||0,held:r.held||0,blocked:r.blocked||0,skipped:r.late_skipped||0})}}function E(){return`
      <div id="${c}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${T.map(R).join("")}
        </div>
      </div>`}function R(p){let r=p.status==="ready",v="is-cold",s=r?`<span class="admin-ext-flag is-ready">${ServerI18n.t("lbReady")}</span>`:`<span class="admin-ext-flag is-soon">${ServerI18n.t("extFlagSoon")}</span>`,a=r&&p.install?`<div class="admin-ext-install">
          <ol class="admin-ext-install-steps">
            ${p.install.steps.map(l=>{if(l.kind==="download")return`<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${h(ServerI18n.t(l.labelKey))} \u2193</a></li>`;let d=l.showOrigin?` <code class="admin-ext-step-code">${h(window.location.origin)}</code>`:"";return`<li>${h(ServerI18n.t(l.labelKey))}${d}</li>`}).join("")}
          </ol>
        </div>`:"",i=p.hasFireTokenUI?`<div class="admin-ext-token" data-ext-token>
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
      <article class="admin-ext-card ${r?"is-ready":"is-soon"}" data-ext="${p.id}">
        <div class="admin-ext-head">
          <span class="admin-ext-status-dot ${v}" data-ext-dot></span>
          <div class="admin-ext-title">
            <div class="name">${h(p.name)}</div>
            ${r?`<span class="meta" data-ext-version>${h(p.version)}</span>`:""}
          </div>
          ${s}
        </div>
        <p class="admin-ext-desc">${h(ServerI18n.t(p.descKey))}</p>
        ${p.hasLiveStatus?`<p class="admin-ext-live-status" data-slido-status role="status" aria-live="polite">${h(ServerI18n.t("extSlidoStatusNone"))}</p>`:""}
        ${a}
        ${i}
      </article>`}async function F(){try{let p=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!p.ok)return;B.fireToken=await p.json(),x()}catch{}}async function $(){try{let p=await fetch("/admin/integrations/sources/recent",{credentials:"same-origin"});if(!p.ok)return;let r=await p.json();B.sources=Array.isArray(r.sources)?r.sources:[],P()}catch{}}async function y(){try{let p=await fetch("/admin/integrations/slido/status",{credentials:"same-origin"});if(!p.ok)return;B.slidoStatus=await p.json(),U()}catch{}}function w(){$(),y()}async function D(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let r=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!r.ok)throw new Error("HTTP "+r.status);let v=await r.json();B.fireToken={enabled:v.enabled,prefix:v.prefix,has_token:!0,rotated_at:v.rotated_at},B.plainToken=v.token,x(),window.AdminUtils.copyText(v.token,ServerI18n.t("extToastTokenGenerated"))}catch(r){console.warn("[ext] regen failed:",r),window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function k(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let r=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!r.ok)throw new Error("HTTP "+r.status);B.fireToken=await r.json(),B.plainToken=null,x(),window.showToast&&window.showToast(ServerI18n.t("extToastTokenRevoked"),!0)}catch(r){console.warn("[ext] revoke failed:",r),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function x(){let p=document.querySelector("[data-fire-token-display]"),r=document.querySelector('[data-fire-token-action="copy"]'),v=document.querySelector('[data-fire-token-action="regen"]'),s=document.querySelector('[data-fire-token-action="revoke"]');if(!p)return;let a=B.fireToken;B.plainToken?(p.textContent=B.plainToken,p.classList.add("is-plain")):a&&a.has_token?(p.textContent=ServerI18n.t("extTokenPrefixHint",{prefix:a.prefix||""}),p.classList.remove("is-plain")):(p.textContent=ServerI18n.t("extTokenNotSetHint"),p.classList.remove("is-plain")),r&&(r.disabled=!B.plainToken),v&&(v.textContent=a&&a.has_token?ServerI18n.t("extTokenRegenerateLabel"):ServerI18n.t("firetokenGenerateBtn")),s&&(s.disabled=!(a&&a.has_token))}function P(){let p=new Set(B.sources.map(r=>r.source));document.querySelectorAll(".admin-ext-card").forEach(r=>{let v=T.find(i=>i.id===r.dataset.ext);if(!v)return;let s=r.querySelector("[data-ext-dot]");if(!s)return;let a=v.sourceMatch&&p.has(v.sourceMatch);s.classList.toggle("is-live",!!a),s.classList.toggle("is-cold",!a)})}function U(){let p=document.querySelector("[data-slido-status]");if(!p)return;let r=N(B.slidoStatus);p.textContent!==r.text&&(p.textContent=r.text),p.classList.toggle("is-live",r.tone==="is-live"),p.classList.toggle("is-error",r.tone==="is-error");let v=B.slidoStatus&&B.slidoStatus.extension,s=p.closest(".admin-ext-card"),a=s&&s.querySelector("[data-ext-download-step]"),i=s&&s.querySelector("[data-ext-download]"),l=s&&s.querySelector("[data-ext-version]");v&&v.download_url&&v.version?(i&&i.getAttribute("href")!==v.download_url&&i.setAttribute("href",v.download_url),a&&a.hidden&&(a.hidden=!1),l&&l.textContent!=="v"+v.version&&(l.textContent="v"+v.version)):a&&!a.hidden&&(a.hidden=!0)}function _(){let p=document.getElementById("settings-grid");if(!p||document.getElementById(c))return;p.insertAdjacentHTML("beforeend",E());let r=document.getElementById(c);r&&r.addEventListener("click",v=>{let s=v.target.closest("[data-fire-token-action]");if(!s)return;let a=s.dataset.fireTokenAction;a==="regen"?D():a==="revoke"?k():a==="copy"&&B.plainToken&&window.AdminUtils.copyText(B.plainToken,ServerI18n.t("firetokenToastCopied"))}),F(),B.stopPoll||(B.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(c)},intervalMs:f,tick:w}))}window.AdminExtensions={slidoStatusView:N},document.addEventListener("admin-route-mount",({detail:p})=>{p.route==="system"&&p.leaf==="integrations"&&_()})})()});var Jt=we(()=>{(function(){"use strict";let c="sec-firetoken-overview",h=window.AdminUtils.escapeHtml,f=15e3,T={token:null,plainToken:null,usage24h:[],ceilingPerMin:0,ips:[],audit:[],pollTimer:0};function B(){return`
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
    `}async function A(){await Promise.all([N(),E(),R()])}async function N(){try{let p=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!p.ok)return;T.token=await p.json(),D()}catch{}}async function E(){try{let p=await fetch("/admin/integrations/fire-token/usage",{credentials:"same-origin"});if(!p.ok)return;let r=await p.json();T.usage24h=Array.isArray(r.usage_24h)?r.usage_24h:[],T.ceilingPerMin=Number(r.ceiling_per_min)||0;let v=document.querySelector("[data-ft-ceiling]");v&&(v.textContent=T.ceilingPerMin>0?" \xB7 "+ServerI18n.t("firetokenCeilingPerMin",{n:T.ceilingPerMin}):""),T.ips=Array.isArray(r.ips)?r.ips:[],x(),P(),k()}catch{}}async function R(){try{let p=await fetch("/admin/integrations/fire-token/audit?limit=20",{credentials:"same-origin"});if(!p.ok)return;let r=await p.json();T.audit=Array.isArray(r.events)?r.events:[],U()}catch{}}async function F(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let r=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!r.ok)throw new Error("HTTP "+r.status);let v=await r.json();T.token={enabled:v.enabled,prefix:v.prefix,has_token:!0,rotated_at:v.rotated_at,created_at:v.created_at||v.rotated_at},T.plainToken=v.token,D(),window.AdminUtils.copyText(v.token,ServerI18n.t("firetokenToastGenerated")),R()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function $(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let r=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!r.ok)throw new Error("HTTP "+r.status);T.token=await r.json(),T.plainToken=null,D(),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevoked"),!0),R()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function y(p){if(!p)return"\u2014";let r=Date.now()/1e3-p;return r<60?ServerI18n.t("firetokenJustNow"):r<3600?ServerI18n.t("firetokenMinutesAgo",{n:Math.floor(r/60)}):r<86400?ServerI18n.t("firetokenHoursAgo",{n:Math.floor(r/3600)}):ServerI18n.t("firetokenDaysAgo",{n:Math.floor(r/86400)})}function w(p){if(!p)return"\u2014";try{return new Date(p*1e3).toISOString().replace("T"," ").slice(0,16)}catch{return"\u2014"}}function D(){let p=T.token,r=document.querySelector("[data-ft-token-display]"),v=document.querySelector("[data-ft-status]"),s=document.querySelector('[data-ft-action="copy"]'),a=document.querySelector('[data-ft-action="regen"]'),i=document.querySelector('[data-ft-action="revoke"]'),l=document.querySelector('[data-ft-stat="created"]'),d=document.querySelector('[data-ft-stat="rotated"]'),m=document.getElementById("adminFtCurl");if(r&&(T.plainToken?(r.textContent=T.plainToken,r.classList.add("is-plain")):p&&p.has_token?(r.textContent=(p.prefix||"")+" \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",r.classList.remove("is-plain")):(r.textContent=ServerI18n.t("firetokenNotSetHint"),r.classList.remove("is-plain")),v&&(p&&p.enabled&&p.has_token?(v.textContent=ServerI18n.t("firetokenStatusHealthy"),v.className="admin-ft-status is-good"):p&&p.has_token?(v.textContent=ServerI18n.t("firetokenStatusDisabled"),v.className="admin-ft-status is-warn"):(v.textContent=ServerI18n.t("firetokenStatusUnset"),v.className="admin-ft-status is-muted")),s&&(s.disabled=!T.plainToken),i&&(i.disabled=!(p&&p.has_token)),a&&(a.textContent=p&&p.has_token?ServerI18n.t("firetokenRegenBtn"):ServerI18n.t("firetokenGenerateBtn")),l&&(l.textContent=p?w(p.created_at):"\u2014"),d&&(d.textContent=p?y(p.rotated_at):"\u2014"),m)){let g=T.plainToken?T.plainToken:p&&p.prefix?p.prefix.replace("\u2026","\u2026<full token>"):"<your-token>";m.textContent=`curl -X POST https://${location.host}/fire \\
  -H 'Content-Type: application/json' \\
  -H 'X-Fire-Source: slido' \\
  -H 'X-Fire-Token: ${g}' \\
  -d '{"text":"${ServerI18n.t("firetokenCurlSampleText")}","color":"#7dd3fc","size":48}'`}}function k(){let p=T.usage24h.map(l=>Number(l)||0),r=p.reduce((l,d)=>l+d,0),v=p.length?Math.max(...p):0,s=document.querySelector('[data-ft-stat="hits"]'),a=document.querySelector('[data-ft-stat="peak"]'),i=document.querySelector("[data-ft-peak-meta]");s&&(s.textContent=r.toLocaleString()),a&&(a.textContent=v.toLocaleString()),i&&(i.textContent=ServerI18n.t("firetokenPeakMeta",{peak:v.toLocaleString()}))}function x(){let p=document.getElementById("adminFtChart24h");if(!p)return;let r=T.usage24h.map(i=>Number(i)||0);if(!r.length){p.innerHTML=`<div class="admin-ft-chart-empty">${ServerI18n.t("firetokenNoChartData")}</div>`;return}let v=Math.max(...r),s=(T.ceilingPerMin||0)*60,a=v>0?Math.min(100,s/Math.max(v,s)*100):100;p.innerHTML=`
      <div class="admin-ft-chart-bars">
        ${r.map((i,l)=>{let d=v>0?Math.max(2,i/v*100):2;return`<div class="bar ${v>0&&i===v?"is-peak":""}" style="height:${d}%" title="${l.toString().padStart(2,"0")}:00 \u2014 ${i}"></div>`}).join("")}
      </div>
      <div class="admin-ft-chart-axis">
        ${[0,4,8,12,16,20].map(i=>`<span>${String(i).padStart(2,"0")}:00</span>`).join("")}
      </div>`}function P(){let p=document.getElementById("adminFtIps"),r=document.querySelector("[data-ft-ip-count]");if(!p)return;let v=T.ips||[];if(r&&(r.textContent=v.length?`${v.length} IP`:"\u2014"),!v.length){p.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>`;return}let s=v[0]?.ip;p.innerHTML=v.map((a,i)=>{let l=i===0,d=a.source==="web"&&(a.ua||"").length<8;return`
        <div class="admin-ft-ip-row ${l?"is-top":""}">
          <span class="ip">${h(a.ip||"?")}</span>
          ${l?`<span class="tag is-top">${ServerI18n.t("uiTop")}</span>`:""}
          ${d?'<span class="tag is-warn">\u26A0 UA</span>':""}
          <span class="src">${h(a.source||"\u2014")}</span>
          <span class="cnt">${a.count||0} hits</span>
          <span class="when">${y(a.last_seen)}</span>
        </div>`}).join("")}function U(){let p=document.getElementById("adminFtAudit");if(!p)return;let r=T.audit||[];if(!r.length){p.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>`;return}let v={rotated:ServerI18n.t("firetokenKindRotated"),revoked:ServerI18n.t("firetokenKindRevoked"),toggled:ServerI18n.t("firetokenKindToggled")},s={rotated:"is-rotated",revoked:"is-revoked",toggled:"is-toggled"};p.innerHTML=r.map(a=>{let i=s[a.kind]||"is-info",l=v[a.kind]||a.kind,d=a.meta||{},m=d.prefix?` \xB7 prefix=${h(d.prefix)}`:d.enabled!=null?` \xB7 enabled=${d.enabled}`:"";return`
        <div class="admin-ft-audit-row ${i}">
          <span class="ts">${w(a.ts)}</span>
          <span class="kind">${h(l)}</span>
          <span class="detail">${m}</span>
        </div>`}).join("")}function _(){let p=document.getElementById("settings-grid");if(!p||document.getElementById(c))return;p.insertAdjacentHTML("beforeend",B());let r=document.getElementById(c);r&&r.addEventListener("click",v=>{let s=v.target.closest("[data-ft-action]");if(!s)return;let a=s.dataset.ftAction;a==="regen"?F():a==="revoke"?$():a==="copy"&&T.plainToken&&window.AdminUtils.copyText(T.plainToken,ServerI18n.t("firetokenToastCopied"))}),T.stopPoll||(T.stopPoll=window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:f,tick:A}))}document.addEventListener("admin-route-mount",({detail:p})=>{p.route==="system"&&p.leaf==="firetoken"&&_()})})()});var Yt=we(()=>{(function(){"use strict";let c="sec-about-overview",h=window.AdminUtils&&window.AdminUtils.escapeHtml||function(_){return String(_).replace(/[&<>"']/g,function(p){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[p]})},f="Danmu Fire",T="https://github.com/guan4tou2/danmu-desktop",B=[{v:"5.3.1",d:"2026-05-20",tag:"current",notes:[{t:"fix",l:"Portable-only \u767C\u4F48\u6253\u5305 \xB7 Windows \u53EA\u51FA portable x64 \xB7 macOS \u53EA\u51FA arm64 ZIP \xB7 \u505C\u7528 NSIS/DMG"},{t:"fix",l:"Release notes \u8A3B\u660E portable-only \u653F\u7B56\u8207 macOS ad-hoc \u7C3D\u7AE0 / \u672A\u516C\u8B49\u9650\u5236"}]},{v:"5.3.0",d:"2026-05-20",tag:"",notes:[{t:"feat",l:"Desktop \u986F\u793A\u5BA2\u6236\u7AEF\u5B9A\u6848 \xB7 \u5C0D\u9F4A v3 \u8A2D\u8A08 \xB7 \u79FB\u9664\u9000\u5F79 setup-wizard / bridge / debug \u8DEF\u5F91"},{t:"feat",l:"WebSocket runtime \u7D71\u4E00\u81F3 Flask /ws \u8DEF\u7531 \xB7 CI \u79FB\u9664\u820A 4001 \u5047\u8A2D \xB7 Docker smoke \u8986\u84CB"},{t:"fix",l:"\u79FB\u9664 admin \u547D\u4EE4\u9762\u677F debug log fallback \xB7 sidebar IA + regression guard \u9396\u5B9A"},{t:"fix",l:"\u76F8\u4F9D\u4E0B\u9650\u63D0\u5347 idna>=3.15 \xB7 pip-audit \u4FDD\u7559 scoped flask-cors \u5FFD\u7565\u8A3B\u8A18"}]},{v:"5.2.0",d:"2026-05-19",tag:"",notes:[{t:"feat",l:"Danmu Redesign v5 finish \xB7 Batch 12 closes design coverage 22/28 \u2192 28/28"},{t:"feat",l:"BE audience module \xB7 risk score \xB7 flag / kick / unkick \xB7 /admin/audience/*"},{t:"feat",l:"BE backup pack \xB7 .tar.gz export / dry-run / atomic apply \xB7 /admin/backup/*"},{t:"feat",l:"Help Drawer v5 \xB7 360 px route-aware tips + shortcuts + glossary + resources"},{t:"feat",l:"Webhook event vocab 3 \u2192 10 \xB7 toggle endpoint \xB7 session/Desktop/plugin emit sites"},{t:"feat",l:"/admin/search filters \xB7 since/until/type/fp/status \xB7 custom date range"},{t:"fix",l:"\u25D0 \u986F\u793A\u8A2D\u5B9A retired \xB7 merged into viewer 4-tab (page/fields/defaults/limits)"}]},{v:"5.1.0",d:"2026-05-18",tag:"",notes:[{t:"feat",l:"Polestar pivot \xB7 #/broadcast \u2192 #/overlay \xB7 Desktop on/off \u5225\u540D \xB7 4-state UI (off/on/paused/ended)"},{t:"feat",l:"Brief 0518 \u7CFB\u5217 \xB7 replay annotations \xB7 time-bound bans \xB7 sessions bucket \xB7 \u591A\u984C polls + \u5716\u7247 \xB7 fonts subset"},{t:"feat",l:"Moderation 6 sub-tabs \xB7 \u5BE9\u6838\u4F47\u5217 / \u5C01\u7981 / \u9ED1\u540D\u55AE / \u654F\u611F\u5B57 / \u901F\u7387 / \u6307\u7D0B"},{t:"feat",l:"Viewer mobile hamburger sheet \xB7 \u684C\u6A5F \u263C/\u25D0/\u263E theme chip \xB7 \u66B1\u7A31\u6D6E\u52D5 popover"},{t:"feat",l:"P0-0 IA migration \xB7 sidebar 8-area flat \u2192 5-section grouped (\u7E3D\u89BD/\u4E92\u52D5/\u5BE9\u6838/\u8A2D\u5B9A/\u6574\u5408)"}]},{v:"5.0.0",d:"2026-04-25",tag:"",notes:[{t:"feat",l:"Design v2 retrofit \xB7 22 commit sprint \xB7 \u6574\u5957 admin shell + 10 \u500B page \u91CD\u69CB"},{t:"feat",l:"\u2318K \u547D\u4EE4\u9762\u677F \xB7 effects 8-card live preview \xB7 Edge state pages"},{t:"feat",l:"Slido extension v0.2.0 + Fire Token shared bearer + Audit timeline"},{t:"feat",l:"Sidebar \u6574\u4F75 \xB7 20 \u2192 17 row \xB7 history/viewer-config \u52A0 2-tab strip"}]},{v:"4.8.7",d:"2026-04-22",tag:"",notes:[{t:"feat",l:"Design tokens (shared/tokens.css) \xB7 type scale \xB7 4px spacing grid"},{t:"feat",l:"Effects .dme \u71B1\u63D2\u62D4 \xB7 8 \u500B\u5167\u5EFA\u6548\u679C \xB7 5 \u79D2\u6383\u76EE\u9304"},{t:"fix",l:"WebKit slider track \u986F\u793A cyan progress"}]},{v:"4.8.0",d:"2026-04-18",tag:"",notes:[{t:"feat",l:"WS Token live-state auth \xB7 \u6301\u4E45\u5316 + chmod 0o600"},{t:"feat",l:"ProxyFix wrapper \xB7 X-Forwarded-For \u4FE1\u4EFB"},{t:"fix",l:"graceful-degradation on unwritable disk"}]},{v:"4.6.0",d:"2026-04-19",tag:"",notes:[{t:"feat",l:"Electron build \xB7 macOS / Windows / Ubuntu \xB7 6 binaries"},{t:"feat",l:"auto-update flow \xB7 GitHub Release manifest"},{t:"feat",l:"skip-link \xB7 WCAG \xB7 prefers-reduced-motion"}]}],A=[{n:"Flask",v:"3.x",l:"BSD-3"},{n:"Electron",v:"32.x",l:"MIT"},{n:"Tailwind CSS",v:"3.x",l:"MIT"},{n:"Playwright",v:"1.x",l:"Apache-2.0"},{n:"Werkzeug",v:"3.x",l:"BSD-3"},{n:"websockets",v:"12.x",l:"BSD-3"},{n:"marshmallow",v:"3.x",l:"MIT"}],N="danmu.about.lastUpdateCheck",E={serverStartedAt:0,serverTime:0,appVersion:"\u2014",latestVersion:null,lastCheckedAt:0,isLatest:null};function R(){return`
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
                <span class="v" style="grid-column: span 2" data-about-admin-url>${h(location.origin+"/admin/")}</span>
              </div>
            </div>
          </article>

          <article class="admin-about-changelog">
            <div class="admin-about-changelog-head">
              <span class="admin-ui-monolabel">${ServerI18n.t("uiSectionChangelog")}</span>
              <a class="admin-about-changelog-more" href="${T}/releases" target="_blank" rel="noopener noreferrer">${ServerI18n.t("aboutFullChangelog")}</a>
            </div>
            ${B.slice(0,4).map(_=>`
              <div class="admin-about-cl-entry" data-about-changelog-item>
                <div class="admin-about-cl-head">
                  <span class="ver">v${h(_.v)}</span>
                  ${_.tag==="current"?'<span class="cur">'+ServerI18n.t("aboutCurrentVersion")+"</span>":""}
                  <span class="date">${h(_.d)}</span>
                </div>
                <div class="admin-about-cl-notes">
                  ${_.notes.slice(0,3).map(p=>`
                    <div class="admin-about-cl-row">
                      <span class="tag tag-${h(p.t)}">${h(p.t.toUpperCase())}</span>
                      <span class="msg">${h(p.l)}</span>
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
              ${A.slice(0,6).map(_=>`
                <div class="admin-about-oss-row">
                  <span class="n">${h(_.n)}</span>
                  <span class="v">${h(_.v)}</span>
                  <span class="l">${h(_.l)}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </div>`}function F(_){if(!_||_<0)return"\u2014";let p=Math.floor(_/86400),r=Math.floor(_%86400/3600),v=Math.floor(_%3600/60);return p>0?`${p}d ${r}h`:r>0?`${r}h ${v}m`:`${v}m`}function $(){let _=document.querySelector("[data-about-tag]"),p=document.querySelector("[data-about-build]"),r=document.querySelector("[data-about-uptime]"),v=document.querySelector("[data-about-update]"),s=document.querySelector("[data-about-checked]"),a=document.querySelector("[data-about-env]"),i=document.querySelector("[data-about-ws-path]");if(_&&(_.textContent=`v${E.appVersion}`),p){let l=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production";p.textContent=`BUILD \xB7 ${l} \xB7 stable channel`,a&&(a.textContent=l)}if(r){let l=E.serverStartedAt?E.serverTime-E.serverStartedAt:0;r.textContent=F(l)}if(v&&(E.isLatest===!0?v.textContent=ServerI18n.t("aboutIsLatestYes"):E.isLatest===!1?v.textContent=ServerI18n.t("aboutHasNewVersion",{v:E.latestVersion||""}):v.textContent="\u2014",v.style.color=E.isLatest===!0?"var(--hud-lime)":E.isLatest===!1?"var(--hud-amber)":""),s&&(s.textContent=E.lastCheckedAt?ServerI18n.t("aboutCheckedAgo",{t:y(E.lastCheckedAt)}):ServerI18n.t("aboutNeverChecked")),i){let l=window.DANMU_CONFIG||{};i.textContent=l.wsPath||"/ws"}}function y(_){let p=Number(_)||0;if(!p)return"\u2014";let r=String(p).length>12?p:p*1e3,v=(Date.now()-r)/1e3;return v<60?ServerI18n.t("aboutDeltaSec",{n:Math.floor(v)}):v<3600?ServerI18n.t("aboutDeltaMin",{n:Math.floor(v/60)}):v<86400?ServerI18n.t("aboutDeltaHour",{n:Math.floor(v/3600)}):ServerI18n.t("aboutDeltaDay",{n:Math.floor(v/86400)})}function w(_,p){let r=i=>String(i||"").replace(/^v/i,"").split("-")[0].split(".").map(function(l){return parseInt(l,10)||0}),v=r(_),s=r(p),a=Math.max(v.length,s.length);for(let i=0;i<a;i++){let l=v[i]||0,d=s[i]||0;if(l>d)return!0;if(l<d)return!1}return!1}async function D({silent:_}={}){_||window.showToast&&window.showToast(ServerI18n.t("aboutToastChecking"),!0);try{let p=await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(!p.ok)throw new Error("HTTP "+p.status);let v=((await p.json()).tag_name||"").replace(/^v/i,"");E.latestVersion=v,E.lastCheckedAt=Date.now(),E.isLatest=!w(v,E.appVersion);try{localStorage.setItem(N,JSON.stringify({ts:E.lastCheckedAt,latest:v,isLatest:E.isLatest}))}catch{}$(),_||window.showToast&&window.showToast(E.isLatest?ServerI18n.t("aboutToastLatest",{v:E.appVersion}):ServerI18n.t("aboutToastNewVersion",{tag:v}),!0)}catch(p){_||window.showToast&&window.showToast(ServerI18n.t("aboutToastCheckFailed",{msg:p.message||""}),!1)}}function k(){try{let _=localStorage.getItem(N);if(!_)return;let p=JSON.parse(_);E.latestVersion=p.latest,E.lastCheckedAt=Number(p.ts)||0,E.isLatest=!!p.isLatest}catch{}}async function x(){try{let _=await fetch("/admin/metrics",{credentials:"same-origin"});if(!_.ok)return;let p=await _.json();E.serverStartedAt=Number(p.server_started_at)||0,E.serverTime=Number(p.server_time)||Date.now()/1e3,$()}catch{}}function P(){let _=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",p=E.serverStartedAt?E.serverTime-E.serverStartedAt:0,r=(navigator.userAgent||"").slice(0,200),v=[`${f} v${E.appVersion}`,`Channel: ${_}`,`Uptime: ${F(p)}`,`User-Agent: ${r}`,`URL: ${location.origin}`].join(`
`);window.AdminUtils.copyText(v,ServerI18n.t("aboutToastCopied"))}function U(){let _=document.getElementById("settings-grid");if(!_||document.getElementById(c))return;_.insertAdjacentHTML("beforeend",R()),E.appVersion=window.DANMU_CONFIG&&(window.DANMU_CONFIG.appVersion||window.DANMU_CONFIG.app_version)||"\u2014",k(),$();let p=document.getElementById(c);p&&p.addEventListener("click",function(r){let v=r.target.closest("[data-about-action]");if(!v)return;let s=v.dataset.aboutAction;s==="copy"?P():s==="check-update"?D({silent:!1}):s==="setup-wizard"?window.AdminSetupWizard&&typeof window.AdminSetupWizard.open=="function"&&window.AdminSetupWizard.open():s==="onboarding"&&window.AdminOnboarding&&typeof window.AdminOnboarding.start=="function"&&(window.AdminOnboarding.reset(),window.AdminOnboarding.start())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",U),U(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:x}))})})()});var Qt=we(()=>{(function(){"use strict";let c="admin-setup-wizard-root",h="danmu.setupWizard.completed",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(o){return String(o).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},T=[{id:"server",labelKey:"setupWizardStepServer"},{id:"theme",labelKey:"setupWizardStepTheme"},{id:"moderation",labelKey:"setupWizardStepModeration"},{id:"done",labelKey:"setupWizardStepDone"}],B=[{name:"default",labelKey:"setupWizardThemeDefaultLabel",descriptionKey:"setupWizardThemeDefaultDesc",colors:["#7dd3fc","#e2e8f0","#fbbf24","#86efac"]},{name:"neon",labelKey:"setupWizardThemeNeonLabel",descriptionKey:"setupWizardThemeNeonDesc",colors:["#38bdf8","#fbbf24","#86efac","#f87171"]},{name:"retro",labelKey:"setupWizardThemeRetroLabel",descriptionKey:"setupWizardThemeRetroDesc",colors:["#f97316","#facc15","#fb7185","#60a5fa"]},{name:"cinema",labelKey:"setupWizardThemeCinemaLabel",descriptionKey:"setupWizardThemeCinemaDesc",colors:["#f5d08a","#fef3c7","#94a3b8","#e5e7eb"]}];function A(o){return o?o.label?o.label:o.labelKey?ServerI18n.t(o.labelKey):o.name||o.id||"\u2014":"\u2014"}function N(o){return o?o.descriptionKey?ServerI18n.t(o.descriptionKey):o.description||"":""}let E={open:!1,step:0,themes:B.slice(),activeTheme:B[0].name,selectedTheme:B[0].name,publicUrl:"",publicUrlWarning:"",moderationRules:[{id:"ratelimit",labelKey:"setupWizardModRateLimitLabel",descKey:"setupWizardModRateLimitDesc",route:"moderation/ratelimit"},{id:"words",labelKey:"setupWizardModSensitiveLabel",descKey:"setupWizardModSensitiveDesc",route:"moderation/blacklist"},{id:"bans",labelKey:"setupWizardModFingerprintLabel",descKey:"setupWizardModFingerprintDesc",route:"moderation/bans"}],readiness:null};function R(){E.publicUrl||(E.publicUrl=window.location.origin+"/"),fetch("/admin/qr/public",{credentials:"same-origin"}).then(o=>o.ok?o.json():null).then(o=>{if(!o||!o.url)return;let e=o.url+"/",n="";o.source==="unavailable"&&(n=o.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:o.blocked_host}):ServerI18n.t("joinUrlLocalOnly")),!(e===E.publicUrl&&n===E.publicUrlWarning)&&(E.publicUrl=e,E.publicUrlWarning=n,E.open&&k())}).catch(()=>{})}function F(){let o=(window.location.hash.match(/^#\/(\w[\w-]*)/)||[])[1]||"";o==="setup"&&!E.open?y():o!=="setup"&&E.open&&w({silent:!0})}let $;function y(){E.open||($=document.activeElement),E.open=!0,E.step=0,R(),document.body.dataset.setupWizardOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",D()),s()),i(),P(),k(),document.querySelector(".admin-setup-close")?.focus({preventScroll:!0})}function w(o){let e=o&&o.silent;E.open=!1,document.body.dataset.setupWizardOpen="";let n=document.getElementById(c);if(n&&n.remove(),$?.isConnected&&$.focus({preventScroll:!0}),$=null,!e&&window.location.hash==="#/setup"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function D(){return`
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
            ${T.map(function(o,e){return`
                <div class="admin-setup-step" data-step-index="${e}">
                  <span class="bullet">${e+1}</span>
                  <span class="lbl">${f(ServerI18n.t(o.labelKey))}</span>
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
      </div>`}function k(){let o=document.getElementById(c);if(!o)return;o.querySelectorAll(".admin-setup-step").forEach(function(L,O){L.classList.toggle("is-done",O<E.step),L.classList.toggle("is-active",O===E.step),O===E.step?L.setAttribute("aria-current","step"):L.removeAttribute("aria-current")}),o.querySelectorAll(".admin-setup-step-sep").forEach(function(L,O){L.classList.toggle("is-done",O<E.step)});let e=o.querySelector("[data-setup-meta]");e&&(e.textContent=ServerI18n.t("setupWizardStepMeta",{current:E.step+1,total:T.length}));let n=o.querySelector('[data-setup-action="prev"]');n&&(n.disabled=E.step===0);let t=o.querySelector('[data-setup-action="next"]');if(t){let L=T[E.step].id;t.textContent=ServerI18n.t("setupWizardNext")}let u=o.querySelector("[data-setup-foot]");u&&(u.hidden=T[E.step].id==="done");let S=o.querySelector("[data-setup-content]");if(!S)return;let C=T[E.step].id,b=S.contains(document.activeElement)&&document.activeElement.matches("[data-setup-theme]");C==="server"?S.innerHTML=x():C==="moderation"?S.innerHTML=U():C==="theme"?S.innerHTML=r():S.innerHTML=v(),a(C),b&&S.querySelector("[data-setup-theme].is-selected")?.focus({preventScroll:!0}),C==="done"&&S.querySelector("[data-setup-complete-cta]")?.focus()}function x(){let o=E.readiness,e=o?Number(o.overlay_count)||0:null,n=e!==null&&e>0,u=[{ok:!E.publicUrlWarning,title:ServerI18n.t("setupWizardReadyServer"),value:E.publicUrlWarning||E.publicUrl},{ok:n,unknown:e===null,title:ServerI18n.t("setupWizardReadyDisplay"),value:n?ServerI18n.t("setupWizardReadyDisplayOk",{n:e}):ServerI18n.t("setupWizardReadyDisplayNone"),goto:"#/overlay"},{ok:!!(E.activeTheme||E.selectedTheme),title:ServerI18n.t("setupWizardReadyTheme"),value:A(E.themes.filter(function(S){return(S.name||S.id)===(E.selectedTheme||E.activeTheme)})[0]||E.themes[0])},{ok:!1,title:ServerI18n.t("setupWizardReadyViewerTest"),value:ServerI18n.t("setupWizardReadyViewerTestDesc"),goto:"#/viewer"}].map(function(S){let C=S.unknown?"is-unknown":S.ok?"is-done":"is-pending",b=S.unknown?"?":S.ok?"\u2713":"!",L='<span class="admin-setup-ready-title">'+f(S.title)+'</span><span class="admin-setup-ready-value">'+f(S.value||"")+"</span>",O=S.goto?'<a class="admin-setup-ready-go" href="'+S.goto+'" data-setup-goto="'+S.goto+'">'+f(ServerI18n.t("setupWizardModGo"))+'<span aria-hidden="true">\u203A</span></a>':"";return'<div class="admin-setup-ready-row '+C+'"><span class="admin-setup-ready-mark" aria-hidden="true">'+b+"</span>"+L+O+"</div>"}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${f(ServerI18n.t("setupWizardStepServer"))}</h2>
        <p class="admin-setup-step-desc">${f(ServerI18n.t("setupWizardServerDesc"))}</p>
        <div class="admin-setup-ready-list">${u}</div>
      </div>`}async function P(){try{let o=await fetch("/overlay_status",{credentials:"same-origin"});if(!o.ok)throw new Error("HTTP "+o.status);let e=await o.json();E.readiness={overlay_count:Number(e.overlay_count)||0,mode:e.mode||""}}catch{E.readiness=null}E.open&&T[E.step].id==="server"&&k()}function U(){let o=E.moderationRules.map(function(e){return`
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
        <div class="admin-setup-mod-list">${o}</div>
      </div>`}let _=["default","neon","retro","cinema"];function p(){let o={};return(E.themes||[]).forEach(function(e){o[e.name||e.id]=e}),_.map(function(e){let n=B.filter(function(u){return u.name===e})[0],t=o[e];return n?{name:e,label:t&&t.label,labelKey:n.labelKey,descriptionKey:n.descriptionKey,colors:n.colors}:t}).filter(Boolean)}function r(){let o=p();return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardThemeStepTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardThemeDesc")}</p>
        <div class="admin-setup-theme-grid">
          ${o.map(function(e){let n=e.name||e.id||"",t=(E.selectedTheme||E.activeTheme)===n,u=(e.colors||[]).slice(0,4);return`
              <button type="button" class="admin-setup-theme-card${t?" is-selected":""}" aria-pressed="${t}" data-setup-theme="${f(n)}">
                ${t?'<span class="admin-setup-theme-check">\u2713</span>':""}
                <div class="admin-setup-theme-swatch">
                  ${u.map(function(S,C){let b=["+1",ServerI18n.t("setupWizardThemeSwatchLaugh"),"\u{1F525}","\u2728"];return`<span class="admin-setup-theme-swatch-token" style="color:${f(S)};font-size:${10+C*2}px;text-shadow:0 0 6px ${f(S)}66;">${b[C]||"\xB7"}</span>`}).join("")}
                </div>
                <div class="admin-setup-theme-name">${f(A(e))}</div>
                <div class="admin-setup-theme-sub">${f(N(e))}</div>
              </button>`}).join("")}
        </div>
      </div>`}function v(){let o=(function(){for(let e=0;e<E.themes.length;e+=1){let n=E.themes[e];if((n.name||n.id)===(E.selectedTheme||E.activeTheme))return A(n)}return E.selectedTheme||E.activeTheme||"\u2014"})();return`
      <div class="admin-setup-step-pad admin-setup-done">
        <div class="admin-setup-done-icon">\u2713</div>
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardDoneTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardDoneDesc")}</p>
        <div class="admin-setup-done-summary">
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepServer")}</span><span class="v">${f(E.publicUrlWarning||E.publicUrl)}</span></div>
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepTheme")}</span><span class="v">${f(o)}</span></div>
        </div>
        <div class="admin-setup-done-next">
          <a class="admin-setup-done-link" href="#/moderation" data-setup-goto="#/moderation">${f(ServerI18n.t("setupWizardStepModeration"))}<span aria-hidden="true">\u203A</span></a>
          <a class="admin-setup-done-link" href="#/overlay" data-setup-goto="#/overlay">${f(ServerI18n.t("adminRouteTitle_overlay"))}<span aria-hidden="true">\u203A</span></a>
        </div>
        <button type="button" class="admin-setup-done-cta" data-setup-complete-cta>${ServerI18n.t("setupWizardEnterConsole")}</button>
      </div>`}function s(){let o=document.getElementById(c);o&&(o.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),w();return}if(e.key!=="Tab")return;let n=[...o.querySelectorAll("button:enabled, a[href], input:enabled, select:enabled")].filter(S=>S.getClientRects().length&&S.tabIndex>=0),t=n[0],u=n[n.length-1];(e.shiftKey&&e.target===t||!e.shiftKey&&e.target===u)&&(e.preventDefault(),(e.shiftKey?u:t).focus())}),o.addEventListener("click",function(e){if(e.target===o){w();return}let n=e.target.closest("[data-setup-action]");if(n){if(n.dataset.setupAction==="close"){w();return}if(n.dataset.setupAction==="prev"&&E.step>0){E.step-=1,k();return}n.dataset.setupAction==="next"&&d()}}))}function a(o){let e=document.getElementById(c);if(e){if(o==="moderation"||o==="done"||o==="server"){if(e.querySelectorAll("[data-setup-goto]").forEach(function(n){n.addEventListener("click",function(){w();let t=n.dataset.setupGoto;t&&(window.location.hash=t)})}),o==="done"){let n=e.querySelector("[data-setup-complete-cta]");n&&n.addEventListener("click",m)}return}if(o==="theme"){e.querySelectorAll("[data-setup-theme]").forEach(function(n){n.addEventListener("click",function(){E.selectedTheme=n.dataset.setupTheme||E.selectedTheme,k()})});return}}}async function i(){try{let o=await fetch("/admin/themes",{credentials:"same-origin"});if(!o.ok)return;let e=await o.json(),n=Array.isArray(e.themes)?e.themes:[];if(!n.length)return;E.themes=n.map(function(t){return{name:t.name||t.id||"",label:t.label||t.display_name||t.name||"",description:t.description||"",colors:t.preview_colors||t.colors||t.palette||B[0].colors}}),E.activeTheme=e.active||E.themes[0]&&E.themes[0].name||E.activeTheme,E.selectedTheme||(E.selectedTheme=E.activeTheme),E.open&&T[E.step].id==="theme"&&k()}catch{}}async function l(){if(!E.selectedTheme||E.selectedTheme===E.activeTheme)return!0;try{let o=await window.csrfFetch("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:E.selectedTheme})});if(!o.ok)throw new Error("HTTP "+o.status);return E.activeTheme=E.selectedTheme,window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplied"),!0),!0}catch{return window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplyFailed"),!1),!1}}async function d(){if(!(T[E.step].id==="theme"&&!await l())){if(E.step<T.length-1){E.step+=1,k();return}m()}}function m(){try{localStorage.setItem(h,"1")}catch{}window.showToast&&window.showToast(ServerI18n.t("setupWizardToastComplete"),!0),w()}window.AdminSetupWizard={open:function(){try{history.replaceState(null,"","#/setup")}catch{}y()},close:function(){w()},isCompleted:function(){try{return!!localStorage.getItem(h)}catch{return!1}},__setCapabilityForTest:function(){}};function g(){window.addEventListener("hashchange",F),F()}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&g()})})()});var Xt=we(()=>{(function(){"use strict";let c="sec-poll-deepdive-overview",h=window.AdminUtils&&window.AdminUtils.escapeHtml||function(k){return String(k).replace(/[&<>"']/g,function(x){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]})},f=null;function T(){return`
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
      </div>`}function B(k){if(k.innerHTML="",!window.AdminEmpty){k.innerHTML='<div class="admin-pdd-loading">'+ServerI18n.t("pollDeepdiveEmptyTitle")+"</div>";return}let x=window.AdminEmpty.renderCustom({icon:"\u25CC",title:ServerI18n.t("pollDeepdiveEmptyTitle"),desc:ServerI18n.t("pollDeepdiveEmptyDesc"),actionLabel:ServerI18n.t("pollDeepdiveEmptyActionLabel"),action:()=>{location.hash="#/polls"}});x.classList.add("lg:col-span-2"),x.dataset.emptyKind="poll-deepdive",k.appendChild(x)}let A=["var(--color-ink-success)","var(--color-ink-accent)","var(--color-ink-warning)","var(--color-danger)"];function N(k){return k?new Date(k*1e3).toLocaleTimeString(window.ServerI18n&&ServerI18n.dateLocale&&ServerI18n.dateLocale()||void 0,{hour:"2-digit",minute:"2-digit"}):""}function E(k){if(!k||k.length<2)return"";let x=Math.max.apply(null,k.map(function(r){return r.n}).concat([1])),P=100,U=32,_=P/(k.length-1),p=k.map(function(r,v){let s=(v*_).toFixed(2),a=(U-r.n/x*(U-2)-1).toFixed(2);return s+","+a});return'<svg class="admin-pdd-timeline-svg" viewBox="0 0 '+P+" "+U+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+p.join(" ")+'" /></svg>'}function R(k){let x=k.state||(k.active?"active":"ended"),P=k.question||"\u2014",U=Array.isArray(k.options)?k.options:[],_=function(o){return Number(o.votes!=null?o.votes:o.count)||0},p=U.reduce(function(o,e){return o+_(e)},0),r=x==="active"?ServerI18n.t("pollDeepdiveStateActive"):ServerI18n.t("pollDeepdiveStateEnded",{time:N(k.ended_at)}),v=(function(){let o=Number(k.started_at)||0;if(!o)return"\u2014";let e=x==="active"?Date.now()/1e3:Number(k.ended_at)||o,n=Math.max(0,Math.floor(e-o));return Math.floor(n/60)+":"+String(n%60).padStart(2,"0")})(),s=Number(window._lastOverlayCount)||0,a=s>0?Math.round(p/s*100)+"%":"\u2014",i=s>0?ServerI18n.t("pollDeepdiveParticipationSub",{total:p,audience:s}):ServerI18n.t("pollDeepdiveParticipationUnknown"),l=(function(){let o=Array.isArray(k.questions)?k.questions:[],e=0;for(let n of o)e+=Number(n.duplicate_attempts)||0;return o.length||(e=Number(k.duplicate_attempts)||0),e})(),d=U.map(function(o,e){let n=_(o),t=p>0?n/p*100:0,u=A[e%A.length];return`
        <div class="admin-pdd-row">
          <div class="admin-pdd-row-head">
            <span class="lbl">${h(o.label||o.text||o.key||ServerI18n.t("pollDeepdiveOptionFallbackLabel",{n:e+1}))}</span>
            <span class="votes">${n} \xB7 ${t.toFixed(0)}%</span>
          </div>
          <div class="admin-pdd-row-bar">
            <div class="admin-pdd-row-fill" style="width:${t.toFixed(2)}%;background:${u}"></div>
          </div>
        </div>`}).join(""),m=Array.isArray(k.vote_timeline)?k.vote_timeline:[],g=m.length>=2?E(m):'<div class="admin-pdd-timeline-empty">'+ServerI18n.t("pollDeepdiveTimelineTooShort")+"</div>";return`
      <div class="admin-pdd-main">
        <article class="admin-pdd-card admin-pdd-header">
          <a class="admin-pdd-back" href="#/polls">\u2039 ${ServerI18n.t("adminNavPolls")}</a>
          <div class="admin-pdd-question">${h(P)}</div>
          <div class="admin-pdd-state">${h(r)}</div>
          <div class="admin-pdd-headactions">
            <button type="button" class="admin-ui-action" data-pdd-action="export-csv">${ServerI18n.t("pollDeepdiveExportCsvBtn")}</button>
            <button type="button" class="admin-ui-action is-primary" data-pdd-action="push">${ServerI18n.t("pollDeepdivePushBtn")}</button>
          </div>
        </article>

        <div class="admin-pdd-kpis">
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiTotalVotes")}</div><div class="v">${p}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiParticipation")}</div><div class="v">${a}</div><div class="sub">${h(i)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuration")}</div><div class="v">${h(v)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuplicates")}</div><div class="v">${l}</div><div class="sub">${ServerI18n.t("pollDeepdiveKpiDuplicatesSub")}</div></div>
        </div>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecDistribution")}</div>
          <div class="admin-pdd-rows">
            ${U.length?d:'<div class="admin-pdd-empty-rows">'+ServerI18n.t("pollDeepdiveNoOptions")+"</div>"}
          </div>
        </article>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecTimeline")}</div>
          <div class="admin-pdd-timeline">${g}</div>
        </article>
      </div>`}function F(){let k=document.querySelector("[data-pdd-grid]");if(k){if(!f||!f.poll_id){B(k);return}k.innerHTML=R(f)}}async function $(){try{let k=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!k.ok)return;f=await k.json(),F()}catch{}}function y(){if(!f||!Array.isArray(f.options)){window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastNoData"),!1);return}let k=[["option_label","votes","percentage"]],x=f.options.reduce(function(r,v){return r+(Number(v.votes!=null?v.votes:v.count)||0)},0);f.options.forEach(function(r,v){let s=Number(r.votes!=null?r.votes:r.count)||0,a=x>0?(s/x*100).toFixed(2):"0.00";k.push([r.label||"option_"+(v+1),s,a])});let P=k.map(function(r){return r.map(window.AdminUtils.csvCell).join(",")}).join(`
`),U=new Blob([P],{type:"text/csv;charset=utf-8"}),_=URL.createObjectURL(U),p=document.createElement("a");p.href=_,p.download="poll-"+(f.poll_id||"current")+".csv",document.body.appendChild(p),p.click(),document.body.removeChild(p),setTimeout(function(){URL.revokeObjectURL(_)},1e3),window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastCsvExported"),!0)}async function w(){try{let k=await window.csrfFetch("/admin/poll/broadcast",{method:"POST"});if(!k.ok)throw new Error("HTTP "+k.status);window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushDone"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushFailed"),!1)}}function D(){let k=document.getElementById("settings-grid");if(!k||document.getElementById(c))return;k.insertAdjacentHTML("beforeend",T());let x=document.getElementById(c);x&&x.addEventListener("click",function(P){let U=P.target.closest("[data-pdd-action]");U&&(U.dataset.pddAction==="export-csv"?y():U.dataset.pddAction==="push"&&w())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",D),D(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:5e3,tick:$}))})})()});var Zt=we(()=>{(function(){"use strict";let c="admin-message-drawer-root",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(l){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[l]})},T={open:!1,entry:null,fingerprintRecord:null,sameFpEntries:[]},B=null;function A(i){let l=i.detail&&i.detail.entry;l&&(T.open||(B=document.activeElement),T.entry=l,N(),l.data&&l.data.fingerprint&&$(l.data.fingerprint),y(l))}function N(){T.open=!0,document.body.dataset.messageDrawerOpen="1",document.getElementById(c)||(document.body.insertAdjacentHTML("beforeend",w()),D()),k();let i=document.querySelector("#"+c+" .admin-msgd-v4__close")||document.querySelector("#"+c+" button");if(i)try{i.focus({preventScroll:!0})}catch{}}function E(){T.open=!1,document.body.dataset.messageDrawerOpen="";let i=document.getElementById(c);if(i&&i.remove(),B&&typeof B.focus=="function"&&document.contains(B))try{B.focus({preventScroll:!0})}catch{}B=null}function R(i){if(!T.open)return;if(i.key==="Escape"){E();return}let l=document.activeElement,d=l?(l.tagName||"").toLowerCase():"";if(!(l&&(l.isContentEditable||d==="input"||d==="textarea"||d==="select"))){if(i.key==="ArrowLeft"||i.key==="k"){F(-1),i.preventDefault();return}if(i.key==="ArrowRight"||i.key==="j"){F(1),i.preventDefault();return}}}function F(i){if(!T.entry)return;let l=[];if(window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(l=window.AdminLiveFeed.getEntries()),!l.length)return;let d=l.findIndex(function(o){return o.id===T.entry.id});if(d<0)return;let m=d+-i;if(m<0||m>=l.length){window.showToast&&window.showToast(i<0?ServerI18n.t("msgDrawerNavAtNewest"):ServerI18n.t("msgDrawerNavAtOldest"),!1);return}let g=l[m];T.entry=g,T.fingerprintRecord=null,y(g),k(),g.data&&g.data.fingerprint&&$(g.data.fingerprint)}async function $(i){try{let l=await fetch("/admin/fingerprints?limit=500",{credentials:"same-origin"});if(!l.ok)return;let d=await l.json(),g=(Array.isArray(d.records)?d.records:[]).find(function(o){return o.fingerprint===i});T.fingerprintRecord=g||null,k()}catch{}}function y(i){let l=i.data&&i.data.fingerprint;if(!l){T.sameFpEntries=[];return}let d=[];window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(d=window.AdminLiveFeed.getEntries()),T.sameFpEntries=d.filter(function(m){return(m.data&&m.data.fingerprint||m.fingerprint||"")===l}).slice(0,8)}function w(){return`
      <div id="${c}" class="admin-msgd-overlay" role="dialog" aria-modal="true" aria-labelledby="msgd-title">
        <div class="admin-msgd-backdrop" data-msgd-action="close"></div>
        <aside class="admin-msgd-drawer" data-msgd-body></aside>
      </div>`}function D(){let i=document.getElementById(c);i&&i.addEventListener("click",function(l){let d=l.target.closest("[data-msgd-action]");if(!d)return;l.stopPropagation();let m=d.dataset.msgdAction;m==="close"?E():m==="ban-fp"?p():m==="ban-fp-quick"?_():m==="recall-msg"?v():m==="blacklist-kw"?s():m==="reply"?a():m==="prev"?F(-1):m==="next"&&F(1)})}function k(){let i=document.getElementById(c);if(!i)return;let l=i.querySelector("[data-msgd-body]");l&&(l.innerHTML=x())}function x(){let i=T.entry;if(!i)return`<div class="admin-msgd-empty">${ServerI18n.t("msgDrawerEmptyState")}</div>`;let l=i.data||{},d=l.fingerprint||"\u2014",m=d==="\u2014"?"\u2014":d.slice(0,8),g=d==="\u2014"?"\u2014":d.slice(0,12),o=i.ts?P(i.ts):"\u2014",e=l.nickname||ServerI18n.t("msgDrawerAnonymous"),n=T.fingerprintRecord||{},t=Number(n.message_count)||0,u=Number(n.violation_count)||0,S=T.sameFpEntries||[],C=S.length?Math.round(S.reduce((L,O)=>L+((O.data||O).text||"").length,0)/S.length):(l.text||"").length,b=0;for(let L=0;L<d.length;L++)b=b*31+d.charCodeAt(L)&65535;return b=b%360,`
      <header class="admin-msgd-v4__topbar">
        <span class="admin-msgd-v4__spacer"></span>
        <button type="button" class="admin-msgd-v4__close" data-msgd-action="close" title="${ServerI18n.t("msgDrawerCloseTitle")}">${window.AdminUtils.closeIcon}</button>
      </header>

      <div class="admin-msgd-v4__header">
        <span class="admin-msgd-v4__avatar" style="background: oklch(0.65 0.18 ${b})">${f((e||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-msgd-v4__id">
          <div class="admin-msgd-v4__nick">@${f(e)}</div>
          <div class="admin-msgd-v4__fp">fp:${f(g)}</div>
        </div>
        <span class="admin-msgd-v4__ts">${f(o)}</span>
      </div>

      <div class="admin-msgd-v4__body">${f(l.text||"")}</div>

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
          <div><div class="k">${ServerI18n.t("msgDrawerStatTotalMessages")}</div><div class="v">${t||S.length}</div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatAvgLength")}</div><div class="v dim">${C}<span class="u">${ServerI18n.t("msgDrawerCharUnit")}</span></div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatSensitiveHits")}</div><div class="v ${u>0?"warn":"good"}">${u}</div></div>
        </div>
        <div class="admin-msgd-v4__sender-meta">
          IP \xB7 ${f(l.ip||"\u2014")}<br/>
          UA \xB7 ${f(l.user_agent||l.ua||"\u2014")}
        </div>
      </section>

      <section class="admin-msgd-v4__section">
        <!-- D-4 i18n: same deferred EN\xB7\u4E2D\u6587 bilingual monolabel pattern as
             SENDER PROFILE above \u2014 left untouched. -->
        <div class="admin-msgd-v4__seclabel">${ServerI18n.t("msgDrawerSecModeration")}</div>
        <div class="admin-msgd-v4__mod-buttons">
          <button type="button" class="admin-msgd-v4__modbtn is-ban" data-msgd-action="ban-fp" ${d==="\u2014"?"disabled":""}>${f(ServerI18n.t("msgdBanFpBtn"))}</button>
          <!-- 2026-10-29\uFF1A\u539F\u672C\u9019\u88E1\u662F\u300C\u975C\u97F3\u6307\u7D0B\u300D\uFF0B\u300C\u25D1 Mask\u300D\u5169\u9846\u3002
               \u975C\u97F3\u8207\u5C01\u7981\u6253\u7684\u662F\u540C\u4E00\u652F API\uFF08\u540C\u4E00\u500B\u6C38\u4E45\u6548\u679C\uFF09\uFF0C\u800C Mask \u5176\u5BE6\u662F
               \u628A\u6574\u53E5\u6587\u672C\u52A0\u9032\u9ED1\u540D\u55AE\u2014\u2014\u5169\u9846\u90FD\u5728\u627F\u8AFE\u4E00\u500B\u4E0D\u5B58\u5728\u7684\u9078\u9805\u3002
               \u63DB\u6210\u771F\u7684\u505A\u5F97\u5230\u7684\u4E8B\uFF1A\u628A\u9019\u4E00\u5247\u5F9E\u5927\u87A2\u5E55\u64A4\u4E0B\u3002 -->
          <button type="button" class="admin-msgd-v4__modbtn is-mask" data-msgd-action="recall-msg" ${l.message_id?"":"disabled"}>${f(ServerI18n.t("lfRecallBtn"))}</button>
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
    `}function P(i){try{let l=new Date(i),d=String(l.getHours()).padStart(2,"0"),m=String(l.getMinutes()).padStart(2,"0"),g=String(l.getSeconds()).padStart(2,"0");return d+":"+m+":"+g}catch{return"\u2014"}}function U(i){let l;if(typeof i=="number")l=i*1e3;else if(typeof i=="string")l=new Date(i).getTime();else return"\u2014";if(!l)return"\u2014";let d=(Date.now()-l)/1e3;return d<60?ServerI18n.t("msgDrawerSecAgo",{n:Math.floor(d)}):d<3600?ServerI18n.t("msgDrawerMinAgo",{n:Math.floor(d/60)}):d<86400?ServerI18n.t("msgDrawerHourAgo",{n:Math.floor(d/3600)}):ServerI18n.t("msgDrawerDayAgo",{n:Math.floor(d/86400)})}async function _(i,l,d){let m=T.entry&&T.entry.data&&T.entry.data.fingerprint;if(!m)return;let g=parseInt(l||0,10)||0,o=g>0?await window.AdminModeration.banFingerprint(m,g,i):await window.AdminModeration.callBlock("fingerprint",m,i);if(!o.ok){window.showToast&&window.showToast(ServerI18n.t("msgDrawerBanFailed",{msg:o.error||""}),!1);return}let e=d||(g>0?ServerI18n.t("msgDrawerSecondsLabel",{n:g}):ServerI18n.t("msgDrawerPermanent"));window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:m.slice(0,8),label:e}),!0),E()}async function p(){let i=T.entry&&T.entry.data||{},l=i.fingerprint||"\u2014";if(l==="\u2014")return;let d=l.slice(0,12),m=i.nickname||ServerI18n.t("msgDrawerAnonymous"),g=0;for(let b=0;b<l.length;b++)g=g*31+l.charCodeAt(b)&65535;g=g%360;let o=document.createElement("div");o.innerHTML=`
      <div class="admin-bancfm-target">
        <span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 ${g})">${f((m||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-bancfm-meta">
          <div class="nick">@${f(m)}</div>
          <div class="fp">fp:${f(d)}</div>
          <div class="ip">IP \xB7 ${f(i.ip||"\u2014")} \xB7 ${f(i.user_agent||i.ua||"\u2014")}</div>
        </div>
      </div>
      <div class="admin-bancfm-section">
        <div class="admin-bancfm-sec-label">${ServerI18n.t("msgDrawerBanDurationLabel")}</div>
        <div class="admin-bancfm-duration">
          <span class="admin-bancfm-dchip" role="button" tabindex="0" data-ban-duration="3600">${ServerI18n.t("msgDrawerDurationHour1")}</span>
          <span class="admin-bancfm-dchip" role="button" tabindex="0" data-ban-duration="86400">${ServerI18n.t("msgDrawerDurationHour24")}</span>
          <span class="admin-bancfm-dchip" role="button" tabindex="0" data-ban-duration="604800">${ServerI18n.t("msgDrawerDurationDay7")}</span>
          <span class="admin-bancfm-dchip is-active" role="button" tabindex="0" data-ban-duration="0">${ServerI18n.t("msgDrawerPermanent")}</span>
        </div>
      </div>
      <div class="admin-bancfm-section">
        <div class="admin-bancfm-sec-label">${ServerI18n.t("msgDrawerReasonLabel")}</div>
        <input type="text" class="admin-bancfm-reason" data-ban-reason placeholder="${ServerI18n.t("msgDrawerReasonPlaceholder")}" maxlength="200" />
      </div>
      <div class="admin-bancfm-warn">${ServerI18n.t("msgDrawerBanWarn")}</div>`;let e=b=>{o.querySelectorAll(".admin-bancfm-dchip").forEach(L=>L.classList.remove("is-active")),b.classList.add("is-active")};if(o.addEventListener("click",b=>{let L=b.target.closest("[data-ban-duration]");L&&e(L)}),o.addEventListener("keydown",b=>{if(b.key!=="Enter"&&b.key!==" ")return;let L=b.target.closest("[data-ban-duration]");L&&(b.preventDefault(),e(L))}),!window.HudConfirm||!await window.HudConfirm.open({icon:"\u2298",title:ServerI18n.t("msgDrawerBanConfirmTitle"),subtitle:ServerI18n.t("cfmSubBanConfirm"),severity:"danger",body:o,confirmLabel:ServerI18n.t("msgDrawerConfirmBan"),cancelLabel:ServerI18n.t("cancel"),width:480}))return;let t=(o.querySelector("[data-ban-reason]")||{}).value||"",u=o.querySelector(".admin-bancfm-dchip.is-active"),S=u&&parseInt(u.dataset.banDuration||"0",10)||0,C=u?u.textContent.trim():ServerI18n.t("msgDrawerPermanent");return _(t.trim(),S,C)}function r(){}async function v(){let i=T.entry,l=i&&i.data&&i.data.message_id;if(!l)return;if(!(await window.AdminModeration.recall(l)).ok){window.showToast&&window.showToast(ServerI18n.t("lfRecallFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("lfRecallDone"),!0),E()}async function s(){let i=T.entry&&T.entry.data&&T.entry.data.text;if(!i)return;await window.AdminModeration.blockKeyword(i)&&E()}async function a(){let i=document.querySelector("[data-msgd-reply]"),l=i?i.value.trim():"";if(l)try{let d=await window.csrfFetch("/admin/broadcast/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:l})});if(!d.ok)throw new Error("HTTP "+d.status);window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplySent"),!0),i&&(i.value="")}catch(d){window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplyFailed",{msg:d.message||""}),!1)}}window.AdminMessageDrawer={open:function(i){document.dispatchEvent(new CustomEvent("admin:message-detail-open",{detail:{entry:i}}))},close:E},document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(document.addEventListener("admin:message-detail-open",A),document.addEventListener("keydown",R))})})()});var en=we(()=>{(function(){"use strict";let c="danmu.notifications.read",h="danmu.notifications.archived",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(o){return String(o).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},T={items:[],refreshTimer:0};function B(o){try{let e=localStorage.getItem(o);if(!e)return new Set;let n=JSON.parse(e);return new Set(Array.isArray(n)?n:[])}catch{return new Set}}function A(o,e){try{localStorage.setItem(o,JSON.stringify(Array.from(e)))}catch{}}function N(o){let e=B(c);e.add(o),A(c,e)}async function E(){let o=[R().catch(function(){return[]}),y().catch(function(){return[]}),w().catch(function(){return[]}),D().catch(function(){return[]})],n=(await Promise.all(o)).flat();n.sort(function(t,u){return(u.ts||0)-(t.ts||0)}),T.items=n,_(),v()&&p()}async function R(){let o=await fetch("/admin/integrations/fire-token/audit",{credentials:"same-origin"});if(!o.ok)return[];let e=await o.json();return(Array.isArray(e.events)?e.events:[]).map(function(t,u){let S=(Number(t.ts)||0)*1e3,C="tok-"+(t.ts||u)+"-"+(t.kind||"x"),b=t.kind||"?",L="info",O=ServerI18n.t("notifTitleFireTokenEvent");if(b==="rotated")L="info",O=ServerI18n.t("notifTitleFireTokenRotated");else if(b==="revoked")L="warn",O=ServerI18n.t("notifTitleFireTokenRevoked");else if(b==="toggled"){let Y=t.meta&&t.meta.enabled;L=Y?"good":"warn",O=ServerI18n.t("notifTitleFireTokenToggled",{state:Y?ServerI18n.t("notifStateEnabled"):ServerI18n.t("notifStateDisabled")})}return{id:C,sev:L,src:"Fire Token",ts:S,title:O,desc:ServerI18n.t("notifDescEventType",{kind:b})+(t.meta?" \xB7 "+JSON.stringify(t.meta):""),raw:t}})}function F(o){let e=typeof o=="string"?o:JSON.stringify(o||""),n=5381;for(let t=0;t<e.length;t++)n=(n<<5)+n+e.charCodeAt(t)>>>0;return n.toString(36)}function $(o,e,n){return o+(e.id?String(e.id):n)}async function y(){let o=await fetch("/admin/filters/events",{credentials:"same-origin"});if(!o.ok)return[];let e=await o.json();return(Array.isArray(e.events)?e.events:[]).map(function(t,u){let S=(Number(t.ts)||0)*1e3,C="flt-"+(t.ts||0)+"-"+(t.seq!=null?"s"+t.seq:(t.action||"x")+"-"+F([t.rule_id,t.text_excerpt])),b=t.action||"match";return{id:C,sev:b==="drop"?"warn":"info",src:"Moderation",ts:S,title:ServerI18n.t("notifTitleFilterHit",{action:b}),desc:ServerI18n.t("notifDescFilterHit",{rule:t.rule_id||"?",text:(t.text_excerpt||"").slice(0,60)}),raw:t}})}async function w(){let o=await fetch("/admin/audit?source=webhooks&limit=100",{credentials:"same-origin"});if(!o.ok)return[];let e=await o.json();return(Array.isArray(e.events)?e.events:[]).map(function(t,u){let S=(Number(t.ts)||0)*1e3,C=String(t.kind||"?");return{id:$("wh-",t,(t.ts||0)+"-"+C+"-"+F([t.actor,t.meta])),sev:C==="unregister"?"warn":"info",src:"Webhooks",ts:S,title:ServerI18n.t("notifTitleWebhookEvent",{kind:C}),desc:ServerI18n.t("notifDescWebhookEvent",{actor:t.actor||"system"})+(t.meta?" \xB7 "+JSON.stringify(t.meta):""),raw:t}})}async function D(){let o=await fetch("/admin/audit?limit=120",{credentials:"same-origin"});if(!o.ok)return[];let e=await o.json(),n=Array.isArray(e.events)?e.events:[],t=new Set(["auth","broadcast","system","session","sessions"]);return n.filter(function(u){return t.has(String(u.source||""))?!(String(u.source)==="auth"&&(u.kind==="login"||u.kind==="logout")):!1}).map(function(u){let S=(Number(u.ts)||0)*1e3,C=String(u.kind||"?"),b=$("sys-",u,(u.ts||0)+"-"+(u.source||"x")+"-"+C+"-"+F([u.actor,u.meta])),L=C==="login_failed"?"warn":"info",O=u.source==="broadcast"&&C==="mode_changed"?u.meta?.to:null;return{id:b,sev:L,src:"System",ts:S,title:O==="live"?ServerI18n.t("uiDisplayEnabled"):O==="standby"?ServerI18n.t("uiDisplayOff"):ServerI18n.t("notifTitleSystemEvent",{kind:C}),desc:ServerI18n.t("notifDescSystemEvent",{source:u.source||"?",actor:u.actor||"system"}),raw:u}})}let k="admin-notif-panel",x={Moderation:{key:"adminNavModeration",hash:"#/moderation"},Webhooks:{key:"adminNavIntegrations",hash:"#/system/webhooks"},"Fire Token":{key:"adminNavIntegrations",hash:"#/system/integrations"},System:{key:"adminNavSystem",hash:"#/events"}};function P(o){let e=x[o];return e?ServerI18n.t(e.key):o}function U(){let o=B(c),e=B(h);return T.items.filter(n=>!o.has(n.id)&&!e.has(n.id))}function _(){let o=document.querySelector("[data-notif-badge]");if(!o)return;let e=U().length;o.textContent=e>99?"99+":String(e),o.hidden=e===0}function p(){let o=document.getElementById(k);if(!o)return;let e=o.contains(document.activeElement)?document.activeElement:null,n=U().slice(0,20),t=n.length?n.map(u=>{let S=x[u.src];return'<li class="admin-notif__item" data-sev="'+f(u.sev)+'"><div class="admin-notif__text">'+f(u.title)+'</div><div class="admin-notif__meta">'+f(P(u.src))+" \xB7 "+f(r(u.ts))+"</div>"+(S?'<button type="button" class="admin-notif__action" data-notif-go="'+f(S.hash)+'" data-notif-id="'+f(u.id)+'">'+f(ServerI18n.t("notifViewBtn"))+"</button>":"")+"</li>"}).join(""):'<li class="admin-notif__empty">'+f(ServerI18n.t("notifEmpty"))+"</li>";o.innerHTML='<div class="admin-notif__head"><span class="admin-notif__title">'+f(ServerI18n.t("adminRouteTitle_notifications"))+'</span><button type="button" class="admin-notif__readall" data-notif-readall>'+f(ServerI18n.t("notifMarkAllRead"))+'</button></div><ul class="admin-notif__list">'+t+"</ul>",e&&(Array.from(o.querySelectorAll("[data-notif-id]")).find(S=>S.dataset.notifId===e.dataset.notifId)||o.querySelector("[data-notif-readall]")).focus({preventScroll:!0})}function r(o){if(!o)return"\u2014";let e=(Date.now()-o)/1e3;return e<60?ServerI18n.t("notifTimeSecAgo",{n:Math.floor(e)}):e<3600?ServerI18n.t("notifTimeMinAgo",{n:Math.floor(e/60)}):e<86400?ServerI18n.t("notifTimeHourAgo",{n:Math.floor(e/3600)}):ServerI18n.t("notifTimeDayAgo",{n:Math.floor(e/86400)})}function v(){let o=document.getElementById(k);return!!o&&!o.hidden}function s(){let o=document.getElementById(k);o&&(p(),o.hidden=!1,document.getElementById("admin-notif-bell")?.setAttribute("aria-expanded","true"),o.querySelector("[data-notif-readall]").focus({preventScroll:!0}),T.refreshTimer||(T.refreshTimer=setInterval(E,3e4)))}function a(){(location.hash||"").replace(/^#\/?/,"").split("/")[0]==="notifications"&&s()}function i(){let o=document.getElementById(k),e=document.getElementById("admin-notif-bell");e?.setAttribute("aria-expanded","false"),o?.contains(document.activeElement)&&e?.focus({preventScroll:!0}),o&&(o.hidden=!0),T.refreshTimer&&(clearInterval(T.refreshTimer),T.refreshTimer=0)}function l(){v()?i():s()}function d(){let o=document.querySelector(".admin-dash-topbar-actions");if(!o||document.getElementById("admin-notif-bell"))return;let e=document.createElement("button");if(e.id="admin-notif-bell",e.type="button",e.className="admin-dash-search is-icon-only admin-notif-bell",e.setAttribute("aria-haspopup","dialog"),e.setAttribute("aria-controls",k),e.setAttribute("aria-expanded",String(v())),e.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),e.title=ServerI18n.t("adminRouteTitle_notifications"),e.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10a6.5 6.5 0 0 1 13 0c0 4 2 5 2 7h-17c0-2 2-3 2-7ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1.5"/></svg><span class="admin-notif-bell__badge" data-notif-badge hidden>0</span>',o.insertBefore(e,o.firstChild),!document.getElementById(k)){let n=document.createElement("div");n.id=k,n.className="admin-notif",n.setAttribute("role","dialog"),n.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),n.hidden=!0,document.body.appendChild(n)}_(),a()}function m(){document.addEventListener("click",o=>{if(o.target.closest("#admin-notif-bell")){o.preventDefault(),l();return}let e=o.target.closest("[data-notif-go]");if(e){N(e.dataset.notifId),i(),location.hash=e.dataset.notifGo,_();return}if(o.target.closest("[data-notif-readall]")){U().forEach(n=>N(n.id)),p(),_();return}v()&&!o.target.closest("#"+k)&&i()}),document.addEventListener("keydown",o=>{o.key==="Escape"&&v()&&i()}),window.addEventListener("hashchange",a),a()}function g(){d(),E()}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(d).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),m(),g()})})()});var tn=we(()=>{(function(){"use strict";let c="sec-audit-overview",h=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},f={auth:{label:"Auth"},fire_token:{label:"Fire Token"},broadcast:{label:"Desktop"},moderation:{label:"Moderation"},session:{label:"Session"}},T={events:[],filterActor:"all",filterSeverity:"all"};function B(){return`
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
      </div>`}function A(s){if(!s)return"\u2014";try{let a=new Date(Number(s)*1e3),i=String(a.getHours()).padStart(2,"0"),l=String(a.getMinutes()).padStart(2,"0"),d=String(a.getSeconds()).padStart(2,"0");return`${i}:${l}:${d}`}catch{return"\u2014"}}function N(s){let a=String(s.action||s.kind||"").toLowerCase();return/(block|ban|revoke|delete|kick|reject|drop)/.test(a)?"danger":/(fail|error|timeout|warn|rate|deny|denied|limit)/.test(a)?"warn":"info"}function E(s){return s==="danger"?"var(--hud-crimson, #f87171)":s==="warn"?"var(--hud-amber, #fbbf24)":"var(--color-text-muted, #94a3b8)"}function R(s){return T.filterActor==="all"||String(s.actor||"").toLowerCase()===T.filterActor}function F(s){return T.filterSeverity==="all"||N(s)===T.filterSeverity}function $(){return T.events.filter(function(s){return R(s)&&F(s)})}function y(s){let a=s&&s.meta&&typeof s.meta=="object"?s.meta:{};return a.target||a.keyword||a.fp||a.fingerprint||a.name||a.mode||a.session||a.hook_id||s.target||""}function w(s,a){let i=s!=null,l=a!=null;if(!i&&!l)return"";let d=i?h(JSON.stringify(s)):"",m=l?h(JSON.stringify(a)):"";return i?`<span class="admin-audit-diff"><span class="admin-audit-diff-b">${d}</span> \u2192 <span class="admin-audit-diff-a">${m}</span></span>`:`<span class="admin-audit-diff"><span class="admin-audit-diff-a">${m}</span></span>`}function D(s){let a=s&&s.meta&&typeof s.meta=="object"?s.meta:{},i=[];s.detail&&i.push(`<span>${h(String(s.detail))}</span>`);let l=w(s.before,s.after);l&&i.push(l);let d=Object.assign({},a);if(["target","keyword","fp","fingerprint","name","mode","session","hook_id"].forEach(function(g){delete d[g]}),Object.keys(d).length&&i.push(`<code class="admin-ui-code admin-audit-meta-extra">${h(JSON.stringify(d))}</code>`),!i.length){let g=f[s.source]&&f[s.source].label||s.source||"system";i.push(`<span>${h(String(g))}</span>`)}return i.join(" ")}function k(s){return s==="admin"?"admin-ui-pill admin-audit-row-pill is-admin":s==="system"?"admin-ui-pill admin-audit-row-pill":"admin-ui-pill admin-audit-row-pill is-generic"}function x(){let s=document.querySelector("[data-audit-rows]");if(!s)return;let a=$();if(!a.length){s.innerHTML=`<div class="admin-audit-empty">${ServerI18n.t("auditNoMatch")}</div>`;return}s.innerHTML=a.map(function(i){let l=N(i),d=E(l),m=String(i.actor||"system"),g=y(i);return`
        <div class="admin-ui-timeline-row admin-audit-timeline-row" data-severity="${l}">
          <div class="admin-ui-stamp admin-audit-cell-stamp">
            <span class="admin-ui-time admin-audit-ts">${h(A(i.ts))}</span>
            <span class="admin-ui-dot admin-audit-sev-dot" style="background:${d};box-shadow:0 0 6px ${d}"></span>
          </div>
          <div class="admin-ui-row-body admin-audit-cell-body">
            <div class="admin-ui-row-head admin-audit-row-head">
              <span class="${k(m)}">${h(m)}</span>
              <span class="admin-ui-row-action admin-audit-event-action">${h(String(i.action||i.kind||"\u2014"))}</span>
              ${g?`<span class="admin-ui-target admin-audit-target">\u2192 ${h(String(g))}</span>`:""}
            </div>
            <div class="admin-ui-row-detail admin-audit-row-detail">${D(i)}</div>
          </div>
        </div>`}).join("")}function P(){let s=document.querySelector("[data-audit-summary]");if(!s)return;let a=$().length,i=T.filterActor==="all"?ServerI18n.t("auditAllRoles"):T.filterActor,l=T.filterSeverity==="all"?ServerI18n.t("auditAllLevels"):T.filterSeverity.toUpperCase();s.textContent=ServerI18n.t("auditSummaryLine",{n:a,actor:i,sev:l})}function U(){document.querySelectorAll("[data-audit-actor-filter]").forEach(function(s){s.classList.toggle("is-active",s.dataset.auditActorFilter===T.filterActor)}),document.querySelectorAll("[data-audit-severity-filter]").forEach(function(s){s.classList.toggle("is-active",s.dataset.auditSeverityFilter===T.filterSeverity)})}async function _(){try{let s=await fetch("/admin/audit?limit=200",{credentials:"same-origin"});if(!s.ok)return;let a=await s.json(),i=Array.isArray(a.events)?a.events.slice():[];i.sort(function(l,d){return Number(d.ts||0)-Number(l.ts||0)}),T.events=i,U(),x(),P()}catch{}}function p(){let s=$();if(!s.length){window.showToast&&window.showToast(ServerI18n.t("auditNothingToExport"),!1);return}let a=new Blob([JSON.stringify(s,null,2)],{type:"application/json;charset=utf-8"}),i=URL.createObjectURL(a),l=document.createElement("a");l.href=i,l.download="audit-"+new Date().toISOString().slice(0,10)+".json",document.body.appendChild(l),l.click(),document.body.removeChild(l),setTimeout(function(){URL.revokeObjectURL(i)},1e3),window.showToast&&window.showToast(ServerI18n.t("auditToastExported",{n:s.length}),!0)}function r(){let s=document.getElementById(c);s&&s.addEventListener("click",function(a){let i=a.target.closest("[data-audit-actor-filter]");if(i){T.filterActor=i.dataset.auditActorFilter||"all",U(),x(),P();return}let l=a.target.closest("[data-audit-severity-filter]");if(l){let d=l.dataset.auditSeverityFilter||"all";T.filterSeverity=T.filterSeverity===d?"all":d,U(),x(),P();return}if(a.target.closest("[data-audit-export]")){p();return}a.target.closest("[data-audit-refresh]")&&_()})}function v(){let s=document.getElementById("settings-grid");!s||document.getElementById(c)||(s.insertAdjacentHTML("beforeend",B()),r())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",v),v(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:3e4,tick:_}))})})()});var nn=we(()=>{(function(){"use strict";let c="sec-audience-overview",h=window.AdminUtils&&window.AdminUtils.escapeHtml||function(n){return String(n).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},f=["#38bdf8","#fbbf24","#86efac","#f87171","#94a3b8","#64748b","#334155","#1e293b"],T=20,B={records:[],filter:"all",shown:T,search:"",sort:"msgs",selectedFp:null,detailMessages:[],detailLoading:!1};function A(n){if(!n)return f[0];let t=0;for(let u=0;u<n.length;u++)t=t*31+n.charCodeAt(u)>>>0;return f[t%f.length]}function N(n){if(!n)return"\u2014";let t=typeof n=="number"?n*1e3:new Date(n).getTime();if(!t)return"\u2014";let u=Math.max(0,(Date.now()-t)/1e3);return u<60?Math.floor(u)+"s":u<3600?Math.floor(u/60)+"m":u<86400?Math.floor(u/3600)+"h":Math.floor(u/86400)+"d"}function E(n){return n==="blocked"||n==="high"?"is-danger":n==="mid"?"is-warn":"is-success"}function R(){return`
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
      </div>`}function F(){let n=B.search.trim().toLowerCase(),t=B.records.slice();return n&&(t=t.filter(function(u){return String(u.nickname||"").toLowerCase().indexOf(n)!==-1||String(u.hash||"").toLowerCase().indexOf(n)!==-1})),t.sort(function(u,S){return B.sort==="last_seen"?(Number(S.last_seen)||0)-(Number(u.last_seen)||0):(Number(S.msgs)||0)-(Number(u.msgs)||0)}),B.filter==="all"?t:B.filter==="flagged"?t.filter(function(u){return u.state==="flagged"||u.state==="blocked"}):B.filter==="extension"?t.filter(function(u){return u.fingerprint&&(u.fingerprint.indexOf("slido")===0||u.fingerprint.indexOf("ext_")===0)}):t}function $(){let n=document.querySelector("[data-aud-stats]");if(!n)return;let t=B.records,u=t.length,S=t.filter(function(O){return O.state==="flagged"}).length,C=t.filter(function(O){return O.state==="blocked"}).length,b=t.reduce(function(O,Y){return O+(Number(Y.msgs)||0)},0),L=t.filter(function(O){let Y=O.last_seen;if(!Y)return!1;let H=typeof Y=="number"?Y*1e3:new Date(Y).getTime();return(Date.now()-H)/1e3<300}).length;n.innerHTML=`
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatCurrentFp")}</div><div class="v">${u}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatActive5min")}</div><div class="v" style="color: var(--color-ink-success)">${L}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatTotalMsgs")}</div><div class="v" style="color: var(--color-ink-accent)">${b}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatFlagged")}</div><div class="v" style="color: var(--color-ink-warning)">${S}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatBlocked")}</div><div class="v" style="color: var(--color-ink-error)">${C}</div></div>`}function y(){let n=document.querySelector("[data-aud-filters]");if(!n)return;let t=B.records.length,u=B.records.filter(function(S){return S.state==="flagged"||S.state==="blocked"}).length;n.innerHTML=`
      <button type="button" class="admin-ui-chip admin-aud-filter ${B.filter==="all"?"is-active":""}" data-aud-filter="all">${ServerI18n.t("audienceFilterAll",{n:t})}</button>
      <button type="button" class="admin-ui-chip admin-aud-filter ${B.filter==="flagged"?"is-active":""}" data-aud-filter="flagged">${ServerI18n.t("audienceFilterFlagged",{n:u})}</button>`}let w="__anon__";function D(n){let t=(n.nickname||"").trim();return!t||t==="\u533F\u540D"}function k(n){let t=n.hash||n.fingerprint||"";return t?t.length>9?t.slice(0,4)+"\u2026"+t.slice(-4):t:"\u2014"}function x(){let n=[],t=[];return F().forEach(function(u){D(u)?t.push(u):n.push(u)}),t.length&&n.push({_anonGroup:!0,_count:t.length,fingerprint:w,msgs:t.reduce(function(u,S){return u+(Number(S.msgs)||0)},0),blocked:t.reduce(function(u,S){return u+(Number(S.blocked)||0)},0),last_seen:Math.max.apply(null,t.map(function(u){return u.last_seen||0})),state:t.some(function(u){return u.state==="blocked"})?"blocked":"active"}),n}function P(){let n=document.querySelector("[data-aud-list]"),t=document.querySelector("[data-aud-summary]");if(!n)return;let u=x(),S=Math.min(u.length,B.shown);if(t&&(t.textContent=ServerI18n.t("audienceShownOfTotal",{n:S,total:u.length})),u.length===0){n.innerHTML="";let O=window.AdminEmpty.render("audience");O.dataset.emptyKind="audience",n.appendChild(O);return}let C=`
      <div class="admin-aud-row admin-aud-row--head">
        <span class="col col-avatar"></span>
        <span class="col col-nick">${ServerI18n.t("audienceColViewer")}</span>
        <span class="col col-fp">${ServerI18n.t("audienceColDeviceId")}</span>
        <span class="col col-msgs">${ServerI18n.t("audienceColMsgs")}</span>
        <span class="col col-blocked">${ServerI18n.t("audienceColBlocked")}</span>
        <span class="col col-seen">${ServerI18n.t("audienceColLastSeen")}</span>
        <span class="col col-actions"></span>
      </div>`,b=u.slice(0,S).map(function(O){let Y=O.fingerprint||"\u2014",H=O.state==="blocked",G=O._anonGroup?ServerI18n.t("audienceAnonymous"):(O.nickname||"").trim(),I=O._anonGroup?"?":G.slice(0,1),M=A(Y);return`
        <div class="admin-aud-row${B.selectedFp===Y?" is-selected":""}" data-aud-row data-aud-fp="${h(Y)}">
          <span class="col col-avatar">
            <span class="avatar" style="background:${M}">${h(I)}</span>
          </span>
          <span class="col col-nick">
            <span class="nick">${h(G)}</span>
            ${O._anonGroup?`<span class="admin-aud-count">${ServerI18n.t("audienceAnonCount",{n:O._count})}</span>`:""}
            ${H&&!O._anonGroup?`<span class="admin-aud-blockedtag">${ServerI18n.t("audienceBlockedTag")}</span>`:""}
          </span>
          <span class="col col-fp">${O._anonGroup?"\u2014":h(k(O))}</span>
          <span class="col col-msgs">${Number(O.msgs)||0}</span>
          <span class="col col-blocked">${Number(O.blocked)||0}</span>
          <span class="col col-seen">${h(N(O.last_seen))}</span>
          <span class="col col-actions">
            ${O._anonGroup?"":`<button type="button" class="admin-ui-action is-danger admin-aud-action" data-aud-action="ban" data-aud-fp="${h(Y)}">${ServerI18n.t("audienceBanBtn")}</button>`}
          </span>
        </div>`}).join(""),L=u.length>S?`<button type="button" class="admin-aud-more" data-aud-action="more">${ServerI18n.t("audienceLoadMore")}</button>`:"";n.innerHTML=C+b+L}function U(n){return n&&B.records.find(function(t){return t.fingerprint===n})||null}function _(n){if(!n)return{level:"normal",color:"var(--hud-lime)",label:"NORMAL",rules:[]};let t=[],u=Number(n.msgs)||0,S=n.fingerprint||"";n.state==="blocked"&&t.push(ServerI18n.t("audienceRuleBlocked")),n.state==="flagged"&&t.push(ServerI18n.t("audienceRuleFlagged")),u>=25?t.push(ServerI18n.t("audienceRuleMsgOver",{n:u})):u>=15&&t.push(ServerI18n.t("audienceRuleMsgNear",{n:u}));let C=B.records.filter(function(Y){return Y.ip&&n.ip&&Y.ip===n.ip}).length;C>=3&&t.push(ServerI18n.t("audienceRuleSameIp",{n:C})),(S.indexOf("slido")===0||S.indexOf("ext_")===0)&&t.push(ServerI18n.t("audienceRuleBridge")),(n.nickname==="\u533F\u540D"||!n.nickname)&&t.push(ServerI18n.t("audienceRuleNoNick"));let b="normal",L="var(--hud-lime)",O="NORMAL";return n.state==="blocked"?(b="blocked",L="var(--hud-crimson)",O="BLOCKED"):n.state==="flagged"||u>=25?(b="high",L="var(--hud-crimson)",O="HIGH RISK"):(u>=15||C>=3)&&(b="mid",L="var(--hud-amber)",O="MID"),{level:b,color:L,label:O,rules:t}}async function p(n){B.detailLoading=!0;try{let t=await fetch("/admin/history?hours=1&limit=200",{credentials:"same-origin"});if(!t.ok){B.detailMessages=[];return}let u=await t.json(),S=Array.isArray(u.records)?u.records:[],C=Date.now()-300*1e3;B.detailMessages=S.filter(function(b){return(b.fingerprint||"")!==n?!1:(b.timestamp?new Date(b.timestamp).getTime():0)>=C}).slice(0,8)}catch{B.detailMessages=[]}finally{B.detailLoading=!1}}function r(){let n=document.querySelector("[data-aud-detail]");if(!n)return;let t=B.selectedFp;if(!t){n.hidden=!0,n.innerHTML="";return}let u=U(t);if(!u){B.selectedFp=null,n.hidden=!0;return}n.hidden=!1;let S=_(u);n.dataset.riskLevel=S.level;let C=A(t),b=!u.nickname||u.nickname==="\u533F\u540D",L=b?ServerI18n.t("audienceAnonymous"):u.nickname,O=b?"?":L.slice(0,1),Y="fp:"+(t||"").slice(0,8),H=S.rules.length?S.rules.map(function(I){return"<li>"+h(I)+"</li>"}).join(""):'<li class="ok">'+ServerI18n.t("audienceNoFlags")+"</li>",G="";B.detailLoading?G='<div class="admin-aud-detail-loading">'+ServerI18n.t("audienceDetailLoadingMsgs")+"</div>":B.detailMessages.length===0?G='<div class="admin-aud-detail-empty">'+ServerI18n.t("audienceDetailNoMsgs")+"</div>":G=B.detailMessages.map(function(I){let M=I.muted?"MASKED":I.banned?"BLOCKED":"SHOWN",K=I.muted?"var(--hud-amber)":I.banned?"var(--hud-crimson)":"var(--hud-lime)",j=I.timestamp?new Date(I.timestamp).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014";return'<div class="admin-aud-detail-msg"><span class="ts">'+h(j)+'</span><span class="m">'+h(I.text||"")+'</span><span class="s" style="color:'+K+'">'+M+"</span></div>"}).join(""),n.innerHTML='<div class="admin-aud-detail-head"><span class="admin-ui-pill admin-aud-risk-pill '+E(S.level)+'">'+h(S.label)+'</span><button type="button" class="admin-ui-action admin-aud-detail-close" data-aud-action="close-detail" aria-label="'+ServerI18n.t("audienceCloseAria")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-aud-detail-id"><span class="avatar" style="background:'+C+'">'+h(O)+'</span><div><div class="nick">'+h(L)+'</div><div class="fp">'+h(Y)+'</div></div></div><div class="admin-aud-detail-flag" data-risk="'+S.level+'"><div class="hd">'+ServerI18n.t("audienceFlagHeader",{n:S.rules.length})+"</div><ul>"+H+'</ul></div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailMsgsLabel")+'</div><div class="admin-aud-detail-messages">'+G+'</div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailActionsLabel")+'</div><div class="admin-aud-detail-actions"><button type="button" class="admin-ui-action is-danger is-block admin-aud-detail-action" data-aud-action="detail-ban" data-aud-fp="'+h(t)+'">'+ServerI18n.t("audienceActionBanFp")+'</button><button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="detail-mask" data-aud-fp="'+h(t)+'">'+ServerI18n.t("audienceActionMask")+"</button>"+(u.is_kicked?'<button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="unkick" data-aud-fp="'+h(t)+'">'+ServerI18n.t("audienceActionUnkick")+"</button>":'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="kick" data-aud-fp="'+h(t)+'">'+ServerI18n.t("audienceActionKick")+"</button>")+'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="flag" data-aud-fp="'+h(t)+'" data-aud-flagged="'+(u.is_flagged?"true":"false")+'">'+(u.is_flagged?ServerI18n.t("audienceActionUnflag"):ServerI18n.t("audienceActionFlag"))+'</button><button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="detail-safe" data-aud-fp="'+h(t)+'">'+ServerI18n.t("audienceActionSafe")+"</button></div>"}function v(n){B.selectedFp=n,B.detailMessages=[],r(),p(n).then(r)}async function s(){try{let n=await fetch("/admin/audience/list?limit=500",{credentials:"same-origin"});if(!n.ok)return;let t=await n.json();B.records=Array.isArray(t.entries)?t.entries:[],B.serverStats=t&&t.stats||null,$(),y(),P(),B.selectedFp&&r()}catch{}}async function a(n,t,u){if(n)try{let S=await window.csrfFetch("/admin/audience/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:n,flagged:!!t,note:u||""})});if(!S.ok)throw new Error("HTTP "+S.status);window.showToast&&window.showToast(t?ServerI18n.t("audienceToastFlagged",{fp:n.slice(0,8)}):ServerI18n.t("audienceToastUnflagged",{fp:n.slice(0,8)}),!0),s()}catch(S){window.showToast&&window.showToast(ServerI18n.t("audienceToastFlagFailed",{msg:S.message||""}),!1)}}async function i(n,t){if(!n||n==="\u2014")return;let u=t??(window.prompt(ServerI18n.t("audienceKickPrompt",{fp:n.slice(0,8)}),"")||"");if(u!==null)try{let S=await window.csrfFetch("/admin/audience/kick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:n,reason:u})});if(!S.ok)throw new Error("HTTP "+S.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastKicked",{fp:n.slice(0,8)}),!0),s()}catch(S){window.showToast&&window.showToast(ServerI18n.t("audienceToastKickFailed",{msg:S.message||""}),!1)}}async function l(n){if(!(!n||!await window.HudConfirm?.open({icon:"\u21A9",title:ServerI18n.t("audienceUnkickTitle"),subtitle:ServerI18n.t("cfmSubUnkick"),severity:"warn",body:ServerI18n.t("audienceUnkickBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+h(n.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceUnkickTitle")})))try{let u=await window.csrfFetch("/admin/audience/unkick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:n})});if(!u.ok)throw new Error("HTTP "+u.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkicked"),!0),s()}catch(u){window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkickFailed",{msg:u.message||""}),!1)}}async function d(n){if(!(!n||n==="\u2014"))try{let t=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"fingerprint",pattern:n,action:"block",priority:0,enabled:!0})});if(!t.ok)throw new Error("HTTP "+t.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastMasked",{fp:n.slice(0,8)}),!0),s()}catch(t){window.showToast&&window.showToast(ServerI18n.t("audienceToastMaskFailed",{msg:t.message||""}),!1)}}async function m(n){if(!(!n||n==="\u2014"))try{let t=await fetch("/admin/filters/list",{credentials:"same-origin"});if(!t.ok)throw new Error("HTTP "+t.status);let u=await t.json(),C=(Array.isArray(u.rules)?u.rules:[]).filter(function(L){return L&&L.type==="fingerprint"&&L.pattern===n});if(C.length===0){window.showToast&&window.showToast(ServerI18n.t("audienceToastNoRules"),!0);return}let b=0;for(let L of C)(await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:L.rule_id||L.id})}).catch(function(){return{ok:!1}})).ok&&(b+=1);window.showToast&&window.showToast(ServerI18n.t("audienceToastRulesCleared",{n:b,fp:n.slice(0,8)}),!0),s()}catch(t){window.showToast&&window.showToast(ServerI18n.t("audienceToastClearFailed",{msg:t.message||""}),!1)}}async function g(n){if(!(!n||n==="\u2014"||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("audienceBanTitle"),subtitle:ServerI18n.t("cfmSubBanFp"),severity:"danger",body:ServerI18n.t("audienceBanBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+h(n.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceBanConfirm")})))try{let u=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"fingerprint",value:n})});if(!u.ok)throw new Error("HTTP "+u.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastBanned",{fp:n.slice(0,8)}),!0),s()}catch(u){window.showToast&&window.showToast(ServerI18n.t("audienceToastBanFailed",{msg:u.message||""}),!1)}}function o(){let n=document.getElementById(c);n&&(n.addEventListener("input",function(t){let u=t.target.closest("[data-aud-search]");u&&(B.search=u.value||"",B.shown=T,P())}),n.addEventListener("change",function(t){let u=t.target.closest("[data-aud-sort]");u&&(B.sort=u.value,P())}),n.addEventListener("click",function(t){let u=t.target.closest("[data-aud-filter]");if(u){B.filter=u.dataset.audFilter,B.shown=T,y(),P();return}let S=t.target.closest("[data-aud-action='ban']");if(S){t.stopPropagation(),g(S.dataset.audFp);return}if(t.target.closest("[data-aud-action='refresh']")){s();return}if(t.target.closest("[data-aud-action='more']")){B.shown+=T,P();return}if(t.target.closest("[data-aud-action='close-detail']")){B.selectedFp=null,r();return}let O=t.target.closest("[data-aud-action='detail-ban']");if(O){g(O.dataset.audFp);return}let Y=t.target.closest("[data-aud-action='detail-mask']");if(Y){d(Y.dataset.audFp);return}let H=t.target.closest("[data-aud-action='detail-safe']");if(H){m(H.dataset.audFp);return}let G=t.target.closest("[data-aud-action='flag']");if(G){t.stopPropagation(),a(G.dataset.audFp,G.dataset.audFlagged!=="true");return}let I=t.target.closest("[data-aud-action='kick']");if(I){t.stopPropagation(),i(I.dataset.audFp);return}let M=t.target.closest("[data-aud-action='unkick']");if(M){t.stopPropagation(),l(M.dataset.audFp);return}let K=t.target.closest("[data-aud-row]");if(!(K&&K.dataset.audFp===w)&&K&&!t.target.closest("button")){v(K.dataset.audFp);return}}))}function e(){let n=document.getElementById("settings-grid");!n||document.getElementById(c)||(n.insertAdjacentHTML("beforeend",R()),o())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",e),e(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(c),intervalMs:15e3,tick:s}))})})()});var an=we(()=>{(function(){"use strict";let c=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],h={ArrowUp:"\u25B2",ArrowDown:"\u25BC",ArrowLeft:"\u25C0",ArrowRight:"\u25B6",b:"B",a:"A"},f=2500,T=0,B=0,A=null;function N(){if(A)return A;let y=document.createElement("div");return y.className="admin-konami-hud",y.setAttribute("aria-hidden","true"),y.innerHTML=`
      <div class="admin-konami-hud-label">Konami</div>
      <div class="admin-konami-hud-keys"></div>
      <div class="admin-konami-hud-progress"></div>
    `,document.body.appendChild(y),A=y,y}function E(){if(T===0){A&&A.classList.remove("is-on");return}let y=N();y.classList.add("is-on");let w=y.querySelector(".admin-konami-hud-keys");w&&(w.innerHTML=c.map((k,x)=>`<span class="admin-konami-hud-key ${x<T?"is-filled":""}">${h[k]}</span>`).join(""));let D=y.querySelector(".admin-konami-hud-progress");if(D){let k=Math.round(T/c.length*100);D.style.width=k+"%"}}function R(y){T=0,B&&(clearTimeout(B),B=0),y||E()}function F(){B&&clearTimeout(B),B=setTimeout(()=>R(),f)}async function $(){try{let y=await window.csrfFetch("/admin/konami/trigger",{method:"POST"});if(!y.ok)throw new Error("HTTP "+y.status);window.showToast&&window.showToast(ServerI18n.t("konamiToastFired"),!0)}catch(y){console.warn("[konami] trigger failed:",y&&y.message),window.showToast&&window.showToast(ServerI18n.t("konamiToastFailed"),!1)}}document.addEventListener("keydown",y=>{let w=y.target;if(w&&(w.tagName==="INPUT"||w.tagName==="TEXTAREA"||w.isContentEditable))return;let D=c[T];if(!(y.key===D||D==="b"&&y.key.toLowerCase()==="b"||D==="a"&&y.key.toLowerCase()==="a")){T=y.key===c[0]?1:0,E(),T>0?F():B&&(clearTimeout(B),B=0);return}if(T++,E(),T>=c.length){R(!0),$();return}F()}),window.AdminKonami={trigger:$}})()});var sn=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function h(d){return d==="default"?`<span class="hud-pill is-default">${ServerI18n.t("fontTypeDefault")}</span>`:d==="enabled"?`<span class="hud-pill is-lime">${ServerI18n.t("fontsPillOn")}</span>`:d==="system"?`<span class="hud-pill">${ServerI18n.t("fontsPillSystem")}</span>`:`<span class="hud-pill">${ServerI18n.t("fontsPillOff")}</span>`}function f(){let d=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,m=d?'<input type="file" id="adminFontFileInput" accept=".ttf,.otf,.woff2" class="hidden" />':"";return`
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
                ${d?`<label for="adminFontFileInput" class="admin-ui-action admin-font-upload-action" style="cursor:pointer" title="${c(ServerI18n.t("uploadFont"))}">${ServerI18n.t("uploadFont")}</label>${m}`:""}
                <span id="fontsTotalSize" style="margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted);letter-spacing:0.12em">${ServerI18n.t("fontsTotalPlaceholder")}</span>
              </div>
            </div>
            <div id="adminFontEmptyStateHost"></div>
            ${d?`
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
    `}var T=null,B=[];function A(d,m){var g=document.getElementById("adminFontEmptyStateHost");if(!g)return;if((d||[]).some(n=>n.type==="uploaded")){g.innerHTML="";return}g.innerHTML="";var e=window.AdminEmpty.renderCustom({icon:"\u2302",title:ServerI18n.t("fontsEmptyTitle"),desc:ServerI18n.t("fontsEmptyDesc"),actionLabel:m?"\u21EA "+ServerI18n.t("uploadFont"):void 0,action:function(){var n=document.getElementById("adminFontFileInput");n&&n.click()},extra:ServerI18n.t("fontsSupportedFormats")+" \xB7 WOFF2 \xB7 WOFF \xB7 TTF \xB7 OTF"});e.dataset.emptyKind="fonts",g.appendChild(e)}function N(d,m){let g=d.weight||"\u2014",o=d.sizeLabel||"\u2014",e=d.foundry||(d.type==="system"?"System":d.type==="default"?"Google / Noto":"Uploaded"),n=d.format||"\u2014",t=d.status||d.type,u=`font-family: "${c(d.name)}", sans-serif;`,S=h(t),C=[];if(m){if(t!=="default"&&C.push(`<button class="admin-font-default-btn admin-ui-action" data-name="${c(d.name)}">${ServerI18n.t("fontsSetDefaultBtn")}</button>`),t!=="default"){let b=t==="enabled"||t==="system",L=b?ServerI18n.t("fontsToggleOff"):ServerI18n.t("fontsToggleOn");C.push(`<button class="admin-font-toggle-btn admin-ui-action" data-name="${c(d.name)}" data-enabled="${b?"true":"false"}">${L}</button>`)}d.type==="uploaded"&&(C.push(`<button class="admin-font-subset-btn admin-ui-action" data-name="${c(d.name)}" title="${c(ServerI18n.t("fontsSubsetBtnTitle"))}">${ServerI18n.t("fontsSubsetBtn")}</button>`),C.push(`<button class="admin-font-delete-btn admin-ui-action is-danger" data-name="${c(d.name)}">${c(ServerI18n.t("deleteBtn"))}</button>`))}return`<div class="hud-table-row" data-font="${c(d.name)}"><div class="min-w-0"><div style="font-size:16px;color:var(--color-text-strong);${u}" class="truncate">${c(d.name)}</div><div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;font-family:var(--font-mono)">${ServerI18n.t("fontsRowSample")}</div>`+(C.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${C.join("")}</div>`:"")+`</div><span style="font-size:13px;color:var(--color-text-strong)">${c(e)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">${c(g)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong)">${c(o)}</span><span class="hud-pill" style="text-transform:uppercase;justify-self:start">${c(n)}</span><div style="text-align:right">${S}</div></div>`}let E=null,R={latin:{label:"Latin",glyphs:"224",estSize:"48 KB"},latin_ext:{label:"Latin Ext",glyphs:"608",estSize:"120 KB"},cjk_common:{labelKey:"fontsSubsetLabelCjkCommon",glyphs:"20,992",estSize:"1.8 MB"},cjk_full:{labelKey:"fontsSubsetLabelCjkFull",glyphs:"29,810",estSize:"2.6 MB"},kana:{labelKey:"fontsSubsetLabelKana",glyphs:"352",estSize:"84 KB"},hangul:{labelKey:"fontsSubsetLabelHangul",glyphs:"11,400",estSize:"1.4 MB"}};async function F(){if(E)return E;try{let d=await fetch("/admin/fonts/subset/presets",{credentials:"same-origin"});return d.ok?(E=(await d.json()).presets||{},E):{}}catch{return{}}}function $(d){return!d||!Number.isFinite(d)?"\u2014":d<1024?d+" B":d<1024*1024?(d/1024).toFixed(1)+" KB":(d/(1024*1024)).toFixed(2)+" MB"}async function y(d){if(!window.HudConfirm){window.showToast?.(ServerI18n.t("fontsToastNeedsModal"),!1);return}let m=await F();if(!Object.keys(m).length){window.showToast?.(ServerI18n.t("fontsToastNoPresets"),!1);return}let g=new Set(["cjk_common","latin"]),o="",e=document.createElement("div");e.className="admin-font-subset-modal-body";let n=()=>{let S=Object.keys(m).map(b=>{let L=R[b]||{label:b,glyphs:"\u2014",estSize:"\u2014"},O=L.labelKey?ServerI18n.t(L.labelKey):L.label,Y=g.has(b);return`
          <label class="admin-font-subset-chip${Y?" is-active":""}" data-subset-preset="${b}">
            <span class="admin-font-subset-chip-check">${Y?"\u2713":""}</span>
            <span class="admin-font-subset-chip-label">${c(O)}</span>
            <span class="admin-font-subset-chip-range">${c(m[b])}</span>
            <span class="admin-font-subset-chip-meta">${L.glyphs} glyphs \xB7 ${L.estSize}</span>
          </label>`}).join("");e.innerHTML=`
        <div class="admin-font-subset-target">
          <span class="admin-font-subset-target-glyph">${ServerI18n.t("fontsSubsetTargetGlyph")}</span>
          <div>
            <div class="admin-ui-monolabel">${ServerI18n.t("mlFont")}</div>
            <div class="admin-font-subset-target-name">${c(d)}</div>
          </div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsSubsetPresetsLabel")} \xB7 ${ServerI18n.t("fontsSecPresets")}</div>
          <div class="admin-font-subset-chips">${S}</div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsCustomRangeLabel")}${ServerI18n.t("fontsSecUnicodeRange")}</div>
          <textarea class="admin-font-subset-custom" data-subset-custom
            placeholder="U+4E00-9FFF, U+FF00-FFEF">${c(o)}</textarea>
          <div class="admin-font-subset-hint">${ServerI18n.t("fontsSubsetCustomHint")}</div>
        </div>
        <div class="admin-font-subset-warn">${ServerI18n.t("fontsSubsetWarn")}</div>`,e.querySelectorAll("[data-subset-preset]").forEach(b=>{b.addEventListener("click",L=>{L.preventDefault();let O=b.dataset.subsetPreset;g.has(O)?g.delete(O):g.add(O),n()})});let C=e.querySelector("[data-subset-custom]");C&&C.addEventListener("input",()=>{o=C.value})};if(n(),!await window.HudConfirm.open({icon:"\u2297",title:ServerI18n.t("fontsSubsetModalTitle"),subtitle:ServerI18n.t("cfmSubFontSubset"),severity:"warn",confirmLabel:ServerI18n.t("fontsSubsetGenerateBtn"),cancelLabel:ServerI18n.t("cancel"),body:e,width:540}))return;let u=[];if(g.forEach(S=>{m[S]&&u.push(m[S])}),o.trim()&&u.push(o.trim()),!u.length){window.showToast?.(ServerI18n.t("fontsToastNeedPresetOrRange"),!1);return}await w(d,u.join(","))}async function w(d,m){try{window.showToast?.(ServerI18n.t("fontsToastSubsetting",{name:d}),!0);let g=await window.csrfFetch(`/admin/fonts/${encodeURIComponent(d)}/subset`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({unicode_range:m})}),o=await g.json().catch(()=>({}));if(g.status===503){window.showToast?.(ServerI18n.t("fontsToastMissingFontTools"),!1);return}if(!g.ok){window.showToast?.(o.error||ServerI18n.t("fontsToastSubsetFailedHttp",{status:g.status}),!1);return}let e=o.saved_bytes||0,n=Math.round((o.saved_ratio||0)*100);window.showToast?.(ServerI18n.t("fontsToastSubsetDone",{name:d,before:$(o.original_size),after:$(o.new_size),pct:n}),!0),x()}catch(g){window.showToast?.(ServerI18n.t("fontsToastSubsetFailed",{msg:g.message||ServerI18n.t("fontsUnknownError")}),!1)}}async function D(d){try{let m=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"FontFamily",index:3,value:d})});if(!m.ok)throw new Error("HTTP "+m.status);T=d,window.showToast(ServerI18n.t("fontsSetDefaultToast",{name:d}),!0),x()}catch(m){console.error("[admin-fonts] set default failed:",m),window.showToast(ServerI18n.t("fontsSetDefaultFailed"),!1)}}async function k(d,m){try{let g=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(d)+"/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!m})});if(!g.ok)throw new Error("HTTP "+g.status);window.showToast(ServerI18n.t(m?"fontsToggleOffToast":"fontsToggleOnToast",{name:d}),!0),x()}catch(g){console.error("[admin-fonts] toggle failed:",g),window.showToast(ServerI18n.t("fontsToggleFailed"),!1)}}async function x(){var d=document.getElementById("adminFontList");if(!d)return;let m=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in;try{var g=await window.csrfFetch("/admin/fonts",{method:"GET"});if(!g.ok)throw new Error("HTTP "+g.status);var o=await g.json(),e=o.fonts||[];if(B=e,window.AdminTabs?.setTabCount?.("assets","fonts",e.length||""),A(e,m),e.length===0){d.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("noFontsUploaded")}</span></div>`,r(e);return}d.innerHTML=e.map(n=>N(n,m)).join(""),r(e),v()}catch(n){console.error("[admin-fonts] fetch failed:",n),d.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color: var(--color-ink-error)">${ServerI18n.t("loadFontsFailed")}</span></div>`,A([],m)}}async function P(d){try{let m=await d.slice(0,4).arrayBuffer(),g=new Uint8Array(m);return g[0]===0&&g[1]===1&&g[2]===0&&g[3]===0?"TTF":g[0]===79&&g[1]===84&&g[2]===84&&g[3]===79?"OTF":g[0]===119&&g[1]===79&&g[2]===70&&g[3]===50?"WOFF2":g[0]===116&&g[1]===114&&g[2]===117&&g[3]===101?"TTF":g[0]===116&&g[1]===116&&g[2]===99&&g[3]===102?"TTC":null}catch{return null}}function U(d,m){let g=document.getElementById("adminFontDropStatus");if(g){if(!d){g.textContent="",g.hidden=!0,g.classList.remove("is-good","is-bad");return}g.hidden=!1,g.textContent=d,g.classList.toggle("is-good",m==="good"),g.classList.toggle("is-bad",m==="bad")}}function _(d){let m=document.getElementById("adminFontUploadError");if(!m)return;if(!d){m.hidden=!0,m.innerHTML="";return}m.hidden=!1,m.innerHTML=`
      <div class="admin-error-panel" data-error-kind="font-upload">
        <div class="admin-error-panel-title">${ServerI18n.t("fontsUploadErrorTitle")}</div>
        <div class="admin-error-panel-desc">${c(d)}</div>
        <button type="button" class="admin-error-panel-cta" data-font-error-retry>${ServerI18n.t("fontsRetrySelectFile")}</button>
      </div>
    `;let g=m.querySelector("[data-font-error-retry]");g&&g.addEventListener("click",function(){let o=document.getElementById("adminFontFileInput");o&&o.click()})}async function p(d){if(!d)return;_("");let m=d.name.toLowerCase();if(!/\.(ttf|otf|woff2)$/.test(m)){window.showToast(ServerI18n.t("invalidFileType"),!1),U(ServerI18n.t("fontsExtNotSupportedShort"),"bad"),_(ServerI18n.t("fontsExtNotSupportedFull"));return}if(d.size>5*1024*1024){window.showToast(ServerI18n.t("fontsFileTooLarge"),!1),U(ServerI18n.t("fontsFileTooLarge"),"bad"),_(ServerI18n.t("fontsFileTooLargeFull"));return}let g=await P(d);if(!g){window.showToast(ServerI18n.t("fontsInvalidFontToast"),!1),U(ServerI18n.t("fontsMagicInvalid"),"bad"),_(ServerI18n.t("fontsMagicValidationFailed"));return}U(ServerI18n.t("fontsUploadValidated",{magic:g,size:(d.size/1024).toFixed(1)}),"good");try{var o=new FormData;o.append("fontfile",d);var e=await window.csrfFetch("/admin/upload_font",{method:"POST",body:o}),n=await e.json();e.ok?(window.showToast(n.message||ServerI18n.t("fontUploadFallback")),U(ServerI18n.t("fontsUploadedStatus",{filename:d.name}),"good"),_(""),await x()):(window.showToast(n.error||ServerI18n.t("uploadFailed"),!1),U(n.error||ServerI18n.t("uploadFailed"),"bad"),_(n.error||ServerI18n.t("fontsUploadFailedRetry")))}catch(t){console.error("[admin-fonts] upload error:",t),window.showToast(ServerI18n.t("uploadNetworkError"),!1),U(ServerI18n.t("fontsNetworkErrorShort"),"bad"),_(ServerI18n.t("fontsNetworkDisconnected"))}}function r(d){let m=document.getElementById("fontsTotalSize");m&&(m.textContent=ServerI18n.t("fontsTotalCount",{n:d.length}))}function v(){document.querySelectorAll("#adminFontList .hud-table-row[data-font]").forEach(d=>{d.addEventListener("click",m=>{if(m.target.closest(".admin-font-delete-btn"))return;let g=d.dataset.font,o=document.getElementById("fontsPreviewFamily"),e=document.getElementById("fontsPreviewHeadline"),n=document.getElementById("fontsPreviewLatin"),t=document.getElementById("fontsPreviewCJK");o&&(o.textContent=g);let u=`"${g}", sans-serif`;e&&(e.style.fontFamily=u),n&&(n.style.fontFamily=u),t&&(t.style.fontFamily=u)})})}async function s(){var d=document.getElementById("adminFontFileInput");if(d){var m=d.files&&d.files[0];if(!m){window.showToast(ServerI18n.t("selectTTFFile"),!1);return}await p(m),d.value=""}}function a(){let d=document.getElementById("adminFontDrop"),m=document.getElementById("adminFontFileInput");!d||!m||(d.addEventListener("click",g=>{g.target!==m&&m.click()}),d.addEventListener("keydown",g=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),m.click())}),["dragenter","dragover"].forEach(g=>{d.addEventListener(g,o=>{o.preventDefault(),o.stopPropagation(),d.classList.add("is-drag")})}),["dragleave","drop"].forEach(g=>{d.addEventListener(g,o=>{o.preventDefault(),o.stopPropagation(),d.classList.remove("is-drag")})}),d.addEventListener("drop",async g=>{let o=g.dataTransfer&&g.dataTransfer.files;o&&o[0]&&await p(o[0])}))}async function i(d){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("fontsDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteFont"),severity:"danger",bodyText:ServerI18n.t("deleteFontConfirm").replace("{name}",d),confirmLabel:ServerI18n.t("deleteBtn")}))try{var g=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(d),{method:"DELETE"}),o=await g.json();g.ok?(window.showToast(o.message||ServerI18n.t("fontDeleteFallback")),await x()):window.showToast(o.error||ServerI18n.t("deleteFailed"),!1)}catch(e){console.error("[admin-fonts] delete error:",e),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function l(){var d=document.getElementById("assets-grid");if(!(!d||document.getElementById("sec-fonts"))){d.insertAdjacentHTML("beforeend",f());var m=document.getElementById("adminFontFileInput");m&&m.addEventListener("change",s),a();var g=document.getElementById("adminFontList");g&&g.addEventListener("click",function(o){var e=o.target.closest(".admin-font-delete-btn");if(e){o.stopPropagation(),i(e.dataset.name);return}var n=o.target.closest(".admin-font-default-btn");if(n){o.stopPropagation(),D(n.dataset.name);return}var t=o.target.closest(".admin-font-toggle-btn");if(t){o.stopPropagation();let S=t.dataset.enabled==="true";k(t.dataset.name,S);return}var u=o.target.closest(".admin-font-subset-btn");u&&(o.stopPropagation(),y(u.dataset.name))}),fetch("/get_settings",{credentials:"same-origin"}).then(o=>o.ok?o.json():null).then(o=>{o&&Array.isArray(o.FontFamily)&&(T=o.FontFamily[3]||null)}).catch(()=>{}).finally(x)}}document.addEventListener("admin-route-mount",({detail:d})=>{d.route==="assets"&&l()})})()});var on=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;let h="sec-scheduler",f=5e3,T=null;function B(s,a,i,l){return`
      <div class="admin-scheduler-msg-row" data-msg-index="${s}">
        <input type="text" placeholder="${E(ServerI18n.t("messageTextPlaceholder"))}"
          class="scheduler-msg-text admin-ui-input"
          value="${E(a)}" />
        <input type="color"
          class="scheduler-msg-color admin-ui-input"
          style="padding:2px;height:36px;cursor:pointer"
          value="${E(i||"#ffffff")}" title="Color" />
        <input type="number" min="12" max="200" placeholder="Size"
          class="scheduler-msg-size admin-ui-input"
          value="${l||48}" />
        <button type="button" class="admin-ui-action is-danger scheduler-remove-msg" title="${E(ServerI18n.t("remove"))}" aria-label="${E(ServerI18n.t("remove"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function A(s){var a=s==="active"?"is-success":s==="paused"?"is-warn":"is-muted";return'<span class="admin-ui-dot '+a+'" title="'+E(s)+'"></span>'}function N(s){let a=s.state==="paused",i=s.repeat_count===void 0?"\u2014":s.repeat_count===-1?"\u221E":String(s.repeat_count),l=s.repeat_count>0&&typeof s.remaining=="number"?String(s.repeat_count-s.remaining):"\u2014";return`
      <div class="admin-scheduler-job" data-job-id="${E(s.id)}">
        ${A(s.state)}
        <div>
          <div class="admin-scheduler-job-title">#${c(s.id)}</div>
          <div class="admin-scheduler-job-meta">${c(ServerI18n.t("schedulerMessages"))} ${s.messages?s.messages.length:"?"}</div>
        </div>
        <span class="admin-scheduler-job-val">${s.interval_sec??"?"}s</span>
        <span class="admin-scheduler-job-val">${c(l)}</span>
        <span class="admin-scheduler-job-val">${c(i)}</span>
        <div class="admin-scheduler-job-actions">
          <button type="button" class="admin-ui-action scheduler-job-toggle ${a?"is-primary":"is-warn"}"
            data-job-id="${E(s.id)}" data-action="${a?"resume":"pause"}">
            ${c(ServerI18n.t(a?"resumeJobBtn":"pauseJobBtn"))}
          </button>
          <button type="button" class="admin-ui-action is-danger scheduler-job-cancel"
            data-job-id="${E(s.id)}"
            title="${E(ServerI18n.t("cancelJobBtn"))}" aria-label="${E(ServerI18n.t("cancelJobBtn"))}">${window.AdminUtils.closeIcon}</button>
        </div>
      </div>`}function E(s){return c(s)}function R(){let s=document.querySelectorAll("#schedulerMessages [data-msg-index]"),a=[];return s.forEach(function(i){let l=i.querySelector(".scheduler-msg-text").value.trim(),d=i.querySelector(".scheduler-msg-color").value,m=parseInt(i.querySelector(".scheduler-msg-size").value,10)||48;l&&a.push({text:l,color:d,size:m})}),a}function F(s,a,i){let l=document.getElementById("schedulerMessages");if(!l)return;let d=l.children.length;l.insertAdjacentHTML("beforeend",B(d,s||"",a||"#ffffff",i||48))}function $(s){let a=s.closest("[data-msg-index]");a&&a.remove();let i=document.getElementById("schedulerMessages");i&&i.querySelectorAll("[data-msg-index]").forEach(function(l,d){l.dataset.msgIndex=d})}async function y(){let s=R();if(s.length===0){showToast(ServerI18n.t("schedulerNoMessages")||"Add at least one message",!1);return}let a=parseInt(document.getElementById("schedulerInterval").value,10);if(!a||a<1||a>3600){showToast(ServerI18n.t("schedulerBadInterval")||"Interval must be 1-3600 seconds",!1);return}let i=parseInt(document.getElementById("schedulerRepeat").value,10);if(isNaN(i)||i<-1||i>1e4){showToast(ServerI18n.t("schedulerBadRepeat")||"Repeat must be -1 to 10000",!1);return}let l=document.getElementById("schedulerCreateBtn");l&&(l.disabled=!0);try{let d=await csrfFetch("/admin/scheduler/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:s,interval_sec:a,repeat_count:i})}),m=await d.json();d.ok?(showToast(ServerI18n.t("schedulerCreated")||"Job created"),await _()):showToast(m.error||ServerI18n.t("schedulerCreateFailed"),!1)}catch(d){console.error("Scheduler create error:",d),showToast(ServerI18n.t("schedulerCreateFailed")||"Failed to create job",!1)}finally{l&&(l.disabled=!1)}}function w(s){return"msg"}function D(s){return{poll:"\u22B7",msg:"\u25C8",theme:"\u2756",mute:"\u2225",webhook:"\u21CC"}[s]||"\u25C8"}function k(s){return s.next_run_at?new Date(s.next_run_at*1e3).getHours():new Date().getHours()}function x(s){if(s.next_run_at){let a=new Date(s.next_run_at*1e3);return String(a.getHours()).padStart(2,"0")+":"+String(a.getMinutes()).padStart(2,"0")}return"--:--"}function P(s){let a=s.id||"job",i=Array.isArray(s.messages)?s.messages.length:null;return i!=null?ServerI18n.t("schJobDesc",{id:a,n:i}):"#"+a}function U(s){let a=document.querySelector("[data-sch-timeline]");if(!a)return;let i=[],l=new Date().getHours();for(let m=0;m<24;m++){let g=m>=Math.max(0,l-1)&&m<=Math.min(23,l+2);i.push('<div class="admin-sch-timeline-hour'+(g?" is-peak":"")+'">'+String(m).padStart(2,"0")+"</div>")}let d=(s||[]).map(function(m){let g=w(m),o=D(g),e=m.state!=="paused";return'<div class="admin-sch-timeline-row'+(e?"":" is-off")+'"><div class="admin-sch-timeline-row-time">'+c(x(m))+'</div><div class="admin-sch-timeline-row-body"><span class="admin-sch-evt-icon is-'+g+'">'+o+'</span><span class="admin-sch-evt-desc">'+c(P(m))+"</span>"+(!1?'<span class="admin-sch-evt-conflict">\u26A0 '+ServerI18n.t("schConflict")+"</span>":"")+'<span class="admin-sch-evt-state'+(e?" is-on":"")+'">'+ServerI18n.t(e?"uiOn":"uiOff")+"</span></div></div>"}).join("");a.innerHTML='<div class="admin-sch-timeline-head"><div class="admin-sch-timeline-head-label">'+ServerI18n.t("schHour")+'</div><div class="admin-sch-timeline-hours">'+i.join("")+"</div></div>"+d}async function _(){let s=document.getElementById("schedulerJobsList"),a=document.getElementById("schedulerJobsCount");if(s)try{let i=await csrfFetch("/admin/scheduler/list",{method:"GET"});if(!i.ok){s.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",a&&(a.textContent="\u2014");return}let l=await i.json();if(!Array.isArray(l.jobs)){s.innerHTML='<div class="admin-emojis-empty">'+c(ServerI18n.t("loadJobsFailed"))+"</div>",a&&(a.textContent="\u2014");return}a&&(a.textContent=ServerI18n.t("schItemCount",{n:l.jobs.length})),U(l.jobs);let d=document.querySelector("[data-sch-meta]");if(d){let m=new Date().toISOString().slice(0,10);d.textContent=ServerI18n.t("schTodayMeta",{date:m,n:l.jobs.length})}if(l.jobs.length===0){s.innerHTML="";let m=window.AdminEmpty.render("scheduler");m.dataset.emptyKind="scheduler",s.appendChild(m);return}s.innerHTML='<div class="admin-scheduler-jobs-head"><span></span><span>'+c(ServerI18n.t("schJobsHeadMsg"))+"</span><span>"+c(ServerI18n.t("schColInterval"))+"</span><span>"+c(ServerI18n.t("schColSent"))+"</span><span>"+c(ServerI18n.t("schColRepeat"))+"</span><span></span></div>"+l.jobs.map(N).join("")}catch(i){console.error("Scheduler fetch error:",i),s.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+c(ServerI18n.t("loadJobsError"))+"</div>"}}async function p(s,a){try{let i=await csrfFetch("/admin/scheduler/"+encodeURIComponent(a),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:s})}),l=await i.json();i.ok?(showToast(a==="pause"?ServerI18n.t("jobPaused"):ServerI18n.t("jobResumed")),await _()):showToast(l.error||ServerI18n.t("actionFailed"),!1)}catch(i){console.error("Scheduler toggle error:",i),showToast(ServerI18n.t("actionFailed"),!1)}}async function r(s){try{let a=await csrfFetch("/admin/scheduler/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:s})}),i=await a.json();a.ok?(showToast(ServerI18n.t("schedulerCancelled")||"Job cancelled"),await _()):showToast(i.error||ServerI18n.t("cancelFailed"),!1)}catch(a){console.error("Scheduler cancel error:",a),showToast(ServerI18n.t("cancelFailed"),!1)}}function v(){let s=document.getElementById("settings-grid");if(!s||document.getElementById(h))return;s.insertAdjacentHTML("beforeend",`
      <details id="${h}" class="admin-dsp2-fold lg:col-span-2">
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
    `),F("","#ffffff",48);let a=document.getElementById("schedulerMessages");a&&a.addEventListener("click",function(m){let g=m.target.closest(".scheduler-remove-msg");g&&$(g)});let i=document.getElementById("schedulerAddMsg");i&&i.addEventListener("click",function(){F("","#ffffff",48)});let l=document.getElementById("schedulerCreateBtn");l&&l.addEventListener("click",y);let d=document.getElementById("schedulerJobsList");d&&d.addEventListener("click",function(m){let g=m.target.closest(".scheduler-job-toggle");if(g){p(g.dataset.jobId,g.dataset.action);return}let o=m.target.closest(".scheduler-job-cancel");o&&r(o.dataset.jobId)}),T||(T=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(h)},intervalMs:f,tick:_}),window.addEventListener("beforeunload",function(){T&&(T(),T=null)}))}document.addEventListener("admin-route-mount",({detail:s})=>{s.route==="system"&&s.leaf==="integrations"&&v()})})()});var rn=we(()=>{(function(){"use strict";let c="admin-security-v2-page";var h=window.AdminUtils.escapeHtml;let f=null,T=!1,B=!1,A=0;function N(){let e=n=>ServerI18n.t(n);return`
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
      </div>`}function E(e){if(!e)return 0;let n=0;e.length>=8&&n++,e.length>=12&&n++;let t=(/[a-z]/.test(e)?1:0)+(/[A-Z]/.test(e)?1:0)+(/\d/.test(e)?1:0)+(/[^\w]/.test(e)?1:0);return t>=2&&n++,t>=3&&n++,Math.min(4,n)}function R(e){let n=document.getElementById("sec2-pw-meter"),t=document.getElementById("sec2-pw-label");if(!n||!t)return;let u=E(e),S=[0,25,50,75,100],C=["","is-bad","is-warn","is-warn","is-good"],b=["\u2014",ServerI18n.t("security2PwWeak"),ServerI18n.t("security2PwFair"),ServerI18n.t("security2PwGood"),ServerI18n.t("security2PwStrong")];n.style.width=S[u]+"%",n.className=C[u],t.textContent=b[u]}async function F(e){e.preventDefault();let n=document.getElementById("sec2-pw-current").value,t=document.getElementById("sec2-pw-new").value,u=document.getElementById("sec2-pw-confirm").value;if(!n||!t||!u){window.showToast&&showToast(ServerI18n.t("security2ToastFillAllFields"),!1);return}if(t.length<8){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMinLength"),!1);return}if(t!==u){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMismatch"),!1);return}try{let S=await window.csrfFetch("/admin/change_password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:n,new_password:t,confirm_password:u})}),C=await S.json().catch(()=>({}));S.ok?(window.showToast&&showToast(ServerI18n.t("security2ToastPasswordChanged"),!0),document.getElementById("sec2-pw-form").reset(),R(""),C.reauthenticate&&window.AdminSessionExpired?.open()):window.showToast&&showToast(C.error||ServerI18n.t("security2ToastChangeFailed"),!1)}catch(S){console.error("Password change error:",S),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function $(){let e=++A,n=document.getElementById("sec2-wsa-status");B=!0,y(!0),n.textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0;try{let t=await fetch("/admin/ws-auth",{credentials:"same-origin"});if(!t.ok)throw new Error(t.status);let u=await t.json();if(e!==A)return!1;f={require_token:!!u.require_token,token:u.token||""},document.getElementById("sec2-wsa-toggle").checked=!!u.require_token,document.getElementById("sec2-wsa-token").value=u.token||"",n.textContent=u.require_token?ServerI18n.t("security2StatusEnabled"):ServerI18n.t("security2StatusDisabled"),n.className="admin-ui-chip admin-sec-status-chip "+(u.require_token?"is-active":""),document.getElementById("sec2-wsa-load-error").hidden=!0,k();let S=localStorage.getItem("ws-auth-last-rotation");return document.getElementById("sec2-wsa-lastrot").textContent=S?new Date(parseInt(S,10)).toLocaleString():"\u2014",!0}catch{return e!==A||(f=null,y(!0),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-load-error").hidden=!1,n.textContent=ServerI18n.t("security2LoadFailed"),n.className="admin-ui-chip is-danger admin-sec-status-chip"),!1}finally{e===A&&(B=!1,y(T||!f),T||k())}}function y(e){["toggle","token","save","rotate","copy","reveal"].forEach(n=>{document.getElementById("sec2-wsa-"+n).disabled=e}),document.querySelector('[data-sec-danger="reset-ws"]')?.toggleAttribute("disabled",e)}function w(){return T||B||!f?!1:(T=!0,++A,y(!0),document.getElementById("sec2-wsa-status").textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-saving-hint").hidden=!1,!0)}function D(){if(T=!1,document.getElementById("sec2-wsa-saving-hint").hidden=!0,y(B||!f),f&&!B){let e=document.getElementById("sec2-wsa-status");e.textContent=ServerI18n.t(f.require_token?"security2StatusEnabled":"security2StatusDisabled"),e.className="admin-ui-chip admin-sec-status-chip "+(f.require_token?"is-active":""),k()}}function k(){if(T||B||!f)return;document.getElementById("sec2-wsa-disabled-warning").hidden=f.require_token;let e=document.getElementById("sec2-wsa-toggle").checked!==f.require_token||document.getElementById("sec2-wsa-token").value.trim()!==f.token;document.getElementById("sec2-wsa-draft-hint").hidden=!e}function x(e){return String(e||"").split(/\n+/).map(n=>n.trim()).filter(Boolean)}function P(e){return String(e||"").split(",").map(n=>n.trim().toUpperCase()).filter(Boolean)}function U(e,n){let t=document.getElementById(e);t&&(t.textContent=n==null||n===""?"\u2014":String(n))}async function _(){try{let e=await fetch("/admin/security/settings",{credentials:"same-origin"}),n=await e.json().catch(()=>({}));if(!e.ok)throw new Error(n.error||e.status);let t=n.ip_allowlist||{},u=n.cors||{},S=n.tls||{},C=!!t.enabled,b=Array.isArray(t.entries)?t.entries:[],L=document.getElementById("sec2-ip-dot"),O=document.getElementById("sec2-ip-status-chip"),Y=document.getElementById("sec2-ip-toggle"),H=document.getElementById("sec2-ip-entries");L&&(L.classList.toggle("is-lime",C),L.classList.toggle("is-amber",!C)),O&&(O.textContent=C?ServerI18n.t("security2IpRestricted"):ServerI18n.t("security2StatusDisabled"),O.className="admin-ui-chip admin-sec-status-chip "+(C?"is-active":"is-warn")),Y&&(Y.checked=C),H&&(H.value=b.join(`
`)),U("sec2-ip-current",t.current_ip||"\u2014"),U("sec2-ip-status-line",C?ServerI18n.t("security2IpStatusEnabled",{n:b.length}):ServerI18n.t("security2IpStatusDisabled"));let G=Array.isArray(u.origins)?u.origins:["*"],I=Array.isArray(u.methods)?u.methods:[],M=document.getElementById("sec2-cors-origins"),K=document.getElementById("sec2-cors-credentials"),j=document.getElementById("sec2-cors-methods"),W=document.getElementById("sec2-cors-cred-dot");M&&(M.value=G.join(`
`)),K&&(K.checked=!!u.supports_credentials),j&&(j.value=I.join(", ")),W&&(W.classList.toggle("is-lime",!u.supports_credentials),W.classList.toggle("is-amber",!!u.supports_credentials)),U("sec2-cors-origins-line",G.join(", ")),U("sec2-cors-credentials-line",u.supports_credentials?"true":"false"),U("sec2-cors-methods-line",I.join(", "));let ie=S.hsts_enabled?ServerI18n.t("security2HstsConfigured",{header:S.hsts_header||"Strict-Transport-Security"}):ServerI18n.t("security2NotConfigured");U("sec2-hsts-status",ie)}catch(e){console.error("Security settings load error:",e);let n=document.getElementById("sec2-ip-status-chip");n&&(n.textContent=ServerI18n.t("security2LoadFailed"),n.className="admin-ui-chip is-danger admin-sec-status-chip")}}async function p(e){let n={};if(e==="ip")n.ip_allowlist={enabled:!!document.getElementById("sec2-ip-toggle")?.checked,entries:x(document.getElementById("sec2-ip-entries")?.value||"")};else if(e==="cors"){let t=x(document.getElementById("sec2-cors-origins")?.value||"");n.cors={origins:t.length?t:["*"],supports_credentials:!!document.getElementById("sec2-cors-credentials")?.checked,methods:P(document.getElementById("sec2-cors-methods")?.value||"")}}try{let t=await window.csrfFetch("/admin/security/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),u=await t.json().catch(()=>({}));if(!t.ok){window.showToast&&showToast(u.error||ServerI18n.t("security2ToastSaveFailed"),!1);return}window.showToast&&showToast(ServerI18n.t("security2ToastSecuritySettingsSaved"),!0),await _()}catch(t){console.error("Security settings save error:",t),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function r(){if(T||B||!f)return;let e=document.getElementById("sec2-wsa-toggle").checked,n=document.getElementById("sec2-wsa-token").value.trim();if(e&&!n){window.showToast&&showToast(ServerI18n.t("security2ToastTokenRequiredWhenEnabled"),!1);return}if(w())try{let t=await window.csrfFetch("/admin/ws-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({require_token:e,token:n})}),u=await t.json().catch(()=>({}));t.ok?await $()&&window.showToast&&showToast(ServerI18n.t("security2ToastWsAuthSaved"),!0):window.showToast&&showToast(u.error||ServerI18n.t("security2ToastSaveFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{D()}}async function v(){if(!(T||B||!f||!await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("security2ResetWsTokenTitle"),subtitle:ServerI18n.t("cfmSubRotateWsToken"),severity:"warn",body:ServerI18n.t("security2RotateConfirmBody"),confirmLabel:ServerI18n.t("security2GenerateNewTokenLabel")}))&&w())try{let n=await window.csrfFetch("/admin/ws-auth/rotate",{method:"POST"}),t=await n.json().catch(()=>({}));if(n.ok){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}await $()&&window.showToast&&showToast(ServerI18n.t("security2ToastNewTokenGenerated"),!0)}else window.showToast&&showToast(t.error||ServerI18n.t("security2ToastRegenerateFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{D()}}function s(){let e=document.getElementById("sec2-wsa-token").value;if(!e){window.showToast&&showToast(ServerI18n.t("security2ToastTokenEmpty"),!1);return}window.AdminUtils.copyText(e,ServerI18n.t("security2ToastCopied"))}function a(){let e=document.getElementById("sec2-wsa-token");e.type=e.type==="password"?"text":"password";let n=e.type==="text",t=document.getElementById("sec2-wsa-reveal");t.setAttribute("aria-pressed",String(n)),t.textContent=ServerI18n.t(n?"security2WsAuthHideLabel":"security2WsAuthRevealLabel"),t.setAttribute("aria-label",t.textContent)}async function i(e){if(e==="reset-ws"&&(T||B||!f))return;let n={"revoke-tokens":{confirm:ServerI18n.t("security2ConfirmRevokeApiTokens"),url:"/admin/security/revoke-api-tokens",ok:u=>ServerI18n.t("security2ToastApiTokensRevoked",{n:u.revoked||0})},"revoke-firetoken":{confirm:ServerI18n.t("security2ConfirmRevokeFireToken"),url:"/admin/integrations/fire-token/revoke",ok:()=>ServerI18n.t("security2ToastFireTokenRevoked")},"reset-ws":{confirm:ServerI18n.t("security2ConfirmResetWsToken"),url:"/admin/ws-auth/rotate",ok:()=>ServerI18n.t("security2ToastWsTokenReset")}}[e];if(!(!n||!await window.HudConfirm?.open({icon:"\u26A0",title:n.title||ServerI18n.t("security2ConfirmDefaultTitle"),subtitle:n.subtitle||ServerI18n.t("cfmSubSecurityAction"),severity:n.severity||"warn",body:n.confirm,confirmLabel:n.confirmLabel||ServerI18n.t("security2ConfirmDefaultLabel")}))&&!(e==="reset-ws"&&!w()))try{let u=await window.csrfFetch(n.url,{method:"POST"}),S=await u.json().catch(()=>({}));if(!u.ok){window.showToast&&showToast(S.error||ServerI18n.t("security2ToastActionFailed"),!1);return}if(e==="reset-ws"){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}if(!await $())return}window.showToast&&showToast(n.ok(S),!0)}catch(u){console.error("Security danger action error:",u),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{e==="reset-ws"&&D()}}function l(){let e=document.getElementById("sec2-session-self-line");if(e){let u=(navigator.userAgent||"").match(/(Chrome|Firefox|Safari|Edg|Opera)\/[\d.]+/),S=navigator.platform||navigator.userAgentData?.platform||"",C=u?u[0].split("/")[0]:"Browser";e.textContent=ServerI18n.t("security2SessionSelfLine",{browser:C,platform:S})}let n=document.getElementById("sec2-tls-dot"),t=document.getElementById("sec2-tls-status");if(n&&t){let u=location.protocol==="https:";n.classList.add(u?"is-lime":"is-crimson"),t.textContent=u?ServerI18n.t("security2TlsEnabledHttps"):ServerI18n.t("security2TlsDisabledHttp")}}function d(){let e=document.getElementById("sec2-pw-form");e&&e.addEventListener("submit",F);let n=document.getElementById("sec2-pw-new");n&&n.addEventListener("input",t=>R(t.target.value)),document.getElementById("sec2-wsa-save")?.addEventListener("click",r),document.getElementById("sec2-wsa-rotate")?.addEventListener("click",v),document.getElementById("sec2-wsa-copy")?.addEventListener("click",s),document.getElementById("sec2-wsa-reveal")?.addEventListener("click",a),document.getElementById("sec2-wsa-toggle")?.addEventListener("change",k),document.getElementById("sec2-wsa-token")?.addEventListener("input",k),document.getElementById("sec2-ip-save")?.addEventListener("click",()=>p("ip")),document.getElementById("sec2-cors-save")?.addEventListener("click",()=>p("cors")),document.querySelectorAll("[data-sec-disclose]").forEach(t=>{t.addEventListener("click",()=>{let u=document.querySelector(`[data-sec-disclosure="${t.dataset.secDisclose}"]`);u&&(u.hidden=!u.hidden,t.setAttribute("aria-expanded",u.hidden?"false":"true"),u.hidden||document.getElementById("sec2-pw-current")?.focus())})}),document.querySelectorAll("[data-sec-danger]").forEach(t=>{t.dataset.secBound!=="1"&&(t.dataset.secBound="1",t.addEventListener("click",()=>i(t.dataset.secDanger)))}),l(),$(),_()}function m(){let e=document.querySelector(".admin-dash-grid"),n=document.getElementById(c);if(!e||!n)return;let t=(e.dataset.activeLeaf||e.dataset.activeRoute)==="security";n.style.display=t?"":"none",!(!t||n.dataset.bound)&&(n.dataset.bound="1",d())}function g(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("beforeend",N()),m())}function o(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",g),document.addEventListener("admin-route-applied",m),g())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",o):o()})()});var ln=we(()=>{(function(){"use strict";let c="admin-backup-v2-page";var h=window.AdminUtils.escapeHtml;function f(){let o=e=>ServerI18n.t(e);return`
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
      </div>`}async function T(){try{let o=await fetch("/get_settings",{credentials:"same-origin"});if(!o.ok)throw new Error(o.status);let e=await o.json(),n=["password","token","secret","hash"],t={};Object.keys(e||{}).forEach(L=>{n.some(O=>L.toLowerCase().includes(O))||(t[L]=e[L])});let u=new Blob([JSON.stringify({exported_at:new Date().toISOString(),version:1,settings:t},null,2)],{type:"application/json"}),S=URL.createObjectURL(u),C=new Date().toISOString().replace(/[:.]/g,"-"),b=document.createElement("a");b.href=S,b.download="danmu-settings-"+C+".json",document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>URL.revokeObjectURL(S),4e3),window.showToast&&showToast(ServerI18n.t("backupSettingsSnapshotDownloaded"),!0)}catch(o){console.error("Settings snapshot error:",o),window.showToast&&showToast(ServerI18n.t("backupSnapshotFailed"),!1)}}let B=null;function A(){B=null;let o=document.getElementById("bk2-settings-apply");o&&(o.disabled=!0,o.title=ServerI18n.t("backupApplyDisabledTitle"))}async function N(){let o=document.getElementById("bk2-settings-upload"),e=document.getElementById("bk2-settings-diff"),n=document.getElementById("bk2-settings-apply"),t=o&&o.files&&o.files[0];if(!t){A(),window.showToast&&showToast(ServerI18n.t("backupSelectJsonFirst"),!1);return}try{let u=await t.text(),S=JSON.parse(u),C=S.settings||S;if(!C||typeof C!="object"||Array.isArray(C))throw new Error(ServerI18n.t("backupSettingsMustBeObject"));let b=await fetch("/get_settings",{credentials:"same-origin"}),L=b.ok?await b.json():{},O=[];new Set([...Object.keys(L),...Object.keys(C)]).forEach(H=>{let G=JSON.stringify(L[H]),I=JSON.stringify(C[H]);G!==I&&(G===void 0?O.push("+ "+H+": "+I):I===void 0?O.push("- "+H+": "+G):O.push("~ "+H+": "+G+" \u2192 "+I))}),e.textContent=O.length?O.join(`
`):ServerI18n.t("backupNoDiff"),e.hidden=!1,B=C,n&&(n.disabled=!1,n.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast&&showToast(ServerI18n.t("backupDiffCount",{n:O.length}),!0)}catch(u){console.error("Dry-run error:",u),A(),e.textContent=ServerI18n.t("backupParseFailedDetail",{msg:u&&u.message?u.message:String(u)}),e.hidden=!1,window.showToast&&showToast(ServerI18n.t("backupParseFailed"),!1)}}async function E(){let o=document.getElementById("bk2-settings-diff"),e=document.getElementById("bk2-settings-apply");if(!B){window.showToast&&showToast(ServerI18n.t("backupDryRunFirst"),!1);return}if(await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplySettingsConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreSettings"),severity:"danger",body:ServerI18n.t("backupApplySettingsConfirmBody"),confirmLabel:ServerI18n.t("backupApplyBtn")}))try{let t=await window.csrfFetch("/admin/settings/restore",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings:B})}),u=await t.json().catch(()=>({}));if(!t.ok){o&&(o.hidden=!1,o.textContent=ServerI18n.t("backupApplyFailedDetail",{details:JSON.stringify(u.details||u,null,2)})),window.showToast&&showToast(ServerI18n.t("backupSettingsApplyFailed"),!1);return}o&&(o.hidden=!1,o.textContent=ServerI18n.t("backupApplyCompleteHeader")+`
Applied `+(u.applied||[]).length+" settings"),B=null,e&&(e.disabled=!0,e.title=ServerI18n.t("backupApplyDisabledTitle")),window.showToast&&showToast(ServerI18n.t("backupSettingsApplied"),!0)}catch(t){o&&(o.hidden=!1,o.textContent=ServerI18n.t("backupApplyErrorDetail",{msg:t&&t.message?t.message:String(t)})),window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}async function R(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("backupClearHistoryConfirmTitle"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("backupClearHistoryConfirmBody"),confirmLabel:ServerI18n.t("backupClearHistoryConfirmLabel")}))try{(await window.csrfFetch("/admin/history/clear",{method:"POST"})).ok?window.showToast&&showToast(ServerI18n.t("backupHistoryCleared"),!0):window.showToast&&showToast(ServerI18n.t("backupClearFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}function F(){let o=document.getElementById("bk2-factory-confirm"),e=document.getElementById("bk2-factory-reset");!o||!e||(o.addEventListener("input",()=>{let n=o.value.trim()==="reset";e.classList.toggle("is-ready",n),e.disabled=!n}),e.addEventListener("click",$))}async function $(){let o=document.getElementById("bk2-factory-confirm"),e=document.getElementById("bk2-factory-reset");if((o?.value||"").trim()!=="reset"){window.showToast&&showToast(ServerI18n.t("backupEnterResetToConfirm"),!1);return}if(await window.HudConfirm?.open({icon:"\u2298",title:"Factory reset",subtitle:ServerI18n.t("cfmSubFactoryReset"),severity:"danger",body:ServerI18n.t("backupFactoryResetConfirmBody"),confirmLabel:ServerI18n.t("backupFactoryResetConfirmLabel")}))try{e&&(e.disabled=!0);let t=await window.csrfFetch("/admin/backup/factory-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:"reset"})}),u=await t.json().catch(()=>({}));if(!t.ok||!u.ok){window.showToast&&showToast(ServerI18n.t("backupFactoryResetFailed"),!1),e&&(e.disabled=!1);return}o&&(o.value=""),e&&(e.classList.remove("is-ready"),e.disabled=!0),window.showToast&&showToast(ServerI18n.t("backupFactoryResetDone"),!0),k()}catch{e&&(e.disabled=!1),window.showToast&&showToast(ServerI18n.t("backupFactoryResetNetworkError"),!1)}}function y(){document.getElementById("bk2-settings-download")?.addEventListener("click",T),document.getElementById("bk2-settings-dryrun")?.addEventListener("click",N),document.getElementById("bk2-settings-apply")?.addEventListener("click",E),document.getElementById("bk2-clear-history")?.addEventListener("click",R),document.getElementById("bk2-pack-export")?.addEventListener("click",x),document.getElementById("bk2-pack-dryrun")?.addEventListener("click",s),document.getElementById("bk2-pack-apply")?.addEventListener("click",a),document.getElementById("bk2-assets-export")?.addEventListener("click",U),document.getElementById("bk2-assets-dryrun")?.addEventListener("click",i),document.getElementById("bk2-assets-apply")?.addEventListener("click",l),F(),k(),P()}let w=null,D=null;async function k(){let o=document.getElementById("bk2-pack-summary");if(o)try{let e=await fetch("/admin/backup/manifest",{credentials:"same-origin"});if(!e.ok){o.textContent=ServerI18n.t("backupPreviewUnavailable");return}let n=await e.json(),t=(n.total_bytes/(1024*1024)).toFixed(2);o.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:n.file_count||0,mb:t})}catch{o.textContent=ServerI18n.t("backupPreviewFailedNetwork")}}function x(){let o=document.getElementById("bk2-pack-include-credentials")?.checked;window.location.href="/admin/backup/export"+(o?"?include_credentials=1":""),window.showToast?.(ServerI18n.t("backupDownloadingFullSnapshot"),!0)}async function P(){let o=document.getElementById("bk2-assets-summary");if(o)try{let e=await fetch("/admin/backup/assets/manifest",{credentials:"same-origin"});if(!e.ok){o.textContent=ServerI18n.t("backupAssetPreviewUnavailable");return}let n=await e.json(),t=(n.total_bytes/(1024*1024)).toFixed(2);o.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:n.file_count||0,mb:t})}catch{o.textContent=ServerI18n.t("backupAssetPreviewFailedNetwork")}}function U(){window.location.href="/admin/backup/assets/export",window.showToast?.(ServerI18n.t("backupDownloadingAssetPack"),!0)}let _={unsafe_path:"backupSkipUnsafePath",not_backup_file:"backupSkipNotBackupFile",admin_password:"backupSkipAdminPassword",read_failed:"backupSkipReadFailed",plugin_upload_disabled:"backupSkipPluginUploadDisabled",webhook_no_credentials:"backupSkipWebhookNoCredentials",webhook_invalid:"backupSkipWebhookInvalid",credential_invalid:"backupSkipCredentialInvalid",webhook_store_mismatch:"backupSkipWebhookStoreMismatch"},p={webhook_updated:"backupMergeWebhookUpdated",webhook_kept:"backupMergeWebhookKept",unreadable_file_kept:"backupMergeUnreadableKept",fire_token_legacy_ignored:"backupMergeFireTokenLegacy",ws_auth_turned_off:"backupMergeWsAuthOff"};function r(o){return!o||!o.length?[]:[""].concat(ServerI18n.t("backupMergedHeader")).concat(o.map(e=>{let n=e&&p[e.code];return"  "+e.path+" \u2014 "+(n?ServerI18n.t(n):e.reason)}))}function v(o){return(o||[]).map(e=>{let n=e&&_[e.code];return"  "+e.path+" \u2014 "+(n?ServerI18n.t(n):e.reason)})}async function s(){let e=document.getElementById("bk2-pack-upload")?.files?.[0];if(!e){window.showToast?.(ServerI18n.t("backupSelectTarGzFirst"),!1);return}if(e.size>16*1024*1024){window.showToast?.(ServerI18n.t("backupFileOver16MB"),!1);return}let n=new FormData;n.append("file",e);let t=document.getElementById("bk2-pack-diff"),u=document.getElementById("bk2-pack-apply");try{let S=await window.csrfFetch("/admin/backup/import?dry_run=true",{method:"POST",body:n}),C=await S.json().catch(()=>({}));if(!S.ok||!C.ok){t&&(t.hidden=!1,t.textContent=ServerI18n.t("backupValidateFailedDetail",{details:JSON.stringify(C.errors||C,null,2)})),window.showToast?.(ServerI18n.t("backupDryRunFailed"),!1),u&&(u.disabled=!0),w=null;return}if(t){t.hidden=!1;let b=[],L=C.manifest||{};b.push("manifest version: "+(L.version||"?")),b.push("generated_at: "+(L.generated_at?new Date(L.generated_at*1e3).toISOString():"\u2014")),C.credentials==="omitted"&&b.push(ServerI18n.t("backupCredentialsKept")),b.push(""),b.push("Will write "+(C.members?.length||0)+" files:"),(C.members||[]).forEach(O=>{b.push("  "+O.label+"/"+O.path.split("/").slice(1).join("/")+" ("+(O.size||0)+" B)")}),C.skipped?.length&&(b.push(""),b.push("Skipped "+C.skipped.length+" entries:"),b.push(...v(C.skipped))),b.push(...r(C.merged)),t.textContent=b.join(`
`)}w=e,u&&(u.disabled=!1,u.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupDryRunPassedCount",{n:C.members?.length||0}),!0)}catch(S){window.showToast?.(ServerI18n.t("backupDryRunErrorDetail",{msg:S.message||""}),!1)}}async function a(){if(!w){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyFullPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestorePack"),severity:"danger",body:ServerI18n.t("backupApplyFullPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyPackConfirmLabel")}))return;let e=new FormData;e.append("file",w);try{let t=await(await window.csrfFetch("/admin/backup/import",{method:"POST",body:e})).json().catch(()=>({})),u=document.getElementById("bk2-pack-diff");if(u){u.hidden=!1;let S=[];t.ok?(S.push("\u2713 "+ServerI18n.t("backupApplyCompleteHeader")),S.push(""),S.push("Applied "+(t.applied||0)+" files"),t.restart_required&&S.push("\u26A0 "+ServerI18n.t("backupRestartRequired")),t.skipped?.length&&(S.push("Skipped "+t.skipped.length+" entries:"),S.push(...v(t.skipped))),S.push(...r(t.merged))):(S.push("\u2717 "+ServerI18n.t("backupApplyFailedHeader")),t.restart_required&&S.push(ServerI18n.t("backupRestartRequired")),S.push(JSON.stringify(t.errors||t,null,2))),u.textContent=S.join(`
`)}if(t.ok){let S=t.restart_required?"backupPackAppliedRestartHint":"backupPackApplied";window.showToast?.(ServerI18n.t(S,{n:t.applied}),!0),w=null;let C=document.getElementById("bk2-pack-apply");C&&(C.disabled=!0)}else window.showToast?.(ServerI18n.t("backupApplyFailedHeader"),!1)}catch(n){window.showToast?.(ServerI18n.t("backupApplyErrorToast",{msg:n.message||""}),!1)}}async function i(){let e=document.getElementById("bk2-assets-upload")?.files?.[0];if(!e){window.showToast?.(ServerI18n.t("backupSelectAssetTarGzFirst"),!1);return}if(e.size>64*1024*1024){window.showToast?.(ServerI18n.t("backupAssetPackOver64MB"),!1);return}let n=new FormData;n.append("file",e);let t=document.getElementById("bk2-assets-diff"),u=document.getElementById("bk2-assets-apply");try{let S=await window.csrfFetch("/admin/backup/assets/import?dry_run=true",{method:"POST",body:n}),C=await S.json().catch(()=>({}));if(!S.ok||!C.ok){t&&(t.hidden=!1,t.textContent=ServerI18n.t("backupAssetValidateFailedDetail",{details:JSON.stringify(C.errors||C,null,2)})),window.showToast?.(ServerI18n.t("backupAssetDryRunFailed"),!1),u&&(u.disabled=!0),D=null;return}if(t){t.hidden=!1;let b=[],L=C.manifest||{};b.push("manifest version: "+(L.version||"?")),b.push("generated_at: "+(L.generated_at?new Date(L.generated_at*1e3).toISOString():"\u2014")),b.push(""),b.push("Will write "+(C.members?.length||0)+" asset files:"),(C.members||[]).forEach(O=>{b.push("  "+O.path+" ("+(O.size||0)+" B)")}),C.skipped?.length&&(b.push(""),b.push("Skipped "+C.skipped.length+" entries:"),C.skipped.forEach(O=>b.push("  "+O.path+" \u2014 "+O.reason))),t.textContent=b.join(`
`)}D=e,u&&(u.disabled=!1,u.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupAssetDryRunPassedCount",{n:C.members?.length||0}),!0)}catch(S){window.showToast?.(ServerI18n.t("backupAssetDryRunErrorDetail",{msg:S.message||""}),!1)}}async function l(){if(!D){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyAssetPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreAssets"),severity:"danger",body:ServerI18n.t("backupApplyAssetPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyAssetPackConfirmTitle")}))return;let e=new FormData;e.append("file",D);try{let t=await(await window.csrfFetch("/admin/backup/assets/import",{method:"POST",body:e})).json().catch(()=>({})),u=document.getElementById("bk2-assets-diff");if(u){u.hidden=!1;let S=[];t.ok?(S.push("\u2713 "+ServerI18n.t("backupAssetApplyCompleteHeader")),S.push(""),S.push("Applied "+(t.applied||0)+" files"),t.skipped?.length&&S.push("Skipped "+t.skipped.length+" (see above)")):(S.push("\u2717 "+ServerI18n.t("backupAssetApplyFailedHeader")),S.push(JSON.stringify(t.errors||t,null,2))),u.textContent=S.join(`
`)}if(t.ok){window.showToast?.(ServerI18n.t("backupAssetPackApplied",{n:t.applied}),!0),D=null;let S=document.getElementById("bk2-assets-apply");S&&(S.disabled=!0),P()}else window.showToast?.(ServerI18n.t("backupAssetApplyFailedHeader"),!1)}catch(n){window.showToast?.(ServerI18n.t("backupAssetApplyErrorToast",{msg:n.message||""}),!1)}}function d(){let o=document.querySelector(".admin-dash-grid"),e=document.getElementById(c);if(!o||!e)return;let n=(o.dataset.activeLeaf||o.dataset.activeRoute)==="backup";e.style.display=n?"":"none",!(!n||e.dataset.bound)&&(e.dataset.bound="1",y())}function m(){let o=document.getElementById("settings-grid");!o||document.getElementById(c)||(o.insertAdjacentHTML("beforeend",f()),d())}function g(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",m),document.addEventListener("admin-route-applied",d),m())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",g):g()})()});var dn=we(()=>{(function(){let c=f=>ServerI18n.t(f);function h(f,T,{act:B,order:A="votes",spotlight:N,liked:E=new Set,find:R="",unanswered:F=!1}){let $=N!==void 0,y=JSON.stringify([T,A,N,[...E],R,F,document.documentElement.lang]);if(f._snapshot===y)return;let w=f.contains(document.activeElement)&&document.activeElement.dataset.control;f._snapshot=y,f.replaceChildren();let D=T.filter(x=>$&&x.id===N||(!F||x.state!=="answered")&&(!R||x.text.toLowerCase().includes(R)));D.length||(f.textContent=T.length?ServerI18n.t("liveFeedNoMatches"):c("stageEmpty")),D.sort((x,P)=>$&&(P.id===N)-(x.id===N)||P.pinned-x.pinned||(x.state==="answered")-(P.state==="answered")||(A==="votes"?P.votes-x.votes:0)||P.created-x.created);for(let x of D){let r=function(v,s,a=!1){let i=document.createElement("button");i.type="button",i.dataset.control=x.id+s,i.textContent=v,i.disabled=a,i.onclick=()=>B(x.id,s,T),p.appendChild(i)};var k=r;let P=document.createElement("article"),U=document.createElement("strong");U.textContent=x.text;let _=document.createElement("small");$&&x.id===N&&(P.className="is-projected"),_.textContent=[$&&x.id===N&&c("stageOnAir"),x.pinned&&c("stagePinned"),x.source==="slido"&&"Slido",x.state!=="open"&&c("stage"+x.state),x.copies>1&&"\xD7 "+x.copies].filter(Boolean).join(" \xB7 "),P.append(U,_);let p=document.createElement("div");p.className="stage-line",$?(p.append(c("stageLikes")+" "+x.votes),r(c(x.pinned?"stageUnpin":"stagePin"),"pin"),r(c(N===x.id?"stageHide":"stageProject"),"project"),x.state!=="answered"&&r(c("stageanswered"),"answered"),x.state!=="later"&&r(c("stagelater"),"later"),x.state!=="open"&&r(c("stageReopen"),"open"),T.length>1&&r(c("stageMerge"),"merge")):r(c(E.has(x.id)?"stageLiked":"stageLike")+" \xB7 "+x.votes,"vote",E.has(x.id)||x.state==="answered"),P.append(p),f.append(P)}w&&Array.from(f.querySelectorAll("button")).find(x=>x.dataset.control===w)?.focus({preventScroll:!0})}window.StageBoard={render:h}})()});var cn=we(()=>{(function(){let c=A=>ServerI18n.t(A),h=(A,N,E=!1)=>`<button type="button" data-stage="${A}" class="admin-ui-action${E?" is-danger":""}">${c("stage"+N)}</button>`,f=(A,N)=>`<details><summary><span>${c("stage"+A)}</span><small data-summary="${A}"></small></summary>${N}</details>`;function T(){return`<div class="stage-tools" id="stage-tools">
      <div class="stage-line admin-bc-v4__secondary">
        <button type="button" class="admin-ui-action" data-bc-clear data-i18n="broadcastClearScreenBtn">${ServerI18n.t("broadcastClearScreenBtn")}</button>
        ${h("discard","Discard")}${h("stop","Stop",!0)}
      </div>
      ${f("Rehearsal",`<p data-practice-note>${c("stagePracticeNote")}</p>
        <div class="stage-line">${h("rehearse","Begin")}${h("finish","Finish")}</div>
        <div data-samples hidden>
          <input data-sample-text aria-label="${c("stageSample")}" maxlength="120" value="${c("stageSample")}">
          <div class="stage-line">
            <label>${c("stageCrowd")} <select data-count><option>1</option><option>10</option><option>30</option><option>50</option></select></label>
            <label>${c("stageSize")} <input data-size type="number" min="16" max="120" value="48"></label>
            <input type="color" aria-label="${c("stageColor")}" value="#ffffff" data-color>
            <label><input data-effect type="checkbox"> ${c("stageEffect")}</label>
            ${h("sample","SendTest")}
          </div>
        </div>`)}
      ${f("Announce",`<p data-notice-note hidden></p><textarea data-notice maxlength="500" rows="2" aria-label="${c("stageAnnounce")}"></textarea>
        <div class="stage-line">
          <select data-kind aria-label="${c("stageMode")}"><option value="scroll">${c("stageFollow")}</option>
            <option value="local">${c("stageLocal")}</option><option value="top_fixed">${c("stageFixed")}</option></select>
          <span data-length>0 / 500</span>${h("notice","SendNow")}
        </div>`)}
      ${f("Board",`<label><input type="checkbox" data-stage="questions"> ${c("stageCollect")}</label>
        <p>${c("stageBoardNote")}</p>
        <div data-questions hidden>
          <div class="stage-line stage-filter">
            <input type="search" data-find aria-label="${c("stageFind")}" placeholder="${c("stageFind")}">
            <select data-sort aria-label="${c("stageSort")}"><option value="votes">${c("stageLikes")}</option><option value="recent">${c("stageLatest")}</option></select>
            <label><input type="checkbox" data-unanswered> ${c("stageUnanswered")}</label>
          </div>
          <div class="stage-list"></div>
        </div>`)}
      ${f("Density",`<label><input type="checkbox" data-auto> ${c("stageAdaptive")}</label>
        <p>${c("stageDensityNote")}</p>
        <div class="stage-line"><label>${c("stageExpiry")} <input data-age type="number" min="5" max="60" value="60"></label>
        ${h("density","Apply")}</div>`)}
    </div>`}function B(A,N){let E=p=>A.querySelector(p),R=E("[data-notice]"),F=E('[data-stage="notice"]'),$=A.closest(".admin-broadcast-page").querySelector("[data-pressure]"),y,w=!1;function D(){E("[data-length]").textContent=R.value.length+" / 500",F.disabled=w||!y||y.stopped||y.stage.rehearsing||!R.value.trim()}R.addEventListener("input",D),D();async function k(p,r="control"){try{let v=await window.csrfFetch("/admin/broadcast/"+r,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p)});if(v.status===409)return window.showToast?.(c("stageChanged"),!1),N();if(!v.ok)throw new Error;r==="send"?(R.value.trim()===p.text&&(R.value=""),window.showToast?.(c("stageSent"),!0)):p.action==="density"&&window.showToast?.(c("stageDone"),!0)}catch{window.showToast?.(c("stageFailed"),!1)}await N()}async function x(p,r,v){let s=y?.control_version??null,a;if(r==="merge"){let i=document.createElement("select");if(i.className="admin-ui-select",i.setAttribute("aria-label",c("stageMergeInto")),v.filter(l=>l.id!==p).forEach(l=>i.add(new Option(l.text,l.id))),!await window.HudConfirm.open({title:c("stageMergeInto"),body:i,confirmLabel:c("stageMerge")}))return;a=i.value}return k({action:"question",id:p,operation:r,target:a,expected_version:s})}A.addEventListener("click",async p=>{let r=p.target.closest("[data-stage]");if(!r||!y)return;let v=r.dataset.stage,s=y?.control_version??null;if((v==="stop"||v==="discard")&&!await window.HudConfirm.open({titleText:r.textContent,severity:"danger",bodyText:c(v==="stop"?"stageStopNote":"stageDiscardNote"),confirmLabel:r.textContent}))return;let a={action:v,expected_version:s};if(v==="notice"){let i=R.value.trim();if(!i||w)return;let l=E("[data-kind]").value;w=!0,D();try{await k({text:i,expected_version:s,layout:l==="local"?"scroll":l,localOnly:l==="local"},"send")}finally{w=!1,D()}return}v==="sample"&&Object.assign(a,{count:Number(E("[data-count]").value),size:Number(E("[data-size]").value),text:E("[data-sample-text]").value||c("stageSample"),color:E("[data-color]").value,effect:E("[data-effect]").checked}),v==="questions"&&(a.enabled=r.checked),v==="density"&&Object.assign(a,{enabled:E("[data-auto]").checked,seconds:Number(E("[data-age]").value)}),r.disabled=!0;try{await k(a)}finally{r.disabled=!1,y&&_(y)}});function P(){if(!y)return;let p=y.stage;window.StageBoard.render(E(".stage-list"),p.questions,{act:x,order:E("[data-sort]").value,spotlight:p.spotlight,find:E("[data-find]").value.trim().toLowerCase(),unanswered:E("[data-unanswered]").checked})}E("[data-sort]").onchange=P,E("[data-find]").oninput=P,E("[data-unanswered]").onchange=P;let U;function _(p){if(!p?.stage)return;y=p;let r=p.stage,v=r.pending,s=p.queue_size+v.count;$.textContent=[p.stopped?c("stageStopped"):r.rehearsing?c("stageRehearsal"):"",r.confirmed!=null?c("stageConfirmed")+" "+r.confirmed+" / "+p.overlay_count:"",c("stageWaiting")+" "+s,v.count>(v.expiring||0)?c("stageEstimate")+" "+v.seconds+" s":"",v.expiring?c("stageExpiring")+" "+v.expiring:"",c("stageActive")+" "+v.active+" / "+(v.cap||"\u221E")].filter(Boolean).join(" \xB7 ");let a=$.closest(".admin-broadcast-page")?.querySelector("[data-bc-lost]");a&&(a.hidden=!v.lost,v.lost&&(a.querySelector("[data-bc-lost-text]").textContent=ServerI18n.t("stageLost",{n:v.lost}))),E('[data-stage="discard"]').disabled=!s,E('[data-stage="stop"]').disabled=!!p.stopped,E('[data-stage="rehearse"]').hidden=r.rehearsing,E('[data-stage="rehearse"]').disabled=!!p.stopped||!p.overlay_count||p.session?.status==="live",E('[data-stage="finish"]').hidden=!r.rehearsing,E("[data-samples]").hidden=!r.rehearsing,D();let i=p.stopped?c("stageStopped"):p.session?.status==="live"?c("stageLiveNote"):p.overlay_count?"":ServerI18n.t("uiDisplayNoClients");E("[data-practice-note]").textContent=!r.rehearsing&&i||c("stagePracticeNote");let l=p.stopped?c("stageStopped"):r.rehearsing?c("stageRehearsal"):p.mode==="standby"?c("stageStandbyNotice"):"";E("[data-notice-note]").hidden=!l,E("[data-notice-note]").textContent=l,E('[data-summary="Board"]').textContent=r.questions_enabled?(r.spotlight?c("stageOnAir")+" \xB7 ":"")+r.questions.length:ServerI18n.t("notifStateDisabled"),E('[data-summary="Density"]').textContent=r.adaptive?r.max_age+" s":ServerI18n.t("notifStateDisabled"),E('[data-stage="questions"]').checked=r.questions_enabled,E("[data-questions]").hidden=!r.questions_enabled,U!==String(r.adaptive)+r.max_age&&(E("[data-auto]").checked=r.adaptive,E("[data-age]").value=r.max_age,U=String(r.adaptive)+r.max_age),P()}return _}window.AdminStage={template:T,bind:B}})()});var un=we(()=>{(function(){"use strict";let c="admin-broadcast-v2-page",h="/admin/broadcast/status",f="/admin/broadcast/toggle",T={mode:null},B=0,A=null,N,E,R;async function F(){let e=++B;try{let n=await fetch(h,{credentials:"same-origin"});if(!n.ok)return!1;let t=await n.json();return e!==B||!["live","standby"].includes(t.mode)?!1:(A=t.session||null,T=t,N?.(t),Number.isInteger(t.overlay_count)&&t.overlay_count>=0?R=t.overlay_count:$(e),y(),l(),!0)}catch{return!1}}async function $(e){let n=null;try{let t=await fetch("/overlay_status",{credentials:"same-origin"});if(t.ok){let u=(await t.json()).overlay_count;Number.isInteger(u)&&u>=0&&(n=u)}}catch{}e===B&&(R=n,y(),l())}function y(){document.dispatchEvent(new CustomEvent("admin-overlay-state",{detail:{session:A,live:T.mode==null?null:T.mode==="live",count:R,lost:T.stage?.pending?.lost??null}}))}async function w(e,n){try{let t=await window.csrfFetch(f,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:e,...n})});if(!t.ok){if(t.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),!1;let u=await t.json().catch(()=>({}));throw new Error(u&&u.error?u.error:`HTTP ${t.status}`)}return T={...T,...await t.json(),stopped:!1},N?.(T),B+=1,y(),!0}catch(t){return console.warn("[admin-broadcast] toggle failed:",t),window.showToast&&window.showToast(ServerI18n.t("broadcastToastToggleFailed",{msg:t&&t.message||""}),!1),!1}}function D(e,n){let t=e==null?"uiDisplayUnknown":e?n>0?"uiDisplayOn":"uiDisplayEnabled":"uiDisplayOff",u=n==null?ServerI18n.t("uiDisplayCountUnknown"):n===0?ServerI18n.t("uiDisplayNoClients"):ServerI18n.t("setupWizardReadyDisplayOk",{n});return ServerI18n.t(t)+" \xB7 "+u}function k(e){return e?"broadcastBigPause":"broadcastBigResume"}async function x(e){let n=e?"standby":"live";if(!await F()||T.mode!==n||T.stage?.rehearsing)return window.showToast?.(ServerI18n.t("stageFailed"),!1),!1;let t={expected:n,expected_version:T.control_version},u=!!T.stopped,S=T.queue_size+(T.stage?.pending?.count||0);if(e&&(S||T.stopped)){let b=document.createElement("select");if(b.className="admin-ui-select",b.setAttribute("aria-label",ServerI18n.t("stageWaiting")),b.add(new Option(ServerI18n.t("stageKeep")+" \xB7 "+S,"play")),b.add(new Option(ServerI18n.t("stageDiscard"),"discard")),!await window.HudConfirm?.open({titleText:ServerI18n.t("stageResume"),body:S?b:ServerI18n.t("stageStopped"),confirmLabel:ServerI18n.t("stageResume")}))return!1;t.discard=b.value==="discard",t.resume=u}let C=await w(e?"live":"standby",t);return C||await F(),C&&window.showToast&&window.showToast(ServerI18n.t(e?"broadcastToastResumed":"broadcastToastPaused"),!0),l(),C}async function P(){return await F()?x(T.mode!=="live"):(window.showToast?.(ServerI18n.t("uiDisplayUnknown"),!1),!1)}async function U(){if(!T.control_version&&!await F()){window.showToast?.(ServerI18n.t("stageFailed"),!1);return}let e=T.control_version??null;if(await window.HudConfirm?.open({icon:"\u232B",title:ServerI18n.t("broadcastClearModalTitle"),subtitle:ServerI18n.t("cfmSubClearScreen"),severity:"danger",body:ServerI18n.t("broadcastClearModalBody"),confirmLabel:ServerI18n.t("broadcastClearScreenBtn")}))try{let t=await window.csrfFetch("/admin/overlay/clear",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_version:e})});if(t.status===409){window.showToast?.(ServerI18n.t("stageChanged"),!1),await F();return}t.ok?window.showToast&&showToast(ServerI18n.t("broadcastToastCleared"),!0):window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailedHttp",{status:t.status}),!1)}catch{window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailed"),!1)}}window.AdminOverlayControl={setDisplay:x,toggleDisplay:P,clearScreen:U,statusText:D,toggleKey:k};function _(){let e=n=>ServerI18n.t(n);return`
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
      </div>`}let p=0,r=!1,v=0,s=3e4;function a(){E&&window.EventSource&&E.readyState===window.EventSource.OPEN&&Date.now()-v<s||i()}async function i(){if(!r){r=!0,v=Date.now();try{!await F()&&T.mode==null&&(R=null,l())}finally{r=!1}}}function l(){let e=document.getElementById(c);if(!e)return;let n=T.mode==null?null:T.mode==="live",t=n&&R>0?"live":n===!1?"standby":"unavailable",u=(H,G)=>{H&&H.textContent!==G&&(H.textContent=G)};e.dataset.bcState=t;let S=e.querySelector("[data-bc-statedot]");S&&(S.dataset.state=t);let C=e.querySelector("[data-bc-statelabel]");C&&(u(C,D(n,R)),C.dataset.state=t);let b=e.querySelector("[data-bc-big]");b&&(b.disabled=n==null||!!T.stage?.rehearsing,b.dataset.i18n=b.disabled?R===void 0?"loading":"uiDisplayRetrying":k(n),T.stage?.rehearsing&&(b.dataset.i18n="stageRehearsal"),T.stopped&&(b.dataset.i18n="stageResume"),u(b,ServerI18n.t(b.dataset.i18n)));let L=A||{},O=!!(L.id||L.name),Y=e.querySelector("[data-bc-session-ctx]");Y&&(Y.hidden=!O),O&&u(e.querySelector("[data-bc-session-id]"),String(L.name||L.id))}function d(){let e=document.getElementById(c);e&&(N=window.AdminStage?.bind(e.querySelector("#stage-tools"),F),e.querySelector("[data-bc-big]")?.addEventListener("click",()=>x(T.mode!=="live")),e.querySelector("[data-bc-clear]")?.addEventListener("click",U))}function m(){let e=document.getElementById(c),n=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf,t=n==="overlay"||n==="broadcast";if(!document.hidden&&e&&(t||n==="live")?!E&&window.EventSource&&(E=new EventSource("/admin/broadcast/events"),E.onmessage=i):E&&(E.close(),E=null),e&&(e.style.display=t?"":"none"),!t&&n!=="live"||!e||document.hidden){clearInterval(p),p=0;return}l(),!p&&(i(),p=setInterval(a,5e3))}function g(){let e=document.getElementById("settings-grid");!e||document.getElementById(c)||(e.insertAdjacentHTML("afterbegin",_()),d(),m())}function o(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",g),document.addEventListener("admin-route-applied",m),document.addEventListener("visibilitychange",m),g())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",o):o()})()});var mn=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function h(X,ee){return window.ServerI18n?window.ServerI18n.t(X,ee):X}let f=["keyword","regex","rate_limit","fingerprint"],T={keyword:"ulWord",regex:"ulRegex",rate_limit:"ulRate",fingerprint:"blkMatchFingerprint"},B=["block","replace","allow","review"],A={block:"fltActBlock",replace:"fltActReplace",allow:"fltActAllow",review:"fltActReview"},N={keyword:["block","allow","review"],regex:["block","replace","allow","review"],rate_limit:["block"],fingerprint:["block"]},E={keyword:"modAddWordPlaceholder",regex:"blkPhRegex",rate_limit:"blkPhRate",fingerprint:"blkPhFingerprint"},R=[{value:"permanent",key:"msgDrawerPermanent"},{value:"session",key:"blkLifeSession"},{value:"3600",key:"msgDrawerDurationHour1"},{value:"86400",key:"msgDrawerDurationHour24"},{value:"604800",key:"msgDrawerDurationDay7"}];function F(X){switch(X.type){case"word":return{match:"keyword",action:"block"};case"keyword":return{match:"keyword",action:X.action};case"replace":return{match:"regex",action:"replace"};case"regex":return{match:"regex",action:X.action};case"rate_limit":return{match:"rate_limit",action:"block"};case"fingerprint":return{match:"fingerprint",action:"block"};default:return{match:"keyword",action:X.action||"block"}}}function $(X,ee){return X==="keyword"?ee==="block"?"word":"keyword":X==="regex"?ee==="replace"?"replace":"regex":X}function y(X){return X==="permanent"||X==="session"?{lifetime:X}:X==="keep"?{lifetime:"timed"}:{lifetime:"timed",duration_sec:parseInt(X,10)}}function w(X){let ee=new Date(X*1e3),oe=ae=>String(ae).padStart(2,"0"),z=`${oe(ee.getHours())}:${oe(ee.getMinutes())}`,Z=new Date;return ee.toDateString()===Z.toDateString()?z:`${ee.getMonth()+1}/${ee.getDate()} ${z}`}function D(X){return X.lifetime==="session"?h("blkLifeSession"):X.lifetime==="timed"&&X.expires_at?h("blkLifeUntil",{time:w(X.expires_at)}):h("msgDrawerPermanent")}function k(X){return X.type==="rate_limit"?h("blkRateSummary",{n:X.max_count||5,s:X.window_sec||60}):X.type==="replace"?`${X.pattern}  \u2192  ${X.replacement||""}`:X.pattern}let x=[{id:"url",key:"fltPresetUrl",pattern:"https?://[^\\s]+",action:"block"},{id:"allcaps",key:"fltPresetAllcaps",pattern:"^(?-i:(?!.*[a-z])(?=.*[A-Z][A-Z][A-Z])(?:.*?[A-Z]){8})",action:"review"},{id:"repeat",key:"fltPresetRepeat",pattern:"(.)\\1{6,}",action:"review"},{id:"emojionly",key:"blkPresetEmojiOnly",pattern:"^(?!\\s*$)(?:[\\U0001F000-\\U0001FAFF]\\uFE0F?|[\\u231A\\u231B\\u23E9-\\u23EC\\u23F0\\u23F3\\u25FD\\u25FE\\u2614\\u2615\\u2648-\\u2653\\u267F\\u2693\\u26A1\\u26AA\\u26AB\\u26BD\\u26BE\\u26C4\\u26C5\\u26CE\\u26D4\\u26EA\\u26F2\\u26F3\\u26F5\\u26FA\\u26FD\\u2705\\u270A\\u270B\\u2728\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2795-\\u2797\\u27B0\\u27BF\\u2B1B\\u2B1C\\u2B50\\u2B55]|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u21AA\\u2300-\\u23FF\\u25AA-\\u25FE\\u2600-\\u27BF\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299]\\uFE0F|[0-9#*]\\uFE0F?\\u20E3|\\u200D|\\s)+$",action:"block"}];function P(X,ee){return ee.find(oe=>oe.type==="regex"&&oe.pattern===X.pattern&&oe.action===X.action)}let U=[],_="all",p=null,r=!1,v=new Set,s=0,a=0,i=!0;function l(X,ee,oe){return X.map(z=>`<option value="${c(z)}"${z===oe?" selected":""}>${c(ee(z))}</option>`).join("")}function d(){return`
      <div id="sec-blacklist" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${c(h("modBlockedWordsTitle"))}</h2>
        </div>

        <div class="admin-block-add" data-block-add>
          <div class="admin-mod-addrow">
            <input type="text" id="blockRuleInput" class="admin-ui-input admin-ui-grow"
              placeholder="${c(h("modAddWordPlaceholder"))}" aria-label="${c(h("ulPattern"))}" />
            <button id="blockRuleSubmit" type="button" class="admin-ui-action is-primary admin-filter-action">${c(h("modAddWordBtn"))}</button>
            <button id="blockRuleCancel" type="button" class="admin-ui-action admin-filter-action" hidden>${c(h("cancel"))}</button>
          </div>
          <div class="admin-block-options">
            <select id="blockRuleMatch" class="admin-ui-select" aria-label="${c(h("blkMatchLabel"))}">
              ${l(f,X=>h(T[X]),"keyword")}
            </select>
            <select id="blockRuleAction" class="admin-ui-select" aria-label="${c(h("blkActionLabel"))}">
              ${l(B,X=>h(A[X]),"block")}
            </select>
            <select id="blockRuleLifetime" class="admin-ui-select" aria-label="${c(h("blkLifetimeLabel"))}">
              ${R.map(X=>`<option value="${X.value}">${c(h(X.key))}</option>`).join("")}
            </select>
            <input type="text" id="blockRuleReplacement" class="admin-ui-input" hidden
              placeholder="${c(h("fltColReplacement"))}" aria-label="${c(h("fltColReplacement"))}" />
            <label class="admin-block-num" data-block-rate hidden>
              <span>${c(h("fltColMaxCount"))}</span>
              <input type="number" id="blockRuleMaxCount" class="admin-ui-input" value="5" min="1" max="100" />
            </label>
            <label class="admin-block-num" data-block-rate hidden>
              <span>${c(h("fltColWindowSec"))}</span>
              <input type="number" id="blockRuleWindowSec" class="admin-ui-input" value="60" min="1" max="3600" />
            </label>
          </div>
          <p id="blockRulePreview" class="admin-block-preview" aria-live="polite"></p>
        </div>

        <div class="admin-flt-v4__quick" data-flt-quick>
          ${x.map(X=>`
            <button type="button" class="admin-flt-v4__qchip" data-flt-quick-id="${X.id}" aria-pressed="false">
              <span class="admin-flt-v4__qchip-toggle"><span class="admin-flt-v4__qchip-knob"></span></span>
              <span class="admin-flt-v4__qchip-label">${c(h(X.key))}</span>
            </button>`).join("")}
        </div>

        <div class="admin-block-listhead">
          <span class="admin-ui-seg" id="blockRuleScope" role="tablist">
            ${["all"].concat(f).map(X=>`
              <button type="button" class="seg-item${X==="all"?" is-active":""}" data-scope="${X}">
                ${c(h(X==="all"?"fltChipAll":T[X]))}
                <span class="admin-block-scope-count" data-scope-count="${X}">0</span>
              </button>`).join("")}
          </span>
          <button id="blockRuleClearSession" type="button" class="admin-ui-chip" hidden>${c(h("blkClearSession"))}</button>
        </div>
        <div class="admin-ui-group" data-block-list-group>
          <div id="blockRuleList" class="admin-mod-wordlist"></div>
        </div>
        <div data-block-empty hidden></div>

        <details class="admin-dsp2-fold" id="blockRuleMore">
          <summary>${c(h("blkMoreTitle"))}</summary>
          <div class="admin-block-more">
            <label class="admin-block-num">
              <span>${c(h("uiColPriority"))} \xB7 ${c(h("fltPriorityTail"))}</span>
              <input type="number" id="blockRulePriority" class="admin-ui-input" value="0" min="0" max="9999" />
            </label>
            <div class="admin-mod-addrow">
              <input id="filterTestText" type="text" class="admin-ui-input admin-ui-grow"
                placeholder="${c(h("sampleText"))}" aria-label="${c(h("sampleText"))}" />
              <button id="filterTestBtn" type="button" class="admin-ui-action admin-filter-action">${c(h("testBtn"))}</button>
            </div>
            <div id="filterTestResult" class="admin-block-test-result" aria-live="polite"></div>
          </div>
        </details>

        <details class="admin-dsp2-fold" id="blockRuleLog">
          <summary>${c(h("fltLiveLog"))}</summary>
          <div class="hud-console-body" id="filterLiveLog"></div>
        </details>
      </div>`}function m(X){let ee=F(X),oe=c(X.id);return`
      <div class="hud-rule-row admin-block-row${X.enabled?"":" is-off"}" data-rule-id="${oe}" data-rule-type="${c(X.type)}"
        style="${X.enabled?"":"opacity:0.45"}">
        <span class="admin-block-row__pattern">${c(k(X))}</span>
        <span class="admin-block-row__meta">
          <span>${c(h(T[ee.match]))}</span>
          <span class="admin-block-row__action" data-action="${c(ee.action)}">${c(h(A[ee.action]||"fltActBlock"))}</span>
          <span>${c(D(X))}</span>
          ${X.timeouts?`<span class="admin-block-row__warn" title="${c(h("blkTimedOutHint"))}">${c(h("blkTimedOut",{n:X.timeouts}))}</span>`:""}
        </span>
        <label class="admin-block-row__toggle" title="${c(X.enabled?h("enabled"):h("disabled"))}">
          <input type="checkbox" class="sr-only filter-toggle-cb" data-rule-id="${oe}" ${X.enabled?"checked":""} />
          <span class="admin-filter-toggle-dot ${X.enabled?"is-on":"is-off"}"></span>
        </label>
        <button class="admin-ui-chip block-rule-edit" type="button" data-rule-id="${oe}">${c(h("blkEdit"))}</button>
        <button class="filter-delete-btn" type="button" data-rule-id="${oe}" title="${c(h("deleteRule"))}" aria-label="${c(h("deleteRule"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function g(){let X=document.getElementById("blockRuleList");if(!X)return;let ee={all:U.length,keyword:0,regex:0,rate_limit:0,fingerprint:0};U.forEach(ae=>{ee[F(ae).match]+=1}),Object.keys(ee).forEach(ae=>{let fe=document.querySelector(`[data-scope-count="${ae}"]`);fe&&(fe.textContent=String(ee[ae]))}),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("moderation","blacklist",U.length||"");let oe=U.filter(ae=>ae.lifetime==="session").length,z=document.getElementById("blockRuleClearSession");z&&(z.hidden=oe===0);let Z=_==="all"?U:U.filter(ae=>F(ae).match===_);X.innerHTML=Z.map(m).join(""),o(Z.length===0),e()}function o(X){let ee=document.querySelector("[data-block-list-group]"),oe=document.querySelector("[data-block-empty]");if(!(!ee||!oe)&&(ee.hidden=X,oe.hidden=!X,oe.innerHTML="",!!X))if(window.AdminEmpty){let z=window.AdminEmpty.renderCustom({icon:"\u2298",title:h("blkEmpty"),accent:"var(--color-ink-error)"});z.dataset.emptyKind="filters",oe.appendChild(z)}else oe.innerHTML=`<div class="admin-block-empty" data-empty-kind="filters">${c(h("blkEmpty"))}</div>`}function e(){x.forEach(X=>{let ee=document.querySelector(`[data-flt-quick-id="${X.id}"]`);if(!ee)return;let oe=P(X,U),z=!!oe&&oe.enabled!==!1;ee.classList.toggle("is-active",z),ee.setAttribute("aria-pressed",z?"true":"false")})}let n=0;async function t(){let X=++n;try{let ee=await window.csrfFetch("/admin/filters/list");if(!ee.ok)throw new Error("HTTP "+ee.status);let oe=await ee.json();if(X!==n)return;U=Array.isArray(oe.rules)?oe.rules:[],i=oe.session_live!==!1}catch(ee){if(X!==n)return;console.error("Failed to fetch block rules:",ee),window.showToast(h("fetchFiltersFailed"),!1)}g(),u()}function u(){let X=S("blockRuleLifetime");if(!X)return;let ee=X.querySelector('option[value="session"]'),oe=i||!!(p&&p.lifetime==="session");ee&&(ee.hidden=!oe,ee.disabled=!oe),!oe&&X.value==="session"&&(X.value="permanent")}function S(X){return document.getElementById(X)}function C(){let X=S("blockRuleMatch").value,ee=S("blockRuleAction"),oe=N[X];Array.from(ee.options).forEach(z=>{z.disabled=oe.indexOf(z.value)===-1}),oe.indexOf(ee.value)===-1&&(ee.value=oe[0]),ee.disabled=oe.length===1,S("blockRuleInput").placeholder=h(E[X]),S("blockRuleReplacement").hidden=ee.value!=="replace",document.querySelectorAll("[data-block-rate]").forEach(z=>{z.hidden=X!=="rate_limit"})}function b(){let X=S("blockRuleMatch").value,ee=S("blockRuleAction").value,oe=S("blockRuleInput").value||"",z={type:$(X,ee),pattern:X==="regex"?oe:oe.trim(),action:ee,priority:parseInt(S("blockRulePriority").value,10)||0};return p&&p.type===z.type&&(z.type==="fingerprint"||z.type==="rate_limit")&&(z.action=p.action||ee),z.type==="replace"&&(z.replacement=S("blockRuleReplacement").value||""),z.type==="rate_limit"&&(z.max_count=parseInt(S("blockRuleMaxCount").value,10)||5,z.window_sec=parseFloat(S("blockRuleWindowSec").value)||60),Object.assign(z,y(S("blockRuleLifetime").value))}function L(X,ee){let oe=X&&X.code;return h(oe==="duplicate"?"blkErrDuplicate":oe==="invalid_regex"?"blkErrRegex":oe==="unsafe_regex"?"blkErrUnsafe":oe==="regex_timeout"?"blkErrTimeout":oe==="no_session"?"blkErrNoSession":oe==="save_failed"?"blkErrNotSaved":oe==="conflict"?"blkErrConflict":oe==="regex_busy"?"blkErrBusy":ee)}let O=0,Y=0;function H(){let X=S("blockRulePreview");X&&(X.textContent="",X.dataset.state="")}function G(){clearTimeout(O),O=setTimeout(I,500)}async function I(){let X=S("blockRulePreview");if(!X)return;let ee=S("blockRuleMatch").value,oe=b();if(!oe.pattern||ee==="rate_limit"||ee==="fingerprint"){H();return}let z=++Y;try{let Z=await window.csrfFetch("/admin/filters/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:oe})}),ae=await Z.json().catch(()=>({}));if(z!==Y)return;Z.ok?ae.timed_out?(X.dataset.state="fail",X.textContent=h("blkPreviewTimedOut")):ae.checked?(X.dataset.state=ae.matched?"hit":"",X.textContent=h("blkPreviewResult",{checked:ae.checked,matched:ae.matched})+(ae.samples&&ae.samples[0]?" "+h("blkPreviewExample",{text:ae.samples[0]}):"")):(X.dataset.state="",X.textContent=h("blkPreviewNoMessages")):(X.dataset.state="fail",X.textContent=L(ae,"testError"))}catch{z===Y&&H()}}function M(){s+=1,clearTimeout(O),Y+=1,H(),p=null,S("blockRuleInput").value="",S("blockRuleReplacement").value="",S("blockRuleMatch").value="keyword",S("blockRuleAction").value="block";let X=S("blockRuleLifetime"),ee=X.querySelector('option[value="keep"]');ee&&ee.remove(),X.value="permanent",S("blockRulePriority").value="0",S("blockRuleSubmit").textContent=h("modAddWordBtn"),S("blockRuleCancel").hidden=!0,C(),u()}function K(X){s+=1,p=X;let ee=F(X);S("blockRuleMatch").value=ee.match,C(),S("blockRuleAction").value=ee.action,S("blockRuleInput").value=X.pattern||"",S("blockRuleReplacement").value=X.replacement||"",S("blockRuleMaxCount").value=String(X.max_count||5),S("blockRuleWindowSec").value=String(X.window_sec||60),S("blockRulePriority").value=String(X.priority||0);let oe=S("blockRuleLifetime"),z=oe.querySelector('option[value="keep"]');if(z&&z.remove(),X.lifetime==="timed"&&X.expires_at){let Z=document.createElement("option");Z.value="keep",Z.textContent=D(X),oe.insertBefore(Z,oe.firstChild),oe.value="keep"}else oe.value=X.lifetime==="session"?"session":"permanent";C(),u(),S("blockRuleSubmit").textContent=h("blkSave"),S("blockRuleCancel").hidden=!1,S("blockRuleInput").focus()}async function j(){if(r)return;let X=b();if(!X.pattern&&X.type!=="rate_limit"){window.showToast(h("patternRequired"),!1),S("blockRuleInput").focus();return}let ee=p,oe=s,z=()=>oe===s,Z=ee?"/admin/filters/update":"/admin/filters/add",ae=ee?{rule_id:ee.id,updates:X}:X,fe=S("blockRuleSubmit"),Te=++a;r=!0,ee&&v.add(ee.id),fe&&(fe.disabled=!0);try{let Pe=await window.csrfFetch(Z,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ae)}),qe=await Pe.json().catch(()=>({}));if(ee&&Pe.status===404){z()&&M(),await t(),window.showToast(h("blkErrGone"),!1);return}if(!Pe.ok){window.showToast(L(qe,ee?"updateRuleFailed":"addRuleFailed"),!1);return}z()&&M(),await t(),ee?window.showToast(h("blkUpdated"),!0):window.AdminQuickAction&&qe.rule_id?window.AdminQuickAction.fire({label:h("blkAdded",{pattern:X.pattern||k(X)}),undo:{label:h("histUndo"),run:async()=>{if(!await W(qe.rule_id))throw new Error("remove failed")}}}):window.showToast(h("ruleAdded"),!0)}catch(Pe){console.error("Save block rule error:",Pe),window.showToast(h(ee?"updateRuleFailed":"addRuleFailed"),!1)}finally{ee&&v.delete(ee.id),Te===a&&(r=!1),fe&&(fe.disabled=!1)}}async function W(X){let ee=await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:X})});return ee.ok&&await t(),ee.ok}async function ie(X){let ee=U.find(z=>z.id===X);if(await window.HudConfirm?.open({icon:"\u2298",title:h("filtersDeleteTitle"),severity:"danger",bodyText:ee?k(ee):"",confirmLabel:h("filtersDeleteConfirm")}))try{await W(X)?(p&&p.id===X&&M(),window.showToast(h("ruleDeleted"),!0)):window.showToast(h("deleteRuleFailed"),!1)}catch(z){console.error("Delete block rule error:",z),window.showToast(h("deleteRuleFailed"),!1)}}let se={};async function de(X,ee){try{let oe=await window.csrfFetch("/admin/filters/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:X,updates:{enabled:ee}})}),z=await oe.json().catch(()=>({}));if(!oe.ok)return window.showToast(L(z,"updateRuleFailed"),!1),!1;let Z=U.find(ae=>ae.id===X);return Z&&(Z.enabled=ee),e(),!0}catch(oe){return console.error("Toggle block rule error:",oe),window.showToast(h("updateRuleFailed"),!1),!1}}function ge(X,ee){let oe=Array.from(document.querySelectorAll("#blockRuleList .admin-block-row")).find(ae=>ae.dataset.ruleId===X);if(!oe)return;let z=oe.querySelector(".filter-toggle-cb");z&&(z.checked=ee);let Z=oe.querySelector(".admin-filter-toggle-dot");Z&&(Z.classList.toggle("is-on",ee),Z.classList.toggle("is-off",!ee)),oe.classList.toggle("is-off",!ee),oe.style.opacity=ee?"":"0.45"}async function be(X,ee){let oe=se[X]||(se[X]={want:ee,busy:!1});if(oe.want=ee,oe.busy)return null;oe.busy=!0;try{let z;do if(z=oe.want,!await de(X,z))return await t(),!1;while(oe.want!==z);return ge(X,z),!0}finally{delete se[X]}}async function $e(){let X=U.filter(oe=>oe.lifetime==="session").length;if(await window.HudConfirm?.open({icon:"\u2298",title:h("blkClearSessionTitle"),severity:"danger",bodyText:h("blkClearSessionBody",{n:X}),confirmLabel:h("blkClearSession")}))try{let oe=await window.csrfFetch("/admin/filters/clear-session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),z=await oe.json().catch(()=>({}));if(!oe.ok)throw new Error("HTTP "+oe.status);window.showToast(h("blkClearedSession",{n:z.removed||0}),!0),await t()}catch(oe){console.error("Clear session rules error:",oe),window.showToast(h("deleteRuleFailed"),!1)}}async function Le(X){let ee=x.find(Z=>Z.id===X);if(!ee)return;let oe=h(ee.key),z=P(ee,U);if(z&&z.enabled===!1){await be(z.id,!0)&&(window.showToast(h("filtersToastEnabled",{label:oe}),!0),await t());return}if(z){let Z=await W(z.id).catch(()=>!1);window.showToast(Z?h("filtersToastDisabled",{label:oe}):h("filtersToastDisableFailed"),Z);return}try{let Z=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"regex",pattern:ee.pattern,action:ee.action,priority:50,lifetime:i?"session":"permanent"})});if(!Z.ok){let ae=await Z.json().catch(()=>({}));window.showToast(h("filtersToastEnableFailed",{msg:L(ae,"addRuleFailed")}),!1);return}window.showToast(h("filtersToastEnabled",{label:oe}),!0),await t()}catch{window.showToast(h("filtersToastEnableFailed",{msg:""}),!1)}}async function Q(){let X=S("filterTestText"),ee=S("filterTestResult"),oe=(X.value||"").trim();if(!oe){window.showToast(h("sampleTextRequired"),!1),X.focus();return}let z=b();if(!z.pattern&&z.type!=="rate_limit"){window.showToast(h("patternRequired"),!1),S("blockRuleInput").focus();return}ee.textContent=h("testing");try{let Z=await window.csrfFetch("/admin/filters/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:z,text:oe})}),ae=await Z.json().catch(()=>({}));if(!Z.ok){ee.textContent=L(ae,"testError");return}let fe={block:h("blocked"),replace:h("replaced"),allow:h("allowed"),review:h("fltActReview")}[ae.action]||h("noMatch");ee.dataset.verdict=ae.action||"pass",ee.textContent=ae.action==="replace"?`${fe} \u2192 ${ae.text||""}`:fe}catch(Z){console.error("Test block rule error:",Z),ee.textContent=h("testError")}}let te=6,le=[],ce=0,re=null;function pe(X){let ee=new Date(X*1e3),oe=z=>String(z).padStart(2,"0");return`${oe(ee.getHours())}:${oe(ee.getMinutes())}:${oe(ee.getSeconds())}`}let ve={BLOCK:"fltActBlock",REPLACE:"fltActReplace",MASK:"fltActReplace",ALLOW:"fltActAllow",REVIEW:"fltActReview"};function Ie(){let X=S("filterLiveLog");if(X){if(le.length===0){X.innerHTML=`<div class="admin-block-empty">${c(h("fltNoEvents"))}</div>`;return}X.innerHTML=le.map(ee=>{let oe=String(ee.action||"").toUpperCase(),z=ve[oe]?h(ve[oe]):oe,Z=String(ee.source||"").slice(0,16);return`<div class="admin-filter-log-row" data-action="${c(oe)}">
        <span class="admin-filter-log-row__time">${c(pe(ee.ts))}</span>
        <span class="admin-filter-log-row__action">${c(z)}</span>
        <span class="admin-filter-log-row__text">\u300C${c(ee.text_excerpt||"")}\u300D<span class="admin-filter-log-row__rule"> \u2014 ${c(h("blkLogRule",{pattern:ee.pattern||""}))}${Z?" \xB7 "+c(Z):""}</span></span>
      </div>`}).join("")}}async function Ae(){try{let X=await fetch(`/admin/filters/events?since=${ce}`,{credentials:"same-origin"});if(!X.ok)return;let ee=await X.json();if(!Array.isArray(ee.events)||ee.events.length===0)return;for(le.unshift(...ee.events);le.length>te;)le.pop();ce=ee.latest_seq||ce,Ie()}catch{}}function Me(X){S("blockRuleMatch").addEventListener("change",C),S("blockRuleAction").addEventListener("change",C),S("blockRuleMatch").addEventListener("change",G),S("blockRuleAction").addEventListener("change",G),S("blockRuleInput").addEventListener("input",G),S("blockRuleSubmit").addEventListener("click",j),S("blockRuleCancel").addEventListener("click",M),S("blockRuleInput").addEventListener("keydown",z=>{z.key==="Enter"&&!z.isComposing&&(z.preventDefault(),j())}),S("filterTestBtn").addEventListener("click",Q),S("filterTestText").addEventListener("keydown",z=>{z.key==="Enter"&&!z.isComposing&&(z.preventDefault(),Q())}),S("blockRuleClearSession").addEventListener("click",$e),X.querySelector("[data-flt-quick]").addEventListener("click",z=>{let Z=z.target.closest("[data-flt-quick-id]");Z&&Le(Z.dataset.fltQuickId)});let ee=S("blockRuleScope");ee.addEventListener("click",z=>{let Z=z.target.closest("[data-scope]");Z&&(_=Z.dataset.scope,ee.querySelectorAll("[data-scope]").forEach(ae=>ae.classList.toggle("is-active",ae===Z)),g())});let oe=S("blockRuleList");oe.addEventListener("change",z=>{let Z=z.target.closest(".filter-toggle-cb");if(!Z)return;be(Z.dataset.ruleId,Z.checked);let ae=Z.closest(".admin-block-row"),fe=ae?.querySelector(".admin-filter-toggle-dot");fe&&(fe.classList.toggle("is-on",Z.checked),fe.classList.toggle("is-off",!Z.checked)),ae&&(ae.style.opacity=Z.checked?"":"0.45")}),oe.addEventListener("click",z=>{let Z=z.target.closest(".filter-delete-btn");if(Z)return ie(Z.dataset.ruleId);let ae=z.target.closest(".block-rule-edit");if(ae){let fe=U.find(Te=>Te.id===ae.dataset.ruleId);fe&&!v.has(fe.id)&&K(fe)}}),re&&re(),re=window.AdminUtils.pollWhileVisible({el:()=>S("filterLiveLog"),intervalMs:4e3,tick:Ae})}function De(){let X=document.getElementById("settings-grid");if(!X)return;p=null,_="all",r=!1,a+=1,s+=1,X.insertAdjacentHTML("beforeend",d());let ee=document.getElementById("sec-blacklist");Me(ee),C(),Ie(),t()}let Be=!1;document.addEventListener("admin-route-applied",X=>{let ee=!!(X.detail&&X.detail.route==="moderation"&&X.detail.leaf==="blacklist");ee&&!Be&&document.getElementById("blockRuleList")&&t(),Be=ee});function Ce(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let X=()=>document.getElementById("settings-grid")&&!document.getElementById("sec-blacklist");new MutationObserver(()=>{X()&&De()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),X()&&De()}window.AdminBlockRules={viewOf:F,typeFor:$,lifetimePayload:y,ACTIONS_FOR_MATCH:N,QUICK:x,refresh:t},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ce):Ce()})()});var pn=we(()=>{(function(){"use strict";var c=window.AdminUtils.escapeHtml;function h(){return`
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
    `}function f(R){var F=ServerI18n.t("fingerprintState_"+R),$="";return R==="blocked"?$=" is-crimson":R==="flagged"?$=" is-amber":R==="active"?$=" is-cyan":$=" is-mute",'<span class="admin-fp-state'+$+'">'+c(F)+"</span>"}function T(R){if(!R)return"\u2014";try{var F=new Date(R*1e3);return F.toLocaleTimeString()}catch{return String(R)}}function B(R){var F=document.getElementById("adminFingerprintTableWrap");if(F){if(!R||R.length===0){F.innerHTML="";var $=window.AdminEmpty.render("audience");$.dataset.emptyKind="fingerprints",F.appendChild($);return}var y='<div class="admin-fp-row admin-fp-row--head"><span>'+c(ServerI18n.t("fingerprintCol_hash"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ip"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_ua"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_msgs"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_rate"))+'</span><span class="num">'+c(ServerI18n.t("fingerprintCol_blocked"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_state"))+"</span><span>"+c(ServerI18n.t("fingerprintCol_lastSeen"))+"</span></div>",w=R.map(function(D){var k=D.blocked|0,x=D.hash||"",P=x.slice(0,8);return'<div class="admin-fp-row admin-fp-data" data-fp-hash="'+c(x)+'"><span class="admin-fp-hash admin-identity-fp" title="'+c(x)+'">fp:'+c(P)+'</span><span class="admin-fp-ip admin-identity-ip">'+c(D.ip||"\u2014")+'</span><span class="admin-fp-ua" title="'+c(D.ua||"")+'">'+c(D.ua||"\u2014")+'</span><span class="admin-fp-num">'+(D.msgs|0)+'</span><span class="admin-fp-num">'+(D.rate_per_min|0)+'/m</span><span class="admin-fp-num '+(k>0?"is-crimson":"is-mute")+'">'+k+"</span><span>"+f(D.state||"active")+'</span><span class="admin-fp-ts">'+c(T(D.last_seen))+"</span></div>"}).join("");F.innerHTML=y+w}}async function A(){var R=document.getElementById("adminFingerprintCount");try{var F=await fetch("/admin/fingerprints?limit=100",{method:"GET",credentials:"same-origin"});if(!F.ok)throw new Error("HTTP "+F.status);var $=await F.json(),y=$.records||[];if(B(y),R){var w=$.count||y.length,D=$.flagged!=null?$.flagged:y.filter(function(x){return x.state==="flagged"||x.state==="blocked"}).length;R.textContent=ServerI18n.t("fpCountSummary",{unique:w,flagged:D})}}catch(x){console.error("[admin-fingerprints] fetch failed:",x);var k=document.getElementById("adminFingerprintTableWrap");k&&(k.innerHTML='<span class="hud-pill is-danger">'+c(ServerI18n.t("loadFingerprintsFailed"))+"</span>")}}async function N(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("fpResetTitle"),subtitle:ServerI18n.t("cfmSubResetFingerprints"),severity:"danger",body:ServerI18n.t("fingerprintResetConfirm"),confirmLabel:ServerI18n.t("fpResetConfirm")}))try{var F=await window.csrfFetch("/admin/fingerprints/reset",{method:"POST"});if(F.ok)window.showToast(ServerI18n.t("fingerprintResetOk")),await A();else{var $=await F.json().catch(function(){return{}});window.showToast($.error||ServerI18n.t("fingerprintResetFailed"),!1)}}catch(y){console.error("[admin-fingerprints] reset error:",y),window.showToast(ServerI18n.t("fingerprintResetFailed"),!1)}}function E(){var R=document.getElementById("moderation-grid")||document.getElementById("settings-grid");if(!(!R||document.getElementById("sec-fingerprints"))){R.insertAdjacentHTML("beforeend",h());var F=document.getElementById("adminFingerprintRefreshBtn");F&&F.addEventListener("click",A);var $=document.getElementById("adminFingerprintResetBtn");$&&$.addEventListener("click",N)}}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",E),E(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById("sec-fingerprints"),intervalMs:1e4,tick:A}))})})()});var fn=we(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var c=window.AdminUtils.escapeHtml;let h=(d,m)=>{let g=window.ServerI18n?.t?.(d);return g&&g!==d?g:m||d};document.addEventListener("admin-route-mount",({detail:d})=>{if(d.route!=="widgets"||document.getElementById("sec-widgets"))return;let m=document.getElementById("assets-grid");m&&f(m)});function f(d){let m=document.createElement("div");m.id="sec-widgets",m.className="admin-widgets-page hud-page-stack lg:col-span-2";let g=location.origin+"/overlay";m.dataset.tpl="B",m.innerHTML=`
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${c(h("widgetsTitle"))}</h2>
          <p class="admin-ui-page-note">${c(h("widgetsDesc"))}</p>
          <!-- \u8A2D\u8A08\u7A3F 08 \xB7 W1\uFF1A\u4E3B\u8981\u52D5\u4F5C\u5728\u9801\u9996\u53F3\u5074\u3002\u9801\u9996\u5728\u6A19\u984C\u8207\u8DEF\u7531\u540C\u540D\u6642\u6703\u88AB
               \u4F75\u9032 topbar\uFF0Cshell \u7684 [data-route-action] \u63D2\u69FD\u6703\u628A\u9019\u4E00\u584A\u63A5\u904E\u53BB
               \uFF08\u898B admin.js \u7684 _dedupSectionTitles\uFF09\u3002 -->
          <div class="admin-ui-page-actions admin-ow-addrow">
            <button id="widget-add" type="button" class="admin-ui-action is-primary">
              ${c(h("widgetsAddBtn"))}
            </button>
            <div class="admin-ow-addmenu" data-ow-addmenu hidden>
              <button type="button" data-ow-add="scoreboard">${c(h("widgetScoreboard"))}</button>
              <button type="button" data-ow-add="ticker">${c(h("widgetTicker"))}</button>
              <button type="button" data-ow-add="label">${c(h("widgetLabel"))}</button>
            </div>
          </div>
        </div>

        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:12px">
            <div id="widgets-list" class="admin-widgets-list"></div>
            <div class="admin-widgets-actions">
              <button id="widget-clear-all" type="button" class="admin-ui-action is-danger admin-widget-toolbar-action">
                ${c(h("clearAll"))}
              </button>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:12px;position:sticky;top:0">
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${c(h("widgetsPreviewLabel"))}</div>
              <div class="admin-ow-stage" data-ow-stage></div>
              <p class="admin-ow-card-note">${c(h("widgetsDragHint"))}</p>
            </div>
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${c(h("widgetsObsLabel"))}</div>
              <p class="admin-ow-card-note">
                ${c(h("widgetsObsNote"))}
              </p>
              <div class="admin-ow-urlrow">
                <code class="admin-ow-url" data-ow-obs-url>${c(g)}</code>
                <button type="button" class="admin-ui-action admin-widget-toolbar-action" data-ow-copy>${c(h("widgetsCopyBtn"))}</button>
              </div>
              <div class="admin-ow-card-meta">
                <span>${c(h("widgetsResolutionHint"))}</span><code>1920 \xD7 1080</code>
              </div>
            </div>
          </aside>
        </div>`,d.appendChild(m);let o=document.getElementById("widget-add"),e=m.querySelector("[data-ow-addmenu]");o.addEventListener("click",n=>{n.stopPropagation(),e.hidden=!e.hidden}),e.addEventListener("click",n=>{let t=n.target.closest("[data-ow-add]")?.dataset.owAdd;t&&(e.hidden=!0,A(t))}),document.addEventListener("click",n=>{!e.hidden&&!n.target.closest(".admin-ui-page-actions")&&(e.hidden=!0)}),document.getElementById("widget-clear-all").addEventListener("click",F),m.querySelector("[data-ow-copy]")?.addEventListener("click",()=>{let n=m.querySelector("[data-ow-obs-url]")?.textContent||"";window.AdminUtils.copyText(n,ServerI18n.t("widgetsToastUrlCopied"))}),B()}async function T(d,m="GET",g=null){let o={method:m,headers:{"Content-Type":"application/json"},credentials:"same-origin"};if(g){let n=document.querySelector('meta[name="csrf-token"]');n&&(o.headers["X-CSRF-Token"]=n.content),o.body=JSON.stringify(g)}return(await fetch("/admin/widgets/"+d,o)).json()}async function B(){try{let d=await T("list");y(d.widgets||[])}catch(d){console.error("[admin-widgets] Load failed:",d)}}async function A(d){let m={scoreboard:{title:"Score",teams:[{name:"Team A",score:0,color:"#38bdf8"},{name:"Team B",score:0,color:"#fbbf24"}],position:"top-left"},ticker:{messages:["Welcome!","Subscribe for updates"],speed:60,position:"bottom-center"},label:{text:"Hello World",fontSize:28,position:"top-right"}};try{await T("create","POST",{type:d,config:m[d]||{}}),B()}catch(g){console.error("[admin-widgets] Create failed:",g)}}async function N(d){let m=ServerI18n.t("widgetDeleteConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteWidget"),severity:"danger",body:m,confirmLabel:ServerI18n.t("widgetsDeleteConfirmBtn")}))try{await T("delete","POST",{id:d}),B()}catch(o){console.error("[admin-widgets] Delete failed:",o)}}async function E(d,m){try{await T("update","POST",{id:d,config:m}),B()}catch(g){console.error("[admin-widgets] Update failed:",g)}}async function R(d,m,g){try{await T("score","POST",{id:d,team_index:m,delta:g}),B()}catch(o){console.error("[admin-widgets] Score update failed:",o)}}async function F(){let d=ServerI18n.t("widgetClearConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsClearTitle"),subtitle:ServerI18n.t("cfmSubClearWidgets"),severity:"danger",body:d,confirmLabel:ServerI18n.t("clearAll")}))try{await T("clear","POST",{}),B()}catch(g){console.error("[admin-widgets] Clear failed:",g)}}let $=["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right","center"];function y(d){let m=document.getElementById("widgets-list");if(m){if(m.innerHTML="",r(d),d.length===0){let g=window.AdminEmpty.renderCustom({icon:"\u2B1A",title:ServerI18n.t("widgetNone"),desc:ServerI18n.t("widgetsEmptyDesc"),actionLabel:ServerI18n.t("widgetsEmptyAction"),action:()=>document.getElementById("widget-add")?.click()});g.dataset.emptyKind="widgets",m.appendChild(g);return}d.forEach(g=>{m.appendChild(P(g))})}}let w={scoreboard:"\u25A6",ticker:"\u224B",label:"\u25AD"};function D(d){return h("widgetPos_"+String(d||"top-left").replace("-","_"),d||"")}function k(d){let m=d.config||{},g="";d.type==="scoreboard"?g=(m.teams||[]).map(e=>`${e.name} ${e.score}`).join(" \xB7 "):d.type==="ticker"?(g=(m.messages||[])[0]||"",g&&(g=`\u300C${g}\u300D`)):d.type==="label"&&(g=m.text?`\u300C${m.text}\u300D`:"");let o=D(d.position);return g?`${g} \xB7 ${o}`:o}function x(d){return d==="scoreboard"?h("widgetScoreboard"):d==="ticker"?h("widgetTicker"):d==="label"?h("widgetLabel"):d}function P(d){let m=document.createElement("div");m.className="admin-widget-card",d.visible!==!1&&m.classList.add("is-on");let g=document.createElement("button");g.type="button",g.className="admin-widget-summary",g.setAttribute("aria-expanded","false"),g.innerHTML='<span class="admin-widget-summary-icon" aria-hidden="true">'+c(w[d.type]||"\u25AB")+'</span><span class="admin-widget-summary-name">'+c(x(d.type))+'</span><span class="admin-widget-summary-text">'+c(k(d))+"</span>"+(d.visible===!1?'<span class="admin-widget-summary-off">'+c(h("widgetHiddenChip"))+"</span>":"")+'<span class="admin-widget-summary-chev" aria-hidden="true">\u203A</span>',m.appendChild(g);let o=document.createElement("div");o.className="admin-widget-card-body",o.hidden=!0,g.addEventListener("click",()=>{o.hidden=!o.hidden,g.setAttribute("aria-expanded",o.hidden?"false":"true"),m.classList.toggle("is-open",!o.hidden)});let e=l(h("widgetPosition"),$,d.position,S=>E(d.id,{position:S}));o.appendChild(e),d.type==="scoreboard"?v(o,d):d.type==="ticker"?s(o,d):d.type==="label"&&a(o,d);let n=document.createElement("div");n.className="admin-widget-card-actions";let t=document.createElement("button");t.type="button",t.className="admin-ui-action admin-widget-card-action",t.textContent=d.visible?h("widgetHide"):h("widgetShow"),t.addEventListener("click",()=>E(d.id,{visible:!d.visible})),n.appendChild(t);let u=document.createElement("button");return u.type="button",u.className="admin-ui-action is-danger admin-widget-card-action",u.textContent=h("remove"),u.addEventListener("click",()=>N(d.id)),n.appendChild(u),o.appendChild(n),m.appendChild(o),m}let U={"top-left":[0,0],"top-center":[1,0],"top-right":[2,0],center:[1,1],"bottom-left":[0,2],"bottom-center":[1,2],"bottom-right":[2,2]};function _(d,m){let g="top-left",o=1/0;for(let[e,[n,t]]of Object.entries(U)){let u=d-n/2,S=m-t/2,C=u*u+S*S;C<o&&(o=C,g=e)}return g}function p(d){let m=d.config||{};return d.type==="scoreboard"?(m.teams||[]).map(g=>`${g.name} ${g.score}`).join("  ")||h("widgetScoreboard"):d.type==="ticker"?(m.messages||[])[0]||h("widgetTicker"):d.type==="label"?m.text||h("widgetLabel"):d.type}function r(d){let m=document.querySelector("[data-ow-stage]");if(m){if(m.innerHTML="",!d.length){m.innerHTML='<span class="admin-ow-stage-empty">'+c(h("widgetsStageEmpty"))+"</span>";return}d.forEach(g=>{let o=document.createElement("div");o.className="admin-ow-box is-"+(g.position||"top-left"),g.visible===!1&&o.classList.add("is-off"),o.dataset.owBox=g.id,o.draggable=!0,o.textContent=p(g),o.title=x(g.type),o.addEventListener("dragend",e=>{let n=m.getBoundingClientRect();if(!n.width||!n.height)return;let t=(e.clientX-n.left)/n.width,u=(e.clientY-n.top)/n.height;if(t<0||t>1||u<0||u>1)return;let S=_(t,u);S!==g.position&&E(g.id,{position:S})}),m.appendChild(o)})}}function v(d,m){let g=m.config||{},o=i(window.ServerI18n?.t?.("widgetScoreboardTitle")||"TITLE",g.title||"",e=>E(m.id,{title:e}));d.appendChild(o),(g.teams||[]).forEach((e,n)=>{let t=document.createElement("div");t.className="admin-widget-team";let u=document.createElement("input");u.type="color",u.value=e.color||"#38bdf8",u.className="admin-widget-team-color",u.addEventListener("change",()=>{let O=[...g.teams];O[n]={...O[n],color:u.value},E(m.id,{teams:O})}),t.appendChild(u);let S=document.createElement("input");S.type="text",S.value=e.name,S.className="admin-widget-input",S.addEventListener("change",()=>{let O=[...g.teams];O[n]={...O[n],name:S.value},E(m.id,{teams:O})}),t.appendChild(S);let C=document.createElement("span");C.className="admin-widget-team-score",C.textContent=e.score,t.appendChild(C);let b=document.createElement("button");b.type="button",b.className="admin-widget-step",b.textContent="\u2212",b.addEventListener("click",()=>R(m.id,n,-1)),t.appendChild(b);let L=document.createElement("button");L.type="button",L.className="admin-widget-step",L.textContent="+",L.addEventListener("click",()=>R(m.id,n,1)),t.appendChild(L),d.appendChild(t)})}function s(d,m){let g=m.config||{},o=document.createElement("div");o.className="admin-widget-row";let e=document.createElement("span");e.className="lbl",e.textContent=window.ServerI18n?.t?.("speed")||"SPEED",o.appendChild(e);let n=document.createElement("input");n.type="range",n.min="10",n.max="200",n.value=g.speed||60,n.style.flex="1",n.addEventListener("change",()=>{E(m.id,{speed:parseInt(n.value)})}),o.appendChild(n);let t=document.createElement("span");t.style.cssText="min-width:38px;font-family:var(--font-mono);font-size:13px;color: var(--color-ink-accent);text-align:right",t.textContent=n.value,n.addEventListener("input",()=>{t.textContent=n.value}),o.appendChild(t),d.appendChild(o);let u=document.createElement("div");u.className="admin-widget-row",u.style.alignItems="flex-start";let S=document.createElement("span");S.className="lbl",S.textContent=window.ServerI18n?.t?.("widgetTickerMessages")||"MESSAGES",u.appendChild(S);let C=document.createElement("textarea");C.className="admin-widget-textarea",C.value=(g.messages||[]).join(`
`),C.rows=3,C.placeholder=ServerI18n.t("widgetTickerPlaceholder"),C.addEventListener("change",()=>{let b=C.value.split(`
`).filter(L=>L.trim());E(m.id,{messages:b})}),u.appendChild(C),d.appendChild(u)}function a(d,m){let g=m.config||{};d.appendChild(i(window.ServerI18n?.t?.("widgetLabelText")||"TEXT",g.text||"",o=>E(m.id,{text:o}))),d.appendChild(i(window.ServerI18n?.t?.("size")||"SIZE",String(g.fontSize||24),o=>E(m.id,{fontSize:parseInt(o)||24}),"number"))}function i(d,m,g,o="text"){let e=document.createElement("div");e.className="admin-widget-row";let n=document.createElement("span");n.className="lbl",n.textContent=d,e.appendChild(n);let t=document.createElement("input");return t.type=o,t.value=m,t.className="admin-widget-input",t.addEventListener("change",()=>g(t.value)),e.appendChild(t),e}function l(d,m,g,o){let e=document.createElement("div");e.className="admin-widget-row";let n=document.createElement("span");n.className="lbl",n.textContent=d,e.appendChild(n);let t=document.createElement("select");return t.className="admin-widget-select",m.forEach(u=>{let S=document.createElement("option");S.value=u,S.textContent=u,u===g&&(S.selected=!0),t.appendChild(S)}),t.addEventListener("change",()=>o(t.value)),e.appendChild(t),e}})})()});var vn=we(()=>{(function(){"use strict";if(!document.body||!document.body.classList.contains("admin-body"))return;let c=["live","polls","moderation","viewer","widgets","effects","assets","system","history","notifications","audience","overlay","about"];function h(){let H=window.ADMIN_ROUTES||{},G={};return c.forEach(I=>{let M=H[I];M&&M.title&&(G[I]={title:M.title})}),G}let f=[{labelKey:"styleThemePacks",route:"viewer/themes",section:"sec-themes"},{labelKey:"cmdkSettingViewerDefaults",route:"viewer/defaults",section:"sec-viewer-config-defaults"},{labelKey:"cmdkSettingViewerTheme",route:"viewer/page",section:"sec-viewer-theme"},{labelKey:"cmdkSettingViewerLimits",route:"viewer/limits",section:"sec-viewer-config-limits"},{labelKey:"overlayLayoutFoldTitle",route:"overlay",section:"sec-overlay-layout"},{labelKey:"cmdkSettingBlacklist",route:"moderation/blacklist",section:"sec-blacklist"},{labelKey:"cmdkSettingRatelimit",route:"moderation/ratelimit",section:"sec-ratelimit"},{labelKey:"cmdkSettingEffects",route:"effects",section:"sec-effects"},{labelKey:"cmdkSettingEffectsMgmt",route:"effects",section:"sec-effects-mgmt"},{labelKey:"adminRouteTitle_security",route:"system/security",section:"admin-security-v2-page"},{labelKey:"adminRouteTitle_backup",route:"system/backup",section:"admin-backup-v2-page"},{labelKey:"adminRouteTitle_integrations",route:"system/integrations",section:"sec-extensions-overview"},{labelKey:"tabExtPlugins",route:"system/plugins",section:"sec-plugins"},{labelKey:"tabExtApiKeys",route:"system/api-tokens",section:"sec-api-tokens-overview"},{labelKey:"adminRouteTitle_firetoken",route:"system/firetoken",section:"sec-firetoken-overview"},{label:"Emoji",route:"assets/emojis",section:"sec-emojis"},{label:"Stickers",route:"assets/stickers",section:"sec-stickers"},{label:"Sounds",route:"assets/sounds",section:"sec-sounds"},{labelKey:"adminRouteTitle_fonts",route:"assets/fonts",section:"sec-fonts"},{labelKey:"tabExtWebhooks",route:"system/webhooks",section:"sec-webhooks"},{labelKey:"tabExtScheduler",route:"system/scheduler",section:"sec-scheduler"},{label:"Fingerprints",route:"moderation/bans",section:"sec-fingerprints"},{labelKey:"cmdkSettingSystemOverview",route:"system",section:"sec-system-overview"}],T=[{id:"actions",labelKey:"cmdkGroupActions",types:["action"]},{id:"pages",labelKey:"cmdkGroupPages",types:["route","setting","theme"]},{id:"messages",labelKey:"cmdkGroupMessages",types:["message","user"]}];function B(){let H=document.querySelector('meta[name="csrf-token"]');return H&&H.content||""}function A(H,G){if(typeof window.csrfFetch=="function")return window.csrfFetch(H,G);let I=Object.assign({credentials:"same-origin"},G||{}),M=new Headers(G&&G.headers||{});return M.set("X-CSRF-Token",B()),I.headers=M,fetch(H,I)}function N(H,G){typeof window.showToast=="function"&&window.showToast(H,G!==!1)}let E=[{id:"restart-effects",labelKey:"cmdkActionReloadEffects",subKey:"adminNavEffects",action:()=>A("/effects/reload",{method:"POST"}).then(H=>N(H.ok?ServerI18n.t("effectsReloadFallback"):ServerI18n.t("cmdkToastEffectsReloadFailed"),H.ok)).catch(()=>N(ServerI18n.t("cmdkToastEffectsReloadFailed"),!1))},{id:"overlay-off",labelKey:"broadcastBigPause",subKey:"adminNavOverlay",action:()=>window.AdminOverlayControl?.setDisplay(!1)},{id:"reset-poll",labelKey:"cmdkActionResetPoll",subKey:"adminNavPolls",action:()=>A("/admin/poll/reset",{method:"POST"}).then(H=>N(H.ok?ServerI18n.t("cmdkToastPollReset"):ServerI18n.t("cmdkToastPollResetFailed"),H.ok)).catch(()=>N(ServerI18n.t("cmdkToastPollResetFailed"),!1))},{id:"clear-history",labelKey:"cmdkActionClearHistory",subKey:"adminNavHistory",action:async()=>{if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("cmdkActionClearHistory"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("cmdkClearHistoryBody"),confirmLabel:ServerI18n.t("cmdkClearHistoryConfirm")}))return A("/admin/history/clear",{method:"POST"}).then(G=>N(G.ok?ServerI18n.t("cmdkToastHistoryCleared"):ServerI18n.t("cmdkToastHistoryClearFailed"),G.ok)).catch(()=>N(ServerI18n.t("cmdkToastHistoryClearFailed"),!1))}},{id:"logout",labelKey:"logout",sub:"",action:()=>fetch("/logout",{method:"POST",credentials:"same-origin"}).finally(()=>location.reload())},{id:"reload-page",labelKey:"cmdkActionReloadPage",sub:"",action:()=>location.reload()}],R=null,F=null,$=null,y="",w=[],D=[],k=0,x=null,P=null,U=null,_=15e3;function p(H){return String(H??"").replace(/[&<>"']/g,G=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[G])}function r(H,G){if(!G)return 0;let I=String(H||"").toLowerCase(),M=G.toLowerCase(),K=0,j=0,W=0,ie=0;for(;K<I.length&&j<M.length;)I[K]===M[j]?(j++,ie++,W+=2+ie):ie=0,K++;return j<M.length?-1:(I.startsWith(M)&&(W+=10),W)}function v(){let H=document.createElement("div");H.className="admin-cmdk",H.setAttribute("hidden",""),H.setAttribute("aria-hidden","true"),H.innerHTML=`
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
    `,document.body.appendChild(H),R=H,F=H.querySelector(".admin-cmdk-input"),$=H.querySelector(".admin-cmdk-list"),H.addEventListener("click",G=>{G.target.matches("[data-cmdk-close]")&&O()}),F.addEventListener("input",G=>{y=G.target.value,C()}),F.addEventListener("keydown",s),$.addEventListener("click",G=>{let I=G.target.closest("[data-cmdk-idx]");I&&(k=parseInt(I.dataset.cmdkIdx,10)||0,i())})}function s(H){if(H.key==="Escape"){H.preventDefault(),O();return}if(H.key==="ArrowDown"){H.preventDefault(),a(1);return}if(H.key==="ArrowUp"){H.preventDefault(),a(-1);return}if(H.key==="Enter"){H.preventDefault(),i();return}}function a(H){if(!w.length)return;k=(k+H+w.length)%w.length,b();let G=$.querySelector(`[data-cmdk-idx="${k}"]`);G&&G.scrollIntoView({block:"nearest"})}function i(){let H=w[k];if(H){if(H.type==="route")window.location.hash="#/"+H.route,O();else if(H.type==="setting")window.location.hash="#/"+H.route,setTimeout(()=>window.dispatchEvent(new Event("hashchange")),20),setTimeout(()=>{let G=document.getElementById(H.section);G&&(G.scrollIntoView({behavior:"smooth",block:"start"}),G.tagName==="DETAILS"&&!G.open&&(G.open=!0))},80),O();else if(H.type==="message")window.location.hash="#/live",O();else if(H.type==="user")window.location.hash="#/moderation/bans",setTimeout(()=>{let G=document.getElementById("sec-fingerprints");G&&G.scrollIntoView({behavior:"smooth",block:"start"})},80),O();else if(H.type==="theme"){let G=window.AdminThemes;(G&&G.activate?G.activate(H.id):Promise.resolve({ok:!1})).then(I=>{I.ok?(N(ServerI18n.t("cmdkThemeApplied",{name:H.label}),!0),U=null):N(ServerI18n.t("cmdkThemeApplyFailed"),!1)}).catch(()=>N(ServerI18n.t("cmdkThemeApplyFailed"),!1)),O()}else if(H.type==="action"){try{let G=H.action&&H.action();G&&typeof G.then=="function"&&G.catch(()=>{})}catch{}O()}}}let l={live:"adminNavGroupLive",overlay:"adminNavGroupLive",polls:"adminNavGroupLive",moderation:"adminNavGroupLive",viewer:"adminNavGroupAppearance",effects:"adminNavGroupAppearance",assets:"adminNavGroupAppearance",widgets:"adminNavGroupAppearance",system:"adminNavGroupSystem",history:"adminNavGroupSystem"};function d(H){return Object.entries(h()).map(([G,I])=>{let M=Math.max(r(I.title,H),r(G,H)),K=l[G];return{type:"route",route:G,label:I.title,sub:K?ServerI18n.t(K):"",score:M}}).filter(G=>G.score>=0)}function m(H){let G=h()[H];if(!G)return"";let I="adminRouteTitle_"+H,M=ServerI18n.t(I);return M!==I?M:G.title}function g(H){return f.map(G=>{let I=G.labelKey?ServerI18n.t(G.labelKey):G.label;return{type:"setting",route:G.route,tab:G.tab,section:G.section,label:m(G.route.split("/")[0])?`${m(G.route.split("/")[0])} \u203A ${I}`:I,sub:"",score:r(I,H)}}).filter(G=>G.score>=0)}function o(H){return x?(x.records||[]).map(I=>{let M=I.text||I.message||"",K=I.nickname||I.user||"guest",j=(I.timestamp||"").slice(11,19)||"\u2014",W=(I.fingerprint||I.fp||"").slice(0,8);return{type:"message",label:`${M}  \xB7  @${K}`,sub:W?`${j} \xB7 fp:${W}`:j,score:Math.max(r(M,H),r(K,H))}}).filter(I=>I.score>=0):[]}function e(H){if(!U)return[];let G=U.records||[],I=U.active||"";return G.map(M=>{let K=M.label||M.display_name||M.name||"",j=M.description||ServerI18n.t("cmdkThemeDefaultDesc"),W=M.name===I;return{type:"theme",id:M.name,label:W?ServerI18n.t("cmdkThemeActive",{name:K}):K,sub:j,score:Math.max(r(K,H),r(M.name||"",H),r(j,H))}}).filter(M=>M.score>=0)}function n(H){return E.map(G=>{let I=ServerI18n.t(G.labelKey),M=G.subKey?ServerI18n.t(G.subKey):G.sub;return{type:"action",id:G.id,label:I,sub:M,action:G.action,score:Math.max(r(I,H),r(G.id,H),r(M,H))}}).filter(G=>G.score>=0)}function t(H){return P?(P.records||[]).map(I=>{let M=I.fingerprint||I.fp||I.id||"",K=I.ip||I.last_ip||"",j=I.nickname||"";return{type:"user",label:j?`@${j}  \xB7  ${M.slice(0,12)}\u2026`:`${M.slice(0,12)}\u2026`,sub:`user \xB7 ${K||ServerI18n.t("cmdkIpUnknown")}`,score:Math.max(r(M,H),r(K,H),r(j,H))}}).filter(I=>I.score>=0):[]}async function u(){let H=Date.now(),G=[];(!x||H-x.at>_)&&G.push(fetch("/admin/history?hours=24&limit=50",{credentials:"same-origin"}).then(I=>I.ok?I.json():null).then(I=>{x={at:H,records:I&&I.records||[]}}).catch(()=>{x={at:H,records:[]}})),(!P||H-P.at>_)&&G.push(fetch("/admin/fingerprints?limit=50",{credentials:"same-origin"}).then(I=>I.ok?I.json():null).then(I=>{P={at:H,records:I&&I.records||[]}}).catch(()=>{P={at:H,records:[]}})),(!U||H-U.at>_)&&G.push(fetch("/admin/themes",{credentials:"same-origin"}).then(I=>I.ok?I.json():null).then(I=>{U={at:H,records:I&&I.themes||[],active:I&&I.active||""}}).catch(()=>{U={at:H,records:[],active:""}})),G.length&&await Promise.all(G)}let S={actions:5,pages:5,messages:4};async function C(){await u();let H=y.trim(),G={action:n(H),route:d(H),setting:g(H),theme:e(H),message:o(H),user:t(H)};w=[],D=[],T.forEach(I=>{let M=I.types.reduce((K,j)=>K.concat(G[j]||[]),[]).sort((K,j)=>j.score-K.score).slice(0,S[I.id]||5);M.length&&(D.push({id:I.id,labelKey:I.labelKey,from:w.length,count:M.length}),w=w.concat(M))}),k=0,b()}function b(){if(!w.length){$.innerHTML=`<li class="admin-cmdk-empty">${ServerI18n.t("cmdkEmptyResults")}</li>`;return}let H=[];D.forEach(G=>{H.push(`<li class="admin-cmdk-group" role="presentation">${p(ServerI18n.t(G.labelKey))}</li>`);for(let I=G.from;I<G.from+G.count;I++){let M=w[I],K=I===k;H.push(`
        <li class="admin-cmdk-row ${K?"is-active":""}"
            data-cmdk-idx="${I}" role="option" aria-selected="${K}">
          <span class="admin-cmdk-label">${p(M.label)}</span>
          <span class="admin-cmdk-sub">${p(M.sub||"")}</span>
          <span class="admin-cmdk-shortcut" aria-hidden="true">${K?"\u21B5":""}</span>
        </li>`)}}),$.innerHTML=H.join("")}function L(){R||v(),R.removeAttribute("hidden"),R.setAttribute("aria-hidden","false"),R.classList.add("is-open"),y="",F.value="",C(),setTimeout(()=>F.focus(),20)}function O(){R&&(R.setAttribute("hidden",""),R.setAttribute("aria-hidden","true"),R.classList.remove("is-open"))}function Y(){return!!(R&&!R.hasAttribute("hidden"))}window.AdminCommandPalette={open:L,close:O,isOpen:Y,toggle:()=>Y()?O():L()}})()});var hn=we(()=>{(function(){"use strict";let c="sec-sessions-overview";var h=window.AdminUtils&&window.AdminUtils.escapeHtml||function(v){return String(v).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},f={sessions:[],total:0,exportId:null,exportFormat:"csv",exportPii:!1,loading:!0};function T(v){if(v=Number(v)||0,v<=0)return"\u2014";var s=Math.floor(v/3600),a=Math.floor(v%3600/60),i=v%60;return s>0?s+"h "+a+"m":a>0?a+"m":i+"s"}function B(v){if(!v)return"\u2014";try{var s=typeof v=="number"?new Date(v<1e12?v*1e3:v):new Date(v);return s.toLocaleString(ServerI18n.dateLocale(),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return String(v)}}function A(){return'<div id="'+c+'" class="admin-sessions-page hud-page-stack lg:col-span-2" data-tpl="B"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("adminRouteTitle_sessions")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("sessionsPageNote")+'</p></div><form action="/admin/history/export" method="get" class="admin-ui-card"><label>'+ServerI18n.t("historyExportHours")+' <input class="admin-ui-input" type="number" name="hours" min="1" max="168" value="24" required></label> <select class="admin-ui-input" name="format" aria-label="'+ServerI18n.t("historyFileFormat")+'"><option value="csv">CSV</option><option value="json">JSON</option><option value="srt">SRT</option></select> <button class="admin-ui-action" type="submit">'+ServerI18n.t("backupDownloadBtn")+'</button></form><div class="admin-sessions-table" id="admin-sessions-table-body"></div><div class="admin-sx-export" data-sessions-export hidden></div></div>'}function N(){return'<div class="admin-sessions-th"><span>'+h(ServerI18n.t("sessionsColSession"))+"</span><span>"+h(ServerI18n.t("sessionsColMessages"))+"</span><span>"+h(ServerI18n.t("sessionsColViewers"))+"</span><span>"+h(ServerI18n.t("sessionsLabelDuration"))+"</span><span></span></div>"}function E(v){return v.name||ServerI18n.t("sessionsFallbackName",{id:(v.id||"").slice(0,12)})}function R(){var v=document.getElementById("admin-sessions-table-body");if(v){if(f.loading){window.AdminSkeletons?(v.innerHTML="",v.appendChild(window.AdminSkeletons.listRows({rows:5}))):v.innerHTML='<div class="admin-sessions-loading">'+ServerI18n.t("sessionsLoadingText")+"</div>";return}if(!f.sessions.length){v.innerHTML="";var s=window.AdminEmpty.render("sessions");s.dataset.emptyKind="sessions",v.appendChild(s);return}var a=f.sessions.map(function(i){var l=h(i.id||"");return'<div class="admin-sessions-tr'+(i.is_live?" is-live":"")+'" data-session-id="'+l+'" role="button" tabindex="0"><span class="admin-sessions-td-name">'+(i.is_live?'<span class="admin-sessions-livedot" aria-hidden="true"></span>':"")+h(E(i))+'<span class="admin-sessions-td-sub">'+h(B(i.started_at))+'</span></span><span class="admin-sessions-td-num">'+(Number(i.msg_count)||0).toLocaleString()+'</span><span class="admin-sessions-td-num">'+(Number(i.viewer_count)||0).toLocaleString()+'</span><span class="admin-sessions-td-num">'+h(T(i.duration_s))+'</span><button type="button" class="admin-sessions-export-btn" data-sessions-export-open="'+l+'">'+h(ServerI18n.t("sessionsExportBtn"))+" \u203A</button></div>"}).join("");v.innerHTML=N()+a}}var F=[{id:"csv",labelKey:"sessionsExportFmtCsv"},{id:"json",labelKey:"sessionsExportFmtJson"},{id:"srt",labelKey:"sessionsExportFmtSrt"}];function $(){var v=document.querySelector("[data-sessions-export]");if(v){if(!f.exportId){v.hidden=!0,v.innerHTML="";return}var s=f.sessions.find(function(i){return i.id===f.exportId});if(!s){f.exportId=null,v.hidden=!0,v.innerHTML="";return}var a=F.map(function(i){return'<button type="button" class="admin-sx-export__seg'+(i.id===f.exportFormat?" is-active":"")+'" data-sessions-export-fmt="'+i.id+'" aria-pressed="'+(i.id===f.exportFormat?"true":"false")+'">'+h(ServerI18n.t(i.labelKey))+"</button>"}).join("");v.hidden=!1,v.innerHTML='<div class="admin-sx-export__head"><h3 class="admin-sx-export__title">'+h(ServerI18n.t("sessionsExportTitle",{name:E(s)}))+'</h3><button type="button" class="admin-sx-export__close" data-sessions-export-close aria-label="'+h(ServerI18n.t("close"))+'">\xD7</button></div><div class="admin-sx-export__segs" role="group">'+a+'</div><label class="admin-sx-export__pii"><input type="checkbox" data-sessions-export-pii'+(f.exportPii?" checked":"")+' /><span><span class="admin-sx-export__pii-label">'+h(ServerI18n.t("sessionsExportPii"))+'</span><span class="admin-sx-export__pii-warn">'+h(ServerI18n.t("sessionsExportPiiWarn"))+'</span></span></label><div class="admin-sx-export__actions"><button type="button" class="admin-sx-export__secondary" data-sessions-replay>'+h(ServerI18n.t("sessionsReplayBtn"))+'</button><button type="button" class="admin-sx-export__primary" data-sessions-download>'+h(ServerI18n.t("sessionsDownloadBtn",{fmt:f.exportFormat.toUpperCase()}))+"</button></div>"}}function y(){if(f.exportId){var v="/admin/sessions/"+encodeURIComponent(f.exportId)+"/export?format="+encodeURIComponent(f.exportFormat)+"&include_pii="+(f.exportPii?"1":"0"),s=document.createElement("a");s.href=v,s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}}async function w(){var v=f.exportId;if(v)try{var s=await fetch("/admin/sessions/"+encodeURIComponent(v)+"/export?format=json",{credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status);var a=await s.json(),i=(a.records||[]).slice(0,500);if(!i.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}var l=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:i,speedMultiplier:1})});if(l.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!l.ok)throw new Error("HTTP "+l.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0),window.AdminReplayControls&&window.AdminReplayControls.notifyStarted()}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function D(){R(),$()}async function k(){f.loading=!0,R();try{var[v,s]=await Promise.all([fetch("/admin/session/archive?limit=100",{credentials:"same-origin"}),fetch("/admin/sessions?hours=168",{credentials:"same-origin"})]),a=[],i=[];if(v.ok){var l=await v.json();a=Array.isArray(l.sessions)?l.sessions:[],a.forEach(function(t){t._explicit=!0})}if(s.ok){var d=await s.json();i=Array.isArray(d.sessions)?d.sessions:[]}var m=a.slice(),g=new Set(a.map(function(t){return t.id}));i.forEach(function(t){g.has(t.id)||m.push(t)}),m.sort(function(t,u){var S=typeof t.started_at=="number"?t.started_at:Date.parse(t.started_at||0),C=typeof u.started_at=="number"?u.started_at:Date.parse(u.started_at||0);return C-S});try{var o=await fetch("/admin/session/current",{credentials:"same-origin"});if(o.ok){var e=await o.json();if(e.status==="live"){var n=Object.assign({},e,{id:e.id,ended_at:null,is_live:!0,msg_count:0,viewer_count:0,_explicit:!0});m.unshift(n)}}}catch{}f.sessions=m,f.total=m.length}catch(t){console.error("[admin-sessions] fetch error:",t),f.sessions=[],f.total=0,window.showToast&&window.showToast(ServerI18n.t("sessionsToastLoadFailed",{msg:t.message||""}),!1)}finally{f.loading=!1,D()}}function x(v){v&&(window.location.hash="#/session-detail?id="+encodeURIComponent(v))}function P(v){f.exportId=v,$();var s=document.querySelector("[data-sessions-export]");s&&s.scrollIntoView({block:"nearest"})}function U(){var v=document.getElementById(c);v&&(v.addEventListener("click",function(s){var a=s.target.closest("[data-sessions-export-open]");if(a){s.stopPropagation(),P(a.dataset.sessionsExportOpen);return}if(s.target.closest("[data-sessions-export-close]")){f.exportId=null,$();return}var i=s.target.closest("[data-sessions-export-fmt]");if(i){f.exportFormat=i.dataset.sessionsExportFmt,$();return}if(s.target.closest("[data-sessions-replay]")){w();return}if(s.target.closest("[data-sessions-download]")){y();return}var l=s.target.closest(".admin-sessions-tr");l&&x(l.dataset.sessionId||null)}),v.addEventListener("change",function(s){var a=s.target.closest("[data-sessions-export-pii]");a&&(f.exportPii=!!a.checked)}),v.addEventListener("keydown",function(s){if(!(s.key!=="Enter"&&s.key!==" ")){var a=s.target.closest(".admin-sessions-tr");a&&(s.preventDefault(),x(a.dataset.sessionId||null))}}))}function _(){let v=document.getElementById(c);if(!v)return;let s=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf==="sessions";v.style.display=s?"":"none",s&&!v.dataset.active&&k(),v.dataset.active=s?"1":""}function p(){let v=document.getElementById("settings-grid");!v||document.getElementById(c)||(v.insertAdjacentHTML("beforeend",A()),U(),_())}function r(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",p),document.addEventListener("admin-route-applied",_),p())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r):r()})()});var gn=we(()=>{(function(){"use strict";let c="sec-session-detail-overview",h=window.AdminUtils&&window.AdminUtils.escapeHtml||function(b){return String(b).replace(/[&<>"']/g,function(L){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[L]})},f={sessionId:null,session:null,records:[],density:[],loading:!1,error:null,msgQuery:"",msgFilter:"all",annotations:[],activeAnnId:null,hoverTsMs:null},T=!1,B={highlight:{icon:"\u2605",color:"var(--color-primary)",label:"HIGHLIGHT",shape:"star"},vote:{icon:"\u22B7",color:"var(--hud-amber)",label:"VOTE",shape:"circle"},note:{icon:"\u25CF",color:"var(--color-text-muted)",label:"NOTE",shape:"circle"},warning:{icon:"!",color:"var(--hud-crimson)",label:"WARNING",shape:"square"}};function A(){let b=window.location.hash||"",L=b.indexOf("?");if(L===-1)return null;let O=b.slice(L+1);return new URLSearchParams(O).get("id")||null}function N(b){if(!b)return"\u2014";try{let L=new Date(b);if(isNaN(L.getTime()))return String(b);let O=Y=>String(Y).padStart(2,"0");return`${L.getFullYear()}-${O(L.getMonth()+1)}-${O(L.getDate())} ${O(L.getHours())}:${O(L.getMinutes())}:${O(L.getSeconds())}`}catch{return String(b)}}function E(b){if(!b||b<0)return"\u2014";let L=Math.round(Number(b)),O=Math.floor(L/3600),Y=Math.floor(L%3600/60),H=L%60;return O>0?`${O}h ${Y}m ${H}s`:Y>0?`${Y}m ${H}s`:`${H}s`}function R(b,L){if(!b||!L)return"";try{let O=Math.max(0,Math.round((new Date(b)-new Date(L))/1e3)),Y=Math.floor(O/60),H=O%60;return`+${String(Y).padStart(2,"0")}:${String(H).padStart(2,"0")}`}catch{return""}}function F(b){let L=Number(b);return isNaN(L)?"\u2014":L.toLocaleString()}function $(b){if(!b)return"#64748b";let L=0;for(let Y=0;Y<b.length;Y++)L=L*31+b.charCodeAt(Y)>>>0;return`hsl(${L%360}, 60%, 60%)`}function y(){return`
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
    `}async function w(b){if(!b){_(ServerI18n.t("sessionDetailErrMissingId"));return}U(!0);try{let L=await fetch(`/admin/sessions/${encodeURIComponent(b)}`,{credentials:"same-origin"});if(L.status===404&&(L=await fetch(`/admin/session/archive/${encodeURIComponent(b)}`,{credentials:"same-origin"})),!L.ok)throw new Error(`HTTP ${L.status}`);let O=await L.json();f.session=O.session||null,f.records=O.records||[],f.density=O.density||[],U(!1),p(),D()}catch(L){U(!1),_(ServerI18n.t("sessionDetailErrLoadFailed",{msg:L.message||ServerI18n.t("sessionDetailUnknownError")}))}}async function D(){if(f.sessionId)try{let b=await fetch(`/admin/replay/annotations?session_id=${encodeURIComponent(f.sessionId)}`,{credentials:"same-origin"});if(!b.ok)return;let L=await b.json();f.annotations=Array.isArray(L.annotations)?L.annotations:[],l()}catch{}}function k(){let b=f.session;if(!b)return 0;if(b.duration_s)return Math.round(b.duration_s*1e3);if(b.duration)return Math.round(b.duration*1e3);let L=b.started_at||b.start_time,O=b.ended_at||b.end_time;if(L&&O)try{return Math.max(0,new Date(O)-new Date(L))}catch{return 0}return f.density&&f.density.length?f.density.length*60*1e3:0}function x(b){let L=Date.parse(b||0);if(Number.isNaN(L))return"\u2014";let O=new Date(L),Y=H=>String(H).padStart(2,"0");return`${Y(O.getHours())}:${Y(O.getMinutes())}:${Y(O.getSeconds())}`}function P(b){let L=Math.floor(b/1e3),O=Math.floor(L/3600),Y=Math.floor(L%3600/60),H=L%60,G=I=>String(I).padStart(2,"0");return O>0?`${G(O)}:${G(Y)}:${G(H)}`:`${G(Y)}:${G(H)}`}function U(b){f.loading=b;let L=document.querySelector("[data-sd-loading]"),O=document.querySelector("[data-sd-error]");L&&(L.hidden=!b),O&&b&&(O.hidden=!0);let Y=document.querySelector("[data-sd-timeline-wrap]");if(Y&&window.AdminSkeletons){let H=Y.querySelector("[data-sd-timeline-skel]");b?(Y.hidden=!1,H||(H=window.AdminSkeletons.chart(),H.setAttribute("data-sd-timeline-skel","1"),Y.appendChild(H))):H&&H.remove()}}function _(b){f.error=b;let L=document.querySelector("[data-sd-error]"),O=document.querySelector("[data-sd-error-msg]");L&&(L.hidden=!1),O&&(O.textContent=b),["data-sd-session-header","data-sd-kpis","data-sd-timeline-wrap","data-sd-msgs-wrap"].forEach(function(Y){let H=document.querySelector(`[${Y}]`);H&&(H.hidden=!0)})}function p(){r(),v(),s(),i(),l();let b=document.querySelector("[data-sd-error]");b&&(b.hidden=!0)}function r(){let b=f.session,L=document.querySelector("[data-sd-session-header]");if(!L)return;L.hidden=!1;let O=document.querySelector("[data-sd-session-id]"),Y=document.querySelector("[data-sd-meta-start]"),H=document.querySelector("[data-sd-meta-duration]"),G=document.querySelector("[data-sd-title]"),I=b&&(b.session_id||b.id)||f.sessionId||"\u2014";O&&(O.textContent=I),Y&&(Y.textContent=N(b&&(b.started_at||b.start_time))),H&&(H.textContent=E(b&&(b.duration_s||b.duration))),G&&(G.textContent=ServerI18n.t("sessionDetailTitleWithId",{id:String(I).slice(-8)}))}function v(){let b=f.session;if(!b)return;let L=document.querySelector("[data-sd-kpis]");L&&(L.hidden=!1);let O=function(I,M,K){let j=document.querySelector(`[data-sd-stat="${I}"]`);j&&(j.textContent=M);let W=document.querySelector(`[data-sd-stat-sub="${I}"]`);W&&(W.textContent=K||"")};O("msg_count",F(b.msg_count)),O("viewer_count",F(b.viewer_count));let Y=Array.isArray(f.density)?f.density:[];if(Y.length){let I=0,M=0;Y.forEach(function(W,ie){W>I&&(I=W,M=ie)});let K=Date.parse(b.started_at||b.start_time||0),j="";if(!Number.isNaN(K)){let W=new Date(K+M*6e4),ie=se=>String(se).padStart(2,"0");j=`${ie(W.getHours())}:${ie(W.getMinutes())}`}O("peak",F(I),j)}else O("peak","\u2014","");let H=Number(b.blocked_count)||0;O("blocked",F(H));let G=document.querySelector("[data-sd-blocked-btn]");G&&(G.textContent=ServerI18n.t("sessionDetailStatBlocked")+(H?" "+H:""),G.disabled=H===0)}function s(){let b=document.querySelector("[data-sd-timeline-wrap]"),L=document.querySelector("[data-sd-timeline]"),O=document.querySelector("[data-sd-timeline-axis]"),Y=document.querySelector("[data-sd-peak-label]");if(!b||!L||!O)return;let H=f.density;if(!H||H.length===0){b.hidden=!0;return}b.hidden=!1;let G=Math.max(1,...H),I=0;H.forEach(function(se,de){se>H[I]&&(I=de)});let M=H.map(function(se,de){let ge=Math.max(2,Math.round(se/G*100));return`<div class="admin-sd-bar${de===I?" is-peak":""}" style="height:${ge}%" title="${ServerI18n.t("sessionDetailBarTitle",{count:se,minute:de+1})}" aria-label="${ServerI18n.t("sessionDetailBarAriaLabel",{count:se})}"></div>`}).join("");L.innerHTML=M;let K=f.session,j=N(K&&(K.started_at||K.start_time)).slice(11,16)||"00:00",W=N(K&&(K.ended_at||K.end_time)).slice(11,16)||"",ie=H.length>2?`+${Math.round(H.length/2)}min`:"";O.innerHTML=`
      <span class="admin-sd-axis-label">${h(j)}</span>
      <span class="admin-sd-axis-label" style="text-align:center">${h(ie)}</span>
      <span class="admin-sd-axis-label" style="text-align:right">${h(W)}</span>
    `,Y&&(Y.textContent=ServerI18n.t("sessionDetailPeakLabel",{count:H[I],minute:I}))}function a(){let b=(f.msgQuery||"").trim().toLowerCase();return f.records.filter(function(L){let O=(L.status||"shown")==="blocked";return f.msgFilter==="blocked"&&!O?!1:b?String(L.text||"").toLowerCase().indexOf(b)!==-1||String(L.nickname||"").toLowerCase().indexOf(b)!==-1:!0})}function i(){let b=document.querySelector("[data-sd-msgs-wrap]"),L=document.querySelector("[data-sd-msgs-list]");if(!b||!L)return;if(!f.records.length){b.hidden=!0;return}b.hidden=!1;let O=a().slice(0,300);if(!O.length){L.innerHTML='<div class="admin-sd-msgs-empty">'+h(ServerI18n.t("sessionDetailNoMatch"))+"</div>";return}L.innerHTML=O.map(function(Y){let H=(Y.status||"shown")==="blocked",G=$(Y.fingerprint||Y.fp||""),I=x(Y.timestamp||Y.created_at),M=String(Y.nickname||"").trim();return`
        <div class="admin-sd-msg-row${H?" is-blocked":""}">
          <span class="admin-sd-msg-time">${h(I)}</span>
          <span class="admin-sd-msg-dot" style="background:${G}" aria-hidden="true"></span>
          <span class="admin-sd-msg-text">${h(Y.text||"")}</span>
          <span class="admin-sd-msg-status">
            ${h(ServerI18n.t("deliveryStatus_"+(Y.status||"shown")))}
            ${Y.delivery_reason?`<span class="admin-sd-msg-rule">${h(ServerI18n.t("deliveryReason_"+Y.delivery_reason))}</span>`:""}
            ${H&&Y.blockedBy?`<span class="admin-sd-msg-rule">${h(ServerI18n.t("sessionDetailBlockedBy",{rule:Y.blockedBy}))}</span>`:""}
          </span>
          <span class="admin-sd-msg-nick">${h(M||ServerI18n.t("audienceAnonymous"))}</span>
        </div>`}).join("")}function l(){let b=f.annotations||[],L=k(),O=document.querySelector("[data-sd-ann-count]");O&&(O.textContent=b.length?`${b.length} ANNOTATIONS`:"");let Y=document.querySelector("[data-sd-ann-head]");Y&&(Y.textContent=b.length?`ANNOTATIONS \xB7 ${b.length}`:"ANNOTATIONS");let H=document.querySelector("[data-sd-ann-layer]");H&&(!L||b.length===0?H.innerHTML="":H.innerHTML=b.map(function(M){let K=B[M.label]||B.note,j=Math.min(100,Math.max(0,M.ts_ms/L*100)),W=M.id===f.activeAnnId;return`
            <button type="button"
              class="admin-sd-ann-marker is-shape-${K.shape}${W?" is-active":""}"
              data-sd-ann-marker="${h(M.id)}"
              style="left:${j.toFixed(2)}%;--ann-color:${K.color}"
              title="${h(K.label)} \xB7 ${P(M.ts_ms)}"
              aria-label="${h(K.label)} at ${P(M.ts_ms)}: ${h(M.note||"")}">
              ${K.shape==="square"?'<span class="admin-sd-ann-marker-glyph">!</span>':""}
              ${W?`<span class="admin-sd-ann-tip"><span style="color:${K.color}">${K.icon}</span> ${h((M.note||"").slice(0,40))}${(M.note||"").length>40?"\u2026":""}</span>`:""}
            </button>`}).join(""));let G=document.querySelector("[data-sd-ann-legend]");G&&(G.innerHTML=Object.keys(B).map(function(M){let K=B[M],j=K.shape==="square"?"2px":K.shape==="star"?"0":"50%";return`<span class="admin-sd-ann-legend-item">
          <span class="admin-sd-ann-legend-dot" style="background:${K.color};border-radius:${j}"></span>
          <span class="admin-sd-ann-legend-label">${K.label}</span>
        </span>`}).join(""));let I=document.querySelector("[data-sd-ann-list]");if(I){if(b.length===0){I.innerHTML="";let M=window.AdminEmpty.renderCustom({icon:"\u25C6",title:ServerI18n.t("sessionDetailAnnEmptyTitle"),desc:ServerI18n.t("sessionDetailAnnEmptyDesc")});M.dataset.emptyKind="session-annotations",I.appendChild(M);return}I.innerHTML=b.map(function(M){let K=B[M.label]||B.note,j=M.id===f.activeAnnId,ie=(M.note||"").length>80?(M.note||"").slice(0,80)+"\u2026":M.note||"";return`
        <div class="admin-sd-ann-row${j?" is-active":""}" data-sd-ann-row="${h(M.id)}">
          <span class="admin-sd-ann-ts" style="color:${K.color}">${P(M.ts_ms)}</span>
          <span class="admin-sd-ann-chip" style="--ann-color:${K.color}">${K.icon} ${K.label}</span>
          <span class="admin-sd-ann-note">${h(ie)}</span>
          <button type="button" class="admin-sd-ann-del" data-sd-ann-del="${h(M.id)}" aria-label="${ServerI18n.t("sessionDetailAnnDeleteAria")}" title="${ServerI18n.t("sessionDetailAnnDeleteTitle")}">\u{1F5D1}</button>
        </div>`}).join("")}}function d(b){if(!f.sessionId)return;let L=window.HudConfirm;if(!L){let K=window.prompt(ServerI18n.t("sessionDetailPromptFallback",{time:P(b)}),"");K!=null&&K.trim()&&m(b,"note",K.trim());return}let Y="highlight",H="",G=document.createElement("div");G.className="admin-sd-ann-modal-body",G.innerHTML=`
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlTime")}</div>
        <div class="admin-sd-ann-modal-time">${P(b)}</div>
        <div class="admin-sd-ann-modal-hint">${ServerI18n.t("sdAnnPrefilled")}</div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlLabel")}</div>
        <div class="admin-sd-ann-modal-labels" data-ann-modal-labels>
          ${Object.keys(B).map(function(K){let j=B[K];return`
              <button type="button" class="admin-sd-ann-modal-lbl${K==="highlight"?" is-active":""}"
                data-ann-label="${K}" style="--ann-color:${j.color}">
                <span class="admin-sd-ann-modal-lbl-icon">${j.icon}</span>
                <span class="admin-sd-ann-modal-lbl-text">${j.label}</span>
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
      </div>`,G.addEventListener("click",function(K){let j=K.target.closest("[data-ann-label]");j&&(Y=j.dataset.annLabel,G.querySelectorAll(".admin-sd-ann-modal-lbl").forEach(function(W){W.classList.toggle("is-active",W===j)}))});let I=G.querySelector("[data-ann-modal-note]"),M=G.querySelector("[data-ann-modal-counter]");I.addEventListener("input",function(){H=I.value,M.textContent=`${H.length} / 280`}),setTimeout(function(){I&&I.focus()},50),L.open({icon:"\u25C6",title:ServerI18n.t("sessionDetailAddAnnotationModalTitle"),subtitle:ServerI18n.t("cfmSubAddAnnotation"),severity:"info",confirmLabel:ServerI18n.t("sessionDetailConfirmAdd"),cancelLabel:ServerI18n.t("cancel"),body:G,width:460}).then(function(K){K&&m(b,Y,I.value.trim())})}async function m(b,L,O){if(f.sessionId)try{let Y=await(window.csrfFetch||fetch)("/admin/replay/annotations",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({session_id:f.sessionId,ts_ms:Math.max(0,Math.round(b)),label:L||"note",note:O||""})});if(!Y.ok)throw new Error(`HTTP ${Y.status}`);let H=await Y.json();H.annotation&&(f.annotations.push(H.annotation),f.annotations.sort(function(G,I){return G.ts_ms-I.ts_ms}),f.activeAnnId=H.annotation.id,l(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastAdded"),!0))}catch(Y){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrAddFailed",{msg:Y.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}async function g(b){if(b)try{let L=await(window.csrfFetch||fetch)(`/admin/replay/annotations/${encodeURIComponent(b)}`,{method:"DELETE",credentials:"same-origin"});if(!L.ok)throw new Error(`HTTP ${L.status}`);f.annotations=f.annotations.filter(function(O){return O.id!==b}),f.activeAnnId===b&&(f.activeAnnId=null),l(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastDeleted"),!0)}catch(L){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrDeleteFailed",{msg:L.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}function o(b){let L=document.querySelector("[data-sd-timeline-inner]"),O=document.querySelector("[data-sd-ann-hover]");if(!L||!O)return;let Y=L.getBoundingClientRect();if(!Y.width)return;let H=b.clientX-Y.left,G=Math.min(1,Math.max(0,H/Y.width)),I=k();if(!I){O.hidden=!0;return}let M=Math.round(G*I);f.hoverTsMs=M,O.hidden=!1,O.style.left=`${(G*100).toFixed(2)}%`,O.textContent=ServerI18n.t("sessionDetailHoverAddCta",{time:P(M)})}function e(){let b=document.querySelector("[data-sd-ann-hover]");b&&(b.hidden=!0),f.hoverTsMs=null}function n(b){if(b.target.closest("[data-sd-ann-marker]"))return;let L=document.querySelector("[data-sd-timeline-inner]");if(!L)return;let O=L.getBoundingClientRect();if(!O.width)return;let Y=b.clientX-O.left,H=Math.min(1,Math.max(0,Y/O.width)),G=k();G&&d(Math.round(H*G))}async function t(){if(f.sessionId)try{let b=f.records.slice(0,500);if(!b.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}let L=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:b,speedMultiplier:1})});if(L.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!L.ok)throw new Error("HTTP "+L.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function u(b,L){if(b==="back")window.location.hash="#/history/sessions";else if(b==="retry")f.sessionId&&w(f.sessionId);else if(b==="export"){if(!f.sessionId)return;let O=document.createElement("a");O.href="/admin/sessions/"+encodeURIComponent(f.sessionId)+"/export?format=csv",O.rel="noopener",document.body.appendChild(O),O.click(),O.remove()}else if(b==="replay")t();else if(b==="add-annotation"){let O=k(),Y=f.hoverTsMs!=null?f.hoverTsMs:Math.round(O/2);d(Y)}}function S(){if((window.location.hash||"").indexOf("/session-detail")===-1)return;let L=A();if(!L){f.sessionId=null,_(ServerI18n.t("sessionDetailErrNoSessionSelected"));return}f.sessionId=L,w(L)}function C(){let b=document.getElementById("settings-grid");if(!b)return;let L=document.getElementById(c);L||(b.insertAdjacentHTML("beforeend",y()),L=document.getElementById(c),l()),L&&L.dataset.sdBound!=="1"&&(L.dataset.sdBound="1",L.addEventListener("click",function(O){let Y=O.target.closest("[data-sd-ann-del]");if(Y){O.stopPropagation(),g(Y.dataset.sdAnnDel);return}let H=O.target.closest("[data-sd-ann-marker]");if(H){O.stopPropagation(),f.activeAnnId=H.dataset.sdAnnMarker,l();let j=document.querySelector(`[data-sd-ann-row="${f.activeAnnId}"]`);j&&j.scrollIntoView&&j.scrollIntoView({block:"nearest",behavior:"smooth"});return}let G=O.target.closest("[data-sd-ann-row]");if(G){f.activeAnnId=G.dataset.sdAnnRow,l();return}if(O.target.closest("[data-sd-timeline-inner]")){n(O);return}let M=O.target.closest("[data-sd-action]");if(M){O.preventDefault(),u(M.dataset.sdAction,M);return}let K=O.target.closest("[data-sd-filter]");K&&(f.msgFilter=K.dataset.sdFilter,L.querySelectorAll("[data-sd-filter]").forEach(function(j){j.classList.toggle("is-active",j===K)}),i())}),L.addEventListener("input",function(O){let Y=O.target.closest("[data-sd-search]");Y&&(f.msgQuery=Y.value||"",i())}),L.addEventListener("mousemove",function(O){O.target.closest("[data-sd-timeline-inner]")&&o(O)}),L.addEventListener("mouseleave",function(O){O.target.closest&&O.target.closest("[data-sd-timeline-inner]")&&e()},!0)),f.sessionId=A(),f.sessionId?w(f.sessionId):_(ServerI18n.t("sessionDetailErrNoSessionSelected")),T||(T=!0,window.addEventListener("hashchange",S))}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&(window.location.hash||"").indexOf("/session-detail")!==-1&&C()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});let L=window.location.hash||"";document.getElementById("settings-grid")&&!document.getElementById(c)&&L.indexOf("/session-detail")!==-1&&C(),window.addEventListener("admin-route-changed",function(O){(O&&O.detail&&O.detail.route)==="session-detail"&&C()}),window.addEventListener("hashchange",function(){(window.location.hash||"").indexOf("/session-detail")!==-1&&C()})})})()});var bn=we(()=>{(function(){"use strict";let c="sec-search-overview";var h=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},f=20,T={query:"",scope:"session",blockedOnly:!1,who:"",shown:f,results:[],total:0,loading:!1,searched:!1},B=0;function A(){return'<div id="'+c+'" class="admin-search-page hud-page-stack lg:col-span-2"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("searchPageTitle")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("searchPageNote")+'</p></div><div class="admin-search-bar"><input id="admin-search-input" type="search" class="admin-ui-input admin-search-input" placeholder="'+h(ServerI18n.t("searchInputPlaceholder"))+'" autocomplete="off" spellcheck="false" /><span id="admin-search-count" class="admin-search-count"></span></div><div class="admin-search-filters"><button type="button" class="admin-ui-chip admin-search-chip is-active" data-search-scope="session">'+h(ServerI18n.t("searchScopeSession"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-scope="all">'+h(ServerI18n.t("searchScopeAll"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-blocked>'+h(ServerI18n.t("searchOnlyBlocked"))+'</button><select class="admin-ui-select admin-search-who" data-search-who aria-label="'+h(ServerI18n.t("searchWhoAria"))+'"><option value="">'+h(ServerI18n.t("searchWhoAnyone"))+'</option></select><span class="admin-ui-spacer"></span><button type="button" id="admin-search-export-btn" class="admin-ui-action" hidden>'+h(ServerI18n.t("searchExportCsv"))+'</button></div><div id="admin-search-results" class="admin-search-results"><div id="admin-search-empty-state" class="admin-search-empty">'+h(ServerI18n.t("searchPromptStart"))+"</div></div></div>"}function N(a){if(!a)return 200;for(var i=0,l=0;l<Math.min(a.length,6);l++)i=i*31+a.charCodeAt(l)&65535;return i%360}function E(a,i){if(!i||!a)return h(a||"");var l=h(a),d=h(i);try{var m=new RegExp("("+d.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return l.replace(m,'<mark class="admin-search-hit">$1</mark>')}catch{return l}}function R(a){if(!a)return"\u2014";try{var i=new Date(a);return i.toLocaleString(ServerI18n.dateLocale(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return a}}function F(){var a=T.results;return T.blockedOnly&&(a=a.filter(function(i){return(i.status||"shown")==="blocked"})),T.who&&(a=a.filter(function(i){return(i.nickname||"")===T.who})),a}function $(){var a=document.getElementById("admin-search-count");if(a){if(!T.searched||!T.query.trim()){a.textContent="";return}a.textContent=ServerI18n.t("searchResultCount",{n:F().length})}}function y(){var a=document.querySelector("[data-search-who]");if(a){var i=[];T.results.forEach(function(d){var m=(d.nickname||"").trim();m&&i.indexOf(m)===-1&&i.push(m)}),i.sort();var l=T.who;a.innerHTML='<option value="">'+h(ServerI18n.t("searchWhoAnyone"))+"</option>"+i.map(function(d){return'<option value="'+h(d)+'"'+(d===l?" selected":"")+">"+h(d)+"</option>"}).join("")}}function w(){var a=document.getElementById("admin-search-results"),i=document.getElementById("admin-search-empty-state"),l=document.getElementById("admin-search-export-btn");if(a){a.querySelectorAll(".admin-search-row, .admin-search-more").forEach(function(n){n.remove()});var d=function(n){i&&(i.style.display="block",i.textContent=n),l&&(l.hidden=!0)};if(T.loading)return d(ServerI18n.t("searchSearching"));if(!T.searched)return d(ServerI18n.t("searchPromptStart"));var m=F();if(m.length===0)return d(ServerI18n.t("searchNoMatch"));i&&(i.style.display="none"),l&&(l.hidden=!1);var g=Math.min(m.length,T.shown),o=document.createDocumentFragment();if(m.slice(0,g).forEach(function(n){var t=document.createElement("div");t.className="admin-search-row",t.innerHTML='<span class="admin-search-row__ts">'+h(R(n.timestamp))+'</span><span class="admin-search-row__text">'+E(n.text||"",T.query)+'</span><span class="admin-search-row__nick">'+h((n.nickname||"").trim()||ServerI18n.t("audienceAnonymous"))+'<span class="admin-search-row__delivery">'+h(ServerI18n.t("deliveryStatus_"+(n.status||"shown")))+(n.delivery_reason?"<br>"+h(ServerI18n.t("deliveryReason_"+n.delivery_reason)):"")+"</span></span>",o.appendChild(t)}),a.appendChild(o),m.length>g){var e=document.createElement("button");e.type="button",e.className="admin-search-more",e.dataset.searchMore="1",e.textContent=ServerI18n.t("searchMoreLeft",{n:m.length-g}),a.appendChild(e)}}}function D(){$(),y(),w()}async function k(){var a=T.query.trim();if(!a){T.loading=!1,T.searched=!1,T.results=[],T.total=0,D();return}T.loading=!0,D();try{var i="/admin/search?q="+encodeURIComponent(a);if(T.scope==="session"){var l=await P();l&&(i+="&since="+encodeURIComponent(l))}var d=Date.now(),m=await fetch(i,{credentials:"same-origin"}),g=Date.now()-d;if(!m.ok)throw new Error("HTTP "+m.status);var o=await m.json();T.results=Array.isArray(o.results)?o.results:[],T.total=typeof o.total=="number"?o.total:T.results.length,T.shown=f}catch(e){console.error("[admin-search] fetch error:",e),T.results=[],T.total=0,window.showToast&&window.showToast(ServerI18n.t("searchToastFailed",{msg:e.message||""}),!1)}finally{T.loading=!1,T.searched=!0,D()}}var x=null;async function P(){if(x!==null)return x;try{var a=await fetch("/admin/session/current",{credentials:"same-origin"});if(a.ok){var i=await a.json();if(i.status==="live"&&i.started_at)return x=new Date(i.started_at*1e3).toISOString(),x}}catch{}return x="",""}function U(){clearTimeout(B),B=setTimeout(k,300)}function _(){if(T.results.length){var a=[["nickname","fingerprint","timestamp","status","text","delivery_reason"].join(",")];T.results.forEach(function(m){var g=[m.nickname||"",m.fingerprint||"",m.timestamp||"",m.status||"",m.text||"",m.delivery_reason||""].map(function(o){return'"'+window.AdminUtils.csvSafeText(o).replace(/"/g,'""')+'"'});a.push(g.join(","))});var i=new Blob(["\uFEFF"+a.join(`
`)],{type:"text/csv;charset=utf-8"}),l=URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="danmu-search-"+(T.query||"export")+".csv",document.body.appendChild(d),d.click(),document.body.removeChild(d),URL.revokeObjectURL(l)}}function p(){var a=document.getElementById(c);if(a){var i=document.getElementById("admin-search-input");i&&(i.addEventListener("input",function(){T.query=i.value,U()}),i.addEventListener("keydown",function(d){d.key==="Enter"&&(clearTimeout(B),T.query=i.value,k())})),a.addEventListener("click",function(d){var m=d.target.closest("[data-search-scope]");if(m){T.scope=m.dataset.searchScope,a.querySelectorAll("[data-search-scope]").forEach(function(o){o.classList.toggle("is-active",o===m)}),T.query.trim()&&U();return}var g=d.target.closest("[data-search-blocked]");if(g){T.blockedOnly=!T.blockedOnly,g.classList.toggle("is-active",T.blockedOnly),T.shown=f,D();return}if(d.target.closest("[data-search-more]")){T.shown+=f,w();return}}),a.addEventListener("change",function(d){var m=d.target.closest("[data-search-who]");m&&(T.who=m.value||"",T.shown=f,D())});var l=document.getElementById("admin-search-export-btn");l&&l.addEventListener("click",_)}}function r(){var a=document.querySelector(".admin-dash-grid"),i=document.getElementById(c);if(!(!a||!i)){var l=a.dataset.activeLeaf||"live";i.style.display=l==="search"?"":"none"}}function v(){var a=document.getElementById("settings-grid");!a||document.getElementById(c)||(a.insertAdjacentHTML("beforeend",A()),p(),r())}function s(){if(window.DANMU_CONFIG?.session?.logged_in){var a=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&v(),r()});a.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",r),document.addEventListener("admin-panel-rendered",function(){v(),r()}),v()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",s):s()})()});var wn=we(()=>{(function(){"use strict";let c="sec-api-tokens-overview",h=window.AdminUtils&&window.AdminUtils.escapeHtml||function(n){return String(n).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},f=[{id:"read:history",labelKey:"apiTokensScopeReadHistory",badge:"green",badgeTxt:"read:history"},{id:"read:stats",labelKey:"apiTokensScopeReadStats",badge:"cyan",badgeTxt:"read:stats"},{id:"fire:danmu",labelKey:"apiTokensScopeFireDanmu",badge:"amber",badgeTxt:"fire:danmu"},{id:"admin:*",labelKey:"apiTokensScopeAdminAll",badge:"red",badgeTxt:"admin:*"}],T=[{labelKey:"apiTokensExpiry7d",days:7},{labelKey:"apiTokensExpiry30d",days:30},{labelKey:"apiTokensExpiry90d",days:90,default:!0},{labelKey:"apiTokensExpiryPermanent",days:null}],B={tokens:[],loading:!1,creating:!1,newTokenRaw:null,formError:null};function A(n){if(!n)return"\u2014";try{let t=new Date(n);if(isNaN(t.getTime()))return String(n);let u=S=>String(S).padStart(2,"0");return`${t.getFullYear()}-${u(t.getMonth()+1)}-${u(t.getDate())}`}catch{return String(n)}}function N(n){if(!n)return null;try{let t=new Date(n);if(isNaN(t.getTime()))return null;let u=S=>String(S).padStart(2,"0");return`${t.getFullYear()}-${u(t.getMonth()+1)}-${u(t.getDate())} ${u(t.getHours())}:${u(t.getMinutes())}`}catch{return null}}function E(n){let t=Number(n);return isNaN(t)?"0":t.toLocaleString()}function R(n){if(!n||n.enabled===!1)return"inactive";if(!n.expires_at)return"active";try{let t=new Date(n.expires_at).getTime(),u=Date.now();if(t<u)return"expired";if(t-u<168*3600*1e3)return"expiring"}catch{}return"active"}function F(n){if(!n)return 1/0;try{return Math.floor((Date.now()-new Date(n).getTime())/864e5)}catch{return 1/0}}function $(n){return!n||!n.length?'<span class="admin-ui-pill admin-at-scope-badge is-muted">\u2014</span>':n.map(function(t){let u="admin-ui-pill admin-at-scope-badge";return t==="admin:*"?u+=" is-danger":t.startsWith("fire:")?u+=" is-warn":t.startsWith("read:stats")?u+=" is-cyan":u+=" is-success",`<span class="${u}">${h(t)}</span>`}).join(" ")}function y(n){let t="admin-ui-dot admin-at-dot";return n==="active"?t+=" is-success":n==="expiring"?t+=" is-warn":n==="expired"?t+=" is-danger":t+=" is-muted",`<span class="${t}" aria-hidden="true"></span>`}function w(){let n=f.map(function(u){let S=u.id==="admin:*"?`<span class="admin-at-scope-warn" id="adminAtAdminWarn" hidden>${ServerI18n.t("apiTokensAdminScopeWarn")}</span>`:"",b=`admin-ui-pill admin-at-scope-badge is-${u.badge==="red"?"danger":u.badge==="amber"?"warn":u.badge==="green"?"success":u.badge}`;return`
        <label class="admin-ui-option-row admin-at-scope-row" for="adminAtScope_${u.id.replace(/[^a-z0-9]/g,"_")}">
          <input
            type="checkbox"
            id="adminAtScope_${u.id.replace(/[^a-z0-9]/g,"_")}"
            class="admin-ui-checkbox admin-at-scope-cb"
            value="${h(u.id)}"
          >
          <span class="${b}">${h(u.badgeTxt)}</span>
          <span class="admin-at-scope-label">${h(ServerI18n.t(u.labelKey))}</span>
          ${S}
        </label>
      `}).join(""),t=T.map(function(u){let S=u.default?"checked":"";return`
        <label class="admin-ui-choice admin-at-expiry-btn">
          <input type="radio" name="adminAtExpiry" value="${u.days!==null?String(u.days):"null"}" ${S} class="sr-only">
          <span>${h(ServerI18n.t(u.labelKey))}</span>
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
                    ${t}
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
    `}async function D(){U(!0);try{let n=await fetch("/admin/api-tokens",{credentials:"same-origin"});if(!n.ok)throw new Error(`HTTP ${n.status}`);let t=await n.json();B.tokens=t.tokens||t||[],p()}catch(n){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastLoadFailed",{msg:n.message||ServerI18n.t("apiTokensUnknownError")}),!1)}finally{U(!1)}}async function k(n){B.creating=!0,_(!0),i();try{let t=await csrfFetch("/admin/api-tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!t.ok){let C=await t.json().catch(()=>({}));throw new Error(C.error||C.message||`HTTP ${t.status}`)}let u=await t.json(),S=u.token||u.raw_token||u.access_token||null;B.newTokenRaw=S,r(S),s(),await D(),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreated"),!0)}catch(t){a(ServerI18n.t("apiTokensFormErrCreateFailed",{msg:t.message||ServerI18n.t("apiTokensUnknownError")})),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreateFailed",{msg:t.message||""}),!1)}finally{B.creating=!1,_(!1)}}async function x(n,t){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("apiTokensRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeUndone"),severity:"danger",body:`<div style="line-height:1.7">${ServerI18n.t("apiTokensRevokeBody")}</div><div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">${h(t||n)}</div>`,confirmLabel:ServerI18n.t("apiTokensRevoke")}))try{let S=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(n)}`,{method:"DELETE"});if(!S.ok){let C=await S.json().catch(()=>({}));throw new Error(C.error||C.message||`HTTP ${S.status}`)}window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevoked"),!0),await D()}catch(S){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevokeFailed",{msg:S.message||""}),!1)}}async function P(n,t){try{let u=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(n)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:t})});if(!u.ok){let S=await u.json().catch(()=>({}));throw new Error(S.error||S.message||`HTTP ${u.status}`)}window.showToast&&window.showToast(t?ServerI18n.t("apiTokensToastEnabled"):ServerI18n.t("apiTokensToastDisabled"),!0),await D()}catch(u){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastActionFailed",{msg:u.message||""}),!1)}}function U(n){let t=document.querySelector("[data-at-list-loading]");t&&(t.hidden=!n)}function _(n){let t=document.getElementById("adminAtSubmitBtn");t&&(t.disabled=n,t.textContent=n?ServerI18n.t("apiTokensGenerating"):ServerI18n.t("apiTokensGenerateBtn"))}function p(){let n=B.tokens,t=document.querySelector("[data-at-empty]"),u=document.querySelector("[data-at-table-wrap]"),S=document.querySelector("[data-at-tbody]");if(!(!t||!u||!S)){if(!n||n.length===0){if(!t.firstElementChild&&window.AdminEmpty){let C=window.AdminEmpty.renderCustom({icon:"\u26BF",title:ServerI18n.t("apiTokensEmptyTitle"),desc:ServerI18n.t("apiTokensEmptyDesc")});C.dataset.emptyKind="api-tokens",t.appendChild(C)}t.hidden=!1,u.hidden=!0;return}t.hidden=!0,u.hidden=!1,S.innerHTML=n.map(function(C){let b=R(C),L=y(b),O=C.scopes||C.scope||[],Y=Array.isArray(O)?O:String(O).split(",").map(j=>j.trim()).filter(Boolean),G=F(C.last_used_at)>=90?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensUnusedWarn")}</span>`:"",I=b==="expired"?`<span class="admin-ui-pill admin-at-badge is-danger">${ServerI18n.t("apiTokensExpiredBadge")}</span>`:"",M=b==="expiring"?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensExpiringBadge")}</span>`:"",K=C.last_used_at?`${N(C.last_used_at)||A(C.last_used_at)}<br><span class="admin-at-ip">${h(C.last_used_ip||"")}</span>`:ServerI18n.t("apiTokensNeverUsed");return`
        <tr class="admin-at-row" data-token-id="${h(C.id||C.token_id||"")}">
          <td class="admin-at-td-label">
            ${L}
            <span class="admin-at-label-text">${h(C.label||C.name||"\u2014")}</span>
            ${G}${I}${M}
          </td>
          <td class="admin-at-td-prefix">
            <span class="admin-at-prefix">${h(C.prefix||C.id_prefix||"\u2014")}</span>
            <div class="admin-at-scopes-cell">${$(Y)}</div>
          </td>
          <td class="admin-at-td-used">${K}</td>
          <td class="admin-at-td-usage">${E(C.usage_count||C.use_count)}</td>
          <td class="admin-at-td-created">${A(C.created_at)}</td>
          <td class="admin-at-td-actions">
            <button
              type="button"
              class="admin-ui-action admin-at-row-btn"
              data-at-action="toggle"
              data-token-id="${h(C.id||C.token_id||"")}"
              data-token-enabled="${C.enabled===!1?"0":"1"}"
              title="${C.enabled===!1?ServerI18n.t("apiTokensEnableTitle"):ServerI18n.t("apiTokensDisableTitle")}"
            >${C.enabled===!1?ServerI18n.t("apiTokensEnableLabel"):ServerI18n.t("apiTokensDisableLabel")}</button>
            <button
              type="button"
              class="admin-ui-action is-danger admin-at-row-btn"
              data-at-action="revoke"
              data-token-id="${h(C.id||C.token_id||"")}"
              data-token-label="${h(C.label||C.name||"")}"
            >${ServerI18n.t("apiTokensRevoke")}</button>
          </td>
        </tr>
      `}).join("")}}function r(n){let t=document.getElementById("adminAtSuccessBanner"),u=document.getElementById("adminAtTokenDisplay"),S=document.getElementById("adminAtCreateForm");t&&(t.hidden=!1),u&&n&&(u.value=n),S&&(S.style.opacity="0.5"),t&&t.scrollIntoView({behavior:"smooth",block:"nearest"})}function v(){let n=document.getElementById("adminAtSuccessBanner"),t=document.getElementById("adminAtCreateForm");n&&(n.hidden=!0),t&&(t.style.opacity=""),B.newTokenRaw=null}function s(){let n=document.getElementById("adminAtCreateForm");n&&n.reset(),document.querySelectorAll(".admin-at-expiry-btn").forEach(function(S){S.classList.remove("is-active")});let t=document.querySelector("input[name='adminAtExpiry'][value='90']");if(t){t.checked=!0;let S=t.closest(".admin-at-expiry-btn");S&&S.classList.add("is-active")}let u=document.getElementById("adminAtAdminWarn");u&&(u.hidden=!0),i()}function a(n){let t=document.getElementById("adminAtFormError");t&&(t.hidden=!1,t.textContent=n)}function i(){let n=document.getElementById("adminAtFormError");n&&(n.hidden=!0,n.textContent="")}function l(){let n=document.getElementById("adminAtLabel"),t=n?n.value.trim():"",u=[];document.querySelectorAll(".admin-at-scope-cb:checked").forEach(function(L){u.push(L.value)});let S=document.querySelector("input[name='adminAtExpiry']:checked"),C=S?S.value:"90",b=C==="null"?null:parseInt(C,10);return{label:t,scopes:u,expiry_days:b}}function d(n){return n.label?n.label.length>80?ServerI18n.t("apiTokensErrLabelTooLong"):!n.scopes||n.scopes.length===0?ServerI18n.t("apiTokensErrNeedScope"):null:ServerI18n.t("apiTokensErrNeedLabel")}function m(n){if(n.preventDefault(),B.creating)return;i();let t=l(),u=d(t);if(u){a(u);return}k(t)}function g(){let n=B.newTokenRaw;if(!n)return;let t=document.getElementById("adminAtCopyBtn");window.AdminUtils.copyText(n,ServerI18n.t("apiTokensToastCopied")).then(function(u){!u||!t||(t.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){t.textContent=ServerI18n.t("apiTokensCopyBtn")},2500))})}function o(){let n=document.getElementById(c);if(!n)return;n.addEventListener("click",function(C){let b=C.target.closest("[data-at-action]");if(b){let O=b.dataset.atAction;if(O==="revoke"){let Y=b.dataset.tokenId,H=b.dataset.tokenLabel;x(Y,H)}else if(O==="toggle"){let Y=b.dataset.tokenId,H=b.dataset.tokenEnabled==="1";P(Y,!H)}else O==="copy-token"&&g();return}let L=C.target.closest(".admin-at-expiry-btn");L&&(document.querySelectorAll(".admin-at-expiry-btn").forEach(function(O){O.classList.remove("is-active")}),L.classList.add("is-active"))});let t=document.getElementById("adminAtScope_admin__");t&&t.addEventListener("change",function(){let C=document.getElementById("adminAtAdminWarn");C&&(C.hidden=!t.checked)});let u=document.getElementById("adminAtCreateForm");u&&u.addEventListener("submit",m);let S=document.querySelector("input[name='adminAtExpiry'][value='90']");if(S){let C=S.closest(".admin-at-expiry-btn");C&&C.classList.add("is-active")}}function e(){let n=document.getElementById("settings-grid");if(!n||document.getElementById(c))return;n.insertAdjacentHTML("beforeend",w()),o();let t=document.getElementById(c);t.addEventListener("toggle",()=>{t.open&&D()})}document.addEventListener("admin-route-mount",({detail:n})=>{n.route==="system"&&n.leaf==="integrations"&&e()})})()});var yn=we(()=>{(function(){"use strict";let c="sec-wcag-overview",h=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})};function f(s){let a=s.replace(/^#/,""),i=a.length===3?a.split("").map(function(l){return l+l}).join(""):a;return[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}function T(s){return s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)}function B(s){let a=f(s);return .2126*T(a[0])+.7152*T(a[1])+.0722*T(a[2])}function A(s,a){let i=B(s),l=B(a),d=Math.max(i,l),m=Math.min(i,l);return(d+.05)/(m+.05)}function N(s){return s>=7?"AAA":s>=4.5?"AA":s>=3?"AA-large":"fail"}function E(s,a){let i=B(a),l=[],d=f(s);for(let m=.05;m<=.6&&l.length<3;m+=.05){let o="#"+d.map(function(n){return Math.min(1,n+m)}).map(function(n){return Math.round(n*255).toString(16).padStart(2,"0")}).join("").toUpperCase(),e=A(o,a);e>=4.5&&l.push({hex:o,ratio:e})}return l}let R=[{nameKey:"wcagPairWhiteBlack",fg:"#FFFFFF",bg:"#000000"},{nameKey:"wcagPairCyanBlack",fg:"#38BDF8",bg:"#000000"},{nameKey:"wcagPairYellowBlack",fg:"#FBBF24",bg:"#000000"},{nameKey:"wcagPairRedBlack",fg:"#F87171",bg:"#000000"},{nameKey:"wcagPairSystemRedWhite",fg:"#DC2626",bg:"#FFFFFF"},{nameKey:"wcagPairGreenProjection",fg:"#86EFAC",bg:"#0F172A"},{nameKey:"wcagPairSystemMessagePanel",fg:"#94A3B8",bg:"#1E293B"},{nameKey:"wcagPairAuxGrayCard",fg:"#64748B",bg:"#1E293B"}],F={fg:"#FB7185",bg:"#000000"},$="minmax(0, 1.2fr) minmax(0, 1.6fr) 68px 88px",y={AAA:{mod:"is-pass",label:"\u2713 AAA"},AA:{mod:"is-pass",label:"\u2713 AA"},"AA-large":{mod:"is-large",labelKey:"wcagPillLevelAALarge"},fail:{mod:"is-fail",label:"\u2717 FAIL"}};function w(){let s=R.filter(function(l){return N(A(l.fg,l.bg))!=="fail"}).length,a=R.length-s,i=Math.round(s/R.length*100);return`
      <div id="${c}" class="admin-wcag-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("wcagPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("wcagPageNote")}</p>
        </div>

        <div class="hud-page-grid-2-wide">
          <!-- Left: pairs table -->
          <div class="hud-page-col-gap">
            <div class="hud-stats-strip">
              ${D("PASS AA+",s,ServerI18n.t("wcagStatPassLabel"))}
              ${D("BELOW AA",a,ServerI18n.t("wcagStatFailLabel"))}
              ${D("PAIRS",R.length,ServerI18n.t("wcagStatPairsLabel"))}
              ${D("PASS RATE",i+"%",ServerI18n.t("wcagStatRateLabel"))}
              <div class="admin-wcag-meter" role="img" aria-label="${ServerI18n.t("wcagMeterAriaLabel",{rate:i})}">
                <div class="admin-wcag-meter-fill" style="width:${i}%"></div>
              </div>
            </div>

            <div class="hud-table" data-wcag-pairs>
              <div class="hud-table-head" style="grid-template-columns:${$}">
                <span>${ServerI18n.t("wcagColHeadTheme")}</span>
                <span>${ServerI18n.t("wcagColHeadSample")}</span>
                <span class="admin-wcag-col-num">${ServerI18n.t("wcagColHeadContrast")}</span>
                <span>${ServerI18n.t("wcagColHeadLevel")}</span>
              </div>
              ${R.map(function(l,d){return k(l,d)}).join("")}
            </div>

            <div class="admin-wcag-guardrail">
              <span class="admin-ui-monolabel">${ServerI18n.t("mlBuiltInGuardrail")}</span>
              ${ServerI18n.t("wcagGuardrailNote")}
            </div>
          </div>

          <!-- Right: single-pair tester -->
          <div class="admin-ui-card hud-page-col-gap admin-wcag-tester" data-wcag-tester>
            ${x()}
          </div>
        </div>
      </div>`}function D(s,a,i){return`
      <div class="hud-stat-tile">
        <span class="hud-stat-tile-value">${h(String(a))}</span>
        <span class="hud-stat-tile-label">${h(i)}</span>
      </div>`}function k(s,a){let i=A(s.fg,s.bg),l=N(i),d=y[l],m=ServerI18n.t(s.nameKey),g=d.labelKey?ServerI18n.t(d.labelKey):d.label,o=l==="fail"?ServerI18n.t("wcagWarnFail"):l==="AA-large"?ServerI18n.t("wcagWarnLargeOnly"):"";return`
      <div class="hud-table-row admin-wcag-pair-row" style="grid-template-columns:${$}"
        data-wcag-pair-idx="${a}" role="button" tabindex="0"
        aria-label="${h(ServerI18n.t("wcagPairAriaLabel",{name:m,ratio:i.toFixed(2),level:g.slice(2)}))}">
        <span class="admin-wcag-pair-name">${h(m)}</span>
        <span class="admin-wcag-swatch" data-wcag-specimen style="background:${h(s.bg)}">
          <span class="admin-wcag-swatch-aa" style="color:${h(s.fg)}">${ServerI18n.t("wcagSwatchSample")}</span>
          <span class="admin-wcag-swatch-hex" style="color:${h(s.fg)}">${h(s.fg)} / ${h(s.bg)}</span>
        </span>
        <span class="admin-wcag-ratio">${i.toFixed(2)}<span class="unit">:1</span></span>
        <span class="hud-pill admin-wcag-pill ${d.mod}">${g}</span>
        ${o?`<span class="admin-wcag-warn">\u26A0 ${o}</span>`:""}
      </div>`}function x(){let s=A(F.fg,F.bg),a=N(s),i=y[a],l=i.labelKey?ServerI18n.t(i.labelKey):i.label,d=E(F.fg,F.bg);return`
      <div class="admin-ui-section-head">
        <span class="admin-ui-monolabel">${ServerI18n.t("wcagSinglePairTesterLabel")}</span>
      </div>

      <div class="admin-wcag-fields">
        ${P(ServerI18n.t("wcagForegroundLabel"),F.fg,"fg")}
        ${P(ServerI18n.t("wcagBackgroundLabel"),F.bg,"bg")}
      </div>

      <div class="admin-wcag-preview" data-wcag-specimen style="background:${h(F.bg)}">
        <div class="admin-wcag-preview-lg" style="color:${h(F.fg)}">${ServerI18n.t("wcagPreviewLarge")}</div>
        <div class="admin-wcag-preview-md" style="color:${h(F.fg)}">The quick brown fox jumps over</div>
        <div class="admin-wcag-preview-sm" style="color:${h(F.fg)}">${ServerI18n.t("wcagPreviewSmall")}</div>
      </div>

      <div class="admin-wcag-result">
        <div class="hud-stat-tile">
          <span class="hud-stat-tile-value">${s.toFixed(2)}<span class="admin-wcag-unit"> : 1</span></span>
        </div>
        <span class="hud-pill admin-wcag-pill ${i.mod}">${l}</span>
      </div>

      <div class="admin-wcag-levels">
        ${U(ServerI18n.t("wcagCheckAANormal"),s>=4.5)}
        ${U(ServerI18n.t("wcagCheckAALarge"),s>=3)}
        ${U(ServerI18n.t("wcagCheckAAANormal"),s>=7)}
        ${U(ServerI18n.t("wcagCheckAAALarge"),s>=4.5)}
      </div>

      ${d.length?`
        <div class="admin-wcag-sugg">
          <div class="admin-ui-monolabel">${ServerI18n.t("wcagSuggForegroundLabel")}</div>
          <div class="admin-wcag-sugg-chips">
            ${d.map(function(m){return`<button type="button" class="admin-wcag-sugg-chip" data-wcag-sugg="${h(m.hex)}"
                title="${h(ServerI18n.t("wcagSuggApplyTitle",{ratio:m.ratio.toFixed(2)}))}">
                <span class="admin-wcag-sugg-plate" data-wcag-specimen
                  style="background:${h(F.bg)};color:${h(m.hex)}">${h(m.hex)}</span>
                <span class="admin-wcag-sugg-ratio">${m.ratio.toFixed(1)}:1</span>
              </button>`}).join("")}
          </div>
        </div>`:""}`}function P(s,a,i){let l="wcag-tester-"+i;return`
      <div class="admin-wcag-field">
        <label class="admin-ui-monolabel" for="${l}">${h(s)}</label>
        <div class="admin-wcag-field-row">
          <span class="admin-wcag-dot" style="background:${h(a)}"></span>
          <input type="text" id="${l}" class="admin-ui-input" data-wcag-tester-${i}
            aria-label="${h(ServerI18n.t("wcagHexAria",{label:s}))}"
            value="${h(a)}" placeholder="#RRGGBB" maxlength="7" />
        </div>
      </div>`}function U(s,a){return`<div class="admin-wcag-level ${a?"is-pass":"is-fail"}">
      <span class="admin-wcag-level-icon">${a?"\u2713":"\u2717"}</span>
      <span>${h(s)}</span>
    </div>`}function _(){let s=document.getElementById(c);s&&(s.addEventListener("click",function(a){let i=a.target.closest("[data-wcag-pair-idx]");if(i){p(i);return}let l=a.target.closest("[data-wcag-sugg]");l&&(F.fg=l.dataset.wcagSugg,r())}),s.addEventListener("keydown",function(a){if(a.key!=="Enter"&&a.key!==" "&&a.key!=="Spacebar")return;let i=a.target.closest("[data-wcag-pair-idx]");i&&(a.preventDefault(),p(i))}),s.addEventListener("input",function(a){let i=a.target.closest("[data-wcag-tester-fg]"),l=a.target.closest("[data-wcag-tester-bg]");i&&/^#[0-9A-Fa-f]{6}$/.test(i.value)&&(F.fg=i.value.toUpperCase(),r()),l&&/^#[0-9A-Fa-f]{6}$/.test(l.value)&&(F.bg=l.value.toUpperCase(),r())}))}function p(s){let a=R[parseInt(s.dataset.wcagPairIdx,10)];a&&(F.fg=a.fg,F.bg=a.bg,r())}function r(){let s=document.querySelector("[data-wcag-tester]");s&&(s.innerHTML=x())}function v(){let s=document.getElementById("settings-grid");!s||document.getElementById(c)||(s.insertAdjacentHTML("beforeend",w()),_())}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(c)&&v()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(c)&&v()})})()});var Sn=we(()=>{(function(){"use strict";let c="danmu.onboarding.done",h="admin-onboarding-root",B=[{titleKey:"obStep1Title",bodyKey:"obStep1Body",labelKey:"obStep1Label",target:".admin-cockpit-overlay",side:"bottom"},{titleKey:"obStep2Title",bodyKey:"obStep2Body",labelKey:"obStep2Label",target:".admin-cockpit-stats-actions",side:"bottom"},{titleKey:"obStep3Title",bodyKey:"obStep3Body",labelKey:"obStep3Label",target:"#sec-live-feed .admin-lf-v4__card, #sec-live-feed",side:"top"}],A=0,N=!1,E=null;window.AdminOnboarding={start:w,isDone:function(){try{return!!localStorage.getItem(c)}catch{return!1}},reset:function(){try{localStorage.removeItem(c)}catch{}}};let R=new Set(["live"]);function F(){if(N||window.AdminOnboarding.isDone()||!R.has($()))return;let s=()=>!!document.querySelector(".admin-session-banner-live");s()||setTimeout(()=>{if(N||window.AdminOnboarding.isDone()||s()||!R.has($())||document.activeElement?.matches("input, textarea, select, [contenteditable=true]")||document.querySelector("[data-sess-name]")?.value)return;let a=document.querySelectorAll('dialog[open], [role="dialog"]:not([aria-hidden="true"])');Array.from(a).some(i=>i.getClientRects().length)||w()},1200)}function $(){let s=document.querySelector(".admin-dash-grid");return s&&s.dataset.activeRoute||"live"}function y(){((window.location.hash.match(/^#\/(\S+)/)||[])[1]||"")==="onboarding-tour"&&w()}function w(){N||(E=document.activeElement,N=!0,A=0,U())}function D(s){if(!N)return;N=!1,document.body.removeEventListener("click",x),document.removeEventListener("keydown",P),window.removeEventListener("resize",_);let a=document.getElementById(h);if(a&&a.remove(),E?.isConnected&&E.focus({preventScroll:!0}),E=null,s)try{localStorage.setItem(c,"1")}catch{}if(window.location.hash==="#/onboarding-tour"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function k(){A<B.length-1?(A++,_()):D(!0)}function x(s){let a=s.target.closest("[data-ob-action]");a&&(s.stopPropagation(),a.dataset.obAction==="next"?k():a.dataset.obAction==="skip"&&D(!1))}function P(s){N&&s.key==="Escape"&&(s.preventDefault(),D(!1))}function U(){let s=document.getElementById(h);s&&s.remove();let a=document.createElement("div");a.id=h,a.className="admin-ob-root",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","false"),a.setAttribute("aria-label",ServerI18n.t("obAriaLabel")),document.body.appendChild(a),document.body.addEventListener("click",x),document.addEventListener("keydown",P),window.addEventListener("resize",_),_()}function _(){let s=document.getElementById(h);if(!s)return;let a=B[A],i=B.length,l=r(a.target),d=window.innerWidth,m=window.innerHeight,g=Math.min(360,d-32),o="";l?o='<div class="admin-ob-spot" style="left:'+(l.left-8)+"px;top:"+(l.top-8)+"px;width:"+(l.width+16)+"px;height:"+(l.height+16)+'px;"></div>':o='<div class="admin-ob-scrim"></div>';let e=(d-g)/2,n=m/2-110,t="none";if(l){let O=l.left+l.width/2;a.side==="top"?(e=O-g/2,n=l.top-16,t="bottom"):a.side==="right"?(e=l.right+16+8,n=l.top,t="left"):(e=O-g/2,n=l.bottom+16+8,t="top"),e=Math.max(16,Math.min(d-g-16,e))}let u=B.map(function(O,Y){return'<span class="admin-ob-progress-item'+(Y===A?" is-current":"")+'">'+(Y+1)+" "+v(ServerI18n.t(O.labelKey))+"</span>"+(Y<i-1?'<span class="admin-ob-progress-sep">\xB7</span>':"")}).join(""),S=s.contains(document.activeElement)?document.activeElement.dataset.obAction:null;s.innerHTML=o+'<div class="admin-ob-bubble" data-arrow="'+t+'" style="left:'+e+"px;top:"+n+'px"><div class="admin-ob-count">'+(A+1)+" / "+i+'</div><div class="admin-ob-title">'+v(ServerI18n.t(a.titleKey))+'</div><div class="admin-ob-body">'+v(ServerI18n.t(a.bodyKey))+'</div><div class="admin-ob-foot"><button type="button" class="admin-ob-skip" data-ob-action="skip">'+v(ServerI18n.t("obSkip"))+'</button><div class="admin-ob-foot-spacer"></div><button type="button" class="admin-ob-next" data-ob-action="next">'+v(ServerI18n.t(A===i-1?"obDone":"obNext"))+'</button></div><div class="admin-ob-progress">'+u+"</div></div>";let C=s.querySelector(".admin-ob-bubble");if(!C)return;C.querySelector(S==="skip"?".admin-ob-skip":".admin-ob-next")?.focus({preventScroll:!0}),C.scrollHeight>m-32&&(C.style.maxHeight=m-32+"px",C.style.overflowY="auto");let L=C.offsetHeight;if(!l){C.style.top=Math.max(16,(m-L)/2)+"px";return}if(a.side==="top")C.style.top=Math.max(16,Math.min(m-16-L,l.top-16-8-L))+"px";else if(n+L>m-16){let O=l.top-16-8-L;O>=16?(C.style.top=O+"px",C.setAttribute("data-arrow","bottom")):(C.style.top=Math.max(16,m-L-16)+"px",C.setAttribute("data-arrow","none"))}p(C,l)}function p(s,a){let i=s.getAttribute("data-arrow");if(i==="none")return;let l=s.getBoundingClientRect(),d=i==="top"||i==="bottom",m=d?a.left+a.width/2-l.left:a.top+a.height/2-l.top,g=d?l.width:l.height,o=Math.max(16,Math.min(g-32,m-8));s.style.setProperty("--ob-arrow",o+"px")}function r(s){if(!s)return null;let a=document.querySelector(s);if(!a)return null;let i=a.getBoundingClientRect();return i.width<8||i.height<8||i.bottom<0||i.top>window.innerHeight?null:i}function v(s){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(s):s==null?"":String(s).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(window.addEventListener("hashchange",y),y(),window.addEventListener("hashchange",function(){R.has($())&&setTimeout(F,600)}),setTimeout(F,800))})})()});var xn=we(()=>{var cs=ye(it()),us=ye(st()),ms=ye(ot()),ps=ye(rt()),fs=ye(lt()),vs=ye(dt()),hs=ye(ct()),gs=ye(ut()),bs=ye(mt()),ws=ye(pt()),ys=ye(ft()),Ss=ye(vt()),ks=ye(ht()),Is=ye(gt()),_s=ye(bt()),Ts=ye(wt()),Es=ye(yt()),$s=ye(St()),xs=ye(kt()),Ls=ye(It()),As=ye(_t()),Cs=ye(Tt()),Bs=ye(Et()),Fs=ye($t()),Ds=ye(xt()),Ms=ye(Lt()),Ns=ye(At()),Ps=ye(Ct()),Rs=ye(Bt()),Os=ye(Ft()),qs=ye(Dt()),Hs=ye(Mt()),js=ye(Nt()),Us=ye(Pt()),Ks=ye(Rt()),Ws=ye(Ot()),Gs=ye(qt()),Vs=ye(Ht()),zs=ye(jt()),Js=ye(Ut()),Ys=ye(Kt()),Qs=ye(Wt()),Xs=ye(Gt()),Zs=ye(Vt()),eo=ye(zt()),to=ye(Jt()),no=ye(Yt()),ao=ye(Qt()),io=ye(Xt()),so=ye(Zt()),oo=ye(en()),ro=ye(tn()),lo=ye(nn()),co=ye(an()),uo=ye(sn()),mo=ye(on()),po=ye(rn()),fo=ye(ln()),vo=ye(dn()),ho=ye(cn()),go=ye(un()),bo=ye(mn()),wo=ye(pn()),yo=ye(fn()),So=ye(vn()),ko=ye(hn()),Io=ye(gn()),_o=ye(bn()),To=ye(wn()),Eo=ye(yn()),$o=ye(Sn())});xn();})();
